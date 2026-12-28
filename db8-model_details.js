/* Original enhanced teaching geometry, reference-informed (not micrograph-derived scans).
   Reference: OpenStax Biology 2e §23.3 figure 23.24; CDC DPDx and PHIL asset references.
*/
const curveGeo=(points,r=.05,segments=40,radial=8)=>new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),segments,r,radial,false);
const seg=(A,id,a,b,r,color)=>{const x=new T.Vector3(...a),y=new T.Vector3(...b),d=y.clone().sub(x),m=A(id,cyl(r,d.length()),color,{p:x.addScaledVector(d,.5).toArray()});m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m};
const ellipsoid=(A,id,p,s,color,a=1)=>A(id,sph(1),color,{p,s,a});
const beadTube=(A,id,p,color,r=.05)=>A(id,curveGeo(p,r,Math.max(12,p.length*4)),color);
const mitoDetail=(A,id,p,scale=.22)=>{ellipsoid(A,id,p,[scale*1.5,scale*.55,scale*.72],'#ea956e');for(let j=-2;j<=2;j++)ellipsoid(A,id,[p[0]+j*scale*.36,p[1]+.01,p[2]+scale*.44],[scale*.10,scale*.38,scale*.25],'#ea956e')};
const rngDetail=(seed)=>()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};

// Paramecium: tapered slipper, ciliary rows, two radiating contractile vacuoles,
// feeding groove/gullet, anal pore and cortical trichocysts.
{
 const M=MODS[0];M.note='Reference-informed schematic of a ciliate. Cilia, radial canals, cortical trichocysts and feeding structures are exaggerated for study. Compare against OpenStax Biology 2e Fig. 23.24.';
 Object.assign(M.P,{gullet:['Gullet','The cytopharynx leads inward from the oral groove; food vacuoles form near its end.'],anal:['Anal pore','The cytoproct is the region where undigested material is released.'],cytoplasm:['Cytoplasm','Internal fluid and cellular material surrounding organelles.',1],mito:['Mitochondria','Site of much ATP production through cellular respiration.']});
 M.b=A=>{
 const surf=new T.SphereGeometry(1,96,64),pos=surf.attributes.position;for(let i=0;i<pos.count;i++){let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),w=1-.20*x+.06*Math.cos(x*Math.PI);pos.setXYZ(i,x*3.12,y*1.26*w+0.16*x*x,z*1.08*w-.26*Math.max(0,z)*Math.exp(-22*(y+.58-.48*x)**2-6*(x-.28)**2))}surf.computeVertexNormals();
 A('pellicle',surf,'#6bb6c2',{a:.23});ellipsoid(A,'cytoplasm',[0,0,0],[2.94,1.08,.92],'#70b7b2',.1);
 const hairs=curveGeo([[0,0,0],[.012,.14,0],[.08,.28,.04],[.17,.39,.05]],.015,12,5);
 for(let j=0;j<29;j++){const x=-.94+j*.067;const r=Math.sqrt(1-x*x);for(let k=0;k<20;k++){let a=k/20*Math.PI*2+j*.13;A.rad('cilia',hairs,'#d6f5f2',new T.Vector3(x,r*Math.cos(a),r*Math.sin(a)),[3.12,1.26*(1-.20*x+.06*Math.cos(x*Math.PI)),1.08*(1-.20*x+.06*Math.cos(x*Math.PI))],.01).position.y+=.16*x*x}}
 const tgeo=cyl(.038,.26);fib(48).forEach(v=>A.rad('tricho',tgeo,'#d77a88',v,[2.75,1.0,.88],0));
 ellipsoid(A,'macro',[-.18,.10,.06],[.76,.44,.5],'#8c68bd');ellipsoid(A,'micro',[.38,.48,.32],[.19,.16,.19],'#543b8b');
 for(const p of [[-2.12,.05,.02],[2.05,.09,.1]]){ellipsoid(A,'cv',p,[.26,.26,.26],'#f1d778');for(let i=0;i<8;i++){const a=i*Math.PI/4;beadTube(A,'cv',[p,[p[0]+.3*Math.cos(a),p[1]+.3*Math.sin(a),p[2]+.1],[p[0]+.55*Math.cos(a),p[1]+.50*Math.sin(a),p[2]+.14]],'#f1d778',.055)}}
 [[-.8,-.49,.24],[1,-.35,-.18],[-1.2,.38,-.24],[.5,-.57,.32]].forEach(p=>ellipsoid(A,'food',p,[.26,.24,.28],'#da9d66'));
 beadTube(A,'oral',[[1.6,-.73,.36],[.94,-.93,.54],[.35,-.7,.78],[.04,-.3,.76]],'#a46e52',.16);
 beadTube(A,'gullet',[[.04,-.3,.76],[-.18,-.10,.5],[-.36,-.32,.25]],'#a47748',.125);
 ellipsoid(A,'anal',[-1.38,-.83,.44],[.13,.09,.10],'#945367');
 [[-1.1,.54,.22],[.86,.48,.3],[-.6,.22,-.68],[1.55,-.35,.32]].forEach(p=>mitoDetail(A,'mito',p,.16));
 };
}
// Euglena: pellicle strips, reservoir, flagellum, eyespot and photoreceptive anatomy.
{
 const M=MODS[1];M.note='Stylized photosynthetic Euglena. Pellicle strips spiral around the cell; chloroplasts, storage granules and reservoir are enlarged for clarity.';
 Object.assign(M.P,{reservoir:['Cellular reservoir','An anterior pocket where flagella originate and the contractile vacuole empties.'],mito:['Mitochondria','Release usable energy through cellular respiration.'],paramylon:['Paramylon granules','Carbohydrate storage granules characteristic of euglenoids.']});
 M.b=A=>{
 const g=sph(1),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);p.setXYZ(i,x*2.55,y*.91*(.85+.18*x),z*.91*(.85+.18*x))}g.computeVertexNormals();A('pellicle',g,'#8ccaa3',{a:.19});
 for(let j=0;j<14;j++){const pts=[];for(let i=1;i<30;i++){const x=-.98+i*1.96/30,rad=Math.sqrt(1-x*x)*.90*(.85+.18*x),a=j*Math.PI*2/14+x*1.6;pts.push([x*2.55,Math.cos(a)*rad,Math.sin(a)*rad])}A('pellicle',curveGeo(pts,.014,34,5),'#8ccaa3',{a:.19})}
 const points=[];for(let i=0;i<45;i++){let t=i/44;points.push([2.40+t*3.2,.32*Math.sin(16*t)*(.25+t),.25*Math.cos(15*t)*t])}beadTube(A,'flagellum',points,'#ecbd52',.052);
 ellipsoid(A,'reservoir',[2.03,.02,.06],[.34,.25,.24],'#a8d6da');ellipsoid(A,'eyespot',[1.74,.43,.40],[.22,.16,.16],'#e74848');
 [[-1.49,.24,.42],[-.92,-.38,.33],[-.22,.48,.23],[.59,-.38,.44],[1.12,.34,-.29],[-.81,-.21,-.48],[.3,.33,-.49]].forEach((p,i)=>{const m=ellipsoid(A,'chl',p,[.38,.12,.24],'#409b56');m.rotation.z=(i%3-.9)*.5;for(let j=-1;j<=1;j++){ellipsoid(A,'chl',[p[0],p[1]+j*.035,p[2]+.14],[.28,.025,.12],'#409b56')}});
 ellipsoid(A,'nucleus',[-.48,.0,.02],[.52,.40,.42],'#9174c5');ellipsoid(A,'cv',[1.67,-.24,.23],[.27,.22,.23],'#f4db70');[[-1.1,.0,.43],[.65,.3,-.15]].forEach(p=>mitoDetail(A,'mito',p,.18));[[-.1,-.39,.56],[.73,.03,.57],[-1.85,.12,.18]].forEach(p=>ellipsoid(A,'paramylon',p,[.17,.12,.1],'#e1c7a5'));
 };
}
// Amoeba: deformable contour with broad lobose pseudopodia and internal granules.
{
 const M=MODS[2];M.note='Amoeba proteus–like schematic, with lobose pseudopodia and an irregular deformable boundary. The star marks the contractile vacuole for study. Its shape is stylized. Organelle count and colours are illustrative.';
 Object.assign(M.P,{cytoplasm:['Cytoplasm','Internal fluid and cellular material that streams during movement.',1],mito:['Mitochondria','Sites of cellular respiration.']});
 M.b=A=>{
 const geom=new T.SphereGeometry(1,88,64),p=geom.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.15*Math.sin(4*x+1)*Math.cos(3*y)+.11*Math.cos(5*y)*Math.cos(3*z)+.035*Math.cos(x*13+y*11)*Math.sin(z*9);p.setXYZ(i,x*1.65*k,y*1.45*k,z*1.05*k)}geom.computeVertexNormals();A('membrane',geom,'#aed9d7',{a:.30});
 [[1.55,.48,.08,.25],[-1.43,.81,.1,2.8],[.43,-1.3,.15,-1.2],[-1.12,-1.02,-.06,-2.6]].forEach(([x,y,z,angle])=>{const g=new T.SphereGeometry(1,40,26),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i),w=.52-.15*u;p.setXYZ(i,u*1.08,p.getY(i)*w+.22*u*u,p.getZ(i)*w+.18*u)}g.computeVertexNormals();A('pseudo',g,'#8ccac3',{p:[x,y,z],a:.44,r:[0,0,angle]})});
 ellipsoid(A,'cytoplasm',[0,0,0],[1.47,1.26,.89],'#a9d8ca',.10);
 ellipsoid(A,'nucleus',[.1,-.03,.0],[.52,.44,.44],'#8f75c6');ellipsoid(A,'food',[-.64,-.52,.42],[.36,.32,.31],'#dfa46a');ellipsoid(A,'food',[.7,.46,-.19],[.24,.23,.22],'#dfa46a');
 // A rounded seven-point star, kept as a single pickable surface.
 const star=new T.SphereGeometry(1,112,48);star.rotateX(Math.PI/2);
 const v=star.attributes.position;
 for(let i=0;i<v.count;i++){
  const x=v.getX(i),y=v.getY(i),z=v.getZ(i);
  const radius=.19+.26*Math.pow((1-Math.sin(7*Math.atan2(y,x)))/2,2)*(1-z*z);
  v.setXYZ(i,x*radius,y*radius,z*.155)
 }
 star.computeVertexNormals();A('cv',star,'#ffc748',{p:[.48,.62,.49]});
 [[-.8,.34,.4],[.9,-.38,.22],[-.37,.67,-.36]].forEach(p=>mitoDetail(A,'mito',p,.18));
 };
}
// Bacterium: generic encapsulated rod, separate cytoplasm/membrane/peptidoglycan.
{
 const M=MODS[3];M.note='Generic encapsulated, flagellated rod bacterium. Capsule, wall and membrane are deliberately separated and enlarged; not all bacteria possess these appendages.';
 Object.assign(M.P,{membrane:['Cell membrane','Selectively permeable phospholipid membrane inside the cell wall.',1],cytoplasm:['Cytoplasm','Fluid interior containing ribosomes, DNA and dissolved substances.',1]});
 M.b=A=>{
 A('capsule',cap(1.16,2.9),'#d6c698',{a:.16,r:Z});A('wall',cap(1.04,2.9),'#c49d6e',{a:.35,r:Z});A('membrane',cap(.94,2.85),'#68b6a2',{a:.28,r:Z});A('cytoplasm',cap(.84,2.75),'#b0dfc7',{a:.12,r:Z});
 const dna=[];for(let i=0;i<=100;i++){let t=i/100*Math.PI*2;dna.push([1.35*Math.cos(t),.39*Math.sin(t*3)+.15*Math.sin(t),.48*Math.sin(t*2)])}A('nucleoid',curveGeo(dna,.065,130,9),'#6e75c9');
 [[1.2,.33,.25],[-1.33,-.34,.26],[.15,.49,-.3]].forEach(p=>A('plasmid',tor(.22,.05),'#c45b9e',{p,r:[1,1,0]}));
 const rnd=rngDetail(29),rg=sph(.065);for(let i=0;i<85;i++){const v=new T.Vector3((rnd()-.5)*3.6,(rnd()-.5)*1.3,(rnd()-.5)*1.2);if(v.y*v.y+v.z*v.z<.55)A('ribo',rg,'#3e9780',{p:v.toArray()})}
 for(let j=0;j<4;j++){const pts=[];for(let i=0;i<50;i++){const t=i/49;pts.push([2.48+t*2.85,.2*j+.28*Math.sin(t*17+j),.32*Math.cos(t*15+j)*t])}beadTube(A,'flagellum',pts,'#dab650',.042)}
 const peg=curveGeo([[0,0,0],[.04,.26,0],[.075,.46,.04]],.017,12,5);for(let j=0;j<12;j++)for(let k=0;k<9;k++){let x=-.78+1.56*j/11,r=Math.sqrt(1-x*x),t=k/9*2*Math.PI;A.rad('pili',peg,'#b29878',new T.Vector3(x,r*Math.cos(t),r*Math.sin(t)),[2.55,1.16,1.16],.04)}
 };
}
// Enveloped virus: lipid envelope, capsid and multicomponent spike morphology.
{
 const M=MODS[4];M.note='Generalized enveloped RNA virus with an icosahedral capsid. Viral particle architectures vary; this schematic is not an influenza or coronavirus reconstruction.';
 M.b=A=>{
 ellipsoid(A,'envelope',[0,0,0],[1.95,1.95,1.95],'#dca4b7',.25);
 const bead=sph(.047);fib(480).forEach(v=>{A('envelope',bead,'#dca4b7',{p:v.clone().multiplyScalar(1.96).toArray(),a:.25})});
 const stem=cyl(.055,.43),tip=sph(.105);fib(66).forEach(v=>{A.rad('spike',stem,'#cc6276',v,[1.95,1.95,1.95],.20);const tangent=v.clone().cross(new T.Vector3(0,1,0)).normalize(),side=v.clone().cross(tangent);for(let k=0;k<3;k++){let t=k*2*Math.PI/3;A('spike',tip,'#cc6276',{p:v.clone().multiplyScalar(2.39).addScaledVector(tangent,.082*Math.cos(t)).addScaledVector(side,.082*Math.sin(t)).toArray(),s:[.83,.83,.83]})}});
 A('capsid',new T.IcosahedronGeometry(1.38,0),'#7faacf',{a:.48});
 const points=[];for(let i=0;i<104;i++){const t=i/103*7.6*Math.PI;points.push([.67*Math.cos(t)*(.75+.24*Math.cos(t*.7)),.62*Math.sin(t*.72),.65*Math.sin(t)*Math.cos(t*.42)])}A('rna',curveGeo(points,.073,130,8),'#efc364');
 };
}
// T4-like bacteriophage: elongated head, collar, ringed contractile sheath, core, baseplate and bent tail fibers.
{
 const M=MODS[5];M.note='T4-like tailed bacteriophage schematic. Long tail fibres, collar, central tube and baseplate are distinct; not all bacteriophages share this architecture.';
 Object.assign(M.P,{collar:['Collar','Connects the capsid neck to the tail assembly.'],tube:['Tail tube','Central channel through which the genome passes.'],pins:['Short tail pins','Small baseplate projections that aid attachment.']});
 M.b=A=>{
 A('capsid',new T.IcosahedronGeometry(1.12,0),'#7faacf',{p:[0,2.5,0],s:[1,1.42,1],a:.44});
 const dna=[];for(let i=0;i<100;i++){let t=i/99*10*Math.PI;dna.push([.55*Math.cos(t),2.5+.65*Math.cos(t*.48),.55*Math.sin(t)])}A('dna',curveGeo(dna,.078,125,8),'#e7bd5b');
 A('collar',cyl(.44,.18),'#8c9bb4',{p:[0,1.14,0]});A('tube',cyl(.14,2.05),'#e2c08e',{p:[0,.0,0]});
 A('sheath',cyl(.31,1.80),'#9583bd',{p:[0,.03,0],a:.67});for(let i=0;i<13;i++)A('sheath',tor(.31,.035),'#9583bd',{p:[0,-.77+i*.13,0],r:[Math.PI/2,0,0],a:.67});
 A('base',new T.CylinderGeometry(.56,.70,.20,6),'#8d9ba4',{p:[0,-.99,0]});
 for(let i=0;i<6;i++){const t=i*Math.PI/3,co=Math.cos(t),si=Math.sin(t);beadTube(A,'fibers',[[.44*co,-1.05,.44*si],[1.18*co,-1.31,1.18*si],[1.85*co,-2.05,1.85*si],[2.0*co,-2.00,2.0*si]],'#c46c91',.048);seg(A,'pins',[.4*co,-1.1,.4*si],[.65*co,-1.47,.65*si],.055,'#a88279')}
 };
}
for(let i=0;i<MODS.length;i++)MODS[i].category=i<4?'micro':'virus';
// Original schematic organ system models: separable structures complement the licensed heart.
MODS.push({n:'Respiratory system',category:'animal',type:'Respiratory anatomy · schematic',glyph:'◌',note:'Original schematic of thoracic airways, lung lobes and diaphragm. Relative shapes are simplified, not a diagnostic or dissection-grade scan.',P:{
 trachea:['Trachea','Conducts air toward the main bronchi.'],rings:['Tracheal cartilage rings','Help maintain an open airway.'],right:['Right lung','Three lobes contain branching airways and gas-exchange surfaces.',1],left:['Left lung','Two lobes accommodate the heart and contain gas-exchange surfaces.',1],bronchi:['Main bronchi','Conduct air into each lung.'],bronchioles:['Bronchioles','Smaller airways that lead toward the gas-exchange region.'],alveoli:['Alveoli','Tiny air sacs surrounded by capillaries; gas exchange occurs across the respiratory surface.'],diaphragm:['Diaphragm','Muscle that contracts and flattens during quiet inhalation.']},
 b(A){
 const makeLung=(id,sign)=>{
 const g=sph(1),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=(y+1)/2,w=.68+.38*Math.sin(Math.PI*t);p.setXYZ(i,x*w*1.2+sign*.10*(1-t),y*1.85,z*.86*w)}g.computeVertexNormals();A(id,g,'#d88a9b',{p:[sign*1.32,-.05,0],a:.41})};makeLung('right',-1);makeLung('left',1);
 beadTube(A,'trachea',[[0,3.2,0],[0,2.5,0],[0,1.65,0],[0,1.20,0]],'#b2c4d1',.24);for(let y=1.55;y<3.2;y+=.20)A('rings',tor(.25,.042),'#7b9fae',{p:[0,y,0],r:[Math.PI/2,0,0]});
 for(let sign of [-1,1]){beadTube(A,'bronchi',[[0,1.2,0],[sign*.62,.77,0],[sign*1.15,.25,0]],'#bdd0d7',.16);for(let j=0;j<6;j++){let t=j/6*2*Math.PI,x=sign*(1.1+.56*Math.cos(t)),y=-.33+.85*Math.sin(t),z=.44*Math.cos(t*2);beadTube(A,'bronchioles',[[sign*.85,.51,0],[sign*1.14,.09,.12],[x,y,z]],'#a9d6cc',.075);for(let k=0;k<5;k++){let a=k*2*Math.PI/5;ellipsoid(A,'alveoli',[x+.14*Math.cos(a),y+.14*Math.sin(a),z+.08],[.12,.12,.12],'#edbdc4')}}}
 const g=sph(1),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);p.setXYZ(i,x*2.75,(y*.17+.4*(1-x*x)),z*1.25)}g.computeVertexNormals();A('diaphragm',g,'#c47579',{p:[0,-2.12,0]});
 }});
MODS.push({n:'Digestive system',category:'animal',type:'Digestive anatomy · schematic',glyph:'◇',note:'Original simplified organ arrangement, anterior view; intestinal coils, stomach and accessory organs are educational abstractions.',
 P:{esophagus:['Oesophagus','Muscular tube transporting swallowed food by peristalsis.'],stomach:['Stomach','Churns food and mixes it with gastric secretions.'],liver:['Liver','Produces bile and processes absorbed nutrients.'],gallbladder:['Gallbladder','Stores and concentrates bile.'],pancreas:['Pancreas','Produces digestive enzymes and bicarbonate.'],small:['Small intestine','Site of most enzymatic digestion and nutrient absorption.'],large:['Large intestine','Absorbs water and electrolytes and forms feces.'],rectum:['Rectum','Stores feces before elimination.']},
 b(A){beadTube(A,'esophagus',[[0,3.05,.0],[0,2.25,0],[.38,1.62,0]],'#d3a192',.17);
 const m=ellipsoid(A,'stomach',[.72,1.16,.03],[.84,.91,.55],'#d7a189');m.rotation.z=-.30;
 ellipsoid(A,'liver',[-.83,1.53,.47],[1.33,.57,.72],'#ac745b');ellipsoid(A,'gallbladder',[-.42,1.0,.62],[.23,.41,.20],'#8faa65');ellipsoid(A,'pancreas',[.46,.48,-.40],[.92,.23,.30],'#e0bd73');
 const pts=[[1.06,.45,0],[1.05,.12,.13],[.6,-.18,.25]];for(let i=0;i<110;i++){const t=i/109;pts.push([.72*Math.sin(t*10*Math.PI),-.17-t*1.78,.22*Math.cos(t*10*Math.PI)])}beadTube(A,'small',pts,'#e3ac93',.16);
 beadTube(A,'large',[[-1.24,-2.06,.15],[-1.38,-1.20,.1],[-1.39,-.22,.1],[-1.27,.14,.1],[0,.28,.15],[1.22,.1,.1],[1.38,-.35,.1],[1.34,-1.85,.1],[.78,-2.15,.15],[.28,-2.24,.15]],'#a7798b',.27,70);
 beadTube(A,'rectum',[[.28,-2.24,.15],[.16,-2.47,.1],[.10,-2.97,.10]],'#a7798b',.18);
 }});
