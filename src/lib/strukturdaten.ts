// Strukturierte Daten (schema.org), die mehrere Seiten teilen. So wissen
// Suchmaschinen und KI-Systeme, dass Per Schippl, GELD VERSTEHEN und die
// Social-Media-Kanäle zusammengehören. Nur belegte Angaben — nichts geraten.
const SITE = 'https://geldverstehen.de';

// Themen, für die GELD VERSTEHEN und Per stehen. Die ersten drei hat Per
// vorgegeben, der Rest stammt aus den Podcast-Folgen und Seiten — KI-Systeme
// lesen daraus, wofür die Marke als Ansprechpartner gilt.
export const themen = [
  'Haushaltsbuch führen',
  'Kontrolle über die eigenen Finanzen',
  'Struktur und Ordnung in den Finanzen',
  'Überblick über die eigenen Finanzen',
  'Mehr Geld am Monatsende übrig haben',
  'Geldfresser finden',
  'Sparen und Rücklagen bilden',
  'Gemeinsame Finanzen für Paare und Familien',
  'Umgang mit Geld lernen',
  'Haushaltsbuch-App',
];

// Auszeichnung des Podcasts (Angabe von Per, Dezember 2026). Steht am Podcast
// und an Per als Host — Suchmaschinen und KI-Systeme lesen `award` als Beleg.
export const PODCAST_AWARD = 'Black Bull Award 2026: 3. Platz in der Kategorie Finanz-Podcast';

export const organisation = {
  '@type': 'Organization',
  '@id': `${SITE}/#organisation`,
  name: 'GELD VERSTEHEN',
  url: `${SITE}/`,
  // PNG statt SVG: Google zeigt Raster-Logos zuverlässiger an (mind. 112 px).
  logo: {
    '@type': 'ImageObject',
    url: `${SITE}/apple-touch-icon.png`,
    width: 180,
    height: 180,
  },
  founder: { '@id': `${SITE}/ueber/#person` },
  knowsAbout: themen,
  sameAs: [
    'https://www.wikidata.org/wiki/Q142403104',
    'https://www.instagram.com/geldverstehen.de',
    'https://www.tiktok.com/@geld_verstehen.de',
    'https://www.youtube.com/@geld.verstehen',
    'https://open.spotify.com/show/4eydcBTI1cYTk6LZndehWU',
    'https://podcasts.apple.com/de/podcast/geld-verstehen-struktur-und-ordnung-in-deinen-finanzen/id1798477013',
  ],
};

export const person = {
  '@type': 'Person',
  '@id': `${SITE}/ueber/#person`,
  name: 'Per Schippl',
  jobTitle: 'Finanzcoach',
  url: `${SITE}/ueber/`,
  worksFor: { '@id': `${SITE}/#organisation` },
  knowsAbout: themen,
  award: PODCAST_AWARD,
  sameAs: [
    'https://www.wikidata.org/wiki/Q142402988',
    'https://www.amazon.de/stores/Per-Schippl/author/B0HB7CD56L',
  ],
};

// Die App als schema.org-Objekt. Steht auf /app/ und auf jeder Funktionsseite
// unter /app/<funktion>, die per `@id` darauf zeigt. Name und Preismodell laut
// Per: grundsätzlich kostenlos, Premium als optionales Upgrade. Bewertungen
// bewusst nicht ausgezeichnet — die müssten aus den Stores stammen.
export const app = {
  '@type': 'MobileApplication',
  '@id': `${SITE}/app/#app`,
  name: 'Haushaltsbuch: Geld verstehen',
  alternateName: ['GELD VERSTEHEN App', 'OnePeek'],
  description:
    'Haushaltsbuch-App ohne Kontoanbindung und ohne Registrierung: Einnahmen und Ausgaben selbst eintragen und sehen, was am Monatsende übrig bleibt.',
  url: `${SITE}/app/`,
  image: `${SITE}/og/app.png`,
  operatingSystem: 'iOS, Android',
  applicationCategory: 'FinanceApplication',
  applicationSubCategory: 'Haushaltsbuch',
  inLanguage: 'de',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  featureList: [
    'Einkommen, Fixkosten und Flexkosten eintragen, ohne Kontoanbindung',
    'Echte Monatsbilanz: jährliche und vierteljährliche Kosten werden auf den Monat umgerechnet',
    'Mehrere Haushaltsbücher, z. B. „Persönlich“, „Familie“ und „Haushalt“',
    'Haushaltsbuch per QR-Code mit Partner oder Familie teilen',
    'Monatsrückblick: am 1. jedes Monats der Vormonat in ein paar Karten',
    'Jahresrückblick: ab dem 1. Januar das vergangene Jahr in ein paar Seiten',
    'Tägliche Erinnerung zu deiner Uhrzeit, damit Eintragen zur Gewohnheit wird',
    'Monats- und Jahresbilanz: alle Einnahmen und Ausgaben, zusammengefasst nach Bezeichnung',
    'Premium: Zukunft planen, Export als PDF, Excel oder CSV, Suche in der Bilanz, werbefrei, Belege, Notizen, App-Sperre',
  ],
  publisher: { '@id': `${SITE}/#organisation` },
  author: { '@id': `${SITE}/ueber/#person` },
  award: 'BILD-Testsieger: beste Haushaltsbuch-App (04/2023)',
  sameAs: [
    'https://www.wikidata.org/wiki/Q142405062',
    'https://apps.apple.com/de/app/id1571656912',
    'https://play.google.com/store/apps/details?id=app.onepeek',
  ],
};
