import { owner } from '../content/portfolio';
import { useI18n } from '../i18n';

export function Hobby() {
  const { t } = useI18n();
  return <section className="hobby" id="konicek" aria-labelledby="hobby-title" tabIndex={-1}>
    <h2 id="hobby-title">{t('hobbyTitle')}</h2>
    <div className="hobby-text">
      <p>{t('hobbyWhy')}</p>
      <p>{t('hobbyNote')} <a href={owner.github}>{t('hobbyGithub')}</a></p>
    </div>
    <dl className="tools">
      <div><dt>{t('toolsWeb')}</dt><dd>React, TypeScript, HTML, CSS</dd></div>
      <div><dt>{t('toolsServer')}</dt><dd>Node.js, Supabase, Redis, SQL</dd></div>
      <div><dt>{t('toolsHardware')}</dt><dd>ESP32, Raspberry Pi, C++</dd></div>
      <div><dt>{t('toolsNow')}</dt><dd>{t('toolsNowText')}</dd></div>
    </dl>
  </section>;
}
