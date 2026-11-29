import {creators} from '../../lib/youtube';import {CreatorTable} from './table';
export const metadata={title:'Sri Lankan YouTube creator rankings',description:'Compare public subscriber counts and channel statistics from curated Sri Lankan YouTube creators.',robots:{index:false,follow:true}};
export const revalidate=3600;
export default async function Page(){const {rows,status}=await creators();return <><p className="eyebrow">CREATOR INDEX · YOUTUBE</p><h1>Sri Lankan YouTube creators</h1><p>{status}</p><CreatorTable rows={rows}/><section className="glass"><h2>Ranking methodology</h2><p>Channels are ordered by public subscriber count. Hidden counts are unranked. This is a curated list, not a nationwide census. Ties share the same rank.</p></section></>}
