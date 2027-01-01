import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang, Status, Text } from './content/portfolio';

const ui = {
  skip: { cs: 'Přeskočit na obsah', en: 'Skip to content' },
  navLabel: { cs: 'Hlavní navigace', en: 'Main navigation' },
  menu: { cs: 'Menu', en: 'Menu' },
  navAbout: { cs: 'O mně', en: 'About' },
  navProjects: { cs: 'Projekty', en: 'Projects' },
  navResults: { cs: 'Soutěže a kurzy', en: 'Awards and courses' },
  navContact: { cs: 'Kontakt', en: 'Contact' },
  themeToDark: { cs: 'Přepnout na tmavý režim', en: 'Switch to dark mode' },
  themeToLight: { cs: 'Přepnout na světlý režim', en: 'Switch to light mode' },
  langSwitch: { cs: 'Switch to English', en: 'Přepnout do češtiny' },
  langCode: { cs: 'EN', en: 'CZ' },
  role: { cs: 'Student aplikované informatiky', en: 'Applied Informatics student' },
  motto: { cs: 'Software, sítě a všechno mezi tím.', en: 'Software, networks and everything in between.' },
  cv: { cs: 'Životopis (PDF)', en: 'CV (PDF, in Czech)' },
  aboutTitle: { cs: 'Něco málo o\u00a0mně', en: 'About me' },
  aboutLead: {
    cs: 'L2\u00a0switche ve výrobním prostředí firmy jsem konfiguroval ještě před maturitou.\nTeď studuji druhým rokem aplikovanou informatiku v Hradci Králové, mám za sebou tři kurzy od Cisca a mířím na správu sítí.\nA když mi něco chybí, postavím si to sám.',
    en: 'I was configuring L2\u00a0switches in a company’s production environment before I even finished secondary school.\nNow I am in my second year of Applied Informatics in Hradec Králové, I have three Cisco courses behind me and I am heading for network administration.\nAnd when something is missing, I build it myself.',
  },
  workTitle: { cs: 'Profesně', en: 'Work' },
  skillsTitle: { cs: 'Co ovládám', en: 'What I work with' },
  schoolTitle: { cs: 'Studium', en: 'Education' },
  lifeTitle: { cs: 'Osobní život', en: 'Outside work' },
  life: {
    cs: 'Pocházím ze Soběslavi. Po škole rád vyměním klávesnici za činky nebo plavecké brýle.',
    en: 'I come from Soběslav. After school I like to swap the keyboard for dumbbells or swimming goggles.',
  },
  lifeSport: {
    cs: 'Pravidelně chodím do posilovny, kde se věnuji silovému tréninku, a sportovně plavu.',
    en: 'I do strength training in the gym regularly and swim as a sport.',
  },
  lifeWeb: {
    cs: 'Weby a aplikace jsou taky koníček, dělám je ve volném čase a učím se na nich nové věci.',
    en: 'Websites and apps are a hobby too. I make them in my free time and learn new things on them.',
  },
  lifeRest: {
    cs: 'Angličtinu mám na profesionální úrovni (B2), domluvím se v ní v práci i na cestách. Řidičák skupiny B mám taky.',
    en: 'My English is at a professional level (B2), good enough for work and for travelling. I also have a category B driving licence.',
  },
  dogAlt: { cs: 'Adam s bernardýnem na podzimní procházce.', en: 'Adam with a St Bernard on an autumn walk.' },
  deskAlt: { cs: 'Pracovní stůl s notebookem, multimetrem, nářadím a spoustou kabelů.', en: 'A work desk with a laptop, a multimeter, tools and a lot of cables.' },
  portraitAlt: { cs: 'Portrét Adama Picky.', en: 'Portrait of Adam Picka.' },
  projectsTitle: { cs: 'Projekty', en: 'Projects' },
  more: { cs: 'Podrobnosti', en: 'Details' },
  resultsTitle: { cs: 'Soutěže a\u00a0kurzy', en: 'Achievements' },
  contactTitle: { cs: 'Kontakt', en: 'Contact' },
  email: { cs: 'E-mail', en: 'Email' },
  phone: { cs: 'Telefon', en: 'Phone' },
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

/** Czech does not leave a one-letter word at the end of a line. */
const tidy = (text: string) => text.replace(/(^|[ (\u00a0])([ksvzouaiKSVZOUAI]) /g, '$1$2\u00a0');

export function useI18n() {
  const { lang, setLang } = useContext(LangContext);
  const p = useCallback((text: Text) => tidy(text[lang]), [lang]);
  const t = useCallback((key: UiKey) => tidy(ui[key][lang]), [lang]);
  return { lang, setLang, t, p };
}
