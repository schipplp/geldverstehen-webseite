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
// - `live: false` hält die Seite auf noindex und zeigt den Prototyp-Hinweis.

// Status je Feld: ja | nein | teils. Die Zeilen sind als Funktionen formuliert,
// damit ein Haken nicht automatisch „besser“ heißt — jede App hat welche.
export type Status = 'ja' | 'nein' | 'teils';
export type Zelle = { s?: Status; text: string; q?: number[] };
export type Zeile = { kriterium: string; wir: Zelle; andere: Zelle };
export type Gruppe = { titel: string; zeilen: Zeile[] };
export type Quelle = { titel: string; url: string };

export type Alternative = {
  slug: string;
  name: string; // Name der anderen App
  anbieter: string; // Markeninhaber, für den Markenhinweis
  stand: string;
  live: boolean;
  title: string;
  description: string;
  h1: string;
  lead: string;
  // Kopf: beide Apps nebeneinander, je ein Satz und drei Stichworte
  duell: { wir: { satz: string; punkte: string[] }; andere: { satz: string; punkte: string[]; q?: number[] } };
  // Schaubild: So kommen die Zahlen in die App
  weg: { wir: string[]; andere: string[] };
  tabelle: Gruppe[];
  passtAndere: string[];
  passtWir: string[];
  faq: { frage: string; antwort: string }[];
  quellen: Quelle[];
};
export const alternativen: Alternative[] = [
  {
    slug: 'finanzguru-alternative',
    name: 'Finanzguru',
    anbieter: 'dwins GmbH',
    stand: 'Dezember 2026',
    // TODO(Per): Vor dem Livegang
    //   1. Texte freigeben (neu geschrieben, nicht aus dem Designpaket).
    //   2. Alle Angaben zu Finanzguru an den Quellen gegenprüfen — bei der
    //      Recherche waren die Quellseiten nur über Suchergebnisse einsehbar,
    //      nicht im Volltext. Besonders: Registrierung, Preis von Plus,
    //      Testsieg bei Stiftung Warentest.
    //   3. Bestätigen: Die kostenlose GELD VERSTEHEN App zeigt Werbung
    //      (abgeleitet aus dem Premium-Punkt „Werbefreie App“).
    //   4. Dann `live: true` setzen und die Seite in sitemap.xml.ts,
    //      llms-vorlage.md und auf der App-Seite verlinken.
    live: false,
    title: 'Finanzguru-Alternative: der Vergleich mit der GELD VERSTEHEN App',
    description:
      'Finanzguru oder GELD VERSTEHEN App? Der direkte Vergleich: Bankzugang, Registrierung, Kosten und Funktionen nebeneinander — und für wen welche App passt.',
    h1: 'Finanzguru oder GELD VERSTEHEN App?',
    lead: 'Zwei Apps für den Überblick über dein Geld — mit zwei verschiedenen Wegen dorthin. Der Vergleich Punkt für Punkt.',
    duell: {
      andere: {
        satz: 'Liest dein Bankkonto aus und sortiert die Umsätze.',
        punkte: ['Mit Bankzugang', 'Mit Nutzerkonto', 'Automatisch'],
        q: [1, 2],
      },
      wir: {
        satz: 'Das Haushaltsbuch, in das du selbst einträgst.',
        punkte: ['Ohne Bankzugang', 'Ohne Registrierung', 'Selbst eintragen'],
      },
    },
    weg: {
      andere: ['Dein Bankkonto', 'Finanzguru liest aus', 'Dein Überblick'],
      wir: ['Deine Ausgabe', 'Du trägst ein', 'Dein Überblick'],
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
            kriterium: 'Mit Partner oder Familie',
            wir: { s: 'ja', text: 'Buch per QR-Code teilen' },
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
            kriterium: 'Bezahlversion',
            wir: { text: 'Premium: Zukunft planen, PDF, werbefrei, Belege, Notizen, App-Sperre' },
            andere: {
              text: 'Plus: Statistik, Prognose, Budgets, Excel-Export. Berichte nennen 0,99 € pro Woche oder 2,99 € im Monat',
              q: [2, 6, 7],
            },
          },
          {
            kriterium: 'Vermittelt Versicherungen',
            wir: { s: 'nein', text: 'Keine Vermittlung' },
            andere: { s: 'ja', text: 'Als Makler, Provision steckt in der Prämie', q: [5] },
          },
        ],
      },
    ],
    passtAndere: [
      'du alle Bankkonten in einer App sehen willst.',
      'du nichts von Hand eintragen möchtest.',
      'du laufende Verträge automatisch erkennen lassen willst.',
      'du dein Konto mit einer App verknüpfen magst.',
    ],
    passtWir: [
      'du keinen Bankzugang hergeben willst.',
      'du ohne Registrierung und anonym starten willst.',
      'du jede Ausgabe bewusst wahrnehmen willst.',
      'du viel bar zahlst.',
      'ihr ein gemeinsames Buch neben den eigenen führen wollt.',
    ],
    faq: [
      {
        frage: 'Gibt es eine Alternative zu Finanzguru ohne Bankzugang?',
        antwort:
          'Ja. Die GELD VERSTEHEN App ist ein Haushaltsbuch zum Selbst-Eintragen. Du verknüpfst kein Konto und gibst keine Bankdaten, keine PIN und keine TAN preis.',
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
];
