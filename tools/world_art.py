"""Cut the world-map tileset (art/world/tileset.png, Chrono Trigger-style, flat #FF00FF key) into
ground textures and props for Wallmapu, at game resolution, and write src/worldart.js.
The tileset is drawn at about 5 screen pixels per art pixel: a 32x32 ground texture covers 2x2 game tiles.
Run: python3 tools/world_art.py"""
import os,sys,json
import numpy as np
from PIL import Image
from scipy import ndimage
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sheet_cut import shrink
from sheets_pm import outline,CH
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=os.path.join(ROOT,'art','world','tileset.png');OUT=os.path.join(ROOT,'src','worldart.js')

a=np.asarray(Image.open(SRC).convert('RGB')).astype(np.int16)
r,g,b=a[...,0],a[...,1],a[...,2]
bg=(np.minimum(r,b)-g>70)&(np.abs(r-b)<110)
fg=ndimage.binary_opening(~bg,iterations=2)
lab,n=ndimage.label(fg);objs=ndimage.find_objects(lab);sz=ndimage.sum(fg,lab,range(1,n+1))
items=[(o,i+1) for i,(o,s) in enumerate(zip(objs,sz)) if s>2000]
items.sort(key=lambda t:((t[0][0].start)//120,t[0][1].start))

def item(k,keep_bg=False):
    """RGBA crop of item k (sorted as listed by the cut), magenta keyed out"""
    sl,li=items[k];ys,xs=sl
    rgb=a[ys,xs].astype(np.uint8);m=(lab[ys,xs]==li) if not keep_bg else np.ones(rgb.shape[:2],bool)
    m=ndimage.binary_erosion(m,iterations=1) if not keep_bg else m
    if not keep_bg:
        q=rgb.astype(np.int16);m&=~((np.minimum(q[...,0],q[...,2])-q[...,1]>30)&(q[...,0]>55))   # pink shadow fringe left by the key
        tint=(np.minimum(q[...,0],q[...,2])-q[...,1]>12);q[...,1]=np.where(tint,np.minimum(q[...,0],q[...,2]),q[...,1]);rgb=q.astype(np.uint8)   # smoke and shadows lose their magenta cast
    out=np.zeros(rgb.shape[:2]+(4,),np.uint8);out[...,:3]=rgb;out[...,3]=m*255
    return Image.fromarray(out,'RGBA')
def tex(k,inset=22):
    """a ground texture: the square tile, its border trimmed, as 32x32 art pixels"""
    im=item(k,True);w,h=im.size;im=im.crop((inset,inset,w-inset,h-inset))
    t=im.convert('RGB').resize((32,32),Image.BOX)
    return t.quantize(24,method=Image.Quantize.MEDIANCUT).convert('RGBA')
def spr(k,w=None,h=None,line=True):
    im=item(k);bx=im.getbbox();im=im.crop(bx)
    s=(w/im.width) if w else (h/im.height)
    out=shrink(im,s)
    return outline(out) if line else out

TEX={'grass':tex(0),'grass2':tex(2),'flowers':tex(1),'tall':tex(3),'sand':tex(4),'road':tex(7,44),'sea':tex(9),'shallow':tex(10),
     'river':tex(11),'wheat':tex(12),'ash':tex(13),'steppe':tex(14)}
SPR={'roble':spr(38,h=44),'roble2':spr(43,h=44),'koyam':spr(39,h=42),'pino':spr(40,h=48),'pino2':spr(41,h=46),'pewen':spr(42,h=54),
     'burnt':spr(44,h=30),'peak1':spr(45,w=40),'peak2':spr(46,w=40),'peak3':spr(47,w=40),'peak0':spr(48,w=40),'volcano':spr(49,w=64,line=False),
     'boulder':spr(50,w=20),'ruka':spr(51,w=50),'shed':spr(52,w=32),'arch':spr(55,w=24),'sign':spr(56,w=18),'cage':spr(57,w=32,line=False),
     'chest':spr(58,w=16),'chest_open':spr(59,w=16),'log':spr(62,w=26),'stone':spr(63,h=20),'bush':spr(64,w=20),'thicket':spr(65,w=22),
     'sludge':spr(66,w=22,line=False),'machine':spr(67,w=30),'fgate':spr(68,w=28),'nest':spr(61,h=30)}

def encode(im,n=48):
    arr=np.asarray(im);op=arr[...,3]>0
    if not op.any():return {'pal':{},'f':[['.']]}
    px=arr[op][:,:3]
    q=Image.fromarray(px.reshape(1,-1,3)).quantize(min(n,len(CH)),method=Image.Quantize.MEDIANCUT)
    pal=np.array(q.getpalette()[:min(n,len(CH))*3]).reshape(-1,3).astype(int)
    idx=((arr[...,None,:3].astype(int)-pal[None,None])**2).sum(-1).argmin(-1)
    rows=[''.join(CH[idx[y,x]] if op[y,x] else '.' for x in range(arr.shape[1])) for y in range(arr.shape[0])]
    used=sorted({c for row in rows for c in row if c!='.'},key=CH.index)
    return {'pal':{c:'#%02x%02x%02x'%tuple(pal[CH.index(c)]) for c in used},'f':[rows]}
D={'tex':{k:encode(v,24) for k,v in TEX.items()},'spr':{k:encode(v) for k,v in SPR.items()}}
js='/* Wallmapu tileset, cut from art/world/tileset.png by tools/world_art.py (do not edit by hand) */\nconst WORLDART='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n'
open(OUT,'w',encoding='utf-8').write(js)
print('wrote',OUT,len(js)//1024,'KB')
# a contact sheet to look at
ims=list(TEX.values())+list(SPR.values());W=sum(i.width+4 for i in ims);H=max(i.height for i in ims)
c=Image.new('RGBA',(W,H),(60,90,60,255));x=0
for i in ims:c.alpha_composite(i,(x,H-i.height));x+=i.width+4
c.resize((c.width*2,c.height*2),Image.NEAREST).save('/tmp/worldart.png')
