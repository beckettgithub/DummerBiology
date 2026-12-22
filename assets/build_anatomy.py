"""Generate named GLBs for additional BodyParts3D anatomical subsets.
Usage: python assets/build_anatomy.py /path/to/extracted/OBJ. Requires numpy.
Source element IDs are preserved in anatomy-mapping.json.
"""
from pathlib import Path
import json,sys,base64,subprocess
here=Path(__file__).parent
# Reuse previous verified converter's mesh/GLB implementation, executing only
# mesh conversion, with the new part definitions substituted.
original=(here/'build_heart.py').read_text()
groups=[
 ('urinary','Urinary organs','Urinary system',[
 ('leftKidney','Left kidney','Filters blood and produces urine.', ['FJ3145'],'#a45c68',0),
 ('rightKidney','Right kidney','Filters blood and produces urine.', ['FJ3147'],'#a45c68',0),
 ('leftUreter','Left ureter','Carries urine from left kidney to bladder.', ['FJ3144'],'#d7b29b',0),
 ('rightUreter','Right ureter','Carries urine from right kidney to bladder.', ['FJ3146'],'#d7b29b',0),
 ('bladder','Urinary bladder','Stores urine before excretion.', ['FJ3149'],'#dac0a0',0)
 ]),
 ('gut','Digestive tract (selected organs)','Digestive system',[
 ('esophagus','Esophagus','Moves swallowed material to the stomach.', ['FJ2563'],'#d1a994',0),
 ('stomach','Stomach','Mixes food with acid and enzymes.', ['FJ2564'],'#cb8c86',0),
 ('duodenum','Duodenum','Receives acidic chyme, bile and pancreatic secretions.', ['FJ2573'],'#e4b980',0),
 ('gallbladder','Gallbladder','Stores and concentrates bile.', ['FJ2817'],'#77a678',0),
 ('ascending','Ascending colon','Carries intestinal contents upward on the right.', ['FJ2566'],'#b992aa',0),
 ('transverse','Transverse colon','Carries contents across the abdomen.', ['FJ2572'],'#b992aa',0),
 ('descending','Descending colon','Carries contents down the left side.', ['FJ2567'],'#b992aa',0)
 ]),
 ('airway','Trachea & main bronchi','Respiratory system',[
 ('trachea','Trachea','Conducts air between larynx and main bronchi.', ['FJ2541'],'#d9ac95',0),
 ('rightBronchus','Right main bronchus','Conducts air to the right lung.', ['FJ2539'],'#ba8d83',0),
 ('leftBronchus','Left main bronchus','Conducts air to the left lung.', ['FJ2450'],'#e1b39c',0)
 ])
]
# Existing converter writes heart.{glb,js}; run each group in a temporary directory
# rather than overwriting the heart model.
import tempfile
models=[]
for key,name,kind,parts in groups:
 with tempfile.TemporaryDirectory() as tmp:
  tmp=Path(tmp);source=original[:original.index('parts=[')]+'parts='+repr(parts)+'\n'+original[original.index('def load_obj'):]
  source=source.replace('BioQuest BodyParts3D conversion','Dummer Biology BodyParts3D conversion')
  file=tmp/'convert.py';file.write_text(source);subprocess.run([sys.executable,str(file),str(Path(sys.argv[1]).resolve())],check=True)
  glb=(tmp/'heart.glb').read_bytes();(here/(key+'.glb')).write_bytes(glb)
  models.append({'key':key,'name':name,'type':kind,'parts':{p[0]:[p[1],p[2],p[5]] for p in parts},'elements':{p[0]:p[3] for p in parts},'glb':base64.b64encode(glb).decode()})
(here/'anatomy-data.js').write_text('const CURATED_MODELS='+json.dumps(models,separators=(',',':'))+';\n')
(here/'anatomy-mapping.json').write_text(json.dumps([{k:v for k,v in m.items() if k!='glb'} for m in models],indent=2))
