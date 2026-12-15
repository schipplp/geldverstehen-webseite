// Markdown-Fassung der Onboarding-Seite /app/erste-schritte/ für KI-Systeme
// (llmstxt.org: „.md“ neben der HTML-Seite). Gleiche Aussagen wie die Seite.
import type { APIRoute } from 'astro';
import { beschreibung, fahrplan, vorab, tippsHeute, tippsAlltag, fragenAmAnfang } from '../../lib/erste-schritte';
import { eintragen } from '../../lib/eintragen';
import { schritte as erinnerungSchritte } from '../../lib/erinnerung';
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
    'Der Kontostand sagt dir nur, was heute auf dem Konto liegt. Nicht, was davon längst vergeben ist. Die GELD VERSTEHEN App rechnet anders: Einkommen minus Fixkosten minus Flexkosten. Was dann bleibt, ist dein echter Spielraum.',
    '',
    'Flexkosten ist ein Wort, das GELD VERSTEHEN erfunden hat: alles, was jeden Monat anders ausfällt und in deiner Hand liegt. Fixkosten stehen fest. Flexkosten entscheidest du – jeden Tag neu.',
    '',
    '## 1. Heute: Einkommen und Fixkosten eintragen',
    '',
    'Gehalt, Miete, Handy, Versicherung. Einmal eintragen – die App übernimmt sie jeden Monat.',
    '',
    ...tippsHeute.map((t) => `- **${t.titel}:** ${t.text}`),
    '',
    '### Heute, noch eins: die tägliche Erinnerung einschalten',
    '',
    'Am Anfang fehlt die Routine – nicht der Wille. Die tägliche Erinnerung meldet sich jeden Tag zu deiner Uhrzeit und holt dich ins Haushaltsbuch.',
    '',
    ...erinnerungSchritte.map((s, i) => `${i + 1}. **${s.titel}:** ${s.text}`),
    '',
    `Mehr: ${url('/app/taegliche-erinnerung/')}`,
    '',
    '## 2. Jeden Tag: Flexkosten eintragen',
    '',
    'Kaffee, Einkauf, Tanken – alles, was jeden Monat anders ausfällt und in deiner Hand liegt. Eine Ausgabe, vier Schritte:',
    '',
    ...eintragen.map((e, i) => `${i + 1}. **${e.titel}:** ${e.text}`),
    '',
    'Danach zeigt dir die App die Liste deiner Flexkosten – mit dem neuen Eintrag.',
    '',
    'Abkürzung direkt vom Homescreen: Drück lange aufs App-Icon und wähl „Flexkosten hinzufügen“. Du landest gleich beim Betrag.',
    '',
    '### Damit du dranbleibst',
    '',
    ...tippsAlltag.map((t) => `- **${t.titel}:** ${t.text}`),
    '',
    'Die Startseite zeigt dir, was in diesem Monat übrig bleibt. Jeden Tag aktuell, jährliche Kosten schon eingerechnet. Ein Tipp auf die Summe des Monats öffnet die Monatsbilanz.',
    '',
    '## 3. Am 1.: dein erster Monatsrückblick',
    '',
    'Am 1. des Folgemonats wartet er in der Auswertung unter „Monat“: ein paar Karten, die zeigen, was übrig blieb, was neu war und was sich verändert hat.',
    '',
    'Gib dir einen vollen Monat. Erst nach einem vollen Monat entsteht ein aussagekräftiges Bild.',
    '',
    `Mehr: ${url('/app/monatsrueckblick/')}`,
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
