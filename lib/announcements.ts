import type {SiteContent} from './types';
import {upcoming,addDays,dayMonth,signupHref,todayRiga} from './calendar';
import {locName,EMAIL,pages} from './site';

export type TickerItem={id:string;kind:'event'|'info'|'alert';text:string;href?:string;label?:string;external?:boolean;ga?:string};
/** Calendar events with "Rādīt joslā" ticked show up this many days ahead. */
export const TICKER_EVENT_DAYS=14;
const order={alert:0,info:1,event:2} as const;

/** Lines for the homepage moving strip: active admin notices first (important, then info, then events), then ticked calendar events in date order. */
export function tickerItems(c:SiteContent,lang:'lv'|'en',today=todayRiga()):TickerItem[]{
  const lv=lang==='lv';
  const manual=(c.announcements||[])
    .filter(a=>a.published&&(a.text[lang]||a.text.lv).trim()&&(!a.from||a.from<=today)&&(!a.to||a.to>=today))
    .sort((a,b)=>order[a.kind]-order[b.kind])
    .map<TickerItem>(a=>{const href=a.link?.trim()||undefined;const label=href?((a.linkLabel?.[lang]||a.linkLabel?.lv||'').trim()||(a.kind==='event'?(lv?'Pieteikties':'Sign up'):(lv?'Uzzināt vairāk':'Learn more'))):undefined;return {id:a.id,kind:a.kind,text:(a.text[lang]||a.text.lv).trim(),href,label,external:!!href&&/^https:/.test(href),ga:a.kind==='event'?'event_signup':'announcement_click'}});
  const until=addDays(today,TICKER_EVENT_DAYS);
  const events=upcoming(c.calendar,today).filter(i=>i.ticker&&i.date<=until).map<TickerItem>(i=>{const loc=c.locations.find(l=>l.id===i.locationId);const where=loc?locName(loc,lang):'';const title=i.title[lang]||i.title.lv;return {id:i.id,kind:'event',text:[title,`${dayMonth(i.date,lang)}, ${i.start}`,where].filter(Boolean).join(' · '),href:i.link?signupHref(i,lang,EMAIL,where):`${pages.news[lang]}#pieteikties-${i.id}`,label:lv?'Pieteikties':'Sign up',external:!!i.link,ga:'event_signup'}});
  return [...manual,...events];
}
