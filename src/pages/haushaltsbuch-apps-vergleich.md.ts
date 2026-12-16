// Markdown-Fassung der Übersicht für KI-Systeme
// (/haushaltsbuch-apps-vergleich.md). Gleiche Daten wie die Seite
// (src/lib/apps-vergleich.ts), aber als schlichter Text mit echten Tabellen.
import type { APIRoute } from 'astro';
import { STAND, alleApps, gruppen, wort, faq, quellen, kurz, situationen, lagenVon, type Feld } from '../lib/apps-vergleich';
import { alternativen } from '../lib/alternativen';

const feld = (f: Feld) => `${wort[f.s]}${f.t ? ` — ${f.t}` : ''}`;

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const direkte = alternativen.filter((a) => a.live);
  const text = [
    '# Haushaltsbuch-Apps im Vergleich',
    '',
    `> ${alleApps.length} Haushaltsbuch-Apps im Vergleich. Stand: ${STAND}. Dieser Vergleich stammt von GELD VERSTEHEN. Eine der Apps ist unsere eigene (GELD VERSTEHEN). Deshalb vergeben wir keine Noten und vergleichen nur, was sich nachprüfen lässt.`,
    '',
    `Seite: ${url('/haushaltsbuch-apps-vergleich/')}`,
    '',
    '## Kurz gesagt',
    '',
    ...kurz.map((k) => `- ${k}`),
    '',
    '## Welche App passt zu wem?',
    '',
    ...situationen.flatMap((s) => {
      const apps = alleApps.filter((a) => lagenVon(a).includes(s.id)).map((a) => a.name);
      return [`### ${s.titel}`, '', s.text, '', `Passende Apps: ${apps.join(', ')}`, ''];
    }),
    '## Die drei Arten von Haushaltsbuch-Apps',
    '',
    ...gruppen.flatMap((g) => [
      `### ${g.name}`,
      '',
      `${g.kurz} ${g.text}`,
      '',
      `- Ablauf: ${g.weg.join(' → ')}`,
      `- Dafür spricht: ${g.plus.join('; ')}`,
      `- Dagegen spricht: ${g.minus.join('; ')}`,
      '',
    ]),
    ...gruppen.flatMap((g) => [
      `## ${g.name}: ${g.apps.length} Apps`,
      '',
      '| App | Ohne Registrierung | Ohne Bankzugang | Kostenlos nutzbar | Vollversion | Passt, wenn … |',
      '| --- | --- | --- | --- | --- | --- |',
      ...g.apps.map(
        (a) => `| ${a.name}${a.wir ? ' (unsere App)' : ''} | ${feld(a.registrierung)} | ${feld(a.bank)} | ${feld(a.kostenlos)} | ${a.preis} | ${a.passt} |`,
      ),
      '',
    ]),
    '„Teilweise“ heißt: Es gibt eine spürbare Einschränkung. „Keine Angabe“ heißt: Dazu haben wir keine belastbare Angabe gefunden. Preise und Funktionen können sich ändern.',
    '',
    ...(direkte.length
      ? ['## Direkte Vergleiche', '', ...direkte.map((d) => `- [${d.h1}](${url(`/${d.slug}/`)}) ([Markdown](${url(`/${d.slug}.md`)}))`), '']
      : []),
    `Unsere App wurde BILD-Testsieger (04/2023): [Die Geschichte zum BILD-Test](${url('/bild-testsieger/')})`,
    '',
    '## Häufige Fragen',
    '',
    ...faq.flatMap((f) => [`### ${f.frage}`, '', f.antwort, '']),
    '## Quellen',
    '',
    ...quellen.map((q) => `- [${q.titel}](${q.url})`),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
