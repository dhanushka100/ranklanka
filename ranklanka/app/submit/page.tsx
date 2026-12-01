import Link from 'next/link';
import {categories} from '../../lib/categories';
import {pageMetadata} from '../../lib/seo';
import {Submission} from './ui';

export const metadata=pageMetadata(
  'Suggest a Sri Lankan directory listing',
  'Suggest a new Sri Lankan channel, organisation, business or digital service for source review and moderation.',
  '/submit',
  {index:false}
);

type Props={searchParams:Promise<{category?:string|string[]}>};

export default async function Page({searchParams}:Props){
  const params=await searchParams;
  const suggested=typeof params.category==='string'?params.category:'';
  const initialCategory=categories.some(([id])=>id===suggested)?suggested:'youtube';
  return <div>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><Link href="/rankings">Directories</Link><span aria-hidden="true"> / </span><span aria-current="page">Suggest listing</span></nav>
    <h1>Suggest a Sri Lankan directory listing</h1>
    <p>Recommend an original source for editorial review. Submitting a listing does not guarantee publication or a numerical rank.</p>
    <Submission
      categories={categories.map(([id,name])=>({id,name}))}
      initialCategory={initialCategory}
    />
    <p><Link href="/rankings">Browse existing categories →</Link></p>
  </div>;
}
