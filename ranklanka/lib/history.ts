import type {Creator} from './youtube';
import {supabaseApiHeaders} from './supabase-headers';
import {logSupabaseWriteFailure} from './supabase-write-failure';

export type ChannelSnapshot={
  captured_on:string;
  subscriber_count:number|null;
  view_count:number|null;
  video_count:number|null;
};

const validChannelId=(id:string)=>/^UC[\w-]{22}$/.test(id);

export async function channelHistory(channelId:string):Promise<ChannelSnapshot[]>{
  if(!validChannelId(channelId))return [];
  const base=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if(!base||!key)return [];
  try{
    const url=new URL('/rest/v1/youtube_channel_snapshots',base);
    url.search=new URLSearchParams({
      select:'captured_on,subscriber_count,view_count,video_count',
      channel_id:'eq.'+channelId,
      order:'captured_on.desc',
      limit:'30'
    }).toString();
    const response=await fetch(url,{
      headers:supabaseApiHeaders(key),
      next:{revalidate:3600},
      signal:AbortSignal.timeout(7000)
    });
    if(!response.ok)return [];
    const data:unknown=await response.json();
    if(!Array.isArray(data))return [];
    return data.filter((entry):entry is ChannelSnapshot=>{
      if(!entry||typeof entry!=='object')return false;
      const record=entry as Record<string,unknown>;
      const metric=(key:string)=>record[key]===null||(typeof record[key]==='number'&&Number.isFinite(record[key]));
      return typeof record.captured_on==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(record.captured_on)&&
        metric('subscriber_count')&&metric('view_count')&&metric('video_count');
    }).reverse();
  }catch{
    return [];
  }
}

export async function saveDailySnapshots(rows:Creator[]):Promise<{state:'saved'|'not_configured'|'error';count:number}>{
  const base=process.env.NEXT_PUBLIC_SUPABASE_URL;
  // This privileged key must only be stored as a server-side Vercel environment variable.
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!base||!key)return {state:'not_configured',count:0};
  const captured_on=new Date().toISOString().slice(0,10);
  const payload=rows.filter(x=>validChannelId(x.id)&&!x.cachedAt).map(x=>({
    channel_id:x.id,
    captured_on,
    subscriber_count:x.subscribers,
    view_count:x.views,
    video_count:x.videos
  }));
  if(!payload.length)return {state:'error',count:0};
  try{
    const url=new URL('/rest/v1/youtube_channel_snapshots',base);
    url.searchParams.set('on_conflict','channel_id,captured_on');
    const result=await fetch(url,{
      method:'POST',
      headers:{
        ...supabaseApiHeaders(key),
        'Content-Type':'application/json',
        Prefer:'resolution=merge-duplicates,return=minimal'
      },
      body:JSON.stringify(payload),
      cache:'no-store',
      signal:AbortSignal.timeout(10000)
    });
    if(!result.ok){
      logSupabaseWriteFailure('daily_snapshots',result.status);
      return {state:'error',count:0};
    }
    return {state:'saved',count:payload.length};
  }catch{
    console.error('RankLanka snapshot write failed');
    return {state:'error',count:0};
  }
}
