// Cutaway teaching geometry: compare a muscular artery, a representative vein,
// and a continuous capillary. Not to scale. Based on OpenStax A&P 2e §20.1.
const vessel=MODS.find(m=>m.n==='Artery, vein & capillary');
Object.assign(vessel.P,{
 elastic:['Internal elastic lamina','Elastic sheet between the arterial intima and media, especially conspicuous in muscular arteries.'],
 arteryCells:['Arterial erythrocytes','Red blood cells transport oxygen using hemoglobin; they are shown enlarged.'],
 veinCells:['Venous erythrocytes','Red blood cells still contain hemoglobin and are red even when oxygen-poor. Blue is a teaching convention.'],
 capCells:['Capillary erythrocytes','Red blood cells pass through many capillaries in single file and may deform.'],
 capNuclei:['Endothelial nuclei','Nuclei of the flattened endothelial cells that form the capillary wall.'],
 basal:['Capillary basal lamina','Thin extracellular support beneath the endothelial lining.']
});
vessel.note='Longitudinal cutaway of a muscular artery, a representative valve-bearing vein, and a continuous capillary. Compare wall thickness, lumen size, and valve leaflets. The blood cells are enlarged and blue vessel walls are a teaching convention. Original schematic geometry; not to scale. Reference: OpenStax Anatomy & Physiology 2e §20.1.';
function vesselRBC(){
 const pts=[[0,-.026],[.055,-.028],[.12,-.055],[.16,-.05],[.18,-.025],[.18,.025],[.16,.05],[.12,.055],[.055,.028],[0,.026]];
 return new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),24)
}
vessel.b=A=>{
 // Full-length layered annular sectors. The open anterior quadrant exposes the wall strata.
 function ring(id,x,ro,ri,h,color,start=.77*Math.PI,end=2.23*Math.PI){
  const shape=new T.Shape(),n=52;
  for(let i=0;i<=n;i++){let t=start+(end-start)*i/n,xx=ro*Math.cos(t),yy=ro*Math.sin(t);i?shape.lineTo(xx,yy):shape.moveTo(xx,yy)}
  for(let i=n;i>=0;i--){let t=start+(end-start)*i/n;shape.lineTo(ri*Math.cos(t),ri*Math.sin(t))}shape.closePath();
  const g=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false});g.translate(0,0,-h/2);g.rotateX(Math.PI/2);
  A(id,g,color,{p:[x,0,0]})
 }
 const a=-2.05,v=.6,c=2.65;
 ring('arteryOuter',a,1.02,.88,3.75,'#d7b09a');ring('arteryMedia',a,.88,.54,3.75,'#bd5865');ring('elastic',a,.54,.51,3.75,'#e7c577');ring('arteryIntima',a,.51,.46,3.75,'#f1d6bd');
 ring('veinOuter',v,1.13,.98,3.75,'#9eb4cd');ring('veinMedia',v,.98,.88,3.75,'#6d8aad');ring('veinIntima',v,.88,.82,3.75,'#d3e3df');
 ring('basal',c,.295,.265,3.75,'#d8c2a3');ring('capWall',c,.265,.207,3.75,'#e1a4ac');
 A('arteryLumen',cyl(.45,3.65),'#bd4053',{p:[a,0,0],a:.12});A('veinLumen',cyl(.81,3.65),'#a54156',{p:[v,0,0],a:.1});A('capLumen',cyl(.20,3.65),'#ad3e51',{p:[c,0,0],a:.12});
 // Fine circumferential fiber bands on the exposed cut surface, grouped with the media.
 for(let j=0;j<14;j++){let y=-1.7+j*.255;for(let sign of [-1,1]){
  const theta=sign===1?.77*Math.PI:2.23*Math.PI,pts=[[a+.56*Math.cos(theta),y,.56*Math.sin(theta)],[a+.71*Math.cos(theta),y+.025,.71*Math.sin(theta)],[a+.86*Math.cos(theta),y,.86*Math.sin(theta)]];
  A('arteryMedia',curveGeo(pts,.015,5,5),'#bd5865');
 }}
 // Two thin opposing pocket-shaped venous valve leaflets.
 for(let sign of [-1,1]){
  const vertices=[],indices=[],N=15;
  for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){
   const theta=-Math.PI/2+i*Math.PI/N,t=j/N,xWall=sign*.80*Math.cos(theta),zWall=.80*Math.sin(theta);
   vertices.push(v+xWall*(1-t*.80),-.45+t*.70+.25*Math.sin(i/N*Math.PI)*Math.sin(t*Math.PI),zWall*(1-t*.12));
  }
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const b=i*(N+1)+j;indices.push(b,b+1,b+N+1,b+1,b+N+2,b+N+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();A('valve',g,'#e7d9b9')
 }
 const geo=vesselRBC();
 for(let i=0;i<8;i++){let y=-1.55+i*.43;A('arteryCells',geo,'#c63748',{p:[a+.12*Math.sin(i*2),y,.08*Math.cos(i*2)],r:[i*.43,0,i*.22],s:[.9,.9,.9]});A('veinCells',geo,'#a52b40',{p:[v+.37*Math.sin(i*2.3),y,.2*Math.cos(i)],r:[i*.31,0,i*.48],s:[1.12,1.12,1.12]});A('capCells',geo,'#b33143',{p:[c,y,0],r:[.1*Math.sin(i),0,0]})}
 for(let i=0;i<9;i++){let theta=i%2?.84*Math.PI:2.12*Math.PI;ellipsoid(A,'capNuclei',[c+.248*Math.cos(theta),-1.65+i*.4,.248*Math.sin(theta)],[.052,.12,.04],'#955b91')}
};
microModel('Capillary bed · microcirculation','Circulatory system · vessel network',{
 arteriole:['Arteriole','Small artery carrying blood into a capillary network; smooth muscle varies resistance.'],
 capillaries:['Capillary network','Thin-walled vessels connecting arterioles with venules; exchange occurs with surrounding tissues.'],
 venule:['Venule','Collects blood leaving the capillary bed.'],
 cells:['Tissue cells','Cells receive oxygen and nutrients and release metabolic waste into their surroundings.'],
 rbc:['Erythrocytes','Red blood cells carry oxygen through the microcirculation.']
},A=>{
 const left=[-2.8,0,0],right=[2.8,0,0],geo=vesselRBC();
 A('arteriole',curveGeo([[-3.15,0,0],left,[-2.15,0,0]],.18,20,12),'#bf4658');
 A('venule',curveGeo([[2.15,0,0],right,[3.15,0,0]],.22,20,12),'#527bb6');
 for(let j=0;j<5;j++){const y=(j-2)*.72,z=j%2?.25:-.25,pts=[[-2.15,0,0],[-1.55,y,z],[-.7,y+.12,z], [.3,y-.16,z],[1.5,y,z],[2.15,0,0]];A('capillaries',curveGeo(pts,.065,40,10),'#a35e80');for(let k=0;k<3;k++)A('rbc',geo,'#bb4559',{p:[-.9+k*.8,y+.09*Math.sin(k),z],s:[.31,.31,.31],r:[0,0,Math.PI/2]})}
 for(let j=0;j<4;j++)for(let k=0;k<5;k++)ellipsoid(A,'cells',[-1.7+k*.85,(j-1.5)*.72,-.78],[.26,.22,.19],'#d6bca0',.68);
},'Connected representative microcirculatory bed. Red and blue indicate vessel roles, not the literal color of blood.');
