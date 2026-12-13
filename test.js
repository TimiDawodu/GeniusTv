import {DatabaseSync} from 'node:sqlite';
import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import app from './dist/server/index.js';
const db=new DatabaseSync(':memory:');
db.exec(readFileSync('drizzle/0001_requests.sql','utf8'));
const DB={prepare:q=>({bind:(...args)=>({run:()=>db.prepare(q).run(...args)})})};
const get=(path,opts)=>app.fetch(new Request('https://example.org/'+path,opts),{DB});
for(const name of readdirSync('public',{recursive:true})){
 if(!name.includes('.'))continue;
 const res=await get(name.replace('index.html',''));
 assert.equal(res.status,200);
 assert.deepEqual(Buffer.from(await res.arrayBuffer()),readFileSync('public/'+name));
}
assert.equal((await get('loop.mp4',{headers:{Range:'bytes=0-499'}})).status,206);
for(const kind of ['advertise','contact','take-down','appearances']){
 const body={kind,name:'Test',email:'test@example.org',topic:kind==='appearances'?'The Issues':'https://example.org',message:'Sample'};
 const post=()=>get('requests',{body:JSON.stringify(body),method:'POST',headers:{'Content-Type':'application/json'}});
 assert.equal((await post()).status,201);
 body.email='';
 assert.equal((await post()).status,400);
}
assert.equal(db.prepare('SELECT count(*) as total FROM requests').get().total,4);
console.log('Assets, media ranges and 4 request types passed');
const work=await (await get('work/')).text();
assert.equal(work.match(/href="https:\/\/tally.so\/r\//g).length,6);
assert.match(await (await get('the-issues/')).text(),/player.vimeo.com\/video\/1255008674/);
const home=await (await get('')).text();
assert.equal(home.match(/data-letters="GEN"/g).length,3);
assert.equal(home.match(/data-letters="IUS"/g).length,3);
assert.match(home,/<button class="play" aria-label="Watch The Issues"><span aria-hidden="true"><svg/);
assert.doesNotMatch(home,/▶/);
assert.match(home,/Nigerian TV, out of the ordinary\./);
assert.doesNotMatch(home,/ready for Nigerian TV/i);
assert.equal((await get('crossten-bold.woff')).status,200);
const icon=await (await get('mark.svg')).text();
assert.match(icon,/data-letters="GEN".*data-letters="IUS"/);
assert.match(home,/Nigerian people, places, lifestyle, politics, culture, entertainment, and more/);
console.log('Work, episode, logo and homepage copy passed.');
