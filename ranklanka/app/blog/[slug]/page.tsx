import guides from '../../../content/ai-guides.json';
import Link from 'next/link';
import {notFound} from 'next/navigation';

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return guides.map(g=>({slug:g.slug}));}
export async function generateMetadata({params}:Props){
  const {slug}=await params;
  const article=guides.find(g=>g.slug===slug);
  return {
    title:article?article.title:'Guide unavailable',
    description:article?.summary??'',
    robots:{index:!!article,follow:true},
    alternates:{canonical:'/blog/'+slug}
  };
}
export default async function Page({params}:Props){
  const {slug}=await params;
  const article=guides.find(g=>g.slug===slug);
  if(!article)notFound();
  return <div>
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
