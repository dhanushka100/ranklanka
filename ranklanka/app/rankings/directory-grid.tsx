'use client';
import {useMemo,useState} from 'react';
import type {DirectoryListing} from '../../lib/directory';

export function DirectoryGrid({items,category}:{items:DirectoryListing[];category?:string}){
  const [query,setQuery]=useState('');
  const [topic,setTopic]=useState('');
  const isSocial=category==='tiktok'||category==='facebook';
  const topics=useMemo(()=>
    isSocial?[...new Set(items.map(item=>item.topic||'Community suggestions'))].sort():[],
    [isSocial,items]
  );
  const filtered=useMemo(()=>{
    const term=query.trim().toLocaleLowerCase();
    return items.filter(item=>
      (!isSocial||!topic||(item.topic||'Community suggestions')===topic)&&
      (!term||(item.name+' '+item.description+' '+(item.topic||'')).toLocaleLowerCase().includes(term))
    );
  },[items,query,topic,isSocial]);
  const clear=()=>{setQuery('');setTopic('');};
  return <div>
    <div className="filters">
      <input
        aria-label="Search directory listings"
        type="search"
        placeholder={isSocial?'Search accounts, names or topics':'Search names and descriptions'}
        value={query}
        onChange={event=>setQuery(event.target.value)}
      />
      {isSocial&&<select
        aria-label="Filter social directory by topic"
        value={topic}
        onChange={event=>setTopic(event.target.value)}
      >
        <option value="">All topics</option>
        {topics.map(value=><option key={value} value={value}>{value}</option>)}
      </select>}
      {(query||topic)&&<button aria-label="Clear search filters" type="button" onClick={clear}>Clear filters</button>}
    </div>
    <p role="status" aria-live="polite">{filtered.length} of {items.length} reference listing{items.length===1?'':'s'} shown · alphabetical order, not a popularity ranking</p>
    <div className="directory-grid">
      {filtered.map(item=><article className="glass directory-card" key={item.url}>
        <p className="eyebrow">{item.origin==='approved'?'APPROVED COMMUNITY SUGGESTION':'EDITORIAL REFERENCE'}</p>
        {isSocial&&<p><small>Topic: {item.topic||'Community suggestion · not categorised'}</small></p>}
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="directory-links">
          <a href={item.url} rel="nofollow noopener noreferrer" target="_blank">Visit source ↗</a>
          {item.sourceUrl!==item.url&&
            <a href={item.sourceUrl} rel="nofollow noopener noreferrer" target="_blank">Cross-check account ↗</a>}
        </div>
      </article>)}
    </div>
    {!filtered.length&&<p className="glass">No matching listings. Try another search or clear the topic filter.</p>}
  </div>;
}
