// Packed BodyParts3D meshes. Coordinates share one anatomical frame.
const bodyCredit='BodyParts3D © The Database Center for Life Science, CC BY 4.0. Simplified, grouped and recoloured for Dummer Biology.';
const gutInfo={
 Liver:['#99504b','Produces bile and processes nutrients from the portal circulation.'],
 Gallbladder:['#659454','Stores and concentrates bile.'],
 Pancreas:['#ebbf72','Secretes digestive enzymes and bicarbonate into the duodenum.'],
 Stomach:['#db877a','Churns food and begins protein digestion.'],
 Esophagus:['#d8a696','Moves swallowed food toward the stomach.'],
 Duodenum:['#da9d64','Receives chyme, bile and pancreatic secretions.'],
 Jejunum:['#eeab91','Middle region of the small intestine, important for nutrient absorption.'],
 Ileum:['#d98b7b','Final part of the small intestine, absorbing bile salts and vitamin B12.'],
 'Ileocecal junction':['#bb7d59','Transition from the ileum to the large intestine.'],
 Appendix:['#a97587','Narrow projection from the cecum containing lymphoid tissue.'],
 'Ascending colon':['#b88492','Passes upward on the right side of the abdomen.'],
 'Transverse colon':['#c98d9c','Crosses the upper abdomen.'],
 'Descending colon':['#ab7382','Passes downward on the left side of the abdomen.'],
 Rectum:['#a46276','Stores stool before elimination.']
};
function focusPart(id){
 const box=new T.Box3();for(const o of CUR.g.children)if(o.userData.part===id)box.expandByObject(o);
 if(box.isEmpty())return;
 const size=box.getSize(new T.Vector3()),dir=CAM.position.clone().sub(CTL.target).normalize();
 CTL.target.copy(box.getCenter(new T.Vector3()));CAM.position.copy(CTL.target).addScaledVector(dir,Math.max(.23,Math.max(size.y,size.x/CAM.aspect,size.z)*2.3));CTL.update()
}
function bodyMesh(row){
 const [name,k,n,lo,d,encoded]=row,arr=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)),raw=new Uint16Array(arr.buffer),v=new Float32Array(n*3);
 for(let i=0;i<v.length;i++)v[i]=lo[i%3]+d[i%3]*raw[i]/65535;
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(v,3));g.setIndex(new T.BufferAttribute(raw.slice(n*3),1));g.computeVertexNormals();return g
}
function bodyAtlas(n,rows,kind){
 const gut=kind==='Digestive',muscle=kind==='Muscular',P={},group=new Map(),colors={},pal=muscle?['#ab4441','#c75f50','#91373c','#be4845','#db7965','#b54f51','#d38770']:['#ebd3aa','#d4b88d','#f2e3c6','#d6b28e','#eac790','#d6c6aa'];
 const data=rows.slice().sort((a,b)=>a[0].localeCompare(b[0]));
 for(const [label,k] of data){
 if(group.has(label))continue;
 const id='a'+group.size;group.set(label,id);
 let desc=gut?gutInfo[label][1]:(muscle?'Muscular':'Skeletal')+' system · '+label+'. '+(/left|right/i.test(label)?'Side is relative to the person shown. ':'')+'Use Isolate to inspect its shape and orientation.';
 P[id]=[label,desc,gut&&label==='Liver'?1:0];
 colors[id]=gut?gutInfo[label][0]:/cartilage|disk|disc|tendon/i.test(label)?'#9dbac5':pal[group.size%pal.length]
 }
 MODS.push({n,P,type:kind+' system · BodyParts3D',category:'animal',glyph:'◈',d:11,ty:0,credit:bodyCredit,bodyKind:kind,note:(gut?'Selected digestive organs. Hide the liver to inspect deeper anatomy. ':'Head-to-toe atlas of available source structures. Some small structures and individual muscle subdivisions are absent or grouped. ')+bodyCredit,
 b(A){const objects=data.map(r=>A(group.get(r[0]),bodyMesh(r),colors[group.get(r[0])]));const box=new T.Box3();objects.forEach(o=>box.expandByObject(o));const center=box.getCenter(new T.Vector3()),scale=6/Math.max(...box.getSize(new T.Vector3()).toArray());for(const o of objects)o.geometry.translate(-center.x,-center.y,-center.z).scale(scale,scale,scale)}
 })
}
bodyAtlas('Skeleton · whole body',DB_bones,'Skeletal');
bodyAtlas('Muscles · whole body',DB_muscles,'Muscular');
bodyAtlas('Digestive organs · regional anatomy',DB_gut,'Digestive');
async function loadKnee(female=false){
 const mod=await decodeGLB(Uint8Array.from(atob(female?F_KNEE:KNEE_DATA),c=>c.charCodeAt(0)).buffer,'Knee.glb');
 const labels={tibia:['Tibia','The larger load-bearing bone of the lower leg.','#d5bd9d'],fibula:['Fibula','Slender bone lateral to the tibia.','#e9c791'],patella:['Patella','Sesamoid bone in the quadriceps tendon.','#f0d3bd'],femur:['Femur','Thigh bone forming the upper part of the knee joint.','#e3c495'],articular_cartilage_of_knee:['Articular cartilage','Smooth tissue covering joint surfaces.','#82c6d2'],meniscus:['Meniscus','Fibrocartilage that distributes load across the knee.','#78ac9f'],intercondylar_fossa:['Intercondylar fossa','Depression between the femoral condyles.','#ba936c'],patellar_surface:['Patellar surface','Anterior surface where the patella articulates with the femur.','#af9698']};
 const P={};mod.meshes=mod.meshes.filter(m=>{const k=mod.P[m.id][0].replace(/^VH_[MF]_/,'').replace(/_R$/,''),x=labels[k];if(!x)return false;P[m.id]=x.slice(0,2);m.mat.forEach(a=>{a.color.set(x[2]);a.side=T.DoubleSide});return true});
 const credit=female?'Kristen Browne and Heidi Schlehlein, HuBMAP Human Reference Atlas, female right knee v1.2 (2024), CC BY 4.0. Selected surfaces recoloured. doi:10.48539/HBM962.GJQT.954':'Kristen Browne, HuBMAP Human Reference Atlas, Right knee v1.2 (2024), CC BY 4.0. Selected surfaces recoloured. doi:10.48539/HBM984.JRHT.838';
 Object.assign(mod,{n:female?'Right knee · HRA female':'Right knee · Human Reference Atlas',pair:'knee',female,P,credit,category:'animal',curated:true,type:'Skeletal system · HRA',note:credit});MODS.push(mod)
}
// Fine surface detail for the teaching models. This is illustrative geometry.
function grain(A,id,seed,count,radii,color){
 const rnd=rngDetail(seed),g=new T.BufferGeometry(),vertices=[],faces=[];
 for(let i=0;i<count;i++){
  let v=new T.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(Math.cbrt(rnd())),[x,y,z]=v.multiply(new T.Vector3(...radii)).toArray(),s=.009+rnd()*.022,b=vertices.length/3;
  vertices.push(x+s,y,z,x-s,y,z,x,y+s,z,x,y-s,z,x,y,z+s,x,y,z-s);
  for(let j of [0,1])for(let k of [2,3])for(let l of [4,5])faces.push(b+j,b+k,b+l)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(faces);g.computeVertexNormals();A(id,g,color,{a:.5})
}
for(const i of [0,2]){
 const m=MODS[i],base=m.b;
 m.P.granules=['Cytoplasmic granules','Small inclusions give living cells a granular appearance in bright-field microscopy.'];
 m.b=A=>{base(A);grain(A,'granules',35+i,680,i===0?[2.72,1.03,.79]:[1.27,1.09,.73],'#d1cf9b')}
}
for(const i of [4,5]){
 const m=MODS[i],base=m.b;
 m.P.subunits=['Capsomeres','Repeating protein assemblies form the capsid surface. Spacing and counts are schematic.'];
 m.b=A=>{base(A);
 const geo=new T.IcosahedronGeometry(i===5?1.12:1.38,0),pos=geo.attributes.position,pts=new Map();
 for(let j=0;j<pos.count;j+=3){
  const [p,q,r]=[0,1,2].map(k=>new T.Vector3().fromBufferAttribute(pos,j+k));
  for(let a=0;a<=5;a++)for(let b=0;b<=5-a;b++){
   const v=p.clone().multiplyScalar(a/5).addScaledVector(q,b/5).addScaledVector(r,1-(a+b)/5);pts.set(v.toArray().map(x=>x.toFixed(3)).join(),v)
  }
 }
 const unit=new T.SphereGeometry(i===5?.092:.102,7,5);
 for(const v of pts.values()){if(i===5)v.y=2.5+v.y*1.42;A('subunits',unit,'#6297bd',{p:v.toArray(),a:.76})}geo.dispose()
 }
}
function atlasRef(m){
 const pic=m.bodyKind==='Digestive'||m.n==='Digestive system'||m.n.startsWith('Digestive tract')?['digest','Digestive anatomy','OpenStax, Anatomy and Physiology 2e §23.1 · CC BY-NC-SA 4.0']:m===MODS[0]?['ciliate','Ciliate anatomy','Ciarachristina · CC BY-SA 3.0 · 1 food vacuoles, 2 micronucleus, 3 oral groove, 4 gullet, 5 anal pore, 6 contractile vacuole, 7 macronucleus, 8 cilia']:m===MODS[4]?['virus','Enveloped virus · microscopy comparison',QUIZ_ASSETS.virus_micro.credit]:null;
 if(!pic)return '';
 const src=pic[0]==='digest'?DIGEST_PLATE:pic[0]==='virus'?QUIZ_ASSETS.virus_micro.src:WORKSHEET_ASSETS.ciliate.src;
 return '<button onclick="document.getElementById(\'refPlate\').showModal()">Reference image</button><dialog id="refPlate"><button onclick="this.parentElement.close()">Close</button><h2>'+pic[1]+'</h2><img src="'+src+'" alt="'+pic[1]+'"><p>'+esc(pic[2])+'</p></dialog>'
}

async function femaleLung(){
 const asset=F_LUNG,mod=await decodeGLB(Uint8Array.from(atob(asset.glb),c=>c.charCodeAt(0)).buffer,'Lungs.glb'),P={};
 for(const mesh of mod.meshes){const key=asset.mapping[mod.P[mesh.id][0]],part=asset.groups[key];if(!part)throw Error('Unmapped reference');P[key]=part.slice(0,3);mesh.id=key;mesh.mat.forEach(m=>{m.color.set(part[3]);m.side=T.DoubleSide})}
 const credit='Kristen Browne and Heidi Schlehlein, HuBMAP Human Reference Atlas, female lungs v1.3, CC BY 4.0. Simplified, grouped and recoloured. doi:10.48539/HBM794.PKQV.978';
 Object.assign(mod,{P,n:'Lungs · HRA female',pair:'lungs',female:true,curated:true,category:'animal',type:'Respiratory system · HRA',credit,note:credit});MODS.push(mod)
}
function referenceSwitch(m){if(!m.pair)return '';const variants=MODS.map((x,i)=>({x,i})).filter(({x})=>x.pair===m.pair).sort((a,b)=>Number(a.x.female)-Number(b.x.female));if(variants.length===1)return '<span class="reference-only">'+(m.female?'Female':'Male')+' reference only</span>';return '<div class="mode" role="group" aria-label="Reference anatomy">'+variants.map(({x,i})=>'<button aria-pressed="'+(m===x)+'" class="'+(m===x?'active':'')+'" onclick="switchModel('+i+')">'+(x.female?'Female':'Male')+'</button>').join('')+'</div>'}
