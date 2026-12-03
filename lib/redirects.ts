import {staticRedirects,legacyGameSlugs} from './site';
import initial from './initial-content.json';
/** LV game slug -> EN slug, from the seed content (legacy URLs never change, so a static map is enough). */
const enByLv:Record<string,string>=Object.fromEntries(((initial as {games?:{slug?:string;id:string;enSlug?:string}[]}).games||[]).map(g=>[g.slug||g.id,g.enSlug||g.slug||g.id]));
/**
 * Returns the 301 target for a request path, or null. Handles: old WordPress URLs (Redirect Map tab), old game slugs,
 * /en/speles/{lv-slug} -> /en/games/{en-slug}, topic archives incl. /page/N, and trailing slashes - all in one hop.
 */
export function redirectFor(pathname:string):string|null{
 let p=pathname;try{p=decodeURIComponent(pathname)}catch{}
 const trimmed=p.length>1?p.replace(/\/+$/,''):p;const key=trimmed.toLowerCase();
 let target:string|null=staticRedirects[key]??null;
 if(!target){const topic=key.match(/^(\/en)?\/topic\/(barona-iela|vecriga)(\/page\/\d+)?$/);if(topic)target=staticRedirects[(topic[1]||'')+'/topic/'+topic[2]]}
 if(!target){const g=key.match(/^\/speles\/([a-z0-9-]+)$/);if(g&&legacyGameSlugs[g[1]])target='/speles/'+legacyGameSlugs[g[1]]}
 if(!target){const g=key.match(/^\/en\/speles\/([a-z0-9-]+)$/);if(g){const lv=legacyGameSlugs[g[1]]||g[1];target='/en/games/'+(enByLv[lv]||lv)}}
 if(!target&&trimmed!==p)target=trimmed||'/';
 if(!target)return null;
 return target===pathname?null:target;
}
