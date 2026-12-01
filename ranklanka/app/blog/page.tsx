import Link from 'next/link';
import guides from '../../content/ai-guides.json';
import {pageMetadata,structuredData,breadcrumbs} from '../../lib/seo';

export const metadata=pageMetadata(
  'Sri Lankan YouTube guides and insights',
  'Learn how Sri Lankan YouTube rankings work, what subscriber and view figures mean, how channels are discovered and how to compare creators fairly.',
  '/blog'
);

export default function Page(){
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData(
      breadcrumbs([{name:'Home',path:'/'},{name:'Insights',path:'/blog'}])
    )}}/>
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link><span aria-hidden="true"> / </span><span aria-current="page">Insights</span>
    </nav>
    <p className="eyebrow">RANKLANKA · EXPLAINERS</p>
    <h1>Insights and creator guides</h1>
    <p>Make sense of public YouTube statistics without confusing popularity, growth and quality. These guides explain what RankLanka can — and cannot — tell you.</p>
    <section className="glass">
      <h2>How our Sri Lankan YouTube rankings work</h2>
      <p>The <Link href="/youtube">YouTube creator index</Link> lists channels discovered through configured channel IDs and YouTube search results. Search coverage is incomplete: a missing channel is not evidence that it is small or inactive.</p>
      <p>Where YouTube makes subscriber counts available, the creator index orders channels by those public counts. Channels with hidden subscriber counts remain visible when discovered, but cannot receive a numeric subscriber rank.</p>
      <p>Channel categories are automated estimates from titles and descriptions, not declarations made by creators. Always check a channel before drawing conclusions about its content.</p>
      <Link className="cta" href="/youtube">Explore YouTube rankings →</Link>
    </section>
    <section className="glass">
      <h2>Subscribers, views and videos: what they mean</h2>
      <div className="tiles">
        <article className="tile"><h3>Subscribers</h3><p>A public count of accounts subscribed to a channel. YouTube may round displayed figures, and some counts are hidden. A high count alone does not measure recent growth or video quality.</p></article>
        <article className="tile"><h3>Total views</h3><p>A channel-level cumulative statistic provided by YouTube. It is not a measure of unique viewers, current reach or views earned this week.</p></article>
        <article className="tile"><h3>Video count</h3><p>The number of videos reported in the channel statistics. It does not indicate quality, upload frequency or engagement by itself.</p></article>
      </div>
      <p>For meaningful comparisons, look at several metrics and the creator's own published content rather than treating any single number as a complete evaluation.</p>
      <Link href="/compare">Compare creators →</Link>
    </section>
    <section className="glass">
      <h2>Why a channel may be missing</h2>
      <p>Discovery searches are limited, channels may not identify themselves as based in Sri Lanka, and the YouTube API may temporarily return incomplete results. Channels also sometimes hide their subscriber totals.</p>
      <p>RankLanka does not claim to publish a complete national census of creators. If you spot an omission, explore the <Link href="/methodology">methodology</Link> and check the official channel link on each creator profile.</p>
    </section>
    <section className="glass">
      <h2>More practical guides</h2>
      <p>Browse individual explainers about YouTube data and the limits of our directory.</p>
      <div className="tiles">
        {guides.map(guide=><article className="tile" key={guide.slug}>
          <h3><Link href={'/blog/'+guide.slug}>{guide.title}</Link></h3>
          <p>{guide.summary}</p>
          <Link href={'/blog/'+guide.slug}>Read guide →</Link>
        </article>)}
      </div>
    </section>
    <section className="glass">
      <h2>About the website scoreboard</h2>
      <p>The <Link href="/websites">Sri Lankan websites directory</Link> provides selected reference links, not popularity ranks. A separate <Link href="/websites/demo">demo scoreboard</Link> uses simulated inputs and histories; these are not verified traffic or performance figures for real websites.</p>
      <Link href="/methodology">Read how data and scores are handled →</Link>
    </section>
  </div>;
}
