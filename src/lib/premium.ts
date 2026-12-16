// Fakten und Fragen zur Seite /app/premium/. Genutzt von der Seite, den
// Strukturdaten (FAQPage) und der Markdown-Fassung (/app/premium.md), damit
// alle drei dasselbe sagen.
//
// Quellen: die Premium-Liste von /app (src/lib/app.ts, „premium“), Texte der
// App (swoo-digital/onepeek, src/Localization/de.json: „GeneralSettings“,
// „Settings.get-premium“, „Export“, „PremiumTeaser.export“) und ihr Verhalten
// (src/Containers/Settings/General.tsx: Zukunfts-Ansicht, Notizen,
// Kassenzettel und App-Sperre werden unter Einstellungen › Allgemein
// eingeschaltet, ohne Premium führen sie zu Premium). Preise nennen wir
// nicht: Die stehen in der App.
import { premium } from './app';

export const titel = 'Premium: mehr aus der Haushaltsbuch-App holen';
export const beschreibung =
  'GELD VERSTEHEN Premium: Zukunft planen, Export und Suche, Belege, Notizen, App-Sperre und keine Werbung. Der Kern der Haushaltsbuch-App bleibt kostenlos.';

export { premium };

export const kurz = [
  'Premium ist das freiwillige Extra der GELD VERSTEHEN App, der Haushaltsbuch-App für iPhone und Android.',
  'Der Kern und die Hauptfunktionen sind und bleiben kostenlos – auch Monatsbilanz, Monats- und Jahresrückblick, das gemeinsame Haushaltsbuch und die tägliche Erinnerung.',
  'Premium legt obendrauf: Zukunft planen, Export und Suche, Belege hinterlegen, Notizen an Ausgaben, App-Sperre und eine werbefreie App.',
  'Du holst es dir in der App unter Einstellungen, „Hol dir Premium“. Jederzeit kündbar, der kostenlose Kern bleibt dir erhalten.',
];

export const schritte = [
  { titel: 'Hol dir Premium', text: 'In der App unter Einstellungen: „Hol dir Premium“.' },
  { titel: 'Schalt ein, was du brauchst', text: 'Zukunfts-Ansicht, Notizen, Kassenzettel und App-Sperre stehen in den Einstellungen unter „Allgemein“.' },
  { titel: 'Export und Suche sind sofort da', text: 'In der Auswertung und in deiner Monats- und Jahresbilanz.' },
];

export const faq = [
  {
    frage: 'Was kostet die GELD VERSTEHEN App ohne Premium?',
    antwort: 'Nichts. Der Kern und die Hauptfunktionen sind und bleiben kostenlos. Premium ist freiwillig.',
  },
  {
    frage: 'Was bekomme ich mit Premium?',
    antwort:
      'Zukunft planen, Export und Suche, Belege hinterlegen, Notizen an Ausgaben, die App-Sperre und eine App ohne Werbung.',
  },
  {
    frage: 'Brauche ich Premium für den Monats- oder Jahresrückblick?',
    antwort:
      'Nein. Monatsbilanz, Monatsrückblick, Jahresrückblick, das gemeinsame Haushaltsbuch und die tägliche Erinnerung sind kostenlos, ohne Premium.',
  },
  {
    frage: 'Wie bekomme ich meine Daten aus der App heraus?',
    antwort:
      'Mit Premium exportierst du deine Monats- oder Jahresbilanz: als PDF zum Ablegen und Teilen, als Excel-Datei zum Weiterrechnen oder als CSV für jede Tabellen-App.',
  },
  {
    frage: 'Was macht die Zukunfts-Ansicht?',
    antwort:
      'Du siehst voraus, wie sich dein Geld in den kommenden Monaten entwickelt, und bearbeitest schon heute deine Einnahmen und Ausgaben von morgen.',
  },
  {
    frage: 'Wie hänge ich einen Kassenzettel an eine Ausgabe?',
    antwort:
      'Schalt in den Einstellungen unter „Allgemein“ „Kassenzettel hinzufügen“ ein. Dann machst du Bilder von deinen Kassenzetteln und fügst sie deinen Flexkosten hinzu – aus der Kamera, deinen Fotos oder Dateien.',
  },
  {
    frage: 'Was macht die App-Sperre?',
    antwort: 'Ist sie an, musst du GELD VERSTEHEN beim Öffnen entsperren – mit Code oder Face ID.',
  },
  {
    frage: 'Kann ich Premium kündigen?',
    antwort: 'Ja, jederzeit. Der kostenlose Kern bleibt dir erhalten.',
  },
];

// Jede Funktion im Detail, für die großen Abschnitte auf der Seite und die
// Markdown-Fassung. Texte aus der App (de.json: GeneralSettings, PremiumTeaser,
// Export, EntryList.adHeader) und von den Seiten /app und /app/monatsbilanz.
export const details = [
  {
    id: 'zukunft',
    name: 'Zukunft planen',
    titel: 'Dein Geld von morgen. Schon heute.',
    text: 'Sieh voraus, wie sich dein Geld in den kommenden Monaten entwickelt.',
    punkte: [
      'Auf der Startseite blätterst du in die kommenden Monate.',
      'Einnahmen und Ausgaben trägst du auch mit einem Datum in der Zukunft ein.',
      'Einschalten in den Einstellungen unter „Allgemein“: Zukunfts-Ansicht.',
    ],
  },
  {
    id: 'export',
    name: 'Export',
    titel: 'Deine Zahlen, wie du sie brauchst.',
    text: 'Deine Monats- oder Jahresbilanz als Datei, direkt aus der Auswertung – mit denselben Zahlen wie in der App.',
    punkte: ['PDF zum Ablegen und Teilen.', 'Excel zum Weiterrechnen.', 'CSV für jede Tabellen-App.'],
  },
  {
    id: 'suche',
    name: 'Suche',
    titel: 'Wie viel ging an Rewe? Tipp es ein.',
    text: 'In der Monats- und Jahresbilanz findest du jeden Eintrag und siehst sofort die Summe der Treffer.',
    punkte: [
      'Gesucht wird in Bezeichnung und Betrag. Groß- und Kleinschreibung spielen keine Rolle.',
      'Über der Summe steht „Summe der Treffer“: die Summe aller Zeilen, die du siehst.',
      'Das „x“ leert das Feld, und die Gesamtsumme ist zurück.',
    ],
  },
  {
    id: 'belege',
    name: 'Belege hinterlegen',
    titel: 'Der Kassenzettel hängt an der Ausgabe.',
    text: 'Mach Bilder von deinen Kassenzetteln und häng sie an deine Flexkosten.',
    punkte: [
      'Aus der Kamera, deinen Fotos oder Dateien.',
      'Ein Tipp zeigt dir den Kassenzettel groß.',
      'Einschalten in den Einstellungen unter „Allgemein“: Kassenzettel hinzufügen.',
    ],
  },
  {
    id: 'notizen',
    name: 'Notizen an Ausgaben',
    titel: 'Halt fest, worum es ging.',
    text: 'Schreib eine Notiz an deine Flexkosten – direkt beim Eintragen.',
    punkte: [
      'In der Zusammenfassung unter „Notiz“.',
      'Ein Haken zeigt dir: Die Notiz ist drin.',
      'Einschalten in den Einstellungen unter „Allgemein“: Notizen.',
    ],
  },
  {
    id: 'app-sperre',
    name: 'App-Sperre',
    titel: 'Deine Finanzen bleiben hinter Code oder Face ID.',
    text: 'Ist die App-Sperre an, musst du GELD VERSTEHEN beim Öffnen entsperren.',
    punkte: [
      'Einschalten in den Einstellungen unter „Allgemein“.',
      'Die App nutzt dafür die Entsperrung deines Handys.',
    ],
  },
  {
    id: 'werbefrei',
    name: 'Werbefreie App',
    titel: 'Keine Werbung, nur deine Zahlen.',
    text: 'Ohne Premium kann in deinen Listen eine Anzeige stehen. Mit Premium siehst du nur deine Einträge.',
    punkte: [],
  },
];
