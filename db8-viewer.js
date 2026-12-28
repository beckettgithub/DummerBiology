let R,CAM,CTL,SC,CUR,run=0,lastModel=-1,hemi,keyLight,fillLight;
const C={m:0,quiz:false,cut:false,hidden:new Set(),isolated:null,spread:0,sc:0,n:0,tg:null,sel:null,focus:false,feedback:'',modelQuery:'',partQuery:'',sectionAxis:'none',sectionValue:100};
const builtInCount=MODS.length;
C.catalogOpen=new Set(['whole-body','systems','course','micro','virus','plant','cell']);C.catalogScroll=0;C.pairChoice={};C.pan=false;C.idScope='course';let cameraFlight=null;
const labels=['Ciliate protist','Flagellate protist','Amoeboid protist','Prokaryote','Virus','Virus'];
const glyphs=['◉','⌁','✳︎','◈','✺','◇'];
function current(){return MODS[C.m]}
function escAttr(s){return esc(s).replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function mkModel(M){
 const g=new T.Group(),mats={},colored={},A=(id,geo,c,o={})=>{
  const a=o.a??1,key=id+':'+c+':'+a+':'+(o.offset||0),mat=colored[key]||(colored[key]=new T.MeshStandardMaterial({color:c,transparent:a<1,opacity:a,roughness:.55,metalness:.01,side:T.DoubleSide,depthWrite:a>=1,polygonOffset:!!o.offset,polygonOffsetFactor:o.offset||0,polygonOffsetUnits:(o.offset||0)*2})),m=new T.Mesh(geo,mat);
  mats[id]??=mat;m.position.set(...(o.p||[0,0,0]));m.scale.set(...(o.s||[1,1,1]));m.rotation.set(...(o.r||[0,0,0]));m.userData.part=id;g.add(m);return m;
 };
 A.rad=(id,geo,c,v,ax,off,o)=>{const m=A(id,geo,c,o),n=v.clone().normalize();m.position.copy(v).multiply(new T.Vector3(...ax)).addScaledVector(n,off);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),n);return m};
 if(M.imported){for(const part of M.meshes){const mesh=new T.Mesh(part.geo.clone(),part.mat.map(m=>m.clone()));if(mesh.material.length===1)mesh.material=mesh.material[0];mesh.userData.part=part.id;g.add(mesh);mats[part.id]??=Array.isArray(mesh.material)?mesh.material[0]:mesh.material}}
 else {M.b(A);if(!M.referenceOnly||M.bp9)batchOpaqueParts(g)}
 g.updateMatrixWorld(true);
 const centers={},counts={};g.children.forEach(m=>{const id=m.userData.part; m.userData.base=m.position.clone();const b=new T.Box3().setFromObject(m);(centers[id]??=new T.Vector3()).add(b.getCenter(new T.Vector3()));counts[id]=(counts[id]||0)+1});
 const whole=new T.Box3().setFromObject(g),origin=whole.getCenter(new T.Vector3()),radius=whole.getSize(new T.Vector3()).length()/2;
 Object.keys(centers).forEach((id,i)=>{const p=centers[id].divideScalar(counts[id]).sub(origin);if(p.length()<radius*.12)p.set(Math.cos(i*2.4),.5*Math.sin(i*1.7),Math.sin(i*2.4));centers[id]=p.normalize().multiplyScalar(radius*.65)});
 return {g,mats,centers};
}
function batchOpaqueParts(g){
 const groups=new Map();for(const mesh of g.children){if(mesh.material.transparent||!mesh.geometry.attributes.normal||mesh.material.map)continue;const k=mesh.userData.part+'|'+mesh.material.uuid;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(mesh)}
 const retired=new Set();
 for(const list of groups.values()){
  if(list.length<8)continue;
  let count=0,nIndex=0;for(const m of list){count+=m.geometry.attributes.position.count;nIndex+=m.geometry.index?.count||m.geometry.attributes.position.count}
  if(count>300000)continue;
  const pos=new Float32Array(count*3),normal=new Float32Array(count*3),idx=new Uint32Array(nIndex),p=new T.Vector3(),n=new T.Vector3(),nm=new T.Matrix3();let off=0,io=0;
  for(const m of list){m.updateMatrix();nm.getNormalMatrix(m.matrix);let a=m.geometry.attributes.position,b=m.geometry.attributes.normal,ind=m.geometry.index;
   for(let i=0;i<a.count;i++){p.fromBufferAttribute(a,i).applyMatrix4(m.matrix);n.fromBufferAttribute(b,i).applyMatrix3(nm).normalize();pos.set(p.toArray(),(off+i)*3);normal.set(n.toArray(),(off+i)*3)}
   for(let i=0;i<(ind?.count||a.count);i++)idx[io++]=off+(ind?ind.getX(i):i);off+=a.count;retired.add(m.geometry);g.remove(m)
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(normal,3));geo.setIndex(new T.BufferAttribute(count<65536?new Uint16Array(idx):idx,1));geo.computeBoundingSphere();
  const mesh=new T.Mesh(geo,list[0].material);mesh.userData.part=list[0].userData.part;g.add(mesh)
 }
 const stillUsed=new Set(g.children.map(m=>m.geometry));for(const geo of retired)if(!stillUsed.has(geo))geo.dispose()
}
function disposeCurrent(){if(!CUR)return;SC.remove(CUR.g);const geos=new Set(),mats=new Set();CUR.g.traverse(o=>{if(o.isMesh){geos.add(o.geometry);(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>mats.add(m))}});geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());CUR=null}
function buildRenderer(){R=new T.WebGLRenderer({antialias:true,alpha:true});window.dbRenderer=R;R.setPixelRatio(renderScale());R.outputEncoding=T.sRGBEncoding;R.clippingPlanes=[];CAM=new T.PerspectiveCamera(42,1,.012,120);CTL=new T.OrbitControls(CAM,R.domElement);CTL.enableDamping=true;CTL.addEventListener('change',requestFrame);CTL.addEventListener('start',()=>{cameraFlight=null});window.addEventListener('resize',requestFrame);new ResizeObserver(requestFrame).observe(R.domElement);CTL.minDistance=.2;CTL.maxDistance=40;CTL.enablePan=true;CTL.screenSpacePanning=true;CTL.mouseButtons.MIDDLE=T.MOUSE.PAN;CTL.mouseButtons.RIGHT=T.MOUSE.PAN;CTL.touches.TWO=T.TOUCH.DOLLY_PAN;SC=new T.Scene();hemi=new T.HemisphereLight(0xe8f2ff,0x9daabc,.85);SC.add(hemi);keyLight=new T.DirectionalLight(0xfff3e4,.8);keyLight.position.set(5,8,7);SC.add(keyLight);fillLight=new T.DirectionalLight(0x85b9ff,.45);fillLight.position.set(-6,1,-5);SC.add(fillLight);applyLighting()}
function resetCamera(){cameraFlight=null;if(!CUR)return;CTL.minDistance=.2;CAM.near=.012;CAM.updateProjectionMatrix();const box=new T.Box3().setFromObject(CUR.g),center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3()),stage=document.getElementById('st'),aspect=stage.clientWidth/Math.max(1,stage.clientHeight),tan=Math.tan(T.MathUtils.degToRad(CAM.fov/2)),distance=Math.max(size.y/(2*tan),size.x/(2*tan*Math.min(1,aspect)))*1.16+size.z*.4;CTL.target.copy(center);CAM.position.copy(center).add(new T.Vector3(0,distance*.14,Math.max(3,distance)));CTL.update()}
// Use local anatomical context, not a microscopic zoom or an entire vascular tree.
function wholeHuman(m=current()){return m.bp9==='whole'||!!m.refAsset?.key.startsWith('united-')}
function courseHumanKeys(m){
 if(m.bp9)return [...(m.courseKeys||[])];
 // SBI3U animal systems focuses on respiratory, circulatory and digestive
 // anatomy. No skeletal, muscular, urinary, reproductive or neurological targets.
 const major=/^(?:(?:left|right) )?(?:heart|lung[s]?|aorta|superior vena cava|inferior vena cava|pulmonary arter(?:y|ies)|pulmonary vein[s]?|trachea|main bronchus|main bronchi|diaphragm|esophagus|oesophagus|stomach|small intestine|large intestine|rectum|vermiform appendix|liver|gallbladder|pancreas|tongue|salivary gland[s]?)$/i;
 const detailed=/^(?:(?:left|right) )?(?:cardiac atrium|atrium|heart (?:left|right) ventricle|ventricle|aortic valve|mitral valve|pulmonary valve|tricuspid valve|interventricular septum|pulmonary trunk|duodenum|jejunum|ileum|cecum|caecum|ascending colon|transverse colon|descending colon|sigmoid colon|epiglottis|larynx|pharynx|bronchus|bronchiole[s]?|alveol(?:us|i))$/i;
 return [...(m.refMapped||[])].filter(id=>major.test(m.P[id][0])||(!wholeHuman(m)&&detailed.test(m.P[id][0])))
}
function hasCourseScope(m){return !!m.bp9||wholeHuman(m)||(m.refAsset&&['Circulatory','Respiratory','Digestive'].includes(m.refSystem))}
function humanScopeButtons(m){
 if(!m.refMapped?.size)return '';
 const n=courseHumanKeys(m).length;
 return '<div class="id-scope">'+(n?'<button class="p" onclick="startHumanScope(&quot;course&quot;)">SBI3U identification <small>'+n+' structures</small></button>':'')+'<button onclick="startHumanScope(&quot;advanced&quot;)">Advanced anatomy <small>'+m.refMapped.size+' structures</small></button></div>'
}
function startHumanScope(scope){C.idScope=scope;setMode(true)}
function identifyRegion(id){
 CUR.g.updateMatrixWorld(true);const m=current(),boxes=new Map();
 for(const mesh of CUR.g.children){const key=mesh.userData.part,box=boxes.get(key)||new T.Box3();box.expandByObject(mesh);boxes.set(key,box)}
 const target=boxes.get(id);if(target&&dnaBase10(m,id))for(const [k,b] of boxes)if(dnaBase10(m,k))target.union(b);if(!target||target.isEmpty())return null;
 const whole=new T.Box3();for(const b of boxes.values())whole.union(b);
 const center=target.getCenter(new T.Vector3()),extent=whole.getSize(new T.Vector3()).length(),targetSize=target.getSize(new T.Vector3()).length();
 const limbAtlas=['Skeletal','Muscular'].includes(m.bodyKind)||/^(?:Skeleton & joints|Muscles|Skeletal & joints)$/.test(m.partLayer?.[id]||'');
 const heartValve=!!m.refAsset?.key.startsWith('heart-')&&/valve/i.test(m.P[id]?.[0]||'');
 const local=wholeHuman(m)||limbAtlas||heartValve,region=target.clone(),related=new Set([id]),nearby=new Set(),name=m.P[id]?.[0]||'',layer=m.partLayer?.[id];
 if(limbAtlas||heartValve){
  // Never let a neighboring long bone inflate the camera to the whole atlas.
  const pad=Math.max(extent*(heartValve ? .075 : .065),targetSize*.16);
  region.expandByScalar(pad);
  const vicinity=region.clone().expandByScalar(extent*.035);
  for(const [k,b] of boxes){
   if(k===id||!b.intersectsBox(vicinity))continue;
   const lk=m.partLayer?.[k];
   if(limbAtlas&&layer&&lk!==layer)continue;
   nearby.add(k);
   if(region.containsPoint(b.getCenter(new T.Vector3()))&&b.getSize(new T.Vector3()).length()<Math.max(targetSize*1.3,extent*.20))related.add(k);
  }
 }else if(local){
  const cardiac=layer==='Heart'||/vena cava|pulmonary (?:artery|vein|trunk)|aort(?:a|ic arch)|coronary|cardiac|heart/i.test(name)&&center.y>0.6&&center.y<2.1;
  const oral=layer==='Digestive'&&/mouth|tongue|teeth|palate|gingiva|salivary|parotid|submandibular|sublingual|buccal|frenulum/i.test(name);
  const radius=cardiac ? .48 : oral ? .38 : Math.max(.48,Math.min(.88,targetSize*.6+.2));
  // Include the complete heart for central great vessels, but not distant arterial branches.
  if(cardiac)for(const k of m.layers.Heart||[]){if(boxes.has(k)){region.union(boxes.get(k));related.add(k)}}
  const cardiacArea=cardiac?region.clone().expandByScalar(.21):null;
  for(const [k,box] of boxes){if(k===id||related.has(k))continue;const size=box.getSize(new T.Vector3()).length(),dist=box.distanceToPoint(center),kc=box.getCenter(new T.Vector3()),lk=m.partLayer[k];
   if(size>2.25||lk==='Skin & connective'||dist>radius||kc.distanceTo(center)>radius*1.7||(cardiac&&!cardiacArea.containsPoint(kc)))continue;
   // Simplified regional system: omit unrelated organs entirely. Retain oral
   // structures and jaw landmarks for the mouth, not the brain or neck.
   const kn=m.P[k]?.[0]||'';
   if(cardiac&&m.bp9==='whole'&&!/^(heart|aorta|superior vena cava|inferior vena cava|pulmonary (?:arteries|veins|trunk))$/i.test(kn))continue;
   if(oral){if(!(lk==='Digestive'&&/mouth|tongue|teeth|palate|gingiva|salivary|parotid|submandibular|sublingual|buccal|frenulum/i.test(kn))&&!/mandible|maxilla|jaw|teeth/i.test(kn))continue;}
   else if(lk!==layer&&!(cardiac&&['Heart','Arteries','Veins','Vessels'].includes(lk)))continue;
   nearby.add(k);
   const same=(lk===layer&&size<1.25)||(cardiac&&['Heart','Arteries','Veins','Vessels'].includes(lk)&&size<1.1);
   if(same){related.add(k);if(!cardiac&&kc.distanceTo(center)<radius)region.union(box)}
  }
  // Add breathing room even around a tiny target.
  region.expandByScalar(cardiac ? .12 : oral ? .12 : .16);
 }else{
  // Keep the organ or cell visible for small features; giant models still frame locally.
  for(const k of boxes.keys())nearby.add(k);
  const pad=Math.max(targetSize*.35,extent*.16);region.expandByScalar(pad);
  if(extent<7&&targetSize<extent*.6)region.union(whole);
 }
 return {region,related,nearby,local,extent}
}
function frameIdentifyTarget(id=C.tg,context=null){
 if(!CUR||!CTL||!CAM||!id)return;
 const ctx=context||identifyRegion(id);if(!ctx)return;
 const stage=document.getElementById('st'),aspect=Math.max(.15,(stage?.clientWidth||1)/Math.max(1,stage?.clientHeight||1));
 const sphere=ctx.region.getBoundingSphere(new T.Sphere()),radius=Math.max(.05,sphere.radius),halfV=T.MathUtils.degToRad(CAM.fov/2),halfH=Math.atan(Math.tan(halfV)*aspect);
 const distance=Math.max(.8,radius/Math.sin(Math.min(halfV,halfH))*1.13);
 const direction=CAM.position.clone().sub(CTL.target);if(direction.lengthSq()<1e-12)direction.set(0,.14,1);direction.normalize();
 CTL.minDistance=.05;CAM.near=.008;CAM.aspect=aspect;CAM.updateProjectionMatrix();
 const damp=CTL.enableDamping;CTL.enableDamping=false;CTL.update();CTL.enableDamping=damp;
 const end=sphere.center.clone().addScaledVector(direction,distance);
 cameraFlight={start:performance.now(),duration:(matchMedia('(prefers-reduced-motion: reduce)').matches||prefs.quality==='eco')?0:720,from:CAM.position.clone(),fromTarget:CTL.target.clone(),to:end,toTarget:sphere.center.clone()};
 requestFrame()
}
function animateCamera(time){
 if(!cameraFlight)return;const f=cameraFlight,t=f.duration?Math.min(1,Math.max(0,(time-f.start)/f.duration)):1,e=t*t*(3-2*t);
 CAM.position.lerpVectors(f.from,f.to,e);CTL.target.lerpVectors(f.fromTarget,f.toTarget,e);if(t>=1)cameraFlight=null;else requestFrame()
}
function wholeIdentifyView(){if(!CUR)return;for(const mesh of CUR.g.children)mesh.visible=true;resetCamera()}
function setPanMode(on){
 C.pan=!!on;if(!CTL)return;
 CTL.mouseButtons.LEFT=C.pan?T.MOUSE.PAN:T.MOUSE.ROTATE;CTL.touches.ONE=C.pan?T.TOUCH.PAN:T.TOUCH.ROTATE;
 R.domElement.style.cursor=C.pan?'grab':'';
 const b=document.getElementById('atlasPan');if(b){b.setAttribute('aria-pressed',String(C.pan));b.textContent=C.pan?'✋ Pan on':'✋ Pan'}
 const hint=document.getElementById('cameraHint');if(hint)hint.textContent=C.pan?'Drag to pan · Scroll or pinch to zoom':'Drag to orbit · Right/middle drag or two fingers to pan · Pinch or scroll to zoom';
}
function setupCameraToolbar(){
 const top=document.querySelector('#st')?.parentElement?.querySelector('.stage-top');if(!top)return;if(top.querySelector('.camera-toolbar')){setPanMode(C.pan);return}
 const tools=document.createElement('div');tools.className='camera-toolbar';
 for(const b of [...top.querySelectorAll('button')])tools.appendChild(b);
 if(C.quiz){const focus=document.createElement('button');focus.type='button';focus.textContent='◎ Frame target';focus.title='Zoom back to the highlighted structure';focus.onclick=()=>highlightTarget(C.tg);tools.prepend(focus);const reset=tools.querySelector('button[onclick="resetCamera()"]');if(reset){reset.textContent='Whole model';reset.onclick=wholeIdentifyView}}
 const pan=document.createElement('button');pan.id='atlasPan';pan.type='button';pan.title='Toggle drag-to-pan instead of orbiting';pan.onclick=()=>setPanMode(!C.pan);tools.appendChild(pan);top.appendChild(tools);
 const stage=top.parentElement;let bottom=stage.querySelector('.stage-bottom');if(!bottom){bottom=document.createElement('div');bottom.className='stage-bottom';stage.appendChild(bottom)}
 const spans=bottom.querySelectorAll('span');let hint=spans[spans.length-1];if(!hint||hint.id==='selectionChip'){hint=document.createElement('span');bottom.appendChild(hint)}hint.id='cameraHint';hint.style.marginLeft='auto';setPanMode(C.pan)
}
function resetModelState(){C.hidden=new Set(current().defaultHidden||[]);C.isolated=null;C.cut=false;C.spread=0;C.sel=null;C.tg=null;C.sc=0;C.n=0;C.feedback='';C.partQuery='';C.sectionAxis='none';C.sectionValue=100;if(R)R.clippingPlanes=[]}
function rememberCatalog(){const box=document.getElementById('catalogScroll');if(box&&box.clientHeight)C.catalogScroll=box.scrollTop}
function openUnitModel(i){C.quiz=false;C.m=i;resetModelState();C.modelQuery="";go({v:"c3d"})}
function switchModel(i){if(i===C.m)return;rememberCatalog();C.m=i;if(current().pair)C.pairChoice[current().pair]=i;resetModelState();c3d()}
function setMode(quiz){if(C.quiz===quiz||quiz&&current().visualOnly)return;rememberCatalog();C.idLearn=null;C.quiz=quiz;C.focus=false;resetModelState();if(quiz)beginIdentify();else{if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});c3d()}}
function catalogToggle(event,el,key){
 if(C.modelQuery.trim())return;event.preventDefault();
 const detail=el.parentElement;detail.open=!detail.open;if(detail.open)C.catalogOpen.add(key);else C.catalogOpen.delete(key)
}
function catalog(){
 const q=C.modelQuery.toLowerCase().trim(),scroll=document.getElementById('catalogScroll'),top=scroll?.scrollTop||0;
 const hay=m=>[m.n,m.displayName,m.type,m.refAsset?.title,Object.values(m.P).map(p=>p[0]).join(' ')].join(' ').toLowerCase();
 const hits=MODS.map((m,i)=>i).filter(i=>hay(MODS[i]).includes(q));
 const row=(i,variants=[])=>{const m=MODS[i],paired=variants.length>1,active=i===C.m||variants.includes(C.m),name=m.displayName||m.n,sub=m.bp9?'BodyParts3D · source male':m.referenceOnly?(paired?'Male / Female':m.female?'Female':'Male'):m.type||labels[i]||'Local GLB';return '<button class="model '+(active?'active':'')+'" onclick="switchModel('+i+')" aria-pressed="'+active+'"><span class="model-icon" aria-hidden="true">'+(m.glyph||glyphs[i]||'◇')+'</span><span><strong>'+esc(name)+'</strong><small>'+esc(sub)+'</small></span></button>'};
 const list=ids=>ids.map(i=>row(i)).join('');
 function details(key,title,content,count,nested=false){return content?'<details class="catalog-group '+(nested?'nested':'')+'" '+(q||C.catalogOpen.has(key)?'open':'')+'><summary data-group="'+escAttr(key)+'" onclick="catalogToggle(event,this,this.dataset.group)"><span>'+esc(title)+'</span><small>'+count+'</small></summary><div class="catalog-items">'+content+'</div></details>':''}
 const ref=hits.filter(i=>MODS[i].refAsset);
 const bpWhole=hits.filter(i=>MODS[i].bp9==='whole'),bpSystems=hits.filter(i=>MODS[i].bp9&&MODS[i].bp9!=='whole');
 const sections=Object.keys(HRA_SYSTEMS).concat('Other').map(system=>{
  const ids=ref.filter(i=>MODS[i].refSystem===system),pairs=new Map();
  for(const i of ids){const m=MODS[i];if(!pairs.has(m.pair))pairs.set(m.pair,[]);pairs.get(m.pair).push(i)}
  const content=[...pairs.values()].sort((a,b)=>MODS[a[0]].displayName.localeCompare(MODS[b[0]].displayName)).map(ids=>{
   const all=MODS.map((m,i)=>i).filter(i=>MODS[i].pair===MODS[ids[0]].pair);
   const i=ids.includes(C.m)?C.m:ids.includes(C.pairChoice[MODS[ids[0]].pair])?C.pairChoice[MODS[ids[0]].pair]:ids.find(i=>!MODS[i].female)??ids[0];
   return row(i,all)
  }).join('');
  return details('hra-'+system,system,content,pairs.size,true)
 }).join('');
 const course=hits.filter(i=>!MODS[i].referenceOnly&&MODS[i].category==='animal');
 const groups=[['plant','Plant systems',i=>MODS[i].category==='plant'],['cell','Cells & organelles',i=>MODS[i].category==='cell'],['division','Cell division',i=>MODS[i].category==='division'],['micro','Microorganisms',i=>MODS[i].category==='micro'],['virus','Viruses',i=>MODS[i].category==='virus'],['imports','Imported models',i=>!MODS[i].category&&!MODS[i].curated]];
 document.getElementById('models').innerHTML=hits.length?details('whole-body','Whole body',list(bpWhole),bpWhole.length)+details('systems','Separate body systems',list(bpSystems),bpSystems.length)+details('course','Individual anatomy models',list(course),course.length)+details('hra','Human Reference Atlas · alternatives',sections,ref.length)+groups.map(([key,title,match])=>{const found=hits.filter(match);return details(key,title,list(found),found.length)}).join(''):'<p class="m">No matching models.</p>';
 if(scroll)scroll.scrollTop=q?0:top;
}
function c3d(){
 if(C.quiz){identifyPage();return}
 rememberCatalog();shell('c3d');const M=current(),total=Object.keys(M.P).length;
 $.insertAdjacentHTML('beforeend',`<div class="atlas ${C.focus?'focus':''}" id="atlas">
 <aside class="catalog" aria-label="Model library"><div class="catalog-head"><h2>Model library</h2><p class="m">${MODS.length} models available</p></div><input class="search" aria-label="Search models" placeholder="Search models" value="${escAttr(C.modelQuery)}" oninput="C.modelQuery=this.value;catalog()"><div class="catalog-scroll" id="catalogScroll"><div class="model-list" id="models"></div><button class="import" onclick="document.getElementById('glbFile').click()">＋ Import GLB model</button><input type="file" id="glbFile" accept=".glb,model/gltf-binary" hidden onchange="importGLB(this.files[0])"><p id="importStatus" role="status" class="m"></p><div class="catalog-foot"><p class="m">Models are learning illustrations, not diagnostic anatomy. Imported mesh names require review.</p><a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank" rel="noopener">BodyParts3D license</a> · <a href="https://humanatlas.io/3d-reference-library" target="_blank" rel="noopener">HRA reference library</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></div></div></aside>
 <section class="workspace"><div class="workspace-header"><div><h1>${esc(M.n)}</h1><p class="m">${esc(M.type||labels[C.m]||'Imported anatomy')} · ${M.referenceKind?esc(M.referenceKind)+' · ':''}${M.visualOnly?'Visual reference · not assessed':M.referenceOnly&&!M.b?'On-demand reference':total+' selectable structures'}</p></div>${referenceSwitch(M)}<div class="mode">${atlasRef(M)}<button class="${!C.quiz?'active':''}" onclick="setMode(false)">Explore</button>${hasCourseScope(M)&&M.refMapped?.size?humanScopeButtons(M):'<button id="identifyMode" '+(M.visualOnly||M.referenceOnly&&!M.refMapped?.size?'disabled':'')+' onclick="setMode(true)">Identify</button>'}${learnModeButton9(M)}${heartLessonButton9(M)}${!M.referenceOnly&&(!M.imported||M.curated)&&dueCount(quizKeys10(M).map(k=>partKey(M,k)))?'<button onclick="reviewModel(C.m)">Review due</button>':''}</div></div>
 ${layerMenu(M)}<div class="viewport"><div class="stage" id="st"></div><div class="stage-top"><span class="stage-label">3D model</span><button id="focusBtn" onclick="toggleFocus()" ${C.quiz?'disabled title="Available in Explore mode"':''}>${C.focus?'Exit focus':'Focus view'} ⛶</button></div><div class="stage-bottom"><span id="selectionChip" hidden class="selected-chip"></span><span style="margin-left:auto">Drag to orbit · Pinch or scroll to zoom</span></div></div>
 <div class="view-tools"><button onclick="resetCamera()">↺ Reset view</button><button id="restore" onclick="restoreParts()">Show all</button><label><input type="checkbox" id="cut" ${C.cut?'checked':''} ${M.imported&&!M.curated?'disabled':''} onchange="C.cut=this.checked;C.isolated=null;visibilityChanged()">Hide outer layers</label><label>Lighting <select aria-label="3D lighting" onchange="changePref('lighting',this.value)">${lightingOptions()}</select></label><span class="spacer"></span><label>Explode <input type="range" min="0" max="100" value="${Math.round(C.spread*100)}" aria-label="Explode model" oninput="C.spread=Number(this.value)/100;explode();document.getElementById('amount').textContent=this.value+'%'"><span id="amount">${Math.round(C.spread*100)}%</span></label></div><div class="section-controls"><label>Section plane <select aria-label="Section plane" id="sectionAxis" onchange="C.sectionAxis=this.value;applySection()"><option value="none">Off</option><option value="x">Sagittal (left/right)</option><option value="y">Transverse (top/bottom)</option><option value="z">Coronal (front/back)</option></select></label><label>Slice position <input id="sectionValue" type="range" min="0" max="100" value="${C.sectionValue}" oninput="C.sectionValue=+this.value;applySection()"></label><button onclick="C.sectionAxis='none';C.sectionValue=100;applySection()">Clear section</button></div><p class="note">${esc(M.note)}</p>${referenceSources(M)}${bp9Reference(M)}${modelEvidence9(M)}${M.studySource?'<p class="note"><a target="_blank" rel="noopener noreferrer" href="'+escAttr(M.studySource)+'">Study reference ↗</a> · '+esc(M.sourceLabel||'Original interactive teaching model')+(M.creatorSource?' · <a target="_blank" rel="noopener noreferrer" href="'+escAttr(M.creatorSource[1])+'">'+esc(M.creatorSource[0])+' ↗</a>':'')+'</p>':''}</section>
 <aside class="inspector"><div class="panel-head"><h2>${C.quiz?'Identify structures':'Structure inspector'}</h2><span class="b">${total}</span></div><div id="inf"></div></aside></div>`);
 catalog();
 document.getElementById("catalogScroll").scrollTop=C.catalogScroll;
 if(M.bp9)mountBody9(M);else if(M.referenceOnly)mountReference(M);else if(M.botanyAsset)mountBotanyReference(M);else mountViewer();
}
function mountViewer(){
 const M=current(); if(!window.THREE||!T.OrbitControls){document.getElementById('st').innerHTML='<p class="error">3D libraries missing. Keep the vendor folder beside the HTML file.</p>';return}
 try{if(!R)buildRenderer()}catch(e){document.getElementById('st').innerHTML='<p class="error">WebGL is unavailable on this browser or device.</p>';return}
 document.getElementById('st').appendChild(R.domElement);stageObserver?.disconnect();stageObserver=new ResizeObserver(requestFrame);stageObserver.observe(R.domElement.parentNode);
 if(lastModel!==C.m||!CUR){disposeCurrent();CUR=mkModel(M);SC.add(CUR.g);lastModel=C.m;resetCamera()}
 setupCameraToolbar();let dn;R.domElement.onpointerdown=e=>{dn=e.button===0&&!C.pan?[e.clientX,e.clientY]:null;if(C.pan)R.domElement.style.cursor='grabbing'};R.domElement.onpointerup=e=>{if(dn&&!C.pan&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<8)pickAt(e);dn=null;if(C.pan)R.domElement.style.cursor='grab'};R.domElement.onpointercancel=()=>{dn=null;if(C.pan)R.domElement.style.cursor='grab'};
 R.domElement.dataset.w='';explode();applyVisibility();applySection();if(C.quiz){highlightTarget(C.tg)}else {hi(C.sel);info()}requestFrame()
}
let redraw=true,lastPaint=0;
function requestFrame(){redraw=true;if(!run&&R&&R.domElement.isConnected){run=1;requestAnimationFrame(loop)}}
function loop(time){
 if(!['c3d','mixed','finalrun','auto12'].includes(S.v)||!R.domElement.isConnected){cameraFlight=null;run=0;return}
 const interval=1000/({eco:24,balanced:40,high:60}[prefs.quality]||40);
 if(time-lastPaint<interval-1){requestAnimationFrame(loop);return}
 lastPaint=time;redraw=false;
 const stage=R.domElement.parentNode,w=stage.clientWidth,h=stage.clientHeight;
 if(w&&h&&R.domElement.dataset.w!==w+'x'+h){R.setSize(w,h,false);CAM.aspect=w/h;CAM.updateProjectionMatrix();R.domElement.dataset.w=w+'x'+h}
 animateCamera(time);CTL.update();R.render(SC,CAM);run=0;if(redraw)requestFrame()
}
document.addEventListener('click',requestFrame);document.addEventListener('input',requestFrame);
let stageObserver;
function toggleFocus(){C.focus=!C.focus;document.getElementById('atlas').classList.toggle('focus',C.focus);document.getElementById('focusBtn').textContent=C.focus?'Exit focus ⛶':'Focus view ⛶'}
function visible(id){return !!id&&!!current().P[id]&&!C.hidden.has(id)&&!(C.cut&&current().P[id][2])&&(!C.isolated||C.isolated===id)}
function applyVisibility(){requestFrame();if(!CUR)return;CUR.g.children.forEach(m=>m.visible=visible(m.userData.part))}
function visibilityChanged(){applyVisibility();info()}
function restoreParts(){C.hidden.clear();C.cut=false;C.isolated=null;document.getElementById('cut').checked=false;visibilityChanged()}
function togglePart(id){C.isolated=null;if(C.cut&&current().P[id][2]){C.cut=false;document.getElementById('cut').checked=false;C.hidden.add(id)}else if(C.hidden.has(id))C.hidden.delete(id);else C.hidden.add(id);visibilityChanged()}
function isolate(id){if(C.isolated===id)C.isolated=null;else{C.isolated=id;C.hidden.delete(id);C.cut=false;document.getElementById('cut').checked=false}visibilityChanged();if(C.isolated)focusPart(id);else resetCamera()}
function applySection(){requestFrame();
 if(!R||!CUR)return;const select=document.getElementById('sectionAxis'),range=document.getElementById('sectionValue');if(select)select.value=C.sectionAxis;if(range){range.value=C.sectionValue;range.disabled=C.sectionAxis==='none'}
 if(C.quiz||C.sectionAxis==='none'||C.sectionValue>=100){R.clippingPlanes=[];return}
 const axis=C.sectionAxis,box=new T.Box3().setFromObject(CUR.g),normal=new T.Vector3();normal[axis]=-1;const lo=box.min[axis],hi=box.max[axis],position=lo+(hi-lo)*C.sectionValue/100;R.clippingPlanes=[new T.Plane(normal,position)]
}
function explode(){requestFrame();if(!CUR)return;CUR.g.children.forEach(m=>m.position.copy(m.userData.base).addScaledVector(CUR.centers[m.userData.part],C.spread));applySection()}
function hi(id){requestFrame();if(!CUR)return;const touched=new Set();CUR.g.children.forEach(m=>(Array.isArray(m.material)?m.material:[m.material]).forEach(mat=>{if(touched.has(mat))return;touched.add(mat);if(mat.emissive){if(!mat.userData.baseEmissive)mat.userData.baseEmissive=mat.emissive.clone();mat.emissive.copy(mat.userData.baseEmissive);if(m.userData.part===id)mat.emissive.add(new T.Color(0x6c5700))}}))}
function pickAt(e){if(!CUR||C.quiz)return;const b=R.domElement.getBoundingClientRect(),v=new T.Vector2((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1),rc=new T.Raycaster();rc.setFromCamera(v,CAM);const P=current().P,hs=rc.intersectObjects(CUR.g.children).filter(h=>h.object.visible&&R.clippingPlanes.every(p=>p.distanceToPoint(h.point)>=0)),h=hs.find(h=>!P[h.object.userData.part][2])||hs[0];if(h)choose(h.object.userData.part)}
function choose(id){if(C.quiz)return;C.sel=id;hi(id);info()}
function beginIdentify(onlyDue=false){C.idLearn=null;const keys=hasCourseScope(current())&&C.idScope==='course'?courseHumanKeys(current()):current().referenceOnly?[...(current().refMapped||[])]:quizKeys10(current());C.idDeck=onlyDue?keys.filter(k=>dueKey(partKey(current(),k))):shuf(keys);if(!C.idDeck.length){C.quiz=false;c3d();return}C.idDueOnly=onlyDue;C.idIndex=0;C.idCorrect=0;C.idResults=[];C.idAnswered=false;C.idComplete=false;C.tg=C.idDeck[0];identifyPage()}
function highlightTarget(id){requestFrame();
 if(!CUR)return;const touched=new Set(),ctx=identifyRegion(id);if(!ctx)return;
 CUR.g.children.forEach(m=>{const key=m.userData.part,target=key===id||(dnaBase10(current(),id)&&dnaBase10(current(),key)),related=ctx.related.has(key),near=ctx.nearby.has(key);m.visible=!ctx.local||target||related||near;m.renderOrder=target&&ctx.local?100:0;(Array.isArray(m.material)?m.material:[m.material]).forEach(mat=>{
 if(touched.has(mat))return;touched.add(mat);
 if(!mat.userData.idBase)mat.userData.idBase={color:mat.color?.clone(),emissive:mat.emissive?.clone(),opacity:mat.opacity,transparent:mat.transparent,depthWrite:mat.depthWrite};
 const b=mat.userData.idBase;if(mat.color&&b.color)mat.color.copy(b.color);if(mat.emissive&&b.emissive)mat.emissive.copy(b.emissive);
 if(target&&current().category==='division'){
  // Highlight the selected stage boundary without making the cell membrane
  // opaque or erasing the red/blue homolog and spindle colors.
  if(b.opacity<1){if(mat.color)mat.color.set('#ffd24a');if(mat.emissive)mat.emissive.set('#6f4b00');mat.opacity=Math.max(b.opacity,.26);mat.transparent=true;mat.depthWrite=false}
  else{if(mat.emissive)mat.emissive.set('#55421a');mat.opacity=1;mat.transparent=false;mat.depthWrite=true}
 }
 else if(target){if(mat.color)mat.color.set('#ffd24a');if(mat.emissive)mat.emissive.set('#745000');mat.opacity=1;mat.transparent=ctx.local;mat.depthWrite=true;}
 else{mat.opacity=Math.min(b.opacity,ctx.local?(related ? .58 : near ? .14 : .045):.28);mat.transparent=true;mat.depthWrite=false;}
 mat.needsUpdate=true;
 })});frameIdentifyTarget(id,ctx)
}
function restoreIdentifyMaterials(){requestFrame();
 cameraFlight=null;if(!CUR)return;CUR.g.children.forEach(m=>{m.visible=true;m.renderOrder=0;(Array.isArray(m.material)?m.material:[m.material]).forEach(mat=>{const b=mat.userData.idBase;if(!b)return;if(b.color&&mat.color)mat.color.copy(b.color);if(b.emissive&&mat.emissive)mat.emissive.copy(b.emissive);mat.opacity=b.opacity;mat.transparent=b.transparent;mat.depthWrite=b.depthWrite;mat.needsUpdate=true;delete mat.userData.idBase})})
}
function leaveIdentify(){stopSpeech();restoreIdentifyMaterials();if(CUR)resetCamera();setMode(false)}
function nativeFull(){if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});else document.documentElement.requestFullscreen?.().catch(()=>{})}
function identifyPage(){
 const M=current(),total=C.idDeck.length;
 $.innerHTML=`<main class="identify-screen"><header class="identify-top"><button onclick="leaveIdentify()">← Exit identification</button><div class="id-title"><strong>${esc(M.n)}</strong><span class="m" id="idPhaseLabel">${identifyPhaseLabel9(M)}</span></div>${clockWidget()}<button class="theme-toggle" id="themeBtn" type="button" onclick="toggleTheme()">◐ Dark mode</button>${document.fullscreenEnabled?'<button class="native-full" onclick="nativeFull()">⛶ Full screen</button>':''}</header><div class="id-progress"><div style="width:${C.idIndex/total*100}%"></div></div><section class="id-layout"><div class="id-model"><div class="viewport"><div id="st" class="stage"></div><div class="stage-top"><span class="stage-label">Highlighted structure</span><button onclick="resetCamera()">↺ Reset view</button></div><div class="stage-bottom"><span>Drag to rotate · Pinch or scroll to zoom</span></div></div><div class="id-tools"><label>Explode <input type="range" min="0" max="100" value="${Math.round(C.spread*100)}" oninput="C.spread=+this.value/100;explode()" aria-label="Explode model"></label><span class="gold-key">● Gold = structure to identify</span></div>${M.curated?'<p class="note">'+esc(M.credit||'BodyParts3D, © The Database Center for Life Science · CC BY 4.0 · Converted and recolored for Dummer Biology.')+'</p>':''}</div><div class="id-panel" id="idPanel"></div></section></main>`;
 updateThemeButton();renderClock();mountViewer();identifyPrompt();
}
function identifyPrompt(){
 const el=document.getElementById('idPanel'),M=current(),total=C.idDeck.length;
 if(C.idLearn&&learnPrompt9(el,M))return;
 if(C.idComplete){el.innerHTML=`<div class="id-summary"><span class="m">Session complete</span><h1>${C.idCorrect} / ${total}</h1><p>Review the structures you missed, or try a new session.</p><div class="id-missed">${C.idResults.filter(r=>!r.ok).map(r=>`<p><b>${esc(quizPart10(M,r.id)[0])}</b><br><span class="m">${esc(quizPart10(M,r.id)[1])}</span></p>`).join('')||'<p>All structures correct.</p>'}</div><button class="p" onclick="beginIdentify()">Try again</button> <button onclick="leaveIdentify()">Back to atlas</button></div>`;return}
 el.innerHTML=`<div class="id-question"><div class="id-counter"><span>${C.idLearn?'Recall test · ':'Structure '}${C.idIndex+1} of ${total}</span><span>${C.idCorrect} correct</span></div>${C.idLearn?'<div class="learn-phases9"><span>1 · Rehearsed</span><span class="active">2 · Recall test</span></div>':''}<h1>Name the highlighted structure.</h1><p class="m">${wholeHuman(M)?'The gold target is shown within a simplified anatomical region.':'The highlighted structure is shown with nearby anatomy.'} Pan, orbit or zoom to inspect it, then type its name.</p><form id="idForm" onsubmit="event.preventDefault();submitTyped(false)"><label for="idAnswer">Your answer</label><input id="idAnswer" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Enter structure name" required value=""><div class="id-actions"><button type="submit" class="p" id="idSubmit">Check answer</button><button type="button" id="idSkip" onclick="submitTyped(true)">Skip</button></div></form>${flagButton()}<div id="idFeedback" role="status" aria-live="polite"></div></div>`;
}
const aliases={
 'cell membrane':['plasma membrane'],'rough endoplasmic reticulum':['rough er','rer'],'smooth endoplasmic reticulum':['smooth er','ser'],'golgi apparatus':['golgi body','golgi complex'],'central vacuole':['vacuole'],'root epidermis':['epidermis'],'root hairs':['root hair'],'stoma':['stomata'],'waxy cuticle':['cuticle'],
 'heart left ventricle':['left ventricle'],'heart right ventricle':['right ventricle'],'left cardiac atrium':['left atrium'],'right cardiac atrium':['right atrium'],'caecum':['cecum'],'vermiform appendix':['appendix'],'tricuspid valve':['right atrioventricular valve','tricuspid'],'mitral valve':['bicuspid valve','left atrioventricular valve','mitral','bicuspid'],'pulmonary valve':['pulmonary semilunar valve','pulmonary semilunar'],'aortic valve':['aortic semilunar valve','aortic semilunar'],
 'macronucleus':['macro nucleus'],'micronucleus':['micro nucleus'],'contractile vacuoles':['contractile vacuole'],'food vacuoles':['food vacuole'],'pseudopodia':['pseudopodium','false feet'],'capsid (head)':['capsid','head','viral head'],'spike proteins':['glycoproteins','glycoprotein spikes','spikes'],'rna genome':['rna','viral rna','ribonucleic acid'],'dna genome':['dna','viral dna','deoxyribonucleic acid'],'tail fibres':['tail fibers','tail fibre','tail fiber'],'base plate':['baseplate'],'pili':['pilus','fimbriae'],'cell membrane':['plasma membrane'],'peptidoglycan cell wall':['cell wall','peptidoglycan layer'],'gullet':['cytopharynx'],'anal pore':['cytoproct'],'oral groove':['oral channel'],'cellular reservoir':['reservoir'],'contractile sheath':['tail sheath'],'tail tube':['central tube','tail core'],'chloroplasts':['chloroplast'],'ribosomes':['ribosome'],'mitochondria':['mitochondrion'],'plasmids':['plasmid'],'right atrial cavity':['right atrium','right atrial chamber'],'left atrial cavity':['left atrium','left atrial chamber'],'right ventricular cavity':['right ventricle','right ventricular chamber'],'left ventricular cavity':['left ventricle','left ventricular chamber'],'ascending aorta and arch':['aorta','aortic arch','ascending aorta'],'inferior vena cava (upper segment)':['inferior vena cava','ivc'],'superior vena cava':['svc'],'pulmonary trunk':['main pulmonary artery','pulmonary artery'],'oesophagus':['esophagus'],'anal pore':['cytoproct'],'main bronchi':['bronchus','bronchi','main bronchus'],'bronchioles':['bronchiole'],'alveoli':['alveolus'],'tracheal cartilage rings':['cartilage rings','tracheal rings'],'paramylon granules':['paramylon'],'tail pins':['short tail pins'],'short tail pins':['tail pins'],'cellular reservoir':['reservoir']
};
function normAnswer(s){return s.toLowerCase().replace(/[’']/g,'').normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]/g,' ').trim().replace(/\s+/g,' ').replace(/^the /,'')}
function answerAlternatives(label,model){return acceptedNames9(label,model)}
function oneMinorEdit(a,b){
 if(a===b||Math.min(a.length,b.length)<5||Math.abs(a.length-b.length)>1)return false;
 // Protect identity-bearing values, spatial qualifiers, stages and abbreviations.
 const markers=s=>s.match(/(?:[ctls][0-9]+|[0-9]+(?:st|nd|rd|th)?|\b(?:left|right|l|r|rna|dna|atp|adp|proximal|distal|middle|medial|lateral|anterior|posterior|superior|inferior|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|i|ii|iii|iv|v|vi|vii|viii|ix|x|xi|xii)\b)/g)?.join('|')||'';
 if(markers(a)!==markers(b))return false;
 if(a.length===b.length){let i=0;while(i<a.length&&a[i]===b[i])i++;if(i===a.length)return false;return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))}
 if(a.length>b.length)[a,b]=[b,a];let i=0;while(i<a.length&&a[i]===b[i])i++;return a.slice(i)===b.slice(i+1)
}
let knownTypedTerms;
function knownTerm(n,model){
 if(!knownTypedTerms){knownTypedTerms=new Set();
  for(const q of BANK.concat(RECALL))for(const x of q.c)knownTypedTerms.add(cleanAnswer9(x));
  for(const w of WORKSHEETS)for(const f of w.fields)for(const x of [f.a,...f.alt])knownTypedTerms.add(cleanAnswer9(x));
  for(const m of MODS)for(const p of Object.values(m.P))knownTypedTerms.add(cleanAnswer9(p[0]));
  for(const g of ANSWER_GROUPS9)for(const x of g)knownTypedTerms.add(cleanAnswer9(x))
 }
 return knownTypedTerms.has(n)||Object.values(model?.P||{}).some(p=>cleanAnswer9(p[0])===n)
}
function gradeTyped(input,labels,model=null){
 const n=cleanAnswer9(input);if(!n)return {ok:false,typo:false};
 const options=labels.filter(x=>typeof x==='string'&&x.trim()).flatMap(label=>{
  const a=anatomicalAnswer9(model,label);return answerAlternatives(label,model).map(x=>({value:cleanAnswer9(x),anatomical:a}))
 });
 if(options.some(x=>exactAnswer9(n,x.value,model,x.anatomical)))return {ok:true,typo:false};
 // If the student supplied another well-formed anatomical identifier, do not
 // award a typo for a different digit, vertebral level, or phalanx.
 const structured=labels.map(x=>anatomicalAnswer9(model,x)?structuredAnswer9(cleanAnswer9(x),model):null).filter(Boolean);
 if(structured.some(key=>structuredAnswer9(n,model,key.split(':')[0])))return {ok:false,typo:false};
 if(n.length<5||n.length>180||knownTerm(n,model)||['ileum','ilium','mitosis','meiosis','eukaryote','prokaryote'].includes(n))return {ok:false,typo:false};
 const typo=options.some(x=>oneMinorEdit(n,x.value));return {ok:typo,typo};
}
function acceptsAnswer(input,label){return gradeTyped(input,[label]).ok}
function submitTyped(skipped){
 if(C.idAnswered||C.idComplete)return;const field=document.getElementById('idAnswer'),value=field.value.trim();if(!skipped&&!value){field.focus();return}
 const part=quizPart10(current(),C.tg),result=skipped?{ok:false}:gradeTyped(value,modelAnswerLabels9(current(),C.tg),current()),ok=result.ok;C.idAnswered=true;C.idCorrect+=ok?1:0;C.idResults.push({id:C.tg,ok});if(!current().referenceOnly&&(!current().imported||current().curated))writeMastery(partKey(current(),C.tg),ok);field.disabled=true;document.getElementById('idSubmit').disabled=true;document.getElementById('idSkip').disabled=true;
 document.getElementById('idFeedback').innerHTML=`<div class="id-result ${ok?'correct':'incorrect'}"><strong>${ok?(result.typo?'Correct — minor typo accepted':'Correct'):skipped?'Skipped':'Not quite'}</strong><h3>${esc(part[0])}</h3><p>${esc(part[1])}</p>${acceptedAnswerHint9(current(),C.tg)}</div><button class="p id-next" onclick="nextTyped()">${C.idIndex+1===C.idDeck.length?'See results':'Next structure →'}</button>`;
}
function nextTyped(){if(!C.idAnswered)return;C.idIndex++;C.idAnswered=false;document.querySelector('.id-progress>div').style.width=(C.idIndex/C.idDeck.length*100)+'%';if(C.idIndex>=C.idDeck.length){C.idComplete=true;restoreIdentifyMaterials();resetCamera();hi(null);identifyPrompt();return}C.tg=C.idDeck[C.idIndex];highlightTarget(C.tg);identifyPrompt()}
function parts(){const P=current().P,q=C.partQuery.toLowerCase().trim(),ks=Object.keys(P).filter(k=>P[k][0].toLowerCase().includes(q));document.getElementById('parts').innerHTML=ks.length?ks.map(k=>{const mat=CUR?.mats[k],hex=mat?.color?'#'+mat.color.getHexString():'#90a4b8';return `<div class="part-row ${C.sel===k?'active':''} ${visible(k)?'':'hidden'}"><button class="part-name" onclick="choose('${k}')"><span class="color-dot" style="background:${hex}"></span>${esc(P[k][0])}${!current().referenceOnly&&(!current().imported||current().curated)&&mastery[partKey(current(),k)]?'<small class="part-status">'+masteryStatus(partKey(current(),k))+'</small>':''}</button><button class="eye" aria-label="${visible(k)?'Hide':'Show'} ${escAttr(P[k][0])}" onclick="togglePart('${k}')">${visible(k)?'Hide':'Show'}</button></div>`}).join(''):'<p class="m">No matching structures.</p>'}
function info(){const P=current().P,el=document.getElementById('inf'),chip=document.getElementById('selectionChip'),scroll=el.closest('.inspector'),top=scroll?.scrollTop||0;chip.hidden=true;

 if(C.sel){chip.hidden=false;chip.textContent=P[C.sel][0]}
 el.innerHTML=`<div class="selected-info">${C.sel?`<h3>${esc(P[C.sel][0])}</h3><p>${esc(P[C.sel][1])}</p><div class="panel-actions"><button onclick="focusPart('${C.sel}')">Zoom to part</button><button onclick="isolate('${C.sel}')">${C.isolated===C.sel?'Exit isolate':'Isolate'}</button><button onclick="togglePart('${C.sel}')">${visible(C.sel)?'Hide part':'Show part'}</button></div>`:'<h3>Select a structure</h3><p>Tap a part in the model or choose one from the list to see what it does.</p>'}</div><div class="panel-head"><h3>Structures</h3><span class="m">${Object.keys(P).filter(visible).length} visible</span></div><input class="search" placeholder="Find a structure" aria-label="Find a structure" value="${escAttr(C.partQuery)}" oninput="C.partQuery=this.value;parts()"><div class="parts-list" id="parts"></div>`;parts();if(scroll)scroll.scrollTop=top;syncLayers()
}
async function decodeGLB(buffer,filename){
  if(!T.GLTFLoader)throw Error('GLTFLoader missing.');if(buffer.byteLength>50*1024*1024)throw Error('Choose a self-contained GLB under 50 MB.');
  const dv=new DataView(buffer);if(buffer.byteLength<20||dv.getUint32(0,true)!==0x46546c67||dv.getUint32(4,true)!==2||dv.getUint32(16,true)!==0x4e4f534a)throw Error('Expected a glTF 2.0 binary file.');
  const size=dv.getUint32(12,true);if(size>buffer.byteLength-20)throw Error('Invalid GLB header.');
  const meta=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,size)));
  if([...(meta.buffers||[]),...(meta.images||[])].some(x=>x.uri&&!x.uri.startsWith('data:')))throw Error('External resources are not supported. Export a self-contained GLB.');
  if((meta.extensionsRequired||[]).some(x=>/draco|meshopt|basisu/i.test(x)))throw Error('Export without Draco, Meshopt or KTX2 compression.');
  const gltf=await new Promise((resolve,reject)=>new T.GLTFLoader().parse(buffer,'',resolve,reject));
  const scene=gltf.scene;scene.updateMatrixWorld(true);const box=new T.Box3().setFromObject(scene),sz=box.getSize(new T.Vector3()),max=Math.max(sz.x,sz.y,sz.z);if(!Number.isFinite(max)||max<=0)throw Error('Model has no usable geometry.');
  const cent=box.getCenter(new T.Vector3()),scale=6/max,transform=new T.Matrix4().makeScale(scale,scale,scale).multiply(new T.Matrix4().makeTranslation(-cent.x,-cent.y,-cent.z));
  const P={},meshes=[],ids=new Map();let index=0,triangles=0;
  scene.traverse(o=>{if(!o.isMesh||!o.geometry||o.isSkinnedMesh||o.isInstancedMesh)return;const name=(o.name||o.parent?.name||'Mesh '+(index+1)).slice(0,100);let id=ids.get(name);if(!id){id='mesh'+index++;ids.set(name,id);P[id]=[name,'Imported mesh name. Add a verified anatomical definition before using this structure as study content.']}
  const geo=o.geometry.clone().applyMatrix4(o.matrixWorld).applyMatrix4(transform);triangles+=(geo.index?.count||geo.attributes.position.count)/3;meshes.push({geo,id,mat:(Array.isArray(o.material)?o.material:[o.material]).map(m=>m.clone())})});
  if(!meshes.length)throw Error('No static meshes found.');if(triangles>1500000||meshes.length>600)throw Error('Model is too complex for this demo. Reduce triangle count and mesh count first.');
  return {n:filename.replace(/\.glb$/i,'').slice(0,90),note:'Local, session-only GLB. Mesh names come from the file; anatomical accuracy and licensing are not verified.',d:11,ty:0,P,imported:true,meshes};
}
async function importGLB(file){
 if(!file)return;const status=document.getElementById('importStatus');status.textContent='Reading model…';
 try{const model=await decodeGLB(await file.arrayBuffer(),file.name);MODS.push(model);
  if(S.v==='c3d'){C.modelQuery='';switchModel(MODS.length-1)}
 }catch(e){status.textContent='Import failed: '+(e.message||'Unsupported model');status.className='error'}
}

async function initialize(){
 try{
  if(typeof HEART_GLB!=='undefined'&&T.GLTFLoader){
   const bytes=Uint8Array.from(atob(HEART_GLB),c=>c.charCodeAt(0)),model=await decodeGLB(bytes.buffer,'Heart.glb');
   for(const id of Object.keys(model.P)){const part=HEART_PARTS[model.P[id][0]];if(!part)throw Error('Heart mesh mapping missing');model.P[id]=part}
   model.n='Human heart';model.curated=true;model.category='animal';model.type='Cardiovascular system';model.glyph='♡';model.note='Selected cardiac walls, cavity shapes and great vessels. Colors are illustrative; valves and coronary vessels are omitted. BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. Converted and recolored for Dummer Biology.';
   MODS.push(model);C.m=MODS.length-1;
   if(typeof CURATED_MODELS!=='undefined')for(const asset of CURATED_MODELS){try{
    const bytes=Uint8Array.from(atob(asset.glb),c=>c.charCodeAt(0)),mod=await decodeGLB(bytes.buffer,asset.name+'.glb');
    for(const id of Object.keys(mod.P)){const part=asset.parts[mod.P[id][0]];if(!part)throw Error('Missing anatomical mapping');mod.P[id]=part}
    mod.n=asset.name;mod.type=asset.type;mod.category='animal';mod.curated=true;mod.glyph='◈';mod.note='Selected anatomical surfaces; not a complete dissection. BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. Converted and recolored for Dummer Biology.';MODS.push(mod)
   }catch(e){console.warn('Anatomy asset could not load',asset.name,e)}}

   if(typeof HRA_LUNG!=='undefined')try{
    const asset=HRA_LUNG,bytes=Uint8Array.from(atob(asset.glb),c=>c.charCodeAt(0)),mod=await decodeGLB(bytes.buffer,'Lung.glb'),P={};
    for(const mesh of mod.meshes){const name=mod.P[mesh.id][0],id=asset.mapping[name],part=asset.groups[id];if(!part)throw Error('Unmapped lung node '+name);mesh.id=id;P[id]=part.slice(0,3);mesh.mat.forEach(m=>{if(m.color)m.color.set(part[3]);m.side=T.DoubleSide})}
    mod.P=P;mod.pair='lungs';mod.female=false;mod.n='Lungs (Human Reference Atlas)';mod.type='Respiratory system · reference anatomy';mod.category='animal';mod.curated=true;mod.glyph='◈';mod.credit='Human Reference Atlas / HuBMAP — Kristen Browne and Heidi Schlehlein, Lung Male v1.3, CC BY 4.0. Recolored and grouped for Dummer Biology.';mod.note=mod.credit+' Lung lobes can be hidden to view the intrapulmonary bronchi. Source model excludes the trachea and main bronchi.';MODS.push(mod);
   }catch(e){console.warn('HRA anatomy could not load',e)}
  }
 }catch(e){console.warn('Curated anatomy could not load',e)}
 for(const load of [()=>loadKnee(),()=>loadKnee(true),()=>femaleLung()])try{await load()}catch(e){console.warn(e)} try{await installSourcedFlower()}catch(e){console.warn('Sourced flower could not load',e)} installBody9();installHRA();try{refreshExam11()}catch(e){console.warn('Could not update a saved exam',e)}finalReady=true;draw();
}
initialize();
