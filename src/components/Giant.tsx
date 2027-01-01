import { useEffect, useRef, type CSSProperties } from 'react';
import { words } from '../letters';

/** Words stretched over the whole width. The sizes are worked out in CSS, so they fit even before any script runs. */
export function Giant({ text }: { text: string }) {
  const root = useRef<HTMLSpanElement>(null);
  const list = text.toUpperCase().split(' ');
  const boxes = list.map(word => words[word].box);
  const sum = (pick: (box: number[]) => number) => boxes.reduce((total, box) => total + pick(box), 0);
  const tall = Math.max(...boxes.map(box => -box[1]));

  // Letters duck a little under the mouse.
  useEffect(() => {
    const element = root.current;
    if (!element || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const letters = [...element.querySelectorAll('path')];
    const size = letters.map(() => 1);
    let frame = 0, x = 0, inside = false;
    const step = () => {
      let moving = false;
      const centres = letters.map(letter => { const box = letter.getBoundingClientRect(); return box.left + box.width / 2; });
      letters.forEach((letter, i) => {
        const goal = inside ? 1 - .16 * Math.exp(-(((centres[i] - x) / (innerWidth * .11)) ** 2)) : 1;
        size[i] += (goal - size[i]) * .12;
        if (Math.abs(goal - size[i]) > .0005) moving = true; else size[i] = goal;
        letter.style.transform = size[i] === 1 ? '' : 'scaleY(' + size[i].toFixed(4) + ')';
      });
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(step); };
    const move = (event: PointerEvent) => { if (event.pointerType === 'mouse') { inside = true; x = event.clientX; wake(); } };
    const leave = () => { inside = false; wake(); };
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(frame); element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', leave); };
  }, [text]);

  let index = 0;
  return <span className="giant" ref={root} aria-hidden="true" style={{ '--wide': sum(box => box[2]), '--tall': tall, '--stack': sum(box => -box[1]), '--count': list.length } as CSSProperties}>
    {list.map((word, n) => {
      const [left, top, width] = boxes[n];
      return <svg key={word} viewBox={[left, top, width, -top].join(' ')} preserveAspectRatio="none" focusable="false" style={{ '--w': width, '--h': -top } as CSSProperties}>
        {words[word].letters.map((shape, i) => <path key={i} d={shape} style={{ animationDelay: index++ * 45 + 'ms' }}/>)}
      </svg>;
    })}
  </span>;
}
