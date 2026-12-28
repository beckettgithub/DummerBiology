// Original, lightweight vector teaching animations. Not to scale. Stage
// transitions are intentionally schematic, and nothing autoplays.
const ANIM9={
 mitosis:{u:'gen',title:'Mitosis',code:'D3.2',steps:[
 ['Interphase (after S phase)','DNA has replicated. Chromosomes are represented as two sister chromatids, with one homologous pair.'],
 ['Prophase','Chromosomes condense and the nuclear envelope breaks down. The spindle forms.'],
 ['Metaphase','Duplicated chromosomes align independently at the cell equator.'],
 ['Anaphase','Sister chromatids separate and move toward opposite poles.'],
 ['Telophase and cytokinesis','Two nuclei form and the cell divides. Each daughter cell retains the same chromosome number (2n = 2 in this simplified model).']]},
 meiosis:{u:'gen',title:'Meiosis I and II',code:'D3.1',steps:[
 ['Prophase I','Homologous chromosomes pair; crossing over can exchange corresponding DNA segments.'],
 ['Metaphase I','Pairs of homologous chromosomes align at the equator.'],
 ['Anaphase I','Homologous chromosomes separate. Sister chromatids remain attached.'],
 ['Telophase I and cytokinesis','Two haploid cells form. Their chromosomes still have two sister chromatids.'],
 ['Metaphase II','Chromosomes line up individually in each haploid cell.'],
 ['Anaphase II','Sister chromatids separate in both cells.'],
 ['Telophase II and cytokinesis','Four haploid cells form, with one unreplicated chromosome each in this simplified model.']]},
 dna:{u:'gen',title:'DNA replication',code:'D3.2',steps:[
 ['Original double strand','A pairs with T and G pairs with C. The strands run in opposite directions.'],
 ['Unwinding','Helicase opens the parental double helix, exposing the two templates.'],
 ['Complementary synthesis','DNA polymerase builds new complementary DNA in the 5′ to 3′ direction. The lagging strand is synthesized discontinuously.'],
 ['Two daughter molecules','Each molecule contains one original strand and one newly synthesized strand: semiconservative replication.']]},
 circulation:{u:'ani',title:'Double circulation',code:'E3.3',steps:[
 ['Body → right atrium','Systemic veins return relatively oxygen-poor blood to the right atrium.'],
 ['Right atrium → right ventricle','Blood passes through the tricuspid valve.'],
 ['Right ventricle → lungs','The pulmonary arteries carry blood to lung capillaries, where gas exchange occurs.'],
 ['Lungs → left atrium','Pulmonary veins return oxygen-rich blood to the left atrium.'],
 ['Left atrium → left ventricle','Blood passes through the mitral valve.'],
 ['Left ventricle → body','The aorta and systemic arteries distribute oxygen-rich blood to body tissues.']]},
 ventilation:{u:'ani',title:'Ventilation and gas exchange',code:'E3.1',steps:[
 ['Inhalation','The diaphragm contracts and flattens, increasing thoracic volume. A pressure gradient draws air into the lungs.'],
 ['Alveolar gas exchange','Oxygen diffuses from air into capillary blood; carbon dioxide diffuses in the opposite direction.'],
 ['Exhalation','During quiet breathing, the diaphragm relaxes, thoracic volume decreases, and air flows out.']]},
 transport:{u:'pla',title:'Xylem and phloem transport',code:'F3.1',steps:[
 ['Water uptake','Water enters root tissues and moves toward the xylem.'],
 ['Transpiration pull','Evaporation from leaves creates tension. Cohesion of water helps sustain upward movement in xylem.'],
 ['Sugar production','Photosynthesis produces sugars in source tissues, typically mature leaves.'],
 ['Phloem translocation','Sugars are transported from sources toward sinks, such as growing tissues and roots. This movement can occur in different directions in separate sieve tubes.']]},
 fungus:{u:'bio',title:'Bread mould life cycle',code:'B3.3',steps:[
 ['Sporangia','Asexual sporangia form on specialized hyphae called sporangiophores.'],
 ['Spore dispersal','Spores can disperse from mature sporangia.'],
 ['Germination and growth','Under suitable conditions, spores germinate and hyphae grow into a mycelium.'],
 ['Compatible mating types','Compatible hyphae may form gametangia and fuse during sexual reproduction.'],
 ['Zygosporangium','A resistant zygosporangium develops. Nuclear fusion and later meiosis are part of the sexual cycle.'],
 ['Return to spores','Germination after meiosis can produce a sporangium releasing haploid spores. The cycle continues.']]},
 flower:{u:'pla',title:'Flowering plant reproduction',code:'F3.3',steps:[
 ['Pollination','Pollen lands on a compatible stigma, often carried by an animal or wind.'],
 ['Pollen tube growth','A pollen tube grows through the style toward an ovule in the ovary.'],
 ['Double fertilization','One sperm cell fuses with the egg, forming a zygote. The other fuses with the central cell, giving rise to endosperm.'],
 ['Seed and fruit development','The ovule develops into a seed and the ovary usually develops into a fruit.']]}
};
let anim9State={key:null,step:0,t:0,playing:false,speed:1,raf:0,last:0,paint:0};
const ANIM9_VISITED={};let anim9Seen={};try{let a=JSON.parse(localStorage.getItem('dummer-animations-v1')||'{}');for(const k of Object.keys(ANIM9))if(a[k]===true)anim9Seen[k]=true}catch{}
function saveAnim9(){try{localStorage.setItem('dummer-animations-v1',JSON.stringify(anim9Seen))}catch{}}
function mergeAnim9(data){for(const k of Object.keys(ANIM9))if(data?.[k]===true)anim9Seen[k]=true;saveAnim9()}
function animations9Page(){head('Process animations');const u=S.u||'',items=Object.entries(ANIM9).filter(([,a])=>!u||a.u===u);$.querySelector('.page').insertAdjacentHTML('beforeend','<div class="card lab9-library-head"><div><h2>Biology in motion</h2><p class="m">Step through simplified biological processes, or play the sequence at your own pace.</p></div><button onclick="go({v:\'labs\',u:\''+u+'\'})">Virtual laboratories →</button></div>'+lab9Filter('animations',u)+'<div class="grid">'+items.map(([k,a])=>'<article class="card lab9-tile" data-unit="'+a.u+'"><span class="m">'+esc(U[a.u])+' · '+a.code+'</span><h2>'+esc(a.title)+'</h2><p>'+a.steps.length+' stages · interactive playback</p><button class="p" onclick="go({v:\'anim9\',anim:\''+k+'\'})">'+(anim9Seen[k]?'Review animation ✓':'Open animation')+'</button></article>').join('')+'</div>')}
function stopAnim9(){if(anim9State.raf)cancelAnimationFrame(anim9State.raf);anim9State.raf=0;anim9State.playing=false;anim9State.last=0}
function animation9Page(){
 const k=S.anim,a=ANIM9[k];if(!a){go({v:'animations'});return}stopAnim9();anim9State={key:k,step:0,t:0,playing:false,speed:1,raf:0,last:0,paint:0};ANIM9_VISITED[k]=new Set();head(a.title);
 $.querySelector('.page').insertAdjacentHTML('beforeend','<div class="lab9-nav"><button onclick="go({v:\'animations\',u:\''+a.u+'\'})">← Animation library</button><button onclick="go({v:\'curriculum\',strand:\''+a.code[0]+'\'})">Curriculum '+a.code+'</button></div><div class="anim9-layout"><section class="card"><div class="anim9-stage" id="anim9Stage"></div><div class="anim9-controls"><button id="anim9Prev" onclick="anim9Step(-1)">Previous</button><button class="p" id="anim9Play" onclick="anim9Toggle()">▶ Play</button><button id="anim9Next" onclick="anim9Step(1)">Next</button><label>Speed <select aria-label="Animation speed" onchange="anim9State.speed=+this.value"><option value=".5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option></select></label></div><label class="anim9-scrub">Stage <input id="anim9Scrub" aria-label="Animation stage" type="range" min="0" max="'+(a.steps.length-1)+'" step="1" value="0" oninput="anim9Seek(+this.value)"><span id="anim9Count"></span></label><p class="m">Original teaching schematic · not to scale. Motion pauses when you leave this page.</p></section><aside class="card anim9-info"><h2 id="anim9Heading"></h2><p id="anim9Description"></p><div class="anim9-steps">'+a.steps.map(([title],i)=>'<button data-step="'+i+'" onclick="anim9Seek('+i+')"><span>'+ (i+1)+'</span>'+esc(title)+'</button>').join('')+'</div><p class="m" id="anim9Complete"></p></aside></div>');
 if(S.anim==='circulation')document.querySelector('.anim9-info').insertAdjacentHTML('beforeend','<button onclick="go({v:\'heartvalves\'})">Study heart valves &amp; cardiac phases →</button>');
 anim9Render(true)
}
function anim9Seek(i){stopAnim9();const a=ANIM9[anim9State.key];anim9State.step=Math.max(0,Math.min(a.steps.length-1,i));anim9State.t=0;anim9Render(true)}
function anim9Step(d){anim9Seek(anim9State.step+d)}
function anim9Toggle(){
 const s=anim9State;if(s.playing){stopAnim9();anim9Render(true);return}
 if(s.step===ANIM9[s.key].steps.length-1&&s.t>=.99){s.step=0;s.t=0}
 s.playing=true;s.last=0;s.paint=0;anim9Render(true);s.raf=requestAnimationFrame(anim9Tick)
}
function anim9Tick(now){
 const s=anim9State;if(!s.playing||S.v!=='anim9'||S.anim!==s.key){stopAnim9();return}
 if(s.last)s.t+=Math.min(100,now-s.last)*s.speed/4400;s.last=now;let stepChange=false;
 if(s.t>=1){if(s.step<ANIM9[s.key].steps.length-1){s.step++;s.t=0;stepChange=true}else{s.t=1;stopAnim9();anim9Render(true);return}}
 if(stepChange||now-s.paint>65){s.paint=now;anim9Render(stepChange)}
 s.raf=requestAnimationFrame(anim9Tick)
}
function anim9Render(full){
 const s=anim9State,a=ANIM9[s.key],el=document.getElementById('anim9Stage');if(!el||!a)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;el.innerHTML=anim9Art(s.key,s.step,reduced?0.55:s.t);
 if(!full)return;
 ANIM9_VISITED[s.key].add(s.step);
 if(ANIM9_VISITED[s.key].size===a.steps.length){anim9Seen[s.key]=true;saveAnim9()}
 document.getElementById('anim9Heading').textContent=a.steps[s.step][0];document.getElementById('anim9Description').textContent=a.steps[s.step][1];
 document.getElementById('anim9Count').textContent=(s.step+1)+' / '+a.steps.length;document.getElementById('anim9Scrub').value=s.step;
 document.getElementById('anim9Prev').disabled=s.step===0;document.getElementById('anim9Next').disabled=s.step===a.steps.length-1;
 document.getElementById('anim9Play').textContent=s.playing?'❚❚ Pause':'▶ Play';document.getElementById('anim9Complete').textContent=anim9Seen[s.key]?'Sequence reviewed ✓':'Explore each stage to complete this animation.';
 document.querySelectorAll('.anim9-steps button').forEach(b=>{const on=+b.dataset.step===s.step;b.classList.toggle('active',on);b.setAttribute('aria-current',on?'step':'false')})
}
const a9c={red:'#d37983',blue:'#5c90c4',green:'#77ad79',gold:'#e3b85d',line:'#7896a9',ink:'#244458',light:'#dceff0',purple:'#9780bb'};
const a9Text=(x,y,t,size=15,fill='currentColor')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="middle" fill="'+fill+'">'+esc(t)+'</text>';
const a9Line=(x,y,X,Y,c=a9c.line,w=3,d='')=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" '+(d?'stroke-dasharray="'+d+'"':'')+'/>';
const a9Circle=(x,y,r,fill,stroke='none',sw=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const a9Cell=(x,y,rx,ry=rx,nuc=false)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="#c5e5dd" fill-opacity=".35" stroke="#5e9c99" stroke-width="3"/>'+(nuc?a9Circle(x,y,rx*.53,'#ddccea','#987db4',2):'');
const a9X=(x,y,c,sc=1,tip='')=>'<g transform="translate('+x+' '+y+') scale('+sc+')" stroke="'+c+'" stroke-width="8" stroke-linecap="round"><path d="M-13 -20L13 20M13 -20L-13 20"/>'+(tip?'<path d="M-13 -20L-6 -10" stroke="'+tip+'"/>':'')+'</g>';
const a9Rod=(x,y,c,sc=1,tip='')=>a9Line(x-7*sc,y-18*sc,x+7*sc,y+18*sc,c,8*sc)+(tip?a9Line(x-7*sc,y-18*sc,x-3*sc,y-8*sc,tip,8*sc):'');
const a9Wrap=(title,body)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 350" role="img" aria-label="'+escAttr(title)+'" class="anim9-svg"><rect width="640" height="350" rx="14" fill="var(--anim-bg,#e8f2f3)"/><g>'+body+'</g></svg>';
function a9Division(key,step,t){
 const c=a9c,move=.25+.75*t;let v='';
 if(key==='mitosis'){
  if(step===0||step===1||step===2){v+=a9Cell(320,174,132,112,step===0);const x1=step===2?320:282,x2=step===2?320:358,y1=step===2?142:163,y2=step===2?205:185;v+=a9X(x1,y1,c.red,1.15)+a9X(x2,y2,c.blue,1.15);if(step>0){for(const y of [142,205])v+=a9Line(204,174,320,y,c.line,1.5)+a9Line(436,174,320,y,c.line,1.5);v+=a9Circle(204,174,7,c.gold)+a9Circle(436,174,7,c.gold)}v+=a9Text(320,310,step===2?'Individual chromosomes align at the equator':'Two replicated chromosomes (2n = 2)',16,c.ink)}
  else if(step===3){v+=a9Cell(320,174,155,106);for(const s of [-1,1]){const x=320+s*(32+80*move);v+=a9Rod(x,145,c.red)+a9Rod(x,205,c.blue)+a9Line(320+s*140,174,x,145,c.line,1.5)+a9Line(320+s*140,174,x,205,c.line,1.5)}v+=a9Text(320,310,'Sister chromatids move to opposite poles',16,c.ink)}
  else{for(const x of [190,450])v+=a9Cell(x,170,104,100,true)+a9Rod(x-23,170,c.red)+a9Rod(x+23,170,c.blue)+a9Text(x,308,'2n = 2',17,c.ink);v+=a9Text(320,32,'Two genetically similar daughter cells',17,c.ink)}
 }else{
  if(step<3){v+=a9Cell(320,174,150,112,step===0);const distance=step===2?25+95*move:step===1?25:28;v+=a9X(320-distance,174,c.red,1.4,c.blue)+a9X(320+distance,174,c.blue,1.4,c.red);if(step>0){v+=a9Line(185,174,320-distance,174,c.line,2)+a9Line(455,174,320+distance,174,c.line,2)}v+=a9Text(320,310,step===0?'One homologous pair · crossing over':step===1?'Homologs align as a pair':'Homologs separate, sisters stay paired',16,c.ink)}
  else if(step<6){for(const [x,col] of [[190,c.red],[450,c.blue]]){v+=a9Cell(x,170,116,100,step===3);if(step===5){v+=a9Rod(x-(18+65*move),170,col)+a9Rod(x+(18+65*move),170,col,1,col===c.red?c.blue:c.red)}else{v+=a9X(x,170,col,1.25,col===c.red?c.blue:c.red);if(step===4)v+=a9Line(x-100,170,x,170,c.line,2)+a9Line(x+100,170,x,170,c.line,2)}v+=a9Text(x,307,'n = 1',16,c.ink)}}
  else{for(let i=0;i<4;i++){let x=83+i*158,col=i<2?c.red:c.blue;v+=a9Cell(x,174,66,69,true)+a9Rod(x,174,col,.9,i%2?(col===c.red?c.blue:c.red):'')+a9Text(x,267,'n = 1',15,c.ink)}v+=a9Text(320,36,'Four haploid products',18,c.ink)}
 }
 return v
}
function a9DNA(step,t){
 const c=a9c,seq='ATGCCGTA',other='TACGGCAT',pos=i=>88+i*65,col=b=>({A:c.green,T:c.gold,C:c.blue,G:c.red}[b]);let v='';
 const strand=(s,y,original,direction,offset=0)=>{let w=a9Line(70,y,570,y,original?c.line:c.purple,6);for(let i=0;i<s.length;i++)w+='<rect x="'+(pos(i+offset)-21)+'" y="'+(y-17)+'" width="42" height="34" rx="7" fill="'+col(s[i])+'"/>'+a9Text(pos(i+offset),y+5,s[i],16,c.ink);return w+a9Text(34,y+5,direction,13,c.ink)};
 if(step===0){v+=strand(seq,120,true,'5′')+strand(other,220,true,'3′');for(let i=0;i<8;i++)v+=a9Line(pos(i),140,pos(i),200,c.line,2,'4 5');v+=a9Text(608,125,'3′',13,c.ink)+a9Text(608,225,'5′',13,c.ink)}
 else if(step===1){v+=strand(seq,82,true,'5′')+strand(other,268,true,'3′');v+=a9Text(320,174,'Template strands separate',19,c.ink)}
 else {let n=step===3?8:Math.max(1,Math.floor(t*8)+1);v+=strand(seq,60,true,'5′')+strand(other.slice(8-n),126,false,'3′',8-n)+strand(seq.slice(0,n),224,false,'5′')+strand(other,290,true,'3′');if(step===2)v+=a9Text(320,179,'New strands pair with original templates',17,c.ink);else v+=a9Text(320,179,'One original + one new strand in each molecule',17,c.ink)}
 return v+a9Text(320,337,'Original backbone: blue-grey · newly synthesized backbone: purple',13,c.ink)
}
function a9Circulation(step,t){
 const c=a9c,points=[[320,298],[166,158],[166,220],[320,48],[474,158],[474,220],[320,298]];
 const cols=[c.blue,c.blue,c.blue,c.red,c.red,c.red];let v='';
 const node=(x,y,label,color)=>'<rect x="'+(x-66)+'" y="'+(y-25)+'" width="132" height="50" rx="15" fill="'+color+'" stroke="#55738a" stroke-width="2"/>'+a9Text(x,y+5,label,14,c.ink);
 for(let i=0;i<6;i++){
  const a=points[i],b=points[i+1],x1=a[0],y1=a[1],x2=b[0],y2=b[1];v+=a9Line(x1,y1,x2,y2,cols[i],i===step?9:4,i===step?'':'7 7');
  if(i===step){let f=.11+.78*t;v+=a9Circle(x1+(x2-x1)*f,y1+(y2-y1)*f,10,cols[i],'#fff',3)}
 }
 v+=node(320,48,'Lungs','#bededc')+node(166,158,'Right atrium','#b6d5ea')+node(166,220,'Right ventricle','#b6d5ea')+node(474,158,'Left atrium','#f0b7b7')+node(474,220,'Left ventricle','#f0b7b7')+node(320,298,'Body tissues','#c4dbc4');
 v+=a9Text(80,337,'Blue: O₂-poor',12,c.ink)+a9Text(555,337,'Red: O₂-rich',12,c.ink);return v
}
function a9Vent(step,t){
 const c=a9c;if(step===1){let v='<ellipse cx="270" cy="174" rx="142" ry="108" fill="#c1e0ef" stroke="#79a8c4" stroke-width="4"/><path d="M415 54Q535 150 415 293" fill="none" stroke="#b86f76" stroke-width="35"/>';
 for(let i=0;i<7;i++){let y=89+i*27;v+=a9Circle(300+(130*t),y,7,c.blue)+a9Circle(411-120*t,y+10,7,c.gold)}
 return v+a9Text(251,175,'Alveolar air',19,c.ink)+a9Text(510,178,'Blood',18,c.ink)+a9Text(320,324,'Blue: O₂ toward blood · Gold: CO₂ toward alveolar air',16,c.ink)}
 const f=step===0?t:1-t,rx=75+25*f,ry=87+23*f;let v=a9Line(320,28,320,112,c.line,13)+a9Line(320,90,225,135,c.line,9)+a9Line(320,90,415,135,c.line,9);
 for(const x of [217,423])v+='<ellipse cx="'+x+'" cy="'+(155+12*f)+'" rx="'+rx+'" ry="'+ry+'" fill="#df9d9e" stroke="#a76c77" stroke-width="3"/>';
 v+='<path d="M112 272Q320 '+(195+80*f)+' 528 272" fill="none" stroke="'+c.gold+'" stroke-width="12" stroke-linecap="round"/>'+a9Line(320,step===0?40:85,320,step===0?82:38,c.blue,6,'5 4');
 return v+a9Text(320,312,step===0?'Diaphragm contracts and flattens':'Diaphragm relaxes and rises',17,c.ink)
}
function a9Plant(step,t){
 const c=a9c;let v='<rect x="98" y="286" width="444" height="52" rx="10" fill="#c4a685"/><path d="M320 302V59M320 166L190 118M320 111L450 66" fill="none" stroke="#639d67" stroke-width="19" stroke-linecap="round"/><path d="M320 300L240 330M320 300L397 330" stroke="#92683f" stroke-width="10" stroke-linecap="round"/><ellipse cx="185" cy="119" rx="77" ry="34" fill="#7bb76b" transform="rotate(15 185 119)"/><ellipse cx="455" cy="67" rx="77" ry="34" fill="#80b96c" transform="rotate(-15 455 67)"/>';
 if(step<2){for(let i=0;i<6;i++){const y=300-((i*45+230*t)%240);v+=a9Circle(315,y,6,c.blue)}if(step===1)for(let i=0;i<5;i++)v+=a9Circle(140+i*22,95-50*t,5,c.blue);v+=a9Text(520,210,'Water ↑',18,c.ink)}
 else if(step===2){v+=a9Circle(550,44,25,c.gold)+a9Text(475,126,'Sugar made in leaf',16,c.ink)}
 else{for(let i=0;i<6;i++){let y=68+((i*43+230*t)%230);v+=a9Circle(326,y,6,c.gold)}v+=a9Text(490,211,'Sugar to sink ↓',18,c.ink)}
 return v
}
function a9Fungus(step,t){
 const c=a9c;let v='<rect x="35" y="282" width="570" height="38" rx="16" fill="#c9b69f"/>';
 const hypha=(x,y,col)=>a9Line(x,y,x-55,y+20,col,6)+a9Line(x,y,x+55,y+20,col,6)+a9Line(x,y,x-30,y+36,col,5)+a9Line(x,y,x+30,y+33,col,5);
 if(step===0||step===1||step===5){for(let i=0;i<3;i++){let x=190+i*130,y=130+(i%2)*35;v+=hypha(x,272,c.line)+a9Line(x,271,x,y,c.line,8)+a9Circle(x,y,31,'#9286a6','#544a6d',3);if(step!==0)for(let j=0;j<8;j++)v+=a9Circle(x+Math.cos(j*2.4)*(34+52*t),y+Math.sin(j*2.4)*(34+52*t),4,c.purple)}v+=a9Text(320,42,step===0?'Sporangia bearing spores':'Spores disperse',18,c.ink)}
 else if(step===2){for(let i=0;i<3;i++){let x=190+i*130;v+=a9Circle(x,215,11,c.purple)+a9Line(x,225,x,256,c.line,6)+hypha(x,256,c.line)}v+=a9Text(320,42,'Germinating spores form hyphae',18,c.ink)}
 else if(step===3){v+=hypha(150,251,c.blue)+hypha(490,251,c.red)+a9Line(150,250,288,160,c.blue,9)+a9Line(490,250,352,160,c.red,9)+a9Circle(288,160,27,c.blue)+a9Circle(352,160,27,c.red)+a9Text(320,56,'Compatible mating types',18,c.ink)}
 else{v+=hypha(170,252,c.blue)+hypha(470,252,c.red)+a9Line(170,252,286,174,c.blue,9)+a9Line(470,252,354,174,c.red,9)+a9Circle(320,174,47,'#756485','#50415d',5)+a9Text(320,56,'Zygosporangium',18,c.ink)}
 return v
}
function a9Flower(step,t){
 const c=a9c;
 let v='<path d="M320 285V184" stroke="#639d67" stroke-width="16"/><ellipse cx="320" cy="235" rx="57" ry="53" fill="#a9d48a" stroke="#60965b" stroke-width="3"/><ellipse cx="320" cy="235" rx="22" ry="27" fill="#f6d38b"/><path d="M320 186V87" stroke="#8fbd79" stroke-width="18"/><ellipse cx="320" cy="81" rx="36" ry="13" fill="#85b86e"/>';
 for(const x of [220,420])v+='<path d="M'+x+' 250V135" stroke="#c8aa63" stroke-width="7"/><ellipse cx="'+x+'" cy="130" rx="23" ry="13" fill="#dfb95b"/>';
 if(step===0){for(let i=0;i<6;i++)v+=a9Circle(225+(320-225)*t+i*3,114-27*t+i*2,5,c.gold);v+=a9Text(320,40,'Pollen reaches stigma',18,c.ink)}
 if(step===1){v+=a9Line(320,93,320,93+132*t,c.gold,6,'5 2')+a9Circle(320,93,7,c.gold)+a9Text(320,40,'Pollen tube grows toward ovule',18,c.ink)}
 if(step===2){v+=a9Line(320,93,320,215,c.gold,6,'5 2')+a9Circle(314,232,7,c.purple)+a9Circle(326,245,7,c.blue)+a9Text(320,40,'Egg and central cell receive sperm',18,c.ink)}
 if(step===3){v='<path d="M320 303V216" stroke="#639d67" stroke-width="13"/><ellipse cx="320" cy="183" rx="108" ry="94" fill="#e3ae6e" stroke="#b78453" stroke-width="4"/><ellipse cx="320" cy="183" rx="35" ry="55" fill="#eed89c" stroke="#b38b5b" stroke-width="3"/>'+a9Text(320,187,'Seed',15,c.ink)+a9Text(320,55,'Fruit develops around seed',18,c.ink)}
 return v
}
function anim9Art(k,step,t){let v=k==='mitosis'||k==='meiosis'?a9Division(k,step,t):k==='dna'?a9DNA(step,t):k==='circulation'?a9Circulation(step,t):k==='ventilation'?a9Vent(step,t):k==='transport'?a9Plant(step,t):k==='fungus'?a9Fungus(step,t):a9Flower(step,t);return a9Wrap(ANIM9[k].title+' — '+ANIM9[k].steps[step][0],v)}
