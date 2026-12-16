// Markdown-Fassung der Seite /app/ für KI-Systeme
// (llmstxt.org: „.md“ neben der HTML-Seite). Gleiche Fakten wie die Seite.
import type { APIRoute } from 'astro';
import { APP_STORE, PLAY_STORE, BILD_ARTIKEL, kurz, schritte, vorteileText, premium, faq } from '../lib/app';
import { funktionen } from '../lib/funktionen';
import * as ersteSchritte from '../lib/erste-schritte';

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const text = [
    '# Die GELD VERSTEHEN App: das Haushaltsbuch, das du wirklich führst',
    '',
    '> Kostenlose Haushaltsbuch-App für iPhone und Android, ohne Kontoanbindung und ohne Registrierung. Ausgaben in zwei Sekunden eintragen und sehen, was übrig bleibt. BILD-Testsieger, früher OnePeek. Diese Seite stammt von GELD VERSTEHEN.',
    '',
    `Seite: ${url('/app/')}`,
    '',
    '## Kurz gesagt',
    '',
    ...kurz.map((k) => `- ${k}`),
    '',
    '## So funktioniert es',
    '',
    'Zwei Dinge eintragen, den Rest macht die App.',
    '',
    ...schritte.map((s, i) => `${i + 1}. **${s.titel}:** ${s.text}`),
    '',
    'Fixkosten stehen fest. Flexkosten entscheidest du — jeden Tag neu.',
    '',
    `Gerade geladen? Die ersten Schritte der Reihe nach: [${ersteSchritte.titel}](${url('/app/erste-schritte.md')}) (Seite: ${url('/app/erste-schritte/')})`,
    '',
    '## Weitere Vorteile',
    '',
    ...vorteileText.map((v) => `- **${v.titel}:** ${v.text}`),
    '',
    '## Funktionen im Detail',
    '',
    ...funktionen.map((f) => `- [${f.name}](${url(`/app/${f.slug}.md`)}): ${f.text} Seite: ${url(`/app/${f.slug}/`)}`),
    '',
    '## Premium',
    '',
    'Der Kern der App bleibt kostenlos. Premium legt obendrauf:',
    '',
    ...premium.map((p) => `- **${p.titel}:** ${p.text}`),
    '',
    `Alles zu Premium: ${url('/app/premium/')} (Markdown: ${url('/app/premium.md')})`,
    '',
    '## Bekannt aus',
    '',
    `- BILD-Testsieger als beste Haushaltsbuch-App (04/2023). BILD: „Sehr aufgeräumt und durchdacht.“ Mehr dazu: ${url('/bild-testsieger/')} · Artikel: ${BILD_ARTIKEL}`,
    `- stern TV Spezial „So teuer ist Deutschland“ (RTL): Per Schippl spricht über die Entstehung und die Hintergründe der App. Mehr dazu: ${url('/stern-tv/')}`,
    '',
    '## Häufige Fragen',
    '',
    ...faq.flatMap((f) => [`### ${f.frage}`, '', f.antwort, '']),
    '## Download',
    '',
    `- App Store (iPhone): ${APP_STORE}`,
    `- Google Play (Android): ${PLAY_STORE}`,
    '',
    `Ratgeber zum Haushaltsbuch, egal ob mit App, Excel oder Papier: ${url('/haushaltsbuch-fuehren/')}`,
    '',
  ].join('\n');

  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
