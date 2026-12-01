import {headers} from 'next/headers';
import type {Metadata} from 'next';
import {env} from 'cloudflare:workers';
import {analyticsScript} from '@/lib/analytics';
import {SITE_URL} from '@/lib/site';
import './globals.css';
import './design-styles.css';
export const metadata:Metadata={metadataBase:new URL(SITE_URL),title:'Players Club - Level up your fun',description:'Spēles, minigolfs, rodeo bullis un bārs divās lokācijās Rīgā. Games, mini golf, a rodeo bull and great nights in Riga.',icons:{icon:'/assets/playersclub-logo.png'}};
export default async function RootLayout({children}:{children:React.ReactNode}){const h=await headers();const lang=h.get('x-players-language')==='en'?'en':'lv';const path=h.get('x-players-path')||'';const ga=(env as unknown as {GA_MEASUREMENT_ID?:string}).GA_MEASUREMENT_ID||'';const admin=/^\/(admin|entry)(\/|$)/.test(path);return <html lang={lang}><head>{!admin&&<script dangerouslySetInnerHTML={{__html:analyticsScript(ga)}}/>}</head><body>{children}</body></html>}
