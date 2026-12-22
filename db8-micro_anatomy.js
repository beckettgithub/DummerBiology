// Original, selectively enlarged teaching models. Sources: OpenStax A&P 2e
// chapters 20, 22, 23 and 25. Colors, distances and counts are schematic.
function microModel(n,type,P,b,note){MODS.push({n,type,category:'animal',glyph:'◉',P,b,d:10,ty:0,note:note+' Original teaching geometry; not to scale.'})}
function taperedTube(A,id,points,r,color){return A(id,curveGeo(points,r,60,12),color)}
microModel('Nephron','Urinary system · microanatomy',{
 aff:['Afferent arteriole','Delivers blood to the glomerulus.'],glom:['Glomerulus','Capillary tuft where water and small solutes filter from blood.'],eff:['Efferent arteriole','Carries blood away from the glomerulus.'],capsule:["Bowman’s capsule",'Collects glomerular filtrate.',1],pct:['Proximal convoluted tubule','Reabsorbs most filtered water and solutes.'],desc:['Descending limb','Water leaves the filtrate across much of this limb.'],asc:['Ascending limb','Reabsorbs salts; relatively impermeable to water.'],dct:['Distal convoluted tubule','Adjusts electrolyte and acid–base balance.'],collect:['Collecting duct','Regulates final water reabsorption under hormonal control.'],vasa:['Peritubular capillaries and vasa recta','Exchange water and solutes with tubular fluid.']
},A=>{
 A('capsule',new T.SphereGeometry(.68,48,24,0,Math.PI*2,0,Math.PI*.83),'#e5b783',{p:[-1.7,1.7,0],r:[0,0,Math.PI*.55],a:.35});
 const g=[];for(let i=0;i<100;i++){let t=i/99*Math.PI*8;g.push([-1.7+.42*Math.cos(t),1.7+.4*Math.sin(t)*Math.cos(t*.3),.39*Math.sin(t*.77)])}taperedTube(A,'glom',g,.074,'#bd425a');
 taperedTube(A,'aff',[[-3,2.2,0],[-2.45,2.18,0],g[0]],.14,'#c94e63');taperedTube(A,'eff',[g.at(-1),[-2.05,1.1,.3],[-2.65,.7,.35]],.11,'#bc566b');
 const p=[];for(let i=0;i<55;i++){let t=i/54;p.push([-1.12+t*1.4,1.7+.24*Math.sin(t*8*Math.PI),.25*Math.cos(t*8*Math.PI)])}taperedTube(A,'pct',p,.13,'#e0a754');
 taperedTube(A,'desc',[p.at(-1),[.35,.5,0],[.35,-1.1,0],[.45,-2,0],[.73,-2.2,0]],.112,'#e9c674');
 taperedTube(A,'asc',[[.73,-2.2,0],[1.02,-1.97,0],[1.05,-.9,0],[1.05,.8,0],[.85,1.35,0]],.13,'#82aecd');
 const d=[];for(let i=0;i<55;i++){let t=i/54;d.push([.85+t*1.65,1.35+.24*Math.sin(t*7*Math.PI),.22*Math.cos(t*7*Math.PI)])}taperedTube(A,'dct',d,.12,'#b5c990');
 taperedTube(A,'collect',[[2.55,2.45,0],[2.55,1.2,0],[2.55,-1.3,0],[2.55,-2.45,0]],.19,'#caa779');
 for(let j=0;j<5;j++){const x=-.2+j*.28;taperedTube(A,'vasa',[[x,1,-.56],[x,-1.25,-.56],[x+.17,-2.28,-.56],[x+.29,-1.2,-.56],[x+.29,1,-.56]],.045,j%2?'#547cb5':'#c65a79')}
 for(let j=0;j<4;j++)taperedTube(A,'vasa',[[-2.6,.7,0],[-1.8,j*.22+.35,-.45],[-.5,j*.22+.4,-.45],[.4,j*.22+.3,-.5]],.055,'#c65a79')
},'Filtration and tubular transport overview.');
microModel('Alveolar cluster','Respiratory system · microanatomy',{
 bronchiole:['Respiratory bronchiole','Conducts air into respiratory passages with alveoli.'],duct:['Alveolar duct','Passage bordered by alveolar openings.'],sacs:['Alveoli','Air spaces with thin walls for gas exchange.',1],cap:['Pulmonary capillaries','Exchange oxygen and carbon dioxide with alveolar air.'],arteriole:['Pulmonary arteriole','Brings oxygen-poor blood toward the capillaries.'],venule:['Pulmonary venule','Collects oxygen-rich blood from the capillaries.'],type1:['Type I alveolar cells','Thin squamous epithelial cells forming much of the gas-exchange surface.'],type2:['Type II alveolar cells','Secrete surfactant, which lowers surface tension.']
},A=>{
 taperedTube(A,'bronchiole',[[-2.6,2.4,0],[-1.7,1.4,0],[-.65,.85,0]],.3,'#dcb798');taperedTube(A,'duct',[[-.7,.85,0],[0,.42,0],[.95,.1,0],[1.5,-.35,0]],.21,'#eac1a6');
 const ps=[[.1,1.26,0],[.92,.85,.6],[.1,-.35,.67],[1.05,-.83,0],[1.75,.13,-.5],[2,-.9,.45],[.7,-.25,-.65]];
 ps.forEach((p,i)=>{ellipsoid(A,'sacs',p,[.64,.61,.59],'#eeb2aa',.44);for(let j=0;j<4;j++){let a=j*Math.PI/2;let points=[];for(let k=0;k<=30;k++){let t=k/30*Math.PI*2;points.push([p[0]+.66*Math.cos(t),p[1]+.64*Math.sin(t)*Math.cos(a),p[2]+.64*Math.sin(t)*Math.sin(a)])}taperedTube(A,'cap',points,.037,'#a65b8c')}});
 taperedTube(A,'arteriole',[[-2.5,-1.4,-.4],[-1.5,-.95,-.5],[-.6,-.4,-.3],[.4,-.6,-.6]],.15,'#537cbd');taperedTube(A,'venule',[[.6,-1.3,.4],[1.48,-1.7,.4],[2.75,-1.85,.25]],.17,'#c54f63');
 for(let j=0;j<5;j++)ellipsoid(A,'type1',[.1+j*.15,1.72-j*.045,.14],[.12,.04,.11],'#f5dfc2');ellipsoid(A,'type2',[.04,1.36,.59],[.13,.13,.08],'#e3ab48');
},'Representative cluster with enlarged epithelial cell examples.');
microModel('Intestinal villus','Digestive system · microanatomy',{
 epithelium:['Simple columnar epithelium','Barrier and absorptive surface of the villus.',1],brush:['Microvilli','Brush border increases absorptive surface area.'],goblet:['Goblet cells','Produce mucus.'],capillary:['Blood capillaries','Receive absorbed monosaccharides and amino acids.'],lacteal:['Lacteal','Lymphatic capillary receiving many absorbed lipids.'],arteriole:['Arteriole','Supplies the capillary network.'],venule:['Venule','Drains the capillary network.'],core:['Lamina propria','Connective tissue supporting the villus.',1]
},A=>{
 const points=[new T.Vector2(.85,-2.2),new T.Vector2(.8,-1.8),new T.Vector2(.73,-.8),new T.Vector2(.63,.4),new T.Vector2(.49,1.5),new T.Vector2(.3,2.1),new T.Vector2(0,2.35)];
 A('epithelium',new T.LatheGeometry(points,64),'#e7b696',{a:.38});ellipsoid(A,'core',[0,-.15,0],[.5,2.05,.49],'#f3d2b5',.18);
 for(let i=0;i<13;i++){let y=-1.95+i*.31,r=.82-(y+2)*.11;for(let j=0;j<22;j++){let t=j/22*Math.PI*2;const pos=[r*Math.cos(t),y,r*Math.sin(t)];let v=new T.Vector3(Math.cos(t),.09,Math.sin(t));A.rad('brush',cyl(.028,.16),'#f4d6a0',v,[r,r*0,r],.06,{p:pos}).position.copy(new T.Vector3(...pos).addScaledVector(v,.06));if((i*7+j*5)%29===0)ellipsoid(A,'goblet',pos,[.105,.16,.10],'#87bfc3')}}
 taperedTube(A,'lacteal',[[0,-2.25,0],[0,-.5,0],[0,1.45,0]],.15,'#78b99e');ellipsoid(A,'lacteal',[0,1.45,0],[.15,.2,.15],'#78b99e');
 taperedTube(A,'arteriole',[[-.26,-2.22,0],[-.26,-1,0],[-.29,.65,0],[-.18,1.68,0]],.09,'#c84e63');taperedTube(A,'venule',[[.28,-2.22,0],[.28,-1,0],[.3,.65,0],[.18,1.68,0]],.1,'#507db9');
 for(let j=0;j<8;j++){let y=-1.8+j*.44;let r=.48-j*.038;let p=[];for(let k=0;k<=28;k++){let a=k/28*2*Math.PI;p.push([Math.cos(a)*r,y+.065*Math.sin(a*2),Math.sin(a)*r])}taperedTube(A,'capillary',p,.045,'#b76080')}
},'Cutaway-style conceptual model of nutrient absorption.');
microModel('Artery, vein & capillary','Circulatory system · vessel walls',{
 arteryOuter:['Artery tunica externa','Outer connective tissue.'],arteryMedia:['Artery tunica media','Relatively thick smooth muscle and elastic tissue.'],arteryIntima:['Artery tunica intima','Inner endothelial lining and supporting layers.'],arteryLumen:['Arterial lumen','Space through which blood flows.'],veinOuter:['Vein tunica externa','Outer supporting connective tissue.'],veinMedia:['Vein tunica media','Typically thinner muscular layer than an equivalent artery.'],veinIntima:['Vein tunica intima','Innermost endothelial layer.'],veinLumen:['Venous lumen','Space through which venous blood flows.'],valve:['Venous valve','Leaflets help limit reverse flow in many veins.'],capWall:['Capillary endothelium','Single endothelial layer enables exchange.'],capLumen:['Capillary lumen','Narrow space for blood cells.']
},A=>{
 function ring(id,x,ro,ri,h,color){let shape=new T.Shape();shape.absarc(0,0,ro,0,Math.PI*2,false);let hole=new T.Path();hole.absarc(0,0,ri,0,Math.PI*2,true);shape.holes.push(hole);let g=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false,curveSegments:48});g.translate(0,0,-h/2);g.rotateX(Math.PI/2);A(id,g,color,{p:[x,0,0]})}
 ring('arteryOuter',-2,1.05,.9,3,'#d7ab99');ring('arteryMedia',-2,.9,.55,3,'#bf6874');ring('arteryIntima',-2,.55,.47,3,'#edd0a9');A('arteryLumen',cyl(.46,2.95),'#b6364e',{p:[-2,0,0],a:.26});
 ring('veinOuter',.55,1.18,.99,3,'#a8b8ce');ring('veinMedia',.55,.99,.87,3,'#778bb1');ring('veinIntima',.55,.87,.79,3,'#dee1d0');A('veinLumen',cyl(.78,2.95),'#527ab8',{p:[.55,0,0],a:.24});
 for(const s of [-1,1]){let g=new T.SphereGeometry(.65,28,16,0,Math.PI,0,Math.PI/2);A('valve',g,'#e5d9c8',{p:[.55+s*.12,.05,0],s:[1,.55,.86],r:[0,s*Math.PI/2,s*.3]})}
 ring('capWall',2.6,.26,.19,3,'#db9caa');A('capLumen',cyl(.18,3),'#b64565',{p:[2.6,0,0],a:.35});
},'Relative wall thickness and lumen comparison; cut with the section tool.');
