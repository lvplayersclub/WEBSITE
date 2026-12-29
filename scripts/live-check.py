#!/usr/bin/env python3
"""Read-only launch check for lvplayersclub.lv (safe to run against production - it only sends GET requests).

Usage:
  python3 scripts/live-check.py https://lvplayersclub.lv
  python3 scripts/live-check.py https://playersclub-website.<account>.workers.dev
  python3 scripts/live-check.py http://localhost:4173
  python3 scripts/live-check.py http://localhost:4173 --as-prod   (local build, production host rules)

Checks: every sitemap URL answers 200 with one H1, a title, canonical + hreflang; robots.txt and noindex fit the host
(production = indexable, any other host = noindex); every old-site 301 in lib/site.ts lands in one hop on a 200 page;
404 page; security headers; hero video + logo; admin login page. Prints FAIL lines and exits 1 if anything fails.
"""
import re, sys, json, urllib.request, urllib.error, urllib.parse, pathlib

PROD = 'lvplayersclub.lv'
ROOT = pathlib.Path(__file__).resolve().parent.parent
if len(sys.argv) < 2:
    sys.exit(__doc__)
BASE = sys.argv[1].rstrip('/')
AS_PROD = '--as-prod' in sys.argv  # local test only: send Host: lvplayersclub.lv to check production behaviour
HOST = PROD if AS_PROD else urllib.parse.urlparse(BASE).hostname
IS_PROD = HOST == PROD

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None
opener = urllib.request.build_opener(NoRedirect)

def get(path):
    req = urllib.request.Request(BASE + path, headers={'User-Agent': 'PlayersClub-live-check/1.0', **({'Host': PROD} if AS_PROD else {})})
    try:
        r = opener.open(req, timeout=40)
        return r.status, dict(r.headers), r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read().decode('utf-8', 'replace')

results = []
def rec(group, name, ok, info=''):
    results.append(ok)
    print(('OK   ' if ok else 'FAIL ') + group + ' | ' + name + ('' if ok else ' | ' + str(info)[:200]))

# robots + sitemap
s, h, robots = get('/robots.txt')
if IS_PROD:
    rec('robots', 'Allow + Sitemap on production', s == 200 and 'Sitemap:' in robots and 'Disallow: /\n' not in robots + '\n', robots[:120])
else:
    rec('robots', 'blocked on non-production host', s == 200 and 'Disallow: /' in robots, robots[:120])
s, h, sm = get('/sitemap.xml')
locs = re.findall(r'<loc>([^<]+)</loc>', sm)
rec('sitemap', f'sitemap.xml answers with URLs ({len(locs)})', s == 200 and len(locs) > 50, s)

# every sitemap page
bad = []
for loc in locs:
    path = urllib.parse.urlparse(loc).path or '/'
    s, h, body = get(path)
    h1 = len(re.findall(r'<h1[\s>]', body))
    head = body[:body.find('</head>')]
    title = re.search(r'<title>[^<]{5,}</title>', head)
    canon = re.search(r'<link rel="canonical" href="https://lvplayersclub\.lv[^"]*"', head)
    hreflang = re.search(r'hreflang="x-default"', head, re.I) is not None
    robots_hdr = h.get('X-Robots-Tag', h.get('x-robots-tag', ''))
    noindex_ok = ('noindex' not in robots_hdr) if IS_PROD else ('noindex' in robots_hdr)
    if not (s == 200 and h1 == 1 and title and canon and hreflang and noindex_ok):
        bad.append(f'{path} status={s} h1={h1} title={bool(title)} canonical={bool(canon)} hreflang={hreflang} robots="{robots_hdr}"')
rec('pages', f'{len(locs)} pages: 200, one H1; title, canonical, hreflang inside <head>; right index header', not bad, bad[:5])

# 301s from the old site (lib/site.ts)
site_ts = (ROOT / 'lib' / 'site.ts').read_text()
block = site_ts[site_ts.find('staticRedirects'):site_ts.find('legacyGameSlugs')]
pairs = re.findall(r"'(/[^']*)':'(/[^']*)'", block)
games = dict(re.findall(r"'([a-z0-9-]+)':'([a-z0-9-]+)'", site_ts[site_ts.find('legacyGameSlugs'):]))
pairs += [('/speles/' + a + '/', '/speles/' + b) for a, b in games.items()]
pairs += [(src + '/', dst) for src, dst in pairs[:8]]
bad = []
for src, dst in pairs:
    s, h, _ = get(src)
    loc = h.get('Location', h.get('location', ''))
    loc_path = urllib.parse.urlparse(loc).path + (('#' + urllib.parse.urlparse(loc).fragment) if urllib.parse.urlparse(loc).fragment else '')
    if s != 301 or loc_path != dst:
        bad.append(f'{src} -> {s} {loc} (want {dst})'); continue
    s2, _, _ = get(dst.split('#')[0] or '/')
    if s2 != 200:
        bad.append(f'{src} -> {dst} lands on {s2}')
rec('301', f'{len(pairs)} old-site redirects, one hop, target 200', not bad, bad[:5])

# 404, headers, assets, admin
s, h, body = get('/this-page-does-not-exist-xyz')
rec('404', 'unknown URL answers 404 with branded page', s == 404 and 'Players Club' in body, s)
s, h, body = get('/')
hl = {k.lower(): v for k, v in h.items()}
rec('headers', 'nosniff + referrer policy', hl.get('x-content-type-options') == 'nosniff' and 'referrer-policy' in hl, hl)
if IS_PROD:
    rec('headers', 'HSTS on production', 'strict-transport-security' in hl, hl.get('strict-transport-security'))
rec('home', 'H1 "Izklaides centrs Rīgā"', re.search(r'<h1[^>]*>[^<]*Izklaides centrs Rīgā', body) is not None, re.findall(r'<h1[^>]*>.*?</h1>', body)[:1])
for a in ['/assets/hero-540.mp4', '/assets/hero-1080.mp4', '/assets/playersclub-logo.png']:
    s, _, _ = get(a)
    rec('assets', a, s == 200, s)
s, h, body = get('/entry/admin')
rec('admin', '/entry/admin answers (login page, not cached for the public)', s in (200, 401, 503) and 'noindex' in h.get('X-Robots-Tag', h.get('x-robots-tag', 'noindex')), s)
if s == 503:
    print('     note: 503 = admin secrets not set yet (wrangler secret put ADMIN_USERNAME / ADMIN_PASSWORD / SESSION_SECRET)')

print(f'\nTOTAL {len(results)} FAIL {results.count(False)}  ({BASE})')
sys.exit(1 if False in results else 0)
