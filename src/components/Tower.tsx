import { useEffect } from 'react';
import { projects, statuses, type Status } from '../content/portfolio';
import { statusLabel, useI18n } from '../i18n';

const topDown: Status[] = ['planned', 'active', 'done'];
const root = () => document.documentElement;

/** Which lamp is on lives on <html>, so the hall, the tower, the page light and the mark in the header always agree. */
export function useLamp() {
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
      let now: Status = 'done';
      for (const status of statuses) if (top('status-' + status) <= innerHeight * .55) now = status;
      if (top('kontakt') <= innerHeight * .5) now = 'done';
      root().dataset.lamp = now;
      if (top('o-mne') > 72) root().dataset.inHall = '';
      else delete root().dataset.inHall;
    };
    const queue = () => { frame ||= requestAnimationFrame(read); };
    read();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', queue); removeEventListener('resize', queue); };
  }, []);
}

export const light = (status?: Status) => () => {
  if (status) root().dataset.point = status;
  else delete root().dataset.point;
};

/** Stands beside the projects and lights them. */
export function Tower() {
  const { t, p } = useI18n();
  return <nav className="tower" aria-label={t('towerLabel')}>
    <div className="tower-body" aria-hidden="true">
      <img src="./media/tower-off.webp" alt="" width={246} height={1319} loading="lazy"/>
      {topDown.map(status => <img key={status} className={'tower-on tower-' + status} src={'./media/tower-' + status + '.webp'} alt="" width={246} height={1319} loading="lazy"/>)}
    </div>
    <ul onPointerLeave={light()}>
      {topDown.map(status => <li key={status}>
        <a href={'#status-' + status} onPointerEnter={light(status)} onFocus={light(status)} onBlur={light()}>
          <strong>{projects.filter(project => project.status === status).length}</strong>{p(statusLabel[status])}
        </a>
      </li>)}
    </ul>
  </nav>;
}
