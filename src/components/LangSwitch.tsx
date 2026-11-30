import { useI18n } from '../i18n';

function FlagCz() {
  return <svg viewBox="0 0 30 20" width="22" height="15" aria-hidden="true" focusable="false">
    <rect width="30" height="10" fill="#fff"/>
    <rect y="10" width="30" height="10" fill="#d7141a"/>
    <path d="M0 0 15 10 0 20Z" fill="#11457e"/>
  </svg>;
}

function FlagUk() {
  return <svg viewBox="0 0 60 30" width="22" height="15" aria-hidden="true" focusable="false">
    <clipPath id="flag-uk-shape"><path d="M0 0v30h60V0z"/></clipPath>
    <clipPath id="flag-uk-cross"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath>
    <g clipPath="url(#flag-uk-shape)">
      <path d="M0 0v30h60V0z" fill="#012169"/>
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6"/>
      <path d="M0 0l60 30m0-30L0 30" clipPath="url(#flag-uk-cross)" stroke="#c8102e" strokeWidth="4"/>
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10"/>
      <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6"/>
    </g>
  </svg>;
}

export function LangSwitch() {
  const { lang, setLang, t } = useI18n();
  const next = lang === 'cs' ? 'en' : 'cs';
  return <button type="button" className="lang-switch" onClick={() => setLang(next)} aria-label={t('langSwitch')} title={t('langSwitch')} lang={next}>
    {next === 'en' ? <FlagUk/> : <FlagCz/>}
    <span>{t('langCode')}</span>
  </button>;
}
