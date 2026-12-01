import assert from 'node:assert/strict';
import {parseYouTubeProfile} from '../lib/youtube-profile-url.ts';

const id='UCJA-NQ4MtcRIog66wziD8fA';
const valid=[
  ['https://www.youtube.com/channel/'+id,{kind:'id',value:id}],
  ['https://youtube.com/@ranklanka',{kind:'handle',value:'@ranklanka'}],
  ['https://m.youtube.com/@RankLanka/videos',{kind:'handle',value:'@RankLanka'}],
  ['https://youtube.com/user/ExampleChannel',{kind:'username',value:'ExampleChannel'}]
];
for(const [url,expected] of valid)assert.deepEqual(parseYouTubeProfile(url),expected);
const invalid=[
  'https://www.youtube.com/watch?v=G8Q6NlluJ_M',
  'https://youtube.com/live/G8Q6NlluJ_M',
  'https://youtube.com/shorts/G8Q6NlluJ_M',
  'https://youtube.com/c/example', // legacy custom routes cannot be resolved using channels.list
  'https://youtube.com/@creator/playlists/watch',
  'https://evil.example/shorts/G8Q6NlluJ_M',
  'http://youtube.com/@creator',
  'https://evil.com@youtube.com/@creator',
  'https://youtube.com.evil.example/@creator',
  'https://youtube.com/channel/not-a-channel-id',
  'invalid'
];
for(const url of invalid)assert.equal(parseYouTubeProfile(url),null,url);
console.log('Verified YouTube channel profile parsing and rejected video/livestream links.');
