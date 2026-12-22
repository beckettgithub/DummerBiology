"""Embed HRA lung model, keeping unmodified geometry, group node names for study.
Input: the original downloaded GLB. Output: data script and mapping.
Source: https://cdn.humanatlas.io/digital-objects/ref-organ/lung-male/v1.3/assets/3d-vh-m-lung.glb
License: CC BY 4.0, HuBMAP, creators Kristen Browne and Heidi Schlehlein.
"""
from pathlib import Path
import json,struct,base64,sys
here=Path(__file__).parent;b=Path(sys.argv[1]).read_bytes()
g=json.loads(b[20:20+struct.unpack_from('<I',b,12)[0]])
parent={c:i for i,n in enumerate(g['nodes']) for c in n.get('children',[])}
groups={
 'leftUpper':['Left upper lobe','Upper lobe of the left lung, including the lingular segments.',1,'#c28a9f'],
 'leftLower':['Left lower lobe','Lower lobe of the left lung.',1,'#dfacb1'],
 'rightUpper':['Right upper lobe','Superior lobe of the right lung.',1,'#be8491'],
 'rightMiddle':['Right middle lobe','Lobe between the right superior and inferior lobes.',1,'#ce9b91'],
 'rightLower':['Right lower lobe','Inferior lobe of the right lung.',1,'#e1bcb6'],
 'leftHilum':['Left lung hilum','Region where airway, vessels, nerves and lymphatics enter or leave the lung.',0,'#b58b9c'],
 'rightHilum':['Right lung hilum','Region where airway, vessels, nerves and lymphatics enter or leave the lung.',0,'#b58b9c'],
 'leftLobar':['Left lobar bronchi','Secondary bronchi carrying air toward the left lung lobes.',0,'#e2c5a1'],
 'rightLobar':['Right lobar bronchi','Secondary bronchi carrying air toward the right lung lobes.',0,'#dfbf97'],
 'leftSegmental':['Left segmental bronchi','Airway branches supplying bronchopulmonary segments on the left.',0,'#a5d5bd'],
 'rightSegmental':['Right segmental bronchi','Airway branches supplying bronchopulmonary segments on the right.',0,'#a5d5bd'],
 'leftCartilage':['Left bronchial cartilage','Cartilage supporting larger intrapulmonary airways on the left.',0,'#90b4c5'],
 'rightCartilage':['Right bronchial cartilage','Cartilage supporting larger intrapulmonary airways on the right.',0,'#90b4c5'],
 'branch':['Additional bronchial branch','Airway branch in the source bronchial tree.',0,'#e6c29a']
}
mapping={}
for i,n in enumerate(g['nodes']):
 if 'mesh' not in n:continue
 name=n['name'];an=[name];j=i
 while j in parent:j=parent[j];an.append(g['nodes'][j]['name'])
 label=None
 for side,short in [('left','L'),('right','R')]:
  for lobe in ['upper','middle','lower']:
   if f'VH_M_lungs_{short}_{lobe}_lobe' in an and 'hilum' not in name:label=side+lobe.title()
  if 'hilum' in name and name.endswith('_'+short):label=side+'Hilum'
  elif f'VH_M_{side}_bronchial_cartilage' in an:label=side+'Cartilage'
  elif f'VH_M_lobar_bronchus_{short}' in an or f'VH_M_lobar_bronchi_{short}' in an:label=side+'Lobar'
  elif f'VH_M_tertiary_bronchi_{short}' in an:label=side+'Segmental'
 if label is None:
  if name=='VH_M_bronchus':label='branch'
  else:raise Exception((name,an))
 mapping[name]=label
used={k:v for k,v in groups.items() if k in mapping.values()}
print('Groups:',used.keys(),'mapped',len(mapping),'meshes')
(here/'hra-lung.glb').write_bytes(b)
(here/'hra-lung-map.json').write_text(json.dumps({'mapping':mapping,'groups':used},indent=2))
(here/'hra-lung-data.js').write_text('const HRA_LUNG='+json.dumps({'glb':base64.b64encode(b).decode(),'mapping':mapping,'groups':used},separators=(',',':'))+';\n')
