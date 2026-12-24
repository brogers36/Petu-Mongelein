"""Chapter 8 stand-ins made from finished art of the game: Don Perfecto from the kosechadora (white enamel, mint lights), the podador
from the drone.  Brandon's Gemini sheets will replace art/foes/perfecto.png and podador.png; do not run this afterwards."""
import os,numpy as np
from PIL import Image
F=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'art','foes')
def ramp(l,cols):
    c=np.array([[int(h[i:i+2],16) for i in (1,3,5)] for h in cols],float);t=np.clip(l,0,.9999)*(len(cols)-1);i=t.astype(int);f=(t-i)[...,None];return c[i]*(1-f)+c[i+1]*f
WH=['#10181c','#3a4a52','#7c929a','#b8cad0','#e6f0f0','#ffffff'];MI=['#04201a','#0c6a54','#28c098','#90f8d8','#f0fffa']
def make(src,dst,body):
    a=np.asarray(Image.open(os.path.join(F,src)).convert('RGB')).astype(float);r,g,b=a[...,0],a[...,1],a[...,2];bg=(np.minimum(r,b)-g>60);l=(a@[.3,.59,.11])/255;o=a.copy()
    m=body(r,g,b);o[m]=ramp(np.clip(l*1.5,0,1),WH)[m];red=(r>g+55)&(r>b+45)&~m;o[red]=ramp(np.clip(l*1.9,0,1),MI)[red];o[bg]=(255,0,255);Image.fromarray(o.clip(0,255).astype(np.uint8)).save(os.path.join(F,dst))
make('kosechadora.png','perfecto.png',lambda r,g,b:(r>b+28)&(r<g+75)&(r>60));make('dron.png','podador.png',lambda r,g,b:(abs(r-g)<26)&(abs(b-g)<34)&(r>34))
"""Varela: the old man of the towns in an ivory coat, a teal scarf and charcoal trousers"""
from matplotlib.colors import rgb_to_hsv
S=os.path.join(os.path.dirname(F),'sheets');a=np.asarray(Image.open(os.path.join(S,'t_abuelo.png')).convert('RGB')).astype(float);H=a.shape[0];r,g,b=a[...,0],a[...,1],a[...,2];bg=(np.minimum(r,b)-g>60);l=(a@[.3,.59,.11])/255
h=rgb_to_hsv(np.clip(a,0,255)/255);hu=h[...,0]*360;o=a.copy();fy=(np.arange(H)%(H/3))/(H/3);fy=np.repeat(fy[:,None],a.shape[1],1)
blue=(hu>200)&(hu<250)&(h[...,1]>.2)&~bg&(fy>.2);o[blue]=ramp(np.clip(l*2.6+.1,0,1),['#3a3a44','#9a9490','#d8d0c0','#f4eee0','#ffffff'])[blue]
red=((hu>330)|(hu<8))&(h[...,1]>.35)&~bg&(fy<.6);o[red]=ramp(np.clip(l*2.2,0,1),['#0a2a2a','#146a62','#2ca890','#90e8d0'])[red]
br=(hu>14)&(hu<40)&(h[...,1]>.25)&(h[...,1]<.7)&(h[...,2]<.55)&~bg&(fy>.6);o[br]=ramp(np.clip(l*1.8,0,1),['#14141a','#2c2e38','#4a4e5a','#747a88'])[br]
o[bg]=(255,0,255);Image.fromarray(o.clip(0,255).astype(np.uint8)).save(os.path.join(S,'t_varela.png'))
