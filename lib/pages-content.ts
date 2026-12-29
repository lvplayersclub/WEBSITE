import type {Pair} from './types';
/**
 * Long-form texts for the extra pages. Format: blank line = paragraph, "## " = H2, "### " = H3, "- " = list item.
 * Edit here (GitHub) - these pages are not in the /admin editor.
 */
/** Founders page (texts from the client's current site, approved in preview v2). */
export const aboutHero={lv:{eyebrow:'KĀ VISS SĀKĀS.',sub:'Divi draugi, kas pēc gadiem ārzemēs atgriezās Latvijā un radīja Players Club.',ctaTitle:'UZ TIKŠANOS PLAYERS CLUB!',ctaText:'Gaidām jūs Krišjāņa Barona ielā 31 vai Vecrīgā, Jēkaba ielā 3/5, uz sportisku un jautri pavadītu laiku.'},en:{eyebrow:'HOW IT ALL STARTED.',sub:'Two friends who came back to Latvia after years abroad and created Players Club.',ctaTitle:'SEE YOU AT PLAYERS CLUB!',ctaText:'Come and see us at Krišjāņa Barona iela 31 or in Old Riga at Jēkaba iela 3/5 for a sporty, fun time.'}};
export const founders:{name:string;lv:string[];en:string[]}[]=[{"name": "Roberts Lejnieks", "lv": ["Pēc vidusskolas pabeigšanas zināju, ka sports manā dzīvē būs liela sastāvdaļa, tāpēc izvēlējos studēt LSPA par fizioterapeitu. Pēc studijām sapratu, ka vēlos ko vairāk, un aizbraucu uz gadu dzīvot uz Jaunzēlandi. Tas bija izaicinājumiem pilns laiks: strādāju 10 dažādos darbos, un vienā no tiem iepazinos ar superjahtu kapteini.", "Viņš iepazīstināja mani ar superjahtu industriju, un es sapratu, ka “tur redzu sevi”. Tur arī nokļuvu un strādāju par fizioterapeitu. Pēc 3 gadiem industrijā izdomāju, ka ir laiks atgriezties Latvijā un izveidot savu biznesu.", "Man vienmēr ir paticis sports un ballītes, tāpēc zināju, ka jātaisa kaut kas saistībā ar to. Satikos ar Kristapu, mēs runājām, un, apvienojot mūsu līdzīgo domāšanu, nonācām pie idejas par “Players Club”, kuru jūs redzat šodien."], "en": ["After finishing secondary school, I knew sport would be a big part of my life, so I studied physiotherapy at the Latvian Academy of Sport Education (LSPA). After graduating I wanted something more and moved to New Zealand for a year. It was a year full of challenges: I worked 10 different jobs, and in one of them I met a superyacht captain.", "He introduced me to the superyacht industry, and I knew straight away that I could see myself there. I made it happen and worked on superyachts as a physiotherapist. After 3 years in the industry, I decided it was time to come back to Latvia and start my own business.", "I have always loved sport and parties, so I knew it had to be something connected to both. I met Kristaps, we talked, and our shared way of thinking led us to the idea of Players Club, the place you see today."]}, {"name": "Kristaps Irbe", "lv": ["Vienmēr esmu zinājis, ka vēlos savu uzņēmumu. Gatavošanās šim brīdim aizņēma vairāk nekā 10 gadus. Šo laiku pavadīju mācoties, izmēģinot jaunas lietas un gūstot pieredzi visdažādākajās jomās, sākot ar celtniecību un beidzot ar tirdzniecību.", "Pēc 10 ārzemēs pavadītiem gadiem biju sailgojies pēc mājām. Veiksmīgas sakritības pēc arī Roberts bija atgriezies, un abi bijām gatavi izaicinājumam.", "Aktīvi, interesanti un jautri pavadīt laiku patīk ikvienam. Tādēļ, apvienojot mūsu idejas un liekot lietā zināšanas un pieredzi, radījām “Players Club”."], "en": ["I always knew I wanted my own company. Getting ready for that moment took me more than 10 years. I spent them learning, trying new things and gaining experience in all kinds of fields, from construction to sales.", "After 10 years abroad I was homesick. By lucky coincidence Roberts had come back too, and we were both ready for a challenge.", "Everyone likes spending time in an active, interesting and fun way. So we combined our ideas, put our knowledge and experience to work, and created Players Club."]}];
export const aboutArticle={url:'https://www.tvnet.lv/8214033/bez-pieredzes-bet-ar-grandiozam-ambicijam-players-club',lv:{lead:'Vairāk par Robertu un Kristapu un to, ',link:'kā radās Players Club',tail:'.'},en:{lead:'More about Roberts and Kristaps and ',link:'how Players Club started',tail:'.'}};

/** FAQ page - 11 questions (FAQPage schema is built from this list). */
export const faqItems:{q:Pair;a:Pair}[]=[{"q": {"lv": "No cik gadiem ir atļauts ienākt?", "en": "From what age is entry allowed?"}, "a": {"lv": "Pie mums ieeja ir no 14 gadiem, bet svētdienās no 10 gadiem. Piektdienu un sestdienu vakaros no 18:00 ieeja tikai no 18 gadiem. Paņem līdzi personu apliecinošu dokumentu.", "en": "Entry is from age 14, and from age 10 on Sundays. On Friday and Saturday evenings from 18:00, entry is 18+ only. Please bring your ID."}}, {"q": {"lv": "Kāds ir laika ierobežojums?", "en": "Is there a time limit?"}, "a": {"lv": "Samaksājot ieejas maksu, vari spēlēt visas klubā pieejamās spēles bez laika ierobežojuma līdz slēgšanai.", "en": "No. Your admission ticket lets you play every game at the club with no time limit until closing."}}, {"q": {"lv": "Vai ir nepieciešama iepriekšēja rezervācija?", "en": "Do I need to book in advance?"}, "a": {"lv": "Iepriekšēja rezervācija nav nepieciešama. Lielākai kompānijai var rezervēt VIP istabu Players Club XL Jēkaba ielā: mazā VIP istaba 150 €, lielā 170 €. No šīs summas 100 € var iztērēt bārā dzērieniem.", "en": "No booking is needed. For a larger group you can book a VIP room at Players Club XL on Jēkaba iela: the small VIP room is €150 and the large one €170. €100 of that can be spent at the bar on drinks."}}, {"q": {"lv": "Kur atrodamies?", "en": "Where are you located?"}, "a": {"lv": "Players Club Barona ielā: Krišjāņa Barona iela 31, Rīga. Players Club XL Vecrīgā: Jēkaba iela 3/5, Rīga.", "en": "Players Club on Barona Street: Krišjāņa Barona iela 31, Riga. Players Club XL in Old Riga: Jēkaba iela 3/5, Riga."}}, {"q": {"lv": "Ar ko atšķiras abas lokācijas?", "en": "How are the two locations different?"}, "a": {"lv": "Barona ielā ir kompaktāks klubs ar neona minigolfu. Players Club XL Vecrīgā ir lielāks, ar rodeo bulli, vairākiem bāriem un 3. stāva bāru, ko var īrēt privātiem pasākumiem.", "en": "Barona Street is a smaller club with neon mini golf. Players Club XL in Old Riga is bigger, with a rodeo bull, several bars and a third-floor bar you can hire for private events."}}, {"q": {"lv": "Kad darbojas rodeo bullis?", "en": "When can I ride the rodeo bull?"}, "a": {"lv": "Rodeo bullis darbojas katru dienu. Tas ir pieejams tikai Players Club XL Vecrīgā un ir iekļauts ieejas biļetē.", "en": "Every day. The rodeo bull is available at Players Club XL in Old Riga only and is included in admission."}}, {"q": {"lv": "Vai drīkst nākt ar savu ēdienu?", "en": "Can I bring my own food?"}, "a": {"lv": "Nē, jo pie mums var pasūtīt picas un uzkodas. Dzimšanas dienā drīkst atnest savu kūku.", "en": "No, because you can order pizzas and snacks at the club. You may bring a cake for your birthday."}}, {"q": {"lv": "Vai drīkst nākt ar mājdzīvniekiem?", "en": "Can I bring my pet?"}, "a": {"lv": "Jā, ja mājdzīvnieks ir labi audzināts un samērā mazs. Ņem vērā, ka mūzika ir ļoti skaļa un cilvēku var būt daudz.", "en": "Yes, if your pet is well-behaved and fairly small. Keep in mind that the music is very loud and it can get busy."}}, {"q": {"lv": "Vai ir auto stāvvieta?", "en": "Is there parking?"}, "a": {"lv": "Auto var novietot netālu no Players Club maksas stāvvietās. Svētdienās tās ir bez maksas.", "en": "You can park near Players Club, but the spaces are paid, except on Sundays."}}, {"q": {"lv": "Vai var norēķināties ar karti?", "en": "Can I pay by card?"}, "a": {"lv": "Jā, uz vietas var norēķināties ar bankas karti. Biļetes var iegādāties arī tiešsaistē pie izvēlētās lokācijas.", "en": "Yes, bank cards are accepted at the club. You can also buy tickets online for your chosen location."}}, {"q": {"lv": "Vai ir pieejamas dāvanu kartes?", "en": "Do you sell gift cards?"}, "a": {"lv": "Jā, dāvanu kartes var iegādāties pie mums uz vietas, un summu vari izvēlēties pats.", "en": "Yes, you can buy gift cards at the club and choose the amount yourself."}}];

export const contactIntro={lv:{eyebrow:'MĒS ESAM TEPAT.',sub:'Zvani, raksti vai nāc ciemos. Rezervācija parastam apmeklējumam nav vajadzīga.'},en:{eyebrow:'WE ARE RIGHT HERE.',sub:'Call, write or just drop by. No booking is needed for a regular visit.'}};
export const BANK='Citadele: LV66PARX0032902040002';

/** Intros for the 4 game category hubs (stop-slop applied). */
export const categoryIntro:Record<string,Pair>={
galda:{lv:`Galda spēles ir Players Club pamats. Pie mums vari uzspēlēt biljardu, klasisko un apaļo novusu, galda futbolu, galda hokeju, gaisa hokeju un galda tenisu. Vecrīgā tevi vēl gaida futbola biljards un minigolfa biljards, kur galda spēle satiek kāju vai golfa nūju.

Šīs spēles der jebkurai kompānijai. Divi cilvēki var aizvadīt ātru dueli pie gaisa hokeja, četri sadalās pāros pie galda futbola vai novusa, un pārējie gaida savu kārtu ar dzērienu rokā. Noteikumus zina gandrīz visi, tāpēc iesācējs var spēlēt pret pieredzējušu draugu, un spēle tik un tā paliek interesanta.

Viena ieejas biļete ļauj spēlēt visas kluba spēles bez laika ierobežojuma. Zem katras spēles redzi, kurā klubā tā pieejama: Barona ielā, Vecrīgā vai abos.`,
en:`Table games are the core of Players Club. You can play pool, classic and round novuss, foosball, table hockey, air hockey and table tennis. In Old Riga you also get football pool and minigolf pool, where a table game meets your feet or a golf club.

These games suit any group. Two of you can settle a quick duel at air hockey, four can pair up at foosball or novuss, and the rest wait their turn with a drink. Almost everyone knows the rules, so a beginner can take on an experienced friend and the game still stays close.

One entry ticket covers every game at the venue with no time limit. Each card shows where you'll find the game: Barona Street, Old Riga or both.`},
sporta:{lv:`Ja gribi kustēties, sāc ar šīm spēlēm. Barona ielā tevi gaida neona minigolfs telpās, kur vienā spēlē piedalās līdz astoņiem cilvēkiem. Vecrīgā vari pārbaudīt līdzsvaru uz mehāniskā rodeo buļļa, mest pa hokeja vārtiem un spēlēt minigolfa Four in a Row.

Šautriņas, basketbola Four in a Row un sēžamais futbols ir abos klubos. Tām vajag precīzu roku un ātru reakciju, un rezultāts mainās ar katru metienu. Ja kompānijā kāds saka, ka ir labākais, šeit to var pārbaudīt dažās minūtēs.

Rodeo bullis Players Club XL darbojas katru dienu. Visām spēlēm pietiek ar vienu ieejas biļeti, un spēlēt vari bez laika ierobežojuma.`,
en:`Want to move? Start with these games. On Barona Street you'll find indoor neon mini golf, where up to eight people play one round together. In Old Riga you can test your balance on the mechanical rodeo bull, shoot at the hockey goal and play Minigolf Four in a Row.

Darts, Basketball Four in a Row and sit-down soccer are at both venues. They take aim and quick reactions, and the score swings with every throw. If someone in your group claims to be the best, you can check it here in a few minutes.

The rodeo bull at Players Club XL runs every day. One entry ticket covers every game, and you can play with no time limit.`},
arkades:{lv:`Šajā sadaļā ir spēles ar ekrāniem, stūrēm un pogām. Uz liela ekrāna vari spēlēt PlayStation 5 vai Xbox, sēsties auto simulatorā un uzstādīt ātrāko apļa laiku vai izmēģināt klasiskās un modernās arkādes spēles.

Let's Goal mašīna ir futbola duelis diviem, kur tu vienlaikus uzbrūc un sargā vārtus. MMA mašīna pārbauda reakciju: trāpi zaļajām gaismiņām, izvairies no sarkanajām un pārspēj drauga rekordu. Abas der kā iesildīšanās, kamēr kompānija ierodas.

Visas šīs spēles ir abos klubos, Barona ielā un Vecrīgā. Ieejas biļete sedz visu, tāpēc vari spēlēt tik raundu, cik gribi.`,
en:`This section covers the games with screens, wheels and buttons. Play PlayStation 5 or Xbox on a big screen, take a seat in the racing simulator and set the fastest lap, or try the retro and modern arcade machines.

The Let's Goal machine is a football duel for two, where you attack and defend at the same time. The MMA machine tests your reflexes: hit the green lights, dodge the red ones and beat your friend's score. Both work well as a warm-up while the rest of your group arrives.

You'll find all of these games at both venues, Barona Street and Old Riga. Your entry ticket covers everything, so play as many rounds as you like.`},
prata:{lv:`Ne katrai spēlei vajag ātras rokas. Prāta spēles ir mierīgāks raunds starp aktīvajām spēlēm, kad gribi apsēsties, iedzert un padomāt par nākamo gājienu.

Players Club XL Vecrīgā vari izspēlēt šaha partiju bez šaha kluba klusuma un uzspēlēt kuģīšus uz īsta spēles galda, nevis uz rūtiņu lapas. Barona ielā tevi gaida riču-raču, galda spēle, ko daudzi iemācījās pie ģimenes galda un kas ar draugiem joprojām izraisa strīdus.

Šīs spēles der pāriem, kolēģiem un draugiem, kuri grib sarunāties spēles laikā. Ieejas biļete sedz arī tās, un spēlēt vari bez laika ierobežojuma.`,
en:`Not every game needs fast hands. Board games give you a calmer round between the active ones, when you want to sit down, have a drink and think about your next move.

At Players Club XL in Old Riga you can play chess without the silence of a chess club and play Battleships on a real game board instead of squared paper. On Barona Street you'll find Ludo, known in Latvia as Riču-raču, the board game many of us learned at the family table and still argue over with friends.

These games suit couples, colleagues and friends who want to talk while they play. Your entry ticket covers them too, with no time limit.`}
};

export const gamesHubIntro:Pair={lv:'Players Club ir 25 spēles: galda spēles, sporta un aktīvās spēles, arkādes, konsoles un prāta spēles. Daļa spēļu ir abos klubos, daļa tikai vienā, tāpēc pie katras spēles redzams, kur to atrast. Viena biļete ļauj spēlēt visas kluba spēles bez laika ierobežojuma.',en:'Players Club has 25 games: table games, sports and active games, arcade, consoles and board games. Some games are at both venues and some at only one, so every card shows where to find it. One ticket lets you play every game at the venue with no time limit.'};
export const gamesHubMore:Pair={lv:`## Spēles Barona ielā

Krišjāņa Barona ielā 31 ir 17 spēles, tostarp neona minigolfs un riču-raču, kas pieejami tikai šeit.

## Spēles Vecrīgā (Players Club XL)

Jēkaba ielā 3/5 ir 23 spēles. Tikai šeit atradīsi mehānisko rodeo bulli, futbola biljardu, klasisko novusu, hokeja vārtus, šahu, kuģīšus un abas minigolfa spēles.

## Kā darbojas biļete

Nopērc biļeti tiešsaistē vai uz vietas un spēlē, cik ilgi vēlies. Rezervācija nav vajadzīga. Ieeja no 14 gadu vecuma, svētdienās no 10 gadu vecuma. Piektdienās un sestdienās no 18:00 ieeja tikai no 18 gadiem.`,en:`## Games on Barona Street

Krišjāņa Barona iela 31 has 17 games, including neon mini golf and Ludo (Riču-raču), which you'll only find here.

## Games in Old Riga (Players Club XL)

Jēkaba iela 3/5 has 23 games. Only here: the mechanical rodeo bull, football pool, classic novuss, hockey goal, chess, battleships and both minigolf games.

## How the ticket works

Buy a ticket online or at the door and play as long as you like. No booking needed. Entry from age 14, and from age 10 on Sundays. On Fridays and Saturdays from 18:00, 18+ only.`};

/** Privacy policy - DRAFT for the client / lawyer to confirm before launch (stop-slop applied). */
export const privacyText:Pair={
lv:`Šī privātuma politika skaidro, kā SIA "RLKIVD" apstrādā tavus personas datus, kad tu izmanto vietni lvplayersclub.lv, sazinies ar mums vai apmeklē Players Club klubus.

## Pārzinis

SIA "RLKIVD", reģ. nr. LV40203518919, juridiskā adrese: Druvienas iela 18-20, Rīga, LV-1079. E-pasts privātuma jautājumiem: lvplayersclub@gmail.com, tālrunis +371 28775132.

## Kādus datus mēs apstrādājam

- Saziņas dati: vārds, e-pasts, tālrunis un ziņas saturs, ja tu mums raksti, zvani vai izmanto pasākuma pieprasījuma vai pieteikšanās pogu. Vietnes formas nosūta tavu ziņu uz mūsu e-pastu ar pakalpojuma Web3Forms starpniecību. Mēs saņemam tikai to, ko tu ieraksti formā.
- Pasākumu un VIP telpu rezervāciju dati: datums, cilvēku skaits, kontaktpersona un maksājuma informācija rēķinam.
- Vietnes lietošanas dati: ja tu piekrīti analītikas sīkdatnēm, Google Analytics 4 apkopo informāciju par apmeklētajām lapām, ierīci un aptuveno atrašanās vietu.
- Biļešu pirkumi: biļetes pārdod shop.aula.lv. Šos datus apstrādā biļešu tirgotājs saskaņā ar savu privātuma politiku.

## Kāpēc un uz kāda pamata

- Lai atbildētu uz taviem jautājumiem un sagatavotu piedāvājumu: mūsu leģitīmās intereses un līguma noslēgšana (VDAR 6. panta 1. punkta b) un f) apakšpunkts).
- Lai izpildītu rezervāciju un izrakstītu rēķinu: līgums un juridisks pienākums (b) un c) apakšpunkts).
- Lai uzlabotu vietni ar analītiku: tava piekrišana (a) apakšpunkts). Piekrišanu vari atsaukt jebkurā brīdī.

## Sīkdatnes

- Nepieciešamās: vietne tavā pārlūkā saglabā sīkdatņu izvēli (pc-consent-v1). Bez tās vietne nevar atcerēties tavu izvēli.
- Analītikas: Google Analytics 4 (_ga, _ga_*) ielādējas tikai pēc tavas piekrišanas. Glabāšanas ilgums - līdz 14 mēnešiem.
- Trešo pušu saturs: Google Maps kartes un saites uz Instagram, Facebook un TikTok var iestatīt šo pakalpojumu sīkdatnes, kad tu tās atver.

Savu izvēli vari mainīt jebkurā brīdī ar saiti "Sīkdatņu iestatījumi" lapas kājenē.

## Cik ilgi glabājam datus

- Saziņa un piedāvājumi: līdz 2 gadiem pēc pēdējās saziņas.
- Rēķini un grāmatvedības dokumenti: tik ilgi, cik prasa Latvijas grāmatvedības likumi (līdz 5 gadiem).
- Analītikas dati: līdz 14 mēnešiem.

## Kam nododam datus

Datus redz tikai Players Club komanda. Mēs izmantojam šādus pakalpojumu sniedzējus: Google (e-pasts, Analytics, Maps), Cloudflare (vietnes mitināšana), Web3Forms (formu nosūtīšana) un grāmatvedības pakalpojumu sniedzēju. Daži no tiem var apstrādāt datus ārpus ES, izmantojot ES standarta līguma klauzulas vai ES-ASV datu privātuma regulējumu.

## Tavas tiesības

Tev ir tiesības piekļūt saviem datiem, tos labot, dzēst, ierobežot apstrādi, iebilst pret apstrādi un saņemt savus datus pārnesamā formātā. Ja apstrāde balstās uz piekrišanu, vari to atsaukt. Raksti uz lvplayersclub@gmail.com, un mēs atbildēsim mēneša laikā.

Ja uzskati, ka mēs apstrādājam datus nepareizi, vari iesniegt sūdzību Datu valsts inspekcijai (www.dvi.gov.lv).

## Izmaiņas

Mēs varam atjaunināt šo politiku. Jaunākā versija vienmēr ir šajā lapā.

Pēdējās izmaiņas: 2026. gada decembris.`,
en:`This privacy policy explains how SIA "RLKIVD" processes your personal data when you use lvplayersclub.lv, contact us or visit a Players Club venue.

## Controller

SIA "RLKIVD", reg. no. LV40203518919, legal address: Druvienas iela 18-20, Riga, LV-1079. Privacy contact: lvplayersclub@gmail.com, phone +371 28775132.

## What data we process

- Contact data: your name, email, phone and message when you write to us, call us or use the event enquiry or sign-up button. The website forms send your message to our email through the Web3Forms service. We only receive what you type into the form.
- Event and VIP room bookings: date, group size, contact person and payment details for the invoice.
- Website usage data: if you accept analytics cookies, Google Analytics 4 collects data about the pages you visit, your device and approximate location.
- Ticket purchases: tickets are sold on shop.aula.lv. The ticket seller processes that data under its own privacy policy.

## Why and on what legal basis

- To answer your questions and prepare an offer: our legitimate interests and steps before a contract (GDPR Article 6(1)(b) and (f)).
- To fulfil a booking and issue an invoice: contract and legal obligation (Article 6(1)(b) and (c)).
- To improve the website with analytics: your consent (Article 6(1)(a)). You can withdraw consent at any time.

## Cookies

- Necessary: the site stores your cookie choice in your browser (pc-consent-v1). Without it the site can't remember your choice.
- Analytics: Google Analytics 4 (_ga, _ga_*) loads only after you consent. Retention: up to 14 months.
- Third-party content: Google Maps and links to Instagram, Facebook and TikTok may set those services' cookies when you open them.

You can change your choice at any time with the "Cookie settings" link in the footer.

## How long we keep data

- Messages and offers: up to 2 years after our last contact.
- Invoices and accounting records: as long as Latvian accounting law requires (up to 5 years).
- Analytics data: up to 14 months.

## Who we share data with

Only the Players Club team sees your data. We use these service providers: Google (email, Analytics, Maps), Cloudflare (website hosting), Web3Forms (form delivery) and our accounting provider. Some of them may process data outside the EU under the EU Standard Contractual Clauses or the EU-US Data Privacy Framework.

## Your rights

You can ask to access, correct or delete your data, restrict or object to processing, and receive your data in a portable format. Where we rely on consent, you can withdraw it. Write to lvplayersclub@gmail.com and we'll reply within one month.

If you think we handle your data wrongly, you can complain to the Data State Inspectorate of Latvia (www.dvi.gov.lv).

## Changes

We may update this policy. You'll always find the latest version on this page.

Last updated: December 2026.`};

/** Website terms - DRAFT for the client / lawyer to confirm before launch (stop-slop applied). */
export const termsText:Pair={
lv:`Šie noteikumi attiecas uz vietnes lvplayersclub.lv lietošanu. Vietni pārvalda SIA "RLKIVD", reģ. nr. LV40203518919, Druvienas iela 18-20, Rīga, LV-1079.

## Vietnes lietošana

Tu vari izmantot vietni, lai uzzinātu par Players Club spēlēm, klubiem, cenām un pasākumiem. Nelieto vietni nelikumīgiem mērķiem un nemēģini traucēt tās darbību.

## Biļetes un apmeklējums

Biļetes pārdod shop.aula.lv, un pirkumam piemēro biļešu tirgotāja noteikumus. Klubos ievēro iekšējās kārtības noteikumus: ieeja no 14 gadu vecuma (svētdienās no 10 gadu vecuma), piektdienās un sestdienās no 18:00 tikai 18+, līdzi jāņem personu apliecinošs dokuments. Savu ēdienu ienest nedrīkst, izņemot dzimšanas dienas torti. Vairāk - lapā BUJ.

## Informācijas precizitāte

Mēs cenšamies uzturēt aktuālas cenas, darba laikus un pasākumu informāciju. Ja informācija mainās, spēkā ir tā, ko tev sniedz kluba komanda uz vietas.

## Autortiesības

Vietnes teksti, fotogrāfijas, logo un dizains pieder SIA "RLKIVD" vai tā partneriem. Neizmanto tos bez mūsu rakstiskas atļaujas.

## Saites uz citām vietnēm

Vietnē ir saites uz biļešu veikalu, Google Maps un sociālajiem tīkliem. Par šo vietņu saturu un privātuma praksi atbild to īpašnieki.

## Atbildības ierobežojums

Mēs neatbildam par zaudējumiem, kas rodas no vietnes lietošanas vai īslaicīgas nepieejamības, ciktāl to pieļauj Latvijas tiesību akti.

## Piemērojamie tiesību akti

Šiem noteikumiem piemēro Latvijas Republikas tiesību aktus. Jautājumus sūti uz lvplayersclub@gmail.com.

Pēdējās izmaiņas: 2026. gada decembris.`,
en:`These terms cover the use of lvplayersclub.lv. SIA "RLKIVD", reg. no. LV40203518919, Druvienas iela 18-20, Riga, LV-1079, runs the website.

## Using the website

You may use the website to learn about Players Club games, venues, prices and events. Don't use it for unlawful purposes or try to disrupt how it works.

## Tickets and visits

Tickets are sold on shop.aula.lv, and the ticket seller's terms apply to your purchase. At the venues our house rules apply: entry from age 14 (from age 10 on Sundays), 18+ only on Fridays and Saturdays from 18:00, and please bring ID. You can't bring your own food, except a birthday cake. See the FAQ for more.

## Accuracy

We keep prices, opening hours and event details up to date. If anything changes, the information the venue team gives you on site applies.

## Copyright

The texts, photos, logo and design on this website belong to SIA "RLKIVD" or its partners. Don't use them without our written permission.

## Links to other websites

The website links to the ticket shop, Google Maps and social networks. Their owners are responsible for their content and privacy practices.

## Limitation of liability

To the extent Latvian law allows, we are not liable for losses arising from using the website or from it being temporarily unavailable.

## Applicable law

The laws of the Republic of Latvia apply to these terms. Send questions to lvplayersclub@gmail.com.

Last updated: December 2026.`};
