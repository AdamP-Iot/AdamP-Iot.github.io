import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import { Icon } from './Icon';

const themeColor = { light: '#f6f6f3', dark: '#0e0e0f' };

function applyTheme(dark: boolean) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? themeColor.dark : themeColor.light);
}

export function ThemeSwitch() {
  const { t } = useI18n();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark');
    const sync = (event: StorageEvent) => {
      if (event.key !== 'ap-theme') return;
      const next = event.newValue === 'dark';
      applyTheme(next);
      setDark(next);
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  function toggle() {
    const next = document.documentElement.dataset.theme !== 'dark';
    applyTheme(next);
    setDark(next);
    try { localStorage.setItem('ap-theme', next ? 'dark' : 'light'); } catch { return; }
  }

  return <button type="button" className="icon-button" onClick={toggle} aria-label={dark ? t('themeToLight') : t('themeToDark')} title={dark ? t('themeToLight') : t('themeToDark')}>
    <Icon name={dark ? 'sun' : 'moon'} size={18}/>
  </button>;
}
