import {readContent} from '@/lib/content';
import {getGames,gamePath} from '@/lib/games';
import {locationPath} from '@/lib/locations';
import {pages,categories,categoryPath,abs} from '@/lib/site';
/** XML sitemap with LV + EN pages and hreflang alternates. Regenerated on every request from the current content. */
export async function GET(){
 const {content}=await readContent();const today=new Date().toISOString().slice(0,10);
 const pairs:{lv:string;en:string;pri:string;freq:string}[]=[];
 for(const [k,v] of Object.entries(pages))pairs.push({...v,pri:k==='home'?'1.0':['games','news','party'].includes(k)?'0.9':['privacy','terms'].includes(k)?'0.3':'0.7',freq:k==='news'?'daily':'weekly'});
 for(const l of content.locations.filter(l=>l.published))pairs.push({lv:locationPath(l,'lv'),en:locationPath(l,'en'),pri:'0.9',freq:'weekly'});
 for(const c of categories)pairs.push({lv:categoryPath(c,'lv'),en:categoryPath(c,'en'),pri:'0.7',freq:'weekly'});
 for(const g of getGames(content).filter(g=>g.published))pairs.push({lv:gamePath(g,'lv'),en:gamePath(g,'en'),pri:'0.8',freq:'monthly'});
 const esc=(s:string)=>s.replace(/&/g,'&amp;');
 const urls=pairs.flatMap(p=>(['lv','en'] as const).map(lang=>`<url><loc>${esc(abs(p[lang]))}</loc><lastmod>${today}</lastmod><changefreq>${p.freq}</changefreq><priority>${p.pri}</priority><xhtml:link rel="alternate" hreflang="lv" href="${esc(abs(p.lv))}"/><xhtml:link rel="alternate" hreflang="en" href="${esc(abs(p.en))}"/><xhtml:link rel="alternate" hreflang="x-default" href="${esc(abs(p.lv))}"/></url>`));
 return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=3600'}});
}
