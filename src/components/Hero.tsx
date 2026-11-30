import { useState } from 'react';
import { owner, projects, statuses, type Status } from '../content/portfolio';
import { statusLabel, useI18n } from '../i18n';
import { Icon } from './Icon';
import { Led, SignalTower } from './SignalTower';

export function Hero() {
  const { t, p } = useI18n();
  const [focus, setFocus] = useState<Status>();
  const count = (status: Status) => projects.filter(project => project.status === status).length;

  return <section className="hero" id="uvod" aria-labelledby="hero-name" tabIndex={-1}>
    <div className="shell hero-inner">
      <div className="hero-top">
        <p className="kicker">{t('heroKicker')}</p>
        <p className="location"><Icon name="pin" size={15}/>Soběslav / Hradec Králové</p>
      </div>
      <h1 id="hero-name" className="hero-name"><span className="line"><span>Adam</span></span><span className="line"><span>Picka</span></span></h1>
      <div className="hero-body">
        <p className="hero-lead">{t('heroLead')}</p>
        <p className="hero-copy">{t('heroCopy')}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projekty">{t('heroProjects')}<Icon name="arrowDown" size={18}/></a>
          <a className="button" href={owner.cv} download="Adam-Picka-CV.pdf"><Icon name="download" size={18}/>{t('heroCv')}</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="portrait">
          <img src="./media/adam-picka.webp" width="1254" height="1254" alt="Adam Picka" fetchPriority="high"/>
        </div>
        <SignalTower intro focus={focus} className="hero-tower"/>
        <div className="legend">
          <p className="legend-title">{t('projectsTitle')}</p>
          <ul aria-label={t('legendLabel')} onPointerLeave={() => setFocus(undefined)}>
            {statuses.map(status => <li key={status}>
              <a href={'#status-' + status} onPointerEnter={() => setFocus(status)} onFocus={() => setFocus(status)} onBlur={() => setFocus(undefined)}>
                <Led status={status}/><span>{p(statusLabel[status])}</span><b>{count(status)}</b>
              </a>
            </li>)}
          </ul>
        </div>
      </div>
    </div>
    <div className="beam" aria-hidden="true"/>
  </section>;
}