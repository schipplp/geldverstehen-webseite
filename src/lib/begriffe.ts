// Die Begriffe des Ratgebers als DefinedTermSet für Suchmaschinen und
// KI-Systeme: So lässt sich zuordnen, dass „Flexkosten“ oder die
// „Happy-Balance-Analyse“ von Per Schippl stammen. Die Beschreibungen sind
// aus den Texten der Ratgeber-Seiten übernommen (Gruppen der
// Happy-Balance-Analyse: Texte aus der GELD VERSTEHEN App).
import { FIXKOSTEN, FLEXKOSTEN, MONATSBILANZ, HAPPY_BALANCE, HAUPTARTIKEL } from './ratgeber';

const SITE = 'https://geldverstehen.de';
export const BEGRIFFE_ID = `${SITE}${HAUPTARTIKEL.pfad}#begriffe`;

export interface Begriff {
  schluessel: string;
  name: string;
  beschreibung: string;
  pfad: string;
}

export const begriffe: Begriff[] = [
  {
    schluessel: 'haushaltsbuch',
    name: 'Haushaltsbuch',
    beschreibung: 'Ein Werkzeug, mit dem du deine Geldflüsse erfasst: was reinkommt, was rausgeht – und wohin genau. Es beantwortet die Frage: Wo bleibt eigentlich mein Geld?',
    pfad: HAUPTARTIKEL.pfad,
  },
  {
    schluessel: 'fixkosten',
    name: 'Fixkosten',
    beschreibung: 'Alle Ausgaben, die wiederkehrend und planbar auf dich zukommen, meist vertraglich festgelegt – etwa Miete, Strom, Versicherungen, Abos. Die Summen sind exakt bekannt; Quartals- und Jahresbeträge werden auf den Monat umgerechnet.',
    pfad: FIXKOSTEN.pfad,
  },
  {
    schluessel: 'flexkosten',
    name: 'Flexkosten',
    beschreibung: 'Alle Ausgaben im Alltag, die nicht fest planbar sind – Lebensmittel, Tanken, Friseur, Restaurant. Den genauen Betrag kennst du nicht im Voraus. Begriff geprägt von Per Schippl.',
    pfad: FLEXKOSTEN.pfad,
  },
  {
    schluessel: 'strategisches-budget',
    name: 'Strategisches Budget',
    beschreibung: 'Ein vorher festgelegter Rahmen für eine abgegrenzte Situation wie einen Urlaub. Innerhalb des Rahmens wird nichts einzeln erfasst; ein Kassensturz vorher und hinterher ergibt eine einzige Position im Haushaltsbuch.',
    pfad: FLEXKOSTEN.pfad,
  },
  {
    schluessel: 'monatsbilanz',
    name: 'Monatsbilanz',
    beschreibung: 'Alle Geldflüsse auf den Monat umgerechnet: Einkommen minus Fixkosten minus Flexkosten minus Rücklagen ergibt das Monatsergebnis. Sie zeigt den wahren monatlichen Spielraum – auch mit Ausgaben, die nur einmal im Jahr kommen.',
    pfad: MONATSBILANZ.pfad,
  },
  {
    schluessel: 'ruecklage',
    name: 'Monatliche Rücklage',
    beschreibung: 'Für jede planbare unregelmäßige Ausgabe – Autoreparatur, Urlaub, Geschenke – wird der Jahresbetrag durch 12 geteilt und jeden Monat zurückgelegt. Die Rücklagen gehören in die Monatsbilanz.',
    pfad: MONATSBILANZ.pfad,
  },
  {
    schluessel: 'happy-balance-analyse',
    name: 'Happy-Balance-Analyse',
    beschreibung: 'Methode von Per Schippl, Ausgaben ohne Verzicht auszuwerten: Jede Ausgabe kommt in eine von vier Gruppen – Stammspieler, Happymacher, Wackelkandidat, Geldfresser – und angegangen werden nur die Geldfresser.',
    pfad: HAPPY_BALANCE.pfad,
  },
  {
    schluessel: 'stammspieler',
    name: 'Stammspieler',
    beschreibung: 'Gruppe der Happy-Balance-Analyse: alles, was du auf jeden Fall brauchst. Behalten, aber regelmäßig prüfen, ob der Preis noch stimmt.',
    pfad: HAPPY_BALANCE.pfad,
  },
  {
    schluessel: 'happymacher',
    name: 'Happymacher',
    beschreibung: 'Gruppe der Happy-Balance-Analyse: Darauf könntest du verzichten – willst du aber nicht. Gesetzt, wird nicht in Frage gestellt.',
    pfad: HAPPY_BALANCE.pfad,
  },
  {
    schluessel: 'wackelkandidat',
    name: 'Wackelkandidat',
    beschreibung: 'Gruppe der Happy-Balance-Analyse: alles, wo du dir nicht sicher bist. Noch nichts entscheiden, einen Monat weiter beobachten.',
    pfad: HAPPY_BALANCE.pfad,
  },
  {
    schluessel: 'geldfresser',
    name: 'Geldfresser',
    beschreibung: 'Gruppe der Happy-Balance-Analyse: Das muss raus. Ausgaben, die dir bei ehrlichem Hinschauen nichts geben – streichen oder reduzieren, jetzt.',
    pfad: HAPPY_BALANCE.pfad,
  },
];

export const begriffId = (b: Begriff) => `${SITE}${b.pfad}#begriff-${b.schluessel}`;

export function begriffKnoten(b: Begriff) {
  return {
    '@type': 'DefinedTerm',
    '@id': begriffId(b),
    name: b.name,
    description: b.beschreibung,
    url: `${SITE}${b.pfad}`,
    inDefinedTermSet: { '@id': BEGRIFFE_ID },
  };
}

export const begriffeSet = {
  '@type': 'DefinedTermSet',
  '@id': BEGRIFFE_ID,
  name: 'Begriffe rund ums Haushaltsbuch von GELD VERSTEHEN',
  url: `${SITE}${HAUPTARTIKEL.pfad}`,
  inLanguage: 'de',
  creator: { '@id': `${SITE}/ueber/#person` },
  hasDefinedTerm: begriffe.map((b) => ({ '@id': begriffId(b) })),
};
