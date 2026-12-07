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
  | 'konten' | 'vertrag' | 'blitz' | 'buecher' | 'teilen' | 'schloss' | 'sprache';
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
  // `icon` ersetzt im Schaubild das Bank-Symbol, wenn die andere App nicht vom Bankkonto ausgeht.
  duell: { wir: { satz: string }; andere: { satz: string; q?: number[]; icon?: Icon } };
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
    // Alle Angaben zu Finanzguru am 04.12.2026 an den Originalseiten des
    // Anbieters gegengeprüft (Hilfecenter, Impressum, Erstinformation).
    live: true,
    title: 'Finanzguru-Alternative ohne Bankzugang',
    description:
      'Finanzguru-Alternative gesucht? Finanzguru und GELD VERSTEHEN im direkten Vergleich: Bankzugang, Registrierung, Kosten und Funktionen.',
    h1: 'Finanzguru oder GELD VERSTEHEN?',
    lead: 'Zwei Apps für den Überblick über dein Geld — mit zwei verschiedenen Wegen dorthin. Der Vergleich Punkt für Punkt.',
    kurz: [
      'Finanzguru liest dein Bankkonto aus und sortiert die Umsätze automatisch. Dafür brauchst du ein Benutzerkonto und ein Girokonto mit Online-Banking.',
      'GELD VERSTEHEN ist ein Haushaltsbuch zum Selbst-Eintragen: ohne Bankzugang, ohne Registrierung, der Kern bleibt kostenlos.',
      'Finanzguru passt, wenn du nichts von Hand eintragen willst. GELD VERSTEHEN passt, wenn du dein Konto nicht verknüpfen und jede Ausgabe bewusst wahrnehmen willst.',
    ],
    duell: {
      andere: { satz: 'Liest dein Bankkonto aus und sortiert die Umsätze.', q: [1, 2] },
      wir: { satz: 'Das Haushaltsbuch, in das du selbst einträgst.' },
    },
    blick: [
      { icon: 'bank', frage: 'Bankzugang nötig?', andere: 'Ja, Pflicht', wir: 'Nein', q: [1] },
      { icon: 'konto', frage: 'Registrierung nötig?', andere: 'Ja', wir: 'Nein', q: [6] },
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
        { icon: 'konto', text: 'Ein Benutzerkonto mit bestätigter E-Mail-Adresse' },
        { icon: 'bank', text: 'Zugang zu deinem Online-Banking' },
        { icon: 'liste', text: 'Deine Kontoumsätze' },
      ],
      wir: [],
      wirHinweis: 'Nichts. Ohne Konto bleiben deine Einträge auf deinem Gerät.',
      q: [1, 6],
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
            andere: { s: 'nein', text: 'Bestätigte E-Mail-Adresse nötig', q: [6] },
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
        preis: 'Regulär 0,99 € pro Woche laut Anbieter. Der angezeigte Preis kann abweichen.',
        q: [2],
      },
      wir: {
        frei: ['Einnahmen und Ausgaben eintragen', 'Echte Monatsbilanz', 'Mehrere Haushaltsbücher', 'Teilen per QR-Code'],
        name: 'Premium',
        bezahlt: ['Zukunft planen', 'Export als PDF, Excel oder CSV', 'Suche in der Bilanz', 'Werbefreie App', 'Belege hinterlegen', 'Notizen an Ausgaben', 'App-Sperre'],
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
          'Ja. GELD VERSTEHEN ist ein Haushaltsbuch zum Selbst-Eintragen. Du verknüpfst kein Konto und gibst keine Bankdaten, keine PIN und keine TAN preis.',
      },
      {
        frage: 'Was ist der Unterschied zwischen Finanzguru und GELD VERSTEHEN?',
        antwort:
          'Finanzguru liest die Umsätze automatisch von deinem Bankkonto ein und braucht dafür ein Benutzerkonto und den Zugang zu deinem Online-Banking. In GELD VERSTEHEN trägst du jede Ausgabe selbst ein — ohne Bankzugang und ohne Registrierung.',
      },
      {
        frage: 'Für wen passt Finanzguru, für wen GELD VERSTEHEN?',
        antwort:
          'Finanzguru passt, wenn du nichts von Hand eintragen, alle Bankkonten in einer App sehen und laufende Verträge automatisch erkennen lassen willst. GELD VERSTEHEN passt, wenn du dein Bankkonto nicht verknüpfen, ohne Anmeldung starten und ein Haushaltsbuch gemeinsam mit Partner oder Familie führen willst.',
      },
      {
        frage: 'Kann ich Finanzguru ohne Bankkonto nutzen?',
        antwort:
          'Nein. Laut Anbieter brauchst du ein Girokonto bei einer Bank in Deutschland oder Österreich mit Online-Banking-Zugang. Ohne ist die Nutzung nicht möglich (Stand: Dezember 2026).',
      },
      {
        frage: 'Muss ich mich bei GELD VERSTEHEN registrieren?',
        antwort:
          'Nein. Du kannst ohne Registrierung sofort starten und die App komplett anonym nutzen — ohne Konto, ohne Daten zu hinterlegen. Ein Konto ist freiwillig.',
      },
      {
        frage: 'Was kostet GELD VERSTEHEN im Vergleich zu Finanzguru?',
        antwort:
          'Beide Apps haben eine kostenlose Grundversion. Bei GELD VERSTEHEN sind und bleiben der Kern und die Hauptfunktionen kostenlos, Premium ist freiwillig. Bei Finanzguru gehören Statistik, Prognose und Budgets zum Plus-Abo; es kostet laut Anbieter regulär 0,99 € pro Woche (Stand: Dezember 2026).',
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
      { titel: 'Finanzguru-Hilfe: Wie erfasse ich meine Bargeldbuchungen?', url: 'https://hilfe.finanzguru.de/de/articles/1491714' },
      {
        titel: 'Finanzguru-Hilfe: Wie kann ich Gemeinschaftskonten in der App darstellen?',
        url: 'https://hilfe.finanzguru.de/de/articles/1333698',
      },
      {
        titel: 'Erstinformation der Finanzguru Versicherungsservice GmbH',
        url: 'https://finanzguru.de/static/insurance/Erstinformation_Finanzguru_Versicherungsservice_GmbH.pdf',
      },
      {
        titel: 'Finanzguru-Hilfe: Wieso muss ich meine E-Mail-Adresse bestätigen?',
        url: 'https://hilfe.finanzguru.de/de/articles/1516866',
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
    // Alle Angaben zu Finanzblick am 04.12.2026 an den Seiten des Anbieters
    // gegengeprüft (buhl.de/finanzblick, Haushaltsbuch-Seite, Blog).
    live: true,
    title: 'Finanzblick-Alternative ohne Registrierung',
    description:
      'Finanzblick-Alternative gesucht? Finanzblick und GELD VERSTEHEN im direkten Vergleich: Registrierung, Bankanbindung, Kosten und Funktionen.',
    h1: 'Finanzblick oder GELD VERSTEHEN?',
    lead: 'Eine Banking-App mit Haushaltsbuch und ein reines Haushaltsbuch zum Selbst-Eintragen. Der Vergleich Punkt für Punkt.',
    kurz: [
      'Finanzblick ist eine kostenlose Banking-App mit Haushaltsbuch vom Anbieter Buhl. Du brauchst ein buhl:Konto; für den vollen Umfang verknüpfst du dein Bankkonto.',
      'GELD VERSTEHEN ist ein reines Haushaltsbuch zum Selbst-Eintragen: ohne Registrierung, ohne Bankzugang, der Kern bleibt kostenlos.',
      'Finanzblick passt, wenn du Banking und Haushaltsbuch in einer App willst. GELD VERSTEHEN passt, wenn du ohne Anmeldung starten und ein Haushaltsbuch gemeinsam führen willst.',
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
        q: [1],
      },
    ],
    braucht: {
      andere: [
        { icon: 'konto', text: 'Ein buhl:Konto' },
        { icon: 'bank', text: 'Für den vollen Umfang: Zugang zu deinem Online-Banking' },
      ],
      wir: [],
      wirHinweis: 'Nichts. Ohne Konto bleiben deine Einträge auf deinem Gerät.',
      q: [1, 4],
    },
    truempfe: {
      andere: [
        { icon: 'euro', titel: 'Komplett kostenlos', text: 'Kein Abo, keine In-App-Käufe, keine Bezahlversion.', q: [1] },
        { icon: 'konten', titel: 'Alle Konten an einem Ort', text: 'Konten von über 4.000 Banken in einer Übersicht.', q: [2, 3] },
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
            andere: { s: 'teils', text: 'Über Offlinekonten; voller Umfang nur mit verknüpftem Konto', q: [1, 4] },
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
            andere: { s: 'ja', text: 'Über 4.000 Banken laut Anbieter', q: [2, 3] },
          },
          {
            kriterium: 'Überweisungen ausführen',
            wir: { s: 'nein', text: 'Kein Banking' },
            andere: { s: 'ja', text: 'Auch Daueraufträge', q: [1] },
          },
          {
            kriterium: 'Bargeld erfassen',
            wir: { s: 'ja', text: 'Wie jede andere Ausgabe' },
            andere: { s: 'ja', text: 'Über ein Offlinekonto', q: [1] },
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
        bezahlt: ['Zukunft planen', 'Export als PDF, Excel oder CSV', 'Suche in der Bilanz', 'Werbefreie App', 'Belege hinterlegen', 'Notizen an Ausgaben', 'App-Sperre'],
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
          'Ja. GELD VERSTEHEN ist ein Haushaltsbuch zum Selbst-Eintragen. Du kannst ohne Registrierung sofort starten und die App komplett anonym nutzen. Für Finanzblick brauchst du laut Anbieter ein kostenloses buhl:Konto.',
      },
      {
        frage: 'Was ist der Unterschied zwischen Finanzblick und GELD VERSTEHEN?',
        antwort:
          'Finanzblick ist eine Banking-App mit Haushaltsbuch: Sie liest verknüpfte Bankkonten aus, führt Überweisungen aus und braucht ein buhl:Konto. GELD VERSTEHEN ist ein reines Haushaltsbuch, in das du jede Ausgabe selbst einträgst — ohne Registrierung und ohne Bankzugang.',
      },
      {
        frage: 'Für wen passt Finanzblick, für wen GELD VERSTEHEN?',
        antwort:
          'Finanzblick passt, wenn du alle Bankkonten in einer App sehen, aus der App heraus überweisen und für keine Funktion bezahlen willst. GELD VERSTEHEN passt, wenn du ohne Anmeldung starten, Privates und Gemeinsames in getrennten Büchern führen und ein Haushaltsbuch per QR-Code teilen willst.',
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
        frage: 'Was kostet GELD VERSTEHEN im Vergleich zu Finanzblick?',
        antwort:
          'Bei GELD VERSTEHEN sind und bleiben der Kern und die Hauptfunktionen kostenlos, Premium ist freiwillig. Finanzblick hat laut Anbieter keine Bezahlversion.',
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
      { titel: 'App Store: finanzblick Online-Banking', url: 'https://apps.apple.com/de/app/finanzblick-online-banking/id401912744' },
      { titel: 'Buhl: So richtest du dein Bankkonto in finanzblick ein', url: 'https://www.buhl.de/finanzblick/blog/konto-einrichten/' },
    ],
  },
  {
    slug: 'ynab-alternative',
    name: 'YNAB',
    icon: 'ynab',
    anbieter: 'You Need A Budget LLC',
    stand: 'Dezember 2026',
    standIso: '2026-12-04',
    // Die YNAB-Angaben sind am 04.12.2026 an ynab.com und am deutschen
    // App-Store-Eintrag geprüft. Nicht geprüft: welche deutschen Banken der
    // Bankimport unterstützt — dazu macht die Seite keine Aussage.
    live: true,
    title: 'YNAB-Alternative: Deutsch und kostenlos',
    description:
      'YNAB-Alternative gesucht? YNAB und GELD VERSTEHEN im direkten Vergleich: Sprache, Registrierung, Kosten und Funktionen nebeneinander.',
    h1: 'YNAB oder GELD VERSTEHEN?',
    lead: 'Eine Budget-Methode im Abo und ein Haushaltsbuch zum Selbst-Eintragen. Der Vergleich Punkt für Punkt.',
    kurz: [
      'YNAB ist eine Budget-App mit eigener Methode: Du gibst deinem Geld vorab eine Aufgabe. Nach 34 Tagen Testphase brauchst du ein Abo; die App gibt es laut App Store nur auf Englisch.',
      'GELD VERSTEHEN ist ein Haushaltsbuch auf Deutsch zum Selbst-Eintragen: ohne Registrierung, ohne Bankzugang, der Kern bleibt kostenlos.',
      'YNAB passt, wenn du eine feste Budget-Methode lernen willst und dich Englisch und ein Abo nicht stören. GELD VERSTEHEN passt, wenn du kostenlos und ohne Anmeldung starten willst.',
    ],
    duell: {
      andere: { satz: 'Budget-App mit eigener Methode, im Abo.', q: [3, 4], icon: 'euro' },
      wir: { satz: 'Das Haushaltsbuch, in das du selbst einträgst.' },
    },
    blick: [
      { icon: 'konto', frage: 'Registrierung nötig?', andere: 'Ja', wir: 'Nein', q: [1] },
      { icon: 'sprache', frage: 'Sprache', andere: 'Englisch', wir: 'Deutsch', q: [2] },
      { icon: 'liste', frage: 'Ansatz', andere: 'Budget-Methode', wir: 'Haushaltsbuch', q: [4] },
      { icon: 'euro', frage: 'Kosten', andere: 'Abo nach 34 Tagen', wir: 'Kern kostenlos', q: [3] },
    ],
    weg: {
      andere: ['Dein Geld', 'Du gibst ihm vorab eine Aufgabe', 'Dein Plan für deine Ausgaben'],
      wir: ['Deine Ausgabe', 'Du trägst ein', 'Dein Überblick'],
    },
    alltag: [
      {
        icon: 'karte',
        fall: 'Du zahlst mit Karte',
        andere: 'Die Buchung kommt per Bankimport, oder du trägst sie selbst ein.',
        wir: 'Du tippst den Betrag ein.',
        q: [1],
      },
      {
        icon: 'vertrag',
        fall: 'Eine Jahresrechnung kommt',
        andere: 'Du legst vorher jeden Monat einen Betrag dafür zurück.',
        wir: 'Die App rechnet sie automatisch auf den Monat um.',
        q: [4],
      },
    ],
    braucht: {
      andere: [
        { icon: 'konto', text: 'Ein Benutzerkonto mit deiner E-Mail-Adresse' },
        { icon: 'euro', text: 'Nach 34 Tagen: ein Abo' },
      ],
      wir: [],
      wirHinweis: 'Nichts. Ohne Konto bleiben deine Einträge auf deinem Gerät.',
      q: [1, 3],
    },
    truempfe: {
      andere: [
        { icon: 'liste', titel: 'Feste Methode', text: 'Dein Geld bekommt vorab eine Aufgabe.', q: [4] },
        { icon: 'teilen', titel: 'Für bis zu sechs Personen', text: 'Ein Abo lässt sich mit bis zu sechs Personen teilen.', q: [3] },
        { icon: 'konten', titel: 'App und Browser', text: 'In der App und im Browser nutzbar.', q: [1] },
      ],
      wir: [
        { icon: 'euro', titel: 'Kern kostenlos', text: 'Der Kern und die Hauptfunktionen sind und bleiben kostenlos.' },
        { icon: 'schloss', titel: 'Ohne Registrierung', text: 'Sofort starten, komplett anonym nutzbar.' },
        { icon: 'teilen', titel: 'Gemeinsam führen', text: 'Ein Buch per QR-Code teilen — in Sekunden, ohne Konto.' },
      ],
    },
    tabelle: [
      {
        titel: 'Einstieg',
        zeilen: [
          {
            kriterium: 'Ohne Registrierung nutzbar',
            wir: { s: 'ja', text: 'Komplett anonym' },
            andere: { s: 'nein', text: 'Anmeldung mit E-Mail-Adresse', q: [1] },
          },
          {
            kriterium: 'Ohne Bankzugang nutzbar',
            wir: { s: 'ja', text: 'Keine PIN, keine TAN' },
            andere: { s: 'ja', text: 'Buchungen lassen sich selbst eintragen', q: [1] },
          },
          {
            kriterium: 'Auf Deutsch',
            wir: { s: 'ja', text: 'Deutsch' },
            andere: { s: 'nein', text: 'Laut App Store nur Englisch', q: [2] },
          },
        ],
      },
      {
        titel: 'Im Alltag',
        zeilen: [
          {
            kriterium: 'Umsätze automatisch einlesen',
            wir: { s: 'nein', text: 'Du trägst selbst ein' },
            andere: { s: 'ja', text: 'Bankimport laut Anbieter', q: [1, 5] },
          },
          {
            kriterium: 'Feste Budget-Methode',
            wir: { s: 'nein', text: 'Haushaltsbuch statt Methode' },
            andere: { s: 'ja', text: 'Die YNAB-Methode', q: [4] },
          },
          {
            kriterium: 'Mit anderen teilen',
            wir: { s: 'ja', text: 'Buch per QR-Code teilen' },
            andere: { s: 'ja', text: 'Abo für bis zu sechs Personen', q: [3] },
          },
        ],
      },
      {
        titel: 'Kosten',
        zeilen: [
          {
            kriterium: 'Dauerhaft kostenlos nutzbar',
            wir: { s: 'ja', text: 'Kern bleibt kostenlos' },
            andere: { s: 'nein', text: '34 Tage testen, dann Abo', q: [3] },
          },
          {
            kriterium: 'Ohne Werbung',
            wir: { s: 'teils', text: 'Werbefrei mit Premium' },
            andere: { s: 'ja', text: 'Laut Anbieter immer werbefrei', q: [5] },
          },
        ],
      },
    ],
    kosten: {
      andere: {
        frei: ['34 Tage testen', 'Ohne Kreditkarte'],
        name: 'Abo',
        bezahlt: ['Alle Funktionen', 'Bankimport', 'Teilen mit bis zu sechs Personen'],
        preis: '15,49 € im Monat oder 119 € im Jahr (App Store Deutschland).',
        q: [2, 3],
      },
      wir: {
        frei: ['Einnahmen und Ausgaben eintragen', 'Echte Monatsbilanz', 'Mehrere Haushaltsbücher', 'Teilen per QR-Code'],
        name: 'Premium',
        bezahlt: ['Zukunft planen', 'Export als PDF, Excel oder CSV', 'Suche in der Bilanz', 'Werbefreie App', 'Belege hinterlegen', 'Notizen an Ausgaben', 'App-Sperre'],
        preis: 'Jederzeit kündbar. Den Preis siehst du im Store.',
      },
    },
    wuensche: [
      { text: 'Ich will dauerhaft kostenlos ein Haushaltsbuch führen.', fuer: 'wir' },
      { text: 'Ich will eine feste Budget-Methode lernen.', fuer: 'andere' },
      { text: 'Ich will eine App auf Deutsch.', fuer: 'wir' },
      { text: 'Ich will meinem Geld vorab eine Aufgabe geben.', fuer: 'andere' },
      { text: 'Ich will ohne Anmeldung starten.', fuer: 'wir' },
      { text: 'Ich will Bankumsätze importieren.', fuer: 'andere' },
      { text: 'Ich will sehen, wo mein Geld hingeht, ohne eine Methode zu lernen.', fuer: 'wir' },
      { text: 'Ich will auch im Browser arbeiten.', fuer: 'andere' },
      { text: 'Ich will kein Abo abschließen.', fuer: 'wir' },
      { text: 'Ich will eine App ganz ohne Werbung.', fuer: 'andere' },
    ],
    faq: [
      {
        frage: 'Gibt es eine YNAB-Alternative auf Deutsch?',
        antwort:
          'Ja. GELD VERSTEHEN ist ein Haushaltsbuch auf Deutsch. YNAB gibt es laut App Store nur auf Englisch (Stand: Dezember 2026).',
      },
      {
        frage: 'Gibt es eine kostenlose Alternative zu YNAB?',
        antwort:
          'Ja. Bei GELD VERSTEHEN sind und bleiben der Kern und die Hauptfunktionen kostenlos, Premium ist freiwillig. YNAB lässt sich 34 Tage kostenlos testen, danach brauchst du ein Abo.',
      },
      {
        frage: 'Was ist der Unterschied zwischen YNAB und GELD VERSTEHEN?',
        antwort:
          'YNAB ist eine Budget-App mit eigener Methode: Du gibst deinem Geld vorab eine Aufgabe und planst deine Ausgaben im Voraus. GELD VERSTEHEN ist ein Haushaltsbuch: Du trägst deine Ausgaben ein und siehst, wo dein Geld hingeht — ohne Registrierung und ohne Bankzugang.',
      },
      {
        frage: 'Für wen passt YNAB, für wen GELD VERSTEHEN?',
        antwort:
          'YNAB passt, wenn du eine feste Budget-Methode lernen, Bankumsätze importieren und ein Abo mit bis zu sechs Personen teilen willst. GELD VERSTEHEN passt, wenn du eine App auf Deutsch suchst, ohne Anmeldung starten und kein Abo abschließen willst.',
      },
      {
        frage: 'Was kostet YNAB?',
        antwort:
          'Im deutschen App Store kostet das Abo 15,49 € im Monat oder 119 € im Jahr. Vorher kannst du YNAB 34 Tage kostenlos testen, laut Anbieter ohne Kreditkarte (Stand: Dezember 2026).',
      },
      {
        frage: 'Warum gibt es hier keine Noten?',
        antwort:
          'Weil eine der beiden Apps unsere eigene ist. Ein Anbieter, der sich selbst benotet, wäre nicht glaubwürdig. Deshalb vergleichen wir nur, was du selbst nachprüfen kannst, und nennen die Quelle.',
      },
    ],
    quellen: [
      { titel: 'YNAB: Our Free 34-Day Trial', url: 'https://www.ynab.com/our-free-34-day-trial' },
      { titel: 'App Store: YNAB (deutscher Eintrag)', url: 'https://apps.apple.com/de/app/ynab/id1010865877' },
      { titel: 'YNAB: Pricing', url: 'https://www.ynab.com/pricing' },
      { titel: 'YNAB: The YNAB Method', url: 'https://www.ynab.com/ynab-method' },
      { titel: 'YNAB: Features', url: 'https://www.ynab.com/features' },
    ],
  },
  {
    slug: 'outbank-alternative',
    name: 'Outbank',
    icon: 'outbank',
    anbieter: 'Outbank GmbH',
    stand: 'Dezember 2026',
    standIso: '2026-12-04',
    // Die Outbank-Angaben sind am 04.12.2026 an outbankapp.com, am
    // Outbank-Helpdesk und am deutschen App-Store-Eintrag geprüft.
    live: true,
    title: 'Outbank-Alternative: kostenlos, ohne Abo',
    description:
      'Outbank-Alternative gesucht? Outbank und GELD VERSTEHEN im direkten Vergleich: Kosten, Bankzugang, Registrierung und Funktionen nebeneinander.',
    h1: 'Outbank oder GELD VERSTEHEN?',
    lead: 'Eine Banking-App im Abo und ein Haushaltsbuch zum Selbst-Eintragen. Der Vergleich Punkt für Punkt.',
    kurz: [
      'Outbank ist eine Banking-App für mehrere Konten: Sie ruft deine Umsätze bei der Bank ab und führt Überweisungen aus. Nach 14 Tagen Testphase brauchst du ein Abo.',
      'GELD VERSTEHEN ist ein Haushaltsbuch zum Selbst-Eintragen: ohne Bankzugang, ohne Registrierung, der Kern bleibt kostenlos.',
      'Outbank passt, wenn du alle Konten in einer App sehen und daraus überweisen willst. GELD VERSTEHEN passt, wenn du kein Abo abschließen und jede Ausgabe bewusst eintragen willst.',
    ],
    duell: {
      andere: { satz: 'Die Banking-App für alle deine Konten, im Abo.', q: [2, 4] },
      wir: { satz: 'Das Haushaltsbuch, in das du selbst einträgst.' },
    },
    blick: [
      { icon: 'konto', frage: 'Registrierung nötig?', andere: 'Nein', wir: 'Nein', q: [1] },
      { icon: 'liste', frage: 'Ansatz', andere: 'Banking-App', wir: 'Haushaltsbuch', q: [4] },
      { icon: 'bank', frage: 'Wer trägt ein?', andere: 'Deine Bank', wir: 'Du', q: [4] },
      { icon: 'euro', frage: 'Kosten', andere: 'Abo nach 14 Tagen', wir: 'Kern kostenlos', q: [3] },
    ],
    weg: {
      andere: ['Dein Bankkonto', 'Outbank ruft die Umsätze ab', 'Deine Übersicht'],
      wir: ['Deine Ausgabe', 'Du trägst ein', 'Dein Überblick'],
    },
    alltag: [
      {
        icon: 'karte',
        fall: 'Du zahlst mit Karte',
        andere: 'Die Buchung kommt beim nächsten Abruf von deiner Bank.',
        wir: 'Du tippst den Betrag ein.',
        q: [4],
      },
      {
        icon: 'euro',
        fall: 'Du zahlst bar',
        andere: 'Du trägst die Ausgabe in ein Offline-Konto ein.',
        wir: 'Du tippst den Betrag ein.',
        q: [6],
      },
    ],
    braucht: {
      andere: [
        { icon: 'bank', text: 'Zugang zu deinem Online-Banking, wenn du Konten verknüpfst' },
        { icon: 'euro', text: 'Nach 14 Tagen: ein Abo' },
      ],
      wir: [],
      wirHinweis: 'Nichts. Ohne Konto bleiben deine Einträge auf deinem Gerät.',
      q: [3, 4],
    },
    truempfe: {
      andere: [
        { icon: 'konten', titel: 'Alle Konten in einer App', text: 'Über 4.500 Banken und Bezahldienste laut Anbieter.', q: [4] },
        { icon: 'blitz', titel: 'Überweisen aus der App', text: 'Überweisungen, Daueraufträge und Lastschriften.', q: [4] },
        { icon: 'schloss', titel: 'Daten auf deinem Gerät', text: 'Finanzdaten liegen laut Anbieter verschlüsselt auf deinem Gerät.', q: [5] },
      ],
      wir: [
        { icon: 'euro', titel: 'Kern kostenlos', text: 'Der Kern und die Hauptfunktionen sind und bleiben kostenlos.' },
        { icon: 'schloss', titel: 'Ohne Bankzugang', text: 'Keine Bankdaten, keine PIN, keine TAN.' },
        { icon: 'teilen', titel: 'Gemeinsam führen', text: 'Ein Buch per QR-Code teilen — in Sekunden, ohne Konto.' },
      ],
    },
    tabelle: [
      {
        titel: 'Einstieg',
        zeilen: [
          {
            kriterium: 'Ohne Registrierung nutzbar',
            wir: { s: 'ja', text: 'Komplett anonym' },
            andere: { s: 'ja', text: 'Laut Anbieter anonym nutzbar', q: [1] },
          },
          {
            kriterium: 'Ohne Bankzugang nutzbar',
            wir: { s: 'ja', text: 'Keine PIN, keine TAN' },
            andere: { s: 'ja', text: 'Offline-Konten für Barausgaben', q: [6] },
          },
        ],
      },
      {
        titel: 'Im Alltag',
        zeilen: [
          {
            kriterium: 'Umsätze automatisch einlesen',
            wir: { s: 'nein', text: 'Du trägst selbst ein' },
            andere: { s: 'ja', text: 'Abruf bei deiner Bank', q: [4] },
          },
          {
            kriterium: 'Überweisungen ausführen',
            wir: { s: 'nein', text: 'Kein Banking' },
            andere: { s: 'ja', text: 'Auch Daueraufträge und Lastschriften', q: [4] },
          },
          {
            kriterium: 'Verträge im Blick',
            wir: { s: 'nein', text: 'Fixkosten trägst du selbst ein' },
            andere: { s: 'ja', text: 'Verträge und Fixkosten', q: [4] },
          },
          {
            kriterium: 'Mit anderen teilen',
            wir: { s: 'ja', text: 'Buch per QR-Code teilen' },
            andere: { s: 'teils', text: 'Familienfreigabe auf Apple-Geräten', q: [2] },
          },
        ],
      },
      {
        titel: 'Kosten',
        zeilen: [
          {
            kriterium: 'Dauerhaft kostenlos nutzbar',
            wir: { s: 'ja', text: 'Kern bleibt kostenlos' },
            andere: { s: 'nein', text: '14 Tage testen, dann Abo', q: [3] },
          },
          {
            kriterium: 'Ohne Werbung',
            wir: { s: 'teils', text: 'Werbefrei mit Premium' },
            andere: { s: 'ja', text: 'Laut App Store ohne Werbung', q: [6] },
          },
        ],
      },
    ],
    kosten: {
      andere: {
        frei: ['14 Tage testen'],
        name: 'Abo',
        bezahlt: ['Multibanking', 'Überweisungen', 'Verträge und Fixkosten', 'Auswertung und Budgets'],
        preis: 'Individual: 3,99 € im Monat oder 39,99 € im Jahr (laut Anbieter).',
        q: [2, 3],
      },
      wir: {
        frei: ['Einnahmen und Ausgaben eintragen', 'Echte Monatsbilanz', 'Mehrere Haushaltsbücher', 'Teilen per QR-Code'],
        name: 'Premium',
        bezahlt: ['Zukunft planen', 'Export als PDF, Excel oder CSV', 'Suche in der Bilanz', 'Werbefreie App', 'Belege hinterlegen', 'Notizen an Ausgaben', 'App-Sperre'],
        preis: 'Jederzeit kündbar. Den Preis siehst du im Store.',
      },
    },
    wuensche: [
      { text: 'Ich will dauerhaft kostenlos ein Haushaltsbuch führen.', fuer: 'wir' },
      { text: 'Ich will alle meine Bankkonten in einer App sehen.', fuer: 'andere' },
      { text: 'Ich will kein Abo abschließen.', fuer: 'wir' },
      { text: 'Ich will aus der App heraus überweisen.', fuer: 'andere' },
      { text: 'Ich will meine Bankdaten nirgends eingeben.', fuer: 'wir' },
      { text: 'Ich will nichts von Hand eintragen.', fuer: 'andere' },
      { text: 'Ich will jede Ausgabe bewusst wahrnehmen.', fuer: 'wir' },
      { text: 'Ich will meine Verträge im Blick behalten.', fuer: 'andere' },
      { text: 'Ich will ein Haushaltsbuch gemeinsam führen.', fuer: 'wir' },
      { text: 'Ich will die App auch am Mac nutzen.', fuer: 'andere' },
    ],
    faq: [
      {
        frage: 'Gibt es eine kostenlose Alternative zu Outbank?',
        antwort:
          'Für das Haushaltsbuch ja: Bei GELD VERSTEHEN sind und bleiben der Kern und die Hauptfunktionen kostenlos, Premium ist freiwillig. Outbank lässt sich 14 Tage kostenlos testen, danach brauchst du ein Abo. Banking wie Überweisungen bietet GELD VERSTEHEN nicht.',
      },
      {
        frage: 'Was ist der Unterschied zwischen Outbank und GELD VERSTEHEN?',
        antwort:
          'Outbank ist eine Banking-App: Sie ruft die Umsätze deiner Konten bei der Bank ab und führt Überweisungen aus. GELD VERSTEHEN ist ein Haushaltsbuch: Du trägst jede Ausgabe selbst ein, ohne Bankzugang und ohne Registrierung.',
      },
      {
        frage: 'Für wen passt Outbank, für wen GELD VERSTEHEN?',
        antwort:
          'Outbank passt, wenn du alle Bankkonten in einer App sehen, daraus überweisen und nichts von Hand eintragen willst. GELD VERSTEHEN passt, wenn du kein Abo abschließen, deine Bankdaten nirgends eingeben und jede Ausgabe bewusst wahrnehmen willst.',
      },
      {
        frage: 'Was kostet Outbank?',
        antwort:
          'Laut Anbieter kostet das Individual-Abo 3,99 € im Monat oder 39,99 € im Jahr, das Business-Abo 9,99 € im Monat oder 99,99 € im Jahr. Vorher kannst du Outbank 14 Tage kostenlos testen (Stand: Dezember 2026).',
      },
      {
        frage: 'Muss ich mich bei Outbank registrieren?',
        antwort:
          'Nein. Laut Anbieter lässt sich Outbank anonym und ohne Registrierung nutzen. Eine Outbank ID mit E-Mail-Adresse brauchst du erst, wenn du zum Beispiel ein Abo auf mehreren Geräten nutzen oder Daten zwischen Geräten abgleichen willst. Auch GELD VERSTEHEN kommt ohne Registrierung aus.',
      },
      {
        frage: 'Warum gibt es hier keine Noten?',
        antwort:
          'Weil eine der beiden Apps unsere eigene ist. Ein Anbieter, der sich selbst benotet, wäre nicht glaubwürdig. Deshalb vergleichen wir nur, was du selbst nachprüfen kannst, und nennen die Quelle.',
      },
    ],
    quellen: [
      { titel: 'Outbank Helpdesk: Outbank ID', url: 'https://help.outbankapp.com/de/kb/articles/outbank-id' },
      { titel: 'Outbank: Preise', url: 'https://outbankapp.com/preise/' },
      { titel: 'Outbank Helpdesk: Gibt es eine kostenlose Testversion?', url: 'https://help.outbankapp.com/de/kb/articles/gibt-es-eine-kostenlose-testversion' },
      { titel: 'Outbank: Features', url: 'https://outbankapp.com/features/' },
      { titel: 'Outbank: Sicherheit', url: 'https://outbankapp.com/sicherheit/' },
      { titel: 'App Store: Outbank (deutscher Eintrag)', url: 'https://apps.apple.com/de/app/outbank-banking-und-finanzen/id1094255754' },
    ],
  },
  {
    slug: 'moneycontrol-alternative',
    name: 'MoneyControl',
    icon: 'moneycontrol',
    anbieter: 'Priotecs IT GmbH',
    stand: 'Dezember 2026',
    standIso: '2026-12-04',
    // Die MoneyControl-Angaben sind am 04.12.2026 am deutschen App-Store-Eintrag
    // und an primoco.me geprüft. Nicht belegt und deshalb nicht behauptet: ob
    // die App ohne Registrierung startet.
    live: true,
    title: 'MoneyControl-Alternative: kostenlos',
    description:
      'MoneyControl-Alternative gesucht? MoneyControl und GELD VERSTEHEN im direkten Vergleich: Kosten, Buchungsgrenze, Teilen und Funktionen nebeneinander.',
    h1: 'MoneyControl oder GELD VERSTEHEN?',
    lead: 'Zwei Haushaltsbücher zum Selbst-Eintragen. Der Unterschied liegt bei den Kosten und beim Teilen.',
    kurz: [
      'MoneyControl ist ein Haushaltsbuch zum Selbst-Eintragen. Die Gratisversion erlaubt bis zu 20 Buchungen im Monat; ein einmaliger Kauf hebt die Grenze auf.',
      'GELD VERSTEHEN ist ebenfalls ein Haushaltsbuch zum Selbst-Eintragen: ohne Registrierung, ohne Bankzugang, der Kern bleibt kostenlos.',
      'MoneyControl passt, wenn du einmal zahlen und auch am Rechner im Browser arbeiten willst. GELD VERSTEHEN passt, wenn du kostenlos starten und ein Haushaltsbuch ohne Konto teilen willst.',
    ],
    duell: {
      andere: { satz: 'Das Haushaltsbuch mit App und Web-App.', q: [2], icon: 'liste' },
      wir: { satz: 'Das Haushaltsbuch, in das du selbst einträgst.' },
    },
    blick: [
      { icon: 'liste', frage: 'Wer trägt ein?', andere: 'Du', wir: 'Du', q: [1] },
      { icon: 'euro', frage: 'Kostenlos', andere: 'Bis 20 Buchungen im Monat', wir: 'Kern kostenlos', q: [1] },
      { icon: 'vertrag', frage: 'Vollversion', andere: 'Einmalkauf', wir: 'Premium freiwillig', q: [1] },
      { icon: 'teilen', frage: 'Teilen', andere: 'Über Web-App-Konto', wir: 'Per QR-Code', q: [3] },
    ],
    weg: {
      andere: ['Deine Ausgabe', 'Du trägst ein', 'Dein Überblick'],
      wir: ['Deine Ausgabe', 'Du trägst ein', 'Dein Überblick'],
    },
    alltag: [
      {
        icon: 'liste',
        fall: 'Deine 21. Buchung im Monat',
        andere: 'Die Gratisversion endet bei 20 Buchungen. Für mehr brauchst du den einmaligen Kauf.',
        wir: 'Du trägst einfach weiter ein.',
        q: [1],
      },
      {
        icon: 'teilen',
        fall: 'Ihr führt ein Buch zu zweit',
        andere: 'Die Apps gleichen sich über ein Web-App-Konto ab.',
        wir: 'Du teilst das Buch per QR-Code.',
        q: [3],
      },
    ],
    braucht: {
      andere: [
        { icon: 'euro', text: 'Für mehr als 20 Buchungen im Monat: den einmaligen Kauf' },
        { icon: 'konto', text: 'Für Abgleich und Web-App: ein Web-App-Konto' },
      ],
      wir: [],
      wirHinweis: 'Nichts. Ohne Konto bleiben deine Einträge auf deinem Gerät.',
      q: [1, 3],
    },
    truempfe: {
      andere: [
        { icon: 'euro', titel: 'Einmal zahlen', text: 'Ein einmaliger Kauf hebt die Buchungsgrenze dauerhaft auf.', q: [1] },
        { icon: 'konten', titel: 'Auch im Browser', text: 'Die Web-App läuft am großen Bildschirm.', q: [2] },
        { icon: 'buecher', titel: 'Export für Excel', text: 'CSV-Export deiner Buchungen.', q: [1] },
      ],
      wir: [
        { icon: 'euro', titel: 'Kern kostenlos', text: 'Der Kern und die Hauptfunktionen sind und bleiben kostenlos.' },
        { icon: 'schloss', titel: 'Ohne Registrierung', text: 'Sofort starten, komplett anonym nutzbar.' },
        { icon: 'teilen', titel: 'Gemeinsam führen', text: 'Ein Buch per QR-Code teilen — in Sekunden, ohne Konto.' },
      ],
    },
    tabelle: [
      {
        titel: 'Einstieg',
        zeilen: [
          {
            kriterium: 'Ohne Bankzugang nutzbar',
            wir: { s: 'ja', text: 'Keine PIN, keine TAN' },
            andere: { s: 'ja', text: 'Du trägst selbst ein', q: [1] },
          },
        ],
      },
      {
        titel: 'Im Alltag',
        zeilen: [
          {
            kriterium: 'Mit anderen teilen',
            wir: { s: 'ja', text: 'Buch per QR-Code teilen' },
            andere: { s: 'teils', text: 'Abgleich über Web-App-Konto, kostenpflichtig', q: [1, 3] },
          },
          {
            kriterium: 'Im Browser nutzbar',
            wir: { s: 'nein', text: 'App für das Handy' },
            andere: { s: 'teils', text: 'Web-App, kostenpflichtig', q: [1, 2] },
          },
          {
            kriterium: 'Belege hinterlegen',
            wir: { s: 'teils', text: 'Mit Premium' },
            andere: { s: 'teils', text: 'Als Erweiterung für 2,99 €', q: [1] },
          },
        ],
      },
      {
        titel: 'Kosten',
        zeilen: [
          {
            kriterium: 'Dauerhaft kostenlos nutzbar',
            wir: { s: 'ja', text: 'Kern bleibt kostenlos' },
            andere: { s: 'teils', text: 'Bis 20 Buchungen im Monat', q: [1] },
          },
          {
            kriterium: 'Ohne Abo',
            wir: { s: 'ja', text: 'Premium ist freiwillig' },
            andere: { s: 'ja', text: 'Einmalkauf; Web-App auf Zeit', q: [1] },
          },
        ],
      },
    ],
    kosten: {
      andere: {
        frei: ['Bis zu 20 Buchungen im Monat'],
        name: 'Einmalkauf',
        bezahlt: ['Beliebig viele Buchungen', 'Erweiterungen: Belege, PDF-Berichte', 'Web-App auf Zeit'],
        preis: 'Premium Update 11,99 €, Erweiterungen je 2,99 €, Web-App 35,99 € für 12 Monate (App Store Deutschland).',
        q: [1],
      },
      wir: {
        frei: ['Einnahmen und Ausgaben eintragen', 'Echte Monatsbilanz', 'Mehrere Haushaltsbücher', 'Teilen per QR-Code'],
        name: 'Premium',
        bezahlt: ['Zukunft planen', 'Export als PDF, Excel oder CSV', 'Suche in der Bilanz', 'Werbefreie App', 'Belege hinterlegen', 'Notizen an Ausgaben', 'App-Sperre'],
        preis: 'Jederzeit kündbar. Den Preis siehst du im Store.',
      },
    },
    wuensche: [
      { text: 'Ich will dauerhaft kostenlos ein Haushaltsbuch führen.', fuer: 'wir' },
      { text: 'Ich will einmal zahlen und dann Ruhe haben.', fuer: 'andere' },
      { text: 'Ich will mehr als 20 Buchungen im Monat eintragen, ohne zu zahlen.', fuer: 'wir' },
      { text: 'Ich will auch am Rechner im Browser arbeiten.', fuer: 'andere' },
      { text: 'Ich will ein Haushaltsbuch ohne Konto teilen.', fuer: 'wir' },
      { text: 'Ich will meine Buchungen als CSV für Excel exportieren.', fuer: 'andere' },
      { text: 'Ich will ohne Anmeldung starten.', fuer: 'wir' },
      { text: 'Ich will meine Daten automatisch zwischen Geräten abgleichen.', fuer: 'andere' },
      { text: 'Ich will mehrere Haushaltsbücher führen.', fuer: 'wir' },
      { text: 'Ich will die App auch auf der Apple Watch.', fuer: 'andere' },
    ],
    faq: [
      {
        frage: 'Gibt es eine kostenlose Alternative zu MoneyControl?',
        antwort:
          'Ja. Bei GELD VERSTEHEN sind und bleiben der Kern und die Hauptfunktionen kostenlos, Premium ist freiwillig. Die Gratisversion von MoneyControl erlaubt laut App Store bis zu 20 Buchungen im Monat (Stand: Dezember 2026).',
      },
      {
        frage: 'Was ist der Unterschied zwischen MoneyControl und GELD VERSTEHEN?',
        antwort:
          'Beide sind Haushaltsbücher zum Selbst-Eintragen, ohne Bankzugang. MoneyControl begrenzt die Gratisversion auf 20 Buchungen im Monat und bietet zusätzlich eine kostenpflichtige Web-App für den Browser. Bei GELD VERSTEHEN bleibt der Kern kostenlos, und du teilst ein Buch per QR-Code ohne Konto.',
      },
      {
        frage: 'Für wen passt MoneyControl, für wen GELD VERSTEHEN?',
        antwort:
          'MoneyControl passt, wenn du einmal zahlen, auch im Browser arbeiten und deine Buchungen als CSV exportieren willst. GELD VERSTEHEN passt, wenn du kostenlos starten, ohne Anmeldung auskommen und ein Haushaltsbuch ohne Konto gemeinsam führen willst.',
      },
      {
        frage: 'Was kostet MoneyControl?',
        antwort:
          'Im deutschen App Store kostet das Premium Update für beliebig viele Buchungen einmalig 11,99 €. Erweiterungen wie Belegerfassung oder PDF-Berichte kosten je 2,99 €, die Web-App 14,99 € für 3 Monate oder 35,99 € für 12 Monate (Stand: Dezember 2026).',
      },
      {
        frage: 'Braucht MoneyControl einen Bankzugang?',
        antwort:
          'Nein. In MoneyControl trägst du Einnahmen und Ausgaben selbst ein, genau wie bei GELD VERSTEHEN.',
      },
      {
        frage: 'Warum gibt es hier keine Noten?',
        antwort:
          'Weil eine der beiden Apps unsere eigene ist. Ein Anbieter, der sich selbst benotet, wäre nicht glaubwürdig. Deshalb vergleichen wir nur, was du selbst nachprüfen kannst, und nennen die Quelle.',
      },
    ],
    quellen: [
      { titel: 'App Store: Haushaltsbuch MoneyControl (deutscher Eintrag)', url: 'https://apps.apple.com/de/app/haushaltsbuch-moneycontrol/id465909912' },
      { titel: 'Primoco: MoneyControl', url: 'https://primoco.me/de/' },
      { titel: 'Primoco: Apps', url: 'https://primoco.me/de/apps' },
    ],
  },
];
