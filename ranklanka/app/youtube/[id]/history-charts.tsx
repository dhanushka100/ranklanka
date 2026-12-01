'use client';

import {useMemo,useState} from 'react';
import {
  Bar,BarChart,CartesianGrid,Line,LineChart,ResponsiveContainer,
  Tooltip,XAxis,YAxis
} from 'recharts';
import type {ChannelSnapshot} from '../../../lib/history';

type Metric='subscriber_count'|'view_count'|'video_count';
type Mode='total'|'change';

const metrics:{id:Metric;label:string;short:string}[]=[
  {id:'subscriber_count',label:'Subscribers',short:'Subscribers'},
  {id:'view_count',label:'Total views',short:'Views'},
  {id:'video_count',label:'Uploaded videos',short:'Videos'}
];

const fmt=(value:number)=>new Intl.NumberFormat('en').format(value);
const formatTick=(value:number)=>{
  const a=Math.abs(value);
  if(a>=1_000_000_000)return (value/1_000_000_000).toFixed(1).replace(/\\.0$/,'')+'B';
  if(a>=1_000_000)return (value/1_000_000).toFixed(1).replace(/\\.0$/,'')+'M';
  if(a>=1_000)return (value/1_000).toFixed(1).replace(/\\.0$/,'')+'K';
  return fmt(value);
};
const fmtDay=(day:string)=>new Date(day+'T00:00:00Z')
  .toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
const followingDay=(earlier:string,later:string)=>{
  const a=Date.parse(earlier+'T00:00:00Z');
  const b=Date.parse(later+'T00:00:00Z');
  return Number.isFinite(a)&&b-a===86_400_000;
};

export function HistoryCharts({history}:{history:ChannelSnapshot[]}){
  const [metric,setMetric]=useState<Metric>('subscriber_count');
  const [mode,setMode]=useState<Mode>('total');
  const selected=metrics.find(x=>x.id===metric)!;
  const data=useMemo(()=>history.map((day,index)=>{
    const prior=index?history[index-1]:null;
    const daily=prior&&followingDay(prior.captured_on,day.captured_on);
    return {
      ...day,
      subscriber_change:daily&&prior!==null&&day.subscriber_count!==null&&prior.subscriber_count!==null
        ?day.subscriber_count-prior.subscriber_count:null,
      view_change:daily&&prior!==null&&day.view_count!==null&&prior.view_count!==null
        ?day.view_count-prior.view_count:null,
      video_change:daily&&prior!==null&&day.video_count!==null&&prior.video_count!==null
        ?day.video_count-prior.video_count:null,
    };
  }),[history]);
  const changeKeys:Record<Metric,'subscriber_change'|'view_change'|'video_change'>={
    subscriber_count:'subscriber_change',
    view_count:'view_change',
    video_count:'video_change'
  };
  const changeKey=changeKeys[metric];
  const chosenKey=mode==='total'?metric:changeKey;
  const actualValues=data.map(x=>x[metric]).filter((x):x is number=>typeof x==='number');
  const hasChanges=data.some(x=>typeof x[changeKey]==='number');
  const firstRecorded=history.find(x=>x[metric]!==null);
  const lastRecorded=[...history].reverse().find(x=>x[metric]!==null);
  const net=firstRecorded&&lastRecorded&&firstRecorded.captured_on!==lastRecorded.captured_on
    ?lastRecorded[metric]!-firstRecorded[metric]!:null;

  if(!history.length)return <p>No recorded history yet. Once a scheduled collection succeeds, recorded totals will appear here; no historical values are estimated.</p>;

  return <div className="history-chart-wrap">
    <div className="filters" role="group" aria-label="Choose the channel metric">
      {metrics.map(x=><button
        key={x.id}
        type="button"
        aria-pressed={metric===x.id}
        className={metric===x.id?'history-active':''}
        onClick={()=>setMetric(x.id)}>{x.label}</button>)}
    </div>
    <div className="filters" role="group" aria-label="Choose chart view">
      <button type="button" aria-pressed={mode==='total'} className={mode==='total'?'history-active':''}
        onClick={()=>setMode('total')}>Recorded totals</button>
      <button type="button" aria-pressed={mode==='change'} className={mode==='change'?'history-active':''}
        onClick={()=>setMode('change')}>Day-to-day change</button>
    </div>
    <p className="history-chart-caption" role="status">
      <strong>{selected.label}</strong> · {actualValues.length} recorded value{actualValues.length===1?'':'s'}
      {lastRecorded&&<> · latest {fmt(lastRecorded[metric]!)} on {lastRecorded.captured_on} UTC</>}
      {net!==null&&<> · change across recorded period: {net>0?'+':''}{fmt(net)}</>}
    </p>
    {mode==='change'&&!hasChanges?
      <p className="history-chart-empty">Day-to-day changes need at least two consecutive UTC dates with public {selected.short.toLowerCase()} values. No missing dates or figures are filled in.</p>:
      mode==='total'&&actualValues.length===0?
      <p className="history-chart-empty">{selected.label} totals were hidden or unavailable on every recorded date.</p>:
      <div className="history-chart" role="img" aria-label={mode==='total'?
        'Chart of recorded '+selected.label.toLowerCase()+' totals by UTC date':
        'Chart of differences in '+selected.label.toLowerCase()+' between consecutive recorded UTC dates'}>
        <ResponsiveContainer width="100%" height="100%">
          {mode==='total'?
            <LineChart data={data} margin={{top:8,right:20,bottom:8,left:4}}>
              <CartesianGrid stroke="var(--line)" strokeDasharray="3 3"/>
              <XAxis dataKey="captured_on" tickFormatter={fmtDay} tick={{fill:'var(--fg)',fontSize:12}} minTickGap={20}/>
              <YAxis width={60} tickFormatter={formatTick} domain={['auto','auto']}
                tick={{fill:'var(--fg)',fontSize:12}}/>
              <Tooltip
                labelFormatter={label=>String(label)+' UTC'}
                formatter={value=>typeof value==='number'?fmt(value):'Unavailable'}
                contentStyle={{background:'var(--bg)',border:'1px solid var(--line)',color:'var(--fg)'}}/>
              <Line dataKey={metric} name={selected.label} type="linear" stroke="var(--maroon)"
                strokeWidth={3} dot={{r:4}} activeDot={{r:6}} connectNulls={false} isAnimationActive={false}/>
            </LineChart>:
            <BarChart data={data} margin={{top:8,right:20,bottom:8,left:4}}>
              <CartesianGrid stroke="var(--line)" strokeDasharray="3 3"/>
              <XAxis dataKey="captured_on" tickFormatter={fmtDay} tick={{fill:'var(--fg)',fontSize:12}} minTickGap={20}/>
              <YAxis width={60} tickFormatter={formatTick} tick={{fill:'var(--fg)',fontSize:12}}/>
              <Tooltip
                labelFormatter={label=>String(label)+' UTC'}
                formatter={value=>typeof value==='number'?((value>0?'+':'')+fmt(value)):'Unavailable'}
                contentStyle={{background:'var(--bg)',border:'1px solid var(--line)',color:'var(--fg)'}}/>
              <Bar dataKey={chosenKey} name={'Daily '+selected.short.toLowerCase()+' change'} fill="var(--maroon)" isAnimationActive={false}/>
            </BarChart>}
        </ResponsiveContainer>
      </div>
    }
    <p className="history-chart-caption">
      Source: public YouTube Data API values saved on each shown UTC date.
      {mode==='change'
        ?' Bars are only computed between adjacent UTC dates with both values available. Negative changes can occur.'
        :' Lines connect recorded points for readability; intermediate dates are not measured or inferred.'}
      {' '}Figures may be rounded or delayed by YouTube.
    </p>
  </div>;
}
