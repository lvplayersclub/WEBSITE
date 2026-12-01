'use client';
import {useState} from 'react';
import type {SiteContent} from '@/lib/types';
import {locationMenus} from '@/lib/menus';
import {locName} from '@/lib/site';
import Arrow from './arrow';
/** Menu page layout A: one text menu (food + drinks) per venue, venue switch + sticky category chips. */
export default function MenuPage({content,lang}:{content:SiteContent;lang:'lv'|'en'}){const locs=content.locations.filter(l=>l.published);const [venue,setVenue]=useState(locs[0]?.id||'');const lv=lang==='lv';
 return <section className="section menu-section location-menus pc-menu"><div className="pc-menu-venues" role="group" aria-label={lv?'Izvēlies klubu':'Choose a club'}>{locs.map(l=><button type="button" key={l.id} aria-pressed={venue===l.id} onClick={()=>setVenue(l.id)}>{locName(l,lang)}</button>)}</div>
 {locs.map(l=>{const docs=locationMenus(content,l);const secs=(['food','drinks'] as const).flatMap(kind=>docs.filter(m=>m.kind===kind).flatMap(m=>(m.sections||[]).filter(s=>s.items.length).map(s=>({id:`menu-${l.id}-${m.id}-${s.id}`,s}))));const seen=new Set<string>();const uniq=secs.filter(x=>{const k=JSON.stringify(x.s);if(seen.has(k))return false;seen.add(k);return true});
  return <div className="pc-menu-venue" key={l.id} hidden={venue!==l.id}><p className="pc-menu-address"><a href={l.googleUrl} target="_blank" rel="noopener noreferrer">{l.address} · Google Maps <Arrow/></a></p>{uniq.length?<><nav className="pc-menu-chips" aria-label={lv?'Kategorijas':'Categories'}>{uniq.map(x=><a key={x.id} href={'#'+x.id}>{x.s.title[lang]||x.s.title.lv}</a>)}</nav><div className="pc-menu-grid">{uniq.map(x=><section className="pc-menu-sec" id={x.id} key={x.id}><h2>{x.s.title[lang]||x.s.title.lv}</h2><ul>{x.s.items.map(it=><li key={it.id}><div className="pc-menu-row"><span className="pc-menu-name">{it.name[lang]||it.name.lv}</span><span className="pc-menu-dots" aria-hidden="true"/><span className="pc-menu-price">{it.price}</span></div>{(it.description[lang]||it.description.lv)&&<p>{it.description[lang]||it.description.lv}</p>}</li>)}</ul></section>)}</div></>:<p className="menu-unavailable">{lv?'Ēdienkarte drīzumā. Jautā par izvēli bārā.':'Menu coming soon. Ask our bar team.'}</p>}</div>})}
 </section>}
