import manifest from './thumbs.json';
const m=manifest as Record<string,string>;
/** 640 px WebP copy of a bundled image (made once, see scripts/make-thumbs note in docs/LAUNCH.md). Admin uploads have none and load as they are. */
export function thumb(url?:string){return url?m[url]:undefined}
/** srcSet for a card image: small copy for phones and grids, the original for big screens. */
export function cardSrcSet(url?:string){const t=thumb(url);return t&&url?`${t} 640w, ${url} 1600w`:undefined}
