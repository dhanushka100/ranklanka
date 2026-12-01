import {classify} from './creator-categories';
export type Creator={id:string;name:string;photo:string;category:string;subscribers:number|null;views:number|null;videos:number|null;description:string};
const valid=(id:string)=>/^UC[\w-]{22}$/.test(id);
const queries=['Sri Lanka YouTuber','Sinhala comedy','Sri Lanka gaming','Sri Lanka cooking','Sri Lanka travel vlog','Sinhala technology','Sri Lanka Tamil vlog','Sri Lanka music'];
async function request(path:string,params:Record<string,string>,key:string,seconds:number){
 const url=new URL(`https://www.googleapis.com/youtube/v3/${path}`);url.search=new URLSearchParams({...params,key}).toString();
 const response=await fetch(url,{next:{revalidate:seconds},signal:AbortSignal.timeout(8000)});if(!response.ok)throw new Error('YouTube request failed');return await response.json();
}
export async function creators():Promise<{rows:Creator[];status:string}>{
 const key=process.env.YOUTUBE_API_KEY;const seeds=[...new Set((process.env.YOUTUBE_CHANNEL_IDS||'').split(',').map(x=>x.trim()).filter(valid))];
 if(!key)return {rows:[],status:'Awaiting API configuration.'};
 const candidates=new Set<string>();let incomplete=false;
 for(const q of queries){try{const data=await request('search',{part:'snippet',type:'channel',q,maxResults:'25',regionCode:'LK'},key,86400);for(const item of data.items||[]){const id=item.id?.channelId;if(typeof id==='string'&&valid(id))candidates.add(id);}}catch{incomplete=true;}}
 const ids=[...new Set([...seeds,...candidates])].slice(0,250);const curated=new Set(seeds);const rows:Creator[]=[];
 for(let i=0;i<ids.length;i+=50){try{const data=await request('channels',{part:'snippet,statistics',id:ids.slice(i,i+50).join(',')},key,3600);for(const x of data.items||[]){if(!curated.has(x.id)&&x.snippet.country!=='LK')continue;const n=(v:unknown)=>typeof v==='string'&&/^\d+$/.test(v)?Number(v):null;rows.push({id:x.id,name:x.snippet.title,photo:x.snippet.thumbnails?.medium?.url||'',category:classify(x.snippet.title,x.snippet.description||''),subscribers:x.statistics.hiddenSubscriberCount?null:n(x.statistics.subscriberCount),views:n(x.statistics.viewCount),videos:n(x.statistics.videoCount),description:x.snippet.description||''});}}catch{incomplete=true;}}
 return {rows:rows.sort((a,b)=>(b.subscribers??-1)-(a.subscribers??-1)||a.id.localeCompare(b.id)),status:`YouTube Data API · curated and self-declared Sri Lanka channels · discovery cached up to 24 hours; statistics up to one hour. Not a nationwide census.${incomplete?' Some requests failed; results may be incomplete.':''}`};
}


/**
 * Resolve an individual channel directly when it has dropped out of the
 * discoverable top-250 batch or a cached search result is inconsistent.
 * The channel must still be associated with Sri Lanka or explicitly seeded.
 * Never invent numbers or profiles if the official API returns nothing.
 */
export async function creatorById(id:string):Promise<Creator|null>{
 if(!valid(id))return null;
 const key=process.env.YOUTUBE_API_KEY;
 if(!key)return null;
 try{
  const data=await request('channels',{part:'snippet,statistics',id},key,3600);
  const channel=(data.items||[]).find((item:{id?:string})=>item.id===id);
  if(!channel||!channel.snippet)return null;
  const seeded=(process.env.YOUTUBE_CHANNEL_IDS||'').split(',').some(x=>x.trim()===id);
  if(!seeded&&channel.snippet.country!=='LK')return null;
  const numberOrNull=(value:unknown)=>typeof value==='string'&&/^\d+$/.test(value)?Number(value):null;
  return {
   id:channel.id,
   name:channel.snippet.title,
   photo:channel.snippet.thumbnails?.medium?.url||'',
   category:classify(channel.snippet.title,channel.snippet.description||''),
   subscribers:channel.statistics?.hiddenSubscriberCount?null:numberOrNull(channel.statistics?.subscriberCount),
   views:numberOrNull(channel.statistics?.viewCount),
   videos:numberOrNull(channel.statistics?.videoCount),
   description:channel.snippet.description||''
  };
 }catch{return null;}
}
