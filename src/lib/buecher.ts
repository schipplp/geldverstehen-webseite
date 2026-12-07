// Telefone für /app/gemeinsames-haushaltsbuch: Haushaltsbücher wechseln,
// hinzufügen und teilen, nachgebaut nach den Screenshots
// design/uploads/5-haushaltsbuecher.webp und 6-haushaltsbuch-teilen.webp und
// dem App-Code (swoo-digital/onepeek: src/Screens/Settings/BudgetSelection.tsx,
// BudgetShare.tsx, src/Containers/Budget/Decider.tsx). Texte wörtlich aus
// src/Localization/de.json. Maße in App-Punkten auf 390 Punkte Breite.
//
// Beispiel: drei Bücher wie im Screenshot (Mein Haushaltsbuch, Familie,
// Wohnung). Das geteilte Buch „Familie“ im November 2026, in sich stimmig:
// Einkommen 4.900 €, Fixkosten 2.310 €, Flexkosten 1.126,40 €, übrig
// 1.463,60 €. Der QR-Code ist ein Muster ohne gültige Kennung.
import { P, T, telefon } from './rueckblick';
import { startseiteInhalt } from './startseite';

const familie = startseiteInhalt({
  buch: 'Familie',
  monat: 'November 2026',
  ein: '4.900,00&nbsp;€',
  fix: '2.310,00&nbsp;€',
  flex: '1.126,40&nbsp;€',
  summe: '1.463,60&nbsp;€',
});

const HELL = '#C3DDF4';
const FELD = '#2F87D0';

// Startseite abgedunkelt, darüber das Blatt von unten
const blatt = (oben: number, inhalt: string) =>
  familie +
  '<div style="position:absolute;inset:0;background:rgba(9,27,48,0.55)"></div>' +
  `<div style="position:absolute;top:${P(oben)};left:0;right:0;bottom:0;border-radius:${P(26)} ${P(26)} 0 0;background:#1E73BE">` +
  `<div style="position:absolute;top:${P(10)};left:50%;width:${P(28)};height:${P(3)};margin-left:-${P(14)};border-radius:${P(2)};background:${HELL}"></div>` +
  inhalt +
  '</div>';

const feld = (oben: number, text: string, rechts = '') =>
  `<div style="position:absolute;top:${P(oben)};left:${P(31)};right:${P(31)};height:${P(61)};border-radius:${P(12)};background:${FELD};display:flex;align-items:center;justify-content:space-between;padding:0 ${P(24)};box-sizing:border-box">` +
  `<span style="font-size:${P(16.5)};font-weight:800;color:#FFFFFF;white-space:nowrap">${text}</span>${rechts}</div>`;

const haken = `<svg viewBox="0 0 24 24" style="width:${P(18)};height:${P(18)}" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M8 12.5l2.7 2.7L16 9.8"></path></svg>`;
const plus = (g: number) => `<svg viewBox="0 0 24 24" style="width:${P(g)};height:${P(g)}" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>`;
const qrIcon = `<svg viewBox="0 0 24 24" style="width:${P(17)};height:${P(17)}" fill="none" stroke="#FFFFFF" stroke-width="2" aria-hidden="true"><rect x="4" y="4" width="6" height="6"></rect><rect x="14" y="4" width="6" height="6"></rect><rect x="4" y="14" width="6" height="6"></rect><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2v2h-2zM18 14h2v2h-2z" fill="#FFFFFF" stroke="none"></path></svg>`;
const wechseln = `<svg viewBox="0 0 24 24" style="width:${P(15)};height:${P(15)};vertical-align:-0.1em" fill="none" stroke="${HELL}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h15l-4-4M20 16H5l4 4"></path></svg>`;

const titel = (oben: number, text: string, mitte = false) =>
  `<p style="position:absolute;top:${P(oben)};left:${P(31)};right:${P(31)};margin:0;font-size:${P(22.5)};line-height:${P(30)};font-weight:800;color:#FFFFFF;${mitte ? 'text-align:center' : ''}">${text}</p>`;
const intro = (oben: number, text: string) =>
  `<p style="position:absolute;top:${P(oben)};left:${P(31)};right:${P(31)};margin:0;font-size:${P(15)};line-height:${P(22)};color:${HELL}">${text}</p>`;

export const auswahl = telefon(
  T.blue,
  blatt(
    339,
    titel(52, 'Meine Haushaltsbücher') +
      intro(98, 'Wechsle zwischen deinen Haushaltsbüchern oder füge weitere Haushaltsbücher hinzu.') +
      feld(160, 'Mein Haushaltsbuch') +
      feld(237, 'Familie', haken) +
      feld(315, 'Wohnung') +
      `<div style="position:absolute;top:${P(392)};left:${P(31)};right:${P(31)};height:${P(61)};border-radius:${P(12)};border:1.5px dashed ${HELL};box-sizing:border-box;display:flex;align-items:center;justify-content:center">${plus(16)}</div>`,
  ),
  'Meine Haushaltsbücher: Mein Haushaltsbuch, Familie und Wohnung, Familie ist ausgewählt',
);

export const hinzufuegen = telefon(
  T.blue,
  blatt(
    339,
    titel(54, 'Haushaltsbuch hinzufügen', true) +
      intro(128, 'Möchtest du ein bestehendes Haushaltsbuch hinzufügen oder ein neues erstellen?') +
      feld(183, 'Neues Haushaltsbuch', plus(18)) +
      feld(261, 'QR Code scannen', qrIcon),
  ),
  'Haushaltsbuch hinzufügen: Neues Haushaltsbuch oder QR Code scannen',
);

const qr =
  `<svg viewBox="0 0 25 25" shape-rendering="crispEdges" style="position:absolute;top:${P(150)};left:${P(63)};width:${P(264)};height:${P(264)}" aria-hidden="true"><path fill="#FFFFFF" d="M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM10 0h1v1h-1zM11 0h1v1h-1zM12 0h1v1h-1zM13 0h1v1h-1zM14 0h1v1h-1zM18 0h1v1h-1zM19 0h1v1h-1zM20 0h1v1h-1zM21 0h1v1h-1zM22 0h1v1h-1zM23 0h1v1h-1zM24 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h1v1h-1zM11 1h1v1h-1zM13 1h1v1h-1zM16 1h1v1h-1zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM9 2h1v1h-1zM10 2h1v1h-1zM11 2h1v1h-1zM16 2h1v1h-1zM18 2h1v1h-1zM20 2h1v1h-1zM21 2h1v1h-1zM22 2h1v1h-1zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM8 3h1v1h-1zM9 3h1v1h-1zM10 3h1v1h-1zM18 3h1v1h-1zM20 3h1v1h-1zM21 3h1v1h-1zM22 3h1v1h-1zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM11 4h1v1h-1zM13 4h1v1h-1zM14 4h1v1h-1zM15 4h1v1h-1zM16 4h1v1h-1zM18 4h1v1h-1zM20 4h1v1h-1zM21 4h1v1h-1zM22 4h1v1h-1zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM10 5h1v1h-1zM13 5h1v1h-1zM16 5h1v1h-1zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM19 6h1v1h-1zM20 6h1v1h-1zM21 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM8 7h1v1h-1zM11 7h1v1h-1zM12 7h1v1h-1zM0 8h1v1h-1zM6 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM11 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM14 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM21 8h1v1h-1zM22 8h1v1h-1zM23 8h1v1h-1zM2 9h1v1h-1zM3 9h1v1h-1zM5 9h1v1h-1zM8 9h1v1h-1zM9 9h1v1h-1zM10 9h1v1h-1zM11 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM16 9h1v1h-1zM17 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM22 9h1v1h-1zM23 9h1v1h-1zM0 10h1v1h-1zM1 10h1v1h-1zM3 10h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM11 10h1v1h-1zM15 10h1v1h-1zM16 10h1v1h-1zM17 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM1 11h1v1h-1zM3 11h1v1h-1zM8 11h1v1h-1zM11 11h1v1h-1zM14 11h1v1h-1zM15 11h1v1h-1zM21 11h1v1h-1zM23 11h1v1h-1zM24 11h1v1h-1zM2 12h1v1h-1zM4 12h1v1h-1zM5 12h1v1h-1zM6 12h1v1h-1zM9 12h1v1h-1zM11 12h1v1h-1zM13 12h1v1h-1zM14 12h1v1h-1zM15 12h1v1h-1zM16 12h1v1h-1zM18 12h1v1h-1zM21 12h1v1h-1zM23 12h1v1h-1zM24 12h1v1h-1zM0 13h1v1h-1zM2 13h1v1h-1zM8 13h1v1h-1zM10 13h1v1h-1zM12 13h1v1h-1zM13 13h1v1h-1zM15 13h1v1h-1zM16 13h1v1h-1zM17 13h1v1h-1zM18 13h1v1h-1zM21 13h1v1h-1zM23 13h1v1h-1zM0 14h1v1h-1zM3 14h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM9 14h1v1h-1zM10 14h1v1h-1zM13 14h1v1h-1zM14 14h1v1h-1zM15 14h1v1h-1zM16 14h1v1h-1zM18 14h1v1h-1zM21 14h1v1h-1zM22 14h1v1h-1zM23 14h1v1h-1zM24 14h1v1h-1zM0 15h1v1h-1zM2 15h1v1h-1zM3 15h1v1h-1zM5 15h1v1h-1zM7 15h1v1h-1zM8 15h1v1h-1zM9 15h1v1h-1zM12 15h1v1h-1zM13 15h1v1h-1zM14 15h1v1h-1zM15 15h1v1h-1zM16 15h1v1h-1zM20 15h1v1h-1zM22 15h1v1h-1zM24 15h1v1h-1zM0 16h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM7 16h1v1h-1zM10 16h1v1h-1zM12 16h1v1h-1zM14 16h1v1h-1zM16 16h1v1h-1zM17 16h1v1h-1zM18 16h1v1h-1zM19 16h1v1h-1zM20 16h1v1h-1zM22 16h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM16 17h1v1h-1zM20 17h1v1h-1zM22 17h1v1h-1zM23 17h1v1h-1zM24 17h1v1h-1zM0 18h1v1h-1zM1 18h1v1h-1zM2 18h1v1h-1zM3 18h1v1h-1zM4 18h1v1h-1zM5 18h1v1h-1zM6 18h1v1h-1zM9 18h1v1h-1zM12 18h1v1h-1zM13 18h1v1h-1zM14 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM21 18h1v1h-1zM22 18h1v1h-1zM24 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM10 19h1v1h-1zM11 19h1v1h-1zM14 19h1v1h-1zM15 19h1v1h-1zM16 19h1v1h-1zM20 19h1v1h-1zM21 19h1v1h-1zM24 19h1v1h-1zM0 20h1v1h-1zM2 20h1v1h-1zM3 20h1v1h-1zM4 20h1v1h-1zM6 20h1v1h-1zM10 20h1v1h-1zM11 20h1v1h-1zM15 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM18 20h1v1h-1zM19 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM0 21h1v1h-1zM2 21h1v1h-1zM3 21h1v1h-1zM4 21h1v1h-1zM6 21h1v1h-1zM10 21h1v1h-1zM12 21h1v1h-1zM13 21h1v1h-1zM16 21h1v1h-1zM18 21h1v1h-1zM19 21h1v1h-1zM20 21h1v1h-1zM21 21h1v1h-1zM23 21h1v1h-1zM24 21h1v1h-1zM0 22h1v1h-1zM2 22h1v1h-1zM3 22h1v1h-1zM4 22h1v1h-1zM6 22h1v1h-1zM9 22h1v1h-1zM13 22h1v1h-1zM14 22h1v1h-1zM17 22h1v1h-1zM19 22h1v1h-1zM21 22h1v1h-1zM24 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM10 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM15 23h1v1h-1zM16 23h1v1h-1zM17 23h1v1h-1zM18 23h1v1h-1zM19 23h1v1h-1zM21 23h1v1h-1zM24 23h1v1h-1zM0 24h1v1h-1zM1 24h1v1h-1zM2 24h1v1h-1zM3 24h1v1h-1zM4 24h1v1h-1zM5 24h1v1h-1zM6 24h1v1h-1zM8 24h1v1h-1zM9 24h1v1h-1zM11 24h1v1h-1zM12 24h1v1h-1zM13 24h1v1h-1zM16 24h1v1h-1zM21 24h1v1h-1zM24 24h1v1h-1z"></path></svg>`;

const schritte = [
  'Öffne GELD VERSTEHEN auf dem zweiten Smartphone',
  `Klicke auf das "Haushaltsbuch wechseln" Symbol ${wechseln}`,
  'Klicke auf den "Plus Button (+)"',
  'Klicke auf das "QR Code scannen"',
];

export const teilen = telefon(
  T.blue,
  `<div style="position:absolute;top:${P(70)};left:${P(18)};width:${P(48)};height:${P(48)};border-radius:${P(14)};background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:${P(22)};height:${P(22)}" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></div>` +
    `<p style="position:absolute;top:${P(80)};left:0;right:0;margin:0;text-align:center;font-size:${P(21)};line-height:${P(28)};font-weight:800;color:#FFFFFF">Haushaltsbuch teilen</p>` +
    qr +
    `<ol style="position:absolute;top:${P(446)};left:${P(28)};right:${P(28)};margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:${P(14)}">` +
    schritte
      .map(
        (s, i) =>
          `<li style="display:flex;gap:${P(10)};font-size:${P(17)};line-height:${P(25)};font-weight:600;color:${HELL}"><span style="flex:none;width:${P(20)}">${i + 1}.</span><span>${s}</span></li>`,
      )
      .join('') +
    '</ol>',
  'Haushaltsbuch teilen: ein QR-Code und vier Schritte für das zweite Smartphone',
);

export const familieStart = telefon(
  T.blue,
  familie,
  'Startseite des geteilten Haushaltsbuchs Familie im November 2026: Einkommen 4.900 €, Fixkosten 2.310 €, Flexkosten 1.126,40 €, übrig bleiben 1.463,60 €',
);
