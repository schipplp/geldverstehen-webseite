// Daten der Übersicht „Haushaltsbuch-Apps im Vergleich“
// (/haushaltsbuch-apps-vergleich/). Gerendert von
// src/pages/haushaltsbuch-apps-vergleich.astro und als Markdown-Fassung für
// KI-Systeme von src/pages/haushaltsbuch-apps-vergleich.md.ts.
//
// Regeln:
//   - Keine Noten, nur nachprüfbare Punkte mit Quelle.
//   - Status „offen“ = keine belastbare Angabe gefunden; erscheint als
//     „Keine Angabe“. TODO(Per): diese Felder in der jeweiligen App prüfen
//     und Preise in den Stores gegenprüfen.
export const STAND = 'Dezember 2026';
// Für <time> und dateModified in den strukturierten Daten.
export const STAND_ISO = '2026-12-04';

// Status je Feld: ja | nein | teils | offen (= keine belastbare Angabe)
import { zeichen, wort, type Status, type Situation } from './vergleich';
export { zeichen, wort, type Status };
export type Feld = { s: Status; t?: string };
export type Ansatz = 'Selbst eintragen' | 'Bankanbindung' | 'Budget-Methode';
export type App = {
  name: string;
  icon: string; // App-Icon aus dem App Store: public/app-icons/<icon>.webp
  wir?: boolean;
  ansatz: Ansatz;
  registrierung: Feld; // ohne Registrierung nutzbar?
  bank: Feld; // ohne Bankzugang nutzbar?
  kostenlos: Feld; // dauerhaft kostenlos nutzbar?
  preis: string; // Kosten der Vollversion
  // Preismodell der Vollversion, abgeleitet aus „preis“ und der Quelle;
  // „offen“, wenn die Quelle es nicht eindeutig sagt.
  modell: 'kostenlos' | 'einmal' | 'abo' | 'offen';
  // Liest die App Kontoumsätze automatisch ein? „inklusive“ = Kern der App,
  // „aufpreis“ = nur in einer Bezahlstufe (laut „bank“-Text der Quelle).
  // Fehlt, wenn die Quelle keine Bankanbindung nennt.
  anbindung?: 'inklusive' | 'aufpreis';
  // Lässt sich die App zu zweit oder mit der Familie führen? Nur gesetzt, wenn
  // „wissen“ es belegt. „aufpreis“ = laut Quelle nur in einer Bezahlstufe;
  // t = eigener Wortlaut fürs Etikett.
  gemeinsam?: { s: 'ja' | 'aufpreis'; t?: string };
  passt: string; // „Passt, wenn …“
  wissen: string[]; // „Gut zu wissen“
  quelle?: { titel: string; url: string };
};

export const alleApps: App[] = [
  // ── Selbst eintragen ──────────────────────────────────────────────
  {
    name: 'Bluecoins',
    icon: 'bluecoins',
    ansatz: 'Selbst eintragen',
    registrierung: { s: 'offen' },
    bank: { s: 'ja', t: 'Kein Bankzugang' },
    kostenlos: { s: 'ja', t: 'Mit Werbung' },
    preis: 'Premium: Einmalkauf, kein Abo',
    modell: 'einmal',
    passt: 'du viele Auswertungen und Berichte willst und Werbung in der Gratisversion hinnimmst.',
    wissen: [
      'Kann Benachrichtigungen deiner Bank auslesen und daraus Buchungen anlegen — ohne Bankzugang.',
      'Ursprünglich für Android; eine iOS-Version gibt es laut Anbieter seit Dezember 2022.',
    ],
    quelle: { titel: 'bluecoinsapp.com', url: 'https://www.bluecoinsapp.com/faq/' },
  },
  {
    name: 'Buddy',
    icon: 'buddy',
    ansatz: 'Selbst eintragen',
    registrierung: { s: 'offen' },
    bank: { s: 'offen' },
    kostenlos: { s: 'ja', t: 'Basisversion' },
    preis: 'Abo: 5,49 € bis 59,99 € (App Store)',
    modell: 'abo',
    gemeinsam: { s: 'ja' },
    passt: 'du gemeinsam mit Partner oder Familie ein Budget planen willst.',
    wissen: ['Budgetieren allein oder mit anderen zusammen.', 'Anbieter aus Stockholm.'],
    quelle: { titel: 'App Store', url: 'https://apps.apple.com/de/app/id936422955' },
  },
  {
    name: 'GELD VERSTEHEN',
    icon: 'geld-verstehen',
    wir: true,
    ansatz: 'Selbst eintragen',
    registrierung: { s: 'ja', t: 'App auf und los' },
    bank: { s: 'ja', t: 'Keine PIN, keine TAN' },
    kostenlos: { s: 'ja', t: 'Kern bleibt kostenlos' },
    preis: 'Premium optional',
    modell: 'abo',
    gemeinsam: { s: 'ja' },
    passt: 'du dein Geld bewusst im Griff haben willst — ohne Konto, ohne Bankzugang.',
    wissen: [
      'Ausgaben in zwei Sekunden eingetragen.',
      'Jährliche Kosten werden automatisch auf den Monat umgerechnet.',
      'Haushaltsbuch per QR-Code mit Partner oder Familie teilen.',
    ],
    quelle: { titel: 'App-Seite', url: '/app' },
  },
  {
    name: 'Mein Haushaltsbuch',
    icon: 'mein-haushaltsbuch',
    ansatz: 'Selbst eintragen',
    registrierung: { s: 'offen' },
    bank: { s: 'ja', t: 'Keine Bankanbindung' },
    kostenlos: { s: 'offen' },
    preis: 'Pro: Preisangaben veraltet',
    modell: 'offen',
    passt: 'du viele Funktionen willst, aber keine Bankdaten teilen möchtest.',
    wissen: [
      'Budgets, Sparziele, Daueraufträge und Splitbuchungen.',
      'Belegfotos und zahlreiche Diagramme.',
    ],
    quelle: { titel: 'finanzwissen.de', url: 'https://finanzwissen.de/vergleich/haushaltsbuch-apps/' },
  },
  {
    name: 'Monee',
    icon: 'monee',
    ansatz: 'Selbst eintragen',
    registrierung: { s: 'ja', t: 'Laut Store-Eintrag' },
    bank: { s: 'ja', t: 'Keine Bankanbindung' },
    kostenlos: { s: 'ja', t: 'Ohne Werbung' },
    preis: 'Freiwillige Unterstützung per In-App-Kauf',
    modell: 'kostenlos',
    gemeinsam: { s: 'ja' },
    passt: 'du eine schlichte, kostenlose App suchst — auch für Familie oder WG.',
    wissen: [
      'Ohne Werbung und ohne Tracking.',
      'Andere Personen lassen sich einladen.',
      'Der Entwickler verspricht „kostenlos“ nur für die heutigen Funktionen.',
    ],
    quelle: { titel: 'appgefahren.de', url: 'https://www.appgefahren.de/tipp-aus-dem-app-store-haushaltsbuch-app-monee-385530.html' },
  },
  {
    name: 'Monefy',
    icon: 'monefy',
    ansatz: 'Selbst eintragen',
    registrierung: { s: 'offen' },
    bank: { s: 'ja', t: 'Keine Bankanbindung' },
    kostenlos: { s: 'ja', t: 'Basisfunktionen' },
    preis: 'Pro/Premium: Angaben uneinheitlich',
    modell: 'offen',
    passt: 'du nur schnell Ausgaben notieren willst.',
    wissen: ['Verzichtet komplett auf Kontoanbindung.', 'Daten lassen sich zwischen Geräten synchronisieren.'],
    quelle: { titel: 'App Store', url: 'https://apps.apple.com/de/app/id1212024409' },
  },
  {
    name: 'Money Coach',
    icon: 'money-coach',
    ansatz: 'Selbst eintragen',
    registrierung: { s: 'offen' },
    bank: { s: 'ja', t: 'Bankverknüpfung nur in höherer Stufe' },
    kostenlos: { s: 'ja', t: 'Basisversion' },
    preis: 'Abo, Preise je Store unterschiedlich',
    modell: 'abo',
    anbindung: 'aufpreis',
    gemeinsam: { s: 'aufpreis', t: 'Zu zweit in der Familien-Stufe' },
    passt: 'du vor allem Apple-Geräte nutzt und später mehr dazubuchen möchtest.',
    wissen: ['Familien-Stufe zum gemeinsamen Nutzen.', 'Preise unterscheiden sich je nach Land.'],
    quelle: { titel: 'App Store', url: 'https://apps.apple.com/de/app/haushaltsbuch-money-coach/id989642198' },
  },
  {
    name: 'Money Manager',
    icon: 'money-manager',
    ansatz: 'Selbst eintragen',
    registrierung: { s: 'offen' },
    bank: { s: 'ja', t: 'Keine Bankanbindung' },
    kostenlos: { s: 'ja', t: 'Mit Werbung' },
    preis: 'Ohne Werbung: 6,99 € (App Store)',
    modell: 'offen',
    passt: 'du selbst eintragen willst und dich Werbung in der kostenlosen Version nicht stört.',
    wissen: ['Für den Zugriff von mehreren Geräten ist die Bezahlversion nötig.'],
    quelle: { titel: 'App Store', url: 'https://apps.apple.com/de/app/id564730202' },
  },
  {
    name: 'MoneyControl',
    icon: 'moneycontrol',
    ansatz: 'Selbst eintragen',
    registrierung: { s: 'offen', t: 'Für Abgleich und Web-App ist ein Konto nötig' },
    bank: { s: 'ja', t: 'Du trägst selbst ein' },
    kostenlos: { s: 'teils', t: 'Bis 20 Buchungen im Monat' },
    preis: 'Premium Update: 11,99 € einmalig (App Store)',
    modell: 'einmal',
    gemeinsam: { s: 'aufpreis', t: 'Zu zweit über die kostenpflichtige Web-App' },
    passt: 'du selbst eintragen und zusätzlich am Rechner im Browser arbeiten willst.',
    wissen: ['Synchronisation und gemeinsames Nutzen laufen über die kostenpflichtige Web-App.'],
    quelle: { titel: 'App Store', url: 'https://apps.apple.com/de/app/haushaltsbuch-moneycontrol/id465909912' },
  },
  {
    name: 'MoneyStats',
    icon: 'moneystats',
    ansatz: 'Selbst eintragen',
    registrierung: { s: 'offen' },
    bank: { s: 'ja', t: 'Bankanbindung optional als Abo' },
    kostenlos: { s: 'teils', t: 'Unbegrenzte Buchungen nur in Pro' },
    preis: 'Pro: Einmalkauf, rund 5 € (App Store)',
    modell: 'einmal',
    anbindung: 'aufpreis',
    gemeinsam: { s: 'ja', t: 'Mit der Familie teilen per iCloud' },
    passt: 'du Apple-Geräte nutzt und lieber einmal zahlst als ein Abo abzuschließen.',
    wissen: ['Daten lassen sich über iCloud mit Familie teilen.', 'Einzelne Funktionen kosten extra.'],
    quelle: { titel: 'App Store', url: 'https://apps.apple.com/de/app/id1333174950' },
  },
  {
    name: 'Spendee',
    icon: 'spendee',
    ansatz: 'Selbst eintragen',
    registrierung: { s: 'offen' },
    bank: { s: 'ja', t: 'Bankanbindung nur in Bezahlstufen' },
    kostenlos: { s: 'teils', t: 'Ein Wallet, ein Budget' },
    preis: 'Abo, Preise je Store unterschiedlich',
    modell: 'abo',
    anbindung: 'aufpreis',
    gemeinsam: { s: 'aufpreis', t: 'Zu zweit nur in Bezahlstufen' },
    passt: 'du mehrere Geldtöpfe führen und sie mit anderen teilen willst — gegen Aufpreis.',
    wissen: ['Geteilte Wallets gehören zu den Bezahlstufen.'],
    quelle: { titel: 'spendee.com', url: 'https://www.spendee.com/premium' },
  },
  {
    name: 'Toshl Finance',
    icon: 'toshl-finance',
    ansatz: 'Selbst eintragen',
    registrierung: { s: 'nein', t: 'Registrierung per E-Mail' },
    bank: { s: 'ja', t: 'Bankverbindung nur in der höchsten Stufe' },
    kostenlos: { s: 'ja', t: 'Basisversion' },
    preis: 'Pro: ab 2,99 $ / Monat (US-Preis)',
    modell: 'abo',
    anbindung: 'aufpreis',
    passt: 'du App und Browser abwechselnd nutzen willst.',
    wissen: ['Web-App im Browser, Geräte werden synchronisiert.'],
    quelle: { titel: 'toshl.com', url: 'https://toshl.com/de' },
  },
  {
    name: 'Wallet (BudgetBakers)',
    icon: 'wallet',
    ansatz: 'Selbst eintragen',
    registrierung: { s: 'nein', t: 'Anmeldung per E-Mail oder Facebook' },
    bank: { s: 'ja', t: 'Bank-Sync nur in Premium' },
    kostenlos: { s: 'ja', t: 'Basisversion' },
    preis: 'Premium: Preise je Store unterschiedlich',
    modell: 'offen',
    anbindung: 'aufpreis',
    gemeinsam: { s: 'ja' },
    passt: 'du viele Auswertungen willst und später optional eine Bankanbindung dazubuchen möchtest.',
    wissen: ['Budgets lassen sich mit anderen gemeinsam verwalten.'],
    quelle: { titel: 'App Store', url: 'https://apps.apple.com/de/app/id1032467659' },
  },

  // ── Bankanbindung ─────────────────────────────────────────────────
  {
    name: 'Finanzblick',
    icon: 'finanzblick',
    ansatz: 'Bankanbindung',
    registrierung: { s: 'nein', t: 'buhl:Konto nötig' },
    bank: { s: 'teils', t: 'Über Offlinekonten; voller Umfang nur mit verknüpftem Konto' },
    kostenlos: { s: 'ja', t: 'Laut Anbieter dauerhaft' },
    preis: 'Keine In-App-Käufe (laut Anbieter)',
    modell: 'kostenlos',
    anbindung: 'inklusive',
    passt: 'du Online-Banking und Haushaltsbuch in einer kostenlosen App willst.',
    wissen: [
      'Vom Anbieter der WISO-Steuersoftware.',
      'Laut Anbieter über 4.000 Banken in Deutschland.',
    ],
    quelle: { titel: 'buhl.de', url: 'https://www.buhl.de/finanzblick/haushaltsbuch/' },
  },
  {
    name: 'Finanzguru',
    icon: 'finanzguru',
    ansatz: 'Bankanbindung',
    registrierung: { s: 'nein', t: 'Bestätigte E-Mail-Adresse nötig' },
    bank: { s: 'nein', t: 'Girokonto mit Online-Banking ist Pflicht' },
    kostenlos: { s: 'ja', t: 'Basisversion' },
    preis: 'Plus: regulär 0,99 € / Woche (laut Anbieter)',
    modell: 'abo',
    anbindung: 'inklusive',
    passt: 'du deine Konten anbinden und Umsätze sowie Verträge automatisch erkennen lassen willst.',
    wissen: ['Bündelt mehrere Bankkonten in einer App.', 'Erkennt laufende Verträge automatisch.'],
    quelle: { titel: 'Finanzguru-Hilfe', url: 'https://hilfe.finanzguru.de/de/articles/1332610' },
  },
  {
    name: 'Outbank',
    icon: 'outbank',
    ansatz: 'Bankanbindung',
    registrierung: { s: 'ja', t: 'Laut Anbieter anonym nutzbar' },
    bank: { s: 'ja', t: 'Offline-Konten für Barausgaben' },
    kostenlos: { s: 'nein', t: '14 Tage testen, dann Abo' },
    preis: 'Abo: 3,99 € / Monat oder 39,99 € / Jahr (laut Anbieter)',
    modell: 'abo',
    anbindung: 'inklusive',
    passt: 'du vor allem eine Banking-App für mehrere Konten suchst.',
    wissen: ['Laut Anbieter bleiben die Finanzdaten auf deinem Gerät.', 'Überweisungen, Daueraufträge und Lastschriften direkt aus der App.'],
    quelle: { titel: 'outbankapp.com', url: 'https://outbankapp.com/preise/' },
  },
  {
    name: 'Woolsocks',
    icon: 'woolsocks',
    ansatz: 'Bankanbindung',
    registrierung: { s: 'offen' },
    bank: { s: 'offen', t: 'Laut Store-Eintrag optional' },
    kostenlos: { s: 'ja', t: 'Finanziert über Händler-Partnerschaften' },
    preis: 'Keine Bezahlversion bekannt',
    modell: 'kostenlos',
    anbindung: 'inklusive',
    passt: 'du Cashback sammeln und nebenbei deine Ausgaben sortiert sehen willst.',
    wissen: ['Cashback über Gutscheine, Online-Käufe und Kassenbons.'],
    quelle: { titel: 'financer.de', url: 'https://financer.de/persoenliche-finanzen/haushaltsbuch-app/' },
  },

  // ── Budget-Methode ────────────────────────────────────────────────
  {
    name: 'Goodbudget',
    icon: 'goodbudget',
    ansatz: 'Budget-Methode',
    registrierung: { s: 'offen' },
    bank: { s: 'ja', t: 'Bankabgleich nur in Premium' },
    kostenlos: { s: 'teils', t: 'Begrenzte Zahl an Umschlägen' },
    preis: 'Premium: rund 80 $ / Jahr (US-Preis)',
    modell: 'abo',
    anbindung: 'aufpreis',
    passt: 'du mit der Umschlagmethode arbeiten willst.',
    wissen: ['Digitale Umschläge für jede Ausgabenart.', 'Der Store-Eintrag nennt nur Englisch als Sprache.'],
    quelle: { titel: 'App Store', url: 'https://apps.apple.com/de/app/id471112395' },
  },
  {
    name: 'YNAB',
    icon: 'ynab',
    ansatz: 'Budget-Methode',
    registrierung: { s: 'nein', t: 'Anmeldung mit E-Mail-Adresse' },
    bank: { s: 'ja', t: 'Buchungen lassen sich selbst eintragen' },
    kostenlos: { s: 'nein', t: '34 Tage testen, dann Abo' },
    preis: 'Abo: 15,49 € / Monat oder 119 € / Jahr (App Store)',
    modell: 'abo',
    passt: 'du eine feste Budget-Methode lernen willst und dich Englisch nicht stört.',
    wissen: ['Jeder Euro bekommt vorab eine Aufgabe.', 'Der Store-Eintrag nennt nur Englisch als Sprache.'],
    quelle: { titel: 'App Store', url: 'https://apps.apple.com/de/app/ynab/id1010865877' },
  },
];

export const slug = (a: Ansatz) => a.toLowerCase().replace(/[^a-z]+/g, '-');

export const ansaetze: { name: Ansatz; icon: string; weg: string[]; kurz: string; text: string; plus: string[]; minus: string[] }[] = [
  {
    name: 'Selbst eintragen',
    icon: 'tippen',
    weg: ['Deine Ausgabe', 'Du trägst ein', 'Dein Überblick'],
    kurz: 'Du tippst jede Ausgabe selbst ein.',
    text: 'Das klingt nach Arbeit, dauert aber Sekunden — und genau dadurch merkst du, wo dein Geld hingeht.',
    plus: ['Kein Bankzugang nötig', 'Bargeld und Karte landen an einem Ort', 'Du nimmst jede Ausgabe bewusst wahr'],
    minus: ['Du musst dranbleiben', 'Vergessene Ausgaben fehlen in der Bilanz'],
  },
  {
    name: 'Bankanbindung',
    icon: 'bank',
    weg: ['Dein Bankkonto', 'Die App liest aus', 'Dein Überblick'],
    kurz: 'Die App liest deine Kontoumsätze automatisch ein.',
    text: 'Bequem, weil du nichts tippen musst — dafür gibst du der App Zugriff auf dein Bankkonto.',
    plus: ['Kaum Aufwand im Alltag', 'Alle Konten in einer Übersicht', 'Verträge und Abos werden erkannt'],
    minus: ['Die App sieht deine Kontodaten', 'Bargeld musst du trotzdem selbst eintragen', 'Meist ist ein Nutzerkonto nötig'],
  },
  {
    name: 'Budget-Methode',
    icon: 'topf',
    weg: ['Dein Geld', 'Du verteilst es auf Töpfe', 'Du gibst aus, was im Topf liegt'],
    kurz: 'Die App gibt eine feste Methode vor.',
    text: 'Du verteilst dein Geld vorab auf Töpfe oder Umschläge und gibst nur aus, was im Topf liegt.',
    plus: ['Klare Regeln, klare Grenzen', 'Du planst, statt nur zurückzuschauen'],
    minus: ['Braucht Einarbeitung', 'Häufig nur auf Englisch', 'Vollversion oft nur im Abo'],
  },
];
export const gruppen = ansaetze.map((a) => ({ ...a, apps: alleApps.filter((x) => x.ansatz === a.name) }));

// Wegweiser: Lebenslagen, wie Leute nach einer App suchen. Welche Apps
// dazu passen, folgt nur aus den belegten Feldern (Regeln in lagenVon).
// Die Abwägungen stammen aus den drei Ansätzen (ansaetze, plus/minus).
export const situationen: Situation[] = [
  {
    id: 'gratis-ohne-bank',
    titel: 'Ich will nichts mit meinem Konto verbinden und nichts bezahlen.',
    text: 'Du trägst selbst ein und nimmst jede Ausgabe bewusst wahr. Dafür musst du dranbleiben.',
  },
  {
    id: 'bank',
    titel: 'Meine Kontoumsätze sollen automatisch drin sein.',
    text: 'Kaum Aufwand im Alltag. Dafür sieht die App deine Kontodaten, und Bargeld trägst du trotzdem selbst ein.',
  },
  {
    id: 'zu-zweit',
    titel: 'Wir führen das Haushaltsbuch zu zweit oder als Familie.',
    text: 'Ein Haushaltsbuch, das ihr gemeinsam führt. Bei einigen Apps kostet das extra.',
  },
  {
    id: 'einmalkauf',
    titel: 'Ich zahle lieber einmal als jeden Monat.',
    text: 'Kostenlos starten, für die Vollversion einmal zahlen statt ein Abo abschließen.',
  },
  {
    id: 'budget',
    titel: 'Ich will eine feste Budget-Methode lernen.',
    text: 'Klare Regeln, klare Grenzen. Braucht Einarbeitung, ist häufig nur auf Englisch und die Vollversion gibt es im Abo.',
  },
];

// Zu welchen Lebenslagen passt eine App? Nur aus belegten Feldern.
export const lagenVon = (a: App): string[] => {
  const lagen: string[] = [];
  if (a.ansatz === 'Selbst eintragen' && a.bank.s === 'ja' && a.kostenlos.s === 'ja') lagen.push('gratis-ohne-bank');
  if (a.anbindung === 'inklusive') lagen.push('bank');
  if (a.gemeinsam) lagen.push('zu-zweit');
  if (a.modell === 'einmal') lagen.push('einmalkauf');
  if (a.ansatz === 'Budget-Methode') lagen.push('budget');
  return lagen;
};

export const allesJa = alleApps.filter((a) => [a.registrierung, a.bank, a.kostenlos].every((f) => f.s === 'ja')).map((a) => a.name);

export const faq = [
  {
    frage: 'Welche Haushaltsbuch-App ist die beste?',
    antwort:
      'Die, die du nach drei Monaten noch führst. Wenn du deine Umsätze automatisch einlesen willst, passt eine App mit Bankanbindung. Wenn du ohne Bankzugang starten willst, passt eine App zum Selbst-Eintragen. Wenn du eine feste Methode suchst, eine App mit Budget-Methode.',
  },
  {
    frage: 'Welche Haushaltsbuch-App ist BILD-Testsieger?',
    antwort:
      'Im BILD-Test vom 24. April 2023 wurde OnePeek Testsieger. BILD hatte zehn Haushalts-Apps auf dem iPhone ausprobiert. OnePeek heißt heute GELD VERSTEHEN und ist unsere App.',
  },
  {
    frage: 'Gibt es Haushaltsbuch-Apps ohne Registrierung und ohne Bankzugang, die kostenlos sind?',
    antwort: `Ja. In diesem Vergleich erfüllen ${allesJa.join(' und ')} alle drei Punkte (Stand: ${STAND}). Bei mehreren anderen Apps haben wir zur Registrierung keine belastbare Angabe gefunden.`,
  },
  {
    frage: 'Was ist besser: selbst eintragen oder Bankanbindung?',
    antwort:
      'Das hängt davon ab, was du erreichen willst. Die Bankanbindung spart Tipparbeit, verlangt aber Zugriff auf dein Konto. Beim Selbst-Eintragen nimmst du jede Ausgabe bewusst wahr und brauchst keinen Bankzugang — musst aber dranbleiben.',
  },
  {
    frage: 'Was kostet eine Haushaltsbuch-App?',
    antwort:
      'Viele Apps haben eine kostenlose Basisversion. Die Vollversion gibt es je nach App als Einmalkauf für wenige Euro oder als Abo. Die Spanne in diesem Vergleich reicht von kostenlos bis rund 119 € im Jahr.',
  },
  {
    frage: 'Warum vergebt ihr keine Noten?',
    antwort:
      'Weil eine der Apps unsere eigene ist. Ein Anbieter, der sich selbst benotet, wäre nicht glaubwürdig. Deshalb vergleichen wir nur Punkte, die du selbst nachprüfen kannst, und nennen die Quelle.',
  },
  {
    frage: 'Wie aktuell ist der Vergleich?',
    antwort: `Stand: ${STAND}. Preise und Funktionen der Apps ändern sich. Prüfe sie vor dem Laden im App Store oder bei Google Play.`,
  },
];

export const quellen = [
  { titel: 'Finanztip: Haushaltsbuch', url: 'https://www.finanztip.de/haushaltsbuch/' },
  { titel: 'Stiftung Warentest: Haushaltsbuch per App (Finanztest 11/2023)', url: 'https://www.test.de/Haushaltsbuch-App-Test-5600647-0/' },
  { titel: 'Handelsblatt: Kostenlose Haushaltsbuch-Apps im Vergleich', url: 'https://www.handelsblatt.com/vergleich/kostenlose-haushaltsbuch-apps-vergleich/' },
  { titel: 'finanzwissen.de: Haushaltsbuch-App-Vergleich', url: 'https://finanzwissen.de/vergleich/haushaltsbuch-apps/' },
  { titel: 'financer.de: Beste Haushaltsbuch-App', url: 'https://financer.de/persoenliche-finanzen/haushaltsbuch-app/' },
  { titel: 't3n: Haushaltsbuch-Apps im Vergleich', url: 'https://t3n.de/news/haushaltsbuch-apps-test-vergleich-finanzen-verwalten-1492215/' },
];


// Kurzantwort ganz oben auf der Seite — für eilige Leser, Suchmaschinen und
// KI-Systeme, die eine Antwort in zwei, drei Sätzen suchen.
export const kurz = [
  'Haushaltsbuch-Apps unterscheiden sich vor allem darin, wie die Zahlen hineinkommen: selbst eintragen, per Bankanbindung oder mit fester Budget-Methode.',
  'Die beste App ist die, die du nach drei Monaten noch führst — nicht die mit den meisten Funktionen.',
  'Preise reichen von kostenlos über Einmalkäufe für wenige Euro bis zu Abos mit rund 119 € im Jahr.',
];
