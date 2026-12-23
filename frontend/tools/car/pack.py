# Ebenen zuschneiden und als WebP ablegen; Koordinaten = 900×560-Bühne
import sys,os,json,math
from PIL import Image,ImageFilter
import numpy as np
src,dst=sys.argv[1:3];os.makedirs(dst,exist_ok=True);L=lambda n:Image.open(f'{src}/{n}.png').convert('RGBA')
base,mask=L('bild'),L('maske').split()[3];info={};tot=0
def put(n,im,m=None,x=0,y=0):
    global tot
    im.save(f'{dst}/{n}.webp',quality=80,alpha_quality=88,method=6,exact=False);tot+=os.path.getsize(f'{dst}/{n}.webp')
    if m is not None:
        w=Image.new('RGBA',im.size,(255,255,255,0));w.putalpha(m);w.save(f'{dst}/{n}-maske.webp',quality=60,alpha_quality=60,method=6);tot+=os.path.getsize(f'{dst}/{n}-maske.webp')
    info[n]=[x,y,*im.size]
def crop(im,m):
    b=im.getbbox();return im.crop(b),m.crop(b),b
i,m,b=crop(base,mask);put('auto',i,m,*b[:2])
B=np.asarray(base).astype(int);BM=np.asarray(mask).astype(int)
for n in('tuer','haube','heck'):
    o=L(n);k=L(n+'m').split()[3];O=np.asarray(o).astype(int);K=np.asarray(k).astype(int)
    pre=lambda a:a[...,:3]*a[...,3:]/255
    d=(np.abs(pre(O)-pre(B)).max(-1)>10)|(np.abs(O[...,3]-B[...,3])>10)|(np.abs(K-BM)>10)
    D=Image.fromarray((d&(K>0)).astype('uint8')*255).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(5))
    f=np.asarray(D)/255.*(K/255.);nm=Image.fromarray((f*255).astype('uint8'));O2=O.copy();O2[...,3]=(O[...,3]*np.asarray(D)/255.*(K>0)).astype(int);o2=Image.fromarray(O2.astype('uint8'))
    bb=nm.getbbox();put(n,o2.crop(bb),nm.crop(bb),*bb[:2])
put('felge',L('felge'))
# Lage der Felgen: Achse und Bildachsen je Meter (lange Brennweite ≈ parallel)
yaw,pit,cz,vh,H,W,dist=.56,.13,.99,2.45*560/460,560,1000,30
cy,sy,cp,sp=math.cos(yaw),math.sin(yaw),math.cos(pit),math.sin(pit);f=np.array([-sy*cp,-cy*cp,-sp]);r=np.array([cy,-sy,0.]);u=np.cross(r,f);u=u if u[2]>0 else -u;eye=r*.053+u*cz-f*dist
def P(p):
    v=np.array(p)-eye;t=v@f;s=dist/t*H/vh;return np.array([W/2+(v@r)*s,H/2-(v@u)*s+(0)])+np.array([0,(u*cz)@u*0])
for n,x in(('vorn',1.445),('hinten',-1.445)):
    c=P((x,.92,.37));a=(P((x+.1,.92,.37))-c)*10;b=(P((x,.92,.27))-c)*10;k=.62/200
    info['rad_'+n]=[round(float(q),4) for q in(a[0]*k,a[1]*k,b[0]*k,b[1]*k,c[0],c[1])]
for n,p in dict(port=(-1.86,.86,.93),lampe=(2.02,.72,.80),dach=(-.3,0,1.68),bodenv=(1.445,.95,0),bodenh=(-1.445,.95,0)).items(): info[n]=[round(float(q),1) for q in P(p)]
print(tot,'Bytes');print(json.dumps(info))
