import assert from 'node:assert/strict';
import {youtubeFetchCache} from '../lib/youtube-fetch-cache.ts';
assert.deepEqual(youtubeFetchCache(3600,true),{cache:'no-store'});
assert.deepEqual(youtubeFetchCache(3600,false),{next:{revalidate:3600}});
assert.deepEqual(youtubeFetchCache(86400),{next:{revalidate:86400}});
console.log('YouTube fetch cache policy checks passed');
