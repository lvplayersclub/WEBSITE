import {readContent} from '@/lib/content';
import {ics} from '@/lib/calendar';
import {locName,SITE_URL,pages} from '@/lib/site';
export async function GET(req:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;const lang=new URL(req.url).searchParams.get('lang')==='en'?'en':'lv';
 const {content}=await readContent();const item=(content.calendar||[]).find(i=>i.id===id&&i.published);
 if(!item)return new Response('Not found',{status:404,headers:{'X-Robots-Tag':'noindex'}});
 const loc=content.locations.find(l=>l.id===item.locationId);
 const body=ics(item,lang,loc?{name:locName(loc,lang),address:loc.address}:undefined,SITE_URL+pages.news[lang]);
 const file=(item.date+'-'+(item.title.en||item.title.lv)).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 return new Response(body,{headers:{'Content-Type':'text/calendar; charset=utf-8','Content-Disposition':`attachment; filename="${file||'players-club'}.ics"`,'Cache-Control':'public, max-age=300','X-Robots-Tag':'noindex'}});
}
