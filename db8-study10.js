const store10=(k,d)=>{try{return JSON.parse(localStorage.getItem('db10-'+k))??d}catch{return d}};
function put10(k,v){try{localStorage.setItem('db10-'+k,JSON.stringify(v));return true}catch{return false}}
function terms10(){
 const terms=RECALL.map(q=>({name:q.c[0],u:q.u,desc:q.q.replace('_____',q.c[0]),alt:q.c.slice(1),id:q.id,section:q.s}));
 for(const [i,m] of MODS.entries()){
  if(m.referenceOnly||m.visualOnly||m.imported&&!m.curated||m.bodyKind==='Skeletal'||m.bodyKind==='Muscular')continue;
  const u=m.unit||({animal:'ani',plant:'pla',division:'gen'}[m.category]||'bio');
  for(const [part,[name,desc]] of Object.entries(m.P))if(desc&&desc.length>18)terms.push({name,desc,u,i,part,alt:[],model:m.n})
 }
 const seen=new Set();return terms.filter(t=>{const k=t.u+'|'+t.name.toLowerCase()+'|'+t.desc;if(!U[t.u]||seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>a.name.localeCompare(b.name))
}
function tools10(){
 return `<div class="tools10">${[['adaptive','Personal review','Pick up due and missed questions'],['micro','Virtual microscope','Inspect 10 real micrographs'],['dictionary','Encyclopedia','Look up terms and explore structures'],['offline','Offline study','Save the app or download a unit']].map(([v,t,d])=>`<button onclick="go({v:'${v}'})"><strong>${t} ↗</strong><small>${d}</small></button>`).join('')}</div>`
}
function hub10(){head('Study tools',1);$.querySelector('.page').insertAdjacentHTML('beforeend',tools10()+lab9ProgressHTML()+readinessHTML())}
function filter10(u=''){return '<option value="">All units</option>'+Object.keys(U).map(k=>'<option value="'+k+'" '+(u===k?'selected':'')+'>'+U[k]+'</option>').join('')}
let entries10=[],star10=new Set(store10('stars',[]));
function entryKey10(t){return t.u+'/'+t.name+'/'+(t.model||t.id)}
function starEntry10(i){const k=entryKey10(entries10[i]);if(star10.has(k))star10.delete(k);else star10.add(k);put10('stars',[...star10]);search10()}
function termModel10(i){const t=entries10[i];openUnitModel(t.i);if(CUR&&lastModel===t.i){choose(t.part);focusPart(t.part)}}
function termPractice10(i){const t=entries10[i],q=RECALL.find(x=>x.id===t.id);if(q)go({v:'run',u:q.u,mode:'typed',deck:[q],i:0,ok:0,bad:[]})}
function dictionary10(){
 head('Biology encyclopedia',1);entries10=terms10();
 $.querySelector('.page').insertAdjacentHTML('beforeend',`<div class="card ten"><div class="study-actions"><input class="search" id="term10" type="search" placeholder="Search terms, synonyms and definitions" aria-label="Search encyclopedia" oninput="search10()"><select id="unit10" aria-label="Unit" onchange="search10()">${filter10(S.u)}</select><label><input type="checkbox" id="stars10" onchange="search10()"> Saved</label></div><p id="count10" class="m" role="status"></p></div><div id="entries10" class="grid"></div><button id="more10" onclick="search10(true)">Show more</button>`);search10()
}
function search10(more=false){
 const q=cleanAnswer9(document.getElementById('term10').value),u=document.getElementById('unit10').value,fav=document.getElementById('stars10').checked;
 S.limit=more?(S.limit||24)+24:24;
 const list=entries10.map((t,i)=>({t,i})).filter(({t})=>(!u||u===t.u)&&(!fav||star10.has(entryKey10(t)))&&(!q||cleanAnswer9([t.name,t.desc,t.model,...t.alt,...(answerGroups9().get(cleanAnswer9(t.name))||[])].join(' ')).includes(q)));
 if(q)list.sort((a,b)=>Number(cleanAnswer9(b.t.name).startsWith(q))-Number(cleanAnswer9(a.t.name).startsWith(q)));
 document.getElementById('count10').textContent=list.length+' matches · '+entries10.length+' entries';
 document.getElementById('more10').hidden=list.length<=S.limit;
 document.getElementById('entries10').innerHTML=list.slice(0,S.limit).map(({t,i})=>`<article class="card ten"><small class="m">${U[t.u]} · ${esc(t.model||SEC.find(x=>x[1]===t.section)?.[2]||'Recall')}</small><h2>${esc(t.name)}</h2><p>${esc(t.desc)}</p>${t.alt.length?'<p class="m">Also accepted · '+t.alt.map(esc).join(', ')+'</p>':''}<div class="study-actions"><button onclick="starEntry10(${i})" aria-pressed="${star10.has(entryKey10(t))}">${star10.has(entryKey10(t))?'★ Saved':'☆ Save'}</button><button onclick="speakText(entries10[${i}].desc)">Listen</button>${t.id?'<button onclick="termPractice10('+i+')">Practise</button>':'<button onclick="termModel10('+i+')">View in 3D</button>'}</div></article>`).join('')||'<p>No matches. Try a shorter term or another unit.</p>'
}
function adaptive10(){
 head('Personal review',1);
 $.querySelector('.page').insertAdjacentHTML('beforeend',`<section class="card ten"><h2>What needs practice?</h2><p>Due items come first, followed by missed questions, new topics and developing skills. The selection adapts to your saved attempts after each session.</p><div class="study-actions"><select id="unit10" aria-label="Unit" onchange="recommend10()">${filter10(S.u)}</select><select aria-label="Session length" id="size10" onchange="recommend10()">${[5,10,15,20,30].map(n=>'<option '+(n===10?'selected':'')+' value="'+n+'">'+n+' items</option>').join('')}</select></div><div id="selection10"></div><button class="p" onclick="startAdaptive10()">Start review</button><p role="status" id="warning10"></p></section><section id="ranking10" class="card ten"></section>`);recommend10()
}
function recommend10(){
 const u=document.getElementById('unit10').value,n=+document.getElementById('size10').value,units=u?[u]:Object.keys(U);
 const pool=uniqueQuestions9(BANK.filter(q=>examQ10(q)&&units.includes(q.u))).map(q=>({kind:q.visuals?.length?'visual':'text',qid:q.id})).concat(RECALL.filter(q=>examQ10(q)&&units.includes(q.u)).map(q=>({kind:'card',qid:q.id})),WORKSHEETS.filter(w=>isCore10(w)&&units.includes(w.u)).map(sheetItem),builtInParts(units).filter(i=>!resolveModel(i).m.bodyKind||resolveModel(i).m.bodyKind==='Digestive'));
 const reason=i=>{const k=itemKey(i);return dueKey(k)?0:miss[i.qid]||mastery[k]?.streak===0?1:!mastery[k]?2:mastered(k)?4:3};
 const rank=Object.fromEntries(units.map(k=>[k,readinessUnit(k).score]));
 const out=[],loads={},types={},candidates=shuf(pool).map(i=>({i,r:reason(i),u:itemUnit(i)}));
 while(out.length<n&&candidates.length){
  const score=({r,u,i})=>r*1000+rank[u]/10+(loads[u]||0)*5+(types[i.kind]||0)*4;
  let best=0;for(let j=1;j<candidates.length;j++)if(score(candidates[j])<score(candidates[best]))best=j;
  const {i,u}=candidates.splice(best,1)[0];loads[u]=(loads[u]||0)+1;types[i.kind]=(types[i.kind]||0)+1;out.push(i)
 }
 S.recommended=out;
 document.getElementById('selection10').innerHTML='<h3>Your next '+out.length+' items</h3><p>'+['due','missed','new','developing','mastered'].map((label,i)=>[label,out.filter(x=>reason(x)===i).length]).filter(x=>x[1]).map(([label,num])=>num+' '+label).join(' · ')+'</p><p class="m">'+Object.entries(types).map(([k,v])=>v+' '+({text:'questions',visual:'images',card:'flashcards',fill:'worksheets',model:'3D structures'})[k]).join(' · ')+'</p>';
 document.getElementById('ranking10').innerHTML='<h2>Unit priorities</h2>'+units.sort((a,b)=>rank[a]-rank[b]).map(k=>`<div class="rank10"><strong>${U[k]}</strong><progress max="100" value="${rank[k]}"></progress><span>${rank[k]}% mastery · ${loads[k]||0} selected</span></div>`).join('')
}
function startAdaptive10(){
 if(finalActive()||clock?.owner==='plan'||canResume()&&MX.origin==='plan'){setNotice('warning10','Finish the active study plan or final first.');return}
 if(canResume()&&!confirm('Replace the unfinished mixed review?'))return;
 clearClock('exam');beginMixed(S.recommended,'exam','Personal review')
}
function persistLab10(){
 const s=lab9State(S.lab);const saved=put10('lab-'+S.lab,s);
 const el=document.getElementById('labSaved10');if(el)el.textContent=saved?'Saved on this device':'Storage unavailable. Export your report before leaving.'
}
function labBook10(){
 const s=lab9State(S.lab);
 document.getElementById('lab9Check').insertAdjacentHTML('beforebegin',`<section class="card ten"><h2>Lab notebook</h2><p class="m">Use recorded values to compare trials. State one limitation of the model.</p><label>Evidence and conclusion<textarea class="search" rows="4" maxlength="3000" oninput="lab9State(S.lab).conclusion=this.value;persistLab10()">${esc(s.conclusion||'')}</textarea></label><div class="study-actions"><button onclick="report10()">Download report</button><span class="m" id="labSaved10"></span></div></section>`)
}
function report10(){
 const s=lab9State(S.lab),l=LAB9[S.lab];saveFile10('Dummer-'+S.lab+'.txt',[l.title,l.goal,'Simulated data · '+l.model,'Prediction',s.prediction,'Observations',l.cols.join(' | '),...s.rows.map(r=>r.join(' | ')),'Evidence and conclusion',s.conclusion||''].join('\n'),'text/plain')
}
// Keep the original answer buttons, event handlers and randomized order.
function choiceControls10(){
 for(const first of $.querySelectorAll('.question-body>button.c,.valve-choices9>button[data-answer],#lab9Check>button.c,.microChoices10>button.c')){
  const parent=first.parentElement;
  if(parent.querySelector(':scope > .toggle10'))continue;
  const row=document.createElement('div'),toggle=document.createElement('button'),reset=document.createElement('button');
  row.className='toggle10';row.append(toggle,reset);first.before(row);
  attachTools10(parent,row);
  reset.textContent='Always show answers';
  const set=hidden=>{
   parent.classList.toggle('hidden10',hidden);
   toggle.textContent=hidden?'Show answers':'Hide answers';
   toggle.setAttribute('aria-expanded',String(!hidden));
   reset.hidden=!store10('hide',false)
  };
  toggle.onclick=()=>{const hide=!parent.classList.contains('hidden10');if(hide)put10('hide',true);set(hide)};
  reset.onclick=()=>{put10('hide',false);set(false)};
  set(store10('hide',false)&&!first.classList.contains('selected')&&!parent.querySelector('.selected,.ok,.no'))
 }
}
new MutationObserver(choiceControls10).observe($,{childList:true,subtree:true});

// Scratch work lives only as long as the current deck. No question data is passed to the tools.
const work10=new WeakMap();
function attachTools10(parent,row){
 const [deck,i]=S.v==='finalrun'?[finalState.deck,finalState.i]:S.v==='mixed'?[MX.deck,MX.i]:S.v==='run'?[S.deck,S.i]:[parent,0];
 if(!work10.has(deck))work10.set(deck,{});
 const scratch=work10.get(deck),data=scratch[i]??={tab:'two',two:{},four:{},hw:{},notes:{},calc:{}};
 const toggle=document.createElement('button'),pane=document.createElement('section');
 toggle.textContent='Tools ▾';toggle.className='openTools10';toggle.setAttribute('aria-expanded','false');
 row.append(toggle);row.after(pane);pane.className='scratch10';pane.hidden=true;
 toggle.onclick=()=>{pane.hidden=!pane.hidden;toggle.setAttribute('aria-expanded',String(!pane.hidden));if(!pane.hidden)render()};
 function render(){
  const tab=data.tab,obj=data[tab];
  pane.innerHTML=`<div class="bar10"><select aria-label="Question tool">${Object.entries({two:'Punnett square · 2 × 2',four:'Punnett square · 4 × 4',hw:'Hardy–Weinberg',calc:'Calculator',notes:'Scratch notes'}).map(([k,t])=>`<option value="${k}" ${k===tab?'selected':''}>${t}</option>`).join('')}</select><button>Clear</button></div><div class="pad10"></div>`;
  pane.querySelector('select').onchange=e=>{data.tab=e.target.value;render()};
  pane.querySelector('button').onclick=()=>{data[tab]={};render()};
  const pad=pane.lastElementChild;
  const box=(key,label)=>`<input autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-key="${key}" aria-label="${label}" maxlength="20">`;
  if(tab==='two'||tab==='four'){
   const n=tab==='two'?3:5;
   pad.innerHTML=`<p>Enter gametes across the top and down the left. Fill in each offspring genotype.</p><div class="square10" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${Array.from({length:n*n},(_,j)=>{
    const r=Math.floor(j/n),c=j%n;
    return !j?'<b>×</b>':`<div class="${!r||!c?'gamete10':''}">${box(j,!r?'Top gamete '+c:!c?'Left gamete '+r:'Offspring row '+r+' column '+c)}</div>`
   }).join('')}</div>`
  }else if(tab==='hw'){
   pad.innerHTML=`<p>Two alleles at equilibrium</p><b>p + q = 1 &nbsp; · &nbsp; p² + 2pq + q² = 1</b><div class="hw10">${['p (A)','q (a)','p² (AA)','2pq (Aa)','q² (aa)','Population size'].map((t,i)=>`<label>${t}${box(i,t)}</label>`).join('')}</div><small>Enter your own frequencies. Use the calculator for arithmetic.</small>`
  }else if(tab==='calc'){calculator10(pad,obj)}
  else pad.innerHTML='<textarea rows="5" maxlength="4000" data-key="notes" aria-label="Scratch notes" placeholder="Work through the question here…"></textarea>';
  for(const el of pad.querySelectorAll('[data-key]')){const k=el.dataset.key;el.value=obj[k]||'';el.oninput=()=>obj[k]=el.value}
 }
}
function calculator10(pad,c){
 const keys=['C','⌫','√','÷','7','8','9','×','4','5','6','−','1','2','3','+','±','0','.','='];
 pad.innerHTML='<output aria-live="polite"></output><div class="keys10">'+keys.map(k=>'<button>'+k+'</button>').join('')+'</div>';
 const display=()=>pad.firstElementChild.textContent=(c.op?c.left+' '+c.op+' ':'')+(c.val||'0');
 const result=x=>{c.val=Number.isFinite(x)?String(+x.toPrecision(12)):'Error';c.fresh=true};
 pad.lastElementChild.onclick=e=>{
  if(e.target.tagName!=='BUTTON')return;
  const k=e.target.textContent;
  if(k==='C'||c.val==='Error'){c.val='';c.op='';c.fresh=false}
  const v=Number(c.val||0);
  if('0123456789.'.includes(k)){
   let a=c.fresh?'':c.val||'';c.fresh=false;
   if(a.length<15&&!(k==='.'&&a.includes('.')))c.val=(k==='.'&&!a?'0':a)+k
  }else if(k==='⌫'){c.val=(c.val||'').slice(0,-1);c.fresh=false}
  else if(k==='±')result(-v);
  else if(k==='√')result(Math.sqrt(v));
  else if('÷×−+='.includes(k)){
   if(c.op&&c.val){result(({'+':c.left+v,'−':c.left-v,'×':c.left*v,'÷':c.left/v})[c.op]);c.op=''}
   if(k!=='='&&c.val!=='Error'){if(!c.op)c.left=Number(c.val||0);c.op=k;c.val='';c.fresh=false}
  }
  display()
 };
 display()
}
