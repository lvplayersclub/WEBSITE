'use client';
import {useEffect,useId,useRef,useState} from 'react';
import type {Offer,Pair,SiteContent} from '@/lib/types';
import {offerHref,offerSteps,offerValidNow,visibleOffers} from '@/lib/offers';
import {getText} from '@/lib/copy';
import {locName} from '@/lib/site';
import {cardSrcSet} from '@/lib/thumbs';
import Arrow from './arrow';
type Lang='lv'|'en';

/** Homepage section "Piedāvājumi" (design D, Martins 2026-12-29): a simple list with small photos where the description opens under the row. Renders nothing when the section is switched off or no offer is visible. */
export default function Offers({content,lang,today}:{content:SiteContent;lang:Lang;today:string}){
  const lv=lang==='lv',t=getText(content,lang);
  const items=visibleOffers(content,today);
  const [open,setOpen]=useState(''),[desk,setDesk]=useState('');
  const deskButton=useRef<HTMLButtonElement|null>(null);
  useEffect(()=>{
    const pick=()=>{const m=location.hash.match(/^#piedavajums-(.+)$/);if(m)setOpen(decodeURIComponent(m[1]))};
    pick();window.addEventListener('hashchange',pick);return()=>window.removeEventListener('hashchange',pick);
  },[]);
  useEffect(()=>{if(!desk)deskButton.current?.focus()},[desk]);
  if(!items.length)return null;
  const text=(p?:Pair)=>p?.[lang]||p?.lv||'';
  const venue=(o:Offer)=>{const l=content.locations.find(x=>x.id===o.locationId);return l?locName(l,lang):lv?'Abos klubos':'Both venues'};
  const shown=items.find(o=>o.id===desk);
  return <section className="section pc-offers" id="piedavajumi">
    <h2 data-edit-key="offersTitle">{t.offersTitle}</h2>
    <ul>{items.map(o=>{
      const isOpen=open===o.id,id='piedavajums-'+o.id;
      const external=!!o.link&&/^https:/.test(o.link);
      return <li key={o.id} id={id}>
        <div className="pc-offer-row">
          {o.image?<img src={o.image} srcSet={cardSrcSet(o.image)} sizes="190px" alt={text(o.title)+' - '+venue(o)} loading="lazy" decoding="async"/>:<span className="pc-offer-noimg" aria-hidden="true"/>}
          <div className="pc-offer-main"><h3 id={id+'-nosaukums'}>{text(o.title)}</h3><p className="pc-offer-when">{[text(o.when),venue(o)].filter(Boolean).join(' · ')}</p>{text(o.lead)&&<p>{text(o.lead)}</p>}</div>
          {text(o.badge)&&<span className="pc-offer-badge">{text(o.badge)}</span>}
          <button type="button" id={id+'-poga'} className="pc-offer-toggle" data-preview-control aria-expanded={isOpen} aria-controls={id+'-apraksts'} aria-labelledby={`${id}-poga ${id}-nosaukums`} data-ga="offer_open" onClick={()=>setOpen(isOpen?'':o.id)}>{isOpen?(lv?'Aizvērt':'Close'):text(o.openLabel)||(lv?'Kā saņemt':'How to get it')}</button>
        </div>
        <div className="pc-offer-panel" id={id+'-apraksts'} hidden={!isOpen}>
          <div><ol>{offerSteps(o.steps,lang).map((s,i)=><li key={i}>{s}</li>)}</ol>{text(o.rules)&&<p>{text(o.rules)}</p>}</div>
          {(o.desk||o.link)&&<div className="pc-offer-actions">
            {o.desk&&<button type="button" className="pc-offer-btn" data-preview-control aria-haspopup="dialog" data-ga="offer_show" onClick={e=>{deskButton.current=e.currentTarget;setDesk(o.id)}}>{lv?'Uzrādīt kasē':'Show at the desk'}</button>}
            {o.link&&<a className={'pc-offer-btn'+(o.desk?' is-ghost':'')} href={offerHref(o.link,lang)} target={external?'_blank':undefined} rel={external?'noopener noreferrer':undefined} data-ga="offer_link">{text(o.linkLabel)||(lv?'Pieteikties':'Sign up')} <Arrow/></a>}
          </div>}
        </div>
      </li>})}</ul>
    {shown&&<DeskScreen offer={shown} venue={venue(shown)} address={content.locations.find(l=>l.id===shown.locationId)?.address} lang={lang} onClose={()=>setDesk('')}/>}
  </section>;
}

/** Full-screen view the visitor shows at the desk. The running Riga clock tells staff it is not a screenshot. */
function DeskScreen({offer:o,venue,address,lang,onClose}:{offer:Offer;venue:string;address?:string;lang:Lang;onClose:()=>void}){
  const lv=lang==='lv',dialog=useRef<HTMLDialogElement>(null),titleId=useId();const [now,setNow]=useState(()=>new Date());
  useEffect(()=>{const id=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(id)},[]);
  useEffect(()=>{const el=dialog.current,overflow=document.body.style.overflow;document.body.style.overflow='hidden';el?.showModal();return()=>{if(el?.open)el.close();document.body.style.overflow=overflow}},[]);
  const zone={timeZone:'Europe/Riga'} as const;
  const date=now.toLocaleDateString(lv?'lv-LV':'en-GB',{...zone,weekday:'long',day:'numeric',month:'long'});
  const valid=offerValidNow(o,now),badge=o.badge[lang]||o.badge.lv,lead=o.lead[lang]||o.lead.lv,when=o.when[lang]||o.when.lv;
  return <dialog ref={dialog} className="pc-desk" data-preview-control aria-labelledby={titleId} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}}><div className="pc-desk-in">
    <div className="pc-desk-top"><button type="button" onClick={onClose} autoFocus>{lv?'Aizvērt':'Close'}</button><span>Players Club</span></div>
    <h2 id={titleId}>{o.title[lang]||o.title.lv}</h2>
    <p className="pc-desk-where">{address||venue}{when&&<><br/>{when}</>}</p>
    {(badge||lead)&&<div className="pc-desk-box">{badge&&<b>{badge}</b>}{lead&&<p>{lead}</p>}</div>}
    <div className="pc-desk-clock"><div><p>{date.charAt(0).toUpperCase()+date.slice(1)}</p><time>{now.toLocaleTimeString('sv-SE',zone)}</time></div>{valid!==undefined&&<p className={'pc-desk-state'+(valid?'':' is-off')} role="status">{valid?(lv?'Derīgs tagad':'Valid now'):(lv?'Šobrīd nav derīgs':'Not valid now')}</p>}</div>
    <p className="pc-desk-note">{lv?'Parādi šo ekrānu kasē, pirms maksā. Pulkstenis iet, tāpēc ekrānuzņēmums neder.':'Show this screen at the desk before you pay. The clock is running, so a screenshot is not valid.'}</p>
  </div></dialog>;
}
