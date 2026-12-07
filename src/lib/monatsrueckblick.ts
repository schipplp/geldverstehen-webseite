// Fakten und Fragen zur Funktionsseite /app/monatsrueckblick/. Genutzt von
// der Seite, den Strukturdaten (FAQPage) und der Markdown-Fassung
// (/app/monatsrueckblick.md), damit alle drei dasselbe sagen.
//
// Quellen: Store-Texte (swoo-digital/onepeek, fastlane/release-notes/
// issue-848.json und issue-909.json), Texte der App (src/Localization/de.json)
// und ihr Verhalten (src/Containers/Review/cards.ts: unter 10 Einträgen der
// kurze Rückblick; src/Containers/Evaluation: Rückblick nur für vergangene
// Monate mit Einträgen).

export const titel = 'Monatsrückblick: dein Monat in der Haushaltsbuch-App';
export const beschreibung =
  'Der Monatsrückblick der GELD VERSTEHEN App: Am 1. zeigt dir dein Haushaltsbuch in ein paar Karten, was übrig blieb, was neu war und was sich verändert hat.';

export const kurz = [
  'Der Monatsrückblick ist eine Auswertung in der GELD VERSTEHEN App, der Haushaltsbuch-App für iPhone und Android.',
  'Nach jedem Monat zeigt er in ein paar Karten, was übrig blieb, was neu war und was sich verändert hat. Man tippt sich durch wie durch eine Story.',
  'Er kommt am 1. des Folgemonats und steht in der Auswertung unter „Monat“, Kachel „Rückblick“.',
  'Kostenlos, ohne Premium. Er braucht keine Kontoanbindung, nur die eigenen Einträge im Haushaltsbuch.',
];

export const schritte = [
  { titel: 'Trag deinen Monat ein', text: 'Einkommen, Fixkosten, Flexkosten — wie immer. Mehr braucht der Rückblick nicht.' },
  { titel: 'Öffne die Auswertung', text: 'Unter „Monat“ wartet die Kachel „Rückblick“. Läuft der Monat noch, steht dort, ab wann er kommt.' },
  { titel: 'Tipp dich durch', text: 'Wie eine Story: rechts weiter, links zurück.' },
];

export const faq = [
  {
    frage: 'Was ist der Monatsrückblick?',
    antwort:
      'Die Auswertung deines Monats in der GELD VERSTEHEN App. Ein paar Karten, durch die du dich tippst wie durch eine Story. Sie zeigen, was übrig blieb, was neu war und was sich verändert hat.',
  },
  {
    frage: 'Wann kommt der Monatsrückblick?',
    antwort:
      'Am 1. des Folgemonats, für den Oktober also am 1. November. Solange der Monat läuft, steht in der Auswertung, ab wann er kommt. Die letzte Karte sagt dir, wann der nächste kommt.',
  },
  {
    frage: 'Wo finde ich den Monatsrückblick in der App?',
    antwort:
      'In der Auswertung unter „Monat“, auf der Kachel „Rückblick“. Mitteilungen von uns können dich auch direkt hinbringen.',
  },
  {
    frage: 'Was zeigt der Monatsrückblick?',
    antwort:
      'Erst den Überblick: was du ausgegeben hast, aufgeteilt in Fix- und Flexkosten, was übrig blieb und wie viel dir von jedem Euro bleibt. Danach kommen nur die Karten, die zu deinem Monat passen — etwa an wie vielen Tagen du eingetragen hast, wie viel mehr oder weniger übrig blieb als im Vormonat, welche Ausgaben neu waren, welche Fixkosten sich geändert haben, dein teuerster Tag oder deine häufigste Ausgabe.',
  },
  {
    frage: 'Kostet der Monatsrückblick etwas?',
    antwort: 'Nein. Der Monatsrückblick ist kostenlos, ohne Premium.',
  },
  {
    frage: 'Was, wenn ich in einem Monat wenig eingetragen habe?',
    antwort:
      'Dann wird er kürzer. Mit weniger als 10 Einträgen zeigt er den Überblick: was du ausgegeben hast und was übrig blieb. Für einen Monat ohne Einträge gibt es keinen Rückblick.',
  },
  {
    frage: 'Kann ich mir frühere Monate noch einmal ansehen?',
    antwort: 'Ja. Jeder vergangene Monat mit Einträgen hat seinen Rückblick, in der Auswertung dieses Monats.',
  },
  {
    frage: 'Braucht der Monatsrückblick eine Kontoanbindung?',
    antwort:
      'Nein. Er liest nur, was du in dein Haushaltsbuch einträgst: Einkommen, Fixkosten und Flexkosten. Die GELD VERSTEHEN App kommt ganz ohne Bankzugang aus.',
  },
];
