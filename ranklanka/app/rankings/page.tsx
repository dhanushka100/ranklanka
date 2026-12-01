import Link from 'next/link';
import {categories,categoryHref} from '../../lib/categories';
import {directoryCounts} from '../../lib/directory';
import {pageMetadata,structuredData,breadcrumbs,SITE_URL} from '../../lib/seo';

export const metadata=pageMetadata(
  'Sri Lanka directories — creators, companies, schools and more',
  'Browse Sri Lankan YouTube statistics and curated reference directories for apps, companies, schools, universities, sports, music, hotels, restaurants and social accounts.',
  '/rankings'
);

export default function Page(){
  const counts=directoryCounts();
  const schema=[
    breadcrumbs([{name:'Home',path:'/'},{name:'Directories',path:'/rankings'}]),
    {'@context':'https://schema.org','@type':'CollectionPage',
      name:'Sri Lanka directories',url:SITE_URL+'/rankings',
      description:'A starting point for Sri Lankan YouTube statistics and selected reference websites.',
      isPartOf:{'@id':SITE_URL+'/#website'}}
  ];
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData(schema)}}/>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><span aria-current="page">Directories</span></nav>
    <p className="eyebrow">RANKLANKA · EXPLORE SRI LANKA</p>
    <h1>Sri Lanka directories and creator statistics</h1>
    <p>Browse public YouTube channel statistics alongside selected reference links for Sri Lankan organisations, schools, businesses, places and social platforms. Most categories are alphabetical directories, not popularity rankings.</p>
    <section className="glass">
      <h2>Choose a category</h2>
      <div className="directory-grid">
        {categories.map(([id,label])=><article className="directory-card glass" key={id}>
          <h3><Link href={categoryHref(id)}>{label}</Link></h3>
          <p>{id==='youtube'?
            'Browse public YouTube subscriber, view and video statistics for discovered Sri Lankan channels.':
            'Browse '+(counts[id]??0)+' selected source links and approved suggestions. No unverified popularity rank is assigned.'}</p>
          <Link href={categoryHref(id)}>Explore {label} →</Link>
        </article>)}
      </div>
    </section>
    <section className="glass">
      <h2>How these lists are organised</h2>
      <p>RankLanka presents subscriber-based YouTube ranking where the public YouTube Data API supplies counts. Hidden totals remain unranked, discovery is incomplete and channel categories are estimates.</p>
      <p>Other categories are curated directories in alphabetical order. They contain original-site links rather than inferred followers, hotel scores, company values or school league tables. <Link href="/methodology">Read our data methodology</Link> before comparing services.</p>
      <p>Have a reliable source that should be included? <Link href="/submit">Suggest a reference listing for moderation</Link>.</p>
    </section>
  </div>;
}
