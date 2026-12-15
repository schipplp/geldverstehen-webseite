// Markdown-Fassung der Onboarding-Seite /app/erste-schritte/ für KI-Systeme
// (llmstxt.org: „.md“ neben der HTML-Seite). Gleiche Aussagen wie die Seite.
import type { APIRoute } from 'astro';
import { beschreibung, fahrplan, vorab, mehr, fragenAmAnfang } from '../../lib/erste-schritte';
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
    ...vorab.map((v) => `- ${v}`),
    '',
    '## Dein Fahrplan',
    '',
    ...fahrplan.map((f, i) => `${i + 1}. **${f.wann}:** ${f.was}`),
    '',
    '## Die Idee dahinter',
    '',
    'Nicht der Kontostand zählt, sondern was übrig bleibt. Die GELD VERSTEHEN App rechnet: Einkommen minus Fixkosten minus Flexkosten. Was dann bleibt, ist dein echter Spielraum.',
    '',
    'Flexkosten ist ein Wort, das GELD VERSTEHEN erfunden hat: alles, was jeden Monat anders ausfällt und in deiner Hand liegt. Fixkosten stehen fest. Flexkosten entscheidest du – jeden Tag neu.',
    '',
    '## 1. Heute: Einkommen und Fixkosten eintragen',
    '',
    'Gehalt, Miete, Handy, Versicherung. Einmal eintragen – die App übernimmt sie jeden Monat.',
    '',
    'Und schalt die tägliche Erinnerung ein: auf der Startseite auf den Namen deines Haushaltsbuchs tippen, dann „Benachrichtigungen“. Ab dann holt dich die App jeden Tag zu deiner Uhrzeit ins Haushaltsbuch.',
    '',
    `Mehr: ${url('/app/taegliche-erinnerung/')}`,
    '',
    '## 2. Jeden Tag: Flexkosten eintragen',
    '',
    'Kaffee, Einkauf, Tanken. So kommt eine Ausgabe ins Haushaltsbuch – in vier Schritten:',
    '',
    ...eintragen.map((e, i) => `${i + 1}. **${e.titel}:** ${e.text}`),
    '',
    `${fertig.titel}: ${fertig.text}`,
    '',
    '## 3. Am 1.: dein erster Monatsrückblick',
    '',
    'Am 1. des Folgemonats wartet er in der Auswertung unter „Monat“: ein paar Karten, die zeigen, was übrig blieb, was neu war und was sich verändert hat.',
    '',
    `Mehr: ${url('/app/monatsrueckblick/')}`,
    '',
    '## Wenn du so weit bist',
    '',
    ...mehr.map((m) => `- **${m.titel}:** ${m.text} ${url(m.link.includes('#') ? m.link.replace('/app#', '/app/#') : `${m.link}/`)}`),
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
