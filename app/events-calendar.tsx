'use client';
import {useEffect,useState} from 'react';
import type {SiteContent} from '@/lib/types';
import {upcoming,signupHref,calendarLinks} from '@/lib/calendar';
import {locName,pages,EMAIL} from '@/lib/site';
import Arrow from './arrow';
import {EventSignup} from './enquiry';
type Lang='lv'|'en';
const months={lv:['JANVĀRIS','FEBRUĀRIS','MARTS','APRĪLIS','MAIJS','JŪNIJS','JŪLIJS','AUGUSTS','SEPTEMBRIS','OKTOBRIS','NOVEMBRIS','DECEMBRIS'],en:['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER']};
const short={lv:['JAN','FEB','MAR','APR','MAI','JŪN','JŪL','AUG','SEP','OKT','NOV','DEC'],en:['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC']};
const days={lv:['SV','P','O','T','C','PK','SE'],en:['SUN','MON','TUE','WED','THU','FRI','SAT']};
const tone={tournament:'pc-tone-red',beerpong:'pc-tone-yellow',special:'pc-tone-orange'} as const;
function CalIcon(){return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M16 3v4M8 3v4M4 11h16M12 14v5M9.5 16.5h5"/></svg>}
/** Events calendar - compact timeline (option B): venue filter, "Pievienot kalendāram" (.ics, one tap) and "Pieteikties" (prefilled email). */
export default function EventsCalendar({content,lang,limit,today}:{content:SiteContent;lang:Lang;limit?:number;today:string}){
 const lv=lang==='lv';const [venue,setVenue]=useState('');const [open,setOpen]=useState('');const [cal,setCal]=useState('');useEffect(()=>{const pick=()=>{const m=location.hash.match(/^#pieteikties-(.+)$/);if(!m)return;const id=decodeURIComponent(m[1]);setOpen(id);setTimeout(()=>document.getElementById('signup-'+id)?.scrollIntoView({behavior:'smooth',block:'center'}),60)};pick();window.addEventListener('hashchange',pick);return()=>window.removeEventListener('hashchange',pick)},[]);useEffect(()=>{if(!cal)return;const away=(e:Event)=>{if(!(e.target as Element)?.closest?.('.pc-addcal'))setCal('')};const esc=(e:KeyboardEvent)=>{if(e.key==='Escape')setCal('')};document.addEventListener('pointerdown',away);document.addEventListener('keydown',esc);return()=>{document.removeEventListener('pointerdown',away);document.removeEventListener('keydown',esc)}},[cal]);
 const list=upcoming(content.calendar,today);const filtered=list.filter(i=>!venue||i.locationId===venue);const items=limit?filtered.slice(0,limit):filtered;
 const monthTags=[...new Set(list.slice(0,limit||list.length).map(i=>months[lang][+i.date.slice(5,7)-1]))];
 return <section className="section pc-cal" id="kalendars">
  <div className="pc-cal-head"><h2>{lv?'KALENDĀRS':'CALENDAR'}</h2>{monthTags.map(m=><span className="pc-cal-tag" key={m}>{m}</span>)}</div>
  {list.length>0&&<div className="pc-cal-filter" role="group" aria-label={lv?'Filtrēt pēc kluba':'Filter by venue'}><button type="button" aria-pressed={!venue} onClick={()=>setVenue('')}>{lv?'Visi':'All'}</button>{content.locations.filter(l=>l.published).map(l=><button type="button" key={l.id} aria-pressed={venue===l.id} onClick={()=>setVenue(l.id)}>{l.shortName?.[lang]||locName(l,lang)}</button>)}</div>}
  {items.length?<ol className="pc-cal-list">{items.map(i=>{const d=new Date(i.date+'T12:00:00Z');const loc=content.locations.find(l=>l.id===i.locationId);const title=i.title[lang]||i.title.lv;
   
   const signup=signupHref(i,lang,EMAIL,loc?locName(loc,lang):undefined);
   return <li key={i.id} className={'pc-cal-item '+tone[i.type]}>
    <time className="pc-cal-date" dateTime={i.date+'T'+i.start}><b>{String(d.getUTCDate()).padStart(2,'0')}</b><small>{short[lang][d.getUTCMonth()]} · {days[lang][d.getUTCDay()]}</small></time>
    <div className="pc-cal-body"><h3>{title}</h3><p>{i.start}{i.end?'-'+i.end:''}{loc?' · '+loc.address:''}</p>{i.description?.[lang]&&<p>{i.description[lang]}</p>}{(i.price?.[lang]||i.signup?.[lang])&&<p>{[i.price?.[lang],i.signup?.[lang]].filter(Boolean).join(' · ')}</p>}</div>
    <div className="pc-cal-actions">{loc&&<span className="pc-cal-chip">{loc.shortName?.[lang]||locName(loc,lang)}</span>}<div className="pc-addcal"><button type="button" className="pc-addcal-btn" aria-expanded={cal===i.id} aria-controls={'cal-'+i.id} onClick={()=>setCal(cal===i.id?'':i.id)}><CalIcon/>{lv?'Pievienot kalendāram':'Add to calendar'}</button>{cal===i.id&&(()=>{const links=calendarLinks(i,lang,loc?{name:locName(loc,lang),address:loc.address}:undefined,(typeof location!=='undefined'?location.origin:'https://lvplayersclub.lv')+pages.news[lang]);return <div className="pc-addcal-menu" id={'cal-'+i.id}><a href={links.google} target="_blank" rel="noopener noreferrer nofollow" data-ga="add_to_calendar" onClick={()=>setCal('')}>Google {lv?'kalendārs':'Calendar'}</a><a href={`/api/calendar/${encodeURIComponent(i.id)}?lang=${lang}`} rel="nofollow" data-ga="add_to_calendar" onClick={()=>setCal('')}>Apple / iPhone {lv?'kalendārs':'Calendar'}</a><a href={links.outlook} target="_blank" rel="noopener noreferrer nofollow" data-ga="add_to_calendar" onClick={()=>setCal('')}>Outlook</a></div>})()}</div>{i.link?<a className="pc-signup-btn" href={signup} target="_blank" rel="noopener noreferrer" data-ga="event_signup">{lv?'Pieteikties':'Sign up'}</a>:<button type="button" className="pc-signup-btn" aria-expanded={open===i.id} aria-controls={'signup-'+i.id} data-ga="event_signup" onClick={()=>setOpen(open===i.id?'':i.id)}>{lv?'Pieteikties':'Sign up'}</button>}</div>
    {open===i.id&&<div id={'signup-'+i.id} className="pc-cal-signup-wrap"><EventSignup lang={lang} title={title} date={i.date} start={i.start} venue={loc?locName(loc,lang)+' - '+loc.address:undefined} onClose={()=>setOpen('')}/></div>}
   </li>})}</ol>
  :<div className="pc-cal-foot"><p>{lv?'Jaunais pasākumu saraksts drīzumā. Seko mums sociālajos tīklos, lai neko nenokavētu.':"The next events list is coming soon. Follow us on social media so you don't miss anything."}</p></div>}
  {items.length>0&&<div className="pc-cal-foot"><p>{lv?'Lai pieteiktos, nospied "Pieteikties" pie pasākuma.':'To sign up, press "Sign up" next to the event.'}</p>{limit&&<a className="underlink" href={pages.news[lang]}>{lv?'Viss kalendārs':'Full calendar'} <Arrow/></a>}</div>}
 </section>;
}
