'use client';
import {useState} from 'react';
import type {SiteContent} from '@/lib/types';
import {tickerItems,type TickerItem} from '@/lib/announcements';
import Arrow from './arrow';

function Star(){return <svg className="pc-alertbar-star" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/></svg>}

function Item({i,hidden}:{i:TickerItem;hidden?:boolean}){
  return <li className={'pc-alertbar-item is-'+i.kind}>
    {i.kind==='alert'&&<span className="pc-alertbar-bang" aria-hidden="true">!</span>}
    <span className="pc-alertbar-text">{i.text}</span>
    {i.href&&<a className="pc-alertbar-link" href={i.href} tabIndex={hidden?-1:undefined} target={i.external?'_blank':undefined} rel={i.external?'noopener noreferrer':undefined} data-ga={i.ga}>{i.label}<Arrow/></a>}
    <Star/>
  </li>;
}

/** A3 moving strip under the homepage video. Renders nothing when there are no active lines. */
export default function NewsTicker({content,lang,today}:{content:SiteContent;lang:'lv'|'en';today:string}){
  const [paused,setPaused]=useState(false);
  const items=tickerItems(content,lang,today);
  if(!items.length)return null;
  const lv=lang==='lv';
  const chars=items.reduce((n,i)=>n+i.text.length+(i.label?.length||0)+8,0);
  const seconds=Math.max(20,Math.round(chars*0.32));
  return <section className={'pc-alertbar'+(paused?' is-paused':'')} aria-label={lv?'Aktuāli':'News'}>
    <div className="pc-alertbar-viewport">
      <div className="pc-alertbar-track" style={{animationDuration:seconds+'s'}}>
        <ul className="pc-alertbar-list">{items.map(i=><Item key={i.id} i={i}/>)}</ul>
        <ul className="pc-alertbar-list pc-alertbar-copy" aria-hidden="true">{items.map(i=><Item key={i.id} i={i} hidden/>)}</ul>
      </div>
    </div>
    <button type="button" className="pc-alertbar-pause" aria-pressed={paused} aria-label={paused?(lv?'Turpināt slīdēšanu':'Resume scrolling'):(lv?'Apturēt slīdēšanu':'Pause scrolling')} onClick={()=>setPaused(p=>!p)}>{paused?'▷':'Ⅱ'}</button>
  </section>;
}
