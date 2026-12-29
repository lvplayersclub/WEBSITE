import type {Offer,Pair,SiteContent} from './types';
import {addDays,todayRiga} from './calendar';
import {pages} from './site';

/** Offers visitors see: section switched on, offer published, not past its last day, venue still public. */
export function visibleOffers(c:SiteContent,today=todayRiga()):Offer[]{
  if(!c.offersEnabled)return [];
  return (c.offers||[]).filter(o=>o.published&&(!o.to||o.to>=today)&&(!o.locationId||c.locations.some(l=>l.id===o.locationId&&l.published)));
}

/** "Kā saņemt" is one text field in the admin; every line is one step. */
export function offerSteps(steps:Pair,lang:'lv'|'en'){return (steps[lang]||steps.lv).split('\n').map(s=>s.trim()).filter(Boolean)}

/** The admin holds one link per offer. A link to one of our own LV pages opens the EN page on the EN site. */
export function offerHref(link:string,lang:'lv'|'en'){
  if(lang==='lv'||!link.startsWith('/'))return link;
  const [path,hash]=link.split('#');
  const page=Object.values(pages).find(p=>p.lv===path);
  return page?page.en+(hash?'#'+hash:''):link;
}

/** Is the offer valid at this moment in Riga? undefined = no days or times were set, so we make no claim. */
export function offerValidNow(o:Offer,now=new Date()):boolean|undefined{
  if(!o.days?.length&&!o.start)return undefined;
  const [date,clock]=now.toLocaleString('sv-SE',{timeZone:'Europe/Riga'}).split(' ');
  const time=clock.slice(0,5);
  const on=(d:string)=>!o.days?.length||o.days.includes(new Date(d+'T12:00:00Z').getUTCDay());
  if(!o.start||!o.end)return on(date);
  if(o.start<o.end)return on(date)&&time>=o.start&&time<o.end;
  return (on(date)&&time>=o.start)||(on(addDays(date,-1))&&time<o.end); // runs past midnight
}

/** Drafts the admin starts with until offers are saved for the first time. All hidden from visitors. */
export const defaultOffers:Offer[]=[
  {id:'offer-piektdiena',published:false,desk:true,locationId:'barona',days:[5],start:'19:00',end:'20:00',image:'/assets/barona-minigolf.jpg',
    title:{lv:'Piektdienas atlaide',en:'Friday discount'},badge:{lv:'',en:''},when:{lv:'Piektdienās 19:00-20:00',en:'Fridays 19:00-20:00'},
    lead:{lv:'Nāc agrāk un maksā mazāk.',en:'Come early and pay less.'},
    steps:{lv:'Atnāc piektdien no 19:00 līdz 20:00.\nAtver šo piedāvājumu telefonā.\nUzrādi to kasē, pirms maksā.',en:'Come on Friday between 19:00 and 20:00.\nOpen this offer on your phone.\nShow it at the desk before you pay.'},
    rules:{lv:'Piektdienās pēc 18:00 ieeja no 18 gadu vecuma.',en:'Fridays after 18:00: entry from age 18.'}},
  {id:'offer-dzimsanas-diena',published:false,locationId:'',image:'/assets/imported/e6d64a0e-4107-4bec-9cf5-f026a28488ed.jpg',
    title:{lv:'Dzimšanas diena',en:'Birthday'},badge:{lv:'',en:''},when:{lv:'',en:''},
    lead:{lv:'Svini pie mums. Savu kūku drīkst ņemt līdzi.',en:'Celebrate with us. You can bring your own cake.'},
    steps:{lv:'Izvēlies klubu un datumu.\nAizpildi pieteikumu vai piezvani mums.',en:'Choose the venue and date.\nFill in the form or call us.'},
    rules:{lv:'',en:''},link:'/pasakumi#pieprasijums',linkLabel:{lv:'Pieteikt svinības',en:'Book a party'}},
  {id:'offer-iepazisanas-vakari',published:false,locationId:'',image:'/assets/hero.jpg',
    title:{lv:'Iepazīšanās vakari',en:'Meet new people nights'},badge:{lv:'',en:''},when:{lv:'',en:''},
    lead:{lv:'Vakars, kurā iepazīties pie spēļu galda.',en:'An evening to meet new people over a game.'},
    steps:{lv:'Izvēlies vakaru.\nPiesakies ar pogu zemāk.\nAtnāc uz klubu norādītajā laikā.',en:'Choose an evening.\nSign up with the button below.\nCome to the venue at the given time.'},
    rules:{lv:'',en:''},openLabel:{lv:'Kā pieteikties',en:'How to sign up'},link:'mailto:lvplayersclub@gmail.com',linkLabel:{lv:'Pieteikties',en:'Sign up'}},
  {id:'offer-studentu-cena',published:false,locationId:'',image:'/assets/games/players-club-ludo-riga-1.webp',
    title:{lv:'Studentu cena',en:'Student price'},badge:{lv:'no 13 €',en:'from €13'},when:{lv:'',en:''},
    lead:{lv:'Barona ielā 13 €, XL Vecrīgā 18 €.',en:'Barona Street €13, XL Old Riga €18.'},
    steps:{lv:'Atnāc uz jebkuru no abiem klubiem.\nPērc biļeti par studentu cenu.',en:'Come to either venue.\nBuy a ticket at the student price.'},
    rules:{lv:'',en:''},link:'/#cenas',linkLabel:{lv:'Skatīt cenas',en:'See prices'}}
];
