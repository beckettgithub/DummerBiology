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
 return {render,unitLinks,launch,start,bank,groups,sample,step,next,jump,summary,lock,submit,grade,mark,
  write(v){current().text=v;save();progress()},choose(v){current().choice=v;save();progress()},flag(){current().flag=!current().flag;render()}};
})();
