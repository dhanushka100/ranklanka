import guides from '../../../content/ai-guides.json';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {pageMetadata,structuredData,breadcrumbs,SITE_URL} from '../../../lib/seo';

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return guides.map(g=>({slug:g.slug}));}
export async function generateMetadata({params}:Props){
  const {slug}=await params;
  const article=guides.find(guide=>guide.slug===slug);
  if(!article)return pageMetadata('Guide unavailable','Guide not found','/blog',{index:false});
  return pageMetadata(article.title,article.summary,'/blog/'+slug,{type:'article'});
}
export default async function Page({params}:Props){
  const {slug}=await params;
  const article=guides.find(g=>g.slug===slug);
  if(!article)notFound();
  const pagePath='/blog/'+slug;
  const schema=[
    breadcrumbs([{name:'Home',path:'/'},{name:'Insights',path:'/blog'},{name:article.title,path:pagePath}]),
    {'@context':'https://schema.org','@type':'Article',
      headline:article.title,description:article.summary,
      mainEntityOfPage:SITE_URL+pagePath,
      author:{'@type':'Organization',name:'RankLanka'},
      publisher:{'@type':'Organization',name:'RankLanka',url:SITE_URL+'/'},
      inLanguage:'en'}
  ];
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData(schema)}}/>
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link><span aria-hidden="true"> / </span>
      <Link href="/blog">Insights</Link><span aria-hidden="true"> / </span>
      <span aria-current="page">{article.title}</span>
    </nav>
    <p className="eyebrow">RANKLANKA · CREATOR GUIDE</p>
    <Link href="/blog">← All insights</Link>
    <h1>{article.title}</h1>
    <p>{article.summary}</p>
    {article.sections.map(section=><section className="glass" key={section.heading}>
      <h2>{section.heading}</h2>
      {section.paragraphs.map((paragraph,index)=><p key={index}>{paragraph}</p>)}
    </section>)}
    <section className="glass">
      <h2>Explore the source data</h2>
      <p>Creator discovery is incomplete, and public YouTube statistics may be delayed or unavailable. Read the methodology before interpreting rankings.</p>
      <Link href="/youtube">YouTube creator index →</Link> · <Link href="/methodology">Methodology →</Link>
    </section>
  </div>;
}
