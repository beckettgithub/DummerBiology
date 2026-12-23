// Original selectable teaching geometry. References are linked in each model;
 // not to scale; no external assets are downloaded during study.
(()=>{
const cellText='https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells',plantText='https://openstax.org/books/biology-2e/pages/30-1-the-plant-body';
const S=(r=1)=>new T.SphereGeometry(r,24,16),B=(x,y,z)=>new T.BoxGeometry(x,y,z),Y=(r,h,open=false)=>new T.CylinderGeometry(r,r,h,24,1,open),ring=(r,t)=>new T.TorusGeometry(r,t,9,40);
const P=(name,description,outer=0)=>[name,description,outer];
const path=(pts,r=.06)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),Math.max(12,pts.length*5),r,8,false);
const bead=(A,id,col,x,y,z,sx,sy,sz)=>A(id,S(),col,{p:[x,y,z],s:[sx,sy,sz]});
function outline(A,id,col,w,h,z,depth,r=.11){
 const points=[[-w/2,-h/2,z],[w/2,-h/2,z],[w/2,h/2,z],[-w/2,h/2,z],[-w/2,-h/2,z]];
 for(let i=0;i<4;i++){const a=points[i],b=points[i+1];A(id,path([a,b],r),col);A(id,path([[a[0],a[1],z-depth],[b[0],b[1],z-depth]],r),col);A(id,path([[a[0],a[1],z-depth],[a[0],a[1],z]],r),col)}
}
function sieveGeometry(){const shape=new T.Shape();shape.absarc(0,0,.18,0,2*Math.PI,false);for(let i=0;i<5;i++){let a=i*Math.PI*2/5,h=new T.Path();h.absarc(.105*Math.cos(a),.105*Math.sin(a),.032,0,2*Math.PI,true);shape.holes.push(h)}return new T.ExtrudeGeometry(shape,{depth:.035,bevelEnabled:false,curveSegments:12})}
function mito(A,x,y,z,angle=0){
 const c=Math.cos(angle),s=Math.sin(angle),pt=(u,v,w)=>[x+u*c-v*s,y+u*s+v*c,z+w];
 A('mito',S(),'#4d90c8',{p:[x,y,z],s:[.44,.24,.19],r:[0,0,angle]});
 for(let i=-2;i<=2;i++)A('mito',path([pt(i*.12,-.10,.15),pt(i*.12+.055,0,.205),pt(i*.12,.10,.15)],.028),'#d2e9f8');
}
function chloroplast(A,x,y,z){
 bead(A,'chloro','#418d45',x,y,z,.44,.26,.18);
 for(let j=-1;j<=1;j++)for(let i=0;i<3;i++)A('chloro',new T.CylinderGeometry(.1,.1,.025,16),'#b3d979',{p:[x+j*.17,y-.07+i*.06,z+.14],r:[Math.PI/2,0,0]})
}
function organelles(A,plant){
 const nx=plant?-.83:0,ny=.45;
 bead(A,'nucleus','#b887db',nx,ny,.42,.68,.62,.32);
 bead(A,'nucleolus','#663c95',nx+.13,ny+.12,.73,.22,.22,.15);
 const folds=(id,x,y,color,rough)=>{for(let i=0;i<3;i++){
  const pts=Array.from({length:13},(_,j)=>[x+j*.065,y+i*.17+.095*Math.sin(j*.8),.40+i*.025]);
  A(id,path(pts,.066),color);
  if(rough)for(let j=0;j<pts.length;j+=2)bead(A,'ribosome','#8c4936',pts[j][0],pts[j][1]-.018,pts[j][2]+.076,.045,.045,.045)
 }};
 folds('rough',nx-.95,ny-.8,'#bf7d40',true);folds('smooth',nx+.44,ny+.35,'#77ad85',false);
 for(let i=0;i<4;i++){let pts=Array.from({length:15},(_,j)=>[.22+j*.057, -1.12+i*.15+.13*Math.cos((j-7)/6),.47]);if(!plant)pts=pts.map(([x,y,z])=>[x+.3,y+.2,z]);A('golgi',path(pts,.069),'#e6a842')}
 mito(A,-1.27,plant?-1.03:.78,.44,-.7);mito(A,1.35,plant?-.95:.74,.45,.65);
 for(let i=0;i<12;i++){const a=i*2.4;bead(A,'ribosome','#965035',Math.cos(a)*1.5,Math.sin(a)*1.35,.36,.045,.045,.045)}
 if(plant){
  bead(A,'vacuole','#7bc9da',.85,.16,.25,.65,.70,.20);
  chloroplast(A,-1.32,1.05,.45);chloroplast(A,1.32,1.03,.45);chloroplast(A,-1.35,-.48,.42);
 }else{
  bead(A,'lysosome','#d95d67',-.95,-.83,.36,.24,.24,.20);bead(A,'vesicle','#e6b86b',1.28,-.47,.38,.16,.16,.14);
  for(let i=0;i<2;i++)A('centriole',Y(.12,.44,true),'#cd6e57',{p:[.92+i*.19,1.25,.39],r:i?[0,0,Math.PI/2]:[0,0,.18]})
 }
}
const common={membrane:P('Cell membrane','Controls movement of substances into and out of the cell.',1),cytoplasm:P('Cytoplasm','Fluid-rich material containing the organelles and site of many metabolic reactions.',1),nucleus:P('Nucleus','Contains most of the genetic information; transcription occurs here.'),nucleolus:P('Nucleolus','Produces ribosomal RNA and assembles ribosome subunits.'),rough:P('Rough endoplasmic reticulum','Ribosome-covered membranes that synthesize and process proteins.'),smooth:P('Smooth endoplasmic reticulum','Synthesizes lipids and helps regulate calcium and detoxification.'),golgi:P('Golgi apparatus','Modifies, sorts and packages proteins and lipids.'),mito:P('Mitochondria','Produce most ATP through aerobic cellular respiration.'),ribosome:P('Ribosomes','Translate messenger RNA into proteins.')};
const cellNote='Original open cutaway study model; organelles are enlarged for identification. Reference: OpenStax Biology 2e, section 4.3.';
MODS.push({n:'Animal cell',category:'cell',unit:'bio',type:'Eukaryotic cell · cutaway',glyph:'◉',note:cellNote,studySource:cellText,creatorSource:['Animal cell by Lauri Purhonen (CC BY)','https://sketchfab.com/3d-models/animal-cell-downloadable-ddc40bb0900544959f02d3ff83c32615'],P:{...common,lysosome:P('Lysosome','Acidic organelle containing digestive enzymes.'),vesicle:P('Transport vesicle','Membrane-bound compartment that moves materials.'),centriole:P('Centrioles','Microtubule structures in the centrosome of many animal cells.')},b(A){
 A('cytoplasm',new T.SphereGeometry(2.04,40,24,0,2*Math.PI,Math.PI/2,Math.PI/2),'#e6d5ac',{r:[Math.PI/2,0,0],s:[1,.40,1],a:.65});
 A('cytoplasm',new T.CircleGeometry(2.01,40),'#e6d5ac',{p:[0,0,-.16],a:.8});A('membrane',ring(2.05,.10),'#70b9ad');A('membrane',new T.SphereGeometry(2.12,40,20,0,Math.PI*2,Math.PI/2,Math.PI/2),'#70b9ad',{r:[Math.PI/2,0,0],s:[1,.40,1],a:.2});
 organelles(A,false)
}});
MODS.push({n:'Plant cell',category:'plant',unit:'pla',type:'Eukaryotic cell · cutaway',glyph:'▧',note:cellNote,studySource:cellText,creatorSource:['Plant Cell by Oliver (CC BY)','https://sketchfab.com/3d-models/plant-cell-biology-0640c7a14f41400fbdac382c7de1d776'],P:{wall:P('Cell wall','Cellulose-rich rigid layer supporting and protecting the cell.',1),...common,vacuole:P('Central vacuole','Stores water and solutes; contributes to turgor pressure.'),chloro:P('Chloroplasts','Carry out photosynthesis; photosystems are in thylakoid membranes.')},b(A){
 A('wall',B(4.32,3.7,.15),'#3c865c',{p:[0,0,-.46]}); outline(A,'wall','#3c865c',4.2,3.58,.19,.60,.12);
 A('cytoplasm',B(3.89,3.32,.24),'#e5d3a0',{p:[0,0,-.25]});outline(A,'membrane','#a6ce75',3.94,3.31,.09,.22,.07);
 organelles(A,true)
}});
MODS.push({n:'Xylem and phloem · vascular bundle',category:'plant',unit:'pla',type:'Dicot stem · transport tissues',glyph:'⇅',note:'Longitudinal schematic of a dicot vascular bundle. Xylem lies toward the stem centre; phloem toward the exterior. Cells and wall patterns are enlarged.',studySource:plantText,creatorSource:['3D Digital Herbarium · pine xylem and phloem microscopy','https://3dherbarium.net/'],P:{xylem:P('Xylem','Conducts water and minerals through lignified conducting cells.'),phloem:P('Phloem','Translocates sugars from sources to sinks through living sieve tubes.'),plate:P('Sieve plates','Perforated end walls between sieve-tube elements.'),companion:P('Companion cells','Living cells supporting sieve-tube function.'),cambium:P('Vascular cambium','Meristem producing secondary xylem inward and secondary phloem outward.'),parenchyma:P('Ground tissue','Surrounding living cells provide storage and support.')},b(A){
 for(let x of [-1.35,-.8]){A('xylem',Y(.23,3.7,true),'#3e8bbb',{p:[x,0,.24],a:.62});for(let i=0;i<10;i++)A('xylem',ring(.245,.036),'#276589',{p:[x,-1.65+i*.36,.24],r:[Math.PI/2,0,0]})}
 for(let x of [.75,1.23]){for(let i=0;i<4;i++){A('phloem',Y(.19,.91,true),'#d29c4d',{p:[x,-1.4+i*.93,.25],a:.75});A('plate',sieveGeometry(),'#925f25',{p:[x,-.95+i*.93,.25],r:[-Math.PI/2,0,0]});}}
 for(let i=0;i<5;i++)bead(A,'companion','#bf6d6d',1.65,-1.55+i*.77,.25,.145,.35,.16)
 for(let i=0;i<8;i++)A('cambium',B(.28,.43,.48),'#70a961',{p:[0,-1.65+i*.47,-.02]});
 for(let i=0;i<8;i++)for(let x of [-1.85,1.95])bead(A,'parenchyma','#a6c090',x,-1.65+i*.47,-.25,.21,.22,.22)
}});
MODS.push({n:'Leaf cross-section',category:'plant',unit:'pla',type:'Leaf · internal anatomy',glyph:'♧',note:'A typical dicot leaf section; upper surface at top. Cells and gaps are exaggerated.',studySource:'https://openstax.org/books/biology-2e/pages/30-4-leaves',P:{cuticle:P('Waxy cuticle','Water-resistant covering that limits evaporation.'),upper:P('Upper epidermis','Protective outer tissue.'),palisade:P('Palisade mesophyll','Closely packed photosynthetic cells rich in chloroplasts.'),spongy:P('Spongy mesophyll','Loosely packed cells with air spaces for gas exchange.'),lower:P('Lower epidermis','Protective tissue containing stomata.'),guard:P('Guard cells','Regulate the opening of the stoma.'),stoma:P('Stoma','Pore through which gases and water vapour pass.'),xylem:P('Xylem','Supplies water and dissolved minerals.'),phloem:P('Phloem','Transports sugars produced by photosynthesis.')},b(A){
 A('cuticle',B(4.4,.11,1.45),'#76ba88',{p:[0,1.54,0],a:.65});
 for(let x=-2.0;x<2.1;x+=.4){A('upper',B(.38,.29,1.42),'#70a456',{p:[x,1.32,0]});if(Math.abs(x)>.18)A('lower',B(.38,.23,1.42),'#70a456',{p:[x,-1.2,0]});
 for(let z of [-.43,.05,.5])bead(A,'palisade','#67ad42',x,.72,z,.18,.44,.22)}
 for(let i=0;i<27;i++){let x=-1.95+(i%9)*.48,y=-.23-Math.floor(i/9)*.31,z=Math.sin(i*2.3)*.43;if(Math.abs(x)<.65&&y>-.75)continue;bead(A,'spongy','#a4c977',x,y,z,.24,.15,.23)}
 for(let i=0;i<3;i++){A('xylem',Y(.14,1.4,true),'#4b9bc7',{p:[-.28+i*.28,-.20,0],r:[Math.PI/2,0,0]});A('phloem',Y(.13,1.4,true),'#d7a45a',{p:[-.28+i*.28,-.51,0],r:[Math.PI/2,0,0]})}
 for(let x of [-.23,.23])bead(A,'guard','#338a47',x,-1.25,.43,.18,.14,.40);bead(A,'stoma','#253f43',0,-1.26,.43,.085,.045,.32)
}});
MODS.push({n:'Root cross-section · dicot',category:'plant',unit:'pla',type:'Root · vascular cylinder',glyph:'◈',note:'Simplified transverse section of a young dicot root, with the vascular cylinder in the centre.',studySource:'https://openstax.org/books/biology-2e/pages/30-3-roots',P:{epidermis:P('Root epidermis','Outer layer; root hairs increase surface area for absorption.'),hair:P('Root hairs','Extensions of epidermal cells that absorb water and minerals.'),cortex:P('Cortex','Ground tissue that helps store and move water and nutrients inward.'),endo:P('Endodermis','Regulates movement into the vascular cylinder.'),xylem:P('Xylem','Central, star-shaped conducting tissue in this dicot example.'),phloem:P('Phloem','Conducts sugars between the arms of the xylem.')},b(A){
 for(let i=0;i<28;i++){let a=i*2*Math.PI/28;bead(A,'epidermis','#8aa569',1.81*Math.cos(a),1.81*Math.sin(a),0,.23,.23,.36);if(i%3===0)A('hair',path([[1.96*Math.cos(a),1.96*Math.sin(a),0],[2.46*Math.cos(a),2.46*Math.sin(a),.1]],.055),'#b8ca82')}
 for(let j=0;j<2;j++)for(let i=0;i<18;i++){let a=i*2*Math.PI/18+j*.18,r=1.12+j*.36;bead(A,'cortex','#c5b87d',r*Math.cos(a),r*Math.sin(a),0,.21,.22,.29)}
 for(let i=0;i<16;i++){let a=i*2*Math.PI/16;bead(A,'endo','#bd8a51',.8*Math.cos(a),.8*Math.sin(a),0,.145,.145,.32)}
 for(let a of [0,Math.PI/2,Math.PI,Math.PI*1.5])for(let r of [.13,.40,.62])bead(A,'xylem','#468fb7',r*Math.cos(a),r*Math.sin(a),.08,.16,.16,.33)
 for(let i=0;i<4;i++){let a=(i+.5)*Math.PI/2;bead(A,'phloem','#e0a45d',.49*Math.cos(a),.49*Math.sin(a),.08,.16,.16,.30)}
}});
MODS.push({n:'Flower · angiosperm',category:'plant',unit:'pla',type:'Flower · reproductive anatomy',glyph:'✿',note:'Simplified bisexual flower with ovary cut away to reveal ovules; relative size and number vary by species.',studySource:'https://openstax.org/books/biology-2e/pages/32-1-reproductive-development-and-structure',P:{petal:P('Petals','Often attract animal pollinators.'),sepal:P('Sepals','Protect the developing flower bud.'),anther:P('Anther','Produces pollen grains.'),filament:P('Filament','Supports the anther.'),stigma:P('Stigma','Receives pollen.'),style:P('Style','Connects the stigma to the ovary; pollen tubes grow through it.'),ovary:P('Ovary','Contains the ovules; may develop into fruit after fertilization.'),ovule:P('Ovules','Contain the female gametophyte; fertilized ovules develop into seeds.'),stem:P('Flower stalk','Supports the flower.')},b(A){
 A('stem',Y(.13,1.25),'#699c55',{p:[0,-1.66,0]});
 for(let i=0;i<5;i++){const a=i*2*Math.PI/5;A('sepal',S(),'#629c54',{p:[.61*Math.cos(a),-.9,.61*Math.sin(a)],s:[.25,.14,.76],r:[0,Math.PI/2-a,Math.PI/7]});A('petal',S(),'#d78da9',{p:[1.02*Math.cos(a),-.12,1.02*Math.sin(a)],s:[.54,.21,1.02],r:[0,Math.PI/2-a,Math.PI/8]})}
 for(let i=0;i<6;i++){const a=i*Math.PI/3,x=.72*Math.cos(a),z=.72*Math.sin(a);A('filament',path([[x*.45,-.72,z*.45],[x,.8,z]],.053),'#d6c776');bead(A,'anther','#e6a743',x,.87,z,.17,.26,.13)}
 A('ovary',new T.SphereGeometry(.48,28,20,0,Math.PI*1.5),'#7ea761',{p:[0,-.59,0],s:[1,1.05,1],a:.65});
 for(let i=0;i<4;i++)bead(A,'ovule','#e1da8d',.15*Math.cos(i*1.6),-.5,.15*Math.sin(i*1.6),.085,.12,.08);
 A('style',Y(.093,1.48),'#8bbe69',{p:[0,.35,0]});bead(A,'stigma','#cfad65',0,1.15,0,.24,.15,.24)
}});
})();
