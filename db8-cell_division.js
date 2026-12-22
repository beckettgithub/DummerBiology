// Original schematic 3D meshes, based on the biological events in OpenStax
// Biology 2e §§10.2, 11.1. Each stage is individually selectable and quizzable.
// Diploid example 2n=4, n=2; no claim of true cellular dimensions.
function divisionModel(kind){
 const isM=kind==='Mitosis',first=kind==='Meiosis I',second=kind==='Meiosis II',suffix=isM?'':first?' I':' II';
 const desc=isM?['Chromosomes condense; spindle forms. DNA replication occurred earlier.','Four duplicated chromosomes align independently at the metaphase plate.','Sister chromatids separate. Four daughter chromosomes travel to each pole.','Two diploid daughter nuclei form; cytokinesis divides the cytoplasm.']:first?['Homologous chromosomes pair as tetrads. Crossing over exchanges segments between nonsister chromatids.','Two homologous pairs align at the equator. Their orientations can vary independently.','Homologous chromosomes separate while sister chromatids stay joined.','Two haploid daughter cells form; each chromosome still has two sister chromatids.']:['Spindles form in both haploid cells. There is no additional DNA replication.','Two duplicated chromosomes in each cell align individually.','Sister chromatids separate in both cells.','Four haploid products form with two single-chromatid chromosomes each.'];
 const P=Object.fromEntries(['Prophase','Metaphase','Anaphase','Telophase'].map((n,i)=>['phase'+i,[n+suffix,desc[i]+(i===3?' Cytokinesis is shown.':'')]]));
 MODS.push({n:kind+' — stages',category:'division',unit:'gen',type:'Cell division · 2n = 4',glyph:'✣',P,d:14,ty:0,note:'Four-stage schematic in reading order (top left → top right → bottom left → bottom right). Red and blue represent homologs, gold spindle fibres, pale blue cell boundaries. Chromosome numbers are deliberately simplified (2n = 4). Rotate and select each stage; illustrations are not to scale.',b(A){
 const colors=['#4364d8','#df5774','#4364d8','#df5774'];
 function rod(id,a,b,r,c){const x=new T.Vector3(...a),y=new T.Vector3(...b),d=y.clone().sub(x),m=A(id,cyl(r,d.length()),c,{p:x.clone().lerp(y,.5).toArray()});m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())}
 function cell(id,x,y,r,nucleus){A(id,sph(r),'#8edce7',{p:[x,y,0],a:.13,s:[1,1,.77]});if(nucleus)A(id,sph(r*.73),'#a5b3df',{p:[x,y,0],a:.13,s:[1,1,.8]})}
 function chrom(id,x,y,z,c,dup,sz=.25,cross=false){
   if(dup){rod(id,[x-sz,y-sz,z],[x+sz,y+sz,z],.075,c);rod(id,[x-sz,y+sz,z],[x+sz,y-sz,z],.075,c)}
   else rod(id,[x-sz*.55,y-sz,z],[x+sz*.55,y+sz,z],.075,c);
   if(cross)rod(id,[x+sz*.67,y+sz*.67,z],[x+sz,y+sz,z],.08,c==='#4364d8'?'#df5774':'#4364d8');
   A(id,sph(.085),'#f1c66d',{p:[x,y,z]});
 }
 function spindle(id,x,y,r,targets){const l=[x-r*.86,y,0],rr=[x+r*.86,y,0];[l,rr].forEach(p=>A(id,sph(.1),'#ffc44f',{p}));for(const t of targets){if(t.side!==1)rod(id,l,t.p,.017,'#ebbd56');if(t.side!==-1)rod(id,rr,t.p,.017,'#ebbd56')}}
 function middle(id,x,y,r,count,phase,cols,paired=false){cell(id,x,y,r,phase===0);const targets=[];
 for(let k=0;k<count;k++){let yy=(k-(count-1)/2)*r*.34,xx=0,z=k%2?.13:-.13;
  if(phase===0){xx=(k%2?1:-1)*r*.27;yy=(Math.floor(k/2)-(Math.ceil(count/2)-1)/2)*r*.65}
  if(paired){xx=((k===1||k===2)?1:-1)*r*.23;yy=(Math.floor(k/2)-.5)*r*.75}
  chrom(id,x+xx,y+yy,z,cols[k],true,r*.18,first&&phase===0&&k<2);if(phase===1)targets.push({p:[x+xx,y+yy,z],side:paired?((k===1||k===2)?1:-1):0});
 }if(phase===1)spindle(id,x,y,r,targets)
 }
 function split(id,x,y,r,colsL,colsR,dup,phase){if(phase===2){cell(id,x,y,r,false);const targets=[];[colsL,colsR].forEach((cols,j)=>cols.forEach((c,k)=>{const px=x+(j?1:-1)*r*.46,py=y+(k-(cols.length-1)/2)*r*.35,z=k%2?.13:-.13;chrom(id,px,py,z,c,dup,r*.14);targets.push({p:[px,py,z],side:j?1:-1})}));spindle(id,x,y,r,targets)}else{[colsL,colsR].forEach((cols,j)=>{const cx=x+(j?1:-1)*r*.64;cell(id,cx,y,r*.58,true);cols.forEach((c,k)=>chrom(id,cx+(k%2-.5)*r*.35,y+(Math.floor(k/2)-(Math.ceil(cols.length/2)-1)/2)*r*.37,0,c,dup,r*.12))})}}
 for(let i=0;i<4;i++){const id='phase'+i,x=(i%2?1:-1)*2.65,y=(i<2?1:-1)*2.05,r=1.55;
  if(second){for(let j=0;j<2;j++){const cy=y+(j?-.84:.84),cols=j?['#df5774','#4364d8']:['#4364d8','#df5774'];if(i<2)middle(id,x,cy,.76,2,i,cols);else split(id,x,cy,.76,cols,cols,false,i)}}
  else if(i<2)middle(id,x,y,r,4,i,colors,first&&i===1);
  else {const left=first?['#4364d8','#df5774']:colors,right=first?['#df5774','#4364d8']:colors;split(id,x,y,r,left,right,first,i)}
 }
 }})
}
['Mitosis','Meiosis I','Meiosis II'].forEach(divisionModel);
