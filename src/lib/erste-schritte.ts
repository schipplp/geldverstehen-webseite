// Inhalte der Seite /app/erste-schritte, hier zentral, weil sie auch die
// Markdown-Fassung (erste-schritte.md.ts) und der Einstieg auf /app
// („So funktioniert's“, nur der Fahrplan) brauchen. Quellen: siehe Kopf von
// src/pages/app/erste-schritte.astro.
export const titel = 'Erste Schritte mit der GELD VERSTEHEN App';
export const beschreibung =
  'Du hast die GELD VERSTEHEN App geladen? Hier steht, was du am Anfang wissen musst: einrichten, eintragen, auswerten – der Reihe nach.';

// `id` ist der Anker auf der Seite.
export const fahrplan = [
  { id: 'heute', wann: 'Heute', was: 'Einkommen, Fixkosten und Erinnerung. Einmal.' },
  { id: 'jeden-tag', wann: 'Jeden Tag', was: 'Flexkosten eintragen. In vier Schritten.' },
  { id: 'am-ersten', wann: 'Am 1.', was: 'Dein Monatsrückblick ist da.' },
];

export const vorab = [
  'Ohne Registrierung: App auf und los.',
  'Ohne Kontoanbindung: Du trägst selbst ein.',
  'Kostenlos: Der Kern bleibt es auch.',
];

export const tippsHeute = [
  { titel: 'Kontoauszüge daneben', text: 'Die meisten Fixkosten findest du in deinen Kontoauszügen der letzten Monate oder in deinen Verträgen.' },
  { titel: 'Auch das Seltene', text: 'Jährliche Versicherung, Quartalsbeitrag? Trag sie einmal mit ihrem Zeitraum ein. Die App rechnet sie auf den Monat um.' },
  { titel: 'Nicht perfekt, nur angefangen', text: 'Etwas vergessen? Trag es nach, sobald es dir einfällt.' },
];

export const tippsAlltag = [
  { titel: 'Runde ruhig', text: 'Gerundete Beträge reichen. Wer centgenau sein will, gibt meistens nach zwei Wochen auf.' },
  { titel: 'Nenn Gleiches gleich', text: 'Einträge mit derselben Bezeichnung stehen in der Bilanz zusammen, mit ihrer Summe. Also lieber immer „Rewe“ als mal so, mal so.' },
  { titel: 'Ein fester Moment', text: 'Zum Beispiel abends kurz alles nachtragen. Die tägliche Erinnerung sagt dir, wann.' },
  { titel: 'Einen Tag vergessen?', text: 'Passiert. Trag nach, was du noch weißt, und mach morgen weiter.' },
];

// Die Fragen, die am Anfang zählen — wörtlich aus src/lib/app.ts.
export const fragenAmAnfang = [
  'Muss ich mich registrieren?',
  'Muss ich mein Bankkonto verbinden?',
  'Wie sicher sind meine Daten?',
  'Was kostet die App?',
  'Hieß die App nicht mal „OnePeek“?',
];
