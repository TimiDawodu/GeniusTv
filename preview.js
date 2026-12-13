import {createServer} from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import app from './dist/server/index.js';
const db=new DatabaseSync(':memory:');
db.exec(readFileSync('drizzle/0001_requests.sql','utf8'));
const DB={prepare:q=>({bind:(...args)=>({run:()=>db.prepare(q).run(...args)})})};
createServer(async(req,res)=>{
 const r=await app.fetch(new Request('http://localhost'+req.url,{method:req.method,headers:req.headers,...(req.method==='POST'?{body:req,duplex:'half'}:{})}),{DB});
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()));
}).listen(Number((process.argv.includes('--port')&&process.argv[process.argv.indexOf('--port')+1])||process.env.PORT||4173),'0.0.0.0');
