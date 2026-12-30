import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang, Status, Text } from './content/portfolio';

const ui = {
  skip: { cs: 'Přeskočit na projekty', en: 'Skip to projects' },
  navLabel: { cs: 'Hlavní navigace', en: 'Main navigation' },
  navAbout: { cs: 'O mně', en: 'About' },
  navProjects: { cs: 'Projekty', en: 'Projects' },
  navContact: { cs: 'Kontakt', en: 'Contact' },
  menuOpen: { cs: 'Otevřít menu', en: 'Open menu' },
  menuClose: { cs: 'Zavřít menu', en: 'Close menu' },
  themeToDark: { cs: 'Zhasnout v hale (tmavý režim)', en: 'Turn the hall lights off (dark mode)' },
  themeToLight: { cs: 'Rozsvítit v hale (světlý režim)', en: 'Turn the hall lights on (light mode)' },
  langSwitch: { cs: 'Switch to English', en: 'Přepnout do češtiny' },
  langCode: { cs: 'EN', en: 'CZ' },
  heroCopy: { cs: 'Studuji druhým rokem aplikovanou informatiku na Univerzitě Hradec Králové. Ve volném čase stavím weby, aplikace a zařízení s ESP32. Jedno z nich sleduje signální sloup na výrobní lince, proto tu jeden stojí taky.', en: 'I am in my second year of Applied Informatics at the University of Hradec Králové. In my free time I build websites, apps and devices with the ESP32. One of them watches a signal tower on a production line, which is why there is one standing here too.' },
  heroProjects: { cs: 'Projekty', en: 'Projects' },
  heroCv: { cs: 'Životopis (PDF)', en: 'CV (PDF, in Czech)' },
  aboutTitle: { cs: 'Něco málo o mně', en: 'About' },
  projectsTitle: { cs: 'Projekty', en: 'Projects' },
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
  contactEmail: { cs: 'E-mail', en: 'Email' },
  contactPhone: { cs: 'Telefon', en: 'Phone' },
  footerSource: { cs: 'Zdrojový kód', en: 'Source code' },
  newWindow: { cs: 'otevře se v novém okně', en: 'opens in a new window' },
  navHobby: { cs: 'Koníček', en: 'Hobby' },
  towerLabel: { cs: 'Projekty podle stavu', en: 'Projects by status' },
  portraitAlt: { cs: 'Portrét Adama Picky', en: 'Portrait of Adam Picka' },
  hobbyTitle: { cs: 'Weby a software jako koníček', en: 'Websites and software as a hobby' },
  hobbyWhy: { cs: 'Weby a aplikace dělám ve volném čase a učím se na nich nové věci. Muscle Atlas vznikl, protože kamarádi v posilovně nevěděli, jak trénovat některé svaly. Teď pracuji na Sponty, aplikaci, přes kterou se lidé v okolí domluví na společné aktivitě.', en: 'I make websites and apps in my free time and use them to learn new things. Muscle Atlas started because friends at the gym did not know how to train certain muscles. Now I am working on Sponty, an app that helps people nearby arrange an activity together.' },
  hobbyNote: { cs: 'Všechno na téhle stránce jsou osobní nebo školní projekty a nic tu neprodávám.', en: 'Everything on this page is a personal or school project, and nothing here is for sale.' },
  hobbyGithub: { cs: 'Co je veřejné, najdete na GitHubu.', en: 'The public code is on GitHub.' },
  toolsWeb: { cs: 'Weby a aplikace', en: 'Websites and apps' },
  toolsServer: { cs: 'Server a data', en: 'Server and data' },
  toolsHardware: { cs: 'Hardware', en: 'Hardware' },
  toolsNow: { cs: 'Teď se učím', en: 'Learning now' },
  toolsNowText: { cs: 'backend v .NET a správu sítí', en: 'back-end development in .NET and networking' },
  boardAlt: { cs: 'Vývojová deska s ESP32 a barevnými vodiči na stole, 3D vizualizace.', en: 'An ESP32 development board with coloured wires on a workbench, 3D render.' },
  spontyRough: { cs: 'Před schválením vidíte jen přibližné místo.', en: 'Before you are accepted you see only a rough area.' },
  spontyAsked: { cs: 'Organizátor schvaluje…', en: 'The organiser is deciding…' },
  spontyExact: { cs: 'Schváleno. Teď vidíte přesné místo setkání.', en: 'Accepted. Now you see the exact meeting point.' },
  spontyAsk: { cs: 'Požádat o účast', en: 'Ask to join' },
  spontyAgain: { cs: 'Zkusit znovu', en: 'Try it again' },
  madeWith: { cs: 'Technologie:', en: 'Made with' },
  footerNote: { cs: 'Osobní web studenta, 2026.', en: 'A student\'s personal site, 2026.' },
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
