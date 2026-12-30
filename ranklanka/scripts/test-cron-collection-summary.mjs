import assert from 'node:assert/strict';
import {summarizeCronCollection} from '../lib/cron-collection-summary.ts';

assert.deepEqual(summarizeCronCollection(203,202,false),{
  returned:203,fresh:202,cachedFallbackExcluded:1,incomplete:false
});
assert.deepEqual(summarizeCronCollection(198,198,true),{
  returned:198,fresh:198,cachedFallbackExcluded:0,incomplete:true
});
assert.deepEqual(summarizeCronCollection(0,0,true),{
  returned:0,fresh:0,cachedFallbackExcluded:0,incomplete:true
});
assert.deepEqual(summarizeCronCollection(-1,4,false),{
  returned:0,fresh:0,cachedFallbackExcluded:0,incomplete:false
});
console.log('Cron collection summary tests passed.');
