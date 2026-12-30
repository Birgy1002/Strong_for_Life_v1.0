const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
process.chdir(require('path').join(__dirname,'..'));
const handlers={},bytes=new Uint8Array([0,1,2,3,4,5,6,7,8,9]);
const ctx={URL,Response,Blob,Headers,self:{location:{origin:'https://test.example'},addEventListener:(name,fn)=>handlers[name]=fn},caches:{match:async()=>new Response(bytes,{headers:{'Content-Type':'video/mp4'}})},fetch:async()=>{throw Error('offline')}};
vm.createContext(ctx);vm.runInContext(fs.readFileSync('sw.js','utf8'),ctx);
const files=JSON.parse(vm.runInContext('JSON.stringify(FILES)',ctx));
for(const id of ['squat','hinge','row','chest','shoulder']){
 for(const ext of ['mp4','png']){assert.ok(files.includes('./media/'+id+'.'+ext+'?v=1.4.4'));assert.ok(fs.existsSync('media/'+id+'.'+ext))}
}
async function request(range){
 let p;
 handlers.fetch({request:{method:'GET',url:'https://test.example/media/squat.mp4?v=1.4.4',mode:'cors',headers:new Headers(range?{Range:range}:{})},respondWith:promise=>p=promise});
 return await p;
}
(async()=>{
 for(const [range,start,end] of [['bytes=0-1',0,1],['bytes=3-',3,9],['bytes=-3',7,9],['bytes=8-20',8,9]]){
  const res=await request(range);assert.equal(res.status,206);assert.equal(res.headers.get('Content-Range'),'bytes '+start+'-'+end+'/10');assert.equal(res.headers.get('Content-Length'),String(end-start+1));assert.deepEqual([...new Uint8Array(await res.arrayBuffer())],[...bytes.slice(start,end+1)]);
 }
 for(const range of ['bytes=11-','bytes=6-2','bytes=-0','bytes=0-1,3-4']){
  const res=await request(range);assert.equal(res.status,416);assert.equal(res.headers.get('Content-Range'),'bytes */10');
 }
 const whole=await request();assert.equal(whole.status,200);assert.deepEqual([...new Uint8Array(await whole.arrayBuffer())],[...bytes]);
 console.log('PASS offline media: assets cached, full response and Safari-compatible byte ranges (206/416).');
})().catch(err=>{console.error(err);process.exit(1)});
