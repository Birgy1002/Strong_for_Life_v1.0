process.chdir(require('path').join(__dirname,'..'));
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),crypto=require('crypto');
const store=new Map(),elements=new Map();let confirms=true,request,download,failSave=false;
const mockElement=(id)=>({id,innerHTML:'',textContent:'',hidden:false,style:{},className:'',classList:{add(){},remove(){},toggle(){}},addEventListener(){},setAttribute(){},removeAttribute(){},showModal(){this.open=true},close(){this.open=false},querySelector(s){return {value:typeof run==='function'?String(run('currentItem().sets[0].'+(s.includes('weight')?'weight':'reps'))):'0',checkValidity:()=>true}}});
function select(s){if(!elements.has(s))elements.set(s,mockElement(s));return elements.get(s);}
const ct={console,URL,Blob,AbortSignal,crypto:crypto.webcrypto,localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>{if(failSave)throw Error("disk full");store.set(k,v)},removeItem:k=>store.delete(k)},document:{querySelector:select,querySelectorAll:()=>[],addEventListener(){},body:{appendChild(){}},createElement:()=>({click(){download={href:this.href,filename:this.download}},remove(){}})},location:{hash:'#heute',protocol:'http:'},navigator:{onLine:true},window:{addEventListener(){},scrollTo(){}},setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,confirm:()=>confirms,fetch:async(url,opts)=>{request={url,opts};return {ok:true,json:async()=>response}}};
vm.createContext(ct);vm.runInContext(fs.readFileSync('app.js','utf8'),ct);
const run=x=>vm.runInContext(x,ct),get=x=>JSON.parse(run('JSON.stringify('+x+')'));
assert.match(select('#app').innerHTML,/Birgit&#39;s Krafttraining/);
assert.match(select('#app').innerHTML,/Ein Stück <span>stärker/);
assert.match(select('#app').innerHTML,/goal-ring/);
assert.match(select('#app').innerHTML,/0 von 2 Einheiten diese Woche/);
assert.match(select('#app').innerHTML,/Noch 2 Einheiten/);
assert.match(select('#app').innerHTML,/data-action="start"/);
assert.match(select('#app').innerHTML,/data-action="short"/);
assert.equal(run('VERSION'),'1.4.1');

assert.equal(run('validConfig(DEFAULT_CONFIG)'),true);
assert.equal(run('DEFAULT_EX.length'),5);
assert.match(run('DEFAULT_EX[0].setup'),/NOHRD 6-1.*Rücken zum SlimBeam/);
assert.match(run('DEFAULT_EX[0].video'),/#page=53$/);
assert.match(run('videoLink(DEFAULT_EX[0])'),/NOHRD-Originalanleitung \(PDF\)/);
assert.match(run('videoLink(DEFAULT_EX[1])'),/Übungsvideo öffnen/);
assert.match(run('DEFAULT_EX[1].video'),/1eu-x_DpoVI$/);
for(const id of ['squat','hinge','row','chest','shoulder']){
 const animation=run('exerciseAnimation(DEFAULT_EX.find(e=>e.id==="'+id+'"))');
 assert.match(animation,new RegExp('media/'+id+'\\.mp4'));
 assert.match(animation,/muted loop playsinline controls autoplay/);
 assert.equal(run('exerciseReference(DEFAULT_EX.find(e=>e.id==="'+id+'"))'),'');
 assert.match(run('exerciseReference(DEFAULT_EX.find(e=>e.id==="'+id+'"),true)'),/Externe Anleitung \(optional\)/);
 assert.ok(fs.existsSync('media/'+id+'.mp4'));assert.ok(fs.existsSync('media/'+id+'.png'));
}
assert.equal(run('exerciseAnimation({...DEFAULT_EX[0],setup:"Andere Variante"})'),'');
assert.match(run('exerciseReference({...DEFAULT_EX[0],setup:"Andere Variante"})'),/NOHRD-Originalanleitung/);
run('window.matchMedia=()=>({matches:true})');
assert.doesNotMatch(run('exerciseAnimation(DEFAULT_EX[0])'),/autoplay/);
run('delete window.matchMedia');
run('detail("squat")');assert.match(select('#dialog').innerHTML,/media\/squat\.mp4/);

run('var legacyTest=clone(DEFAULT_CONFIG);legacyTest.exercises=clone(LEGACY_EX);legacyTest.exercises[2].setup="Meine individuelle Ruderhöhe";legacyTest.settings.weekGoal=3;legacyTest.plan[0].sets=1;');
assert.equal(run('upgradeStockExercises(legacyTest)'),true);
assert.equal(run('legacyTest.exercises[0].setup'),run('DEFAULT_EX[0].setup'));
assert.equal(run('legacyTest.exercises[1].video'),run('DEFAULT_EX[1].video'));
assert.equal(run('legacyTest.exercises[2].setup'),'Meine individuelle Ruderhöhe');
assert.equal(run('legacyTest.plan[0].sets'),1);
assert.equal(run('legacyTest.settings.weekGoal'),3);
assert.equal(run('upgradeStockExercises(legacyTest)'),false);
assert.equal(run('validConfig(legacyTest)'),true);
// Simulate reopening an installed v1.0 app, including a custom exercise and a saved draft.
const previousConfig=get('DEFAULT_CONFIG');previousConfig.exercises=get('LEGACY_EX');previousConfig.exercises[2].setup='Persönliche Ruderhöhe';previousConfig.settings.weekGoal=3;
const previousLog={id:'old-log',sessionId:'old-session',exerciseId:'squat',exerciseName:'Kniebeugen',date:new Date().toISOString(),set:1,weight:0,reps:10,mode:'body',duration:120};
const previousDraft={id:'old-draft',started:Date.now(),index:0,items:[{exercise:previousConfig.exercises[0],plan:previousConfig.plan[0],sets:[{id:'old-set',weight:0,reps:8,mode:'body',done:false}]}]};
const previousState={config:previousConfig,logs:[previousLog],pending:['old-log'],draft:previousDraft,dirty:false,revision:null,lastSync:null,conflict:null};
const previousStore=new Map([['sfl-data-v1',JSON.stringify(previousState)]]);
const upgradeContext={...ct,localStorage:{getItem:k=>previousStore.get(k),setItem:(k,v)=>previousStore.set(k,v),removeItem:k=>previousStore.delete(k)}};
vm.createContext(upgradeContext);vm.runInContext(fs.readFileSync('app.js','utf8'),upgradeContext);
const reloaded=JSON.parse(previousStore.get('sfl-data-v1'));
assert.match(reloaded.config.exercises[0].setup,/NOHRD 6-1/);
assert.equal(reloaded.config.exercises[2].setup,'Persönliche Ruderhöhe');
assert.equal(reloaded.config.settings.weekGoal,3);
assert.deepEqual(reloaded.logs,previousState.logs);
assert.deepEqual(reloaded.pending,previousState.pending);
assert.deepEqual(reloaded.draft,previousDraft);
assert.equal(reloaded.dirty,true);

run('start(true)');assert.equal(run('state.draft.items.length'),5);run('renderTraining()');assert.match(select('#app').innerHTML,/media\/squat\.mp4/);assert.doesNotMatch(select('#app').innerHTML,/https:\/\/www.nohrd.com/);assert.equal(run('currentItem().sets[0].mode'),'block');
for(let i=0;i<5;i++){run('state.draft.index='+i+';currentItem().sets[0].reps=10;currentItem().sets[0].weight='+(i?5:0)+';setComplete(0)');}
assert.equal(run('totalDone()'),5);run('saveTraining()');
assert.equal(run('state.logs.length'),5);assert.equal(run('sessionGroups().length'),1);assert.equal(run('state.pending.length'),5);assert.equal(run('weekCount()'),1);run('renderHome()');assert.match(select('#app').innerHTML,/Noch 1 Einheit/);assert.match(select('#app').innerHTML,/--goal-progress:50%/);
run('start(false);state.draft.index=2;currentItem().sets[0].weight=7.5;currentItem().sets[0].reps=11;setComplete(0);save()');
assert.equal(run('currentItem().sets[1].weight'),7.5);assert.equal(run('currentItem().sets[1].reps'),11);
let saved=JSON.parse(store.get('sfl-data-v1'));assert.equal(saved.draft.items[2].sets[0].done,true);
run('saveTraining()');assert.equal(run('state.logs.length'),6);
assert.equal(run('sessionGroups().length'),2);run('renderHome()');assert.match(select('#app').innerHTML,/Geschafft!/);assert.match(select('#app').innerHTML,/--goal-progress:100%/);
run('renderProgress()');assert.match(select('#app').innerHTML,/Trainingshistorie/);
assert.match(select('#app').innerHTML,/data-action="export-csv"/);
const csv=run('historyCsv()');
assert.ok(csv.startsWith('\uFEFF"Datum";"Uhrzeit";"Einheit-ID";"Übung"'));
assert.equal(csv.trimEnd().split('\r\n').length,7);
assert.match(csv,/"7,5"/);
assert.equal(run('csvCell(" =2+2")'),"\"' =2+2\"");
assert.equal(run('csvCell('+JSON.stringify('Übung "A"; Test')+')'),'"Übung ""A""; Test"');
run('exportCsv()');assert.match(download.filename,/Strong_for_Life_Training_.*\.csv$/);
run('exportData()');assert.match(download.filename,/Strong_for_Life_Backup_.*\.json$/);
// A draft may be discarded, including completed sets, without touching saved sessions.
const beforeReset=get('state');
run('start(true);currentItem().sets[0].done=true;save();renderHome()');
assert.match(select('#app').innerHTML,/data-action="reset-draft"/);
run('askDiscard()');assert.match(select('#dialog').innerHTML,/Einheit zurücksetzen\?/);
assert.equal(run('totalDone()'),1);run('dialog.close()');assert.equal(run('totalDone()'),1);
failSave=true;run('askDiscard();discardTraining()');assert.equal(run('totalDone()'),1);
failSave=false;run('discardTraining();renderHome()');
assert.equal(run('state.draft'),null);assert.deepEqual(get('state.logs'),beforeReset.logs);
assert.match(select('#app').innerHTML,/data-action="start"/);
run('renderSettings()');assert.match(select('#app').innerHTML,/data-action="reset-history" >/);
run('askResetHistory()');assert.match(select('#dialog').innerHTML,/2 gespeicherte Einheiten werden gelöscht/);
run('dialog.close()');assert.equal(run('state.logs.length'),6);
failSave=true;run('askResetHistory();resetHistory()');assert.equal(run('state.logs.length'),6);
failSave=false;run('resetHistory();renderHome()');
assert.equal(run('state.logs.length'),0);assert.equal(run('state.pending.length'),0);
assert.equal(run('weekCount()'),0);assert.deepEqual(get('state.config'),beforeReset.config);
assert.match(select('#app').innerHTML,/0 von 2 Einheiten diese Woche/);
assert.equal(JSON.parse(store.get('sfl-data-v1')).logs.length,0);
run('renderSettings()');assert.match(select('#app').innerHTML,/data-action="reset-history" disabled/);
run('state='+JSON.stringify(beforeReset)+';save()');
run('move("row",-1)');assert.equal(run('state.config.plan[1].exerciseId'),'row');
let response={ok:true,config:get('state.config'),revision:'revision1',logs:get('state.logs'),accepted:get('state.pending'),conflict:false};
run('conn={url:"https://script.google.com/macros/s/TEST/exec",key:"test-token-only-not-real-123456"};state.dirty=false;');
(async()=>{
 await run('sync()');assert.equal(run('state.pending.length'),0);assert.equal(run('state.revision'),'revision1');assert.equal(run('state.logs.length'),6);
 assert.equal(request.opts.method,'POST');assert.equal(request.opts.credentials,'omit');assert.ok(request.url.endsWith('/exec'));assert.equal(JSON.parse(request.opts.body).key,'test-token-only-not-real-123456');
 run('state.config.settings.weekGoal=3;state.dirty=true;save()');response={...response,config:{...response.config,settings:{...response.config.settings,weekGoal:4}},revision:'revision2',conflict:true,accepted:[]};
 await run('sync()');assert.equal(run('state.config.settings.weekGoal'),3);assert.equal(run('state.conflict.config.settings.weekGoal'),4);
 response={...response,conflict:false};run('chooseConfig(true)');assert.equal(run('state.config.settings.weekGoal'),4);await new Promise(setImmediate);
 // Old server defaults are upgraded without throwing away settings or history.
 const oldRemote={...response.config,exercises:get('LEGACY_EX'),settings:{...response.config.settings,weekGoal:5}};
 response={...response,config:oldRemote,revision:'old-default-revision',conflict:false};
 let upgradeSent=false;
 ct.fetch=async (url,opts)=>{
  const body=JSON.parse(opts.body);
  if(body.config){upgradeSent=true;response={...response,config:body.config,revision:'updated-default-revision'};}
  return {ok:true,json:async()=>response};
 };
 run('state.dirty=false');await run('sync()');await new Promise(setImmediate);
 assert.equal(upgradeSent,true);
 assert.equal(run('state.config.exercises[0].setup'),run('DEFAULT_EX[0].setup'));
 assert.equal(run('state.config.settings.weekGoal'),5);
 assert.equal(run('state.dirty'),false);
 assert.equal(run('state.logs.length'),6);
 assert.equal(run('state.syncedOnce'),true);
 assert.equal(run('canResetHistory()'),false);
 run('conn={url:"",key:""};state.lastSync=null;state.revision=null;state.pending=state.logs.map(l=>l.id);resetHistory()');
 assert.equal(run('state.logs.length'),6);
 assert.equal(run('canResetHistory()'),false);
 console.log('PASS client logic: SlimBeam defaults, non-destructive upgrade, guide labels, training mode, sessions, saved draft, sync/ID merge and conflict.');
})().catch(e=>{console.error(e);process.exit(1)});
