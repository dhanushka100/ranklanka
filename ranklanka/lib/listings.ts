import {supabaseApiHeaders} from './supabase-headers';

export type Listing={id:string;name:string;description:string;url:string};

export async function verifiedListings(category:string):Promise<Listing[]>{
  const base=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if(!base||!key)return [];
  try{
    const url=new URL('/rest/v1/listings',base);
    url.search=new URLSearchParams({
      select:'id,name,description,url',
      category:'eq.'+category,
      approved:'eq.true'
    }).toString();
    const response=await fetch(url,{
      headers:supabaseApiHeaders(key),
      next:{revalidate:300},
      signal:AbortSignal.timeout(7000)
    });
    if(!response.ok){
      console.error('RankLanka approved listings read failed:',response.status);
      return [];
    }
    const data:unknown=await response.json();
    if(!Array.isArray(data))return [];
    return data.filter((row):row is Listing=>
      row!==null&&typeof row==='object'&&
      typeof row.id==='string'&&
      typeof row.name==='string'&&
      typeof row.description==='string'&&
      typeof row.url==='string'&&
      row.url.startsWith('https://')
    );
  }catch{
    return [];
  }
}
