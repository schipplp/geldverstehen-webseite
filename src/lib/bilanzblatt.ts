// Monats- und Jahresbilanz als HTML-Telefone, nachgebaut nach dem App-Code
// (swoo-digital/onepeek: src/Screens/Balance-Sheet/index.tsx und
// components/, src/Containers/BalanceSheet/data.ts, Design-Board in
// docs/design/issue-844). Maße in App-Punkten auf 390 Punkte Breite, über
// P() mit dem Telefon skaliert (siehe src/lib/rueckblick.ts).
//
// Regeln der App, nach denen die Beispiele gebaut sind:
// - Einnahmen zuerst, dann alle Ausgaben (fix und flex gemischt), jeweils
//   nach Betrag absteigend.
// - Einträge mit derselben Bezeichnung = eine Zeile. Marke „Fix“ bei
//   Fixkosten, „4x“ ab zwei Einträgen.
// - Nur Flexkosten lassen sich aufklappen (Tage mit Betrag), aufgeklappt
//   steht die Zeile fett.
// - Beträge der Zeilen mit Vorzeichen („+ “, „- “), die Summe unten ohne
//   Plus.
//
// Beispielmonat November 2026, in sich stimmig: Gehalt 3.676 €, Fixkosten
// 1.480 € (Miete 1.180, Versicherungen 160, Strom 95, Handy 45), Flexkosten
// 680,30 € (Rewe 382,40 in 4 Einträgen, Tanken 168, Kleidung 129,90), übrig
// 1.515,70 €. Der 1. November 2026 ist ein Sonntag.
// Beispieljahr 2026 (zwölf Monate, wie die App sie im Dezember zählt):
// übrig 14.562,40 €.
import { P, T, telefon, kachel, pdf, rueckIcon, abschnitt, liste } from './rueckblick';

const INK = '#363F41';
const GRAU = '#8B95AB';

interface Zeile {
  label: string;
  betrag: string;
  fix?: boolean;
  anzahl?: number;
  tage?: [string, string][];
}

const marke = (text: string, dunkel = false) =>
  `<span style="padding:0 ${P(4)};border-radius:${P(4)};background:${dunkel ? '#BEC5D8' : '#E7EBF6'};color:${dunkel ? '#FFFFFF' : '#909194'};font-size:${P(12)};line-height:${P(16)}">${text}</span>`;

const pfeil = `<svg viewBox="0 0 24 24" style="flex:none;width:${P(16)};height:${P(16)}" fill="none" stroke="#C3DDF4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12H19"></path><path d="M12 5L19 12L12 19"></path></svg>`;

function zeile(z: Zeile): string {
  const auf = !!z.tage;
  const w = auf ? 800 : 400;
  const text = `font-size:${P(18)};color:${INK};font-weight:${w}`;
  const kopf = `<div style="display:flex">
<span style="flex-shrink:1;${text};line-height:${P(24)}">${z.label}</span>
<span style="flex-grow:1;display:flex;align-items:center;gap:${P(4)};height:${P(24)};margin:${P(1)} ${P(16)} 0 ${P(4)}">${z.fix ? marke('Fix', true) : ''}${(z.anzahl ?? 1) > 1 ? marke(`${z.anzahl}x`) : ''}</span>
<span style="${text};line-height:${P(25)};white-space:nowrap">${z.betrag}</span></div>`;
  const tage = (z.tage ?? [])
    .map(
      ([d, b]) =>
        `<div style="display:flex;justify-content:space-between"><span style="display:flex;align-items:center;gap:${P(4)};font-size:${P(18)};line-height:${P(25)};color:${INK}">${pfeil}${d}</span><span style="font-size:${P(18)};line-height:${P(25)};color:${INK};white-space:nowrap">${b}</span></div>`,
    )
    .join('');
  return `<div style="display:flex;flex-direction:column;gap:${P(12)}">${kopf}${tage}</div>`;
}

const trenner = `<div style="padding:${P(8)} 0"><div style="height:1px;background:#F0F0F0"></div></div>`;

const lupe = `<svg viewBox="0 0 20 20" style="flex:none;width:${P(20)};height:${P(20)}" fill="none" stroke="${GRAU}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.167 15.833a6.667 6.667 0 1 0 0-13.333 6.667 6.667 0 0 0 0 13.333ZM17.5 17.5l-3.625-3.625"></path></svg>`;
const kreuz = `<svg viewBox="0 0 16 16" style="flex:none;width:${P(16)};height:${P(16)}" fill="none" stroke="${GRAU}" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 4L4 12"></path><path d="M4 4L12 12"></path></svg>`;
const premiumKlein = `<span style="flex:none;padding:${P(2)} ${P(6)};border-radius:${P(5)};background:linear-gradient(135deg,#F6D27A,#E2A93B,#C98B1E);color:#3A2C0E;font-size:${P(9)};line-height:${P(13)};font-weight:800;letter-spacing:${P(0.7)}">PREMIUM</span>`;

// Suchfeld oben auf dem Blatt: ohne Premium gesperrt mit Marke, mit
// Premium bedienbar (Suchtext und „x“ zum Leeren).
function suche(text?: string): string {
  const inhalt =
    text === undefined
      ? `<span style="flex:1;font-size:${P(16)};color:${GRAU}">Suche</span>${premiumKlein}`
      : `<span style="flex:1;font-size:${P(16)};color:${INK}">${text}</span>${kreuz}`;
  return `<div style="display:flex;align-items:center;gap:${P(10)};height:${P(48)};padding:0 ${P(14)};margin-bottom:${P(24)};border-radius:${P(12)};background:#F4F6FA">${lupe}${inhalt}</div>`;
}

function summe(betrag: string, label?: string): string {
  const l = label ? `<span style="font-size:${P(13)};line-height:${P(18)};color:${GRAU}">${label}</span>` : '';
  return `<div style="margin:${P(28)} 0 ${P(20)};border-top:${P(1.5)} dashed #ECEEF2"></div><div style="display:flex;flex-direction:column;align-items:flex-end">${l}<span style="font-weight:800;font-size:${P(32)};line-height:${P(42)};color:#54617D;white-space:nowrap">${betrag}</span></div>`;
}

const zurueck = `<div style="position:absolute;top:${P(75)};left:${P(18)};width:${P(48)};height:${P(48)};border-radius:${P(14)};background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:${P(22)};height:${P(22)}" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></div>`;

function kopf(titel: string, zeitraum: string): string {
  return `${zurueck}<div style="position:absolute;top:${P(70)};left:0;right:0;text-align:center"><p style="margin:0;font-size:${P(17)};line-height:${P(22)};color:#C3DDF4">${titel}</p><p style="margin:${P(4)} 0 0;font-size:${P(23)};line-height:${P(30)};font-weight:800;color:#FFFFFF">${zeitraum}</p></div>`;
}

function blatt(titel: string, zeitraum: string, inhalt: string, label: string): string {
  return telefon(
    T.blue,
    `${kopf(titel, zeitraum)}<div style="position:absolute;top:${P(150)};left:0;right:0;bottom:0;background:#FFFFFF;border-radius:${P(24)} ${P(24)} 0 0;padding:${P(40)} ${P(32)} 0;color:${INK}">${inhalt}</div>`,
    label,
  );
}

const nb = (s: string) => s.replace(/ /g, '&nbsp;');

// Beispielmonat November 2026
const rewe: Zeile = {
  label: 'Rewe',
  betrag: nb('- 382,40 €'),
  anzahl: 4,
  tage: [
    ['Sa. 07.11.2026', nb('- 96,20 €')],
    ['Fr. 13.11.2026', nb('- 81,90 €')],
    ['Sa. 21.11.2026', nb('- 112,30 €')],
    ['Fr. 27.11.2026', nb('- 92,00 €')],
  ],
};
const monatZeilen = (offen: boolean): Zeile[] => [
  { label: 'Gehalt', betrag: nb('+ 3.676,00 €') },
  { label: 'Miete', betrag: nb('- 1.180,00 €'), fix: true },
  offen ? rewe : { ...rewe, tage: undefined },
  { label: 'Tanken', betrag: nb('- 168,00 €'), anzahl: 2 },
  { label: 'Versicherungen', betrag: nb('- 160,00 €'), fix: true },
  { label: 'Kleidung', betrag: nb('- 129,90 €') },
  { label: 'Strom', betrag: nb('- 95,00 €'), fix: true },
  { label: 'Handy', betrag: nb('- 45,00 €'), fix: true },
];

// Beispieljahr 2026
const reweJahr: Zeile = { label: 'Rewe', betrag: nb('- 4.108,70 €'), anzahl: 46 };
const jahrZeilen: Zeile[] = [
  { label: 'Gehalt', betrag: nb('+ 44.112,00 €'), anzahl: 12 },
  { label: 'Miete', betrag: nb('- 14.160,00 €'), fix: true, anzahl: 12 },
  { label: 'Urlaub', betrag: nb('- 4.494,00 €'), anzahl: 3 },
  reweJahr,
  { label: 'Versicherungen', betrag: nb('- 1.920,00 €'), fix: true, anzahl: 12 },
  { label: 'Tanken', betrag: nb('- 1.874,50 €'), anzahl: 23 },
  { label: 'Kleidung', betrag: nb('- 1.312,40 €'), anzahl: 9 },
  { label: 'Strom', betrag: nb('- 1.140,00 €'), fix: true, anzahl: 12 },
  { label: 'Handy', betrag: nb('- 540,00 €'), fix: true, anzahl: 12 },
];

const zeilen = (liste: Zeile[]) => liste.map(zeile).join(trenner);

export const bilanz = {
  monat: (offen = true) =>
    blatt(
      'Monatsbilanz',
      'November 2026',
      suche() + zeilen(monatZeilen(offen)) + summe(nb('1.515,70 €')),
      offen
        ? 'Monatsbilanz November 2026: Gehalt, Miete, Rewe aufgeklappt mit vier Einkäufen, darunter weitere Ausgaben. Übrig: 1.515,70 Euro.'
        : 'Monatsbilanz November 2026 mit Einnahmen, Ausgaben und 1.515,70 Euro übrig.',
    ),
  jahr: () =>
    blatt(
      'Jahresbilanz',
      '2026',
      suche() + zeilen(jahrZeilen) + summe(nb('14.562,40 €')),
      'Jahresbilanz 2026: Gehalt, Miete, Urlaub, Rewe und weitere Ausgaben, zusammengefasst nach Bezeichnung. Übrig: 14.562,40 Euro.',
    ),
  suche: () =>
    blatt(
      'Jahresbilanz',
      '2026',
      suche('Rewe') + zeilen([reweJahr]) + summe(nb('- 4.108,70 €'), 'Summe der Treffer'),
      'Suche in der Jahresbilanz 2026 nach Rewe: 46 Einträge, Summe der Treffer minus 4.108,70 Euro.',
    ),
};

// Auswertung November 2026, wie in src/lib/rueckblick.ts nach Screen 1a.
const monIcon = `<span style="font-size:${P(16)}">11</span><span style="font-size:${P(10)};margin-top:${P(2)}">/26</span>`;
export const auswertungNovember = telefon(
  T.blue,
  `${kopf('Auswertung', 'November 2026')}
${abschnitt('MONAT', 155)}
${liste(181, kachel(monIcon, 'Monatsbilanz', nb('+ 1.515,70 €')) + kachel(rueckIcon, 'Rückblick', 'Dein November in ein paar Seiten') + kachel(pdf, 'Export', 'Als PDF, Excel oder CSV', true))}
${abschnitt('JAHR', 445)}
${liste(471, kachel(`<span style="font-size:${P(13)}">2026</span>`, 'Jahresbilanz 2026', nb('+ 14.562,40 €')) + kachel(pdf, 'Export', 'Als PDF, Excel oder CSV', true))}`,
  'Auswertung November 2026 mit den Kacheln Monatsbilanz und Jahresbilanz 2026',
);
