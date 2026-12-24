"""Brandon's 18 enemies drawn from four sides (24 Dec 2026): art/foes360/<id>.png, 4 x 4 on magenta, rows front, back, left, right.
1) art/foes/<id>.png: a 2 x 2 battle sheet (idle, idle 2, attack, hurt) made from the right-facing row, so tools/foes_art.py and
   tools/hd_battle.py treat them like every other creature.  The attack leans in and the hurt pose leans back.
2) src/foe360.js: the sixteen map frames of each at twice the map's size, one WebP strip per enemy (drawFoe360, src/foes18.js).
Run this first, then foes_art.py and hd_battle.py."""
import os,sys,io,json,base64
import numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import foes_art as F
D=os.path.join(F.ROOT,'art','foes360')
#      map height (game px), flies, lean in degrees (0: the sheet has its own raised pose)
SPEC={'chonchon':(22,1,9),'anchumallen':(23,1,10),'kuruf':(27,1,10),'pichepanilwe':(28,0,8),'barrilfotra':(26,0,7),'fitrunulmen':(30,1,9),'fbarril':(22,0,6),'plastikoche':(31,0,8),
      'motosierra':(29,0,8),'lamilla':(26,1,10),'koynawe':(20,0,6),'trufkenche':(30,0,8),'papelife':(27,1,9),'diwmen':(21,1,10),'pidwin':(25,0,0),'newen':(26,1,10),'dewu':(18,0,6),'buldoser':(38,0,4)}
def turn(im,deg,dx=0):
    P=48;c=Image.new('RGBA',(im.width+2*P,im.height+2*P),(0,0,0,0));c.paste(im,(P,P),im);x0,y0,x1,y1=F.bbox(im)
    if deg:c=c.rotate(deg,Image.NEAREST,center=(P+(x0+x1)/2,P+y1))
    o=Image.new('RGBA',c.size,(0,0,0,0));o.paste(c,(dx,0),c);return o
def sink(im):
    a=np.asarray(im).copy();b=a.copy();_,y0,_,y1=F.bbox(im);s=y0+int((y1-y0)*.62);k=5;b[y0+k:s+k]=a[y0:s];b[y0:y0+k]=0;return Image.fromarray(b,'RGBA')
def main():
    out={};tot=0
    for n,(h,fly,lean) in SPEC.items():
        c=F.cells(os.path.join(D,n+'.png'),4,4);r=c[3]
        fr=[r[0],r[2] if fly else sink(r[0]),r[1],r[0]]
        if n=='pidwin':fr=[r[0],r[3],r[1],r[3]]
        q=[turn(fr[0],0),turn(fr[1],0),turn(fr[2],-lean,14),turn(fr[3],lean*1.2 if n!='pidwin' else 6,-8)]
        w,hh=q[0].size;S=Image.new('RGB',(w*2,hh*2),(255,0,255))
        for i,f in enumerate(q):S.paste(f,(i%2*w,i//2*hh),f)
        S.save(os.path.join(F.FO,n+'.png'))
        x0,y0,x1,y1=F.bbox(c[0][0]);s=2*h/(y1-y0);fs=[]
        for row in c:fs+=F.frameset(row,s)
        W=max(f.width for f in fs);H=max(f.height for f in fs);W+=W%2;H+=H%2;T=Image.new('RGBA',(W*4,H*4),(0,0,0,0))
        for i,f in enumerate(fs):T.paste(f,(i%4*W+(W-f.width)//2,i//4*H+H-f.height),f)
        b=io.BytesIO();T.save(b,'WEBP',lossless=True,method=6);tot+=len(b.getvalue());out[n]={'w':W,'h':H,'fly':fly,'s':'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()};T.save('/tmp/t/f360_%s.png'%n)
        print(n,W,H,len(b.getvalue())//1024,'KB')
    open(os.path.join(F.ROOT,'src','foe360.js'),'w').write('/* map frames of the four-sided enemies, made by tools/foes360.py (do not edit by hand) */\nconst FOE360='+json.dumps(out,separators=(',',':'))+';\n');print(tot//1024,'KB')
main()
