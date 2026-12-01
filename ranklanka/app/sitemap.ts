import type {MetadataRoute} from 'next';
import {creators} from '../lib/youtube';
import {categories} from '../lib/categories';
import {creatorCategories} from '../lib/creator-categories';
import {directoryReferences,directoryReviewDate} from '../lib/directory';
import {SITE_URL} from '../lib/seo';
import guides from '../content/ai-guides.json';

export const revalidate=3600;

export default async function sitemap():Promise<MetadataRoute.Sitemap>{
  const {rows}=await creators();
  const paths=new Set<string>([
    '/','/rankings','/youtube','/websites',
    '/compare','/methodology','/blog',
    ...guides.map(guide=>'/blog/'+guide.slug)
  ]);
  for(const [id] of categories){
    if(id==='youtube'||id==='websites')continue;
    if(directoryReferences(id).length>=3)paths.add('/rankings/'+id);
  }
  for(const row of rows){
    if(/^UC[\w-]{22}$/.test(row.id))paths.add('/youtube/'+row.id);
  }
  for(const topic of creatorCategories){
    if(rows.filter(row=>row.category===topic).length>=3)
      paths.add('/youtube/topics/'+topic);
  }
  const verifiedReviewDate=new Date(directoryReviewDate+'T00:00:00Z');
  return [...paths].sort().map(path=>({
    url:SITE_URL+path,
    ...(path==='/websites'||path.startsWith('/rankings/')?
      {lastModified:verifiedReviewDate}:{}),
  }));
}
