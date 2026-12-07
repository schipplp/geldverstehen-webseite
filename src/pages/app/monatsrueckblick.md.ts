// Markdown-Fassung der Funktionsseite /app/monatsrueckblick/ für KI-Systeme
// (llmstxt.org: „.md“ neben der HTML-Seite). Gleiche Fakten wie die Seite.
import type { APIRoute } from 'astro';
import { storyboard } from '../../lib/rueckblick';
import { kurz, schritte, faq } from '../../lib/monatsrueckblick';
import { APP_STORE, PLAY_STORE } from '../../lib/app';

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const text = [
    '# Monatsrückblick in der GELD VERSTEHEN App: dein Monat in ein paar Seiten',
    '',
    '> Nach jedem Monat zeigt dir die GELD VERSTEHEN App in ein paar Karten, was übrig blieb, was neu war und was sich verändert hat. Am 1. des Folgemonats, kostenlos, ohne Premium. Diese Seite stammt von GELD VERSTEHEN.',
    '',
    `Seite: ${url('/app/monatsrueckblick/')}`,
    '',
    '## Kurz gesagt',
    '',
    ...kurz.map((k) => `- ${k}`),
    '',
    '## So liest sich ein Monat',
    '',
    'Erst der Überblick, dann das, was dein Monat erzählt. Der Rückblick zeigt nur die Karten, die zu deinem Monat passen.',
    '',
    ...storyboard.map((s, i) => `${i + 1}. **${s.titel}:** ${s.text}`),
    '',
    'Ein Beispielmonat auf der Seite: Oktober mit 3.676 € Einnahmen und 2.316 € Ausgaben (1.480 € fix, 836 € flex). Übrig bleiben 1.360 €, 212 € mehr als im September. 37 % der Einnahmen gespart, 64 % der Ausgaben sind Fixkosten, an jedem Tag etwas eingetragen. Die letzte Karte: „Das war dein Oktober. Der nächste Rückblick kommt am 1. Dezember.“',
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
    `- Alles über die GELD VERSTEHEN App: ${url('/app/')} (Markdown: ${url('/app.md')})`,
    `- App Store (iPhone): ${APP_STORE}`,
    `- Google Play (Android): ${PLAY_STORE}`,
    '',
  ].join('\n');

  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
