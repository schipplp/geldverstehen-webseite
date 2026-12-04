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

export type Zelle = { text: string; q?: number[] };
export type Zeile = { kriterium: string; wir: Zelle; andere: Zelle };
export type Abschnitt = { titel: string; wir: string; andere: string; q?: number[]; fazit: string };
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
  kurz: string[];
  ansatz: { wir: { titel: string; text: string }; andere: { titel: string; text: string; q?: number[] } };
  tabelle: Zeile[];
  abschnitte: Abschnitt[];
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
    title: 'Finanzguru-Alternative: Haushaltsbuch ohne Bankzugang',
    description:
      'Finanzguru-Alternative ohne Bankzugang und ohne Registrierung: die GELD VERSTEHEN App im direkten Vergleich mit Finanzguru — Ansatz, Kosten, Daten und für wen was passt.',
    h1: 'Die Alternative zu Finanzguru — ohne Bankzugang',
    lead: 'Finanzguru liest dein Konto aus. Die GELD VERSTEHEN App kommt ohne Bankzugang und ohne Registrierung aus: Du trägst selbst ein, was reinkommt und rausgeht. Hier steht, was die beiden Apps unterscheidet — und für wen welche passt.',
    kurz: [
      'Finanzguru funktioniert nur mit einem Girokonto samt Online-Banking. Die GELD VERSTEHEN App braucht keinen Bankzugang — keine PIN, keine TAN.',
      'Die GELD VERSTEHEN App startest du ohne Registrierung und nutzt sie komplett anonym.',
      'Finanzguru nimmt dir das Eintragen ab und erkennt Verträge. In der GELD VERSTEHEN App trägst du selbst ein — in zwei Sekunden pro Ausgabe.',
      'Beide Apps sind in der Grundversion kostenlos. Finanzguru zeigt dort die Buchungen der letzten drei Monate; Statistik, Prognose und Budgets gehören zum Plus-Abo.',
    ],
    ansatz: {
      andere: {
        titel: 'Finanzguru liest aus',
        text: 'Du verknüpfst dein Girokonto. Die App holt die Umsätze ab, sortiert sie und erkennt laufende Verträge. Du musst nichts tippen — dafür bekommt die App Zugriff auf dein Konto.',
        q: [1, 2],
      },
      wir: {
        titel: 'GELD VERSTEHEN: Du trägst ein',
        text: 'Einkommen und Fixkosten trägst du einmal ein, die App übernimmt sie jeden Monat. Deine Flexkosten tippst du selbst — Kaffee, Einkauf, Tanken. So siehst du jeden Tag, was übrig bleibt.',
      },
    },
    tabelle: [
      {
        kriterium: 'So kommen die Zahlen in die App',
        wir: { text: 'Du trägst selbst ein — in zwei Sekunden pro Ausgabe.' },
        andere: { text: 'Die App liest die Umsätze deines Bankkontos aus.', q: [1] },
      },
      {
        kriterium: 'Bankzugang',
        wir: { text: 'Nicht nötig. Keine Bankdaten, keine PIN, keine TAN.' },
        andere: {
          text: 'Pflicht: ein Girokonto in Deutschland oder Österreich mit Online-Banking. Ohne ist die App laut Anbieter nicht nutzbar.',
          q: [1],
        },
      },
      {
        kriterium: 'Registrierung',
        wir: { text: 'Nicht nötig. Du nutzt die App komplett anonym. Ein Konto ist freiwillig.' },
        andere: { text: 'Nötig: Du legst ein Nutzerkonto an und meldest dich damit an.', q: [1] },
      },
      {
        kriterium: 'Bargeld',
        wir: { text: 'Trägst du ein wie jede andere Ausgabe — bar und Karte landen an einem Ort.' },
        andere: { text: 'Über ein eigenes Bargeldkonto in der App, das du von Hand pflegst.', q: [3] },
      },
      {
        kriterium: 'Kostenlose Version',
        wir: { text: 'Der Kern und die Hauptfunktionen sind und bleiben kostenlos.' },
        andere: {
          text: 'Konten einbinden, Analysen und Vertragserkennung. Die Buchungshistorie zeigt die letzten drei Monate.',
          q: [2],
        },
      },
      {
        kriterium: 'Bezahlversion',
        wir: {
          text: 'Premium: Zukunft planen, PDF-Download, werbefreie App, Belege, Notizen und App-Sperre. Jederzeit kündbar.',
        },
        andere: {
          text: 'Plus: Statistik, Prognose, Budgets, Sammlungen und Excel-Export. Berichte nennen 0,99 € pro Woche oder 2,99 € im Monat — der Preis hängt vom Store ab.',
          q: [2, 6, 7],
        },
      },
      {
        kriterium: 'Mit Partner oder Familie',
        wir: {
          text: 'Du teilst ein Haushaltsbuch per QR-Code. Ihr seht dieselben Zahlen, persönliche Bücher bleiben privat.',
        },
        andere: {
          text: 'Ein Gemeinschaftskonto lässt sich einbinden, jeder mit eigenen Zugangsdaten. Die App unterscheidet bei Buchungen nicht zwischen Gemeinschafts- und Einzelkonto.',
          q: [4],
        },
      },
      {
        kriterium: 'Mehrere Bankkonten in einer Übersicht',
        wir: { text: 'Nein. Die App kennt deine Konten nicht — sie kennt nur, was du einträgst.' },
        andere: { text: 'Ja. Dafür ist die App gebaut.', q: [1, 2] },
      },
      {
        kriterium: 'Verträge erkennen',
        wir: { text: 'Nein. Deine Fixkosten trägst du einmal selbst ein.' },
        andere: { text: 'Ja, in der kostenlosen Version enthalten.', q: [2] },
      },
      {
        kriterium: 'Versicherungen vermitteln',
        wir: { text: 'Nein. Wir vermitteln keine Verträge.' },
        andere: {
          text: 'Ja. Die Finanzguru Versicherungsservice GmbH ist Versicherungsmakler; die Provision steckt in der Versicherungsprämie.',
          q: [5],
        },
      },
    ],
    abschnitte: [
      {
        titel: 'Bankzugang: Pflicht oder gar nicht nötig',
        andere:
          'Finanzguru braucht ein Girokonto bei einer Bank in Deutschland oder Österreich mit Online-Banking-Zugang. Ohne lässt sich die App laut Anbieter nicht nutzen.',
        wir: 'Die GELD VERSTEHEN App fragt nie nach deiner Bank. Du gibst keine Bankdaten, keine PIN und keine TAN preis. Es spielt auch keine Rolle, bei welcher Bank du bist oder wie viele Konten du hast.',
        q: [1],
        fazit: 'Wenn du deine Kontodaten nicht an eine App geben willst, ist das der entscheidende Unterschied.',
      },
      {
        titel: 'Registrierung: Konto anlegen oder einfach loslegen',
        andere: 'Für Finanzguru legst du ein Nutzerkonto an und meldest dich damit an.',
        wir: 'Die GELD VERSTEHEN App öffnest du und fängst an. Ohne Registrierung, komplett anonym. Ohne Konto bleiben deine Einträge auf deinem Gerät — du hinterlegst nichts bei uns. Ein Konto kannst du dir freiwillig anlegen.',
        q: [1],
        fazit: 'Je weniger zwischen dir und der ersten Eintragung steht, desto eher fängst du an.',
      },
      {
        titel: 'Eintragen: automatisch oder selbst',
        andere:
          'Finanzguru nimmt dir das Eintragen ab. Die Umsätze kommen vom Konto und werden sortiert. Bargeld erfasst du über ein eigenes Bargeldkonto von Hand.',
        wir: 'In der GELD VERSTEHEN App trägst du jede Ausgabe selbst ein — in zwei Sekunden. Das ist Absicht: Wer weiß, dass er jede Ausgabe notiert, überlegt automatisch zweimal. Bar oder Karte macht dabei keinen Unterschied.',
        q: [1, 3],
        fazit: 'Automatisch ist bequemer. Selbst eintragen macht dir jede Ausgabe bewusst.',
      },
      {
        titel: 'Kosten: was die kostenlose Version kann',
        andere:
          'Die Grundversion von Finanzguru ist kostenlos und zeigt die Buchungen der letzten drei Monate. Statistik, Prognose, Budgets, Sammlungen und Excel-Export gehören zum Plus-Abo. Zum Preis nennen Berichte 0,99 € pro Woche oder 2,99 € im Monat.',
        wir: 'In der GELD VERSTEHEN App sind und bleiben der Kern und die Hauptfunktionen kostenlos. Premium legt obendrauf: Zukunft planen, PDF-Download, werbefreie App, Belege, Notizen und App-Sperre.',
        q: [2, 6, 7],
        fazit: 'Preise ändern sich. Prüfe sie vor dem Abschluss im App Store oder bei Google Play.',
      },
      {
        titel: 'Gemeinsame Finanzen: Konto einbinden oder Buch teilen',
        andere:
          'In Finanzguru bindest du ein Gemeinschaftskonto ein, jeder mit seinen eigenen Zugangsdaten. Bei den Buchungen unterscheidet die App nicht zwischen Gemeinschafts- und Einzelkonto. Der Anbieter empfiehlt, das Gemeinschaftskonto aus der Statistik auszuschließen, damit sie nicht verzerrt.',
        wir: 'In der GELD VERSTEHEN App führst du mehrere Haushaltsbücher — etwa „Persönlich“, „Familie“ und „Haushalt“. Ein Buch teilst du per QR-Code mit deinem Partner oder deiner Familie, in Sekunden und ohne Konto. Jedes Buch hat seine eigene Bilanz.',
        q: [4],
        fazit: 'Für Paare zählt, ob gemeinsames und eigenes Geld sauber getrennt bleiben.',
      },
      {
        titel: 'Womit die Anbieter Geld verdienen',
        andere:
          'Finanzguru bietet das Plus-Abo an. Dazu vermittelt die Finanzguru Versicherungsservice GmbH als Versicherungsmakler Versicherungen. Die Provision zahlst du nicht extra, sie steckt in der Versicherungsprämie.',
        wir: 'Wir verdienen an Premium. Die kostenlose Version zeigt Werbung, mit Premium ist die App werbefrei. Wir vermitteln keine Verträge und keine Versicherungen.',
        q: [2, 5],
        fazit: 'Es lohnt sich zu wissen, woran eine kostenlose App verdient.',
      },
    ],
    passtAndere: [
      'du alle Bankkonten in einer App sehen willst.',
      'du nichts von Hand eintragen möchtest.',
      'du laufende Verträge automatisch erkennen lassen willst.',
      'es für dich in Ordnung ist, dein Konto mit einer App zu verknüpfen.',
    ],
    passtWir: [
      'du keinen Bankzugang hergeben willst.',
      'du ohne Registrierung und anonym starten willst.',
      'du jede Ausgabe bewusst wahrnehmen willst, statt sie nur aufgelistet zu bekommen.',
      'du viel bar zahlst.',
      'ihr als Paar oder Familie ein gemeinsames Buch neben den eigenen führen wollt.',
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
        frage: 'Ist selbst eintragen nicht viel Arbeit?',
        antwort:
          'Einkommen und Fixkosten trägst du einmal ein, die App übernimmt sie jeden Monat. Danach bleiben nur deine Flexkosten — Kaffee, Einkauf, Tanken. Eine Ausgabe ist in zwei Sekunden getippt.',
      },
      {
        frage: 'Was kostet die GELD VERSTEHEN App im Vergleich zu Finanzguru?',
        antwort:
          'Beide Apps haben eine kostenlose Grundversion. In der GELD VERSTEHEN App sind und bleiben der Kern und die Hauptfunktionen kostenlos, Premium ist freiwillig. Bei Finanzguru gehören Statistik, Prognose und Budgets zum Plus-Abo; der Preis hängt vom Store ab.',
      },
      {
        frage: 'Kann ich meine Daten aus Finanzguru in die GELD VERSTEHEN App übernehmen?',
        antwort:
          'Einen Import gibt es nicht. Du brauchst ihn auch nicht: Du trägst Einkommen und Fixkosten einmal ein und startest mit dem laufenden Monat.',
      },
      {
        frage: 'Kann ich beide Apps nebeneinander nutzen?',
        antwort:
          'Ja. Die GELD VERSTEHEN App braucht keinen Bankzugang und stört keine andere App. Manche nutzen eine Banking-App für die Kontoübersicht und ein Haushaltsbuch, um ihre Ausgaben bewusst zu führen.',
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
