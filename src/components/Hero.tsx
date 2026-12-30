import { owner, projects, statuses } from '../content/portfolio';
import { statusLabel, useI18n } from '../i18n';
import { Icon } from './Icon';
import { Scene } from './Scene';
import { light } from './Tower';

export function Hero() {
  const { t, p } = useI18n();
  return <section className="hero" id="uvod" aria-labelledby="hero-name" tabIndex={-1}>
    <h1 id="hero-name" className="unseen">Adam Picka</h1>
    <Scene place="hero"/>
    <div className="hero-lamps" role="group" aria-label={t('towerLabel')} onPointerLeave={light()}>
      {[...statuses].reverse().map(status => <a key={status} className={'hero-lamp hero-lamp-' + status} href={'#status-' + status}
        onPointerEnter={light(status)} onFocus={light(status)} onBlur={light()}>
        <strong>{projects.filter(project => project.status === status).length}</strong>
        <span>{p(statusLabel[status])}</span>
      </a>)}
    </div>
    <div className="hero-body">
      <p>{t('heroCopy')}</p>
      <div className="actions">
        <a className="button button-primary" href="#projekty">{t('heroProjects')}</a>
        <a className="button" href={owner.cv} download="Adam-Picka-CV.pdf"><Icon name="download" size={18}/>{t('heroCv')}</a>
      </div>
    </div>
  </section>;
}
