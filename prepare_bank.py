from pathlib import Path
import json,base64,random
from animal_content import build
P=Path(__file__).parent
# v0.2 question bank preserved for audit/reproducible builds.
a=json.loads((P/'bank_v0.2.json').read_text());by={q['id']:q for q in a}
review=json.loads((P/'needs_review_v0.2.json').read_text());revs={q['id']:q for q in review}
meta=json.loads((P/'assets/quiz/diagrams.json').read_text());meta.update(json.loads((P/'assets/quiz/micrographs.json').read_text()))
def visual(q,asset,target=None,second=None):
 q['visuals']=[{'asset':asset,**({'target':target} if target else {})}]
 if second in meta:q['visuals'].append({'asset':second})
def attach(id,asset,target=None,question=None,second=None):
 q=by[id];visual(q,asset,target,second)
 if question:q['q']=question;q['cut']=False
def recover(id,correct):
 q=revs[id].copy(); q['c']=[c.replace('V¥','').rstrip('VY¥') if i==correct else c for i,c in enumerate(q['c'])];q['a']=correct;q['cut']=False;a.append(q);by[id]=q
for id,x in [('cells-92',3),('cells-121',2),('cells-135',3),('cells-142',3),('cells-149',2),('cells-150',2),('protozoans-9',2)]:recover(id,x)
# DNA question needs its own appropriate diagram (same schematic capsid, no false RNA image).
by['cells-149']['q']='Which genetic material is represented by a double helix?'
by['cells-150']['q']='Which type of genetic material is found in a coronavirus genome?';by['cells-150']['cut']=False
# The legacy numbered diagrams were not included; replace with precise original markers.
pmap={119:'anal',120:'oral',121:'cilia',122:'pellicle',123:'cv',124:'food',125:'macro',126:'micro',127:'gullet'}
for n,target in pmap.items():attach('cells-'+str(n),'paramecium',target,'What is the highlighted structure in this Paramecium diagram?' if target!='cv' else 'What are the two highlighted structures in this Paramecium diagram?')
for n,target in enumerate(['cv','micro','macro','tricho','oral','gullet','food','anal','cilia'],1):attach('protozoans-'+str(n),'paramecium',target,'What is the highlighted structure in this Paramecium diagram?' if n!=1 else 'What are the two highlighted structures in this Paramecium diagram?')
for n,target in [(129,'pseudo'),(130,'food')]:attach('cells-'+str(n),'amoeba',target,'What is the highlighted structure in the amoeba?')
for n,target in [(131,'eyespot'),(132,'flagellum'),(133,'chl')]:attach('cells-'+str(n),'euglena',target,'What is the highlighted structure in the Euglena diagram?' if n!=133 else 'What are the highlighted organelles in the Euglena diagram?')
for n,target in [(90,'nucleoid'),(91,'capsule'),(92,'pili'),(134,'capsule'),(135,'wall'),(136,'membrane'),(137,'cytoplasm'),(138,'nucleoid'),(139,'plasmid'),(140,'ribo'),(141,'flagellum'),(142,'pili')]:
 attach('cells-'+str(n),'bacterium',target,'Which bacterial structure is highlighted?')
for n,target,stem in [(143,'positive','Which bacterial cell-wall type is shown in cross-section A (purple)?'),(144,'negative','Which bacterial cell-wall type is shown in cross-section B (pink)?'),(145,'pg','Which layer is highlighted in the thick-walled bacterium?'),(146,'outer','Which layer is highlighted in the bacterium on the right?')]:
 attach('cells-'+str(n),'gram',target,stem,second=('grampos_micro' if n==143 else 'gramneg_micro' if n==144 else None))
for n,target in [(107,'envelope'),(148,'capsid'),(151,'envelope'),(152,'spike')]:attach('cells-'+str(n),'virus',target,'Which viral structure is highlighted?',second='virus_micro' if n in (107,151,152) else None)
attach('cells-150','virus','rna','What genetic material is found in a coronavirus genome?')
attach('cells-153','phage','head','What part of a bacteriophage is highlighted?')
attach('cells-154','cycles','lysogenic','In pathway B, viral DNA integrates with the host chromosome. Which cycle is this?')
attach('cells-155','cycles','lytic','In pathway A, new viruses are released when the host cell ruptures. Which cycle is this?')
for n,t in [(80,'cap'),(81,'gills'),(82,'hyphae')]:attach('fungi-'+str(n),'mushroom',t,{80:'Where is the highlighted cap of this mushroom?',81:'Where are the highlighted spore-producing gills?',82:'What are the highlighted thread-like filaments?'}[n])
# Same organism represented by a sketch AND a real photomicrograph, plus microscopy-only variants.
# Trypanosoma brucei subspecies are not morphologically separable; correct answer choices to species level.
parasites={'trich':('trich_micro','trich_micro'), 'giardia':('giardia_micro','giardia_micro2'), 'leish':('leish_micro','leish_micro2'),'tryp':('tryp_micro2','tryp_micro')}
for n,org in [(186,'trich'),(187,'trich'),(188,'trich'),(189,'giardia'),(190,'giardia'),(191,'leish')]:
 q=by['cells-'+str(n)];stem='Identify the protozoan shown.' if n in (186,189,191) else 'Which disease can this protozoan cause?' if n in (187,190) else 'How is infection by this protozoan usually transmitted?'
 attach(q['id'],org,None,stem,parasites[org][0])
for n,org in [(23,'trich'),(24,'tryp'),(25,'giardia'),(26,'leish'),(27,'trich'),(28,'giardia'),(29,'leish'),(30,'trich'),(31,'tryp'),(32,'giardia'),(33,'leish')]:
 q=by['protozoans-'+str(n)];q['c']=[c.replace('Trypanosoma gambiense','Trypanosoma brucei') for c in q['c']]
 attach(q['id'],org if n<=26 else parasites[org][1],None,'Identify the protozoan shown.' if n<=29 else 'Which disease can the pictured organism cause?',parasites[org][0] if n<=26 else None)
 if org=='tryp':q['ex']='The micrographs show T. brucei; the gambiense and rhodesiense subspecies cannot be distinguished reliably by morphology alone.'
by['cells-204']['q']='Which protozoan causes malaria?'
# One corrected DNA visual: conceptual double-stranded shape, question answer not obvious as a caption.
# For questions asking knowledge rather than image recognition, a diagram is optional.
for q in a:
 if 'Trypanosoma gambiense' in q['q']:q['q']=q['q'].replace('Trypanosoma gambiense','Trypanosoma brucei gambiense')
# Additional anatomy content and original image-based identification.
an=build();a.extend(an);rng=random.Random(19)
extra=[
('respiratory','respiratory','trachea','Trachea','Bronchus','Oesophagus','Alveolus','The trachea conducts air to the main bronchi.'),
('respiratory','respiratory','bronchus','Main bronchus','Trachea','Diaphragm','Capillary','A main bronchus conducts air into a lung.'),
('respiratory','respiratory','diaphragm','Diaphragm','Larynx','Trachea','Bronchus','The diaphragm changes thoracic volume.'),
('respiratory','respiratory','bronchiole','Bronchiole','Aorta','Oesophagus','Pleura','Smaller branching airways conduct air toward alveoli.'),
('respiratory','alveoli','alveoli','Alveoli','Villi','Nephrons','Bronchial cartilage','Alveoli provide extensive area for gas exchange.'),
('respiratory','alveoli','capillary','Pulmonary capillaries','Bronchioles','Oesophagus','Lymph nodes','Blood exchanges respiratory gases across the thin barrier.'),
('respiratory','alveoli','oxygen','Oxygen moving into blood','Carbon dioxide moving into blood','Bile moving into blood','Glucose moving into alveoli','Oxygen diffuses into pulmonary blood.'),
('respiratory','alveoli','carbon','Carbon dioxide moving into alveolar air','Oxygen moving into alveolar air','Glucose moving into air','Bile moving into capillaries','CO₂ diffuses from blood to alveoli.'),
('digestive','digestive','liver','Liver','Stomach','Pancreas','Colon','The liver produces bile and processes nutrients.'),
('digestive','digestive','stomach','Stomach','Liver','Gallbladder','Rectum','The stomach churns food and begins substantial protein digestion.'),
('digestive','digestive','esophagus','Oesophagus','Trachea','Aorta','Small intestine','Peristalsis moves swallowed food to the stomach.'),
('digestive','digestive','gallbladder','Gallbladder','Liver','Pancreas','Stomach','The gallbladder stores bile.'),
('digestive','digestive','pancreas','Pancreas','Liver','Stomach','Gallbladder','The pancreas supplies enzymes and bicarbonate to the duodenum.'),
('digestive','digestive','small','Small intestine','Large intestine','Oesophagus','Rectum','Most nutrient absorption occurs here.'),
('digestive','digestive','large','Large intestine','Small intestine','Stomach','Liver','The colon absorbs water and electrolytes.'),
('digestive','villus','lacteal','Lacteal','Artery','Trachea','Bile duct','A lacteal receives many absorbed lipids.'),
('digestive','villus','capillary','Blood capillary','Lacteal','Bronchiole','Intestinal lumen','Glucose and amino acids enter villus blood capillaries.'),
('circulatory','circulation','ra','Right atrium','Left atrium','Right ventricle','Left ventricle','Right atrium receives systemic venous blood.'),
('circulatory','circulation','rv','Right ventricle','Left ventricle','Right atrium','Left atrium','Right ventricle pumps to lungs.'),
('circulatory','circulation','la','Left atrium','Right atrium','Right ventricle','Left ventricle','Left atrium receives pulmonary venous blood.'),
('circulatory','circulation','lv','Left ventricle','Right ventricle','Right atrium','Left atrium','Left ventricle pumps to systemic circulation.'),
('circulatory','circulation','pulmonary_artery','Pulmonary artery','Pulmonary vein','Aorta','Vena cava','Carries oxygen-poor blood toward lungs.'),
('circulatory','circulation','pulmonary_vein','Pulmonary vein','Pulmonary artery','Vena cava','Aorta','Returns oxygen-rich blood to left atrium.'),
('circulatory','circulation','aorta','Systemic arterial pathway (aorta)','Pulmonary artery','Pulmonary vein','Vena cava','Blood flows to body tissues.'),
('circulatory','circulation','vena','Systemic venous pathway (venae cavae)','Aorta','Pulmonary artery','Pulmonary vein','Blood returns from tissues to right atrium.')
]
for i,(sec,asset,t,*rest) in enumerate(extra,1):
 right,*wrong,ex=rest;c=[right]+wrong;rng.shuffle(c);q=dict(id=f'ani-visual-{i}',set=sec,q='What does the highlighted arrow represent?' if t in ['oxygen','carbon'] else 'Identify the highlighted structure or pathway.',c=c,a=c.index(right),cut=False,ex=ex);visual(q,asset,t);a.append(q)
# Generate assets used in browser (local or standalone, no external URLs needed).
for k,v in meta.items():
 path=P/'assets/quiz'/v['file'];v['src']='data:image/'+('jpeg' if path.suffix=='.jpg' else 'png')+';base64,'+base64.b64encode(path.read_bytes()).decode()
for q in a:
 for v in q.get('visuals',[]):
  assert v['asset'] in meta and ('target' not in v or v['target'] in meta[v['asset']]['points']),q['id']
assert len({q['id'] for q in a})==len(a)
(P/'bank_clean.json').write_text(json.dumps(a,indent=2,ensure_ascii=False))
(P/'needs_review.json').write_text(json.dumps([q for q in review if q['id'] not in by],indent=2,ensure_ascii=False))
(P/'quiz_assets.js').write_text('const QUIZ_ASSETS='+json.dumps(meta,separators=(',',':'),ensure_ascii=True)+';\n')
print('Total',len(a),'Visual',sum(bool(q.get('visuals')) for q in a),'Animal',sum(q['id'].startswith('ani-') for q in a),'Asset count',len(meta))
