import { Fragment, type ReactNode } from 'react';
import type { Text } from '../content/portfolio';
import { useI18n } from '../i18n';

interface Row {
  id: string;
  title: Text;
  image: string;
  width: number;
  height: number;
  focus: string;
  paragraphs: Text[];
}

const rows: Row[] = [
  {
    id: '1',
    title: { cs: 'Kdo vlastně jsem?', en: 'Who am I?' },
    image: 'studium', width: 900, height: 1600, focus: '50% 42%',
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
    image: 'technika', width: 900, height: 1200, focus: '50% 30%',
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
    image: 'plavani', width: 900, height: 1600, focus: '50% 12%',
    paragraphs: [
      {
        cs: 'Po škole rád vyměním klávesnici za činky nebo plavecké brýle. Pravidelně chodím do **posilovny**, kde se věnuji silovému tréninku, a **sportovně plavu**. Je třeba mít změnu čas od času',
        en: 'After school I happily swap the keyboard for dumbbells or swimming goggles. I do strength training in the gym regularly and swim as a sport. TIts good to have a change every now and then ',
      },
    ],
  },
];

function rich(text: string): ReactNode {
  return text.split('**').map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : <Fragment key={index}>{part}</Fragment>);
}

export function About() {
  const { t, p } = useI18n();
  return <section className="about shell" id="o-mne" aria-labelledby="about-title" tabIndex={-1}>
    <header className="section-head" data-reveal>
      <h2 id="about-title">{t('aboutTitle')}</h2>
    </header>
    <div className="about-rows">
      {rows.map(row => <article className="about-row" key={row.id} data-reveal>
        <div className="about-photo">
          <img src={'./media/about-' + row.image + '.webp'} alt="" width={row.width} height={row.height} style={{ objectPosition: row.focus }} loading="lazy" decoding="async"/>
        </div>
        <div className="about-copy">
          <h3>{p(row.title)}</h3>
          {row.paragraphs.map(paragraph => <p key={paragraph.cs}>{rich(p(paragraph))}</p>)}
        </div>
      </article>)}
    </div>
  </section>;
}
