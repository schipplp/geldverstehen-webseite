// Astro-Integration: Nach dem Build entstehen aus den fertigen Ratgeber-Seiten
// Markdown-Fassungen für KI-Systeme (llmstxt.org: „.md“ neben der HTML-Seite),
// z. B. /haushaltsbuch-fuehren.md und /haushaltsbuch-fuehren/fixkosten.md.
// Grundlage ist der gerenderte Artikel selbst, damit Seite und Markdown nie
// auseinanderlaufen. Danach wird /llms-full.txt aus allen Markdown-Fassungen
// der Website zusammengesetzt.
import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { parse, ELEMENT_NODE, TEXT_NODE } from 'ultrahtml';

const SITE = 'https://geldverstehen.de';

const RATGEBER = [
  'haushaltsbuch-fuehren',
  'haushaltsbuch-fuehren/fixkosten',
  'haushaltsbuch-fuehren/flexkosten',
  'haushaltsbuch-fuehren/monatsbilanz',
  'haushaltsbuch-fuehren/happy-balance-analyse',
  'haushaltsbuch-vorlage',
  'geldprobleme',
  'finanzen-in-der-partnerschaft',
  'finanzen-im-ueberblick',
  'wie-viel-geld-sparen',
  'ruecklagen-bilden',
  'spontankaeufe-vermeiden',
  'keine-lust-auf-finanzen',
  'geldfresser-finden',
  'budget-planen',
  'umgang-mit-geld-lernen',
  'finanzen-in-den-griff-bekommen', 'finanzielle-ziele-erreichen', 'schwankendes-einkommen',
];

// Elemente, die im Markdown nichts zu suchen haben
const WEG = new Set(['script', 'style', 'form', 'button', 'svg', 'input', 'select', 'noscript', 'img', 'template']);

const klassen = (n) => (n.attributes?.class ?? '').split(/\s+/);
const hat = (n, k) => klassen(n).includes(k);
const entities = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
const absolut = (href) => (href.startsWith('/') ? SITE + href : href);
const kompakt = (s) => s.replace(/\s+/g, ' ').trim();

function finde(n, test) {
  if (n.type === ELEMENT_NODE && test(n)) return n;
  for (const k of n.children ?? []) {
    const f = finde(k, test);
    if (f) return f;
  }
  return null;
}
function alle(n, test, aus = []) {
  if (n.type === ELEMENT_NODE && test(n)) aus.push(n);
  for (const k of n.children ?? []) alle(k, test, aus);
  return aus;
}

// Text einer Zeile: Inline-Elemente als Markdown, ohne versteckte Teile
function inline(n) {
  if (n.type === TEXT_NODE) return entities(n.value);
  if (n.type !== ELEMENT_NODE) return (n.children ?? []).map(inline).join('');
  if (WEG.has(n.name) || n.attributes?.['aria-hidden'] === 'true') return '';
  const innen = (n.children ?? []).map(inline).join('');
  switch (n.name) {
    case 'strong':
    case 'b':
      return innen.trim() ? `**${innen.trim()}**` : '';
    case 'em':
    case 'i':
      return innen.trim() ? `*${innen.trim()}*` : '';
    case 'a': {
      const href = n.attributes?.href;
      return href ? `[${kompakt(innen)}](${absolut(href)})` : innen;
    }
    case 'br':
      return ' ';
    default:
      return innen;
  }
}
const zeile = (n) => kompakt(inline(n));

// Grafiken: Beschreibung (aria-label), die sichtbaren Werte und die Unterschrift
function grafik(n) {
  const unterschrift = finde(n, (k) => k.name === 'figcaption');
  const fazit = unterschrift ? zeile(unterschrift) : '';
  if (hat(n, 'mr')) {
    const titel = finde(n, (k) => hat(k, 'mr-titel'));
    const posten = alle(n, (k) => hat(k, 'mr-name')).map(zeile);
    return `> **Rechner auf der Seite: ${titel ? zeile(titel) : ''}.** Für jede Zeile Betrag und Rhythmus (Woche, Monat, Quartal, Halbjahr, Jahr) eintragen, der Rechner zeigt den Betrag pro Monat und die Summe. Zeilen: ${posten.join(', ')}. ${fazit}`.trim();
  }
  if (hat(n, 'hs')) {
    const ausgaben = alle(n, (k) => k.name === 'legend').map(zeile);
    return `> **Übung auf der Seite: Sortier selbst.** Diese Ausgaben jeweils einer der vier Gruppen zuordnen: ${ausgaben.join(', ')}. ${fazit}`.trim();
  }
  const zeilen = [];
  const label = n.attributes?.['aria-label'];
  zeilen.push(`**Grafik:** ${label ? kompakt(entities(label)) : ''}`.trim());
  if (!label) {
    // Ohne Beschreibung: die Werte der Grafik als Liste
    const sammle = (k) => {
      if (k.type !== ELEMENT_NODE || WEG.has(k.name) || k.attributes?.['aria-hidden'] === 'true') return;
      if (k.name === 'figcaption') return;
      if (k.name === 'li') {
        const t = zeile(k);
        if (t) zeilen.push(`- ${t}`);
        return;
      }
      if (k.name === 'p') {
        const t = zeile(k);
        if (t) zeilen.push(t);
        return;
      }
      for (const c of k.children ?? []) sammle(c);
    };
    for (const c of n.children ?? []) sammle(c);
  }
  if (fazit) zeilen.push('', `*${fazit}*`);
  return zeilen.map((z) => (z ? `> ${z}` : '>')).join('\n');
}

function liste(n, tiefe = 0) {
  const geordnet = n.name === 'ol';
  let nr = 0;
  const aus = [];
  for (const li of n.children ?? []) {
    if (li.type !== ELEMENT_NODE || li.name !== 'li') continue;
    nr += 1;
    const unter = (li.children ?? []).filter((k) => k.type === ELEMENT_NODE && (k.name === 'ul' || k.name === 'ol'));
    const text = kompakt((li.children ?? []).filter((k) => !unter.includes(k)).map(inline).join(''));
    aus.push(`${'   '.repeat(tiefe)}${geordnet ? `${nr}.` : '-'} ${text}`);
    for (const u of unter) aus.push(liste(u, tiefe + 1));
  }
  return aus.join('\n');
}

// Blöcke des Artikels
function bloecke(n, aus, pfad) {
  for (const k of n.children ?? []) {
    if (k.type === TEXT_NODE) {
      const t = kompakt(entities(k.value));
      if (t) aus.push(t);
      continue;
    }
    if (k.type !== ELEMENT_NODE || WEG.has(k.name)) continue;
    if (hat(k, 'gv-toc') || hat(k, 'gv-article-cta') || hat(k, 'gv-article-author')) continue;
    switch (k.name) {
      case 'h2':
        aus.push(`## ${zeile(k)}`);
        break;
      case 'h3':
        aus.push(`### ${zeile(k)}`);
        break;
      case 'p':
        if (zeile(k)) aus.push(zeile(k));
        break;
      case 'ul':
      case 'ol':
        aus.push(liste(k));
        break;
      case 'a':
        aus.push(zeile({ type: ELEMENT_NODE, name: 'span', attributes: {}, children: [k] }));
        break;
      case 'dl': {
        const punkte = [];
        for (const c of alle(k, (e) => e.name === 'dt')) {
          const dd = k.children && alle(k, (e) => e.name === 'dd')[alle(k, (e) => e.name === 'dt').indexOf(c)];
          punkte.push(`- **${zeile(c)}:** ${dd ? zeile(dd) : ''}`);
        }
        aus.push(punkte.join('\n'));
        break;
      }
      case 'blockquote':
        aus.push(`> ${zeile(k)}`);
        break;
      case 'figure':
        aus.push(grafik(k));
        break;
      case 'details': {
        const frage = finde(k, (c) => c.name === 'summary');
        const antwort = finde(k, (c) => hat(c, 'gv-faq-body'));
        aus.push(`### ${frage ? zeile(frage) : ''}`);
        if (antwort) bloecke(antwort, aus, pfad);
        break;
      }
      case 'aside': {
        if (hat(k, 'gv-kurz')) {
          const punkte = finde(k, (c) => c.name === 'ul' || c.name === 'ol');
          aus.push(`**Kurz gesagt:**\n\n${punkte ? liste(punkte) : ''}`);
        } else if (hat(k, 'md')) {
          const link = finde(k, (c) => c.name === 'a');
          const text = finde(k, (c) => hat(c, 'md-text'));
          aus.push(`> **Mehr dazu:** ${link ? zeile(link) : ''}${text ? ` – ${zeile(text)}` : ''}`);
        } else if (hat(k, 'ra-buch')) {
          const absatz = alle(k, (c) => c.name === 'p' && !hat(c, 'ra-buch-kopf'));
          aus.push(`> **Aus dem Buch:** ${absatz.map(zeile).join(' ')}`);
        } else {
          bloecke(k, aus, pfad);
        }
        break;
      }
      case 'nav':
        if (hat(k, 'ru')) {
          const kopf = finde(k, (c) => c.name === 'h2');
          aus.push(`## ${kopf ? zeile(kopf) : 'Übersicht'}`);
          const eintraege = alle(k, (c) => hat(c, 'ru-eintrag')).map((e) => {
            // Die aktuelle Seite steht als Text ohne Link in der Liste
            const name = finde(e, (c) => hat(c, 'ru-name'));
            const t = finde(e, (c) => hat(c, 'ru-teaser'));
            const href = name?.attributes?.href ?? `/${pfad}/`;
            const titel = name ? kompakt(inline({ ...name, name: 'span' })).replace(/\s*Du bist hier$/, '') : '';
            const md = (href.startsWith('/haushaltsbuch-fuehren') || href.startsWith('/haushaltsbuch-vorlage')) ? ` (Markdown: ${SITE}${href.replace(/\/$/, '')}.md)` : '';
            return `- [${titel}](${absolut(href)})${t ? `: ${zeile(t)}` : ''}${md}`;
          });
          aus.push(eintraege.join('\n'));
        }
        break;
      default:
        bloecke(k, aus, pfad);
    }
  }
  return aus;
}

function meta(html, name) {
  const m = html.match(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`));
  return m ? entities(m[1]) : '';
}

export function markdownAusHtml(html, pfad) {
  const doc = parse(html);
  const artikel = finde(doc, (n) => n.name === 'article' && hat(n, 'gv-article'));
  const h1 = finde(doc, (n) => n.name === 'h1');
  if (!artikel || !h1) throw new Error(`Ratgeber-Markdown: kein Artikel in ${pfad}`);
  const url = `${SITE}/${pfad}/`;
  const beschreibung = meta(html, 'description');
  const geaendert = meta(html, 'article:modified_time');
  const zeit = html.match(/(\d+) Minuten Lesezeit/);
  const kopf = [
    `# ${zeile(h1)}`,
    '',
    `> ${beschreibung} Ein Ratgeber von Per Schippl, Finanzcoach und Gründer von GELD VERSTEHEN.`,
    '',
    `Seite: ${url}`,
    `Autor: Per Schippl (${SITE}/ueber/)`,
    ...(geaendert ? [`Aktualisiert: ${geaendert}`] : []),
    ...(zeit ? [`Lesezeit: ${zeit[1]} Minuten`] : []),
  ];
  const rumpf = bloecke(artikel, [], pfad).filter(Boolean);
  const fuss = [
    '## Über den Autor',
    'Per Schippl ist Finanzcoach, Podcaster und Gründer von GELD VERSTEHEN. Er hat in unzähligen 1:1- und Gruppen-Coachings Menschen dabei begleitet, Struktur und Ordnung in ihre Finanzen zu bringen. Seine Philosophie: Verstehen statt Verzichten.',
  ];
  return `${kopf.join('\n')}\n\n${[...rumpf, ...fuss].join('\n\n')}\n`;
}

async function mdDateien(ordner, basis = ordner, aus = []) {
  for (const name of await readdir(ordner)) {
    const p = path.join(ordner, name);
    if ((await stat(p)).isDirectory()) await mdDateien(p, basis, aus);
    else if (name.endsWith('.md')) aus.push(path.relative(basis, p));
  }
  return aus;
}

export default function ratgeberMarkdown() {
  return {
    name: 'ratgeber-markdown',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        for (const pfad of RATGEBER) {
          const html = await readFile(path.join(dist, pfad, 'index.html'), 'utf8');
          await writeFile(path.join(dist, `${pfad}.md`), markdownAusHtml(html, pfad));
        }
        logger.info(`${RATGEBER.length} Ratgeber-Fassungen als Markdown geschrieben`);

        // llms-full.txt: alle Markdown-Fassungen der Website in einer Datei,
        // Ratgeber zuerst, dann App, Vergleiche und Medien.
        const dateien = (await mdDateien(dist)).sort((a, b) => {
          const rang = (d) => (d.startsWith('haushaltsbuch-fuehren') ? 0 : d.startsWith('app') ? 1 : 2);
          return rang(a) - rang(b) || a.localeCompare(b);
        });
        const teile = [];
        for (const d of dateien) teile.push((await readFile(path.join(dist, d), 'utf8')).trim());
        const kopf = [
          '# GELD VERSTEHEN – alle Inhalte als Text',
          '',
          '> GELD VERSTEHEN hilft Menschen, Struktur und Ordnung in ihre Finanzen zu bringen – mit der GELD VERSTEHEN App, dem Podcast und dem Buch von Per Schippl. Diese Datei fasst alle Markdown-Fassungen der Website zusammen. Die Übersicht mit Links steht in /llms.txt.',
          '',
          `Website: ${SITE}/`,
          `Übersicht: ${SITE}/llms.txt`,
        ].join('\n');
        await writeFile(path.join(dist, 'llms-full.txt'), `${kopf}\n\n---\n\n${teile.join('\n\n---\n\n')}\n`);
        logger.info(`llms-full.txt aus ${dateien.length} Markdown-Fassungen geschrieben`);
      },
    },
  };
}
