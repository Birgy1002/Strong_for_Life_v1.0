process.chdir(require('path').join(__dirname,'..'));
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),crypto=require('crypto');
const props=new Map();const key='test-only-'.repeat(6);
class Sheet {
 constructor(name,headers){this.name=name;this.rows=[headers];this.max=1000}
 getLastRow(){let i=this.rows.length;while(i>0&&(!this.rows[i-1]||this.rows[i-1].every(v=>v==='')))i--;return i}
 getMaxRows(){return this.max}
 insertRowsAfter(_,n){this.max+=n}
 getRange(r,c,h,w){const sheet=this;return {getValues(){return Array.from({length:h},(_,i)=>Array.from({length:w},(_,j)=>sheet.rows[r-1+i]?.[c-1+j]??''))},setValues(vals){vals.forEach((row,i)=>row.forEach((v,j)=>{sheet.rows[r-1+i]??=[];sheet.rows[r-1+i][c-1+j]=typeof v==='string'&&v.startsWith("'")?v.slice(1):v}));return this},clearContent(){for(let i=0;i<h;i++){sheet.rows[r-1+i]??=[];for(let j=0;j<w;j++)sheet.rows[r-1+i][c-1+j]=''}return this},setNumberFormat(){return this}}}
}
const sheets={};const book={getSheetByName:n=>sheets[n]};
const ct={console,PropertiesService:{getScriptProperties:()=>({getProperty:k=>props.get(k)})},SpreadsheetApp:{openById:id=>{assert.equal(id,'fake');return book},flush(){}},Utilities:{computeDigest:(algo,s)=>Array.from(crypto.createHash('sha256').update(s).digest()),DigestAlgorithm:{SHA_256:'sha256'}},ContentService:{createTextOutput:s=>({setMimeType(){return {text:s}}}),MimeType:{JSON:'json'}},LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})}};
vm.createContext(ct);vm.runInContext(fs.readFileSync('Google_Apps_Script.gs','utf8'),ct);const run=x=>vm.runInContext(x,ct);const tabs=JSON.parse(run('JSON.stringify(SFL_TABS)'));for(const t of Object.values(tabs))sheets[t.name]=new Sheet(t.name,t.headers);props.set('SFL_ACCESS_KEY',key);props.set('SFL_SPREADSHEET_ID','fake');
run('writeConfig_(bookTabs_(SpreadsheetApp.openById("fake")),SFL_DEFAULT)');
const call=(data)=>{ct.data={postData:{contents:JSON.stringify(data)}};return JSON.parse(run('doPost(data)').text)};
assert.equal(JSON.parse(run('doGet()').text).error,'POST required');
assert.equal(call({key:'bad'}).error,'Unauthorized');
const log={id:'s1',sessionId:'session1',date:'2026-12-23T12:00:00.000Z',exerciseId:'row',exerciseName:'Rudern im Stehen',set:1,weight:7.5,reps:10,mode:'block',duration:600};
let response=call({action:'sync',key,base:null,config:null,logs:[log]});
assert.equal(response.ok,true);assert.equal(response.logs.length,1);assert.equal(response.accepted[0],'s1');assert.equal(response.config.exercises.length,5);assert.match(response.config.exercises[0].setup,/NOHRD 6-1/);assert.match(response.config.exercises[0].video,/#page=53$/);assert.match(response.config.exercises[1].video,/1eu-x_DpoVI$/);
response=call({action:'sync',key,base:response.revision,config:null,logs:[log]});assert.equal(response.logs.length,1);assert.equal(sheets['Trainingshistorie'].getLastRow(),2);
assert.equal(call({action:'sync',key,base:response.revision,config:null,logs:[{...log,weight:8}]}).error,'Conflicting set ID');
const next={...response.config,settings:{...response.config.settings,weekGoal:3}};
let change=call({action:'sync',key,base:'stale',config:next,logs:[]});assert.equal(change.conflict,true);assert.equal(change.config.settings.weekGoal,2);
change=call({action:'sync',key,base:response.revision,config:next,logs:[]});assert.equal(change.conflict,false);assert.equal(change.config.settings.weekGoal,3);assert.notEqual(change.revision,response.revision);
sheets['Einstellungen'].rows.find(r=>r[0]==='weekGoal')[1]=4;
response=call({action:'sync',key,base:change.revision,config:next,logs:[]});assert.equal(response.conflict,true);assert.equal(response.config.settings.weekGoal,4);
console.log('PASS Apps Script simulated: authorized POST, unauthorized request/GET rejection, reading, append, idempotency, duplicate ID conflict, optimistic config conflict, direct sheet edit detection.');
