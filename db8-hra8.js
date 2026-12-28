// The complete published HRA reference-organ catalogue. Geometry is loaded only when selected.
const HRA_BASE=document.currentScript?.src.includes('/db8-hra8.js')?'':'assets/hra8/';
const hraPending=new Map(),hraCache=new Map();
const HRA_SYSTEMS={
 'Whole body':['united'],
 'Circulatory':['heart','blood-vasculature'],
 'Respiratory':['lung','larynx','main-bronchus','trachea'],
 'Digestive':['mouth','large-intestine','small-intestine','liver','pancreas','omentum','epiploic-appendage-of-transverse-colon'],
 'Nervous & sensory':['brain','spinal-cord','eye'],
 'Skeletal & joints':['intervertebral-disk','knee','pelvis','sternum','manubrium'],
 'Urinary':['kidney','renal-pelvis','urinary-bladder','ureter'],
 'Immune & lymphatic':['lymph-node','palatine-tonsil','spleen','thymus'],
 'Reproductive':['fallopian-tube','mammary-gland','ovary','placenta-full-term','prostate','uterus'],
 'Integumentary & connective':['adipose','skin']
};
const hraNames={united:'Whole body',lung:'Lungs',adipose:'Subcutaneous adipose tissue','blood-vasculature':'Blood vessels','main-bronchus':'Main bronchi','intervertebral-disk':'Intervertebral discs','epiploic-appendage-of-transverse-colon':'Epiploic appendage (transverse colon)','placenta-full-term':'Placenta (full term)'};
function installHRA(){
 for(const asset of HRA_CATALOG){
  const match=asset.key.match(/^(.*)-(female|male)(?:-(left|right))?$/);if(!match)continue;
  const [,base,sex,side]=match,system=Object.keys(HRA_SYSTEMS).find(k=>HRA_SYSTEMS[k].includes(base))||'Other';
  const organ=hraNames[base]||base[0].toUpperCase()+base.slice(1).replace(/-/g,' '),name=organ+(side?' · '+side:'');
  const credit=asset.creator+' · '+asset.title+' '+asset.version+' · HuBMAP Human Reference Atlas · CC BY 4.0. Simplified and recoloured; anatomical names from the source crosswalk when available.';
  MODS.push({n:name+' · HRA '+sex,displayName:name,type:system+' · HRA',category:'animal',referenceOnly:true,refAsset:asset,refSystem:system,pair:'hra8-'+base+(side?'-'+side:''),female:sex==='female',P:{},credit,note:credit,glyph:'◈'});
 }
}
// Registration happens from a versioned, local static JavaScript asset (works on file:// and Pages).
function registerHRA(key,rows){const resolve=hraPending.get(key);if(resolve)resolve(rows)}
function hraGeometry(model,rows){
 const P={},colors={},groups=new Map(),layers={},partLayer={},body=model.refAsset.key.startsWith('united-');
 const palettes={Circulatory:['#a33f43','#b95159','#cc746b','#855465'],Respiratory:['#cd8b82','#bb7877','#edb2a0','#d8a6a0'],Digestive:['#c88169','#cfa27e','#b36f6f','#e3b98d'], 'Nervous & sensory':['#d4b59b','#d1a3a7','#baa7d8','#ebcead'],'Skeletal & joints':['#e9d6b2','#c4d9d8','#d8c1a0','#b9c5cd'],Urinary:['#a85753','#c17861','#d4aa76','#ba8d80'],'Immune & lymphatic':['#a6bf8b','#779b83','#c89b9b','#c7b4a2'],Reproductive:['#bc867a','#c2a0a0','#d8baad','#b1849d'],'Integumentary & connective':['#d5aa89','#dabf80','#e6c69a','#b88f89']};
 const palette=palettes[model.refSystem]||['#c38678','#b7bfa2','#ddbca1','#9eafcf'];
 function hue(s,i){s=s.toLowerCase();if(/cartilage|meniscus|disc|disk/.test(s))return '#8fbdc9';if(/vein|vena cava|venous/.test(s))return '#497fb6';if(/artery|aorta|arterial/.test(s))return '#bb4e51';if(/valve/.test(s))return '#d9ceb6';if(/ventricle|cardiac atrium|interventricular septum|papillary muscle/.test(s))return '#ad5d58';if(/nerve/.test(s))return '#e3bf66';if(/bone|femur|tibia|fibula|patella|vertebra|sternum|rib|ilium/.test(s))return '#e4cda5';if(/muscle/.test(s))return '#ae5855';if(/skin|epidermis/.test(s))return '#d4ac8b';if(/white matter/.test(s))return '#f1e2c4';if(/gray matter|grey matter/.test(s))return '#b8a7b9';if(/fat|adipose/.test(s))return '#e3bf65';if(/bronch|trachea/.test(s))return '#8cc7ce';if(/lymph/.test(s))return '#8cb68a';if(/liver/.test(s))return '#914d46';if(/gallbladder/.test(s))return '#79914f';if(/pancreas/.test(s))return '#e3bc75';return palette[i%palette.length]}
 for(const [label,source,onto] of rows){
  // Retain individual structures and group synonymous pieces only when both source label and ontology agree.
  const layer=body?(HRA_LAYERS[model.refAsset.key]?.[source]||'Other'):'';const key=label+'|'+(onto||source)+'|'+layer;if(groups.has(key))continue;
  const id='h'+groups.size;groups.set(key,id);
  P[id]=[label,(onto?'Human Reference Atlas mapped structure ('+onto+').':'Source mesh label, not a verified ontology term.')+' Select other structures or isolate this surface to inspect its position.', /skin|external body surface|kidney capsule|capsule of the liver|interlobar adipose tissue/i.test(label)?1:0];
  colors[id]=hue(label,groups.size);if(body){(layers[layer]??=[]).push(id);partLayer[id]=layer}
 }
 if(model.refAsset.key.startsWith('heart-'))for(const p of Object.values(P)){
  const match=VALVES9.find(v=>v.id==='mitral'?p[0].toLowerCase()==='mitral valve':p[0].toLowerCase()===v.id+' valve');
  if(match)p[1]=match.alias+'. '+match.from+' → '+match.to+'. '+match.note+' Opens when '+match.opens.charAt(0).toLowerCase()+match.opens.slice(1);
 }
 model.P=P;model.layers=layers;model.partLayer=partLayer;model.refMapped=new Set(rows.filter(r=>r[2]).map(([label,source,onto])=>groups.get(label+'|'+(onto||source)+'|'+(body?(HRA_LAYERS[model.refAsset.key]?.[source]||'Other'):''))));
 model.b=A=>{
  const objects=rows.map(([label,source,onto,n,lo,span,encoded,style])=>{
   const id=groups.get(label+'|'+(onto||source)+'|'+(body?(HRA_LAYERS[model.refAsset.key]?.[source]||'Other'):'')),raw=new Uint16Array(Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)).buffer),pos=new Float32Array(n*3);
   for(let j=0;j<pos.length;j++)pos[j]=lo[j%3]+span[j%3]*raw[j]/65535;
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));// Remove only demonstrably duplicate or zero-area indexed faces. Retain source geometry and labels.
   const faceKeys=new Set(),indices=[],base=n*3;
   for(let j=base;j<raw.length;j+=3){const a=raw[j],b=raw[j+1],c=raw[j+2];if(a===b||a===c||b===c)continue;
    const min=Math.min(a,b,c),max=Math.max(a,b,c),mid=a+b+c-min-max,key=(min*n+mid)*n+max;if(faceKeys.has(key))continue;
    const ax=pos[b*3]-pos[a*3],ay=pos[b*3+1]-pos[a*3+1],az=pos[b*3+2]-pos[a*3+2],bx=pos[c*3]-pos[a*3],by=pos[c*3+1]-pos[a*3+1],bz=pos[c*3+2]-pos[a*3+2];
    if((ay*bz-az*by)**2+(az*bx-ax*bz)**2+(ax*by-ay*bx)**2===0)continue;faceKeys.add(key);indices.push(a,b,c)
   }
   geo.setIndex(new T.BufferAttribute(new Uint16Array(indices),1));geo.computeVertexNormals();
   const mesh=A(id,geo,style?.[0]||colors[id],{a:style?.[1]??(body&&P[id][2] ? .16 : 1),offset:style?.[2]||0});return mesh;
  });
  const box=new T.Box3();objects.forEach(o=>box.expandByObject(o));const center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3()),scale=6/Math.max(size.x,size.y,size.z);for(const o of objects)o.geometry.translate(-center.x,-center.y,-center.z).scale(scale,scale,scale)
 }
}
function loadHRA(model){
 const key=model.refAsset.key;
 if(model.b){hraCache.delete(key);hraCache.set(key,model);return Promise.resolve()}
 if(model.loading)return model.loading;
 model.loadError='';
 model.loading=new Promise((resolve,reject)=>{
  if(!model.refAsset.local){reject(Error('This source is listed, but a compact local mesh was not available. Open the original reference below.'));return}
  const script=document.createElement('script');script.src=HRA_BASE+'db8-hra-'+key+'.js';let ended=false;
  const finish=(error,rows)=>{if(ended)return;ended=true;clearTimeout(timeout);hraPending.delete(key);script.remove();if(error)reject(error);else try{hraGeometry(model,rows);hraCache.set(key,model);while(hraCache.size>3){const [k,m]=hraCache.entries().next().value;hraCache.delete(k);delete m.b}resolve()}catch(e){reject(e)}};
  const timeout=setTimeout(()=>finish(Error('Model loading timed out. Please retry.')),30000);
  hraPending.set(key,rows=>finish(null,rows));script.onerror=()=>finish(Error('Model data could not be loaded. Check that all Web ZIP files were uploaded.'));script.onload=()=>{if(!ended)finish(Error('The model data file was incomplete.'))};document.head.appendChild(script)
 }).catch(e=>{model.loadError=e.message;throw e}).finally(()=>{delete model.loading});
 return model.loading
}
function mountReference(model){
 const st=document.getElementById('st');
 if(!model.b){
  const links='<p><a target="_blank" rel="noopener" href="'+escAttr(model.refAsset.source)+'">Original HRA record</a> · <a target="_blank" rel="noopener" href="'+escAttr(model.refAsset.url)+'">Original GLB</a></p>';
  st.innerHTML='<div class="reference-state" role="status"><strong>'+(model.loadError?esc(model.loadError):'Loading reference anatomy…')+'</strong>'+links+(model.loadError&&model.refAsset.local?'<button onclick="retryHRA()">Retry</button>':'')+'</div>';
  document.querySelectorAll('.workspace .view-tools button,.workspace .view-tools input,.workspace .section-controls button,.workspace .section-controls select,.workspace .section-controls input,#identifyMode').forEach(x=>x.disabled=true);
  document.getElementById('inf').innerHTML='<p class="m">'+(model.loadError?'The source is available through the original record.':'The structure list will appear when the model loads.')+'</p>';
  if(!model.loadError)loadHRA(model).then(()=>{if(S.v==='c3d'&&current()===model&&!C.quiz)c3d()}).catch(()=>{if(S.v==='c3d'&&current()===model&&!C.quiz)c3d()});
  return
 }
 mountViewer();
}
function retryHRA(){delete current().loadError;c3d()}
function referenceSources(m){return m.refAsset?'<p class="note"><a href="'+escAttr(m.refAsset.source)+'" target="_blank" rel="noopener">HRA source & credits</a> · <a href="'+escAttr(m.refAsset.url)+'" target="_blank" rel="noopener">Original GLB</a></p>':''}

function layerMenu(m){
 if(!m.layers||!Object.keys(m.layers).length)return '';
 const ordered=['Skeleton & joints','Muscles','Arteries','Veins','Heart','Vessels','Respiratory','Digestive','Nervous & sensory','Urinary','Immune & lymphatic','Reproductive','Skin & connective','Other'];
 return '<details class="layer-menu" id="layerMenu"><summary>Body layers · select systems</summary><div>'+ordered.filter(k=>m.layers[k]?.length).map(k=>'<label><input type="checkbox" data-layer="'+escAttr(k)+'" onchange="toggleLayer(this.dataset.layer,this.checked)">'+esc(k)+' <small>'+m.layers[k].length+'</small></label>').join('')+'</div><div class="layer-buttons"><button onclick="showLayers(true)">Show all layers</button><button onclick="showLayers(false)">Hide all layers</button><button data-kind="Skeletal" onclick="openBodyParts(this.dataset.kind)">Full skeleton ↗</button><button data-kind="Muscular" onclick="openBodyParts(this.dataset.kind)">Full muscles ↗</button></div><p class="m" style="padding:0 12px 8px">Selected layers contain available source structures. For more detail, open the independent system and organ models.</p></details>';
}
function syncLayers(){const m=current();if(!m.layers)return;document.querySelectorAll('#layerMenu input[data-layer]').forEach(b=>{const ids=m.layers[b.dataset.layer]||[],n=ids.filter(visible).length;b.checked=n===ids.length;b.indeterminate=n>0&&n<ids.length})}
function toggleLayer(k,on){C.isolated=null;C.cut=false;document.getElementById('cut').checked=false;for(const id of current().layers[k])on?C.hidden.delete(id):C.hidden.add(id);visibilityChanged()}
function showLayers(on){C.isolated=null;C.cut=false;document.getElementById('cut').checked=false;C.hidden.clear();if(!on)Object.keys(current().P).forEach(k=>C.hidden.add(k));visibilityChanged()}
function openBodyParts(k){const i=MODS.findIndex(m=>m.bodyKind===k);if(i>=0)switchModel(i)}
