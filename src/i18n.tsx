import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang, Status, Text } from './content/portfolio';

const ui = {
  skip: { cs: 'Přeskočit na projekty', en: 'Skip to projects' },
  navLabel: { cs: 'Hlavní navigace', en: 'Main navigation' },
  navAbout: { cs: 'Něco málo o mně', en: 'About' },
  navProjects: { cs: 'Projekty', en: 'Projects' },
  navContact: { cs: 'Kontakt', en: 'Contact' },
  menuOpen: { cs: 'Otevřít menu', en: 'Open menu' },
  menuClose: { cs: 'Zavřít menu', en: 'Close menu' },
  themeToDark: { cs: 'Přepnout na tmavý režim', en: 'Switch to dark mode' },
  themeToLight: { cs: 'Přepnout na světlý režim', en: 'Switch to light mode' },
  langSwitch: { cs: 'Switch to English', en: 'Přepnout do češtiny' },
  langCode: { cs: 'EN', en: 'CZ' },
  heroKicker: { cs: 'Software / Networks / IoT', en: 'Software / Networks / IoT' },
  heroLead: { cs: 'Software, Sítě a všechno mezi tím.', en: 'Software, Networks and everything in between.' },
  heroCopy: {
    cs: 'Studuji Softwarové inženírstvý na Univerzitě Hradec Králové. Píšu webové aplikace v Reactu a TypeScriptu a stavím zařízení s ESP32.',
    en: 'I study Softwarove Engineering at the University of Hradec Králové. I write web applications in React and TypeScript and build devices with the ESP32.',
  },
  heroProjects: { cs: 'Projekty', en: 'Projects' },
  heroCv: { cs: 'Stáhnout CV', en: 'Download CV (Czech)' },
  legendLabel: { cs: 'Stav projektů', en: 'Project status' },
  aboutTitle: { cs: 'Něco málo o mně', en: 'About' },
  aboutNote: { cs: 'Odkud jsem, co studuji a čemu se věnuji mimo programování.', en: 'Where I come from, what I study and what I do away from the keyboard.' },
  projectsTitle: { cs: 'Projekty', en: 'Projects' },
  readCase: { cs: 'Zjistit více...', en: 'Find out more...' },
  readCaseFull: { cs: 'Zjistit více', en: 'Find out more' },
  caseStudy: { cs: 'Zjistit více...', en: 'Find out more...' },
  factYear: { cs: 'Rok', en: 'Year' },
  factStatus: { cs: 'Stav', en: 'Status' },
  factTech: { cs: 'Technologie', en: 'Technologies' },
  close: { cs: 'Zavřít', en: 'Close' },
  loading: { cs: 'Načítám…', en: 'Loading…' },
  loadError: { cs: 'Nepodařilo se načíst.', en: 'Could not be loaded.' },
  retry: { cs: 'Zkusit znovu', en: 'Try again' },
  openPage: { cs: 'Otevřít jako stránku', en: 'Open as a page' },
  backToProjects: { cs: 'Zpět na projekty', en: 'Back to projects' },
  nextProject: { cs: 'Další projekt', en: 'Next project' },
  contactTitle: { cs: 'Kontakt', en: 'Contact' },
  contactNote: { cs: 'Ozvěte se e-mailem, telefonem nebo přes LinkedIn.', en: 'Get in touch by email, phone or LinkedIn.' },
  contactEmail: { cs: 'E-mail', en: 'Email' },
  contactPhone: { cs: 'Telefon', en: 'Phone' },
  contactCv: { cs: 'Životopis (PDF)', en: 'CV (PDF, Czech)' },
  footerSource: { cs: 'Zdrojový kód', en: 'Source code' },
  newWindow: { cs: 'otevře se v novém okně', en: 'opens in a new window' },
} satisfies Record<string, Text>;

export type UiKey = keyof typeof ui;

export const statusLabel: Record<Status, Text> = {
  done: { cs: 'Hotovo', en: 'Done' },
  active: { cs: 'Ve vývoji', en: 'In progress' },
  planned: { cs: 'V plánu', en: 'Planned' },
};

interface LangState { lang: Lang; setLang: (lang: Lang) => void }

const LangContext = createContext<LangState>({ lang: 'cs', setLang: () => undefined });
const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('cs');

  useClientLayoutEffect(() => {
    let stored: string | null = null;
    try { stored = localStorage.getItem('ap-lang'); } catch { stored = null; }
    if (stored === 'en') setLangState('en');
    delete document.documentElement.dataset.langPending;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try { localStorage.setItem('ap-lang', next); } catch { return; }
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useI18n() {
  const { lang, setLang } = useContext(LangContext);
  const t = useCallback((key: UiKey) => ui[key][lang], [lang]);
  const p = useCallback((text: Text) => text[lang], [lang]);
  return { lang, setLang, t, p };
}
