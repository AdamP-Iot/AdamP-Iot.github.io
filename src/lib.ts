import { useEffect, type RefObject } from 'react';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Runs a canvas drawing only while it is on the screen. With reduced motion it draws one still frame. */
export function useDrawing(ref: RefObject<HTMLCanvasElement | null>, make: (pen: CanvasRenderingContext2D) => (now: number, width: number, height: number) => void, deps: unknown[] = []) {
  useEffect(() => {
    const canvas = ref.current;
    const pen = canvas?.getContext('2d');
    if (!canvas || !pen) return;
    const draw = make(pen);
    let frame = 0, seen = false;
    const paint = (now: number) => {
      frame = 0;
      const scale = Math.min(devicePixelRatio, 2);
      const width = canvas.clientWidth, height = canvas.clientHeight;
      if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
      }
      pen.setTransform(scale, 0, 0, scale, 0, 0);
      draw(now, width, height);
      if (seen && !calm()) frame = requestAnimationFrame(paint);
    };
    const watch = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (seen && !frame) frame = requestAnimationFrame(paint);
    });
    watch.observe(canvas);
    return () => { seen = false; cancelAnimationFrame(frame); watch.disconnect(); };
  }, deps);
}

/** The same "random" numbers every time, so the drawing does not change between visits. */
export function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
