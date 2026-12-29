# Browser test for the homepage section "Piedāvājumi" and its admin tab (Playwright).
# Run: pnpm build && pnpm preview --port 4173, then: python3 scripts/offers-test.py [base-url] [screenshot-folder]
# Saves TEST offers to the LOCAL database and switches the section off at the end. Do not run against production.
import asyncio, os, re, sys
from playwright.async_api import async_playwright
B = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4173'
SHOTS = sys.argv[2] if len(sys.argv) > 2 else ''
FONTS = os.environ.get('FONTS_DIR', '')  # optional folder with local woff2 copies, for machines without access to Google Fonts
R = []
def rec(check, ok, detail=''):
    R.append(bool(ok)); print('OK  ' if ok else 'FAIL', check, '|', str(detail)[:200])

def creds():
    return {k: v.strip('"') for k, v in (l.strip().split('=', 1) for l in open('.dev.vars') if '=' in l and not l.startswith('#'))}

async def fonts(ctx):
    if not FONTS: return
    css = ''
    for fam, slug in (('Barlow Condensed', 'barlow-condensed'), ('DM Sans', 'dm-sans')):
        for w in (400, 500, 600, 700, 800):
            for sub, rng in (('latin-ext', 'U+0100-02BA'), ('latin', 'U+0000-00FF,U+2000-206F,U+20AC,U+2212')):
                css += f"@font-face{{font-family:'{fam}';font-weight:{w};src:url(https://fonts.gstatic.com/{slug}-{sub}-{w}-normal.woff2) format('woff2');unicode-range:{rng}}}"
    async def serve(r):
        u = r.request.url
        if 'googleapis' in u: return await r.fulfill(content_type='text/css', body=css, headers={'access-control-allow-origin': '*'})
        p = os.path.join(FONTS, u.split('/')[-1])
        await (r.fulfill(path=p, content_type='font/woff2', headers={'access-control-allow-origin': '*'}) if os.path.exists(p) else r.abort())
    await ctx.route(re.compile(r'fonts\.(googleapis|gstatic)\.com'), serve)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width': 1440, 'height': 900}, timezone_id='Asia/Bangkok')
        await ctx.route(re.compile(r'googletagmanager|google-analytics|google\.com/maps'), lambda r: r.abort())
        await fonts(ctx)
        await ctx.add_init_script("try{localStorage.setItem('pc-consent-v1',JSON.stringify({analytics:false,marketing:false}))}catch(e){}")
        pg = await ctx.new_page(); errors = []
        pg.on('pageerror', lambda e: errors.append(str(e)))
        async def shot(page, name, **k):
            if SHOTS: await page.screenshot(path=f'{SHOTS}/{name}.png', **k)
        async def home(path='/'):
            await pg.goto(B + path, wait_until='networkidle')
            return await pg.locator('#piedavajumi').count(), await pg.locator('.desktop-nav a[href$="#piedavajumi"]').count()

        rec('sākumā sadaļas un izvēlnes punkta nav', await home() == (0, 0))

        # ---------- Admin ----------
        c = creds(); a = await ctx.new_page(); a.on('pageerror', lambda e: errors.append('admin ' + str(e))); a.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
        await a.goto(B + '/entry/admin', wait_until='networkidle')
        await a.fill('input[name=username]', c['ADMIN_USERNAME']); await a.fill('input[name=password]', c['ADMIN_PASSWORD'])
        await a.click('button[type=submit]'); await a.wait_for_load_state('networkidle')
        await a.click('.admin-tabs button:text-is("Piedāvājumi")')
        async def save():
            await a.click('.admin-savebar .btn'); await a.wait_for_timeout(1500); return await a.inner_text('.admin-savebar p')
        sw = a.locator('.admin-section-switch input'); items = a.locator('details.admin-item')
        rec('adminā: 4 sagatavoti melnraksti, sadaļa paslēpta', await items.count() == 4 and not await sw.is_checked() and await a.locator('.admin-item .status-tag.draft').count() == 4)
        await shot(a, 'admin-izslegts', full_page=True)
        await sw.check(); rec('ieslēgta bez piedāvājumiem: skaidrs paskaidrojums', 'neviens piedāvājums nav redzams' in await a.inner_text('.admin-section-switch'))
        async def edit(i, badge=None, when=None):
            it = items.nth(i)
            if not await it.evaluate('e=>e.open'): await it.locator('summary').click()
            async def pair(label, v):
                g = it.locator('.admin-grid', has=a.locator(f'label:has-text("{label}")')).first
                await g.locator('input').nth(0).fill(v[0]); await g.locator('input').nth(1).fill(v[1])
            if badge: await pair('Lielais dzeltenais', badge)
            if when: await pair('Kad (piem.', when)
            await it.locator('label:has-text("Rādīt šo piedāvājumu") input').check()
            return it
        first = await edit(0, badge=('-20%', ''))
        msg = await save(); rec('pusiztulkotu tekstu neļauj publicēt un pasaka, kur kļūda', 'Piektdienas atlaide' in msg and 'vienā valodā' in msg, msg)
        await edit(0, badge=('-20%', '-20%'))
        await first.locator('label:has-text("Rādīt arī joslā") input').check()
        await shot(a, 'admin-ieslegts', full_page=True)
        await first.locator('summary').click()
        await edit(1, badge=('TESTS', 'TEST'), when=('Jebkurā dienā', 'Any day')); await edit(2, badge=('5 €', '€5'), when=('TESTS 15. janvārī, 19:00', 'TEST 15 January, 19:00')); await edit(3)
        msg = await save(); rec('saglabājas un publicējas', 'Saglabāts un publicēts' in msg, msg)

        # ---------- Homepage ----------
        rec('sadaļa un izvēlnes punkts parādās', await home() == (1, 1))
        order = await pg.eval_on_selector_all('main>section', "e=>e.map(x=>x.id||x.className)")
        i = order.index('piedavajumi'); rec('uzreiz pēc spēļu sadaļas', order[i-1] == 'speles' and 'party-banner' in order[i+1], order[i-1:i+2])
        sec = pg.locator('#piedavajumi'); btn = sec.locator('.pc-offer-toggle')
        rec('saraksts sākumā ir aizvērts', await btn.evaluate_all('e=>e.map(x=>x.ariaExpanded).join()') == 'false,false,false,false')
        rec('pogu teksti', [x.strip() for x in await btn.all_inner_texts()] == ['Kā saņemt', 'Kā saņemt', 'Kā pieteikties', 'Kā saņemt'], await btn.all_inner_texts())
        await sec.scroll_into_view_if_needed(); await pg.wait_for_timeout(600); await sec.screenshot(path=f'{SHOTS}/dators.png') if SHOTS else None
        await btn.nth(0).click(); await pg.wait_for_timeout(150)
        if SHOTS: await sec.screenshot(path=f'{SHOTS}/dators-atverts.png')
        box = await sec.locator('.pc-offer-row').nth(1).bounding_box(); await pg.mouse.click(box['x'] + 20, box['y'] + 10)
        rec('klikšķis jebkur rindā atver aprakstu un aizver iepriekšējo', await btn.evaluate_all('e=>e.map(x=>x.ariaExpanded).join()') == 'false,true,false,false' and await sec.locator('.pc-offer-panel:visible').count() == 1)
        rec('poga ved uz pieteikuma formu', await sec.locator('.pc-offer-panel:visible a').get_attribute('href') == '/pasakumi#pieprasijums')
        await btn.nth(0).focus(); await pg.keyboard.press('Enter'); rec('strādā ar tastatūru', await btn.nth(0).get_attribute('aria-expanded') == 'true')
        link = pg.locator('.pc-alertbar-list:not(.pc-alertbar-copy) a[href="#piedavajums-offer-piektdiena"]'); rec('josla zem video rāda atzīmēto piedāvājumu', await link.count() == 1)
        await pg.goto(B + '/#piedavajums-offer-iepazisanas-vakari', wait_until='networkidle'); await pg.reload(wait_until='networkidle'); await pg.wait_for_timeout(300)
        rec('saite uz konkrētu piedāvājumu to atver', await btn.nth(2).get_attribute('aria-expanded') == 'true')
        # Desk screen: clock and validity in Riga time, whatever the phone's own time zone
        await btn.nth(0).click(); desk = pg.locator('.pc-desk'); show = sec.locator('.pc-offer-panel:visible button:has-text("Uzrādīt kasē")')
        await show.click(); t1 = await desk.locator('time').inner_text(); await pg.wait_for_timeout(2100); t2 = await desk.locator('time').inner_text()
        riga = await pg.evaluate("new Date().toLocaleTimeString('sv-SE',{timeZone:'Europe/Riga'})")
        rec('kases ekrāns: pulkstenis iet pēc Rīgas laika', t1 != t2 and riga[:5] == t2[:5], (t1, t2, riga)); rec('kases ekrāns: ir derīguma statuss', re.search('Derīgs tagad|Šobrīd nav derīgs', await desk.inner_text()), await desk.locator('.pc-desk-state').inner_text())
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(200); rec('Esc aizver ekrānu un atgriež fokusu', await desk.count() == 0 and await show.evaluate('e=>e===document.activeElement'))
        # Header must still fit with one more menu item
        for w in (1440, 1401, 1366, 1281, 1240, 1100, 1024, 961):
            await pg.set_viewport_size({'width': w, 'height': 800}); await pg.wait_for_timeout(120)
            bad = await pg.evaluate("""()=>{const h=document.querySelector('.site-header'),k=[...h.querySelectorAll('.brand,.desktop-nav a,.language,.nav-ticket,.nav-party,.menu-toggle')].filter(e=>e.getClientRects().length).map(e=>e.getBoundingClientRect());
              const o=[];if(document.documentElement.scrollWidth>innerWidth)o.push('scroll');k.forEach((r,i)=>{if(r.right>innerWidth+1||r.bottom>h.getBoundingClientRect().bottom+1)o.push('out '+i);if(i&&r.left<k[i-1].right-1)o.push('overlap '+i)});return o}""")
            rec(f'galvene {w}px: nekas nepārklājas', not bad, bad)
            if w in (1440, 1366, 1281) and SHOTS: await pg.locator('.site-header').screenshot(path=f'{SHOTS}/galvene-{w}.png')
        await pg.set_viewport_size({'width': 1440, 'height': 900})
        rec('EN: sadaļa, tulkojums un angļu saite', await home('/en') == (1, 1) and 'Friday discount' in await sec.text_content() and await sec.locator('a[href="/en/events#pieprasijums"]').count() == 1)
        html = await (await ctx.request.get(B + '/')).text(); rec('visi apraksti ir lapas kodā', 'Izvēlies klubu un datumu' in html and 'Izvēlies vakaru' in html)
        # Phone
        ph = await ctx.new_page(); await ph.set_viewport_size({'width': 390, 'height': 844}); await ph.goto(B + '/', wait_until='networkidle')
        s = ph.locator('#piedavajumi'); await s.scroll_into_view_if_needed(); await ph.wait_for_timeout(600); await s.screenshot(path=f'{SHOTS}/telefons.png') if SHOTS else None
        await s.locator('.pc-offer-toggle').first.click(); await ph.wait_for_timeout(150)
        if SHOTS: await s.screenshot(path=f'{SHOTS}/telefons-atverts.png')
        for w in (390, 360, 320):
            await ph.set_viewport_size({'width': w, 'height': 780}); await ph.wait_for_timeout(150)
            rec(f'telefons {w}px: nekas neiet ārpus ekrāna', await ph.evaluate("document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('#piedavajumi *')].every(e=>!e.getClientRects().length||e.getBoundingClientRect().right<=innerWidth+1)"))
        await ph.set_viewport_size({'width': 390, 'height': 844}); await s.locator('button:has-text("Uzrādīt kasē")').click(); await ph.wait_for_timeout(300); await shot(ph, 'kase')
        for w, h in ((390, 844), (360, 640), (320, 568)):
            await ph.set_viewport_size({'width': w, 'height': h}); await ph.wait_for_timeout(150)
            rec(f'kases ekrāns {w}x{h}: nekas neiet ārpus platuma', await ph.evaluate("(()=>{const d=document.querySelector('.pc-desk');return d.scrollWidth<=d.clientWidth+1})()"))
        await ph.close()

        # ---------- Switch off ----------
        await sw.uncheck(); msg = await save(); rec('ar vienu slēdzi pazūd sadaļa un izvēlnes punkts', 'Saglabāts' in msg and await home() == (0, 0) and await home('/en') == (0, 0))
        html = await (await ctx.request.get(B + '/')).text(); rec('paslēptie piedāvājumi nav lapas kodā', 'Izvēlies vakaru' not in html and 'Friday discount' not in html)
        await a.reload(wait_until='networkidle'); await a.click('.admin-tabs button:text-is("Piedāvājumi")')
        rec('teksti adminā paliek saglabāti', await items.count() == 4 and '-20%' in await items.nth(0).locator('input:not([type=checkbox])').evaluate_all('e=>e.map(x=>x.value).join("|")'))
        rec('nav JavaScript kļūdu', not errors, errors[:3])
        await b.close()
    print(f'\n{sum(R)}/{len(R)}'); sys.exit(0 if all(R) else 1)
asyncio.run(main())
