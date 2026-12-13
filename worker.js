async function submit(req,db){
  const fail=(status=400)=>new Response('Invalid request',{status});
  if(!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('sec-fetch-site')==='cross-site')return fail(415);
  const body=await req.text();
  if(body.length>12000)return fail(413);
  let data;
  try{data=JSON.parse(body)}catch{return fail()}
  const fields={};
  for(const [key,max] of Object.entries({kind:20,name:120,email:254,topic:900,message:5000})){
    const value=data?.[key]??'';
    if(typeof value!=='string'||value.length>max||(!value.trim()&&key!=='topic'))return fail();
    fields[key]=value.trim();
  }
  const {name,email,kind,topic,message}=fields;
  if(!['contact','take-down','appearances','advertise'].includes(kind)||!/^\S+@[^@\s]+\.[^@\s]+$/.test(email))return fail();
  if(kind!=='contact'&&!topic)return fail();
  if(kind==='take-down'&&!/^https?:\/\/[^\s/]+/i.test(topic))return fail();
  if(kind==='appearances'&&!['StreetPinions','Streetpinions','The Convo','The Issues'].includes(topic))return fail();
  const id=crypto.randomUUID();
  await db.prepare('INSERT INTO requests (id,kind,name,email,topic,message) VALUES (?,?,?,?,?,?)').bind(id,kind,name,email,topic,message).run();
  return Response.json({id},{status:201});
}
export default {
  async fetch(request,env){
    let path=new URL(request.url).pathname;
    if(path==='/requests'&&request.method==='POST')return submit(request,env.DB);
    if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405});
    if(path.endsWith('/'))path+='index.html';
    else if(!path.includes('.'))path+='/index.html';
    const item=assets[path];
    if(!item)return new Response('Page not found',{status:404});
    const [type,base64,size]=item;
    let start=0,end=size-1;
    const headers={'Content-Type':type,'Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff'};
    const range=/^bytes=(\d+)-(\d*)$/.exec(request.headers.get('Range')||'');
    if(range){
      start=Number(range[1]);
      if(range[2])end=Math.min(end,Number(range[2]));
      if(start>end)return new Response(null,{status:416});
      headers['Content-Range']='bytes '+start+'-'+end+'/'+size;
    }
    headers['Content-Length']=String(end-start+1);
    return new Response(request.method==='HEAD'?null:Uint8Array.from(atob(base64),c=>c.charCodeAt(0)).subarray(start,end+1),{status:range?206:200,headers});
  }
};
