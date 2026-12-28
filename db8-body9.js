// Preferred BodyParts3D overview and independent course-system views.
// Models share source coordinates; the source male body is not a female scan.
const BP9_BASE=document.currentScript?.src.includes('/db8-body9.js')?'':'assets/body9/';
let bp9Chunks=new Map(),bp9Loading=new Map();
function registerBody9(index,meta,rows){bp9Chunks.set(index,{meta,rows})}
function loadBody9(whole){
 const required=whole?[0,1]:[0];
 const chunk=i=>{
  if(bp9Chunks.has(i))return Promise.resolve(bp9Chunks.get(i));
  if(bp9Loading.has(i))return bp9Loading.get(i);
  const promise=new Promise((resolve,reject)=>{
   const s=document.createElement('script');s.src=BP9_BASE+'db8-body9-'+i+'.js';const t=setTimeout(()=>{s.remove();reject(Error('Anatomy asset timed out.'))},30000);
   s.onload=()=>{clearTimeout(t);s.remove();bp9Chunks.has(i)?resolve(bp9Chunks.get(i)):reject(Error('Incomplete anatomy asset.'))};
   s.onerror=()=>{clearTimeout(t);s.remove();reject(Error('Anatomy asset missing. Upload both body9 data files.'))};document.head.appendChild(s)
  }).finally(()=>bp9Loading.delete(i));bp9Loading.set(i,promise);return promise
 };
 return Promise.all(required.map(chunk)).then(chunks=>({meta:chunks[0].meta,rows:chunks.flatMap(x=>x.rows)}))
}
const BP9_VIEWS=[
 ['whole','Whole body · BodyParts3D','Whole body',null],
 ['circulatory','Circulatory system · BodyParts3D','Circulatory system',['Heart','Arteries','Veins']],
 ['respiratory','Respiratory system · BodyParts3D','Respiratory system',['Respiratory']],
 ['digestive','Digestive system · BodyParts3D','Digestive system',['Digestive']]
];
const BP9_COURSE_GUT=new Set(['Liver','Gallbladder','Pancreas','Stomach','Esophagus','Duodenum','Jejunum','Ileum','Appendix','Ascending colon','Transverse colon','Descending colon','Rectum']);
const BP9_GUT_GROUPS={'Duodenum':'Small intestine','Jejunum':'Small intestine','Ileum':'Small intestine','Ileocecal junction':'Small intestine','Ascending colon':'Large intestine','Transverse colon':'Large intestine','Descending colon':'Large intestine','Rectum':'Rectum'};
const BP9_COLOURS={'Skeleton & joints':'#e5cfaa',Muscles:'#b95f57','Digestive':'#cc9886'};
function installBody9(){
 for(const [key,n,type,allowed] of BP9_VIEWS)MODS.push({n,displayName:key==='whole'?'Whole body · BodyParts3D':type,type:type+' · BodyParts3D',category:'animal',bp9:key,bpAllowed:allowed,referenceOnly:true,P:{},glyph:key==='whole'?'◈':key==='circulatory'?'♡':key==='respiratory'?'◉':'◈',
  credit:bodyCredit,note:'BodyParts3D source male anatomy, selected structures; anatomy is not diagnostic. '+(['whole','respiratory'].includes(key)?'Lung surfaces alone use grouped HRA pulmonary segment envelopes, approximately registered to the BodyParts3D airway and vascular extent. ':'')+'The independent atlas organ views remain available for detailed study.'});
}
function body9Geometry(model,data){
 const {bp9,bpAllowed}=model,whole=bp9==='whole',P={},layers={},partLayer={},aliases={},source={},course=new Set(),map=new Map(),renderRows=[];
 const add=(label,layer,color,rows,desc,assessed=false,alt=[],src='BodyParts3D')=>{
  if(!rows.length||bpAllowed&&!bpAllowed.includes(layer))return;
  const key=layer+'|'+label;let id=map.get(key);
  if(!id){id='bp-'+key.toLowerCase().replace(/[^a-z0-9]+/g,'-');map.set(key,id);P[id]=[label,desc||'Anatomical reference surface. '+label+'.',0];(layers[layer]??=[]).push(id);partLayer[id]=layer;aliases[id]=alt;source[id]=src}
  if(assessed)course.add(id);
  for(const row of rows)renderRows.push({id,row,color,layer})
 };
 // Use all existing independent skeleton and muscle rows, without normalizing
 // them individually. The entire assembled body is normalized only once.
 const by=(rows,key)=>{const g=new Map();for(const row of rows){const k=key(row);if(!g.has(k))g.set(k,[]);g.get(k).push(row)}return g};
 if(whole){
  for(const [label,rows] of by(DB_bones,r=>r[0]))add(label,'Skeleton & joints',/cartilage|disc|disk/i.test(label)?'#92bfca':BP9_COLOURS['Skeleton & joints'],rows,'Skeletal landmark · '+label);
  for(const [label,rows] of by(DB_muscles.filter(r=>r[0]!=='Diaphragm'),r=>r[0]))add(label,'Muscles',BP9_COLOURS.Muscles,rows,'Muscular system · '+label)
 }
 if(whole||bp9==='respiratory')add('Diaphragm','Respiratory','#d28a79',DB_muscles.filter(r=>r[0]==='Diaphragm'),'Muscle that changes thoracic volume during ventilation.',true);
 if(whole||bp9==='digestive'){
  for(const [label,rows] of by(DB_gut,r=>whole?(BP9_GUT_GROUPS[r[0]]||r[0]):r[0])){
   const assessed=whole?new Set(['Liver','Gallbladder','Pancreas','Stomach','Esophagus','Small intestine','Large intestine','Rectum','Appendix']).has(label):BP9_COURSE_GUT.has(label);
   add(label,'Digestive',gutInfo[label]?.[0]||BP9_COLOURS.Digestive,rows,gutInfo[label]?.[1]||'A major region of the digestive tract; see the digestive system model for individual sections.',assessed,label==='Esophagus'?['oesophagus']:label==='Small intestine'?['small bowel']:label==='Large intestine'?['colon','large bowel']:[])
  }
 }
 const rowBy=by(data.rows,r=>r[0]);
 for(const m of data.meta)add(m.name,m.layer,m.color,rowBy.get(m.name)||[],m.description,m.course,m.alt,m.source);
 Object.assign(model,{P,layers,partLayer,partAliases:aliases,partSource:source,courseKeys:course,refMapped:new Set(Object.keys(P))});
 model.defaultHidden=whole?new Set(Object.keys(P).filter(id=>!['Skeleton & joints','Heart','Arteries','Veins','Respiratory','Digestive'].includes(partLayer[id])||/bronchial tree/i.test(P[id][0]))):new Set(Object.keys(P).filter(id=>/bronchial tree/i.test(P[id][0])));
 model.b=A=>{
  const box=new T.Box3(),objects=[];
  for(const {id,row,color,layer} of renderRows){
   const g=bodyMesh(row);let opacity=1;
   if(whole&&layer==='Skeleton & joints')opacity=.19;
   if(whole&&['Left lung','Right lung'].includes(P[id][0]))opacity=.86;
   const o=A(id,g,color,{a:opacity});objects.push(o);box.expandByObject(o)
  }
  const center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3()),scale=(whole?6:5.5)/Math.max(size.x,size.y,size.z);
  for(const o of objects)o.geometry.translate(-center.x,-center.y,-center.z).scale(scale,scale,scale)
 }
}
function mountBody9(m){
 if(m.b){mountViewer();return}
 const stage=document.getElementById('st');stage.innerHTML='<div class="reference-state"><strong>'+esc(m.loadError||'Loading BodyParts3D anatomy…')+'</strong>'+(m.loadError?'<button onclick="retryBody9()">Retry</button>':'')+'</div>';
 if(m.loadError)return;
 loadBody9(m.bp9==='whole').then(data=>{if(!m.b)body9Geometry(m,data);if(S.v==='c3d'&&current()===m&&!C.quiz){resetModelState();c3d()}}).catch(e=>{m.loadError=e.message;if(S.v==='c3d'&&current()===m)c3d()});
}
function retryBody9(){delete current().loadError;c3d()}
function bp9Reference(m){return m.bp9?'<p class="note"><a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html" target="_blank" rel="noopener">BodyParts3D source</a> · <a href="https://humanatlas.io/3d-reference-library" target="_blank" rel="noopener">HRA lung source</a> · CC BY 4.0</p>':''}
