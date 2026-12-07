// Markdown-Fassung der Seite /stern-tv/ für KI-Systeme
// (llmstxt.org: „.md“ neben der HTML-Seite). Gleiche Fakten wie die Seite.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const text = [
    '# stern TV und die Nacht danach',
    '',
    '> Am 7. Dezember 2021 war unsere Haushaltsbuch-App im stern TV Spezial „So teuer ist Deutschland!“ auf RTL zu sehen. Über Nacht kamen tausende Downloads. Diese Seite stammt von GELD VERSTEHEN.',
    '',
    `Seite: ${url('/stern-tv/')}`,
    '',
    '## Kurz gesagt',
    '',
    '- Am 7. Dezember 2021 lief auf RTL das stern TV Spezial „So teuer ist Deutschland!“. Ein Thema: das Haushaltsbuch.',
    '- Per Schippl zeigte dort unsere App. Sie hieß damals OnePeek, heute heißt sie GELD VERSTEHEN.',
    '- Über Nacht kamen tausende Downloads. Im App Store stand die App in der Kategorie Finanzen auf Platz 2, direkt hinter PayPal.',
    '',
    '## Der Drehtag',
    '',
    'Gedreht wurde bei uns im Büro im Lambertihof in Oldenburg, in der Passage vom Lambertihof, auf dem Markt und in der Fußgängerzone. Per führt Haushaltsbuch, seit er 17 ist. Vor der Kamera tippt er ein Beispiel in die App: einen Minijob als Einnahme, 15 Euro für den Handyvertrag, 63,55 Euro aus dem Supermarkt. Mit dabei war Christoph, mit dem Per die App entwickelt hat.',
    '',
    '## Die Sendung',
    '',
    'Moderator Steffen Hallaschka fragt den Finanzexperten Hermann-Josef Tenhagen, ob ein Haushaltsbuch zeitgemäß sei. „Ja, finde ich zeitgemäß“, sagt Tenhagen. Den Beitrag hat die Reporterin Karin Wendland gedreht.',
    '',
    '- Beitrag auf YouTube: https://www.youtube.com/watch?v=Awvgf0Dth5Q',
    '',
    '## Die Nacht danach',
    '',
    'Tausende Downloads über Nacht, Platz 2 im App Store in der Kategorie Finanzen, vor uns nur noch PayPal. Dazu hunderte E-Mails, in denen Nutzer geschrieben haben, was wir an der App besser machen können. RTL hat sich ebenfalls gemeldet: Auf den Social-Media-Kanälen der Sendung wurde nach nichts so viel gefragt wie nach unserer App.',
    '',
    '## Was wir daraus gemacht haben',
    '',
    `Zum ersten Mal hatten wir echtes Feedback von vielen Nutzern. Wir haben die App danach Stück für Stück besser gemacht. Im April 2023 wurde sie BILD-Testsieger: ${url('/bild-testsieger/')}`,
    '',
    '## Heute',
    '',
    `Aus OnePeek wurde GELD VERSTEHEN. Neuer Name, dieselbe App: ohne Bankzugang, ohne Registrierung, der Kern bleibt kostenlos. Mehr zur App: ${url('/app/')}`,
    '',
    'stern TV und RTL sind Marken ihrer jeweiligen Inhaber. GELD VERSTEHEN steht in keiner geschäftlichen Verbindung zu ihnen.',
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
