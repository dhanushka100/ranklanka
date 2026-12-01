'use client';
import Link from 'next/link';import {categories,categoryHref} from '../lib/categories';import {createContext,useContext,useEffect,useState} from 'react';import {LineChart,Line,XAxis,YAxis,Tooltip,ResponsiveContainer} from 'recharts';import {motion} from 'framer-motion';import {Entity,metrics,weights} from '../lib/data';
const dict={en:['Home','Websites','Methodology','Illustrative data only — not verified rankings','Search websites','All districts','Rank','Website','Score','Weekly change','Discover Sri Lankan creators and useful sources','Public YouTube statistics and transparent demo scoring.','Explore rankings','Trending now','How scores work','Rank history','Score breakdown','Dark / light','Category','Coming soon','Sort by','District'],si:['මුල් පිටුව','වෙබ් අඩවි','ක්‍රමවේදය','ආදර්ශ දත්ත පමණි — තහවුරු කළ ශ්‍රේණිගත කිරීම් නොවේ','වෙබ් අඩවි සොයන්න','සියලු දිස්ත්‍රික්ක','ස්ථානය','වෙබ් අඩවිය','ලකුණු','සතිපතා වෙනස','ශ්‍රී ලංකාවේ නිර්මාණකරුවන් සහ තොරතුරු මූලාශ්‍ර සොයන්න','ප්‍රසිද්ධ YouTube දත්ත සහ පැහැදිලි ආදර්ශ ලකුණු ක්‍රමයක්.','ශ්‍රේණිගත කිරීම්','ජනප්‍රිය වෙනස්වීම්','ලකුණු ක්‍රමය','ස්ථාන ඉතිහාසය','ලකුණු විස්තර','අඳුරු / ආලෝක','කාණ්ඩය','ළඟදීම','පිළිවෙළ','දිස්ත්‍රික්කය'],ta:['முகப்பு','இணையதளங்கள்','முறைமை','மாதிரி தரவு மட்டும் — சரிபார்க்கப்பட்ட தரவரிசை அல்ல','இணையதளங்களை தேடுக','அனைத்து மாவட்டங்கள்','தரவரிசை','இணையதளம்','மதிப்பெண்','வார மாற்றம்','இலங்கை படைப்பாளர்களையும் தகவல் ஆதாரங்களையும் கண்டறியுங்கள்','பொது YouTube புள்ளிவிவரங்களும் விளக்கமான மாதிரி மதிப்பெண்களும்.','தரவரிசையை காண்க','தற்போதைய போக்குகள்','மதிப்பீட்டு முறை','தரவரிசை வரலாறு','மதிப்பெண் விவரம்','இருள் / ஒளி','வகை','விரைவில்','வரிசைப்படுத்து','மாவட்டம்']};
type Lang=keyof typeof dict;const Context=createContext<Lang>('en');export function useT(){return dict[useContext(Context)]}
export function Shell({children}:{children:React.ReactNode}){const [lang,L]=useState<Lang>('en');const [dark,D]=useState(false);useEffect(()=>{const l=localStorage.getItem('rl-lang');if(l==='si'||l==='ta')L(l);D(localStorage.getItem('rl-dark')==='true')},[]);useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dataset.dark=String(dark)},[lang,dark]);const t=dict[lang];const menu={en:{youtube:'YouTube',directories:'Directories',compare:'Compare',insights:'Insights',submit:'Suggest'},si:{youtube:'යූටියුබ්',directories:'නාමාවලි',compare:'සසඳන්න',insights:'ලිපි',submit:'යෝජනා'},ta:{youtube:'யூடியூப்',directories:'அடைவுகள்',compare:'ஒப்பிடு',insights:'கட்டுரைகள்',submit:'பரிந்துரை'}}[lang];return <Context.Provider value={lang}><header><Link className="brand" href="/"><span className="brandmark" aria-hidden="true">▥</span> Rank<span>Lanka</span></Link><nav aria-label="Main navigation"><Link href="/">{t[0]}</Link><Link href="/youtube">{menu.youtube}</Link><Link href="/rankings">{menu.directories}</Link><Link href="/websites">{t[1]}</Link><Link href="/compare">{menu.compare}</Link><Link href="/blog">{menu.insights}</Link><Link href="/submit">{menu.submit}</Link><Link href="/methodology">{t[2]}</Link></nav><select aria-label="Language" value={lang} onChange={e=>{const v=e.target.value as Lang;L(v);localStorage.setItem('rl-lang',v)}}><option value="en">English</option><option value="si">සිංහල</option><option value="ta">தமிழ்</option></select><button aria-label={t[17]} onClick={()=>{D(!dark);localStorage.setItem('rl-dark',String(!dark))}}>◐</button></header><main>{children}</main><footer><p>RankLanka · Sri Lankan creator statistics and source directories</p><nav aria-label="Footer navigation"><Link href="/rankings">{menu.directories}</Link><Link href="/youtube">{menu.youtube}</Link><Link href="/blog">{menu.insights}</Link><Link href="/methodology">{t[2]}</Link><Link href="/websites/demo">Demo scoreboard</Link><Link href="/status">Data status</Link></nav><small>Directory order does not imply popularity or endorsement. YouTube figures may be incomplete.</small></footer></Context.Provider>}
export function Leaderboard({rows}:{rows:Entity[]}){const t=useT();const [q,Q]=useState('');const [district,D]=useState('');const [sort,S]=useState('rank');const filtered=rows.filter(x=>(x.name+' '+x.domain).toLowerCase().includes(q.toLowerCase())&&(!district||x.district===district)).sort((a,b)=>sort==='change'?b.change-a.change:sort==='name'?a.name.localeCompare(b.name):a.rank-b.rank);return <section className="glass"><p className="table-notice">{t[3]}</p><div className="filters"><input aria-label={t[4]} placeholder={t[4]} value={q} onChange={e=>Q(e.target.value)}/><select aria-label={t[21]} value={district} onChange={e=>D(e.target.value)}><option value="">{t[5]}</option>{[...new Set(rows.map(x=>x.district))].map(d=><option key={d}>{d}</option>)}</select><select aria-label={t[20]} value={sort} onChange={e=>S(e.target.value)}><option value="rank">{t[6]}</option><option value="change">{t[9]}</option><option value="name">{t[7]}</option></select></div><div className="scroll"><table><thead><tr>{[6,7,8,9].map(i=><th key={i}>{t[i]}</th>)}</tr></thead><tbody>{filtered.map(x=><tr key={x.slug}><td>{['🥇','🥈','🥉'][x.rank-1]||x.rank}</td><td><Link href={'/profile/'+x.slug}><strong>{x.name}</strong><small>{x.domain}</small></Link></td><td><strong>{x.score}</strong><div className="track"><div style={{width:x.score+'%'}}/></div></td><td className={x.change>0?'up':x.change<0?'down':''}>{x.change>0?'↑ +':x.change<0?'↓ ': '— '}{x.change}</td></tr>)}</tbody></table>{!filtered.length&&<p>0 results</p>}</div><Link href="/methodology">{t[14]} ↗</Link></section>}
export function Home({counts}:{counts:Record<string,number>}){
  const t=useT();
  return <>
    <section className="hero">
      <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}>
        <p className="eyebrow">SRI LANKA · CREATORS AND DIRECTORIES</p>
        <h1>{t[10]}</h1>
        <p>{t[11]}</p>
        <div className="filters">
          <Link className="cta" href="/youtube">Explore YouTube statistics →</Link>
          <Link className="cta" href="/rankings">Browse all directories →</Link>
        </div>
      </motion.div>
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
export function Profile({entity:x}:{entity:Entity}){const t=useT();return <><section className="glass profile"><div><p className="eyebrow">#{x.rank} · {x.district}</p><h1>{x.name}</h1><p>{x.domain}</p></div><div className="ring" style={{background:`conic-gradient(var(--gold) ${x.score}%,var(--line) 0)`}}><div>{x.score}<small>/ 100</small></div></div></section><section className="glass"><h2>{t[16]}</h2>{metrics.map((m,i)=><div key={m} className="metric"><div>{m} · {weights[i]*100}% <strong>{x.values[i]} × {weights[i]} = {(x.values[i]*weights[i]).toFixed(2)}</strong></div><div className="track"><motion.div initial={{width:0}} animate={{width:x.values[i]+'%'}}/></div></div>)}<p>Σ weighted contributions = {x.score} / 100 (rounded)</p><Link href="/methodology">{t[14]} ↗</Link></section><section className="glass"><h2>{t[15]} · 52 weeks</h2><div style={{height:260}}><ResponsiveContainer><LineChart data={x.history.map((rank,i)=>({week:i+1,rank}))}><XAxis dataKey="week"/><YAxis reversed allowDecimals={false} domain={[1,8]}/><Tooltip/><Line dataKey="rank" stroke="#b77a24" strokeWidth={3} dot={false}/></LineChart></ResponsiveContainer></div></section></>}
