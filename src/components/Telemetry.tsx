import { useRef } from 'react';
import { seeded, useDrawing } from '../lib';

const LANES = 11, PERIOD = 9000, WATCHED = 6;

/** An illustration of the thesis question: ordinary events stream past, then one lane gets a burst. */
export function Telemetry() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useDrawing(canvas, pen => {
    const random = seeded(5);
    const lanes = Array.from({ length: LANES }, () => {
      const pace = 18 + random() * 26;
      return { speed: 34 + random() * 40, marks: Array.from({ length: 70 }, () => ({ at: random(), tall: .25 + random() * .5, wide: random() > .88 ? pace * .5 : 2.5 })) };
    });
    return (now, w, h) => {
      pen.clearRect(0, 0, w, h);
      const row = h / LANES, length = w + 240;
      lanes.forEach((lane, n) => {
        const y = row * (n + .5);
        pen.fillStyle = 'rgba(255,255,255,.07)';
        pen.fillRect(0, Math.round(y + row * .34), w, 1);
        for (const mark of lane.marks) {
          const x = w + 60 - ((mark.at * length + now / 1000 * lane.speed) % length);
          pen.fillStyle = 'rgba(214,220,232,' + (mark.wide > 3 ? .1 : .14 + mark.tall * .42) + ')';
          const tall = row * mark.tall;
          pen.fillRect(x, y + row * .34 - tall, mark.wide, tall);
        }
      });
      // The burst: many short marks close together in one lane.
      const t = now % PERIOD / PERIOD, y = row * (WATCHED + .5) + row * .34;
      const x = w + 40 - t * (w + 340);
      const inside = Math.max(0, Math.min(1, (w * .72 - x) / 60));
      pen.save();
      if (inside) { pen.shadowColor = '#ff3b40'; pen.shadowBlur = 22 * inside; }
      for (let i = 0; i < 17; i++) {
        pen.fillStyle = inside ? 'rgba(255,' + Math.round(230 - 150 * inside) + ',' + Math.round(230 - 146 * inside) + ',1)' : 'rgba(214,220,232,.62)';
        const tall = row * (.52 + .3 * Math.abs(Math.sin(i * 2.3)));
        pen.fillRect(x + i * 7.5, y - tall, 3.6, tall);
      }
      pen.restore();
      if (inside) {
        const pad = 12 + (1 - inside) * 26, left = x - pad, right = x + 17 * 7.5 + pad - 4, top = y - row * .84 - pad, bottom = y + pad, arm = 14;
        pen.strokeStyle = 'rgba(255,82,87,' + inside + ')'; pen.lineWidth = 2;
        pen.beginPath();
        for (const [cx, dx] of [[left, 1], [right, -1]]) for (const [cy, dy] of [[top, 1], [bottom, -1]]) {
          pen.moveTo(cx + dx * arm, cy); pen.lineTo(cx, cy); pen.lineTo(cx, cy + dy * arm);
        }
        pen.stroke();
      }
    };
  });
  return <div className="bay-stage telemetry-stage"><canvas ref={canvas} aria-hidden="true"/></div>;
}
