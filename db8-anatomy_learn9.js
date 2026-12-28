// Labelled 3D rehearsal followed by an unlabelled test on the same study set.
function learningScopes9(m){
 if(m.visualOnly||m.referenceOnly&&(!m.b||!m.refMapped?.size))return [];
 const all=m.referenceOnly?[...m.refMapped]:quizKeys10(m),out=[];
 if(hasCourseScope(m)){
  const course=courseHumanKeys(m);if(course.length)out.push({id:'course',name:'SBI3U structures',keys:course});
  if(m.refAsset?.key.startsWith('heart-')){
   const keys=all.filter(k=>/^(tricuspid|mitral|pulmonary|aortic) valve$/i.test(m.P[k][0]));
   if(keys.length===4)out.unshift({id:'valves',name:'Four heart valves',keys});
  }
  if(wholeHuman(m)&&m.layers)for(const [layer,ids] of Object.entries(m.layers)){
   // Keep the course set distinct from all advanced systems.
   const keys=ids.filter(k=>all.includes(k));if(keys.length)out.push({id:'layer:'+layer,name:'Advanced · '+layer,keys});
  }
  out.push({id:'advanced',name:'Advanced anatomy · all structures',keys:all});
 }else out.push({id:'all',name:'All selectable structures',keys:all});
 return out.filter(g=>g.keys.length)
}
function learnModeButton9(m){
 return learningScopes9(m).length?'<button id="learnMode9" onclick="learnSetup9()">Learn structures</button>':''
}
function learnSetup9(preferred){
 const m=current(),groups=learningScopes9(m);if(!groups.length||C.quiz)return;
 const prior=document.getElementById('learnDialog9');if(prior)prior.remove();
 document.body.insertAdjacentHTML('beforeend',`<dialog class="learn-dialog9" id="learnDialog9"><form onsubmit="event.preventDefault();startLearning9()"><div class="learn-dialog-head9"><h2>Learn structures</h2><button type="button" aria-label="Close" onclick="this.closest('dialog').close()">Close</button></div><p class="m">Study a labelled set, type each name while it is visible, then identify the same structures in a shuffled test.</p><label>Study set<select id="learnScope9" onchange="updateLearningSize9()">${groups.map(g=>'<option value="'+escAttr(g.id)+'" '+(preferred===g.id?'selected':'')+'>'+esc(g.name)+' · '+g.keys.length+'</option>').join('')}</select></label><label>Session size<select id="learnSize9"></select></label><button class="p" type="submit">Start learning</button></form></dialog>`);
 const d=document.getElementById('learnDialog9');d.addEventListener('close',()=>d.remove(),{once:true});updateLearningSize9();d.showModal();
}
function updateLearningSize9(){
 const g=learningScopes9(current()).find(x=>x.id===document.getElementById('learnScope9').value),n=g?.keys.length||0,size=document.getElementById('learnSize9');
 const choices=[...new Set([5,10,20].filter(i=>i<n).concat(n))].filter(i=>i>0);
 size.innerHTML=choices.map(i=>'<option value="'+i+'" '+(i===Math.min(10,n)?'selected':'')+'>'+i+(i===n?' · all':' structures')+'</option>').join('');
 if(n>10)size.value='10';
}
function startLearning9(){
 const g=learningScopes9(current()).find(x=>x.id===document.getElementById('learnScope9').value);if(!g)return;
 const n=Math.max(1,Math.min(g.keys.length,+document.getElementById('learnSize9').value||10));
 const m=current(),keys=shuf(g.keys).sort((a,b)=>{const rank=k=>dueKey(partKey(m,k))?0:mastery[partKey(m,k)]?2:1;return rank(a)-rank(b)}).slice(0,n);
 document.getElementById('learnDialog9').close();startLearnDeck9(keys,g.id)
}
function startLearnDeck9(keys,scope='all'){
 keys=[...new Set(keys)].filter(k=>current().P[k]);if(!keys.length||current().visualOnly)return;
 stopSpeech();rememberCatalog();C.quiz=true;C.focus=false;resetModelState();
 C.idScope=scope==='course'?'course':'advanced';
 C.idLearn={phase:'rehearse',scope,keys:[...keys],repeated:0};C.idDueOnly=false;C.idDeck=[...keys];C.idIndex=0;C.idCorrect=0;C.idResults=[];C.idAnswered=false;C.idComplete=false;C.tg=keys[0];
 identifyPage();
}
function identifyPhaseLabel9(m){
 if(C.idLearn)return C.idLearn.phase==='rehearse'?'Learn · labelled rehearsal':'Learn · recall test';
 return hasCourseScope(m)?(C.idScope==='course'?'SBI3U identification':'Advanced anatomy'):'Structure identification'
}
function learnPrompt9(el,m){
 const l=C.idLearn,part=quizPart10(m,C.tg),total=C.idDeck.length;
 const phase=document.getElementById('idPhaseLabel');if(phase)phase.textContent=identifyPhaseLabel9(m);
 if(C.idComplete){
  const missed=C.idResults.filter(r=>!r.ok);
  el.innerHTML=`<div class="id-summary"><span class="m">Learning session complete</span><h1>${C.idCorrect} / ${total}</h1><p>You repeated ${l.repeated} of ${l.keys.length} names before completing the unlabelled recall test.</p><div class="id-missed">${missed.map(r=>'<p><b>'+esc(quizPart10(m,r.id)[0])+'</b><br><span class="m">'+esc(quizPart10(m,r.id)[1])+'</span></p>').join('')||'<p>Every structure recalled correctly.</p>'}</div><div class="study-actions">${missed.length?'<button class="p" onclick="retryLearn9(true)">Relearn missed structures</button>':''}<button onclick="retryLearn9(false)">Repeat this set</button><button onclick="newLearnSet9()">New set</button><button onclick="leaveIdentify()">Back to atlas</button></div></div>`;
  return true;
 }
 if(l.phase==='test')return false;
 el.innerHTML=`<div class="id-question learn-question9"><div class="id-counter"><span>Learn ${C.idIndex+1} of ${total}</span><span>Step 1 of 2</span></div><div class="learn-phases9"><span class="active">1 · Rehearse</span><span>2 · Recall test</span></div><p class="m">Study the highlighted structure.</p><h1 id="learnName9">${esc(part[0])}</h1><p>${esc(part[1])}</p><button type="button" class="learn-hear9" onclick="speakText(current().P[C.tg][0])">Hear name</button><form onsubmit="event.preventDefault();checkLearning9()"><label for="idAnswer">Repeat the name</label><input id="idAnswer" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Type its name as shown" required><div class="id-actions"><button class="p" id="learnRepeat9" type="submit">Check repetition</button><button type="button" onclick="skipLearning9()">Skip rehearsal</button></div></form><div id="learnFeedback9" role="status" aria-live="polite"></div><p class="m">Rehearsal is ungraded. The test hides names and definitions.</p></div>`;
 return true
}
function checkLearning9(){
 const l=C.idLearn,field=document.getElementById('idAnswer'),part=quizPart10(current(),C.tg);if(!l||l.phase!=='rehearse'||C.idAnswered||!field.value.trim())return;
 const result=gradeTyped(field.value,modelAnswerLabels9(current(),C.tg),current());
 const feedback=document.getElementById('learnFeedback9');
 if(!result.ok){feedback.innerHTML='<div class="id-result incorrect">Try again. Copy the displayed name carefully.</div>';field.focus();return}
 C.idAnswered=true;l.repeated++;field.disabled=true;document.getElementById('learnRepeat9').disabled=true;
 feedback.innerHTML='<div class="id-result correct">'+(result.typo?'Name repeated — minor typo accepted.':'Name repeated correctly.')+'</div><button class="p id-next" onclick="nextLearning9()">'+(C.idIndex+1===C.idDeck.length?'Start recall test':'Next structure →')+'</button>';
}
function skipLearning9(){if(C.idLearn?.phase==='rehearse')nextLearning9()}
function nextLearning9(){
 const l=C.idLearn;if(!l||l.phase!=='rehearse')return;stopSpeech();C.idIndex++;C.idAnswered=false;
 if(C.idIndex>=C.idDeck.length){
  l.phase='test';C.idDeck=shuf(l.keys);C.idIndex=0;C.idCorrect=0;C.idResults=[];
 }
 C.tg=C.idDeck[C.idIndex];document.querySelector('.id-progress>div').style.width=(100*C.idIndex/C.idDeck.length)+'%';
 highlightTarget(C.tg);identifyPrompt()
}
function retryLearn9(missed){const l=C.idLearn;if(!l)return;const keys=missed?C.idResults.filter(r=>!r.ok).map(r=>r.id):l.keys;startLearnDeck9(shuf(keys),l.scope)}
function newLearnSet9(){const scope=C.idLearn?.scope;leaveIdentify();learnSetup9(scope)}
