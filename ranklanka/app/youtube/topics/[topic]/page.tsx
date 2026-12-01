import {creators} from '../../../../lib/youtube';
import {creatorCategories} from '../../../../lib/creator-categories';
import {pageMetadata,structuredData,breadcrumbs} from '../../../../lib/seo';
import {CreatorTable} from '../../table';
import {notFound} from 'next/navigation';
import Link from 'next/link';

type Props={params:Promise<{topic:string}>};
export const revalidate=3600;

const explanations:Record<string,string>={
  gaming:'Channels classified using gaming-related words such as gameplay, games or esports. Genres and audience focus may vary widely.',
  food:'Channels whose public names or descriptions suggest cooking, recipes, kitchens or food. This is not a measurement of culinary quality.',
  tech:'Channels whose descriptions suggest technology, software, devices or gadget reviews. Individual videos may cover other topics.',
  comedy:'Channels whose public descriptions suggest sketches, humour or comedy content. Genre detection is approximate.',
  travel:'Channels whose descriptions suggest travelling, exploration or travel vlogs, including Sri Lankan destinations.',
  music:'Channels associated with songs, music releases, performances or artists based on their public channel descriptions.',
  education:'Channels whose descriptions suggest lessons, tuition, educational explanations or exam preparation.',
  sports:'Channels whose descriptions suggest cricket, football, athletics or other sports-related videos.'
};
export function generateStaticParams(){
  return creatorCategories.map(topic=>({topic}));
}
export async function generateMetadata({params}:Props){
  const {topic}=await params;
  if(!creatorCategories.some(x=>x===topic))
    return pageMetadata('YouTube category unavailable','No matching topic','/youtube',{index:false});
  const {rows}=await creators();
  const count=rows.filter(x=>x.category===topic).length;
  const name=topic[0].toUpperCase()+topic.slice(1);
  return pageMetadata(
    topic==='gaming'?'Sri Lankan gaming YouTubers — subscriber stats':'Sri Lankan '+name+' YouTube channels',
    topic==='gaming'
      ?'Discover gaming YouTube channels from RankLanka’s limited Sri Lankan creator index. Compare public subscribers, views and official channel links.'
      :'Browse discovered '+topic+' YouTube channels associated with Sri Lanka. Compare public subscribers, total views and video counts where YouTube provides them.',
    '/youtube/topics/'+topic,
    {index:count>=3}
  );
}
export default async function Page({params}:Props){
  const {topic}=await params;
  if(!creatorCategories.some(x=>x===topic))notFound();
  const {rows,status}=await creators();
  const matches=rows.filter(x=>x.category===topic);
  const label=topic[0].toUpperCase()+topic.slice(1);
  const topGaming=topic==='gaming'?matches.filter(row=>row.subscribers!==null).slice(0,5):[];
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData(
      breadcrumbs([{name:'Home',path:'/'},{name:'YouTube',path:'/youtube'},{name:label,path:'/youtube/topics/'+topic}])
    )}}/>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><Link href="/youtube">YouTube creators</Link><span aria-hidden="true"> / </span><span aria-current="page">{label}</span></nav>
    <p className="eyebrow">SRI LANKA · YOUTUBE TOPICS</p>
    <h1>{topic==='gaming'?'Sri Lankan gaming YouTubers and public subscriber counts':'Sri Lankan '+label+' YouTube channels'}</h1>
    <p>{explanations[topic]}</p>
    <p>Explore {matches.length} automatically classified matching channel{matches.length===1?'':'s'} found in the RankLanka discovery index. This is an incomplete subset of Sri Lankan YouTube channels and not an independent nationwide ranking.</p>
    {topic==='gaming'&&<section className="glass">
      <h2>Gaming YouTubers in the tracked Sri Lankan sample</h2>
      <p>Looking for popular Sri Lankan gaming YouTubers? This page filters the channels RankLanka has discovered by gaming-related words in their public YouTube descriptions, such as games, gameplay or esports. A channel may be misclassified or missing, so this is <strong>not</strong> a nationwide top-gaming-creators list.</p>
      {topGaming.length>0?<div>
        <p>These channels have the highest available public subscriber counts in this automatically classified sample:</p>
        <ol className="youtube-seo-top-list">{topGaming.map(row=><li key={row.id}>
          <Link href={'/youtube/'+row.id}>{row.name}</Link>
          <span>{row.subscribers?.toLocaleString('en-LK')} public subscribers</span>
        </li>)}</ol>
      </div>:<p>There are not enough public subscriber values to show a reliable preview. The full discovered list is shown below, including unavailable counts.</p>}
      <p>Subscriber totals are cached for up to one hour. Views are cumulative and do not mean this week's views. <Link href="/blog/comparing-sri-lankan-youtube-channels">Learn how to compare channels fairly →</Link></p>
    </section>}
    <p className="table-notice">{status}</p>
    <CreatorTable rows={matches}/>
    <section className="glass">
      <h2>How these channels are selected</h2>
      <p>RankLanka uses words in public channel titles and descriptions to estimate categories. Some channels may fit multiple genres, and ambiguous channels may remain unclassified.</p>
      <p>Subscriber rankings use available public YouTube figures, not editorial votes. A category label does not imply endorsement or expertise. <Link href="/blog/discovering-sri-lankan-youtube-channels">Read about discovery limitations →</Link></p>
      <Link href="/youtube">Browse all Sri Lankan YouTube channels →</Link> · <Link href="/methodology">Data methodology →</Link>
    </section>
  </div>;
}
