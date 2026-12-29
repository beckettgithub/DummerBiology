const U={bio:'Biodiversity',gen:'Genetics',ani:'Animal systems',pla:'Plant systems',evo:'Evolution'};
const SEC=[['bio','intro','Intro, taxonomy and viruses','Levels of biodiversity, species concepts, taxonomy ranks and viruses.'],
['bio','bacteria','Bacteria','Prokaryotes: no nucleus, peptidoglycan cell walls, and how they differ from viruses.'],
['bio','archaea','Archaea','Prokaryotes common in extreme environments, with no peptidoglycan.'],
['bio','protists','Protists','Mostly single-celled eukaryotes that are not animals, plants or fungi.'],
['bio','protozoans','Protozoans','Paramecium organelles, and the flagellates Trichomonas, Trypanosoma, Giardia and Leishmania.'],
['bio','fungi','Kingdom Fungi','Chitin walls, absorptive nutrition, spores, three phyla named by fruiting-body shape, lichens.'],
['bio','plantae','Kingdom Plantae','Bryophytes vs tracheophytes, gymnosperms vs angiosperms, monocots vs dicots.'],
['bio','animalia','Kingdom Animalia','Heterotrophic eukaryotes without cell walls; common phyla and body plans.'],
['gen','mitosis','Mitosis and meiosis','Growth and repair vs gamete formation, and chromosome number.'],
['gen','mendel','Heredity and Mendelian genetics','Alleles, dominance, genotype vs phenotype, Punnett squares.'],
['gen','nonmendel','Non-Mendelian genetics','Incomplete dominance, codominance, blood types, sex-linked traits.'],
['gen','mutations','DNA mutations and karyotypes','Nucleotides, mutations, nondisjunction and reading karyotypes.'],
['gen','overview','Genetics overview','Mixed review of the whole genetics unit.'],
['pla','plantsys','Plant structure and reproduction','Xylem and phloem, flower parts, pollination, double fertilization, seeds, fruit.'],
['ani','organization','Organization & homeostasis','Cells, tissue types, organs, systems and homeostatic regulation.'],
['ani','respiratory','Respiratory system','Airways, ventilation, lung volumes, alveoli and gas transport.'],
['ani','circulatory','Circulatory system','Heart, valves, blood, vessels, cardiac cycle and pressure.'],
['ani','digestive','Digestive system','Organ anatomy, enzymes, absorption, accessory organs and regulation.'],
['ani','integration','Systems & investigations','Interactions, simulated data, variables, measurement and anatomy inquiry.'],
['evo','evidence','Evidence & history','Fossils, comparative anatomy, molecular evidence and scientists.'],
['evo','selection','Natural & artificial selection','Fitness, variation, selection patterns and adaptation.'],
['evo','population','Population genetics','Allele frequencies, drift, gene flow and Hardy–Weinberg extension.'],
['evo','speciation','Speciation & biodiversity','Reproductive isolation, speciation, extinction and radiation.'],
['evo','evolution_inquiry','Investigations','Data interpretation and analysis of simulated selection.'],
['evo','evolution_society','Society & conservation','Conservation, breeding and responsible decisions.'],
['ani','disorders_technology','Disorders & medical technology','Respiratory, circulatory and digestive disorders; diagnostic tools, Canadian contributions and societal needs.']];
SEC.push(...CURRICULUM_SECTIONS,...sections14);
const PS=/xylem|phloem|flower|pollen|stamen|pistil|anther|stigma|ovary|ovule|fruit|pollinat|fertiliz|graft|runner|cutting|stomata|sepal|petal|carpel|filament|germinat/i;
BANK.forEach(q=>{q.s=q.set;const t=q.q+' '+q.c.join(' ');
 if(!q.curriculum&&q.set==='plantae'&&PS.test(t))q.s='plantsys';
 if(q.set==='cells')q.s=/archae|halophil|methanogen|thermophil/i.test(t)?'archaea':/protist|protozo|amoeb|alga|euglena|parameci|plasmod|cilia|pseudopod/i.test(t)?'protists':'bacteria';
 // Assigned sections stay stable when a distractor mentions another topic.
 if(q.section)q.s=q.section;
 q.u=SEC.find(x=>x[1]===q.s)[0]});
const $=document.getElementById('app');let S={v:'c3d'};
let miss={};try{miss=JSON.parse(localStorage.getItem('bq')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('bq',JSON.stringify(miss))}catch(e){}};
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const cnt=f=>BANK.filter(f).length;
function go(o){if(S.v==='auto12'&&o.v!=='auto12')cleanupMixedModel();if(S.v==='anim9'&&typeof stopAnim9==='function')stopAnim9();if(S.v==='c3d'&&typeof rememberCatalog==='function')rememberCatalog();if(typeof stopSpeech==='function')stopSpeech();if(S.v==='finalrun'&&o.v!=='finalrun'&&typeof cleanupMixedModel==='function')cleanupMixedModel();if(S.v==='mixed'&&o.v!=='mixed'&&typeof cleanupMixedModel==='function')cleanupMixedModel();if(S.v==='c3d'&&o.v!=='c3d'&&typeof C!=='undefined'&&C.quiz){restoreIdentifyMaterials();if(CUR&&document.getElementById('st'))resetCamera();C.quiz=false;C.idLearn=null;resetModelState()}S=o;draw()}
function draw(){({home,unit,written14:Written14.render,run:runq,done,c3d,mastery:masteryPage,evolab:evoPage,exam:examPage,mixed:mixedPage,mixedresult:mixedResults,study:planPage,worksheets:worksheetsPage,videos:videoPage,flagged:flaggedPage,worksheet:worksheetPage,finalsetup:finalSetup,finalrun:finalPage,finalresult:finalResults,curriculum:curriculumPage9,labs:labs9Page,lab9:lab9Page,animations:animations9Page,anim9:animation9Page,heartvalves:heartValvesPage9,hub:hub10,micro:micro10,adaptive:adaptive10,dictionary:dictionary10,auto12:Auto12.render,intense:Deep.render,offline:offlinePage10}[S.v])()}
let theme='light';try{theme=localStorage.getItem('bq-theme')||'light'}catch(e){}
document.documentElement.dataset.theme=theme;
function updateThemeButton(){const b=document.getElementById('themeBtn');if(b){b.textContent=theme==='dark'?'☀ Light mode':'◐ Dark mode';b.setAttribute('aria-pressed',String(theme==='dark'))}}
function toggleTheme(){theme=theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;try{localStorage.setItem('bq-theme',theme)}catch(e){}updateThemeButton()}
function shell(active){
 const nav=[['home','Overview'],['hub','Study tools'],['c3d','3D Atlas'],['unit','Practice'],['curriculum','Curriculum'],['exam','Exam'],['worksheets','Diagrams'],['labs','Labs'],['videos','Videos'],['study','Study plan'],['mastery','Progress']];
 $.innerHTML='<header class="nav"><div class="brand"><span class="brand-mark" aria-hidden="true">D</span><span>Dummer <small>Biology</small></span></div><nav class="nav-links" aria-label="Main navigation">'+nav.map(([v,n])=>`<button class="${active===v?'active':''}" onclick="go({v:'${v}'${v==='unit'?",u:'bio'":''}})">${n}</button>`).join('')+'</nav><span class="course">Ontario Biology · SBI3U · v1.0.1</span>'+clockWidget()+'<button id="themeBtn" class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle dark mode">◐ Dark mode</button><button class="prefs" onclick="settingsPanel()">⚙ Settings</button></header>';updateThemeButton();renderClock();
}
function head(t,back){shell(S.v==='run'||S.v==='done'?'unit':S.v==='heartvalves'?'unit':S.v==='worksheet'?'worksheets':(S.v==='auto12'||S.v.startsWith('final'))?'exam':['lab9','animations','anim9'].includes(S.v)?'labs':['micro','dictionary','adaptive','offline'].includes(S.v)?'hub':S.v);$.insertAdjacentHTML('beforeend',`<div class="page"><div class="top"><h1>${t}</h1>${back?`<button onclick="go({v:'home'})">Overview</button>`:''}</div></div>`);}
// Existing screens append via $.innerHTML; redirect their content to the page using a wrapper.
function home(){shell('home');
 $.insertAdjacentHTML('beforeend',`<div class="page"><div class="hero"><div><h1>Biology, from the inside out.</h1><p>Explore structures in three dimensions, then practise with quizzes and flashcards from your course.</p></div><button onclick="go({v:'c3d'})">Open 3D atlas →</button></div>${tools10()}
 <div class="section-title"><h2>Course units</h2><span class="m">${BANK.length} bank questions</span></div><div class="grid unit-grid">${Object.keys(U).map((k,i)=>`<div class="card unit-card" data-unit="${k}"><div class="unit-cover" aria-hidden="true"></div><div class="unit-copy"><span class="unit-icon">${['Diversity of life','Inheritance','Human biology','Botany','Evolutionary biology'][i]}</span><h2>${U[k]}</h2><p class="m">${cnt(q=>q.u===k)?cnt(q=>q.u===k)+' questions':'Questions in development'}</p><button class="p" onclick="go({v:'unit',u:'${k}'})">Open unit</button></div></div>`).join('')}</div>
 <div class="section-title"><h2>Study tools</h2></div><div class="grid"><div class="card"><h2>Exam review</h2><p class="m">Mix written, visual, flashcard and 3D questions.</p><button class="p" onclick="go({v:'exam'})">Build exam</button></div><div class="card"><h2>Study planner</h2><p class="m">Prioritize your study time and launch timed review blocks.</p><button class="p" onclick="go({v:'study'})">Make a plan</button></div><div class="card"><h2>Interactive 3D atlas</h2><p class="m">Inspect, isolate and identify individual structures.</p><button onclick="go({v:'c3d'})">Explore models</button></div><div class="card"><h2>Visual practice</h2><p class="m">${cnt(q=>q.visuals?.length)} image-based questions with diagrams and genuine microscopy.</p><button onclick="go({v:'unit',u:'bio',onlyV:true})">Practise images</button></div><div class="card"><h2>Missed questions</h2><p class="m">${Object.keys(miss).length} saved locally. Use the Missed only filter in any unit.</p><button onclick="go({v:'unit',u:'bio',onlyM:true})">Review</button></div><div class="card"><h2>Spaced repetition</h2><p class="m">${dueCount(BANK.concat(RECALL).map(qkey))} questions due today.</p><button onclick="go({v:'mastery'})">View progress</button></div><div class="card"><h2>Evolution inquiry</h2><p class="m">Compare selection and genetic drift in a live population model.</p><button onclick="go({v:'evolab'})">Open simulation</button></div></div></div>`);
 $.querySelector('.page').insertAdjacentHTML('beforeend','<div class="grid"><div class="card"><h2>Virtual laboratories</h2><p class="m">Investigate variable relationships and record results across all five units.</p><button class="p" onclick="go({v:\'labs\'})">Open lab library</button></div><div class="card"><h2>Biology animations</h2><p class="m">Play or step through cellular, plant and animal processes.</p><button onclick="go({v:\'animations\'})">View animations</button></div></div>'+flaggedCard()+'<div class="grid"><div class="card"><h2>Simulated final</h2><p class="m">Timed full-course examination with delayed marking.</p><button class="p" onclick="go({v:\'finalsetup\'})">Final examination</button></div><div class="card"><h2>Video lessons</h2><p class="m">Curated biology lessons and a watched checklist.</p><button onclick="go({v:\'videos\'})">Browse videos</button></div><div class="card"><h2>Diagram completion</h2><p class="m">Drag, tap or type labels for anatomy, life cycles, cells and DNA.</p><button onclick="go({v:\'worksheets\'})">Open worksheets</button></div></div>');

}

function unit(){head(U[S.u],1);const unitHead=$.querySelector('.page .top');unitHead.classList.add('unit-heading');unitHead.dataset.unit=S.u;const ss=SEC.filter(x=>x[0]===S.u);
 $.querySelector('.page').insertAdjacentHTML('beforeend','<div class="unit-tabs">'+Object.keys(U).map(k=>'<button class="'+(k===S.u?'p':'')+'" onclick="go({v:\'unit\',u:\''+k+'\'})">'+U[k]+'</button>').join('')+'</div>');
 $.querySelector('.page').insertAdjacentHTML('beforeend',`<div class="study-actions"><button onclick="go({v:'adaptive',u:'${S.u}'})">Personal review</button><button onclick="go({v:'dictionary',u:'${S.u}'})">Encyclopedia</button></div>`+Written14.card(S.u)+Deep.launch(S.u)+curriculumUnit9(S.u)+(S.u==='ani'?valveLearnCard9():'')+lab9UnitCard(S.u));
 if(WORKSHEETS.some(w=>w.u===S.u))$.querySelector('.page').insertAdjacentHTML('beforeend','<div class="card"><h2>Diagram completion</h2><p class="m">Type missing terms and complete diagrams.</p><button onclick="go({v:\'worksheets\',u:S.u})">Open worksheets</button></div>');
 if(['pla','bio'].includes(S.u)){const choices=MODS.map((m,i)=>[m,i]).filter(([m])=>m.unit===S.u&&['plant','cell'].includes(m.category));if(choices.length)$.querySelector('.page').insertAdjacentHTML('beforeend','<div class="card"><h2>Explore 3D models</h2><div class="study-actions">'+choices.map(([m,i])=>'<button onclick="openUnitModel('+i+')">'+esc(m.n)+'</button>').join('')+'</div></div>')}
 if(S.u==='evo')$.querySelector('.page').insertAdjacentHTML('beforeend','<div class="card"><h2>Evolution simulation</h2><p class="m">Investigate selection, chance and allele frequencies.</p><button onclick="go({v:\'evolab\'})">Open investigation</button></div>');
 const keys=BANK.concat(RECALL).filter(q=>q.u===S.u).map(qkey),due=dueCount(keys);$.querySelector('.page').insertAdjacentHTML('beforeend','<div class="card mastery-unit"><span><b>'+masteredCount(keys)+' / '+keys.length+' mastered</b><br><span class="m">'+due+' due for review</span></span><button '+(!due?'disabled':'')+' onclick="startDueQuestions(S.u)">Review due</button></div>');
 $.querySelector('.page').insertAdjacentHTML('beforeend', '<div class="card"><h2>Video lessons</h2><button onclick="go({v:\'videos\',u:S.u})">Watch unit lessons</button></div>');
 const m=S.mode||'quiz',count=f=>m==='quiz'?uniqueQuestions9(BANK.filter(f)).length:RECALL.filter(f).length;
 $.querySelector('.page').insertAdjacentHTML('beforeend',`<div class="card"><div class="study-actions">${[['quiz','Quiz'],['card','Flashcards'],['typed','Type answers'],['lesson','Lessons']].map(([k,label])=>`<button class="${m===k?'p':''}" onclick="recallMode('${k}')">${label}</button>`).join('')}</div><p class="m">${m==='quiz'?'Multiple choice and image identification.':m==='card'?'Recall the missing term, then flip the card.':m==='lesson'?'Work through each topic in order. Open a hint if needed.':'Type the missing term without a word bank.'}</p><label><input type="checkbox" id="onlyM" ${S.onlyM?'checked':''}> Missed only</label> <label ${m!=='quiz'?'hidden':''}><input type="checkbox" id="onlyV" ${S.onlyV?'checked':''}> Image questions only</label></div>`);
 $.querySelector(".page").innerHTML+=`<div class="card"><h2>Full unit</h2>${count(q=>q.u===S.u)?`<button class="p" onclick="start(null)">Study all ${count(q=>q.u===S.u)}</button>`:`<p class="m">No questions yet. Explore the 3D atlas while this unit is being built.</p>`}</div>`;
 ss.forEach(x=>{const n=count(q=>q.s===x[1]);$.querySelector(".page").innerHTML+=`<div class="card"><h2>${x[2]} <span class="b">${n}</span></h2><p class="m">${x[3]}</p>${n?`<button class="p" onclick="start('${x[1]}')">Study</button>`:'<span class="m">Content in progress.</span>'}</div>`})}
function start(sec){if(S.mode&&S.mode!=="quiz"){S.onlyM=document.getElementById("onlyM").checked;return startRecall(sec)}let d=BANK.filter(q=>sec?q.s===sec:q.u===S.u);if(document.getElementById('onlyM')?.checked)d=d.filter(q=>miss[q.id]);if(document.getElementById('onlyV')?.checked)d=d.filter(q=>q.visuals?.length);
 if(!d.length){$.querySelector(".page").innerHTML+='<p class="card">No questions here yet.</p>';return}
 go({v:'run',u:S.u,mode:S.mode||'quiz',onlyV:document.getElementById('onlyV')?.checked,onlyM:document.getElementById('onlyM')?.checked,deck:uniqueQuestions9(shuf(d)),i:0,ok:0,bad:[]})}
// Tip x/y and tail x/y, all in the original artwork's coordinate system.
const figures11={
 bacterium:{size:[512,512],view:[0,124,512,336],mask:[[0,124,157,31],[0,156,100,36],[0,192,82,18],[0,210,48,18],[359,372,153,45]],points:{
  nucleoid:[242,265,305,324],capsule:[353,143,438,139],membrane:[358,224,286,175],cytoplasm:[131,278,90,335],plasmid:[176,362,247,337],ribo:[[101,309,36,333],[151,311,189,378]],flagellum:[493,244,423,214],pili:[148,435,208,448],wall:[383,247,469,261]}},
 digestive:{sheet:'digest9',size:[778,1100],view:[204,448,377,550],mask:[[204,970,73,28]],points:{
  liver:[308,587,235,507],stomach:[475,626,538,534],esophagus:[398,513,503,479],gallbladder:[322,649,220,643],pancreas:[447,687,540,656],small:[421,843,351,934],large:[267,842,215,753]}},
 circulation:{sheet:'heart9',size:[960,756],view:[285,52,475,686],mask:[[705,52,55,15]],points:{
  ra:[414,405,302,368],rv:[441,558,322,598],la:[637,349,737,302],lv:[675,503,744,591],pulmonary_artery:[632,236,702,149],pulmonary_vein:[668,326,740,255],aorta:[508,179,354,90],vena:[393,268,306,187]}},
 respiratory:{sheet:'lung9',size:[960,1023],view:[232,397,462,503],mask:[[232,397,29,150],[232,550,21,45],[645,397,49,114],[232,807,10,62]],points:{
  trachea:[455,489,360,409],bronchus:[495,575,575,485],diaphragm:[326,825,418,871],bronchiole:[586,563,671,519]}},
 alveoli:{points:{alveoli:[441,230,542,133],capillary:[552,369,637,478],oxygen:[397,346,513,295],carbon:[329,368,197,302]}},
 villus:{points:{lacteal:[450,310,588,254],capillary:[385,318,236,244]}},
 paramecium:{points:{cv:[[222,259,98,171],[685,243,802,156]],tricho:[429,145,375,42],pellicle:[365,411,312,526]}},
 amoeba:{points:{pseudo:[730,288,823,189],food:[565,335,677,427]}},
 euglena:{points:{eyespot:[600,257,634,124],flagellum:[800,250,837,115],chl:[338,246,305,108]}},
 virus:{points:{envelope:[449,110,351,36],capsid:[490,171,565,52],spike:[650,280,777,190],rna:[450,279,362,369]}},
 phage:{points:{head:[354,158,223,103]}},
 gram:{points:{positive:[250,240,192,95],negative:[649,282,757,148],pg:[271,244,365,110],outer:[645,240,576,111]}},
 cycles:{points:{lytic:[847,195,771,279],lysogenic:[470,400,541,511]}},
 mushroom:{points:{cap:[464,153,597,58],gills:[574,261,681,345],hyphae:[302,493,158,521]}}
};
const cil11={food:1,micro:2,oral:3,gullet:4,anal:5,macro:7,cilia:8};
function figure11(v){
 const f=figures11[v.asset],number=v.asset==='paramecium'&&cil11[v.target];
 if(number)return {sheet:'ciliate',number,size:[1400,744],view:[0,0,1400,744]};
 return f
}
function artwork11(v){
 const f=v.target&&figure11(v);
 if(!f?.sheet)return QUIZ_ASSETS[v.asset];
 const w=WMAP.get(f.sheet);
 return {src:WORKSHEET_ASSETS[f.sheet].src,credit:w.credit+' · Quiz view with original numbering or cropped labels and pointer overlay.',url:w.source,license:w.license}
}
function arrow11([x,y,a,b],width){
 const len=Math.hypot(a-x,b-y),angle=Math.atan2(b-y,a-x)*180/Math.PI,k=width/500;
 const path=`M0 0 L${21*k} ${-9*k} L${17*k} ${-3.5*k} H${len} v${7*k} H${17*k} L${21*k} ${9*k} Z`;
 return `<g transform="translate(${x} ${y}) rotate(${angle})"><path d="${path}" stroke="#fff" stroke-width="${5*k}" stroke-linejoin="round"/><path d="${path}" stroke="#361048" stroke-width="${1.35*k}" fill="#ffb000" stroke-linejoin="round"/></g>`
}
function plate11(v){
 const f=figure11(v),a=artwork11(v),[w,h]=f.size||[900,560],view=f.view||[0,0,w,h],point=f.points?.[v.target];
 const arrows=f.number?[]:Array.isArray(point[0])?point:[point];
 const caption=f.number?'Identify number '+f.number:arrows.length===2?'Identify the structures at both gold arrow tips':'Identify the feature at the gold arrow tip';
 const masks=(f.mask||[]).map(([x,y,width,height])=>`<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="white"/>`).join('');
 return `<figure class="quiz-figure plate11"><div class="zoom11"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" role="img" aria-label="${caption}" viewBox="${view.join(' ')}" width="${view[2]}" height="${view[3]}" style="display:block;width:100%;height:auto;background:white;overflow:hidden"><image width="${w}" height="${h}" xlink:href="${a.src}"/>${masks}${arrows.map(p=>arrow11(p,view[2])).join('')}</svg></div><figcaption>${caption} <button type="button" aria-pressed="false" onclick="zoomPlate11(this)">Enlarge</button></figcaption></figure>`
}
function zoomPlate11(b){
 const fig=b.closest('.plate11'),zoom=fig.classList.toggle('large11'),box=fig.querySelector('.zoom11');
 b.setAttribute('aria-pressed',String(zoom));b.textContent=zoom?'Fit image':'Enlarge';
 if(zoom){const svg=box.querySelector('svg');if(!svg){box.scrollLeft=(box.scrollWidth-box.clientWidth)/2;box.scrollTop=(box.scrollHeight-box.clientHeight)/2;return}const p=svg.querySelector('g'),[x,y]=p?p.getAttribute('transform').match(/[0-9.]+/g).map(Number):[700,372],r=svg.viewBox.baseVal;
 box.scrollLeft=(x-r.x)/r.width*box.scrollWidth-box.clientWidth/2;box.scrollTop=(y-r.y)/r.height*box.scrollHeight-box.clientHeight/2}
}
function visualHTML(q){
 if(q.visuals?.[0]?.pedigree)return pedigree14(q.visuals[0].pedigree);
 if(!q.visuals?.length)return '';
 return '<div class="visual-deck '+(q.visuals.length>1?'paired':'')+'">'+q.visuals.map(v=>{
 if(v.target)return plate11(v);
 const a=artwork11(v);
 return `<figure class="quiz-figure plate11"><div class="zoom11"><img src="${a.src}" alt="${a.kind==='Diagram'?'Study diagram':'Original microscopy image'}" draggable="false"></div><figcaption>${a.kind} <button type="button" aria-pressed="false" onclick="zoomPlate11(this)">Enlarge</button></figcaption></figure>`
 }).join('')+'</div>'
}
function imageCredits(q){if(q.visuals?.[0]?.pedigree)return '<p class="m">Fictional family · Dummer Biology pedigree exercise</p>';if(!q.visuals?.length)return '';return '<details class="image-credit"><summary>Image sources & credits</summary>'+q.visuals.map(v=>{const a=artwork11(v);return '<p>'+esc(a.credit)+(a.url?' · <a href="'+a.url+'" target="_blank" rel="noopener">Source</a>':'')+(a.license?' · <a href="'+a.license+'" target="_blank" rel="noopener">License</a>':'')+'</p>'}).join('')+'</details>'}


for(const q of BANK){
 const v=q.visuals?.find(v=>v.target);if(!v)continue;
 const num=figure11(v).number;
 if(num)q.q='Which Paramecium structure is labelled '+num+'?';
 else if(v.asset==='alveoli'&&['oxygen','carbon'].includes(v.target))q.q='What does the thin '+(v.target==='oxygen'?'red':'blue')+' arrow indicated by the gold pointer represent?';
 else if(v.asset==='bacterium'&&v.target==='ribo')q.q='What are the small particles indicated by the two gold arrows?';
}
function runq(){const q=S.deck[S.i];head(`${S.i+1} / ${S.deck.length}`);
 $.querySelector('.top').innerHTML+=`${flagButton()}<button onclick="go({v:'unit',u:S.u,mode:S.mode,onlyV:S.onlyV,onlyM:S.onlyM})">Exit</button>`;
 if(['typed','lesson'].includes(S.mode)||q.id.startsWith('recall-')&&S.mode!=='card')return typedPage(q);
 const cut=q.cut?'<span class="b">question text may be cut off</span>':'';
 const image=visualHTML(q);
 if(S.mode==='card'){$.querySelector(".page").innerHTML+=`<div class="card flashcard">${image}<div class="fc" id="fc" tabindex="0" onclick="flip()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();flip()}">${esc(q.q)}</div>${cut}<div id="fb"></div></div>`;S.f=0}
 else{S.o=shuf([0,1,2,3]);$.querySelector(".page").innerHTML+=`<div class="card question-card">${image}<div class="question-body"><p><b>${esc(q.q)}</b> ${cut}</p>${S.o.map(k=>`<button class="c" data-answer="${k}" onclick="pick(${k},this)">${esc(q.c[k])}</button>`).join('')}<div id="fb"></div></div></div>`}}
function flip(){const q=S.deck[S.i];S.f=!S.f;document.getElementById("fc").innerHTML=S.f?`<div><span class="m">Answer</span><br><b>${esc(q.c[q.a])}</b>${q.ex?`<p class="m">${esc(q.ex)}</p>`:''}</div>`:esc(q.q);
 document.getElementById("fb").innerHTML=S.f?'<button class="p" onclick="mark(1)">Knew it</button> <button onclick="mark(0)">Missed it</button>'+imageCredits(q):''}
function pick(k,el){const q=S.deck[S.i];if(S.done)return;S.done=1;document.querySelectorAll('.c').forEach(b=>b.disabled=true);
 el.classList.add(k===q.a?'ok':'no');if(k!==q.a)document.querySelector('.c[data-answer="'+q.a+'"]')?.classList.add('ok');
 document.getElementById("fb").innerHTML=`<p>${k===q.a?'Correct.':'Not quite. Correct answer: <b>'+esc(q.c[q.a])+'</b>'}</p><p class="m">${esc(q.ex||SEC.find(x=>x[1]===q.s)[3])}</p>${imageCredits(q)}${q.reference?'<p class="m"><a href="'+q.reference+'" target="_blank" rel="noopener">Topic reading</a></p>':''}<button class="p" onclick="mark(${k===q.a?1:0})">Next</button>`}
function mark(r){S.done=0;const q=S.deck[S.i];writeMastery(qkey(q),!!r);if(r){S.ok++;delete miss[q.id]}else{S.bad.push(q);miss[q.id]=1}save();S.i++;S.i>=S.deck.length?go({...S,v:'done'}):runq()}
function done(){head('Finished');if(S.curriculum)$.querySelector('.page').insertAdjacentHTML('beforeend','<button class="p" onclick="go({v:\'curriculum\',strand:S.curriculum[0]})">Return to curriculum</button>');$.querySelector(".page").innerHTML+=`<div class="card"><h2>${S.ok} / ${S.deck.length}</h2><button class="p" onclick="go({v:'unit',u:S.u,mode:S.mode,onlyV:S.onlyV,onlyM:S.onlyM})">Back to unit</button></div>`+S.bad.map(q=>`<div class="card"><b>${esc(q.q)}</b><p class="m">Answer: ${esc(q.c[q.a])}</p></div>`).join('')}

// Local answer reports: preserve the prompt and answer for later review/export.
let answerFlags={};try{answerFlags=JSON.parse(localStorage.getItem('db-answer-flags-v8')||'{}')||{}}catch{}
function questionReport(q){return {key:'q:'+q.id,prompt:q.q,answer:q.c[q.a],unit:q.u}}
function itemReport(item){const q=itemQ(item);if(q)return questionReport(q);const [prompt,answer]=resultText(item);return {key:itemKey(item),prompt,answer,unit:itemUnit(item)}}
function currentReport(){
 if(S.v==='run')return questionReport(S.deck[S.i]);
 if(S.v==='mixed')return itemReport(MX.deck[MX.i]);
 if(S.v==='worksheet'){const w=WMAP.get(S.wid);return {key:wkey(w),prompt:w.title,answer:w.fields.map((f,i)=>(i+1)+'. '+f.a).join(' · '),unit:w.u}}
 if(S.v==='c3d'&&C.quiz&&current().P[C.tg]){const m=current();return {key:partKey(m,C.tg),prompt:m.n+' — highlighted structure',answer:quizPart10(m,C.tg)[0],unit:m.unit||'ani'}}
 return null
}
function flagButton(){const r=currentReport();return r?'<button type="button" onclick="toggleAnswerFlag(this)" aria-pressed="'+!!answerFlags[r.key]+'">'+(answerFlags[r.key]?'⚑ Flagged':'⚐ Flag answer')+'</button>':''}
function finalFlagButton(i){const r=itemReport(finalState.deck[i]);return '<button type="button" onclick="toggleFinalAnswerFlag('+i+',this)" aria-pressed="'+!!answerFlags[r.key]+'">'+(answerFlags[r.key]?'⚑ Flagged':'⚐ Flag answer')+'</button>'}
function saveAnswerFlags(){try{localStorage.setItem('db-answer-flags-v8',JSON.stringify(answerFlags))}catch{}}
function toggleFlagRecord(r,button){if(!r)return;if(answerFlags[r.key])delete answerFlags[r.key];else answerFlags[r.key]={...r,date:Date.now()};saveAnswerFlags();button.setAttribute('aria-pressed',String(!!answerFlags[r.key]));button.textContent=answerFlags[r.key]?'⚑ Flagged':'⚐ Flag answer'}
function toggleAnswerFlag(b){toggleFlagRecord(currentReport(),b)}
function toggleFinalAnswerFlag(i,b){toggleFlagRecord(itemReport(finalState.deck[i]),b)}
function flaggedCard(){return '<div class="card"><h2>Flagged answers</h2><p class="m">'+Object.keys(answerFlags).length+' flagged for review on this device.</p><button onclick="go({v:\'flagged\'})">Review flags</button></div>'}
function removeAnswerFlag(key){delete answerFlags[key];saveAnswerFlags();flaggedPage()}
function exportAnswerFlags(){const url=URL.createObjectURL(new Blob([JSON.stringify(Object.values(answerFlags),null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='Dummer_Biology_flagged_answers.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)}
function flaggedPage(){head('Flagged answers',1);const rows=Object.values(answerFlags);$.querySelector('.page').insertAdjacentHTML('beforeend','<div class="card"><p class="m">Flags are saved locally for reviewing questionable answers or reporting them to the app maintainer. They do not change marks.</p><button '+(!rows.length?'disabled ':'')+'onclick="exportAnswerFlags()">Export flags</button></div>'+rows.map(r=>'<div class="card"><b>'+esc(r.prompt)+'</b><p>Recorded answer: '+esc(r.answer)+'</p><button data-key="'+escAttr(r.key)+'" onclick="removeAnswerFlag(this.dataset.key)">Remove flag</button></div>').join('')+(!rows.length?'<p class="m">No answers flagged yet.</p>':''))}
