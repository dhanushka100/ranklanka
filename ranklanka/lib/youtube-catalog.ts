import type {Creator} from './youtube';
import {supabaseApiHeaders} from './supabase-headers';
import {logSupabaseWriteFailure} from './supabase-write-failure';

/**
 * Keep this catalog separate from dated snapshots: cache entries are *not*
 * new daily measurements. Only server-side cron may upsert actual YouTube
 * API responses, and their timestamps must never be refreshed from stale rows.
 */
export type CachedCreator=Creator & {cachedAt:string};
type WriteResult={state:'saved'|'not_configured'|'error';count:number};

const idOk=(id:string)=>/^UC[\w-]{22}$/.test(id);
const CACHE_MAX_DAYS=30;

function isCatalogRow(value:unknown):value is Record<string,unknown>{
  if(!value||typeof value!=='object'||Array.isArray(value))return false;
  const row=value as Record<string,unknown>;
  const metric=(value:unknown)=>value===null||(typeof value==='number'&&Number.isSafeInteger(value)&&value>=0);
  return typeof row.channel_id==='string'&&idOk(row.channel_id)&&
    typeof row.name==='string'&&row.name.length>0&&
    typeof row.photo==='string'&&typeof row.category==='string'&&
    typeof row.description==='string'&&
    metric(row.subscriber_count)&&metric(row.view_count)&&metric(row.video_count)&&
    typeof row.last_seen_at==='string'&&Number.isFinite(Date.parse(row.last_seen_at));
}

export async function cachedCreators():Promise<CachedCreator[]>{
  const base=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if(!base||!key)return [];
  try{
    const url=new URL('/rest/v1/youtube_channel_catalog',base);
    url.search=new URLSearchParams({
      select:'channel_id,name,photo,category,description,subscriber_count,view_count,video_count,last_seen_at',
      order:'last_seen_at.desc',
      limit:'250'
    }).toString();
    const response=await fetch(url,{
      headers:supabaseApiHeaders(key),
      next:{revalidate:600},
      signal:AbortSignal.timeout(7000)
    });
    if(!response.ok){
      console.error('RankLanka public channel cache read failed:',response.status);
      return [];
    }
    const data:unknown=await response.json();
    if(!Array.isArray(data))return [];
    const cutoff=Date.now()-CACHE_MAX_DAYS*86_400_000;
    return data.filter(isCatalogRow).filter(row=>Date.parse(row.last_seen_at as string)>=cutoff)
      .map(row=>({
        id:row.channel_id as string,
        name:row.name as string,
        photo:row.photo as string,
        category:row.category as string,
        description:row.description as string,
        subscribers:row.subscriber_count as number|null,
        views:row.view_count as number|null,
        videos:row.video_count as number|null,
        cachedAt:row.last_seen_at as string
      }));
  }catch{
    console.error('RankLanka public channel cache temporarily unavailable');
    return [];
  }
}

export async function saveCreatorCatalog(rows:Creator[]):Promise<WriteResult>{
  const base=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!base||!key)return {state:'not_configured',count:0};
  // A catalog entry is from an actual API response, not a stale fallback.
  const fresh=rows.filter(row=>idOk(row.id)&&!row.cachedAt);
  if(!fresh.length)return {state:'error',count:0};
  const last_seen_at=new Date().toISOString();
  const payload=fresh.map(row=>({
    channel_id:row.id,
    name:row.name.slice(0,200)||row.id,
    photo:row.photo,
    category:row.category,
    description:row.description,
    subscriber_count:row.subscribers,
    view_count:row.views,
    video_count:row.videos,
    last_seen_at
  }));
  try{
    const url=new URL('/rest/v1/youtube_channel_catalog',base);
    url.searchParams.set('on_conflict','channel_id');
    const response=await fetch(url,{
      method:'POST',
      headers:{...supabaseApiHeaders(key),
        'Content-Type':'application/json',
        Prefer:'resolution=merge-duplicates,return=minimal'},
      body:JSON.stringify(payload),
      cache:'no-store',
      signal:AbortSignal.timeout(10000)
    });
    if(!response.ok){
      logSupabaseWriteFailure('youtube_catalog',response.status);
      return {state:'error',count:0};
    }
    return {state:'saved',count:payload.length};
  }catch{
    console.error('RankLanka channel catalog write failed');
    return {state:'error',count:0};
  }
}
