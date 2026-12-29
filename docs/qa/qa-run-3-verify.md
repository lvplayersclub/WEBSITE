# QA run 3 - verification of run 2 findings (2026-12-01)

Checked with headless Chrome device emulation (iPhone SE, iPhone 13 landscape, iPad Mini, iPad Pro 11, Galaxy S8 at 280/260/195 px, desktop 1920).

| Item | Result |
|---|---|
| NEW-1 menu opened after scrolling: header stays at top, page does not move, scroll position kept after closing | OK (4 devices) |
| NEW-3 260 px: menu button fits | OK |
| NEW-4 iPad Pro landscape: no menu button next to full navigation | OK |
| NEW-5 phones load 640 px thumbnails for game cards | OK (19/19) |
| NEW-6 VIP lightbox arrows visible in landscape | OK |
| NEW-7 cookie bar hidden while menu is open, back after closing | OK |
| NEW-8 195 px: no overflow on /, /sazinaties, /faq | OK |
| #10 text at 200%: hero button inside hero | OK |
| #12 menu chips one row in landscape | OK |
| #16 desktop links on one line | OK |
| #18 landscape hero button visible | OK |
| #19 game category chips one row | OK |

Full runs after the fixes: unit tests ALL PASS, smoke test 69/69, responsive audit 85 pages x 6 widths (320-1440) with 0 problem pages.

Still needs a real device: iOS Safari autoplay and scroll lock, Google Fonts and Maps embeds (blocked in the test sandbox).
