// Fakten, Fragen und Karten zur Funktionsseite /app/jahresrueckblick/.
// Genutzt von der Seite, den Strukturdaten (FAQPage) und der Markdown-Fassung
// (/app/jahresrueckblick.md), damit alle drei dasselbe sagen.
//
// Quellen (swoo-digital/onepeek):
// - Store-Text zur Einführung: fastlane/release-notes/issue-939.json
// - Texte der Karten und der Kachel: src/Localization/de.json („YearReview“,
//   „Evaluation.yearReview“)
// - Verhalten: src/Containers/YearReview (cards.ts, months.ts, index.tsx),
//   src/Containers/Evaluation/index.tsx (Kachel erst, wenn das Jahr vorbei
//   ist und Einträge hat), Bilder nach src/Screens/Review/YearCardView.tsx und
//   yearVisuals.tsx, Farben nach src/Screens/Review/theme.ts.
//
// Beispieljahr 2026, in sich stimmig und passend zum Beispielmonat Oktober
// des Monatsrückblicks (src/lib/rueckblick.ts): Einnahmen 44.112 €
// (12 × 3.676 €), Ausgaben 34.242 € (fix 17.760 € = 12 × 1.480 €, flex
// 16.482 €), übrig 9.870 € (wie die Jahresbilanz in der Auswertung dort).
// Übrig je Monat: 620, 810, 740, 920, 850, 1.030, −180, 760, 1.148, 1.360,
// 1.040, 772 — elf Monate im Plus, bester Monat Oktober. 1.214 Einträge an
// 298 Tagen, längste Serie 40 Tage (28. September bis 6. November, ganzer
// Oktober wie im Monatsrückblick). Fixkosten am Tag: 17.760 € / 365 ≈ 49 €.
import { P, T, telefon, karte, kalender, saeulen, kachel, pdf, rueckIcon, abschnitt, liste } from './rueckblick';
import type { Theme } from './rueckblick';

export const titel = 'Jahresrückblick: dein Jahr in der Haushaltsbuch-App';
export const beschreibung =
  'Der Jahresrückblick der GELD VERSTEHEN App: Ab dem 1. Januar feiert die Auswertung dein Jahr mit dem Haushaltsbuch – was du geschafft hast, was übrig blieb und was sich verändert hat.';

export const kurz = [
  'Der Jahresrückblick ist eine Auswertung in der GELD VERSTEHEN App, der Haushaltsbuch-App für iPhone und Android.',
  'Ab dem 1. Januar feiert er in ein paar Seiten dein Jahr mit dem Haushaltsbuch: was du geschafft hast, was übrig blieb und was sich verändert hat. Man tippt sich durch wie durch eine Story.',
  'Er steht in der Auswertung unter „Jahr“, Kachel „Jahresrückblick“ – sobald das Jahr vorbei ist.',
  'Kostenlos, ohne Premium. Er braucht keine Kontoanbindung, nur die eigenen Einträge im Haushaltsbuch.',
];

export const schritte = [
  { titel: 'Führ dein Haushaltsbuch', text: 'Einkommen, Fixkosten, Flexkosten – Monat für Monat. Mehr braucht der Jahresrückblick nicht.' },
  { titel: 'Geh zu einem Monat des Jahres', text: 'Etwa zum Dezember. Ein Tipp auf den Monatsnamen auf der Startseite öffnet die Monatsauswahl.' },
  { titel: 'Öffne die Auswertung', text: 'Tipp auf die Summe des Monats. Unter „Jahr“ wartet die Kachel „Jahresrückblick“.' },
];

export const faq = [
  {
    frage: 'Was ist der Jahresrückblick?',
    antwort:
      'Die Auswertung deines Jahres in der GELD VERSTEHEN App. Ein paar Seiten, durch die du dich tippst wie durch eine Story. Sie feiern, was du geschafft hast, und zeigen, was übrig blieb und was sich verändert hat.',
  },
  {
    frage: 'Wann kommt der Jahresrückblick?',
    antwort: 'Am 1. Januar, für das Jahr, das gerade zu Ende ging. Dein 2026 also ab dem 1. Januar 2027.',
  },
  {
    frage: 'Wo finde ich den Jahresrückblick in der App?',
    antwort:
      'In der Auswertung eines Monats aus dem Jahr, unter „Jahr“, auf der Kachel „Jahresrückblick“. Mitteilungen von uns können dich auch direkt hinbringen.',
  },
  {
    frage: 'Was zeigt der Jahresrückblick?',
    antwort:
      'Erst, was du geschafft hast: wie viele Einträge in deinem Haushaltsbuch stehen, an wie vielen Tagen du an dein Geld gedacht hast, deine längste Serie und deine Meilensteine. Dann dein Geld: was du ausgegeben hast, was übrig blieb, wie viele Monate du im Plus warst und welcher dein bester Monat war. Danach deine Fixkosten – was dazukam, was wegfiel, was sie dich am Tag kosten – und wohin die meisten Flexkosten gingen. Zum Schluss dein Jahr in Zahlen. Es kommen nur die Karten, die zu deinem Jahr passen.',
  },
  {
    frage: 'Kostet der Jahresrückblick etwas?',
    antwort: 'Nein. Der Jahresrückblick ist kostenlos, ohne Premium.',
  },
  {
    frage: 'Was, wenn ich erst im Laufe des Jahres angefangen habe?',
    antwort:
      'Dann beginnt er mit deinem Start, und eine eigene Karte feiert dein erstes Jahr. Hast du nur wenige Monate eingetragen, wird er kürzer. Für ein Jahr ohne Einträge gibt es keinen Jahresrückblick.',
  },
  {
    frage: 'Sehen wir im gemeinsamen Haushaltsbuch denselben Rückblick?',
    antwort: 'Ja. Dasselbe Haushaltsbuch ergibt auf jedem Handy denselben Jahresrückblick.',
  },
  {
    frage: 'Was ist der Unterschied zum Monatsrückblick?',
    antwort:
      'Der Monatsrückblick kommt an jedem 1. und erzählt einen Monat. Der Jahresrückblick kommt am 1. Januar und erzählt das ganze Jahr – mit dem Blick auf alle zwölf Monate und auf das Jahr davor.',
  },
  {
    frage: 'Braucht der Jahresrückblick eine Kontoanbindung?',
    antwort:
      'Nein. Er liest nur, was du in dein Haushaltsbuch einträgst: Einkommen, Fixkosten und Flexkosten. Die GELD VERSTEHEN App kommt ganz ohne Bankzugang aus.',
  },
];

// ---------------------------------------------------------------------------
// Karten des Beispieljahres. Ein ganzer Rückblick hat hier 23 Seiten; die
// Seite zeigt acht davon, mit ihrer Stelle im Fortschrittsbalken.

const TOTAL = 23;
const { navy, blue, green, raum, plum, white, petrol } = T;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const sub = (t: Theme, txt: string, size = 14, lh = 19, top = 14) =>
  `<p style="margin:${P(top)} 0 0;font-weight:800;font-size:${P(size)};line-height:${P(lh)};color:${t.sub}">${txt}</p>`;

function cover(t: Theme): string {
  return `<div class="rb-card"><div style="flex:1;display:flex;flex-direction:column;justify-content:center;padding:${P(56)} ${P(28)} ${P(60)}">
<p style="margin:0;font-weight:800;font-size:${P(13)};line-height:${P(18)};letter-spacing:${P(1)};text-transform:uppercase;color:${t.sub}">Dein</p>
<p style="margin:${P(4)} 0 0;font-weight:800;font-size:${P(120)};line-height:${P(150)};letter-spacing:${P(-4)}">2026</p>
<p style="margin:0;font-weight:800;font-size:${P(28)};line-height:${P(36)}">ist erfasst.</p>
</div><p style="margin:0;padding-bottom:${P(62)};text-align:center;font-size:${P(13)};line-height:${P(18)};color:${t.sub}">Antippen zum Weiterlesen</p></div>`;
}

// Ein Punkt je zehn Einträge (ab 300 Einträgen, wie in der App).
function punkte(t: Theme, anzahl: number, text: string): string {
  const d = range(anzahl)
    .map(() => `<span style="width:${P(8)};height:${P(8)};border-radius:50%;background:${t.hi}"></span>`)
    .join('');
  return `<div aria-hidden="true"><div style="display:flex;flex-wrap:wrap;gap:${P(5)}">${d}</div>${sub(t, text)}</div>`;
}

// Eine Säule je Monat; ein Minus hängt unter der gemeinsamen Linie.
function monatssaeulen(t: Theme, werte: number[]): string {
  const up = Math.max(0, ...werte);
  const down = Math.max(0, ...werte.map((w) => -w));
  const scale = (220 - 22) / (up + down);
  const buchst = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const cols = werte
    .map((w, i) => {
      const farbe = w > 0 ? t.hi : t.mut;
      const oben = `<div style="height:${P(up * scale + 22)};display:flex;align-items:flex-end">${w > 0 ? `<span style="width:100%;height:${P(w * scale)};border-radius:${P(5)};background:${farbe}"></span>` : ''}</div>`;
      const unten = `<div style="height:${P(down * scale)}">${w < 0 ? `<span style="display:block;width:100%;height:${P(-w * scale)};border-radius:${P(5)};background:${farbe}"></span>` : ''}</div>`;
      return `<div style="flex:1;display:flex;flex-direction:column;align-items:stretch;text-align:center">${oben}${unten}<span style="margin-top:${P(8)};font-weight:800;font-size:${P(12)};line-height:${P(16)};color:${t.sub}">${buchst[i]}</span></div>`;
    })
    .join('');
  return `<div aria-hidden="true" style="display:flex;gap:${P(4)}">${cols}</div>`;
}

function woche(t: Theme): string {
  const tage = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']
    .map(
      (d) =>
        `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:${P(8)}"><span style="width:100%;aspect-ratio:.6;border-radius:${P(12)};background:${t.hi}"></span><span style="font-weight:800;font-size:${P(13)};line-height:${P(17)};color:${t.sub}">${d}</span></div>`,
    )
    .join('');
  return `<div aria-hidden="true" style="display:flex;gap:${P(8)}">${tage}</div>`;
}

function kacheln(t: Theme, liste: { wert: string; text: string; farbe?: string }[]): string {
  const k = liste
    .map(
      (x) =>
        `<div style="width:47%;flex-grow:1;border-radius:${P(16)};padding:${P(14)};box-sizing:border-box;background:${t.mut}"><p style="margin:0;font-weight:800;font-size:${P(26)};line-height:${P(32)};color:${x.farbe ?? t.fg};white-space:nowrap">${x.wert}</p><p style="margin:0;font-weight:800;font-size:${P(13)};line-height:${P(17)};color:${t.sub}">${x.text}</p></div>`,
    )
    .join('');
  return `<div aria-hidden="true" style="display:flex;flex-wrap:wrap;gap:${P(10)}">${k}</div>`;
}

// Konfetti der letzten Seite, als Standbild.
function konfetti(): string {
  const farben = ['#F19F00', '#8DC1EC', '#FFFFFF', '#2F8566', '#D9534F'];
  let seed = 7;
  const r = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  return range(46)
    .map((i) => {
      const x = (r() * 360 + 10).toFixed(0);
      const y = (i % 4 === 0 ? r() * 60 + 72 : r() * 420 + 330).toFixed(0);
      const w = 9 + r() * 8;
      const rot = (r() * 180).toFixed(0);
      return `<span aria-hidden="true" style="position:absolute;left:${P(+x)};top:${P(+y)};width:${P(w)};height:${P(w * 0.45)};border-radius:${P(1.5)};background:${farben[i % farben.length]};transform:rotate(${rot}deg);opacity:.9"></span>`;
    })
    .join('');
}

export const jahr = {
  cover: () => telefon(navy, cover(navy), 'Karte: Dein 2026 ist erfasst.', 0, TOTAL),
  eintraege: () =>
    telefon(
      blue,
      karte('1.214 Einträge', 'stehen 2026 in deinem Haushaltsbuch. Jeder einzelne zählt.', punkte(blue, 122, 'Jeder Punkt steht für 10 Einträge.'), 46),
      'Karte: 1.214 Einträge stehen 2026 in deinem Haushaltsbuch. Jeder einzelne zählt.',
      1,
      TOTAL,
    ),
  serie: () =>
    telefon(
      plum,
      karte(
        '40 Tage am Stück',
        'hast du jeden Tag etwas eingetragen – vom 28. September bis 6. November. Stark!',
        `<div style="display:flex;flex-direction:column;gap:${P(12)}">${sub(plum, 'Oktober 2026', 17, 22, 0)}${kalender(3, 31, plum.hi, '#FFFFFF')}</div>`,
        46,
      ),
      'Karte: 40 Tage am Stück hast du jeden Tag etwas eingetragen, vom 28. September bis 6. November. Stark!',
      4,
      TOTAL,
    ),
  bilanz: () =>
    telefon(
      green,
      karte(
        '+ 9.870 €',
        'sind 2026 übrig geblieben.',
        saeulen(
          green,
          [
            { label: 'Rein', wert: '44.112 €', hoehe: 1, farbe: green.hi },
            { label: 'Raus', wert: '34.242 €', hoehe: 34242 / 44112, farbe: green.mut },
          ],
          24,
        ),
      ),
      'Karte: 9.870 Euro sind 2026 übrig geblieben.',
      9,
      TOTAL,
    ),
  monate: () =>
    telefon(
      raum,
      karte('11 von 12 Monaten', 'warst du 2026 im Plus.', monatssaeulen(raum, [620, 810, 740, 920, 850, 1030, -180, 760, 1148, 1360, 1040, 772]), 44),
      'Karte: 11 von 12 Monaten warst du 2026 im Plus.',
      11,
      TOTAL,
    ),
  fixTag: () =>
    telefon(
      white,
      karte('49 € am Tag', 'kosten dich deine Fixkosten – noch bevor du etwas einkaufst.', woche(white), 46),
      'Karte: 49 Euro am Tag kosten dich deine Fixkosten, noch bevor du etwas einkaufst.',
      17,
      TOTAL,
    ),
  zahlen: () =>
    telefon(
      petrol,
      karte(
        'Dein 2026 in Zahlen',
        'Das hast du geschafft.',
        kacheln(petrol, [
          { wert: '1.214', text: 'Einträge' },
          { wert: '298', text: 'Tage mit Eintrag' },
          { wert: '40', text: 'Tage am Stück' },
          { wert: '+ 9.870 €', text: 'übrig geblieben', farbe: petrol.hi },
        ]),
        44,
      ),
      'Karte: Dein 2026 in Zahlen. 1.214 Einträge, 298 Tage mit Eintrag, 40 Tage am Stück, 9.870 Euro übrig geblieben.',
      21,
      TOTAL,
    ),
  letzte: () =>
    telefon(
      navy,
      konfetti() + karte('Danke fürs Dranbleiben.', 'Das war dein 2026. Auf ein gutes 2027!', '', 48),
      'Karte: Danke fürs Dranbleiben. Das war dein 2026. Auf ein gutes 2027!',
      22,
      TOTAL,
    ),
};

// Storyboard: acht Seiten des Beispieljahres in ihrer Reihenfolge.
export const storyboard = [
  { titel: 'Cover', text: 'Dein Jahr ist erfasst.', html: jahr.cover() },
  { titel: 'Geschafft', text: 'Was du geschafft hast, Eintrag für Eintrag.', html: jahr.eintraege() },
  { titel: 'Erfolge', text: 'Was gut lief, bekommt eine Karte.', html: jahr.serie() },
  { titel: 'Bilanz', text: 'Was am Ende übrig blieb.', html: jahr.bilanz() },
  { titel: 'Monate', text: 'Wie dein Jahr verlief, Monat für Monat.', html: jahr.monate() },
  { titel: 'Beobachtungen', text: 'Was dir sonst nicht auffällt.', html: jahr.fixTag() },
  { titel: 'In Zahlen', text: 'Dein Jahr auf einer Seite.', html: jahr.zahlen() },
  { titel: 'Letzte Seite', text: 'Danke fürs Dranbleiben.', html: jahr.letzte() },
];

// Auswertung Dezember 2026, angesehen ab dem 1. Januar 2027: unter „Jahr“
// steht die Kachel „Jahresrückblick“ zwischen Jahresbilanz und Export.
const monIcon = `<span style="font-size:${P(16)}">12</span><span style="font-size:${P(10)};margin-top:${P(2)}">/26</span>`;
const markiert = (html: string) => `<div style="border-radius:${P(18)};box-shadow:0 0 0 ${P(3)} #FFD000">${html}</div>`;

export const auswertungJahr = telefon(
  blue,
  `<div style="position:absolute;top:${P(75)};left:${P(18)};width:${P(48)};height:${P(48)};border-radius:${P(14)};background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:${P(22)};height:${P(22)}" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></div>
<div style="position:absolute;top:${P(70)};left:0;right:0;text-align:center"><p style="margin:0;font-size:${P(17)};line-height:${P(22)};color:#C3DDF4">Auswertung</p><p style="margin:${P(4)} 0 0;font-size:${P(23)};line-height:${P(30)};font-weight:800;color:#FFFFFF">Dezember 2026</p></div>
${abschnitt('MONAT', 155)}
${liste(181, kachel(monIcon, 'Monatsbilanz', '+ 772,00 €') + kachel(rueckIcon, 'Rückblick', 'Dein Dezember in ein paar Seiten') + kachel(pdf, 'Export', 'Als PDF, Excel oder CSV', true))}
${abschnitt('JAHR', 445)}
${liste(471, kachel(`<span style="font-size:${P(13)}">2026</span>`, 'Jahresbilanz 2026', '+ 9.870,00 €') + markiert(kachel(rueckIcon, 'Jahresrückblick', 'Dein 2026 in ein paar Seiten')) + kachel(pdf, 'Export', 'Als PDF, Excel oder CSV', true))}`,
  'Auswertung Dezember 2026 mit der Kachel Jahresrückblick: Dein 2026 in ein paar Seiten',
);
