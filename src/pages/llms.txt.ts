// llms.txt: Übersicht für KI-Systeme (Format: https://llmstxt.org).
// Der feste Teil steht in src/lib/llms-vorlage.md; die Podcast-Folgen werden
// beim Build aus dem RSS-Feed ergänzt, damit neue Folgen automatisch
// auftauchen.
import type { APIRoute } from 'astro';
import vorlage from '../lib/llms-vorlage.md?raw';
import { alleFolgen, kurzbeschreibung } from '../lib/podcast';
import { alternativen } from '../lib/alternativen';
import { alleApps } from '../lib/apps-vergleich';

export const GET: APIRoute = async ({ site }) => {
  const folgen = await alleFolgen();
  const liste = folgen
    .map((f) => {
      const zusatz = f.transkript ? ' (mit Transkript)' : '';
      const text = f.transkript?.kurz.length ? f.transkript.kurz.join(' ') : kurzbeschreibung(f);
      return `- [${f.title}](${new URL(`/podcast/${f.slug}/`, site).href})${zusatz}: ${text}`;
    })
    .join('\n');
  const abschnitt = `## Podcast-Folgen\n\nAlle Folgen: ${new URL('/podcast/folgen/', site).href}\n\n${liste}\n`;
  // App-Vergleiche: Übersicht und direkte Vergleiche, jeweils mit Markdown-Fassung.
  const url = (p: string) => new URL(p, site).href;
  const vergleiche = [
    `- [Haushaltsbuch-Apps im Vergleich](${url('/haushaltsbuch-apps-vergleich.md')}): ${alleApps.length} Haushaltsbuch-Apps nach Ansatz (selbst eintragen, Bankanbindung, Budget-Methode), Registrierung, Bankzugang und Kosten. Seite: ${url('/haushaltsbuch-apps-vergleich/')}`,
    ...alternativen
      .filter((a) => a.live)
      .map((a) => `- [${a.h1}](${url(`/${a.slug}.md`)}): ${a.kurz.join(' ')} Seite: ${url(`/${a.slug}/`)}`),
  ].join('\n');
  const vergleichAbschnitt = `## App-Vergleiche\n\nVergleiche von GELD VERSTEHEN, ohne Noten und mit Quellen. Eine der Apps ist die eigene.\n\n${vergleiche}\n`;
  // Folgen-Abschnitt vor „## Optional" einfügen (Optional gehört laut Format ans Ende).
  const basis = vorlage.includes('## In den Medien')
    ? vorlage.replace('## In den Medien', `${vergleichAbschnitt}\n## In den Medien`)
    : `${vorlage.trimEnd()}\n\n${vergleichAbschnitt}`;
  const text = basis.includes('## Optional')
    ? basis.replace('## Optional', `${abschnitt}\n## Optional`)
    : `${basis.trimEnd()}\n\n${abschnitt}`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
