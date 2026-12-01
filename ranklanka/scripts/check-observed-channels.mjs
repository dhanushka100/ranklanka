import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const observed=JSON.parse(readFileSync(new URL('../content/previously-observed-channel-ids.json',import.meta.url),'utf8'));
assert.match(observed.reviewedOn,/^\d{4}-\d{2}-\d{2}$/,'Include provenance review date');
assert.ok(typeof observed.reviewSource==='string'&&observed.reviewSource.length>=35,'Source provenance is required');
assert.ok(typeof observed.policy==='string'&&observed.policy.includes('snippet.country=LK'),
  'Previously observed candidates must continue requiring current LK verification');
assert.ok(Array.isArray(observed.channelIds)&&observed.channelIds.length<=100);
const unique=new Set(observed.channelIds);
assert.equal(unique.size,observed.channelIds.length,'No duplicate observed channel IDs');
for(const id of observed.channelIds)assert.match(id,/^UC[A-Za-z0-9_-]{22}$/,'Valid YouTube channel ID required');
console.log(`Validated ${observed.channelIds.length} previously observed channel hints; not an endorsement or verified ranking.`);
