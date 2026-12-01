'use client';
import {useState} from 'react';
import Link from 'next/link';
import type {Creator} from '../../lib/youtube';

type SortKey='subscribers'|'views'|'videos';
export function CreatorTable({rows}:{rows:Creator[]}){
  const [q,setQ]=useState('');
  const [category,setCategory]=useState('');
  const [limit,setLimit]=useState(50);
  const [sort,setSort]=useState<SortKey>('subscribers');
  const categories=[...new Set(rows.map(x=>x.category))].sort();
  const bySubscribers=[...rows].filter(x=>x.subscribers!==null).sort((a,b)=>(b.subscribers??0)-(a.subscribers??0));
  const ranks=new Map<string,number>();
  bySubscribers.forEach((x,i)=>{
    const previous=i===0?undefined:bySubscribers[i-1];
    ranks.set(x.id,previous&&previous.subscribers===x.subscribers?(ranks.get(previous.id)??i+1):i+1);
  });
  const query=q.trim().toLocaleLowerCase();
  const matches=rows.filter(x=>(!category||x.category===category)&&(!query||(x.name+' '+x.category).toLocaleLowerCase().includes(query)));
  const metric=(x:Creator)=>(x[sort]??-1);
  const ordered=[...matches].sort((a,b)=>metric(b)-metric(a)||a.name.localeCompare(b.name));
  const shown=ordered.slice(0,limit);
  return <section className="glass" aria-label="YouTube creator leaderboard">
    <div className="filters">
      <input type="search" aria-label="Search creators" placeholder="Search channel names" value={q} onChange={e=>setQ(e.target.value)}/>
      <select aria-label="Filter category" value={category} onChange={e=>setCategory(e.target.value)}>
        <option value="">All categories</option>{categories.map(x=><option key={x} value={x}>{x}</option>)}
      </select>
      <select aria-label="Sort metric" value={sort} onChange={e=>setSort(e.target.value as SortKey)}>
        <option value="subscribers">Sort: subscribers</option>
        <option value="views">Sort: total views</option>
        <option value="videos">Sort: video count</option>
      </select>
      <select aria-label="List size" value={limit} onChange={e=>setLimit(Number(e.target.value))}>
        {[10,50,100,250].map(n=><option key={n} value={n}>Show up to {n}</option>)}
      </select>
    </div>
    <p role="status" aria-live="polite">{matches.length} matching channels · showing {shown.length}. Subscriber rank stays based on public subscriber totals even when you change sorting.</p>
    <div className="scroll"><table>
      <thead><tr><th scope="col">Subscriber rank</th><th scope="col">Creator</th><th scope="col">Category estimate</th><th scope="col">Subscribers</th><th scope="col">Views</th><th scope="col">Videos</th></tr></thead>
      <tbody>{shown.map(x=>{
        const rank=ranks.get(x.id);
        return <tr key={x.id}>
          <td>{rank===undefined?'—':['🥇','🥈','🥉'][rank-1]||rank}</td>
          <td><Link className="creator-name" href={'/youtube/'+x.id}>{x.photo&&<img src={x.photo} alt="" width={44} height={44} style={{borderRadius:'50%',verticalAlign:'middle',marginRight:12}}/>}{x.name}</Link>{x.cachedAt&&<small>Last verified {x.cachedAt.slice(0,10)} UTC · cached (not current)</small>}</td>
          <td>{x.category}</td><td>{x.subscribers?.toLocaleString()??'Hidden'}</td>
          <td>{x.views?.toLocaleString()??'Unavailable'}</td><td>{x.videos?.toLocaleString()??'Unavailable'}</td>
        </tr>;
      })}</tbody>
    </table></div>
    {!rows.length&&<p>No channel statistics are available right now. The YouTube API may be unconfigured or temporarily unavailable.</p>}
    {!!rows.length&&!matches.length&&<p>No channels match your search and category filters. Try a different search or select All categories.</p>}
    <p><Link href="/methodology">How are these channels ranked? →</Link></p>
  </section>;
}
