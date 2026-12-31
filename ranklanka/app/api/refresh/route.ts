import {creators} from '../../../lib/youtube';
import {saveDailySnapshots} from '../../../lib/history';
import {saveCreatorCatalog} from '../../../lib/youtube-catalog';
import {summarizeCronCollection} from '../../../lib/cron-collection-summary';

export const dynamic='force-dynamic';
export const maxDuration=60;

export async function GET(request:Request){
  const secret=process.env.CRON_SECRET;
  if(!secret||request.headers.get('authorization')!==`Bearer ${secret}`){
    return Response.json({message:'Unauthorized'},{status:401});
  }
  try{
    // Expensive channel searches run only in the authenticated scheduled job.
    const {rows,status,requestedCount}=await creators({discover:true});
    // Never record a previously cached value as today's observation.
    const fresh=rows.filter(row=>!row.cachedAt);
    const collection=summarizeCronCollection(requestedCount,rows.length,fresh.length,
      status.includes('Some lookups failed'));
    if(collection.cachedFallbackExcluded>0||collection.incomplete||collection.missingFromApi>0){
      // Counts and a boolean only: no channel names, IDs, tokens or API payloads.
      console.warn('RankLanka cron partial collection:',collection);
    }
    if(!fresh.length){
      console.error('RankLanka cron: no fresh YouTube API measurements');
      return Response.json({count:0,status,collection,
        history:{state:'no_data',count:0},catalog:{state:'no_data',count:0}},
      {status:503,headers:{'Cache-Control':'no-store'}});
    }

    const [history,catalog]=await Promise.all([
      saveDailySnapshots(fresh),
      saveCreatorCatalog(fresh)
    ]);
    const success=history.state==='saved'&&catalog.state==='saved';
    if(!success){
      console.error('RankLanka cron persistence failure:',
        {history:history.state,catalog:catalog.state});
    }
    return Response.json({
      count:fresh.length,
      cachedFallbackExcluded:collection.cachedFallbackExcluded,
      collection,status,history,catalog
    },{
      status:success?200:503,
      headers:{'Cache-Control':'no-store'}
    });
  }catch(error){
    // Avoid logging tokens or request URLs.
    console.error('RankLanka scheduled YouTube refresh failed:',
      error instanceof Error?error.name:'unknown');
    return Response.json({status:'YouTube refresh failed',
      history:{state:'error',count:0},catalog:{state:'error',count:0}},
    {status:503,headers:{'Cache-Control':'no-store'}});
  }
}
