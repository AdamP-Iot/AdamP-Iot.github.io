import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';

const colour = { light: '#ffffff', dark: '#0a0a0a' };

function applyTheme(dark: boolean) {
  const theme = dark ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colour[theme]);
}

export function Switches() {
  const { lang, setLang, t } = useI18n();
  const [dark, setDark] = useState(true);
  const next = lang === 'cs' ? 'en' : 'cs';

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark');
    const sync = (event: StorageEvent) => {
      if (event.key !== 'ap-theme') return;
      applyTheme(event.newValue !== 'light');
      setDark(event.newValue !== 'light');
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  function toggle() {
    applyTheme(!dark);
    setDark(!dark);
    try { localStorage.setItem('ap-theme', dark ? 'light' : 'dark'); } catch { return; }
  }

  return <div className="switches">
    <button type="button" onClick={() => setLang(next)} aria-label={t('langCode') + ', ' + t('langSwitch')} title={t('langSwitch')} lang={next}>{t('langCode')}</button>
    <button type="button" onClick={toggle} aria-label={t(dark ? 'themeToLight' : 'themeToDark')} title={t(dark ? 'themeToLight' : 'themeToDark')}>
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M10 1.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor"/></svg>
    </button>
  </div>;
}
