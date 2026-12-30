import { useEffect } from 'react';
import { projects, statuses, type Status } from '../content/portfolio';
import { statusLabel, useI18n } from '../i18n';

const lamp: Record<Status, string> = { planned: 'red', active: 'amber', done: 'green' };
const topDown: Status[] = ['planned', 'active', 'done'];
const root = () => document.documentElement;

/** Which lamp is on lives on <html>, so the tower and the small mark in the header always agree. */
export function useLamp() {
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
      let now: Status = 'done';
      for (const status of statuses) if (top('status-' + status) <= innerHeight * .5) now = status;
      if (top('kontakt') <= innerHeight * .2) now = 'done';
      root().dataset.lamp = now;
    };
    const queue = () => { frame ||= requestAnimationFrame(read); };
    read();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', queue); removeEventListener('resize', queue); };
  }, []);
}

const light = (status?: Status) => () => {
  if (status) root().dataset.point = status;
  else delete root().dataset.point;
};

export function Tower() {
  const { t, p } = useI18n();
  return <nav className="tower" aria-label={t('towerLabel')}>
    <div className="tower-body" aria-hidden="true">
      <img src="./media/tower-off.webp" alt="" width={360} height={1204}/>
      {topDown.map(status => <img key={status} className={'tower-on tower-' + status} src={'./media/tower-' + lamp[status] + '.webp'} alt="" width={360} height={1204}/>)}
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
