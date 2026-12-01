import {categories,categoryHref} from '../../../lib/categories';
import {categorySeo} from '../../../content/category-seo';
import {directoryReferences,combineDirectory,directoryReviewDate} from '../../../lib/directory';
import {verifiedListings} from '../../../lib/listings';
import {pageMetadata,structuredData,breadcrumbs,SITE_URL} from '../../../lib/seo';
import {DirectoryGrid} from '../directory-grid';
import Link from 'next/link';
import {notFound} from 'next/navigation';

type Props={params:Promise<{category:string}>};

export function generateStaticParams(){
  return categories.filter(([id])=>id!=='youtube'&&id!=='websites')
    .map(([category])=>({category}));
}

export async function generateMetadata({params}:Props){
  const {category}=await params;
  const guide=categorySeo[category];
  if(!guide||category==='websites')return pageMetadata('Directory not found','', '/rankings',{index:false});
  return pageMetadata(
    guide.title,guide.description,'/rankings/'+category,
    {index:directoryReferences(category).length>=3}
  );
}

export default async function Page({params}:Props){
  const {category}=await params;
  const label=categories.find(([id])=>id===category)?.[1];
  const guide=categorySeo[category];
  if(!label||!guide||category==='youtube'||category==='websites')notFound();
  const references=directoryReferences(category);
  const approved=await verifiedListings(category);
  const items=combineDirectory(references,approved);
  const pagePath='/rankings/'+category;
  const social=category==='tiktok'||category==='facebook';
  const otherSocial=category==='tiktok'?'facebook':'tiktok';
  const jsonLd=[
    breadcrumbs([
      {name:'Home',path:'/'},
      {name:'Directories',path:'/rankings'},
      {name:label,path:pagePath}
    ]),
    {'@context':'https://schema.org','@type':'CollectionPage',
      '@id':SITE_URL+pagePath+'#directory',
      url:SITE_URL+pagePath,
      name:guide.title,
      description:guide.description,
      inLanguage:'en',
      isPartOf:{'@id':SITE_URL+'/#website'}}
  ];
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData(jsonLd)}}/>
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link><span aria-hidden="true"> / </span>
      <Link href="/rankings">Directories</Link><span aria-hidden="true"> / </span>
      <span aria-current="page">{label}</span>
    </nav>
    <p className="eyebrow">RANKLANKA · SRI LANKA DIRECTORY</p>
    <h1>{guide.title}</h1>
    <p>{guide.intro}</p>
    {social&&<section className="glass">
      <h2>Explore Sri Lankan {label.toLowerCase()} profiles by topic</h2>
      <p>This directory currently has {references.length} editorially sourced account links. Use the topic filter below for news and media, education, tourism, entertainment, businesses and public organisations. Topics describe the account's published area of activity; they are not follower-based ranks or platform verification badges.</p>
      <p>Account usernames, ownership and availability may change. Every editorial entry includes a published cross-check link, which may be the source's own website, its content channel or a third-party public profile directory. These links are evidence of the published reference, not independent proof of current ownership. A community suggestion is separately labeled and appears only after review.</p>
      <p><Link href={'/rankings/'+otherSocial}>Explore the Sri Lankan {otherSocial==='facebook'?'Facebook':'TikTok'} directory →</Link> · <Link href="/youtube">Public YouTube subscriber statistics →</Link></p>
    </section>}
    <section className="glass">
      <h2>Browse {label.toLowerCase()} reference links</h2>
      <p className="table-notice"><strong>Alphabetical directory, not a popularity ranking.</strong> These reference links and approved community suggestions are not positions based on verified followers, traffic, ratings or performance.</p>
      <p>Last editorial source review: {directoryReviewDate}. External links and account ownership can change. Check the original source before relying on a listing.</p>
      <DirectoryGrid items={items} category={category}/>
      <Link className="cta" href={'/submit?category='+encodeURIComponent(category)}>Suggest another listing →</Link>
    </section>
    <section className="glass">
      <h2>How to use this Sri Lankan {label.toLowerCase()} directory</h2>
      <p>{guide.how}</p>
      <h2>What the list does not measure</h2>
      <p>{guide.limit}</p>
    </section>
    <section className="glass">
      <h2>Questions about {label.toLowerCase()}</h2>
      {guide.faq.map(([question,answer])=><div key={question}>
        <h3>{question}</h3><p>{answer}</p>
      </div>)}
    </section>
    <section className="glass">
      <h2>Explore more Sri Lankan directories</h2>
      <div className="filters">
        {categories.filter(([id])=>id!==category).map(([id,name])=>
          <Link key={id} href={categoryHref(id)}>{name} →</Link>)}
      </div>
      <p>We assign numerical rankings only when comparable statistics and a transparent method exist. <Link href="/methodology">Read our methodology</Link>.</p>
    </section>
  </div>;
}
