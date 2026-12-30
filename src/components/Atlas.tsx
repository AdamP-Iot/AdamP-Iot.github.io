import { useEffect, useRef } from 'react';

const FRAMES = 40, COLUMNS = 8;

/** The body from Muscle Atlas turns with the scroll. All the angles sit in one picture. */
export function Atlas() {
  const holder = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = holder.current!, sprite = body.current!;
    let frame = 0, seen = false, shown = 0, before = 0;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const paint = (now: number) => {
      frame = 0;
      const step = Math.min(60, now - before || 16); before = now;
      const r = box.getBoundingClientRect();
      const goal = (innerHeight - r.top) / (innerHeight + r.height) * FRAMES * 1.1 + 30;
      shown = shown ? shown + (goal - shown) * (1 - Math.exp(-step / 120)) : goal;
      const n = ((Math.round(shown) % FRAMES) + FRAMES) % FRAMES;
      sprite.style.backgroundPosition = (n % COLUMNS) / (COLUMNS - 1) * 100 + '% ' + (Math.floor(n / COLUMNS)) / (FRAMES / COLUMNS - 1) * 100 + '%';
      if (seen && Math.abs(goal - shown) > .05) wake();
    };
    const wake = () => { frame ||= requestAnimationFrame(paint); };
    const near = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { sprite.dataset.on = ''; near.disconnect(); } }, { rootMargin: '700px' });
    const watch = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen) wake(); });
    near.observe(box); watch.observe(box);
    const move = () => { if (seen) wake(); };
    if (!calm) addEventListener('scroll', move, { passive: true });
    return () => { cancelAnimationFrame(frame); near.disconnect(); watch.disconnect(); removeEventListener('scroll', move); };
  }, []);
  return <div className="bay-stage atlas-stage" ref={holder} aria-hidden="true"><div className="atlas-body" ref={body}/></div>;
}
