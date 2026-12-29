/**
 * Google Analytics 4 + Consent Mode v2 (basic mode: gtag.js loads only after the visitor accepts analytics).
 * The GA4 Measurement ID comes from the Worker variable GA_MEASUREMENT_ID (wrangler.jsonc "vars" or Cloudflare dashboard).
 * Tracked events: buy_ticket (shop.aula.lv), phone_click, email_click, add_to_calendar, event_signup, event_enquiry, offer_open, offer_show, offer_link.
 */
export function analyticsScript(id:string){const safe=/^G-[A-Z0-9]{4,20}$/.test(id)?id:'';return `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
(function(){var ID='${safe}',loaded=false;function load(){if(!ID||loaded)return;loaded=true;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);gtag('js',new Date());gtag('config',ID,{anonymize_ip:true})}
window.pcConsent=function(c){gtag('consent','update',{analytics_storage:c.analytics?'granted':'denied',ad_storage:c.marketing?'granted':'denied',ad_user_data:c.marketing?'granted':'denied',ad_personalization:c.marketing?'granted':'denied'});if(c.analytics)load()};
try{var v=JSON.parse(localStorage.getItem('pc-consent-v1')||'null');if(v)window.pcConsent(v)}catch(e){}
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a,button');if(!a)return;var h=a.getAttribute('href')||'',n=a.getAttribute('data-ga');if(!n){if(h.indexOf('shop.aula.lv')>-1)n='buy_ticket';else if(h.indexOf('tel:')===0)n='phone_click';else if(h.indexOf('mailto:')===0)n='email_click'}if(n)gtag('event',n,{link_url:h,page_path:location.pathname})},true);})();`}
