import Link from 'next/link';
import {creatorCategories} from '../../lib/creator-categories';
import {creators} from '../../lib/youtube';
import {pageMetadata,structuredData,breadcrumbs,SITE_URL} from '../../lib/seo';
import {CreatorTable} from './table';

export const metadata=pageMetadata(
  'Sri Lanka YouTube subscriber rankings',
  'Explore the most-subscribed Sri Lankan YouTube channels in RankLanka’s tracked sample, with public subscribers, views, channel links and data limitations.',
  '/youtube'
);
export const revalidate=3600;

export default async function Page(){
  const {rows,status}=await creators();
  const withSubscribers=rows.filter(row=>row.subscribers!==null);
  const featured=withSubscribers.slice(0,10);
  const activeTopics=creatorCategories.map(topic=>({
    topic,
    count:rows.filter(row=>row.category===topic).length
  })).filter(entry=>entry.count>=3);
  const schema=[
    breadcrumbs([{name:'Home',path:'/'},{name:'YouTube rankings',path:'/youtube'}]),
    {'@context':'https://schema.org','@type':'CollectionPage',
      '@id':SITE_URL+'/youtube#creators',
      name:'Sri Lankan YouTube channels ranked by public subscribers',
      description:'A limited discovery index of Sri Lankan YouTube channels ordered by public subscriber counts, not a complete national ranking.',
      url:SITE_URL+'/youtube',
      isPartOf:{'@id':SITE_URL+'/#website'},
      ...(featured.length?{mainEntity:{'@id':SITE_URL+'/youtube#featured'}}:{})},
    ...(featured.length?[{'@context':'https://schema.org','@type':'ItemList',
      '@id':SITE_URL+'/youtube#featured',
      name:'Leading subscribed channels in our tracked sample',
      description:'Ordered list of leading channels in the discovered sample; positions are not verified national ranks.',
      itemListOrder:'https://schema.org/ItemListOrderDescending',
      numberOfItems:featured.length,
      itemListElement:featured.map((row,index)=>({'@type':'ListItem',position:index+1,name:row.name,url:SITE_URL+'/youtube/'+row.id}))}]:[])
  ];
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData(schema)}}/>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><span aria-current="page">YouTube rankings</span></nav>
    <p className="eyebrow">SRI LANKA · PUBLIC YOUTUBE SUBSCRIBER DATA</p>
    <h1>Sri Lankan YouTube channels ranked by subscribers</h1>
    <p>Looking for the most subscribed YouTube channels in Sri Lanka? RankLanka orders the channels it has discovered by available public subscriber counts. <strong>This is a ranking within our tracked sample, not an independently verified top list of every Sri Lankan YouTuber.</strong> Use the full sortable table to examine total views, videos and category estimates as well.</p>
    <section className="glass" aria-label="Channel coverage and freshness">
      <h2>What the current index covers</h2>
      <div className="tiles">
        <div className="tile"><strong>{rows.length.toLocaleString()}</strong><span>discovered channels in this response</span></div>
        <div className="tile"><strong>{withSubscribers.length.toLocaleString()}</strong><span>channels with public subscriber figures</span></div>
        <div className="tile"><strong>Up to 1 hour</strong><span>statistics cache duration; actual API availability may vary</span></div>
      </div>
      <p>Discovery results may be cached for up to 24 hours. Counts are provided by the YouTube Data API and can be rounded or delayed. No precise last-observed timestamp is supplied for each channel, so we do not label these figures as second-by-second live.</p>
      <p className="table-notice">{status}</p>
      <p><Link href="/methodology">Full collection and ranking methodology →</Link> · <Link href="/status">Daily snapshot status →</Link></p>
    </section>
    {featured.length>0&&<section className="glass">
      <h2>Leading subscribed channels in our tracked sample</h2>
      <p>These {featured.length} channels have the highest available public subscriber totals among the channels discovered by RankLanka. They are <strong>not</strong> a verified national top {featured.length}. Equal subscriber counts can share a rank in the full table below.</p>
      <ol className="youtube-seo-top-list">
        {featured.map(row=><li key={row.id}>
          <Link href={'/youtube/'+row.id}>{row.name}</Link>
          <span>{row.subscribers?.toLocaleString('en-LK')} public subscribers</span>
        </li>)}
      </ol>
      <p><Link href="/compare">Compare up to three channels →</Link></p>
    </section>}
    <section className="glass">
      <h2>Explore Sri Lankan YouTube topics</h2>
      <p>Topics are automatically inferred from public titles and descriptions, not verified creator specialisms. We link to topic indexes with at least three currently discovered channels.</p>
      {activeTopics.length>0?
        <div className="filters">{activeTopics.map(({topic,count})=>
          <Link className="cta" key={topic} href={'/youtube/topics/'+topic}>
            {topic[0].toUpperCase()+topic.slice(1)} YouTube channels ({count}) →
          </Link>)}</div>:
        <p>There is not yet enough reliable coverage to publish individual topic indexes.</p>}
      <p><Link href="/rankings/gaming">Sri Lankan gaming organisations directory →</Link> · <Link href="/blog">YouTube statistics guides →</Link></p>
    </section>
    <section>
      <h2>Browse all discovered YouTube channels</h2>
      <p>Search the tracked channels by name, change sorting to views or videos, or choose how many results to display. The subscriber-rank column always uses subscriber counts; hidden counts are unranked.</p>
      <CreatorTable rows={rows}/>
    </section>
    <section className="glass">
      <h2>Questions about Sri Lankan YouTube rankings</h2>
      <h3>How does RankLanka calculate the subscriber ranking?</h3>
      <p>Only available public subscriber totals determine the order; ties share the same subscriber rank. Views and video counts are shown separately, and a missing subscriber count is not treated as zero.</p>
      <h3>Is this the definitive top 10 or top 100 Sri Lankan YouTubers?</h3>
      <p>No. RankLanka can only compare channels discovered through its limited Sri Lanka-related searches, configured channel IDs and editor-reviewed suggestions. It cannot confirm that an untracked channel has fewer subscribers than a listed channel.</p>
      <h3>How current are the subscriber figures?</h3>
      <p>RankLanka caches public YouTube channel statistics for up to approximately one hour. YouTube itself may round or delay published figures. <Link href="/status">Recorded daily snapshots</Link>, when available, are different from the currently displayed totals.</p>
      <h3>Why is a Sri Lankan YouTube channel missing?</h3>
      <p>Discovery is incomplete, public channel country metadata can be absent, and API lookups may fail or reach quota limits. You can <Link href="/submit?category=youtube">suggest an official channel profile for editorial review</Link>. A submission does not guarantee inclusion.</p>
    </section>
    <section className="glass">
      <h2>Read more about YouTube statistics</h2>
      <p><Link href="/blog/reading-hidden-subscriber-counts">Why hidden subscriber counts are unranked →</Link></p>
      <p><Link href="/blog/discovering-sri-lankan-youtube-channels">How RankLanka discovers Sri Lankan channels →</Link></p>
      <p><Link href="/blog/comparing-sri-lankan-youtube-channels">How to compare Sri Lankan YouTube channels fairly →</Link></p>
      <p><Link href="/methodology">Read the complete data methodology →</Link></p>
    </section>
  </div>;
}
