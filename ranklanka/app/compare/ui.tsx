'use client';
import {useState} from 'react';
import Link from 'next/link';
import type {Creator} from '../../lib/youtube';

export function Compare({rows}:{rows:Creator[]}){
  const [ids,setIds]=useState<string[]>(['','','']);
  const selected=ids.filter((id,i)=>id!==''&&ids.indexOf(id)===i)
    .map(id=>rows.find(x=>x.id===id))
    .filter((creator):creator is Creator=>creator!==undefined);
  const count=(value:number|null)=>value?.toLocaleString()??'Unavailable';
  return <section className="glass">
    <p>Select up to three different creators to compare their available public YouTube figures. Numbers are not measures of quality, and missing subscriber totals should not be treated as zero.</p>
    {rows.length===0?
      <p>No public YouTube data is currently available for comparison. Please check the <Link href="/youtube">creator index</Link> later.</p>:
      <>
        <div className="filters">
          {[0,1,2].map(i=><label key={i}>
            <span className="form-label">Creator {i+1}</span>
            <select aria-label={'Creator '+(i+1)} value={ids[i]||''} onChange={event=>{
              setIds(old=>old.map((id,index)=>index===i?event.target.value:id));
            }}>
              <option value="">Select creator</option>
              {rows.map(x=><option key={x.id} value={x.id} disabled={ids.includes(x.id)&&ids[i]!==x.id}>{x.name}</option>)}
            </select>
          </label>)}
        </div>
        {selected.length===0?<p>Choose a creator above to see their statistics.</p>:
          <div className="scroll">
            <table>
              <thead><tr><th scope="col">Public metric</th>{selected.map(x=><th scope="col" key={x.id}><Link href={'/youtube/'+x.id}>{x.name}</Link></th>)}</tr></thead>
              <tbody>
                <tr><th scope="row">Category estimate</th>{selected.map(x=><td key={x.id}>{x.category}</td>)}</tr>
                <tr><th scope="row">Subscribers</th>{selected.map(x=><td key={x.id}>{x.subscribers===null?'Hidden / unavailable':count(x.subscribers)}</td>)}</tr>
                <tr><th scope="row">Total views</th>{selected.map(x=><td key={x.id}>{count(x.views)}</td>)}</tr>
                <tr><th scope="row">Video count</th>{selected.map(x=><td key={x.id}>{count(x.videos)}</td>)}</tr>
              </tbody>
            </table>
          </div>
        }
        <p><Link href="/methodology">Understand these statistics →</Link></p>
      </>
    }
  </section>;
}
