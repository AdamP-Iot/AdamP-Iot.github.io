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

export interface Entry {
  when: Text;
  title: Text;
  place: Text;
  text?: Text;
  link?: { label: Text; url: string };
}

export interface Project {
  id: ProjectId;
  name: Text;
  /** For headings in Six Caps, where the two Ns run together. */
  title?: Text;
  kind: Text;
  status: Status;
  year: string;
  text: Text;
  award?: Text;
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

export const work: Entry[] = [
  {
    when: same('05/2024'),
    title: { cs: 'Stáž na IT oddělení', en: 'Internship in an IT department' },
    place: same('Röchling Industrial, Tábor'),
    text: {
      cs: 'Nastavoval jsem switche, pomáhal se správou sítě, serverů a síťových tiskáren a dělal audit zásuvek v kancelářích. Připravoval jsem notebooky pro nové zaměstnance a řešil požadavky uživatelů. Na výrobních linkách jsem pracoval s mikrokontroléry.',
      en: 'I configured switches, helped run the network, servers and network printers, and audited the network sockets in the offices. I prepared laptops for new employees and handled user requests. On the production lines I worked with microcontrollers.',
    },
  },
  {
    when: { cs: 'léto 2023 a 2024', en: 'summer 2023 and 2024' },
    title: { cs: 'Letní brigáda', en: 'Summer job' },
    place: same('Lomax & Co, Soběslav'),
    text: { cs: 'Výpomoc při montáži a v provozu.', en: 'Helping with assembly and daily operations.' },
  },
];

export const skills: { area: Text; list: Text }[] = [
  { area: { cs: 'Sítě', en: 'Networks' }, list: { cs: 'VLAN, DHCP, DNS, NAT, Wi-Fi, routery, switche, Packet Tracer', en: 'VLAN, DHCP, DNS, NAT, Wi-Fi, routers, switches, Packet Tracer' } },
  { area: { cs: 'Servery a podpora', en: 'Servers and support' }, list: { cs: 'Windows, základy Active Directory a Windows Serveru, síťové tiskárny, hardware', en: 'Windows, basics of Active Directory and Windows Server, network printers, hardware' } },
  { area: same('IoT'), list: same('ESP32, Raspberry Pi') },
  { area: { cs: 'Programování', en: 'Programming' }, list: { cs: 'C#, C++, Java, Python, základy back-endu v .NET', en: 'C#, C++, Java, Python, basics of back-end in .NET' } },
  { area: { cs: 'Web a databáze', en: 'Web and databases' }, list: same('HTML, CSS, JavaScript, React, SQL, NoSQL') },
];

export const schools: Entry[] = [
  {
    when: { cs: '09/2025 – dosud', en: '09/2025 – now' },
    title: { cs: 'Aplikovaná informatika', en: 'Applied Informatics' },
    place: { cs: 'Univerzita Hradec Králové', en: 'University of Hradec Králové' },
    text: { cs: 'Fakulta informatiky a managementu, 2. ročník bakalářského studia.', en: 'Faculty of Informatics and Management, second year of the bachelor’s programme.' },
  },
  {
    when: same('09/2021 – 06/2025'),
    title: { cs: 'Informační technologie', en: 'Information Technology' },
    place: { cs: 'SOŠ – Centrum odborné přípravy Sezimovo Ústí', en: 'COP Sezimovo Ústí, secondary technical school' },
    text: { cs: 'Zaměření na správu sítí a programování, zakončené maturitou.', en: 'Focused on network administration and programming, finished with the school-leaving exam.' },
  },
];

export const results: { title: Text; entries: Entry[] }[] = [
  {
    title: { cs: 'Soutěž', en: 'Competition' },
    entries: [{
      when: same('04/2025'),
      title: { cs: '3. místo v krajském kole SOČ', en: '3rd place in the regional round of SOČ' },
      place: { cs: 'Obor Informatika, Jihočeský kraj – projekt BeaconNet', en: 'Student research competition, Informatics, South Bohemia – BeaconNet project' },
      link: { label: { cs: 'Výsledková listina', en: 'Results' }, url: 'https://www.soc.cz/dokumenty/vysledkove_listiny/2025/2025-JHC.pdf' },
    }],
  },
  {
    title: { cs: 'Kurzy', en: 'Courses' },
    entries: [
      { when: same('12/2026'), title: same('CCNA: Introduction to Networks'), place: same('Cisco Networking Academy') },
      { when: same('04/2026'), title: same('Back-End Development with .NET'), place: same('Coursera') },
      { when: same('02/2026'), title: same('Operating Systems Support'), place: same('Cisco Networking Academy') },
      { when: same('02/2026'), title: same('Operating Systems Basics'), place: same('Cisco Networking Academy') },
    ],
  },
  {
    title: { cs: 'Certifikáty', en: 'Certificates' },
    entries: [{ when: same('04/2025'), title: same('ICDL Profile Certification'), place: same('ICDL') }],
  },
];

export const projects: Project[] = [
  {
    id: 'beaconnet',
    name: same('BeaconNet'),
    title: same('Beacon Net'),
    kind: { cs: 'maturitní práce pro Röchling Industrial', en: 'graduation project for Röchling Industrial' },
    status: 'done',
    year: '2025',
    text: {
      cs: 'Výrobní linka hlásí svůj stav světlem na signálním sloupu, ale vidí ho jen ten, kdo stojí u ní. Navrhl jsem a sestavil zařízení s ESP32, které sloup sleduje.',
      en: 'A production line reports its status with a light tower, but only the people standing next to it can see it. I designed and built an ESP32 device that watches the tower.',
    },
    award: { cs: '3. místo v krajském kole SOČ 2025', en: '3rd place in the 2025 regional round of SOČ' },
    technologies: [same('ESP32'), same('IoT'), same('open source')],
    image: {
      file: './media/beaconnet.webp', width: 642, height: 857,
      alt: {
        cs: 'Zeleně svítící signální sloup na výrobní lince Röchling Industrial.',
        en: 'A signal tower lit green on a Röchling Industrial production line.',
      },
    },
  },
  {
    id: 'muscle-atlas',
    name: same('Muscle Atlas'),
    kind: { cs: 'osobní projekt', en: 'personal project' },
    status: 'active',
    year: '2026',
    text: {
      cs: 'Atlas svalů ve 3D. Vznikl, protože kamarádi v posilovně nevěděli, jak některé svaly trénovat. Ukazuje, kam se sval upíná, co dělá a které cviky ho zatíží.',
      en: 'A 3D muscle atlas. It started because friends at the gym did not know how to train certain muscles. It shows where a muscle attaches, what it does and which exercises work it.',
    },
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
    id: 'sponty',
    name: same('Sponty'),
    kind: { cs: 'mobilní aplikace', en: 'mobile app' },
    status: 'active',
    year: '2026',
    text: {
      cs: 'Aplikace pro chvíle, kdy má člověk čas a hledá někoho na konkrétní aktivitu v okolí. Přesné místo setkání uvidí až ti, které organizátor přijme.',
      en: 'An app for when you have time and want company for something specific nearby. Only the people the organiser accepts see the exact meeting point.',
    },
    technologies: [same('React'), same('TypeScript'), same('Supabase')],
  },
  {
    id: 'novamoda',
    name: same('NovaModa'),
    kind: { cs: 'školní projekt', en: 'school project' },
    status: 'done',
    year: '2025',
    text: {
      cs: 'Můj první web. Ukázkový obchod se streetwearem bez frameworku, nic se v něm koupit nedá.',
      en: 'My first website. A demo streetwear shop without a framework, nothing in it is for sale.',
    },
    visit: { label: { cs: 'Otevřít web', en: 'Open the site' }, url: 'https://lide.uhk.cz/fim/student/pickaad1/' },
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
    name: { cs: 'Bezpečnostní anomálie', en: 'Security anomalies' },
    kind: { cs: 'bakalářská práce', en: 'bachelor’s thesis' },
    status: 'planned',
    year: '2026/27',
    text: {
      cs: 'Hledání podezřelých událostí v datech z OpenTelemetry.',
      en: 'Finding suspicious events in OpenTelemetry data.',
    },
    technologies: [same('OpenTelemetry'), { cs: 'logy', en: 'logs' }, { cs: 'metriky', en: 'metrics' }],
  },
];

export const projectById = (id: string) => projects.find(project => project.id === id);
