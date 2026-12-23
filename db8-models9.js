// New reference structures and course anatomy. Original teaching geometry is
// distinguished from experimentally determined PDB coordinates.
(() => {
 const bio='https://openstax.org/books/biology-2e/pages/';
 const ap='https://openstax.org/books/anatomy-and-physiology-2e/pages/';
 const P=(n,d,o=false)=>[n,d,o?1:0];
 function add(n,category,unit,type,parts,b,note,source,creatorSource,evidence=[]){
  MODS.push({n,category,unit,type,P:parts,b,note,studySource:source,creatorSource,evidence,glyph:category==='plant'?'♧':'◈',referenceKind:'Teaching schematic'});
 }
 const line=(A,id,pts,c,r=.05)=>A(id,curveGeo(pts,r,Math.max(16,pts.length*5),7),c);
 const ball=(A,id,p,s,c,a=1)=>ellipsoid(A,id,p,s,c,a);
 // Reference micrographs already bundled; identification never exposes them.
 const evidenceByName={
  Paramecium:['paramecium'],Euglena:['euglena'],Amoeba:['amoeba'],Bacterium:['grampos_micro','gramneg_micro'],
  'Enveloped virus':['virus_micro'],'Bacteriophage':['phage']
 };
 for(const m of MODS)if(evidenceByName[m.n]){m.evidence=evidenceByName[m.n];m.referenceKind='Teaching schematic';m.studySource=bio+(m.category==='virus'?'21-1-viral-evolution-morphology-and-classification':m.n==='Bacterium'?'4-2-prokaryotic-cells':'23-3-groups-of-protists')}
 // Giardia: bilaterally symmetrical pear-shaped trophozoite, flattened
 // ventral surface, paired nuclei, four pairs of flagella and adhesive disc.
 add('Giardia · trophozoite','micro','bio','Flagellated protist',{
  surface:P('Cell membrane','Flattened, bilaterally symmetric cell boundary.',true),
  nuclei:P('Paired nuclei','Two prominent nuclei contain the genetic material.'),
  disc:P('Ventral adhesive disc','A curved cytoskeletal disc helps attach the cell to a surface.'),
  median:P('Median bodies','Microtubule-rich structures within the cell.'),
  flagella:P('Flagella','Four pairs of flagella contribute to movement.')
 },A=>{
  const g=new T.SphereGeometry(1,64,40),v=g.attributes.position;
  for(let i=0;i<v.count;i++){let x=v.getX(i),y=v.getY(i),z=v.getZ(i);const w=.75+.34*y;v.setXYZ(i,x*1.48*w,y*2.05,(z*.46+Math.max(0,y)*.12)*w)}g.computeVertexNormals();A('surface',g,'#b4cfc0',{a:.25});
  for(const s of [-1,1]){
   ball(A,'nuclei',[s*.49,.73,.12],[.33,.41,.26],'#8564b4');
   ball(A,'median',[s*.23,-.35,.10],[.2,.46,.13],'#d7a05a');
   const attach=[[s*.55,.86,.05],[s*.9,.22,.02],[s*.7,-.55,.02],[s*.13,-1.72,0]];
   attach.forEach(([x,y,z],j)=>{let pts=[];for(let k=0;k<=24;k++){const t=k/24;pts.push([x+s*(.15+t*(j===3?.30:1.1))+.11*Math.sin(t*11+j),y-t*(j===3?1.65:1.3),z+.12*Math.sin(t*7+j)])}line(A,'flagella',pts,'#dfc78d',.034)})
  }
  const disc=new T.TorusGeometry(.65,.09,12,56);A('disc',disc,'#5fa7a1',{p:[0,.69,.43],s:[1.15,1.32,.8]});
  for(let i=0;i<6;i++)A('disc',new T.TorusGeometry(.15+i*.083,.023,6,44),'#76b6ac',{p:[0,.69,.44],s:[1.15,1.32,.8]});
 },'Reference-informed reconstruction of the motile stage. Four flagellar pairs and cellular structures are enlarged, not to scale.', 'https://www.cdc.gov/dpdx/giardiasis/index.html', ['CDC DPDx morphology','https://www.cdc.gov/dpdx/giardiasis/index.html'],['giardia_micro','giardia_micro2']);
 add('Trypanosoma · flagellated form','micro','bio','Kinetoplastid protist',{
  cell:P('Cell membrane','Elongated flexible cell body.',true),
  nucleus:P('Nucleus','Contains nuclear DNA.'),kinetoplast:P('Kinetoplast','Dense mitochondrial DNA near the flagellar base.'),
  membrane:P('Undulating membrane','Fold where the flagellum runs along the body.'),flagellum:P('Flagellum','Motile projection with a free anterior portion.')
 },A=>{
  const g=new T.SphereGeometry(1,76,32),v=g.attributes.position;for(let i=0;i<v.count;i++){const x=v.getX(i),w=.6+.23*Math.cos(x*Math.PI/2);v.setXYZ(i,x*2.65,v.getY(i)*w+.38*Math.sin(x*4),v.getZ(i)*w*.52)}g.computeVertexNormals();A('cell',g,'#c6b1de',{a:.36});
  ball(A,'nucleus',[.20,.19,.12],[.41,.32,.26],'#775397');ball(A,'kinetoplast',[-1.90,-.25,.13],[.16,.14,.14],'#a74b80');
  const pts=[],vs=[],idx=[];for(let k=0;k<=60;k++){let x=-2.12+k/60*4.74,y=.38*Math.sin(x/2.65*4)+.42,z=.08;let wave=.25+.13*Math.sin(k*.57);pts.push([x,y+wave,z]);vs.push(x,y,z,x,y+wave,z);if(k){const j=k*2;idx.push(j-2,j-1,j,j-1,j+1,j)}}
  const f=new T.BufferGeometry();f.setAttribute('position',new T.Float32BufferAttribute(vs,3));f.setIndex(idx);f.computeVertexNormals();A('membrane',f,'#b78fc4',{a:.65});
  pts.push([3.05,.39,.10],[3.40,.17,.19],[3.84,.4,.15]);line(A,'flagellum',pts,'#c67fb4',.055);
 },'Reference-informed schematic of a trypomastigote. Shape varies; organelles are enlarged for identification.',bio+'23-3-groups-of-protists',null,['tryp_micro','tryp_micro2']);
 add('Rhizopus · bread mold','micro','bio','Fungal hyphae & sporangia',{
  stolon:P('Stolon','Horizontal hypha along the substrate.'),rhizoid:P('Rhizoids','Branching hyphae that anchor and absorb nutrients.'),
  stalk:P('Sporangiophore','Upright stalk bearing a sporangium.'),sporangium:P('Sporangium','Sac in which asexual spores develop.',true),
  columella:P('Columella','Dome-shaped internal support at the sporangium base.'),spores:P('Sporangiospores','Asexual spores produced inside the sporangium.')
 },A=>{
  const rnd=rngDetail(18);line(A,'stolon',[[-2.4,-1.2,0],[-1.3,-1.12,.13],[0,-1.22,-.05],[1.4,-1.15,.15],[2.4,-1.2,0]],'#c9c1a5',.10);
  for(const [x,h] of [[-1.6,2.45],[0,3.05],[1.62,2.1]]){
   for(let j=0;j<8;j++){const a=j*Math.PI/4;line(A,'rhizoid',[[x,-1.2,0],[x+.3*Math.cos(a),-1.65,.3*Math.sin(a)],[x+.65*Math.cos(a),-2.02,.65*Math.sin(a)]],'#b49576',.035)}
   line(A,'stalk',[[x,-1.2,0],[x-.08,-.1,.04],[x,h-1.35,0]],'#e0d6bc',.085);
   const y=h-1.03;ball(A,'sporangium',[x,y,0],[.53,.52,.53],'#574b45',.48);ball(A,'columella',[x,y-.29,0],[.28,.25,.28],'#b9a58b');
   for(let j=0;j<60;j++){let a=rnd()*Math.PI*2,r=.40*Math.sqrt(rnd()),z=(rnd()-.5)*.61;ball(A,'spores',[x+r*Math.cos(a),y+r*Math.sin(a),z],[.044,.05,.044],'#6c514b')}
  }
 },'Asexual morphology of bread mold; a transparent sporangium shell reveals spores. Schematic, not a culture protocol.',bio+'24-2-classifications-of-fungi',null,[]);
 add('Icosahedral virus · non-enveloped','virus','bio','Virion · capsid architecture',{
  capsid:P('Capsid','Protein shell assembled from repeating structural proteins.',true),
  capsomeres:P('Capsomeres','Repeating visible groupings of capsid proteins.',true),genome:P('Viral genome','Nucleic acid contained inside the capsid; this example has DNA.')
 },A=>{
  A('capsid',new T.IcosahedronGeometry(1.83,0),'#6289b8',{a:.3});
  const g=new T.IcosahedronGeometry(1.89,2),pts=g.attributes.position,seen=new Set(),geo=new T.IcosahedronGeometry(.15,1);
  for(let i=0;i<pts.count;i++){const v=new T.Vector3().fromBufferAttribute(pts,i),k=v.toArray().map(x=>Math.round(x*100)).join(',');if(seen.has(k))continue;seen.add(k);A('capsomeres',geo,'#6f9fc8',{p:v.toArray()})}
  const a=[];for(let k=0;k<100;k++){let t=k*.19;a.push([.82*Math.cos(t),.7*Math.sin(t*.6),.82*Math.sin(t)])}line(A,'genome',a,'#e7bd5d',.069);
 },'Generalized non-enveloped virion. Capsomere positions and genome packing are illustrative; this is not a particular species or atomic structure.',bio+'21-1-viral-evolution-morphology-and-classification');
 // A human-source-derived molecular model for DNA and haemoglobin.
 const molecular=(rows,kind)=>{
  const x=rows.map(r=>new T.Vector3(...r.slice(4,7))),box=new T.Box3().setFromPoints(x),c=box.getCenter(new T.Vector3()),s=6/Math.max(...box.getSize(new T.Vector3()).toArray());
  return {rows:rows.map((r,i)=>({name:r[0],res:r[1],chain:r[2],num:r[3],p:x[i].sub(c).multiplyScalar(s).toArray(),el:r[7]})),s}
 };
 if(typeof MOLECULAR9!=='undefined'){
  const dna=molecular(MOLECULAR9.dna,'dna'),hb=molecular(MOLECULAR9.hb,'hb');
  add('DNA double helix · PDB 1BNA','cell','gen','Experimental molecular structure',{
   backbone:P('Sugar-phosphate backbone','Alternating deoxyribose and phosphate groups form the two antiparallel strands.'),
   A:P('Adenine','Purine base that pairs with thymine.'),T:P('Thymine','Pyrimidine base that pairs with adenine.'),
   C:P('Cytosine','Pyrimidine base that pairs with guanine.'),G:P('Guanine','Purine base that pairs with cytosine.')
  },A=>{
   const geo=new T.SphereGeometry(1,9,7),colors={A:'#d8ad53',T:'#bd6e91',C:'#6c91cc',G:'#7fb487'};
   for(const r of dna.rows){const base=r.name.includes("'")||r.name==='P'||/^OP[123]$/.test(r.name)||/^O[123]P$/.test(r.name)?'backbone':r.res.slice(-1),color=base==='backbone'?(r.chain==='A'?'#648fa8':'#b58ac2'):colors[base];A(base,geo,color,{p:r.p,s:[.19,.19,.19]})}
  },'Published X-ray structure of a 12-base-pair DNA fragment. Positions from PDB 1BNA; atom radii enlarged and colours grouped for learning.',bio+'14-2-dna-structure-and-sequencing',['RCSB PDB 1BNA','https://www.rcsb.org/structure/1BNA']);
  MODS.at(-1).referenceKind='Experimental coordinates · simplified display';
  add('Haemoglobin · PDB 4HHB','animal','ani','Experimental molecular structure',{
   alpha:P('Alpha globin chains','Two alpha protein subunits form part of the haemoglobin tetramer.'),beta:P('Beta globin chains','Two beta protein subunits complete the tetramer.'),
   heme:P('Heme groups','Four iron-containing groups can reversibly bind oxygen.'),iron:P('Iron ions','Each heme contains one iron ion.')
  },A=>{
   for(const ch of ['A','B','C','D']){const pp=hb.rows.filter(r=>r.chain===ch&&r.name==='CA').map(r=>r.p);if(pp.length)line(A,ch==='A'||ch==='C'?'alpha':'beta',pp,ch==='A'||ch==='C'?'#bb616d':'#659db9',.095)}
   const g=new T.SphereGeometry(1,10,8);
   for(const r of hb.rows.filter(r=>r.res==='HEM'))A(r.el==='FE'?'iron':'heme',g,r.el==='FE'?'#efa940':'#694951',{p:r.p,s:r.el==='FE'?[.20,.20,.20]:[.11,.11,.11]})
  },'Published human deoxyhaemoglobin crystal structure. C-alpha traces and heme atom positions from PDB 4HHB; display sizes are simplified.',ap+'18-3-erythrocytes',['RCSB PDB 4HHB','https://www.rcsb.org/structure/4HHB']);
  MODS.at(-1).referenceKind='Experimental coordinates · simplified display';
 }
 // Better class-focused digestive overview: connected stomach outlet, coiled
 // intestines, accessory organs and visibly segmented colon. Keep old keys.
 const d=MODS.find(m=>m.n==='Digestive system');
 if(d){
 d.referenceKind='Teaching schematic';d.studySource=ap+'23-1-overview-of-the-digestive-system';d.evidence=['digestive'];
 Object.assign(d.P,{
  duodenum:P('Duodenum','First section of the small intestine; receives chyme, bile and pancreatic secretions.'),
  cecum:P('Cecum','Blind pouch at the beginning of the large intestine.'),
  appendix:P('Vermiform appendix','Narrow blind-ended tube attached to the cecum.'),
  bile:P('Bile duct','Conducts bile toward the duodenum.')
 });
 d.note='Reference-informed anterior teaching model. Stomach, accessory organs, intestinal loops and colon are separable. For actual organ surfaces use the sourced HRA / BodyParts3D anatomy.';
 d.b=A=>{
  line(A,'esophagus',[[.15,3.0,-.02],[.12,2.45,-.02],[.45,1.82,.0]],'#d6a195',.17);
  // Loft a curved J-shaped stomach using varying radius sections. The small
  // pyloric outlet continues towards the duodenum.
  const centers=[[.45,1.84,.0],[.70,1.68,.03],[.98,1.36,.04],[.94,1.02,.08],[.59,.83,.05],[.15,.88,.0]],rr=[.18,.57,.74,.64,.43,.17],geo=new T.BufferGeometry(),v=[],ix=[],N=32;
  centers.forEach((p,i)=>{const before=new T.Vector3(...centers[Math.max(0,i-1)]),after=new T.Vector3(...centers[Math.min(centers.length-1,i+1)]),t=after.sub(before).normalize(),side=new T.Vector3(t.y,-t.x,0).normalize();for(let j=0;j<=N;j++){let a=j/N*Math.PI*2;const q=new T.Vector3(...p).addScaledVector(side,rr[i]*Math.cos(a)).add(new T.Vector3(0,0,rr[i]*.71*Math.sin(a)));v.push(...q.toArray());if(i&&j){let k=i*(N+1)+j;ix.push(k-N-2,k-N-1,k,k-N-2,k,k-1)}}});geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(ix);geo.computeVertexNormals();A('stomach',geo,'#c98976');
  ball(A,'liver',[-.84,1.68,.31],[1.34,.60,.69],'#98544a');ball(A,'liver',[-.06,1.8,.32],[.77,.37,.43],'#a35d51');
  ball(A,'gallbladder',[-.72,1.06,.46],[.22,.39,.19],'#77934f');
  line(A,'duodenum',[[.15,.88,0],[-.37,.88,-.10],[-.55,.55,-.18],[-.29,.26,-.18],[.28,.30,-.13]],'#d7ad91',.17);
  line(A,'bile',[[-.72,1.05,.45],[-.49,.83,.25],[-.4,.60,-.08]],'#778e50',.063);
  for(let i=0;i<8;i++)ball(A,'pancreas',[-.36+i*.18,.64+.10*Math.sin(i*.6),-.36],[.21,.15,.19],'#d8ba78');
  const ps=[];for(let j=0;j<8;j++){let y=.15-j*.265;for(let k=0;k<13;k++){let t=k/12;ps.push([(j%2?1:-1)*(-.81+1.62*t),y+.04*Math.sin(t*Math.PI),.13+.19*Math.sin(j*1.7+t*Math.PI)])}}line(A,'small',[[.28,.30,-.13],...ps],'#e4b09c',.125);
  const colon=[[-1.36,-1.83,0],[-1.47,-.90,0],[-1.48,.20,0],[-1.19,.53,.07],[0,.48,.24],[1.20,.51,.07],[1.48,.12,0],[1.46,-1.40,0],[1.21,-2.0,.04],[.65,-2.1,.07],[.27,-2.27,0]];
  const path=new T.CatmullRomCurve3(colon.map(p=>new T.Vector3(...p)));
  A('large',new T.TubeGeometry(path,90,.235,14,false),'#b58183');
  for(let i=0;i<38;i++){let t=i/37,p=path.getPoint(t),tan=path.getTangent(t),m=ball(A,'large',p.toArray(),[.266,.115,.266],'#ba8587');m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),tan)}
  ball(A,'cecum',[-1.34,-1.97,0],[.31,.32,.28],'#b58183');line(A,'appendix',[[-1.39,-2.08,0],[-1.58,-2.34,.06],[-1.42,-2.52,.1]],'#c18c8a',.078);
  line(A,'rectum',[[.27,-2.27,0],[.13,-2.53,0],[.12,-2.85,0]],'#b58183',.18)
 };
 }
})();
function modelEvidence9(m){
 if(!m.evidence?.length)return '';
 return '<details class="model-evidence"><summary>Compare with reference images</summary><div class="evidence-grid">'+m.evidence.filter(k=>QUIZ_ASSETS[k]).map(k=>{const a=QUIZ_ASSETS[k];return '<figure><img src="'+a.src+'" alt="'+escAttr(a.kind)+' reference for '+escAttr(m.n)+'" loading="lazy"><figcaption>'+esc(a.kind)+' · '+esc(a.credit)+(a.url?' · <a href="'+escAttr(a.url)+'" target="_blank" rel="noopener">Source</a>':'')+'</figcaption></figure>'}).join('')+'</div></details>'
}
