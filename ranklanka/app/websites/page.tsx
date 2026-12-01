import Link from 'next/link';
import {Leaderboard} from '../ui';
import {provider} from '../../lib/data';
import {directoryReferences,combineDirectory,directoryReviewDate} from '../../lib/directory';
import {verifiedListings} from '../../lib/listings';
import {DirectoryGrid} from '../rankings/directory-grid';

export const metadata={
  title:'Sri Lankan websites directory and demo scoreboard',
  description:'Find Sri Lankan website reference links and explore an explicitly simulated website ranking interface.',
  robots:{index:false,follow:true}
};
export default async function Page(){
  const curated=directoryReferences('websites');
  const approved=await verifiedListings('websites');
  const listings=combineDirectory(curated,approved);
  return <>
    <p className="eyebrow">SRI LANKA · WEBSITES</p>
    <h1>Sri Lankan websites</h1>
    <p>Browse selected Sri Lankan websites and official information sources. These reference links are listed alphabetically and are not traffic rankings.</p>
    <section className="glass">
      <h2>Website directory</h2>
      <p>Curated reference links last reviewed {directoryReviewDate}. The presence of a site here does not mean it has been audited for traffic, quality or security.</p>
      <DirectoryGrid items={listings}/>
      <Link href="/submit" className="cta">Suggest a website →</Link>
    </section>
    <section className="glass">
      <h2>Illustrative website scoreboard</h2>
      <p className="table-notice"><strong>Demo only.</strong> The scores, rank movements, geographic labels and historical figures below are generated examples and are <strong>not measured website performance</strong>. They must not be used for business or academic decisions.</p>
    </section>
    <Leaderboard rows={provider.list()}/>
    <p><Link href="/methodology">How the demonstration works →</Link></p>
  </>;
}
