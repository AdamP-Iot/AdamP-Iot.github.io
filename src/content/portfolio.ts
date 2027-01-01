export type Lang = 'cs' | 'en';
export type Text = Record<Lang, string>;
export type Status = 'done' | 'active' | 'planned';
export type ProjectId = 'beaconnet' | 'novamoda' | 'muscle-atlas' | 'sponty' | 'opentelemetry';

export const owner = {
  name: 'Adam Picka',
  email: 'adam.picka2@seznam.cz',
  phone: '+420 773 775 849',
  tel: '+420773775849',
  github: 'https://github.com/AdamP-Iot',
  linkedin: 'https://www.linkedin.com/in/adam-picka-798194388/',
  cv: './Adam-Picka-CV.pdf',
};

export interface Project {
  id: ProjectId;
  name: Text;
  status: Status;
  year: string;
  text: Text;
  info: Text;
  more: Text;
  visit?: { label: Text; url: string };
  technologies: Text[];
  image?: { file: string; width: number; height: number; alt: Text };
}

export interface CaseStudy {
  id: ProjectId;
  lead: Text;
  facts?: { label: Text; value: Text }[];
  sections: { title: Text; body: Record<Lang, string[]> }[];
  note?: { label: Text; text: Text };
  links: { label: Text; url: string }[];
}

const same = (value: string): Text => ({ cs: value, en: value });

export const projects: Project[] = [
  {
    id: 'muscle-atlas',
    name: same('Muscle Atlas'),
    status: 'active',
    year: '2026',
    text: {
      cs: 'Kamarádi v posilovně nevěděli, jak některé svaly trénovat, tak jsem jim začal dělat 3D atlas. U každého z 31 svalů ukáže, kam se upíná, co dělá a jak vypadá cvik, který ho zatíží.',
      en: 'Friends at the gym did not know how to train certain muscles, so I started making them a 3D atlas. For each of 31 muscles it shows where it attaches, what it does and which exercise works it.',
    },
    info: { cs: '2026, pořád na něm dělám. React, TypeScript, Three.js.', en: '2026, still working on it. React, TypeScript, Three.js.' },
    more: { cs: 'Jak vznikl', en: 'How it is made' },
    visit: { label: { cs: 'Otevřít atlas', en: 'Open the atlas' }, url: 'https://muscle-atlas-adamp.vercel.app/' },
    technologies: [same('React'), same('TypeScript'), same('Three.js'), same('Node.js'), same('Redis')],
    image: {
      file: './media/muscle-atlas.webp', width: 1440, height: 900,
      alt: {
        cs: 'Muscle Atlas: 3D model zad s červeně zvýrazněnými rombickými svaly a vedle něj seznam cviků.',
        en: 'Muscle Atlas: a 3D model of the back with the rhomboids highlighted in red and a list of exercises beside it.',
      },
    },
  },
  {
    id: 'beaconnet',
    name: same('BeaconNet'),
    status: 'done',
    year: '2025',
    text: {
      cs: 'Výrobní linka hlásí stav světlem na sloupu. Vidí ho ale jen ten, kdo zrovna stojí u ní. Na maturitu jsem proto navrhl a sestavil zařízení s ESP32, které sloup hlídá.',
      en: 'A production line reports its status with a light tower, but only the people standing next to it can see it. So for my graduation project I designed and built an ESP32 device that watches the tower.',
    },
    info: { cs: '2025, hotovo. V krajském kole SOČ z toho bylo třetí místo.', en: '2025, done. It came third in the regional round of SOČ, a Czech student research competition.' },
    more: { cs: 'Jak to funguje', en: 'How it works' },
    technologies: [same('ESP32'), same('IoT'), same('Open source')],
    image: {
      file: './media/beaconnet.webp', width: 642, height: 857,
      alt: {
        cs: 'Zeleně svítící signální sloup na výrobní lince Röchling Industrial.',
        en: 'A signal tower lit green on a Röchling Industrial production line.',
      },
    },
  },
  {
    id: 'sponty',
    name: same('Sponty'),
    status: 'active',
    year: '2026',
    text: {
      cs: 'Aplikace pro chvíle, kdy máš čas a nemáš s kým jít. Někdo založí setkání, lidi z okolí se přihlásí. Přesné místo uvidí až ten, koho organizátor přijme. První pilot chci udělat v Hradci.',
      en: 'An app for when you have time and nobody to go with. Someone sets up a meetup and people nearby ask to join. Only those the organiser accepts see the exact place. I want to run the first pilot in Hradec Králové.',
    },
    info: { cs: '2026, rozdělané. React, TypeScript, Supabase.', en: '2026, in progress. React, TypeScript, Supabase.' },
    more: { cs: 'Víc o Sponty', en: 'More about Sponty' },
    technologies: [same('React'), same('TypeScript'), same('Supabase')],
  },
  {
    id: 'novamoda',
    name: same('NovaModa'),
    status: 'done',
    year: '2025',
    text: {
      cs: 'Můj úplně první web. Školní obchod se streetwearem, ve kterém si nejde nic koupit. Bez frameworku, od první řádky sám. Nechávám ho tu, aby bylo vidět, odkud jsem začínal.',
      en: 'My very first website. A school project: a streetwear shop where you cannot buy anything. No framework, written by me from the first line. I keep it here to show where I started.',
    },
    info: { cs: '2025, hotovo. HTML, CSS, JavaScript.', en: '2025, done. HTML, CSS, JavaScript.' },
    more: { cs: 'Z čeho se skládá', en: 'What it is made of' },
    visit: { label: { cs: 'Podívat se', en: 'Take a look' }, url: 'https://lide.uhk.cz/fim/student/pickaad1/' },
    technologies: [same('HTML'), same('CSS'), same('JavaScript')],
    image: {
      file: './media/novamoda.webp', width: 1280, height: 500,
      alt: {
        cs: 'Úvodní stránka NovaModa s oranžovým nadpisem Tvůj street wear.',
        en: 'The NovaModa home page with the orange headline Tvůj street wear.',
      },
    },
  },
  {
    id: 'opentelemetry',
    name: { cs: 'Bakalářka', en: 'Thesis' },
    status: 'planned',
    year: '2026/27',
    text: {
      cs: 'Budu hledat podezřelé události v datech z OpenTelemetry, tedy v logách a metrikách.',
      en: 'For my bachelor’s thesis I will look for suspicious events in OpenTelemetry data, that is in logs and metrics.',
    },
    info: { cs: '2026/27, v plánu.', en: '2026/27, planned.' },
    more: { cs: 'Co mám v plánu', en: 'What the plan is' },
    technologies: [same('OpenTelemetry'), { cs: 'logy', en: 'logs' }, { cs: 'metriky', en: 'metrics' }],
  },
];

export const projectById = (id: string) => projects.find(project => project.id === id);

export const cv: { when: Text; where: Text; what: Text }[] = [
  {
    when: { cs: 'od 2025', en: 'since 2025' },
    where: { cs: 'Univerzita Hradec Králové', en: 'University of Hradec Králové' },
    what: { cs: 'Aplikovaná informatika, druhý ročník', en: 'Applied Informatics, second year' },
  },
  {
    when: same('2025'),
    where: same('COP Sezimovo Ústí'),
    what: { cs: 'Maturita, informační technologie a správa sítí', en: 'Secondary school, information technology and network administration' },
  },
  {
    when: same('2025'),
    where: same('SOČ'),
    what: { cs: 'Třetí místo v krajském kole s BeaconNetem', en: 'Third place in the regional round with BeaconNet' },
  },
  {
    when: { cs: 'stáž', en: 'internship' },
    where: { cs: 'Röchling Industrial, Tábor', en: 'Röchling Industrial, Tábor' },
    what: { cs: 'Připravoval jsem počítače s Windows, pomáhal se sítí a řešil, co lidem nešlo', en: 'I prepared Windows computers, helped with the network and sorted out whatever was not working for people' },
  },
];
