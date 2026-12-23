// External study models. The CC0 reference meshes are deliberately not assessed:
// each is a single baked surface, without trustworthy structure boundaries.
const BOTANY_BASE=document.currentScript?.src.includes('/db8-botany8.js')?'':'assets/botany/';
const botanyPending=new Map();
const BOTANY_REFERENCES=[
 {key:'leaf-cross-section-model',n:'Leaf cross-section · reference model',type:'Leaf · textured reference',source:'https://mint.gg/free-3d-models/leaf-cross-section-model',study:'https://openstax.org/books/biology-2e/pages/30-4-leaves',glyph:'♧'},
 {key:'xylem-and-phloem-model',n:'Xylem and phloem · reference model',type:'Stem · textured reference',source:'https://mint.gg/free-3d-models/xylem-and-phloem-model',study:'https://openstax.org/books/biology-2e/pages/30-1-the-plant-body',glyph:'⇅'}
];
for(const a of BOTANY_REFERENCES)MODS.push({n:a.n,type:a.type,category:'plant',unit:'pla',glyph:a.glyph,imported:true,visualOnly:true,botanyAsset:a.key,P:{},note:'Textured reference model from Mint, CC0. The published asset combines all tissues in one mesh; use the selectable teaching model for identification. Not to scale.',studySource:a.study,sourceLabel:'Mint · CC0 reference model',creatorSource:['Published source model',a.source]});
function registerBotanyAsset(key,data){botanyPending.get(key)?.(data)}
async function loadBotanyReference(m){
 if(m.meshes)return;if(m.loading)return m.loading;
 m.loading=new Promise((resolve,reject)=>{
  const script=document.createElement('script'),key=m.botanyAsset;
  const cleanup=()=>{clearTimeout(timer);botanyPending.delete(key);script.remove()};
  const fail=()=>{cleanup();reject(Error('Reference asset could not be opened. Check the uploaded files.'))};
  const timer=setTimeout(fail,30000);botanyPending.set(key,async data=>{
   cleanup();try{const decoded=await decodeGLB(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer,m.n+'.glb');m.meshes=decoded.meshes;m.P={mesh0:['Textured reference','This source is not segmented into distinct tissues. Use the corresponding selectable model to practise names.']};for(const mesh of m.meshes)mesh.id='mesh0';resolve()}catch(e){reject(e)}
  });script.onerror=fail;script.src=BOTANY_BASE+'db8-botany-'+key+'.js';document.head.appendChild(script)
 }).finally(()=>delete m.loading);
 return m.loading
}
function mountBotanyReference(m){
 if(m.meshes){mountViewer();return}
 const el=document.getElementById('st');el.innerHTML='<div class="reference-state"><strong>Loading textured reference…</strong></div>';
 document.getElementById('inf').innerHTML='<p class="m">This model is for visual exploration only.</p>';
 loadBotanyReference(m).then(()=>{if(S.v==='c3d'&&current()===m)c3d()}).catch(e=>{if(current()===m&&el.isConnected)el.innerHTML='<div class="reference-state"><strong>'+esc(e.message)+'</strong><button onclick="c3d()">Retry</button></div>'})
}
async function installSourcedFlower(){
 if(typeof HIBISCUS_STATIC==='undefined')return;
 const decoded=await decodeGLB(Uint8Array.from(atob(HIBISCUS_STATIC),c=>c.charCodeAt(0)).buffer,'Hibiscus.glb');
 const old=MODS.find(m=>m.n==='Flower · angiosperm'),defs={...old.P,epicalyx:['Epicalyx','Bract-like structures immediately below the sepals.'],column:['Staminal column','Fused stamens form a column surrounding the style in hibiscus.']},P={};
 for(const mesh of decoded.meshes){const label=decoded.P[mesh.id][0].replace(/_\d+$/,'');if(!defs[label])throw Error('Unmapped Hibiscus mesh: '+label);mesh.id=label;P[label]=defs[label]}
 Object.assign(decoded,{n:'Hibiscus · angiosperm reference',P,category:'plant',unit:'pla',curated:true,glyph:'✿',type:'Flower · NC State reference',credit:'VRPlants, North Carolina State University, PB250 Hibiscus Dissection · CC BY 4.0. Static conversion, texture resizing and structure grouping by Dummer Biology.',note:'A sourced full flower; use the original angiosperm cutaway to examine the ovary and ovules. '+ 'VRPlants, NC State · CC BY 4.0.',studySource:old.studySource,sourceLabel:'NC State University · CC BY 4.0',creatorSource:['Original VRPlants dissection', 'https://vrplants.cals.ncsu.edu/pb250/']});MODS.push(decoded)
}
