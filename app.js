'use strict';
const VERSION='1.4.6', STORAGE='sfl-data-v1', AUTH='sfl-connection-v1';
const LEGACY_EX=[
 {"id":"squat","name":"Kniebeugen","muscle":"Oberschenkel · Gesäß","setup":"Zunächst ohne Zusatzgewicht; später tiefer Seilzug, Griffe vor dem Körper.","notes":"Kontrolliert beugen und aufrichten. Die belastete Variante zunächst mit geringem Widerstand ausprobieren.","video":"https://fitgirlnikki.com/2018/06/04/cable-goblet-squats-with-v-grip-attachment/"},
 {"id":"hinge","name":"Hüftbeuge (Romanian Deadlift)","muscle":"Gesäß · hintere Oberschenkel · Rückenstrecker","setup":"Tiefer Seilzug. Griffvariante und Abstand zum Gerät vor dem Training prüfen.","notes":"Erst das Hüftscharnier ohne oder mit sehr leichtem Widerstand erlernen; Rücken in neutraler Position. Video zeigt ein anderes Seilzuggerät.","video":"https://www.youtube.com/watch?v=8YSRjsClDhY"},
 {"id":"row","name":"Rudern im Stehen","muscle":"Rücken · hintere Schultern · Bizeps","setup":"Mittlere Seilzughöhe, beide Griffe, stabiler Schrittstand.","notes":"Ellbogen kontrolliert zurückführen. Rumpf bleibt ruhig. Keine ruckartige Bewegung.","video":"https://www.youtube.com/watch?v=9LIoy2M_io0"},
 {"id":"chest","name":"Brustdrücken","muscle":"Brust · vordere Schultern · Trizeps","setup":"Seilzüge auf Brusthöhe, Rücken zum Gerät, stabiler Schrittstand.","notes":"Beide Griffe kontrolliert nach vorne drücken und langsam zurückführen.","video":"https://www.youtube.com/watch?v=wvQCsEBkEZ8"},
 {"id":"shoulder","name":"Schulterdrücken","muscle":"Schultern · Trizeps","setup":"Tiefer Seilzug, Rücken zum Gerät, beide Griffe.","notes":"Über Kopf nur im schmerzfreien Bewegungsbereich drücken. Nicht ins Hohlkreuz ausweichen.","video":"https://www.fittr.com/exercise-video/cable-standing-shoulder-press-107/"}
];
const PREVIOUS_EX=[
 {"id":"squat","name":"Kniebeuge (Cable Squat)","muscle":"Oberschenkel · Gesäß","setup":"NOHRD 6-1: Butterfly ganz unten. Rücken zum SlimBeam, beide Griffe seitlich hinter der Hüfte, Füße etwa schulterbreit. Seile unter leichter Spannung.","notes":"Knie und Hüfte kontrolliert beugen, ganzer Fuß am Boden, Knie in Richtung der Zehen. Gegen den Zug wieder aufstehen. Nur so tief wie sicher und schmerzfrei möglich. Beginne mit sehr leichtem Widerstand; die Arme bleiben lang, nicht nach hinten ziehen.","video":"https://www.nohrd.com/pub/media/pdf/slimbeam/slimbeam-trainingsbuch.pdf#page=53"},
 {"id":"shoulder","name":"Schulterdrücken","muscle":"Schultern · Trizeps","setup":"NOHRD 4-1: Butterfly ganz unten. Rücken zum SlimBeam, beide Griffe, stabiler Schrittstand. Griffe auf Schulterhöhe beginnen.","notes":"Beide Griffe über Kopf drücken und kontrolliert zurückführen. Nur im schmerzfreien Bewegungsbereich, nicht ins Hohlkreuz ausweichen.","video":"https://www.nohrd.com/pub/media/pdf/slimbeam/slimbeam-trainingsbuch.pdf#page=37"}
];
const DEFAULT_EX=[
 {"id":"squat","name":"Kniebeuge (Cable Squat)","muscle":"Oberschenkel · Gesäß","setup":"Variante nach NOHRD 6-0 mit tiefem Zug: Butterfly ganz unten. Blick zum SlimBeam, beide Griffe vor dem Körper, Arme lang, Füße etwa schulterbreit. Abstand so wählen, dass die Seile gespannt bleiben und du stabil stehst.","notes":"Knie und Hüfte kontrolliert beugen, Gesäß nach hinten führen. Ganzer Fuß bleibt am Boden, Knie in Richtung der Zehen. Aus den Beinen gegen den Zug wieder aufrichten. Arme bleiben lang; nicht an den Griffen hochziehen. Nur so tief wie sicher und schmerzfrei möglich. Mit leichtem Widerstand beginnen.","video":"https://www.nohrd.com/pub/media/pdf/slimbeam/slimbeam-trainingsbuch.pdf#page=52"},
 {"id":"hinge","name":"Hüftbeuge (Romanian Deadlift)","muscle":"Gesäß · hintere Oberschenkel · Rückenstrecker","setup":"Butterfly ganz unten. Blick zum SlimBeam, beide Griffe vor den Oberschenkeln, hüftbreiter Stand. Abstand so wählen, dass die Seile gespannt bleiben und du stabil stehst.","notes":"Knie leicht beugen und den Winkel weitgehend beibehalten. Gesäß nach hinten schieben, Oberkörper aus der Hüfte neigen, Rücken neutral und Arme lang lassen. Mit der Hüftstreckung wieder aufrichten. Weniger Kniebeugung als bei NOHRD 6-4; Video zeigt diese RDL-Variante am Kabelzug.","video":"https://www.youtube.com/watch?v=1eu-x_DpoVI"},
 {"id":"row","name":"Rudern im Stehen","muscle":"Rücken · hintere Schultern · Bizeps","setup":"NOHRD 2-0: Butterfly etwa auf Brusthöhe. Blick zum SlimBeam, beide Griffe, stabiler Schrittstand.","notes":"Beide Ellbogen am Körper nach hinten führen, Schulterblätter kontrolliert zusammenführen. Langsam zurück. Rumpf bleibt ruhig, ohne Schwung.","video":"https://www.nohrd.com/pub/media/pdf/slimbeam/slimbeam-trainingsbuch.pdf#page=14"},
 {"id":"chest","name":"Brustdrücken","muscle":"Brust · vordere Schultern · Trizeps","setup":"NOHRD 1-0: Butterfly auf Brusthöhe. Rücken zum SlimBeam, beide Griffe, stabiler Schrittstand.","notes":"Beide Griffe kontrolliert nach vorne drücken und langsam zur Ausgangsposition zurückführen. Schultern entspannt lassen, Rumpf stabil halten.","video":"https://www.nohrd.com/pub/media/pdf/slimbeam/slimbeam-trainingsbuch.pdf#page=2"},
 {"id":"shoulder","name":"Schulterdrücken","muscle":"Schultern · Trizeps","setup":"Schulterdrücken wie auf dem NOHRD-Übungsplakat: Butterfly etwa auf Taillenhöhe. Rücken zum SlimBeam, beide Griffe, stabiler Schrittstand. Griffe auf Schulterhöhe beginnen; Abstand so wählen, dass genügend Seillänge zum Hochdrücken bleibt.","notes":"Beide Griffe über Kopf drücken und kontrolliert zurückführen. Nur im schmerzfreien Bewegungsbereich, nicht ins Hohlkreuz ausweichen.","video":"https://www.nohrd.com/pub/media/pdf/slimbeam/slimbeam-trainingsbuch.pdf#page=37"}
];
const DEFAULT_CONFIG={exercises:DEFAULT_EX,plan:DEFAULT_EX.map(e=>({exerciseId:e.id,active:true,sets:2,repsMin:8,repsMax:12})),settings:{weekGoal:2,restSeconds:90,weightStep:2.5}};
const clone=x=>JSON.parse(JSON.stringify(x));
// Replace only unmodified previous stock exercises; keep custom exercises, plan and logs.
function upgradeStockExercises(config){
 let changed=false;
 config.exercises=config.exercises.map(e=>{
  const before=[...LEGACY_EX,...PREVIOUS_EX].find(x=>x.id===e.id&&Object.keys(x).every(k=>e[k]===x[k])),after=DEFAULT_EX.find(x=>x.id===e.id);
  if(before&&after){changed=true;return clone(after);}
  return e;
 });
 return changed;
}
const $=sel=>document.querySelector(sel);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>globalThis.crypto?.randomUUID?.()||'sfl-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const num=(n,min,max)=>typeof n==='number'&&Number.isFinite(n)&&n>=min&&n<=max;
const int=(n,min,max)=>num(n,min,max)&&Number.isInteger(n);
const str=(x,max)=>typeof x==='string'&&x.length<=max;
const idOk=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(x);
const isoOk=x=>typeof x==='string'&&Number.isFinite(Date.parse(x));
const urlOk=s=>{if(s==='')return true;try{return new URL(s).protocol==='https:'&&s.length<=1000}catch{return false}};
const fmt=v=>v==null?'–':Number(v).toLocaleString('de-DE',{maximumFractionDigits:2});
const dateFmt=(x,options={day:'2-digit',month:'2-digit',year:'numeric'})=>new Date(x).toLocaleDateString('de-DE',options);
const clock=t=>String(Math.floor(Math.max(0,t)/60)).padStart(2,'0')+':'+String(Math.max(0,t)%60).padStart(2,'0');
function validConfig(c){
 if(!c||!Array.isArray(c.exercises)||c.exercises.length>100||!Array.isArray(c.plan)||c.plan.length!==c.exercises.length||!c.settings)return false;
 const seen=new Set(), planSeen=new Set();
 if(!c.exercises.every(e=>e&&idOk(e.id)&&!seen.has(e.id)&&(seen.add(e.id),true)&&str(e.name,100)&&e.name.trim()&&str(e.muscle,150)&&str(e.setup,600)&&str(e.notes,1000)&&typeof e.video==='string'&&urlOk(e.video)))return false;
 if(!c.plan.every(p=>p&&seen.has(p.exerciseId)&&!planSeen.has(p.exerciseId)&&(planSeen.add(p.exerciseId),true)&&typeof p.active==='boolean'&&int(p.sets,1,6)&&int(p.repsMin,1,100)&&int(p.repsMax,p.repsMin,100)))return false;
 return int(c.settings.weekGoal,1,7)&&int(c.settings.restSeconds,15,300)&&num(c.settings.weightStep,.25,20);
}
function validLog(l){return l&&idOk(l.id)&&idOk(l.sessionId)&&idOk(l.exerciseId)&&str(l.exerciseName,100)&&isoOk(l.date)&&int(l.set,1,6)&&num(l.weight,0,500)&&int(l.reps,1,100)&&['block','body'].includes(l.mode)&&(l.mode!=='body'||l.weight===0)&&int(l.duration,0,86400);}
function validDraft(d){return d&&idOk(d.id)&&num(d.started,0,Number.MAX_SAFE_INTEGER)&&int(d.index,0,Math.max(0,(d.items?.length||1)-1))&&Array.isArray(d.items)&&d.items.length>0&&d.items.length<=100&&d.items.every(item=>item&&item.exercise&&idOk(item.exercise.id)&&typeof item.exercise.name==='string'&&item.plan&&Array.isArray(item.sets)&&item.sets.length>=1&&item.sets.length<=6&&item.sets.every(s=>s&&idOk(s.id)&&num(s.weight,0,500)&&int(s.reps,1,100)&&['block','body'].includes(s.mode)&&typeof s.done==='boolean'));}
function readJSON(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}}
let raw=readJSON(STORAGE);
let state={config:clone(DEFAULT_CONFIG),logs:[],pending:[],draft:null,dirty:false,revision:null,lastSync:null,syncedOnce:false,conflict:null};
if(raw&&validConfig(raw.config)&&Array.isArray(raw.logs)&&raw.logs.every(validLog)){
 state={...state,...raw,config:raw.config,logs:raw.logs,pending:Array.isArray(raw.pending)?raw.pending.filter(idOk):[],draft:validDraft(raw.draft)?raw.draft:null,conflict:null};
}
const upgraded=upgradeStockExercises(state.config);
if(upgraded)state.dirty=true;
let conn=readJSON(AUTH)||{url:'',key:''}, busy=false, syncError=str(state.syncIssue,500)?state.syncIssue:'', toastTimer, progressExercise='';
const app=$('#app'), dialog=$('#dialog');
function save(){try{localStorage.setItem(STORAGE,JSON.stringify({...state,conflict:null}));return true;}catch{toast('Speicher voll oder gesperrt. Bitte Daten exportieren.');return false;}}
function toast(message){const t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3800);}
function activePlan(){return state.config.plan.filter(p=>p.active).map(p=>({plan:p,exercise:state.config.exercises.find(e=>e.id===p.exerciseId)})).filter(x=>x.exercise);}
function lastLog(id,mode){return state.logs.filter(l=>l.exerciseId===id&&(!mode||l.mode===mode)).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)||b.set-a.set)[0];}
function sessionGroups(logs=state.logs){const m=new Map();for(const l of logs){if(!m.has(l.sessionId))m.set(l.sessionId,[]);m.get(l.sessionId).push(l);}return [...m.values()].sort((a,b)=>Date.parse(b[0].date)-Date.parse(a[0].date));}
function weekStart(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d;}
function weekCount(){return sessionGroups().filter(s=>Date.parse(s[0].date)>=weekStart().getTime()).length;}
function endpointOk(url){try{const u=new URL(url);return u.protocol==='https:'&&u.hostname==='script.google.com'&&/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(u.pathname)&&!u.search&&!u.hash&&!u.username&&!u.password&&!u.port;}catch{return false;}}
function connected(){return endpointOk(conn.url)&&typeof conn.key==='string'&&conn.key.length>=24;}
function syncIssueMessage(message){
 syncError=message;state.syncIssue=message;
 if(message)state.lastSyncIssue={message,at:new Date().toISOString()};
}
function logSyncNotice(){
 if(!connected()||!syncError)return '';
 return '<div class="notice warn sync-notice"><strong>Synchronisierung prüfen</strong><p>'+esc(syncError)+'</p><small>'+state.pending.length+' Sätze noch ohne Bestätigung. Deine erfassten Einheiten bleiben lokal erhalten.</small><button class="btn outline small" data-action="sync" '+(busy?'disabled':'')+'>Erneut synchronisieren</button></div>';
}
function syncLabel(){const pill=$('#sync-pill');let pending=state.pending.length||state.dirty;let txt=busy?'Synchronisiere …':state.conflict?'Konflikt':!connected()?'Lokal':syncError?'Sync prüfen':!navigator.onLine?'Offline':pending?'Ausstehend':state.lastSync?'Synchronisiert':'Verbunden';pill.textContent=txt;pill.className='sync-pill '+(pending||syncError||state.conflict?'pending':state.lastSync?'ready':'');}
function currentTab(){const tab=location.hash.slice(1);return ['heute','uebungen','fortschritt','einstellungen','training'].includes(tab)?tab:'heute';}
function navigate(hash){if(location.hash==='#'+hash)render();else location.hash=hash;}
function render(){const tab=currentTab(); document.querySelectorAll('.tabs a').forEach(a=>{const active=a.dataset.tab===(tab==='training'?'heute':tab);a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});syncLabel();if(tab==='heute')renderHome();else if(tab==='uebungen')renderExercises();else if(tab==='fortschritt')renderProgress();else if(tab==='einstellungen')renderSettings();else renderTraining();}
function head(title,subtitle=''){return '<div class="heading"><h1>'+esc(title)+'</h1>'+(subtitle?'<p class="muted">'+esc(subtitle)+'</p>':'')+'</div>'}
function videoLink(e){
 if(!e.video||!urlOk(e.video))return '';
 const pdf=/\.pdf(?:[?#]|$)/i.test(e.video),isNohrd=pdf&&e.video.startsWith('https://www.nohrd.com/');
 const otherHeight=isNohrd&&(e.id==='squat'||e.id==='shoulder')&&DEFAULT_EX.some(x=>x.id===e.id&&x.setup===e.setup&&x.video===e.video);
 const label=isNohrd?'NOHRD-Originalanleitung (PDF)'+(otherHeight?' · andere Zughöhe':''):pdf?'Anleitung (PDF)':'▶ Übungsvideo öffnen';
 return '<a class="btn outline block" target="_blank" rel="noopener noreferrer" href="'+esc(e.video)+'">'+label+'</a>';
}
// Local, original animations belong to the defined stock variants only.
// Custom variants retain their own tutorial link instead of showing a potentially mismatched animation.
function stockAnimation(e){
 const stock=DEFAULT_EX.find(x=>x.id===e.id);
 return stock&&e.name===stock.name&&e.setup===stock.setup&&e.video===stock.video?stock.id:null;
}
function exerciseAnimation(e){
 const id=stockAnimation(e);if(!id)return '';
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
 return '<figure class="exercise-demo"><video class="exercise-motion" muted loop playsinline controls '+(reduced?'':'autoplay ')+'preload="metadata" poster="./media/'+id+'.png?v='+VERSION+'" width="540" height="462" aria-label="'+esc(e.name)+' – schematische Übungsanimation"><source src="./media/'+id+'.mp4?v='+VERSION+'" type="video/mp4">Dein Browser unterstützt diese Animation nicht.</video><figcaption>Eigene schematische Darstellung · ohne Ton</figcaption></figure>';
}
function exerciseReference(e,showExternal=false){
 const link=videoLink(e);if(!link)return '';
 if(!stockAnimation(e))return link;
 return showExternal?'<details class="exercise-reference"><summary>Externe Anleitung (optional)</summary>'+link+'</details>':'';
}
const RADIO_STATIONS=[
 {name:'Radio Meuh',description:'Soul, Funk, Disco und mehr',url:'https://www.radiomeuh.com/'},
 {name:'Radio Funk',description:'Funky Pearls · Funk, Soul & Boogie',url:'https://radiofunk.radio/'}
];
const musicIcon='<svg class="music-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14v-3a9 9 0 0 1 18 0v3M3 13v5a2 2 0 0 0 2 2h2v-8H5a2 2 0 0 0-2 2Zm18 0v5a2 2 0 0 1-2 2h-2v-8h2a2 2 0 0 1 2 2Z"/></svg>';
function musicButton(compact=false){return '<button type="button" class="btn outline music-button '+(compact?'small':'block')+'" data-action="music" aria-haspopup="dialog">'+musicIcon+(compact?'Musik':'Musik zum Training')+'</button>';}
// Home Screen web apps on iOS normally open outside links in an in-app
// Safari View Controller. Try the Safari-specific URL scheme only there.
function iosHomeScreen(){
 const appleMobile=/iPhone|iPad|iPod/i.test(navigator.userAgent||'')||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 return (appleMobile||navigator.standalone===true)&&(navigator.standalone===true||!!window.matchMedia?.('(display-mode: standalone)')?.matches);
}
function radioHref(station){return iosHomeScreen()?'x-safari-'+station.url:station.url;}
const STOP_SHORTCUT='shortcuts://run-shortcut?name='+encodeURIComponent('Musik stoppen');
const stopIcon='<svg class="music-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
function stopMusicButton(compact=false){
 if(!iosHomeScreen())return '';
 return '<button type="button" class="btn outline music-stop-button '+(compact?'small':'block')+'" data-action="music-stop" aria-label="Musik stoppen">'+stopIcon+(compact?'Stopp':'Musik stoppen')+'</button>';
}
function musicControls(compact=false){
 const stop=stopMusicButton(compact);
 return stop?'<div class="music-controls'+(compact?' compact-controls':'')+'">'+musicButton(compact)+stop+'</div>':musicButton(compact);
}
function stopMusic(){
 if(!iosHomeScreen())return;
 // Invoke only on a user click; iOS handles the locally configured shortcut.
 try{location.href=STOP_SHORTCUT;}catch{toast('Kurzbefehl nicht geöffnet. Musik im Kontrollzentrum anhalten.');}
}
function showMusic(){
 const ios=iosHomeScreen();
 dialog.innerHTML='<div class="dialog-inner"><div class="split"><h2>Musik zum Training</h2><button class="btn quiet small" data-action="close" aria-label="Schließen">✕</button></div><div class="radio-list">'+RADIO_STATIONS.map(s=>'<a class="radio-link" href="'+esc(radioHref(s))+'" '+(ios?'target="_self"':'target="_blank"')+' rel="noopener noreferrer" data-action="radio-open"><span><strong>'+esc(s.name)+'</strong><small>'+esc(s.description)+'</small></span><span class="radio-launch" aria-hidden="true">↗</span></a>').join('')+'</div><p class="muted radio-note">'+(ios?'In Safari Play drücken und über den App-Umschalter zu Strong for Life wechseln (nicht über den Zurück-Pfeil).':'Im neuen Browser-Tab Play drücken und zum Training zurückwechseln.')+'</p>'+(ios?'<details class="radio-fallback"><summary>Safari öffnet sich nicht?</summary><p class="muted radio-note">Link kopieren, Safari separat öffnen und in die Adresszeile einfügen.</p>'+RADIO_STATIONS.map((s,i)=>'<div class="radio-copy-row"><label for="radio-url-'+i+'">'+esc(s.name)+'</label><input id="radio-url-'+i+'" aria-label="'+esc(s.name)+' – Internetadresse" type="url" readonly value="'+esc(s.url)+'"><button type="button" class="btn outline small" data-action="radio-copy" data-i="'+i+'">Kopieren</button></div>').join('')+'<p class="muted radio-note" id="radio-copy-status" role="status"></p></details>':'')+'<p class="muted radio-note">Keine Anmeldung in der App nötig; Internetverbindung erforderlich.</p></div>';
 if(!dialog.open)dialog.showModal();
}
async function copyRadio(i){
 const s=RADIO_STATIONS[i];if(!s)return;
 const status=$('#radio-copy-status');
 try{await navigator.clipboard.writeText(s.url);status.textContent='Link kopiert. Öffne jetzt Safari.';}
 catch{const input=$('#radio-url-'+i);input.focus();input.select();input.setSelectionRange?.(0,s.url.length);status.textContent='Link ist markiert. Wähle Kopieren und öffne Safari.';}
}
function renderHome(){
 const goal=state.config.settings.weekGoal,count=weekCount(),active=activePlan(),sessions=sessionGroups(),last=sessions[0];
 const remaining=Math.max(0,goal-count),pct=Math.min(100,count/goal*100),achieved=count>=goal;
 const date=dateFmt(new Date(),{weekday:'long',day:'numeric',month:'long'});
 app.innerHTML='<header class="home-heading"><p class="home-date">'+esc(date)+'</p><h1>Ein Stück <span>stärker.</span></h1><p class="muted">Birgit&#39;s Krafttraining</p></header>'+
 '<section class="card hero"><div class="weekly-summary"><div class="weekly-copy"><p class="stat-label">Dein Wochenziel</p><h2>'+(achieved?'Geschafft!':remaining===1?'Noch 1 Einheit':'Noch '+remaining+' Einheiten')+'</h2><p class="goal-caption">'+(achieved?'Wochenziel erreicht.':count===0?'Starte deine erste Einheit dieser Woche.':'Du bist auf dem richtigen Weg.')+'</p></div><div class="goal-ring" role="img" aria-label="'+count+' von '+goal+' Einheiten diese Woche" style="--goal-progress:'+pct+'%"><div class="goal-ring-core"><strong>'+count+'<span> / '+goal+'</span></strong><small>Einheiten</small></div></div></div>'+
 '<div class="hero-actions">'+
 (state.draft?'<button class="btn primary block start-cta" data-action="resume"><span>Training fortsetzen</span><span class="cta-arrow" aria-hidden="true">→</span></button><button class="btn quiet small reset-draft" data-action="reset-draft">Einheit zurücksetzen</button>':'<button class="btn primary block start-cta" data-action="start" '+(!active.length?'disabled':'')+'><span>Training starten</span><span class="cta-arrow" aria-hidden="true">→</span></button><button class="btn outline block short-cta" data-action="short" '+(!active.length?'disabled':'')+'>Kurze Einheit · je 1 Satz</button>')+'</div></section>'+
 logSyncNotice()+musicControls()+
 '<div class="sectiontop home-section"><h2>Mein Trainingsplan</h2><button class="btn quiet small" data-action="plan">Bearbeiten</button></div>'+
 (active.length?'<div class="list home-plan">'+active.map(({exercise:e,plan:p},i)=>{const l=lastLog(e.id);return '<div class="listrow"><span class="num">'+(i+1)+'</span><div class="rowtext"><strong>'+esc(e.name)+'</strong><small>'+p.sets+' × '+p.repsMin+'–'+p.repsMax+' Wdh.'+(l?' · zuletzt '+(l.mode==='body'?'Körpergewicht':fmt(l.weight)+' kg'):'')+'</small></div><button class="btn quiet small exercise-more" data-action="detail" data-id="'+esc(e.id)+'" aria-label="'+esc(e.name)+' ansehen">›</button></div>'}).join('')+'</div>':'<div class="card empty">Noch keine aktive Übung. Erstelle deinen Trainingsplan.</div>')+
 '<section class="card compact last-training"><h2>Letztes Training</h2>'+(last?'<div class="split"><div><strong>'+dateFmt(last[0].date)+'</strong><p class="muted">'+new Set(last.map(l=>l.exerciseId)).size+' Übungen · '+last.length+' Sätze</p></div><button class="btn outline small" data-action="progress">Verlauf</button></div>':'<p class="muted">Noch kein Training erfasst.</p>')+'</section>';
}
function renderExercises(){
 app.innerHTML=head('Übungen','Dein persönlicher Trainingsplan und Übungsbibliothek.')+
 '<button class="btn primary block" data-action="add-ex">+ Übung hinzufügen</button>'+
 '<div class="list">'+state.config.plan.map((p,i)=>{const e=state.config.exercises.find(e=>e.id===p.exerciseId);return '<div class="listrow"><span class="num '+(!p.active?'inactive':'')+'">'+(i+1)+'</span><div class="rowtext"><strong>'+esc(e.name)+'</strong><small>'+esc(e.muscle||'')+'</small><small>'+(p.active?p.sets+' × '+p.repsMin+'–'+p.repsMax:'Nicht im Trainingsplan')+'</small><div class="inline-actions"><button class="btn quiet small" data-action="detail" data-id="'+esc(e.id)+'">Ansehen</button><button class="btn quiet small" data-action="edit" data-id="'+esc(e.id)+'">Bearbeiten</button></div></div><div class="reorder"><button data-action="move-up" data-id="'+esc(e.id)+'" aria-label="Nach oben" '+(i===0?'disabled':'')+'>↑</button><button data-action="move-down" data-id="'+esc(e.id)+'" aria-label="Nach unten" '+(i===state.config.plan.length-1?'disabled':'')+'>↓</button></div></div>'}).join('')+'</div>'+
 '<div class="notice">Die fünf Standardübungen haben eigene schematische Animationen. Prüfe die Ausführung am SlimBeam zunächst mit wenig Widerstand.</div>';
}
function detail(id){const e=state.config.exercises.find(x=>x.id===id);if(!e)return;dialog.innerHTML='<div class="dialog-inner"><div class="split"><h2>'+esc(e.name)+'</h2><button class="btn quiet small" data-action="close" aria-label="Schließen">✕</button></div><p class="muted">'+esc(e.muscle)+'</p>'+exerciseAnimation(e)+'<div><h3>Geräteeinstellung</h3><p>'+esc(e.setup||'Noch nicht hinterlegt.')+'</p></div><div><h3>Ausführung</h3><p>'+esc(e.notes||'Noch nicht hinterlegt.')+'</p></div>'+exerciseReference(e,true)+'<button class="btn outline block" data-action="edit" data-id="'+esc(e.id)+'">Übung bearbeiten</button></div>';if(!dialog.open)dialog.showModal();}
function editExercise(id){const e=state.config.exercises.find(x=>x.id===id)||{id:uid(),name:'',muscle:'',setup:'',notes:'',video:''};const p=state.config.plan.find(x=>x.exerciseId===e.id)||{exerciseId:e.id,active:true,sets:2,repsMin:8,repsMax:12};dialog.innerHTML='<form id="exercise-form"><div class="split"><h2>'+(id?'Übung bearbeiten':'Neue Übung')+'</h2><button type="button" class="btn quiet small" data-action="close">✕</button></div><input type="hidden" name="id" value="'+esc(e.id)+'"><label>Übung<input name="name" required maxlength="100" value="'+esc(e.name)+'"></label><label>Muskelgruppen<input name="muscle" maxlength="150" value="'+esc(e.muscle)+'"></label><label>Geräteeinstellung<textarea name="setup" maxlength="600">'+esc(e.setup)+'</textarea></label><label>Hinweise<textarea name="notes" maxlength="1000">'+esc(e.notes)+'</textarea></label><label>Anleitung oder Video (HTTPS)<input name="video" type="url" maxlength="1000" value="'+esc(e.video)+'" placeholder="https://…"></label><label class="checkline"><input type="checkbox" name="active" '+(p.active?'checked':'')+'> Im Trainingsplan aktiv</label><div class="field-grid"><label>Sätze<input name="sets" type="number" min="1" max="6" required value="'+p.sets+'"></label><label>Wiederholungen von<input name="repsMin" type="number" min="1" max="100" required value="'+p.repsMin+'"></label><label>Wiederholungen bis<input name="repsMax" type="number" min="1" max="100" required value="'+p.repsMax+'"></label></div><div id="form-error" class="muted"></div><div class="dialog-actions">'+(id?'<button type="button" class="btn danger small" data-action="remove-ex" data-id="'+esc(e.id)+'">Aus Bibliothek entfernen</button>':'')+'<button class="btn primary">Speichern</button></div></form>';if(!dialog.open)dialog.showModal();}
function configChanged(){state.dirty=true;save();render();if(connected())autoSync();}
function move(id,delta){const arr=state.config.plan,i=arr.findIndex(p=>p.exerciseId===id),j=i+delta;if(i<0||j<0||j>=arr.length)return;[arr[i],arr[j]]=[arr[j],arr[i]];configChanged();}
function start(short){const items=activePlan().map(({exercise:e,plan:p})=>{const previous=lastLog(e.id),mode=previous?.mode||'block';return {exercise:clone(e),plan:clone(p),sets:Array.from({length:short?1:p.sets},()=>({id:uid(),weight:mode==='body'?0:(previous?.weight??0),reps:Math.min(p.repsMax,Math.max(p.repsMin,previous?.reps??p.repsMin)),mode,done:false}))}});if(!items.length)return;if(state.draft){navigate('training');return;}state.draft={id:uid(),started:Date.now(),index:0,items,restUntil:0};save();navigate('training');}
function currentItem(){return state.draft?.items[state.draft.index];}
function totalDone(){return state.draft?.items.reduce((sum,item)=>sum+item.sets.filter(s=>s.done).length,0)||0;}
function renderTraining(){
 const d=state.draft;if(!d){app.innerHTML=head('Training')+'<div class="card"><p class="muted">Aktuell ist keine Einheit gestartet.</p><button class="btn primary" data-action="home">Zum Trainingsplan</button></div>';return;}
 const item=currentItem(),e=item.exercise,done=item.sets.filter(s=>s.done).length,allDone=d.items.every(i=>i.sets.every(s=>s.done));
 const setHtml=item.sets.map((s,i)=>'<div class="setbox '+(s.done?'complete':'')+'"><div class="split"><strong>Satz '+(i+1)+'</strong>'+(s.done?'<span class="pill">✓ Erfasst</span>':'<label class="checkline"><input type="checkbox" data-field="mode" data-i="'+i+'" '+(s.mode==='body'?'checked':'')+'> Körpergewicht</label>')+'</div><div class="two"><label>Gewicht am Block (kg)<div class="counter"><button type="button" data-action="adjust" data-i="'+i+'" data-field="weight" data-delta="-1" '+(s.done||s.mode==='body'?'disabled':'')+'>−</button><input type="number" inputmode="decimal" aria-label="Gewicht Satz '+(i+1)+'" step="any" min="0" max="500" data-field="weight" data-i="'+i+'" value="'+s.weight+'" '+(s.done||s.mode==='body'?'disabled':'')+'><button type="button" data-action="adjust" data-i="'+i+'" data-field="weight" data-delta="1" '+(s.done||s.mode==='body'?'disabled':'')+'>+</button></div></label><label>Wiederholungen<div class="counter"><button type="button" data-action="adjust" data-i="'+i+'" data-field="reps" data-delta="-1" '+(s.done?'disabled':'')+'>−</button><input type="number" inputmode="numeric" aria-label="Wiederholungen Satz '+(i+1)+'" min="1" max="100" step="1" data-field="reps" data-i="'+i+'" value="'+s.reps+'" '+(s.done?'disabled':'')+'><button type="button" data-action="adjust" data-i="'+i+'" data-field="reps" data-delta="1" '+(s.done?'disabled':'')+'>+</button></div></label></div><button class="btn '+(s.done?'outline':'primary')+' block" data-action="complete-set" data-i="'+i+'">'+(s.done?'Satz bearbeiten':'Satz abschließen')+'</button></div>').join('');
 const last=lastLog(e.id);
 app.innerHTML='<div class="split training-toolbar"><span class="eyebrow">Übung '+(d.index+1)+' von '+d.items.length+'</span><div class="training-actions">'+musicControls(true)+'<button class="btn quiet small" data-action="end">Einheit beenden</button></div></div><div class="exercise-steps">'+d.items.map((it,i)=>'<span class="'+(it.sets.every(s=>s.done)?'done':i===d.index?'current':'')+'"></span>').join('')+'</div>'+head(e.name,e.muscle)+
 '<section class="card compact">'+exerciseAnimation(e)+'<h3>Geräteeinstellung</h3><p>'+esc(e.setup||'Eigene Einstellung prüfen.')+'</p><small>'+esc(e.notes)+'</small>'+exerciseReference(e)+'</section>'+
 '<div class="sectiontop"><h2>'+done+' / '+item.sets.length+' Sätze</h2><span class="muted">'+item.plan.repsMin+'–'+item.plan.repsMax+' Wdh.</span></div>'+
 (last?'<div class="notice">Zuletzt: '+(last.mode==='body'?'Körpergewicht':fmt(last.weight)+' kg')+' × '+last.reps+' Wiederholungen</div>':'<div class="notice">Wähle für den Einstieg einen leichten, gut kontrollierbaren Widerstand. 0 kg bedeutet keinen eingestellten Zusatzwiderstand.</div>')+
 '<div id="rest-timer" class="timer" '+(d.restUntil>Date.now()?'':'hidden style="display:none"')+'><div class="grow"><small>Pause</small><br><strong id="rest-remaining">'+clock(Math.ceil((d.restUntil-Date.now())/1000))+'</strong></div><button class="btn outline small" data-action="skip-rest">Überspringen</button></div>'+setHtml+
 '<div class="two"><button class="btn outline" data-action="previous" '+(d.index===0?'disabled':'')+'>← Zurück</button><button class="btn '+((done===item.sets.length)?'primary':'outline')+'" data-action="next">'+(allDone?'Training speichern':d.index===d.items.length-1?'Einheit beenden':'Weiter →')+'</button></div><small>Gewichte als Anzeige des Gewichtsblocks notieren; abhängig von Übersetzung und Griffen ist der tatsächliche Zugwiderstand anders. Kein Training in Schmerz hinein.</small>';
 updateTimer();
}
function updateTimer(){const d=state.draft;if(!d)return;const t=$('#rest-timer'),v=$('#rest-remaining');if(!t||!v)return;const left=Math.max(0,Math.ceil((d.restUntil-Date.now())/1000));if(left>0){t.hidden=false;t.style.display='flex';v.textContent=clock(left);}else{t.hidden=true;t.style.display='none';}}
function adjust(i,field,delta){const s=currentItem()?.sets[i];if(!s||s.done)return;const step=field==='weight'?state.config.settings.weightStep:1;const min=field==='weight'?0:1,max=field==='weight'?500:100;if(field==='weight'&&s.mode==='body')return;s[field]=Math.round(Math.max(min,Math.min(max,s[field]+step*delta))*100)/100;save();renderTraining();}
function setComplete(i){const item=currentItem(),s=item?.sets[i];if(!s)return;if(s.done){s.done=false;save();renderTraining();return;}const weightInput=app.querySelector('input[data-field="weight"][data-i="'+i+'"]'),repsInput=app.querySelector('input[data-field="reps"][data-i="'+i+'"]');if(!weightInput.checkValidity()||weightInput.value.trim()===''||!repsInput.checkValidity()||repsInput.value.trim()===''){toast('Bitte gültiges Gewicht und Wiederholungen eingeben.');return;}s.weight=s.mode==='body'?0:Number(weightInput.value);s.reps=Number(repsInput.value);if(!num(s.weight,0,500)||!int(s.reps,1,100)){toast('Bitte Eingaben prüfen.');return;}s.done=true;const next=item.sets[i+1];if(next&&!next.done){next.weight=s.weight;next.mode=s.mode;next.reps=s.reps;}if(!state.draft.items.every(it=>it.sets.every(v=>v.done)))state.draft.restUntil=Date.now()+state.config.settings.restSeconds*1000;else state.draft.restUntil=0;save();renderTraining();}
function endTraining(){const n=totalDone();const unfinished=state.draft.items.some(it=>it.sets.some(s=>!s.done));if(!n){dialog.innerHTML='<div class="dialog-inner"><h2>Einheit ohne Sätze?</h2><p>Du hast noch keinen Satz abgeschlossen.</p><div class="dialog-actions"><button class="btn outline" data-action="close">Weitertrainieren</button><button class="btn danger" data-action="discard">Einheit verwerfen</button></div></div>';dialog.showModal();return;}dialog.innerHTML='<div class="dialog-inner"><h2>'+(unfinished?'Teiltraining speichern?':'Training speichern?')+'</h2><p>'+n+' abgeschlossene Sätze werden im Verlauf gespeichert.'+(unfinished?' Nicht abgeschlossene Sätze werden nicht übernommen.':'')+'</p><div class="dialog-actions"><button class="btn outline" data-action="close">Zurück</button><button class="btn danger" data-action="reset-draft">Verwerfen</button><button class="btn primary" data-action="save-training">Speichern</button></div></div>';dialog.showModal();}
function askDiscard(){
 if(!state.draft)return;
 dialog.innerHTML='<div class="dialog-inner"><h2>Einheit zurücksetzen?</h2><p>Alle Eingaben der begonnenen Einheit werden verworfen. Frühere Trainings und dein Plan bleiben erhalten.</p><div class="dialog-actions"><button class="btn outline" data-action="close" autofocus>Abbrechen</button><button class="btn danger" data-action="discard">Einheit zurücksetzen</button></div></div>';if(!dialog.open)dialog.showModal();
}
function discardTraining(){
 if(!state.draft)return;const before=state.draft;state.draft=null;
 if(!save()){state.draft=before;return;}dialog.close();navigate('heute');toast('Einheit zurückgesetzt. Du kannst neu starten.');
}
// The current sync protocol is append-only. Never offer deletion of remotely stored history.
function canResetHistory(){const pending=new Set(state.pending);return !busy&&!connected()&&!state.syncedOnce&&!state.lastSync&&!state.revision&&state.logs.every(l=>pending.has(l.id));}
function askResetHistory(){
 if(!canResetHistory()){toast('Der Verlauf kann nach der Google-Sheet-Anbindung nicht lokal zurückgesetzt werden.');return;}
 if(!state.logs.length&&!state.draft)return;
 const count=sessionGroups().length;
 dialog.innerHTML='<div class="dialog-inner"><h2>Trainingseinheiten zurücksetzen?</h2><p>'+count+' gespeicherte '+(count===1?'Einheit wird':'Einheiten werden')+' gelöscht. '+(state.draft?'Auch die begonnene Einheit wird verworfen. ':'')+'Trainingsplan, Übungen und Einstellungen bleiben erhalten. Der Wochenzähler beginnt wieder bei 0.</p><p class="muted">Die Löschung ist nicht rückgängig zu machen. Sichere deinen Verlauf bei Bedarf vorher als JSON.</p><button class="btn outline block" data-action="export">Sicherung exportieren</button><div class="dialog-actions"><button class="btn outline" data-action="close" autofocus>Abbrechen</button><button class="btn danger" data-action="confirm-reset-history">Alles zurücksetzen</button></div></div>';if(!dialog.open)dialog.showModal();
}
function resetHistory(){
 if(!canResetHistory()){toast('Zurücksetzen derzeit nicht möglich.');return;}
 const before={logs:state.logs,pending:state.pending,draft:state.draft};state.logs=[];state.pending=[];state.draft=null;
 if(!save()){Object.assign(state,before);return;}dialog.close();render();toast('Trainingseinheiten zurückgesetzt.');
}
function saveTraining(){const d=state.draft;if(!d)return;const duration=Math.min(86400,Math.max(0,Math.round((Date.now()-d.started)/1000))),date=new Date(d.started).toISOString();let logs=[];d.items.forEach(it=>it.sets.forEach((s,i)=>{if(s.done)logs.push({id:s.id,sessionId:d.id,exerciseId:it.exercise.id,exerciseName:it.exercise.name,date,set:i+1,weight:s.mode==='body'?0:s.weight,reps:s.reps,mode:s.mode,duration})}));if(!logs.length)return;const before={logs:state.logs,pending:state.pending,draft:d};state.logs=mergeLogs(state.logs,logs);state.pending=[...new Set([...state.pending,...logs.map(l=>l.id)])];state.draft=null;if(!save()){Object.assign(state,before);return;}dialog.close();navigate('heute');toast('Training gespeichert. '+logs.length+' Sätze erfasst.');autoSync();}
function mergeLogs(a,b){const map=new Map(a.map(l=>[l.id,l]));for(const l of b)if(!map.has(l.id))map.set(l.id,l);return [...map.values()];}
function renderProgress(){
 const sessions=sessionGroups(),exMap=new Map(state.config.exercises.map(e=>[e.id,e.name]));state.logs.forEach(l=>{if(!exMap.has(l.exerciseId))exMap.set(l.exerciseId,l.exerciseName)});
 if(!exMap.has(progressExercise))progressExercise=[...exMap.keys()].find(id=>state.logs.some(l=>l.exerciseId===id))||[...exMap.keys()][0]||'';
 const filtered=state.logs.filter(l=>l.exerciseId===progressExercise),weighted=filtered.filter(l=>l.mode==='block'&&l.weight>0);
 const groups=sessionGroups(weighted).reverse().slice(-8).map(group=>({value:Math.max(...group.map(l=>l.weight)),date:group[0].date}));const max=Math.max(1,...groups.map(g=>g.value));const newest=sessions[0];
 app.innerHTML=head('Fortschritt','Deine eigene Entwicklung, ohne Vergleiche.')+'<div class="statsgrid"><section class="card stat"><div class="big">'+sessions.length+'</div><small>Einheiten gesamt</small></section><section class="card stat"><div class="big">'+state.logs.length+'</div><small>Erfasste Sätze</small></section></div>'+
 '<section class="card"><h2>Kraftverlauf</h2><label>Übung<select id="progress-select">'+[...exMap].map(([id,name])=>'<option value="'+esc(id)+'" '+(id===progressExercise?'selected':'')+'>'+esc(name)+'</option>').join('')+'</select></label>'+
 (groups.length?'<small>Höchstes Blockgewicht je Einheit (kg), letzte '+groups.length+' Einheiten mit Zusatzgewicht</small><div class="chart">'+groups.map(g=>'<div class="barcol"><strong>'+fmt(g.value)+'</strong><div class="bar" style="height:'+Math.max(3,Math.round(g.value/max*94))+'px"></div><small>'+dateFmt(g.date,{day:'2-digit',month:'2-digit'})+'</small></div>').join('')+'</div>':'<p class="empty">Noch keine erfassten Sätze mit zusätzlichem Blockgewicht für diese Übung.</p>')+
 (filtered.length?'<small>'+filtered.length+' Sätze · zuletzt '+dateFmt(lastLog(progressExercise).date)+' · '+lastLog(progressExercise).reps+' Wdh.</small>':'')+'</section>'+
 '<section class="card"><div class="sectiontop wrap"><h2>Trainingshistorie</h2><button class="btn outline small" data-action="export-csv">CSV exportieren</button></div>'+(sessions.length?sessions.slice(0,50).map(group=>{const ex=new Map();group.forEach(l=>{if(!ex.has(l.exerciseId))ex.set(l.exerciseId,[]);ex.get(l.exerciseId).push(l)});return '<details class="history-item"><summary><strong>'+dateFmt(group[0].date)+'</strong> · '+group.length+' Sätze · '+Math.round(group[0].duration/60)+' Min.</summary>'+[...ex.values()].map(logs=>'<div class="history-line"><strong>'+esc(logs[0].exerciseName)+'</strong><br>'+logs.sort((a,b)=>a.set-b.set).map(l=>(l.mode==='body'?'KG':fmt(l.weight)+' kg')+' × '+l.reps).map(esc).join(' · ')+'</div>').join('')+'</details>'}).join('')+(sessions.length>50?'<small>Die letzten 50 Einheiten werden angezeigt; alle Daten bleiben im Export enthalten.</small>':''):'<p class="empty">Noch keine abgeschlossenen Trainingseinheiten.</p>')+'</section>';
}
function renderSettings(){
 const s=state.config.settings;
 app.innerHTML=head('Einstellungen','Dein Training und deine Datensicherung.')+
 '<section class="card"><h2>Training</h2><form id="settings-form" class="fields"><div class="field-grid"><label>Einheiten pro Woche<input name="weekGoal" type="number" min="1" max="7" required value="'+s.weekGoal+'"></label><label>Satzpause (Sek.)<input name="restSeconds" type="number" min="15" max="300" required value="'+s.restSeconds+'"></label><label>Gewichtsschritt (kg)<input name="weightStep" type="number" min="0.25" max="20" required step="0.25" value="'+s.weightStep+'"></label></div><small>Die Gewichtsangabe am Block konsequent gleich verwenden.</small><button class="btn primary">Speichern</button></form></section>'+
 '<section class="card"><h2>Google Sheets</h2><p class="muted">'+(connected()?'Die Verbindung ist eingerichtet.':'Noch keine Verbindung eingerichtet.')+'</p>'+
 (syncError?'<div class="notice error">'+esc(syncError)+'</div>':state.lastSyncIssue&&str(state.lastSyncIssue.message,500)&&isoOk(state.lastSyncIssue.at)?'<details class="radio-fallback"><summary>Letzte Sync-Störung (beendet)</summary><small>'+esc(new Date(state.lastSyncIssue.at).toLocaleString('de-DE'))+' · '+esc(state.lastSyncIssue.message)+'</small></details>':'')+(state.conflict?'<div class="notice warn">Der Trainingsplan wurde im Sheet geändert. Wähle, welche Version du behalten möchtest.</div><div class="inline-actions"><button class="btn outline" data-action="remote-config">Sheet übernehmen</button><button class="btn outline" data-action="local-config">App-Version übernehmen</button></div>':'')+
 '<form id="connection-form" class="fields"><label>Web-App-URL<input name="url" type="url" required placeholder="https://script.google.com/macros/s/…/exec" value="'+esc(conn.url||'')+'"></label><label>Privater Zugangsschlüssel<input name="key" type="password" minlength="24" autocomplete="off" required placeholder="Schlüssel eingeben" value="'+esc(conn.key||'')+'"></label><small>Schlüssel bleibt auf diesem Gerät und wird nur für die Anfrage an dein Apps Script verwendet. Nicht im öffentlichen Repository speichern.</small><button class="btn primary" '+(busy?'disabled':'')+'>Verbindung speichern & synchronisieren</button></form>'+
 (connected()?'<div class="inline-actions"><button class="btn outline grow" data-action="sync" '+(busy?'disabled':'')+'>Jetzt synchronisieren</button><button class="btn quiet small" data-action="disconnect" '+(busy?'disabled':'')+'>Verbindung trennen</button></div>':'')+'<small>Ausstehende Sätze: '+state.pending.length+' · '+(state.lastSync?'Letzte Bestätigung: '+new Date(state.lastSync).toLocaleString('de-DE'):'Noch nicht synchronisiert')+'</small></section>'+
 '<section class="card"><h2>Datensicherung</h2><p class="muted">Export enthält Übungen, Plan und Verlauf, aber keinen Zugangsschlüssel.</p><button class="btn outline" data-action="export">Sicherung als JSON exportieren</button><label>Datensicherung importieren<input id="import-file" type="file" accept=".json,application/json"></label></section>'+
 '<section class="card"><h2>Trainingseinheiten zurücksetzen</h2><p class="muted">'+(canResetHistory()?'Lösche alle bisher lokal erfassten Einheiten, z. B. deine Testtrainings. Übungen, Plan und Einstellungen bleiben erhalten.':'Nach der Google-Sheet-Anbindung ist das Löschen des Verlaufs hier gesperrt, damit synchronisierte Einheiten nicht wieder auftauchen.')+'</p><button class="btn danger block" data-action="reset-history" '+(!canResetHistory()||(!state.logs.length&&!state.draft)?'disabled':'')+'>Alle Einheiten zurücksetzen</button></section><small>Strong for Life · Version '+VERSION+'<br>Safari: Teilen → Zum Home-Bildschirm. Eigene Animationen funktionieren nach dem ersten Laden auch offline.</small>';
}
async function autoSync(){if(connected()&&!busy&&!state.conflict&&navigator.onLine)await sync();}
async function sync(){
 if(!connected()){toast('Bitte zuerst die Google-Sheet-Verbindung einrichten.');return;}
 if(busy)return;if(!navigator.onLine){toast('Offline. Deine Daten bleiben lokal gespeichert.');return;}
 if(state.conflict){toast('Bitte den Plan-Konflikt zuerst lösen.');return;}
 const pendingSet=new Set(state.pending),logs=state.logs.filter(l=>pendingSet.has(l.id)).slice(0,300),configAtStart=JSON.stringify(state.config),localDirty=state.dirty,requestConn={...conn};
 let remoteUpgraded=false;
 busy=true;syncLabel();if(currentTab()==='einstellungen')renderSettings();
 try{
  const resp=await fetch(conn.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({action:'sync',key:conn.key,base:state.revision,config:localDirty?state.config:null,logs}),redirect:'follow',cache:'no-store',credentials:'omit',signal:AbortSignal.timeout?AbortSignal.timeout(75000):undefined});
  let data;try{data=await resp.json();}catch(error){throw new Error('Google Sheet hat keine gültige JSON-Antwort geliefert. Bitte erneut synchronisieren.');}
  const serverErrors={'Unauthorized':'Zugangsschlüssel nicht akzeptiert.','Busy':'Google Sheet ist gerade belegt. Bitte erneut versuchen.','Invalid request':'Google Sheet hat den Datenauftrag abgelehnt. Bitte App und Script-Version prüfen.','Conflicting set ID':'Google Sheet enthält eine abweichende Version eines Satzes. Bitte Verlauf prüfen; es wurde nichts überschrieben.','Server error':'Google Sheet meldet einen Serverfehler. Daten können bereits gespeichert sein. Bitte erneut synchronisieren.','Request too large':'Google Sheet: Datenauftrag zu groß.'};
  if(!resp.ok||!data?.ok)throw new Error(Object.hasOwn(serverErrors,data?.error)?serverErrors[data.error]:'Antwort vom Google Sheet nicht akzeptiert.' + (!resp.ok?' (HTTP '+resp.status+')':''));
  if(!validConfig(data.config)||!Array.isArray(data.logs)||!data.logs.every(validLog)||!Array.isArray(data.accepted)||!data.accepted.every(idOk)||typeof data.revision!=='string')throw new Error('Das Antwortformat stimmt nicht mit dieser App-Version überein.');
  const returnedIds=new Set(data.logs.map(l=>l.id)),confirmedIds=new Set(data.accepted);
  if(logs.some(l=>!returnedIds.has(l.id)||!confirmedIds.has(l.id)))throw new Error('Google Sheet hat nicht alle gesendeten Sätze bestätigt. Bitte erneut synchronisieren.');
  if(conn.url!==requestConn.url||conn.key!==requestConn.key)throw new Error('Verbindung geändert. Bitte nochmals synchronisieren.');
  state.logs=mergeLogs(state.logs,data.logs);const accepted=new Set(data.accepted);state.pending=state.pending.filter(id=>!accepted.has(id));
  const unchanged=JSON.stringify(state.config)===configAtStart;
  if(data.conflict){state.conflict={config:data.config,revision:data.revision};}
  else {state.revision=data.revision;if(unchanged){state.config=data.config;remoteUpgraded=upgradeStockExercises(state.config);state.dirty=remoteUpgraded;}}
  state.lastSync=new Date().toISOString();state.syncedOnce=true;
  syncIssueMessage(data.dashboardWarning===true?'Google Sheet: Trainingsdaten gespeichert, Dashboard konnte nicht aktualisiert werden. Bitte erneut synchronisieren.':'');
  if(save()&&!state.conflict)toast(syncError||'Google Sheet synchronisiert.');
 }catch(error){
  const message=error?.name==='TimeoutError'||error?.name==='AbortError'?'Google Sheet hat nicht rechtzeitig geantwortet. Daten können bereits gespeichert sein; ein erneuter Sync ist sicher.':error?.message&&/^Zugangsschlüssel|^Google Sheet|^Antwort vom|^Das Antwortformat|^Verbindung geändert/.test(error.message)?error.message:'Verbindung zum Google Sheet nicht bestätigt. Daten können bereits gespeichert sein; bitte erneut synchronisieren.';
  syncIssueMessage(message);save();toast(message);
 }
 finally{busy=false;if(currentTab()==='training')syncLabel();else render();if(!syncError&&!state.conflict&&((state.pending.length&&logs.length&&state.pending.length<pendingSet.size)||(state.dirty&&(remoteUpgraded||JSON.stringify(state.config)!==configAtStart))))autoSync();}
}
function chooseConfig(remote){if(!state.conflict)return;state.revision=state.conflict.revision;if(remote){state.config=state.conflict.config;state.dirty=upgradeStockExercises(state.config);}else state.dirty=true;state.conflict=null;save();render();autoSync();}
function downloadData(content,type,filename){
 const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function exportData(){downloadData(JSON.stringify({format:'strong-for-life-v1',config:state.config,logs:state.logs},null,2),'application/json','Strong_for_Life_Backup_'+new Date().toISOString().slice(0,10)+'.json');}
function csvCell(value){
 let s=String(value??'');
 // Protect spreadsheet applications against formulas in user-editable exercise names.
 if(/^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(s))s="'"+s;
 return '"'+s.replace(/"/g,'""')+'"';
}
function historyCsv(logs=state.logs){
 const header=['Datum','Uhrzeit','Einheit-ID','Übung','Satz','Blockgewicht (kg)','Wiederholungen','Modus','Einheitsdauer (Sek.)'];
 const rows=sessionGroups(logs).reverse().flatMap(group=>group.map(l=>[dateFmt(l.date),new Date(l.date).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}),l.sessionId,l.exerciseName,l.set,String(l.weight).replace('.',','),l.reps,l.mode==='body'?'Körpergewicht':'Zusatzgewicht',l.duration]));
 return '\uFEFF'+[header,...rows].map(row=>row.map(csvCell).join(';')).join('\r\n')+'\r\n';
}
function exportCsv(){downloadData(historyCsv(),'text/csv;charset=utf-8','Strong_for_Life_Training_'+new Date().toISOString().slice(0,10)+'.csv');}
async function importData(file){if(!file)return;try{if(file.size>15e6)throw Error();const v=JSON.parse(await file.text());if(v.format!=='strong-for-life-v1'||!validConfig(v.config)||!Array.isArray(v.logs)||!v.logs.every(validLog))throw Error();if(!confirm('Trainingsplan durch Sicherung ersetzen und '+v.logs.length+' gespeicherte Sätze mit dem bestehenden Verlauf zusammenführen?'))return;state.config=v.config;upgradeStockExercises(state.config);state.dirty=true;const existing=new Set(state.logs.map(l=>l.id)),newLogs=v.logs.filter(l=>!existing.has(l.id));state.logs=mergeLogs(state.logs,newLogs);state.pending=[...new Set([...state.pending,...newLogs.map(l=>l.id)])];save();render();toast('Sicherung importiert.');autoSync();}catch{toast('Die Datei ist keine gültige Strong-for-Life-Sicherung.');}}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-action]');if(!b)return;const a=b.dataset.action,id=b.dataset.id,i=Number(b.dataset.i);if(a==='close'){dialog.close();return;}
 if(a==='radio-open'){if(iosHomeScreen()){ev.preventDefault();const url=b.getAttribute('href');if(RADIO_STATIONS.some(s=>url==='x-safari-'+s.url)){dialog.close();try{location.href=url;}catch{showMusic();}}}else dialog.close();return;}
 if(a==='radio-copy'){copyRadio(i);return;}
 if(a==='music'){showMusic();return;}
 if(a==='music-stop'){stopMusic();return;}
 if(a==='detail')detail(id);else if(a==='edit')editExercise(id);else if(a==='add-ex')editExercise();else if(a==='move-up')move(id,-1);else if(a==='move-down')move(id,1);
 else if(a==='remove-ex'){if(confirm('Übung aus der Bibliothek entfernen? Frühere Trainings bleiben im Verlauf erhalten.')){state.config.exercises=state.config.exercises.filter(x=>x.id!==id);state.config.plan=state.config.plan.filter(x=>x.exerciseId!==id);dialog.close();configChanged();}}
 else if(a==='plan')navigate('uebungen');else if(a==='progress')navigate('fortschritt');else if(a==='home')navigate('heute');else if(a==='resume')navigate('training');else if(a==='start')start(false);else if(a==='short')start(true);
 else if(a==='adjust')adjust(i,b.dataset.field,Number(b.dataset.delta));else if(a==='complete-set')setComplete(i);else if(a==='skip-rest'){state.draft.restUntil=0;save();updateTimer();}
 else if(a==='previous'){if(state.draft.index>0){state.draft.index--;save();renderTraining();window.scrollTo(0,0);}}
 else if(a==='next'){if(state.draft.items.every(it=>it.sets.every(s=>s.done))||state.draft.index===state.draft.items.length-1)endTraining();else{state.draft.index++;save();renderTraining();window.scrollTo(0,0);}}
 else if(a==='end')endTraining();else if(a==='save-training')saveTraining();else if(a==='reset-draft')askDiscard();else if(a==='discard')discardTraining();else if(a==='reset-history')askResetHistory();else if(a==='confirm-reset-history')resetHistory();
 else if(a==='sync')sync();else if(a==='remote-config')chooseConfig(true);else if(a==='local-config')chooseConfig(false);
 else if(a==='disconnect'){if(confirm('Verbindung trennen? Lokale Trainingsdaten bleiben erhalten.')){state.syncedOnce=!!(state.syncedOnce||state.lastSync||state.revision);conn={url:'',key:''};localStorage.removeItem(AUTH);state.revision=null;state.lastSync=null;state.conflict=null;state.pending=state.logs.map(l=>l.id);syncIssueMessage('');delete state.lastSyncIssue;save();render();}}
 else if(a==='export')exportData();else if(a==='export-csv')exportCsv();
});
document.addEventListener('change',ev=>{
 const el=ev.target;if(el.id==='progress-select'){progressExercise=el.value;renderProgress();}
 else if(el.id==='import-file')importData(el.files[0]);
 else if(el.dataset.field&&state.draft){const s=currentItem()?.sets[Number(el.dataset.i)],field=el.dataset.field;if(!s||s.done)return;if(field==='mode'){s.mode=el.checked?'body':'block';s.weight=s.mode==='body'?0:lastLog(currentItem().exercise.id,'block')?.weight??0;save();renderTraining();}else {const v=Number(el.value);if((field==='weight'&&num(v,0,500)&&el.value.trim()!=='')||(field==='reps'&&int(v,1,100)&&el.value.trim()!=='')){s[field]=v;save();}}}
});
document.addEventListener('submit',ev=>{
 ev.preventDefault();const f=ev.target,fd=new FormData(f);
 if(f.id==='exercise-form'){
  const e={id:String(fd.get('id')),name:String(fd.get('name')).trim(),muscle:String(fd.get('muscle')).trim(),setup:String(fd.get('setup')).trim(),notes:String(fd.get('notes')).trim(),video:String(fd.get('video')).trim()};
  const p={exerciseId:e.id,active:fd.has('active'),sets:Number(fd.get('sets')),repsMin:Number(fd.get('repsMin')),repsMax:Number(fd.get('repsMax'))};
  const proposed=clone(state.config),i=proposed.exercises.findIndex(x=>x.id===e.id),j=proposed.plan.findIndex(x=>x.exerciseId===e.id);
  if(i>=0)proposed.exercises[i]=e;else proposed.exercises.push(e);if(j>=0)proposed.plan[j]=p;else proposed.plan.push(p);
  if(!validConfig(proposed)){$('#form-error').textContent='Bitte Namen, HTTPS-Link und gültigen Wiederholungsbereich prüfen.';return;}state.config=proposed;dialog.close();configChanged();toast('Übung gespeichert.');
 }else if(f.id==='settings-form'){
  const next=clone(state.config);next.settings={weekGoal:Number(fd.get('weekGoal')),restSeconds:Number(fd.get('restSeconds')),weightStep:Number(fd.get('weightStep'))};if(!validConfig(next)){toast('Bitte Werte prüfen.');return;}state.config=next;configChanged();toast('Einstellungen gespeichert.');
 }else if(f.id==='connection-form'){
  const next={url:String(fd.get('url')).trim(),key:String(fd.get('key')).trim()};if(!endpointOk(next.url)||!/^[a-zA-Z0-9_-]{24,200}$/.test(next.key)){toast('Bitte die vollständige Apps-Script-/exec-URL und den privaten Schlüssel prüfen.');return;}
  if(conn.url!==next.url||conn.key!==next.key){syncIssueMessage('');delete state.lastSyncIssue;state.revision=null;state.lastSync=null;state.conflict=null;state.pending=state.logs.map(l=>l.id);}
  try{localStorage.setItem(AUTH,JSON.stringify(next));}catch{toast('Lokaler Speicher nicht verfügbar.');return;}
  conn=next;save();sync();
 }
});
$('#sync-pill').addEventListener('click',()=>navigate('einstellungen'));
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
window.addEventListener('online',()=>{syncLabel();autoSync();});window.addEventListener('offline',()=>syncLabel());
setInterval(updateTimer,250);
if(upgraded)save();
render();
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
if(connected())autoSync();
