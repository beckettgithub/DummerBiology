// Local-only spaced repetition. Mastery means three currently consecutive correct
// responses; the due date is independent of the resulting mastery flag.
let mastery={};try{mastery=JSON.parse(localStorage.getItem('dummer-mastery-v1')||'{}')||{}}catch{}
const dayMS=86400000,now=()=>Date.now();
function writeMastery(key,ok){const old=mastery[key]||{attempts:0,correct:0,streak:0,due:0};const streak=ok?old.streak+1:0;const interval=ok?[1,3,7,14,30,60][Math.min(5,streak-1)]:0;
 mastery[key]={attempts:old.attempts+1,correct:old.correct+(ok?1:0),streak,due:now()+(ok?interval*dayMS:10*60000),last:now()};try{localStorage.setItem('dummer-mastery-v1',JSON.stringify(mastery))}catch{}}
const qkey=q=>'q:'+q.id;
const partKey=(M,id)=>'part:'+M.n+':'+quizPart10(M,id)[0];
function dueKey(k){return mastery[k]&&mastery[k].due<=now()}
function masteryStatus(k){const r=mastery[k];return !r?'New':dueKey(k)?'Due now':r.streak>=3?'Mastered':r.streak?'Learning':'Retry soon'}
function mastered(k){return (mastery[k]?.streak||0)>=3}
function masteredCount(keys){return keys.filter(mastered).length}
function dueCount(keys){return keys.filter(dueKey).length}
function dateDue(k){return mastery[k]?new Date(mastery[k].due).toLocaleDateString(undefined,{month:'short',day:'numeric'}):'Not studied'}
function reviewDeck(keys){return keys.filter(dueKey).sort((a,b)=>mastery[a].due-mastery[b].due)}
function startDueQuestions(unit){const d=BANK.concat(RECALL).filter(q=>(!unit||q.u===unit)&&dueKey(qkey(q))).sort((a,b)=>mastery[qkey(a)].due-mastery[qkey(b)].due);
 if(!d.length)return;go({v:'run',u:unit||d[0].u,mode:'quiz',deck:d,i:0,ok:0,bad:[],review:true})}
function masteryPage(){head('Your progress');
 const wskeys=WORKSHEETS.filter(isCore10).map(wkey),qkeys=BANK.concat(RECALL).map(qkey),modelKeys=MODS.filter(m=>!m.referenceOnly&&(!m.imported||m.curated)).flatMap(m=>quizKeys10(m).map(id=>partKey(m,id)));
 const dueQ=dueCount(qkeys),dueP=dueCount(modelKeys),totalMastered=masteredCount(qkeys.concat(modelKeys,wskeys)),studied=qkeys.concat(modelKeys,wskeys).filter(k=>mastery[k]).length;
 const unitRows=Object.keys(U).map(u=>{const keys=BANK.concat(RECALL).filter(q=>examQ10(q)&&q.u===u).map(qkey),n=masteredCount(keys),due=dueCount(keys);return '<div class="mastery-row"><div><b>'+esc(U[u])+'</b><div class="m">'+n+' / '+keys.length+' mastered · '+due+' due</div></div><div class="mastery-track"><i style="width:'+100*n/Math.max(keys.length,1)+'%"></i></div><button '+(!due?'disabled':'')+' onclick="startDueQuestions(\''+u+'\')">Review due</button></div>'}).join('');
 const modelRows=MODS.filter(m=>!m.referenceOnly&&(!m.imported||m.curated)).map(m=>{let idx=MODS.indexOf(m),keys=quizKeys10(m).map(id=>partKey(m,id)),n=masteredCount(keys),due=dueCount(keys);return '<div class="mastery-row"><div><b>'+esc(m.n)+'</b><div class="m">'+n+' / '+keys.length+' mastered · '+due+' due</div></div><div class="mastery-track"><i style="width:'+100*n/keys.length+'%"></i></div><button '+(!due?'disabled':'')+' onclick="reviewModel('+idx+')">Review due</button></div>'}).join('');
 $.querySelector('.page').insertAdjacentHTML('beforeend', readinessHTML()+lab9ProgressHTML()+transferHTML()+worksheetDueHTML()+'<div class="mastery-summary"><div class="card"><span class="m">Due questions</span><h1>'+dueQ+'</h1><button class="p" '+(!dueQ?'disabled':'')+' onclick="startDueQuestions()">Review all</button></div><div class="card"><span class="m">Due structures</span><h1>'+dueP+'</h1><p>Choose a model below.</p></div><div class="card"><span class="m">Mastered</span><h1>'+totalMastered+'</h1><p>'+studied+' items attempted</p></div></div><div class="card"><h2>Course practice</h2>'+unitRows+'</div><div class="card"><h2>Model structures</h2>'+modelRows+'</div><p class="m">Correct answers are scheduled after 1, 3, 7, 14, 30 and 60 days. An incorrect or skipped answer is due in 10 minutes. Three consecutive correct answers mark the item mastered; review continues afterward. Progress stays on this browser.</p>');
}
function reviewModel(index){C.m=index;resetModelState();C.quiz=true;C.focus=false;S={v:'c3d'};beginIdentify(true)}

function worksheetDueHTML(){const n=WORKSHEETS.filter(w=>isCore10(w)&&dueKey(wkey(w))).length;return '<div class="card mastery-unit"><span><b>Diagram and DNA review</b><br><span class="m">'+n+' due · '+masteredCount(WORKSHEETS.filter(isCore10).map(wkey))+' / '+WORKSHEETS.filter(isCore10).length+' mastered</span></span><button '+(!n?'disabled':'')+' onclick="startDueWorksheets()">Review due worksheets</button></div>'}
function startDueWorksheets(){if(finalActive()||planState?.running||clock?.owner==='plan'){alert('Finish the active final or study plan first.');return}if(canResume()&&!confirm('Replace your unfinished practice session?'))return;clearClock('exam');const deck=WORKSHEETS.filter(w=>isCore10(w)&&dueKey(wkey(w))).map(sheetItem);if(deck.length)beginMixed(deck,'exam','Due diagrams and DNA')}
