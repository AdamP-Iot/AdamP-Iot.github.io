import { useEffect, useRef, useState } from 'react';

/**
 * The hall was rendered once per light: night, each lamp, and the ceiling lights. The shader adds the
 * layers back together the way light adds up, so any lamp can be switched on the page.
 */
const LAYERS = ['night', 'planned', 'active', 'done', 'day', 'depth'] as const;
type LayerName = typeof LAYERS[number];
type View = 'wide' | 'tall' | 'end';

const vertex = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x,-p.y)*.5+.5;gl_Position=vec4(p,0.,1.);}';
const fragment = `precision highp float;
varying vec2 v;
uniform sampler2D night,planned,active,done,day,depth;
uniform vec3 lamps;uniform float sun;uniform vec2 move;uniform float seed;
vec3 light(sampler2D t,vec2 at,float top){vec3 c=texture2D(t,at).rgb;return pow(c,vec3(2.2))*top;}
vec3 film(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){
  vec2 at=v;
  for(int i=0;i<3;i++){at=v+move*(texture2D(depth,at).r-.35);}
  at=(at-.5)*.985+.5;
  float dark=1.-sun;
  vec3 c=light(night,at,NIGHT)*dark;
  if(lamps.x>.001)c+=light(planned,at,LAMP)*lamps.x;
  if(lamps.y>.001)c+=light(active,at,LAMP)*lamps.y;
  if(lamps.z>.001)c+=light(done,at,LAMP)*lamps.z;
  if(sun>.001)c+=light(day,at,DAY)*sun;
  // A little more contrast: the haze goes darker, the letters go brighter.
  float l=max(dot(c,vec3(.3,.5,.2)),1e-4);
  c*=mix(pow(l/.16,.3),1.,smoothstep(.5,2.5,l));
  // Bright lamps keep their colour instead of burning out to white.
  float m=max(max(c.r,max(c.g,c.b)),1e-4);
  c=mix(film(c),c/m*film(vec3(m)).r,.72);
  c=pow(c,vec3(1./2.2));
  float grain=fract(sin(dot(gl_FragCoord.xy+seed,vec2(12.9898,78.233)))*43758.5453)-.5;
  gl_FragColor=vec4(c+grain*.018,1.);
}`.replace('NIGHT', '1.0').replaceAll('LAMP', '3.0').replace('DAY', '3.0');

const root = () => document.documentElement;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function start(canvas: HTMLCanvasElement, view: View, test: boolean, onReady: () => void) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return () => undefined;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => undefined;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const spot = { lamps: at('lamps'), sun: at('sun'), move: at('move'), seed: at('seed') };

  let alive = true, frame = 0, seen = true, before = 0, ready = false;
  const loaded = new Set<LayerName>();
  LAYERS.forEach((name, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(3));
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
    for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR);
    gl.uniform1i(at(name), unit);
  });

  const wanted = new Set<LayerName>();
  async function load(name: LayerName) {
    if (wanted.has(name)) return;
    wanted.add(name);
    const image = new Image();
    image.src = './media/hall/' + view + '-' + name + '.webp';
    try { await image.decode(); } catch { wanted.delete(name); return; }
    if (!alive) return;
    gl!.activeTexture(gl!.TEXTURE0 + LAYERS.indexOf(name));
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGB, gl!.RGB, gl!.UNSIGNED_BYTE, image);
    loaded.add(name);
    wake();
  }

  const isDay = () => root().dataset.theme === 'light';
  const order = ['planned', 'active', 'done'] as const;
  const level = [0, 0, 0];
  let sun = isDay() ? 1 : 0;
  const pointer = { x: 0, y: 0 }, eye = { x: 0, y: 0 };
  let testing = test && !calm() ? 0 : -1;

  async function begin() {
    await Promise.all([load(isDay() ? 'day' : 'night'), load('done'), load('depth')]);
    if (!alive) return;
    if (loaded.size < 3) return;
    const rest = Promise.all(((view === 'end' ? ['night', 'day'] : ['night', 'planned', 'active', 'day']) as LayerName[]).map(load));
    if (testing === 0) { await Promise.race([rest, new Promise(done => setTimeout(done, 1200))]); testing = performance.now(); }
    ready = true;
    wake();
  }

  function draw(now: number) {
    frame = 0;
    if (!alive || !seen || !ready) return;
    const step = Math.min(60, now - before || 16);
    before = now;
    let lit: string | undefined = view === 'end' ? 'done' : root().dataset.point ?? root().dataset.lamp ?? 'done';
    let strength = 1;
    // The lamp test every tower runs when the line is switched on: red, amber, green, then the real status.
    if (testing > 0) {
      const t = now - testing;
      lit = t < 250 ? undefined : t < 700 ? 'planned' : t < 1150 ? 'active' : 'done';
      if (t > 1700) testing = -1;
    }
    if (lit === 'active' && testing < 0 && !calm()) strength = .74 + .26 * Math.cos(now / 420);
    let busy = testing > 0 || (lit === 'active' && !calm());
    order.forEach((name, i) => {
      const goal = lit === name && loaded.has(name) ? strength : 0;
      const rate = goal > level[i] ? 62 : 150;
      level[i] += (goal - level[i]) * (calm() ? 1 : 1 - Math.exp(-step / rate));
      if (Math.abs(goal - level[i]) > .004) busy = true;
    });
    const noon = isDay() && loaded.has('day') ? 1 : 0;
    sun += (noon - sun) * (calm() ? 1 : 1 - Math.exp(-step / 190));
    if (Math.abs(noon - sun) > .004) busy = true;
    for (const axis of ['x', 'y'] as const) {
      eye[axis] += (pointer[axis] - eye[axis]) * (1 - Math.exp(-step / 260));
      if (Math.abs(pointer[axis] - eye[axis]) > .002) busy = true;
    }
    const share = 1 - sun * .55;
    gl!.uniform3f(spot.lamps, level[0] * share, level[1] * share, level[2] * share);
    gl!.uniform1f(spot.sun, sun);
    gl!.uniform2f(spot.move, eye.x * .022, eye.y * .014);
    gl!.uniform1f(spot.seed, (now / 50 | 0) % 97);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    if (!canvas.dataset.on) { canvas.dataset.on = ''; onReady(); }
    if (busy) wake();
  }
  function wake() { if (alive && seen && !frame) frame = requestAnimationFrame(draw); }

  const size = new ResizeObserver(() => {
    const scale = Math.min(devicePixelRatio, 2, 2240 / Math.max(1, canvas.clientWidth));
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    wake();
  });
  size.observe(canvas);
  const watch = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; before = 0; wake(); });
  watch.observe(canvas);
  const state = new MutationObserver(wake);
  state.observe(root(), { attributes: true, attributeFilter: ['data-lamp', 'data-point', 'data-theme'] });
  const look = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || calm()) return;
    pointer.x = event.clientX / innerWidth * 2 - 1;
    pointer.y = event.clientY / innerHeight * 2 - 1;
    wake();
  };
  addEventListener('pointermove', look, { passive: true });
  // A tap in the hall switches to the next lamp for a while. The labels do the same for the keyboard.
  let back = 0;
  const next = () => {
    const now = root().dataset.point ?? root().dataset.lamp ?? 'done';
    root().dataset.point = now === 'done' ? 'planned' : now === 'planned' ? 'active' : 'done';
    clearTimeout(back);
    back = window.setTimeout(() => { delete root().dataset.point; }, 6000);
  };
  if (view !== 'end') canvas.addEventListener('click', next);
  void begin();
  return () => {
    alive = false;
    cancelAnimationFrame(frame);
    size.disconnect(); watch.disconnect(); state.disconnect();
    removeEventListener('pointermove', look);
    canvas.removeEventListener('click', next);
    clearTimeout(back);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
}

/** The still picture behind the canvas is what people without WebGL or JavaScript get. */
export function Scene({ place }: { place: 'hero' | 'end' }) {
  const holder = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>();

  useEffect(() => {
    const tall = matchMedia('(max-width: 47.99rem)');
    const pick = () => setView(place === 'end' ? 'end' : tall.matches ? 'tall' : 'wide');
    if (place === 'hero') {
      pick();
      tall.addEventListener('change', pick);
      return () => tall.removeEventListener('change', pick);
    }
    // The closing shot loads only when somebody gets near it.
    const near = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { pick(); near.disconnect(); } }, { rootMargin: '900px' });
    near.observe(holder.current!);
    return () => near.disconnect();
  }, [place]);

  return <div className={'scene scene-' + place} ref={holder} aria-hidden="true">
    {view && <Canvas key={view} view={view} test={place === 'hero'}/>}
  </div>;
}

function Canvas({ view, test }: { view: View; test: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => start(canvas.current!, view, test, () => { root().dataset.scene = ''; }), [view, test]);
  return <canvas ref={canvas}/>;
}
