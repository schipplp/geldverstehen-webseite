// Markdown-Fassung der Funktionsseite /app/monatsbilanz/ für KI-Systeme
// (llmstxt.org: „.md“ neben der HTML-Seite). Gleiche Fakten wie die Seite.
import type { APIRoute } from 'astro';
import { kurz, lesen, schritte, suche, faq } from '../../lib/monatsbilanz';
import { APP_STORE, PLAY_STORE } from '../../lib/app';
import { MONATSBILANZ } from '../../lib/ratgeber';

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const text = [
    '# Monats- und Jahresbilanz in der GELD VERSTEHEN App',
    '',
    '> Ein Tipp auf die Summe des Monats, und die GELD VERSTEHEN App zeigt deine Monats- und Jahresbilanz: jede Einnahme, jede Ausgabe und was am Ende übrig bleibt. Kostenlos, ohne Premium. Diese Seite stammt von GELD VERSTEHEN.',
    '',
    `Seite: ${url('/app/monatsbilanz/')}`,
    '',
    '## Kurz gesagt',
    '',
    ...kurz.map((k) => `- ${k}`),
    '',
    '## So liest sich die Bilanz',
    '',
    ...lesen.map((l, i) => `${i + 1}. **${l.titel}:** ${l.text}`),
    '',
    'Ein Beispielmonat auf der Seite: November mit 3.676 € Gehalt, 1.480 € Fixkosten (Miete 1.180 €, Versicherungen 160 €, Strom 95 €, Handy 45 €) und 680,30 € Flexkosten (Rewe 382,40 € in 4 Einträgen, Tanken 168 € in 2 Einträgen, Kleidung 129,90 €). Übrig bleiben 1.515,70 €.',
    '',
    '## Jahresbilanz',
    '',
    'Dasselbe Blatt für das ganze Jahr: im laufenden Jahr vom Januar bis heute, für ein vergangenes Jahr bis Dezember. Wer das Haushaltsbuch im Lauf des Jahres begonnen hat, sieht die Jahresbilanz ab dem Start.',
    '',
    '## Suche (Premium)',
    '',
    'Mit Premium findest du in der Monats- und Jahresbilanz jeden Eintrag und siehst sofort die Summe der Treffer.',
    '',
    ...suche.map((s) => `- ${s}`),
    '',
    'Ebenfalls mit Premium: die Bilanz als PDF, Excel oder CSV exportieren, mit denselben Zahlen wie in der App.',
    '',
    '## So kommst du hin',
    '',
    ...schritte.map((s, i) => `${i + 1}. **${s.titel}:** ${s.text}`),
    '',
    '## Häufige Fragen',
    '',
    ...faq.flatMap((f) => [`### ${f.frage}`, '', f.antwort, '']),
    '## Mehr',
    '',
    `- Ratgeber: ${MONATSBILANZ.h1}: ${url(MONATSBILANZ.pfad)}`,
    `- Alles über die GELD VERSTEHEN App: ${url('/app/')} (Markdown: ${url('/app.md')})`,
    `- App Store (iPhone): ${APP_STORE}`,
    `- Google Play (Android): ${PLAY_STORE}`,
    '',
  ].join('\n');

  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
