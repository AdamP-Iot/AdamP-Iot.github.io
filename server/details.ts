import type { CaseStudy, ProjectId } from '../src/content/portfolio.ts';

export const details: Record<ProjectId, CaseStudy> = {
  beaconnet: {
    id: 'beaconnet',
    lead: {
      cs: 'Zařízení s ESP32, které hlídá signální sloup výrobní linky, aby o jejím stavu věděl i ten, kdo zrovna nestojí u stroje.',
      en: 'An ESP32 device that watches a production line’s signal tower, so people know the line’s status even when they are not standing next to the machine.',
    },
    
    facts: [{ label: { cs: 'Kde vznikl', en: 'Developed at' }, value: { cs: 'Röchling Industrial', en: 'Röchling Industrial' } }],
    sections: [
      {
        title: { cs: 'Výchozí situace', en: 'The problem' },
        body: {
          cs: [
            'Výrobní linky v Röchling Industrial hlásí svůj stav světelnými signálními sloupy. Signál ale vidí jen ten, kdo je zrovna u linky.',
            'Zajímalo mě, jak tuhle informaci dostat i k lidem, kteří u stroje právě nestojí.',
          ],
          en: [
            'The production lines at Röchling Industrial report their status with light signal towers. Only the people standing near a line can see the signal.',
            'I wanted to find a way to get that information to people who are not at the machine.',
          ],
        },
      },
      {
        title: { cs: 'Řešení', en: 'The solution' },
        body: {
          cs: ['V rámci maturitní práce jsem navrhl a sestavil zařízení postavené na mikrokontroléru ESP32 a open-source technologiích. Zařízení sleduje světelnou signalizaci výrobní linky.'],
          en: ['For my graduation project I designed and built a device based on the ESP32 microcontroller and open-source technologies. It monitors the signal tower of a production line.'],
        },
      },
      {
        title: { cs: 'Co projekt propojil', en: 'What it brought together' },
        body: {
          cs: ['Elektroniku, programování a konkrétní potřebu z výrobní haly.'],
          en: ['Electronics, programming and a real need from the factory floor.'],
        },
      },
    ],
    note: {
      label: { cs: 'Ocenění', en: 'Award' },
      text: { cs: 'Projekt získal 3. místo v krajském kole Středoškolské odborné činnosti 2025 v Jihočeském kraji, v oboru Informatika.', en: 'The project won 3rd place in the 2025 regional round of SOČ, the Czech secondary-school research competition, in the South Bohemian Region, Computer Science category.' },
    },
    links: [{ label: { cs: 'Výsledková listina SOČ (PDF)', en: 'SOČ results (PDF)' }, url: 'https://www.soc.cz/dokumenty/vysledkove_listiny/2025/2025-JHC.pdf', icon: 'award' }],
  },
  novamoda: {
    id: 'novamoda',
    lead: {
      cs: 'Můj úplně první web. Ukázkový obchod se streetwearem, který jsem napsal od první řádky sám.',
      en: 'My very first website. A demo streetwear shop I wrote myself, from the first line.',
    },
  
    facts: [{ label: { cs: 'Škola', en: 'School' }, value: { cs: 'FIM UHK', en: 'FIM, University of Hradec Králové' } }],
    sections: [
      {
        title: { cs: 'Zadání', en: 'The brief' },
        body: {
          cs: ['Školní projekt na Fakultě informatiky a managementu Univerzity Hradec Králové: ukázkový obchod se streetwearovým oblečením.'],
          en: ['A school project at the Faculty of Informatics and Management, University of Hradec Králové: a demo shop for streetwear.'],
        },
      },
      {
        title: { cs: 'Co web umí', en: 'What it does' },
        body: {
          cs: ['Návštěvník může procházet katalog, otevřít detail produktu a podívat se do ukázkového košíku.'],
          en: ['Visitors can browse the catalogue, open a product page and look into a demo shopping cart.'],
        },
      },
      {
        title: { cs: 'Jak je postavený', en: 'How it is built' },
        body: {
          cs: ['Rozhraní jsem rozdělil na opakovaně použitelné komponenty. Barvy, typografii a rozestupy spravují CSS tokeny a data pro katalog načítá JavaScript. Jen HTML, CSS a JavaScript, bez frameworku.'],
          en: ['I split the interface into reusable components. CSS tokens manage colours, typography and spacing, and JavaScript loads the catalogue data. Plain HTML, CSS and JavaScript, no framework.'],
        },
      },
      {
        title: { cs: 'Proč je tady', en: 'Why it is here' },
        body: {
          cs: ['Je to první web, který jsem kdy postavil. Nechávám ho tu jako výchozí bod, od kterého je vidět, kam jsem se od té doby posunul.'],
          en: ['It is the first website I ever built. I keep it here as a starting point, so you can see how far I have come since.'],
        },
      },
    ],
    links: [
      { label: { cs: 'Otevřít školní web', en: 'Open the school site' }, url: 'https://lide.uhk.cz/fim/student/pickaad1/', icon: 'globe' },
      { label: { cs: 'Zdrojový kód', en: 'Source code' }, url: 'https://github.com/AdamP-Iot/NovaModa', icon: 'github' },
    ],
  },
  'muscle-atlas': {
    id: 'muscle-atlas',
    lead: {
      cs: 'Atlas svalů pro kamarády, kteří nevěděli, jak některé partie trénovat. U každého svalu ukazuje, kam se upíná, co dělá a jak vypadá cvik, který ho zatíží.',
      en: 'A muscle atlas for friends who did not know how to train certain parts. For every muscle it shows where it attaches, what it does and what the exercise that loads it looks like.',
    },

    sections: [
      {
        title: { cs: '3D model', en: 'The 3D model' },
        body: {
          cs: ['Tělo je sestavené z anatomických dat BodyParts3D, která vydalo japonské centrum DBCLS. Každý z 31 svalů v atlasu jde rozsvítit zvlášť. Když vyberete hluboký sval, ty nad ním zprůhlední, takže je vidět, kde opravdu leží. Posuvníkem jde tělo odkrývat od povrchu až na kostru.', 'První verze měla kreslenou 2D mapu. Dnešní plochá mapa v tréninkovém plánu je obkreslená přímo z 3D modelu.'],
          en: ['The body is built from BodyParts3D, anatomical data published by the Japanese centre DBCLS. Each of the 31 muscles in the atlas can be lit up on its own. When you pick a deep muscle, the ones above it turn transparent, so you can see where it really lies. A slider peels the body from the surface down to the skeleton.', 'The first version had a drawn 2D map. The flat map in the training plan is now traced straight from the 3D model.'],
        },
      },
      {
        title: { cs: 'Cviky', en: 'Exercises' },
        body: {
          cs: ['Ke každému z 32 cviků patří video s opravdovým člověkem, příprava, provedení a časté chyby. Video se načte z YouTube, až když ho pustíte.'],
          en: ['Each of the 32 exercises comes with a video of a real person, the setup, the steps and common mistakes. The video loads from YouTube only when you press play.'],
        },
      },
      {
        title: { cs: 'Zdroje', en: 'Sources' },
        body: {
          cs: ['Doporučení odkazují na publikované studie. Obsah vznikl s pomocí AI a vlastní rešerše a nejsem certifikovaný trenér, takže ho berte jako výchozí bod.'],
          en: ['The advice links to published studies. The content was made with the help of AI and my own research, and I am not a certified trainer, so treat it as a starting point.'],
        },
      },
      {
        title: { cs: 'Technicky', en: 'Under the hood' },
        body: {
          cs: ['Frontend je v Reactu a TypeScriptu, 3D kreslí Three.js. Návštěvy počítají dvě serverless funkce na Vercelu bez cookies: sůl pro otisk návštěvníka platí jeden den a v Redisu zůstává jen součet.'],
          en: ['The frontend is React and TypeScript, and Three.js draws the 3D. Two serverless functions on Vercel count visits without cookies: the salt for a visitor’s fingerprint lasts one day, and Redis keeps only totals.'],
        },
      },
    ],
    links: [
      { label: { cs: 'Otevřít Muscle Atlas', en: 'Open Muscle Atlas' }, url: 'https://muscle-atlas-adamp.vercel.app/', icon: 'globe' },
      { label: { cs: 'Zdrojový kód', en: 'Source code' }, url: 'https://github.com/AdamP-Iot/muscle-atlas', icon: 'github' },
    ],
  },
  sponty: {
    id: 'sponty',
    lead: {
      cs: 'Aplikace pro chvíle, kdy má člověk čas a hledá společnost na konkrétní aktivitu.',
      en: 'An app for the moments when you have time and want company for a specific activity.',
    },

    sections: [
      {
        title: { cs: 'Jak to funguje', en: 'How it works' },
        body: {
          cs: ['Organizátor vytvoří setkání, nastaví čas a počet míst. Lidé v okolí mohou požádat o účast.'],
          en: ['An organiser creates a meetup and sets the time and the number of places. People nearby can ask to join.'],
        },
      },
      {
        title: { cs: 'Soukromí', en: 'Privacy' },
        body: {
          cs: ['Před schválením je vidět jen přibližná poloha. Přesné místo setkání získají až přijatí účastníci.'],
          en: ['Before approval only an approximate location is visible. Accepted participants get the exact meeting point.'],
        },
      },
      {
        title: { cs: 'Další krok', en: 'Next step' },
        body: {
          cs: ['První pilot plánuji v Hradci Králové.'],
          en: ['I am planning the first pilot in Hradec Králové.'],
        },
      },
    ],
    links: [],
  },
  opentelemetry: {
    id: 'opentelemetry',
    lead: {
      cs: 'Návrh bakalářské práce o tom, jak z telemetrie aplikace rozpoznat podezřelé chování.',
      en: 'A bachelor’s thesis proposal on recognising suspicious behaviour in application telemetry.',
    },
    
    facts: [{ label: { cs: 'Fáze', en: 'Stage' }, value: { cs: 'Návrh', en: 'Proposal' } }],
    sections: [
      {
        title: { cs: 'Otázka', en: 'The question' },
        body: {
          cs: ['Jak z provozních dat aplikace poznat, že se děje něco podezřelého? Příkladem je série neúspěšných přihlášení v krátkém čase.'],
          en: ['How can you tell from an application’s operational data that something suspicious is going on? One example is a burst of failed logins in a short time.'],
        },
      },
      {
        title: { cs: 'Plán', en: 'The plan' },
        body: {
          cs: ['Pomocí OpenTelemetry chci sbírat provozní data aplikace. Nad nimi navrhuji pravidla pro detekci anomálií a rozhraní, ve kterém půjde prozkoumat okolnosti konkrétní události.'],
          en: ['I want to collect the application’s operational data with OpenTelemetry. On top of it I am designing anomaly detection rules and an interface for investigating the circumstances of a specific event.'],
        },
      },
    ],
    links: [],
  },
};
