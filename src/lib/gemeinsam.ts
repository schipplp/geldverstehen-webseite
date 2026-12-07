// Fakten und Fragen zur Funktionsseite /app/gemeinsames-haushaltsbuch.
// Genutzt von der Seite, den Strukturdaten (FAQPage) und später der
// Markdown-Fassung, damit alle dasselbe sagen.
//
// Quellen: Texte der App (swoo-digital/onepeek, src/Localization/de.json:
// Share, BudgetSelection, BudgetDecider, BudgetScanner, BudgetCreate,
// DeleteBudget) und ihr Verhalten:
// - Teilen über Einstellungen: Tipp auf den Namen des Buchs auf der
//   Startseite (Dashboard BudgetButton → Settings), „Haushaltsbücher“, Buch
//   wählen, „Haushaltsbuch teilen“ (src/Containers/Settings/Budget.tsx).
// - Der QR-Code gilt nur wenige Minuten (validateQRCode in
//   src/firebase-service.ts), Scannen braucht Internet (BudgetScanner).
// - Einträge erscheinen sofort bei allen, die das Buch haben (onSnapshot auf
//   budgets/<id>/cashFlows), ein Buch hat eine Liste von Nutzern.
// - Jedes Buch hat eigenen Namen, eigene Währung, eigenen Start und eigene
//   Fixkosten (src/types.ts Budget).
// - Entfernen nimmt das Buch nur vom eigenen Gerät (DeleteBudget).
// - Ohne Registrierung: die App startet mit einem anonymen Nutzer.
// - Kein Premium nötig: weder Teilen noch weitere Bücher sind gesperrt.
// - Doppeltipp auf „Haushaltsbuch wechseln“ springt zum nächsten Buch
//   (handleBudgetBtnDoublePress in src/Containers/Dashboard/index.tsx).

export const titel = 'Gemeinsames Haushaltsbuch: die Haushaltsbuch-App für Paare und Familien';
export const beschreibung =
  'Ein Haushaltsbuch für zwei Handys: In der GELD VERSTEHEN App teilst du ein Buch per QR-Code mit Partner oder Familie. Kostenlos, auch zwischen iPhone und Android.';

export const kurz = [
  'In der GELD VERSTEHEN App, der Haushaltsbuch-App für iPhone und Android, teilst du ein Haushaltsbuch per QR-Code mit Partner oder Familie.',
  'Ihr tragt beide ein und seht dieselben Zahlen. Was einer einträgt, steht sofort auch auf dem anderen Handy.',
  'Daneben führst du so viele Haushaltsbücher, wie du brauchst, etwa „Mein Haushaltsbuch“, „Familie“ und „Wohnung“. Jedes hat seine eigene Bilanz.',
  'Kostenlos, ohne Premium und ohne Registrierung. Teilen klappt auch zwischen iPhone und Android.',
];

export const schritte = [
  {
    titel: 'Code zeigen',
    text: 'Tipp auf der Startseite auf den Namen deines Haushaltsbuchs. Unter „Haushaltsbücher“ wählst du das Buch und tippst auf „Haushaltsbuch teilen“. Die App zeigt einen QR-Code.',
  },
  {
    titel: 'Auf dem zweiten Handy scannen',
    text: 'Dort aufs Symbol „Haushaltsbuch wechseln“ tippen, dann aufs Plus und auf „QR Code scannen“.',
  },
  {
    titel: 'Hinzufügen – fertig',
    text: 'Bestätigen, und das Buch steht auf beiden Handys. Ab jetzt tragt ihr gemeinsam ein.',
  },
];

export const zusammen = [
  'Was einer einträgt, steht sofort auch auf dem anderen Handy.',
  'Fixkosten tragt ihr einmal ein. Die App übernimmt sie jeden Monat für euch beide.',
  'iPhone und Android gemischt? Kein Problem.',
  'Kein Konto, keine Registrierung, kein Premium.',
];

export const buecher = [
  'Jedes Buch hat seine eigene Bilanz und seinen eigenen Monatsrückblick.',
  'Eigener Name, eigene Währung, eigene Fixkosten.',
  'Du teilst nur das Buch, das du teilen willst. Die anderen bleiben bei dir.',
  'Wechseln mit einem Tipp. Ein Doppeltipp aufs Wechseln-Symbol springt direkt zum nächsten Buch.',
];

export const faq = [
  {
    frage: 'Wie teile ich ein Haushaltsbuch mit meinem Partner?',
    antwort:
      'Tipp auf der Startseite auf den Namen deines Haushaltsbuchs, dann unter „Haushaltsbücher“ auf das Buch und auf „Haushaltsbuch teilen“. Die App zeigt einen QR-Code. Auf dem zweiten Handy tippst du auf das Symbol „Haushaltsbuch wechseln“, dann auf das Plus und auf „QR Code scannen“. Bestätigen, fertig.',
  },
  {
    frage: 'Braucht mein Partner ein Konto?',
    antwort: 'Nein. Die GELD VERSTEHEN App funktioniert ohne Registrierung. Dein Partner lädt die App, scannt den QR-Code und hat das Buch.',
  },
  {
    frage: 'Klappt das zwischen iPhone und Android?',
    antwort: 'Ja. Ein geteiltes Haushaltsbuch funktioniert auf iPhone und Android gleichermaßen, auch gemischt.',
  },
  {
    frage: 'Sieht mein Partner sofort, was ich eintrage?',
    antwort: 'Ja. Was einer von euch einträgt, ändert oder löscht, steht sofort auch auf dem anderen Handy.',
  },
  {
    frage: 'Sieht mein Partner auch meine anderen Haushaltsbücher?',
    antwort: 'Nein. Geteilt wird nur das Buch, dessen QR-Code du zeigst. Deine anderen Haushaltsbücher bleiben bei dir.',
  },
  {
    frage: 'Kostet das Teilen etwas?',
    antwort: 'Nein. Haushaltsbücher teilen und weitere Haushaltsbücher anlegen ist kostenlos, ohne Premium.',
  },
  {
    frage: 'Warum ist der QR-Code ungültig?',
    antwort:
      'Ein QR-Code zum Teilen gilt nur wenige Minuten. Öffne „Haushaltsbuch teilen“ einfach noch einmal, dann gibt es einen neuen. Zum Scannen braucht das zweite Handy eine Internetverbindung.',
  },
  {
    frage: 'Was passiert, wenn ich ein geteiltes Buch entferne?',
    antwort: 'Es verschwindet nur von deinem Handy. Alle anderen können es weiterhin verwenden.',
  },
  {
    frage: 'Wofür kann ich mehrere Haushaltsbücher nutzen?',
    antwort:
      'Für alles, was du getrennt sehen willst: dein eigenes Geld, die gemeinsame Haushaltskasse, die Wohnung. In der App heißt es dazu: „Zum Beispiel für deine Familie, deinen Sportverein oder dein Unternehmen.“ Jedes Buch hat seine eigene Bilanz.',
  },
];

// Stimmen von Paaren und Familien, wörtlich aus Bewertungen im App Store und
// bei Google Play (Tabelle rezensionen im Supabase-Projekt GELD VERSTEHEN),
// alle mit 5 Sternen. Auslassungen sind mit „…“ markiert, `kern` wird blau
// hervorgehoben. Bewusst ohne Fotos daneben: Die Zitate sollen nicht so
// wirken, als gehörten sie zu abgebildeten Menschen.
export interface Stimme {
  titel?: string;
  vor?: string;
  kern: string;
  nach?: string;
  store: 'App Store' | 'Google Play';
  jahr: number;
}

export const stimmen: Stimme[] = [
  {
    vor: 'Das Haushaltsbuch für Lebensmittel teile ich mit meiner Frau (wir gehen beide Einkaufen und so haben wir nen super Überblick über unser monatliches Budget). ',
    kern: 'Die eingegebenen Ausgaben erscheinen dann in Echtzeit auf beiden Handys.',
    store: 'Google Play',
    jahr: 2024,
  },
  {
    titel: 'Sehr komfortabel',
    vor: 'Tolle Mehrbenutzer-App, bietet genau den Überblick den man braucht ohne überflüssigen Schnickschnack. … ',
    kern: 'Endlich haben wir beide den Überblick über die Haushaltskasse.',
    store: 'App Store',
    jahr: 2024,
  },
  {
    titel: 'Super benutzerfreundlich',
    vor: 'Wir nutzen es zu zweit um unsere Ausgaben zu tracken. ',
    kern: 'Es aktualisiert sich im Moment der Eingabe beim anderen',
    nach: ', ist super übersichtlich und benutzerfreundlich …',
    store: 'App Store',
    jahr: 2024,
  },
  {
    kern: 'Wir haben die App jetzt erstmals für unsere Ausgaben im Urlaub genutzt.',
    nach: ' … Positiv ist auch, dass man die App mit mehreren Personen teilen kann.',
    store: 'Google Play',
    jahr: 2024,
  },
  {
    titel: 'Super App :-)',
    vor: 'Die „Teilen“-Funktion ist das i-Tüpfelchen, so können ',
    kern: 'mein Mann und ich die Haushaltsbücher bearbeiten',
    nach: ' und der andere ist immer auf dem aktuellen Stand.',
    store: 'App Store',
    jahr: 2024,
  },
  {
    titel: 'gut geeignet für Budget-Muffel',
    vor: 'Denn ',
    kern: 'nur wenn der Rest der Familie auch in die App schaut',
    nach: ', hilft sie uns tatsächlich, das Geld gut zu verwalten.',
    store: 'App Store',
    jahr: 2024,
  },
];
