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
 const body={kind,name:'Test',email:'test@example.org',topic:kind==='appearances'?'StreetPinions':'https://example.org',message:'Sample'};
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
for(const path of readdirSync('public',{recursive:true}).filter(x=>x.endsWith('index.html'))){
  const html=await (await get(path)).text();
  assert.match(html,/rel="icon"[^>]+href="\/genius-v5.svg"/);
  assert.match(html,/rel="apple-touch-icon"[^>]+href="\/genius-v5-180.png"/);
  assert.match(html,/href="\/favicon.ico"/);
}
assert.equal(await (await get('genius-v5.svg')).text(),icon);
assert.match((await get('genius-v5.svg')).headers.get('content-type'),/image\/svg/);
for(const size of [16,32,48,180,192,512]){
  const r=await get('genius-v5-'+size+'.png');
  assert.equal(r.headers.get('content-type'),'image/png');
  const bytes=Buffer.from(await r.arrayBuffer());
  assert.equal(bytes.readUInt32BE(16),size);
  assert.equal(bytes.readUInt32BE(20),size);
}
console.log('Icon declarations, SVG and PNG sizes passed.');

const street=await (await get('streetpinions/')).text();
assert.match(street,/Vox pop/);
assert.match(street,/Genius TV channel has received over 4 million views/);
assert.match(await (await get('the-convo/')).text(),/sit down with experts/);
const outlines=icon.match(/<path [^>]+\/>/g);
assert.equal(outlines.length,2);
for(const shape of outlines) assert.equal(home.split(shape).length-1,3);
assert.match(home,/viewBox="0 0 240 215"/);
assert.match(home,/<h2>Our Content<\/h2>/);
assert.doesNotMatch(home,/The Genius TV<br>Collection/);
assert.match(home,/class="loop"[^>]*src="\/loop.mp4"/);
assert.match(home,/href="\/the-issues\/"><img src="\/issues.webp"/);
assert.match(home,/href="\/the-convo\/"><img src="\/convo-camera.webp"/);
assert.equal(home.split('href="/streetpinions/"><img src="/streetpinions.webp"').length - 1,2);
assert.match(home,/href="\/appearances\/"><img src="\/presenter.webp"/);
assert.match(home,/class="place"><img src="\/made-in-nigeria.webp"[^>]*><h2>Made in/);
assert.match(street,/class="work"><img src="\/streetpinions.webp"/);
console.log('Genius TV photo placements passed.');

assert.equal(home.split('href="/the-convo/"><img src="/convo-camera.webp"').length-1,2);
for(const route of ['the-convo/', 'shows/', 'about/', 'streetpinions/']){
  const page=await (await get(route)).text();
  assert.ok(page.includes('src="/convo-camera.webp"'),route);
}
assert.ok(home.includes('poster="/hero-start.webp" src="/loop.mp4"'));
