import Link from 'next/link';
import {categorySeo} from '../../content/category-seo';
import {directoryReferences,combineDirectory,directoryReviewDate} from '../../lib/directory';
import {verifiedListings} from '../../lib/listings';
import {pageMetadata,structuredData,breadcrumbs,SITE_URL} from '../../lib/seo';
import {DirectoryGrid} from '../rankings/directory-grid';

const guide=categorySeo.websites;
export const metadata=pageMetadata(guide.title,guide.description,'/websites');

export default async function Page(){
  const curated=directoryReferences('websites');
  const approved=await verifiedListings('websites');
  const items=combineDirectory(curated,approved);
  const schema=[
    breadcrumbs([{name:'Home',path:'/'},{name:'Directories',path:'/rankings'},{name:'Websites',path:'/websites'}]),
    {'@context':'https://schema.org','@type':'CollectionPage',
      name:guide.title,url:SITE_URL+'/websites',description:guide.description,
      isPartOf:{'@id':SITE_URL+'/#website'}}
  ];
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData(schema)}}/>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><Link href="/rankings">Directories</Link><span aria-hidden="true"> / </span><span aria-current="page">Websites</span></nav>
    <p className="eyebrow">SRI LANKA · OFFICIAL WEB LINKS</p>
    <h1>{guide.title}</h1>
    <p>{guide.intro}</p>
    <section className="glass">
      <h2>Browse Sri Lankan websites</h2>
      <p>Last editorial source review: {directoryReviewDate}. Links are listed alphabetically, and inclusion does not imply endorsement, measured traffic or popularity.</p>
      <DirectoryGrid items={items}/>
      <Link href="/submit?category=websites" className="cta">Suggest a website →</Link>
    </section>
    <section className="glass">
      <h2>How to find trustworthy website information</h2>
      <p>{guide.how}</p>
      <h2>About popularity and website ranks</h2>
      <p>{guide.limit}</p>
      <p>Want to see an example scoring interface? Visit the <Link href="/websites/demo">illustrative ranking demo</Link>. Its figures are explicitly simulated and do not represent website traffic or quality.</p>
    </section>
    <section className="glass">
      <h2>Frequently asked questions</h2>
      {guide.faq.map(([question,answer])=><div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
    </section>
    <p><Link href="/rankings">Browse all Sri Lankan directories →</Link></p>
  </div>;
}
