import {Share} from './share';
import {creators} from '../../../lib/youtube';
import {channelHistory} from '../../../lib/history';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import {pageMetadata,structuredData,breadcrumbs} from '../../../lib/seo';

type Props={params:Promise<{id:string}>};

export async function generateMetadata({params}:Props){
  const {id}=await params;
  const creator=(await creators()).rows.find(x=>x.id===id);
  if(!creator)return pageMetadata('Creator not found','Creator profile unavailable','/youtube',{index:false});
  const title=creator.name+' — Sri Lankan YouTube subscribers and channel stats';
  const description='See public YouTube subscriber, view and video figures for '+creator.name+
    ' when available, plus available recorded snapshots. Channel categories are estimates.';
  const metadata=pageMetadata(title,description,'/youtube/'+id);
  if(creator.photo&&metadata.openGraph&&typeof metadata.openGraph==='object'){
    metadata.openGraph={...metadata.openGraph,images:[{url:creator.photo,alt:creator.name+' channel image'}]};
  }
  return metadata;
}

export default async function Page({params}:Props){
  const {id}=await params;
  const {rows,status}=await creators();
  const creator=rows.find(x=>x.id===id);
  if(!creator)notFound();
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
        <Share id={creator.id} name={creator.name} subscribers={creator.subscribers}/>
        <p className="table-notice">{status}</p>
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
      <h2>Recorded channel statistics</h2>
      <p>These are actual public YouTube Data API values recorded by RankLanka on the displayed UTC dates, not estimates or interpolated values. Snapshots only become available when history storage is configured and daily collection succeeds.</p>
      {history.length===0?
        <p>No recorded history is available yet for this channel. Current statistics are shown above; no past growth is implied.</p>:
        <>
          <p>{history.length} recorded date{history.length===1?'':'s'} in the recent history window.
            {change!==null&&` Subscriber change between ${first?.captured_on} and ${latest?.captured_on}: ${change>=0?'+':''}${change.toLocaleString()}.`}
          </p>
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
    </section>
  </>;
}
