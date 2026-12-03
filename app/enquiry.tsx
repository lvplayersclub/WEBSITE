'use client';
import {useState} from 'react';
import {EMAIL} from '@/lib/site';
import Arrow from './arrow';
type Lang='lv'|'en';

/**
 * Shared sending for the event enquiry form and calendar "Pieteikties".
 * With a Web3Forms access key (Worker secret WEB3FORMS_KEY, rendered as <meta name="pc-forms-key">)
 * the message goes straight to lvplayersclub@gmail.com. Without a key, or if sending fails,
 * the visitor gets a visible fallback: Open Gmail, Open email app, Copy message.
 */
export type Mail={subject:string;body:string};
export type SendInput={subject:string;replyTo:string;fields:[string,string][];onSent?:()=>void};

export function useEnquiry(lang:Lang){
 const [state,setState]=useState<'idle'|'sending'|'sent'|'manual'>('idle');
 const [mail,setMail]=useState<Mail>({subject:'',body:''});
 async function send({subject,replyTo,fields,onSent}:SendInput){
  const body=fields.filter(([,v])=>v).map(([k,v])=>v.includes('\n')?`${k}:\n${v}`:`${k}: ${v}`).join('\n');
  setMail({subject,body});
  const key=document.querySelector('meta[name="pc-forms-key"]')?.getAttribute('content')||'';
  if(!key){setState('manual');return}
  setState('sending');
  try{
   const payload:Record<string,string>={access_key:key,subject,from_name:'lvplayersclub.lv',replyto:replyTo,botcheck:''};
   for(const [k,v] of fields)if(v)payload[k]=v;
   payload[lang==='lv'?'Valoda':'Language']=lang.toUpperCase();
   const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload)});
   const j=await r.json().catch(()=>({})) as {success?:boolean};
   if(r.ok&&j.success){setState('sent');onSent?.();try{(window as unknown as {gtag?:(...a:unknown[])=>void}).gtag?.('event','event_enquiry',{page_path:location.pathname})}catch{}}
   else setState('manual');
  }catch{setState('manual')}
 }
 return {state,mail,send,reset:()=>setState('idle')};
}

export function Honeypot(){return <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="pc-hp"/>}

export function EnquiryManual({lang,mail}:{lang:Lang;mail:Mail}){
 const lv=lang==='lv';const [copied,setCopied]=useState(false);
 const text=`${mail.subject}\n\n${mail.body}`;
 const gmail=`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}`;
 const mailto=`mailto:${EMAIL}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}`;
 return <div className="inquiry-manual" role="status" aria-live="polite">
  <strong>{lv?'Vēl viens solis: nosūti ziņu':'One more step: send the message'}</strong>
  <p>{lv?`Ziņa jau sagatavota. Nosūti to uz ${EMAIL}:`:`Your message is ready. Send it to ${EMAIL}:`}</p>
  <div className="inquiry-manual-actions">
   <a className="btn" href={gmail} target="_blank" rel="noopener noreferrer" data-ga="email_click">{lv?'Atvērt Gmail':'Open Gmail'} <Arrow/></a>
   <a className="btn btn-ghost" href={mailto} data-mail-direct="">{lv?'Atvērt e-pasta lietotni':'Open email app'}</a>
   <button type="button" className="btn btn-ghost" onClick={async()=>{try{await navigator.clipboard.writeText(text);setCopied(true)}catch{setCopied(false)}}}>{lv?'Kopēt ziņu':'Copy message'}</button>
  </div>
  {copied&&<p>{lv?`Ziņa nokopēta. Ielīmē to e-pastā uz ${EMAIL}.`:`Message copied. Paste it into an email to ${EMAIL}.`}</p>}
  <textarea readOnly rows={6} value={text} aria-label={lv?'Sagatavotā ziņa':'Prepared message'} onFocus={e=>e.currentTarget.select()}/>
 </div>;
}

export function EnquiryDone({lang,onAgain,text}:{lang:Lang;onAgain:()=>void;text?:string}){
 const lv=lang==='lv';
 return <div className="inquiry-done" role="status" aria-live="polite"><p>{text||(lv?'Paldies! Pieteikums nosūtīts. Atbildēsim uz tavu e‑pastu.':'Thank you! Your enquiry has been sent. We will reply to your email.')}</p><button type="button" className="underlink" onClick={onAgain}>{lv?'Nosūtīt vēl vienu':'Send another one'}</button></div>;
}

/** Inline sign-up form for one calendar event. */
export function EventSignup({lang,title,date,start,venue,onClose}:{lang:Lang;title:string;date:string;start:string;venue?:string;onClose:()=>void}){
 const lv=lang==='lv';const e=useEnquiry(lang);const dmy=date.split('-').reverse().join('.');
 if(e.state==='sent')return <div className="pc-cal-signup"><EnquiryDone lang={lang} onAgain={onClose} text={lv?`Paldies! Tavs pieteikums uz "${title}" nosūtīts. Atbildēsim uz tavu e‑pastu.`:`Thank you! Your sign-up for "${title}" has been sent. We will reply to your email.`}/></div>;
 return <form className="pc-cal-signup inquiry-form" onSubmit={ev=>{ev.preventDefault();const f=new FormData(ev.currentTarget);if(f.get('botcheck'))return;const g=(k:string)=>String(f.get(k)||'').trim();
   e.send({subject:`${lv?'Pieteikšanās':'Sign-up'}: ${title} (${dmy} ${start})`,replyTo:g('email'),fields:[[lv?'Pasākums':'Event',`${title}, ${dmy} ${start}${venue?', '+venue:''}`],[lv?'Vārds':'Name',g('name')],[lv?'E-pasts':'Email',g('email')],[lv?'Tālrunis':'Phone',g('phone')],[lv?'Cilvēku skaits':'People',g('people')],[lv?'Komentārs':'Comment',g('message')]]})}}>
  <p className="pc-cal-signup-title">{lv?`Pieteikties: ${title}, ${dmy}`:`Sign up: ${title}, ${dmy}`}</p>
  <div className="form-grid">
   <label><span>{lv?'Vārds':'Name'}</span><input name="name" required autoComplete="name" maxLength={150}/></label>
   <label><span>{lv?'E-pasts':'Email'}</span><input name="email" type="email" required autoComplete="email" maxLength={200}/></label>
   <label><span>{lv?'Tālrunis (nav obligāts)':'Phone (optional)'}</span><input name="phone" type="tel" autoComplete="tel" maxLength={40}/></label>
   <label><span>{lv?'Cilvēku skaits':'People'}</span><input name="people" type="number" min="1" max="100" defaultValue={1} required/></label>
  </div>
  <label><span>{lv?'Komentārs (nav obligāts)':'Comment (optional)'}</span><textarea name="message" rows={2} maxLength={1000}/></label>
  <Honeypot/>
  <div className="pc-cal-signup-actions"><button className="btn" type="submit" disabled={e.state==='sending'}>{e.state==='sending'?(lv?'Sūta…':'Sending…'):(lv?'Nosūtīt pieteikumu':'Send sign-up')} <Arrow/></button><button type="button" className="underlink" onClick={onClose}>{lv?'Aizvērt':'Close'}</button></div>
  {e.state==='manual'&&<EnquiryManual lang={lang} mail={e.mail}/>}
 </form>;
}
