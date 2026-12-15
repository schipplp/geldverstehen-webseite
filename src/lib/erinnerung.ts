// Fakten, Fragen und Telefone zur Funktionsseite /app/taegliche-erinnerung/.
// Genutzt von der Seite, den Strukturdaten (FAQPage), der Markdown-Fassung
// (/app/taegliche-erinnerung.md) und der Seite „Erste Schritte“.
//
// Quellen: App-Code (swoo-digital/onepeek)
// - Einstellungen: Tipp auf den Namen des Haushaltsbuchs auf der Startseite
//   (src/Screens/Dashboard/index.tsx, BudgetButton → onSettingsBtnPress),
//   dort „Benachrichtigungen“ (src/Screens/Settings/Main.tsx)
// - Schalter und Uhrzeit: src/Screens/Settings/Notifications.tsx,
//   src/Containers/Settings/Notifications.tsx (beim Einschalten 18:00 Uhr;
//   ohne Erlaubnis öffnet die App die Systemeinstellungen, auf Android
//   zuerst die für Wecker und Erinnerungen)
// - Mitteilung: src/Hooks/useNotificationSettings.ts (täglich zur gewählten
//   Uhrzeit, Titel „Tägliche Erinnerung“, Text zufällig aus 50 Sätzen, Tipp
//   öffnet die App; Uhrzeit wird auf dem Handy gespeichert, nicht im Buch)
// - Texte: src/Localization/de.json (Reminder, Notifications,
//   SettingsNotifications, Settings)
// - Kein Premium: nichts davon ist gesperrt.
// Begründung „Routine“: Pers Auftrag vom 15.12.2026 und der Ratgeber
// Flexkosten („Feste Rituale helfen: abends kurz alles eintragen, Wecker
// stellen“).
import { P, telefon } from './rueckblick';

export const titel = 'Tägliche Erinnerung: die Haushaltsbuch-App, die dich ans Eintragen erinnert';
export const beschreibung =
  'Die tägliche Erinnerung der GELD VERSTEHEN App meldet sich jeden Tag zu deiner Uhrzeit und holt dich ins Haushaltsbuch. Kostenlos, ohne Premium.';

export const kurz = [
  'Die tägliche Erinnerung ist eine Funktion der GELD VERSTEHEN App, der Haushaltsbuch-App für iPhone und Android.',
  'Sie meldet sich jeden Tag zu einer Uhrzeit, die du selbst wählst, als Mitteilung auf dem Handy. Ein Tipp darauf öffnet die App.',
  'Der Text klingt nicht jeden Tag gleich: mal ein kurzer Anstoß, mal ein Augenzwinkern.',
  'Einschalten: auf der Startseite auf den Namen deines Haushaltsbuchs tippen, dann „Benachrichtigungen“ und den Schalter bei „Tägliche Erinnerung“. Voreingestellt ist 18:00 Uhr.',
  'Kostenlos, ohne Premium. Die App braucht dafür nur deine Erlaubnis für Mitteilungen.',
];

export const schritte = [
  { titel: 'Einstellungen öffnen', text: 'Tipp auf der Startseite auf den Namen deines Haushaltsbuchs.' },
  { titel: 'Benachrichtigungen', text: 'Dort auf „Benachrichtigungen“.' },
  { titel: 'Schalter an', text: 'Bei „Tägliche Erinnerung“ den Schalter einschalten. Die Uhrzeit steht dann auf 18:00 Uhr.' },
  { titel: 'Deine Uhrzeit', text: 'Lieber zu einer anderen Zeit? Tipp auf die Uhrzeit und wähl eine neue.' },
];

// Wörtlich aus der App (src/Localization/de.json, „Notifications“).
export const saetze = [
  'Heute schon was gekauft? Schreib’s kurz auf.',
  'Dein Haushaltsbuch hat gerade leise deinen Namen gerufen 😌',
  'Klarheit fängt beim Aufschreiben an. 🖊️',
  'Kleine Gewohnheit, große Wirkung. Hast du schon deine Ausgaben notiert?',
  'Eintrag vergessen? Kein Problem – jetzt ist der Moment!',
  'Ein kurzer Moment Achtsamkeit für deine Finanzen. 🌱',
];

export const faq = [
  {
    frage: 'Was ist die tägliche Erinnerung?',
    antwort:
      'Eine Mitteilung der GELD VERSTEHEN App, die jeden Tag zu deiner Uhrzeit kommt und dich ans Eintragen erinnert. Ein Tipp darauf, und du bist in der App.',
  },
  {
    frage: 'Wie schalte ich die Erinnerung ein?',
    antwort:
      'Tipp auf der Startseite der App auf den Namen deines Haushaltsbuchs. In den Einstellungen gehst du auf „Benachrichtigungen“ und schaltest bei „Tägliche Erinnerung“ den Schalter ein.',
  },
  {
    frage: 'Um wie viel Uhr kommt die Erinnerung?',
    antwort:
      'Zu der Uhrzeit, die du einstellst. Beim Einschalten steht sie auf 18:00 Uhr. Ein Tipp auf die Uhrzeit, und du wählst eine andere.',
  },
  {
    frage: 'Was steht in der Erinnerung?',
    antwort:
      'Oben steht „Tägliche Erinnerung“, darunter ein kurzer Satz, der nicht jeden Tag gleich klingt – zum Beispiel „Heute schon was gekauft? Schreib’s kurz auf.“',
  },
  {
    frage: 'Kostet die Erinnerung etwas?',
    antwort: 'Nein. Die tägliche Erinnerung ist kostenlos, ohne Premium.',
  },
  {
    frage: 'Kommt die Erinnerung auch, wenn ich schon eingetragen habe?',
    antwort: 'Ja. Sie kommt jeden Tag zu deiner Uhrzeit, ganz gleich, ob du an dem Tag schon etwas eingetragen hast.',
  },
  {
    frage: 'Warum bekomme ich keine Erinnerung?',
    antwort:
      'Die App braucht deine Erlaubnis, dir Mitteilungen zu schicken, auf Android zusätzlich die für „Wecker und Erinnerungen“. Fehlt eine davon, bringt dich die App beim Einschalten direkt in die Systemeinstellungen.',
  },
  {
    frage: 'Erinnert die App auch meinen Partner?',
    antwort:
      'Die Erinnerung stellt jedes Handy für sich ein. Teilt ihr ein Haushaltsbuch, schaltet jeder sie auf seinem Handy ein – jeder mit seiner eigenen Uhrzeit.',
  },
  {
    frage: 'Wie schalte ich die Erinnerung wieder aus?',
    antwort: 'In den Einstellungen unter „Benachrichtigungen“ den Schalter bei „Tägliche Erinnerung“ ausschalten.',
  },
];

// ---------------------------------------------------------------- Telefone

const blau = { bg: '#1E73BE', fg: '#FFFFFF', sub: '#C3DDF4', acc: '#FFFFFF', mut: 'rgba(255,255,255,0.22)', hi: '#F19F00' };
const nacht = { ...blau, bg: 'linear-gradient(170deg,#0B1F36 0%,#17548D 55%,#1E73BE 100%)' };

const ring = (oben: number, links: number, breite: number, hoehe: number, radius: number) =>
  `<span aria-hidden="true" style="position:absolute;top:${P(oben - 7)};left:${P(links - 7)};width:${P(breite + 14)};height:${P(hoehe + 14)};border-radius:${P(radius + 7)};border:${P(4)} solid #FFD000;box-sizing:border-box;box-shadow:0 0 0 ${P(6)} rgba(255,208,0,.28)"></span>`;

const zurueck = `<div style="position:absolute;top:${P(76)};left:${P(18)};width:${P(48)};height:${P(48)};border-radius:${P(12)};background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:${P(22)};height:${P(22)}" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></div>`;
const kopf = (titel: string) =>
  `${zurueck}<p style="position:absolute;top:${P(83)};left:${P(70)};right:${P(70)};margin:0;text-align:center;font-size:${P(22)};line-height:${P(34)};font-weight:800;color:#FFFFFF;white-space:nowrap">${titel}</p>`;
const pfeil = (farbe = '#FFFFFF') =>
  `<svg viewBox="0 0 24 24" style="flex:none;width:${P(22)};height:${P(22)}" fill="none" stroke="${farbe}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12H19"></path><path d="M12 5L19 12L12 19"></path></svg>`;
const knopf = (oben: number, text: string) =>
  `<div style="position:absolute;top:${P(oben)};left:${P(16)};right:${P(16)};height:${P(60)};border-radius:${P(12)};background:#2A85CD;display:flex;align-items:center;justify-content:space-between;padding:0 ${P(16)};box-sizing:border-box"><span style="font-size:${P(18)};font-weight:800;color:#FFFFFF">${text}</span>${pfeil()}</div>`;

// App-Symbol wie das Favicon (Sprout-Coin auf Blau), stark vereinfacht
const symbol = (g: number) =>
  `<span style="flex:none;width:${P(g)};height:${P(g)};border-radius:${P(g * 0.23)};background:#1E73BE;display:inline-flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:${P(g * 0.7)};height:${P(g * 0.7)}" aria-hidden="true"><ellipse cx="12" cy="17" rx="8" ry="3.6" fill="#FDD344"></ellipse><path d="M12 14V7.5" stroke="#5DBB46" stroke-width="2.2" stroke-linecap="round" fill="none"></path><path d="M12 9.5c0-3 2-5 6-5 0 3-2 5-6 5z" fill="#5DBB46"></path><path d="M12 10.5c0-2.5-1.7-4.2-5-4.2 0 2.5 1.7 4.2 5 4.2z" fill="#5DBB46"></path></svg></span>`;

/** Eine Mitteilung wie auf dem Sperrbildschirm (auch ohne Telefon nutzbar) */
export const mitteilung = (text: string, wann = 'jetzt') =>
  `<div class="gv-mitteilung" style="display:flex;gap:${P(12)};align-items:flex-start;padding:${P(14)};border-radius:${P(22)};background:rgba(255,255,255,0.86);box-shadow:0 ${P(6)} ${P(18)} rgba(8,24,48,.18);text-align:left">${symbol(38)}` +
  `<span style="flex:1;min-width:0"><span style="display:flex;justify-content:space-between;gap:${P(8)}"><b style="font-size:${P(15)};line-height:${P(20)};font-weight:800;color:#111827">Tägliche Erinnerung</b><span style="font-size:${P(13)};line-height:${P(20)};color:#6B7280">${wann}</span></span>` +
  `<span style="display:block;font-size:${P(15)};line-height:${P(20)};color:#1F2937">${text}</span></span></div>`;

const sperrInhalt = (text: string, zweite?: string) =>
  `<svg viewBox="0 0 24 24" style="position:absolute;top:${P(58)};left:50%;transform:translateX(-50%);width:${P(18)};height:${P(18)}" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="6" y="11" width="12" height="9" rx="1.5"></rect><path d="M9 11V8a3 3 0 0 1 6 0v3"></path></svg>` +
  `<p style="position:absolute;top:${P(96)};left:0;right:0;margin:0;text-align:center;font-size:${P(19)};line-height:${P(24)};font-weight:600;color:rgba(255,255,255,0.9)">Dienstag, 15. Dezember</p>` +
  `<p style="position:absolute;top:${P(118)};left:0;right:0;margin:0;text-align:center;font-size:${P(96)};line-height:${P(112)};font-weight:700;letter-spacing:${P(-3)};color:#FFFFFF">18:00</p>` +
  `<div style="position:absolute;top:${P(500)};left:${P(12)};right:${P(12)};display:flex;flex-direction:column;gap:${P(8)}">${mitteilung(text)}${zweite ? `<div style="opacity:.55">${mitteilung(zweite, 'gestern')}</div>` : ''}</div>` +
  `<span style="position:absolute;top:${P(752)};left:${P(46)};width:${P(50)};height:${P(50)};border-radius:50%;background:rgba(255,255,255,0.18)"></span>` +
  `<span style="position:absolute;top:${P(752)};right:${P(46)};width:${P(50)};height:${P(50)};border-radius:50%;background:rgba(255,255,255,0.18)"></span>` +
  `<span style="position:absolute;top:${P(822)};left:50%;transform:translateX(-50%);width:${P(134)};height:${P(5)};border-radius:${P(3)};background:#FFFFFF"></span>`;

export const sperrbildschirm = telefon(
  nacht,
  sperrInhalt(saetze[0]),
  `Sperrbildschirm um 18:00 Uhr mit der Mitteilung „Tägliche Erinnerung: ${saetze[0]}“`,
);

export const sperrbildschirmZwei = telefon(
  nacht,
  sperrInhalt(saetze[2], saetze[1]),
  `Sperrbildschirm mit zwei Erinnerungen: „${saetze[2]}“ und vom Vortag „${saetze[1]}“`,
);

// Einstellungen (src/Screens/Settings/Main.tsx), „Benachrichtigungen“ markiert
const inkognito = `<svg viewBox="0 0 24 24" style="width:${P(24)};height:${P(24)}" aria-hidden="true"><path fill="#8DC1EC" d="M17.5 12a4.5 4.5 0 1 1-4.388 5.502h-2.224A4.502 4.502 0 0 1 2 16.5a4.5 4.5 0 0 1 8.973-.5h2.055a4.5 4.5 0 0 1 4.472-4Zm-11 1.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm11 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 9.25c3.39 0 6.53.34 9.422 1.02a.75.75 0 1 1-.344 1.46c-2.775-.653-5.8-.98-9.078-.98-3.277 0-6.303.327-9.078.98a.75.75 0 0 1-.344-1.46C5.47 9.59 8.611 9.25 12 9.25Zm3.7-6a2.75 2.75 0 0 1 2.43 1.462l.083.171 1.473 3.312a.75.75 0 0 1-1.324.7l-.047-.09-1.472-3.313a1.25 1.25 0 0 0-1.01-.735L15.7 4.75H8.3c-.45 0-.86.24-1.082.623l-.06.12-1.472 3.312A.75.75 0 0 1 4.28 8.29l.035-.096 1.472-3.312a2.75 2.75 0 0 1 2.322-1.626l.19-.007H15.7Z"></path></svg>`;
export const einstellungen = telefon(
  blau,
  kopf('Einstellungen') +
    knopf(175, 'Du bist anonym.') +
    `<span style="position:absolute;top:${P(147)};left:50%;transform:translateX(-50%);width:${P(44)};height:${P(44)};border-radius:50%;background:#2A85CD;border:${P(2)} solid #1E73BE;display:flex;align-items:center;justify-content:center">${inkognito}</span>` +
    `<p style="position:absolute;top:${P(251)};left:${P(16)};right:${P(16)};margin:0;font-size:${P(16)};line-height:${P(22)};color:#8DC1EC">Hier kannst du Einstellungen vornehmen und deine App für dich anpassen.</p>` +
    knopf(311, 'Allgemein') +
    knopf(387, 'Benachrichtigungen') +
    knopf(463, 'Haushaltsbücher') +
    `<div style="position:absolute;top:${P(539)};left:${P(16)};right:${P(16)};height:${P(60)};border-radius:${P(12)};background:linear-gradient(90deg,#EECB84,#FFE5AE,#EECB84);display:flex;align-items:center;justify-content:space-between;padding:0 ${P(18)};box-sizing:border-box"><span style="font-size:${P(18)};font-weight:800;color:#8B6822">Hol dir Premium</span>${pfeil('#8B6822')}</div>` +
    ring(387, 16, 358, 60, 12),
  'Einstellungen der App: Allgemein, Benachrichtigungen, Haushaltsbücher; Benachrichtigungen ist markiert',
);

// Benachrichtigungen (src/Screens/Settings/Notifications.tsx), Schalter an
const schalter = `<span style="flex:none;position:relative;width:${P(51)};height:${P(31)};border-radius:${P(16)};background:#F19F00"><span style="position:absolute;top:${P(2)};right:${P(2)};width:${P(27)};height:${P(27)};border-radius:50%;background:#FFFFFF;box-shadow:0 1px 3px rgba(0,0,0,.25)"></span></span>`;
export const benachrichtigungen = telefon(
  blau,
  kopf('Benachrichtigungen') +
    `<p style="position:absolute;top:${P(163)};left:${P(20)};margin:0;font-size:${P(14)};line-height:${P(20)};font-weight:600;color:#A0C4E3">Tägliche Erinnerung</p>` +
    `<div style="position:absolute;top:${P(187)};left:${P(16)};right:${P(16)};height:${P(60)};border-radius:${P(8)};background:#2D85CC;display:flex;align-items:center;justify-content:space-between;padding:0 ${P(24)};box-sizing:border-box"><span style="font-size:${P(18)};font-weight:800;color:#FFFFFF">18:00 Uhr</span>${schalter}</div>` +
    `<p style="position:absolute;top:${P(287)};left:${P(16)};right:${P(16)};margin:0;font-size:${P(16)};line-height:${P(22)};font-weight:600;color:#8DC1EC">Um die Erinnerungen nutzen zu können, musst du uns erlauben, dir Push Nachrichten senden zu dürfen. Das kannst du in den Systemeinstellungen ändern.</p>` +
    knopf(411, 'Systemeinstellungen') +
    ring(187, 16, 358, 60, 8),
  'Benachrichtigungen: Tägliche Erinnerung eingeschaltet, 18:00 Uhr',
);
