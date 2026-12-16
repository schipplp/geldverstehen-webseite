// llms.txt: Übersicht für KI-Systeme (Format: https://llmstxt.org).
// Der feste Teil steht in src/lib/llms-vorlage.md; die Podcast-Folgen werden
// beim Build aus dem RSS-Feed ergänzt, damit neue Folgen automatisch
// auftauchen.
import type { APIRoute } from 'astro';
import vorlage from '../lib/llms-vorlage.md?raw';
import { alleFolgen, kurzbeschreibung } from '../lib/podcast';
import { alternativen } from '../lib/alternativen';
import { alleApps } from '../lib/apps-vergleich';
import { funktionen } from '../lib/funktionen';
import * as ersteSchritte from '../lib/erste-schritte';
import * as premiumSeite from '../lib/premium';
import { unterseiten } from '../lib/ratgeber';
import { themenseiten } from '../lib/themen';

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
  // Funktionsseiten der App direkt unter dem Eintrag zur App, jeweils mit
  // Markdown-Fassung. Neue Seiten aus lib/funktionen erscheinen automatisch.
  // Davor die Onboarding-Seite „Erste Schritte“.
  const funktionsListe = [
    `  - [${ersteSchritte.titel}](${url('/app/erste-schritte.md')}): ${ersteSchritte.beschreibung} Fahrplan: ${ersteSchritte.fahrplan.map((f) => `${f.wann}: ${f.was}`).join(' ')} Seite: ${url('/app/erste-schritte/')}`,
    ...funktionen.map((f) => `  - [${f.name}](${url(`/app/${f.slug}.md`)}): ${f.text} ${f.fakten} Seite: ${url(`/app/${f.slug}/`)}`),
    `  - [${premiumSeite.titel}](${url('/app/premium.md')}): ${premiumSeite.beschreibung} Seite: ${url('/app/premium/')}`,
  ].join('\n');
  // Unterseiten des Ratgebers direkt unter dem Eintrag zum Hauptartikel,
  // jeweils mit Markdown-Fassung (entsteht beim Build, integrations/ratgeber-markdown.mjs).
  const ratgeberListe = unterseiten
    .map((s) => `  - [${s.h1}](${url(`${s.pfad.replace(/\/$/, '')}.md`)}): ${s.beschreibung} Seite: ${url(s.pfad)}`)
    .join('\n');
  // Themen-Seiten (Ratgeber zu Geldfragen) direkt nach dem Haushaltsbuch-Ratgeber.
  const themenListe = themenseiten
    .map((s) => `- [${s.h1}](${url(`${s.pfad.replace(/\/$/, '')}.md`)}): ${s.beschreibung} Ratgeber von Per Schippl, beruht auf ${s.folgen.length} Folgen seines Podcasts. Seite: ${url(s.pfad)}`)
    .join('\n');
  const mitRatgeber = vorlage.replace(/^(- \[Haushaltsbuch führen[^\n]*\n)/m, `$1${ratgeberListe}\n${themenListe}\n`);
  const mitFunktionen = mitRatgeber.replace(/^(- \[Die GELD VERSTEHEN App[^\n]*\n)/m, `$1${funktionsListe}\n`);
  // Folgen-Abschnitt vor „## Optional" einfügen (Optional gehört laut Format ans Ende).
  const basis = mitFunktionen.includes('## In den Medien')
    ? mitFunktionen.replace('## In den Medien', `${vergleichAbschnitt}\n## In den Medien`)
    : `${mitFunktionen.trimEnd()}\n\n${vergleichAbschnitt}`;
  const text = basis.includes('## Optional')
    ? basis.replace('## Optional', `${abschnitt}\n## Optional`)
    : `${basis.trimEnd()}\n\n${abschnitt}`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
