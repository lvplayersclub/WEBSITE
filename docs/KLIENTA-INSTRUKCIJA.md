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

Atzīmē **"Redzams mājaslapā"** un saglabā. Lapā redzami tikai nākamie pasākumi, sākumlapā pirmie 5. Apmeklētājs var nospiest "Pievienot kalendāram" (iPhone, Android, Outlook kalendārs) vai "Pieteikties".

**Ja kalendāru aizpilda RealRank:** atsūtiet visa nākamā mēneša sarakstu pirms mēneša sākuma ar augstāk minēto informāciju katram pasākumam.

## Citas cilnes

- **Aktualitātes** - jaunumi ar attēlu (piemēram, mēneša plakāts). Pievieno attēlam aprakstu (alt).
- **Lokācijas** - cenas, studentu cenas, darba laiks, biļešu saites, galerijas, VIP telpas.
- **Spēles** - nosaukums, īsais apraksts kartītei, garais apraksts, foto, kurā klubā spēle ir. Garajā aprakstā rindiņa, kas sākas ar `## `, kļūst par virsrakstu.
- **Ēdienkartes un dzērienkartes** - ēdienkarte kā teksts (kategorijas, nosaukums, apraksts, cena).
- **Video un sociālie tīkli** - sākumlapas video un sociālo tīklu saites.
- **Editing mode** - fonti, izmēri un krāsas.

Ja aktualitātei vai pasākumam noņem ķeksīti "Redzams mājaslapā", tas paliek kā melnraksts.

## Ko nemainīt administrācijā

SEO virsraksti (title), meta apraksti, lapu adreses, privātuma politika un noteikumi ir kodā. Par šīm izmaiņām raksti RealRank.

## GitHub un Cloudflare

- **GitHub** (`github.com/lvplayersclub/website`) glabā lapas kodu. Koda izmaiņas iet caur Pull Request; pēc merge uz `main` lapa publicējas automātiski.
- **Cloudflare** darbina lapu: Workers (lapa), D1 (teksti un iestatījumi), R2 (augšupielādētās bildes un faili), DNS (domēns).
- Rezerves kopijas: Cloudflare -> D1 -> playersclub-content -> Time Travel ļauj atjaunot datubāzi uz jebkuru brīdi pēdējo 7 dienu (Free plāns) vai 30 dienu (Workers Paid) laikā.

## Kontakti

Jautājumi par lapu, SEO vai kalendāru: RealRank, https://realrank.lv
