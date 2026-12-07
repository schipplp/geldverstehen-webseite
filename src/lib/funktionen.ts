// Funktionsseiten der App unter /app/<slug>. Jede neue Seite kommt hier
// dazu und erscheint damit automatisch im Abschnitt „Funktionen im Detail“
// auf /app. Reihenfolge = Reihenfolge auf der Seite.
import { karten } from './rueckblick';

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
];
