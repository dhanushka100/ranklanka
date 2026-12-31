import assert from 'node:assert/strict';
import {summarizeCronCollection} from '../lib/cron-collection-summary.ts';

assert.deepEqual(summarizeCronCollection(203,203,202,false),{
  requested:203,returned:203,fresh:202,cachedFallbackExcluded:1,missingFromApi:1,incomplete:false
});
assert.deepEqual(summarizeCronCollection(203,203,203,false),{
  requested:203,returned:203,fresh:203,cachedFallbackExcluded:0,missingFromApi:0,incomplete:false
});
assert.deepEqual(summarizeCronCollection(198,198,198,true),{
  requested:198,returned:198,fresh:198,cachedFallbackExcluded:0,missingFromApi:0,incomplete:true
});
assert.deepEqual(summarizeCronCollection(0,0,0,true),{
  requested:0,returned:0,fresh:0,cachedFallbackExcluded:0,missingFromApi:0,incomplete:true
});
assert.deepEqual(summarizeCronCollection(-1,4,4,false),{
  requested:0,returned:4,fresh:0,cachedFallbackExcluded:4,missingFromApi:0,incomplete:false
});
console.log('Cron collection summary tests passed.');
