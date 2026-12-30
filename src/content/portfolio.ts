export type Lang = 'cs' | 'en';
export type Text = Record<Lang, string>;
export type Status = 'done' | 'active' | 'planned';
export type ProjectId = 'beaconnet' | 'novamoda' | 'muscle-atlas' | 'sponty' | 'opentelemetry';

export const statuses: Status[] = ['done', 'active', 'planned'];

export const owner = {
  name: 'Adam Picka',
  email: 'adam.picka2@seznam.cz',
  phone: '+420 773 775 849',
  tel: '+420773775849',
  github: 'https://github.com/AdamP-Iot',
  linkedin: 'https://www.linkedin.com/in/adam-picka-798194388/',
  repository: 'https://github.com/AdamP-Iot/adamp-iot.github.io',
  cv: './Adam-Picka-CV.pdf',
};

export interface Project {
  id: ProjectId;
  name: Text;
  status: Status;
  year?: string;
  category: Text;
  label?: Text;
  summary: Text;
  highlight?: Text;
  technologies: Text[];
  image?: { file: string; width: number; height: number; alt: Text };
}

export interface CaseStudy {
  id: ProjectId;
  lead: Text;
  facts?: { label: Text; value: Text }[];
  sections: { title: Text; body: Record<Lang, string[]> }[];
  note?: { label: Text; text: Text };
  links: { label: Text; url: string; icon: 'globe' | 'github' | 'award' }[];
}

const same = (value: string): Text => ({ cs: value, en: value });

export const projects: Project[] = [
  {
    id: 'beaconnet',
    name: same('BeaconNet'),
    status: 'done',
    year: '2025',
    category: { cs: 'Průmyslové IoT', en: 'Industrial IoT' },
    label: { cs: 'Maturitní práce', en: 'Graduation project' },
    summary: {
      cs: 'Zařízení s ESP32, které hlídá signální sloup výrobní linky. O stavu linky tak ví i ten, kdo zrovna nestojí u stroje.',
      en: 'An ESP32 device that watches the signal tower of a production line, so people know its status even when they are not at the machine.',
    },
    highlight: { cs: '3. místo v krajském kole SOČ 2025', en: '3rd place in the 2025 regional round of SOČ' },
    technologies: [same('ESP32'), same('IoT'), same('Open source')],
    image: {
      file: './media/beaconnet.webp', width: 644, height: 857,
      alt: {
        cs: 'Zeleně svítící signální sloup na výrobní lince Röchling Industrial.',
        en: 'A signal tower lit green on a Röchling Industrial production line.',
      },
    },
  },
  {
    id: 'novamoda',
    name: same('NovaModa'),
    status: 'done',
    year: '2025',
    category: { cs: 'Webový vývoj', en: 'Web development' },
    label: { cs: 'Školní projekt', en: 'School project' },
    summary: {
      cs: 'Můj první web: ukázkový obchod se streetwearem, bez frameworku.',
      en: 'My first website: a demo streetwear shop, written without a framework.',
    },
    technologies: [same('HTML5'), same('CSS'), same('JavaScript')],
    image: {
      file: './media/novamoda.webp', width: 1280, height: 500,
      alt: {
        cs: 'Úvodní stránka NovaModa s oranžovým nadpisem Tvůj street wear.',
        en: 'The NovaModa home page with the orange headline Tvůj street wear.',
      },
    },
  },
  {
    id: 'muscle-atlas',
    name: same('Muscle Atlas'),
    status: 'active',
    year: '2026',
    category: { cs: 'Webová aplikace', en: 'Web application' },
    label: { cs: 'Osobní projekt', en: 'Personal project' },
    summary: {
      cs: 'Atlas svalů ve 3D. Kliknete na sval a uvidíte, kam se upíná, co dělá a jak vypadají cviky, které ho trénují.',
      en: 'A 3D muscle atlas. Click a muscle to see where it attaches, what it does and how to do the exercises that train it.',
    },
    technologies: [same('React'), same('TypeScript'), same('Three.js'), same('Node.js'), same('Redis')],
    image: {
      file: './media/muscle-atlas.webp', width: 1440, height: 900,
      alt: {
        cs: 'Muscle Atlas: tmavý 3D model zad s rozžhaveným širokým svalem zádovým a vedle něj seznam cviků.',
        en: 'Muscle Atlas: a dark 3D model of the back with the latissimus glowing and a list of exercises beside it.',
      },
    },
  },
  {
    id: 'sponty',
    name: same('Sponty'),
    status: 'active',
    year: '2026',
    category: { cs: 'Mobilní aplikace', en: 'Mobile app' },
    summary: {
      cs: 'Aplikace pro chvíle, kdy máte čas a hledáte někoho na konkrétní aktivitu v okolí.',
      en: 'An app for when you have time and want company for something specific nearby.',
    },
    technologies: [same('React'), same('TypeScript'), same('Supabase')],
  },
  {
    id: 'opentelemetry',
    year: '2026/27',
    name: { cs: 'Bezpečnostní anomálie', en: 'Security anomalies' },
    status: 'planned',
    category: { cs: 'Bakalářská práce', en: "Bachelor's thesis" },
    summary: {
      cs: 'Hledání podezřelých událostí v datech z OpenTelemetry.',
      en: 'Finding suspicious events in OpenTelemetry data.',
    },
    technologies: [same('OpenTelemetry'), { cs: 'Logy', en: 'Logs' }, { cs: 'Metriky', en: 'Metrics' }],
  },
];

export const projectById = (id: string) => projects.find(p => p.id === id);
