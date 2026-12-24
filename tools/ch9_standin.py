"""Varela's suit, until Brandon's sheet arrives (art/foes/varela.png): his own logging mech in ivory enamel with teal light.
Do not run this after the real sheet is in place."""
import os,sys
import numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import foes_art as F
def ramp(l,cols):
    c=np.array([[int(h[i:i+2],16) for i in (1,3,5)] for h in cols],float);t=np.clip(l,0,.9999)*(len(cols)-1);i=t.astype(int);f=(t-i)[...,None];return c[i]*(1-f)+c[i+1]*f
a=np.asarray(Image.open(os.path.join(F.FO,'motosierra.png')).convert('RGB')).astype(float);r,g,b=a[...,0],a[...,1],a[...,2];bg=(np.minimum(r,b)-g>60);l=(a@[.3,.59,.11])/255;o=a.copy()
warm=(r>b+55)&(l>.3)&~bg;o[~bg]=ramp(np.clip(l*1.75,0,1),['#0c1216','#38464c','#8a989a','#d4d4c8','#f8f4e6','#ffffff'])[~bg];o[warm]=ramp(np.clip(l*1.3,0,1),['#06302c','#14806e','#38d8b4','#c0fff0'])[warm];o[bg]=(255,0,255)
Image.fromarray(o.clip(0,255).astype(np.uint8)).save(os.path.join(F.FO,'varela.png'))
