import type { CaseStudy, ProjectId } from '../src/content/portfolio.ts';

export const details: Record<ProjectId, CaseStudy> = {
  beaconnet: {
    id: 'beaconnet',
    lead: {
      cs: 'Zařízení s ESP32, které hlídá signální sloup výrobní linky, aby o jejím stavu věděl i ten, kdo zrovna nestojí u stroje.',
      en: 'An ESP32 device that watches a production line’s signal tower, so people know the line’s status even when they are not standing next to the machine.',
    },
    
    facts: [{ label: { cs: 'Zadavatel', en: 'Client' }, value: { cs: 'Röchling Industrial', en: 'Röchling Industrial' } }],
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
      cs: 'Atlas svalů pro lidi, kteří chtějí rozumět tomu, co v posilovně dělají. U každého svalu ukazuje, kde leží, jaký pohyb ho trénuje a jak vypadá správná technika.',
      en: 'A muscle atlas for people who want to understand what they do in the gym. For every muscle it shows where it sits, which movement trains it and what good form looks like.',
    },
    
    sections: [
      {
        title: { cs: 'Proč', en: 'Why' },
        body: {
          cs: ['V posilovně se dá snadno naučit, co cvičit. Mnohem těžší je pochopit proč. Chtěl jsem místo, kde se k vědě za tréninkem dostane i člověk, který nečte studie.'],
          en: ['In the gym it is easy to learn what to do and much harder to understand why. I wanted a place where anyone can get to the science behind training without reading research papers.'],
        },
      },
      {
        title: { cs: 'Mapa těla', en: 'The body map' },
        body: {
          cs: ['Základem je 2D mapa těla zepředu i zezadu s 31 svaly v 8 skupinách. Po klepnutí na sval se ukáže, kde přesně leží, jaký pohyb v kloubu vytváří, jak ho trénovat a kolik sérií týdně potřebuje.', 'Pohled zezadu ukazuje na jedné straně povrchovou a na druhé hlubokou vrstvu svalů, podobně jako anatomický atlas.'],
          en: ['At its core is a 2D map of the body, front and back, with 31 muscles in 8 groups. Tap a muscle to see exactly where it sits, which joint movement it produces, how to train it and how many sets a week it needs.', 'The back view shows the surface layer on one side and the deep layer on the other, much like an anatomy atlas.'],
        },
      },
      {
        title: { cs: 'Animace cviků', en: 'Exercise animations' },
        body: {
          cs: ['Každý z 32 cviků má vlastní animaci. Pohání je jednoduchý 2D kinematický model: pozice jsou popsané úhly kloubů a pohyb prochází fázemi zvedání, výdrže, spouštění a protažení ve skutečném tempu. Svaly, které cvik zatěžuje, se při pohybu rozsvítí.'],
          en: ['Each of the 32 exercises has its own animation. A simple 2D kinematic model drives them: positions are described by joint angles, and the movement runs through lifting, holding, lowering and stretching at a real tempo. The muscles an exercise works light up as it moves.'],
        },
      },
      {
        title: { cs: 'Program a věda', en: 'Program and science' },
        body: {
          cs: ['Součástí je můj třídenní tréninkový plán s heatmapou týdenního objemu, která ukazuje, kolik těžkých sérií dostane každý sval. Doporučení vycházejí z osmi principů svalového růstu a z deseti publikovaných studií.'],
          en: ['It includes my three-day training plan with a weekly volume heatmap that shows how many hard sets each muscle gets. The advice is based on eight principles of muscle growth and ten published studies.'],
        },
      },
      {
        title: { cs: 'Technické řešení', en: 'Under the hood' },
        body: {
          cs: ['Frontend je v Reactu a TypeScriptu, backend tvoří serverless funkce v Node.js na Vercelu. Návštěvnost se měří bez cookies: z návštěvy se každý den počítá anonymní otisk, který se v Redisu ukládá jen jako součet. Celá aplikace je v češtině i angličtině.'],
          en: ['The frontend is React and TypeScript, the backend is a set of Node.js serverless functions on Vercel. Visits are counted without cookies: each day a visit becomes an anonymous fingerprint that Redis stores only as a total. The whole app is available in Czech and English.'],
        },
      },
      {
        title: { cs: 'Co dál', en: 'What’s next' },
        body: {
          cs: ['Projekt je ve vývoji. Dalším krokem je výraznější vizuální identita a vlastní ilustrace.'],
          en: ['The project is in progress. Next up is a stronger visual identity and custom illustrations.'],
        },
      },
    ],
    links: [
      { label: { cs: 'Otevřít aplikaci', en: 'Open the app' }, url: 'https://muscle-atlas-adamp.vercel.app/', icon: 'globe' },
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
