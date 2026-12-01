import {creators} from '../../../lib/youtube';
import {saveDailySnapshots} from '../../../lib/history';

export const dynamic='force-dynamic';
export async function GET(request:Request){
  const secret=process.env.CRON_SECRET;
  if(!secret||request.headers.get('authorization')!==`Bearer ${secret}`){
    return Response.json({message:'Unauthorized'},{status:401});
  }
  try{
    const {rows,status}=await creators();
    if(!rows.length)return Response.json({count:0,status,history:{state:'no_data',count:0}},{status:503});
    const history=await saveDailySnapshots(rows);
    if(history.state!=='saved'){
      console.error('RankLanka daily snapshot collection did not save:',history.state);
    }
    return Response.json({count:rows.length,status,history},{
      // A cron run must not report success if no snapshot was stored.
      status:history.state==='saved'?200:503,
      headers:{'Cache-Control':'no-store'}
    });
  }catch{
    return Response.json({status:'YouTube refresh failed',history:{state:'error',count:0}},{status:503});
  }
}
