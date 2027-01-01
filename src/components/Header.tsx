import { useEffect, useRef, useState } from 'react';
import { owner } from '../content/portfolio';
import { useI18n, type UiKey } from '../i18n';
import { Switches } from './Switches';

const sections: { id: string; label: UiKey }[] = [
  { id: 'o-mne', label: 'navAbout' },
  { id: 'projekty', label: 'navProjects' },
  { id: 'kurzy', label: 'navResults' },
  { id: 'kontakt', label: 'navContact' },
];

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      let current = '';
      for (const { id } of sections) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top < innerHeight * .4) current = id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = 'kontakt';
      setActive(current);
      header.current?.toggleAttribute('data-scrolled', scrollY > 24);
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) setOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [open]);

  return <header className="top" ref={header} data-open={open || undefined}>
    <a className="brand" href="#uvod" onClick={() => setOpen(false)}>{owner.name}</a>
    <nav id="menu" aria-label={t('navLabel')}>
      {sections.map(section => <a key={section.id} href={'#' + section.id} aria-current={active === section.id ? 'true' : undefined} onClick={() => setOpen(false)}>{t(section.label)}</a>)}
    </nav>
    <Switches/>
    <button type="button" className="menu-button" ref={button} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{t('menu')}</button>
  </header>;
}
