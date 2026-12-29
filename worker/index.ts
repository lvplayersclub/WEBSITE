import handler from 'vinext/server/fetch-handler';
import {passwordGate} from '../lib/password-auth';
import {redirectFor} from '../lib/redirects';
const PROD_HOST='lvplayersclub.lv';
const PRIVATE=/^\/(admin|api|entry)(?:\/|$)/;
const TRACKING=/^(utm_[a-z]+|fbclid|gclid|gbraid|wbraid|msclkid|mc_[a-z]+|_ga)$/i;
const edgeCache=()=>(caches as unknown as {default:Cache}).default;
type Env=Cloudflare.Env&{SITE_NOINDEX?:string;HTML_CACHE_SECONDS?:string};
export default {
 async fetch(request:Request,env:Env,ctx:ExecutionContext){
  const url=new URL(request.url);
  // 1) Canonical host: www -> apex (http -> https is enforced by Cloudflare "Always Use HTTPS").
  if(url.hostname==='www.'+PROD_HOST){url.hostname=PROD_HOST;url.protocol='https:';return Response.redirect(url.toString(),301)}
  // 2) Old URLs and trailing slashes -> new URLs (single 301 hop).
  if(request.method==='GET'||request.method==='HEAD'){const target=redirectFor(url.pathname);if(target){const to=new URL(target,url.origin);if(!target.includes('#'))to.search=url.search;return new Response(null,{status:301,headers:{Location:to.toString(),'Cache-Control':'public, max-age=86400'}})}}
  const blocked=await passwordGate(request,env);if(blocked)return blocked;
  const isPrivate=PRIVATE.test(url.pathname);const isAdmin=(request.headers.get('cookie')||'').includes('__Host-pc_admin=');
  const noindex=url.hostname!==PROD_HOST||env.SITE_NOINDEX==='1';
  // 3) Edge cache for public HTML (visitors without an admin session). Admin edits show up within HTML_CACHE_SECONDS (default 120 s).
  const ttl=Number(env.HTML_CACHE_SECONDS||120);const cacheable=url.hostname!=='localhost'&&request.method==='GET'&&!isPrivate&&!isAdmin&&ttl>0&&!url.pathname.startsWith('/assets/')&&!/\.[a-z0-9]{2,5}$/i.test(url.pathname);
  let cacheKey:Request|undefined;
  if(cacheable){const k=new URL(url.toString());for(const name of [...k.searchParams.keys()])if(TRACKING.test(name))k.searchParams.delete(name);k.hash='';cacheKey=new Request(k.toString(),{method:'GET'});const hit=await edgeCache().match(cacheKey).catch(()=>undefined);if(hit){const r=new Response(hit.body,hit);r.headers.set('X-Cache','HIT');return r}}
  const headers=new Headers(request.headers);headers.set('x-players-language',url.pathname.match(/^\/en(?:\/|$)/)?'en':'lv');headers.set('x-players-path',url.pathname);
  const response=await handler.fetch(new Request(request,{headers}),env,ctx);
  const result=new Response(response.body,response);
  // 4) Headers
  const type=result.headers.get('content-type')||'';
  if(isPrivate||isAdmin)result.headers.set('Cache-Control','private, no-store');
  else if(url.pathname.startsWith('/_next/static/')||/\/assets\/.+-[A-Za-z0-9_-]{8,}\.(js|css|woff2?)$/.test(url.pathname))result.headers.set('Cache-Control','public, max-age=31536000, immutable');
  else if(url.pathname.startsWith('/assets/')||url.pathname.startsWith('/api/media/'))result.headers.set('Cache-Control','public, max-age=604800, stale-while-revalidate=86400');
  else if(type.includes('text/html')&&result.status===200)result.headers.set('Cache-Control',`public, max-age=0, s-maxage=${ttl}, stale-while-revalidate=600`);
  else if(!result.headers.has('Cache-Control'))result.headers.set('Cache-Control','public, max-age=300');
  if(isPrivate||noindex)result.headers.set('X-Robots-Tag','noindex, nofollow');else result.headers.delete('X-Robots-Tag');
  result.headers.set('X-Content-Type-Options','nosniff');result.headers.set('Referrer-Policy','strict-origin-when-cross-origin');
  if(url.hostname===PROD_HOST)result.headers.set('Strict-Transport-Security','max-age=31536000');
  if(cacheKey&&result.status===200&&type.includes('text/html')&&!result.headers.has('Set-Cookie')){result.headers.set('X-Cache','MISS');ctx.waitUntil(edgeCache().put(cacheKey,result.clone()).catch(()=>undefined))}
  return result;
 }
};
