import {isIP} from 'node:net';
import {logSupabaseWriteFailure} from '../../../lib/supabase-write-failure';
import {createHmac} from 'node:crypto';
import {categories} from '../../../lib/categories';
import {supabaseApiHeaders} from '../../../lib/supabase-headers';
import {parseYouTubeProfile} from '../../../lib/youtube-profile-url';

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
  const privilegedKey=process.env.SUPABASE_SERVICE_ROLE_KEY;
  const secureMode=process.env.SUBMISSION_RATE_LIMIT_ENABLED==='true';
  if(!base||!key||(secureMode&&!privilegedKey))return Response.json({message:'Submissions are currently unavailable.'},{status:503});
  try{
    if(!req.headers.get('content-type')?.includes('application/json'))return Response.json({message:'Expected JSON.'},{status:415});
    const size=Number(req.headers.get('content-length'));
    if(Number.isFinite(size)&&size>8192)return Response.json({message:'Submission too large.'},{status:413});
    // Enforce the byte limit even for chunked requests or missing Content-Length.
    const reader=req.body?.getReader();
    if(!reader)return Response.json({message:'Invalid submission.'},{status:400});
    const decoder=new TextDecoder();
    let raw='', bytes=0;
    try{
      while(true){
        const {done,value}=await reader.read();
        if(done)break;
        bytes+=value.byteLength;
        if(bytes>8192){
          await reader.cancel().catch(()=>{});
          return Response.json({message:'Submission too large.'},{status:413});
        }
        raw+=decoder.decode(value,{stream:true});
      }
      raw+=decoder.decode();
    }finally{reader.releaseLock();}
    let x;
    try{x=JSON.parse(raw);}catch{
      return Response.json({message:'Invalid JSON.'},{status:400});
    }
    if(!x||typeof x!=='object'||Array.isArray(x))return Response.json({message:'Invalid submission.'},{status:400});
    // A hidden field discourages simple automated submissions; it is not a replacement for rate limiting.
    if(x.website)return Response.json({message:'Received for review.'},{status:202});
    if(typeof x.name!=='string'||!x.name.trim()||x.name.length>120||
       typeof x.description!=='string'||!x.description.trim()||x.description.length>1000||
       typeof x.url!=='string'||x.url.length>500||!isPublicHttpsUrl(x.url)||
       !categories.some(c=>c[0]===x.category)){
      return Response.json({message:'Check the name, description, category and public HTTPS URL.'},{status:400});
    }
    if(x.category==='youtube'&&!parseYouTubeProfile(x.url)){
      return Response.json({
        message:'For YouTube, submit a channel profile URL (youtube.com/@creator or youtube.com/channel/UC...), not a video, Shorts or livestream link.'
      },{status:400});
    }
    const listing={name:x.name.trim(),description:x.description.trim(),url:new URL(x.url).toString(),category:x.category};
    if(secureMode&&privilegedKey){
      // The server supplies a keyed hash of the request IP; never accept an IP hash from the browser.
      // Platform forwarding headers help rate limiting, but do not eliminate distributed spam.
      const forwarded=req.headers.get('x-vercel-forwarded-for')||req.headers.get('x-forwarded-for')||'';
      const ip=forwarded.split(',')[0]?.trim()||'unavailable';
      const token=createHmac('sha256',privilegedKey).update(ip).digest('hex');
      const endpoint=new URL('/rest/v1/rpc/submit_limited_listing',base);
      const result=await fetch(endpoint,{
        method:'POST',
        headers:{...supabaseApiHeaders(privilegedKey),'Content-Type':'application/json'},
        body:JSON.stringify({
          p_token_hash:token,p_name:listing.name,p_category:listing.category,
          p_url:listing.url,p_description:listing.description
        }),
        cache:'no-store',
        signal:AbortSignal.timeout(8000)
      });
      if(!result.ok){
        const problem=await result.json().catch(()=>({}));
        if(result.status===400&&problem?.message==='submission rate limit reached'){
          return Response.json({message:'Daily submission limit reached. Please try again tomorrow.'},{status:429});
        }
        logSupabaseWriteFailure('limited_submission',result.status);
        return Response.json({message:'Submission service is currently unavailable.'},{status:503});
      }
    }else{
      // Backward-compatible mode for installations which have not enabled the SQL migration.
      // This mode has no durable rate limit. Enable secured mode before broad public launch.
      const url=new URL('/rest/v1/listings',base);
      const response=await fetch(url,{
        method:'POST',
        headers:{...supabaseApiHeaders(key),'Content-Type':'application/json'},
        body:JSON.stringify(listing),
        signal:AbortSignal.timeout(8000)
      });
      if(!response.ok){
        logSupabaseWriteFailure('legacy_submission',response.status);
        return Response.json({message:'Submission service is unavailable. Please try again later.'},{status:502});
      }
    }
    return Response.json({message:'Submitted for moderation. This does not guarantee publication.'},{status:201});
  }catch{
    return Response.json({message:'Submission service is currently unavailable.'},{status:503});
  }
}
