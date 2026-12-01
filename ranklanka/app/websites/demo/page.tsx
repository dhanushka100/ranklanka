import Link from 'next/link';
import {Leaderboard} from '../../demo-components';
import {provider} from '../../../lib/data';
import {pageMetadata} from '../../../lib/seo';

export const metadata=pageMetadata(
  'Illustrative website ranking demonstration',
  'A deliberately simulated website ranking interface to demonstrate sample scores and historical rank movements, not measured traffic.',
  '/websites/demo',
  {index:false}
);

export default function Page(){
  return <div>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><Link href="/websites">Websites</Link><span aria-hidden="true"> / </span><span aria-current="page">Demo</span></nav>
    <h1>Website ranking demonstration</h1>
    <section className="glass">
      <p className="table-notice"><strong>Entirely simulated data.</strong> Scores, rank movements, districts and all historic figures below are generated examples. None measure the traffic, engagement or quality of the real websites named in the demonstration.</p>
      <p>Use this interactive scoreboard only to explore how a scoring interface could work. For factual reference links, visit the <Link href="/websites">Sri Lankan websites directory</Link>.</p>
    </section>
    <Leaderboard rows={provider.list()}/>
    <p><Link href="/methodology">How the simulated scoring formula works →</Link></p>
  </div>;
}
