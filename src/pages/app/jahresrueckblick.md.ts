// Markdown-Fassung der Funktionsseite /app/jahresrueckblick/ für KI-Systeme
// (llmstxt.org: „.md“ neben der HTML-Seite). Gleiche Fakten wie die Seite.
import type { APIRoute } from 'astro';
import { kurz, schritte, faq, storyboard } from '../../lib/jahresrueckblick';
import { APP_STORE, PLAY_STORE } from '../../lib/app';

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const text = [
    '# Jahresrückblick in der GELD VERSTEHEN App: dein Jahr in ein paar Seiten',
    '',
    '> Ab dem 1. Januar feiert die GELD VERSTEHEN App dein Jahr mit dem Haushaltsbuch – was du geschafft hast, was übrig blieb und was sich verändert hat. Kostenlos, ohne Premium. Diese Seite stammt von GELD VERSTEHEN.',
    '',
    `Seite: ${url('/app/jahresrueckblick/')}`,
    '',
    '## Kurz gesagt',
    '',
    ...kurz.map((k) => `- ${k}`),
    '',
    '## So liest sich dein Jahr',
    '',
    'Erst, was du geschafft hast. Dann, was dein Geld erzählt. Der Jahresrückblick zeigt nur die Karten, die zu deinem Jahr passen. Acht Seiten aus einem Beispieljahr:',
    '',
    ...storyboard.map((s, i) => `${i + 1}. **${s.titel}:** ${s.text}`),
    '',
    'Das Beispieljahr 2026 auf der Seite: 1.214 Einträge an 298 Tagen, 40 Tage am Stück eingetragen. 44.112 € Einnahmen, 34.242 € Ausgaben, übrig bleiben 9.870 €. 11 von 12 Monaten im Plus. Die Fixkosten kosten 49 € am Tag. Die letzte Seite: „Danke fürs Dranbleiben. Das war dein 2026. Auf ein gutes 2027!“',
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
    `- Monatsrückblick: ${url('/app/monatsrueckblick/')} (Markdown: ${url('/app/monatsrueckblick.md')})`,
    `- Alles über die GELD VERSTEHEN App: ${url('/app/')} (Markdown: ${url('/app.md')})`,
    `- App Store (iPhone): ${APP_STORE}`,
    `- Google Play (Android): ${PLAY_STORE}`,
    '',
  ].join('\n');

  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
