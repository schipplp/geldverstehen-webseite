// Karten des Monatsrückblicks als HTML, nachgebaut nach dem App-Code
// (swoo-digital/onepeek: src/Screens/Review/CardView.tsx, visuals.tsx,
// theme.ts). Alle Maße sind App-Punkte auf einem 390 Punkte breiten
// Bildschirm und werden über Container-Einheiten (cqw) mit dem Telefon
// skaliert.
//
// Beispielmonat Oktober 2026, in sich stimmig: Einnahmen 3.676 €,
// Ausgaben 2.316 € (fix 1.480 €, flex 836 €), übrig 1.360 € (September
// 1.148 €). Oktober ist in der App ein Prozent-Monat (getMonth() ungerade),
// daher „37 % gespart“ und „64 % Fixkosten“ statt der Cent-Karten. Der
// 1. Oktober 2026 ist ein Donnerstag.

const P = (x: number) => `${((x * 100) / 390).toFixed(3)}cqw`;

interface Theme {
  bg: string;
  fg: string;
  sub: string;
  acc: string;
  mut: string;
  hi: string;
}

// Farben wie in src/Screens/Review/theme.ts
const HI = '#F19F00';
const T: Record<string, Theme> = {
  navy: { bg: '#102741', fg: '#FFFFFF', sub: '#8DC1EC', acc: '#FFFFFF', mut: 'rgba(255,255,255,0.14)', hi: HI },
  blue: { bg: '#1E73BE', fg: '#FFFFFF', sub: '#C3DDF4', acc: '#FFFFFF', mut: 'rgba(255,255,255,0.22)', hi: HI },
  green: { bg: '#2F8566', fg: '#FFFFFF', sub: '#BFE3D4', acc: '#FFFFFF', mut: 'rgba(255,255,255,0.2)', hi: HI },
  raum: { bg: '#F4F2ED', fg: '#102741', sub: '#7B8494', acc: '#51637D', mut: '#E6E2DA', hi: HI },
  plum: { bg: '#4B3B8F', fg: '#FFFFFF', sub: '#CFC6F2', acc: '#FFFFFF', mut: 'rgba(255,255,255,0.18)', hi: HI },
  white: { bg: '#FFFFFF', fg: '#102741', sub: '#7B8494', acc: '#102741', mut: '#E9EDF2', hi: HI },
  petrol: { bg: '#0F5E6E', fg: '#FFFFFF', sub: '#A9DCE5', acc: '#FFFFFF', mut: 'rgba(255,255,255,0.18)', hi: HI },
};

// Anzahl der Karten im Beispielmonat (Balken oben).
const TOTAL = 8;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function telefon(t: Theme, inner: string, label: string, pos?: number, total = TOTAL): string {
  const balken =
    pos === undefined
      ? ''
      : `<div aria-hidden="true" class="rb-bars" style="top:${P(53)};left:${P(16)};right:${P(16)};gap:${P(4)}">` +
        range(total)
          .map((i) => `<span style="height:${P(3)};border-radius:${P(2)};background:${t.fg};opacity:${i <= pos ? 1 : 0.25}"></span>`)
          .join('') +
        '</div>';
  return `<div class="rb-phone" role="img" aria-label="${label}"><div class="rb-screen" style="background:${t.bg};color:${t.fg}">${balken}${inner}</div></div>`;
}

function karte(big: string, satz = '', bild = '', size = 52): string {
  const s = satz
    ? `<p style="margin:${P(12)} 0 0;font-weight:600;font-size:${P(22)};line-height:${P(29)};opacity:.88">${satz}</p>`
    : '';
  const b = bild
    ? `<div style="flex:1;display:flex;flex-direction:column;justify-content:center;padding:${P(20)} ${P(28)} ${P(124)}">${bild}</div>`
    : '';
  return `<div class="rb-card"><div style="padding:${P(152)} ${P(28)} 0"><p style="margin:0;font-weight:800;font-size:${P(size)};line-height:1.3;letter-spacing:-0.02em">${big}</p>${s}</div>${b}</div>`;
}

function cover(t: Theme, monat: string): string {
  return `<div class="rb-card"><div style="flex:1;display:flex;flex-direction:column;justify-content:center;padding:${P(56)} ${P(28)} ${P(60)}">
<p style="margin:0;font-weight:800;font-size:${P(13)};line-height:${P(18)};letter-spacing:${P(1)};text-transform:uppercase;color:${t.sub}">Dein</p>
<p style="margin:${P(8)} 0 0;font-weight:800;font-size:${P(84)};line-height:1.3;letter-spacing:${P(-2.5)}">${monat}</p>
<p style="margin:${P(8)} 0 0;font-weight:800;font-size:${P(28)};line-height:${P(36)}">ist erfasst.</p>
</div><p style="margin:0;padding-bottom:${P(62)};text-align:center;font-size:${P(13)};line-height:${P(18)};color:${t.sub}">Antippen zum Weiterlesen</p></div>`;
}

function grid100(t: Theme, gefuellt: number, farbe: string): string {
  const zeilen = range(10)
    .map(
      (r) =>
        `<div style="display:flex;gap:${P(6)}">` +
        range(10)
          .map((c) => `<span style="flex:1;aspect-ratio:1;border-radius:${P(5)};background:${r * 10 + c < gefuellt ? farbe : t.mut}"></span>`)
          .join('') +
        '</div>',
    )
    .join('');
  return `<div aria-hidden="true" style="display:flex;flex-direction:column;gap:${P(6)}">${zeilen}</div>`;
}

function kalender(versatz: number, tage: number, bg: string, fg: string): string {
  const zellen: (number | null)[] = [...range(versatz).map(() => null), ...range(tage).map((d) => d + 1)];
  while (zellen.length % 7) zellen.push(null);
  let out = '';
  for (let i = 0; i < zellen.length; i += 7) {
    out +=
      `<div style="display:flex;gap:${P(7)}">` +
      zellen
        .slice(i, i + 7)
        .map((d) =>
          d === null
            ? '<span style="flex:1"></span>'
            : `<span style="flex:1;aspect-ratio:1;border-radius:${P(10)};background:${bg};color:${fg};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:${P(14)}">${d}</span>`,
        )
        .join('') +
      '</div>';
  }
  return `<div aria-hidden="true" style="display:flex;flex-direction:column;gap:${P(7)}">${out}</div>`;
}

interface Saeule {
  label: string;
  wert?: string;
  wertFarbe?: string;
  hoehe: number;
  farbe: string;
}

function saeulen(t: Theme, liste: Saeule[], abstand: number): string {
  const out = liste
    .map((c) => {
      const w = c.wert
        ? `<span style="font-weight:800;font-size:${P(15)};line-height:${P(20)};color:${c.wertFarbe ?? t.fg}">${c.wert}</span>`
        : '';
      return `<div style="flex:1;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:${P(10)}">${w}<span style="width:100%;height:${(Math.max(c.hoehe, 0.02) * 72).toFixed(1)}%;border-radius:${P(12)};background:${c.farbe}"></span><span style="font-weight:800;font-size:${P(14)};line-height:${P(19)};color:${t.sub}">${c.label}</span></div>`;
    })
    .join('');
  return `<div aria-hidden="true" style="display:flex;align-items:flex-end;gap:${P(abstand)};height:${P(300)}">${out}</div>`;
}

function balken(t: Theme, teile: [number, string][], links: string, rechts: string): string {
  const ps = teile.map(([anteil, farbe]) => `<span style="flex:${anteil};background:${farbe}"></span>`).join('');
  const lab = `font-weight:800;font-size:${P(15)};line-height:${P(20)};color:${t.sub}`;
  return `<div aria-hidden="true"><div style="display:flex;height:${P(120)};border-radius:${P(24)};overflow:hidden;background:${t.mut};gap:${P(4)}">${ps}</div><div style="display:flex;justify-content:space-between;margin-top:${P(12)}"><span style="${lab}">${links}</span><span style="${lab}">${rechts}</span></div></div>`;
}

const { navy, blue, green, raum, plum, white, petrol } = T;

const karten = {
  cover: (pos = 0) => telefon(navy, cover(navy, 'Oktober'), 'Karte: Dein Oktober ist erfasst.', pos),
  ausgaben: () =>
    telefon(
      blue,
      karte('2.316 €', 'hast du im Oktober ausgegeben.', balken(blue, [[1480, blue.acc], [836, blue.hi]], 'Fix 1.480 €', 'Flex 836 €')),
      'Karte: 2.316 Euro hast du im Oktober ausgegeben, fix 1.480 Euro, flex 836 Euro.',
      1,
    ),
  bilanz: () =>
    telefon(
      green,
      karte(
        '+ 1.360 €',
        'sind im Oktober übrig geblieben.',
        saeulen(
          green,
          [
            { label: 'Rein', wert: '3.676 €', hoehe: 1, farbe: green.hi },
            { label: 'Raus', wert: '2.316 €', hoehe: 2316 / 3676, farbe: green.mut },
          ],
          24,
        ),
      ),
      'Karte: 1.360 Euro sind im Oktober übrig geblieben.',
      2,
    ),
  sparquote: () =>
    telefon(raum, karte('37 %', 'deiner Einnahmen hast du gespart.', grid100(raum, 37, raum.acc)), 'Karte: 37 Prozent deiner Einnahmen hast du gespart.', 3),
  voll: () =>
    telefon(
      plum,
      karte('Jeden Tag', 'hast du im Oktober etwas eingetragen. Vollständig!', kalender(3, 31, plum.hi, '#FFFFFF')),
      'Karte: Jeden Tag hast du im Oktober etwas eingetragen. Vollständig!',
      4,
    ),
  vormonat: () =>
    telefon(
      white,
      karte(
        '212 € mehr',
        'sind übrig geblieben.',
        saeulen(
          white,
          [
            { label: 'September', wert: '1.148 €', wertFarbe: white.sub, hoehe: 1148 / 1360, farbe: white.mut },
            { label: 'Oktober', wert: '1.360 €', hoehe: 1, farbe: white.acc },
          ],
          24,
        ),
      ),
      'Karte: 212 Euro mehr sind übrig geblieben als im September.',
      5,
    ),
  fixanteil: () =>
    telefon(petrol, karte('64 %', 'deiner Ausgaben sind Fixkosten.', grid100(petrol, 64, petrol.hi)), 'Karte: 64 Prozent deiner Ausgaben sind Fixkosten.', 6),
  letzte: () =>
    telefon(
      navy,
      karte('Das war dein Oktober.', 'Der nächste Rückblick kommt am 1. Dezember.', '', 48),
      'Karte: Das war dein Oktober. Der nächste Rückblick kommt am 1. Dezember.',
      7,
    ),
};

export { karten };

// Bausteine auch für andere Funktionsseiten (src/lib/bilanzblatt.ts,
// src/lib/jahresrueckblick.ts).
export { P, T, telefon, karte, kalender, saeulen };
export type { Theme };

// Storyboard: der ganze Rückblick des Beispielmonats in seiner Reihenfolge.
export const storyboard = [
  { titel: 'Cover', text: 'Dein Monat ist erfasst.', html: karten.cover() },
  { titel: 'Ausgegeben', text: 'Alles, was rausging, fix und flex.', html: karten.ausgaben() },
  { titel: 'Bilanz', text: 'Was am Ende übrig blieb.', html: karten.bilanz() },
  { titel: 'Gespart', text: 'Wie viel von deinen Einnahmen bleibt.', html: karten.sparquote() },
  { titel: 'Erfolge', text: 'Was gut lief, bekommt eine Karte.', html: karten.voll() },
  { titel: 'Veränderungen', text: 'Was anders war als im Monat davor.', html: karten.vormonat() },
  { titel: 'Beobachtungen', text: 'Was dir sonst nicht auffällt.', html: karten.fixanteil() },
  { titel: 'Letzte Seite', text: 'Und wann der nächste kommt.', html: karten.letzte() },
];

// Auswertung eines abgeschlossenen Monats, nach dem Design-Board (Issue
// #848, Screen 1a) und den Texten der App (de.json, „Evaluation“).
export function kachel(icon: string, titel: string, unter: string, premium = false): string {
  const b = premium
    ? `<span style="margin-left:${P(8)};padding:${P(3)} ${P(8)};border-radius:${P(6)};background:linear-gradient(180deg,#F3CB62,#DFA733);color:#3A2C0E;font-size:${P(11)};font-weight:800;letter-spacing:.08em;vertical-align:middle">PREMIUM</span>`
    : '';
  return `<div style="display:flex;align-items:center;gap:${P(14)};height:${P(72)};padding:0 ${P(16)};border-radius:${P(18)};background:#2A85CD;box-sizing:border-box">
<span style="flex:none;width:${P(44)};height:${P(44)};border-radius:${P(12)};background:#1E73BE;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#DCE9F5;font-weight:800;line-height:1">${icon}</span>
<span style="display:flex;flex-direction:column;min-width:0;flex:1"><b style="font-size:${P(17)};line-height:${P(22)};font-weight:800;color:#FFFFFF;white-space:nowrap">${titel}${b}</b><span style="font-size:${P(14)};line-height:${P(19)};color:#C3DDF4;white-space:nowrap">${unter}</span></span>
<svg viewBox="0 0 24 24" style="flex:none;width:${P(18)};height:${P(18)}" fill="none" stroke="#C3DDF4" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>
</div>`;
}
export const pdf = `<svg viewBox="0 0 24 24" style="width:${P(24)};height:${P(24)}" fill="none" stroke="#DCE9F5" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"></path><path d="M14 3v4h4"></path><rect x="3" y="11" width="11" height="6" rx="1.2" fill="#DCE9F5" stroke="none"></rect></svg>`;
export const rueckIcon = `<span style="display:flex;gap:${P(2)};margin-bottom:${P(4)}"><span style="width:${P(6)};height:${P(2.5)};border-radius:${P(2)};background:#C3DDF4"></span><span style="width:${P(6)};height:${P(2.5)};border-radius:${P(2)};background:#C3DDF4"></span><span style="width:${P(6)};height:${P(2.5)};border-radius:${P(2)};background:rgba(195,221,244,0.4)"></span></span><span style="width:0;height:0;border-left:${P(12)} solid #C3DDF4;border-top:${P(7)} solid transparent;border-bottom:${P(7)} solid transparent;margin-left:${P(3)}"></span>`;
const monIcon = `<span style="font-size:${P(16)}">10</span><span style="font-size:${P(10)};margin-top:${P(2)}">/26</span>`;
export const abschnitt = (txt: string, oben: number) =>
  `<p style="position:absolute;top:${P(oben)};left:${P(20)};margin:0;font-size:${P(13)};font-weight:800;letter-spacing:.1em;color:#C3DDF4">${txt}</p>`;
export const liste = (oben: number, inhalt: string) =>
  `<div style="position:absolute;top:${P(oben)};left:${P(20)};right:${P(20)};display:flex;flex-direction:column;gap:${P(10)}">${inhalt}</div>`;

export const auswertung = telefon(
  blue,
  `<div style="position:absolute;top:${P(75)};left:${P(18)};width:${P(48)};height:${P(48)};border-radius:${P(14)};background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:${P(22)};height:${P(22)}" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></div>
<div style="position:absolute;top:${P(70)};left:0;right:0;text-align:center"><p style="margin:0;font-size:${P(17)};line-height:${P(22)};color:#C3DDF4">Auswertung</p><p style="margin:${P(4)} 0 0;font-size:${P(23)};line-height:${P(30)};font-weight:800;color:#FFFFFF">Oktober 2026</p></div>
${abschnitt('MONAT', 155)}
${liste(181, kachel(monIcon, 'Monatsbilanz', '+ 1.360,00 €') + kachel(rueckIcon, 'Rückblick', 'Dein Oktober in ein paar Seiten') + kachel(pdf, 'Export', 'Als PDF, Excel oder CSV', true))}
${abschnitt('JAHR', 445)}
${liste(471, kachel(`<span style="font-size:${P(13)}">2026</span>`, 'Jahresbilanz 2026', '+ 9.870,00 €') + kachel(pdf, 'Export', 'Als PDF, Excel oder CSV', true))}`,
  'Auswertung Oktober 2026 mit der Kachel Rückblick: Dein Oktober in ein paar Seiten',
);
