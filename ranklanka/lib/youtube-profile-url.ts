/**
 * Only channel-profile links are valid sources for a YouTube creator.
 * Video, Shorts, playlist and livestream links must not be ranked as channels.
 * Handle and legacy username resolution use the official YouTube channels.list API.
 */
export type YouTubeProfile =
  | {kind:'id';value:string}
  | {kind:'handle';value:string}
  | {kind:'username';value:string};

const allowedHosts=new Set(['youtube.com','www.youtube.com','m.youtube.com']);
const tabs=new Set(['videos','featured','streams','shorts','about','playlists','community']);

export function parseYouTubeProfile(raw:string):YouTubeProfile|null{
  try{
    const url=new URL(raw);
    if(url.protocol!=='https:'||url.username||url.password||url.port&&url.port!=='443')return null;
    if(!allowedHosts.has(url.hostname.toLowerCase().replace(/\.$/,'')))return null;
    const parts=url.pathname.split('/').filter(Boolean).map(part=>decodeURIComponent(part));
    if(parts.length===0||parts.length>3)return null;
    const [first,second,third]=parts;
    if(parts.length===3||second&&!tabs.has(second)&&first?.startsWith('@'))return null;
    if(first==='channel'&&second&&/^UC[\w-]{22}$/.test(second)&&!third)
      return {kind:'id',value:second};
    if(first?.startsWith('@')&&/^@[\p{L}\p{N}._-]{3,30}$/u.test(first)&&parts.length<=2)
      return {kind:'handle',value:first};
    if(first==='user'&&second&&/^[A-Za-z0-9._-]{2,100}$/.test(second)&&parts.length===2)
      return {kind:'username',value:second};
    return null;
  }catch{return null;}
}
