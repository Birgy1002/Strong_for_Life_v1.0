/* Strong for Life • Google Sheets adapter v1.2.2
   Install in a NEW private spreadsheet. Run setupStrongForLife once, then deploy as a web app.
   The generated key lives in script properties, not the repository. */
const SFL_DEFAULT = {
  "exercises": [
    {
      "id": "squat",
      "name": "Kniebeuge (Cable Squat)",
      "muscle": "Oberschenkel · Gesäß",
      "setup": "Variante nach NOHRD 6-0 mit tiefem Zug: Butterfly ganz unten. Blick zum SlimBeam, beide Griffe vor dem Körper, Arme lang, Füße etwa schulterbreit. Abstand so wählen, dass die Seile gespannt bleiben und du stabil stehst.",
      "notes": "Knie und Hüfte kontrolliert beugen, Gesäß nach hinten führen. Ganzer Fuß bleibt am Boden, Knie in Richtung der Zehen. Aus den Beinen gegen den Zug wieder aufrichten. Arme bleiben lang; nicht an den Griffen hochziehen. Nur so tief wie sicher und schmerzfrei möglich. Mit leichtem Widerstand beginnen.",
      "video": "https://www.nohrd.com/pub/media/pdf/slimbeam/slimbeam-trainingsbuch.pdf#page=52"
    },
    {
      "id": "hinge",
      "name": "Hüftbeuge (Romanian Deadlift)",
      "muscle": "Gesäß · hintere Oberschenkel · Rückenstrecker",
      "setup": "Butterfly ganz unten. Blick zum SlimBeam, beide Griffe vor den Oberschenkeln, hüftbreiter Stand. Abstand so wählen, dass die Seile gespannt bleiben und du stabil stehst.",
      "notes": "Knie leicht beugen und den Winkel weitgehend beibehalten. Gesäß nach hinten schieben, Oberkörper aus der Hüfte neigen, Rücken neutral und Arme lang lassen. Mit der Hüftstreckung wieder aufrichten. Weniger Kniebeugung als bei NOHRD 6-4; Video zeigt diese RDL-Variante am Kabelzug.",
      "video": "https://www.youtube.com/watch?v=1eu-x_DpoVI"
    },
    {
      "id": "row",
      "name": "Rudern im Stehen",
      "muscle": "Rücken · hintere Schultern · Bizeps",
      "setup": "NOHRD 2-0: Butterfly etwa auf Brusthöhe. Blick zum SlimBeam, beide Griffe, stabiler Schrittstand.",
      "notes": "Beide Ellbogen am Körper nach hinten führen, Schulterblätter kontrolliert zusammenführen. Langsam zurück. Rumpf bleibt ruhig, ohne Schwung.",
      "video": "https://www.nohrd.com/pub/media/pdf/slimbeam/slimbeam-trainingsbuch.pdf#page=14"
    },
    {
      "id": "chest",
      "name": "Brustdrücken",
      "muscle": "Brust · vordere Schultern · Trizeps",
      "setup": "NOHRD 1-0: Butterfly auf Brusthöhe. Rücken zum SlimBeam, beide Griffe, stabiler Schrittstand.",
      "notes": "Beide Griffe kontrolliert nach vorne drücken und langsam zur Ausgangsposition zurückführen. Schultern entspannt lassen, Rumpf stabil halten.",
      "video": "https://www.nohrd.com/pub/media/pdf/slimbeam/slimbeam-trainingsbuch.pdf#page=2"
    },
    {
      "id": "shoulder",
      "name": "Schulterdrücken",
      "muscle": "Schultern · Trizeps",
      "setup": "Schulterdrücken wie auf dem NOHRD-Übungsplakat: Butterfly etwa auf Taillenhöhe. Rücken zum SlimBeam, beide Griffe, stabiler Schrittstand. Griffe auf Schulterhöhe beginnen; Abstand so wählen, dass genügend Seillänge zum Hochdrücken bleibt.",
      "notes": "Beide Griffe über Kopf drücken und kontrolliert zurückführen. Nur im schmerzfreien Bewegungsbereich, nicht ins Hohlkreuz ausweichen.",
      "video": "https://www.nohrd.com/pub/media/pdf/slimbeam/slimbeam-trainingsbuch.pdf#page=37"
    }
  ],
  "plan": [
    {
      "exerciseId": "squat",
      "active": true,
      "sets": 2,
      "repsMin": 8,
      "repsMax": 12
    },
    {
      "exerciseId": "hinge",
      "active": true,
      "sets": 2,
      "repsMin": 8,
      "repsMax": 12
    },
    {
      "exerciseId": "row",
      "active": true,
      "sets": 2,
      "repsMin": 8,
      "repsMax": 12
    },
    {
      "exerciseId": "chest",
      "active": true,
      "sets": 2,
      "repsMin": 8,
      "repsMax": 12
    },
    {
      "exerciseId": "shoulder",
      "active": true,
      "sets": 2,
      "repsMin": 8,
      "repsMax": 12
    }
  ],
  "settings": {
    "weekGoal": 2,
    "restSeconds": 90,
    "weightStep": 2.5
  }
};
const SFL_KEY='SFL_ACCESS_KEY', SFL_BOOK='SFL_SPREADSHEET_ID';
const SFL_TABS={
  exercises:{name:'Übungen',headers:['ID','Übung','Muskelgruppen','Geräteeinstellung','Hinweise','Video-URL']},
  plan:{name:'Trainingsplan',headers:['Übungs-ID','Aktiv','Sätze','Wdh. von','Wdh. bis']},
  logs:{name:'Trainingshistorie',headers:['Satz-ID','Einheit-ID','Datum (ISO)','Übungs-ID','Übung','Satz','Blockgewicht (kg)','Wiederholungen','Modus','Einheitsdauer (Sek.)']},
  settings:{name:'Einstellungen',headers:['Schlüssel','Wert']}
};
const SFL_HEADER='#B6401D';
const SFL_DASH='Dashboard', SFL_DASH_TITLE='Strong for Life', SFL_DASH_SUBTITLE='Birgits Trainingsfortschritt';
const SFL_DASH_LEGACY_TITLE="Strong for Life – Birgit's";
function setupStrongForLife(){
 const active=SpreadsheetApp.getActiveSpreadsheet();if(!active)throw Error('Bitte aus einem neuen Google Sheet öffnen.');
 const props=PropertiesService.getScriptProperties(),previous=props.getProperty(SFL_BOOK);
 if(previous&&previous!==active.getId())throw Error('Dieses Script wurde bereits mit einem anderen Sheet verbunden.');
 props.setProperty(SFL_BOOK,active.getId());
 active.setSpreadsheetTimeZone('Europe/Berlin');
 active.setSpreadsheetLocale('de_DE');
 for(const k of Object.keys(SFL_TABS)){const t=SFL_TABS[k];let s=active.getSheetByName(t.name);if(!s)s=active.insertSheet(t.name);const h=s.getRange(1,1,1,t.headers.length).getValues()[0];if(h.some(Boolean)&&h.some((x,i)=>x!==t.headers[i]))throw Error('Unerwartete Spalten in '+t.name+' – bitte ein neues Sheet verwenden.');s.getRange(1,1,1,t.headers.length).setValues([t.headers]).setBackground(SFL_HEADER).setFontColor('white').setFontWeight('bold').setWrap(true);s.setFrozenRows(1);s.setHiddenGridlines(true);s.setRowHeight(1,40);s.setTabColor(SFL_HEADER);for(let i=1;i<=t.headers.length;i++)s.setColumnWidth(i,[1,2].includes(i)?174:145);}
 const tabs=bookTabs_(active);
 tabs.exercises.setColumnWidth(2,240);tabs.exercises.setColumnWidth(3,240);tabs.exercises.setColumnWidth(4,365);tabs.exercises.setColumnWidth(5,395);tabs.exercises.setColumnWidth(6,310);tabs.exercises.getRange('B2:F').setWrap(true);
 tabs.logs.setColumnWidth(3,190);tabs.logs.setColumnWidth(5,230);
 tabs.exercises.getRange('A2:A').setNumberFormat('@');tabs.plan.getRange('A2:A').setNumberFormat('@');tabs.logs.getRange('A2:E').setNumberFormat('@');tabs.logs.getRange('G2:G').setNumberFormat('0.00');
 // Defaults only for a completely fresh configuration. Existing plans are not reset.
 if([tabs.exercises,tabs.plan,tabs.settings].every(s=>s.getLastRow()<2))writeConfig_(tabs,SFL_DEFAULT);
 else readConfig_(tabs); // validate headers/config without deleting
 refreshDashboard_(active,readConfig_(tabs),readLogs_(tabs));
 // The visible overview comes first, its source history second.
 active.setActiveSheet(tabs.logs);active.moveActiveSheet(1);
 active.setActiveSheet(active.getSheetByName(SFL_DASH));active.moveActiveSheet(1);
 let key=props.getProperty(SFL_KEY);
 if(!key){key=Utilities.getUuid().replace(/-/g,'')+Utilities.getUuid().replace(/-/g,'');props.setProperty(SFL_KEY,key);Logger.log('NEUER PRIVATER SCHLÜSSEL: '+key);}
 else Logger.log('Vorhandener Schlüssel bleibt bestehen. Siehe Projekteinstellungen → Skripteigenschaften → '+SFL_KEY+'.');
 Logger.log('Fertig. Bitte das Script als Web-App bereitstellen.');
}
// Dashboard: raw logs remain the source of truth. No training data are overwritten.
// Date serials are calculated from the Berlin calendar so Sunday/Monday and DST match the app.
function daySerial_(iso){const parts=Utilities.formatDate(new Date(iso),'Europe/Berlin','yyyy-MM-dd').split('-').map(Number);return Date.UTC(parts[0],parts[1]-1,parts[2])/86400000+25569;}
// Spreadsheet serial 25569 is 1970-01-01 (Thursday).
function mondaySerial_(serial){return serial-(((serial-25569+3)%7+7)%7);}
function weeklyDashboardData_(sessionRows,today=daySerial_(new Date())){
 const current=mondaySerial_(today);
 const days=sessionRows.map(r=>r[0]).filter(day=>day<current+7);
 const rows=[];
 if(days.length){
  const first=Math.max(mondaySerial_(Math.min(...days)),current-49);
  for(let week=first;week<=current;week+=7)rows.push([week,days.filter(day=>day>=week&&day<week+7).length]);
 }
 const currentDays=[...new Set(days.filter(day=>day>=current))].sort((a,b)=>a-b);
 return {rows,currentDays};
}
function dateLabel_(serial){const d=new Date((serial-25569)*86400000);return [d.getUTCDate(),d.getUTCMonth()+1].map(n=>String(n).padStart(2,'0')).join('.')+'.'+d.getUTCFullYear();}
function dashboardData_(config,logs){
 const sessions=new Map(),exercises=new Map(config.exercises.map(e=>[e.id,{name:e.name,entries:new Map()}]));
 for(const l of logs){
  const ts=Date.parse(l.date);let session=sessions.get(l.sessionId);
  if(!session){session={id:l.sessionId,date:l.date,ts,sets:0};sessions.set(l.sessionId,session);}
  if(ts<session.ts){session.ts=ts;session.date=l.date;}session.sets++;
  if(!exercises.has(l.exerciseId))exercises.set(l.exerciseId,{name:l.exerciseName,entries:new Map()});
  const entries=exercises.get(l.exerciseId).entries;
  let entry=entries.get(l.sessionId);
  if(!entry){entry={ts,weight:null};entries.set(l.sessionId,entry);}
  entry.ts=Math.min(entry.ts,ts);
  // Only like-for-like recorded block weights; bodyweight is not a 0 kg block observation.
  if(l.mode==='block')entry.weight=entry.weight===null?l.weight:Math.max(entry.weight,l.weight);
 }
 const sessionRows=[...sessions.values()].sort((a,b)=>a.ts-b.ts||a.id.localeCompare(b.id)).map(g=>[daySerial_(g.date),g.id,g.sets]);
 const exerciseRows=[...exercises.values()].map(({name,entries})=>{
  const ordered=[...entries.entries()].sort((a,b)=>a[1].ts-b[1].ts||a[0].localeCompare(b[0]));
  const weighted=ordered.map(x=>x[1].weight).filter(x=>x!==null);
  return [safeCell_(name),weighted.length?weighted[0]:'',weighted.length?weighted[weighted.length-1]:'',weighted.length?Math.max(...weighted):'', '',entries.size];
 });
 return {sessionRows,exerciseRows};
}
function ensureDashboard_(book){
 let d=book.getSheetByName(SFL_DASH);
 if(d&&d.getRange('I3').getValue()==='sfl-dashboard-v1'){
  if(d.getRange('B2').getValue()!==SFL_DASH_TITLE)d.getRange('B2').setValue(SFL_DASH_TITLE);
  if(d.getRange('B3').getValue()!==SFL_DASH_SUBTITLE)d.getRange('B3').setValue(SFL_DASH_SUBTITLE);
  return d;
 }
 if(d&&d.getLastRow()>0&&![SFL_DASH_TITLE,SFL_DASH_LEGACY_TITLE].includes(d.getRange('B2').getValue()))throw Error('Das vorhandene Blatt Dashboard gehört nicht zu Strong for Life.');
 if(!d)d=book.insertSheet(SFL_DASH);
 d.setHiddenGridlines(true);d.setTabColor(SFL_HEADER);
 d.setColumnWidth(1,20);[244,110,110,110,116,110].forEach((w,i)=>d.setColumnWidth(i+2,w));
 d.setColumnWidth(8,20);
 d.getRange('B2:G48').setFontFamily('Arial').setFontSize(10).setFontColor('#392D24').setVerticalAlignment('middle');
 d.setRowHeight(2,34);d.setRowHeight(3,24);d.setRowHeight(4,10);
 d.getRange('B2:G2').setBorder(null,null,true,null,null,null,'#EBCB9A',SpreadsheetApp.BorderStyle.SOLID);
 d.getRange('B2').setValue(SFL_DASH_TITLE).setFontSize(14).setFontWeight('bold').setFontColor('#B6401D');
 d.getRange('B3').setValue(SFL_DASH_SUBTITLE).setFontColor('#79543C');
 // Three summary cards, current weeks, history and last session.
 for(const col of ['B','D','F']){
  const right=String.fromCharCode(col.charCodeAt(0)+1);
  d.getRange(col+'5:'+right+'7').setBackground(col==='D'?'#FFF0C1':'#FFE6CF');
  d.getRange(col+'5').setFontColor('#8A421E').setFontWeight('bold');
  d.getRange(col+'6').setFontWeight('bold').setFontColor('#392D24');
 }
 d.getRange('B5').setValue('Diese Woche');
 d.getRange('B6').setFormula('=C18').setNumberFormat('0');
 d.getRange('B7').setFormula('="Wochenziel: "&VLOOKUP("weekGoal";Einstellungen!A:B;2;FALSE)').setFontColor('#79543C');
 d.getRange('D5').setValue('Einheiten gesamt');
 d.getRange('D6').setFormula('=COUNTA(K2:K)').setNumberFormat('0');
 d.getRange('F5').setValue('Letzte Einheit');
 d.getRange('F6').setFormula('=IF(D6=0;"–";MAX(J2:J))').setNumberFormat('dd.mm.yyyy');
 d.getRange('B9:G9').setBackground('#B6401D').setFontColor('#FFFFFF').setFontWeight('bold');
 d.getRange('B9').setValue('Trainingshäufigkeit (8 Wochen)');
 d.getRange('B10:C10').setValues([['Woche ab','Einheiten']]).setBackground('#FFF0C1').setFontWeight('bold');
 d.getRange('B11:B18').setNumberFormat('dd.mm.yyyy');
 d.getRange('C11:C18').setNumberFormat('0');
 d.setRowHeights(10,12,22);
 d.getRange('B23:G23').setBackground('#B6401D').setFontColor('#FFFFFF').setFontWeight('bold');
 d.getRange('B23').setValue('Kraftentwicklung je Übung');
 d.getRange('B24:G24').merge().setValue('Höchstes Blockgewicht je Einheit (kg), nur bei Zusatzgewicht.').setFontColor('#79543C').setFontStyle('italic');
 d.getRange('B25:G25').merge().setValue('Start und zuletzt beziehen sich auf die erste bzw. letzte Einheit mit Blockgewicht.').setFontColor('#79543C').setFontStyle('italic');
 d.getRange('B26:G26').setValues([['Übung','Start (kg)','Zuletzt (kg)','Bestwert (kg)','Änderung (kg)','Einheiten']]).setBackground('#FFF0C1').setFontWeight('bold').setWrap(true);
 d.setRowHeight(26,32);
 d.getRange('J1:L1').setValues([['Tag (Berlin)','Einheit-ID','Sätze']]).setFontWeight('bold');
 d.getRange('J2:J').setNumberFormat('dd.mm.yyyy');d.getRange('K2:K').setNumberFormat('@');
 // Technical per-session rows are inspectable at the right; keep them out of the reader view.
 d.hideColumns(9,4);
 d.getRange('I3').setValue('sfl-dashboard-v1');
 return d;
}
function refreshWeeklyDashboard_(d,sessionRows){
 const {rows,currentDays}=weeklyDashboardData_(sessionRows),n=rows.length;
 // Only weeks since the first session, at most eight. Keep zero weeks after the start.
 d.getRange('B9').setValue('Trainingshäufigkeit (bis zu 8 Wochen)');
 d.getRange('B10:C10').setValues([['Woche ab (Montag)','Einheiten']]);
 // Do not tie the current-week total to a fixed row; TODAY also works between syncs.
 d.getRange('B6').setFormula('=COUNTIFS(J2:J;">="&(TODAY()-WEEKDAY(TODAY();2)+1);J2:J;"<"&(TODAY()-WEEKDAY(TODAY();2)+8))').setNumberFormat('0');
 d.getRange('B11:C18').clearContent().setBackground('#FFFFFF').setFontWeight('normal');
 if(n){
  d.getRange(11,2,n,2).setValues(rows);
  d.getRange(10+n,2,1,2).setBackground('#FFE6CF').setFontWeight('bold');
 }else d.getRange('B11').setValue('Noch keine Einheiten');
 d.getRange('B11:B18').setNumberFormat('dd.mm.yyyy');
 d.getRange('C11:C18').setNumberFormat('0');
 d.getRange('B20').setValue('Trainingstage dieser Woche').setFontWeight('bold').setFontColor('#8A421E');
 const dates=d.getRange('B21:C22');
 if(!dates.isPartOfMerge())dates.merge();
 dates.setValue(currentDays.length?currentDays.map(dateLabel_).join(' · '):'Noch keine').setWrap(true).setFontColor('#392D24').setVerticalAlignment('middle');
 // Retain unrelated user-added charts. The app chart occupies D10.
 const chart=d.getCharts().find(c=>{const p=c.getContainerInfo();return p.getAnchorRow()===10&&p.getAnchorColumn()===4;});
 const high=Math.max(2,...rows.map(r=>r[1])),step=Math.max(1,Math.ceil(high/5)),top=Math.ceil(high/step)*step;
 const signature='weeks-v2:'+n+':'+top+':'+step;
 if(d.getRange('I4').getValue()!==signature||Boolean(chart)!==Boolean(n)){
  if(chart)d.removeChart(chart);
  if(n){
   const ticks=Array.from({length:top/step+1},(_,i)=>i*step);
   d.insertChart(d.newChart().setChartType(Charts.ChartType.COLUMN).addRange(d.getRange('B10:C'+(10+n))).setNumHeaders(1).setPosition(10,4,0,0)
    .setOption('width',430).setOption('height',244).setOption('legend',{position:'none'}).setOption('colors',['#B6401D'])
    .setOption('backgroundColor','#FFF9F0').setOption('fontName','Arial').setOption('fontSize',10)
    .setOption('hAxis',{format:'dd.MM.',gridlines:{color:'transparent'},minorGridlines:{color:'transparent'}})
    .setOption('vAxis',{ticks,viewWindow:{min:0,max:top},format:'0',gridlines:{color:'#F0E7DB'}}).build());
  }
  d.getRange('I4').setValue(signature);
 }
}
function refreshDashboard_(book,config,logs){
 const d=ensureDashboard_(book),data=dashboardData_(config,logs);
 const oldSessions=Number(d.getRange('I1').getValue())||0,oldExercises=Number(d.getRange('I2').getValue())||0;
 const need=Math.max(48,data.sessionRows.length+1,data.exerciseRows.length+27,oldSessions+1,oldExercises+27);
 if(need>d.getMaxRows())d.insertRowsAfter(d.getMaxRows(),need-d.getMaxRows());
 if(data.sessionRows.length)d.getRange(2,10,data.sessionRows.length,3).setValues(data.sessionRows);
 if(oldSessions>data.sessionRows.length)d.getRange(2+data.sessionRows.length,10,oldSessions-data.sessionRows.length,3).clearContent();
 refreshWeeklyDashboard_(d,data.sessionRows);
 if(data.exerciseRows.length){
  const r=d.getRange(27,2,data.exerciseRows.length,6);r.setValues(data.exerciseRows).setFontFamily('Arial').setFontSize(10).setFontColor('#392D24').setVerticalAlignment('middle').setWrap(true);
  r.setBackgrounds(data.exerciseRows.map((_,i)=>Array(6).fill(i%2?'#FFF8EC':'#FFFFFF')));
  d.getRange(27,3,data.exerciseRows.length,4).setNumberFormat('0.00');
  d.getRange(27,7,data.exerciseRows.length,1).setNumberFormat('0');
  d.getRange(27,6,data.exerciseRows.length,1).setFormulas(data.exerciseRows.map((_,i)=>{const n=27+i;return ['=IF(COUNT(C'+n+':D'+n+')<2;"";D'+n+'-C'+n+')'];}));
  d.setRowHeights(27,data.exerciseRows.length,30);
 }
 if(oldExercises>data.exerciseRows.length)d.getRange(27+data.exerciseRows.length,2,oldExercises-data.exerciseRows.length,6).clearContent();
 d.getRange('I1:I2').setValues([[data.sessionRows.length],[data.exerciseRows.length]]);
}
function refreshStrongForLifeDashboard(){
 const book=SpreadsheetApp.getActiveSpreadsheet();if(!book)throw Error('Bitte im Strong-for-Life-Sheet ausführen.');
 const props=PropertiesService.getScriptProperties();
 if(props.getProperty(SFL_BOOK)!==book.getId())throw Error('Bitte zuerst setupStrongForLife ausführen.');
 const lock=LockService.getScriptLock();if(!lock.tryLock(20000))throw Error('Synchronisierung läuft. Bitte erneut versuchen.');
 try{const tabs=bookTabs_(book);refreshDashboard_(book,readConfig_(tabs),readLogs_(tabs));SpreadsheetApp.flush();}finally{lock.releaseLock();}
}
function onOpen(){SpreadsheetApp.getUi().createMenu('Strong for Life').addItem('Dashboard aktualisieren','refreshStrongForLifeDashboard').addToUi();}
function bookTabs_(book){const tabs={};for(const k of Object.keys(SFL_TABS)){const t=SFL_TABS[k],s=book.getSheetByName(t.name);if(!s)throw Error('Fehlendes Blatt: '+t.name);const h=s.getRange(1,1,1,t.headers.length).getValues()[0];if(h.some((v,i)=>v!==t.headers[i]))throw Error('Spaltenüberschriften geändert: '+t.name);tabs[k]=s;}return tabs;}
function getRows_(sheet,n){const last=sheet.getLastRow();if(last<2)return [];return sheet.getRange(2,1,last-1,n).getValues().filter(row=>row.some(v=>v!==''));}
function plain_(x){return String(x==null?'':x);}
function safeCell_(x){const s=plain_(x);return /^[=+\-@\t\r]/.test(s)?"'"+s:s;}
function int_(x,min,max){return typeof x==='number'&&Number.isInteger(x)&&x>=min&&x<=max;}
function num_(x,min,max){return typeof x==='number'&&Number.isFinite(x)&&x>=min&&x<=max;}
function str_(x,max){return typeof x==='string'&&x.length<=max;}
function id_(x){return typeof x==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(x);}
function url_(s){return s===''||(typeof s==='string'&&s.length<=1000&&/^https:\/\/[^\s]+$/i.test(s));}
function validConfig_(c){
 if(!c||!Array.isArray(c.exercises)||c.exercises.length>100||!Array.isArray(c.plan)||c.plan.length!==c.exercises.length||!c.settings)return false;
 const seen=new Set(),planSeen=new Set();
 if(!c.exercises.every(e=>e&&id_(e.id)&&!seen.has(e.id)&&(seen.add(e.id),true)&&str_(e.name,100)&&e.name.trim()&&str_(e.muscle,150)&&str_(e.setup,600)&&str_(e.notes,1000)&&typeof e.video==='string'&&url_(e.video)))return false;
 if(!c.plan.every(p=>p&&seen.has(p.exerciseId)&&!planSeen.has(p.exerciseId)&&(planSeen.add(p.exerciseId),true)&&typeof p.active==='boolean'&&int_(p.sets,1,6)&&int_(p.repsMin,1,100)&&int_(p.repsMax,p.repsMin,100)))return false;
 return int_(c.settings.weekGoal,1,7)&&int_(c.settings.restSeconds,15,300)&&num_(c.settings.weightStep,.25,20);
}
function validLog_(l){return l&&id_(l.id)&&id_(l.sessionId)&&id_(l.exerciseId)&&str_(l.exerciseName,100)&&typeof l.date==='string'&&Number.isFinite(Date.parse(l.date))&&int_(l.set,1,6)&&num_(l.weight,0,500)&&int_(l.reps,1,100)&&['block','body'].includes(l.mode)&&(l.mode!=='body'||l.weight===0)&&int_(l.duration,0,86400);}
function readConfig_(tabs){
 const exercises=getRows_(tabs.exercises,6).map(r=>({id:plain_(r[0]),name:plain_(r[1]),muscle:plain_(r[2]),setup:plain_(r[3]),notes:plain_(r[4]),video:plain_(r[5])}));
 const plan=getRows_(tabs.plan,5).map(r=>({exerciseId:plain_(r[0]),active:r[1]===true||String(r[1]).toLowerCase()==='true'||String(r[1]).toLowerCase()==='wahr',sets:Number(r[2]),repsMin:Number(r[3]),repsMax:Number(r[4])}));
 const settings=Object.fromEntries(getRows_(tabs.settings,2).map(r=>[plain_(r[0]),Number(r[1])]));
 const config={exercises,plan,settings:{weekGoal:settings.weekGoal,restSeconds:settings.restSeconds,weightStep:settings.weightStep}};
 if(!validConfig_(config))throw Error('Ungültiger Trainingsplan im Sheet. IDs und Felder prüfen.');
 return config;
}
function replaceRows_(sheet,rows,width){
 const old=Math.max(0,sheet.getLastRow()-1),need=rows.length+1;if(need>sheet.getMaxRows())sheet.insertRowsAfter(sheet.getMaxRows(),need-sheet.getMaxRows());
 if(rows.length)sheet.getRange(2,1,rows.length,width).setValues(rows);
 if(old>rows.length)sheet.getRange(2+rows.length,1,old-rows.length,width).clearContent();
}
function writeConfig_(tabs,c){
 if(!validConfig_(c))throw Error('Ungültiger Trainingsplan');
 replaceRows_(tabs.exercises,c.exercises.map(e=>[e.id,safeCell_(e.name),safeCell_(e.muscle),safeCell_(e.setup),safeCell_(e.notes),safeCell_(e.video)]),6);
 replaceRows_(tabs.plan,c.plan.map(p=>[p.exerciseId,p.active,p.sets,p.repsMin,p.repsMax]),5);
 replaceRows_(tabs.settings,[['weekGoal',c.settings.weekGoal],['restSeconds',c.settings.restSeconds],['weightStep',c.settings.weightStep]],2);
}
function readLogs_(tabs){
 const logs=getRows_(tabs.logs,10).map(r=>({id:plain_(r[0]),sessionId:plain_(r[1]),date:r[2] instanceof Date?r[2].toISOString():plain_(r[2]),exerciseId:plain_(r[3]),exerciseName:plain_(r[4]),set:Number(r[5]),weight:Number(r[6]),reps:Number(r[7]),mode:plain_(r[8]),duration:Number(r[9])}));
 if(!logs.every(validLog_))throw Error('Ungültiger Verlauf im Sheet.');
 if(new Set(logs.map(l=>l.id)).size!==logs.length)throw Error('Doppelte Satz-IDs im Sheet.');
 return logs;
}
function revision_(config){return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,JSON.stringify(config)).map(b=>(b&255).toString(16).padStart(2,'0')).join('');}
function safeEqual_(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length||a.length<24)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;}
function answer_(data){return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);}
function doGet(){return answer_({ok:false,error:'POST required'});}
function doPost(e){
 let p;try{const contents=e?.postData?.contents||'';if(contents.length>1500000)return answer_({ok:false,error:'Request too large'});p=JSON.parse(contents);}catch{return answer_({ok:false,error:'Invalid request'});}
 const props=PropertiesService.getScriptProperties();
 if(!p||!safeEqual_(p.key,props.getProperty(SFL_KEY)))return answer_({ok:false,error:'Unauthorized'});
 if(p.action!=='sync'||!Array.isArray(p.logs)||p.logs.length>300||!p.logs.every(validLog_)||new Set(p.logs.map(l=>l.id)).size!==p.logs.length||(p.config!==null&&!validConfig_(p.config)))return answer_({ok:false,error:'Invalid request'});
 const lock=LockService.getScriptLock();if(!lock.tryLock(20000))return answer_({ok:false,error:'Busy'});
 try {
  const book=SpreadsheetApp.openById(props.getProperty(SFL_BOOK)),tabs=bookTabs_(book);
  let config=readConfig_(tabs),revision=revision_(config),logs=readLogs_(tabs),conflict=false;
  const existing=new Map(logs.map(l=>[l.id,l]));
  // A repeated request is safe: never append the same set twice.
  function same(a,b){return ['id','sessionId','exerciseId','exerciseName','date','set','weight','reps','mode','duration'].every(k=>a[k]===b[k]);}
  if(p.logs.some(l=>existing.has(l.id)&&!same(l,existing.get(l.id))))return answer_({ok:false,error:'Conflicting set ID'});
  if(p.config!==null){if(p.base!==revision){conflict=revision_(p.config)!==revision;}else{writeConfig_(tabs,p.config);config=readConfig_(tabs);revision=revision_(config);}}
  const fresh=p.logs.filter(l=>!existing.has(l.id));
  if(fresh.length){const rows=fresh.map(l=>[l.id,l.sessionId,l.date,l.exerciseId,safeCell_(l.exerciseName),l.set,l.weight,l.reps,l.mode,l.duration]);const start=tabs.logs.getLastRow()+1;const need=start+rows.length-1;if(need>tabs.logs.getMaxRows())tabs.logs.insertRowsAfter(tabs.logs.getMaxRows(),need-tabs.logs.getMaxRows());tabs.logs.getRange(start,1,rows.length,5).setNumberFormat('@');tabs.logs.getRange(start,1,rows.length,10).setValues(rows);logs=logs.concat(fresh);}
  SpreadsheetApp.flush();
  // Dashboard errors must never turn a successfully persisted sync into a data failure.
  let dashboardWarning=false;
  try{refreshDashboard_(book,config,logs);SpreadsheetApp.flush();}catch(error){dashboardWarning=true;console.error('Strong for Life dashboard: '+error.message);}
  return answer_({ok:true,config,revision,logs,accepted:p.logs.map(l=>l.id),conflict,dashboardWarning});
 }catch(error){console.error('Strong for Life sync: '+error.message);return answer_({ok:false,error:'Server error'});}finally{lock.releaseLock();}
}
