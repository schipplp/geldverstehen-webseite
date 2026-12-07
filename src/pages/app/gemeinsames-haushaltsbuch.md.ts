// Markdown-Fassung der Funktionsseite /app/gemeinsames-haushaltsbuch/ für
// KI-Systeme (llmstxt.org: „.md“ neben der HTML-Seite). Gleiche Fakten wie
// die Seite (src/lib/gemeinsam.ts).
import type { APIRoute } from 'astro';
import { kurz, schritte, zusammen, buecher, faq, stimmen } from '../../lib/gemeinsam';
import { APP_STORE, PLAY_STORE } from '../../lib/app';

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const text = [
    '# Gemeinsames Haushaltsbuch in der GELD VERSTEHEN App',
    '',
    '> Ein Haushaltsbuch für zwei Handys: In der GELD VERSTEHEN App teilst du ein Buch per QR-Code mit Partner oder Familie und führst so viele Haushaltsbücher, wie du brauchst. Kostenlos, ohne Premium und ohne Registrierung, auch zwischen iPhone und Android. Diese Seite stammt von GELD VERSTEHEN.',
    '',
    `Seite: ${url('/app/gemeinsames-haushaltsbuch/')}`,
    '',
    '## Kurz gesagt',
    '',
    ...kurz.map((k) => `- ${k}`),
    '',
    '## So teilt ihr ein Buch',
    '',
    ...schritte.map((s, i) => `${i + 1}. **${s.titel}:** ${s.text}`),
    '',
    'Der QR-Code gilt nur wenige Minuten. Zum Scannen braucht das zweite Handy eine Internetverbindung.',
    '',
    '## Ein Buch, zwei Handys',
    '',
    ...zusammen.map((z) => `- ${z}`),
    '',
    '## Mehrere Haushaltsbücher',
    '',
    ...buecher.map((b) => `- ${b}`),
    '',
    '## Was Paare und Familien schreiben',
    '',
    'Wörtlich aus Bewertungen im App Store und bei Google Play (5 Sterne):',
    '',
    ...stimmen.map((st) => `> „${st.vor ?? ''}${st.kern}${st.nach ?? ''}“ (${st.store}, ${st.jahr})\n`),
    '## Häufige Fragen',
    '',
    ...faq.flatMap((f) => [`### ${f.frage}`, '', f.antwort, '']),
    '## Mehr',
    '',
    `- Podcast: Gemeinsame Finanzen: 6 Tipps für Paare und Familien: ${url('/podcast/gemeinsame-finanzen-6-tipps-fuer-paare-und-familien/')}`,
    `- Podcast: Gemeinsames Konto oder getrennte Kassen?: ${url('/podcast/gemeinsames-konto-oder-getrennte-kassen-eine-klare-antwort/')}`,
    `- Alles über die GELD VERSTEHEN App: ${url('/app/')} (Markdown: ${url('/app.md')})`,
    `- App Store (iPhone): ${APP_STORE}`,
    `- Google Play (Android): ${PLAY_STORE}`,
    '',
  ].join('\n');

  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
