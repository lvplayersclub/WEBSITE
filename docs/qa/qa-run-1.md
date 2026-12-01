# QA tester #1 - Players Club (lvplayersclub.lv), device and interaction test

Date: 2026-12-01. Build: local production preview http://localhost:4173. Nothing in /home/claude/src/pc-repo was edited and the server was not touched.

## How it was tested

- Python Playwright + Google Chrome, Playwright device descriptors (UA, DPR, isMobile, hasTouch) with the viewport set to the requested size: iPhone SE 375x667, iPhone 12/13 390x844, iPhone 14 Pro Max 430x932, Pixel 7 412x915, Galaxy S8 360x740, Galaxy Fold folded 280x653, iPhone 13 landscape 844x390, iPad Mini 768x1024, iPad Pro landscape 1366x1024, laptop 1280x800, desktop 1920x1080.
- Automated sweep: all 84 sitemap URLs + 2 404 URLs on all 11 devices (946 page loads): sideways scroll, elements past the screen edge, clipped text, mid-word breaks in headings/buttons/nav/chips/labels, touch targets, stretched/broken images, HTTP 4xx, console and page errors.
- Interaction scripts (touch taps on touch profiles) for every item in the brief, plus 200% text scaling and 200% page zoom.
- Fonts: Google Fonts is blocked in this sandbox. DM Sans is installed locally (so body text is real). For the visual review I injected the real Barlow Condensed (from npm @fontsource) via request routing; screenshots in `qa1/rf/` use the real font, `qa1/shots/` mostly use the wider fallback (harsher test). The sweep ran with fallback fonts.
- All scripts and screenshots: `/home/claude/build/qa1/` (scripts `*.py`, sweep JSON `sweep-<device>.json`, screenshots `shots/` and `rf/`).

## Problems found (most severe first)

### 1. MAJOR - Mobile menu items unreachable on phones in landscape
- Device: iPhone 13 landscape 844x390 (any phone in landscape; menu needs 625 px of height).
- URL: every page.
- What you see: the open menu is 569 px tall but the screen is 390 px. "Idejas autori" is half visible; "BUJ", "Kontakti" and "Korporatīvie un privātie pasākumi" are below the screen. The menu is `position:fixed` with `overflow:visible`, so neither swiping the menu nor scrolling the page brings them into view (verified: after a 600 px page scroll the last link is still at y=537-602).
- Reproduce: landscape phone, tap ☰, try to reach "Kontakti".
- Screenshots: `qa1/shots/menu_open_iphone-land.png`, `qa1/shots/menu_scrolled_iphone-land.png`
- Likely CSS: `.mobile-menu` needs `max-height: calc(100dvh - 56px); overflow-y: auto` (and/or a smaller row padding in short viewports).

### 2. MAJOR - Header does not fit below ~302 px: hamburger cut off (280 px), gone at 200% page zoom
- Device: Galaxy Fold folded 280x653; also any 300 px screen (2 px cut) and a 390 px phone with 200% page zoom (195 CSS px).
- URL: every page.
- What you see: at 280 px the ☰ button sits at x 257-301, so its right half (21 px) is cut off by the screen edge. `html`/`body` have `overflow-x: clip`, so there is no sideways scroll, but `body.scrollWidth` is 301. At 195 px (200% page zoom) "/", "EN" and the ☰ button are fully off-screen (☰ at x 253-297) - no way to open navigation or switch language.
- Reproduce: open any page at 280 px wide.
- Screenshots: `qa1/shots/vp_fold280_home_0.png`, `qa1/rf/fold280__home.part0.png`, `qa1/shots/zoom_pagezoom200_home.part0.png`
- Likely CSS: `.site-header` row = `.brand` 130 px (fixed `.brand-logo` width) + 18 px gap + `.header-actions` 139 px (`.language` 89 px + `.menu-toggle` 44 px + gap 6 px). The `@media (max-width:360px)` rule only shrinks gaps. Needs a smaller logo / dropping the "/" separator / narrower LV-EN below ~320 px.

### 3. MAJOR (iOS) - Event form fields use font sizes under 16 px; iPhone Safari will zoom the page on every field tap
- Device: all iPhones (inputs/select 14 px, textarea 11 px on ≤560 px; all fields 11 px on iPhone landscape and iPad).
- URL: /pasakumi, /en/events (form `.inquiry-form`).
- What you see: measured font sizes: name/email/date/people/venue 14 px, message textarea 11 px on phones; 11 px for every field at 661 px+. iOS Safari auto-zooms into any focused field below 16 px, so the page jumps/zooms on each tap and the user has to pinch out. (This zoom is iOS behaviour and cannot be shown in Chromium; the font sizes are measured.) 11 px input text on iPad is also simply hard to read.
- Screenshots: `qa1/shots/form_filled_iphone-se_pasakumi.png`, `qa1/shots/form_after_iphone-land_pasakumi.png`
- Likely CSS: globals.css `.inquiry-form label{font-size:11px}` is inherited by the textarea; `.inquiry-form input,.inquiry-form select{font-size:14px}` applies only on small screens. Set `font-size:16px` on input/select/textarea at all sizes.

### 4. MAJOR (phones in landscape) / MINOR (tablets) - Touch-target fixes only apply up to 700 px wide
- Devices: iPhone landscape 844, iPad Mini 768, iPad Pro landscape 1366 (all touch, `pointer:coarse`).
- URL: every page.
- What you see (measured): LV / EN links 14x36 and 16x36 px; ☰ 38x38; FAQ question rows 23-26 px tall (home and /faq); calendar filters and "Pievienot kalendāram"/"Pieteikties" 34 px; game card venue chips 31 px; game page venue links 20 px; menu category chips 32 px; breadcrumbs 18 px; footer links 19-21 px; socials 20-23 px; iPad Pro top nav links 26 px tall. On phones in portrait all of these are ≥44 px (the fix works there).
- Screenshot: `qa1/shots/vp_iphone-land_home_0.png` (tiny LV / EN at top right); numbers in `qa1/sweep-iphone-land.json`, `qa1/sweep-ipad-mini.json`.
- Likely CSS: the touch-size rules sit in `@media (max-width:700px)` (and `max-width:660px`) in design-styles.css; use `@media (pointer:coarse)` instead or in addition.

### 5. MAJOR (performance on phones) - 9.5 MB hero video and full-size images sent to phones
- Device: all phones (measured on iPhone SE profile).
- URL: /, /en.
- What you see: the hero MP4 (`/assets/imported/9b26539d-....mp4`) is 9.48 MB and is the same file on every device; it autoplays on load. Game card photos are originals 1000-1920 px wide (up to 292 KB each) shown at ~157 px wide; no `srcset`. The header/footer logo is a 2048 px PNG (106 KB) shown at 130 px. Homepage total on a phone ≈ 11.5 MB. Not a visual bug, but on mobile data the hero will start slowly and the page is heavy.
- Fix idea: a smaller mobile video source (`<source media>` or a separate file), `srcset`/resized images, a ~300 px logo.

### 6. MINOR - "Pievienot kalendāram" button pokes out of the calendar card at ≤ ~335 px, cut off at 280 px
- Device: 320 px (2 px past the card border), 280 px (button runs to x=301; the word "kalendāram" is cut by the screen edge).
- URL: /, /pasakumi, /aktualitates (LV only - EN "Add to calendar" is shorter).
- Screenshot: `qa1/shots/vp_fold280_cal_0.png`
- Likely CSS: `.website .pc-addcal-btn{white-space:nowrap}` inside `.pc-cal-actions` (flex-wrap but the button itself can't shrink). Allow wrapping or `max-width:100%` + smaller padding at narrow widths.

### 7. MINOR - Mobile menu text is 11 px on every phone in portrait
- Devices: iPhone SE/12/14 Pro Max, Pixel 7, Galaxy S8 (all 11 px); in landscape/tablet the same links are 23 px.
- URL: every page, ☰ open.
- What you see: the main navigation is tiny and looks like footnote text next to the large site typography.
- Screenshot: `qa1/shots/menu_open_iphone-se.png` (compare `qa1/shots/menu_open_iphone-land.png`)
- Likely CSS: `.mobile-menu a` has no font-size of its own (globals.css) and inherits a small size at ≤660 px.

### 8. MINOR - Mobile menu does not close on Escape or on a tap outside; page scrolls behind it
- Device: all touch profiles.
- What you see: tapping the page area under the open menu does nothing (menu stays open); Escape (keyboard on tablets) does nothing; `body` is not scroll-locked, so the page scrolls behind the fixed menu. Closing via ☰ and via any link works.

### 9. MINOR - Lightbox in phone landscape: arrows and counter below the screen; no swipe
- Device: iPhone 13 landscape 844x390.
- URL: /lokacijas/xl, /lokacijas/barona (and EN), VIP gallery on /lokacijas/xl.
- What you see: the `.gallery-dialog` image fills the height; prev/next buttons and the "1 / 20 · caption" line start at y=371 on a 390 px screen. You must scroll inside the dialog to reach them. There is no swipe-to-next on any device (no touch/pointer handlers in location-detail.tsx / vip-gallery.tsx).
- Screenshot: `qa1/shots/dialog_iphone-land_lokacijas_xl.png`
- Likely CSS: limit the image to `max-height: calc(100dvh - <controls height>)`.

### 10. MINOR - 200% text size (Android Chrome accessibility text scaling) breaks the hero
- Device: 390 px phone with all text ×2 (simulated by multiplying every computed font-size; ×1.3 and ×1.5 are fine).
- URL: / (also /pasakumi, /en/events, /edienkarte).
- What you see: the hero has a fixed height (~687 px, `max-height:780px`), so the "Izvēlies klubu" button slides under the moving strip and cannot be tapped; "viens pats." overlaps "RĪGA, LATVIA"; LABĀKIE / VAKARI, KORPORATĪVIE, KALENDĀRS run past the right edge and are clipped; on /edienkarte some prices (`.pc-menu-price`, e.g. "5,00 / 45,00 €") go off-screen.
- Screenshots: `qa1/shots/zoom_text200_home_vp.png`, `qa1/shots/zoom_text200_home.part0.png`, `qa1/shots/zoom_text200_pasakumi.part0.png`
- Likely CSS: `.hero` height/max-height - use `min-height` so it can grow.

### 11. MINOR - With "Reduce motion" on, the strip stops and hides 2 of 3 announcements
- Device: any phone with iOS/Android "Reduce motion" enabled.
- URL: /, /en.
- What you see: `@media (prefers-reduced-motion:reduce)` sets `animation:none` and makes `.pc-alertbar-viewport` swipeable, but there is no visual hint; on iPhone SE only "24. DECEMBRĪ PLAYERS C…" is visible, the info line and the event with "Pieteikties" are off-screen. The hero video also does not autoplay (poster shown, no play icon - fine). Intentional by CSS, but it conflicts with "the strip must keep moving on phones" for these users. Decision for Martins: keep, or show the items stacked/wrapped under reduced motion.
- Screenshot: `qa1/shots/hero_reduced.png`

### 12. MINOR - Menu page sticky category chips take 40% of a landscape phone screen
- Device: iPhone landscape 844x390, iPad Mini.
- URL: /edienkarte, /en/menu.
- What you see: above 660 px the chips wrap into two rows (96 px) and stay sticky under the 56 px header: 152 px of 390 px is permanently covered while reading the menu. Chips work correctly (every chip scrolls its section into view, heading not hidden). No active-chip highlight while scrolling (cosmetic).
- Screenshot: `qa1/shots/menu_sticky_iphone-land.png`
- Likely CSS: `.pc-menu-chips` - the `flex-wrap:nowrap; overflow-x:auto` rule is only in the ≤660 px block; also apply it for short viewports (`max-height:500px`) or touch devices.

### 13. COSMETIC - "KALENDĀRS" font (Playfair Display) is never loaded
- All devices, calendar card on /, /pasakumi, /aktualitates (+EN).
- `.pc-cal h2` uses `"Playfair Display", Georgia, serif`, but the Google Fonts import only loads Barlow Condensed, DM Sans, Oswald, Montserrat and Manrope. So it renders as Georgia (iOS/Mac/Windows) or the default serif (Android) - different look per device. Oswald, Montserrat and Manrope are imported but not used anywhere in the CSS (extra request).
- Screenshot: `qa1/rf/desktop__home.part4.png` (top), `qa1/rf/iphone-se__pasakumi.part1.png`

### 14. COSMETIC - Tight line-height on big headings: Latvian macrons almost touch the line above
- All sizes; most visible on phones. Examples: "IZMĒĢINI ARĪ CITAS / SPĒLĒS" (/speles/* game pages), "IZVĒLIES SAVU / SPĒLES LAUKUMU." (/).
- With the real font the Ē macrons of line 2 sit ~2 px under line 1; with the fallback font the Ģ cedilla touches the next line. Display headings use line-height 0.92.
- Screenshots: `qa1/shots/zoom_citas.png`, `qa1/shots/zoom_home_izvelies.png` (real font), `qa1/shots/h2_citas.png` (fallback)

### 15. COSMETIC - Homepage FAQ rows look top-heavy on phones
- iPhone SE etc., / and /en "LABI ZINĀT." section.
- The question text sits at the top of a 44 px `summary` and the `details` has 15 px/21 px padding, so each row has a big empty band under the question. (Rows open/close fine.)
- Screenshot: `qa1/shots/vp_iphone-se_faqhome_0.png`
- Likely CSS: `.faq-section summary{align-items:center}` and even padding.

### 16. COSMETIC - Short links/buttons wrap onto two lines on wide screens
- "Visas aktualitātes" and "Visas spēles" (`.section-head a.underlink`) wrap on desktop 1920, iPad and iPhone landscape; "Atvērt ēdienkarti" (`.drinks-strip .btn`) wraps on desktop 1920.
- Screenshots: `qa1/rf/desktop__home.part3.png`, `qa1/rf/desktop__home.part4.png`, `qa1/rf/iphone-land__home.part1.png`
- Fix: `white-space:nowrap` on these.

### 17. COSMETIC - Calendar row cramped on iPad Mini
- iPad Mini 768, /pasakumi, /aktualitates, /.
- The venue chip and both buttons share the row with the event, so the title wraps ("Galda futbola / turnīrs") and the address breaks after "Krišjāņa".
- Screenshot: `qa1/rf/ipad-mini__pasakumi.part1.png`

### 18. COSMETIC - Landscape phone hero taller than the screen
- iPhone landscape, /: hero is 600 px on a 390 px screen; the headline is cut by the fold and the CTA needs a scroll. Screenshot: `qa1/shots/vp_iphone-land_home_0.png`.

### 19. COSMETIC - Long pages on phones
- /speles on iPhone SE: 5 category chips + 3 club chips stack before the first game card (~780 px down). `qa1/rf/iphone-se__speles.part0.png` (or `qa1/shots/iphone-se__speles.part0.png`)
- /lokacijas/xl on iPhone SE: the 20-photo gallery is one photo per row (6,175 px), page is 17,000 px tall. `qa1/rf/iphone-se__lokacijas_xl.part2.png`. A 2-column grid on phones would halve it.

### 20. COSMETIC - 404 page has no header, logo, language switch or footer
- /neeksiste-lapa, /en/does-not-exist: only the heading and five buttons. Works, but looks unbranded. `qa1/shots/404_iphone-se.png`

### 21. Content to check (not layout, noticed while testing)
- First homepage FAQ answer starts lowercase: "pie mums rezervācijas nav…" (also on /lokacijas/xl).
- /pasakumi "Vairāk privātuma?" text: "…tikai dzērieniem. ieeja jāpērk atsevišķi; telpa jāapmaksā iepriekš. sakiet, ja vēlaties sīkāku info." - lowercase sentence starts.
- /lokacijas/barona "Jautājumi? Zvani mums" uses +371 28775132 (same as XL). The second number +371 22089588 appears on /sazinaties and in the footer with no venue label. Please confirm which number belongs to which venue - I can't tell from the site.
- Footer: "Copyright © 2023".

## Verified as WORKING

- Sideways scroll: `documentElement.scrollWidth` equals the viewport on all 86 URLs × 11 devices (at 280 px `body` is 301 px wide but hidden by `overflow-x:clip` - see #2).
- Word breaks: 0 mid-word breaks in headings, buttons, nav, chips, labels, eyebrows on all 86 URLs × 11 devices (fallback fonts). The only hits were the rotated circular "LET'S EAT & DRINK" / "LET'S PLAY" ring letters (false positive, renders correctly) and "6(1)(b)" in privacy-policy body text.
- Images: no stretched images (all `object-fit` correct or matching ratio), no broken images, no 4xx resources on any page. (Empty dark boxes in some full-page screenshots are lazy-load timing in the screenshot; verified all game images load on scroll.)
- Console: 0 JS errors and 0 page errors on all pages and devices; the 404 pages only log the expected 404 resource error.
- Hero video: autoplay, muted, loop, playsinline, no controls, no play/pause button, `currentTime` advancing on iPhone SE, Pixel 7, iPhone landscape, iPad Mini, desktop, 280 px.
- Moving strip: moves continuously (~42 px/s on phones, ~58 px/s ≥661 px), no pause button, keeps moving after a tap on touch devices (hover pause is correctly inside `@media (hover:hover)`). A3 content correct: red "!" alert, white notice, yellow event with "PIETEIKTIES" mailto (prefilled subject and body). The old yellow "Viena biļete un spēlē vairāk kā 20 dažādas spēles" text is on none of the 84 pages.
- Mobile menu: ☰ opens/closes, `aria-expanded` toggles, links navigate, menu closes after navigation and after the same-page "Lokācijas" anchor; #lokacijas lands right under the sticky header.
- LV/EN switch: on all 84 pages the other-language link points to the matching page (0 mismatches), `<html lang>` correct, hreflang alternates present; tap test round-trips (/speles/biljards ↔ /en/games/pool, /pasakumi ↔ /en/events, /lokacijas/xl ↔ /en/locations/xl, / ↔ /en).
- Games: club filter (Visi 25 / XL 23 / Barona 17; per category e.g. Galda spēles 9/9/6), `aria-pressed` updates, category links navigate with `aria-current`, all four category hubs + EN work; iPad grid cards line up (real font).
- Menu page: venue switch shows the right venue and address; all 10 chips per venue scroll to their section with the heading visible below the sticky chips (iPhone SE, 280, landscape, iPad Mini, laptop); chip row scrolls sideways on phones.
- FAQ: all 11 rows on /faq and /en/faq and 7 on the homepage open and close by tap.
- Calendar: venue filter Visi/XL/Barona → 1/0/1 events with an empty-state message; "Pievienot kalendāram" downloads `2026-12-12-table-football-tournament.ics` (valid VCALENDAR, 19:00 Riga = 17:00Z, correct location); "Pieteikties" is a prefilled mailto.
- Price cards: both "PIRKT BIĻETI" / "BUY TICKET" open the correct shop.aula.lv event in a new tab (noopener); address links open Google Maps; game-page "Iegādāties biļeti · 20 €" opens aula.lv.
- Location cards: outlined yellow label with pin SVG ("VECRĪGA", "BARONA IELA" / "OLD TOWN", "BARONA STREET"); tapping a card opens the location page.
- Event form (/pasakumi, /en/events) on 8 sizes (280-1920): no overlapping or overflowing fields, empty submit flags all required fields, filled submit shows "E-pasts sagatavots…" / "Email prepared…", button text "Sūtīt e-pastu" / "Send email". "Nokopēt e-pastu" copies the address and confirms.
- Contact: tel:+37128775132, tel:+37122089588, mailto and Google Maps links correct on /sazinaties, /en/contact, location pages, /darba-laiks.
- Cookie bar: appears on first visit, "Iestatījumi" expands the 3 options (the checkboxes themselves are 16x16 px; I did not check whether tapping the label text toggles them), "Noraidīt" and "Pieņemt visas" save and hide it, it stays hidden after reload, footer "Sīkdatņu iestatījumi" and the privacy-page button reopen it. It covers the hero "Izvēlies klubu" button on iPhone SE until a choice is made (expected).
- Lightbox on location pages: opens, next/prev change the photo, ✕ closes, body scroll restored.

## Not verified (sandbox limits)

- Real iOS Safari behaviour (input zoom in #3, Low Power Mode blocking video autoplay, notch/safe-area, address-bar height changes) - Chromium emulation only.
- Google Maps embeds (blocked by the sandbox network; they render as empty dark boxes here). Also worth checking that the map iframes are acceptable before cookie consent.
- Real Google Fonts delivery (Barlow Condensed was injected locally from @fontsource for the visual check).
- Actual opening of mail app / calendar app (links and file content verified).
