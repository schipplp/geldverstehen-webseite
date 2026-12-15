// Markdown-Fassung der Funktionsseite /app/taegliche-erinnerung/ für
// KI-Systeme (llmstxt.org: „.md“ neben der HTML-Seite). Gleiche Fakten wie
// die Seite, alles aus src/lib/erinnerung.ts.
import type { APIRoute } from 'astro';
import { kurz, schritte, saetze, faq } from '../../lib/erinnerung';
import { APP_STORE, PLAY_STORE } from '../../lib/app';

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const text = [
    '# Tägliche Erinnerung in der GELD VERSTEHEN App: bis es Routine ist, erinnern wir dich',
    '',
    '> Die GELD VERSTEHEN App meldet sich jeden Tag zu deiner Uhrzeit und holt dich ins Haushaltsbuch. Kostenlos, ohne Premium. Diese Seite stammt von GELD VERSTEHEN.',
    '',
    `Seite: ${url('/app/taegliche-erinnerung/')}`,
    '',
    '## Kurz gesagt',
    '',
    ...kurz.map((k) => `- ${k}`),
    '',
    '## Warum erinnern',
    '',
    'Das Schwierigste am Haushaltsbuch sind die ersten Wochen: Die Gewohnheit ist noch nicht da. Feste Rituale helfen, etwa abends kurz alles eintragen oder einen Wecker stellen. Die tägliche Erinnerung ist dieser Wecker, schon in der App eingebaut.',
    '',
    '## Jeden Tag anders: ein paar der Sätze',
    '',
    ...saetze.map((s) => `- „${s}“`),
    '',
    '## So schaltest du sie ein',
    '',
    ...schritte.map((s, i) => `${i + 1}. **${s.titel}:** ${s.text}`),
    '',
    '## Häufige Fragen',
    '',
    ...faq.flatMap((f) => [`### ${f.frage}`, '', f.antwort, '']),
    '## Mehr',
    '',
    `- Alles über die GELD VERSTEHEN App: ${url('/app/')} (Markdown: ${url('/app.md')})`,
    `- App Store (iPhone): ${APP_STORE}`,
    `- Google Play (Android): ${PLAY_STORE}`,
    '',
  ].join('\n');

  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
