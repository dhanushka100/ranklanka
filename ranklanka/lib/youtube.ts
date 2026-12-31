import {classify} from './creator-categories';
import {verifiedListings} from './listings';
import {parseYouTubeProfile} from './youtube-profile-url';
import {cachedCreators} from './youtube-catalog';
import {youtubeFetchCache} from './youtube-fetch-cache';
import observedCandidates from '../content/previously-observed-channel-ids.json';

export type Creator={
  id:string;name:string;photo:string;category:string;
  subscribers:number|null;views:number|null;videos:number|null;description:string;
  /** Present ONLY when this row is a fallback from a prior successful API call. */
  cachedAt?:string;
};

const valid=(id:string)=>/^UC[\w-]{22}$/.test(id);
const queries=[
  'Sri Lanka YouTuber','Sinhala comedy','Sri Lanka gaming','Sri Lanka cooking',
  'Sri Lanka travel vlog','Sinhala technology','Sri Lanka Tamil vlog','Sri Lanka music'
];

async function request(
  path:string,params:Record<string,string>,key:string,seconds:number,fresh=false
){
  const url=new URL('https://www.googleapis.com/youtube/v3/'+path);
  url.search=new URLSearchParams({...params,key}).toString();
  const response=await fetch(url,{
    ...youtubeFetchCache(seconds,fresh),
    signal:AbortSignal.timeout(8000)
  });
  if(!response.ok){
    // Never log the request URL because the YouTube API key is in its query.
    let reason='unspecified';
    try{
      const json=await response.json();
      const value=json?.error?.errors?.[0]?.reason;
      if(typeof value==='string'&&/^[a-zA-Z_]{1,70}$/.test(value))
        reason=value;
    }catch{ /* The API error body can be absent. */ }
    console.warn('RankLanka YouTube',path,'HTTP',response.status,'reason',reason);
    throw new Error('YouTube '+path+' HTTP '+response.status);
  }
  return await response.json();
}

/**
 * Only manually approved public YouTube channel profiles are trusted.
 * A pending or rejected community submission is never published.
 */
async function approvedChannelIds(key:string):Promise<{ids:string[];incomplete:boolean}>{
  const submissions=(await verifiedListings('youtube')).slice(0,25);
  const profiles=submissions
    .map(row=>parseYouTubeProfile(row.url))
    .filter((value):value is NonNullable<typeof value>=>value!==null);
  const direct=profiles.filter(x=>x.kind==='id').map(x=>x.value);
  const names=[...new Set(profiles.filter(x=>x.kind!=='id').map(x=>x.kind+':'+x.value))]
    .map(token=>{
      const index=token.indexOf(':');
      return {kind:token.slice(0,index),value:token.slice(index+1)};
    });
  let incomplete=false;
  const found=await Promise.all(names.map(async ({kind,value})=>{
    try{
      const params:Record<string,string>=kind==='handle'?{forHandle:value}:{forUsername:value};
      const data=await request('channels',{part:'id',...params},key,86400);
      const id=data.items?.[0]?.id;
      return typeof id==='string'&&valid(id)?id:null;
    }catch{incomplete=true;return null;}
  }));
  return {ids:[...new Set([...direct,...found.filter((id):id is string=>!!id)])],incomplete};
}

function toCreator(channel:any):Creator{
  const parseNumber=(value:unknown)=>
    typeof value==='string'&&/^\d+$/.test(value)&&Number.isSafeInteger(Number(value))
      ?Number(value):null;
  return {
    id:channel.id,
    name:channel.snippet.title,
    photo:channel.snippet.thumbnails?.medium?.url||'',
    category:classify(channel.snippet.title,channel.snippet.description||''),
    subscribers:channel.statistics?.hiddenSubscriberCount?null:parseNumber(channel.statistics?.subscriberCount),
    views:parseNumber(channel.statistics?.viewCount),
    videos:parseNumber(channel.statistics?.videoCount),
    description:channel.snippet.description||''
  };
}

/**
 * Normal visitor requests refresh only IDs already verified and saved in the
 * protected catalog, plus configured/editor-approved IDs. Expensive discovery
 * searches run only in the authenticated daily cron so visitors and Googlebot
 * cannot consume the daily search quota. Old catalog values are explicitly
 * marked stale if the API fails; no missing values are fabricated.
 */
export async function creators(options:{discover?:boolean}={}):Promise<{rows:Creator[];status:string;requestedCount:number}>{
  const cached=await cachedCreators();
  const key=process.env.YOUTUBE_API_KEY;
  const seeds=[...new Set(
    (process.env.YOUTUBE_CHANNEL_IDS||'').split(',').map(x=>x.trim()).filter(valid)
  )];
  if(!key){
    return {
      rows:cached.sort((a,b)=>(b.subscribers??-1)-(a.subscribers??-1)||a.id.localeCompare(b.id)),
      status:cached.length
        ?'YouTube API unavailable. Showing stored observations with individual last-verified dates; values are not current.'
        :'Awaiting API configuration.',
      requestedCount:0
    };
  }

  const approved=await approvedChannelIds(key);
  // Every cached channel was previously selected from valid seed IDs,
  // editor-approved profiles or channel metadata explicitly declaring LK.
  const trusted=new Set([...seeds,...approved.ids,...cached.map(row=>row.id)]);
  // A former RankLanka profile URL is only a hint. The official API must
  // still confirm that the channel declares Sri Lanka in its public metadata
  // unless it is separately seeded or editor-approved. No metrics are seeded.
  const candidates=new Set<string>(
    observedCandidates.channelIds.filter(id=>valid(id))
  );
  let incomplete=approved.incomplete;

  if(options.discover){
    // Parallelize independent searches so a slow provider does not exhaust
    // the Vercel function duration before persistence begins.
    await Promise.all(queries.map(async q=>{
      try{
        const data=await request('search',{
          part:'snippet',type:'channel',q,maxResults:'25',regionCode:'LK'
        },key,86400);
        for(const item of data.items||[]){
          const id=item.id?.channelId;
          if(typeof id==='string'&&valid(id))candidates.add(id);
        }
      }catch{incomplete=true;}
    }));
  }

  const ids=[...new Set([...trusted,...candidates])].slice(0,250);
  const fresh=new Map<string,Creator>();
  const batches:string[][]=[];
  for(let i=0;i<ids.length;i+=50)batches.push(ids.slice(i,i+50));
  await Promise.all(batches.map(async batch=>{
    try{
      const data=await request('channels',{
        part:'snippet,statistics',id:batch.join(',')
      },key,3600,options.discover===true);
      for(const channel of data.items||[]){
        if(!valid(channel.id)||!channel.snippet)continue;
        // Unreviewed candidates must independently declare Sri Lanka in
        // YouTube channel metadata; a query matching "Sri Lanka" is not proof.
        if(!trusted.has(channel.id)&&channel.snippet.country!=='LK')continue;
        fresh.set(channel.id,toCreator(channel));
      }
    }catch{incomplete=true;}
  }));
  const rows:Creator[]=[...fresh.values()];
  let staleCount=0;
  for(const previous of cached){
    if(ids.includes(previous.id)&&!fresh.has(previous.id)){
      rows.push(previous);
      staleCount++;
    }
  }
  return {
    rows:rows.sort((a,b)=>(b.subscribers??-1)-(a.subscribers??-1)||a.id.localeCompare(b.id)),
    requestedCount:ids.length,
    status:'YouTube Data API · verified tracked sample; search discovery only in daily cron, '+
      'statistics cached for up to one hour. Previously observed URLs are rechecked against official Sri Lanka channel metadata. Not a nationwide census.'+
      (staleCount?' '+staleCount+' channel(s) show older last-verified statistics (clearly marked).':'')+
      (incomplete?' Some lookups failed; results may be incomplete.':'')
  };
}

export async function creatorById(id:string):Promise<Creator|null>{
  if(!valid(id))return null;
  const cached=(await cachedCreators()).find(row=>row.id===id)??null;
  const key=process.env.YOUTUBE_API_KEY;
  if(!key)return cached;
  try{
    const data=await request('channels',{part:'snippet,statistics',id},key,3600);
    const channel=(data.items||[]).find((item:{id?:string})=>item.id===id);
    if(!channel?.snippet)return cached;

    const seeded=(process.env.YOUTUBE_CHANNEL_IDS||'')
      .split(',').some(x=>x.trim()===id);
    if(!cached&&!seeded&&channel.snippet.country!=='LK'){
      const approved=await approvedChannelIds(key);
      if(!approved.ids.includes(id))return null;
    }
    return toCreator(channel);
  }catch{
    return cached;
  }
}
