import { useEffect } from 'react';

export function useReveal() {
  useEffect(() => {
    document.documentElement.dataset.booted = '';
    const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-in])')];
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      items.forEach(item => { item.dataset.in = ''; });
      return;
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.in = '';
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}
