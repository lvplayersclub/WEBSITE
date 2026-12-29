'use client';
import {useEffect,useState} from 'react';
type Lang='lv'|'en';

/**
 * On computers, a mailto: link does nothing when no email app is set up (common with Chrome + Gmail in the browser).
 * This catches clicks on mailto: links on devices with a mouse and offers: Open Gmail, Open email app, Copy address.
 * Phones keep the normal behaviour (their mail apps handle mailto: well).
 */
export default function MailChooser({lang}:{lang:Lang}){
 const lv=lang==='lv';
 const [m,setM]=useState<{to:string;subject:string;body:string;href:string;x:number;y:number}|null>(null);
 const [copied,setCopied]=useState(false);
 useEffect(()=>{
  function onClick(e:MouseEvent){
   if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   const a=(e.target as Element|null)?.closest?.('a[href^="mailto:"]') as HTMLAnchorElement|null;if(!a)return;
   if(a.dataset.mailDirect!==undefined)return;
   if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
   e.preventDefault();
   const href=a.getAttribute('href')||'';const u=new URL(href);const to=decodeURIComponent(u.pathname);
   const r=a.getBoundingClientRect();const x=Math.min(Math.max(8,r.left),window.innerWidth-260);const below=r.bottom+8;const y=below+230>window.innerHeight?Math.max(8,r.top-238):below;
   setCopied(false);setM({to,subject:u.searchParams.get('subject')||'',body:u.searchParams.get('body')||'',href,x,y});
  }
  function onKey(e:KeyboardEvent){if(e.key==='Escape')setM(null)}
  function onScroll(){setM(null)}
  document.addEventListener('click',onClick);document.addEventListener('keydown',onKey);window.addEventListener('scroll',onScroll,{passive:true});
  return()=>{document.removeEventListener('click',onClick);document.removeEventListener('keydown',onKey);window.removeEventListener('scroll',onScroll)};
 },[]);
 useEffect(()=>{if(!m)return;function away(e:MouseEvent){if(!(e.target as Element)?.closest?.('.pc-mailmenu'))setM(null)}const t=setTimeout(()=>document.addEventListener('click',away),0);return()=>{clearTimeout(t);document.removeEventListener('click',away)}},[m]);
 if(!m)return null;
 const gmail=`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(m.to)}${m.subject?'&su='+encodeURIComponent(m.subject):''}${m.body?'&body='+encodeURIComponent(m.body):''}`;
 return <div className="pc-mailmenu" role="dialog" aria-label={lv?'Rakstīt e-pastu':'Write an email'} style={{left:m.x,top:m.y}}>
  <small>{m.to}</small>
  <a href={gmail} target="_blank" rel="noopener noreferrer" data-ga="email_click" onClick={()=>setM(null)}>{lv?'Rakstīt ar Gmail':'Write with Gmail'}</a>
  <a href={m.href} data-mail-direct="" data-ga="email_click" onClick={()=>setM(null)}>{lv?'Atvērt e-pasta lietotni':'Open email app'}</a>
  <button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(m.to);setCopied(true);setTimeout(()=>setM(null),1200)}catch{setCopied(false)}}}>{copied?(lv?'Adrese nokopēta ✓':'Address copied ✓'):(lv?'Kopēt adresi':'Copy address')}</button>
 </div>;
}
