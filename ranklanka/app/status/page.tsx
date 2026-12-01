import Link from 'next/link';
import {pageMetadata} from '../../lib/seo';
import {supabaseApiHeaders} from '../../lib/supabase-headers';

export const dynamic='force-dynamic';
export const metadata=pageMetadata(
  'RankLanka data collection status',
  'Check when RankLanka last recorded public YouTube channel history, and understand how its daily collection works.',
  '/status',
  {index:false}
);

type SnapshotStatus=
  |{state:'recorded';date:string}
  |{state:'awaiting'}
  |{state:'not_configured'}
  |{state:'unavailable'};

async function latestSnapshot():Promise<SnapshotStatus>{
  const base=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if(!base||!key)return {state:'not_configured'};
  try{
    const url=new URL('/rest/v1/youtube_channel_snapshots',base);
    url.search=new URLSearchParams({
      select:'captured_on',
      order:'captured_on.desc',
      limit:'1'
    }).toString();
    const result=await fetch(url,{
      headers:supabaseApiHeaders(key),
      cache:'no-store',
      signal:AbortSignal.timeout(7000)
    });
    if(!result.ok)return {state:'unavailable'};
    const rows:unknown=await result.json();
    if(!Array.isArray(rows))return {state:'unavailable'};
    if(rows.length===0)return {state:'awaiting'};
    const record=rows[0];
    if(!record||typeof record!=='object')return {state:'unavailable'};
    const date=(record as Record<string,unknown>).captured_on;
    if(typeof date!=='string'||!/^\\d{4}-\\d{2}-\\d{2}$/.test(date))
      return {state:'unavailable'};
    return {state:'recorded',date};
  }catch{
    return {state:'unavailable'};
  }
}

export default async function Page(){
  const result=await latestSnapshot();
  const ageDays=result.state==='recorded'?
    Math.floor((Date.now()-Date.parse(result.date+'T00:00:00Z'))/86_400_000):null;
  return <div>
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link><span aria-hidden="true"> / </span>
      <span aria-current="page">Data status</span>
    </nav>
    <p className="eyebrow">RANKLANKA · PUBLIC DATA STATUS</p>
    <h1>Data collection status</h1>
    <p>RankLanka reads public YouTube channel statistics and can record a daily UTC snapshot of discovered channels. This page shows evidence from our public snapshots table, not a guarantee that a future scheduled run will succeed.</p>
    <section className="glass">
      <h2>Latest recorded YouTube snapshot</h2>
      {result.state==='recorded'?<>
        <p><strong>{result.date} (UTC)</strong> — latest stored collection date.</p>
        <p>{ageDays!==null&&ageDays>=2
          ?'The most recent record is more than a day old. Daily collection may be delayed; check the scheduled job.'
          :'A public snapshot is present. This does not prove every discovered channel was included.'}</p>
      </>:result.state==='awaiting'?<>
        <p><strong>Awaiting the first recorded snapshot.</strong> The public database has no saved YouTube history yet.</p>
        <p>Daily collection is configured; no earlier subscriber growth can be reconstructed from today's counts.</p>
      </>:result.state==='not_configured'?
        <p><strong>Data source not configured.</strong> The public snapshot connection is missing.</p>:
        <p><strong>Data source temporarily unavailable.</strong> The last collection date could not be verified. This does not mean past history was deleted.</p>}
      <p className="history-chart-caption">
        Scheduled collection: 02:00 UTC (07:30 in Sri Lanka), daily. Each successful run may update one stored row per discovered channel for the current UTC date. Figures come from the public YouTube Data API.
      </p>
      <p><Link href="/youtube">Browse current YouTube statistics →</Link></p>
    </section>
    <section className="glass">
      <h2>How to interpret this information</h2>
      <p>Current YouTube channel counters and historical snapshots are different. Counters may update more often; the charts only reflect previously stored daily values and never fill missing dates.</p>
      <p>Public snapshot history may also be incomplete if a channel has not been discovered, has hidden its subscriber count, or an API request fails.</p>
      <Link href="/methodology">Read the data methodology →</Link>
    </section>
  </div>;
}
