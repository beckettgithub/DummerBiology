"""Original, simplified learning diagrams. Not micrographs or to scale."""
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
import math,random,json
OUT=Path(__file__).parent
W,H=900,560
ink='#254052'; bg='#f7fafb'; purple='#8460ba'; teal='#207f88'; green='#5ca66b'; gold='#efba5c'; red='#c95b6a'; blue='#588bc7'; pink='#e3a5af'
font='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
def canvas():
 im=Image.new('RGB',(W,H),bg);return im,ImageDraw.Draw(im)
def line(d,points,color=ink,width=5):d.line(points,fill=color,width=width,joint='curve')
def ellipse(d,x,y,rx,ry,fill,outline=ink,w=3):d.ellipse((x-rx,y-ry,x+rx,y+ry),fill,outline,width=w)
def poly(d,pts,fill,outline=ink,w=3):d.polygon(pts,fill);line(d,pts+[pts[0]],outline,w)
def text(d,x,y,s,size=24,fill=ink,anchor='mm'):d.text((x,y),s,font=ImageFont.truetype(font,size),fill=fill,anchor=anchor)
def arrow(d,a,b,col=ink,w=5):
 line(d,[a,b],col,w);ang=math.atan2(b[1]-a[1],b[0]-a[0]);poly(d,[b,(b[0]-16*math.cos(ang-.5),b[1]-16*math.sin(ang-.5)),(b[0]-16*math.cos(ang+.5),b[1]-16*math.sin(ang+.5))],col,col,1)
def wave(d,x,y,length,amp,period,color=ink,w=5,phase=0):
 line(d,[(x+t,y+amp*math.sin(t/period+phase)) for t in range(0,length+1,2)],color,w)
meta={}
def save(im,name,points=None):
 im.save(OUT/(name+'.png'),optimize=True);meta[name]={'file':name+'.png','kind':'Diagram','credit':'Original BioQuest study diagram • simplified, not to scale','points':{k:[[round(x/W*100,2),round(y/H*100,2)] for x,y in (v if isinstance(v,list) else [v])] for k,v in (points or {}).items()}}
# Paramecium: slipper-shaped cell, cilia, oral groove, radial canals, intracellular features.
im,d=canvas();pts=[]
for i in range(180):
 t=i*2*math.pi/180;x=450+330*math.cos(t);y=275+145*math.sin(t)*(1+.12*math.cos(t));y-=38*math.exp(-((x-570)/95)**2) if math.sin(t)>0 else 0;pts.append((x,y))
poly(d,pts,'#c9e9e8',teal,6)
for i in range(0,180,3):
 x,y=pts[i];angle=math.atan2((y-275)/140,(x-450)/330);line(d,[(x,y),(x+15*math.cos(angle+.3),y+22*math.sin(angle+.3))],teal,3)
for i in range(7,172,7):
 x,y=pts[i];line(d,[(x*.95+450*.05,y*.95+275*.05),(x*.87+450*.13,y*.87+275*.13)],'#b75e68',4)
def star(d,x,y):
 for a in range(0,360,45):
  t=math.radians(a);line(d,[(x,y),(x+42*math.cos(t),y+42*math.sin(t))],blue,6)
 ellipse(d,x,y,17,17,'#f6fcff',blue,4)
star(d,222,259);star(d,685,243)
ellipse(d,421,243,78,48,purple);ellipse(d,450,210,18,18,'#5e4297')
for x,y in [(285,320),(360,345),(529,217),(616,302)]:ellipse(d,x,y,28,25,'#e9ae78','#a56848')
line(d,[(730,348),(627,342),(568,313),(540,295),(522,331)],'#527887',14)
line(d,[(540,295),(511,275),(487,305)],'#9b694f',10)
ellipse(d,332,382,9,6,'#78524e')
save(im,'paramecium',{'cv':[(222,259),(685,243)],'micro':(450,210),'macro':(421,254),'tricho':(416,151),'oral':(627,342),'gullet':(509,287),'food':(285,320),'anal':(332,382),'cilia':(390,119),'pellicle':(365,414)})
# bacteria
im,d=canvas();d.rounded_rectangle((132,140,730,420),radius=140,fill='#e8d6ac',outline='#bda26d',width=5);d.rounded_rectangle((155,159,707,401),radius=120,fill='#c9a474',outline='#896c45',width=5);d.rounded_rectangle((176,176,686,384),radius=103,fill='#78bba6',outline='#367a76',width=5);d.rounded_rectangle((189,188,673,372),radius=92,fill='#d6eee2',outline='#367a76',width=3)
rng=random.Random(17)
for i in range(54):
 x=rng.randint(215,645);y=rng.randint(207,353)
 if not (320<x<475 and 228<y<325):ellipse(d,x,y,4,4,'#2b796d',None)
wave(d,305,268,190,27,12,'#605fae',7);wave(d,308,271,190,25,13,'#605fae',5,2)
for x,y in [(260,235),(540,310)]:ellipse(d,x,y,17,12,None,'#a55499',6)
for x in range(250,625,40):line(d,[(x,145),(x-12,106)],'#92754f',3);line(d,[(x,416),(x+9,455)],'#92754f',3)
wave(d,729,284,145,25,18,'#8e6d42',8)
save(im,'bacterium',{'capsule':(427,144),'wall':(427,166),'membrane':(427,181),'cytoplasm':(570,255),'nucleoid':(400,260),'plasmid':(260,235),'ribo':(597,335),'flagellum':(810,260),'pili':(490,112)})
# Amoeba
im,d=canvas();pts=[];lobes=[(.05,.25),(.95,.23),(2.4,.33),(3.35,.28),(4.9,.24)]
for i in range(240):
 a=i*2*math.pi/240;r=1+sum(amp*math.exp(-((math.atan2(math.sin(a-c),math.cos(a-c)))/.20)**2) for c,amp in lobes)+.09*math.sin(a*5);pts.append((435+260*r*math.cos(a),280+160*r*math.sin(a)))
poly(d,pts,'#dbece6',teal,5);ellipse(d,415,275,53,45,purple);ellipse(d,565,335,37,33,'#e6a979','#a56d49');ellipse(d,310,220,35,30,'#f7fcff',blue);ellipse(d,483,171,23,19,'#e6a979','#a56d49')
save(im,'amoeba',{'pseudo':(751,288),'food':(565,335),'nucleus':(415,275),'cv':(310,220)})
# Euglena
im,d=canvas();pts=[]
for i in range(180):
 a=i*2*math.pi/180;pts.append((420+260*math.cos(a),280+125*math.sin(a)*(.75+.23*math.cos(a))))
poly(d,pts,'#dcf1cc','#458674',6)
for i in range(8):
 x=254+i*42;y=248+40*math.sin(i*1.6);ellipse(d,x,y,29,13,green,'#3f8359');line(d,[(x-14,y),(x+14,y)],'#c8df91',3)
ellipse(d,387,295,43,36,purple);ellipse(d,600,257,13,14,red);ellipse(d,626,295,22,18,'#fff',blue);wave(d,672,282,182,32,27,'#937840',5)
line(d,[(665,280),(635,282),(611,270)],'#5a806e',6)
save(im,'euglena',{'eyespot':(600,257),'flagellum':(800,270),'chl':(338,247)})
# virus concentric cross section, spikes
im,d=canvas();ellipse(d,450,280,170,170,'#f1d9d9','#a76075',7);pts=[(450+126*math.cos(i*math.pi/3),280+126*math.sin(i*math.pi/3)) for i in range(6)];poly(d,pts,'#dce7f1',blue,8)
for i in range(25):
 a=i*2*math.pi/25;x,y=450+169*math.cos(a),280+169*math.sin(a);X,Y=450+200*math.cos(a),280+200*math.sin(a);line(d,[(x,y),(X,Y)],red,7);ellipse(d,X,Y,8,8,red,None)
wave(d,375,280,150,25,12,'#a4753c',8)
save(im,'virus',{'envelope':(450,110),'capsid':(512,171),'spike':(650,280),'rna':(448,280)})
# phage
im,d=canvas();head=[(450+112*math.cos(i*math.pi/3+math.pi/6),160+112*math.sin(i*math.pi/3+math.pi/6)) for i in range(6)];poly(d,head,'#ccdfef',blue,7);wave(d,384,160,130,20,10,'#b58644',6);d.rectangle((423,260,477,408),fill='#ac9fcd',outline=purple,width=5)
for y in range(268,405,12):line(d,[(423,y),(477,y)],'#7765a2',3)
d.rounded_rectangle((385,405,515,429),radius=7,fill='#7e8d9d',outline=ink,width=4)
for dx in [-1,1]:
 for j in range(3):line(d,[(450+dx*(40+j*13),425),(450+dx*(80+j*21),467),(450+dx*(100+j*32),520)],'#8865a5',5)
save(im,'phage',{'head':(450,64)})
# Gram layers
im,d=canvas()
for x,positive in [(100,True),(495,False)]:
 d.rectangle((x,315,x+300,395),fill='#d3eee1',outline=teal,width=3);d.rectangle((x,295,x+300,315),fill='#5aa58f',outline=teal,width=2)
 if positive:d.rectangle((x,190,x+300,295),fill='#a58ad5',outline=purple,width=3)
 else:
  d.rectangle((x,270,x+300,295),fill='#df99b3',outline='#ae587f',width=3);d.rectangle((x,230,x+300,250),fill='#7e9ac3',outline=blue,width=3)
  for xx in range(x+5,x+300,15):line(d,[(xx,230),(xx,213)],blue,2)
 text(d,x+150,445,'A' if positive else 'B',32)
save(im,'gram',{'positive':(250,240),'negative':(650,280),'pg':(250,240),'outer':(645,240)})
# lytic, lysogenic schematic with clearly distinct integration vs release, unlabeled pathways
im,d=canvas()
for x,y in [(150,150),(470,150),(760,150),(150,390),(470,390),(760,390)]:d.rounded_rectangle((x-96,y-65,x+96,y+65),radius=60,fill='#d9ece4',outline=teal,width=4);wave(d,x-60,y+10,120,13,12,purple,4)
for y in [150,390]:arrow(d,(255,y),(360,y));arrow(d,(575,y),(654,y))
for x,y in [(130,140),(470,125),(755,130),(468,400),(760,400)]:
 if y<250:
  for dx in [-35,0,35]:ellipse(d,x+dx,y,8,8,blue,None)
 else:line(d,[(x-25,y),(x+25,y)],red,5)
# released virions beyond cell boundary
for x,y in [(850,95),(848,195),(740,52)]:ellipse(d,x,y,10,10,blue)
d.rectangle((825,130,860,165),fill=bg)
text(d,70,46,'A',30);text(d,70,286,'B',30);save(im,'cycles',{'lytic':(850,95),'lysogenic':(469,400)})
# mushroom
im,d=canvas();d.rounded_rectangle((405,228,498,444),radius=34,fill='#dfc6a0',outline='#92754f',width=4);d.pieslice((205,75,700,372),180,360,fill='#b86b55',outline='#824936',width=5);d.ellipse((205,216,700,286),fill='#dabb9e',outline='#92754f',width=4)
for x in range(230,680,24):line(d,[(450,244),(x,270)],'#98744f',3)
line(d,[(120,444),(780,444)],'#8c755d',4)
for i in range(15):
 x=450+(i-7)*32;line(d,[(450,440),(x,478),(x+24,510),(x-16,540)],'#a27f60',3)
save(im,'mushroom',{'cap':(450,140),'gills':(581,265),'hyphae':(319,495)})
# four protozoan unlabelled diagrams; paired with real micrographs
for name in ('trich','giardia','leish','tryp'):
 im,d=canvas()
 if name=='giardia':
  pts=[(450+155*math.cos(i*2*math.pi/160)*(.85-.3*math.sin(i*2*math.pi/160)),255+180*math.sin(i*2*math.pi/160)) for i in range(160)];poly(d,pts,'#d3e6ea',teal,4);ellipse(d,390,195,37,36,purple);ellipse(d,510,195,37,36,purple);ellipse(d,450,236,120,81,None,'#719bb0',5)
  for x in [400,430,470,500]:line(d,[(x,280),(x,416),(x+(-20 if x<450 else 20),510)],'#7293a8',4)
 elif name=='trich':
  pts=[(450+120*math.cos(i*2*math.pi/160)*(.85-.3*math.sin(i*2*math.pi/160)),265+165*math.sin(i*2*math.pi/160)) for i in range(160)];poly(d,pts,'#e5d8ec',purple,5);ellipse(d,445,180,35,43,purple);line(d,[(450,160),(455,440),(460,490)],'#8b729d',6);wave(d,540,230,90,16,12,purple,6)
  for j in range(4):line(d,[(446,112),(400+j*35,60),(320+j*80,25)],'#876daf',4)
 elif name=='leish':
  ellipse(d,435,280,62,155,'#d9cbe9',purple,5);ellipse(d,435,285,26,35,purple);ellipse(d,441,153,10,12,'#633c83');line(d,[(441,125),(465,83),(462,43),(500,18)],purple,5)
 else:
  pts=[(175+i*3.3,280+84*math.sin(i/26)) for i in range(163)];upper=[(x,y-32*math.sin(math.pi*i/len(pts))) for i,(x,y) in enumerate(pts)];lower=[(x,y+32*math.sin(math.pi*i/len(pts))) for i,(x,y) in enumerate(pts)];poly(d,upper+lower[::-1],'#ded0e9',purple,4);ellipse(d,450,280+84*math.sin(83/26),28,16,purple);ellipse(d,205,308,9,8,'#633c83');line(d,[(x,y-25*math.sin(math.pi*i/len(pts))-12*math.sin(i/5)) for i,(x,y) in enumerate(pts)]+[(780,255),(850,295)],purple,4)
 save(im,name)
# human respiratory diagram, stylized lungs and airway
im,d=canvas();poly(d,[(423,120),(375,142),(310,195),(220,340),(250,430),(387,411),(423,280)],'#dc9ba8','#966477',4);poly(d,[(477,120),(525,142),(590,195),(680,340),(650,430),(513,411),(477,280)],'#dc9ba8','#966477',4)
line(d,[(450,55),(450,230)],'#b1ced5',40);line(d,[(450,230),(350,300),(300,352)],'#b1ced5',23);line(d,[(450,230),(550,300),(600,352)],'#b1ced5',23)
for x in [350,550]:
 for dx,dy in [(-75,-40),(73,-45),(0,80)]:line(d,[(x,300),(x+dx,300+dy)],'#d4e7e8',9)
for y in range(65,225,14):line(d,[(430,y),(470,y)],'#7598a3',3)
d.arc((205,365,695,510),180,360,fill='#b85d65',width=14)
save(im,'respiratory',{'trachea':(450,125),'bronchus':(525,281),'lung':(320,210),'diaphragm':(450,365),'bronchiole':(610,262)})
# alveolus & capillary exchange
im,d=canvas();line(d,[(155,100),(320,100),(340,195)],'#9cbdc9',50)
for x,y in [(335,225),(390,198),(440,235),(405,290),(335,310)]:ellipse(d,x,y,55,49,'#d8e9ef','#7798a4',4)
line(d,[(110,400),(260,425),(400,415),(560,365),(730,395)],blue,34);line(d,[(400,415),(560,365),(730,395)],red,34)
arrow(d,(392,297),(402,383),red,6);arrow(d,(320,400),(337,331),blue,6)
save(im,'alveoli',{'alveoli':(435,220),'capillary':(560,365),'oxygen':(398,350),'carbon':(329,370)})
# digestive path, simplified frontal orientation
im,d=canvas();line(d,[(450,45),(450,170)],'#c89990',24);ellipse(d,514,225,83,65,'#e1ab96','#a97967',5);poly(d,[(160,150),(380,140),(434,200),(357,265),(185,248)],'#a97455','#83543c',5);ellipse(d,340,252,23,34,'#85a66c',green);ellipse(d,500,306,93,22,'#e4bf77','#a7823d',4)
line(d,[(530,276),(565,317),(502,344)],'#d4a18f',24)
# intestine loops within colon frame
for i in range(6):wave(d,340,355+i*19,195,8,16,'#dba58f',12)
line(d,[(300,477),(300,324),(610,324),(610,474),(550,485),(515,515)],'#a77b87',35)
save(im,'digestive',{'esophagus':(450,100),'stomach':(514,222),'liver':(250,195),'gallbladder':(340,252),'pancreas':(500,306),'small':(441,401),'large':(610,407),'rectum':(515,515)})
# villus
im,d=canvas();d.rounded_rectangle((330,68,570,480),radius=110,fill='#f0d5cf',outline='#b67870',width=6)
line(d,[(385,465),(385,205),(450,120),(515,205),(515,465)],red,20);line(d,[(450,465),(450,225)],green,27)
for y in range(160,420,30):line(d,[(337,y),(319,y)],'#a67874',4);line(d,[(563,y),(581,y)],'#a67874',4)
save(im,'villus',{'lacteal':(450,290),'capillary':(385,310),'epithelium':(334,248)})
# circulation schematic simplified double circuit, arrow direction
im,d=canvas()
for x,y,col in [(365,300,blue),(535,300,red)]:d.rounded_rectangle((x-75,y-100,x+75,y+105),radius=25,fill=col,outline=ink,width=4);line(d,[(x-75,y),(x+75,y)],bg,4);arrow(d,(x,y-62),(x,y+60),bg,5)
text(d,450,52,'Lungs',30);text(d,450,512,'Body tissues',30)
arrow(d,(365,198),(365,86),blue,8);arrow(d,(365,86),(530,86),blue,8);arrow(d,(535,86),(535,198),red,8);arrow(d,(535,405),(535,475),red,8);arrow(d,(535,475),(365,475),red,8);arrow(d,(365,475),(365,405),blue,8)
save(im,'circulation',{'ra':(365,245),'rv':(365,355),'la':(535,245),'lv':(535,355),'pulmonary_artery':(365,135),'pulmonary_vein':(535,135),'aorta':(535,440),'vena':(365,440)})
(OUT/'diagrams.json').write_text(json.dumps(meta,indent=2))
