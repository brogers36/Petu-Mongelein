"""Chapter 7 stand-ins made from finished art of the game (so the pixels, light and texture are already right): Don Cardenillo from
Katrün Lewfü in copper and verdigris, the relave (tailings mud) from the small fotra.  When Brandon's Gemini sheets arrive they
replace art/foes/cardenillo.png and relave.png; do not run this afterwards.  Run: python3 tools/ch7_standin.py"""
import os,numpy as np
from PIL import Image
from scipy import ndimage as nd
F=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'art','foes')
def ramp(l,cols):
    c=np.array([[int(h[i:i+2],16) for i in (1,3,5)] for h in cols],float);t=np.clip(l,0,.9999)*(len(cols)-1);i=t.astype(int);f=(t-i)[...,None];return c[i]*(1-f)+c[i+1]*f
def make(src,dst,fn):
    a=np.asarray(Image.open(os.path.join(F,src)).convert('RGB')).astype(float);bg=(np.minimum(a[...,0],a[...,2])-a[...,1]>60);l=(a@[.3,.59,.11])/255
    o=fn(a,l);o[bg]=(255,0,255);Image.fromarray(o.clip(0,255).astype(np.uint8)).save(os.path.join(F,dst))
rng=np.random.default_rng(7)
def cop(a,l):
    H,W=l.shape;n=nd.gaussian_filter(rng.random((H//4+1,W//4+1)),2.2);n=(n-n.min())/(n.max()-n.min());n=np.kron(n,np.ones((4,4)))[:H,:W]
    L=np.clip((l-.04)*1.35,0,1);cu=ramp(L,['#160a08','#4a2114','#8a4422','#c06a34','#e89a58','#ffd8a0']);gr=ramp(L,['#08140f','#17453a','#2c7a64','#4cae8c','#8cd8b4','#dcfae6'])
    w=np.clip((n-.42)*7,0,1)[...,None];o=cu*(1-w)+gr*w
    blue=(a[...,2]>a[...,0]+28)&(a[...,2]>90);o[blue]=ramp(np.clip(l[blue]*1.1,0,1),['#0a2008','#2c6a18','#6cc030','#d0ff80'])
    return o
def rel(a,l):
    sat=(a.max(-1)-a.min(-1))>70;o=ramp(np.clip(l*1.9,0,1),['#0a120e','#22342a','#44604a','#6e9468','#a8c890','#e8f8d0']);white=l>.62;o[white]=a[white];return o
make('katrun.png','cardenillo.png',cop);make('pichifotra.png','relave.png',rel)
