import {creators} from '../../../lib/youtube';
export const dynamic='force-dynamic';
export async function GET(request:Request){
 const secret=process.env.CRON_SECRET;
 if(!secret||request.headers.get('authorization')!==`Bearer ${secret}`)return new Response('Unauthorized',{status:401});
 const {rows,status}=await creators();
 return Response.json({count:rows.length,status},{status:rows.length?200:503});
}
