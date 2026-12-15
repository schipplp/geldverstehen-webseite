// Markdown-Fassung der Onboarding-Seite /app/erste-schritte/ für KI-Systeme
// (llmstxt.org: „.md“ neben der HTML-Seite). Gleiche Aussagen wie die Seite.
import type { APIRoute } from 'astro';
import { beschreibung, fahrplan, fragenAmAnfang } from '../../lib/erste-schritte';
import { eintragen, fertig } from '../../lib/eintragen';
import { APP_STORE, PLAY_STORE, faq } from '../../lib/app';

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const fragen = fragenAmAnfang.map((f) => faq.find((x) => x.frage === f)).filter((x) => x !== undefined);
  const text = [
    '# Erste Schritte mit der GELD VERSTEHEN App',
    '',
    `> ${beschreibung} Diese Seite stammt von GELD VERSTEHEN.`,
    '',
    `Seite: ${url('/app/erste-schritte/')}`,
    '',
    '## Der Reihe nach',
    '',
    ...fahrplan.map((f, i) => `${i + 1}. **${f.wann}:** ${f.was}`),
    '',
    '## Die Idee dahinter',
    '',
    'Nicht der Kontostand zählt, sondern was übrig bleibt. Die GELD VERSTEHEN App rechnet: Einkommen minus Fixkosten minus Flexkosten. Was dann bleibt, ist dein echter Spielraum.',
    '',
    '## 1. Heute: Einkommen und Fixkosten eintragen',
    '',
    'Gehalt, Miete, Handy, Versicherung. Einmal eintragen – die App übernimmt sie jeden Monat.',
    '',
    '## 2. Jeden Tag: Flexkosten eintragen',
    '',
    'Flexkosten ist ein Wort, das GELD VERSTEHEN erfunden hat: alles, was jeden Monat anders ausfällt und in deiner Hand liegt. Fixkosten stehen fest. Flexkosten entscheidest du – jeden Tag neu.',
    '',
    'Kaffee, Einkauf, Tanken. So kommt eine Ausgabe ins Haushaltsbuch – in vier Schritten:',
    '',
    ...eintragen.map((e, i) => `${i + 1}. **${e.titel}:** ${e.text}`),
    '',
    `${fertig.titel}: ${fertig.text}`,
    '',
    '## 3. Am Monatsende: deine Monatsbilanz',
    '',
    'Tipp auf der Startseite auf die Summe des Monats. Unter „Monat“ steht deine Monatsbilanz: jede Einnahme, jede Ausgabe – und unten, was übrig bleibt.',
    '',
    `Mehr: ${url('/app/monatsbilanz/')}`,
    '',
    '## Fragen am Anfang',
    '',
    ...fragen.flatMap((f) => [`### ${f.frage}`, '', f.antwort, '']),
    '## Mehr',
    '',
    `- Alles über die GELD VERSTEHEN App: ${url('/app/')} (Markdown: ${url('/app.md')})`,
    `- App Store (iPhone): ${APP_STORE}`,
    `- Google Play (Android): ${PLAY_STORE}`,
    '',
  ].join('\n');

  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
