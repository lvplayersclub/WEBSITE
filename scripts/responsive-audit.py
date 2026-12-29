# Responsive audit (Playwright): every sitemap URL at 320-1440 px - sideways overflow, elements outside the screen,
# words broken inside a word, touch targets under 40 px on phones. Run against pnpm preview --port 4173:
#   python3 scripts/responsive-audit.py [320,360,390,414,768,1024,1280,1440]
import asyncio, json, re, urllib.request, sys
from playwright.async_api import async_playwright
B='http://localhost:4173'
sm=urllib.request.urlopen(B+'/sitemap.xml').read().decode()
paths=[l.replace('https://lvplayersclub.lv','') or '/' for l in re.findall(r'<loc>([^<]+)</loc>',sm)]
paths+=['/neeksiste-lapa']
WIDTHS=[int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '320,360,390,414,768,1024,1280,1440').split(',')]
JS='''(()=>{const W=document.documentElement.clientWidth;const res={docOverflow:document.documentElement.scrollWidth-W,wide:[],broken:[],small:[]};
const vis=e=>{const s=getComputedStyle(e);return e.offsetParent!==null&&s.visibility!=='hidden'&&s.opacity!=='0'};
document.querySelectorAll('body *').forEach(e=>{if(!vis(e))return;const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return;
 let p=e.parentElement,clipped=false;while(p&&p!==document.body){const s=getComputedStyle(p);if(/(hidden|auto|scroll|clip)/.test(s.overflowX)){const pr=p.getBoundingClientRect();if(r.right>pr.right+1||r.left<pr.left-1){clipped=true}break}p=p.parentElement}
 if(!clipped&&(r.right>W+1||r.left<-1)&&!e.closest('.pc-alertbar,.pc-tick,[aria-hidden=true]'))res.wide.push((e.className&&e.className.baseVal===undefined?e.className:e.tagName).toString().slice(0,40)+' '+Math.round(r.left)+'..'+Math.round(r.right));});
document.querySelectorAll('h1,h2,h3,h4,button,a,label,p,li').forEach(h=>{if(!vis(h))return;const w=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.parentElement.closest('.pc-alertbar'))continue;const re=/[^\\s\\-‐–\\/@.]+/g;let m;while(m=re.exec(n.data)){if(m[0].length<4)continue;const rg=document.createRange();rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);const tops=new Set([...rg.getClientRects()].map(x=>Math.round(x.top)));if(tops.size>1)res.broken.push(h.tagName+':'+m[0])}}});
if(W<700)document.querySelectorAll('a[href],button,input,select,textarea,summary').forEach(e=>{if(!vis(e))return;const r=e.getBoundingClientRect();if(r.width<1)return;if(r.height<40||r.width<40)res.small.push((e.textContent||e.getAttribute('aria-label')||e.tagName).trim().slice(0,28)+' '+Math.round(r.width)+'x'+Math.round(r.height))});
res.wide=[...new Set(res.wide)].slice(0,6);res.broken=[...new Set(res.broken)].slice(0,6);res.small=[...new Set(res.small)];return res})()'''
async def main():
  out={}
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--no-sandbox'])
    ctx=await b.new_context()
    await ctx.add_init_script("try{localStorage.setItem('pc-consent-v1',JSON.stringify({analytics:false,t:Date.now()}))}catch(e){}")
    pg=await ctx.new_page()
    for w in WIDTHS:
      await pg.set_viewport_size({'width':w,'height':900})
      for u in paths:
        await pg.goto(B+u,wait_until='networkidle'); await pg.wait_for_timeout(150)
        r=await pg.evaluate(JS)
        if r['docOverflow']>0 or r['wide'] or r['broken']: out[f'{w} {u}']={k:v for k,v in r.items() if k!='small'}
        if r['small']: out.setdefault('_small',{})[f'{w} {u}']=r['small'][:8]
    await b.close()
  json.dump(out,open('responsive-result.json','w'),ensure_ascii=False,indent=1)
  print('pages x widths:',len(paths),'x',len(WIDTHS),'| problem pages:',len([k for k in out if k!='_small']),'| pages with small targets:',len(out.get('_small',{})))
asyncio.run(main())
