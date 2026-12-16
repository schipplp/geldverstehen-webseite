// Themen-Seiten: Ratgeber zu den Fragen, mit denen Menschen nach Hilfe mit
// ihrem Geld suchen („Geldprobleme“, „Finanzen in der Partnerschaft“ …).
// Die Texte stammen aus Pers Podcast-Folgen (Transkripte unter
// src/transkripte/), jede Themen-Seite verlinkt die Folgen, auf denen sie
// beruht – und diese Folgen verlinken zurück.
import type { RatgeberSeite } from './ratgeber';

export interface ThemenSeite extends RatgeberSeite {
  /** Folgen, auf denen die Seite beruht (Slug wie unter /podcast/, Titel wie im Feed) */
  folgen: { slug: string; titel: string }[];
}

export const GELDPROBLEME: ThemenSeite = {
  pfad: '/geldprobleme/',
  name: 'Geldprobleme',
  h1: 'Geldprobleme: Warum am Monatsende kein Geld übrig bleibt – und was wirklich hilft',
  titel: 'Geldprobleme: Warum am Monatsende kein Geld übrig bleibt',
  beschreibung:
    'Geldprobleme liegen selten am Einkommen. Warum am Ende des Monats nichts übrig bleibt, was dahintersteckt und welche drei Schritte wirklich helfen.',
  teaser: 'Warum es selten am Einkommen liegt – und drei Schritte, mit denen am Monatsende etwas übrig bleibt.',
  folgen: [
    { slug: 'warum-bleibt-am-ende-des-monats-kein-geld-uebrig', titel: 'Warum bleibt am Ende des Monats kein Geld übrig?' },
    { slug: 'der-grund-fuer-80-prozent-der-geldprobleme', titel: 'Der Grund für 80 Prozent der Geldprobleme' },
    { slug: 'die-haeufigste-ursache-fuer-geldprobleme', titel: 'Die häufigste Ursache für Geldprobleme' },
    { slug: 'warum-ist-am-ende-des-geldes-noch-so-viel-monat-uebrig', titel: 'Warum ist am Ende des Geldes noch so viel Monat übrig?' },
    { slug: 'ein-haeufiger-planungsfehler-warum-trotz-disziplin-kein-geld-bei-dir-bleibt', titel: 'Ein häufiger Planungsfehler: Warum trotz Disziplin kein Geld bei dir bleibt' },
    { slug: 'mein-kontostand-faehrt-achterbahn-was-tun', titel: 'Mein Kontostand fährt Achterbahn – was tun?' },
    { slug: 'immer-wieder-konto-leer-was-ist-bloss-los-mit-mir', titel: 'Immer wieder Konto leer: Was ist bloß los mit mir?' },
    { slug: 'mehr-gehalt-und-trotzdem-nicht-mehr-uebrig-der-fehler-den-fast-alle-machen', titel: 'Mehr Gehalt – und trotzdem nicht mehr übrig? Der Fehler, den fast alle machen' },
    { slug: 'so-bleibt-endlich-mehr-geld-am-monatsende-uebrig', titel: 'So bleibt endlich (mehr) Geld am Monatsende übrig' },
    { slug: 'mehr-uebrig-am-monatsende-3-quick-wins-ohne-verzicht', titel: 'Mehr übrig am Monatsende: 3 Quick Wins ohne Verzicht' },
    { slug: 'woher-weiss-ich-was-ich-mir-leisten-kann', titel: 'Woher weiß ich, was ich mir leisten kann?' },
    { slug: 'gebe-ich-zu-viel-geld-aus-eine-einfache-faustregel', titel: 'Gebe ich zu viel Geld aus? – Eine einfache Faustregel' },
    { slug: 'wieder-zu-viel-geld-ausgegeben-was-du-jetzt-tun-solltest', titel: 'Wieder zu viel Geld ausgegeben? Was du jetzt tun solltest.' },
  ],
};

export const PARTNERSCHAFT: ThemenSeite = {
  pfad: '/finanzen-in-der-partnerschaft/',
  name: 'Finanzen in der Partnerschaft',
  h1: 'Finanzen in der Partnerschaft: gemeinsames Konto oder getrennte Kassen?',
  titel: 'Finanzen in der Partnerschaft: gemeinsam oder getrennt?',
  beschreibung:
    'Streit ums Geld liegt selten am Geld, sondern an fehlender Klarheit. Zwei Spielregeln für Paare – und warum gemeinsames Konto oder getrennte Kassen „beides“ heißt.',
  teaser: 'Zwei Spielregeln für Paare – und warum die Antwort auf gemeinsames Konto oder getrennte Kassen „beides“ lautet.',
  folgen: [
    { slug: 'gemeinsames-konto-oder-getrennte-kassen-eine-klare-antwort', titel: 'Gemeinsames Konto oder getrennte Kassen? Eine klare Antwort' },
    { slug: 'warum-geld-in-beziehungen-so-oft-fuer-streit-sorgt-und-wie-ihr-das-loest', titel: 'Warum Geld in Beziehungen so oft für Streit sorgt – und wie ihr das löst' },
    { slug: 'nie-wieder-streit-ums-geld-mit-diesen-zwei-spielregeln', titel: 'Nie wieder Streit ums Geld – mit diesen zwei Spielregeln' },
    { slug: 'gemeinsame-finanzen-6-tipps-fuer-paare-und-familien', titel: 'Gemeinsame Finanzen – 6 Tipps für Paare und Familien' },
    { slug: '10-finanzielle-red-flags-und-wie-du-sie-endlich-aufloest', titel: '10 finanzielle Red Flags – und wie du sie endlich auflöst' },
  ],
};

export const UEBERBLICK: ThemenSeite = {
  pfad: '/finanzen-im-ueberblick/',
  name: 'Finanzen im Überblick',
  h1: 'Finanzen im Überblick behalten: Ordnung halten statt aufräumen',
  titel: 'Finanzen im Überblick: Ordnung halten statt aufräumen',
  beschreibung:
    'Ein Blick aufs Konto reicht nicht. Wie du deine Finanzen verwaltest, ohne ständig aufzuräumen – mit einem einfachen System und zwei Minuten am Tag.',
  teaser: 'Warum ein Blick aufs Konto nicht reicht – und ein einfaches System, mit dem du den Überblick dauerhaft behältst.',
  folgen: [
    { slug: 'dauerhaft-ueberblick-ueber-deine-finanzen-so-geht-s', titel: 'Dauerhaft Überblick über deine Finanzen – So geht’s!' },
    { slug: 'haushaltsbuch-fuehren-reicht-nicht-einfach-ein-blick-aufs-konto', titel: 'Haushaltsbuch führen: Reicht nicht einfach ein Blick aufs Konto?' },
    { slug: 'team-aufraeumen-vs-team-ordnung-halten', titel: 'Team Aufräumen vs. Team Ordnung halten' },
    { slug: '98-machen-diesen-fehler-mit-ihren-privaten-finanzen', titel: '98% machen diesen Fehler mit ihren privaten Finanzen' },
    { slug: 'die-1-huerde-beim-ueberblick-ueber-dein-geld', titel: 'Die #1 Hürde beim Überblick über dein Geld' },
    { slug: '3-quick-wins-fuer-mehr-klarheit-in-deinen-finanzen', titel: '3 Quick Wins für mehr Klarheit in deinen Finanzen' },
    { slug: '2-minuten-am-tag-reichen-du-machst-dir-deine-finanzen-zu-kompliziert', titel: '2 Minuten am Tag reichen – du machst dir deine Finanzen zu kompliziert' },
    { slug: 'zahlen-ueberfordern-dich-der-einfache-weg-zum-ueberblick', titel: 'Zahlen überfordern dich? Der einfache Weg zum Überblick' },
  ],
};

export const SPAREN: ThemenSeite = {
  pfad: '/wie-viel-geld-sparen/',
  name: 'Wie viel Geld sparen?',
  h1: 'Wie viel Geld solltest du sparen? Eine Orientierung – ohne Verzicht',
  titel: 'Wie viel Geld sparen? Eine Orientierung ohne Verzicht',
  beschreibung:
    'Keine Formel, keine Prozentzahl: Spar so viel, wie es zu deinem Leben passt. Warum Verzicht nicht funktioniert und wie du konstant Geld zur Seite legst.',
  teaser: 'Keine Formel, sondern deine eigene Sparquote – und wie du konstant Geld zur Seite legst, ohne zu verzichten.',
  folgen: [
    { slug: 'wie-viel-geld-solltest-du-sparen-eine-orientierung-die-zu-dir-passt', titel: 'Wie viel Geld solltest du sparen? – Eine Orientierung, die zu dir passt' },
    { slug: 'wie-viel-geld-sollte-ich-sparen', titel: 'Wie viel Geld sollte ich sparen?' },
    { slug: 'warum-du-dein-erspartes-immer-wieder-zurueckholst-der-denkfehler-hinter-dem-spar-jojo', titel: 'Warum du dein Erspartes immer wieder zurückholst – der Denkfehler hinter dem Spar-Jojo' },
    { slug: 'muss-ich-wirklich-verzichten-um-geld-zu-sparen', titel: 'Muss ich wirklich verzichten, um Geld zu sparen?' },
    { slug: 'dieses-system-zum-sparen-schlaegt-jeden-spartipp', titel: 'Dieses System zum Sparen schlägt JEDEN Spartipp' },
    { slug: 'jetzt-leben-oder-sparen-der-denkfehler-den-fast-alle-machen', titel: 'Jetzt leben oder sparen? Der Denkfehler, den fast alle machen' },
    { slug: 'das-goenn-dir-alles-prinzip-alles-goennen-und-trotzdem-sparen', titel: 'Das Gönn-dir-alles Prinzip: Alles gönnen und trotzdem sparen?' },
    { slug: 'vermoegensaufbau-fuer-extra-faule-tue-diese-eine-sache', titel: 'Vermögensaufbau für extra Faule: Tue diese EINE Sache' },
  ],
};

export const RUECKLAGEN: ThemenSeite = {
  pfad: '/ruecklagen-bilden/',
  name: 'Rücklagen bilden',
  h1: 'Rücklagen bilden: So planst du große Ausgaben, bevor sie dich überraschen',
  titel: 'Rücklagen bilden: große Ausgaben richtig planen',
  beschreibung:
    'Urlaub, Autoreparatur, jährliche Versicherung: Große Ausgaben sprengen nur ungeplant den Monat. So baust du Rücklagen auf – in drei einfachen Schritten.',
  teaser: 'Warum große Ausgaben den Monat sprengen – und wie du in drei Schritten Rücklagen dafür aufbaust.',
  folgen: [
    { slug: 'grosse-ausgaben-meistern-der-masterplan', titel: 'Große Ausgaben meistern - Der Masterplan' },
    { slug: 'ruecklagen-planung-fuer-extra-faule-tue-diese-eine-sache', titel: 'Rücklagen Planung für extra Faule: Tue diese EINE Sache' },
    { slug: 'der-showstopper-1-beim-sparen-vermoegensaufbau', titel: 'Der Showstopper #1 beim Sparen (& Vermögensaufbau)' },
    { slug: 'der-puffer-trick-so-waechst-dein-kontostand-von-allein', titel: 'Der Puffer-Trick – so wächst dein Kontostand von allein' },
    { slug: 'meine-10-minuten-finanzroutine-zum-jahreswechsel', titel: 'Meine 10-Minuten-Finanzroutine zum Jahreswechsel' },
  ],
};

export const SPONTANKAEUFE: ThemenSeite = {
  pfad: '/spontankaeufe-vermeiden/',
  name: 'Spontankäufe vermeiden',
  h1: 'Spontankäufe vermeiden: Warum du mehr ausgibst als geplant – und was wirklich hilft',
  titel: 'Spontankäufe vermeiden: 3 Fragen vor jedem Kauf',
  beschreibung:
    'Zu viele Spontankäufe? Meist fehlt keine Willenskraft, sondern ein kurzer Abstand. Drei Fragen vor jedem Kauf und was bei Sale und Ratenkauf hilft.',
  teaser: 'Warum so schnell gekauft ist – drei Fragen vor jedem Kauf, und was bei Sale und Ratenkauf hilft.',
  folgen: [
    { slug: 'ein-simpler-trick-gegen-unnoetige-spontankaeufe', titel: 'Ein simpler Trick gegen unnötige Spontankäufe' },
    { slug: 'das-konsum-hamsterrad-wie-du-dich-befreist-und-neu-ausrichtest', titel: 'Das Konsum-Hamsterrad: Wie du dich befreist und neu ausrichtest' },
    { slug: 'mein-impuls-damit-du-am-black-friday-als-gewinner-rausgehst', titel: 'Mein Impuls, damit du am Black Friday als Gewinner rausgehst' },
    { slug: 'ist-eine-0-prozent-finanzierung-wirklich-kostenlos-was-sie-dich-stattdessen-kostet', titel: 'Ist eine 0-Prozent-Finanzierung wirklich kostenlos? – Was sie dich stattdessen kostet' },
    { slug: 'du-kennst-deine-geldfresser-und-aenderst-trotzdem-nichts-warum', titel: 'Du kennst deine Geldfresser – und änderst trotzdem nichts. Warum?' },
  ],
};

export const KEINE_LUST: ThemenSeite = {
  pfad: '/keine-lust-auf-finanzen/',
  name: 'Keine Lust auf Finanzen',
  h1: 'Keine Lust auf Finanzen? Warum der Anfang wehtut – und wie es trotzdem leicht wird',
  titel: 'Keine Lust auf Finanzen? So fängst du trotzdem an',
  beschreibung:
    'Frust, Scham oder keine Motivation beim Thema Geld? Ganz normal. Warum der Anfang erst mal wehtut und wie du mit kleinen Schritten in Bewegung kommst.',
  teaser: 'Frust, Scham, keine Motivation: warum der Anfang wehtut – und wie du mit kleinen Schritten trotzdem startest.',
  folgen: [
    { slug: 'kein-bock-auf-finanzen-hoer-diese-folge', titel: 'Kein Bock auf Finanzen? Hör diese Folge!' },
    { slug: 'schaemst-du-dich-fuer-deine-finanzen-dann-hoer-das-hier', titel: 'Schämst du dich für deine Finanzen? Dann hör das hier.' },
    { slug: 'hinschauen-tut-weh-ueberwinde-den-finanz-frust', titel: 'Hinschauen tut weh? Überwinde den Finanz-Frust' },
    { slug: 'keine-motivation-fuer-geld-das-ist-der-wahre-grund', titel: 'Keine Motivation für Geld? Das ist der wahre Grund.' },
    { slug: 'der-stolperstein-beim-start-warum-finanzen-erstmal-weh-tun', titel: 'Der Stolperstein beim Start: Warum Finanzen erstmal weh tun' },
    { slug: 'finanzen-fuer-extra-faule-3-hebel-die-dir-kontrolle-ueber-dein-geld-geben', titel: 'Finanzen für extra Faule: 3 Hebel, die dir Kontrolle über dein Geld geben' },
  ],
};

export const GELDFRESSER: ThemenSeite = {
  pfad: '/geldfresser-finden/',
  name: 'Geldfresser finden',
  h1: 'Geldfresser finden: So erkennst du, wo dein Geld wirklich verloren geht',
  titel: 'Geldfresser finden: der eine Indikator, der zählt',
  beschreibung:
    'Geldfresser sind nicht dein Auto oder dein Hobby, sondern Ausgaben, die dir weniger bedeuten als das Geld. So findest du deine – ganz ohne Verzicht.',
  teaser: 'Was Geldfresser wirklich sind, der Denkfehler dabei – und wie du deine findest, ohne auf Liebgewonnenes zu verzichten.',
  folgen: [
    { slug: 'geldfresser-finden-der-denkfehler-den-fast-alle-machen', titel: 'Geldfresser finden: Der Denkfehler, den fast alle machen' },
    { slug: 'versteckte-geldfresser-aufdecken-der-einfachste-weg', titel: 'Versteckte Geldfresser aufdecken - der einfachste Weg' },
    { slug: 'was-sind-deine-geldfresser', titel: 'Was sind deine Geldfresser?' },
    { slug: 'die-goldene-regel-fuers-geldausgeben', titel: 'Die goldene Regel fürs Geldausgeben' },
    { slug: 'ploetzlich-700-euro-weniger-im-monat-was-du-jetzt-tun-solltest', titel: 'Plötzlich 700 Euro weniger im Monat? Was du jetzt tun solltest' },
  ],
};

export const BUDGET: ThemenSeite = {
  pfad: '/budget-planen/',
  name: 'Budget planen',
  h1: 'Budget planen: Warum Beobachten dich weiter bringt als feste Limits',
  titel: 'Budget planen? Warum Beobachten besser funktioniert',
  beschreibung:
    'Feste Budgets und Cash Stuffing geben Halt – aber du lernst wenig über dein Geld. Warum Beobachten statt Limitieren langfristig besser funktioniert.',
  teaser: 'Was Budgets und Cash Stuffing bringen, wo sie dich ausbremsen – und was langfristig besser funktioniert.',
  folgen: [
    { slug: 'warum-ich-keine-budgetplanung-empfehle', titel: 'Warum ich keine Budgetplanung empfehle' },
    { slug: 'sind-budgets-der-schluessel-zu-finanzieller-kontrolle', titel: 'Sind Budgets der Schlüssel zu finanzieller Kontrolle?' },
    { slug: 'cash-stuffing-hype-oder-hilfe', titel: 'Cash Stuffing – Hype oder Hilfe?' },
    { slug: 'bargeld-oder-kartenzahlung-was-ist-besser-fuers-haushaltsbuch', titel: 'Bargeld oder Kartenzahlung – was ist besser fürs Haushaltsbuch?' },
  ],
};

export const UMGANG: ThemenSeite = {
  pfad: '/umgang-mit-geld-lernen/',
  name: 'Umgang mit Geld lernen',
  h1: 'Umgang mit Geld lernen: Worauf es wirklich ankommt',
  titel: 'Umgang mit Geld lernen: 3 Stellschrauben, 5 Regeln',
  beschreibung:
    'Mit Geld umgehen lernt man selten in der Schule. Warum eine Finanz-Diät nicht hilft – und welche kleinen Stellschrauben und Regeln wirklich zählen.',
  teaser: 'Warum eine Finanz-Diät nicht hilft – drei kleine Stellschrauben, fünf Regeln und ein Prinzip für die Reihenfolge.',
  folgen: [
    { slug: 'umgang-mit-geld-lernen-nur-eine-sache-musst-du-wirklich-verstehen', titel: 'Umgang mit Geld lernen: Nur eine Sache musst du wirklich verstehen' },
    { slug: 'was-finanziell-erfolgreiche-menschen-anders-machen-3-kleine-stellschrauben', titel: 'Was finanziell erfolgreiche Menschen anders machen (3 kleine Stellschrauben)' },
    { slug: '3-typische-fehler-die-menschen-arm-halten', titel: '3 typische Fehler, die Menschen arm halten' },
    { slug: '5-finanzregeln-die-du-nie-brechen-solltest', titel: '5 Finanzregeln, die du nie brechen solltest' },
    { slug: 'das-flaschenhalsprinzip-fuer-deine-finanzen', titel: 'Das Flaschenhalsprinzip für deine Finanzen' },
  ],
};

export const IM_GRIFF: ThemenSeite = {
  pfad: '/finanzen-in-den-griff-bekommen/',
  name: 'Finanzen in den Griff bekommen',
  h1: 'Finanzen in den Griff bekommen: Wie lange es dauert – und woran du merkst, dass es wirkt',
  titel: 'Finanzen in den Griff bekommen: Wie lange dauert es?',
  beschreibung:
    'Finanzen in den Griff bekommen geht nicht über Nacht. Wie lange es realistisch dauert, woran du merkst, dass es wirkt – und warum viele zu früh aufhören.',
  teaser: 'Warum es schwerer ist, als es klingt, wie lange es realistisch dauert – und woran du merkst, dass du auf dem richtigen Weg bist.',
  folgen: [
    { slug: 'warum-es-so-schwer-ist-seine-finanzen-in-den-griff-zu-bekommen', titel: 'Warum es so schwer ist, seine Finanzen in den Griff zu bekommen' },
    { slug: 'wie-lange-dauert-es-bis-finanzen-spass-machen', titel: 'Wie lange dauert es, bis Finanzen Spaß machen?' },
    { slug: '7-zeichen-dass-du-finanziell-auf-dem-richtigen-weg-bist-obwohl-es-sich-nicht-so-anfuehlt', titel: '7 Zeichen, dass du finanziell auf dem richtigen Weg bist, obwohl es sich nicht so anfühlt' },
    { slug: '3-klare-anzeichen-dass-du-finanziell-auf-dem-richtigen-weg-bist', titel: '3 klare Anzeichen, dass du finanziell auf dem richtigen Weg bist' },
    { slug: 'du-machst-vieles-richtig-und-gibst-trotzdem-immer-wieder-auf', titel: 'Du machst vieles richtig – und gibst trotzdem immer wieder auf?' },
    { slug: 'wenn-du-gerade-zweifelst-5-gruende-deine-finanzen-zu-meistern', titel: 'Wenn du gerade zweifelst, 5 Gründe deine Finanzen zu meistern' },
  ],
};

export const ZIELE: ThemenSeite = {
  pfad: '/finanzielle-ziele-erreichen/',
  name: 'Finanzielle Ziele erreichen',
  h1: 'Finanzielle Ziele erreichen: Warum Härte selten hilft – und was stattdessen wirkt',
  titel: 'Finanzielle Ziele erreichen: Gewohnheiten statt Härte',
  beschreibung:
    'Finanzielle Ziele scheitern selten am Willen, sondern am Fokus. Warum neue Gewohnheiten mehr bringen als Härte – und wie du aus dem Mangelmodus kommst.',
  teaser: 'Warum der Fokus aufs Ergebnis oft scheitert, wie du aus dem Mangelmodus kommst – und in welcher Reihenfolge es klappt.',
  folgen: [
    { slug: 'du-erreichst-deine-finanziellen-ziele-nicht-dann-mach-das', titel: 'Du erreichst deine finanziellen Ziele nicht? Dann mach das!' },
    { slug: 'kein-finanzieller-fortschritt-trotz-gutem-einkommens', titel: 'Kein finanzieller Fortschritt, trotz gutem Einkommens?' },
    { slug: '3-schritte-zur-finanziellen-aufwaertsspirale', titel: '3 Schritte zur finanziellen Aufwärtsspirale' },
    { slug: 'raus-aus-dem-mangelmodus-3-schritte-zu-finanziellem-rueckenwind', titel: 'Raus aus dem Mangelmodus – 3 Schritte zu finanziellem Rückenwind' },
    { slug: 'aufs-gehalt-warten-der-fehler-der-dich-arm-haelt', titel: 'Aufs Gehalt warten – der Fehler, der dich arm hält' },
    { slug: 'neujahrsvorsatz-finanzen-fang-hier-an', titel: 'Neujahrsvorsatz Finanzen? Fang hier an.' },
  ],
};

export const SCHWANKEND: ThemenSeite = {
  pfad: '/schwankendes-einkommen/',
  name: 'Schwankendes Einkommen',
  h1: 'Schwankendes Einkommen: So bringst du trotzdem Ruhe in deine Finanzen',
  titel: 'Schwankendes Einkommen planen: Zahl dir ein festes Gehalt',
  beschreibung:
    'Schwankende Einnahmen machen Planung schwer. Warum du Geschäft und Privat trennen und dir selbst ein festes Gehalt zahlen solltest – und wie viel.',
  teaser: 'Warum schwankende Einnahmen die Planung so schwer machen – und wie dir ein festes Gehalt an dich selbst Ruhe bringt.',
  folgen: [
    { slug: 'wie-mit-schwankenden-einnahmen-umgehen', titel: 'Wie mit schwankenden Einnahmen umgehen?' },
    { slug: 'aufs-gehalt-warten-der-fehler-der-dich-arm-haelt', titel: 'Aufs Gehalt warten – der Fehler, der dich arm hält' },
  ],
};

export const themenseiten: ThemenSeite[] = [GELDPROBLEME, PARTNERSCHAFT, UEBERBLICK, SPAREN, RUECKLAGEN, SPONTANKAEUFE, KEINE_LUST, GELDFRESSER, BUDGET, UMGANG, IM_GRIFF, ZIELE, SCHWANKEND];

/** Die Themen-Seite, die auf einer Folge beruht (für „Passend zur Folge“). */
export const themaZurFolge = (slug: string) => themenseiten.find((t) => t.folgen.some((f) => f.slug === slug));
