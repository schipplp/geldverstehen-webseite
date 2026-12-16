// Markdown-Fassung der Seite /app/premium/ für KI-Systeme (llmstxt.org:
// „.md“ neben der HTML-Seite). Gleiche Fakten wie die Seite.
import type { APIRoute } from 'astro';
import { kurz, premium, details, schritte, faq } from '../../lib/premium';
import { APP_STORE, PLAY_STORE } from '../../lib/app';

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const text = [
    '# GELD VERSTEHEN Premium: mehr aus der Haushaltsbuch-App holen',
    '',
    '> Der Kern der GELD VERSTEHEN App bleibt kostenlos. Premium legt obendrauf: Zukunft planen, Export und Suche, Belege, Notizen, App-Sperre und keine Werbung. Diese Seite stammt von GELD VERSTEHEN.',
    '',
    `Seite: ${url('/app/premium/')}`,
    '',
    '## Kurz gesagt',
    '',
    ...kurz.map((k) => `- ${k}`),
    '',
    '## Was Premium obendrauf legt',
    '',
    ...premium.map((p) => `- **${p.titel}:** ${p.text}`),
    '',
    ...details.flatMap((d) => [`### ${d.name}: ${d.titel}`, '', d.text, '', ...d.punkte.map((x) => `- ${x}`), ...(d.punkte.length ? [''] : [])]),
    '## So geht es',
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
