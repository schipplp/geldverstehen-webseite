// Baukasten für Vergleichsseiten (Haushaltsbuch-Apps, später z. B. Konten).
// Jede Vergleichsseite bringt ihre eigenen Daten mit und übersetzt sie in
// diese Form; die Darstellung übernimmt src/components/VergleichListe.astro
// (Wegweiser, kompakte Liste, Tabelle).
//
// Regeln für alle Vergleiche:
//   - Keine Noten, nur nachprüfbare Punkte mit Quelle.
//   - Status „offen“ = keine belastbare Angabe gefunden („Keine Angabe“).
//   - Wegweiser und Etiketten leiten sich nur aus belegten Feldern ab.

export type Status = 'ja' | 'nein' | 'teils' | 'offen';

export const zeichen: Record<Status, string> = { ja: '✓', nein: '✕', teils: '~', offen: '–' };
export const wort: Record<Status, string> = { ja: 'Ja', nein: 'Nein', teils: 'Teilweise', offen: 'Keine Angabe' };

// Ein Merkmal in der aufgeklappten Zeile, z. B. „Bankkonto: Nicht nötig · Keine PIN“.
export type Fakt = { label: string; s?: Status; text: string; zusatz?: string };

export type Link = { text: string; href: string; extern?: boolean };

// Eine Lebenslage im Wegweiser, z. B. „Wir führen das Haushaltsbuch zu zweit.“
// Welche Einträge dazu passen, sagt jeder Eintrag selbst (situationen).
export type Situation = { id: string; titel: string; text: string };

// Zelle der Tabelle „Alle Angaben“.
export type Zelle = { s?: Status; text: string; zusatz?: string };

export type Eintrag = {
  name: string;
  icon: string; // Pfad zum Icon (wird mit u() aufgelöst)
  hervorheben?: boolean; // eigenes Produkt: steht vorn, blau markiert
  art: string; // kurzes Etikett, z. B. „Selbst eintragen“
  passt: string; // „Passt, wenn …“ (ohne die beiden Wörter)
  etiketten: string[]; // kurze Merkmale direkt in der Zeile
  fakten: Fakt[];
  mehr: string[]; // „Gut zu wissen“
  direkt?: Link; // direkter Vergleich
  quelle?: Link;
  situationen: string[]; // IDs der Lebenslagen, zu denen der Eintrag passt
  zellen: Zelle[]; // Zeile der Tabelle „Alle Angaben“, passend zu den Spalten
};
