import type {Location,Pair} from './types';
export type Lang='lv'|'en';
export const SITE_URL='https://lvplayersclub.lv';
export const PHONE='+371 28775132';
export const PHONE_2='+371 22089588';
export const EMAIL='lvplayersclub@gmail.com';
export const COMPANY={name:'SIA "RLKIVD"',reg:'LV40203518919',address:'Druvienas iela 18-20, Rīga, LV-1079'};

/** Static pages: key -> LV path, EN path. Paths have no trailing slash (except the LV homepage "/"). */
export const pages={
 home:{lv:'/',en:'/en'},
 games:{lv:'/speles',en:'/en/games'},
 party:{lv:'/pasakumi',en:'/en/events'},
 news:{lv:'/aktualitates',en:'/en/happenings'},
 drinks:{lv:'/edienkarte',en:'/en/menu'},
 hours:{lv:'/darba-laiks',en:'/en/opening-hours'},
 about:{lv:'/idejas-autori',en:'/en/founders'},
 faq:{lv:'/faq',en:'/en/faq'},
 contact:{lv:'/sazinaties',en:'/en/contact'},
 privacy:{lv:'/privatuma-politika',en:'/en/privacy-policy'},
 terms:{lv:'/terms-conditions',en:'/en/terms-and-conditions'}
} as const;
export type PageKey=keyof typeof pages;

/** Game category hub pages (URLs never change the game URLs themselves). */
export const categories=[
 {id:'galda',slug:{lv:'galda-speles',en:'table-games'},name:{lv:'Galda spēles',en:'Table Games'}},
 {id:'sporta',slug:{lv:'sporta-speles',en:'sports-games'},name:{lv:'Sporta un aktīvās spēles',en:'Sports and Active Games'}},
 {id:'arkades',slug:{lv:'arkades-un-konsoles',en:'arcade-and-consoles'},name:{lv:'Arkādes, konsoles un simulatori',en:'Arcade, Consoles and Simulators'}},
 {id:'prata',slug:{lv:'prata-speles',en:'board-games'},name:{lv:'Prāta un galda spēles',en:'Board and Strategy Games'}}
] as const;
export type Category=(typeof categories)[number];
export function categoryPath(c:Category,lang:Lang){return lang==='lv'?'/speles/'+c.slug.lv:'/en/games/'+c.slug.en}

export function locName(l:Location,lang:Lang){return lang==='en'&&l.nameEn?l.nameEn:l.name}
export function abs(path:string){return SITE_URL+(path==='/'?'/':path)}

/** SEO for static pages (titles <= 60 chars, descriptions 110-160 chars). */
export const pageSeo:Record<string,{title:Pair;description:Pair;h1:Pair}>={
 home:{title:{lv:'Players Club Rīga - izklaides centrs un spēļu istaba',en:'Players Club Riga - Entertainment Centre and Game Room'},description:{lv:'Izklaides centrs Rīgas centrā: biljards, novuss, rodeo bullis, neona minigolfs, arkādes un vēl. Viena biļete, spēlē bez laika ierobežojuma.',en:'Entertainment centre in central Riga: pool, novuss, rodeo bull, neon mini golf, arcade and more. One ticket, play with no time limit.'},h1:{lv:'Izklaides centrs Rīgā',en:'Entertainment Centre in Riga'}},
 games:{title:{lv:'Spēles - 25 aktivitātes Rīgas centrā | Players Club',en:'Games - 25 Activities in Central Riga | Players Club'},description:{lv:'Visas Players Club spēles vienuviet. Uzzini, kurā klubā tās pieejamas: Barona ielā vai Vecrīgā, un filtrē pēc vietas un spēlētāju skaita.',en:'Every Players Club game in one place. See where each one is available, Barona Street or Old Riga, and filter by venue and players.'},h1:{lv:'Spēles',en:'Games'}},
 party:{title:{lv:'Korporatīvie un privātie pasākumi Rīgā | Players Club',en:'Corporate and Private Events in Riga | Players Club'},description:{lv:'Komandas saliedēšana, dzimšanas dienas un ballītes Rīgas centrā. 25 spēles, VIP telpas un bārs abos klubos. Pieprasi piedāvājumu.',en:'Team building, birthdays and parties in central Riga. 25 games, VIP rooms and a bar at both venues. Send us an enquiry for an offer.'},h1:{lv:'Korporatīvie un privātie pasākumi',en:'Corporate and Private Events'}},
 news:{title:{lv:'Pasākumu saraksts - notikumi Rīgā | Players Club',en:"What's On - Events Calendar | Players Club Riga"},description:{lv:'Players Club pasākumu saraksts: turnīri, beer pong vakari un tematiskās ballītes abos klubos Rīgā. Apskati kalendāru un piesakies.',en:'Players Club events calendar: tournaments, beer pong nights and theme parties at both venues in Riga. See the dates and sign up.'},h1:{lv:'Pasākumu saraksts',en:'Events Calendar'}},
 drinks:{title:{lv:'Ēdienkarte - picas, uzkodas un dzērieni | Players Club',en:'Menu - Pizza, Snacks and Drinks | Players Club Riga'},description:{lv:'Players Club ēdienkarte: picas, uzkodas un dzērieni starp spēlēm. Apskati piedāvājumu abos klubos Rīgā un pasūti bārā.',en:"Players Club menu: pizza, snacks and drinks between games. See what's on offer at both venues in Riga and order at the bar."},h1:{lv:'Ēdienkarte',en:'Menu'}},
 hours:{title:{lv:'Darba laiks | Players Club Rīgā - abi klubi',en:'Opening Hours | Players Club Riga'},description:{lv:'Players Club darba laiks Barona ielā un Vecrīgā. Strādājam katru dienu. Pārbaudi laikus pirms apmeklējuma un plāno vakaru.',en:'Opening hours for Players Club on Barona Street and Players Club XL in Old Riga. Open every day. Check the times before you visit.'},h1:{lv:'Darba laiks',en:'Opening Hours'}},
 about:{title:{lv:'Idejas autori - Players Club dibinātāji Rīgā',en:'Founders - The Story of Players Club Riga'},description:{lv:'Iepazīsti Players Club dibinātājus Robertu Lejnieku un Kristapu Irbi un uzzini, kā radās klubs, kas apvieno sportu un ballīti.',en:'Meet Players Club founders Roberts Lejnieks and Kristaps Irbe and learn how they built a Riga games club that mixes sport and party.'},h1:{lv:'Idejas autori',en:'Founders'}},
 faq:{title:{lv:'Biežāk uzdotie jautājumi | Players Club Rīgā',en:'FAQ - Age Limits, Tickets and More | Players Club'},description:{lv:'Vecuma ierobežojumi, biļetes, rezervācijas, ēdiens, mājdzīvnieki un stāvvieta. Atbildes uz biežākajiem jautājumiem par Players Club.',en:'Age limits, tickets, bookings, food, pets and parking. Answers to the most common questions about visiting Players Club in Riga.'},h1:{lv:'Biežāk uzdotie jautājumi',en:'Frequently Asked Questions'}},
 contact:{title:{lv:'Sazinies ar mums | Players Club Rīgā',en:'Contact Us | Players Club Riga'},description:{lv:'Sazinies ar Players Club: tālrunis, e-pasts un abu klubu adreses Rīgā, Krišjāņa Barona iela 31 un Jēkaba iela 3/5.',en:'Contact Players Club: phone, email and the addresses of both venues in Riga, Krišjāņa Barona iela 31 and Jēkaba iela 3/5.'},h1:{lv:'Sazinies ar mums',en:'Contact Us'}},
 privacy:{title:{lv:'Privātuma politika | Players Club',en:'Privacy Policy | Players Club'},description:{lv:'Players Club privātuma politika: kādus personas datus apstrādā SIA RLKIVD, kā tiek izmantotas sīkdatnes un kādas ir tavas tiesības.',en:'Players Club privacy policy: what personal data SIA RLKIVD processes, how cookies are used and what rights you have under GDPR.'},h1:{lv:'Privātuma politika',en:'Privacy Policy'}},
 terms:{title:{lv:'Noteikumi un nosacījumi | Players Club',en:'Terms and Conditions | Players Club'},description:{lv:'Players Club mājaslapas lietošanas noteikumi: atļautā lietošana, autortiesības, atbildības ierobežojums un piemērojamie Latvijas tiesību akti.',en:'Players Club website terms: permitted use, copyright, limitation of liability and the Latvian law that applies to the site and visits.'},h1:{lv:'Noteikumi un nosacījumi',en:'Terms and Conditions'}},
 'cat-galda':{title:{lv:'Galda spēles Rīgā - biljards, novuss, hokejs | Players Club',en:'Table Games in Riga - Pool, Novuss, Hockey | Players Club'},description:{lv:'Galda spēles Rīgā: biljards, klasiskais un apaļais novuss, galda futbols, galda un gaisa hokejs, galda teniss. Viena biļete visām spēlēm.',en:'Table games in Riga: pool, classic and round novuss, foosball, table and air hockey, table tennis. One ticket covers every game.'},h1:{lv:'Galda spēles',en:'Table Games'}},
 'cat-sporta':{title:{lv:'Sporta un aktīvās spēles Rīgā | Players Club',en:'Sports and Active Games in Riga | Players Club'},description:{lv:'Aktīvās spēles Rīgā: neona minigolfs, rodeo bullis, šautriņas, hokeja vārti un basketbols. Viena biļete, spēlē bez laika ierobežojuma.',en:'Active games in Riga: neon mini golf, a rodeo bull, darts, hockey goal and basketball. One ticket, play with no time limit.'},h1:{lv:'Sporta un aktīvās spēles',en:'Sports and Active Games'}},
 'cat-arkades':{title:{lv:'Arkādes, PS5, Xbox un simulatori Rīgā | Players Club',en:'Arcade, PS5, Xbox and Simulators in Riga | Players Club'},description:{lv:'Arkādes spēles, PlayStation 5, Xbox, auto simulators un reakcijas mašīnas Rīgā. Abos Players Club klubos, viena biļete visām spēlēm.',en:'Arcade games, PlayStation 5, Xbox, a racing simulator and reaction machines in Riga. At both Players Club venues, one ticket for all.'},h1:{lv:'Arkādes, konsoles un simulatori',en:'Arcade, Consoles and Simulators'}},
 'cat-prata':{title:{lv:'Prāta un galda spēles Rīgā - šahs, kuģīši | Players Club',en:'Board Games in Riga - Chess, Battleships | Players Club'},description:{lv:'Prāta spēles Rīgā: šahs, kuģīši un riču-raču. Mierīgāks raunds starp aktīvajām spēlēm, viena biļete visām Players Club spēlēm.',en:'Board games in Riga: chess, Battleships and Ludo. A calmer round between the active games, with one ticket for every Players Club game.'},h1:{lv:'Prāta un galda spēles',en:'Board and Strategy Games'}}
};

/**
 * 301 redirects from the old WordPress site (and old new-site paths) to the new URLs.
 * Keys are lower-case paths without a trailing slash. Game and topic redirects are built in redirectFor().
 */
export const staticRedirects:Record<string,string>={
 '/2024/01/26/playersclublv':'/lokacijas/barona','/en/2024/01/26/playersclublv':'/en/locations/barona',
 '/topic/barona-iela':'/lokacijas/barona','/topic/vecriga':'/lokacijas/xl','/en/topic/barona-iela':'/en/locations/barona','/en/topic/vecriga':'/en/locations/xl',
 '/barona-iela':'/lokacijas/barona','/vecriga-players-club-xl':'/lokacijas/xl','/en/barona-street':'/en/locations/barona','/en/players-club-xl-old-riga':'/en/locations/xl',
 '/par-autoru':'/idejas-autori','/par-mums':'/idejas-autori','/en/par-autoru':'/en/founders','/en/about-us':'/en/founders','/en/about':'/en/founders',
 '/kontakti':'/sazinaties','/en/sazinaties':'/en/contact',
 '/en/darba-laiks':'/en/opening-hours','/en/edienkarte':'/en/menu','/dzerienkarte':'/edienkarte','/en/drinks':'/en/menu',
 '/en/aktualitates':'/en/happenings','/en/whats-on':'/en/happenings',
 '/en/privatuma-politika':'/en/privacy-policy','/en/terms-conditions':'/en/terms-and-conditions',
 '/en/speles':'/en/games',
 '/cenas':'/#cenas','/en/prices':'/en#cenas','/en/cenas':'/en#cenas',
 '/forsakas-izklaides-vietas-riga-sobrid':'/',
 '/blogs':'/','/en/blog':'/en'
};
/** Live-site LV game slugs that differ from the new site. */
export const legacyGameSlugs:Record<string,string>={'sautrinu-mesana':'sautrinas','mehaniskais-rodeo-bullis':'rodeo-bullis','playstation-5':'playstation','arkades-videospeles':'arkades','klasiskais-novuss':'novuss'};

