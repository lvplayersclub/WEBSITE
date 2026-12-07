# QA tester #2 - Players Club (lvplayersclub.lv), re-test after fix commit 8184a19

Date: 2026-12-01. Build: local production preview http://localhost:4173 (84 sitemap URLs + 2 404 URLs). I did not edit, commit or push anything in /home/claude/src/pc-repo, and I did not touch the server or its database.

Method: same as tester #1. I used Python Playwright with Google Chrome and the same 11 device profiles, and reused #1's `common.py`, `sweep.py` and `shots.py`. Screenshots use the real Barlow Condensed font, loaded from @fontsource through request routing. I re-ran #1's sweep on all 86 URLs × 11 devices (946 page loads). The touch-target check now also covers iPad Pro landscape, because the fix targets `pointer:coarse`. I also re-ran #1's form and cookie scripts, and wrote new interaction scripts for each fix. All work is in `/home/claude/build/qa2/`: scripts `t_*.py`, sweep JSON `sweep-<device>.json`, screenshots `shots/`, and full-page real-font shots `rf/` (cut into parts in `rf/parts/`).

## 1. Tester #1's findings re-tested

| # | Finding (run 1) | Result | Evidence |
|---|---|---|---|
| 1 | Menu items out of reach on phones in landscape | **FIXED** | iPhone 13 landscape: the menu is 334 px tall with `overflow-y:auto` and scrolls (scrollTop 318). The last link, "Korporatīvie…", sits at y 219-284 and LV/EN at y 300-367, both on screen. `shots/menu_open_iphone-land.png`. **But see NEW-1, a regression caused by the scroll lock.** |
| 2 | Header does not fit under ~302 px | **PARTLY** | It now fits at 280 px (☰ x 222-266) and at 195 px / 200% zoom (☰ x 141-185, LV/EN inside the menu). Between **251 and 265 px** on touch screens the ☰ still sticks out (x 221-265). For example, an iPhone 13 with Safari page zoom 150% is 260 px wide, so 5 px are cut. See NEW-3. `shots/header_256_touch.png` |
| 3 | Form fields under 16 px | **FIXED** | All 6 fields are 16 px on all 11 devices, LV and EN (`t_form.py`). Submit still works: empty submit flags the required fields, the filled form shows "E-pasts sagatavots…" / "Email prepared…", and the buttons read "Sūtīt e-pastu" / "Send email". |
| 4 | Touch targets only fixed up to 700 px | **FIXED (two small leftovers)** | Sweep: 0 targets under 40 px on any phone in portrait. In landscape and on iPad, LV/EN, ☰, FAQ rows, filters, chips, calendar buttons, footer and breadcrumbs are all 44 px. Leftovers: the address link on the home location cards is 135×20 / 176×20 on touch screens ≥701 px. On EN pages on iPad Pro landscape, the "Corporate & private events" header button is 34 px tall. `sweep-iphone-land.json`, `sweep-ipadpro-land.json` |
| 5 | 9.5 MB video, full-size images | **PARTLY** | Video fixed: phones get `hero-540.mp4` (0.34 MB) and ≥761 px gets `hero-1080.mp4` (0.97 MB). It autoplays (currentTime about 5 s after load) with no controls. The logo is 38 KB. Homepage on iPhone SE: **2.57 MB** (was about 11.5 MB). The image `srcset` does **not** help phones, though (see NEW-5): on iPhone SE, /speles loads 3.91 MB with 0 of 19 thumbnails, while a laptop loads 1.53 MB with 19 of 19. |
| 6 | "Pievienot kalendāram" pokes out of the card | **FIXED** | At 280 px the button is x 112-242 inside a card that ends at 242, and the text wraps to 2 lines. At 300 and 320 px it is inside the card too. `shots/cal_fold280.png` |
| 7 | Menu text 11 px on phones | **FIXED** | 20 px Barlow uppercase, 61 px rows, on all portrait phones. `shots/menu_open_iphone-se.png`. In landscape and on tablets it is still 23 px DM Sans in mixed case (cosmetic, NEW-9). |
| 8 | Menu does not close on outside tap or Escape; page scrolls behind it | **PARTLY** | A backdrop tap closes it, Escape closes it, and focus goes back to ☰. The **scroll lock does not work**: with the menu open, a mouse wheel scrolled the page 0→400 (all devices), and a touch swipe on iPad Mini scrolled it 388→626. The lock is also what causes NEW-1. |
| 9 | Lightbox controls below the screen in landscape; no swipe | **PARTLY** | Location gallery: on iPhone landscape the arrows are at y 321-369 on a 390 px screen. Swiping left and right changes the photo in both galleries on all touch profiles. **VIP lightbox** (/lokacijas/xl) in landscape: the arrows are at y 353-395 on a 390 px screen and are cut by the dialog edge, because the max-height fix only targets `.gallery-dialog img`, not `.vip-photo-dialog`. `shots/dialog_iphone-land_lokacijas_xl_vip.png` |
| 10 | 200% text breaks the hero | **STILL BROKEN** | The hero still stops at 788 px on a 390 px phone. `globals.css` `@media(max-width:660px){… .hero{…max-height:780px}}` caps the new `height:auto`. At 2× text the hero content runs to y=1101: "Nāc ar draugiem vai viens pats" overlaps "RĪGA, LATVIA", and the "Izvēlies klubu" button lands below the moving strip, on top of the next section. 1.5× is fine. `shots/zoom_text200_home.top.png` |
| 11 | Reduced motion hides 2 of 3 announcements | **FIXED** | All 3 items are stacked and fully visible (iPhone SE: 3 rows, 0-375 px wide; also fine at 280). There is no play/pause button. `shots/reduced_iphone-se.png` |
| 12 | Menu chips take 40% of a landscape phone | **STILL BROKEN (worse)** | The fix rule `.pc-menu-chips{flex-wrap:nowrap}` loses to the more specific `.website .pc-menu-chips{flex-wrap:wrap}`. Chips still make 2 rows, and are now 121 px tall because chips are 44 px. Sticky area: **177 of 390 px (45%)** on iPhone landscape; 177 px on iPad Mini. `shots/menu_chips_iphone-land.png` |
| 13 | Playfair Display not loaded | **FIXED** | The built CSS import includes `Playfair+Display:wght@700;800;900`, and `.pc-cal-head h2` uses weight 900. Oswald, Montserrat and Manrope are still imported but unused (an extra font request). |
| 14 | Macrons touch the line above | **FIXED** | h1/h2 line-height is 0.98 (hero slogan 0.95). "IZMĒĢINI ARĪ CITAS / SPĒLĒS" now has a visible gap. It is still tight, but that is by design. `shots/h2_citas_se.png` |
| 15 | FAQ rows top-heavy | **FIXED** | `align-items:center`: the text has 7 px above and 8 px below inside the 44 px summary. `shots/faq_iphone-se.png` |
| 16 | Short links wrap | **PARTLY** | "Visas spēles" now stays on one line. **"Visas aktualitātes"** (41 px tall) and **"Atvērt ēdienkarti"** (70 px tall) still wrap on desktop 1920, iPad and iPhone landscape. The text sits in `span[data-edit-key]`, and `.website [data-edit-key]{white-space:pre-line}` overrides the inherited `nowrap`. `shots/news_head_desktop.png`, `shots/drinks_desktop.png` |
| 17 | Calendar row cramped on iPad Mini | **FIXED** | The title fits on one line and the buttons are on their own row (661-1100 px checked at 661, 700, 900 and 1100). `shots/cal_ipad-mini.png` |
| 18 | Landscape hero taller than the screen | **PARTLY** | Hero went from 600 to 493 px. The headline is now fully visible, but "Izvēlies klubu" is at y 427-479 on a 390 px screen, so you still scroll to reach it. `shots/hero_iphone-land.png` |
| 19 | Long phone pages | **PARTLY** | XL gallery is 2 columns on phones: /lokacijas/xl on iPhone SE is 14,065 px (was about 17,000). **The /speles category chips still wrap into 4 rows** (210 px tall; scrollWidth equals clientWidth, 330 = 330). `.website .pc-cat-links{flex-wrap:wrap}` beats the new `.pc-cat-links{flex-wrap:nowrap}`. The first card is still at y=795 (was about 780). `shots/speles_iphone-se.png` |
| 20 | 404 has no header | **FIXED** | It now has a sticky header with the logo and LV/EN; it fits at 195-375 px. There is still no footer or menu, and at ≤250 px LV/EN are hidden, so the 404 page has no language switch there (trivial). `shots/header404_280.png` |
| 21 | Lowercase sentence starts / content | **FIXED** | "Pie mums rezervācijas nav…" and "…dzērieniem. Ieeja jāpērk…; … Sakiet, ja…" are now correct. Still open for the owner: +371 22089588 is still not tied to a venue (footer, /sazinaties), and the footer still says "Copyright © 2023". |

## 2. NEW problems

### NEW-1 - MAJOR (regression from fix #1/#8): opening the menu after scrolling hides the header and the ✕ button, and the page jumps
- Devices: all touch profiles: iPhone SE, Fold 280, iPhone 13 landscape, iPad Mini (any device where ☰ is shown).
- URL: every page, whenever ☰ is tapped after scrolling down.
- What you see: the page jumps and the sticky header scrolls away, taking the logo, LV/EN and the ✕ close button with it. Measured: scrolled to 900 on /pasakumi, then tapped ☰. Header top became -566 (iPhone SE), -705 (landscape), -388 (iPad Mini), and scrollY changed 900→566. A strip of page content shows above the menu instead of the header. On iPhone SE the menu fills the screen down to y=654, so the only ways out are a 13 px backdrop strip at the bottom or picking a link. On Fold 280 there is no free backdrop at all. Escape works, but phones have no Escape key.
- Reproduce: open /pasakumi or / on a phone, scroll down 1-2 screens, tap ☰.
- Screenshots: `qa2/shots/menu_open_scrolled_iphone-se.png`, `qa2/shots/menu_open_swiped_ipad-mini.png`, `qa2/shots/menu_open_iphone-land.png`
- Likely cause: the menu effect in `website.tsx` sets `document.body.style.overflow='hidden'`. Because `html,body{overflow-x:clip}` is set, body overflow is no longer passed to the viewport. Body becomes its own scroll container, so the `position:sticky` header sticks to body, which does not scroll, while the window keeps scrolling. This is also why the scroll lock in #8 does not work. Fix idea: lock on `document.documentElement` (`html{overflow:hidden}`), or use the `position:fixed; top:-scrollY` body technique, or make the header `position:fixed` while the menu is open.

### NEW-2 - MINOR (fix #12 / #19 not applied): new chip rules lose on CSS specificity
- Already counted under #12 and #19 above. The rules `.pc-menu-chips{…}` and `.pc-cat-links{…}` (0,1,0) need the `.website` prefix (0,2,0) to win. On landscape the menu chips are now taller than before: 121 px vs 96 px.

### NEW-3 - MINOR: ☰ cut off between 251 and 265 px wide (touch screens)
- Device: iPhone 13 with Safari page zoom 150% (260 CSS px); any 251-265 px touch viewport.
- URL: every page.
- What you see: ☰ is at x 221-265, so 5-14 px are cut by the screen edge. At ≤250 px the language is hidden and it fits; at ≥266 px it fits.
- Screenshot: `qa2/shots/header_256_touch.png`
- Likely CSS: the `@media (max-width:300px)` header block. LV/EN are 44 px wide each under `pointer:coarse`, so `.language` is 96 px wide. Move the hide-language breakpoint to about 265 px, or shrink LV/EN padding below 300 px.

### NEW-4 - MINOR (regression from fix #4): ☰ shows next to the full desktop nav on touch tablets, and the header button wraps
- Devices: iPad Pro landscape 1366, also 1180/1194/1280 touch widths (any `pointer:coarse` screen at or above the desktop-nav breakpoint).
- URL: every page.
- What you see: before the fix, the iPad Pro header was logo + nav + LV/EN + "Korporatīvie un privātie pasākumi" on one line with no ☰. Now a ☰ also appears (redundant), and the LV "Korporatīvie un privātie pasākumi" button wraps to 2 lines: 52-54 px tall inside the 56 px header, edge to edge. Nothing overlaps.
- Screenshots: `qa2/shots/header_ipadpro-land_lv.png` (now) vs `qa2/shots/qa1_ipadpro_header.png` (run 1), `qa2/shots/header_tablet_1180_en.png`
- Likely CSS: the `@media (pointer:coarse)` rule `.website .menu-toggle{min-height:44px;display:inline-flex;…}` overrides the `display:none` that hides ☰ on wide screens. Set only the size there, not `display`.

### NEW-5 - MINOR (performance, part of #5): `sizes` is wrong for game cards, so phones still download full-size photos
- Devices: all phones and iPad Mini (DPR 2-3).
- URLs: /speles, category pages, the homepage game cards, "Izmēģini arī citas spēles" on game pages.
- What you see: game cards render 157-211 px wide (2 columns), but `sizes="(max-width: 700px) 92vw, (max-width:1100px) 46vw, 30vw"` tells the browser 345 px. At DPR 2 that is 690 > 640, so the browser picks the 1600w original. iPhone SE /speles: 3.91 MB, 0 of 19 thumbnails used; laptop: 1.53 MB, 19 of 19. The homepage location cards (`/assets/bull.jpg`, `/assets/golf.jpg`) are not in `thumbs.json`, so they get `sizes` but no `srcset`.
- Likely code: `app/games-showcase.tsx` `sizes`. Something like `(max-width:700px) 46vw, (max-width:1100px) 30vw, 20vw` would match the real layout. Also add `bull.jpg` / `golf.jpg` to the thumbnails.

### NEW-6 - MINOR (part of #9): VIP lightbox arrows cut off in phone landscape
- Device: iPhone 13 landscape 844×390. URL: /lokacijas/xl, VIP photos.
- What you see: the photo is 304 px tall; the ← / → buttons are at y 353-395 and are clipped by the dialog border at y≈377 and by the screen bottom. They can still be tapped, but only about half of each is visible. The dialog scrolls internally (402 vs 365).
- Screenshot: `qa2/shots/dialog_iphone-land_lokacijas_xl_vip.png`
- Likely CSS: add `.vip-photo-dialog img{max-height:…}` like `.gallery-dialog img`.

### NEW-7 - MINOR: cookie bar sits on top of the open mobile menu (first visit only)
- Devices: iPhone SE (the bar covers "Korporatīvie un privātie pasākumi" and the LV/EN buttons in the menu) and iPhone landscape (the bar covers y 318-390; even with the menu scrolled to the end, the last items stay under it).
- What you see: until the visitor accepts or rejects cookies, the bottom menu items cannot be tapped. The header LV/EN still work.
- Screenshot: `qa2/shots/menu_cookie_iphone-se.png`
- Likely CSS: the cookie bar's z-index is above `.mobile-menu` (55). Either hide the bar while the menu is open, or raise the menu above it.

### NEW-8 - MINOR: at 200% page zoom (195 CSS px) some content is clipped on the right by 10-13 px
- Device: 390 px phone at 200% page zoom.
- URLs and elements: /sazinaties company details `dl` (dt/dd x 12-205 on a 195 screen, so the right end of the IBAN "LV66PARX0032902040002" and the address is cut); /faq aside button "Sazinies ar mums" (x 37-208); /en/events and / calendar chip "Barona Street" (x 107-208).
- No sideways scroll, because `overflow-x:clip` hides it. Found with `t_195.py`; `qa2/shots/zoom_pagezoom200_sazinaties.png`.
- Likely CSS: `overflow-wrap:anywhere` on the `dd` values; `max-width:100%` with wrapping on `.pc-faq-aside .btn` and `.pc-cal-chip`.

### NEW-9 - COSMETIC: mobile menu looks different by orientation
- Portrait phones: links are 20 px Barlow uppercase. Landscape phones and tablets: 23 px DM Sans in mixed case, because the #7 rule is only in `@media (max-width:700px)`. The new LV/EN buttons inside the menu use 11 px text in 56×49 px boxes on phones.
- `qa2/shots/menu_open_iphone-se.png` vs `qa2/shots/menu_open_iphone-land.png`

### NEW-10 - COSMETIC (part of #4): home location-card address links are 20 px tall on touch screens ≥701 px
- iPhone landscape, iPad Mini, iPad Pro; / and /en `.location-address > a` (135×20, 176×20). On phones in portrait they are fine.

Note (not counted as a bug): in Chrome's touch emulation, a right swipe inside the lightbox first triggered Chrome's own "swipe back" navigation and left the page. With that browser gesture turned off, swiping works correctly in both directions. Real devices only do this from the screen edge, but `overscroll-behavior-x:contain` / `touch-action:pan-y` on the dialogs would rule it out.

## 3. Verified as working

- **Sideways scroll:** `documentElement.scrollWidth` equals the viewport on all 86 URLs × 11 devices. `body.scrollWidth` no longer overflows at 280 px (was 301).
- **Word breaks:** 0 mid-word breaks in headings, buttons, nav, chips and labels on all 86 × 11. The only body hits are the rotated "LET'S EAT & DRINK" ring letters and "6(1)(b)" in the privacy policy, the same false positives as run 1.
- **Sweep, other checks:** 0 clipped texts and 0 elements past the screen edge; no stretched or broken images; no 4xx responses; 0 console or page errors (the 404 pages only log their expected 404).
- **Hero video:** muted, autoplay and loop with no controls and no play/pause button; currentTime advances (about 5 s after load) on iPhone SE, Fold, iPhone landscape, iPad Mini, laptop and desktop. Phones get the 540p file and wider screens the 1080p file.
- **Moving strip:**
  - Moves on phones (about 30-43 px/s) and keeps moving after a tap; it has no pause button.
  - Content is unchanged: red "!" item, white notice, and the yellow event with a "PIETEIKTIES" mailto that has a prefilled subject and body.
  - The old yellow "Viena biļete un spēlē vairāk kā 20…" text is on none of the 84 pages.
- **Mobile menu:**
  - Basic actions: ☰ opens and closes it, Escape closes it, a backdrop tap closes it (where the backdrop is visible), and links navigate.
  - LV/EN inside the menu: these switch to the matching page (/speles/biljards → /en/games/pool), and the menu is closed after navigation.
- **LV/EN header links:** all 84 pages round-trip to their counterpart (0 mismatches).
- **Event form:** 16 px fields; required-field validation works; the success message and button text are correct in LV and EN on all 11 devices; no overlap or overflow.
- **Calendar:**
  - Layout: the card fits at 280-1920 px. Filters and buttons are 44 px on touch screens, and the KALENDĀRS heading uses Playfair Display.
  - Buttons: "Pievienot kalendāram" and "Pieteikties" both stay inside the card.
- **Price cards:** "PIRKT BIĻETI" / "BUY TICKET" are transparent with a yellow outline, 171×44 / 161×44. They open shop.aula.lv in a new tab.
- **Location labels:** outline pills (radius 999 px, solid border) with a pin SVG: "VECRĪGA", "BARONA IELA" / "OLD TOWN", "BARONA STREET".
- **Lightbox:** opens, arrows work, ✕ and Escape close it, swipe left/right works in the location and VIP galleries, and the body scroll is restored afterwards.
- **Reduced motion:** all 3 strip items are shown stacked, and the hero video shows its poster with no play icon.
- **Cookie bar:** appears on first visit; the settings expand; reject and accept-all are saved and stay hidden after reload; the footer link and privacy page reopen it.
- **FAQ:** rows are centred and 44 px on touch screens; open/close works.
- **Footer:** links are 44 px on all touch profiles.
- **404:** the page has a header with logo and LV/EN and fits from 195 px up.
- **Content fixes from #21:** applied.

## Not verified (sandbox limits)
- Real iOS Safari: whether 16 px fields really prevent zoom, how `body{overflow:hidden}` behaves there (iOS often ignores it, so NEW-1 and #8 should also be checked on a real iPhone), Low Power Mode autoplay, and safe areas.
- Real Google Fonts delivery (Barlow Condensed was injected locally; Playfair Display was only confirmed in the CSS import).
- Google Maps embeds (blocked in the sandbox).
