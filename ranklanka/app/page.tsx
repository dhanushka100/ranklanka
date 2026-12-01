import {Home} from './home';
import {creators} from '../lib/youtube';
import {directoryCounts} from '../lib/directory';
import {pageMetadata} from '../lib/seo';
import Link from 'next/link';

export const revalidate=3600;
export const metadata=pageMetadata(
  'Sri Lankan YouTube statistics and directories',
  'Browse Sri Lankan YouTube subscriber rankings and sourced directories for TikTok, Instagram, universities, hotels, companies, schools, music and more.',
  '/'
);

export default async function Page(){
  const {rows,status}=await creators();
  return <>
    <Home counts={directoryCounts()}/>
    <section className="glass">
      <p className="eyebrow">PUBLIC YOUTUBE DATA</p>
      <h2>Discovered Sri Lankan YouTube channels</h2>
      <p>Explore channels using available public subscriber, view and video statistics. Results are based on a limited discovery process, not a complete national census.</p>
      {rows.length>0?
        <div className="tiles">
          {rows.slice(0,6).map(channel=><Link className="tile" key={channel.id} href={'/youtube/'+channel.id}>
            {channel.photo&&<img src={channel.photo} alt="" width={64} height={64} style={{borderRadius:'50%'}}/>}
            <strong>{channel.name}</strong>
            <small>{channel.subscribers===null?'Subscribers hidden or unavailable':channel.subscribers.toLocaleString()+' public subscribers'}</small>
          </Link>)}
        </div>:
        <p>Public YouTube channel data is temporarily unavailable. You can still browse the curated directories and educational guides.</p>}
      <p className="table-notice">{status}</p>
      <Link className="cta" href="/youtube">Open YouTube creator rankings →</Link>
    </section>
    <section className="glass">
      <h2>Explore Sri Lankan source directories</h2>
      <p>Browse selected public <Link href="/rankings/tiktok">TikTok accounts</Link> and <Link href="/rankings/facebook">Facebook pages</Link>, plus reference links for <Link href="/rankings/universities">universities</Link>, <Link href="/rankings/schools">schools</Link>, <Link href="/rankings/companies">companies</Link>, <Link href="/rankings/gaming">gaming</Link>, <Link href="/rankings/music">music</Link>, <Link href="/rankings/hotels">hotels</Link> and <Link href="/rankings/restaurants">restaurants</Link>. These directories do not invent social followers, ratings or traffic statistics.</p>
      <Link href="/rankings">Explore all categories →</Link>
    </section>
  </>;
}
