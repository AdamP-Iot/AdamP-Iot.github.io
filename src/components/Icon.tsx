import type { ReactNode } from 'react';

const shapes = {
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/></>,
  moon: <path d="M20.5 13a8.5 8.5 0 0 1-9.4-9.5 9 9 0 1 0 9.4 9.5Z"/>,
  menu: <path d="M3 7h18M3 12h18M3 17h18"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  pin: <><path d="M19 10c0 4.8-7 11-7 11S5 14.8 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/></>,
  github: <path d="M9 20.6c-4 .9-4-1.8-5.7-2.2m11.8 3v-3.1a2.8 2.8 0 0 0-.8-2.1c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.3 4.4 4.4 0 0 0-.1-3.3s-1.1-.3-3.6 1.3a12 12 0 0 0-6.5 0C5.8 3.3 4.7 3.6 4.7 3.6a4.4 4.4 0 0 0-.1 3.3 4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.8 5.7 5.5 6a2.8 2.8 0 0 0-.8 2.1v3.1"/>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18m-9-9a16 16 0 0 1 0 18 16 16 0 0 1 0-18Z"/></>,
  award: <><circle cx="12" cy="8.5" r="5.2"/><path d="m8.5 12.5-2 8 5.5-2.8 5.5 2.8-2-8"/></>,
  card: <><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.6-2 5.4-2 6 0m3-6h4m-4 4h3"/></>,
  arrow: <path d="M5 12h14m-5-5 5 5-5 5"/>,
  arrowDown: <path d="M12 5v14m-5-5 5 5 5-5"/>,
  arrowLeft: <path d="M19 12H5m5 5-5-5 5-5"/>,
  external: <path d="M14 4h6v6m0-6-9 9m7 1v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof shapes;

export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{shapes[name]}</svg>;
}
