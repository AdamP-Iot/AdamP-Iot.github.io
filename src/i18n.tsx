import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang, Status, Text } from './content/portfolio';

const ui = {
  skip: { cs: 'Přeskočit na projekty', en: 'Skip to projects' },
  navLabel: { cs: 'Hlavní navigace', en: 'Main navigation' },
  navProjects: { cs: 'Projekty', en: 'Projects' },
  navCv: { cs: 'Životopis', en: 'CV' },
  navHobby: { cs: 'Koníček', en: 'Hobby' },
  navContact: { cs: 'Kontakt', en: 'Contact' },
  themeToDark: { cs: 'Přepnout na černé pozadí', en: 'Switch to a black background' },
  themeToLight: { cs: 'Přepnout na bílé pozadí', en: 'Switch to a white background' },
  langSwitch: { cs: 'Switch to English', en: 'Přepnout do češtiny' },
  langCode: { cs: 'EN', en: 'CZ' },
  hello: {
    cs: 'Studuju aplikovanou informatiku v Hradci Králové. Weby, aplikace a zařízení s ESP32 dělám ve volném čase, protože mě to baví.',
    en: 'I study Applied Informatics in Hradec Králové. I make websites, apps and ESP32 devices in my free time, because I enjoy it.',
  },
  cvTitle: { cs: 'Životopis', en: 'CV' },
  cvSkills: {
    cs: 'Programuju v C++, C#, Javě a Pythonu. Weby píšu v Reactu a TypeScriptu. Teď se učím backend v .NET a správu sítí.',
    en: 'I program in C++, C#, Java and Python. I write websites in React and TypeScript. Right now I am learning back-end development in .NET and networking.',
  },
  cvFile: { cs: 'Celý životopis v PDF', en: 'Full CV in PDF (in Czech)' },
  hobbyTitle: { cs: 'Po škole', en: 'After school' },
  hobbySport: {
    cs: 'Pocházím ze Soběslavi. Po škole vyměním klávesnici za činky nebo plavecké brýle: do posilovny chodím pravidelně a sportovně plavu.',
    en: 'I come from Soběslav. After school I swap the keyboard for dumbbells or swimming goggles: I go to the gym regularly and swim as a sport.',
  },
  hobbyWeb: {
    cs: 'I weby jsou koníček. Všechno tady je osobní nebo školní projekt a nic neprodávám.',
    en: 'Websites are a hobby too. Everything here is a personal or school project, and nothing is for sale.',
  },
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
