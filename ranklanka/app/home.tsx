'use client';
import Link from 'next/link';
import {categories,categoryHref} from '../lib/categories';
import {useT} from './shell';
export function Home({counts}:{counts:Record<string,number>}){
  const t=useT();
  return <>
    <section className="hero">
      <div>
        <p className="eyebrow">SRI LANKA · CREATORS AND DIRECTORIES</p>
        <h1>{t[10]}</h1>
        <p>{t[11]}</p>
        <div className="filters">
          <Link className="cta" href="/youtube">Explore YouTube statistics →</Link>
          <Link className="cta" href="/rankings">Browse all directories →</Link>
        </div>
      </div>
      <div className="preview glass">
        <h2>Explore with confidence</h2>
        <p><strong>YouTube:</strong> public channel statistics where provided by the official API.</p>
        <p><strong>Other categories:</strong> editorial source directories organised alphabetically, not follower or popularity charts.</p>
        <p><strong>Transparency:</strong> each section explains where its information comes from and what it cannot establish.</p>
        <Link href="/methodology">Read our methodology →</Link>
      </div>
    </section>
    <h2>Browse Sri Lankan categories</h2>
    <div className="tiles category-grid">
      {categories.map(([id,name])=><Link className="glass tile" href={categoryHref(id)} key={id}>
        <span className="category-icon">{name.slice(0,1)}</span>
        {id==='websites'?t[1]:name}
        <small>{id==='youtube'?'Public YouTube statistics':(counts[id]??0)+' selected reference links · unranked'} →</small>
      </Link>)}
    </div>
    <section className="glass">
      <h2>Why use RankLanka?</h2>
      <p>Discover links to Sri Lankan universities, schools, companies, hotels, restaurants, digital services and creators in one place. Each category is a starting point for research, not an endorsement.</p>
      <p>Need context about YouTube data or why a list has no score? Visit the <Link href="/blog">creator guides</Link> and <Link href="/methodology">ranking methodology</Link>.</p>
      <Link href="/rankings">Browse the complete category directory →</Link>
    </section>
  </>;
}
