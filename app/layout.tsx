import {headers} from 'next/headers';
import type {Metadata,Viewport} from 'next';
import {env} from 'cloudflare:workers';
import {analyticsScript} from '@/lib/analytics';
import {SITE_URL} from '@/lib/site';
import './globals.css';
import './design-styles.css';
export const metadata:Metadata={metadataBase:new URL(SITE_URL),title:'Players Club - Level up your fun',description:'Spēles, minigolfs, rodeo bullis un bārs divās lokācijās Rīgā. Games, mini golf, a rodeo bull and great nights in Riga.',icons:{icon:[{url:'/favicon.ico',sizes:'any'},{url:'/favicon-48.png',type:'image/png',sizes:'48x48'}],apple:'/apple-touch-icon.png'},manifest:'/site.webmanifest'};
export const viewport:Viewport={themeColor:'#0b0c0a'};
const FONTS_CSS='https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800;900&family=DM+Sans:wght@400;500;600;700&family=Oswald:wght@500;600;700&family=Montserrat:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:wght@700;800;900&display=swap';
export default async function RootLayout({children}:{children:React.ReactNode}){const h=await headers();const lang=h.get('x-players-language')==='en'?'en':'lv';const path=h.get('x-players-path')||'';const ga=(env as unknown as {GA_MEASUREMENT_ID?:string}).GA_MEASUREMENT_ID||'';const formsKey=((env as unknown as {WEB3FORMS_KEY?:string}).WEB3FORMS_KEY||'').trim();const formsOk=/^[a-f0-9-]{36}$/i.test(formsKey);const admin=/^\/(admin|entry)(\/|$)/.test(path);return <html lang={lang}><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link rel="stylesheet" href={FONTS_CSS}/>{!admin&&<script dangerouslySetInnerHTML={{__html:analyticsScript(ga)}}/>}{!admin&&formsOk&&<meta name="pc-forms-key" content={formsKey}/>}</head><body>{children}</body></html>}
