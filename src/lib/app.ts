// Fakten und Texte zur Seite /app/. Genutzt von der Seite, den
// Strukturdaten (FAQPage) und der Markdown-Fassung (/app.md), damit alle drei
// dasselbe sagen. Quellen: Designpaket, App-Store-Texte und Angaben von Per.

// Fallback ohne Kanal-Kennung — das Skript am Seitenende von /app hängt sie an.
export const APP_STORE = 'https://apps.apple.com/de/app/id1571656912';
export const PLAY_STORE = 'https://play.google.com/store/apps/details?id=app.onepeek';
export const BILD_ARTIKEL =
  'https://www.bild.de/bild-plus/ratgeber/2023/ratgeber/digitales-haushaltsbuch-bild-testet-apps-im-vergleich-83484730.bild.html';

// Titel bitte nicht ohne Blick in die Search Console ändern: Jede Änderung
// (17.11., 07.12.2026) hat die Seite für einige Tage von Position ~9 auf
// 11–13 fallen lassen. Wenn testen, dann den Titel allein und mit 4–6 Wochen
// Beobachtung.
export const titel = 'Haushaltsbuch-App — das Haushaltsbuch, das du wirklich führst';
export const beschreibung =
  'Kostenlose Haushaltsbuch-App für iPhone und Android – ohne Kontoanbindung, ohne Registrierung. Ausgaben in zwei Sekunden eintragen. BILD-Testsieger, früher OnePeek.';

// Die App in Kürze — für die Markdown-Fassung und KI-Systeme.
export const kurz = [
  'Die GELD VERSTEHEN App ist ein Haushaltsbuch fürs Handy, für iPhone und Android. Im App Store heißt sie „Haushaltsbuch: Geld verstehen“. Früher hieß sie OnePeek.',
  'Der Kern und die Hauptfunktionen sind kostenlos. Premium ist freiwillig.',
  'Keine Kontoanbindung und keine Registrierung: Du trägst Einnahmen und Ausgaben selbst ein. Ohne Konto bleiben deine Einträge auf deinem Gerät.',
  'BILD-Testsieger als beste Haushaltsbuch-App (04/2023), bekannt aus stern TV, weit über 100.000 Downloads.',
  'Entwickelt von GELD VERSTEHEN aus Oldenburg, der Marke von Finanzcoach Per Schippl.',
];

// „So funktioniert's“ — die drei Schritte von der Seite.
export const schritte = [
  { titel: 'Einkommen und Fixkosten', text: 'Einmal eintragen — Gehalt, Miete, Handy, Versicherung. Die App übernimmt sie jeden Monat.' },
  { titel: 'Deine Flexkosten', text: 'Kaffee, Einkauf, Tanken — in zwei Sekunden eingetragen. Alles, was jeden Monat anders ausfällt und in deiner Hand liegt.' },
  { titel: 'Und du siehst, was übrig bleibt', text: 'Jeden Tag aktuell. Jährliche Kosten sind schon eingerechnet.' },
];

// Weitere Vorteile (Text wie auf der Seite).
export const vorteileText = [
  { titel: 'Mehrere Haushaltsbücher', text: 'Trenne „Persönlich“, „Familie“ und „Haushalt“ sauber voneinander. Jedes Buch hat seine eigene Bilanz.' },
  { titel: 'Gemeinsam mit Partner oder Familie', text: 'Teile ein Buch per QR-Code mit deinem Partner oder deiner Familie — in Sekunden, ohne Konto. Persönliche Bücher bleiben trotzdem privat.' },
];

export const premium = [
  { titel: 'Zukunft planen', text: 'Sieh voraus, wie sich dein Geld in den kommenden Monaten entwickelt.' },
  { titel: 'Export und Suche', text: 'Deine Bilanz als PDF, Excel oder CSV – und jeden Eintrag finden, mit der Summe der Treffer.' },
  { titel: 'Werbefreie App', text: 'Keine Werbung, nur deine Zahlen.' },
  { titel: 'Belege hinterlegen', text: 'Kassenzettel und Dokumente direkt an die Ausgabe hängen.' },
  { titel: 'Notizen an Ausgaben', text: 'Halt fest, worum es bei einer Buchung ging.' },
  { titel: 'App-Sperre', text: 'Deine Finanzen bleiben hinter Code oder Face ID.' },
];

export const faq = [
  {
    frage: 'Wie funktioniert die echte Monatsbilanz?',
    antwort:
      'Kosten, die nicht monatlich abgehen — etwa jährliche Versicherungen oder Quartalsbeiträge — trägst du einmal mit ihrem Zeitraum ein. Die App rechnet sie automatisch auf den Monat um, sodass deine Bilanz jeden Monat stimmt.',
  },
  {
    frage: 'Hieß die App nicht mal „OnePeek“?',
    antwort:
      'Ja. Die App heißt jetzt GELD VERSTEHEN. Es ist dieselbe App mit denselben Funktionen und deinen bestehenden Daten — nur unter dem Namen der Marke, zu der sie gehört. Wenn du OnePeek bereits installiert hast, bekommst du die Umbenennung einfach als Update.',
  },
  {
    frage: 'Muss ich mich registrieren?',
    antwort:
      'Nein. Du kannst ohne Registrierung sofort starten und die App komplett anonym nutzen — ohne Konto, ohne Daten zu hinterlegen. Wenn du möchtest, kannst du dir ein Konto anlegen und bekommst damit zusätzliche Möglichkeiten. Freiwillig, nicht nötig.',
  },
  {
    frage: 'Muss ich mein Bankkonto verbinden?',
    antwort:
      'Nein. Du trägst deine Einnahmen und Ausgaben selbst ein — eine Kontoanbindung ist nicht nötig. Du gibst keine Bankdaten, keine PIN und keine TAN preis.',
  },
  {
    frage: 'Wie sicher sind meine Daten?',
    antwort:
      'Wir setzen auf Datenverschlüsselung nach neustem Standard. Ohne Konto bleiben deine Einträge ohnehin auf deinem Gerät — du hinterlegst nichts bei uns.',
  },
  {
    frage: 'Was kostet die App?',
    antwort:
      'Der Kern und die Hauptfunktionen sind und bleiben kostenlos. Zusätzlich gibt es Premium-Funktionen für alle, die mehr wollen.',
  },
  {
    frage: 'Zeigt mir die App, wie mein Monat gelaufen ist?',
    antwort:
      'Ja. Am 1. jedes Monats kommt dein Monatsrückblick: In ein paar Karten zeigt dir die App, was übrig blieb, was neu war und was sich verändert hat. Er ist kostenlos und steht in der Auswertung unter „Monat“.',
  },
  {
    frage: 'Gibt es auch einen Rückblick auf das ganze Jahr?',
    antwort:
      'Ja. Ab dem 1. Januar feiert die Auswertung dein Jahr mit dem Haushaltsbuch: was du geschafft hast, was übrig blieb und was sich verändert hat. Der Jahresrückblick ist kostenlos und steht in der Auswertung unter „Jahr“.',
  },
  {
    frage: 'Kann ich die App mit meiner Familie oder meinem Partner teilen?',
    antwort:
      'Ja. Du kannst ein Haushaltsbuch per QR-Code teilen, sodass ihr eure gemeinsamen Finanzen zusammen verwaltet — parallel zu eigenen, persönlichen Haushaltsbüchern.',
  },
  {
    frage: 'Wie bekomme ich meine Daten aus der App heraus?',
    antwort: 'Mit Premium exportierst du deine Monats- oder Jahresbilanz als PDF, Excel-Datei oder CSV – zum Ablegen, Weiterrechnen oder für jede Tabellen-App.',
  },
];
