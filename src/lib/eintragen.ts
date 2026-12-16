// Eine Flexkosten-Ausgabe eintragen, Screen für Screen, als HTML-Telefone.
// Nachgebaut nach dem App-Code (swoo-digital/onepeek):
// - Ablauf: Dashboard-Plus (src/Containers/Dashboard/index.tsx,
//   handleButtonPress) → Betrag (src/Screens/Amount.tsx) → Bezeichnung mit
//   Vorschlägen (src/Containers/Create/LabelAutocomplete.tsx,
//   src/Screens/Edit-Field-Autocomplete.tsx) → Zusammenfassung
//   (src/Screens/Creation-Approval.tsx). Nach „Eintragen“ öffnet die App die
//   Liste der Flexkosten mit dem neuen Eintrag (Containers/CreationApproval/Once.tsx).
// - Texte aus src/Localization/de.json: Amount, Naming, CreationApproval.
// - Farben aus src/Theme.ts (mariner, sun, gray), Bausteine aus
//   src/Components (Header, Pad, TextField, ListItem, SettingsButton, Button).
// - Notiz und Kassenzettel sind ohne Premium gesperrt (Schloss, blasser).
// Maße in App-Punkten auf 390 Punkte Breite, über P() mit dem Telefon
// skaliert (siehe src/lib/rueckblick.ts). Beispiel: 12,40 € bei Rewe, wie der
// Screenshot design/uploads/3-flexkosten-betrag.webp.
import { P, T, telefon } from './rueckblick';
import { startseiteInhalt } from './startseite';

const ORANGE = '#F19F00';
const PAD = '#54617D';

// Gelber Ring: „hier tippen“
const ring = (oben: number, links: number, breite: number, hoehe: number, radius: number) =>
  `<span aria-hidden="true" style="position:absolute;top:${P(oben - 7)};left:${P(links - 7)};width:${P(breite + 14)};height:${P(hoehe + 14)};border-radius:${P(radius + 7)};border:${P(4)} solid #FFD000;box-sizing:border-box;box-shadow:0 0 0 ${P(6)} rgba(255,208,0,.28)"></span>`;

const zurueck = `<div style="position:absolute;top:${P(76)};left:${P(18)};width:${P(48)};height:${P(48)};border-radius:${P(12)};background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:${P(22)};height:${P(22)}" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></div>`;

const kopf = (titel: string) =>
  `${zurueck}<p style="position:absolute;top:${P(83)};left:0;right:0;margin:0;text-align:center;font-size:${P(22)};line-height:${P(34)};font-weight:800;color:#FFFFFF">${titel}</p>`;

const knopf = (oben: number, inhalt: string) =>
  `<div style="position:absolute;top:${P(oben)};left:${P(18)};right:${P(18)};height:${P(56)};border-radius:${P(8)};background:${ORANGE};display:flex;align-items:center;justify-content:center;font-size:${P(18)};font-weight:800;color:#FFFFFF">${inhalt}</div>`;

// 1 · Startseite, Ring ums Plus
const plus = telefon(
  T.blue,
  startseiteInhalt({
    buch: 'Mein Haushaltsbuch',
    monat: 'November 2026',
    ein: '3.676,00&nbsp;€',
    fix: '1.480,00&nbsp;€',
    flex: '680,30&nbsp;€',
    summe: '1.515,70&nbsp;€',
  }) + ring(745, 167, 56, 56, 16),
  'Startseite der App, das gelbe Plus unten in der Mitte ist markiert',
);

// 2 · Betrag
const tasten = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['00', '0', '⌫'],
];
const loeschen = `<svg viewBox="0 0 24 24" style="width:${P(26)};height:${P(26)}" aria-hidden="true"><path d="M8 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-6-7z" fill="${PAD}"></path><path d="M11 9l6 6M17 9l-6 6" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"></path></svg>`;
const pad =
  `<div style="position:absolute;top:${P(372)};left:0;right:0;bottom:0;background:#FFFFFF;border-radius:${P(28)} ${P(28)} 0 0"></div>` +
  tasten
    .map((reihe, r) =>
      reihe
        .map(
          (t, c) =>
            `<span style="position:absolute;top:${P(402 + r * 80)};left:${P(62 + c * 93)};width:${P(80)};height:${P(46)};display:flex;align-items:center;justify-content:center;font-size:${P(31)};font-weight:800;color:${PAD}">${t === '⌫' ? loeschen : t}</span>`,
        )
        .join(''),
    )
    .join('');
const betrag = telefon(
  T.blue,
  kopf('Betrag') +
    `<p style="position:absolute;top:${P(226)};left:0;right:0;margin:0;text-align:center;font-size:${P(48)};line-height:${P(60)};font-weight:800;color:#FFFFFF">12,40&nbsp;€</p>` +
    pad +
    knopf(738, 'Weiter') +
    ring(738, 18, 354, 56, 8),
  'Betrag: 12,40 € eingegeben, darunter das Ziffernfeld, der Knopf Weiter ist markiert',
);

// 3 · Bezeichnung mit Vorschlägen
const papierkorb = `<svg viewBox="0 0 24 24" style="flex:none;width:${P(22)};height:${P(22)}" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"></path></svg>`;
const vorschlag = (oben: number, text: string) =>
  `<div style="position:absolute;top:${P(oben)};left:${P(18)};right:${P(18)};height:${P(56)};border-radius:${P(12)};background:#2A85CD;display:flex;align-items:center;gap:${P(16)};padding:0 ${P(16)};box-sizing:border-box">` +
  `<span style="flex:none;width:${P(6)};height:${P(32)};border-radius:${P(6)};background:#51A1DF"></span>` +
  `<span style="flex:1;font-size:${P(18)};font-weight:600;color:#E4EEFA">${text}</span>${papierkorb}</div>`;
const vorschlaege = ['Rewe', 'Tanken', 'Kleidung', 'Bäcker'];
const bezeichnung = telefon(
  T.blue,
  kopf('Bezeichnung') +
    `<div style="position:absolute;top:${P(171)};left:${P(18)};right:${P(18)};border-bottom:1px solid #FFFFFF">` +
    `<p style="margin:0 0 ${P(2)};font-size:${P(14)};line-height:${P(19)};color:rgba(255,255,255,0.75)">Bezeichnung</p>` +
    `<p style="margin:0;height:${P(48)};font-size:${P(24)};line-height:${P(48)};font-weight:600;color:rgba(255,255,255,0.25)">Name der Bezeichnung</p></div>` +
    vorschlaege.map((v, i) => vorschlag(268 + i * 72, v)).join('') +
    ring(268, 18, 354, 56, 12),
  'Bezeichnung: Vorschläge aus früheren Einträgen, Rewe, Tanken, Kleidung und Bäcker; Rewe ist markiert',
);

// 4 · Zusammenfassung
const kalender = `<svg viewBox="0 0 24 24" style="flex:none;width:${P(24)};height:${P(24)}" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2ZM16 2v4M8 2v4M3 10h18"></path></svg>`;
const stift = `<svg viewBox="0 0 20 20" style="flex:none;width:${P(20)};height:${P(20)}" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.168 2.5a2.357 2.357 0 1 1 3.333 3.333l-11.25 11.25-4.583 1.25 1.25-4.583L14.168 2.5Z"></path></svg>`;
const kamera = `<svg viewBox="0 0 24 24" style="flex:none;width:${P(24)};height:${P(24)}" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2v11Z"></path><path d="M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"></path></svg>`;
const schloss = `<span style="flex:none;width:${P(22)};height:${P(22)};border-radius:50%;background:linear-gradient(135deg,#F6D27A,#E2A93B);display:inline-flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:${P(14)};height:${P(14)}" fill="none" stroke="#3A2C0E" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="6" y="11" width="12" height="9" rx="1.5"></rect><path d="M9 11V8a3 3 0 0 1 6 0v3"></path></svg></span>`;
const zeile = (oben: number, text: string, icon: string, gesperrt = false) =>
  `<div style="position:absolute;top:${P(oben)};left:${P(18)};right:${P(18)};height:${P(60)};border-radius:${P(12)};background:${gesperrt ? 'rgba(42,133,205,0.6)' : '#2A85CD'};display:flex;align-items:center;justify-content:space-between;gap:${P(16)};padding:0 ${P(16)};box-sizing:border-box">` +
  `<span style="display:flex;align-items:center;gap:${P(8)};font-size:${P(18)};font-weight:800;color:${gesperrt ? 'rgba(255,255,255,0.2)' : '#FFFFFF'}">${text}${gesperrt ? schloss : ''}</span>${icon}</div>`;
const haken = `<svg viewBox="0 0 24 24" style="width:${P(22)};height:${P(22)}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>`;
const zusammenfassung = telefon(
  T.blue,
  kopf('Zusammenfassung') +
    `<div style="position:absolute;top:${P(187)};left:${P(18)};right:${P(18)};height:${P(176)};border:${P(2)} dashed #55A9F3;border-radius:${P(12)};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${P(8)}">` +
    `<span style="font-size:${P(40)};line-height:${P(50)};font-weight:800;color:#FFFFFF">12,40&nbsp;€</span>` +
    `<span style="font-size:${P(24)};line-height:${P(32)};font-weight:600;color:#8DC1EC">Rewe</span></div>` +
    zeile(403, 'Heute', kalender) +
    zeile(479, 'Notiz', stift, true) +
    zeile(555, 'Kassenzettel', kamera, true) +
    knopf(736, `<span style="flex:1;padding-left:${P(24)};text-align:left">Eintragen</span><span style="padding-right:${P(24)};display:flex">${haken}</span>`) +
    ring(736, 18, 354, 56, 8),
  'Zusammenfassung: 12,40 € bei Rewe, Datum heute, Notiz und Kassenzettel mit Premium, der Knopf Eintragen ist markiert',
);

// 5 · Ergebnis: die Liste der Flexkosten mit dem neuen Eintrag
// (src/Containers/CashFlowList/Once.tsx, src/Screens/CashFlowList/*:
// Kopf „Flexkosten“ über dem Monat, Tage als Zwischenzeilen, Einträge wie
// ListItem, unten Summe und „Flexkosten hinzufügen“). Der neue Eintrag springt
// in der App kurz auf (BounceIn), hier mit dem gelben Ring markiert.
const tag = (oben: number, text: string) =>
  `<p style="position:absolute;top:${P(oben)};left:${P(24)};margin:0;font-size:${P(12)};line-height:${P(16)};font-weight:600;color:#C3DDF4">${text}</p>`;
const eintrag = (oben: number, name: string, betrag: string) =>
  `<div style="position:absolute;top:${P(oben)};left:${P(18)};right:${P(18)};height:${P(56)};border-radius:${P(12)};background:#2A85CD;display:flex;align-items:center;gap:${P(16)};padding:0 ${P(16)};box-sizing:border-box">` +
  `<span style="flex:none;width:${P(6)};height:${P(32)};border-radius:${P(6)};background:#51A1DF"></span>` +
  `<span style="flex:1;font-size:${P(16)};font-weight:600;color:#E4EEFA">${name}</span>` +
  `<span style="font-size:${P(22)};line-height:${P(28)};font-weight:800;color:#FFFFFF">${betrag}</span></div>`;
const liste = telefon(
  T.blue,
  zurueck +
    `<p style="position:absolute;top:${P(70)};left:0;right:0;margin:0;text-align:center;font-size:${P(16)};line-height:${P(22)};font-weight:600;color:#C3DDF4">Flexkosten</p>` +
    `<p style="position:absolute;top:${P(92)};left:0;right:0;margin:0;text-align:center;font-size:${P(22)};line-height:${P(34)};font-weight:800;color:#FFFFFF">Dezember 2026</p>` +
    tag(160, 'Dienstag, 15.12.2026') +
    eintrag(184, 'Rewe', '12,40&nbsp;€') +
    ring(184, 18, 354, 56, 12) +
    tag(268, 'Montag, 14.12.2026') +
    eintrag(292, 'Tanken', '58,20&nbsp;€') +
    eintrag(364, 'Bäcker', '4,10&nbsp;€') +
    `<div style="position:absolute;top:${P(672)};left:0;right:0;bottom:0;border-top:1px solid rgba(255,255,255,0.1)"></div>` +
    `<p style="position:absolute;top:${P(684)};right:${P(18)};margin:0;font-size:${P(22)};line-height:${P(34)};font-weight:800;color:#FFFFFF">74,70&nbsp;€</p>` +
    knopf(738, 'Flexkosten hinzufügen'),
  'Die Liste der Flexkosten im Dezember: der neue Eintrag Rewe, 12,40 €, steht oben und ist markiert',
);

export const eintragen = [
  { html: plus, titel: 'Plus', text: 'Auf der Startseite aufs gelbe Plus unten in der Mitte.' },
  { html: betrag, titel: 'Betrag', text: 'Betrag eingeben, dann „Weiter“. Das Komma setzt die App selbst.' },
  { html: bezeichnung, titel: 'Bezeichnung', text: 'Einen Namen eingeben – oder einen Vorschlag antippen. Die App merkt sich, was du schon benutzt hast.' },
  { html: zusammenfassung, titel: 'Eintragen', text: 'Das Datum steht auf „Heute“ und lässt sich ändern. Auf „Eintragen“ – fertig.' },
];

// Was nach dem vierten Schritt kommt (kein eigener Schritt).
export const fertig = {
  html: liste,
  titel: 'Fertig',
  text: 'Die App zeigt dir die Liste deiner Flexkosten – mit dem neuen Eintrag.',
};

// Bausteine für die Premium-Seite (src/lib/premium-telefone.ts).
export { ring, zurueck, kopf, knopf, zeile, kalender, stift, kamera, haken, tag, eintrag };
