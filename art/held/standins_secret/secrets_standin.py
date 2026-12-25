"""Stand-ins for the secret bosses, from finished art of the game (Brandon's sheets will replace art/foes/fnewen, kuyulm, chadikoy, tromu .png; do not run this afterwards)."""
import os,sys
import numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import foes_art as F
def ramp(l,cols):
    c=np.array([[int(h[i:i+2],16) for i in (1,3,5)] for h in cols],float);t=np.clip(l,0,.9999)*(len(cols)-1);i=t.astype(int);f=(t-i)[...,None];return c[i]*(1-f)+c[i+1]*f
def make(src,dst,fn):
    a=np.asarray(Image.open(os.path.join(F.FO,src+'.png')).convert('RGB')).astype(float);r,g,b=a[...,0],a[...,1],a[...,2];bg=(np.minimum(r,b)-g>60);l=(a@[.3,.59,.11])/255;o=fn(a,r,g,b,l);o[bg]=(255,0,255)
    Image.fromarray(o.clip(0,255).astype(np.uint8)).save(os.path.join(F.FO,dst+'.png'))
def two(k1,c1,m2,c2):
    def f(a,r,g,b,l):
        o=ramp(np.clip(l*k1,0,1),c1);m=m2(r,g,b,l);o[m]=ramp(np.clip(l*1.25,0,1),c2)[m];return o
    return f
make('newen','fnewen',two(1.5,['#0e1a1c','#1e3c40','#3a6a6a','#7aa494','#d8e4c0'],lambda r,g,b,l:(r>b+30)&(l>.3),['#5a2008','#c85a18','#f8a040','#fff0c0']))
make('pichepanilwe','kuyulm',two(1.25,['#08080c','#16161e','#2a2a34','#4a4a58','#9090a0'],lambda r,g,b,l:((r>b+70)&(l>.35))|((b>r+40)&(l>.4)),['#5a1004','#d83a10','#ff9a28','#fff4b0']))
make('koynawe','chadikoy',two(1.35,['#101c24','#2c4a58','#6a98a8','#c4e0e4','#ffffff'],lambda r,g,b,l:(r>b+110)&(g>110)&(l>.5),['#1a4a08','#58b818','#b8ff50','#f8ffd8']))
make('azogue','tromu',two(1.2,['#1c1c40','#3a3a78','#6a6cb4','#a8b0e4','#eef2ff'],lambda r,g,b,l:(r>b+30)&(g>b+20)&(l>.4),['#0a4a5a','#18b8d8','#90f8ff','#ffffff']))
