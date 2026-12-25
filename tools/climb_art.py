"""Everybody climbing, from Brandon's Kuyfi Mapu sheets (art/climb/kuyfi_*.png: 4 x 3 cells = up x4, sideways x4, cling, look, struck, slipping).
Ayelen and Lienkura are their own Kuyfi sheets.  The other eight have their own sheets (Dec 24, 2026); a name without one would wear its colours over the closest Kuyfi figure:
art/climb/<name>.png, the same twelve cells on magenta, is used instead as soon as it is there.  -> src/climbart.js.   Run: python3 tools/climb_art.py"""
import os,sys,io,json,base64,colorsys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import tower_art as T
ROOT=T.ROOT;D=os.path.join(ROOT,'art','climb')
# name: source figure, dress/tunic -> (hue, sat x, val x), headband -> (hue, sat, val), hair tint, trousers tint
WHO={'kallfuray':('millaray',(232,.62,.72),(0,.88,1.),None,None),'rayen':('millaray',(332,.72,.72),(118,.72,.72),(24,.42,1.35),None),'wenuray':('millaray',(37,.82,1.18),(0,0.,1.25),(22,.55,1.4),None),
 'nawel':('llanka',(122,.55,.82),(0,.86,1.1),None,None),'llankapan':('llanka',(52,.62,.98),(100,.62,.95),None,None),'nanku':('llanka',(234,.60,.72),(46,.86,1.35),None,None),
 'liwen':('ayelen',None,(178,.42,.86),(14,.28,1.3),None),'kuyen':('llanka',(182,.70,.86),(260,.10,.32),None,(212,.52,1.45)),'ayelen':('ayelen',None,None,None,None),'lienkura':('lienkura',None,None,None,None)}
def hsv(a):
    a=a/255.;mx=a.max(-1);mn=a.min(-1);d=mx-mn+1e-9;r,g,b=a[...,0],a[...,1],a[...,2];h=np.where(mx==r,(g-b)/d%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))*60;return h,np.where(mx>0,d/(mx+1e-9),0),mx
def rgb(h,s,v):
    h=(h%360)/60;c=v*s;x=c*(1-np.abs(h%2-1));m=v-c;z=np.zeros_like(v);i=h.astype(int)%6;o=np.choose(i[...,None].repeat(3,-1),[np.stack(t,-1) for t in((c,x,z),(x,c,z),(z,c,x),(z,x,c),(x,z,c),(c,z,x))]);return (o+m[...,None])*255
def dye(im,w):
    src,dress,band,hair,legs=w;a=np.asarray(im).astype(float);o=a.copy();h,s,v=hsv(a[...,:3]);on=a[...,3]>0;H,W=on.shape;Y,X=np.mgrid[0:H,0:W];Y=Y/H;X=np.abs(X/W-.5)<.27
    def put(m,t,rel=False):
        if t is None or not m.any():return
        vv=np.clip(v*t[2],0,1);ss=np.full_like(v,t[1])*(np.clip(s/.62,.55,1.2) if not rel else 1);o[...,:3][m]=rgb(np.full_like(v,float(t[0])),np.clip(ss,0,1),vv)[m]
    red=((h<14)|(h>336))&(s>.42)
    if src=='millaray':
        ds=on&(h>300)&(h<346)&(s>.28)&((Y>.24)|(h<338));bd=on&red&X&(v>.42)&(Y<.62)&~ds&((h>342)|(h<8));sk=on&(h>10)&(h<34)
        bd&=nd.binary_dilation(bd,iterations=1);put(ds,dress);put(bd,band)
    elif src=='llanka':
        ds=on&(h>196)&(h<236)&(s>.34)&(v>.2)&(Y<.72);bd=on&X&((h>318)|(h<12))&(s>.24)&(v>.24)&(Y<.55);lg=on&(h>196)&(h<250)&(Y>=.58)&~ds
        put(ds,dress);put(bd,band);put(lg,legs,True)
    elif src=='ayelen':bd=on&red&X&(v>.40)&(Y<.60);put(bd,band)
    if hair:hr=on&(s<.38)&(v<.42)&(v>.10)&(Y<{'llanka':.34,'ayelen':.40}.get(src,.62));vv=np.clip(v*hair[2],0,1);q=rgb(np.full_like(v,float(hair[0])),np.full_like(v,hair[1]),vv);o[...,:3][hr]=q[hr]
    return Image.fromarray(o.clip(0,255).astype(np.uint8),'RGBA')
def brown(im):
    a=np.asarray(im).astype(float);h,s,v=hsv(a[...,:3]);Y=np.mgrid[0:a.shape[0],0:a.shape[1]][0]/a.shape[0];m=(a[...,3]>0)&((h<16)|(h>340))&(s>.35)&(Y<.62);a[...,:3][m]=rgb(np.full_like(v,20.),s*.78,v*.92)[m];return Image.fromarray(a.clip(0,255).astype(np.uint8),'RGBA')
def cells(p):s=T.key(Image.open(p).convert('RGB'));w,h=s.width/4,s.height/3;return [T.trim(s.crop((round(x*w),round(y*h),round((x+1)*w),round((y+1)*h)))) for y in range(3) for x in range(4)]
def main():
    out={};V=Image.new('RGB',(12*90,len(WHO)*90),(150,146,134))
    for j,(n,w) in enumerate(WHO.items()):
        own=os.path.join(D,n+'.png');mine=os.path.exists(own);fr=cells(own if mine else os.path.join(D,'kuyfi_'+w[0]+'.png'));k=(71 if mine else 64)/fr[8].height
        if n=='wenuray' and mine:fr=[brown(f) for f in fr]                                # her hair came out red: back to the brown of her other sprites
        if not mine and any(w[1:]):fr=[dye(f,w) for f in fr]
        fr=[T.rs(f,w=f.width*k) for f in fr];CW,CH=max(f.width for f in fr)+2,max(f.height for f in fr)+2;S=Image.new('RGBA',(CW*12,CH),(0,0,0,0))
        for i,f in enumerate(fr):S.paste(f,(i*CW+(CW-f.width)//2,CH-f.height),f);V.paste(f,(i*90+(90-f.width)//2,j*90+88-f.height),f)
        out[n]={'w':CW,'h':CH,'s':T.b64(S)}
    t='/* the party climbing, made by tools/climb_art.py (do not edit by hand) */\nconst CLIMBART='+json.dumps(out,separators=(',',':'))+';\n';open(os.path.join(ROOT,'src','climbart.js'),'w').write(t);V.resize((V.width*3//2,V.height*3//2),0).save('/tmp/t/climbers.png');print('climbart.js',len(t)//1024,'KB')
if __name__=='__main__':main()
