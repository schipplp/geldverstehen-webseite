// Startseite der App (Dashboard) als HTML-Telefon, nachgebaut nach dem
// aktuellen Screenshot (design/uploads/8-dashboard.webp) und dem App-Code
// (swoo-digital/onepeek: src/Screens/Dashboard). Maße in App-Punkten auf
// 390 Punkte Breite, über P() mit dem Telefon skaliert (siehe
// src/lib/rueckblick.ts).
//
// Standard: Zahlen wie im Beispielmonat der Monatsbilanz
// (src/lib/bilanzblatt.ts): November 2026, Einkommen 3.676 €, Fixkosten
// 1.480 €, Flexkosten 680,30 €, übrig 1.515,70 €. startseiteInhalt() nimmt
// andere Zahlen, etwa für das geteilte Buch auf /app/gemeinsames-haushaltsbuch.
import { P, T, telefon } from './rueckblick';

const TEXT = '#4B5670';

const zeile = (oben: number, label: string, betrag: string) =>
  `<div style="position:absolute;top:${P(oben)};left:${P(12)};right:${P(12)};height:${P(58)};border-radius:${P(12)};background:#F3F5F8;display:flex;align-items:center;justify-content:space-between;padding:0 ${P(17)};box-sizing:border-box">` +
  `<span style="font-size:${P(20)};font-weight:700;color:${TEXT}">${label}</span>` +
  `<span style="font-size:${P(20)};font-weight:800;color:${TEXT};white-space:nowrap">${betrag}</span></div>`;

const linie = (oben: number) =>
  `<div style="position:absolute;top:${P(oben)};left:0;right:0;height:1px;background:#E6E9EE"></div>`;

const pflanze =
  `<svg viewBox="0 0 24 24" style="width:${P(20)};height:${P(20)}" aria-hidden="true">` +
  '<ellipse cx="12" cy="18" rx="8" ry="3.2" fill="#F3B41B"></ellipse>' +
  '<path d="M12 15V8" stroke="#5DBB46" stroke-width="2.2" stroke-linecap="round" fill="none"></path>' +
  '<path d="M12 10c0-3 2-5 6-5 0 3-2 5-6 5z" fill="#5DBB46"></path>' +
  '<path d="M12 11c0-2.5-1.7-4.2-5-4.2 0 2.5 1.7 4.2 5 4.2z" fill="#5DBB46"></path></svg>';

export interface Monat {
  buch: string;
  monat: string;
  ein: string;
  fix: string;
  flex: string;
  summe: string;
  /** Mit Premium: ohne „Hol dir Premium“ oben rechts */
  premium?: boolean;
  /** Pfeil zum nächsten Monat (mit der Zukunfts-Ansicht auch in die Zukunft) */
  weiter?: boolean;
}

export const startseiteInhalt = (m: Monat) =>
  // „Hol dir Premium“ oben rechts
  (m.premium
    ? ''
    : `<span style="position:absolute;top:${P(75)};right:${P(16)};padding:${P(6)} ${P(12)};border-radius:${P(14)};background:linear-gradient(180deg,#F3CB62,#DFA733);color:#3A2C0E;font-size:${P(12.5)};font-weight:800;white-space:nowrap">Hol dir Premium</span>`) +
  // Name des Haushaltsbuchs
  `<div style="position:absolute;top:${P(167)};left:0;right:0;display:flex;justify-content:center">` +
  `<span style="display:inline-flex;align-items:center;gap:${P(12)};height:${P(58)};padding:0 ${P(26)};border-radius:${P(29)};background:#2A85CD;font-size:${P(17)};font-weight:800;color:#FFFFFF;white-space:nowrap">${pflanze}${m.buch}</span></div>` +
  // Karte des Monats
  `<div style="position:absolute;top:${P(272)};left:${P(16)};right:${P(16)};height:${P(377)};border-radius:${P(22)};background:#FFFFFF">` +
  `<div style="position:absolute;top:${P(23)};left:${P(23)};width:${P(38)};height:${P(38)};border-radius:${P(10)};background:#F2F4F7;display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:${P(16)};height:${P(16)}" fill="none" stroke="${TEXT}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></div>` +
  (m.weiter
    ? `<div style="position:absolute;top:${P(23)};right:${P(23)};width:${P(38)};height:${P(38)};border-radius:${P(10)};background:#F2F4F7;display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:${P(16)};height:${P(16)}" fill="none" stroke="${TEXT}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg></div>`
    : '') +
  `<p style="position:absolute;top:${P(28)};left:0;right:0;margin:0;text-align:center;font-size:${P(21)};line-height:${P(28)};font-weight:800;color:${TEXT}">${m.monat}</p>` +
  linie(78) +
  zeile(92, 'Einkommen', m.ein) +
  zeile(162, 'Fixkosten', `-&nbsp;${m.fix}`) +
  zeile(232, 'Flexkosten', `-&nbsp;${m.flex}`) +
  linie(306) +
  `<svg viewBox="0 0 24 24" style="position:absolute;top:${P(330)};left:${P(22)};width:${P(19)};height:${P(19)}" fill="none" stroke="#8A93A6" stroke-width="2" aria-hidden="true"><path d="M3 9V3h6M21 15v6h-6"></path></svg>` +
  `<p style="position:absolute;top:${P(320)};right:${P(26)};margin:0;font-size:${P(30)};line-height:${P(40)};font-weight:800;color:${TEXT}">${m.summe}</p>` +
  '</div>' +
  // Leiste unten: Haushaltsbücher, Eintragen, Wechseln
  `<svg viewBox="0 0 24 24" style="position:absolute;top:${P(762)};left:${P(49)};width:${P(21)};height:${P(21)}" fill="none" stroke="#FFFFFF" stroke-width="2" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.2"></rect><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2"></rect><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2"></rect><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2"></rect></svg>` +
  `<div style="position:absolute;top:${P(745)};left:${P(167)};width:${P(56)};height:${P(56)};border-radius:${P(16)};background:#F5A000;display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:${P(24)};height:${P(24)}" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg></div>` +
  `<svg viewBox="0 0 24 24" style="position:absolute;top:${P(761)};left:${P(315)};width:${P(23)};height:${P(23)}" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h15l-4-4M20 16H5l4 4"></path></svg>`;

export const startseite = telefon(
  T.blue,
  startseiteInhalt({
    buch: 'Mein Haushaltsbuch',
    monat: 'November 2026',
    ein: '3.676,00&nbsp;€',
    fix: '1.480,00&nbsp;€',
    flex: '680,30&nbsp;€',
    summe: '1.515,70&nbsp;€',
  }),
  'Startseite der App im November 2026: Einkommen 3.676 €, Fixkosten 1.480 €, Flexkosten 680,30 €, übrig bleiben 1.515,70 €',
);
