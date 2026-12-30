import {
  CanvasTexture, Color, CylinderGeometry, DirectionalLight, DoubleSide, LatheGeometry, Mesh, MeshPhysicalMaterial,
  MeshStandardMaterial, NeutralToneMapping, PerspectiveCamera, PMREMGenerator, PointLight, Scene, SRGBColorSpace, Vector2, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const W = 560, H = 1680;
const renderer = new WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H, false);
renderer.outputColorSpace = SRGBColorSpace;
renderer.toneMapping = NeutralToneMapping;
document.body.append(renderer.domElement);

const scene = new Scene();
scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.03).texture;
scene.environmentIntensity = 0.75;
const camera = new PerspectiveCamera(16, W / H, 0.1, 60);
camera.position.set(0, 2.2, 20.6);
camera.lookAt(0, 0.02, 0);
const sun = new DirectionalLight('#ffffff', 2.4);
sun.position.set(-4, 5, 6);
scene.add(sun);

const black = new MeshStandardMaterial({ color: '#1b1c1e', roughness: 0.42, metalness: 0.05, side: DoubleSide });
const steel = new MeshStandardMaterial({ color: '#c9ccce', roughness: 0.28, metalness: 0.95 });
const part = (geometry, material, y) => { const m = new Mesh(geometry, material); m.position.y = y; scene.add(m); return m; };
const turned = (points, y, material) => part(new LatheGeometry(points.map(([x, h]) => new Vector2(x, h)), 96), material, y);

// The lens is moulded with fine vertical ribs, like the towers in the hall.
function lens() {
  const g = new CylinderGeometry(0.72, 0.72, 1.06, 480, 1, true);
  const p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    const a = Math.atan2(p.getZ(i), p.getX(i));
    const r = 0.72 + 0.014 * Math.cos(a * 60);
    p.setX(i, Math.cos(a) * r);
    p.setZ(i, Math.sin(a) * r);
  }
  g.computeVertexNormals();
  return g;
}

// The bulb sits in the middle: brightest where the lens faces you, falling off towards the edges.
function bulb(hex, hot) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const x = c.getContext('2d');
  const a = new Color(hex), b = new Color(hot), mix = new Color();
  for (let i = 0; i < 512; i++) for (let j = 0; j < 128; j++) {
    const facing = Math.max(0, Math.cos((i / 512) * Math.PI * 2));
    const middle = 1 - Math.pow(Math.abs(j / 127 - 0.5) * 2, 2.2) * 0.75;
    const k = Math.pow(facing, 3) * middle;
    mix.copy(a).multiplyScalar(0.62 + 0.38 * facing).lerp(b, k * 0.85);
    x.fillStyle = '#' + mix.getHexString();
    x.fillRect(i, j, 1, 1);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

const lamps = [['red', '#e5191f', '#ff8a70', 1.5], ['amber', '#f59300', '#ffe08a', 0.36], ['green', '#0fae50', '#a5ffb4', -0.78]].map(([name, hex, hot, y]) => {
  const colour = new Color(hex);
  const shell = new MeshPhysicalMaterial({ color: colour.clone().multiplyScalar(0.2), roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.18, emissive: '#ffffff', emissiveMap: bulb(hex, hot), emissiveIntensity: 0 });
  part(lens(), shell, y);
  const glow = new PointLight(colour, 0, 6, 1.6);
  glow.position.set(0, y, 1.5);
  scene.add(glow);
  return { name, shell, glow, colour };
});
for (const y of [2.05, 0.93, -0.21]) turned([[0.72, -0.03], [0.755, -0.03], [0.755, 0.03], [0.72, 0.03]], y, black);
turned([[0, 0.34], [0.5, 0.34], [0.66, 0.27], [0.755, 0.12], [0.755, 0], [0, 0]], 2.05, black);
turned([[0.755, 0], [0.755, -0.42], [0.62, -0.56], [0.3, -0.62], [0, -0.62]], -1.33, black);
part(new CylinderGeometry(0.7, 0.7, 3.5, 64), black, 0.35);
part(new CylinderGeometry(0.17, 0.17, 1.35, 64), steel, -2.45);

window.shoot = (lit) => {
  for (const { name, shell, glow } of lamps) {
    const on = lit === name;
    shell.emissiveIntensity = on ? 1 : 0.02;
    glow.intensity = on ? 2.2 : 0;
  }
  renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/png');
};
