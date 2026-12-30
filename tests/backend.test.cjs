process.chdir(require('path').join(__dirname,'..'));
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),crypto=require('crypto');
const props=new Map();const key='test-only-'.repeat(6);
class Sheet {
 constructor(name,headers=[]){this.name=name;this.rows=[headers];this.max=1000;this.charts=[];this.merged=new Set()}
 getLastRow(){let i=this.rows.length;while(i>0&&(!this.rows[i-1]||this.rows[i-1].every(v=>v===''||v===undefined)))i--;return i}
 getMaxRows(){return this.max}
 insertRowsAfter(_,n){this.max+=n}
 getCharts(){return this.charts}
 newChart(){const spec={};return {setChartType(x){spec.type=x;return this},addRange(x){spec.range=x.address;return this},setNumHeaders(x){spec.headers=x;return this},setPosition(...x){spec.position=x;return this},setOption(k,v){spec[k]=v;return this},build(){spec.getContainerInfo=()=>({getAnchorRow:()=>spec.position[0],getAnchorColumn:()=>spec.position[1]});return spec}}}
 insertChart(c){this.charts.push(c)}
 removeChart(c){this.charts=this.charts.filter(x=>x!==c)}
 getRange(r,c,h=1,w=1){
  const sheet=this,address=typeof r==='string'?r:null;
  if(address){const col=s=>[...s].reduce((n,x)=>n*26+x.charCodeAt(0)-64,0);const [a,b=a]=address.split(':');const m=/^([A-Z]+)([0-9]*)$/.exec(a),n=/^([A-Z]+)([0-9]*)$/.exec(b);c=col(m[1]);r=Number(m[2]||1);h=Number(n[2]||this.max)-r+1;w=col(n[1])-c+1}
  const range={address,isPartOfMerge(){return sheet.merged.has(address)},merge(){sheet.merged.add(address);return this},getValues(){return Array.from({length:h},(_,i)=>Array.from({length:w},(_,j)=>sheet.rows[r-1+i]?.[c-1+j]??''))},getValue(){return this.getValues()[0][0]},setValue(value){sheet.rows[r-1]??=[];sheet.rows[r-1][c-1]=value;return this},setValues(vals){assert.equal(vals.length,h);vals.forEach((row,i)=>{assert.equal(row.length,w);row.forEach((v,j)=>{sheet.rows[r-1+i]??=[];sheet.rows[r-1+i][c-1+j]=typeof v==='string'&&v.startsWith("'")?v.slice(1):v})});return this},setFormula(x){return this.setValue(x)},setFormulas(x){return this.setValues(x)},clearContent(){for(let i=0;i<h;i++){sheet.rows[r-1+i]??=[];for(let j=0;j<w;j++)sheet.rows[r-1+i][c-1+j]=''}return this}};
  for(const name of ['setNumberFormat','setBackground','setFontColor','setFontWeight','setWrap','setFontFamily','setFontSize','setFontStyle','setVerticalAlignment','setBorder','setBackgrounds'])range[name]=()=>range;
  return range;
 }
}
for(const name of ['setHiddenGridlines','setTabColor','setColumnWidth','setFrozenRows','setRowHeight','setRowHeights','hideColumns'])Sheet.prototype[name]=function(){return this};
const sheets={};const book={getSheetByName:n=>sheets[n],insertSheet:n=>sheets[n]=new Sheet(n),getId:()=>'fake',setSpreadsheetTimeZone(){},setSpreadsheetLocale(){},setActiveSheet(){},moveActiveSheet(){}};
class FixedDate extends Date{constructor(...args){super(...(args.length?args:['2026-12-30T12:00:00Z']))}static now(){return Date.parse('2026-12-30T12:00:00Z')}}
const ct={console,Date:FixedDate,PropertiesService:{getScriptProperties:()=>({getProperty:k=>props.get(k),setProperty:(k,v)=>props.set(k,v)})},Logger:{log(){}},Charts:{ChartType:{COLUMN:'column'}},SpreadsheetApp:{openById:id=>{assert.equal(id,'fake');return book},getActiveSpreadsheet:()=>book,BorderStyle:{SOLID:'solid'},flush(){}},Utilities:{getUuid:()=>crypto.randomUUID(),formatDate:(date,tz)=>{const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date).map(p=>[p.type,p.value]));return parts.year+'-'+parts.month+'-'+parts.day},computeDigest:(algo,s)=>Array.from(crypto.createHash('sha256').update(s).digest()),DigestAlgorithm:{SHA_256:'sha256'}},ContentService:{createTextOutput:s=>({setMimeType(){return {text:s}}}),MimeType:{JSON:'json'}},LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})}};
vm.createContext(ct);vm.runInContext(fs.readFileSync('Google_Apps_Script.gs','utf8'),ct);const run=x=>vm.runInContext(x,ct);const tabs=JSON.parse(run('JSON.stringify(SFL_TABS)'));for(const t of Object.values(tabs))sheets[t.name]=new Sheet(t.name,t.headers);props.set('SFL_ACCESS_KEY',key);props.set('SFL_SPREADSHEET_ID','fake');
run('setupStrongForLife()');
const dashboard=sheets.Dashboard;
assert.equal(dashboard.getRange('B2').getValue(),"Strong for Life");
assert.equal(dashboard.getRange('B3').getValue(),"Birgits Trainingsfortschritt");
assert.equal(dashboard.getRange('I1').getValue(),0);assert.equal(dashboard.getRange('I2').getValue(),5);
assert.match(dashboard.getRange('B6').getValue(),/COUNTIFS.*TODAY/);
assert.equal(dashboard.getRange('C18').getValue(),'');
assert.equal(dashboard.charts.length,0);
assert.equal(dashboard.getRange('C27').getValue(),'');
assert.equal(dashboard.getRange('G27').getValue(),0);
dashboard.getRange('B2').setValue("Strong for Life – Birgit's");dashboard.getRange('B3').setValue('Dashboard');
run('setupStrongForLife()');assert.equal(dashboard.getRange('B2').getValue(),'Strong for Life');assert.equal(dashboard.getRange('B3').getValue(),'Birgits Trainingsfortschritt');assert.equal(dashboard.charts.length,0);assert.equal(props.get('SFL_ACCESS_KEY'),key);
const call=(data)=>{ct.data={postData:{contents:JSON.stringify(data)}};return JSON.parse(run('doPost(data)').text)};
assert.equal(JSON.parse(run('doGet()').text).error,'POST required');
assert.equal(call({key:'bad'}).error,'Unauthorized');
const log={id:'s1',sessionId:'session1',date:'2026-12-23T12:00:00.000Z',exerciseId:'row',exerciseName:'Rudern im Stehen',set:1,weight:7.5,reps:10,mode:'block',duration:600};
let response=call({action:'sync',key,base:null,config:null,logs:[log]});
assert.equal(response.ok,true);assert.equal(response.logs.length,1);assert.equal(response.accepted[0],'s1');assert.equal(response.config.exercises.length,5);assert.match(response.config.exercises[0].setup,/NOHRD 6-0/);assert.match(response.config.exercises[0].video,/#page=52$/);assert.match(response.config.exercises[1].video,/1eu-x_DpoVI$/);
response=call({action:'sync',key,base:response.revision,config:null,logs:[log]});assert.equal(response.logs.length,1);assert.equal(sheets['Trainingshistorie'].getLastRow(),2);
assert.equal(dashboard.getRange('I1').getValue(),1);
assert.equal(dashboard.getRange('B11').getValue(),run('daySerial_("2026-12-21T12:00:00Z")'));
assert.equal(dashboard.getRange('C11').getValue(),1);assert.equal(dashboard.getRange('C12').getValue(),0);assert.equal(dashboard.getRange('C13').getValue(),'');
assert.equal(dashboard.charts.length,1);assert.equal(dashboard.charts[0].range,'B10:C12');
assert.deepEqual(Array.from(dashboard.charts[0].vAxis.ticks),[0,1,2]);

assert.deepEqual(dashboard.getRange('C29:G29').getValues()[0],[7.5,7.5,7.5,'=IF(COUNT(C29:D29)<2;"";D29-C29)',1]);
assert.equal(call({action:'sync',key,base:response.revision,config:null,logs:[{...log,weight:8}]}).error,'Conflicting set ID');
const next={...response.config,settings:{...response.config.settings,weekGoal:3}};
let change=call({action:'sync',key,base:'stale',config:next,logs:[]});assert.equal(change.conflict,true);assert.equal(change.config.settings.weekGoal,2);
change=call({action:'sync',key,base:response.revision,config:next,logs:[]});assert.equal(change.conflict,false);assert.equal(change.config.settings.weekGoal,3);assert.notEqual(change.revision,response.revision);
sheets['Einstellungen'].rows.find(r=>r[0]==='weekGoal')[1]=4;
response=call({action:'sync',key,base:change.revision,config:next,logs:[]});assert.equal(response.conflict,true);assert.equal(response.config.settings.weekGoal,4);
// Multiple sets per training, zero block weight, bodyweight, DST and local midnight.
ct.sample=[{...log,id:'a',sessionId:'a',date:'2026-03-29T22:15:00Z',weight:0},{...log,id:'b',sessionId:'a',date:'2026-03-29T22:15:00Z',weight:2.5,set:2},{...log,id:'c',sessionId:'b',date:'2026-03-30T10:00:00Z',weight:5},{...log,id:'d',sessionId:'c',date:'2026-03-31T10:00:00Z',weight:0,mode:'body'},{...log,id:'e',sessionId:'d',date:'2026-04-01T10:00:00Z',weight:0,exerciseId:'squat'}];
const summary=JSON.parse(run('JSON.stringify(dashboardData_(SFL_DEFAULT,sample))'));
assert.equal(summary.sessionRows.length,4);assert.equal(summary.sessionRows[0][0],summary.sessionRows[1][0]);assert.equal(summary.sessionRows[0][2],2);
assert.deepEqual(summary.exerciseRows[2],['Rudern im Stehen',2.5,5,5,'',3]);
assert.deepEqual(summary.exerciseRows[0],['Kniebeuge (Cable Squat)',0,0,0,'',1]);
assert.equal(summary.exerciseRows[1][1],'');
run('refreshDashboard_(SpreadsheetApp.openById("fake"),SFL_DEFAULT,sample)');
assert.equal(dashboard.getRange('I1').getValue(),4);
// Existing v1 chart and dates migrate without touching raw sheet data.
const currentA={...log,id:'monday',sessionId:'monday',date:'2026-12-28T09:00:00.000Z'},currentB={...log,id:'wednesday',sessionId:'wednesday',date:'2026-12-30T09:00:00.000Z'};
ct.current=[currentA,{...currentA,id:'monday2',set:2},currentB,{...currentB,id:'wednesday2',set:2}];
dashboard.getRange('I4').clearContent();
dashboard.getRange('B18').setValue('legacy week');dashboard.getRange('C18').setValue(2);
run('refreshDashboard_(SpreadsheetApp.openById("fake"),SFL_DEFAULT,current)');
assert.equal(dashboard.getRange('B11').getValue(),run('daySerial_("2026-12-28T12:00:00Z")'));
assert.equal(dashboard.getRange('C11').getValue(),2);
assert.equal(dashboard.getRange('B12').getValue(),'');assert.equal(dashboard.getRange('B18').getValue(),'');
assert.equal(dashboard.getRange('B21').getValue(),'28.12.2026 · 30.12.2026');
assert.equal(dashboard.charts.length,1);assert.equal(dashboard.charts[0].range,'B10:C11');
const chart=dashboard.charts[0];run('refreshDashboard_(SpreadsheetApp.openById("fake"),SFL_DEFAULT,current)');assert.equal(dashboard.charts[0],chart);
const later=JSON.parse(run('JSON.stringify(weeklyDashboardData_(dashboardData_(SFL_DEFAULT,current).sessionRows,daySerial_("2027-01-13T12:00:00Z")))'));
assert.deepEqual(later.rows.map(r=>r[1]),[2,0,0]);assert.equal(later.currentDays.length,0);
const beforeRaw=JSON.stringify(sheets['Trainingshistorie'].rows);
run('refreshDashboard_(SpreadsheetApp.openById("fake"),SFL_DEFAULT,[])');
assert.equal(JSON.stringify(sheets['Trainingshistorie'].rows),beforeRaw);
assert.equal(dashboard.charts.length,0);

assert.equal(dashboard.getRange('I1').getValue(),0);assert.equal(dashboard.getRange('K5').getValue(),'');assert.equal(dashboard.getRange('C29').getValue(),'');
const oldChartFunction=dashboard.getCharts;dashboard.getCharts=()=>{throw Error('test dashboard failure')};
const quietConsole=ct.console;ct.console={...console,error:()=>{}};
const postWarning=call({action:'sync',key,base:response.revision,config:null,logs:[currentA]});
assert.equal(postWarning.ok,true);assert.equal(postWarning.dashboardWarning,true);assert.ok(postWarning.accepted.includes(currentA.id));
assert.ok(postWarning.logs.some(l=>l.id===currentA.id));
dashboard.getCharts=oldChartFunction;ct.console=quietConsole;
const retry=call({action:'sync',key,base:response.revision,config:null,logs:[currentA]});
assert.equal(retry.ok,true);assert.equal(retry.dashboardWarning,false);assert.equal(retry.logs.filter(l=>l.id===currentA.id).length,1);
console.log('PASS dashboard setup/refresh: sessions counted once, Berlin dates, first/latest/best block weights, missing and zero, no duplicate chart.');
console.log('PASS Apps Script simulated: authorized POST, unauthorized request/GET rejection, reading, append, idempotency, duplicate ID conflict, optimistic config conflict, direct sheet edit detection.');
