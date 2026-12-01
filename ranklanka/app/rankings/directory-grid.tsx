'use client';
import {useMemo,useState} from 'react';
import type {DirectoryListing} from '../../lib/directory';

export function DirectoryGrid({items}:{items:DirectoryListing[]}){
  const [query,setQuery]=useState('');
  const filtered=useMemo(()=>{
    const term=query.trim().toLocaleLowerCase();
    return term?items.filter(item=>(item.name+' '+item.description).toLocaleLowerCase().includes(term)):items;
  },[items,query]);
  return <div>
    <div className="filters">
      <input
        aria-label="Search directory listings"
        type="search"
        placeholder="Search names and descriptions"
        value={query}
        onChange={event=>setQuery(event.target.value)}
      />
      {query&&<button type="button" onClick={()=>setQuery('')}>Clear</button>}
    </div>
    <p role="status" aria-live="polite">{filtered.length} of {items.length} reference listing{items.length===1?'':'s'} shown · alphabetical order, not a popularity ranking</p>
    <div className="directory-grid">
      {filtered.map(item=><article className="glass directory-card" key={item.url}>
        <p className="eyebrow">{item.origin==='approved'?'APPROVED COMMUNITY SUGGESTION':'EDITORIAL REFERENCE'}</p>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="directory-links">
          <a href={item.url} rel="nofollow noopener noreferrer" target="_blank">Visit source ↗</a>
          {item.sourceUrl!==item.url&&
            <a href={item.sourceUrl} rel="nofollow noopener noreferrer" target="_blank">Cross-check account ↗</a>}
        </div>
      </article>)}
    </div>
    {!filtered.length&&<p className="glass">No matching listings. Try another search.</p>}
  </div>;
}
