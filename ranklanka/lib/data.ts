export const weights=[0.4,0.25,0.2,0.15];
export const metrics=['Traffic','Engagement','Growth','Search visibility'];
export type Entity={slug:string;name:string;domain:string;district:string;values:number[];score:number;rank:number;history:number[];change:number};
export interface Provider { list():Entity[] }
const seeds=[['Newsfirst','newsfirst.lk','Colombo'],['Ada Derana','adaderana.lk','Colombo'],['Daily Mirror','dailymirror.lk','Colombo'],['Ikman','ikman.lk','Colombo'],['Lankadeepa','lankadeepa.lk','Colombo'],['University of Peradeniya','pdn.ac.lk','Kandy'],['University of Ruhuna','ruh.ac.lk','Matara'],['SLT','slt.lk','Colombo']];
export const score=(v:number[])=>Math.round(v.reduce((s,x,i)=>s+x*weights[i],0)*10)/10;
const snapshots=Array.from({length:52},(_,w)=>seeds.map((_,i)=>{const values=weights.map((_,j)=>Math.max(0,Math.min(100,91-i*5-j*3+Math.round(12*Math.sin(w*.43+i*2+j)))));return {i,values,score:score(values)}}).sort((a,b)=>b.score-a.score||a.i-b.i));
export const provider:Provider={list:()=>snapshots[51].map((x,r)=>({slug:seeds[x.i][1].replaceAll('.','-'),name:seeds[x.i][0],domain:seeds[x.i][1],district:seeds[x.i][2],values:x.values,score:x.score,rank:r+1,history:snapshots.map(s=>s.findIndex(y=>y.i===x.i)+1),change:snapshots[50].findIndex(y=>y.i===x.i)-r}))};
