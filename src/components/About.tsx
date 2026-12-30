import { Fragment, type ReactNode } from 'react';
import type { Text } from '../content/portfolio';
import { useI18n } from '../i18n';

interface Row {
  id: string;
  title: Text;
  image: string;
  width: number;
  height: number;
  alt: Text;
  paragraphs: Text[];
}

const rows: Row[] = [
  {
    id: '1',
    title: { cs: 'Kdo vlastně jsem?', en: 'Who am I?' },
    image: 'studium', width: 900, height: 1600,
    alt: { cs: 'Adam s bernardýnem na podzimní procházce.', en: 'Adam with a St Bernard on an autumn walk.' },
    paragraphs: [
      {
        cs: 'Pocházím ze **Soběslavi** a studuji druhým rokem Aplikovanou informatiku na Fakultě informatiky a managementu Univerzity Hradec Králové.',
        en: 'I come from **Soběslav** and I am in my second year of Applied Informatics at the Faculty of Informatics and Management, University of Hradec Králové.',
      },
      {
        cs: 'V roce 2025 jsem odmaturoval na COPce v Sezimově Ústí v oboru Informační technologie a správa sítí.',
        en: 'In 2025 I graduated from COP in Sezimovo Ústí, in Information Technology and Network Administration.',
      },
    ],
  },
  {
    id: '2',
    title: { cs: 'Technické zkušenosti', en: 'Technical experience' },
    image: 'technika', width: 900, height: 1200,
    alt: { cs: 'Pracovní stůl s notebookem, multimetrem, nářadím a spoustou kabelů.', en: 'A work desk with a laptop, a multimeter, tools and a lot of cables.' },
    paragraphs: [
      {
        cs: 'Na stáži v **Röchling Industrial** v Táboře jsem připravoval počítače s Windows, pomáhal se správou sítě a řešil požadavky uživatelů.',
        en: 'During my internship at **Röchling Industrial** in Tábor I prepared Windows computers, helped with network administration and handled user requests.',
      },
      {
        cs: 'Hardware a IoT jsem propojil v maturitním projektu **BeaconNet**. Vyvinul jsem zařízení s ESP32, které sleduje světelnou signalizaci výrobní linky.',
        en: 'I brought hardware and IoT together in my graduation project, **BeaconNet**: an ESP32 device that monitors the signal tower of a production line.',
      },
      {
        cs: 'Programuji v **C++, C#, Javě a Pythonu**. Webové aplikace vyvíjím v **Reactu a TypeScriptu**.',
        en: 'I program in **C++, C#, Java and Python**. I build web applications in **React and TypeScript**.',
      },
    ],
  },
  {
    id: '3',
    title: { cs: 'A co dělám ve volném čase?', en: 'Away from the keyboard' },
    image: 'plavani', width: 900, height: 1600,
    alt: { cs: 'Adam zezadu na slunné terase.', en: 'Adam from behind on a sunny terrace.' },
    paragraphs: [
      {
        cs: 'Po škole rád vyměním klávesnici za činky nebo plavecké brýle. Pravidelně chodím do **posilovny**, kde se věnuji silovému tréninku, a **sportovně plavu**. Čas od času je potřeba změna.',
        en: 'After school I happily swap the keyboard for dumbbells or swimming goggles. I do strength training in the gym regularly and swim as a sport. It is good to have a change every now and then.',
      },
    ],
  },
];

function rich(text: string): ReactNode {
  return text.split('**').map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : <Fragment key={index}>{part}</Fragment>);
}

export function About() {
  const { t, p } = useI18n();
  const [who, tech, free] = rows;
  const photo = (row: Row) => <img className={'photo photo-' + row.image} src={'./media/about-' + row.image + '.webp'} alt={p(row.alt)} width={row.width} height={row.height} loading="lazy" decoding="async"/>;
  const text = (row: Row) => <div className="about-text">
    <h3>{p(row.title)}</h3>
    {row.paragraphs.map(paragraph => <p key={paragraph.cs}>{rich(p(paragraph))}</p>)}
  </div>;
  return <section className="about" id="o-mne" aria-labelledby="about-title" tabIndex={-1}>
    <h2 id="about-title">{t('aboutTitle')}</h2>
    <article className="about-row about-who">
      <img className="photo photo-portrait" src="./media/portrait.webp" width="800" height="960" alt={t('portraitAlt')} loading="lazy" decoding="async"/>
      {text(who)}
      {photo(who)}
    </article>
    <article className="about-row about-tech">{photo(tech)}{text(tech)}</article>
    <article className="about-row about-free">{photo(free)}{text(free)}</article>
  </section>;
}
