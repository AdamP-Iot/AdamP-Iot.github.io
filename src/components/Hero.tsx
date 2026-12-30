import { owner } from '../content/portfolio';
import { useI18n } from '../i18n';
import { Icon } from './Icon';

export function Hero() {
  const { t } = useI18n();
  return <section className="hero" id="uvod" aria-labelledby="hero-name" tabIndex={-1}>
    <h1 id="hero-name">Adam Picka</h1>
    <img className="portrait" src="./media/portrait.webp" width="800" height="960" alt={t('portraitAlt')} fetchPriority="high"/>
    <div className="hero-body">
      <p>{t('heroCopy')}</p>
      <div className="actions">
        <a className="button button-primary" href="#projekty">{t('heroProjects')}</a>
        <a className="button" href={owner.cv} download="Adam-Picka-CV.pdf"><Icon name="download" size={18}/>{t('heroCv')}</a>
      </div>
    </div>
  </section>;
}
