import {categories,categoryHref} from '../../../lib/categories';
import {directoryReferences,combineDirectory,directoryReviewDate} from '../../../lib/directory';
import {verifiedListings} from '../../../lib/listings';
import {DirectoryGrid} from '../directory-grid';
import Link from 'next/link';
import {notFound} from 'next/navigation';

type Props={params:Promise<{category:string}>};
const descriptions:Record<string,string>={
  tiktok:'Sri Lankan media and public-interest TikTok accounts with links to their social profiles.',
  facebook:'Facebook pages associated with Sri Lankan organisations and media.',
  instagram:'Sri Lankan sportspeople and public organisation Instagram accounts.',
  gaming:'Sri Lankan esports organisations, gaming communities and competitions.',
  celebrities:'Sri Lankan public figures, musicians and sports personalities with public profiles.',
  music:'Sri Lankan singers, musicians, music producers and music organisations.',
  sports:'Sri Lankan sporting bodies and official sources for sport information.',
  universities:'Sri Lankan universities and their official academic information websites.',
  schools:'Sri Lankan schools with institutional websites.',
  companies:'Sri Lankan companies and official corporate information sources.',
  hotels:'Hotels in Sri Lanka with links to their own property websites.',
  restaurants:'Restaurants in Sri Lanka with links to their own official websites.',
  apps:'Mobile apps and digital services offered to people in Sri Lanka.'
};
export function generateStaticParams(){
  return categories.filter(([id])=>id!=='youtube'&&id!=='websites').map(([category])=>({category}));
}
export async function generateMetadata({params}:Props){
  const {category}=await params;
  const name=categories.find(([id])=>id===category)?.[1];
  return {
    title:name?`Sri Lanka ${name} directory`:'Directory',
    description:descriptions[category]||'Browse Sri Lankan reference links on RankLanka.',
    robots:{index:false,follow:true}
  };
}
export default async function Page({params}:Props){
  const {category}=await params;
  const label=categories.find(([id])=>id===category)?.[1];
  if(!label||category==='youtube'||category==='websites')notFound();
  const references=directoryReferences(category);
  const approved=await verifiedListings(category);
  const items=combineDirectory(references,approved);
  return <div>
    <p className="eyebrow">RANKLANKA · SRI LANKA DIRECTORY</p>
    <h1>{label} in Sri Lanka</h1>
    <p>{descriptions[category]}</p>
    <section className="glass">
      <h2>Browse {label.toLowerCase()}</h2>
      <p className="table-notice"><strong>Not a measured ranking.</strong> These are curated reference links and approved community suggestions, not positions based on verified followers, traffic, popularity, revenue, school results or star ratings. Alphabetical order is for browsing only.</p>
      <p>Editorial links last reviewed: {directoryReviewDate}. External accounts and websites can change after review. Always check the original source before relying on it.</p>
      <DirectoryGrid items={items}/>
      <Link className="cta" href={'/submit?category='+encodeURIComponent(category)}>Suggest another listing →</Link>
    </section>
    <section className="glass">
      <h2>Explore other categories</h2>
      <div className="filters">
        {categories.filter(([id])=>id!==category).map(([id,name])=>
          <Link key={id} href={categoryHref(id)}>{name} →</Link>)}
      </div>
      <p>RankLanka publishes numerical ranks only where comparable statistics and transparent methods are available. <Link href="/methodology">Read our methodology</Link>.</p>
    </section>
  </div>;
}
