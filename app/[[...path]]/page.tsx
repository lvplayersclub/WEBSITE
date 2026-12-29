import {findGame,gamePath} from '@/lib/games';
import {findLocation,locationPath} from '@/lib/locations';
import {notFound} from 'next/navigation';
import {readContent} from '@/lib/content';
import {env} from 'cloudflare:workers';
import Website from '@/app/website';
import {pages,pageSeo,categories,categoryPath,locName,abs,SITE_URL,type Lang,type PageKey} from '@/lib/site';
import {todayRiga} from '@/lib/calendar';
import {visibleOffers} from '@/lib/offers';
import * as schema from '@/lib/schema';
import type {SiteContent} from '@/lib/types';
export const dynamic='force-dynamic';
type Resolved={view:string;lang:Lang;key?:PageKey;gameId?:string;locationId?:string;categoryId?:string;alt:{lv:string;en:string};title:string;description:string;image?:string;crumbs:[string,string][]};
const viewOf:Record<string,string>={home:'home',games:'games',party:'party',news:'news',drinks:'drinks',hours:'hours',about:'about',faq:'faq',contact:'contact',privacy:'privacy',terms:'terms'};
function resolve(path:string[],c:SiteContent):Resolved|null{
 const lang:Lang=path[0]==='en'?'en':'lv';const seg=path.slice(lang==='en'?1:0).map(decodeURIComponent);const url=(lang==='en'?'/en':'')+(seg.length?'/'+seg.join('/'):'')||'/';
 const home:[string,string]=[lang==='lv'?'Sākums':'Home',pages.home[lang]];const gamesCrumb:[string,string]=[lang==='lv'?'Spēles':'Games',pages.games[lang]];
 for(const [k,v] of Object.entries(pages) as [PageKey,{lv:string;en:string}][])if(v[lang]===(url==='/en'?'/en':url)){const s=pageSeo[k];return {view:viewOf[k],lang,key:k,alt:{...v},title:s.title[lang],description:s.description[lang],crumbs:k==='home'?[home]:[home,[s.h1[lang],v[lang]]]}}
 const gamesSeg=lang==='lv'?'speles':'games',locSeg=lang==='lv'?'lokacijas':'locations';
 if(seg.length===2&&seg[0]===gamesSeg){
  const cat=categories.find(x=>x.slug[lang]===seg[1]);if(cat){const s=pageSeo['cat-'+cat.id];return {view:'category',lang,categoryId:cat.id,alt:{lv:categoryPath(cat,'lv'),en:categoryPath(cat,'en')},title:s.title[lang],description:s.description[lang],crumbs:[home,gamesCrumb,[cat.name[lang],categoryPath(cat,lang)]]}}
  const g=findGame(c,lang,seg[1]);if(g){const cat=categories.find(x=>x.id===g.category);return {view:'game',lang,gameId:g.id,alt:{lv:gamePath(g,'lv'),en:gamePath(g,'en')},title:g.seoTitle?.[lang]||g.title[lang]+' | Players Club',description:g.metaDescription?.[lang]||g.description[lang],image:g.image,crumbs:[home,gamesCrumb,...(cat?[[cat.name[lang],categoryPath(cat,lang)] as [string,string]]:[]),[g.title[lang],gamePath(g,lang)]]}}
 }
 if(seg.length===2&&seg[0]===locSeg){const l=findLocation(c.locations,seg[1]);if(l)return {view:'location',lang,locationId:l.id,alt:{lv:locationPath(l,'lv'),en:locationPath(l,'en')},title:l.seoTitle?.[lang]||locName(l,lang)+' | Players Club',description:l.metaDescription?.[lang]||l.description[lang],image:l.image,crumbs:[home,[locName(l,lang),locationPath(l,lang)]]}}
 return null;
}
export default async function Page({params}:{params:Promise<{path?:string[]}>}){
 const {path=[]}=await params;const {content}=await readContent();const r=resolve(path,content);if(!r)notFound();
 const today=todayRiga();const lang=r.lang;
 const nodes:object[]=[];
 if(r.view==='home'){nodes.push(schema.organization(content),schema.website(lang),...content.locations.filter(l=>l.published).map(l=>schema.localBusiness(content,l,lang)),...schema.events(content,lang,today,5))}
 else{nodes.push(schema.breadcrumbs(r.crumbs))}
 if(r.view==='location'){const l=content.locations.find(x=>x.id===r.locationId);if(l)nodes.push(schema.localBusiness(content,l,lang))}
 if(r.view==='news')nodes.push(...schema.events(content,lang,today));
 if(r.view==='faq')nodes.push(schema.faqPage(lang));
 if(r.view==='game'){const g=content.games?.find(x=>x.id===r.gameId);if(g)nodes.push(schema.gameItem(g,lang,abs(gamePath(g,lang))))}
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:schema.graph(nodes)}}/><Website content={{...content,locations:content.locations.filter(l=>l.published),events:content.events.filter(e=>e.published),offers:visibleOffers(content,today)}} initialLang={lang} view={r.view} gameId={r.gameId} locationId={r.locationId} categoryId={r.categoryId} today={today}/></>;
}
export async function generateMetadata({params}:{params:Promise<{path?:string[]}>}){
 const {path=[]}=await params;const {content}=await readContent();const r=resolve(path,content);
 if(!r)return {title:'404 | Players Club',robots:{index:false,follow:true}};
 const noindex=(env as unknown as {SITE_NOINDEX?:string}).SITE_NOINDEX==='1';
 const url=abs(r.alt[r.lang]);const img=r.image?(r.image.startsWith('http')?r.image:SITE_URL+r.image):SITE_URL+'/assets/hero.jpg';
 return {title:{absolute:r.title},description:r.description,alternates:{canonical:url,languages:{lv:abs(r.alt.lv),en:abs(r.alt.en),'x-default':abs(r.alt.lv)}},openGraph:{type:'website',siteName:'Players Club',title:r.title,description:r.description,url,locale:r.lang==='lv'?'lv_LV':'en_GB',alternateLocale:[r.lang==='lv'?'en_GB':'lv_LV'],images:[{url:img,alt:r.title}]},twitter:{card:'summary_large_image',title:r.title,description:r.description,images:[img]},robots:noindex?{index:false,follow:false}:{index:true,follow:true}};
}
