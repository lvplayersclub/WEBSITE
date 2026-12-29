import type {CalendarItem} from './types';
export const calendarTypes={tournament:{lv:'Turnīrs',en:'Tournament',color:'#e5484d'},beerpong:{lv:'Beer pong',en:'Beer pong',color:'#ffe533'},special:{lv:'Īpašais vakars',en:'Special night',color:'#f97316'}} as const;
export function todayRiga(){return new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Riga'})}
export function upcoming(items:CalendarItem[]|undefined,today=todayRiga()){return (items||[]).filter(i=>i.published&&i.date>=today).sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start))}
/** End time: explicit "end", otherwise start + hours (default 3 h). Returns [endDate, endTime]. */
export function endOf(i:CalendarItem):[string,string]{if(i.end){const next=i.end<=i.start;return [next?addDays(i.date,1):i.date,i.end]}const [h,m]=i.start.split(':').map(Number);const total=h*60+m+Math.round((i.hours||3)*60);const days=Math.floor(total/1440),mins=total%1440;return [addDays(i.date,days),String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0')]}
export function addDays(date:string,n:number){const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
/** Riga local date+time -> UTC "YYYYMMDDTHHMMSSZ" (handles EET/EEST). */
export function rigaToUtc(date:string,time:string){const [y,mo,d]=date.split('-').map(Number),[h,mi]=time.split(':').map(Number);let guess=Date.UTC(y,mo-1,d,h,mi);for(let k=0;k<2;k++){const local=new Date(guess).toLocaleString('sv-SE',{timeZone:'Europe/Riga'}).replace(' ','T');const diff=Date.parse(local+'Z')-guess;guess=Date.UTC(y,mo-1,d,h,mi)-diff}return new Date(guess).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')}
/** ISO 8601 with Riga offset, for schema.org Event. */
export function rigaIso(date:string,time:string){const utc=rigaToUtc(date,time);const ms=Date.UTC(+utc.slice(0,4),+utc.slice(4,6)-1,+utc.slice(6,8),+utc.slice(9,11),+utc.slice(11,13));const off=Math.round((Date.UTC(+date.slice(0,4),+date.slice(5,7)-1,+date.slice(8,10),+time.slice(0,2),+time.slice(3,5))-ms)/60000);return `${date}T${time}:00+${String(Math.floor(off/60)).padStart(2,'0')}:${String(off%60).padStart(2,'0')}`}
function esc(s:string){return s.replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n')}
function fold(line:string){const out:string[]=[];let rest=line;while(new TextEncoder().encode(rest).length>73){let cut=73;while(new TextEncoder().encode(rest.slice(0,cut)).length>73)cut--;out.push(rest.slice(0,cut));rest=' '+rest.slice(cut)}out.push(rest);return out.join('\r\n')}
export function ics(i:CalendarItem,lang:'lv'|'en',location:{name:string;address:string}|undefined,url:string){const [ed,et]=endOf(i);const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Players Club//Calendar//LV','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT',`UID:${i.id}@lvplayersclub.lv`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')}`,`DTSTART:${rigaToUtc(i.date,i.start)}`,`DTEND:${rigaToUtc(ed,et)}`,`SUMMARY:${esc(i.title[lang]||i.title.lv)}`,`DESCRIPTION:${esc([i.description?.[lang],i.price?.[lang],i.signup?.[lang],url].filter(Boolean).join('\n'))}`,location?`LOCATION:${esc(location.name+', '+location.address)}`:'',`URL:${url}`,'END:VEVENT','END:VCALENDAR'].filter(Boolean);return lines.map(fold).join('\r\n')+'\r\n'}
/** "Pieteikties" target: the event's own link, else a prefilled email to the club. */
export function signupHref(i:CalendarItem,lang:'lv'|'en',email:string,locLabel?:string){if(i.link)return i.link;const lv=lang==='lv';const title=i.title[lang]||i.title.lv;const dmy=i.date.split('-').reverse().join('.');const subject=(lv?'Pieteikums: ':'Sign-up: ')+title+' '+dmy;const body=lv?`Sveiki!\n\nVēlos pieteikties pasākumam "${title}" ${dmy} plkst. ${i.start}${locLabel?' ('+locLabel+')':''}.\n\nVārds:\nCilvēku skaits:\nTālrunis:\n`:`Hi!\n\nI'd like to sign up for "${title}" on ${dmy} at ${i.start}${locLabel?' ('+locLabel+')':''}.\n\nName:\nNumber of people:\nPhone:\n`;return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}
const LV_MONTHS=['janvārī','februārī','martā','aprīlī','maijā','jūnijā','jūlijā','augustā','septembrī','oktobrī','novembrī','decembrī'];
const EN_MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
/** "12. decembrī" / "12 December" */
export function dayMonth(date:string,lang:'lv'|'en'){const [,m,d]=date.split('-').map(Number);return lang==='lv'?`${d}. ${LV_MONTHS[m-1]}`:`${d} ${EN_MONTHS[m-1]}`}

/** One-click "add to calendar" links. Google + Outlook open the visitor's web calendar with the event filled in; Apple/other use the .ics file. */
export function calendarLinks(i:CalendarItem,lang:'lv'|'en',location:{name:string;address:string}|undefined,url:string){
 const title=i.title[lang]||i.title.lv;const [ed,et]=endOf(i);const loc=location?`${location.name}, ${location.address}`:'';
 const details=[i.description?.[lang],i.signup?.[lang],url].filter(Boolean).join('\n\n');
 const g=(d:string,t:string)=>d.replace(/-/g,'')+'T'+t.replace(':','')+'00';
 const google='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:title,dates:`${g(i.date,i.start)}/${g(ed,et)}`,ctz:'Europe/Riga',details,location:loc}).toString();
 const outlook='https://outlook.live.com/calendar/0/deeplink/compose?'+new URLSearchParams({path:'/calendar/action/compose',rru:'addevent',subject:title,startdt:rigaIso(i.date,i.start),enddt:rigaIso(ed,et),location:loc,body:details}).toString();
 return {google,outlook};
}
