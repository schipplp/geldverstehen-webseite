// Der Ratgeber rund ums Haushaltsbuch: Hauptartikel und Unterseiten.
// Eine Quelle für die Übersicht „Alles zum Haushaltsbuch“ am Ende jedes
// Artikels, für die „Mehr dazu“-Verweise, die Sitemap und llms.txt.
//
// Inhalte der Unterseiten stammen aus dem bestehenden Artikel und aus Pers
// Buch (Kapitel 5 bis 7, Manuskript v3). Per hat die Nutzung der Buchtexte
// auf der Website freigegeben.

export interface RatgeberSeite {
  /** Pfad mit Schrägstrich am Ende, wie in der Sitemap */
  pfad: string;
  /** Kurzer Name für Listen und Brotkrumen */
  name: string;
  /** Überschrift der Seite (H1) */
  h1: string;
  /** Seitentitel für Suchmaschinen (ohne „· GELD VERSTEHEN“) */
  titel: string;
  /** Meta-Beschreibung */
  beschreibung: string;
  /** Ein Satz für die Übersicht und die „Mehr dazu“-Verweise */
  teaser: string;
}

export const HAUPTARTIKEL: RatgeberSeite = {
  pfad: '/haushaltsbuch-fuehren/',
  name: 'Haushaltsbuch führen',
  h1: 'Haushaltsbuch führen: Warum die meisten scheitern – und wie es wirklich funktioniert',
  titel: 'Haushaltsbuch führen: Anleitung, die wirklich funktioniert',
  beschreibung:
    'Haushaltsbuch führen ohne Frust: Warum die meisten scheitern, welche 4 Fehler du vermeiden musst und wie du in 3 Schritten echte Klarheit gewinnst.',
  teaser: 'Die Anleitung: drei Kategorien, die vier häufigsten Fehler und der gemeinsame Nenner.',
};

export const FIXKOSTEN: RatgeberSeite = {
  pfad: '/haushaltsbuch-fuehren/fixkosten/',
  name: 'Fixkosten berechnen',
  h1: 'Fixkosten berechnen: alle Verträge auf den Monat umrechnen',
  titel: 'Fixkosten berechnen und auf den Monat umrechnen',
  beschreibung:
    'Fixkosten berechnen: Welche Ausgaben dazugehören, warum Quartals- und Jahresbeträge leicht übersehen werden und wie du alles auf den Monat umrechnest. Mit Rechner.',
  teaser: 'Was dazugehört, wo die Fallen liegen – und ein Rechner für Quartals- und Jahresbeträge.',
};

export const FLEXKOSTEN: RatgeberSeite = {
  pfad: '/haushaltsbuch-fuehren/flexkosten/',
  name: 'Flexkosten erfassen',
  h1: 'Flexkosten erfassen: Alltagsausgaben im Griff, ohne Strichliste',
  titel: 'Flexkosten erfassen: Alltagsausgaben im Haushaltsbuch',
  beschreibung:
    'Flexkosten sind deine flexiblen Alltagsausgaben. Warum du sie erfassen solltest, wie es ohne Aufwand klappt – und zwei Abkürzungen für alle, die nicht alles aufschreiben wollen.',
  teaser: 'Warum der Alltag zählt, wie du dranbleibst – und zwei Abkürzungen fürs Aufschreiben.',
};

export const MONATSBILANZ: RatgeberSeite = {
  pfad: '/haushaltsbuch-fuehren/monatsbilanz/',
  name: 'Monatsbilanz',
  h1: 'Die Monatsbilanz: was dir jeden Monat wirklich übrig bleibt',
  titel: 'Monatsbilanz erstellen: dein wahrer monatlicher Spielraum',
  beschreibung:
    'Die Monatsbilanz bringt Einkommen, Fixkosten, Flexkosten und Rücklagen auf einen Nenner. So siehst du, was dir wirklich übrig bleibt – und warum der Kontostand dich täuscht.',
  teaser: 'Alles auf einen Nenner: Formel, Rücklagen für unregelmäßige Ausgaben und dein echter Spielraum.',
};

export const HAPPY_BALANCE: RatgeberSeite = {
  pfad: '/haushaltsbuch-fuehren/happy-balance-analyse/',
  name: 'Happy-Balance-Analyse',
  h1: 'Die Happy-Balance-Analyse: Ausgaben auswerten, ohne zu verzichten',
  titel: 'Happy-Balance-Analyse: Ausgaben auswerten ohne Verzicht',
  beschreibung:
    'Die Happy-Balance-Analyse von Per Schippl: Ausgaben in vier Gruppen sortieren – Stammspieler, Happymacher, Wackelkandidat, Geldfresser – und nur die Geldfresser angehen.',
  teaser: 'Vier Gruppen, eine goldene Regel: nur die Geldfresser angehen.',
};

export const APPS_VERGLEICH: RatgeberSeite = {
  pfad: '/haushaltsbuch-apps-vergleich/',
  name: 'Haushaltsbuch-Apps im Vergleich',
  h1: 'Haushaltsbuch-Apps im Vergleich',
  titel: 'Haushaltsbuch-Apps im Vergleich',
  beschreibung: '',
  teaser: 'Welche App zu dir passt: selbst eintragen, Bankanbindung oder Budget-Methode.',
};

/** Reihenfolge wie im Hauptartikel: erst erfassen, dann bilanzieren, dann auswerten. */
export const ratgeber: RatgeberSeite[] = [
  HAUPTARTIKEL,
  FIXKOSTEN,
  FLEXKOSTEN,
  MONATSBILANZ,
  HAPPY_BALANCE,
  APPS_VERGLEICH,
];

/** Nur die Unterseiten (für Sitemap und llms.txt) */
export const unterseiten = [FIXKOSTEN, FLEXKOSTEN, MONATSBILANZ, HAPPY_BALANCE];
