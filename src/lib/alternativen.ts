// Direkte Vergleiche „GELD VERSTEHEN App vs. <andere App>“ für die Seiten
// /<slug>/ (z. B. /finanzguru-alternative/). Gerendert von
// src/pages/[alternative].astro — eine neue Vergleichsseite braucht nur einen
// weiteren Eintrag in `alternativen`.
//
// REGELN FÜR DIESE DATEI
// - Über die andere App steht hier nur, was eine Quelle belegt. Jede Aussage
//   trägt die Nummer ihrer Quelle (`q`), die Quellen stehen am Seitenende.
// - Kein Urteil über die andere App, keine Noten. Vergleichende Werbung muss
//   sachlich und nachprüfbar sein (§ 6 UWG).
// - Angaben zur GELD VERSTEHEN App stammen von der App-Seite (src/pages/app.astro).
// - `live: false` hält die Seite auf noindex, zeigt den Prototyp-Hinweis und
//   lässt sie aus Übersicht, Sitemap und llms.txt heraus.
// - Zu jeder veröffentlichten Seite gibt es eine Markdown-Fassung für
//   KI-Systeme (/<slug>.md, src/pages/[alternative].md.ts).

// Status je Feld: ja | nein | teils. Die Zeilen sind als Funktionen formuliert,
// damit ein Haken nicht automatisch „besser“ heißt — jede App hat welche.
export type Status = 'ja' | 'nein' | 'teils';
export type Zelle = { s?: Status; text: string; q?: number[] };
export type Zeile = { kriterium: string; wir: Zelle; andere: Zelle };
export type Gruppe = { titel: string; zeilen: Zeile[] };
export type Icon =
  | 'bank' | 'konto' | 'tippen' | 'euro' | 'karte' | 'bargeld' | 'liste'
  | 'konten' | 'vertrag' | 'blitz' | 'buecher' | 'teilen' | 'schloss';
export type Quelle = { titel: string; url: string };

export type Alternative = {
  slug: string;
  name: string; // Name der anderen App
  icon: string; // App-Icon aus dem App Store: public/app-icons/<icon>.webp
  anbieter: string; // Markeninhaber, für den Markenhinweis
  stand: string;
  standIso: string; // für <time> und dateModified in den strukturierten Daten
  live: boolean;
  title: string;
  description: string;
  h1: string;
  lead: string;
  // Kurzantwort ganz oben: je ein Satz zu jeder App und einer zur Wahl. Für
  // eilige Leser, Suchmaschinen und KI-Systeme.
  kurz: string[];
  // Kopf: beide Apps nebeneinander, je ein Satz unter dem Schaubild
  duell: { wir: { satz: string }; andere: { satz: string; q?: number[] } };
  // Vier Kacheln mit den größten Unterschieden
  blick: { icon: Icon; frage: string; wir: string; andere: string; q?: number[] }[];
  // Schaubild: So kommen die Zahlen in die App
  weg: { wir: string[]; andere: string[] };
  // Zwei Alltagsfälle: Was passiert in welcher App?
  alltag: { icon: Icon; fall: string; wir: string; andere: string; q?: number[] }[];
  // Was du der App geben musst, bevor es losgeht
  braucht: { wir: string[]; wirHinweis: string; andere: { icon: Icon; text: string }[]; q?: number[] };
  // Die drei Stärken jeder App, gleich groß nebeneinander
  truempfe: {
    wir: { icon: Icon; titel: string; text: string }[];
    andere: { icon: Icon; titel: string; text: string; q?: number[] }[];
  };
  tabelle: Gruppe[];
  // Was steckt in der kostenlosen, was in der bezahlten Version?
  kosten: {
    wir: { frei: string[]; name: string; bezahlt: string[]; preis: string };
    andere: { frei: string[]; name: string; bezahlt: string[]; preis: string; q?: number[] };
  };
  // Entscheidungshilfe zum Ankreuzen: Jeder Wunsch spricht für eine der Apps.
  wuensche: { text: string; fuer: 'wir' | 'andere' }[];
  faq: { frage: string; antwort: string }[];
  quellen: Quelle[];
};
export const alternativen: Alternative[] = [
  {
    slug: 'finanzguru-alternative',
    name: 'Finanzguru',
    icon: 'finanzguru',
    anbieter: 'dwins GmbH',
    stand: 'Dezember 2026',
    standIso: '2026-12-04',
    // Von Per am 04.12.2026 freigegeben. Verlinkt aus der Übersicht
    // /haushaltsbuch-apps-vergleich/, aus Sitemap und llms.txt — bewusst
    // nicht von der App-Seite.
    // TODO(Per): Die Finanzguru-Angaben stammen aus Suchauszügen (die
    // Quellseiten waren bei der Recherche gesperrt). Bei Gelegenheit an den
    // Quellen nachsehen: Registrierung, Preis von Plus, Markeninhaber.
    live: true,
    title: 'Finanzguru-Alternative ohne Bankzugang im Vergleich',
    description:
      'Finanzguru-Alternative gesucht? Finanzguru und die GELD VERSTEHEN App im direkten Vergleich: Bankzugang, Registrierung, Kosten und Funktionen.',
    h1: 'Finanzguru oder GELD VERSTEHEN App?',
    lead: 'Zwei Apps für den Überblick über dein Geld — mit zwei verschiedenen Wegen dorthin. Der Vergleich Punkt für Punkt.',
    kurz: [
      'Finanzguru liest dein Bankkonto aus und sortiert die Umsätze automatisch. Dafür brauchst du ein Nutzerkonto und ein Girokonto mit Online-Banking.',
      'Die GELD VERSTEHEN App ist ein Haushaltsbuch zum Selbst-Eintragen: ohne Bankzugang, ohne Registrierung, der Kern bleibt kostenlos.',
      'Finanzguru passt, wenn du nichts von Hand eintragen willst. Die GELD VERSTEHEN App passt, wenn du dein Konto nicht verknüpfen und jede Ausgabe bewusst wahrnehmen willst.',
    ],
    duell: {
      andere: { satz: 'Liest dein Bankkonto aus und sortiert die Umsätze.', q: [1, 2] },
      wir: { satz: 'Das Haushaltsbuch, in das du selbst einträgst.' },
    },
    blick: [
      { icon: 'bank', frage: 'Bankzugang nötig?', andere: 'Ja, Pflicht', wir: 'Nein', q: [1] },
      { icon: 'konto', frage: 'Registrierung nötig?', andere: 'Ja', wir: 'Nein', q: [1] },
      { icon: 'tippen', frage: 'Wer trägt ein?', andere: 'Die App', wir: 'Du selbst', q: [1] },
      { icon: 'euro', frage: 'Grundversion', andere: 'Kostenlos', wir: 'Kostenlos', q: [2] },
    ],
    weg: {
      andere: ['Dein Bankkonto', 'Finanzguru liest aus', 'Dein Überblick'],
      wir: ['Deine Ausgabe', 'Du trägst ein', 'Dein Überblick'],
    },
    alltag: [
      {
        icon: 'karte',
        fall: 'Du zahlst mit Karte',
        andere: 'Die Buchung kommt von selbst vom Konto.',
        wir: 'Du tippst den Betrag ein.',
        q: [1],
      },
      {
        icon: 'bargeld',
        fall: 'Du zahlst bar',
        andere: 'Du trägst sie von Hand im Bargeldkonto ein.',
        wir: 'Du tippst den Betrag ein.',
        q: [3],
      },
    ],
    braucht: {
      andere: [
        { icon: 'konto', text: 'Ein Nutzerkonto' },
        { icon: 'bank', text: 'Zugang zu deinem Online-Banking' },
        { icon: 'liste', text: 'Deine Kontoumsätze' },
      ],
      wir: [],
      wirHinweis: 'Nichts. Ohne Konto bleiben deine Einträge auf deinem Gerät.',
      q: [1],
    },
    truempfe: {
      andere: [
        { icon: 'konten', titel: 'Alle Konten an einem Ort', text: 'Mehrere Bankkonten in einer Übersicht.', q: [1, 2] },
        { icon: 'blitz', titel: 'Nichts tippen', text: 'Die Umsätze kommen von selbst vom Konto.', q: [1] },
        { icon: 'vertrag', titel: 'Verträge erkannt', text: 'Laufende Verträge findet die App automatisch.', q: [2] },
      ],
      wir: [
        { icon: 'buecher', titel: 'Mehrere Haushaltsbücher', text: '„Persönlich“, „Familie“ und „Haushalt“ sauber getrennt.' },
        { icon: 'teilen', titel: 'Gemeinsam führen', text: 'Ein Buch per QR-Code teilen — in Sekunden, ohne Konto.' },
        { icon: 'schloss', titel: 'Ohne Bankzugang', text: 'Keine PIN, keine TAN, komplett anonym nutzbar.' },
      ],
    },
    tabelle: [
      {
        titel: 'Einstieg',
        zeilen: [
          {
            kriterium: 'Ohne Bankzugang nutzbar',
            wir: { s: 'ja', text: 'Keine PIN, keine TAN' },
            andere: { s: 'nein', text: 'Girokonto mit Online-Banking ist Pflicht', q: [1] },
          },
          {
            kriterium: 'Ohne Registrierung nutzbar',
            wir: { s: 'ja', text: 'Komplett anonym' },
            andere: { s: 'nein', text: 'Nutzerkonto nötig', q: [1] },
          },
        ],
      },
      {
        titel: 'Im Alltag',
        zeilen: [
          {
            kriterium: 'Umsätze automatisch einlesen',
            wir: { s: 'nein', text: 'Du trägst selbst ein' },
            andere: { s: 'ja', text: 'Direkt vom Konto', q: [1] },
          },
          {
            kriterium: 'Mehrere Bankkonten in einer Übersicht',
            wir: { s: 'nein', text: 'Die App kennt deine Konten nicht' },
            andere: { s: 'ja', text: 'Dafür ist die App gebaut', q: [1, 2] },
          },
          {
            kriterium: 'Verträge automatisch erkennen',
            wir: { s: 'nein', text: 'Fixkosten trägst du einmal ein' },
            andere: { s: 'ja', text: 'In der Grundversion enthalten', q: [2] },
          },
          {
            kriterium: 'Bargeld erfassen',
            wir: { s: 'ja', text: 'Wie jede andere Ausgabe' },
            andere: { s: 'ja', text: 'Über ein eigenes Bargeldkonto', q: [3] },
          },
          {
            kriterium: 'Gemeinsames Haushaltsbuch führen',
            wir: { s: 'ja', text: 'Buch per QR-Code teilen, eigene Bücher bleiben privat' },
            andere: { s: 'teils', text: 'Gemeinschaftskonto lässt sich einbinden', q: [4] },
          },
        ],
      },
      {
        titel: 'Kosten',
        zeilen: [
          {
            kriterium: 'Kostenlose Grundversion',
            wir: { s: 'ja', text: 'Kern bleibt kostenlos' },
            andere: { s: 'ja', text: 'Zeigt die letzten drei Monate', q: [2] },
          },
          {
            kriterium: 'Vermittelt Versicherungen',
            wir: { s: 'nein', text: 'Keine Vermittlung' },
            andere: { s: 'ja', text: 'Als Makler, Provision steckt in der Prämie', q: [5] },
          },
        ],
      },
    ],
    kosten: {
      andere: {
        frei: ['Konten einbinden', 'Analysen', 'Vertragserkennung', 'Buchungen der letzten drei Monate'],
        name: 'Plus',
        bezahlt: ['Statistik', 'Prognose', 'Budgets', 'Sammlungen', 'Excel-Export', 'Gesamte Buchungshistorie'],
        preis: 'Berichte nennen 0,99 € pro Woche oder 2,99 € im Monat. Der Preis hängt vom Store ab.',
        q: [2, 6, 7],
      },
      wir: {
        frei: ['Einnahmen und Ausgaben eintragen', 'Echte Monatsbilanz', 'Mehrere Haushaltsbücher', 'Teilen per QR-Code'],
        name: 'Premium',
        bezahlt: ['Zukunft planen', 'PDF-Download', 'Werbefreie App', 'Belege hinterlegen', 'Notizen an Ausgaben', 'App-Sperre'],
        preis: 'Jederzeit kündbar. Den Preis siehst du im Store.',
      },
    },
    wuensche: [
      { text: 'Ich will mein Bankkonto nicht mit einer App verknüpfen.', fuer: 'wir' },
      { text: 'Ich will nichts von Hand eintragen.', fuer: 'andere' },
      { text: 'Ich will ohne Anmeldung starten.', fuer: 'wir' },
      { text: 'Ich will alle meine Bankkonten in einer App sehen.', fuer: 'andere' },
      { text: 'Ich will jede Ausgabe bewusst wahrnehmen.', fuer: 'wir' },
      { text: 'Die App soll meine laufenden Verträge erkennen.', fuer: 'andere' },
      { text: 'Wir wollen ein gemeinsames Haushaltsbuch neben unseren eigenen führen.', fuer: 'wir' },
      { text: 'Ich will Versicherungen direkt über die App abschließen können.', fuer: 'andere' },
      { text: 'Ich will Privates und Gemeinsames in getrennten Büchern führen.', fuer: 'wir' },
      { text: 'Ich will alle meine Kontoumsätze automatisch sortiert sehen.', fuer: 'andere' },
    ],
    faq: [
      {
        frage: 'Gibt es eine Alternative zu Finanzguru ohne Bankzugang?',
        antwort:
          'Ja. Die GELD VERSTEHEN App ist ein Haushaltsbuch zum Selbst-Eintragen. Du verknüpfst kein Konto und gibst keine Bankdaten, keine PIN und keine TAN preis.',
      },
      {
        frage: 'Was ist der Unterschied zwischen Finanzguru und der GELD VERSTEHEN App?',
        antwort:
          'Finanzguru liest die Umsätze automatisch von deinem Bankkonto ein und braucht dafür ein Nutzerkonto und den Zugang zu deinem Online-Banking. In die GELD VERSTEHEN App trägst du jede Ausgabe selbst ein — ohne Bankzugang und ohne Registrierung.',
      },
      {
        frage: 'Für wen passt Finanzguru, für wen die GELD VERSTEHEN App?',
        antwort:
          'Finanzguru passt, wenn du nichts von Hand eintragen, alle Bankkonten in einer App sehen und laufende Verträge automatisch erkennen lassen willst. Die GELD VERSTEHEN App passt, wenn du dein Bankkonto nicht verknüpfen, ohne Anmeldung starten und ein Haushaltsbuch gemeinsam mit Partner oder Familie führen willst.',
      },
      {
        frage: 'Kann ich Finanzguru ohne Bankkonto nutzen?',
        antwort:
          'Nein. Laut Anbieter brauchst du ein Girokonto bei einer Bank in Deutschland oder Österreich mit Online-Banking-Zugang. Ohne ist die Nutzung nicht möglich (Stand: Dezember 2026).',
      },
      {
        frage: 'Muss ich mich bei der GELD VERSTEHEN App registrieren?',
        antwort:
          'Nein. Du kannst ohne Registrierung sofort starten und die App komplett anonym nutzen — ohne Konto, ohne Daten zu hinterlegen. Ein Konto ist freiwillig.',
      },
      {
        frage: 'Was kostet die GELD VERSTEHEN App im Vergleich zu Finanzguru?',
        antwort:
          'Beide Apps haben eine kostenlose Grundversion. In der GELD VERSTEHEN App sind und bleiben der Kern und die Hauptfunktionen kostenlos, Premium ist freiwillig. Bei Finanzguru gehören Statistik, Prognose und Budgets zum Plus-Abo; der Preis hängt vom Store ab.',
      },
      {
        frage: 'Warum gibt es hier keine Noten?',
        antwort:
          'Weil eine der beiden Apps unsere eigene ist. Ein Anbieter, der sich selbst benotet, wäre nicht glaubwürdig. Deshalb vergleichen wir nur, was du selbst nachprüfen kannst, und nennen die Quelle.',
      },
    ],
    quellen: [
      {
        titel: 'Finanzguru-Hilfe: Mit welchen Daten muss ich mich anmelden und wo finde ich diese?',
        url: 'https://hilfe.finanzguru.de/de/articles/1332610',
      },
      {
        titel: 'Finanzguru-Hilfe: Welche Vorteile hat Finanzguru Plus für mich?',
        url: 'https://hilfe.finanzguru.de/de/articles/1509506',
      },
      { titel: 'Finanzguru-Hilfe: Konten verwalten (Bargeldkonto)', url: 'https://hilfe.finanzguru.de/de/categories/291010' },
      {
        titel: 'Finanzguru-Hilfe: Wie kann ich Gemeinschaftskonten in der App darstellen?',
        url: 'https://hilfe.finanzguru.de/de/articles/1333698',
      },
      {
        titel: 'Erstinformation der Finanzguru Versicherungsservice GmbH',
        url: 'https://finanzguru.de/static/insurance/Erstinformation_Finanzguru_Versicherungsservice_GmbH.pdf',
      },
      { titel: 'reisetopia: Finanzguru — Erfahrungen, Kosten, Sicherheit und Kritik', url: 'https://reisetopia.de/guides/finanzen/finanzguru/' },
      {
        titel: 't-online: Finanzguru im Test',
        url: 'https://www.t-online.de/finanzen/ratgeber/verbraucher/id_100493796/finanzguru-haushaltsbuch-fuehren-leicht-gemacht.html',
      },
    ],
  },
  {
    slug: 'finanzblick-alternative',
    name: 'Finanzblick',
    icon: 'finanzblick',
    anbieter: 'Buhl Data Service GmbH',
    stand: 'Dezember 2026',
    standIso: '2026-12-04',
    // Von Per am 04.12.2026 freigegeben.
    // TODO(Per): Die Finanzblick-Angaben stammen aus Suchauszügen (buhl.de
    // war bei der Recherche gesperrt). Bei Gelegenheit an den Quellen
    // nachsehen: buhl:Konto als Pflicht, Nutzung ohne Bankkonto über
    // Offlinekonten, „keine Bezahlversion“, Markeninhaber.
    live: true,
    title: 'Finanzblick-Alternative ohne Registrierung im Vergleich',
    description:
      'Finanzblick-Alternative gesucht? Finanzblick und die GELD VERSTEHEN App im direkten Vergleich: Registrierung, Bankanbindung, Kosten und Funktionen.',
    h1: 'Finanzblick oder GELD VERSTEHEN App?',
    lead: 'Eine Banking-App mit Haushaltsbuch und ein reines Haushaltsbuch zum Selbst-Eintragen. Der Vergleich Punkt für Punkt.',
    kurz: [
      'Finanzblick ist eine kostenlose Banking-App mit Haushaltsbuch vom Anbieter Buhl. Du brauchst ein buhl:Konto; für den vollen Umfang verknüpfst du dein Bankkonto.',
      'Die GELD VERSTEHEN App ist ein reines Haushaltsbuch zum Selbst-Eintragen: ohne Registrierung, ohne Bankzugang, der Kern bleibt kostenlos.',
      'Finanzblick passt, wenn du Banking und Haushaltsbuch in einer App willst. Die GELD VERSTEHEN App passt, wenn du ohne Anmeldung starten und ein Haushaltsbuch gemeinsam führen willst.',
    ],
    duell: {
      andere: { satz: 'Banking-App mit Haushaltsbuch: liest deine Konten aus.', q: [1, 2] },
      wir: { satz: 'Das Haushaltsbuch, in das du selbst einträgst.' },
    },
    blick: [
      { icon: 'konto', frage: 'Registrierung nötig?', andere: 'Ja', wir: 'Nein', q: [1] },
      { icon: 'bank', frage: 'Bankanbindung', andere: 'Ja, optional', wir: 'Nein', q: [1] },
      { icon: 'tippen', frage: 'Wer trägt ein?', andere: 'Die App oder du', wir: 'Du selbst', q: [1] },
      { icon: 'euro', frage: 'Kosten', andere: 'Kostenlos', wir: 'Kern kostenlos', q: [1] },
    ],
    weg: {
      andere: ['Dein Bankkonto', 'Finanzblick liest aus', 'Dein Überblick'],
      wir: ['Deine Ausgabe', 'Du trägst ein', 'Dein Überblick'],
    },
    alltag: [
      {
        icon: 'karte',
        fall: 'Du zahlst mit Karte',
        andere: 'Mit verknüpftem Konto kommt die Buchung von selbst.',
        wir: 'Du tippst den Betrag ein.',
        q: [1, 2],
      },
      {
        icon: 'bargeld',
        fall: 'Du zahlst bar',
        andere: 'Du trägst sie von Hand in einem Offlinekonto ein.',
        wir: 'Du tippst den Betrag ein.',
        q: [1, 3],
      },
    ],
    braucht: {
      andere: [
        { icon: 'konto', text: 'Ein buhl:Konto' },
        { icon: 'bank', text: 'Für den vollen Umfang: Zugang zu deinem Online-Banking' },
      ],
      wir: [],
      wirHinweis: 'Nichts. Ohne Konto bleiben deine Einträge auf deinem Gerät.',
      q: [1, 5],
    },
    truempfe: {
      andere: [
        { icon: 'euro', titel: 'Komplett kostenlos', text: 'Kein Abo, keine In-App-Käufe, keine Bezahlversion.', q: [1] },
        { icon: 'konten', titel: 'Alle Konten an einem Ort', text: 'Konten von über 4.000 Banken in einer Übersicht.', q: [2, 4] },
        { icon: 'blitz', titel: 'Banking inklusive', text: 'Überweisungen und Daueraufträge direkt in der App.', q: [1] },
      ],
      wir: [
        { icon: 'buecher', titel: 'Mehrere Haushaltsbücher', text: '„Persönlich“, „Familie“ und „Haushalt“ sauber getrennt.' },
        { icon: 'teilen', titel: 'Gemeinsam führen', text: 'Ein Buch per QR-Code teilen — in Sekunden, ohne Konto.' },
        { icon: 'schloss', titel: 'Ohne Registrierung', text: 'Sofort starten, komplett anonym nutzbar.' },
      ],
    },
    tabelle: [
      {
        titel: 'Einstieg',
        zeilen: [
          {
            kriterium: 'Ohne Registrierung nutzbar',
            wir: { s: 'ja', text: 'Komplett anonym' },
            andere: { s: 'nein', text: 'buhl:Konto nötig', q: [1] },
          },
          {
            kriterium: 'Ohne Bankzugang nutzbar',
            wir: { s: 'ja', text: 'Keine PIN, keine TAN' },
            andere: { s: 'teils', text: 'Über Offlinekonten; voller Umfang nur mit verknüpftem Konto', q: [1, 5] },
          },
        ],
      },
      {
        titel: 'Im Alltag',
        zeilen: [
          {
            kriterium: 'Umsätze automatisch einlesen',
            wir: { s: 'nein', text: 'Du trägst selbst ein' },
            andere: { s: 'ja', text: 'Mit verknüpftem Konto', q: [1, 2] },
          },
          {
            kriterium: 'Mehrere Bankkonten in einer Übersicht',
            wir: { s: 'nein', text: 'Die App kennt deine Konten nicht' },
            andere: { s: 'ja', text: 'Über 4.000 Banken laut Anbieter', q: [2, 4] },
          },
          {
            kriterium: 'Überweisungen ausführen',
            wir: { s: 'nein', text: 'Kein Banking' },
            andere: { s: 'ja', text: 'Auch Daueraufträge', q: [1] },
          },
          {
            kriterium: 'Bargeld erfassen',
            wir: { s: 'ja', text: 'Wie jede andere Ausgabe' },
            andere: { s: 'ja', text: 'Über ein Offlinekonto', q: [1, 3] },
          },
        ],
      },
      {
        titel: 'Kosten',
        zeilen: [
          {
            kriterium: 'Kostenlos nutzbar',
            wir: { s: 'ja', text: 'Kern bleibt kostenlos' },
            andere: { s: 'ja', text: 'Alle Funktionen', q: [1] },
          },
          {
            kriterium: 'Bezahlversion mit Zusatzfunktionen',
            wir: { s: 'ja', text: 'Premium, freiwillig' },
            andere: { s: 'nein', text: 'Gibt es laut Anbieter nicht', q: [1] },
          },
        ],
      },
    ],
    kosten: {
      andere: {
        frei: ['Kontoanbindung', 'Kategorien', 'Budgets', 'Export', 'Offlinekonten', 'Überweisungen'],
        name: 'Bezahlversion',
        bezahlt: [],
        preis: 'Gibt es laut Anbieter nicht: kein Abo, keine In-App-Käufe.',
        q: [1],
      },
      wir: {
        frei: ['Einnahmen und Ausgaben eintragen', 'Echte Monatsbilanz', 'Mehrere Haushaltsbücher', 'Teilen per QR-Code'],
        name: 'Premium',
        bezahlt: ['Zukunft planen', 'PDF-Download', 'Werbefreie App', 'Belege hinterlegen', 'Notizen an Ausgaben', 'App-Sperre'],
        preis: 'Jederzeit kündbar. Den Preis siehst du im Store.',
      },
    },
    wuensche: [
      { text: 'Ich will ohne Anmeldung starten.', fuer: 'wir' },
      { text: 'Ich will nichts von Hand eintragen.', fuer: 'andere' },
      { text: 'Ich will ein reines Haushaltsbuch, keine Banking-App.', fuer: 'wir' },
      { text: 'Ich will alle meine Bankkonten in einer App sehen.', fuer: 'andere' },
      { text: 'Wir wollen ein gemeinsames Haushaltsbuch neben unseren eigenen führen.', fuer: 'wir' },
      { text: 'Ich will aus der App heraus überweisen.', fuer: 'andere' },
      { text: 'Ich will Privates und Gemeinsames in getrennten Büchern führen.', fuer: 'wir' },
      { text: 'Ich will für keine Funktion bezahlen.', fuer: 'andere' },
      { text: 'Meine Einträge sollen ohne Konto auf meinem Gerät bleiben.', fuer: 'wir' },
      { text: 'Ich will auch am Rechner im Browser arbeiten.', fuer: 'andere' },
    ],
    faq: [
      {
        frage: 'Gibt es eine Alternative zu Finanzblick ohne Registrierung?',
        antwort:
          'Ja. Die GELD VERSTEHEN App ist ein Haushaltsbuch zum Selbst-Eintragen. Du kannst ohne Registrierung sofort starten und die App komplett anonym nutzen. Für Finanzblick brauchst du laut Anbieter ein kostenloses buhl:Konto.',
      },
      {
        frage: 'Was ist der Unterschied zwischen Finanzblick und der GELD VERSTEHEN App?',
        antwort:
          'Finanzblick ist eine Banking-App mit Haushaltsbuch: Sie liest verknüpfte Bankkonten aus, führt Überweisungen aus und braucht ein buhl:Konto. Die GELD VERSTEHEN App ist ein reines Haushaltsbuch, in das du jede Ausgabe selbst einträgst — ohne Registrierung und ohne Bankzugang.',
      },
      {
        frage: 'Für wen passt Finanzblick, für wen die GELD VERSTEHEN App?',
        antwort:
          'Finanzblick passt, wenn du alle Bankkonten in einer App sehen, aus der App heraus überweisen und für keine Funktion bezahlen willst. Die GELD VERSTEHEN App passt, wenn du ohne Anmeldung starten, Privates und Gemeinsames in getrennten Büchern führen und ein Haushaltsbuch per QR-Code teilen willst.',
      },
      {
        frage: 'Kann ich Finanzblick ohne Bankkonto nutzen?',
        antwort:
          'Laut Anbieter ja: Du legst Offlinekonten an, etwa für Bargeld oder die Haushaltskasse, und trägst die Buchungen selbst ein. Für den vollen Funktionsumfang verknüpfst du dein Bankkonto (Stand: Dezember 2026).',
      },
      {
        frage: 'Ist Finanzblick wirklich kostenlos?',
        antwort:
          'Laut Anbieter ja: kein Abo, keine In-App-Käufe und keine Bezahlversion mit Zusatzfunktionen (Stand: Dezember 2026).',
      },
      {
        frage: 'Was kostet die GELD VERSTEHEN App im Vergleich zu Finanzblick?',
        antwort:
          'In der GELD VERSTEHEN App sind und bleiben der Kern und die Hauptfunktionen kostenlos, Premium ist freiwillig. Finanzblick hat laut Anbieter keine Bezahlversion.',
      },
      {
        frage: 'Warum gibt es hier keine Noten?',
        antwort:
          'Weil eine der beiden Apps unsere eigene ist. Ein Anbieter, der sich selbst benotet, wäre nicht glaubwürdig. Deshalb vergleichen wir nur, was du selbst nachprüfen kannst, und nennen die Quelle.',
      },
    ],
    quellen: [
      { titel: 'Buhl: Haushaltsbuch-App kostenlos ohne Abo', url: 'https://www.buhl.de/finanzblick/haushaltsbuch/' },
      { titel: 'Buhl: finanzblick App', url: 'https://www.buhl.de/finanzblick/' },
      { titel: 'Buhl-FAQ: Wie werden Offlinekonten angelegt?', url: 'https://www.buhl.de/shop/faqs?article=2476' },
      { titel: 'App Store: finanzblick Online-Banking', url: 'https://apps.apple.com/de/app/finanzblick-online-banking/id401912744' },
      { titel: 'Buhl: So richtest du dein Bankkonto in finanzblick ein', url: 'https://www.buhl.de/finanzblick/blog/konto-einrichten/' },
    ],
  },
];
