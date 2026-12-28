const STRANDS9={A:'Scientific investigation and careers',B:'Biodiversity',C:'Evolution',D:'Genetic processes',E:'Animal systems',F:'Plant systems'};
const UNIT_STRAND9={bio:'B',evo:'C',gen:'D',ani:'E',pla:'F'};
const CURRICULUM_MAP9={
 'B2.2':['ciliate','fungus-core'],'B3.2':['ciliate'],'B3.3':['fungus-core'],'B3.4':['moss','fern'],'C2.4':['evolab'],'C3.1':['evolab'],'C3.4':['evolab'],'C3.3':['tree9'],'D2.2':['meiosis'],'D3.1':['meiosis'],'D3.2':['mitosis','meiosis','dna-1'],'E2.2':['heart9','digest9','lung9'],'E3.1':['lung9'],'E3.2':['digest9'],'E3.3':['heart9','blood9'],'F2.3':['leaf9'],'F3.1':['leaf9'],'F3.3':['angiosperm','fern','moss']
};
const MODEL_LINK9={
 'B2.2':['Paramecium','Rhizopus · bread mold'], 'B3.2':['Bacterium','Enveloped virus','Giardia · trophozoite'],'B3.3':['Rhizopus · bread mold'],'D2.2':['Meiosis'],'D3.1':['Meiosis'],'D3.2':['DNA double helix · PDB 1BNA'],'E2.2':['Digestive system','Respiratory system','Human heart'],'E3.1':['Respiratory system','Alveolar cluster'],'E3.2':['Digestive system','Intestinal villus'],'E3.3':['Human heart','Artery, vein & capillary','Haemoglobin · PDB 4HHB'],'F2.3':['Root cross-section · dicot','Leaf cross-section','Xylem and phloem'],'F3.1':['Leaf cross-section','Xylem and phloem'],'F3.3':['Flower · angiosperm','Hibiscus · angiosperm reference']
};
function curriculumUnit9(u){const code=UNIT_STRAND9[u],rows=CURRICULUM9.filter(r=>r.code.startsWith(code)),keys=rows.map(r=>'q:sbi3u-'+r.code),pr=keys.filter(k=>mastery[k]).length;return '<div class="card curriculum-unit"><div><h2>SBI3U · Strand '+code+'</h2><p class="m">'+pr+' / '+rows.length+' expectation checkpoints attempted</p></div><button onclick="go({v:\'curriculum\',strand:\''+code+'\'})">View curriculum</button></div>'}
function curriculumPractice9(code){const r=CURRICULUM9.find(x=>x.code===code),q=BANK.find(q=>q.curriculum===code);if(!r||!q)return;go({v:'run',u:q.u,deck:[q],mode:'quiz',i:0,ok:0,bad:[],curriculum:code})}
function curriculumTopic9(section){const sec=SEC.find(x=>x[1]===section);if(!sec)return;go({v:'unit',u:sec[0]});start(section)}
function curriculumPage9(){
 const strand=S.strand||'all',only=!!S.only;head('SBI3U curriculum',1);
 const attempted=CURRICULUM9.filter(r=>mastery['q:sbi3u-'+r.code]).length;
 const strong=CURRICULUM9.filter(r=>mastered('q:sbi3u-'+r.code)).length;
 const page=$.querySelector('.page');
 page.insertAdjacentHTML('beforeend',`<div class="card curriculum-intro"><div><h2>Grade 11 biology · Ontario</h2><p>Explore every specific expectation, study the linked topics and complete a practice checkpoint. Investigation and research tasks still require evidence beyond a quiz.</p><p class="m"><a href="${CURRICULUM_SOURCE}" target="_blank" rel="noopener">Official Ontario science curriculum (SBI3U, pp. 46–59) ↗</a></p></div><div class="curriculum-stats"><div><strong>${CURRICULUM9.length}</strong><span>Expectations mapped</span></div><div><strong>${attempted}</strong><span>Checkpoints attempted</span></div><div><strong>${strong}</strong><span>Checkpoints mastered</span></div></div></div>
 <div class="card curriculum-filters"><label>Strand <select id="curStrand" onchange="go({v:'curriculum',strand:this.value,only:S.only})"><option value="all" ${strand==='all'?'selected':''}>All strands</option>${Object.entries(STRANDS9).map(([k,n])=>'<option value="'+k+'" '+(strand===k?'selected':'')+'>'+k+' · '+esc(n)+'</option>').join('')}</select></label><label><input type="checkbox" ${only?'checked':''} onchange="go({v:'curriculum',strand:S.strand,only:this.checked})"> Unattempted only</label></div>`);
 for(const [k,n] of Object.entries(STRANDS9)){
  if(strand!=='all'&&strand!==k)continue;
  const rows=CURRICULUM9.filter(r=>r.code.startsWith(k)),items=rows.filter(r=>!only||!mastery['q:sbi3u-'+r.code]);if(!items.length)continue;
  const done=rows.filter(r=>mastery['q:sbi3u-'+r.code]).length;
  page.insertAdjacentHTML('beforeend',`<div class="section-title"><h2>${k} · ${esc(n)}</h2><span class="m">${done}/${rows.length} attempted</span></div><div class="curriculum-list">${items.map(r=>{
    const key='q:sbi3u-'+r.code,sec=SEC.find(x=>x[1]===r.section),related=(CURRICULUM_MAP9[r.code]||[]).map(id=>id==='evolab'?'<button onclick="go({v:\'evolab\'})">Evolution investigation</button>':WMAP.has(id)?'<button onclick="openSheet(\''+id+'\')">'+esc(WMAP.get(id).title)+'</button>':'').join('');
    const models=(MODEL_LINK9[r.code]||[]).map(name=>{let i=MODS.findIndex(m=>m.n===name);if(i<0)i=MODS.findIndex(m=>m.n.startsWith(name));return i>=0?'<button onclick="openUnitModel('+i+')">'+esc(MODS[i].n)+'</button>':''}).join('');
    const practical=Object.entries(LAB9).filter(([,l])=>l.code===r.code).map(([id,l])=>'<button onclick="go({v:\'lab9\',lab:\''+id+'\'})">'+esc(l.title)+'</button>').join('')+Object.entries(ANIM9).filter(([,a])=>a.code===r.code).map(([id,a])=>'<button onclick="go({v:\'anim9\',anim:\''+id+'\'})">'+esc(a.title)+' · animation</button>').join('')+(r.code==='E3.3'?'<button onclick="go({v:\'heartvalves\'})">Heart valves &amp; blood flow</button>':'');
    return '<details class="card expectation"><summary><span class="expect-code">'+r.code+'</span><span class="expect-title"><strong>'+esc(r.title)+'</strong><small>'+esc(r.kind==='concept'?'Concept':r.kind==='research'?'Research & evaluation':'Investigation skill')+'</small></span><span class="expect-status">'+esc(masteryStatus(key))+'</span></summary><div class="expect-content"><p>'+esc(r.ex)+'</p>'+(r.kind==='concept'?'':'<p class="m">This checkpoint supports the expectation. Complete the associated inquiry, project or research task with your course materials.</p>')+'<div class="study-actions"><button class="p" onclick="curriculumPractice9(\''+r.code+'\')">Practice checkpoint</button><button onclick="curriculumTopic9(\''+r.section+'\')">'+esc(sec[2])+' · topic review</button>'+related+models+practical+'</div></div></details>'
  }).join('')}</div>`);
 }
 if(only&&!page.querySelector('.expectation'))page.insertAdjacentHTML('beforeend','<div class="card">No unattempted checkpoints in this view.</div>');
 page.insertAdjacentHTML('beforeend','<p class="m">Alignment is independently authored. A mastered checkpoint is a study indicator, not official assessment of an entire expectation. Advanced atlas structures are enrichment.</p>');
}
