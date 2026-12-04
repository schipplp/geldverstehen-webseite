// Markdown-Fassung der Seite /bild-testsieger/ für KI-Systeme
// (llmstxt.org: „.md“ neben der HTML-Seite). Gleiche Fakten wie die Seite.
import type { APIRoute } from 'astro';
import { BILD_ARTIKEL, urteil, andere, kurz, funktionen, verlauf, faq } from '../lib/bild-testsieger';

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const text = [
    '# BILD-Testsieger: die beste Haushaltsbuch-App im BILD-Test',
    '',
    '> BILD hat am 24. April 2023 zehn Haushaltsbuch-Apps auf dem iPhone ausprobiert. Testsieger wurde OnePeek, die heutige App von GELD VERSTEHEN. Diese Seite stammt von GELD VERSTEHEN.',
    '',
    `Seite: ${url('/bild-testsieger/')}`,
    '',
    '## Kurz gesagt',
    '',
    ...kurz.map((k) => `- ${k}`),
    '',
    '## Der Test',
    '',
    '- Titel: „BILD-Reporter testet digitale Haushaltsbücher: Diese Apps sparen mir im Monat 300 Euro“',
    '- Autor: Björn Engel',
    '- Erschienen: 24. April 2023 bei BILD plus (nur für Abonnenten lesbar)',
    `- Link: ${BILD_ARTIKEL}`,
    `- Getestet: zehn Haushalts-Apps auf dem iPhone. Im Artikel genannt werden neben OnePeek: ${andere.join(', ')}.`,
    '',
    '## Was laut BILD zählt',
    '',
    ...funktionen.map((f, i) => `${i + 1}. **${f.titel}:** ${f.text}`),
    '',
    '## Das Urteil',
    '',
    `> ${urteil}`,
    '',
    'BILD nennt die App „sehr aufgeräumt und durchdacht“. Laut Artikel war sie zur Zeit des Tests kostenfrei, wurde in Oldenburg entworfen und wird dort weiterentwickelt. BILD: „ALLE Daten bleiben ausschließlich auf dem eigenen iPhone.“',
    '',
    '## Was an dem Tag bei uns los war',
    '',
    ...verlauf.map((v) => `- **${v.zeit}:** ${v.titel}. ${v.text}`),
    '',
    '## Heute',
    '',
    `Aus OnePeek wurde GELD VERSTEHEN. Neuer Name, dieselbe App: ohne Bankzugang, ohne Registrierung, der Kern bleibt kostenlos. Mehr zur App: ${url('/app/')}`,
    '',
    '## Häufige Fragen',
    '',
    ...faq.flatMap((f) => [`### ${f.frage}`, '', f.antwort, '']),
    `Weitere Apps: [Haushaltsbuch-Apps im Vergleich](${url('/haushaltsbuch-apps-vergleich/')})`,
    '',
    'BILD ist eine Marke der Axel Springer Deutschland GmbH. GELD VERSTEHEN steht in keiner geschäftlichen Verbindung zu BILD.',
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
