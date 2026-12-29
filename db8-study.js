// Dummer Biology v0.5 — mixed review & time-budgeted study.
// All study state is local; no service or network dependency.
const FORMATS={text:'Written questions',visual:'Diagrams & micrographs',model:'3D identification',card:'Flashcards',fill:'Diagram completion & DNA'};
const STUDY_KEYS={clock:'dummer-clock-v1',plan:'dummer-plan-v1',mixed:'dummer-mixed-v1'};
function readStudy(k,fallback){try{return JSON.parse(localStorage.getItem(STUDY_KEYS[k]))||fallback}catch{return fallback}}
function saveStudy(k,v){try{if(v===null)localStorage.removeItem(STUDY_KEYS[k]);else localStorage.setItem(STUDY_KEYS[k],JSON.stringify(v))}catch{}}
let clock=readStudy('clock',null),planState=readStudy('plan',null),MX=readStudy('mixed',null);
if(MX?.deck){for(const x of MX.deck)if(x.kind==='card'&&!x.qid.startsWith('recall-'))x.kind='text'}
const QMAP=new Map(BANK.concat(RECALL).map(q=>[q.id,q]));
const limit=(n,a,b)=>Math.min(b,Math.max(a,n));
const fmtTime=ms=>{let sec=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(sec/3600),m=Math.floor(sec/60)%60,s=sec%60;return (h?h+':':'')+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')};
function clockLeft(){return !clock?0:clock.paused?Math.max(0,clock.remaining):Math.max(0,clock.end-Date.now())}
function setClock(minutes,owner,label){clock={owner,label,remaining:minutes*60000,end:Date.now()+minutes*60000,paused:false,expired:false};saveStudy('clock',clock);renderClock()}
function clearClock(owner){if(!owner||clock?.owner===owner){clock=null;saveStudy('clock',null);renderClock()}}
function pauseClock(){if(!clock||!clockLeft())return;if(clock.paused){clock.end=Date.now()+clock.remaining;clock.paused=false}else{clock.remaining=clockLeft();clock.paused=true}saveStudy('clock',clock);renderClock()}
function clockWidget(){return '<div class="study-clock" id="studyClock"></div>'}
function renderClock(){const el=document.getElementById('studyClock');if(!el)return;
 if(finalActive()){renderFinalClock(el);return}
 if(!clock){el.dataset.clockOwner='';if(el.querySelector('.clock-idle'))return;el.innerHTML='<button class="clock-idle" onclick="go({v:\'study\'})" title="Open study planner" aria-label="Open study planner">◷ <span>Timer</span></button>';return}
 const left=clockLeft(),ended=left<=0,visible=el.dataset.clockOwner===clock.owner&&el.querySelector('.clock-value');
 if(visible){el.querySelector('.clock-value').textContent=fmtTime(left);el.querySelector('.clock-caption').textContent=ended?'Time up':clock.paused?'Paused':clock.label;const b=el.querySelector('.clock-toggle');b.textContent=clock.paused?'Resume':'Pause';b.disabled=ended;el.classList.toggle('clock-done',ended);return}
 el.dataset.clockOwner=clock.owner;el.classList.toggle('clock-done',ended);
 el.innerHTML='<button class="clock-display" onclick="go({v:clock.owner===\'exam\'?\'exam\':\'study\'})" title="View session"><span class="clock-caption">'+esc(ended?'Time up':clock.paused?'Paused':clock.label)+'</span><strong class="clock-value">'+fmtTime(left)+'</strong></button><button class="clock-toggle" onclick="pauseClock()" '+(ended?'disabled':'')+'>'+ (clock.paused?'Resume':'Pause')+'</button>';
}
function syncClock(){
 if(clock?.owner==='plan'&&!clockLeft())planTick10();
 if(clock&&!clockLeft()&&!clock.expired){clock.expired=true;clock.remaining=0;saveStudy('clock',clock);if(document.getElementById('mixedTimeAlert'))document.getElementById('mixedTimeAlert').hidden=false;if(document.getElementById('studyTimeAlert'))document.getElementById('studyTimeAlert').hidden=false}
 renderClock();
}
setInterval(syncClock,250);
// Animal Systems uses only these SBI3U teaching targets. New atlas imports stay opt-in.
const animalExam11=new Map(Object.entries({
 'Respiratory system':'trachea right left bronchi bronchioles alveoli diaphragm',
 'Digestive system':'esophagus stomach liver gallbladder pancreas small large rectum duodenum appendix',
 'Alveolar cluster':'bronchiole sacs cap',
 'Intestinal villus':'epithelium capillary lacteal',
 'Artery, vein & capillary':'valve',
 'Capillary bed · microcirculation':'arteriole capillaries venule rbc',
 'Human heart':'rightAtrium leftAtrium rightVentricle leftVentricle aorta pulmonaryTrunk superiorVenaCava inferiorVenaCava',
 'Trachea & main bronchi':'trachea rightBronchus leftBronchus',
 'Digestive tract (selected organs)':'esophagus stomach duodenum gallbladder'
}).map(([name,ids])=>[name,new Set(ids.split(' '))]));
function coursePart11(m,id){
 if(m.bodyKind||m.referenceOnly||m.visualOnly)return false;
 if(m.category==='animal'||m.unit==='ani'||m.curated)return animalExam11.get(m.n)?.has(id)===true;
 return true
}
// Resolve semantic names after GLB loading. Keep the mesh IDs for rendering and grading.
function examParts12(units){
 const out=[];
 MODS.forEach(m=>{
  const u=m.unit||'ani';
  if(!units.includes(u)||u==='pla'||m.category==='plant'||m.referenceOnly||m.visualOnly)return;
  const regional=m.n==='Digestive organs · regional anatomy'&&m.bodyKind==='Digestive';
  const dna=m.n==='DNA double helix · PDB 1BNA';
  const source=m.n==='Human heart'?HEART_PARTS:typeof CURATED_MODELS!=='undefined'&&CURATED_MODELS.find(x=>x.name===m.n)?.parts;
  if(!regional&&!dna&&!(m.curated&&source&&animalExam11.has(m.n)))return;
  for(const part of quizKeys10(m)){
   const label=m.P[part][0];
   if(regional&&!['Esophagus','Stomach','Liver','Gallbladder','Pancreas','Duodenum','Appendix','Rectum'].includes(label))continue;
   if(!regional&&!dna){
    const semantic=Object.keys(source).find(k=>source[k][0]===label);
    if(!animalExam11.get(m.n).has(semantic))continue;
    // The regional model already covers these organs.
    if(m.n==='Digestive tract (selected organs)'&&MODS.some(x=>x.bodyKind==='Digestive'))continue;
   }
   out.push({kind:'model',model:m.n,part,u,key:partKey(m,part)});
  }
 });
 return out;
}
const examSheet12=w=>isCore10(w)&&!!(w.seq||(w.source&&WORKSHEET_ASSETS[w.asset]));
function examVisual12(v){
 if(v.pedigree)return Object.hasOwn(families14,v.pedigree);
 if(v.target)return v.asset==='bacterium'||!!figure11(v)?.sheet;
 return QUIZ_ASSETS[v.asset]?.kind==='Micrograph'&&!!QUIZ_ASSETS[v.asset]?.url;
}
function examQuestion12(q){
 if(!q||!examQ10(q))return false;
 const images=q.visuals||[];
 return !images.length||(images.some(examVisual12)&&images.every(v=>!v.target||examVisual12(v)));
}
// Keep existing marks and user-entered answers. Replace only pending unsupported items.
function refreshExam11(){
 const models=examParts12(Object.keys(U));
 // Retain the earlier safety filter for saved study plans as well.
 const planModels=builtInParts(['ani']);
 const oldAnimal=i=>i?.kind==='model'&&(i.u==='ani'||resolveModel(i)?.m.category==='animal')&&!planModels.some(k=>k.model===i.model&&k.part===i.part);
 if(Array.isArray(planState?.retry)&&planState.retry.some(oldAnimal)){
  planState.retry=planState.retry.filter(i=>!oldAnimal(i));saveStudy('plan',planState)
 }
 if(canResume()&&MX.origin==='plan'&&planModels.length){
  let changed=false;
  MX.deck.forEach((i,n)=>{if((n>MX.i||n===MX.i&&!MX.answer)&&oldAnimal(i)){MX.deck[n]=planModels[n%planModels.length];changed=true}});
  if(changed)saveStudy('mixed',MX);
 }
 const eligible=i=>i.kind==='model'?models.some(x=>x.model===i.model&&x.part===i.part):i.kind==='fill'?!!WMAP.get(i.wid)&&examSheet12(WMAP.get(i.wid)):examQuestion12(itemQ(i));
 function repair(deck,skip,reset){
  const used=new Set(deck.map(itemKey));let changed=false;
  deck.forEach((i,n)=>{
   if(skip(n)||eligible(i))return;
   const u=itemUnit(i)||'ani';
   const pool=[...shuf(models.filter(x=>x.u===u)),...shuf(WORKSHEETS.filter(w=>w.u===u&&examSheet12(w))).map(sheetItem),
    ...shuf(BANK.filter(q=>q.u===u&&examQuestion12(q))).map(q=>({kind:q.visuals?.length?'visual':'text',qid:q.id}))];
   const replacement=pool.find(x=>!used.has(itemKey(x)))||pool[0];
   if(replacement){deck[n]=replacement;used.add(itemKey(replacement));reset(n);changed=true}
  });
  return changed
 }
 if(finalActive()&&Array.isArray(finalState.deck)&&repair(finalState.deck,n=>hasFinalAnswer(finalState.deck[n],finalState.answers[n]),n=>{delete finalState.orders[n];delete finalState.answers[n]}))saveFinal();
 if(canResume()&&MX.origin==='exam'&&MX.title!=='Personal review'&&repair(MX.deck,n=>n<MX.i||n===MX.i&&(MX.answer||MX.revealed),n=>{if(n===MX.i)MX.order=null}))saveStudy('mixed',MX);
}
function builtInParts(units){
 if(typeof MODS==='undefined')return [];
 return MODS.flatMap((m,i)=>{if(/rhizopus|bread mo[u]?ld/i.test(m.n)||m.referenceOnly||m.imported&&!m.curated)return [];const u=m.unit||((m.curated||m.category==='animal')?'ani':'bio');return units.includes(u)?quizKeys10(m).filter(id=>coursePart11(m,id)).map(part=>({kind:'model',model:m.n,part,u,key:partKey(m,part)})):[]})
}
function resolveModel(item){const i=MODS.findIndex(m=>m.n===item.model&&m.P[item.part]);return i<0?null:{i,m:MODS[i],part:quizPart10(MODS[i],item.part)}}
function modelUnit(item){return item.u}
function itemQ(item){
 const q=QMAP.get(item.qid);
 if(q?.visuals?.length&&item.kind==='visual'&&examQuestion12(q)&&q.visuals.some(v=>!examVisual12(v)))return {...q,visuals:q.visuals.filter(examVisual12)};
 return q
}
function itemKey(item){return item.kind==='model'?item.key:item.kind==='fill'?'worksheet:'+item.wid:'q:'+item.qid}
function itemUnit(item){return item.kind==='model'?modelUnit(item):item.kind==='fill'?WMAP.get(item.wid)?.u:itemQ(item)?.u}
function priority(k){const r=mastery[k];if(!r)return 3;if(dueKey(k))return 6;if(r.streak===0)return 5;if(r.streak<3)return 2;return 0.7}
function ordered(pool,adaptive){const a=shuf(pool);return adaptive?a.map(i=>({i,score:priority(itemKey(i))+(Math.random()*.8)})).sort((a,b)=>b.score-a.score).map(x=>x.i):a}
// Round-robin format and unit selection; never duplicate question IDs across quiz/flashcard.
function makeMixedDeck(units,formats,count,adaptive=false,exclude=[],exam=true){
 if(exam&&units.length===1&&units[0]==='pla'&&formats.includes('model')&&!formats.includes('fill'))formats=[...formats,'fill'];
 const qs=BANK.filter(q=>(exam?examQuestion12:examQ10)(q)&&units.includes(q.u)),pool={text:qs.filter(q=>!q.visuals?.length).map(q=>({kind:'text',qid:q.id})),visual:qs.filter(q=>q.visuals?.length).map(q=>({kind:'visual',qid:q.id})),card:RECALL.filter(q=>examQ10(q)&&units.includes(q.u)).map(q=>({kind:'card',qid:q.id})),model:(exam?examParts12:builtInParts)(units),fill:WORKSHEETS.filter(w=>(exam?examSheet12:isCore10)(w)&&units.includes(w.u)).map(sheetItem)};
 const available=formats.filter(k=>pool[k]?.length),used=new Set(exclude),seenQuestions=new Set(exclude.filter(k=>k.startsWith("q:")).map(k=>QMAP.get(k.slice(2))).filter(Boolean).map(questionFingerprint9)),out=[],unitLoads=Object.fromEntries(units.map(u=>[u,0]));const lists={};
 available.forEach(k=>lists[k]=ordered(pool[k],adaptive));
 while(out.length<count){let advanced=false;for(const k of shuf(available)){
  const candidates=lists[k].filter(i=>!used.has(itemKey(i))&&(!itemQ(i)||!seenQuestions.has(questionFingerprint9(itemQ(i)))));if(!candidates.length)continue;
  // Prefer least-represented units within this format, then random/priority order.
  let min=Math.min(...candidates.map(i=>unitLoads[itemUnit(i)]||0));const picked=candidates.find(i=>(unitLoads[itemUnit(i)]||0)===min);
  used.add(itemKey(picked));if(itemQ(picked))seenQuestions.add(questionFingerprint9(itemQ(picked)));unitLoads[itemUnit(picked)]++;out.push(picked);advanced=true;if(out.length>=count)break
 }if(!advanced)break}
 return shuf(out);
}
function unitChecks(prefix,selected=Object.keys(U)){return '<div class="study-checks">'+Object.entries(U).map(([k,v])=>'<label><input type="checkbox" name="'+prefix+'" value="'+k+'" '+(selected.includes(k)?'checked':'')+'><span>'+esc(v)+'</span></label>').join('')+'</div>'}
function formatChecks(selected=Object.keys(FORMATS)){return '<div class="study-checks">'+Object.entries(FORMATS).map(([k,v])=>'<label><input type="checkbox" name="mixformat" value="'+k+'" '+(selected.includes(k)?'checked':'')+'><span>'+esc(v)+'</span></label>').join('')+'</div>'}
const checked=name=>Array.from(document.querySelectorAll('input[name="'+name+'"]:checked')).map(i=>i.value);
function setNotice(id,text){const el=document.getElementById(id);if(el){el.textContent=text;el.hidden=!text}}
function canResume(){return !!MX&&Array.isArray(MX.deck)&&MX.deck.length>0&&MX.i>=0&&MX.i<MX.deck.length}
function examPage(){head('Exam review');const page=$.querySelector('.page');
 page.insertAdjacentHTML('beforeend',Auto12.launch()+Deep.unitLinks()+finalBanner());
 page.insertAdjacentHTML('beforeend',`<div class="study-intro"><div><h2>Build a mixed practice exam</h2><p class="m">A randomized, non-repeating set of questions from the units and formats you choose. 3D animal anatomy covers digestion, circulation and respiration. Advanced anatomy stays in the Atlas.</p></div></div>
 ${canResume()&&MX.origin==='exam'?'<div class="card resume-card"><div><h2>Exam in progress</h2><p class="m">'+MX.i+' of '+MX.deck.length+' completed</p></div><button class="p" onclick="resumeMixed()">Resume exam</button></div>':''}
 <div class="study-builder"><div class="card"><h2>Course units</h2><p class="m">Choose what will be on your exam.</p>${unitChecks('examunit')}<h2 class="study-subheading">Question formats</h2><p class="m">Mix written, image, model and recall questions.</p>${formatChecks()}</div><div class="card study-settings"><h2>Exam settings</h2><label>Number of questions<select id="examCount"><option>10</option><option selected>20</option><option>30</option><option>50</option><option>75</option><option>100</option></select></label><label>Time limit<select id="examTime"><option value="0" selected>No time limit</option><option value="10">10 minutes</option><option value="20">20 minutes</option><option value="30">30 minutes</option><option value="45">45 minutes</option><option value="60">60 minutes</option><option value="90">90 minutes</option></select></label><label class="study-option"><input id="adaptiveExam" type="checkbox"> Prioritize missed and due items</label><p class="m">3D identification uses BodyParts3D anatomy and experimental DNA. Plants use 2D worksheets, including xylem and phloem. A plant-only 3D request opens diagram completion.</p><p id="examError" class="error" role="alert" hidden></p><button class="p full-width" onclick="startExam()">Start exam →</button></div></div>`);
}
function startExam(){
 if(finalActive()){setNotice('examError','Submit or abandon the active final first.');return}
 const units=checked('examunit'),formats=checked('mixformat'),count=Number(document.getElementById('examCount').value),minutes=Number(document.getElementById('examTime').value);
 if(!units.length||!formats.length){setNotice('examError','Choose at least one unit and one format.');return}
 const deck=makeMixedDeck(units,formats,count,document.getElementById('adaptiveExam').checked);
 if(!deck.length){setNotice('examError','No questions match these settings. Choose another format or unit.');return}
 if(canResume()&&MX.origin==='plan'){setNotice('examError','Finish or end the current study plan before starting an exam.');return}
 if(canResume()&&MX.origin==='exam'&&!confirm('Replace your unfinished exam?'))return;
 if(clock&&clock.owner==='plan'){setNotice('examError','End your active study plan before starting a timed review.');return}
 clearClock('exam');if(minutes)setClock(minutes,'exam','Exam time');
 beginMixed(deck,'exam','Mixed exam',count);
}
function beginMixed(deck,origin,title,requested=deck.length){MX={deck,i:0,results:[],answer:null,origin,title,requested,started:Date.now()};saveStudy('mixed',MX);go({v:'mixed'})}
function resumeMixed(){if(canResume()){if(MX.origin==='plan'&&clock?.paused)pauseClock();go({v:'mixed'})}}
function cleanupMixedModel(){if(C.quiz){restoreIdentifyMaterials();if(CUR&&document.getElementById('st'))resetCamera();C.quiz=false;resetModelState()}}
function leaveMixed(){if(MX?.origin==='plan'&&clock?.owner==='plan'&&!clock.paused)pauseClock();cleanupMixedModel();go({v:MX?.origin==='plan'?'study':'exam'})}
function mixedPage(){
 if(finalActive()){go({v:'finalsetup'});return}
 if(!MX||!MX.deck?.length){go({v:'exam'});return}
 if(MX.i>=MX.deck.length){mixedResults();return}
 const item=MX.deck[MX.i],q=itemQ(item),model=item.kind==='model'?resolveModel(item):null;
 if(item.kind==='model'&&!model){MX.results.push({item,ok:false,skipped:true});MX.i++;MX.answer=null;saveStudy('mixed',MX);mixedPage();return}
 const isModel=!!model,answer=MX.answer;
 if(!isModel&&C.quiz)cleanupMixedModel();
 const n=MX.deck.length,done=MX.results.length;
 shell(MX.origin==='plan'?'study':'exam');
 $.insertAdjacentHTML('beforeend',`<div class="mixed-page ${isModel?'mixed-model-page':''}"><div class="mixed-header"><div><span class="m">${esc(MX.title)} · ${esc(U[itemUnit(item)]||'Biology')}</span><h1>${esc(FORMATS[item.kind])}</h1></div><div class="mixed-meta"><strong>${MX.i+1} / ${n}</strong><span class="m">${done} answered</span>${flagButton()}<button onclick="leaveMixed()">Save & exit</button></div></div><div class="mixed-progress"><i style="width:${100*done/n}%"></i></div><div id="mixedTimeAlert" class="time-alert" ${!clock||clockLeft()>0?'hidden':''}>Time is up. You can finish this question, or end the session now.</div>${MX.requested>n?'<p class="m">Only '+n+' distinct items matched the selected settings.</p>':''}<div id="mixedBody"></div><div class="mixed-footer"><button onclick="finishMixed(true)">${MX.origin==='plan'?'Next block':'End session'}</button>${MX.origin==='plan'?'<button onclick="leaveMixed()">Back to study plan</button>':''}</div></div>`);
 const body=document.getElementById('mixedBody');
 if(isModel){resetModelState();C.quiz=true;C.m=model.i;C.tg=item.part;C.idIndex=0;C.idComplete=false;
 body.innerHTML=`<div class="mixed-3d"><div class="mixed-scene card"><div class="viewport"><div id="st" class="stage"></div><div class="stage-top"><span class="stage-label">${esc(model.m.n)}</span><button onclick="resetCamera()">Reset view</button></div><div class="stage-bottom"><span>Rotate or pinch to explore</span></div></div><p class="m">Gold highlights the target structure.</p>${model.m.curated?'<p class="note">'+esc(model.m.credit||'BodyParts3D, © The Database Center for Life Science, CC BY 4.0')+'</p>':''}</div><div class="card mixed-prompt"><h2>Name the highlighted structure.</h2><p class="m">Enter the anatomical or biological term.</p><form onsubmit="event.preventDefault();answerMixedTyped(false)"><label for="mixedAnswer">Your answer</label><input id="mixedAnswer" type="text" placeholder="Structure name" autocomplete="off" ${answer?'disabled':''}><button class="p" id="mixedCheck" ${answer?'disabled':''}>Check answer</button></form><button id="mixedSkip" onclick="answerMixedTyped(true)" ${answer?'disabled':''}>Skip</button><div id="mixedFeedback"></div></div></div>`;
 mountViewer();if(answer){document.getElementById('mixedAnswer').value=answer.user||'';mixedFeedback(model.part[0],model.part[1],answer)}
 }else if(item.kind==='fill'){
 const w=WMAP.get(item.wid);body.innerHTML='<div class="card" id="sheetBody">'+sheetHTML(w,answer?.user||[],!!answer,answer?.grade||null)+'</div><div class="study-actions"><button id="mixedCheck" class="p" onclick="answerMixedSheet(false)" '+(answer?'disabled':'')+'>Check labels</button><button id="mixedSkip" onclick="answerMixedSheet(true)" '+(answer?'disabled':'')+'>Skip</button></div><div id="mixedFeedback"></div>';
 if(answer)showMixedSheetFeedback(w,answer.grade);
 }else if(item.kind==='card'){
 body.innerHTML=`<div class="card flashcard mixed-card">${visualHTML(q)}<div class="fc" id="mixedCard" role="button" tabindex="0" onclick="revealMixedCard()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();revealMixedCard()}">${esc(q.q)}</div><div id="mixedFeedback">${answer?'':'<p class="m" style="text-align:center">Think of the answer, then tap the card to reveal it.</p>'}</div></div>`;
 if(answer||MX.revealed)revealMixedCard();
 if(answer)mixedFeedback(q.c[q.a],q.ex,answer,q);
 }else{
 const order=MX.order||shuf([0,1,2,3]);MX.order=order;saveStudy('mixed',MX);
 body.innerHTML=`<div class="card question-card">${visualHTML(q)}<div class="question-body"><p><b>${esc(q.q)}</b></p>${order.map(k=>'<button class="c mixed-choice '+(answer?(k===q.a?'ok':answer.selected===k?'no':''):'')+'" data-answer="'+k+'" onclick="answerMixedChoice('+k+')" '+(answer?'disabled':'')+'>'+esc(q.c[k])+'</button>').join('')}<button id="mixedSkip" onclick="recordMixed(false,{skipped:true})" ${answer?'disabled':''}>Skip</button><div id="mixedFeedback"></div></div></div>`;
 if(answer)mixedFeedback(q.c[q.a],q.ex,answer,q)
 }
 renderClock()
}
function answerMixedChoice(k){if(MX.answer)return;const q=itemQ(MX.deck[MX.i]);recordMixed(k===q.a,{selected:k})}
function answerMixedTyped(skip){if(MX.answer)return;const input=document.getElementById('mixedAnswer'),v=input.value.trim(),m=resolveModel(MX.deck[MX.i]);if(!skip&&!v){input.focus();return}const result=skip?{ok:false}:gradeTyped(v,modelAnswerLabels9(m.m,MX.deck[MX.i].part),m.m);recordMixed(result.ok,{user:v,skipped:skip,typo:result.typo})}
function revealMixedCard(){const q=itemQ(MX.deck[MX.i]);MX.revealed=true;saveStudy('mixed',MX);document.getElementById('mixedCard').innerHTML='<div><span class="m">Answer</span><h2>'+esc(q.c[q.a])+'</h2>'+(q.ex?'<p>'+esc(q.ex)+'</p>':'')+'</div>';
 if(!MX.answer)document.getElementById('mixedFeedback').innerHTML='<div class="study-actions"><button class="p" onclick="recordMixed(true,{self:true})">Knew it</button><button onclick="recordMixed(false,{self:true})">Missed it</button></div>'+imageCredits(q)
}
function showMixedSheetFeedback(w,g){document.getElementById('mixedFeedback').innerHTML=sheetResult(w,g)+'<button class="p mixed-next" onclick="nextMixed()">'+(MX.origin==='plan'?'Next →':MX.i+1===MX.deck.length?'See results':'Next question →')+'</button>'}
function answerMixedSheet(skip){if(MX.answer)return;const w=WMAP.get(MX.deck[MX.i].wid),vals=skip?w.fields.map(()=> ''):readSheet(),g=sheetGrade(w,vals);recordMixed(g.points===g.max,{user:vals,grade:g,skipped:skip})}
function recordMixed(ok,extra={}){
 if(MX.answer)return;const item=MX.deck[MX.i],a={ok:!!ok,...extra};MX.answer=a;MX.results.push({item,...a});writeMastery(itemKey(item),!!ok);
 if(item.kind!=='model'&&item.kind!=='fill'){const q=itemQ(item);if(ok)delete miss[q.id];else miss[q.id]=1;save()}
 saveStudy('mixed',MX);
 // Do not recreate WebGL context/model on every answer.
 if(item.kind==='model'){document.getElementById('mixedAnswer').disabled=true;document.getElementById('mixedCheck').disabled=true;document.getElementById('mixedSkip').disabled=true;const m=resolveModel(item);mixedFeedback(m.part[0],m.part[1],a)}
 else if(item.kind==='fill'){const w=WMAP.get(item.wid);document.getElementById('sheetBody').innerHTML=sheetHTML(w,a.user,true,a.grade);document.getElementById('mixedCheck').disabled=true;document.getElementById('mixedSkip').disabled=true;showMixedSheetFeedback(w,a.grade)}
 else{const q=itemQ(item);document.querySelectorAll('.mixed-choice').forEach(b=>{b.disabled=true;const k=+b.dataset.answer;if(k===q.a)b.classList.add('ok');else if(k===a.selected)b.classList.add('no')});const skip=document.getElementById('mixedSkip');if(skip)skip.disabled=true;mixedFeedback(q.c[q.a],q.ex,a,q)}
}
function mixedFeedback(label,ex,a,q){document.getElementById('mixedFeedback').innerHTML='<div class="id-result '+(a.ok?'correct':'incorrect')+'"><strong>'+(a.ok?(a.typo?'Correct — minor typo accepted':'Correct'):a.skipped?'Skipped':a.self?'Review again':'Not quite')+'</strong><h3>'+esc(label)+'</h3>'+(ex?'<p>'+esc(ex)+'</p>':'')+'</div>'+(q?imageCredits(q):'')+'<button class="p mixed-next" onclick="nextMixed()">'+(MX.origin==='plan'?'Next →':MX.i+1===MX.deck.length?'See results':'Next question →')+'</button>'}
function nextMixed(){if(!MX.answer)return;cleanupMixedModel();if(MX.origin==='plan'&&planState?.running&&!clockLeft()){advancePlanBlock();return}MX.i++;MX.answer=null;MX.order=null;MX.revealed=false;saveStudy('mixed',MX);if(MX.i>=MX.deck.length)finishMixed(false);else mixedPage()}
function finishMixed(early){
 if(MX?.origin==='plan'&&planState?.running){
  if(early){advancePlanBlock();return}
  collectPlanResult();if(clockLeft()>0)launchPlanBlock();else advancePlanBlock();return
 }
 if(early&&!confirm('End this session and view the results? Unanswered items will remain ungraded.'))return;cleanupMixedModel();MX.finished=true;MX.i=MX.deck.length;saveStudy('mixed',MX);if(MX.origin==='exam')clearClock('exam');go({v:'mixedresult'})}
function resultText(item){if(item.kind==='fill'){const w=WMAP.get(item.wid);return [w.title,w.fields.map((f,i)=>(i+1)+'. '+f.a).join(' · '),w.ex]}if(item.kind==='model'){const m=resolveModel(item);return [item.model+' — highlighted structure',m?.part[0]||'Unavailable',m?.part[1]||'']}const q=itemQ(item);return [q.q,q.c[q.a],q.ex||'']}
function mixedResults(){
 if(!MX){go({v:'exam'});return}head('Review results');const page=$.querySelector('.page'),r=MX.results,correct=r.filter(a=>a.ok).length,w=r.filter(a=>!a.ok),score=r.length?Math.round(correct/r.length*100):0;
 page.insertAdjacentHTML('beforeend',`<div class="study-results"><div class="card result-hero"><div><span class="m">${esc(MX.title)}</span><h1>${score}%</h1><p>${correct} correct of ${r.length} answered · ${MX.deck.length-r.length} unanswered</p></div><div class="result-ring" style="--result:${score}%"><strong>${correct}/${r.length}</strong></div></div><div class="card"><h2>By format</h2>${Object.keys(FORMATS).map(k=>{let a=r.filter(x=>x.item.kind===k);return a.length?'<div class="result-row"><span>'+FORMATS[k]+'</span><b>'+a.filter(x=>x.ok).length+' / '+a.length+'</b></div>':''}).join('')}<p class="m">Flashcard results are self-reported.</p></div></div><div class="card"><h2>By unit</h2>${Object.keys(U).map(k=>{let a=r.filter(x=>itemUnit(x.item)===k);return a.length?'<div class="result-row"><span>'+U[k]+'</span><b>'+a.filter(x=>x.ok).length+' / '+a.length+'</b></div>':''}).join('')}</div><div class="study-actions">${MX.origin==='plan'?'<button class="p" onclick="completePlanPractice()">Return to plan</button>':'<button class="p" onclick="go({v:\'exam\'})">New exam</button>'}${w.length&&MX.origin!=='plan'?'<button onclick="retryMissedMixed()">Review missed items</button>':''}<button onclick="go({v:\'mastery\'})">View progress</button></div><div class="card"><h2>Items to review (${w.length})</h2>${w.map(a=>{let [prompt,answer,ex]=resultText(a.item);return '<div class="result-missed"><b>'+esc(prompt)+'</b><p>Answer: '+esc(answer)+'</p>'+(ex?'<p class="m">'+esc(ex)+'</p>':'')+'</div>'}).join('')||'<p>No missed items in this session.</p>'}</div>`);
}
function retryMissedMixed(){if(finalActive()){alert('Submit the current final first.');return}const available=new Set(examParts12(Object.keys(U)).map(itemKey));const d=shuf(MX.results.filter(a=>!a.ok).map(a=>a.item).filter(i=>i.kind==='model'?available.has(itemKey(i)):i.kind==='fill'?examSheet12(WMAP.get(i.wid)):examQuestion12(itemQ(i))));if(d.length)beginMixed(d,'exam','Missed items review')}
// Time-budget planner. Due/missed/unmastered fractions drive allocation rather
// than raw bank size, so a large unit doesn't dominate a small one.
function unitNeed(u){
 const keys=BANK.concat(RECALL).filter(q=>examQ10(q)&&q.u===u).map(qkey).concat(builtInParts([u]).map(itemKey),WORKSHEETS.filter(w=>isCore10(w)&&w.u===u).map(wkey)),n=keys.length||1;
 const due=keys.filter(dueKey).length,weak=keys.filter(k=>mastery[k]&&mastery[k].streak===0).length,newItems=keys.filter(k=>!mastery[k]).length,known=keys.filter(mastered).length;
 const weight=1+3*due/n+2*weak/n+newItems/n+(1-known/n)*.5;
 return {u,due,weak,newItems,known,n,weight}
}
function buildPlan(minutes,units){
 const ranked=units.map(unitNeed).sort((a,b)=>b.weight-a.weight),n=ranked.length;if(!n)return [];
 const breaks=Math.min(Math.floor((minutes-1)/30),Math.floor(minutes/10)),active=minutes-5*breaks,recap=active>=20?Math.min(10,Math.max(3,Math.round(active*.12))):0,budget=active-recap;
 let work=[];
 if(budget<3*n){work.push({type:'practice',units:ranked.map(x=>x.u),minutes:budget,title:'Mixed priority review',reason:'Short session: rotate among the selected units.'})}
 else{
  const min=3,spare=budget-n*min,sum=ranked.reduce((s,x)=>s+x.weight,0);
  const allot=ranked.map(x=>({x,time:min+Math.floor(spare*x.weight/sum),rem:spare*x.weight/sum%1}));
  let remaining=budget-allot.reduce((s,a)=>s+a.time,0);for(const a of [...allot].sort((a,b)=>b.rem-a.rem)){if(!remaining)break;a.time++;remaining--}
  for(const {x,time} of allot){
   let left=time;while(left){const length=Math.min(25,left);left-=length;work.push({type:'practice',units:[x.u],minutes:length,title:U[x.u],reason:x.due?x.due+' due item'+(x.due===1?'':'s')+'; include targeted review':x.weak?x.weak+' missed item'+(x.weak===1?'':'s')+'; reinforce weak areas':x.newItems?'Build coverage of unstudied material':'Maintain knowledge with active recall'})}
  }
 }
 if(recap)work.push({type:'recap',units:ranked.map(x=>x.u),minutes:recap,title:'Cumulative recall',reason:'Revisit mistakes first, then check recall across units.'});
 // Fit restorative breaks between study chunks, splitting long schedules when needed.
 if(breaks){const out=[],activeTotal=active;let threshold=activeTotal/(breaks+1),done=0,inserted=0;
  for(const block of work){let left=block.minutes;while(left){if(inserted<breaks&&done>=Math.round(threshold*(inserted+1))){out.push({type:'break',minutes:5,title:'Break',reason:'Practice resumes automatically after five minutes.'});inserted++}
    let cap=inserted<breaks?Math.max(1,Math.round(threshold*(inserted+1))-done):left;
    let m=Math.min(left,cap);out.push({...block,minutes:m});left-=m;done+=m;
  }}while(inserted++<breaks)out.splice(Math.max(0,out.length-1),0,{type:'break',minutes:5,title:'Break',reason:'Take a short break.'});work=out;}
 return work
}
function planPage(){
 head('Study plan');
 const page=$.querySelector('.page');
 if(planState?.running){
  page.insertAdjacentHTML('beforeend','<div id="planOutput"></div><p id="planError" role="alert" hidden></p>');renderPlan();return
 }
 page.insertAdjacentHTML('beforeend',`
 ${clock?.owner==='exam'?`<div class="card"><p>Exam timer running</p><button onclick="go({v:'exam'})">Return to exam</button> <button onclick="clearClock('exam');planPage()">Stop exam timer</button></div>`:''}
 <div id="planOutput"></div>
 <section class="study-builder"><div class="card ten">
 <h2>How much time do you have?</h2>
 <div class="time-input"><input type="number" id="planMinutes" aria-label="Available study time in minutes" min="5" max="240" step="1" value="${planState?.minutes||45}"><span>minutes</span></div>
 <div class="time-presets">${[10,15,30,45,60,90].map(n=>`<button onclick="document.getElementById('planMinutes').value=${n};preview10()">${n} min</button>`).join('')}</div>
 <details><summary>Choose units</summary>${unitChecks('planunit',planState?.units||Object.keys(U))}</details>
 <p id="planError" role="alert" class="error" hidden></p>
 <button class="p" id="auto10" onclick="generatePlan()">Start automatic plan</button>
 <p class="m">Due and missed items get priority. Practice and breaks change automatically. Save &amp; exit pauses the timer.</p></div>
 <div class="card ten" id="preview10" aria-live="polite"></div></section>`);
 page.querySelector('.study-builder').oninput=preview10;
 if(planState?.completed)renderPlan();
 preview10()
}
function preview10(){
 const mins=Number(document.getElementById('planMinutes').value),units=checked('planunit'),panel=document.getElementById('preview10');
 const valid=Number.isInteger(mins)&&mins>=5&&mins<=240&&units.length>0;
 document.getElementById('auto10').disabled=!valid;
 if(!valid){panel.textContent='Choose at least one unit and enter 5–240 whole minutes.';return}
 const blocks=buildPlan(mins,units);
 panel.innerHTML=`<h2>${mins} minute schedule</h2>${blocks.map(b=>`<div class="result-row"><span>${esc(b.title)}</span><b>${b.minutes} min</b></div>`).join('')}<small class="m">${esc(blocks[0].reason)}</small>`
}
function planTick10(){
 if(clock?.owner!=='plan'||!planState?.running||clockLeft()>0||clock.paused||document.hidden)return;
 const practice=S.v==='mixed'&&MX?.origin==='plan';
 if(!practice&&S.v!=='study')return;
 if(practice&&(MX.answer||MX.revealed||$.querySelector('.scratch10:not([hidden])')||Array.from($.querySelectorAll('input,textarea')).some(el=>el.value.trim()))){
  const alert=document.getElementById('mixedTimeAlert');
  if(alert&&!alert.dataset.hold){alert.dataset.hold='1';alert.hidden=false;alert.textContent='Block finished. Finish your answer or skip, then press Next to continue.'}
  return
 }
 if(practice)cleanupMixedModel();
 advancePlanBlock()
}

function generatePlan(){
 if(finalActive()){setNotice('planError','Submit or abandon the active final first.');return}
 const minutes=Number(document.getElementById('planMinutes').value),units=checked('planunit');
 if(!Number.isInteger(minutes)||minutes<5||minutes>240||!units.length){setNotice('planError','Enter 5–240 whole minutes and choose at least one unit.');return}
 if(planState?.running&&!confirm('Replace the active study plan?'))return;
 if(clock?.owner==='exam'){setNotice('planError','Stop the exam timer before creating a study plan.');return}
 if(MX?.origin==='plan'){cleanupMixedModel();MX=null;saveStudy('mixed',null)}
 clearClock('plan');const blocks=buildPlan(minutes,units);planState={minutes,units,blocks,index:0,running:false,completed:false,results:[],used:[]};saveStudy('plan',planState);startPlan();
}
function totalRemaining(){if(!planState)return 0;let n=planState.blocks.slice(planState.index+1).reduce((s,b)=>s+b.minutes,0)*60000;const curr=planState.blocks[planState.index];if(curr)n+=planState.running&&clock?.owner==='plan'?clockLeft():curr.minutes*60000;return n}
function renderPlan(){
 const el=document.getElementById('planOutput');if(!el)return;
 if(!planState){el.innerHTML='<div class="card empty-plan"><h2>Your plan will appear here</h2><p class="m">Generate a timed schedule to begin.</p></div>';return}
 const P=planState,block=P.blocks[P.index],running=P.running&&!P.completed,finished=P.completed;
 const work=P.blocks.filter(b=>b.type!=='break').reduce((s,b)=>s+b.minutes,0),rest=P.minutes-work;
 let actions='';
 if(finished)actions='';
 else if(!running)actions='<button class="p" onclick="startPlan()">Start study session →</button>';
 else actions=(block.type==='break'&&!clock?.paused?'':'<button class="p" onclick="launchPlanBlock()">'+(canResume()&&MX.origin==='plan'?'Resume practice':block.type==='break'?'Resume break':'Open current practice')+'</button>')+'<button onclick="advancePlanBlock()">Complete block / next →</button><button onclick="endPlan()">End plan</button>';
 el.innerHTML=`<div class="section-title"><h2>${finished?'Completed study plan':'Your study plan'}</h2><span class="m">${P.minutes} minutes total</span></div><div class="card plan-summary"><div><span class="m">Active study</span><h2>${work} min</h2></div><div><span class="m">Breaks</span><h2>${rest} min</h2></div><div><span class="m">Blocks completed</span><h2>${P.index} / ${P.blocks.length}</h2></div></div>${running?'<div class="card current-block"><div><span class="m">Current block</span><h2>'+esc(block.title)+'</h2><p>'+block.minutes+' min · '+esc(block.reason)+'</p><p id="studyTimeAlert" class="time-alert" '+(clockLeft()>0?'hidden':'')+'>Time is up. Continue to the next block when ready.</p><p class="m">Planned time remaining: <span id="planRemaining">'+fmtTime(totalRemaining())+'</span></p></div><div class="study-actions">'+actions+'</div></div>':''}<div class="card plan-timeline">${P.blocks.map((b,i)=>{let state=i<P.index?'Complete':i===P.index&&running?'In progress':finished?'Complete':'Upcoming';return '<div class="plan-row '+(i===P.index&&running?'current':'')+'"><div class="plan-index">'+(i<P.index||finished?'✓':i+1)+'</div><div><b>'+esc(b.title)+'</b><p class="m">'+esc(b.reason)+'</p><span class="m">'+state+'</span></div><strong>'+b.minutes+' min</strong></div>'}).join('')}</div>${!running?'<div class="study-actions">'+actions+'</div>':''}${P.results.length?'<div class="card"><h2>Practice results</h2>'+P.results.map(x=>'<div class="result-row"><span>'+esc(x.title)+'</span><b>'+x.correct+' / '+x.answered+'</b></div>').join('')+'</div>':''}`;
}
function startPlan(){
 if(finalActive()){setNotice('planError','Submit or abandon the active final first.');return}
 if(!planState||planState.completed)return;
 if(clock?.owner==='exam'){setNotice('planError','Stop the exam timer first.');return}
 if(canResume()&&MX.origin==='exam'&&!confirm('Replace the unfinished exam with study practice?'))return;
 if(MX?.origin==='exam'){MX=null;saveStudy('mixed',null)}
 planState.running=true;saveStudy('plan',planState);const b=planState.blocks[planState.index];setClock(b.minutes,'plan','Block '+(planState.index+1));launchPlanBlock()
}
function launchPlanBlock(){
 const P=planState;if(!P||!P.running||P.completed)return;const b=P.blocks[P.index];if(clock?.owner!=='plan')setClock(b.minutes,'plan','Block '+(P.index+1));
 if(clock.paused)pauseClock();if(!clockLeft()){advancePlanBlock();return}
 if(b.type==='break'){go({v:'study'});return}
 if(canResume()&&MX.origin==='plan'){resumeMixed();return}
 if(MX?.origin==='plan'&&MX.finished){completePlanPractice();return}
 // Estimated activity count; countdown is authoritative. User can answer at own pace.
 const count=Math.max(2,Math.min(50,Math.round(Math.max(clockLeft(),60000)/55000)));
 const retry=b.type==='recap'?shuf(P.retry||[]).slice(0,count):[];
 let deck=retry.concat(makeMixedDeck(b.units,Object.keys(FORMATS),count-retry.length,true,P.used,false));
 // Once all fresh items have been exhausted, allow a new pass in later blocks.
 if(!deck.length)deck=makeMixedDeck(b.units,Object.keys(FORMATS),count,true,[],false);
 if(!deck.length){go({v:'study'});return}
 P.used.push(...deck.map(itemKey));saveStudy('plan',P);
 beginMixed(deck,'plan','Block '+(P.index+1)+' · '+b.title,count)
}
function collectPlanResult(){
 if(MX?.origin!=='plan')return;
 const P=planState,last=P.results.at(-1),r=last?.index===P.index?last:{index:P.index,title:MX.title,correct:0,answered:0};
 if(r!==last)P.results.push(r);r.correct+=MX.results.filter(x=>x.ok).length;r.answered+=MX.results.length;
 P.retry??=[];for(const x of MX.results){P.retry=P.retry.filter(i=>itemKey(i)!==itemKey(x.item));if(!x.ok)P.retry.push(x.item)}saveStudy('plan',planState);MX=null;saveStudy('mixed',null)
}
function completePlanPractice(){collectPlanResult();go({v:'study'})}
function advancePlanBlock(){
 if(!planState?.running)return;
 if(clockLeft()>0&&!confirm('Finish this block early? The next block will start with its planned duration.'))return;
 cleanupMixedModel();collectPlanResult();clearClock('plan');planState.index++;
 if(planState.index>=planState.blocks.length){planState.running=false;planState.completed=true;saveStudy('plan',planState);go({v:'study'});return}
 saveStudy('plan',planState);setClock(planState.blocks[planState.index].minutes,'plan','Block '+(planState.index+1));launchPlanBlock()
}
function endPlan(){if(!confirm('End the study plan? Your completed answers and mastery history will be kept.'))return;collectPlanResult();clearClock('plan');planState.running=false;planState.completed=false;saveStudy('plan',planState);go({v:'study'})}
setInterval(()=>{const el=document.getElementById('planRemaining');if(el)el.textContent=fmtTime(totalRemaining())},250);
