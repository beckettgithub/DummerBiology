const slides10=[
 ['giardia','Giardia','Look for bilateral symmetry and paired nuclei in the trophozoite.'],
 ['tryp','Trypanosoma','Look for elongated, curved forms between blood cells.'],
 ['leish','Leishmania','Compare the small parasite forms with the surrounding host cells.'],
 ['trich','Trichomonas','Compare the shape of the cell and its single nucleus with Giardia.'],
 ['grampos','Gram-positive bacteria','Look for violet-stained bacterial cells.'],
 ['gramneg','Gram-negative bacteria','Look for pink or red bacterial cells.'],
 ['virus','Virus particles','This electron micrograph shows much smaller structures than a light microscope can resolve.']
].flatMap(([id,name,note],i)=>[1,2].slice(0,i<3?2:1).map(n=>({asset:QUIZ_ASSETS[id+'_micro'+(n===1?'':n)],id,name,note,label:name+(i<3?' · '+n:'')})));
function micro10(){
 head('Virtual microscope',1);
 S.round=null;slide10(0)
}
function startSlides10(){
 S.round={order:shuf(slides10.map((_,i)=>i)),i:0,score:0};
 slide10(S.round.order[0])
}
function slide10(index){
 const q=slides10[index],r=S.round;
 const page=$.querySelector('.page');page.querySelector('.scope10')?.remove();
 page.insertAdjacentHTML('beforeend',`<section class="scope10 card"><div>
 <div class="field10"><img draggable="false" src="${q.asset.src}" alt="${r?'Unknown slide':q.label}"></div>
 <p class="m">Drag to pan at higher zoom. These are digital controls on a still image.</p>
 ${[['Zoom',1,5,1,.1],['Focus',0,8,8,.1],['Brightness',40,180,100,1]].map(([t,min,max,v,step])=>`<label>${t}<input type="range" min="${min}" max="${max}" value="${v}" step="${step}"><output></output></label>`).join('')}
 <button id="centre10">Reset view</button></div><div class="ten">
 ${r?`<small>Slide ${r.i+1} / 10 · ${r.score} correct so far</small><h2>What do you see?</h2><div class="microChoices10"></div><div id="result10" role="status"></div><button onclick="go({v:'micro'})">Exit identification</button>`:`<h2>Slide collection</h2><select aria-label="Choose slide" onchange="slide10(+this.value)">${slides10.map((s,i)=>`<option value="${i}" ${i===index?'selected':''}>${s.label}</option>`).join('')}</select><div id="result10"></div><button class="p" onclick="startSlides10()">Identify 10 slides</button>`}
 </div></section>`);
 const field=page.querySelector('.field10'),img=field.firstElementChild,controls=[...page.querySelectorAll('.scope10 input[type=range]')];
 let x=0,y=0,drag;
 function adjust(){
  const [z,f,b]=controls.map(el=>+el.value);
  const clamp=(t,w)=>Math.max(-w*(z-1)/2,Math.min(w*(z-1)/2,t));
  x=clamp(x,field.clientWidth);y=clamp(y,field.clientHeight);
  img.style.transform=`translate(${x}px,${y}px) scale(${z})`;
  img.style.filter=`blur(${(8-f)/z}px) brightness(${b}%)`;
  controls.forEach((el,i)=>el.nextElementSibling.textContent=[z.toFixed(1)+'×',Math.round(f*12.5)+'%',b+'%'][i])
 }
 controls.forEach(el=>el.oninput=adjust);
 page.querySelector('#centre10').onclick=()=>{controls.forEach(el=>el.value=el.defaultValue);x=y=0;adjust()};
 field.onpointerdown=e=>{drag=[e.clientX-x,e.clientY-y];field.setPointerCapture(e.pointerId)};
 field.onpointermove=e=>{if(drag){x=e.clientX-drag[0];y=e.clientY-drag[1];adjust()}};
 field.onpointerup=field.onpointercancel=()=>drag=null;adjust();
 const result=page.querySelector('#result10');
 const description=`<h3>${q.label}</h3><p>${q.note}</p><small><a target="_blank" rel="noopener" href="${q.asset.url}">${esc(q.asset.credit)}</a></small>`;
 if(!r){result.innerHTML=description;return}
 const options=page.querySelector('.microChoices10');
 const pool=q.id.startsWith('gram')?['Gram-positive bacteria','Gram-negative bacteria','Mixed Gram reaction','Unstained bacteria']:
  q.id==='virus'?['Virus particles','Membrane vesicles','Ribosome clusters','Bacterial endospores']:
  ['Giardia','Trichomonas','Trypanosoma','Leishmania'];
 for(const name of shuf(pool)){
  const b=document.createElement('button');b.className='c';b.textContent=name;options.append(b);
  b.onclick=()=>{
   const ok=name===q.name;if(ok)r.score++;
   for(const btn of options.querySelectorAll('.c')){btn.disabled=true;if(btn.textContent===q.name)btn.classList.add('ok')}
   if(!ok)b.classList.add('no');
   const done=++r.i===10;
   result.innerHTML=`<b>${ok?'Correct':'Review this slide'} · ${r.score} / ${r.i}</b>${description}<p><button class="p">${done?'Try again':'Next slide'}</button></p>`;
   result.querySelector('button').onclick=()=>done?startSlides10():slide10(r.order[r.i])
  }
 }
}
