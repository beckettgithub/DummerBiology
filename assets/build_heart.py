"""Convert selected BodyParts3D OBJ files to an uncompressed, named GLB.
Input: extracted .obj files from official PART-OF v4.0 archive.
Output: heart.glb and heart-data.js in this directory.
Requires numpy. No geometry is invented; selected meshes are combined, rotated and colored.
"""
import base64,json,struct,sys
from pathlib import Path
import numpy as np
source=Path(sys.argv[1])
out=Path(__file__).parent
parts=[
 ('rightAtriumWall','Right atrial wall','Muscular wall surrounding the right atrial chamber.', ['FJ2439'], '#9c9bc6',1),
 ('leftAtriumWall','Left atrial wall','Muscular wall surrounding the left atrial chamber.', ['FJ2438'], '#d4959a',1),
 ('rightVentricleWall','Right ventricular wall','Muscle contracts to drive blood toward the pulmonary trunk.', ['FJ2419','FJ2430','FJ2437'], '#8d94bc',1),
 ('leftVentricleWall','Left ventricular wall','Muscle contracts to drive blood into the aorta.', ['FJ2418','FJ2429','FJ2432'], '#d27e89',1),
 ('rightAtrium','Right atrial cavity','Receives oxygen-poor blood from the systemic veins.', ['FJ2424'], '#447bb6',0),
 ('leftAtrium','Left atrial cavity','Receives oxygen-rich blood returning from the lungs through pulmonary veins.', ['FJ2425'], '#ef899b',0),
 ('rightVentricle','Right ventricular cavity','Contains blood that will be pumped toward the lungs.', ['FJ2423'], '#365f9e',0),
 ('leftVentricle','Left ventricular cavity','Contains blood that will be pumped into systemic circulation.', ['FJ2422'], '#cf4e60',0),
 ('aorta','Ascending aorta and arch','Carry oxygen-rich blood from the left ventricle toward systemic arteries.', ['FJ3413','FJ3411'], '#bb4657',0),
 ('pulmonaryTrunk','Pulmonary trunk','Carries oxygen-poor blood from the right ventricle toward the pulmonary arteries.', ['FJ2966'], '#507cb9',0),
 ('superiorVenaCava','Superior vena cava','Returns blood from the upper body to the right atrium.', ['FJ3645'], '#587da0',0),
 ('inferiorVenaCava','Inferior vena cava (upper segment)','Returns blood from the lower body to the right atrium. Only the upper segment is shown.', ['FJ3441'], '#527697',0)]
def load_obj(path):
    v=[];n=[];f=[]
    for line in path.read_text().splitlines():
        a=line.split()
        if not a:continue
        if a[0]=='v':v.append([float(x) for x in a[1:4]])
        elif a[0]=='vn':n.append([float(x) for x in a[1:4]])
        elif a[0]=='f':
            inds=[int(x.split('/')[0])-1 for x in a[1:]]
            for j in range(1,len(inds)-1):f.append([inds[0],inds[j],inds[j+1]])
    v=np.asarray(v,dtype=np.float32);f=np.asarray(f,dtype=np.uint32)
    # source Z superior, negative Y anterior; transform to glTF Y-up, Z-front
    v=v[:,[0,2,1]]*np.array([1,1,-1],dtype=np.float32)
    # maintain vertex alignment across all original mesh parts
    if len(n)==len(v):
        n=np.asarray(n,dtype=np.float32)[:,[0,2,1]]*np.array([1,1,-1],dtype=np.float32)
    else:
        n=np.zeros_like(v);face=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]])
        for j in range(3):np.add.at(n,f[:,j],face)
        n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-8)
    return v,n,f
blob=bytearray();views=[];acc=[];meshes=[];nodes=[];materials=[]
def put(a,typ,ctype,target):
    while len(blob)%4:blob.append(0)
    i=len(views);views.append({'buffer':0,'byteOffset':len(blob),'byteLength':a.nbytes,'target':target});blob.extend(a.tobytes())
    d={'bufferView':i,'componentType':ctype,'count':len(a),'type':typ}
    if typ=='VEC3' and target==34962: d.update(min=a.min(0).tolist(),max=a.max(0).tolist())
    acc.append(d);return len(acc)-1
for key,name,desc,files,color,shell in parts:
    vs=[];ns=[];fs=[];offset=0
    for file in files:
        v,n,f=load_obj(source/(file+'.obj'));vs.append(v);ns.append(n);fs.append(f+offset);offset+=len(v)
    v=np.concatenate(vs).astype('<f4');n=np.concatenate(ns).astype('<f4');f=np.concatenate(fs).ravel().astype('<u4')
    # glTF uses linear color values
    rgb=[int(color[i:i+2],16)/255 for i in (1,3,5)]
    rgb=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in rgb]
    ix=len(materials);materials.append({'name':key,'doubleSided':True,'pbrMetallicRoughness':{'baseColorFactor':rgb+[1],'roughnessFactor':.68,'metallicFactor':0}})
    meshes.append({'name':key,'primitives':[{'attributes':{'POSITION':put(v,'VEC3',5126,34962),'NORMAL':put(n,'VEC3',5126,34962)},'indices':put(f,'SCALAR',5125,34963),'material':ix}]});nodes.append({'name':key,'mesh':ix})
    print(name,len(v),len(f)//3)
while len(blob)%4:blob.append(0)
gltf={'asset':{'version':'2.0','generator':'BioQuest BodyParts3D conversion','copyright':'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International'},'scene':0,'scenes':[{'nodes':list(range(len(nodes)))}],'nodes':nodes,'meshes':meshes,'materials':materials,'buffers':[{'byteLength':len(blob)}],'bufferViews':views,'accessors':acc}
js=json.dumps(gltf,separators=(',',':')).encode()
while len(js)%4:js+=b' '
glb=struct.pack('<4sII',b'glTF',2,12+8+len(js)+8+len(blob))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(blob),b'BIN\0')+blob
(out/'heart.glb').write_bytes(glb)
meta={p[0]:[p[1],p[2],p[5]] for p in parts}
(out/'heart-data.js').write_text('const HEART_PARTS='+json.dumps(meta,ensure_ascii=False)+';\nconst HEART_GLB="'+base64.b64encode(glb).decode()+'";\n')
(out/'heart-mapping.json').write_text(json.dumps({p[0]:{'label':p[1],'definition':p[2],'bodyparts3d_elements':p[3],'color':p[4],'outer_layer':bool(p[5])} for p in parts},indent=2))
