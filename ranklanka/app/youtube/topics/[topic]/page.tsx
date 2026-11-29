import {creators} from '../../../../lib/youtube';
import {creatorCategories} from '../../../../lib/creator-categories';
import {CreatorTable} from '../../table';
import {notFound} from 'next/navigation';
import Link from 'next/link';
type Props={params:Promise<{topic:string}>};
export const revalidate=3600;
export async function generateMetadata({params}:Props){const {topic}=await params;return {title:`Top Sri Lankan ${topic} YouTube channels`,description:`Explore ${topic} channels in the RankLanka creator index.`,robots:{index:false,follow:true}};}
export default async function Page({params}:Props){const {topic}=await params;if(!creatorCategories.some(x=>x===topic))notFound();const {rows,status}=await creators();return <><Link href="/youtube">← All creators</Link><h1>Top Sri Lankan {topic} channels</h1><p>{status}</p><p>Experimental category based on channel names and descriptions. Rankings cover matching channels in our index only.</p><CreatorTable rows={rows.filter(x=>x.category===topic)}/></>}
