// Inhalte der Seite /app/erste-schritte, hier zentral, weil sie auch die
// Markdown-Fassung (erste-schritte.md.ts) und der Einstieg auf /app
// („So funktioniert's“) und llms.txt brauchen; der Fahrplan steht nur noch
// dort, nicht mehr auf der Seite selbst. Quellen: siehe Kopf von
// src/pages/app/erste-schritte.astro.
export const titel = 'Erste Schritte mit der GELD VERSTEHEN App';
export const beschreibung =
  'Du hast die GELD VERSTEHEN App geladen? Hier steht, was du am Anfang wissen musst: einrichten, eintragen, sehen, was übrig bleibt – der Reihe nach.';

// `id` ist der Anker auf der Seite.
export const fahrplan = [
  { id: 'heute', wann: 'Heute', was: 'Einkommen und Fixkosten. Einmal.' },
  { id: 'jeden-tag', wann: 'Jeden Tag', was: 'Flexkosten eintragen. In vier Schritten.' },
  { id: 'bilanz', wann: 'Am Monatsende', was: 'Deine Monatsbilanz: was übrig bleibt.' },
];

// Die Fragen, die am Anfang zählen — wörtlich aus src/lib/app.ts.
export const fragenAmAnfang = [
  'Muss ich mich registrieren?',
  'Muss ich mein Bankkonto verbinden?',
  'Wie sicher sind meine Daten?',
  'Was kostet die App?',
  'Hieß die App nicht mal „OnePeek“?',
];
