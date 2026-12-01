import Link from 'next/link';
import {pageMetadata,structuredData,breadcrumbs} from '../../lib/seo';

export const metadata=pageMetadata(
  'RankLanka methodology — YouTube ranking and source transparency',
  'Understand how RankLanka ranks Sri Lankan YouTube channels using public subscriber counts, labels estimated categories and separates factual directories from simulated website scores.',
  '/methodology'
);

export default function Page(){
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData(
      breadcrumbs([{name:'Home',path:'/'},{name:'Methodology',path:'/methodology'}])
    )}}/>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><span aria-current="page">Methodology</span></nav>
    <p className="eyebrow">DATA TRANSPARENCY</p>
    <h1>How RankLanka works</h1>
    <section className="glass">
      <h2>1. YouTube creator index: public data</h2>
      <p>Creator names, channel images and available subscriber, view and video totals are retrieved through the official YouTube Data API. RankLanka starts with configured channel IDs and a limited set of Sri Lanka-related channel discovery searches.</p>
      <p>Discovered channels are included when their channel metadata identifies Sri Lanka. Manually configured channels may also appear. This is a curated and automatically discovered index, <strong>not a complete census of Sri Lankan creators</strong>.</p>
      <p>The main YouTube leaderboard is ordered by public subscriber count. Tied counts share a rank. Hidden counts are shown as unavailable and do not receive a numeric subscriber rank. Views and video counts can be used for alternative sorting, but the displayed subscriber-rank column remains subscriber-based.</p>
      <p>Categories are estimates from channel names and descriptions. Rankings and classifications are not endorsements or judgments of content quality.</p>
      <Link href="/youtube">Explore the YouTube index →</Link>
    </section>
    <section className="glass">
      <h2>2. Freshness and limitations</h2>
      <p>YouTube statistics are cached for up to approximately one hour and channel discovery results for up to approximately 24 hours. Actual freshness may vary with hosting caches, API availability and configuration.</p>
      <p>API errors or quota limits can produce incomplete or unavailable results. RankLanka does not invent replacement subscriber figures. A blank list is not proof that no Sri Lankan channels exist.</p>
      <p>Optional daily public channel snapshots can appear on creator profiles after the site's database history storage is configured. Past statistics are not backfilled or inferred; a missing history is not evidence of zero growth.</p>
    </section>
    <section className="glass">
      <h2>3. Website scoreboard: illustrative only</h2>
      <p>The <Link href="/websites/demo">website scoreboard demonstration</Link> is a demonstration. Names of real sites appear beside <strong>synthetic</strong> scores, districts and weekly histories. They are not measurements of those websites, recommendations, or verified rankings.</p>
      <p>Each demo score uses simulated normalized inputs from 0 to 100:</p>
      <p><strong>Score = 0.40 × traffic + 0.25 × engagement + 0.20 × growth + 0.15 × search visibility.</strong></p>
      <p>The 52 weekly demo snapshots are generated locally and do not represent real events. The simulated scoreboard has its own noindex demo page. The factual website reference directory is separate and can be indexed.</p>
    </section>
    <section className="glass">
      <h2>4. Community suggestions and moderation</h2>
      <p>Suggested listings are placed in a pending moderation queue when the submission service is configured. A submitted URL is not automatically verified, ranked or published. Review outcomes and availability depend on the moderation system.</p>
      <p>RankLanka aims to clearly distinguish public API data, estimates, curated reference links, approved community suggestions and demonstrations. Sponsored placement must not change ranking scores.</p>
      <Link className="cta" href="/submit">Suggest a listing →</Link>
    </section>
  </div>;
}
