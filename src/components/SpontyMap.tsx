import { useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { seeded, useDrawing } from '../lib';

type Point = [number, number];

/** A ring-road town, loosely after Hradec Králové. Units are relative to the shorter side. */
function town() {
  const random = seeded(11);
  const small: Point[][] = [], big: Point[][] = [];
  const ring = (r: number, wobble: number): Point[] => Array.from({ length: 73 }, (_, i) => {
    const a = i / 72 * Math.PI * 2;
    const k = r * (1 + wobble * Math.sin(a * 3 + r * 9) + wobble * .6 * Math.sin(a * 5));
    return [Math.cos(a) * k * 1.12, Math.sin(a) * k];
  });
  big.push(ring(.19, .05), ring(.5, .035));
  small.push(ring(.1, .1), ring(.31, .05), ring(.4, .04), ring(.62, .03), ring(.76, .03), ring(.92, .03));
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2 + (random() - .5) * .3;
    big.push(Array.from({ length: 9 }, (_, n) => { const r = .19 + n * .16, b = a + Math.sin(n * .7 + i) * .05; return [Math.cos(b) * r * 1.12, Math.sin(b) * r]; }));
  }
  for (let i = 0; i < 74; i++) {
    const a = random() * Math.PI * 2, from = .12 + random() * .8, to = from + .08 + random() * .22;
    small.push([0, .5, 1].map(k => { const r = from + (to - from) * k, b = a + k * .06 * (random() - .5); return [Math.cos(b) * r * 1.12, Math.sin(b) * r]; }));
  }
  const river = (from: number, bend: number): Point[] => Array.from({ length: 30 }, (_, i) => [from + Math.sin(i / 29 * 5 + bend) * .09, -1.3 + i / 29 * 2.6]);
  return { small, big, rivers: [river(-.24, .4), Array.from({ length: 24 }, (_, i): Point => [-.26 + i / 23 * 1.9, .27 + Math.sin(i / 23 * 5) * .08 - i / 23 * .1])] };
}

/** Shows the rule from the case study: an approximate place first, the exact one after you are accepted. */
export function SpontyMap() {
  const { t } = useI18n();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState<'rough' | 'asked' | 'exact'>('rough');
  const now = useRef(step);
  now.current = step;
  const exact = useRef(0);

  useDrawing(canvas, pen => {
    const { small, big, rivers } = town();
    const line = (points: Point[], cx: number, cy: number, s: number) => {
      pen.beginPath();
      points.forEach(([x, y], i) => i ? pen.lineTo(cx + x * s, cy + y * s) : pen.moveTo(cx + x * s, cy + y * s));
      pen.stroke();
    };
    let before = 0;
    return (time, w, h) => {
      const goal = now.current === 'exact' ? 1 : 0;
      const step = Math.min(50, time - before); before = time;
      exact.current += (goal - exact.current) * (1 - Math.exp(-step / 260));
      const k = exact.current, s = Math.max(h, w * .62) * (.62 + k * .5);
      const spot: Point = [.27, -.17];
      const cx = w * .54 - spot[0] * s * k * .8, cy = h * .5 - spot[1] * s * k * .8;
      pen.fillStyle = '#0f1a24'; pen.fillRect(0, 0, w, h);
      pen.lineCap = pen.lineJoin = 'round';
      pen.strokeStyle = '#17384d'; pen.lineWidth = s * .045; rivers.forEach(r => line(r, cx, cy, s));
      pen.strokeStyle = '#223443'; pen.lineWidth = 1.6; small.forEach(r => line(r, cx, cy, s));
      pen.strokeStyle = '#35505f'; pen.lineWidth = 3.4; big.forEach(r => line(r, cx, cy, s));
      const x = cx + spot[0] * s, y = cy + spot[1] * s;
      const wave = time / 2600 % 1;
      const r = s * .19 * (1 - k) + 9 * k;
      if (k < .5) {
        pen.fillStyle = 'rgba(255,171,46,' + (.2 * (1 - k * 2)) + ')';
        pen.beginPath(); pen.arc(x - s * .05 * (1 - k), y + s * .03 * (1 - k), r, 0, 7); pen.fill();
        pen.strokeStyle = 'rgba(255,190,96,' + (1 - k * 2) + ')'; pen.lineWidth = 2; pen.setLineDash([3, 7]); pen.stroke(); pen.setLineDash([]);
      }
      if (k > .3) {
        const on = (k - .3) / .7;
        pen.strokeStyle = 'rgba(47,214,115,' + (1 - wave) * on + ')'; pen.lineWidth = 2;
        pen.beginPath(); pen.arc(x, y, 9 + wave * 46, 0, 7); pen.stroke();
        pen.fillStyle = 'rgba(47,214,115,' + on + ')'; pen.beginPath(); pen.arc(x, y, 9, 0, 7); pen.fill();
        pen.fillStyle = 'rgba(6,28,16,' + on + ')'; pen.beginPath(); pen.arc(x, y, 3.4, 0, 7); pen.fill();
      }
    };
  });

  function ask() {
    if (step === 'exact') return setStep('rough');
    if (step === 'asked') return;
    setStep('asked');
    setTimeout(() => setStep(current => current === 'asked' ? 'exact' : current), 900);
  }

  return <div className="bay-stage sponty-stage">
    <canvas ref={canvas} aria-hidden="true"/>
    <div className="sponty-ask">
      <p aria-live="polite">{t(step === 'rough' ? 'spontyRough' : step === 'asked' ? 'spontyAsked' : 'spontyExact')}</p>
      <button type="button" className="button" onClick={ask} aria-disabled={step === 'asked'}>{t(step === 'exact' ? 'spontyAgain' : 'spontyAsk')}</button>
    </div>
  </div>;
}
