// Markdown-Fassung der Seite /buch/ für KI-Systeme
// (llmstxt.org: „.md“ neben der HTML-Seite). Texte kommen aus lib/buch.ts,
// derselben Quelle wie die Seite; Fließtexte wörtlich von der Seite.
import type { APIRoute } from 'astro';
import {
  BUCH_TITEL, BUCH_BESCHREIBUNG, ISBN_TASCHENBUCH, ERSCHIENEN, WIKIDATA_BUCH,
  amazonTaschenbuch, amazonKindle, fehler, lernen, fuerDich, nichtFuer,
} from '../lib/buch';
import { FIXKOSTEN, FLEXKOSTEN, MONATSBILANZ, HAPPY_BALANCE } from '../lib/ratgeber';

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const md = (p: string) => url(`${p.replace(/\/$/, '')}.md`);
  const [j, m, t] = ERSCHIENEN.split('-');
  const monate = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const reinlesen = [
    { seite: FIXKOSTEN, kapitel: 'Kapitel 5' },
    { seite: FLEXKOSTEN, kapitel: 'Kapitel 5' },
    { seite: MONATSBILANZ, kapitel: 'Kapitel 5 und 6' },
    { seite: HAPPY_BALANCE, kapitel: 'Kapitel 7' },
  ];
  const text = [
    `# ${BUCH_TITEL}`,
    '',
    `> ${BUCH_BESCHREIBUNG}`,
    '',
    `Seite: ${url('/buch/')}`,
    '',
    '## Steckbrief',
    '',
    `- Titel: ${BUCH_TITEL}`,
    `- Autor: Per Schippl, Finanzcoach (${url('/ueber/')})`,
    `- Ausgabe: komplett überarbeitete Neuauflage, erschienen am ${Number(t)}. ${monate[Number(m) - 1]} ${j}. Die erste Fassung erschien 2017 als digitales Handbuch.`,
    `- Taschenbuch: ${amazonTaschenbuch} (ISBN ${ISBN_TASCHENBUCH})`,
    `- Kindle-Ausgabe: ${amazonKindle}`,
    `- Wikidata: ${WIKIDATA_BUCH}`,
    '',
    '## Worum es geht',
    '',
    'Du verdienst eigentlich ganz gut – aber am Ende des Monats fragst du dich trotzdem: Wo ist das Geld geblieben?',
    '',
    'Dieses Buch ist kein Ratgeber voller Verbote und erhobener Zeigefinger. Es geht nicht um Verzicht, nicht um Geiz und nicht darum, alles dem Kontostand unterzuordnen. Stattdessen bekommst du ein konkretes System, das sich in deinen Alltag integrieren lässt – so einfach, dass du am Ende fast nichts tun musst, um Ordnung zu halten.',
    '',
    '## Die drei häufigsten Fehler im Umgang mit Geld',
    '',
    ...fehler.flatMap((f, i) => [`${i + 1}. **${f.titel}:** ${f.text}`]),
    '',
    '## Was du lernst',
    '',
    ...lernen.map((l) => `- ${l}`),
    '',
    'Das System funktioniert für kleine Budgets genauso wie für große, für Singles genauso wie für Familien.',
    '',
    '## Für wen ist das Buch?',
    '',
    'Das Buch ist für dich genau richtig, wenn …',
    '',
    ...fuerDich.map((l) => `- ${l}`),
    '',
    'Bitte nicht kaufen, wenn …',
    '',
    ...nichtFuer.map((l) => `- ${l}`),
    '',
    '## Zum Reinlesen',
    '',
    'Aus den Kapiteln 5 bis 7 sind Ratgeber-Seiten entstanden, die du kostenlos lesen kannst:',
    '',
    ...reinlesen.map((r) => `- [${r.seite.name}](${md(r.seite.pfad)}) · ${r.kapitel}`),
    '',
    '## Über den Autor',
    '',
    'Per Schippl ist Finanzcoach. Er hilft Menschen, Struktur und Ordnung in ihre Finanzen zu bringen – besonders denen, die eigentlich gut verdienen und trotzdem das Gefühl haben, dass am Monatsende nichts übrig bleibt.',
    '',
    `Zu finden ist er im Podcast GELD VERSTEHEN (${url('/podcast/')}) und in der App (${url('/app/')}), mit der sich die Monatsbilanz aus diesem Buch führen lässt.`,
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
