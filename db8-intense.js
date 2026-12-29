// Question order and option order are persisted separately from the static keys.
const Deep=(()=>{
 const groups=[], bank=[];
 let group;
 for(const line of intenseText.trim().split('\n')){
  if(line.startsWith('@')){
   group={u:line.slice(1,4),title:line.slice(5),ids:[]};
   groups.push(group);continue;
  }
  const [left,right]=line.split('|'),[stem,...choices]=left.split('~');
  const media=stem.match(/^#(\S+) /)?.[1],sheet=WORKSHEETS.find(w=>w.id===media);
  const rubric=right.split(';');
  if(sheet)rubric.unshift(...sheet.fields.map((f,i)=>(i+1)+'. '+f.a));
  const id=bank.length;
  group.ids.push(id);
  bank.push({id,u:group.u,topic:group.title,prompt:stem.replace(/^#\S+ /,''),choices,media,sheet,rubric});
 }
 const sessions={},key=u=>'dummer-intensive-1-'+u;
 let state,storageOK=true;
 function load(u){
  if(!sessions[u])sessions[u]=readLocalJSON(key(u),null);
  return sessions[u];
 }
 function save(){
  try{localStorage.setItem(key(state.u),JSON.stringify(state));storageOK=true}
  catch{storageOK=false}
  const msg=document.getElementById('deepSave');
  if(msg)msg.textContent=storageOK?'Saved on this device':'Storage unavailable · keep this tab open';
 }
 function sample(u){
  const chosen=[];
  for(const g of groups){
   if(u!=='all'&&u!==g.u)continue;
   const pool=shuf(g.ids);
   // Preserve practical coverage and a mix of item types in every course paper.
   const keep=pool.filter(i=>bank[i].sheet||bank[i].prompt.startsWith('From memory inventory'));
   for(const test of [q=>q.media&&!q.sheet,q=>q.choices.length]){
    const id=pool.find(i=>test(bank[i]));
    if(id!=null&&!keep.includes(id)&&keep.length<4)keep.push(id);
   }
   chosen.push(...(u==='all'?[...keep,...pool.filter(i=>!keep.includes(i))].slice(0,4):pool));
  }
  let slots=[];
  return shuf(chosen).map(id=>{
   const q=bank[id],a={id,text:'',marks:[]};
   if(q.choices.length){
    if(!slots.length)slots=shuf([0,1,2,3]);
    a.options=shuf([1,2,3]);a.options.splice(slots.pop(),0,0);
   }
   return a;
  });
 }
 function start(u,fresh=false){
  const old=load(u);
  if(fresh&&old&&!confirm('Replace this session and its marks with a new paper?'))return;
  state=sessions[u]=(!fresh&&old)||{u,items:sample(u),i:0,submitted:false};
  go({v:'intense',u});
 }
 const btn=(label,action,primary=false)=>'<button class="'+(primary?'p':'')+'" onclick="Deep.'+action+'">'+label+'</button>';
 const name=u=>u==='all'?'Intense exam':'Intense review · '+U[u];
 function launch(u){
  const a=load(u),n=u==='all'?200:100;
  return '<div class="card final-banner"><div><h2>'+name(u)+'</h2><p class="m">'+n+' questions · '+(u==='all'?'40 per unit · mark after submission':'mark each response against a checklist')+' · untimed</p>'+(a?'<small>'+a.items.filter(done).length+' answered · '+a.items.filter(x=>x.graded).length+' marked</small>':'')+'</div><div class="study-actions">'+btn(a?'Resume':'Start','start(\''+u+'\')',true)+(a?btn('New paper','start(\''+u+'\',true)'):'')+'</div></div>';
 }
 const done=a=>a.text.trim().length>0&&(!a.options||a.choice!=null);
 const current=()=>state.items[state.i];
 const revealed=a=>state.submitted||a.lock;
 const total=a=>bank[a.id].rubric.length+Number(!!a.options);
 const points=a=>a.marks.filter(Boolean).length+Number(a.choice===0);
 function progress(){document.querySelector('.deepPaper progress').value=state.items.filter(done).length}
 function jump(i){state.i=+i;state.summary=false;render();window.scrollTo(0,0)}
 function step(dir){jump((state.i+dir+state.items.length)%state.items.length)}
 function next(){
  for(let j=1;j<=state.items.length;j++){
   const i=(state.i+j)%state.items.length,a=state.items[i];
   if(state.u==='all'&&!state.submitted?!done(a):!a.graded)return jump(i);
  }
  summary();
 }
 function summary(){state.summary=true;render();window.scrollTo(0,0)}
 function submit(){
  const missing=state.items.filter(a=>!done(a)).length;
  if(!confirm('Submit the entire paper? '+missing+' incomplete. Responses will be locked and blank questions will score zero.'))return;
  state.submitted=true;
  for(const a of state.items)if(!a.text.trim()&&a.choice==null)a.graded=true;
  next();
 }
 function lock(){
  if(!done(current())&&!confirm('Reveal the key and lock this incomplete response?'))return;
  current().lock=true;render();
 }
 function grade(){current().graded=true;next()}
 function mark(i,v){
  const a=current();a.marks[i]=v;save();
  document.getElementById('deepPoints').textContent=points(a)+' / '+total(a);
 }
 function picture(q,show){
  if(!q.media)return '';
  let fig,credit;
  if(q.sheet){
   const img=WORKSHEET_ASSETS[q.media];
   fig='<div class="sheet-image"><img alt="Numbered assessment figure" src="'+img.src+'">'+img.masks.map(([x,y,w,h,n])=>'<span class="sheet-mask '+(n?'numbered':'')+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%">'+(n?'<span class="sheet-marker9">'+n+'</span>':'')+'</span>').join('')+'</div>';
   credit=sheetCredit(q.sheet);
  }else{
   const m=intenseMedia[q.media]||QUIZ_ASSETS[q.media];
   fig='<img class="deepSpecimen" alt="Specimen for identification" src="'+m.src+'">';
   credit='<small><a target="_blank" rel="noopener" href="'+m.url+'">'+esc(m.credit)+'</a>'+(intenseMedia[q.media]?' · OpenStax, Biology / Concepts of Biology · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>':'')+'</small>';
  }
  return '<div class="worksheet-figure"><button class="sheet-zoom9" onclick="sheetZoom9(this)">Enlarge diagram</button><div class="sheet-scroll9">'+fig+'</div>'+(show?credit:'')+'</div>';
 }
 function overview(){
  const all=state.items,marked=all.filter(a=>a.graded),pending=state.u==='all'&&!state.submitted;
  const score=rows=>Math.round(100*rows.reduce((s,a)=>s+points(a)/total(a),0)/rows.length)+'%';
  let out='<h2>'+all.filter(done).length+' of '+all.length+' answered</h2>';
  if(!pending){
   out+='<p>'+marked.length+' marked · '+(marked.length?score(marked)+' on marked questions · equal weight per question':'Check your responses against the marking guide')+'</p>';
   out+=groups.map(g=>{
    const rows=marked.filter(a=>g.ids.includes(a.id));
    return rows.length?'<div class="deepRow"><span>'+g.title+' ('+rows.length+')</span><b>'+score(rows)+'</b></div>':'';
   }).join('');
  }
  out+='<div class="study-actions">'+btn('Back to paper','jump('+state.i+')')+btn(pending?'Next incomplete':'Next unmarked','next()',true)+(pending?btn('Submit exam','submit()'):'')+'</div><p class="m">✓ Complete · ! Missed marks · ☆ Flagged · – Incomplete</p><div class="deepMap">';
  return out+all.map((a,i)=>btn((i+1)+' '+((a.flag?'☆':'')+(a.graded?(points(a)<total(a)?'!':'✓'):done(a)?'✓':'–')),'jump('+i+')',i===state.i)).join('')+'</div>';
 }
 function question(){
  const a=current(),q=bank[a.id],show=revealed(a),exam=state.u==='all';
  let out='<div class="deepRow"><strong>Question '+(state.i+1)+' / '+state.items.length+'</strong>'+btn(a.flag?'★ Flagged':'☆ Flag','flag()')+'</div><progress aria-label="Questions answered" max="'+state.items.length+'" value="'+state.items.filter(done).length+'"></progress>';
  out+='<h2>'+esc(q.prompt)+'</h2>'+picture(q,show);
  if(a.options)out+='<fieldset><legend>Choose one and justify it below.</legend>'+a.options.map((v,i)=>'<label><input type="radio" name="deepOption" '+(show?'disabled ':'')+(a.choice===v?'checked ':'')+'onchange="Deep.choose('+v+')">'+String.fromCharCode(65+i)+'. '+esc(q.choices[v])+'</label>').join('')+'</fieldset>';
  out+='<label for="deepText">'+(show?'Your response':'Answer every part. Show your reasoning.')+'</label><textarea id="deepText" rows="5" spellcheck="false" autocomplete="off" '+(show?'readonly':'')+' oninput="Deep.write(this.value)">'+esc(a.text)+'</textarea>';
  if(show){
   out+='<h3>Mark your work · <span id="deepPoints">'+points(a)+' / '+total(a)+'</span></h3><p class="m">Tick each point you earned. Accept equivalent wording.'+(a.options?' Choice scored automatically.':'')+'</p>';
   if(a.options)out+='<strong>'+(a.choice===0?'✓ Correct':'Correct choice')+' · '+esc(q.choices[0])+'</strong>';
   out+=q.rubric.map((p,i)=>'<label><input type="checkbox" '+(a.marks[i]?'checked ':'')+(!a.text.trim()?'disabled ':'')+'onchange="Deep.mark('+i+',this.checked)">'+esc(p)+'</label>').join('');
  }
  out+='<div class="study-actions">'+btn('Previous','step(-1)')+btn('Overview','summary()')+btn('Next','step(1)')+(show?btn('Save marks & continue','grade()',true):exam?btn('Submit exam','submit()'):btn('Lock & check','lock()',true))+'</div>';
  return out;
 }
 function unitLinks(){
  return '<details class="card"><summary>Intense unit reviews · 100 questions each</summary><div class="study-actions">'+Object.keys(U).map(u=>btn(U[u]+(load(u)?' · Resume':''),"start('"+u+"')")).join('')+'</div></details>';
 }
 function render(){
  state=load(S.u);
  head(name(S.u));save();
  $.querySelector('.page').insertAdjacentHTML('beforeend','<section class="card deepPaper"><div class="deepRow"><small id="deepSave">'+(storageOK?'Saved on this device':'Storage unavailable · keep this tab open')+'</small><button onclick="go({v:S.u===\'all\'?\'exam\':\'unit\',u:S.u})">Exit</button></div>'+(state.summary?overview():question())+'</section>');
 }
 return {picture,render,unitLinks,launch,start,bank,groups,sample,step,next,jump,summary,lock,submit,grade,mark,
  write(v){current().text=v;save();progress()},choose(v){current().choice=v;save();progress()},flag(){current().flag=!current().flag;render()}};
})();

// A separate session keeps legacy written papers and the five unit reviews intact.
const Auto12=(()=>{
 const key='dummer-auto-exam-12';
 let state=readLocalJSON(key,null),saved=true;
 const phyla=['Porifera','Cnidaria','Platyhelminthes','Nematoda','Mollusca','Arthropoda','Annelida','Echinodermata','Chordata'];
 const plants=['Liverwort','Hornwort','Moss','Club moss','Horsetail'];
 const button=(label,action,primary=false)=>'<button class="'+(primary?'p':'')+'" onclick="Auto12.'+action+'">'+label+'</button>';
 function specimen(index,u){
  const names=u==='bio'?phyla:plants,correct=names[u==='bio'?index:index-9];
  // Keep all three worm phyla together and compare nonvascular plants directly.
  const peers=u==='bio'?['Platyhelminthes','Nematoda','Annelida']:['Liverwort','Hornwort','Moss'];
  const near=peers.includes(correct)?peers.filter(n=>n!==correct):[];
  const rest=names.filter(n=>n!==correct&&!near.includes(n));
  return {u,kind:'specimen',media:index,c:[correct,...near,...shuf(rest).slice(0,3-near.length)],a:0,
   q:u==='bio'?'Which animal phylum is shown?':'Which plant group is shown?'};
 }
 function deck(){
  const out=[];
  for(const u of Object.keys(U)){
   const rows=[];
   if(u==='bio')for(let i=0;i<9;i++)rows.push(specimen(i,u));
   if(u==='pla')for(let i=9;i<14;i++)rows.push(specimen(i,u));
   // One numbered target per published plate. Avoid multi-field assignments.
   for(const w of WORKSHEETS.filter(w=>w.u===u&&w.asset&&examSheet12(w))){
    const labels=[...new Set(WORKSHEET_ASSETS[w.asset].masks.map(m=>m[4]).filter(n=>n&&w.fields[n-1]))];
    const n=shuf(labels)[0];
    if(n)rows.push({kind:'label',u,wid:w.id,n});
   }
   const models=shuf(examParts12([u]));
   for(const name of new Set(models.map(x=>x.model)))rows.push(models.find(x=>x.model===name));
   rows.push(...models.filter(x=>!rows.includes(x)).slice(0,Math.max(0,6-rows.filter(x=>x.kind==='model').length)));
   const pool=uniqueQuestions9(shuf(BANK.filter(q=>q.u===u&&!q.cut&&examQuestion12(q)&&q.c.length===4&&new Set(q.c).size===4&&!q.c.some(t=>/\b(above|below|both [a-d] and [a-d])\b/i.test(t)))));
   const used=new Set();
   function take(q){
    const k=q.q.toLowerCase().replace(/[^a-z0-9]/g,'')+(q.visuals?.length?'|'+q.c[q.a]:'');
    if(used.has(k)||rows.length>=40)return;
    used.add(k);rows.push({kind:q.visuals?.length?'visual':'text',qid:q.id,u});
   }
   pool.filter(q=>q.visuals?.length).slice(0,5).forEach(take);
   const sections=new Map();
   for(const q of pool.filter(q=>!q.visuals?.length)){
    if(!sections.has(q.s))sections.set(q.s,[]);
    sections.get(q.s).push(q);
   }
   while(rows.length<40&&[...sections.values()].some(a=>a.length)){
    for(const list of shuf([...sections.values()]))if(list.length)take(list.pop());
   }
   if(rows.length<40)pool.forEach(take);
   if(rows.length!==40)throw Error('Insufficient questions for '+u);
   out.push(...rows);
  }
  const items=shuf(out),mc=items.filter(x=>x.c||x.qid);
  const positions=shuf(mc.map((_,i)=>i%4));
  for(const x of mc){
   const q=x.c?x:itemQ(x);
   x.order=shuf([0,1,2,3].filter(k=>k!==q.a));x.order.splice(positions.pop(),0,q.a);
  }
  return items;
 }
 const answered=x=>x.order?Number.isInteger(x.answer):!!x.answer?.trim();
 const count=()=>state.items.filter(answered).length;
 function save(){
  try{localStorage.setItem(key,JSON.stringify(state));saved=true}catch{saved=false}
  const el=document.getElementById('autoSave');
  if(el)el.textContent=saved?'Saved on this device':'Storage full · keep this tab open';
 }
 function launch(){
  return '<div class="card final-banner"><div><h2>Intense exam</h2><p>200 questions · 40 per unit · untimed</p><p class="m">Multiple choice and short identification. Automatic grading on submission.</p>'+
   (state?'<strong>'+(state.submitted?score(state.items)+' / 200':count()+' answered')+'</strong>':'')+'</div><div class="study-actions">'+button(state?state.submitted?'View results':'Resume':'Start','start()',true)+(state?button('New paper','start(true)'):'')+'</div></div>'+
   (readLocalJSON('dummer-intensive-1-all',null)?'<details class="card"><summary>Previous written exam · self-marked</summary>'+Deep.launch('all')+'</details>':'');
 }
 function start(fresh=false){
  if(finalActive()){alert('Finish the timed final first.');return}
  if(fresh&&state&&!confirm('Replace this 200-question exam and its results?'))return;
  if(!state||fresh)state={items:deck(),i:0,submitted:false};
  save();go({v:'auto12'});
 }
 function grade(x){
  if(!answered(x))return {ok:false};
  if(x.order)return {ok:x.answer===(x.c?x:itemQ(x)).a};
  if(x.kind==='label')return sheetAnswer(WMAP.get(x.wid).fields[x.n-1],x.answer,false);
  const m=resolveModel(x);
  return m?gradeTyped(x.answer,modelAnswerLabels9(m.m,x.part),m.m):{ok:false};
 }
 const score=items=>items.filter(x=>x.ok).length;
 function submit(){
  if(state.submitted)return;
  if(!confirm('Submit for automatic marking? '+(200-count())+' unanswered questions will score zero.'))return;
  for(const x of state.items){
   const g=grade(x);x.ok=!!g.ok;x.typo=!!g.typo;
  }
  state.submitted=true;jump(-1);
 }
 function jump(i){state.i=i;save();render();window.scrollTo(0,0)}
 function answer(v){
  if(state.submitted)return;
  state.items[state.i].answer=v;save();
  document.getElementById('autoCount').textContent=count()+' / 200 answered';
  document.querySelector('.deepPaper progress').value=count();
 }
 function flag(b){const x=state.items[state.i];x.flag=!x.flag;b.textContent=x.flag?'★ Flagged':'☆ Flag';save()}
 function overview(){
  const items=state.items;
  let out='<h2>'+count()+' / 200 answered</h2>';
  if(state.submitted){
   out='<h2>'+score(items)+' / 200 · '+score(items)/2+'%</h2>'+out;
   for(const u of Object.keys(U))out+='<div class="deepRow"><span>'+U[u]+'</span><strong>'+score(items.filter(x=>x.u===u))+' / 40</strong></div>';
   if(score(items)<200)out+=button('Review mistakes','miss()',true);
  }else{
   const i=items.findIndex(x=>!answered(x));
   out+=button('Return to questions','jump('+(i<0?0:i)+')')+button('Submit exam','submit()',true);
  }
  return out+'<p class="m">'+(state.submitted?'✓ Correct · × Missed':'✓ Answered · – Blank')+' · ★ Flagged</p><div class="deepMap">'+items.map((x,i)=>button((i+1)+' '+(x.flag?'★':'')+(state.submitted?x.ok?'✓':'×':answered(x)?'✓':'–'),'jump('+i+')')).join('')+'</div>';
 }
 function miss(){
  for(let j=1;j<=200;j++){const i=(state.i+j)%200;if(!state.items[i].ok)return jump(i)}
 }
 function render(){
  cleanupMixedModel();head('Intense exam');
  const i=state.i,x=state.items[i],locked=state.submitted;
  let out='<div class="deepRow"><small id="autoSave">'+(saved?'Saved on this device':'Storage unavailable')+'</small><button onclick="go({v:\'exam\'})">Save & exit</button></div>';
  if(!x)out+=overview();
  else{
   const q=x.c?x:itemQ(x),w=x.kind==='label'?WMAP.get(x.wid):null,m=x.kind==='model'?resolveModel(x):null;
   out+='<div class="deepRow"><strong>'+(i+1)+' / 200 · '+U[x.u]+'</strong><button onclick="Auto12.flag(this)">'+(x.flag?'★ Flagged':'☆ Flag')+'</button></div><span id="autoCount">'+count()+' / 200 answered</span><progress max="200" value="'+count()+'"></progress>';
   let expected='';
   if(q){
    out+='<h2>'+esc(q.q)+'</h2>'+(x.c?Deep.picture({media:String(x.media)},locked):visualHTML(q));
    expected=q.c[q.a];
    out+='<fieldset><legend>Select one answer</legend>'+x.order.map((k,j)=>'<label><input type="radio" name="choice12" '+(locked?'disabled ':'')+(x.answer===k?'checked ':'')+'onchange="Auto12.answer('+k+')">'+String.fromCharCode(65+j)+'. '+esc(q.c[k])+'</label>').join('')+'</fieldset>';
   }else{
    if(w){
     expected=w.fields[x.n-1].a;
     out+='<h2>Identify number '+x.n+'.</h2>'+Deep.picture({sheet:w,media:w.asset},locked);
    }else if(m){
     expected=m.part[0];
     out+='<h2>Name the gold structure.</h2><div class="mixed-scene"><div class="viewport"><div class="stage" id="st"></div><div class="stage-top"><button onclick="resetCamera()">Reset view</button></div></div></div>';
    }
    out+='<label for="short12">Your answer</label><input id="short12" style="width:100%;height:46px;padding:10px;font-size:16px" type="text" maxlength="180" autocomplete="off" spellcheck="false" '+(locked?'readonly ':'')+'value="'+escAttr(x.answer||'')+'" oninput="Auto12.answer(this.value)">';
   }
   if(locked)out+='<p><strong>'+(x.ok?x.typo?'Correct · minor typo accepted':'Correct':answered(x)?'Incorrect':'Unanswered')+'</strong> · '+esc(expected)+'</p>'+(q?.ex?'<p>'+esc(q.ex)+'</p>':'')+(q?.visuals?imageCredits(q):'');
   out+='<div class="study-actions">'+(i?button('Previous','jump('+(i-1)+')'):'')+button(locked?'Results':'Overview','jump(-1)')+(i<199?button('Next','jump('+(i+1)+')',true):'')+(locked?(score(state.items)<200?button('Next mistake','miss()'):''):button('Submit exam','submit()'))+'</div>';
  }
  $.querySelector('.page').insertAdjacentHTML('beforeend','<section class="card deepPaper">'+out+'</section>');
  if(x?.kind==='model'){
   const m=resolveModel(x);if(!m)return;
   C.m=m.i;resetModelState();C.quiz=true;C.tg=x.part;C.idIndex=0;C.idComplete=false;mountViewer()
  }
 }
 return {start,launch,render,jump,answer,submit,flag,miss,deck,grade};
})();
