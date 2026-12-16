// Funktionsseiten der App unter /app/<slug>. Jede neue Seite kommt hier
// dazu und erscheint damit automatisch im Abschnitt „Funktionen im Detail“
// auf /app. Reihenfolge = Reihenfolge auf der Seite.
import { karten } from './rueckblick';
import { jahr } from './jahresrueckblick';
import { bilanz, auswertungNovember } from './bilanzblatt';
import { teilen, hinzufuegen, familieStart } from './buecher';
import { einstellungen, benachrichtigungen, sperrbildschirm } from './erinnerung';

export interface Funktion {
  slug: string;
  name: string;
  titel: string;
  text: string;
  /** Fakten in ein, zwei Sätzen für llms.txt (Wann, was kostet es) */
  fakten: string;
  /** Drei Telefone für den Fächer: links, rechts, Mitte (HTML) */
  vorschau: [string, string, string];
  /** Hintergrund der Bildfläche */
  farbe: string;
}

export const funktionen: Funktion[] = [
  {
    slug: 'monatsrueckblick',
    name: 'Monatsrückblick',
    titel: 'Dein Monat in ein paar Seiten.',
    text: 'Nach jedem Monat zeigt dir die Auswertung in ein paar Karten, was übrig blieb, was neu war und was sich verändert hat.',
    fakten: 'Kommt am 1. des Folgemonats in der Auswertung, kostenlos, ohne Premium. Wenig eingetragen? Dann wird er kürzer.',
    vorschau: [karten.bilanz(), karten.voll(), karten.cover()],
    farbe: 'var(--gv-blue)',
  },
  {
    slug: 'jahresrueckblick',
    name: 'Jahresrückblick',
    titel: 'Dein Jahr in ein paar Seiten.',
    text: 'Ab dem 1. Januar feiert die Auswertung dein Jahr mit dem Haushaltsbuch – was du geschafft hast, was übrig blieb und was sich verändert hat.',
    fakten: 'Kommt am 1. Januar für das vergangene Jahr, in der Auswertung unter „Jahr“, kostenlos, ohne Premium. Es kommen nur die Karten, die zu deinem Jahr passen.',
    vorschau: [jahr.bilanz(), jahr.serie(), jahr.cover()],
    farbe: 'var(--gv-blue)',
  },
  {
    slug: 'monatsbilanz',
    name: 'Monats- und Jahresbilanz',
    titel: 'Dein Monat auf einen Blick.',
    text: 'Tipp auf die Summe des Monats und sieh deine Monats- und Jahresbilanz: jede Einnahme, jede Ausgabe und was am Ende übrig bleibt.',
    fakten: 'Kostenlos, ohne Premium. Einträge mit derselben Bezeichnung stehen zusammen, jährliche Kosten zählen mit ihrem Monatsanteil. Mit Premium: Suche in der Bilanz und Export als PDF, Excel oder CSV.',
    vorschau: [auswertungNovember, bilanz.jahr(), bilanz.monat(false)],
    farbe: 'var(--gv-blue)',
  },
  {
    slug: 'gemeinsames-haushaltsbuch',
    name: 'Gemeinsames Haushaltsbuch',
    titel: 'Ein Buch. Zwei Handys.',
    text: 'Teil dein Haushaltsbuch per QR-Code mit Partner oder Familie und führ so viele Bücher, wie du brauchst – jedes mit eigener Bilanz.',
    fakten: 'Kostenlos, ohne Premium und ohne Registrierung, auch zwischen iPhone und Android. Einträge stehen sofort auf allen Handys, die das Buch haben. Der QR-Code gilt wenige Minuten.',
    vorschau: [teilen, hinzufuegen, familieStart],
    farbe: 'var(--gv-blue)',
  },
  {
    slug: 'taegliche-erinnerung',
    name: 'Tägliche Erinnerung',
    titel: 'Bis es Routine ist, erinnern wir dich.',
    text: 'Die App meldet sich jeden Tag zu deiner Uhrzeit und holt dich ins Haushaltsbuch – damit Eintragen zur Gewohnheit wird.',
    fakten: 'Kostenlos, ohne Premium. Einschalten in den Einstellungen unter „Benachrichtigungen“, voreingestellt 18:00 Uhr. Der Text klingt nicht jeden Tag gleich, ein Tipp darauf öffnet die App.',
    vorschau: [einstellungen, benachrichtigungen, sperrbildschirm],
    farbe: 'var(--gv-blue)',
  },
];
