import type {Design} from './design';
export type Pair={lv:string;en:string};
export type GalleryPhoto={id:string;url:string;caption:Pair};
export type MenuItem={id:string;name:Pair;description:Pair;price:string};
export type MenuSection={id:string;title:Pair;items:MenuItem[]};
export type MenuDocument={sections?:MenuSection[];id:string;kind:'drinks'|'food';title:Pair;url:string};
export type ReviewRatings={google?:number|null;tripadvisor?:number|null;checkedAt?:string};
export type Location={nameEn?:string;shortName?:Pair;about?:Pair;seoTitle?:Pair;metaDescription?:Pair;heroPhotoId?:string;vipGallery?:GalleryPhoto[];ratings?:ReviewRatings;menus?:MenuDocument[];slug?:string;gallery?:GalleryPhoto[];restrictions?:Pair;vipEnabled?:boolean;vipDetails?:Pair;id:string;name:string;address:string;area:Pair;signature:Pair;description:Pair;price:string;studentPrice:string;image:string;ticketUrl:string;googleUrl:string;tripadvisorUrl:string;mapEmbed:string;hours:Pair;published:boolean;menuUrl:string};
export type Event={imageAlt?:Pair;id:string;title:Pair;description:Pair;date:string;endDate:string;locationId:string;image:string;link:string;published:boolean};
export type Game={imageAlt?:Pair;gallery?:GalleryPhoto[];enSlug?:string;seoTitle?:Pair;metaDescription?:Pair;category?:'galda'|'sporta'|'arkades'|'prata';slug?:string;details?:Pair;locationIds?:string[];id:string;title:Pair;description:Pair;image:string;published:boolean};
export type Announcement={id:string;kind:'event'|'info'|'alert';text:Pair;link?:string;linkLabel?:Pair;from?:string;to?:string;published:boolean};
export type CalendarItem={ticker?:boolean;id:string;date:string;start:string;end?:string;hours?:number;title:Pair;description?:Pair;locationId:string;type:'tournament'|'beerpong'|'special';price?:Pair;signup?:Pair;link?:string;published:boolean};
/** Homepage offer. badge = the big text (discount or price). steps = one step per line. to = last day shown. desk = visitor shows it at the desk; days (0 = Sunday), start and end say when it is valid there. */
export type Offer={id:string;title:Pair;badge:Pair;when:Pair;lead:Pair;steps:Pair;rules:Pair;locationId:string;image:string;openLabel?:Pair;link?:string;linkLabel?:Pair;to?:string;ticker?:boolean;desk?:boolean;days?:number[];start?:string;end?:string;published:boolean};
export type SiteContent={offersEnabled?:boolean;offers?:Offer[];announcements?:Announcement[];calendar?:CalendarItem[];gamesSchemaVersion?:number;menuSchemaVersion?:number;games?:Game[];logo?:string;images?:{games:string;partyBanner:string;partyPage:string};design?:Design;copy?:Record<string,Pair>;heroVideo:string;heroPoster:string;drinksUrl:string;socials:{facebook:string;instagram:string;tiktok:string};locations:Location[];events:Event[]};
