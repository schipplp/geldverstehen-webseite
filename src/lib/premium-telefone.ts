// Premium-Funktionen als HTML-Telefone für /app/premium. Nachgebaut nach dem
// App-Code (swoo-digital/onepeek):
// - Zusammenfassung mit Notiz und Kassenzettel freigeschaltet:
//   src/Screens/Creation-Approval.tsx (Haken bzw. Anzahl als Plakette)
// - Notiz: src/Screens/Note.tsx („Notiz hinzufügen“, Feld „Notiz“, „Speichern“)
// - Kassenzettel: src/Screens/Receipts.tsx (Kamera, Fotos, Dateien, Vorschau)
// - Export: src/Screens/Export (PDF, Excel, CSV; Texte aus de.json „Export.year“)
// - App-Sperre: src/Screens/BiometricRequest.tsx (Schlüssel, „GELD VERSTEHEN
//   ist gesperrt“, „Entsperren“), Schlüssel nach src/Icons/Key.tsx
// - Zukunfts-Ansicht: src/Containers/Dashboard (mit ihr geht der Pfeil auf der
//   Startseite auch in künftige Monate)
// Beispiel wie auf /app/erste-schritte: 12,40 € bei Rewe.
import { P, T, telefon, kachel, pdf, rueckIcon, abschnitt, liste } from './rueckblick';
import { startseiteInhalt } from './startseite';
import { ring, zurueck, kopf, knopf, zeile, kalender, stift, kamera, haken, tag, eintrag } from './eintragen';

const weiss = (svg: string) => svg.replaceAll('rgba(255,255,255,0.2)', '#FFFFFF');

const plakette = (inhalt: string) =>
  `<span style="flex:none;width:${P(20)};height:${P(20)};border-radius:50%;background:#51A1DF;display:inline-flex;align-items:center;justify-content:center;font-size:${P(12)};font-weight:800;color:#FFFFFF">${inhalt}</span>`;
const kleinerHaken = `<svg viewBox="0 0 24 24" style="width:${P(12)};height:${P(12)}" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>`;
const eintragenKnopf = (oben: number, text: string) =>
  knopf(oben, `<span style="flex:1;padding-left:${P(24)};text-align:left">${text}</span><span style="padding-right:${P(24)};display:flex">${haken}</span>`);

// Zusammenfassung: Notiz mit Haken, ein Kassenzettel angehängt
export const zusammenfassung = telefon(
  T.blue,
  kopf('Zusammenfassung') +
    `<div style="position:absolute;top:${P(187)};left:${P(18)};right:${P(18)};height:${P(176)};border:${P(2)} dashed #55A9F3;border-radius:${P(12)};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${P(8)}">` +
    `<span style="font-size:${P(40)};line-height:${P(50)};font-weight:800;color:#FFFFFF">12,40&nbsp;€</span>` +
    `<span style="font-size:${P(24)};line-height:${P(32)};font-weight:600;color:#8DC1EC">Rewe</span></div>` +
    zeile(403, 'Heute', kalender) +
    zeile(479, `Notiz${plakette(kleinerHaken)}`, weiss(stift)) +
    zeile(555, `Kassenzettel${plakette('1')}`, weiss(kamera)) +
    eintragenKnopf(736, 'Eintragen'),
  'Zusammenfassung mit Premium: 12,40 € bei Rewe, Notiz hinzugefügt, ein Kassenzettel angehängt',
);

// Notiz hinzufügen
export const notiz = telefon(
  T.blue,
  kopf('Notiz hinzufügen') +
    `<div style="position:absolute;top:${P(155)};left:${P(18)};right:${P(18)};border-bottom:1px solid #FFFFFF">` +
    `<p style="margin:0 0 ${P(2)};font-size:${P(14)};line-height:${P(19)};color:rgba(255,255,255,0.75)">Notiz</p>` +
    `<p style="margin:0;height:${P(48)};font-size:${P(24)};line-height:${P(48)};font-weight:600;color:#FFFFFF">Einkauf fürs Wochenende<span style="display:inline-block;width:${P(2)};height:${P(28)};margin-left:${P(2)};vertical-align:middle;background:#FFD000"></span></p></div>` +
    eintragenKnopf(738, 'Speichern'),
  'Notiz hinzufügen: „Einkauf fürs Wochenende“, darunter der Knopf Speichern',
);

// Kassenzettel
const bild = `<svg viewBox="0 0 24 24" style="flex:none;width:${P(24)};height:${P(24)}" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><path d="m21 15-5-5L5 21"></path></svg>`;
const datei = `<svg viewBox="0 0 24 24" style="flex:none;width:${P(24)};height:${P(24)}" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6"></path></svg>`;
// Ein Kassenzettel als Vorschaubild: Papier mit Zeilen
const bon = (links: number) => {
  const z = [70, 52, 64, 46, 58, 40]
    .map((w, i) => `<span style="display:block;height:${P(4)};width:${w}%;margin-top:${P(i === 3 ? 12 : 7)};border-radius:${P(2)};background:#C9CED6"></span>`)
    .join('');
  return `<div style="position:absolute;top:${P(500)};left:${P(links)};width:${P(92)};height:${P(128)};border-radius:${P(6)};background:#FFFFFF;box-shadow:0 ${P(4)} ${P(12)} rgba(0,0,0,.2);padding:${P(12)} ${P(10)};box-sizing:border-box"><span style="display:block;height:${P(6)};width:56%;margin:0 auto ${P(4)};border-radius:${P(2)};background:#8E96A3"></span>${z}<span style="display:block;height:${P(5)};width:34%;margin:${P(12)} 0 0 auto;border-radius:${P(2)};background:#4B5670"></span></div>`;
};
export const kassenzettel = telefon(
  T.blue,
  kopf('Kassenzettel') +
    zeile(178, 'Kamera', weiss(kamera)) +
    zeile(262, 'Fotos', bild) +
    zeile(346, 'Dateien', datei) +
    `<p style="position:absolute;top:${P(462)};left:${P(18)};margin:0;font-size:${P(14)};line-height:${P(19)};color:rgba(255,255,255,0.75)">Kassenzettel</p>` +
    bon(18) +
    eintragenKnopf(738, 'Speichern'),
  'Kassenzettel: aus Kamera, Fotos oder Dateien anhängen; ein Kassenzettel ist schon dabei',
);

// Export der Jahresbilanz
const dateiSymbol = (format: string) =>
  `<svg viewBox="0 0 24 24" style="width:${P(26)};height:${P(26)}" fill="none" aria-hidden="true"><path d="M8.5 2.75h6l5 5v11.5a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2V4.75a2 2 0 0 1 2-2Z" stroke="#DCE9F5" stroke-width="1.6" stroke-linejoin="round"></path><path d="M14.5 2.75v5h5" stroke="#DCE9F5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path><rect x="1.5" y="11" width="14" height="6.5" rx="1.4" fill="#DCE9F5" stroke="#1E73BE" stroke-width="1.2"></rect><text x="8.5" y="15.9" text-anchor="middle" font-size="${format.length > 3 ? 3.9 : 4.6}" font-weight="800" fill="#1E73BE" font-family="Manrope, sans-serif">${format}</text></svg>`;
const exportKachel = (oben: number, format: string, titel: string, text: string) =>
  `<div style="position:absolute;top:${P(oben)};left:${P(20)};right:${P(20)};display:flex;align-items:center;gap:${P(14)};padding:${P(16)};border-radius:${P(18)};background:#2A85CD;box-sizing:border-box">` +
  `<span style="flex:none;width:${P(44)};height:${P(44)};border-radius:${P(12)};background:#1E73BE;display:flex;align-items:center;justify-content:center">${dateiSymbol(format)}</span>` +
  `<span style="flex:1;display:flex;flex-direction:column"><b style="font-size:${P(17)};line-height:${P(22)};font-weight:800;color:#FFFFFF">${titel}</b><span style="font-size:${P(14)};line-height:${P(19)};color:#C3DDF4">${text}</span></span>` +
  `<svg viewBox="0 0 24 24" style="flex:none;width:${P(18)};height:${P(18)}" fill="none" stroke="#C3DDF4" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg></div>`;
export const exportJahr = telefon(
  T.blue,
  `<div style="position:absolute;top:${P(75)};left:${P(18)};width:${P(48)};height:${P(48)};border-radius:${P(14)};background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:${P(22)};height:${P(22)}" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></div>` +
    `<div style="position:absolute;top:${P(70)};left:0;right:0;text-align:center"><p style="margin:0;font-size:${P(17)};line-height:${P(22)};color:#C3DDF4">Export</p><p style="margin:${P(4)} 0 0;font-size:${P(23)};line-height:${P(30)};font-weight:800;color:#FFFFFF">2026</p></div>` +
    exportKachel(162, 'PDF', 'PDF', 'Deine Jahresbilanz als Seite zum Ablegen.') +
    exportKachel(266, 'XLSX', 'Excel', 'Deine Jahresbilanz als Tabelle zum Weiterrechnen.') +
    exportKachel(370, 'CSV', 'CSV', 'Deine Jahresbilanz als CSV für jede Tabellen-App.'),
  'Export der Jahresbilanz 2026: als PDF zum Ablegen, als Excel zum Weiterrechnen, als CSV für jede Tabellen-App',
);

// App-Sperre
const schluessel = `<svg viewBox="0 0 200 193" style="width:${P(170)};height:${P(164)}" fill="none" aria-hidden="true"><path fill="#1D87E4" d="M119.159 135.624c21.007 0 38.036-16.688 38.036-37.275s-17.029-37.276-38.036-37.276-38.037 16.689-38.037 37.276c0 3.766.57 7.401 1.63 10.828l-37.81 37.053a6.15 6.15 0 0 0-1.856 4.393v16.065c0 3.431 2.838 6.212 6.34 6.212h19.018v-12.425h12.678V148.05h12.68l14.308-14.023a38.735 38.735 0 0 0 11.049 1.597Z"></path><path fill="#55A9F3" d="m158.838 8.115 12.802 13.019c1.644 1.664 4.228 1.664 5.872 0a4.199 4.199 0 0 0 0-5.945l-12.86-13.018c-1.645-1.664-4.228-1.664-5.872 0-1.586 1.664-1.586 4.34.058 5.944Z"></path><path fill="#55A9F3" d="M171.64 2.17 158.78 15.19a4.199 4.199 0 0 0 0 5.945c1.644 1.664 4.228 1.664 5.872 0l12.802-13.019a4.199 4.199 0 0 0 0-5.944c-1.527-1.605-4.17-1.605-5.814 0ZM1.291 79.387l12.802 13.018c1.644 1.665 4.228 1.665 5.872 0a4.198 4.198 0 0 0 0-5.944L7.105 73.442c-1.644-1.664-4.228-1.664-5.872 0-1.586 1.665-1.586 4.34.058 5.945Z"></path><path fill="#55A9F3" d="M14.093 73.442 1.233 86.461a4.198 4.198 0 0 0 0 5.944c1.644 1.664 4.228 1.664 5.872 0l12.802-13.018a4.198 4.198 0 0 0 0-5.945c-1.527-1.605-4.17-1.605-5.814 0ZM180.092 177.811l12.801 13.018c1.645 1.664 4.228 1.664 5.873 0a4.198 4.198 0 0 0 0-5.944l-12.86-13.019c-1.645-1.664-4.228-1.664-5.873 0-1.585 1.665-1.585 4.34.059 5.945Z"></path><path fill="#55A9F3" d="m192.898 171.866-12.86 13.018a4.2 4.2 0 0 0 0 5.945c1.644 1.664 4.228 1.664 5.872 0l12.801-13.018a4.198 4.198 0 0 0 0-5.945c-1.526-1.605-4.169-1.605-5.813 0Z"></path><path stroke="#0E5FAA" stroke-linecap="round" stroke-linejoin="round" stroke-width="7.5" d="M119.159 86.43c7.002 0 12.679 5.677 12.679 12.68m2.253 34.993a37.909 37.909 0 0 1-14.932 3.043c-3.843 0-7.553-.57-11.049-1.63l-14.309 14.309H81.122v12.679H68.444v12.678H49.425a6.34 6.34 0 0 1-6.34-6.339v-16.392a6.34 6.34 0 0 1 1.858-4.483l37.81-37.809a38.041 38.041 0 0 1-1.63-11.05c0-21.006 17.029-38.036 38.036-38.036s38.036 17.03 38.036 38.036c0 4.684-.846 9.17-2.394 13.313"></path></svg>`;
export const sperre = telefon(
  T.blue,
  `<div style="position:absolute;top:${P(250)};left:${P(18)};right:${P(18)};display:flex;flex-direction:column;align-items:center;gap:${P(40)}">${schluessel}<p style="margin:0;text-align:center;font-size:${P(24)};line-height:${P(32)};font-weight:800;color:#E4EEFA">GELD VERSTEHEN ist gesperrt</p></div>` +
    knopf(738, 'Entsperren'),
  'App-Sperre: GELD VERSTEHEN ist gesperrt, unten der Knopf Entsperren',
);

// Zukunfts-Ansicht: die Startseite im Januar 2027, schon heute geplant
export const zukunft = telefon(
  T.blue,
  startseiteInhalt({
    buch: 'Mein Haushaltsbuch',
    monat: 'Januar 2027',
    ein: '3.676,00&nbsp;€',
    fix: '1.480,00&nbsp;€',
    flex: '250,00&nbsp;€',
    summe: '1.946,00&nbsp;€',
    premium: true,
    weiter: true,
  }),
  'Startseite im Januar 2027: Einkommen, Fixkosten und schon geplante Flexkosten',
);

// Werbefrei: nur deine Zahlen
export const werbefrei = telefon(
  T.blue,
  startseiteInhalt({
    buch: 'Mein Haushaltsbuch',
    monat: 'November 2026',
    ein: '3.676,00&nbsp;€',
    fix: '1.480,00&nbsp;€',
    flex: '680,30&nbsp;€',
    summe: '1.515,70&nbsp;€',
    premium: true,
  }),
  'Startseite mit Premium: keine Werbung, nur Einkommen, Fixkosten, Flexkosten und was übrig bleibt',
);

// Dezember 2026 (Flexkosten wie in der Liste auf /app/erste-schritte), der
// Pfeil nach vorn führt mit der Zukunfts-Ansicht in den Januar.
export const dezember = telefon(
  T.blue,
  startseiteInhalt({
    buch: 'Mein Haushaltsbuch',
    monat: 'Dezember 2026',
    ein: '3.676,00&nbsp;€',
    fix: '1.480,00&nbsp;€',
    flex: '74,70&nbsp;€',
    summe: '2.121,30&nbsp;€',
    premium: true,
    weiter: true,
  }) + ring(295, 313, 38, 38, 10),
  'Startseite im Dezember 2026, der Pfeil zum nächsten Monat ist markiert',
);

// Auswertung mit Premium: Export ohne Plakette, der Export des Jahres markiert
const monIcon = `<span style="font-size:${P(16)}">12</span><span style="font-size:${P(10)};margin-top:${P(2)}">/26</span>`;
export const auswertungExport = telefon(
  T.blue,
  `<div style="position:absolute;top:${P(75)};left:${P(18)};width:${P(48)};height:${P(48)};border-radius:${P(14)};background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:${P(22)};height:${P(22)}" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></div>
<div style="position:absolute;top:${P(70)};left:0;right:0;text-align:center"><p style="margin:0;font-size:${P(17)};line-height:${P(22)};color:#C3DDF4">Auswertung</p><p style="margin:${P(4)} 0 0;font-size:${P(23)};line-height:${P(30)};font-weight:800;color:#FFFFFF">Dezember 2026</p></div>
${abschnitt('MONAT', 155)}
${liste(181, kachel(monIcon, 'Monatsbilanz', '+ 2.121,30 €') + kachel(rueckIcon, 'Rückblick', 'Dein Dezember in ein paar Seiten') + kachel(pdf, 'Export', 'Als PDF, Excel oder CSV'))}
${abschnitt('JAHR', 445)}
${liste(471, kachel(`<span style="font-size:${P(13)}">2026</span>`, 'Jahresbilanz 2026', '+ 9.870,00 €') + kachel(rueckIcon, 'Jahresrückblick', 'Dein 2026 in ein paar Seiten') + kachel(pdf, 'Export', 'Als PDF, Excel oder CSV'))}` +
    ring(635, 20, 350, 72, 18),
  'Auswertung Dezember 2026 mit Premium: der Export der Jahresbilanz ist markiert',
);

// Ein Kassenzettel groß (src/Screens/Receipt.tsx: dunkler Grund, oben
// Papierkorb und Schließen)
const zeilenBon = [
  ['Bio Bananen', '1,99'],
  ['Vollmilch 1 l', '1,19'],
  ['Brot', '2,49'],
  ['Tomaten', '2,29'],
  ['Käse', '2,79'],
  ['Joghurt', '1,65'],
]
  .map(([a, b]) => `<div style="display:flex;justify-content:space-between"><span>${a}</span><span>${b}</span></div>`)
  .join('');
export const bonGross = telefon(
  { bg: '#333333', fg: '#FFFFFF', sub: '#FFFFFF', acc: '#FFFFFF', mut: '#555', hi: '#F19F00' },
  `<div style="position:absolute;top:${P(150)};left:${P(48)};right:${P(48)};padding:${P(26)} ${P(22)} ${P(30)};background:#FFFFFF;box-shadow:0 ${P(8)} ${P(24)} rgba(0,0,0,.4);font-family:'Courier New',monospace;font-size:${P(14)};line-height:${P(22)};color:#2B2F36;transform:rotate(-1.5deg)">` +
    `<p style="margin:0 0 ${P(14)};text-align:center;font-weight:700;font-size:${P(18)};letter-spacing:.12em">KASSENBON</p>` +
    `<div style="border-top:1px dashed #9AA1AC;padding-top:${P(10)}">${zeilenBon}</div>` +
    `<div style="display:flex;justify-content:space-between;margin-top:${P(10)};padding-top:${P(10)};border-top:1px dashed #9AA1AC;font-weight:700;font-size:${P(17)}"><span>SUMME</span><span>12,40</span></div>` +
    `<p style="margin:${P(16)} 0 0;text-align:center;font-size:${P(12)};color:#6B7280">15.12.2026 · Danke für Ihren Einkauf</p></div>` +
    `<div style="position:absolute;top:0;left:0;right:0;height:${P(120)};background:rgba(51,51,51,0.88)"></div>` +
    `<svg viewBox="0 0 24 24" style="position:absolute;top:${P(72)};left:${P(18)};width:${P(24)};height:${P(24)}" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"></path></svg>` +
    `<svg viewBox="0 0 24 24" style="position:absolute;top:${P(72)};right:${P(18)};width:${P(24)};height:${P(24)}" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>`,
  'Ein Kassenzettel über 12,40 €, groß angezeigt',
);

// Einstellungen › Allgemein (src/Screens/Settings/General.tsx) mit Premium:
// alles verfügbar, App-Sperre eingeschaltet
const schalter = (an: boolean) =>
  `<span style="flex:none;position:relative;width:${P(51)};height:${P(31)};border-radius:${P(16)};background:${an ? '#F19F00' : 'rgba(255,255,255,0.25)'}"><span style="position:absolute;top:${P(2)};${an ? 'right' : 'left'}:${P(2)};width:${P(27)};height:${P(27)};border-radius:50%;background:#FFFFFF;box-shadow:0 1px 3px rgba(0,0,0,.25)"></span></span>`;
const option = (titel: string, text: string, an: boolean) =>
  `<div style="display:flex;gap:${P(16)};align-items:flex-start"><div style="flex:1"><p style="margin:0;font-size:${P(16)};line-height:${P(24)};font-weight:800;color:#E4EEFA">${titel}</p><p style="margin:${P(4)} 0 0;font-size:${P(16)};line-height:${P(22)};color:#C3DDF4">${text}</p></div>${schalter(an)}</div>`;
export const allgemein = telefon(
  T.blue,
  kopf('Allgemein') +
    `<div style="position:absolute;top:${P(150)};left:${P(16)};right:${P(16)};display:flex;flex-direction:column;gap:${P(32)}">` +
    option('Tageszusammenfassung', 'Dadurch wird eine Zusammenfassung deiner täglichen Flexkosten angezeigt.', false) +
    option('Zukunfts-Ansicht', 'Bearbeite bereits heute deine Einnahmen und Ausgaben von morgen.', true) +
    option('Notizen', 'Dadurch kannst du deinen Flexkosten Notizen hinzufügen.', true) +
    option('Kassenzettel hinzufügen', 'Mache Bilder von deinen Kassenzetteln und füge sie Flexkosten hinzu.', true) +
    `<div style="position:relative">${option('App-Sperre', 'Wenn diese Option aktiviert ist, musst du GELD VERSTEHEN beim Öffnen entsperren.', true)}<span aria-hidden="true" style="position:absolute;top:${P(-14)};left:${P(-10)};right:${P(-10)};bottom:${P(-14)};border-radius:${P(16)};border:${P(4)} solid #FFD000;box-shadow:0 0 0 ${P(6)} rgba(255,208,0,.28)"></span></div>` +
    '</div>',
  'Einstellungen, Allgemein: Zukunfts-Ansicht, Notizen, Kassenzettel und App-Sperre eingeschaltet; die App-Sperre ist markiert',
);

// Flexkosten-Liste ohne und mit Premium. Ohne Premium steht nach dem ersten
// Tag eine Anzeige (src/Containers/CashFlowList/Once.tsx, Screens/CashFlowList/Ad.tsx:
// Überschrift „Anzeige“, darunter das Bild); hier das Bild, das gerade läuft
// (public/app-werbung/bewertung-de.png).
const flexKopf =
  zurueck +
  `<p style="position:absolute;top:${P(70)};left:0;right:0;margin:0;text-align:center;font-size:${P(16)};line-height:${P(22)};font-weight:600;color:#C3DDF4">Flexkosten</p>` +
  `<p style="position:absolute;top:${P(92)};left:0;right:0;margin:0;text-align:center;font-size:${P(22)};line-height:${P(34)};font-weight:800;color:#FFFFFF">Dezember 2026</p>`;
const flexFuss =
  `<div style="position:absolute;top:${P(672)};left:0;right:0;bottom:0;border-top:1px solid rgba(255,255,255,0.1)"></div>` +
  `<p style="position:absolute;top:${P(684)};right:${P(18)};margin:0;font-size:${P(22)};line-height:${P(34)};font-weight:800;color:#FFFFFF">74,70&nbsp;€</p>` +
  knopf(738, 'Flexkosten hinzufügen');
export const listeMitAnzeige = (bild: string) =>
  telefon(
    T.blue,
    flexKopf +
      tag(160, 'Dienstag, 15.12.2026') +
      eintrag(184, 'Rewe', '12,40&nbsp;€') +
      `<p style="position:absolute;top:${P(260)};left:${P(24)};margin:0;font-size:${P(12)};line-height:${P(16)};font-weight:600;color:#C3DDF4">Anzeige</p>` +
      `<img src="${bild}" alt="" style="position:absolute;top:${P(280)};left:${P(18)};width:${P(354)};border-radius:${P(12)}">` +
      tag(490, 'Montag, 14.12.2026') +
      eintrag(514, 'Tanken', '58,20&nbsp;€') +
      eintrag(586, 'Bäcker', '4,10&nbsp;€') +
      flexFuss,
    'Flexkosten-Liste ohne Premium: zwischen den Einträgen steht eine Anzeige',
  );
export const listeOhneAnzeige = telefon(
  T.blue,
  flexKopf +
    tag(160, 'Dienstag, 15.12.2026') +
    eintrag(184, 'Rewe', '12,40&nbsp;€') +
    tag(268, 'Montag, 14.12.2026') +
    eintrag(292, 'Tanken', '58,20&nbsp;€') +
    eintrag(364, 'Bäcker', '4,10&nbsp;€') +
    flexFuss,
  'Flexkosten-Liste mit Premium: nur deine Einträge, keine Anzeige',
);
