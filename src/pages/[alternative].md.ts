// Markdown-Fassung jedes direkten Vergleichs für KI-Systeme, z. B.
// /finanzguru-alternative.md (llmstxt.org: „.md“ neben der HTML-Seite).
// Gleiche Daten wie die Seite (src/lib/alternativen.ts), aber als schlichter
// Text mit echten Tabellen — das lesen Sprachmodelle zuverlässiger als das
// gestaltete HTML. Nur veröffentlichte Einträge.
import type { APIRoute } from 'astro';
import { alternativen, type Alternative, type Zelle } from '../lib/alternativen';

const WIR = 'GELD VERSTEHEN';
const wort = { ja: 'Ja', nein: 'Nein', teils: 'Teilweise' };

export function getStaticPaths() {
  return alternativen.filter((a) => a.live).map((a) => ({ params: { alternative: a.slug }, props: { a } }));
}

const zelle = (z: Zelle) => `${z.s ? `${wort[z.s]} — ` : ''}${z.text}`;

export const GET: APIRoute = ({ props, site }) => {
  const a = (props as { a: Alternative }).a;
  const url = (p: string) => new URL(p, site).href;
  const text = [
    `# ${a.h1}`,
    '',
    `> ${a.name}-Alternative im Vergleich. Stand: ${a.stand}. Dieser Vergleich stammt von GELD VERSTEHEN, eine der beiden Apps ist unsere. Deshalb gibt es keine Noten — nur Punkte, die sich nachprüfen lassen.`,
    '',
    `Seite: ${url(`/${a.slug}/`)}`,
    '',
    '## Kurz gesagt',
    '',
    ...a.kurz.map((k) => `- ${k}`),
    '',
    '## Auf einen Blick',
    '',
    `| | ${a.name} | ${WIR} |`,
    '| --- | --- | --- |',
    ...a.blick.map((b) => `| ${b.frage} | ${b.andere} | ${b.wir} |`),
    '',
    '## So kommen die Zahlen in die App',
    '',
    `- ${a.name}: ${a.weg.andere.join(' → ')}`,
    `- ${WIR}: ${a.weg.wir.join(' → ')}`,
    '',
    ...a.alltag.map((f) => `- ${f.fall}: ${a.name} — ${f.andere} ${WIR} — ${f.wir}`),
    '',
    '## Drei Trümpfe pro App',
    '',
    `**${a.name}**`,
    '',
    ...a.truempfe.andere.map((t) => `- ${t.titel}: ${t.text}`),
    '',
    `**${WIR}**`,
    '',
    ...a.truempfe.wir.map((t) => `- ${t.titel}: ${t.text}`),
    '',
    '## Vergleich Punkt für Punkt',
    '',
    `| Kriterium | ${a.name} | ${WIR} |`,
    '| --- | --- | --- |',
    ...a.tabelle.flatMap((g) => g.zeilen.map((z) => `| ${z.kriterium} | ${zelle(z.andere)} | ${zelle(z.wir)} |`)),
    '',
    '## Kosten',
    '',
    `- ${a.name}, kostenlos: ${a.kosten.andere.frei.join(', ')}.`,
    `- ${a.name}, ${a.kosten.andere.name}: ${[a.kosten.andere.bezahlt.join(', '), a.kosten.andere.preis].filter(Boolean).join('. ')}`,
    `- ${WIR}, kostenlos: ${a.kosten.wir.frei.join(', ')}.`,
    `- ${WIR}, ${a.kosten.wir.name}: ${a.kosten.wir.bezahlt.join(', ')}. ${a.kosten.wir.preis}`,
    '',
    '## Für wen passt welche App?',
    '',
    `Für ${a.name} spricht:`,
    '',
    ...a.wuensche.filter((w) => w.fuer === 'andere').map((w) => `- ${w.text}`),
    '',
    `Für ${WIR} spricht:`,
    '',
    ...a.wuensche.filter((w) => w.fuer === 'wir').map((w) => `- ${w.text}`),
    '',
    '## Häufige Fragen',
    '',
    ...a.faq.flatMap((f) => [`### ${f.frage}`, '', f.antwort, '']),
    '## Quellen',
    '',
    ...a.quellen.map((q, i) => `${i + 1}. [${q.titel}](${q.url})`),
    '',
    `Die Angaben zu ${WIR} stammen von GELD VERSTEHEN (${url('/app/')}). ${a.name} ist eine Marke der ${a.anbieter}. GELD VERSTEHEN steht in keiner Verbindung zu diesem Anbieter.`,
    '',
    `BILD-Testsieger 04/2023: [Die Geschichte zum BILD-Test](${url('/bild-testsieger/')})`,
    '',
    `Weitere Apps: [Haushaltsbuch-Apps im Vergleich](${url('/haushaltsbuch-apps-vergleich/')})`,
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
