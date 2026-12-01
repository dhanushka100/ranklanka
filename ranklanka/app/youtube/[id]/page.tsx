import {Share} from './share';
import {HistoryCharts} from './history-charts';
import {creators,creatorById} from '../../../lib/youtube';
import {channelHistory} from '../../../lib/history';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import {pageMetadata,structuredData,breadcrumbs} from '../../../lib/seo';

type Props={params:Promise<{id:string}>};

export async function generateMetadata({params}:Props){
  const {id}=await params;
  const {rows}=await creators();
  const creator=rows.find(row=>row.id===id)??await creatorById(id);
  if(!creator)return pageMetadata('Creator unavailable','Channel information unavailable','/youtube/'+id,{index:false});

  const name=creator.name.trim().replace(/\s+/g,' ');
  const duplicateName=rows.some(row=>row.id!==id&&row.name.trim().toLowerCase()===name.toLowerCase());
  const discriminator=duplicateName?' ('+id.slice(-6)+')':'';
  const suffix=' — YouTube Stats';
  const maxName=Math.max(12,58-' | RankLanka'.length-suffix.length-discriminator.length);
  const shortName=name.length>maxName?name.slice(0,maxName-1).trimEnd()+'…':name;
  const title=shortName+suffix+discriminator;
  const description=(
    'Public YouTube subscriber, view and video statistics for '+name+'.'+
    (duplicateName?' Channel ID: '+id+'.':'')+
    ' Data from YouTube; numbers may be delayed.'
  ).slice(0,158);
  const metadata=pageMetadata(title,description,'/youtube/'+id);
  if(creator.photo&&metadata.openGraph&&typeof metadata.openGraph==='object'){
    metadata.openGraph={...metadata.openGraph,images:[{url:creator.photo,alt:name+' YouTube channel avatar'}]};
  }
  return metadata;
}

export default async function Page({params}:Props){
  const {id}=await params;
  const {rows,status}=await creators();
  const creator=rows.find(x=>x.id===id)??await creatorById(id);
  if(!creator)notFound();
  const related=rows.filter(row=>row.id!==creator.id&&
    row.category===creator.category&&row.category!=='Unclassified').slice(0,4);
  const history=await channelHistory(creator.id);
  const first=history.find(x=>x.subscriber_count!==null);
  const latest=[...history].reverse().find(x=>x.subscriber_count!==null);
  const change=first&&latest&&first.captured_on!==latest.captured_on?
    (latest.subscriber_count??0)-(first.subscriber_count??0):null;
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData(
      breadcrumbs([{name:'Home',path:'/'},{name:'YouTube',path:'/youtube'},{name:creator.name,path:'/youtube/'+creator.id}])
    )}}/>
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link><span aria-hidden="true"> / </span>
      <Link href="/youtube">YouTube creators</Link><span aria-hidden="true"> / </span>
      <span aria-current="page">{creator.name}</span>
    </nav>
    <section className="glass profile">
      <div>
        {creator.photo&&<img src={creator.photo} width={96} height={96} alt="" style={{borderRadius:'50%'}}/>}
        <h1>{creator.name}</h1>
        <p>Category: {creator.category} (automatic estimate, not verified)</p>
        <p>YouTube channel ID: <code>{creator.id}</code></p>
        <Share id={creator.id} name={creator.name} subscribers={creator.subscribers}/>
        <p className="table-notice">{status}</p>
        {creator.cachedAt&&<p className="table-notice"><strong>Stored historical observation:</strong> last verified {creator.cachedAt.replace('T',' ').slice(0,16)} UTC. These counts are cached, not a current YouTube API reading.</p>}
        <a href={'https://www.youtube.com/channel/'+creator.id} rel="noopener noreferrer" target="_blank">Visit the official YouTube channel ↗</a>
      </div>
    </section>
    <div className="tiles">
      {([['Subscribers',creator.subscribers],['Total views',creator.views],['Videos',creator.videos]] as const).map(([label,value])=><div className="glass tile" key={label}>
        <h2>{label}</h2>
        <strong>{value===null?'Hidden or unavailable':value.toLocaleString()}</strong>
      </div>)}
    </div>
    <section className="glass">
      <h2>Daily YouTube statistics and growth</h2>
      <p>See saved public YouTube subscriber, view and video totals by UTC date. Compare the recorded values and day-to-day changes without invented history. Daily collection must run successfully before charts can appear.</p>
      {history.length===0?
        <p>No recorded history is available yet for this channel. Current statistics are shown above; no past growth is implied.</p>:
        <>
          <p>{history.length} recorded date{history.length===1?'':'s'} in the recent history window.
            {change!==null&&` Subscriber change between ${first?.captured_on} and ${latest?.captured_on}: ${change>=0?'+':''}${change.toLocaleString()}.`}
          </p>
          <HistoryCharts history={history}/>
          <h3>Recorded values by UTC date</h3>
          <div className="scroll"><table>
            <thead><tr><th scope="col">UTC date</th><th scope="col">Subscribers</th><th scope="col">Total views</th><th scope="col">Videos</th></tr></thead>
            <tbody>{[...history].reverse().map(snapshot=><tr key={snapshot.captured_on}>
              <td>{snapshot.captured_on}</td>
              <td>{snapshot.subscriber_count?.toLocaleString()??'Unavailable'}</td>
              <td>{snapshot.view_count?.toLocaleString()??'Unavailable'}</td>
              <td>{snapshot.video_count?.toLocaleString()??'Unavailable'}</td>
            </tr>)}</tbody>
          </table></div>
        </>
      }
      <p><Link href="/methodology">How data is collected →</Link></p>
    </section>
    <section className="glass">
      <h2>About this channel</h2>
      <p>{creator.description||'The channel has not provided a public description in the available API data.'}</p>
      <p>Statistics are supplied by YouTube and may be rounded or delayed. The subscriber count is not a measure of recent engagement, and an automatically inferred category is not a verified description of a creator's work.</p>
      <p><Link href="/blog/comparing-sri-lankan-youtube-channels">How to compare Sri Lankan YouTube channels →</Link> · <Link href="/compare">Compare tracked creators →</Link></p>
    </section>
    {related.length>0&&<section className="glass">
      <h2>Discover other channels in the estimated {creator.category} topic</h2>
      <p>These channels are linked because RankLanka's keyword classifier assigned them the same estimated topic, not because their creators are affiliated or equally popular.</p>
      <ul>{related.map(row=><li key={row.id}>
        <Link href={'/youtube/'+row.id}>{row.name}</Link>
        {' — '}{row.subscribers===null?'Subscriber figure unavailable':row.subscribers.toLocaleString('en-LK')+' public subscribers'}
      </li>)}</ul>
      <p><Link href="/youtube">Browse the full Sri Lankan YouTube index →</Link></p>
    </section>}
  </>;
}
