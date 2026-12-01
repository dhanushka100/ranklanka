import Link from 'next/link';
import {creatorCategories} from '../../lib/creator-categories';
import {creators} from '../../lib/youtube';
import {pageMetadata,structuredData,breadcrumbs,SITE_URL} from '../../lib/seo';
import {CreatorTable} from './table';

export const metadata=pageMetadata(
  'Sri Lankan YouTube creator rankings by subscribers',
  'Browse Sri Lankan YouTube channels by public subscriber count. Search creators and compare views, videos and automatically estimated categories using YouTube Data API statistics.',
  '/youtube'
);
export const revalidate=3600;

export default async function Page(){
  const {rows,status}=await creators();
  const schema=[
    breadcrumbs([{name:'Home',path:'/'},{name:'YouTube creators',path:'/youtube'}]),
    {'@context':'https://schema.org','@type':'CollectionPage',
      '@id':SITE_URL+'/youtube#creators',
      name:'Sri Lankan YouTube creator rankings',
      description:'A limited discovery index of Sri Lankan YouTube channels ordered by available public subscriber counts.',
      url:SITE_URL+'/youtube',
      isPartOf:{'@id':SITE_URL+'/#website'}}
  ];
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData(schema)}}/>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><span aria-current="page">YouTube creators</span></nav>
    <p className="eyebrow">SRI LANKA · YOUTUBE CREATOR INDEX</p>
    <h1>Sri Lankan YouTube creator rankings</h1>
    <p>Discover channels associated with Sri Lanka, search by name and compare their available subscriber, total-view and video statistics. YouTube supplies the public numbers; RankLanka's discovery list is not a national census.</p>
    <p className="table-notice">{status}</p>
    <section className="glass">
      <h2>Explore YouTube creator categories</h2>
      <p>These topics are estimated from channel names and descriptions, not manually verified genres.</p>
      <div className="filters">
        {creatorCategories.map(category=><Link className="cta" key={category} href={'/youtube/topics/'+category}>{category[0].toUpperCase()+category.slice(1)} channels →</Link>)}
      </div>
      <p><Link href="/compare">Compare up to three creators side by side →</Link></p>
    </section>
    <CreatorTable rows={rows}/>
    <section className="glass">
      <h2>How is the YouTube ranking calculated?</h2>
      <p>Channels with visible subscriber totals are ordered from highest to lowest based on the public YouTube Data API response. Tied totals share the same numerical subscriber rank. YouTube may round public figures, and hidden counts are unranked.</p>
      <p>RankLanka also shows views and video totals where available. These values do not establish audience quality, recent engagement or channel growth. Search and topic discovery are incomplete.</p>
      <h3>Why can a Sri Lankan channel be missing?</h3>
      <p>Channels may not appear in the discovery searches, might not declare a Sri Lankan location, or may be temporarily unavailable through the API. Missing results do not imply a low subscriber count.</p>
      <Link href="/methodology">Read full YouTube ranking methodology →</Link>
    </section>
  </div>;
}
