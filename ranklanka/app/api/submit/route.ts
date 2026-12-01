import {isIP} from 'node:net';
import {categories} from '../../../lib/categories';

function isPublicHttpsUrl(raw:string):boolean {
  try {
    const url=new URL(raw);
    const host=url.hostname.toLowerCase().replace(/\.$/,'');
    if(url.protocol!=='https:'||url.username||url.password||(url.port&&url.port!=='443'))return false;
    if(!host.includes('.')||isIP(host)!==0||host==='localhost')return false;
    if(['.local','.localhost','.internal','.test','.invalid','.example'].some(s=>host.endsWith(s)))return false;
    return true;
  }catch{return false;}
}

export async function POST(req:Request){
  const base=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if(!base||!key)return Response.json({message:'Submissions are currently unavailable.'},{status:503});
  try{
    if(!req.headers.get('content-type')?.includes('application/json'))return Response.json({message:'Expected JSON.'},{status:415});
    const size=Number(req.headers.get('content-length'));
    if(Number.isFinite(size)&&size>8192)return Response.json({message:'Submission too large.'},{status:413});
    const raw=await req.text();
    if(raw.length>8192)return Response.json({message:'Submission too large.'},{status:413});
    const x=JSON.parse(raw);
    if(!x||typeof x!=='object')return Response.json({message:'Invalid submission.'},{status:400});
    // A hidden field discourages simple automated submissions; it is not a replacement for rate limiting.
    if(x.website)return Response.json({message:'Received for review.'},{status:202});
    if(typeof x.name!=='string'||!x.name.trim()||x.name.length>120||
       typeof x.description!=='string'||!x.description.trim()||x.description.length>1000||
       typeof x.url!=='string'||x.url.length>500||!isPublicHttpsUrl(x.url)||
       !categories.some(c=>c[0]===x.category)){
      return Response.json({message:'Check the name, description, category and public HTTPS URL.'},{status:400});
    }
    const url=new URL('/rest/v1/listings',base);
    const response=await fetch(url,{
      method:'POST',
      headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({name:x.name.trim(),description:x.description.trim(),url:new URL(x.url).toString(),category:x.category}),
      signal:AbortSignal.timeout(8000)
    });
    if(!response.ok)return Response.json({message:'Submission service is unavailable. Please try again later.'},{status:502});
    return Response.json({message:'Submitted for moderation. This does not guarantee publication.'},{status:201});
  }catch{
    return Response.json({message:'Unable to process the submission right now.'},{status:400});
  }
}
