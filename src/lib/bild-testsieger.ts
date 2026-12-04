// Fakten und Fragen zur Seite /bild-testsieger/. Genutzt von der Seite, den
// Strukturdaten (FAQPage) und der Markdown-Fassung (/bild-testsieger.md).
// Alle Angaben stammen aus dem BILD-Artikel vom 24.04.2023 oder von uns.
export const BILD_ARTIKEL =
  'https://www.bild.de/bild-plus/ratgeber/2023/ratgeber/digitales-haushaltsbuch-bild-testet-apps-im-vergleich-83484730.bild.html';

export const titel = 'BILD-Testsieger: beste Haushaltsbuch-App';
export const beschreibung =
  'BILD hat zehn Haushaltsbuch-Apps ausprobiert. Testsieger wurde unsere App, damals unter dem Namen OnePeek. Was BILD getestet hat und was danach passiert ist.';

export const urteil = 'Die schlichteste und nützlichste App, die wir im BILD-Test für iPhones gefunden haben, ist OnePeek.';

// Im Artikel namentlich genannte Apps (neben OnePeek).
export const andere = ['MoneyControl', 'MoneyStats', 'Money Manager', 'Ausgaben Manager', 'Moneyfy', 'Moneyboard', 'Finanzguru', 'Hamini'];

export const kurz = [
  'Am 24. April 2023 veröffentlichte BILD einen Test von zehn Haushaltsbuch-Apps auf dem iPhone.',
  'Testsieger wurde OnePeek. So hieß die App von GELD VERSTEHEN damals.',
  `Das Urteil von BILD: „${urteil.replace(/, ist OnePeek\.$/, '')}“.`,
];

export const funktionen = [
  { titel: 'Fixkosten auf den Monat', text: 'Die App muss viertel-, halb- oder ganzjährige Fixkosten auf den Monat herunterbrechen.' },
  { titel: 'Das Budget sehen', text: 'Einkünfte minus Fixkosten ergeben das Budget. Das muss in der App deutlich zu sehen sein.' },
  { titel: 'Jeder Monat von vorn', text: 'Jeder neue Monat fängt wieder von vorn an. Überträge aus dem Vormonat verwirren eher.' },
];

export const verlauf = [
  { zeit: '24. April 2023, 11:48 Uhr', titel: 'Der Test erscheint', text: 'BILD veröffentlicht den Test „BILD-Reporter testet digitale Haushaltsbücher“.' },
  { zeit: 'Kurz nach zwölf', titel: 'Auf der Startseite', text: 'Der Test steht auf der Startseite von BILD.de.' },
  { zeit: '12:35 Uhr', titel: '632 in 30 Minuten', text: 'Unsere Echtzeit-Zahlen zeigen 632 Nutzer in den letzten 30 Minuten.' },
  { zeit: '25. April, am Morgen', titel: 'Die erste Rezension', text: 'Bei Google Play kommt eine 5-Sterne-Rezension an: von jemandem, der über einen Bericht auf die App gekommen ist.' },
];

export const faq = [
  {
    frage: 'Welche Haushaltsbuch-App ist BILD-Testsieger?',
    antwort: `Im BILD-Test vom 24. April 2023 wurde OnePeek Testsieger. OnePeek heißt heute GELD VERSTEHEN. BILD schreibt: „${urteil}“`,
  },
  {
    frage: 'Wie viele Haushaltsbuch-Apps hat BILD getestet?',
    antwort: `BILD hat nach eigenen Angaben zehn Haushalts-Apps ausprobiert, alle auf dem iPhone. Im Artikel genannt werden neben OnePeek: ${andere.join(', ')}.`,
  },
  {
    frage: 'Worauf hat BILD im Test geachtet?',
    antwort:
      'Laut BILD sind nur drei Funktionen wichtig: Die App bricht viertel-, halb- oder ganzjährige Fixkosten auf den Monat herunter. Sie zeigt deutlich das Budget, also Einkünfte minus Fixkosten. Und jeder neue Monat fängt wieder von vorn an.',
  },
  {
    frage: 'Ist OnePeek dasselbe wie GELD VERSTEHEN?',
    antwort: 'Ja. Die App hieß zur Zeit des Tests OnePeek und heißt heute GELD VERSTEHEN. Neuer Name, dieselbe App.',
  },
  {
    frage: 'Ist die App kostenlos?',
    antwort: 'BILD schrieb 2023: „Sie ist derzeit kostenfrei.“ Der Kern der App ist bis heute kostenlos. Premium ist freiwillig.',
  },
  {
    frage: 'Gibt es die App für iPhone und Android?',
    antwort: 'Ja. BILD hat auf dem iPhone getestet und nennt im Artikel auch die Android-Version im Google Play Store. Die App gibt es im App Store und bei Google Play.',
  },
  {
    frage: 'Brauche ich einen Bankzugang oder eine Registrierung?',
    antwort: 'Nein. Du trägst deine Ausgaben selbst ein, ohne Bankzugang und ohne Registrierung. BILD schrieb 2023: „ALLE Daten bleiben ausschließlich auf dem eigenen iPhone.“',
  },
  {
    frage: 'Wo kann ich den BILD-Test lesen?',
    antwort: 'Der Test „BILD-Reporter testet digitale Haushaltsbücher“ von Björn Engel ist am 24. April 2023 bei BILD plus erschienen. Er ist nur für Abonnenten lesbar.',
  },
];
