// Berichte über Per und die App, die online nachlesbar sind (recherchiert
// 11/2026). Genutzt auf der Über- und der Presseseite. Belegbare Nennungen
// helfen Suchmaschinen und KI-Systemen, Per als Ansprechpartner fürs Thema
// einzuordnen. `eigen`: Link führt auf eine eigene Seite von geldverstehen.de.
export interface Bericht {
  medium: string;
  thema: string;
  titel: string;
  url: string;
  eigen?: boolean;
}

export const presse: Bericht[] = [
  {
    medium: 'stern TV',
    thema: 'Haushaltsbuch',
    titel: 'Bericht zur Sondersendung „So teuer ist Deutschland“',
    url: 'https://geldverstehen.de/stern-tv/',
    eigen: true,
  },
  {
    medium: 'BILD',
    thema: 'App-Test',
    titel: 'Digitales Haushaltsbuch: BILD testet Apps im Vergleich',
    url: 'https://www.bild.de/bild-plus/ratgeber/2023/ratgeber/digitales-haushaltsbuch-bild-testet-apps-im-vergleich-83484730.bild.html',
  },
  {
    medium: 'Berliner Zeitung',
    thema: 'Geld in der Partnerschaft',
    titel: 'Wie Paare Streit ums Geld vermeiden können',
    url: 'https://archiv.berliner-zeitung.de/ratgeber/verbraucher/geld/tipps-von-profis-wie-paare-streit-ums-geld-vermeiden-koennen-33257196',
  },
  {
    medium: 'Nordkurier',
    thema: 'Geld in der Partnerschaft',
    titel: 'So vermeiden Sie Streit um Geld',
    url: 'https://www.nordkurier.de/ratgeber/so-vermeiden-sie-streit-um-geld-0836043907.html',
  },
  {
    medium: 'ING',
    thema: 'Vermögensaufbau',
    titel: 'So klappt der Vermögensaufbau',
    url: 'https://www.ing.de/wissen/tipps-vermoegensaufbau/',
  },
  {
    medium: 'iphone-ticker.de',
    thema: 'App-Test',
    titel: 'OnePeek-App: Ein super-simples Haushaltsbuch aus Oldenburg',
    url: 'https://www.iphone-ticker.de/onepeek-ein-super-simples-haushaltsbuch-aus-oldenburg-188725/',
  },
];
