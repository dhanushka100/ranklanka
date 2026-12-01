import {creators} from '../../lib/youtube';
import {pageMetadata,structuredData,breadcrumbs} from '../../lib/seo';
import Link from 'next/link';
import {Compare} from './ui';

export const revalidate=3600;
export const metadata=pageMetadata(
  'Compare Sri Lankan YouTube creator statistics',
  'Compare up to three Sri Lankan YouTube channels using public subscriber, total-view and video counts. Hidden or missing statistics are never treated as zero.',
  '/compare'
);

export default async function Page(){
  const {rows,status}=await creators();
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData(
      breadcrumbs([{name:'Home',path:'/'},{name:'YouTube',path:'/youtube'},{name:'Compare creators',path:'/compare'}])
    )}}/>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><Link href="/youtube">YouTube creators</Link><span aria-hidden="true"> / </span><span aria-current="page">Compare</span></nav>
    <p className="eyebrow">YOUTUBE · PUBLIC CHANNEL DATA</p>
    <h1>Compare Sri Lankan YouTube creators</h1>
    <p>Select up to three channels to compare their publicly available subscriber totals, cumulative views and video counts. Figures are from YouTube's public statistics, not independently audited popularity scores.</p>
    <p className="table-notice">{status}</p>
    <Compare rows={rows}/>
    <section className="glass">
      <h2>How to compare channel statistics fairly</h2>
      <p>Subscriber counts describe an audience that has subscribed, while total views are cumulative channel figures. Neither represents recent growth, unique viewers, video quality or earnings by itself.</p>
      <p>A hidden subscriber count cannot be compared numerically. Our creator directory is incomplete; discoverability in RankLanka does not prove that a channel is among the largest in Sri Lanka.</p>
      <Link href="/methodology">Read the ranking methodology →</Link> · <Link href="/youtube">Browse creators →</Link>
    </section>
  </div>;
}
