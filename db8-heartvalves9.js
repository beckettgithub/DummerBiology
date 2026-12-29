// Original flow schematic and practice, based on OpenStax A&P 2e, sections 19.1/19.3.
const VALVES9=[
 {id:'tricuspid',name:'Tricuspid valve',alias:'Right atrioventricular (AV) valve',type:'Atrioventricular',side:'right',leaflets:3,from:'Right atrium',to:'Right ventricle',opens:'Right atrial pressure exceeds right ventricular pressure.',closes:'Right ventricular pressure exceeds right atrial pressure.',note:'Three leaflets. Chordae tendineae and papillary muscles help prevent the leaflets from prolapsing into the atrium during ventricular contraction.'},
 {id:'pulmonary',name:'Pulmonary valve',alias:'Pulmonary semilunar valve',type:'Semilunar',side:'right',leaflets:3,from:'Right ventricle',to:'Pulmonary trunk',opens:'Right ventricular pressure exceeds pressure in the pulmonary trunk.',closes:'Pressure in the pulmonary trunk exceeds right ventricular pressure.',note:'Three semilunar cusps. It prevents blood in the pulmonary trunk from returning to the right ventricle; no chordae tendineae.'},
 {id:'mitral',name:'Bicuspid (mitral) valve',alias:'Left atrioventricular (AV) valve',type:'Atrioventricular',side:'left',leaflets:2,from:'Left atrium',to:'Left ventricle',opens:'Left atrial pressure exceeds left ventricular pressure.',closes:'Left ventricular pressure exceeds left atrial pressure.',note:'Two leaflets (bi = two). Chordae tendineae and papillary muscles prevent prolapse into the left atrium during ventricular contraction.'},
 {id:'aortic',name:'Aortic valve',alias:'Aortic semilunar valve',type:'Semilunar',side:'left',leaflets:3,from:'Left ventricle',to:'Aorta',opens:'Left ventricular pressure exceeds aortic pressure.',closes:'Aortic pressure exceeds left ventricular pressure.',note:'Three semilunar cusps prevent blood in the aorta from returning to the left ventricle; no chordae tendineae.'}
];
const VALVE_PHASE9={
 path:{title:'Flow pathway',description:'Trace the two one-way routes through the heart. All arrows indicate normal forward flow, not simultaneous opening of all four valves.'},
 filling:{title:'Ventricular filling (diastole)',description:'Atrial pressure exceeds ventricular pressure. The tricuspid and mitral valves open; the pulmonary and aortic valves remain closed.'},
 ejection:{title:'Ventricular ejection (systole)',description:'Ventricular pressure exceeds pressure in the pulmonary trunk and aorta. The semilunar valves open; both AV valves remain closed.'},
 closed:{title:'Isovolumetric phases',description:'All four valves are briefly closed just before ejection and just after ejection. Ventricular pressure changes without a change in ventricular volume.'}
};
let valve9State={phase:'path',selected:'mitral',quiz:null};
function valveState9(v,phase=valve9State.phase){
 if(phase==='path')return 'path';if(phase==='closed')return 'closed';
 return (phase==='filling')===(v.type==='Atrioventricular')?'open':'closed';
}
function heartLessonButton9(m){return (m.bp9==='circulatory'||m.n==='Human heart'||m.refAsset?.key.startsWith('heart-'))?'<button onclick="go({v:\'heartvalves\'})">Heart valve lesson</button>':''}
function valveLearnCard9(){return '<article class="card valve-feature9"><div><span class="m">Animal systems · Circulation</span><h2>Heart valves &amp; blood flow</h2><p>Study all four valves, their one-way routes, and when they open and close. Then practise in 3D and test your understanding.</p></div><button class="p" onclick="go({v:\'heartvalves\'})">Study heart valves</button></article>'}
function openValveAtlas9(learn=false){
 const index=MODS.findIndex(m=>m.refAsset?.key==='heart-male');if(index<0){alert('The heart reference is not available yet.');return}
 const model=MODS[index];openUnitModel(index);
 if(learn)loadHRA(model).then(()=>{
  if(S.v!=='c3d'||current()!==model||C.quiz)return;
  const g=learningScopes9(model).find(x=>x.id==='valves');if(g)startLearnDeck9(g.keys,'valves');else learnSetup9('course')
 }).catch(()=>{});
}
function heartValvesPage9(){
 valve9State={phase:'path',selected:'mitral',quiz:null};head('Heart valves & blood flow');
 document.querySelector('.page .top').insertAdjacentHTML('beforeend','<button onclick="go({v:\'unit\',u:\'ani\'})">← Animal systems</button>');
 document.querySelector('.page').insertAdjacentHTML('beforeend',`<div class="card valve-intro9"><div><h2>Four valves, one-way circulation</h2><p>Heart valves open and close passively in response to pressure gradients. They keep blood moving in the correct direction and prevent backflow.</p></div><div class="study-actions"><button onclick="openValveAtlas9(false)">Explore real 3D valve geometry</button><button class="p" onclick="openValveAtlas9(true)">Learn four valves in 3D</button></div></div>
 <div class="valve-layout9"><section class="card valve-board9"><h2>Follow the blood</h2><p class="m">Anatomical right is shown on the left. This is a flow schematic, not a realistic heart cross-section.</p><div class="valve-phase9" role="group" aria-label="Cardiac phase">${Object.entries(VALVE_PHASE9).map(([k,p])=>'<button type="button" data-phase="'+k+'" onclick="setValvePhase9(\''+k+'\')">'+esc(p.title)+'</button>').join('')}</div><div id="valveDiagram9"></div><p id="valvePhaseNote9" class="m"></p></section><aside class="card valve-detail9" id="valveDetail9"></aside></div>
 <section class="card"><h2>Compare all four valves</h2><div class="valve-table9" role="table" aria-label="Valve comparison"><div class="valve-table-row9 valve-table-head9" role="row"><b role="columnheader">Valve</b><b role="columnheader">Forward route</b><b role="columnheader">Type / leaflets</b></div>${VALVES9.map(v=>'<div class="valve-table-row9" role="row"><button role="cell" onclick="selectValve9(\''+v.id+'\')">'+esc(v.name)+'</button><span role="cell">'+esc(v.from)+' → '+esc(v.to)+'</span><span role="cell">'+v.type+' · '+v.leaflets+'</span></div>').join('')}</div><p class="m">AV valves are supported by chordae tendineae and papillary muscles. Semilunar valves are not. S1 (first heart sound) corresponds to AV valve closure; S2 corresponds to semilunar valve closure.</p></section>
 <section class="card valve-quiz9" id="valveQuiz9"><h2>Recall checkpoint</h2><p>Practise valve names, routes, pressure and cardiac-cycle phases in 12 shuffled questions.</p><button class="p" onclick="startValveQuiz9()">Start valve quiz</button></section>
 <p class="m">Reference: <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy" target="_blank" rel="noopener">OpenStax 19.1 · Heart anatomy</a> · <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle" target="_blank" rel="noopener">19.3 · Cardiac cycle</a>. Original simplified teaching schematic.</p>`);
 renderValveLearn9();
}
function setValvePhase9(phase){if(!VALVE_PHASE9[phase])return;valve9State.phase=phase;renderValveLearn9()}
function selectValve9(id){if(!VALVES9.some(v=>v.id===id))return;valve9State.selected=id;renderValveLearn9()}
function valveNode9(v){
 const state=valveState9(v),sel=valve9State.selected===v.id,active=state==='open'||state==='path';
 return '<button class="valve-node9 '+state+(sel?' chosen':'')+'" data-valve="'+v.id+'" aria-pressed="'+sel+'" onclick="selectValve9(\''+v.id+'\')"><span class="valve-gate9" aria-hidden="true"><i></i><i></i></span><strong>'+esc(v.name)+'</strong><small>'+(state==='path'?'↓ Forward path':active?'↓ Open · flow':'Closed · no flow')+'</small></button>'
}
function valveColumn9(side){
 const [av,sl]=VALVES9.filter(v=>v.side===side),right=side==='right';
 return '<div class="valve-column9 '+side+'"><header><strong>'+ (right?'Right heart':'Left heart')+'</strong><small>'+(right?'Oxygen-poor blood':'Oxygen-rich blood')+'</small></header><div class="valve-vessel9">'+(right?'From body · venae cavae':'From lungs · pulmonary veins')+'</div><span class="valve-arrow9" aria-hidden="true">↓</span><div class="valve-chamber9">'+av.from+'</div>'+valveNode9(av)+'<div class="valve-chamber9 ventricle">'+av.to+'</div>'+valveNode9(sl)+'<div class="valve-vessel9">'+sl.to+' → '+(right?'lungs':'body')+'</div></div>'
}
function renderValveLearn9(){
 if(!document.getElementById('valveDiagram9'))return;
 document.querySelectorAll('.valve-phase9 button').forEach(b=>{const active=b.dataset.phase===valve9State.phase;b.classList.toggle('p',active);b.setAttribute('aria-pressed',String(active))});
 document.getElementById('valveDiagram9').innerHTML='<div class="valve-path9">'+valveColumn9('right')+valveColumn9('left')+'</div>';
 document.getElementById('valvePhaseNote9').textContent=VALVE_PHASE9[valve9State.phase].description;
 const v=VALVES9.find(x=>x.id===valve9State.selected),state=valveState9(v);
 document.getElementById('valveDetail9').innerHTML=`<span class="m">Selected structure</span><h2>${esc(v.name)}</h2><p class="m">${esc(v.alias)}</p><div class="valve-route9"><strong>${v.from}</strong><span aria-hidden="true">↓</span><strong>${v.to}</strong></div><div class="valve-facts9"><span><b>${v.leaflets}</b> leaflets</span><span>${esc(v.type)}</span><span>${state==='path'?'One-way route':state==='open'?'Open':'Closed'}</span></div><h3>When it opens</h3><p>${esc(v.opens)}</p><h3>When it closes</h3><p>${esc(v.closes)}</p><h3>Structure &amp; function</h3><p>${esc(v.note)}</p>`;
}
const quizValveName9=v=>v.id==='mitral'?'Mitral valve':v.name;
const valveNames9=VALVES9.map(quizValveName9);
const valveQuestions9=[
 ...VALVES9.map(v=>({q:'Which valve allows blood to pass from the '+v.from.toLowerCase()+' into the '+v.to.toLowerCase()+'?',a:quizValveName9(v),choices:valveNames9,why:v.from+' → '+v.name+' → '+v.to+'.'})),
 ...VALVES9.map(v=>({q:'What is the normal forward blood flow through the '+v.name.toLowerCase()+'?',a:v.from+' → '+v.to,choices:[v.from+' → '+v.to,v.to+' → '+v.from,...VALVES9.filter(x=>x.side!==v.side&&x.type===v.type).flatMap(x=>[x.from+' → '+x.to,x.to+' → '+x.from])],why:'The valve prevents flow in the reverse direction.'})),
 {q:'Which valves open during ventricular filling?',a:'Tricuspid and mitral',choices:['Tricuspid and mitral','Pulmonary and aortic','Tricuspid and aortic','Pulmonary and mitral'],why:'Atrial pressure exceeds ventricular pressure, opening the AV valves.'},
 {q:'Which valves open during ventricular ejection?',a:'Pulmonary and aortic',choices:['Tricuspid and mitral','Pulmonary and aortic','Tricuspid and aortic','Pulmonary and mitral'],why:'Ventricular pressure exceeds downstream arterial pressures, opening the semilunar valves.'},
 {q:'How many heart valves are open during isovolumetric contraction or relaxation?',a:'None',choices:['None','Two','Three','Four'],why:'All four valves are closed; ventricular volume is unchanged while pressure changes.'},
 {q:'Which pressure difference directly opens the bicuspid valve?',a:'Left atrial pressure exceeds left ventricular pressure',choices:['Left atrial pressure exceeds left ventricular pressure','Left ventricular pressure exceeds left atrial pressure','Aortic pressure exceeds left ventricular pressure','Left ventricular pressure exceeds aortic pressure'],why:'Valves open passively because of pressure differences. The bicuspid valve has two leaflets.'}
];
function startValveQuiz9(deck=valveQuestions9){valve9State.quiz={deck:shuf(deck),index:0,correct:0,missed:[],answered:false};renderValveQuiz9()}
function renderValveQuiz9(){
 const s=valve9State.quiz,el=document.getElementById('valveQuiz9');if(!s||!el)return;
 if(s.index===s.deck.length){el.innerHTML='<h2>Checkpoint complete · '+s.correct+' / '+s.deck.length+'</h2><p>'+ (s.missed.length?'Revisit missed directions or phases and try again.':'All questions correct.')+'</p><div class="study-actions">'+(s.missed.length?'<button class="p" onclick="startValveQuiz9(valve9State.quiz.missed)">Retry missed</button>':'')+'<button onclick="startValveQuiz9()">New quiz</button></div>';return}
 const q=s.deck[s.index];s.choices=shuf(q.choices);s.answered=false;
 el.innerHTML='<p class="m">Recall checkpoint · '+(s.index+1)+' of '+s.deck.length+'</p><h2>'+esc(q.q)+'</h2><div class="valve-choices9">'+s.choices.map((x,i)=>'<button data-answer="'+i+'" onclick="checkValveQuiz9('+i+')">'+esc(x)+'</button>').join('')+'</div><div id="valveFeedback9" role="status" aria-live="polite"></div>';
}
function checkValveQuiz9(i){
 const s=valve9State.quiz;if(!s||s.answered||!s.choices[i])return;
 s.answered=true;const q=s.deck[s.index],ok=s.choices[i]===q.a;if(ok)s.correct++;else s.missed.push(q);
 document.querySelectorAll('.valve-choices9 button[data-answer]').forEach((b,j)=>{b.disabled=true;if(s.choices[j]===q.a)b.classList.add('valve-correct9');else if(j===i)b.classList.add('valve-wrong9')});
 document.getElementById('valveFeedback9').innerHTML='<div class="id-result '+(ok?'correct':'incorrect')+'"><strong>'+(ok?'Correct':'Correct answer: '+esc(q.a))+'</strong><p>'+esc(q.why)+'</p></div><button class="p id-next" onclick="valve9State.quiz.index++;renderValveQuiz9()">'+(s.index+1===s.deck.length?'See results':'Next question')+'</button>';
}
