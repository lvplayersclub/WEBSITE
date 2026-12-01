import {env} from 'cloudflare:workers';
import {SITE_URL} from '@/lib/site';
export async function GET(req:Request){
 const host=new URL(req.url).hostname;const live=host==='lvplayersclub.lv'&&(env as unknown as {SITE_NOINDEX?:string}).SITE_NOINDEX!=='1';
 const body=live?`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /entry\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`:`User-agent: *\nDisallow: /\n`;
 return new Response(body,{headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'public, max-age=3600'}});
}
