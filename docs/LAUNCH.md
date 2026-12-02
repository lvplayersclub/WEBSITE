# Palaišana: lvplayersclub.lv uz Cloudflare (RealRank runbook)

Kods: GitHub `lvplayersclub/website` (zars `realrank-launch` -> PR -> `main`).
Hostings: Cloudflare Workers + D1 (saturs) + R2 (augšupielādētie faili). Domēns: Nic.lv.
Paroles un tokenus neviens neraksta čatā vai kodā. Tos ievada konta īpašnieks pats Cloudflare / GitHub logos.

## 0. Kas vajadzīgs pirms sākšanas

- GitHub: Martins (RealRank) ar **Write** tiesībām repo `lvplayersclub/website`.
- Cloudflare: klienta konts (Free plāns pietiek). Martins pievienots kā **Administrator** (Manage Account -> Members).
- Nic.lv: piekļuve domēnam `lvplayersclub.lv` (nameserveru maiņa).
- GA4: Measurement ID (`G-...`). Ja nav - izveido jaunu GA4 īpašumu klienta Google kontā.

## 1. GitHub

1. Iepušot zaru `realrank-launch`, atvērt Pull Request uz `main`, pārbaudīt, ka GitHub Actions "Check website" ir zaļš.
2. Settings -> Environments -> izveidot `production`.
3. Settings -> Secrets and variables -> Actions:
   - Secret `CLOUDFLARE_API_TOKEN` - Cloudflare API tokens ar tiesībām: Account / Workers Scripts: Edit, Account / D1: Edit, Account / Workers R2 Storage: Edit, Account / Account Settings: Read, Zone / Workers Routes: Edit.
   - Secret `CLOUDFLARE_ACCOUNT_ID` - Cloudflare konta ID.
   - Variable `DEPLOY_ENABLED` = `true` (pēc tam katrs merge uz `main` publicē lapu automātiski).

## 2. Cloudflare resursi (vienreiz)

```sh
pnpm exec wrangler login
pnpm exec wrangler d1 create playersclub-content
pnpm exec wrangler r2 bucket create playersclub-uploads
```

- D1 izveides komanda parāda `database_id`. Ieliec to `wrangler.jsonc` laukā `d1_databases[0].database_id` un commit.
- Bez īsta `database_id` deploy apstājas (`scripts/check-config.mjs`) - tā ir drošība, nevis kļūda.
- `wrangler.jsonc` -> `vars.GA_MEASUREMENT_ID` = klienta `G-...` ID (commit) vai Cloudflare: Workers -> playersclub-website -> Settings -> Variables.
- Admin paroles (ievada klients vai Martins pats, nekad čatā):

```sh
pnpm exec wrangler secret put ADMIN_USERNAME
pnpm exec wrangler secret put ADMIN_PASSWORD
pnpm exec wrangler secret put SESSION_SECRET   # openssl rand -hex 32
```

## 3. Pirmais deploy un pārbaude uz workers.dev

1. GitHub -> Actions -> "Deploy to Cloudflare" -> Run workflow (vai merge PR uz `main`).
2. Atver `https://playersclub-website.<konts>.workers.dev`. Šis hosts automātiski sūta `noindex` un robots.txt bloķē visu, tāpēc Google to neindeksēs.
3. `/entry/admin` -> ielogoties -> cilne **Kalendārs** -> pievienot decembra pasākumus (tuvākajiem atzīmēt "Rādīt joslā") -> cilne **Paziņojumi** -> svētku darba laiks / slēgšana -> "Saglabāt un publicēt".
4. Pārbaudīt: sākumlapa, `/speles`, 2 spēļu lapas, `/lokacijas/xl`, `/aktualitates` (Pievienot kalendāram lejupielādē .ics), `/edienkarte`, `/faq`, sīkdatņu josla.
5. Pirms deploy lokāli: `pnpm build && pnpm preview --port 4173`, tad `python3 scripts/smoke-test.py` (69 pārbaudes: pogas, formas, kalendārs, .ics, slīdošā josla, video, virsraksti, sīkdatnes, 301, 404). 2026-12-01 rezultāts: 69/69. Responsivitāte: `python3 scripts/responsive-audit.py` (2026-12-01: 0 problēmu).
6. Pēc deploy atver lapu īstā iPhone (Safari) un Android telefonā: video iet pats, nav play ikonas, kustīgā josla kustas, izvēlne atveras un aizveras, lapa neaizlec augšā. Skripts pievieno 2 TEST pasākumus un 2 TEST paziņojumus lokālajā datubāzē, tāpēc pret produkciju to nelaiž.

## Ātrais ceļš (skripti)

- `bash scripts/launch-cloudflare.sh` - 2. un 3. solis vienā reizē: Cloudflare login, D1 + R2 (izveido vai atrod esošos), `database_id` un GA4 ID ielikšana `wrangler.jsonc`, datubāzes tabulas, build + deploy, admin piekļuves (paroles prasa wrangler, skripts tās neredz un neglabā). Drīkst palaist atkārtoti.
- `python3 scripts/live-check.py <adrese>` - tikai lasa (GET): visas 84 sitemap lapas (200, viens H1, title, canonical, hreflang), robots + noindex pēc hosta, visas vecās lapas 301 vienā solī, 404, drošības galvenes, video, admin. Drīkst palaist pret produkciju. Lokāli produkcijas režīmā: `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS=lvplayersclub.lv pnpm preview --port 4173`, tad `python3 scripts/live-check.py http://localhost:4173 --as-prod`.

## 4. Domēns (Nic.lv -> Cloudflare)

1. Cloudflare -> Add a domain -> `lvplayersclub.lv` -> Free.
2. **Pirms nameserveru maiņas** salīdzini DNS ierakstus ar pašreizējiem Nic.lv / vecā hostinga ierakstiem (MX, TXT ar Google verifikāciju u.c.). Visus, kas nav vecās lapas A/CNAME, pārnes uz Cloudflare. Tā e-pasts un Google verifikācijas nesalūzīs.
3. Nic.lv -> domēna nameserveri -> ieraksti abus Cloudflare nameserverus. Aktivizācija parasti 1-24 h.
4. Kad zona ir "Active": Workers -> playersclub-website -> Settings -> Domains & Routes -> Add -> Custom domain: `lvplayersclub.lv` un `www.lvplayersclub.lv` (www worker pāradresē uz apex ar 301).
5. SSL/TLS -> Full (strict). Edge Certificates -> Always Use HTTPS: On. Pēc 1 nedēļas bez kļūdām: HSTS.
6. Vecā hostinga (WordPress) kontu neslēdz vismaz 2 nedēļas. Pēc tam - var slēgt.

## 5. Palaišanas diena - SEO pārbaudes

- `https://lvplayersclub.lv/robots.txt` rāda `Allow: /` un sitemap saiti. `https://lvplayersclub.lv/sitemap.xml` atveras (LV + EN, hreflang).
- 301 pāradresācijas (pārbaudi ar `curl -I`):
  - `http://www.lvplayersclub.lv/` -> `https://lvplayersclub.lv/`
  - `/speles/sautrinu-mesana/` -> `/speles/sautrinas`; `/speles/mehaniskais-rodeo-bullis/` -> `/speles/rodeo-bullis`; `/speles/playstation-5/` -> `/speles/playstation`; `/speles/arkades-videospeles/` -> `/speles/arkades`; `/speles/klasiskais-novuss/` -> `/speles/novuss`
  - `/en/speles/{lv-slug}/` -> `/en/games/{en-slug}` (visas 25 spēles)
  - `/par-autoru/` -> `/idejas-autori`; `/en/par-autoru/` -> `/en/founders`; `/en/sazinaties/` -> `/en/contact`; `/en/darba-laiks/` -> `/en/opening-hours`; `/en/edienkarte/` -> `/en/menu`; `/en/aktualitates/` -> `/en/happenings`; `/en/privatuma-politika/` -> `/en/privacy-policy`; `/en/terms-conditions/` -> `/en/terms-and-conditions`; `/topic/barona-iela/` -> `/lokacijas/barona`; `/topic/vecriga/` (+ `/page/N/`) -> `/lokacijas/xl`; `/2024/01/26/playersclublv/` -> `/lokacijas/barona`; `/cenas/` -> `/#cenas`; `/forsakas-izklaides-vietas-riga-sobrid/` -> `/`
  - Jebkura adrese ar `/` beigās -> tā pati bez `/`.
  - Pilns saraksts: `lib/site.ts` (`staticRedirects`, `legacyGameSlugs`) un `lib/redirects.ts`. Master sheet -> Redirect Map.
- Google Search Console (Domain property): iesniegt `sitemap.xml`; URL Inspection -> Request indexing: `/`, `/en`, `/speles`, `/lokacijas/xl`, `/lokacijas/barona`, `/aktualitates`, `/pasakumi`.
- Rich Results Test: `/` (Organization, LocalBusiness x2), `/faq` (FAQPage), `/aktualitates` (Event - kad kalendārā ir pasākumi), jebkura spēle (BreadcrumbList).
- GA4 -> Realtime: atver lapu, "Pieņemt visas" -> jāparādās apmeklējumam. Notikumi: `buy_ticket`, `phone_click`, `email_click`, `add_to_calendar`, `event_signup`.
- Ahrefs Site Audit (projekts 8124940): pilns crawl. Salīdzināt ar GSC bāzi katru nedēļu 4 nedēļas.

## 6. Kešošana

Publiskās HTML lapas Cloudflare kešo `HTML_CACHE_SECONDS` sekundes (noklusējums 120). Admina izmaiņas lapā parādās ne vēlāk kā pēc 2 minūtēm. Ielogotam adminam kešs netiek izmantots. Statiskie faili (`/_next/static/*`) - 1 gads (failu nosaukumos ir hash), `/assets/*` - Cloudflare noklusējums.

## 7. Atgriešanās (rollback)

- Koda kļūda: GitHub -> revert commit -> merge -> automātiski deploy. Vai Cloudflare -> Workers -> Deployments -> iepriekšējā versija -> Rollback.
- Domēna problēma: Workers -> Domains & Routes -> noņem custom domain un DNS ierakstos atjauno vecā hostinga A/CNAME.

## Zināmie atvērtie punkti (master sheet)

- Privātuma politika un noteikumi: melnraksti lapā (`lib/pages-content.ts`), jāapstiprina klientam / juristam.
- 6 spēlēm vajag foto no klienta: Kuģīši, Klasiskais novuss, Galda hokejs, Galda futbols, Minigolfa biljards, Futbola biljards.
- Mobilās spēļu kartītes (A/B/C) - Martina izvēle. Pilnā mobilā pārbaude izdarīta (docs/qa).
- Otrais telefons +371 22089588 - kurai lokācijai?
- XL nosaukums "Players Club XL Vecrīgā" - apstiprināt.
- Vecais blog raksts `/forsakas-izklaides-vietas-riga-sobrid/` jaunajā lapā nav (pāradresēts uz sākumu); blogs ir nākamais posms.

## Enquiry form and event sign-up (2026-12-02)
- The event enquiry form and the calendar "Pieteikties" form send straight to lvplayersclub@gmail.com through Web3Forms (free, 250 a month) once the Worker has the secret `WEB3FORMS_KEY`.
- Get the key: on https://web3forms.com enter lvplayersclub@gmail.com and create an access key; it arrives in that inbox. Then Cloudflare > Workers & Pages > playersclub-website > Settings > Variables and secrets > Add > type Secret, name `WEB3FORMS_KEY`, value = the key (or `pnpm exec wrangler secret put WEB3FORMS_KEY`). No code change or redeploy needed.
- Without the key (or if sending fails) visitors see a clear fallback: Open Gmail, Open email app, Copy message.
- "Pievienot kalendāram" offers Google Calendar, Apple / iPhone (.ics) and Outlook.
- On computers, email links offer: Write with Gmail, Open email app, Copy address (Chrome without a mail app otherwise does nothing).
