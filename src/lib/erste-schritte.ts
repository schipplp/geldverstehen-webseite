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

// Ausblick „Wenn du so weit bist“: eine Zeile je Funktion. Aussagen von den
// Funktionsseiten und der App-Seite (Premium).
export const mehr = [
  { titel: 'Monatsbilanz', text: 'Tipp auf die Summe des Monats – dann siehst du jede Einnahme, jede Ausgabe und was am Ende übrig bleibt.', link: '/app/monatsbilanz' },
  { titel: 'Gemeinsames Haushaltsbuch', text: 'Teil ein Buch per QR-Code mit Partner oder Familie. Ihr tragt beide ein und seht dieselben Zahlen.', link: '/app/gemeinsames-haushaltsbuch' },
  { titel: 'Premium', text: 'Zukunft planen, Export als PDF, Excel oder CSV, keine Werbung. Freiwillig – der Kern bleibt kostenlos.', link: '/app#premium' },
];

// Die Fragen, die am Anfang zählen — wörtlich aus src/lib/app.ts.
export const fragenAmAnfang = [
  'Muss ich mich registrieren?',
  'Muss ich mein Bankkonto verbinden?',
  'Wie sicher sind meine Daten?',
  'Was kostet die App?',
  'Hieß die App nicht mal „OnePeek“?',
];
