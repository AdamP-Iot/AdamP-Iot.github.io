import { useEffect, useRef, useState } from 'react';
import { useI18n, type UiKey } from '../i18n';
import { Icon } from './Icon';
import { LangSwitch } from './LangSwitch';
import { ThemeSwitch } from './ThemeSwitch';

const sections: { id: string; label: UiKey }[] = [
  { id: 'o-mne', label: 'navAbout' },
  { id: 'konicek', label: 'navHobby' },
  { id: 'projekty', label: 'navProjects' },
  { id: 'kontakt', label: 'navContact' },
];

export function Brand({ href = '#uvod' }: { href?: string }) {
  return <a className="brand" href={href}>
    <span className="brand-mark" aria-hidden="true"><i/><i/><i/></span>
    <span>Adam Picka</span>
  </a>;
}

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function updateSection() {
      const threshold = (header.current?.offsetHeight ?? 72) + Math.min(innerHeight * .3, 240);
      let current = '';
      for (const { id } of sections) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= threshold) current = id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = 'kontakt';
      setActive(current);
    }
    updateSection();
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', updateSection);
    const desktop = matchMedia('(min-width: 52rem)');
    const resetMenu = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener('change', resetMenu);
    return () => {
      window.removeEventListener('scroll', updateSection);
      window.removeEventListener('resize', updateSection);
      desktop.removeEventListener('change', resetMenu);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') { setOpen(false); menu.current?.focus(); }
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', escape); };
  }, [open]);

  return <header className="masthead" ref={header}>
    <div className="header-inner">
      <div onClick={() => setOpen(false)}><Brand/></div>
      <div className="header-actions">
        <nav aria-label={t('navLabel')} id="site-nav" data-open={open || undefined}>
          {sections.map(section => <a key={section.id} href={'#' + section.id} aria-current={active === section.id ? 'location' : undefined} onClick={() => {
            setOpen(false);
            if (open) document.getElementById(section.id)?.focus({ preventScroll: true });
          }}>{t(section.label)}</a>)}
        </nav>
        <LangSwitch/>
        <ThemeSwitch/>
        <button type="button" className="icon-button menu-switch" ref={menu} aria-expanded={open} aria-controls="site-nav" aria-label={open ? t('menuClose') : t('menuOpen')} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} size={18}/>
        </button>
      </div>
    </div>
  </header>;
}
