process.chdir(require('path').join(__dirname,'..'));
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),crypto=require('crypto');
const store=new Map(),elements=new Map();let confirms=true,request;
const mockElement=(id)=>({id,innerHTML:'',textContent:'',hidden:false,style:{},className:'',classList:{add(){},remove(){},toggle(){}},addEventListener(){},setAttribute(){},removeAttribute(){},showModal(){this.open=true},close(){this.open=false},querySelector(s){return {value:typeof run==='function'?String(run('currentItem().sets[0].'+(s.includes('weight')?'weight':'reps'))):'0',checkValidity:()=>true}}});
function select(s){if(!elements.has(s))elements.set(s,mockElement(s));return elements.get(s);}
const ct={console,URL,Blob,AbortSignal,crypto:crypto.webcrypto,localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},document:{querySelector:select,querySelectorAll:()=>[],addEventListener(){},createElement:()=>({click(){}})},location:{hash:'#heute',protocol:'http:'},navigator:{onLine:true},window:{addEventListener(){},scrollTo(){}},setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,confirm:()=>confirms,fetch:async(url,opts)=>{request={url,opts};return {ok:true,json:async()=>response}}};
vm.createContext(ct);vm.runInContext(fs.readFileSync('app.js','utf8'),ct);
const run=x=>vm.runInContext(x,ct),get=x=>JSON.parse(run('JSON.stringify('+x+')'));
assert.match(select('#app').innerHTML,/Dein Krafttraining/);
assert.equal(run('validConfig(DEFAULT_CONFIG)'),true);
run('start(true)');assert.equal(run('state.draft.items.length'),5);
for(let i=0;i<5;i++){run('state.draft.index='+i+';currentItem().sets[0].reps=10;currentItem().sets[0].weight='+(i?5:0)+';setComplete(0)');}
assert.equal(run('totalDone()'),5);run('saveTraining()');
assert.equal(run('state.logs.length'),5);assert.equal(run('sessionGroups().length'),1);assert.equal(run('state.pending.length'),5);assert.equal(run('weekCount()'),1);
run('start(false);state.draft.index=2;currentItem().sets[0].weight=7.5;currentItem().sets[0].reps=11;setComplete(0);save()');
assert.equal(run('currentItem().sets[1].weight'),7.5);assert.equal(run('currentItem().sets[1].reps'),11);
let saved=JSON.parse(store.get('sfl-data-v1'));assert.equal(saved.draft.items[2].sets[0].done,true);
run('saveTraining()');assert.equal(run('state.logs.length'),6);
assert.equal(run('sessionGroups().length'),2);
run('renderProgress()');assert.match(select('#app').innerHTML,/Trainingshistorie/);
run('move("row",-1)');assert.equal(run('state.config.plan[1].exerciseId'),'row');
let response={ok:true,config:get('state.config'),revision:'revision1',logs:get('state.logs'),accepted:get('state.pending'),conflict:false};
run('conn={url:"https://script.google.com/macros/s/TEST/exec",key:"test-token-only-not-real-123456"};state.dirty=false;');
(async()=>{
 await run('sync()');assert.equal(run('state.pending.length'),0);assert.equal(run('state.revision'),'revision1');assert.equal(run('state.logs.length'),6);
 assert.equal(request.opts.method,'POST');assert.equal(request.opts.credentials,'omit');assert.ok(request.url.endsWith('/exec'));assert.equal(JSON.parse(request.opts.body).key,'test-token-only-not-real-123456');
 run('state.config.settings.weekGoal=3;state.dirty=true;save()');response={...response,config:{...response.config,settings:{...response.config.settings,weekGoal:4}},revision:'revision2',conflict:true,accepted:[]};
 await run('sync()');assert.equal(run('state.config.settings.weekGoal'),3);assert.equal(run('state.conflict.config.settings.weekGoal'),4);
 response={...response,conflict:false};run('chooseConfig(true)');assert.equal(run('state.config.settings.weekGoal'),4);
 console.log('PASS client logic: default plan, short training, sessions, carry-forward, saved draft, partial training, reorder, sync/ID merge and conflict.');
})().catch(e=>{console.error(e);process.exit(1)});
