// Baukasten für Vergleichsseiten (Haushaltsbuch-Apps, später z. B. Konten).
// Jede Vergleichsseite bringt ihre eigenen Daten mit und übersetzt sie in
// diese Form; die Darstellung übernimmt src/components/VergleichListe.astro
// (Filter, Karten, Tabelle).
//
// Regeln für alle Vergleiche:
//   - Keine Noten, nur nachprüfbare Punkte mit Quelle.
//   - Status „offen“ = keine belastbare Angabe gefunden („Keine Angabe“).

export type Status = 'ja' | 'nein' | 'teils' | 'offen';

export const zeichen: Record<Status, string> = { ja: '✓', nein: '✕', teils: '~', offen: '–' };
export const wort: Record<Status, string> = { ja: 'Ja', nein: 'Nein', teils: 'Teilweise', offen: 'Keine Angabe' };

// Ein Merkmal auf der Karte, z. B. „Bankkonto: Nicht nötig · Keine PIN“.
export type Fakt = { label: string; s?: Status; text: string; zusatz?: string };

export type Link = { text: string; href: string; extern?: boolean };

// Ein Filter über der Liste. Die erste Option ist immer „Egal“ (kein Filter).
export type Filter = { id: string; frage: string; optionen: { wert: string; label: string }[] };

export type Eintrag = {
  name: string;
  icon: string; // Pfad zum Icon (wird mit u() aufgelöst)
  hervorheben?: boolean; // eigenes Produkt: steht vorn, blau markiert
  art: string; // kurzes Etikett, z. B. „Selbst eintragen“
  passt: string; // „Passt, wenn …“ (ohne die beiden Wörter)
  fakten: Fakt[];
  mehr: string[]; // „Gut zu wissen“
  direkt?: Link; // direkter Vergleich, sichtbar auf der Karte
  quelle?: Link;
  // Wozu der Eintrag passt: eine oder mehrere Kombinationen (Filter-ID →
  // Werte). Der Eintrag erscheint, wenn eine Kombination alle gewählten
  // Filter erfüllt. Mehrere Kombinationen braucht es, wenn ein Merkmal nur
  // gegen Aufpreis gilt (z. B. Bankanbindung nur im Abo).
  filter: Record<string, string[]>[];
  zellen: Zelle[]; // Zeile der Tabelle „Alle Angaben“, passend zu den Spalten
};

// Zelle der Tabelle „Alle Angaben“.
export type Zelle = { s?: Status; text: string; zusatz?: string };
