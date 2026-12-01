import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const file=new URL('../content/curated-directory.json',import.meta.url);
const directory=JSON.parse(readFileSync(file,'utf8'));
const required=[
  'tiktok','facebook','instagram','gaming','celebrities','music',
  'sports','universities','schools','companies','hotels',
  'restaurants','apps','websites'
];

assert.match(directory.updatedOn,/^\d{4}-\d{2}-\d{2}$/,'review date must be ISO YYYY-MM-DD');
assert.equal(typeof directory.editorialNote,'string','directory editorial note required');

let count=0;
for(const category of required){
  const entries=directory.categories?.[category];
  assert.ok(Array.isArray(entries)&&entries.length>=3,`Category ${category} needs at least three source entries`);
  const seenNames=new Set();
  const seenUrls=new Set();
  for(const [index,entry] of entries.entries()){
    const label=`${category} listing #${index+1}`;
    assert.equal(typeof entry.name,'string',`${label}: name must be text`);
    assert.ok(entry.name.trim().length>=2&&entry.name.length<=120,`${label}: invalid name`);
    assert.equal(typeof entry.description,'string',`${label}: description must be text`);
    assert.ok(entry.description.trim().length>=10&&entry.description.length<=1000,`${label}: invalid description`);
    for(const field of ['url','sourceUrl']){
      assert.equal(typeof entry[field],'string',`${label}: ${field} must be text`);
      const address=new URL(entry[field]);
      assert.equal(address.protocol,'https:',`${label}: ${field} must use HTTPS`);
      assert.ok(address.hostname.includes('.')&&!address.username&&!address.password,`${label}: invalid ${field}`);
    }
    if(category==='tiktok'||category==='facebook'){
      const acceptedTopics=['News & media','Tourism','Education','Government','Creators & entertainment','Business & brands'];
      assert.ok(acceptedTopics.includes(entry.topic),`${label}: social directory topic must be source-reviewed`);
      const expectedHost=category==='tiktok'?'tiktok.com':'facebook.com';
      const host=new URL(entry.url).hostname.toLowerCase();
      assert.ok(host===expectedHost||host==='www.'+expectedHost,`${label}: link must be on ${expectedHost}`);
      assert.ok(entry.sourceUrl!==entry.url,`${label}: editorial social link needs an independent cross-check location`);
    }
    if(category==='tiktok'||category==='facebook'){
      const sourceHost=new URL(entry.sourceUrl).hostname.toLowerCase();
      assert.ok(!sourceHost.endsWith('tiktok.com')&&!sourceHost.endsWith('facebook.com'),
        `${label}: cross-check must be an independently published reference, not another social profile URL`);
      assert.ok(!/guaranteed|most followed|number one|#1 followers/i.test(entry.description),
        `${label}: avoid unsupported popularity claims`);
    }
    const name=entry.name.trim().toLocaleLowerCase();
    const url=entry.url.toLocaleLowerCase().replace(/\/$/,'');
    assert.ok(!seenNames.has(name),`${label}: duplicate name`);
    assert.ok(!seenUrls.has(url),`${label}: duplicate URL`);
    seenNames.add(name);
    seenUrls.add(url);
    count++;
  }
}

console.log(`Validated ${count} sourced listings across ${required.length} Sri Lankan directories.`);
