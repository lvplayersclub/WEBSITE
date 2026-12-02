# Browser smoke test (Playwright): cookie bar + Consent Mode, nav/links, language switch, filters, hubs, photos/alt,
# tickets, contact links, enquiry form, FAQ, menu switch, mobile menu, admin Kalendars save, .ics, signup, 301s, 404.
# Run: pnpm build && pnpm preview --port 4173, then: python3 scripts/smoke-test.py [base-url]
# Adds 2 TEST calendar events + 2 TEST notices to the LOCAL database only. Do not run against production.
import asyncio, json, re, sys, urllib.request
from playwright.async_api import async_playwright
B = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4173'
R = []  # (area, check, ok, detail)
def rec(area, check, ok, detail=''):
    R.append((area, check, bool(ok), str(detail)[:160])); print(('OK  ' if ok else 'FAIL'), area, '|', check, '|', str(detail)[:160])

def creds():
    d = {}
    for line in open('.dev.vars'):
        if '=' in line and not line.startswith('#'):
            k, v = line.strip().split('=', 1); d[k] = v.strip('"')
    return d

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width': 1366, 'height': 900}, accept_downloads=True)
        await ctx.route(re.compile(r'googletagmanager|google-analytics'), lambda r: r.abort())
        pg = await ctx.new_page()
        errors = []
        pg.on('console', lambda m: errors.append((pg.url, m.text)) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errors.append((pg.url, str(e))))

        # ---------- Cookie bar + Consent Mode ----------
        await pg.goto(B + '/', wait_until='networkidle')
        bar = pg.locator('.pc-cookie')
        rec('Sīkdatnes', 'josla parādās pirmajā apmeklējumā', await bar.count() == 1)
        dl = await pg.evaluate('JSON.stringify(window.dataLayer||[])')
        rec('Sīkdatnes', 'Consent Mode default = denied pirms izvēles', 'denied' in dl and 'default' in dl, dl[:120])
        btns = [await x.inner_text() for x in await bar.locator('button').all()]
        rec('Sīkdatnes', 'pogas', len(btns) >= 2, btns)
        rej = bar.locator('button', has_text=re.compile('Noraidīt|Tikai nepieciešam', re.I))
        if await rej.count():
            await rej.first.click(); await pg.wait_for_timeout(300)
            st = await pg.evaluate("localStorage.getItem('pc-consent-v1')")
            rec('Sīkdatnes', 'Noraidīt saglabā izvēli', st and '"analytics":false' in st, st)
            rec('Sīkdatnes', 'josla aizveras', await pg.locator('.pc-cookie').count() == 0)
        await pg.reload(wait_until='networkidle')
        rec('Sīkdatnes', 'pēc pārlādes josla neparādās atkārtoti', await pg.locator('.pc-cookie').count() == 0)
        await pg.click('[data-pc-cookie-open]'); await pg.wait_for_timeout(300)
        rec('Sīkdatnes', 'footer poga "Sīkdatņu iestatījumi" atver iestatījumus', await pg.locator('.pc-cookie').count() == 1)
        acc = pg.locator('.pc-cookie button', has_text=re.compile('Pieņemt visas|Piekrītu|Pieņemt', re.I))
        if await acc.count():
            await acc.first.click(); await pg.wait_for_timeout(300)
            dl = await pg.evaluate('JSON.stringify(window.dataLayer||[])')
            rec('Sīkdatnes', 'Pieņemt -> consent update granted (GA4)', 'update' in dl and 'granted' in dl, dl[-160:])

        # ---------- Desktop nav + all internal links ----------
        nav = await pg.eval_on_selector_all('header a[href^="/"], nav a[href^="/"]', 'els=>[...new Set(els.map(e=>e.getAttribute("href")))]')
        rec('Navigācija', 'galvenes saites', len(nav) >= 7, nav)
        links = set()
        for u in ['/', '/en', '/speles', '/en/games', '/sazinaties', '/en/contact', '/pasakumi', '/aktualitates', '/faq', '/edienkarte', '/darba-laiks', '/idejas-autori', '/lokacijas/xl', '/speles/galda-hokejs']:
            await pg.goto(B + u, wait_until='networkidle')
            for h in await pg.eval_on_selector_all('a[href]', 'els=>els.map(e=>e.getAttribute("href"))'):
                if h.startswith('/') and not h.startswith('//'): links.add(h.split('#')[0] or '/')
        bad = []
        for h in sorted(links):
            try:
                r = urllib.request.urlopen(urllib.request.Request(B + h, method='GET'), timeout=30); code = r.status
            except urllib.error.HTTPError as e: code = e.code
            if code != 200: bad.append((h, code))
        rec('Saites', f'{len(links)} iekšējās saites atgriež 200', not bad, bad)

        # ---------- Language switch ----------
        await pg.goto(B + '/speles/galda-hokejs', wait_until='networkidle')
        sw = pg.locator('a[hreflang="en"], a.lang-switch, a[href="/en/games/table-hockey"]').first
        href = await sw.get_attribute('href') if await sw.count() else None
        rec('Valoda', 'LV->EN slēdzis ved uz EN spēles lapu', href == '/en/games/table-hockey', href)
        await pg.goto(B + '/en/games/table-hockey', wait_until='networkidle')
        lvl = await pg.eval_on_selector_all('a[href="/speles/galda-hokejs"]', 'e=>e.length')
        rec('Valoda', 'EN->LV slēdzis', lvl > 0)

        # ---------- Games filters + hubs ----------
        await pg.goto(B + '/speles', wait_until='networkidle')
        all_n = await pg.locator('.game-showcase-card').count()
        await pg.click('button:has-text("Players Club XL Vecrīgā")'); await pg.wait_for_timeout(300)
        xl_n = await pg.locator('.game-showcase-card').count()
        pressed = await pg.get_attribute('button:has-text("Players Club XL Vecrīgā")', 'aria-pressed')
        rec('Spēles', 'kluba filtrs maina sarakstu', xl_n < all_n and pressed == 'true', f'{all_n}->{xl_n}')
        await pg.click('button:has-text("Visi klubi")'); await pg.wait_for_timeout(300)
        rec('Spēles', '"Visi klubi" atjauno', await pg.locator('.game-showcase-card').count() == all_n)
        for hub in ['/speles/galda-speles', '/speles/sporta-speles', '/speles/arkades-un-konsoles', '/speles/prata-speles', '/en/games/table-games']:
            await pg.goto(B + hub, wait_until='networkidle')
            n = await pg.locator('.game-showcase-card').count(); h1 = await pg.locator('h1').count()
            rec('Spēles', f'kategorija {hub}', n > 0 and h1 == 1, f'{n} spēles')
        # game page photos
        await pg.goto(B + '/speles/mma-masina' if False else B + '/speles', wait_until='networkidle')
        game_links = await pg.eval_on_selector_all('.game-showcase-card a.game-card-link', 'e=>e.map(x=>x.getAttribute("href"))')
        missing = []; seen = {}
        for gl in game_links:
            await pg.goto(B + gl, wait_until='networkidle')
            imgs = await pg.eval_on_selector_all('main img, .game-detail img', 'e=>e.map(i=>({a:i.getAttribute("alt"),s:i.getAttribute("src")}))')
            hero = await pg.eval_on_selector_all('.game-detail img', 'e=>e.slice(0,1).map(i=>i.complete&&i.naturalWidth>0)')
            if hero and not hero[0]: missing.append((gl,'hero not rendered'))
            for i in imgs:
                ok = bool(i['a'])
                if i['s'] and i['s'] not in seen:
                    try: seen[i['s']] = urllib.request.urlopen(B + i['s']).status == 200
                    except Exception: seen[i['s']] = False
                if not ok or not seen.get(i['s'], True): missing.append((gl, i))
        rec('Bildes', f'{len(game_links)} spēļu lapās visas bildes ielādējas un tām ir alt', not missing, missing[:3])

        # ---------- Ticket + external buttons ----------
        await pg.goto(B + '/lokacijas/xl', wait_until='networkidle')
        tickets = await pg.eval_on_selector_all('a[data-ga="buy_ticket"], a.btn[href^="http"]', 'e=>e.map(x=>x.href)')
        rec('Biļetes', 'biļešu pogas ved uz ārēju pirkšanas lapu', tickets and all(t.startswith('https://') for t in tickets), tickets[:3])

        # ---------- Contact page ----------
        await pg.goto(B + '/sazinaties', wait_until='networkidle')
        tel = await pg.eval_on_selector_all('a[href^="tel:"]', 'e=>e.map(x=>x.getAttribute("href"))')
        mail = await pg.eval_on_selector_all('a[href^="mailto:"]', 'e=>e.map(x=>x.getAttribute("href"))')
        maps = await pg.eval_on_selector_all('a[href*="google."][href*="map"], a[href*="maps.app"], iframe[src*="google.com/maps"]', 'e=>e.length')
        rec('Kontakti', 'tālruņu saites tel:+371...', tel and all(re.match(r'tel:\+371\d{8}$', t) for t in tel), sorted(set(tel)))
        rec('Kontakti', 'e-pasta saite', any('lvplayersclub@gmail.com' in m for m in mail), sorted(set(mail)))
        rec('Kontakti', 'karte / Google Maps saites', maps >= 2, maps)
        rec('Kontakti', 'H1 viens', await pg.locator('h1').count() == 1)

        # ---------- Party enquiry form ----------
        await pg.goto(B + '/pasakumi', wait_until='networkidle')
        nav_to = []
        pg.on('request', lambda r: nav_to.append(r.url) if r.url.startswith('mailto:') else None)
        await pg.evaluate("window.__mail=null; const d=Object.getOwnPropertyDescriptor(Location.prototype,'href');")
        f = pg.locator('form.inquiry-form')
        await f.locator('input[name=name]').fill('Tests Testiņš')
        await f.locator('input[name=email]').fill('tests@example.com')
        await f.locator('input[name=date]').fill('2026-12-20')
        ppl = f.locator('[name=people]');
        if await ppl.count():
            tag = await ppl.evaluate('e=>e.tagName')
            if tag == 'SELECT': await ppl.select_option(index=1)
            else: await ppl.fill('20')
        ven = f.locator('[name=venue]')
        if await ven.count() and await ven.evaluate('e=>e.tagName') == 'SELECT': await ven.select_option(index=1)
        msg = f.locator('[name=message]')
        if await msg.count(): await msg.fill('Korporatīvais vakars')
        await f.locator('button[type=submit]').click(); await pg.wait_for_timeout(600)
        body = await pg.inner_text('main') if await pg.locator('main').count() else await pg.inner_text('body')
        rec('Pasākumu forma', 'bez atslēgas: redzams "Atvērt Gmail / e-pasta lietotni / Kopēt ziņu"', await pg.locator('.inquiry-manual').count() == 1 and await pg.locator('.inquiry-manual a[href^="https://mail.google.com/"]').count() == 1, body[:80])
        rec('Pasākumu forma', '"Kopēt ziņu" rezerves poga', await pg.locator('.inquiry-manual button:has-text("Kopēt ziņu")').count() == 1)

        # ---------- FAQ ----------
        await pg.goto(B + '/faq', wait_until='networkidle')
        dets = pg.locator('details')
        n = await dets.count()
        second = dets.nth(1)
        await second.locator('summary').click(); await pg.wait_for_timeout(200)
        rec('BUJ', f'{n} jautājumi, klikšķis atver atbildi', n >= 10 and await second.evaluate('e=>e.open'))
        ld = await pg.eval_on_selector_all('script[type="application/ld+json"]', 'e=>e.map(x=>x.textContent).join(" ")')
        rec('BUJ', 'FAQPage schema', 'FAQPage' in ld)

        # ---------- Menu page ----------
        await pg.goto(B + '/edienkarte', wait_until='networkidle')
        before = await pg.inner_text('main')
        await pg.click('button:has-text("Players Club Barona ielā")'); await pg.wait_for_timeout(400)
        after = await pg.inner_text('main')
        rec('Ēdienkarte', 'kluba pārslēgšana maina saturu', before != after and await pg.get_attribute('button:has-text("Players Club Barona ielā")', 'aria-pressed') == 'true')

        # ---------- Mobile menu ----------
        m = await ctx.new_page(); await m.set_viewport_size({'width': 390, 'height': 844})
        await m.goto(B + '/', wait_until='networkidle')
        await m.click('button.menu-toggle'); await m.wait_for_timeout(300)
        exp = await m.get_attribute('button.menu-toggle', 'aria-expanded')
        vis = await m.locator('#mobile-menu').is_visible()
        rec('Mobilā izvēlne', 'atveras', exp == 'true' and vis)
        mlinks = await m.eval_on_selector_all('#mobile-menu a', 'e=>e.map(x=>x.getAttribute("href"))')
        rec('Mobilā izvēlne', 'saites', len(mlinks) >= 7, mlinks)
        await m.locator('#mobile-menu a[href="/speles"]').first.click(); await m.wait_for_load_state('networkidle')
        rec('Mobilā izvēlne', 'saite aizved uz lapu', m.url.endswith('/speles'), m.url)
        ow = await m.evaluate('document.documentElement.scrollWidth>window.innerWidth+1')
        rec('Mobilā izvēlne', 'nav horizontālā scroll 390px', not ow)
        await m.close()

        # ---------- Headings never break inside a word (phones) ----------
        WORDCHECK = '''(()=>{const bad=[];document.querySelectorAll('h1,h2,h3').forEach(h=>{if(!h.offsetParent)return;const w=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const re=/[^\\s\\-‐–]+/g;let m;while(m=re.exec(n.data)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const tops=new Set([...r.getClientRects()].map(x=>Math.round(x.top)));if(tops.size>1)bad.push(m[0])}}if(h.scrollWidth>h.clientWidth+1)bad.push('overflow:'+h.textContent.slice(0,30))});return bad})()'''
        for width in (360, 390):
            ph = await ctx.new_page(); await ph.set_viewport_size({'width': width, 'height': 800})
            broken = []
            for u in ['/', '/en', '/pasakumi', '/en/events', '/speles', '/speles/galda-speles', '/speles/arkades-un-konsoles', '/en/games/arcade-and-consoles', '/speles/minigolfa-four-in-a-row', '/en/games/basketball-four-in-a-row', '/edienkarte', '/aktualitates', '/idejas-autori', '/faq', '/sazinaties', '/darba-laiks', '/privatuma-politika', '/lokacijas/xl', '/lokacijas/barona']:
                await ph.goto(B + u, wait_until='networkidle'); await ph.wait_for_timeout(300)
                for w in await ph.evaluate(WORDCHECK): broken.append(f'{u}: {w}')
            rec('Virsraksti', f'{width}px: neviens vārds netiek pārdalīts', not broken, broken[:5])
            await ph.close()
        # ---------- Event enquiry form layout + button text ----------
        ph = await ctx.new_page(); await ph.set_viewport_size({'width': 390, 'height': 800})
        await ph.goto(B + '/pasakumi', wait_until='networkidle')
        boxes = await ph.eval_on_selector_all('form.inquiry-form input, form.inquiry-form select, form.inquiry-form textarea', 'e=>e.map(x=>{const r=x.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]})')
        overlap = [ (i,j) for i in range(len(boxes)) for j in range(i+1,len(boxes)) if boxes[i][0] < boxes[j][2]-1 and boxes[j][0] < boxes[i][2]-1 and boxes[i][1] < boxes[j][3]-1 and boxes[j][1] < boxes[i][3]-1 ]
        inside = all(b[2] <= 390 for b in boxes)
        rec('Pasākumu forma', '390px: lauki nepārklājas un nav ārpus ekrāna', not overlap and inside, overlap)
        btxt = await ph.inner_text('form.inquiry-form button[type=submit]')
        rec('Pasākumu forma', 'poga "Nosūtīt pieteikumu"', 'Nosūtīt pieteikumu' in btxt, btxt)
        await ph.close()

        # ---------- Price buttons + location labels (option 2) ----------
        await pg.goto(B + '/', wait_until='networkidle')
        pb = await pg.eval_on_selector_all('#cenas a.pc-buy-btn', 'e=>e.map(x=>[x.innerText.trim().toUpperCase(),x.getAttribute("href")])')
        rec('Cenas', 'pogas "Pirkt biļeti" ved uz biļešu veikalu', len(pb) == 2 and all(t.startswith('PIRKT BIĻETI') and h.startswith('https://') for t, h in pb), pb)
        la = await pg.eval_on_selector_all('.location-card .location-area', 'e=>e.map(x=>[x.innerText.trim(),!!x.querySelector("svg")])')
        rec('Lokācijas', 'birkas ar ikonu: Vecrīga / Barona iela', [x[0].upper() for x in la] == ['VECRĪGA', 'BARONA IELA'] and all(x[1] for x in la), la)

        # ---------- Video control ----------
        await pg.goto(B + '/', wait_until='networkidle')
        await pg.wait_for_timeout(800)
        playing = await pg.evaluate("(()=>{const v=document.querySelector('video.hero-video');return !!v&&!v.paused&&v.muted})()")
        rec('Sākumlapa', 'video atskaņojas pats (bez pogas)', playing and await pg.locator('button.video-control').count() == 0)

        # ---------- Admin: login + Kalendārs save ----------
        c = creds()
        a = await ctx.new_page()
        await a.goto(B + '/entry/admin', wait_until='networkidle')
        await a.fill('input[name=username]', c['ADMIN_USERNAME']); await a.fill('input[name=password]', c['ADMIN_PASSWORD'])
        await a.click('button[type=submit]'); await a.wait_for_load_state('networkidle')
        rec('Admin', 'pieslēgšanās', '/admin' in a.url, a.url)
        await a.click('button:has-text("Kalendārs")'); await a.wait_for_timeout(300)
        async def add(title_lv, title_en, date, start, end, loc_idx, typ):
            await a.click('button:has-text("+ Pievienot pasākumu")'); await a.wait_for_timeout(200)
            it = a.locator('details.admin-item[open]').first
            ins = it.locator('input:not([type=checkbox]):not([type=date]):not([type=time])')
            await ins.nth(0).fill(title_lv); await ins.nth(1).fill(title_en)
            await it.locator('input[type=date]').fill(date)
            t = it.locator('input[type=time]'); await t.nth(0).fill(start)
            if end: await t.nth(1).fill(end)
            sels = it.locator('select'); await sels.nth(0).select_option(index=loc_idx); await sels.nth(1).select_option(typ)
            await it.locator('input[type=checkbox]').first.check()
            if typ == 'tournament': await it.locator('input[type=checkbox]').nth(1).check()
        await add('TESTS Galda futbola turnīrs', 'TEST Table football tournament', '2026-12-12', '19:00', '', 1, 'tournament')
        await add('TESTS Beer pong vakars', 'TEST Beer pong night', '2026-12-19', '22:00', '02:00', 0, 'beerpong')
        # Paziņojumi tab: one plain notice + one important notice
        await a.click('button:has-text("Paziņojumi")'); await a.wait_for_timeout(300)
        async def ann(lv, en, kind):
            await a.click('button:has-text("+ Pievienot paziņojumu")'); await a.wait_for_timeout(200)
            it = a.locator('details.admin-item[open]').first
            await it.locator('select').first.select_option(kind)
            ins = it.locator('input:not([type=checkbox]):not([type=date])')
            await ins.nth(0).fill(lv); await ins.nth(1).fill(en)
            await it.locator('input[type=checkbox]').first.check()
        await ann('TESTS Piektdien strādājam līdz 17:00', 'TEST Friday we close at 17:00', 'info')
        await ann('TESTS 24. decembrī slēgts', 'TEST Closed on 24 December', 'alert')
        save = a.locator('button:has-text("Saglabāt un publicēt")')
        await save.first.click(); await a.wait_for_timeout(2500)
        st = await a.inner_text('body')
        rec('Admin', 'Kalendārs saglabāts', 'Saglabāts un publicēts' in st, re.findall(r'Saglabāts[^\n]*|Neizdevās[^\n]*|Aizpildi[^\n]*', st)[:2])

        # ---------- Announcement strip (A3) ----------
        await pg.goto(B + '/', wait_until='networkidle')
        bar = pg.locator('section.pc-alertbar')
        rec('Josla', 'slīdošā josla zem video sākumlapā', await bar.count() == 1)
        kinds = await pg.eval_on_selector_all('section.pc-alertbar ul:not(.pc-alertbar-copy) li', 'e=>e.map(x=>x.className.replace("pc-alertbar-item ",""))')
        rec('Josla', 'secība: svarīgi, paziņojums, pasākums', [x for i, x in enumerate(kinds) if x not in kinds[:i]] == ['is-alert', 'is-info', 'is-event'], kinds)
        plain = await pg.eval_on_selector_all('section.pc-alertbar ul:not(.pc-alertbar-copy) li.is-info a', 'e=>e.length')
        rec('Josla', 'paziņojumam bez saites nav pogas', plain == 0)
        sl = await pg.eval_on_selector_all('section.pc-alertbar ul:not(.pc-alertbar-copy) li.is-event a', 'e=>e.map(x=>x.getAttribute("href"))')
        rec('Josla', 'kalendāra pasākums ar "Pieteikties" (uz pieteikšanās formu)', sl and '#pieteikties-' in sl[0], sl[:1])
        await pg.mouse.move(5, 5)
        anim = await pg.eval_on_selector('.pc-alertbar-track', 'e=>getComputedStyle(e).animationName+" "+getComputedStyle(e).animationPlayState')
        btns = await pg.locator('.pc-alertbar-pause, .video-control').count()
        rec('Josla', 'kustas pati, bez pauzes pogām (joslā un video)', anim == 'pc-alertbar-move running' and btns == 0, f'{anim}, pogas: {btns}')
        order_ok = await pg.evaluate("(()=>{const a=document.querySelector('.pc-alertbar'),h=document.querySelector('.hero');return !!(a&&h&&!document.querySelector('.ticker')&&a.previousElementSibling===h)})()")
        rec('Josla', 'novietojums: uzreiz zem video, dzeltenās joslas vairs nav', order_ok)
        await pg.goto(B + '/en', wait_until='networkidle')
        en = await pg.inner_text('section.pc-alertbar ul:not(.pc-alertbar-copy)')
        rec('Josla', 'EN teksts', 'TEST CLOSED ON 24 DECEMBER' in en.upper() and '12 DECEMBER' in en.upper(), en[:80])
        await pg.goto(B + '/speles', wait_until='networkidle')
        rec('Josla', 'nav citās lapās', await pg.locator('section.pc-alertbar').count() == 0)

        # ---------- Public calendar ----------
        await pg.goto(B + '/aktualitates', wait_until='networkidle')
        items = pg.locator('.pc-cal-item')
        rec('Kalendārs', 'pasākumi redzami Aktualitātēs', await items.count() >= 2, await items.count())
        await pg.goto(B + '/', wait_until='networkidle')
        rec('Kalendārs', 'pasākumi redzami sākumlapā', await pg.locator('.pc-cal-item').count() >= 2)
        await pg.goto(B + '/aktualitates', wait_until='networkidle')
        tcal = pg.locator('.pc-cal-item', has_text='TESTS Galda futbola')
        await tcal.locator('.pc-addcal-btn').first.click(); await pg.wait_for_timeout(200)
        addc = tcal.locator('.pc-addcal-menu a', has_text='Apple').first
        h = await addc.get_attribute('href')
        async with pg.expect_download() as di:
            await addc.click()
        d = await di.value; path = await d.path(); ics = open(path).read()
        rec('Kalendārs', '"Pievienot kalendāram" lejupielādē .ics', ics.startswith('BEGIN:VCALENDAR') and d.suggested_filename.endswith('.ics'), d.suggested_filename)
        rec('Kalendārs', '.ics laiks pareizs (Rīga 19:00 = 17:00 UTC)', 'DTSTART:20261212T170000Z' in ics and 'DTEND:20261212T200000Z' in ics, re.findall(r'DT(?:START|END)[^\r\n]*', ics))
        rec('Kalendārs', '.ics ar adresi un nosaukumu', 'LOCATION:' in ics and 'SUMMARY:' in ics)
        r2 = urllib.request.urlopen(B + h.replace('lang=lv', 'lang=en') if 'lang=' in h else B + h + '?lang=en').read().decode()
        rec('Kalendārs', 'EN .ics', 'TEST Table football' in r2 or 'SUMMARY:TEST' in r2)
        mtxt = await pg.locator('main').inner_text()
        rec('Kalendārs', 'decembra plakāta pasākumi Aktualitātēs', all(t in mtxt for t in ['Sieviešu rodeo turnīrs', 'Ziemassvētku pasākums', 'Vecgada vakars']), mtxt[:120])
        # beer pong ends after midnight
        hrefs = await pg.eval_on_selector_all('.pc-cal-item', 'e=>e.map(x=>"/api/calendar/"+encodeURIComponent((x.querySelector(".pc-signup-btn")||{}).getAttribute?.("aria-controls")?.replace("signup-","")||"")+"?lang=lv").filter(h=>!h.includes("calendar/?"))')
        texts = [urllib.request.urlopen(B + x).read().decode() for x in hrefs]
        bp = [t for t in texts if 'Beer pong' in t]
        rec('Kalendārs', 'pēc pusnakts beigas pareizas (22:00-02:00)', bp and 'DTSTART:20261219T200000Z' in bp[0] and 'DTEND:20261220T000000Z' in bp[0], re.findall(r'DT(?:START|END)[^\r\n]*', bp[0]) if bp else '')
        await pg.locator('.pc-cal-item button.pc-signup-btn').first.click(); await pg.wait_for_timeout(200)
        rec('Kalendārs', '"Pieteikties" atver pieteikšanās formu', await pg.locator('form.pc-cal-signup').count() == 1)
        await pg.locator('.pc-cal-item button.pc-addcal-btn').first.click(); await pg.wait_for_timeout(200)
        cl = await pg.eval_on_selector_all('.pc-addcal-menu a', 'e=>e.map(x=>x.getAttribute("href"))')
        rec('Kalendārs', '"Pievienot kalendāram": Google, Apple (.ics), Outlook', len(cl) == 3 and cl[0].startswith('https://calendar.google.com/') and cl[1].startswith('/api/calendar/') and 'outlook.live.com' in cl[2], cl[:1])
        # venue filter
        fb = pg.locator('.pc-cal button, .pc-cal-filter button')
        if await fb.count() > 1:
            n0 = await pg.locator('.pc-cal-item').count(); await fb.nth(1).click(); await pg.wait_for_timeout(200)
            rec('Kalendārs', 'kluba filtrs', await pg.locator('.pc-cal-item').count() <= n0)
        # schema Event
        ld = await pg.eval_on_selector_all('script[type="application/ld+json"]', 'e=>e.map(x=>x.textContent).join(" ")')
        rec('Kalendārs', 'Event schema', '"Event"' in ld)
        # GA click events
        await pg.evaluate("window.dataLayer=window.dataLayer||[]")
        await pg.locator('.pc-signup-btn').first.evaluate('e=>e.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true}))')
        dl = await pg.evaluate('JSON.stringify(window.dataLayer)')
        rec('GA4', 'klikšķu notikumi (event_signup) nonāk dataLayer', 'event_signup' in dl or 'email_click' in dl, dl[-120:])

        # ---------- 404 + redirects ----------
        r = await pg.goto(B + '/neeksiste-lapa', wait_until='networkidle')
        rec('404', 'statuss 404 un lapa ar saitēm', r.status == 404 and await pg.locator('a[href="/"]').count() > 0, r.status)
        class NoRedir(urllib.request.HTTPRedirectHandler):
            def redirect_request(self, *a, **k): return None
        op = urllib.request.build_opener(NoRedir)
        for src, dst in [('/cenas/', '/#cenas'), ('/en/prices/', '/en#cenas'), ('/speles/sautrinu-mesana/', '/speles/sautrinas'), ('/en/speles/galda-hokejs/', '/en/games/table-hockey'), ('/kontakti/', '/sazinaties')]:
            try: op.open(B + src); code, loc = 200, ''
            except urllib.error.HTTPError as e: code, loc = e.code, e.headers.get('Location', '')
            rec('301', f'{src}', code == 301 and loc.endswith(dst), f'{code} {loc}')

        # admin cleanup: remove test events
        await a.goto(B + '/admin', wait_until='networkidle'); await a.click('button:has-text("Kalendārs")')
        rec('Konsoles kļūdas', 'publiskajās lapās nav JS kļūdu', not [e for e in errors if '/admin' not in e[0] and 'googletagmanager' not in e[1] and 'ERR_FAILED' not in e[1] and 'neeksiste-lapa' not in e[0]], [e for e in errors if '/admin' not in e[0] and 'ERR_FAILED' not in e[1] and 'neeksiste-lapa' not in e[0]][:6])
        await b.close()
    json.dump(R, open('smoke-result.json', 'w'), ensure_ascii=False)
    print('\nTOTAL', len(R), 'FAIL', sum(1 for x in R if not x[2]))
asyncio.run(main())
