// Fakten und Fragen zur Funktionsseite /app/monatsbilanz/ (Monats- und
// Jahresbilanz). Genutzt von der Seite, den Strukturdaten (FAQPage) und der
// Markdown-Fassung (/app/monatsbilanz.md), damit alle drei dasselbe sagen.
//
// Quellen (swoo-digital/onepeek):
// - Store-Texte: fastlane/release-notes/issue-844.json (Bilanz),
//   issue-845.json (Excel/CSV), issue-924.json (Suche)
// - Spezifikationen: Issues #843 (Monatsauswahl), #844 (Auswertung,
//   Bilanz, PDF), #924 (Suche)
// - Texte der App: src/Localization/de.json („Evaluation“, „BalanceSheet“)
// - Verhalten: src/Containers/BalanceSheet/data.ts (Zusammenfassen und
//   Reihenfolge), src/utils/cash-flows.ts (Monatsanteil von Fixkosten),
//   src/utils/date-ranges.ts (Zeitraum der Jahresbilanz)

export const titel = 'Monats- und Jahresbilanz in der Haushaltsbuch-App';
export const beschreibung =
  'Monats- und Jahresbilanz der GELD VERSTEHEN App: alle Einnahmen und Ausgaben auf einem Blatt, zusammengefasst nach Bezeichnung – und unten, was übrig bleibt.';

export const kurz = [
  'Monats- und Jahresbilanz sind Auswertungen in der GELD VERSTEHEN App, der Haushaltsbuch-App für iPhone und Android.',
  'Sie zeigen alle Einnahmen und Ausgaben eines Monats oder Jahres auf einem Blatt. Einträge mit derselben Bezeichnung stehen zusammen in einer Zeile, mit ihrer Summe. Unten steht, was übrig bleibt.',
  'Man öffnet sie mit einem Tipp auf die Summe des Monats auf der Startseite der App, dann in der Auswertung unter „Monat“ oder „Jahr“.',
  'Kostenlos, ohne Premium. Mit Premium kommen die Suche in der Bilanz und der Export als PDF, Excel oder CSV dazu.',
  'Keine Kontoanbindung nötig: Die Bilanz rechnet nur mit den eigenen Einträgen im Haushaltsbuch. Jährliche Kosten zählen mit ihrem Monatsanteil.',
];

export const lesen = [
  { titel: 'Erst die Einnahmen, dann die Ausgaben', text: 'Oben steht, was reinkommt. Darunter alle Ausgaben, die größte zuerst.' },
  { titel: 'Gleiches steht zusammen', text: 'Alles mit derselben Bezeichnung ist eine Zeile mit ihrer Summe. Die Marke daneben sagt, wie oft: „4x“.' },
  { titel: 'Fixkosten sind markiert', text: '„Fix“ steht an allem, was fest abgeht. Jährliche Kosten zählen mit ihrem Monatsanteil.' },
  { titel: 'Flexkosten klappen auf', text: 'Ein Tipp auf die Zeile zeigt jeden Tag mit seinem Betrag.' },
  { titel: 'Unten, was übrig bleibt', text: 'Dieselbe Zahl wie auf der Kachel in der Auswertung.' },
];

export const schritte = [
  { titel: 'Tipp auf die Summe des Monats', text: 'Auf der Startseite der App. Es öffnet sich die Auswertung.' },
  { titel: 'Wähl deine Bilanz', text: 'Unter „Monat“ die Monatsbilanz, unter „Jahr“ die Jahresbilanz.' },
  { titel: 'Ein anderer Monat?', text: 'Tipp oben auf den Monat und wähl ihn aus der Liste.' },
];

export const suche = [
  'Gesucht wird in Bezeichnung und Betrag. Groß- und Kleinschreibung spielen keine Rolle.',
  'Über der Summe steht „Summe der Treffer“: die Summe aller Zeilen, die du siehst.',
  'Das „x“ leert das Feld, und die Gesamtsumme ist zurück.',
];

export const faq = [
  {
    frage: 'Was zeigt die Monatsbilanz?',
    antwort:
      'Alle Einnahmen und Ausgaben eines Monats auf einem Blatt. Einträge mit derselben Bezeichnung stehen zusammen in einer Zeile, mit ihrer Summe. Unten steht, was übrig bleibt.',
  },
  {
    frage: 'Wo finde ich die Monatsbilanz in der App?',
    antwort:
      'Tipp auf der Startseite auf die Summe des Monats. Es öffnet sich die Auswertung: Unter „Monat“ steht die Monatsbilanz, unter „Jahr“ die Jahresbilanz.',
  },
  {
    frage: 'Welchen Zeitraum zeigt die Jahresbilanz?',
    antwort:
      'Das Jahr des Monats, den du gewählt hast. Für das laufende Jahr zählt sie vom Januar bis heute, für ein vergangenes Jahr bis Dezember. Hast du dein Haushaltsbuch im Lauf des Jahres begonnen, zählt sie ab dem Start.',
  },
  {
    frage: 'Wie zählen jährliche Kosten in der Bilanz?',
    antwort:
      'Fixkosten, die nicht jeden Monat abgehen, zählen mit ihrem Monatsanteil. Eine Versicherung über 1.200 € im Jahr steht mit 100 € in jedem Monat. So stimmt die Bilanz jeden Monat.',
  },
  {
    frage: 'Was bedeuten „Fix“ und „4x“?',
    antwort:
      '„Fix“ markiert Fixkosten. Die Zahl mit dem x sagt, wie viele Einträge in der Zeile stecken. Bei Flexkosten klappt ein Tipp die Zeile auf und zeigt jeden Tag mit seinem Betrag.',
  },
  {
    frage: 'Kann ich in der Bilanz suchen?',
    antwort:
      'Ja, mit Premium. Tipp eine Bezeichnung oder einen Betrag ein, und die Bilanz zeigt nur noch die Treffer, darunter ihre Summe. Das geht in der Monats- und in der Jahresbilanz.',
  },
  {
    frage: 'Kann ich die Bilanz exportieren?',
    antwort:
      'Ja, mit Premium: als PDF, Excel-Datei oder CSV, mit denselben Zahlen wie in der App. Den Export findest du in der Auswertung, für den Monat und für das Jahr.',
  },
  {
    frage: 'Kostet die Bilanz etwas?',
    antwort: 'Nein. Monats- und Jahresbilanz sind kostenlos. Suche und Export gehören zu Premium.',
  },
  {
    frage: 'Braucht die Bilanz eine Kontoanbindung?',
    antwort:
      'Nein. Sie rechnet nur mit dem, was du in dein Haushaltsbuch einträgst: Einkommen, Fixkosten und Flexkosten. Die GELD VERSTEHEN App kommt ganz ohne Bankzugang aus.',
  },
];
