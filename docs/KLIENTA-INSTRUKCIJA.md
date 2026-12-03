# Players Club mājaslapa - instrukcija klientam

Lapu maini pats administrācijā. Koda zināšanas nav vajadzīgas.

## Kā ieiet

1. Atver `https://lvplayersclub.lv/entry/admin`.
2. Ievadi admina lietotājvārdu un paroli (tos glabā paroļu pārvaldniekā, nesūti e-pastā vai čatā).
3. Pēc izmaiņām vienmēr spied **"Saglabāt un publicēt"**. Lapā izmaiņas parādās ne vēlāk kā pēc 2 minūtēm.

## Pasākumu kalendārs (cilne "Kalendārs")

Katram pasākumam aizpildi:

| Lauks | Piemērs | Obligāts |
|---|---|---|
| Datums | 2026-12-12 | jā |
| Sākums | 21:00 | jā |
| Beigas | 00:30 (ja nav, kalendārs pieņem 3 stundas) | nē |
| Nosaukums LV un EN | Beer pong turnīrs / Beer pong tournament | jā |
| Klubs | Players Club XL Vecrīgā vai Players Club Barona ielā | jā |
| Veids (krāsa) | Turnīrs = sarkans, Beer pong = dzeltens, Īpašais vakars = oranžs | jā |
| Īss apraksts LV/EN | Komandas pa 2, balvas labākajiem | nē |
| Cena / ieejas noteikumi | Ieeja ar parasto biļeti | nē |
| Kā pieteikties | Raksti mums vai piesakies uz vietas | nē |
| Saite | https://... (ja tukša, "Pieteikties" atver e-pastu uz lvplayersclub@gmail.com) | nē |
| Rādīt joslā | Atzīmē, ja pasākumam jāparādās slīdošajā joslā zem video. Tas parādās 14 dienas pirms pasākuma, ar pogu "Pieteikties" | nē |

Atzīmē **"Redzams mājaslapā"** un saglabā. Lapā redzami tikai nākamie pasākumi, sākumlapā pirmie 5. Apmeklētājs var nospiest "Pievienot kalendāram" (iPhone, Android, Outlook kalendārs) vai "Pieteikties".

**Ja kalendāru aizpilda RealRank:** atsūtiet visa nākamā mēneša sarakstu pirms mēneša sākuma ar augstāk minēto informāciju katram pasākumam.

## Slīdošā josla zem video (cilne "Paziņojumi")

Josla sākumlapā zem video rāda svarīgāko: slēgšanu, īsāku darba laiku, tuvāko pasākumu. Ja nav neviena aktīva paziņojuma, josla neparādās.

| Lauks | Piemērs | Obligāts |
|---|---|---|
| Veids | Paziņojums = balts (darba laiks), Svarīgi = sarkans ar "!" (slēgts), Pasākums = dzeltens | jā |
| Teksts LV un EN | Piektdien, 5. decembrī, strādājam līdz 17:00 / Friday 5 December we close at 17:00 | jā |
| Rādīt no / līdz | 2026-12-01 / 2026-12-05 (pēdējā dienā vēl redzams, nākamajā pazūd pats) | nē |
| Saite pogai | https://..., mailto:... vai /pasakumi. Bez saites pogas nav, tikai teksts | nē |
| Pogas teksts LV/EN | Pieteikties / Sign up (ja tukšs: Pieteikties vai Uzzināt vairāk) | nē |

Atzīmē **"Redzams joslā"** un saglabā. Josla vispirms rāda sarkanos, tad baltos, tad dzeltenos paziņojumus, beigās kalendāra pasākumus ar atzīmi "Rādīt joslā".

Raksti īsi: viena doma, datums un laiks. Piemēri:

- Paziņojums: "Piektdien, 5. decembrī, strādājam līdz 17:00"
- Svarīgi: "24. decembrī Players Club Barona ielā slēgts"
- Pasākums: "Beer pong vakars · 19. decembrī, 22:00 · Barona ielā" + saite

## Citas cilnes

- **Aktualitātes** - jaunumi ar attēlu (piemēram, mēneša plakāts). Pievieno attēlam aprakstu (alt).
- **Lokācijas** - cenas, studentu cenas, darba laiks, biļešu saites, galerijas, VIP telpas.
- **Spēles** - nosaukums, īsais apraksts kartītei, garais apraksts, foto, kurā klubā spēle ir. Garajā aprakstā rindiņa, kas sākas ar `## `, kļūst par virsrakstu.
  - **Bildes alt teksts** - īsi apraksti, kas redzams bildē, un pieliec "Players Club Rīgā" (EN: "at Players Club Riga"). Piemērs: "Šaha galds ar stikla figūrām Players Club Rīgā".
  - **Papildu bildes** - līdz 8 bildēm zem galvenās. Katrai aizpildi alt tekstu LV un EN.
  - **Bilžu faili** - WebP vai JPG, platums līdz 1600 px, izmērs līdz 300 KB. Faila nosaukumā raksti, kas tajā redzams, piemēram `players-club-sahs-riga.webp`.
  - **SEO title un meta description** - Google rezultātu virsraksts un apraksts. Title līdz 60 zīmēm, apraksts 140-160 zīmes, abos piemin "Rīgā" (EN "Riga"). Lapas H1 paliek spēles nosaukums.
- **Ēdienkartes un dzērienkartes** - ēdienkarte kā teksts (kategorijas, nosaukums, apraksts, cena).
- **Video un sociālie tīkli** - sākumlapas video un sociālo tīklu saites.
- **Editing mode** - fonti, izmēri un krāsas.

Ja aktualitātei vai pasākumam noņem ķeksīti "Redzams mājaslapā", tas paliek kā melnraksts.

## Ko nemainīt administrācijā

Galveno lapu SEO virsraksti un meta apraksti, lapu adreses, privātuma politika un noteikumi ir kodā. Spēļu lapu adreses vari mainīt administrācijā, bet publicētai spēlei vecā saite pārstās strādāt, tāpēc pirms tam raksti RealRank, lai pievienojam 301 pāradresāciju.

## GitHub un Cloudflare

- **GitHub** (`github.com/lvplayersclub/website`) glabā lapas kodu. Koda izmaiņas iet caur Pull Request; pēc merge uz `main` lapa publicējas automātiski.
- **Cloudflare** darbina lapu: Workers (lapa), D1 (teksti un iestatījumi), R2 (augšupielādētās bildes un faili), DNS (domēns).
- Rezerves kopijas: Cloudflare -> D1 -> playersclub-content -> Time Travel ļauj atjaunot datubāzi uz jebkuru brīdi pēdējo 7 dienu (Free plāns) vai 30 dienu (Workers Paid) laikā.

## Kontakti

Jautājumi par lapu, SEO vai kalendāru: RealRank, https://realrank.lv
