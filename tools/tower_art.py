"""The living tower of Chapter 9: stand-in art made in code until Brandon's sheets exist (Dec 25, 2026).
  art/tower/strip.png       the whole facade, 380 x 4840 px (twice the game's size), top = crown
  art/foes/t{wun,ponon,nge,longko}.png   the four organs as 2 x 2 magenta sheets, the same format as every other enemy sheet
  art/tower/obj_*.png       objects for the inside floors
-> src/towerart.js (strip and objects; the organs go through tools/foes_art.py and tools/hd_battle.py like every enemy)
A real sheet from Brandon simply replaces the file of the same name: run this with --pack to rebuild src/towerart.js without redrawing.
Run: python3 tools/tower_art.py [--pack]"""
import os,sys,io,json,base64,math
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));OUT=os.path.join(ROOT,'art','tower');FO=os.path.join(ROOT,'art','foes')
BAY=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16
hx=lambda s:np.array([int(s[i:i+2],16) for i in(1,3,5)],float)
R={'bone':['#3c4450','#66707c','#96a0a6','#c4cac8','#e8eae0','#fffdf2'],'steel':['#1a222e','#2e3a4a','#4a5a6c','#70849a','#a0b4c4','#d8e6ee'],'glass':['#081622','#0e2436','#163a52','#225a74','#3a869c','#8ad0d8'],
   'vein':['#06302e','#0c5650','#148478','#28b8a4','#6ae8d0','#d4fff2'],'flesh':['#3a0c14','#6a1620','#9c2830','#c84a46','#e88070','#ffc4ac'],'gold':['#4a2c08','#84541a','#b8842c','#e0b448','#f8dc7c','#fff8cc'],
   'dark':['#07090f','#0e121c','#181e2c','#262e40','#38445a','#506078'],'red':['#34060a','#64101a','#a41c24','#dc3830','#f87850','#ffd0a0'],'rust':['#2c1410','#52281a','#7e4226','#aa6236','#d08c54','#f0c08c'],
   'white':['#5c6a78','#8c9aa6','#b8c4ca','#dce4e4','#f4f8f4','#ffffff'],'green':['#10260e','#1e4418','#336a26','#52923a','#80bc56','#c0e890'],'lit':['#5a3a10','#9a6a20','#d8a438','#f8d468','#fff0a8','#fffce0']}
OL=hx('#0a0c14')
class Cv:
    def __init__(s,w,h):s.w,s.h=w,h;s.c=np.zeros((h,w,3));s.a=np.zeros((h,w),bool)
    def mask(s,fn,box=None):
        """fn(draw,k) draws in white at k times the size; the edge comes out crisp"""
        k=3;im=Image.new('L',(s.w*k,s.h*k),0);fn(ImageDraw.Draw(im),k);return np.asarray(im.resize((s.w,s.h),Image.BOX))>127
    def blob(s,m,ramp,r=8,ol=1,hi=0.,tex=.0,seed=1,flat=None,clip=None):
        """a lit volume: height from the distance to the edge, light from the upper left, dithered onto a colour ramp"""
        if clip is not None:m=m&clip
        if not m.any():return
        ys,xs=np.nonzero(m);p=r+4;y0,y1,x0,x1=max(0,ys.min()-p),min(s.h,ys.max()+p),max(0,xs.min()-p),min(s.w,xs.max()+p);q=m[y0:y1,x0:x1]
        d=np.minimum(nd.distance_transform_edt(np.pad(q,1))[1:-1,1:-1],r)/r;z=nd.gaussian_filter(np.sqrt(1-(1-d)**2)*r,max(.8,r*.16));gy,gx=np.gradient(z);n=np.sqrt(gx*gx+gy*gy+1)
        l=(.52*gx+.66*gy+.62)/n                                       # z grows inwards: on the upper left edge the slope faces the light
        v=.16+.62*np.clip(l,0,1.25)+hi
        if flat is not None:v=v*0+flat
        if tex:v=v+tex*(nd.gaussian_filter(np.random.default_rng(seed).random(q.shape),1.3)-.5)*4
        Y,X=np.mgrid[y0:y1,x0:x1];R6=np.array([hx(c) for c in R[ramp]]) if isinstance(ramp,str) else np.array([hx(c) for c in ramp])
        i=np.clip(np.floor(v*len(R6)+(BAY[Y%4,X%4]-.5)*.55),0,len(R6)-1).astype(int);c=R6[i]
        if ol:
            e=nd.binary_dilation(m[y0:y1,x0:x1],iterations=ol)&~q;s.c[y0:y1,x0:x1][e]=OL;s.a[y0:y1,x0:x1]|=e
        s.c[y0:y1,x0:x1][q]=c[q];s.a[y0:y1,x0:x1]|=q
    def el(s,x,y,rx,ry,ramp,**k):s.blob(s.mask(lambda d,q:d.ellipse([(x-rx)*q,(y-ry)*q,(x+rx)*q,(y+ry)*q],fill=255)),ramp,**k)
    def re(s,x,y,w,h,ramp,rad=0,**k):s.blob(s.mask(lambda d,q:d.rounded_rectangle([x*q,y*q,(x+w)*q-1,(y+h)*q-1],rad*q,fill=255)),ramp,**k)
    def po(s,pts,ramp,**k):s.blob(s.mask(lambda d,q:d.polygon([(a*q,b*q) for a,b in pts],fill=255)),ramp,**k)
    def tube(s,pts,w,ramp,**k):
        def f(d,q):
            P=[(a*q,b*q) for a,b in pts];d.line(P,fill=255,width=int(w*q),joint='curve');[d.ellipse([a-w*q/2,b-w*q/2,a+w*q/2,b+w*q/2],fill=255) for a,b in P]
        k.setdefault('r',max(2,int(w/2)));s.blob(s.mask(f),ramp,**k)
    def px(s,x,y,w,h,col):x,y,w,h=int(x),int(y),int(w),int(h);x0,y0=max(0,x),max(0,y);s.c[y0:max(y0,y+h),x0:max(x0,x+w)]=hx(col);s.a[y0:max(y0,y+h),x0:max(x0,x+w)]=1
    def im(s):return Image.fromarray(np.dstack([s.c,s.a*255]).clip(0,255).astype(np.uint8),'RGBA')
def curve(a,b,c,d,n=22):return [((1-t)**3*a[0]+3*(1-t)**2*t*b[0]+3*(1-t)*t*t*c[0]+t**3*d[0],(1-t)**3*a[1]+3*(1-t)**2*t*b[1]+3*(1-t)*t*t*c[1]+t**3*d[1]) for t in np.linspace(0,1,n)]
# ------------------------------------------------------------------ the facade, in pieces of 484 px
W,H=380,4840;LED=[]
ORG={'longko':(0,560),'nge':(1930,2310),'ponon':(3290,3670),'wun':(4450,4840)}
def half(y):
    """half the width of the body at height y: broad foot, waist, chest, neck"""
    k=[(0,96),(120,120),(420,150),(640,132),(900,146),(1900,150),(2120,172),(2360,152),(3250,158),(3480,182),(3700,160),(4350,164),(4560,186),(4840,190)]
    return float(np.interp(y,[a for a,_ in k],[b for _,b in k]))
def strip():
    out=Image.new('RGBA',(W,H),(0,0,0,0));PH=484;rng=np.random.default_rng(5)
    ribs=[-1,-.62,-.21,.21,.62,1]
    lit=rng.random((400,12));stain=[(rng.integers(20,360),rng.integers(600,4400),rng.integers(30,120)) for _ in range(46)]
    wav=lambda y,i:5*math.sin(y/150+i*1.7)+2.4*math.sin(y/47+i)
    V=[]                                                                              # the great veins
    for i,(x,am,ph) in enumerate([(-.42,40,0),(.40,46,2),(.02,60,4)]):V.append([(190+x*half(y)*1+am*math.sin(y/210+ph)+12*math.sin(y/61+ph),y) for y in range(-20,H+21,14)])
    for part in range(0,H,PH):
        pad=30;c=Cv(W,PH+pad*2);oy=part-pad;f=lambda y:y-oy
        ys=list(range(oy-8,oy+PH+pad*2+9,8));body=[(190-half(y)+3*math.sin(y/90),f(y)) for y in ys]+[(190+half(y)+3*math.sin(y/90+2),f(y)) for y in ys[::-1]]
        bm=c.mask(lambda d,q:d.polygon([(a*q,b*q) for a,b in body],fill=255));c.blob(bm,'dark',r=26,tex=.05,seed=part)
        # windows
        for r in range(int(oy//26)-1,int((oy+PH+60)//26)+1):
            y=r*26
            if y<150:continue
            hw=half(y+12)
            for k in range(5):
                xa,xb=190+ribs[k]*hw+wav(y,k)+7,190+ribs[k+1]*hw+wav(y,k+1)-7;n=2 if xb-xa>34 else 1;ww=(xb-xa)/n
                for j in range(n):
                    X=int(xa+j*ww)+2;w=int(ww)-4;Y=int(f(y))+5;h=17
                    if w<7 or Y<0 or Y+h>c.h:continue
                    v=lit[r%400,(k*2+j)%12];c.px(X-1,Y-1,w+2,h+2,'#05070c')
                    if v<.13:
                        P=R['lit'];c.px(X,Y,w,h,P[2]);c.px(X,Y,w,6,P[3]);c.px(X+1,Y+1,w-2,2,P[4]);c.px(X+w*.3,Y+8,4,9,'#4a2c14');c.px(X+w*.3,Y+5,4,4,'#4a2c14')         # somebody still at work
                    elif v<.22:P=R['vein'];c.px(X,Y,w,h,P[1]);c.px(X,Y,w,8,P[2]);c.px(X+2,Y+3,w-4,2,P[4]);c.px(X+2,Y+8,w-7,1,P[3]);c.px(X+2,Y+11,w-5,1,P[3])                   # a screen
                    else:
                        P=R['glass'];t=int(v*7)%2;c.px(X,Y,w,h,P[1]);c.px(X,Y,w,5,P[2+t]);c.px(X,Y,w,1,P[4]);
                        for q in range(6):c.px(X+w-4-q,Y+3+q*2,min(4,w-2),2,P[2+t]) if X+w-4-q>X else None
                        c.px(X,Y+h-2,w,2,P[0])
                    c.px(X,Y+h,w,2,'#4a5a6c')
        # stains and patches
        for (sx,sy,l) in stain:
            if oy-l<sy<oy+PH+60:
                for q in range(int(l)):
                    if 0<=f(sy+q)<c.h and (q*7+sx)%5<4:
                        X=int(sx+2*math.sin(q/9));w=1+int(3*(1-q/l));s=np.s_[int(f(sy+q)),X:X+w];c.c[s]=c.c[s]*.62+hx('#2c1410')*.38
        # ribs of pale concrete, bent like bone
        for i,rb in enumerate(ribs):
            L=[(190+rb*half(y)*(.985 if abs(rb)==1 else 1)+wav(y,i),f(y)) for y in ys];c.tube(L,15 if abs(rb)==1 else 12,'bone',tex=.05,seed=part+i,clip=None)
            for y in range(int(oy//52)*52,oy+PH+60,52):
                if 0<f(y)<c.h:x=190+rb*half(y)+wav(y,i);c.el(x,f(y),9 if abs(rb)<1 else 11,5,'bone',r=5)                                                                     # knuckles
        # ledges every 180 px: a place to rest
        for y in range(760,4400,180):
            if any(a-40<y<b+20 for a,b in ORG.values()):continue
            if part==0 or not -20<f(y)<c.h+20:
                if -20<f(y)<c.h+20:pass
                else:continue
            hw=half(y);c.re(190-hw-10,f(y)-5,hw*2+20,13,'white',rad=5,r=5);c.re(190-hw-6,f(y)+8,hw*2+12,6,'steel',rad=2,r=3)
            for x in range(int(190-hw),int(190+hw),22):c.re(x,f(y)-17,3,13,'steel',r=1)
            c.re(190-hw-6,f(y)-20,hw*2+12,4,'steel',rad=2,r=2)
            if y not in LED:LED.append(y)
        # veins over everything
        for i,v in enumerate(V):
            L=[(x,f(y)) for x,y in v if oy-30<y<oy+PH+pad*2+30];c.tube(L,[13,11,8][i],'vein',tex=.03,seed=part+20+i)
            for x,y in v[::9]:
                if oy<y<oy+PH+60:
                    dr=1 if (int(y/14)+i)%2 else -1;c.tube(curve((x,f(y)),(x+dr*16,f(y)-10),(x+dr*26,f(y)-30),(x+dr*46,f(y)-38),10),4,'vein',clip=bm);c.re(x-9,f(y)-4,18,8,'steel',rad=3,r=3)
        # machines on the skin
        for q in range(4):
            y=part+60+q*118+(part//PH%3)*22;x=190+[-.8,.42,.8,-.4][(q+part//PH)%4]*half(y)
            if y<700 or any(a-30<y<b+30 for a,b in ORG.values()) or any(abs(y-l)<34 for l in range(760,4400,180)):continue
            c.re(x-17,f(y)-12,34,25,'steel',rad=3,r=4);c.el(x-4,f(y)+1,9,9,'dark',r=4);[c.tube([(x-4,f(y)+1),(x-4+8*math.cos(a+q),f(y)+1+8*math.sin(a+q))],2.6,'steel',ol=0) for a in(0,2.1,4.2)];c.px(x+9,f(y)-7,4,2,'#f05838');c.px(x+9,f(y)-2,4,2,'#60e0a0')
        im=c.im().crop((0,pad,W,pad+min(PH,H-part)));out.paste(im,(0,part))
    # the neck: the body starts under the head, with a terrace
    a=np.asarray(out).copy();a[:530]=0;out=Image.fromarray(a);c=Cv(W,80);hw=half(530);c.re(190-hw-12,34,hw*2+24,16,'white',rad=6,r=6);c.re(190-hw-6,50,hw*2+12,8,'steel',rad=3,r=4);p=c.im();out.alpha_composite(p,(0,500));out.save(os.path.join(OUT,'strip.png'));print('strip',out.size,'ledges',len(LED))
# ------------------------------------------------------------------ the four organs
S=512
def sheet(name,fn):
    im=Image.new('RGB',(S*2,S*2),(255,0,255))
    for i in range(4):
        c=Cv(S,S);fn(c,i);p=c.im();im.paste(p,(i%2*S,i//2*S),p)
    im.save(os.path.join(FO,name+'.png'));print(name)
def spark(c,x,y,r,ramp='lit',n=7,seed=1):
    g=np.random.default_rng(seed);a0=g.random()*6
    for i in range(n):
        a=a0+i*6.283/n;l=r*(.6+g.random()*.6);c.po([(x+math.cos(a-.25)*r*.2,y+math.sin(a-.25)*r*.2),(x+math.cos(a)*l,y+math.sin(a)*l),(x+math.cos(a+.25)*r*.2,y+math.sin(a+.25)*r*.2)],ramp,r=3)
def crack(c,x,y,n,s,seed):
    g=np.random.default_rng(seed);a=g.random()*6;P=[(x,y)]
    for _ in range(n):a+=(g.random()-.5)*1.7;x+=math.cos(a)*s;y+=math.sin(a)*s;P.append((x,y))
    c.tube(P,3.4,'dark',ol=0,flat=.05)
def wun(c,i):
    op=[.55,.42,1.,.7][i];cx,cy=256,276;rx,ry=170,70+62*op;tl=0 if i<3 else .10
    P=lambda a,k=1.:(cx+math.cos(a)*rx*k+math.sin(a)*ry*k*tl,cy+math.sin(a)*ry*k-math.cos(a)*rx*k*tl)
    c.po([(60,150),(452,150),(474,196),(38,196)],'white',r=10);c.re(92,118,328,44,'steel',rad=10,r=9);c.re(104,126,304,28,'dark',rad=6,r=5)
    for k,x in enumerate(range(118,398,20)):c.re(x,132,12,16,'vein' if (k+i)%5 else 'red',rad=2,r=3,ol=0,hi=.15)                                                             # the sign: lit letters nobody can read
    for sx in(-1,1):c.tube(curve((cx+sx*196,196),(cx+sx*236,260),(cx+sx*224,350),(cx+sx*170,424)),30,'bone',tex=.05)
    c.po([P(a,1.17) for a in np.linspace(0,6.283,60)],'bone',r=17,tex=.05);c.po([P(a) for a in np.linspace(0,6.283,60)],'flesh',r=26)
    c.po([(P(a,.82)[0],P(a,.82)[1]+4) for a in np.linspace(0,6.283,60)],'dark',r=22,hi=-.12)
    inn=c.mask(lambda d,q:d.polygon([(P(a,.99)[0]*q,P(a,.99)[1]*q) for a in np.linspace(0,6.283,60)],fill=255))
    for sx,l in((-1,.5),(1,.5),(-.5,.62),(.5,.62)):c.tube([(cx+sx*52,cy-ry*.8),(cx+sx*50,cy-ry*l)],3,'steel',ol=0);c.el(cx+sx*50,cy-ry*l+4,8,6,'lit',r=5,hi=.2)
    for q in range(4):c.tube([(cx-50+q*8,cy-ry*.1+q*13*op),(cx+50-q*8,cy-ry*.1+q*13*op)],2,'flesh',ol=0,flat=.2)                                                             # stairs going down
    tw=1.5 if i==2 else 1.;c.blob(c.mask(lambda d,q:d.polygon([((cx-22)*q,(cy-ry*.2)*q),((cx+22)*q,(cy-ry*.2)*q),((cx+84)*q,(cy+ry*tw)*q),((cx+58)*q,(cy+ry*tw+26)*q),((cx-58)*q,(cy+ry*tw+26)*q),((cx-84)*q,(cy+ry*tw)*q)],fill=255)),'red',r=20,clip=None if i==2 else inn)      # the red carpet is its tongue
    c.tube([(cx,cy-ry*.1),(cx,cy+ry*tw*.92)],4,'red',ol=0,flat=.2);
    for sx in(-1,1):c.tube([(cx+sx*18,cy-ry*.12),(cx+sx*66,cy+ry*tw*.95)],4,'gold',ol=0,clip=None if i==2 else inn)
    miss={3:(2,5,9)}.get(i,())
    for up in(1,0):
        for k in range(9):
            if up==0 and 3<=k<=5:continue
            if i==3 and k+(0 if up else 5) in miss:continue
            a=(math.pi*(1.10+.10*k) if up else math.pi*(.90-.10*k));x,y=P(a,.98);h=(34+10*(k%2))*(.7+.3*op)*(1 if up else -1);w=13-(k in(0,8))*4
            c.po([(x-w,y-6*(1 if up else -1)),(x+w,y-6*(1 if up else -1)),(x+w*.8,y+h*.8),(x+w*.3,y+h),(x-w*.3,y+h),(x-w*.8,y+h*.8)],'white',r=7);c.px(x-w+4,y+(4 if up else -9),2*w-9,2,'#8c9aa6')
    for k in range(10):
        a=k*6.283/10+.3;x,y=P(a,1.09);c.el(x,y,6,6,'steel',r=4)
    for sx in(-1,1):c.tube(curve((cx+sx*150,440),(cx+sx*200,410),(cx+sx*170,330),(cx+sx*214,300)),13,'vein')
    c.re(58,430,396,26,'white',rad=8,r=8);c.re(78,454,356,18,'steel',rad=5,r=6)
    if i==2:
        g=np.random.default_rng(3)
        for k in range(15):x,y=cx-150+k*21+g.random()*14,cy+ry*.1+(g.random()-.4)*180;q=g.random()*1.2-.6;c.po([(x-9*math.cos(q),y-12+9*math.sin(q)),(x+9,y-10),(x+9*math.cos(q),y+12),(x-10,y+10)],'white',r=3);c.px(x-5,y-4,9,1,'#506078');c.px(x-5,y,7,1,'#506078');c.px(x+1,y+4,4,3,'#c02020')
    if i==3:crack(c,120,210,7,13,4);crack(c,380,340,7,13,8);spark(c,400,170,26,seed=3);spark(c,110,380,20,seed=5)
def ponon(c,i):
    k=[1.,.80,.66,.88][i];cx,cy=256,262
    c.re(228,60,56,130,'steel',rad=14,r=14);[c.re(222,72+q*24,68,10,'bone',rad=5,r=5) for q in range(5)];c.tube([(256,180),(256,236)],26,'steel')
    for sx in(-1,1):c.tube(curve((256,210),(256+sx*30,214),(256+sx*60,220),(256+sx*92,240)),20,'steel')
    for sx in(-1,1):
        X=cx+sx*102;w,h=88*k,150*(.72+.28*k)
        pts=[(X+sx*w*(.22+.78*math.sin(max(0,min(1,t))*2.75+.25)**.8 if math.sin(t*2.75+.25)>0 else .2)*1.0,cy-h*.62+t*h*1.45) for t in np.linspace(0,1,22)]
        L=[(X-sx*w*.62,cy-h*.44),(X-sx*w*.2,cy-h*.68)]+pts+[(X-sx*w*.3,cy+h*.80),(X-sx*w*.66,cy+h*.5)]
        c.po(L,'flesh',r=34,tex=.06,seed=i+2);lm=c.mask(lambda d,q:d.polygon([(a*q,b*q) for a,b in L],fill=255))
        for q in range(9):
            y=cy-h*.55+q*h*.17;c.tube(curve((X-120,y+16),(X-40,y-10),(X+40,y-10),(X+120,y+16),14),4,'flesh',ol=0,flat=.12 if q%2 else .72,clip=lm)                      # bellows
        c.tube(curve((X-sx*60,cy-60),(X-sx*10,cy-50),(X+sx*10,cy+20),(X+sx*44,cy+70)),8,'vein',clip=lm);c.tube(curve((X-sx*10,cy-30),(X+sx*30,cy-40),(X+sx*40,cy-60),(X+sx*60,cy-70)),6,'vein',clip=lm);c.tube(curve((X-sx*4,cy),(X-sx*30,cy+40),(X-sx*20,cy+80),(X-sx*36,cy+110)),6,'vein',clip=lm)
        r=40;c.el(X,cy+6,r+9,r+9,'steel',r=9);c.el(X,cy+6,r,r,'dark',r=16,hi=-.1)
        for q in range(5):
            a=q*1.2566+i*.5;c.po([(X+math.cos(a)*9,cy+6+math.sin(a)*9),(X+math.cos(a-.35)*35,cy+6+math.sin(a-.35)*35),(X+math.cos(a+.25)*36,cy+6+math.sin(a+.25)*36)],'bone' if i!=3 or q!=1 else 'rust',r=6)
        c.el(X,cy+6,9,9,'gold',r=7)
    for q in range(5):                                                                 # the rib cage: white beams
        y=128+q*62;b=172+18*math.sin(q*.8+.4)
        if i==3 and q==2:continue
        for sx in(-1,1):c.tube(curve((256,y+4),(256+sx*b*.6,y-18),(256+sx*b*1.08,y+4),(256+sx*b*(1.02 if q<4 else .8),y+56),18),13,'bone',tex=.05)
    c.re(240,112,32,300,'bone',rad=10,r=11,tex=.05);[c.el(256,130+q*62,19,11,'bone',r=9) for q in range(5)]
    c.re(80,428,352,22,'white',rad=8,r=8)
    if i==2:
        for sx,y0 in((1,160),(1,230),(1,300),(1,370)):c.tube(curve((300,y0),(360,y0-22),(420,y0+16),(486,y0-8)),9,['#8cc0d0','#b4dce4','#d8f0f4','#f4fcff'],r=4);c.tube(curve((330,y0+22),(390,y0+6),(430,y0+34),(474,y0+22)),5,['#8cc0d0','#b4dce4','#d8f0f4','#f4fcff'],r=2)
    if i==3:spark(c,350,220,30,seed=2);crack(c,170,200,7,14,6);spark(c,150,350,20,seed=7);c.re(300,240,60,9,'bone',rad=4,r=4)
def eye(c,x,y,r,look,lid,ir='vein',ang=False,hurt=False):
    c.el(x,y,r*1.22,r*1.22,'steel',r=max(4,int(r*.2)));[c.el(x+math.cos(a)*r*1.11,y+math.sin(a)*r*1.11,max(2.4,r*.055),max(2.4,r*.055),'bone',r=2) for a in np.linspace(0,6.283,max(7,int(r/6)))[:-1]]
    c.el(x,y,r,r,'white',r=int(r*.75));em=c.mask(lambda d,q:d.ellipse([(x-r)*q,(y-r)*q,(x+r)*q,(y+r)*q],fill=255))
    for q in range(6 if r>30 else 0):a=q*1.05+.4;c.tube(curve((x+math.cos(a)*r,y+math.sin(a)*r),(x+math.cos(a+.1)*r*.86,y+math.sin(a+.1)*r*.86),(x+math.cos(a-.1)*r*.74,y+math.sin(a-.1)*r*.74),(x+math.cos(a+.06)*r*.62,y+math.sin(a+.06)*r*.62),8),2.6,'flesh',ol=0,flat=.5,clip=em)
    X,Y=x+look[0]*r*.34,y+look[1]*r*.34;c.el(X,Y,r*.56,r*.56,ir,r=int(max(4,r*.4)),clip=em)
    if r>30:[c.tube([(X+math.cos(a)*r*.26,Y+math.sin(a)*r*.26),(X+math.cos(a)*r*.5,Y+math.sin(a)*r*.5)],2.4,ir,ol=0,flat=.8,clip=em) for a in np.linspace(0,6.283,17)[:-1]]
    c.el(X,Y,r*.25,r*.27,'dark',r=6,flat=.02,clip=em);c.el(X-r*.17,Y-r*.2,r*.13,r*.11,'white',r=4,flat=.95,ol=0,clip=em)
    if hurt:crack(c,x-r*.5,y-r*.4,8,r*.17,int(r));crack(c,x+r*.2,y-r*.1,6,r*.17,int(r)+1)
    if lid>0:
        for up in(1,0):
            yy=y-r+2*r*lid*.5 if up else y+r-2*r*lid*.5;m=c.mask(lambda d,q:d.rectangle([(x-r*1.1)*q,((y-r*1.1) if up else yy)*q,(x+r*1.1)*q,(yy if up else (y+r*1.1))*q],fill=255));t=(yy-y)
            if ang and up:m=c.mask(lambda d,q:d.polygon([((x-r*1.1)*q,(y-r*1.1)*q),((x+r*1.1)*q,(y-r*1.1)*q),((x+r*1.1)*q,(yy+r*.3)*q),((x-r*1.1)*q,(yy-r*.24)*q)],fill=255))
            c.blob(m,'steel',r=int(max(5,r*.3)),clip=em)
            if r>30:
                for q in range(1,4):c.tube([(x-r,yy-(q*r*.13 if up else -q*r*.13)),(x+r,yy-(q*r*.13 if up else -q*r*.13))],2,'dark',ol=0,flat=.2,clip=m&em)
def nge(c,i):
    c.re(70,110,372,310,'steel',rad=60,r=30,tex=.04);c.re(92,132,328,266,'dark',rad=46,r=22)
    for a in np.linspace(0,6.283,9)[:-1]:c.tube(curve((256+math.cos(a)*108,262+math.sin(a)*100),(256+math.cos(a+.2)*140,262+math.sin(a+.2)*126),(256+math.cos(a)*165,262+math.sin(a)*140),(256+math.cos(a+.1)*188,262+math.sin(a+.1)*152)),12,'vein')
    for sx in(-1,1):c.tube(curve((256+sx*150,124),(256+sx*170,80),(256+sx*140,60),(256+sx*176,40)),11,'steel');c.re(256+sx*176-26,24,52,30,'white',rad=7,r=8);c.el(256+sx*176+(20 if sx>0 else -20),39,12,12,'dark',r=6);c.el(256+sx*176+(20 if sx>0 else -20),39,6,6,'red',r=4,hi=.2)
    lk=[(.7,.35),(.75,.3),(.9,.2),(-.4,-.5)][i];lid=[.22,.98,0,.45][i];ir='red' if i==2 else 'vein'
    P=[(112,176,30),(404,170,26),(108,332,24),(400,352,32),(256,400,20),(330,112,17),(188,108,20)]
    for q,(x,y,r) in enumerate(P):eye(c,x,y,r,[lk,(lk[0]*.6,lk[1]+.3)][q%2],[.3,.0,.5,.2,.4,0,.3][q] if i!=1 else [0,.98,.4,.98,0,.98,.4][q],ir,hurt=i==3 and q%2)
    eye(c,256,258,98,lk,lid,ir,ang=True,hurt=i==3)
    if i==2:
        for q in range(3):c.po([(300,250+q*7),(500,196+q*62),(500,226+q*62),(300,262+q*7)],'red',r=8,hi=.2);c.tube([(320,257+q*6),(496,211+q*62)],3,'lit',ol=0,flat=.9)
    if i==3:spark(c,410,150,28,seed=4);spark(c,96,360,22,seed=9)
    c.re(90,430,332,22,'white',rad=8,r=8)
def longko(c,i):
    op=[.35,.2,1.,.55][i]
    for sx in(-1,1):
        c.tube([(256+sx*150,230),(256+sx*206,210)],16,'steel');c.el(256+sx*208,206,16+14,44,'white',r=16);c.el(256+sx*212,206,18,32,'steel',r=12);c.tube([(256+sx*212,206),(256+sx*240,196)],5,'steel');c.el(256+sx*240,196,6,6,'red',r=4,hi=.2)       # dishes for ears
    c.po([(120,452),(98,300),(110,170),(150,118),(362,118),(402,170),(414,300),(392,452)],'bone',r=30,tex=.05)
    for x,h in((256,86),(206,62),(306,62),(164,40),(348,40)):c.po([(x-15,128),(x-4,124-h),(x+4,124-h),(x+15,128)],'gold',r=9);c.el(x,122-h,6,6,'red',r=5,hi=.1)                    # the crown of antennas
    c.re(134,116,244,26,'gold',rad=8,r=9);[c.el(152+q*26,129,6,6,'vein' if q%2 else 'red',r=5,hi=.12) for q in range(9)]
    for r in range(3):
        for q in range(8):c.re(146+q*28,150+r*13,18,8,'glass' if (q+r+i)%4 else 'lit',rad=1,r=3,ol=0)
    for sx in(-1,1):                                                                   # eyes: two corner windows
        yy=230;cl={0:.0,1:.45,2:-.15,3:.25}[i];P=[(256+sx*30,yy+16),(256+sx*52,yy-10+20*cl),(256+sx*132,yy-34+30*cl),(256+sx*140,yy+6),(256+sx*112,yy+30),(256+sx*58,yy+32)]
        c.po([(256+(x-256)*1.0+sx*(4 if abs(x-256)>80 else -8),y+(-9 if y<yy else 9)) for x,y in P],'dark',r=7);c.po(P,'red' if i==2 else 'vein',r=16,hi=.14);em=c.mask(lambda d,q:d.polygon([(a*q,b*q) for a,b in P],fill=255))
        if not(i==3 and sx>0):c.el(256+sx*82+8,yy+4,13,17,'dark',r=6,flat=.02,clip=em);c.el(256+sx*82+3,yy-3,4,4,'white',r=3,flat=.95,ol=0,clip=em)
        else:crack(c,256+sx*60,yy-6,9,11,5);crack(c,256+sx*110,yy+4,7,9,6)
        for q in(-.33,.33):c.tube([(256+sx*(86+q*80),yy-40),(256+sx*(84+q*76),yy+34)],3,'bone',clip=em)
        c.tube(curve((256+sx*20,yy-6),(256+sx*50,yy-34),(256+sx*96,yy-56),(256+sx*150,yy-52)),17,'bone',tex=.05)
    c.po([(240,232),(272,232),(286,300),(256,312),(226,300)],'bone',r=13);[c.re(238,250+q*13,36,5,'steel',rad=2,r=2) for q in range(4)]
    mh=26+66*op;my=340;c.re(150,my-10,212,mh+20,'steel',rad=20,r=10);c.re(160,my,192,mh,'dark',rad=14,r=12,hi=-.1);mm=c.mask(lambda d,q:d.rounded_rectangle([160*q,my*q,352*q,(my+mh)*q],14*q,fill=255))
    if op>.3:
        c.el(256,my+mh*.86,72,mh*.34,'red',r=14,clip=mm);c.re(176,my+mh*.42,160,7,'gold',rad=3,r=3,clip=mm);[c.re(186+q*30,my+mh*.42-13,14,14,'dark',rad=5,r=4,hi=.14,clip=mm) for q in range(5)]       # the board room, with its empty chairs
    for q in range(8):
        x=172+q*24;h=min(mh*.46,24)+(q%2)*4
        if i==3 and q in(2,5):continue
        c.po([(x-10,my-2),(x+10,my-2),(x+8,my+h),(x-8,my+h)],'white',r=6)
        if q not in(3,4) or op<.9:c.po([(x-9,my+mh+2),(x+9,my+mh+2),(x+7,my+mh-h*.72),(x-7,my+mh-h*.72)],'white',r=6)
    for sx in(-1,1):c.tube(curve((256+sx*128,452),(256+sx*150,390),(256+sx*112,330),(256+sx*146,280)),12,'vein');c.tube(curve((256+sx*132,372),(256+sx*106,360),(256+sx*110,330),(256+sx*96,318),10),6,'vein')
    if i==2:
        for q,(y0,l) in enumerate(((330,40),(372,0),(420,-40))):c.tube(curve((370,y0+20),(410,y0+10),(440,y0+30-l*.3),(500,y0+20-l)),10,'lit',r=5);c.tube(curve((380,y0+34),(420,y0+28),(450,y0+44),(490,y0+38-l)),5,'vein',r=2)
    if i==3:spark(c,360,236,32,seed=4);spark(c,150,330,22,seed=8);crack(c,140,170,8,13,3)
# ------------------------------------------------------------------ objects of the inside floors
def objs():
    def ob(n,w,h,fn):c=Cv(w,h);fn(c);c.im().save(os.path.join(OUT,'obj_'+n+'.png'))
    def desk(aw):
        def f(c):
            c.re(6,34,68,14,'white',rad=4,r=5);c.re(9,46,62,24,'steel',rad=3,r=5);c.re(28,8,34,24,'dark',rad=4,r=4);c.re(31,11,28,18,'vein' if not aw else 'glass',rad=2,r=5,ol=0,hi=0 if not aw else -.05);c.re(41,31,8,6,'steel',r=2)
            if not aw:c.tube(curve((44,10),(40,-4),(14,6),(12,34)),5,'vein');c.tube(curve((70,60),(80,50),(76,30),(64,20)),4,'vein')
            else:c.el(18,31,6,7,'gold',r=4);c.el(18,24,6,5,'green',r=4)
        return f
    ob('desk0',84,74,desk(0));ob('desk1',84,74,desk(1))
    def valve(o):
        def f(c):
            c.re(10,30,40,42,'steel',rad=5,r=7);c.re(4,64,52,12,'bone',rad=4,r=4);c.el(30,26,23,23,'red' if not o else 'green',r=8);c.el(30,26,14,14,'dark',r=6);[c.tube([(30,26),(30+math.cos(a+o*.4)*20,26+math.sin(a+o*.4)*20)],6,'red' if not o else 'green') for a in(0,1.571,3.142,4.712)];c.el(30,26,6,6,'gold',r=5)
        return f
    ob('valve0',60,78,valve(0));ob('valve1',60,78,valve(1))
    def post(o):
        def f(c):
            c.re(24,46,16,44,'steel',rad=3,r=5);c.re(12,82,40,12,'bone',rad=4,r=4);c.tube(curve((32,80),(14,70),(12,56),(26,48)),5,'vein');eye(c,32,28,22,(0,.3),.0 if not o else 1.,'red' if not o else 'green',False)
        return f
    ob('post0',64,96,post(0));ob('post1',64,96,post(1))
    def gate(k):
        def f(c):
            c.re(6,14,148,110,'bone',rad=26,r=14,tex=.05);c.re(22,30,116,96,'dark',rad=18,r=12);
            if k==0:
                c.re(28,96,104,28,'red',rad=6,r=8);[c.po([(x,30),(x+16,30),(x+12,58),(x+4,58)],'white',r=5) for x in range(28,126,18)]
            if k==1:c.el(80,78,42,42,'steel',r=9);c.el(80,78,34,34,'dark',r=12);[c.po([(80+math.cos(a)*7,78+math.sin(a)*7),(80+math.cos(a-.35)*30,78+math.sin(a-.35)*30),(80+math.cos(a+.3)*31,78+math.sin(a+.3)*31)],'bone',r=5) for a in np.linspace(0,6.283,6)[:-1]];c.el(80,78,8,8,'gold',r=6)
            if k==2:eye(c,80,78,38,(0,.4),.15,'red',True)
            c.re(50,2,60,16,'steel',rad=5,r=5);[c.re(56+q*10,6,6,7,'vein',ol=0,hi=.2,r=2) for q in range(5)]
        return f
    for k in range(3):ob('gate%d'%k,160,128,gate(k))
    def lift(c):c.re(4,4,72,88,'bone',rad=8,r=8);c.re(12,14,28,76,'steel',rad=2,r=6);c.re(41,14,28,76,'steel',rad=2,r=6);c.px(39,14,2,76,'#0a0c14');c.po([(40,1),(32,9),(48,9)],'vein',r=3,hi=.2)
    ob('lift',80,94,lift)
    def pill(c):c.re(8,4,32,86,'bone',rad=9,r=13,tex=.05);c.re(3,84,42,12,'bone',rad=5,r=5);c.re(3,2,42,12,'bone',rad=5,r=5);c.tube(curve((12,84),(34,64),(10,40),(34,14)),6,'vein')
    ob('pillar',48,98,pill)
    def part(c):c.re(2,6,28,50,'steel',rad=4,r=6);c.re(5,10,22,24,'glass',rad=2,r=6);c.px(6,40,20,2,'#70849a');c.px(6,45,20,2,'#70849a')
    ob('part',32,58,part)
    def gond(c):
        for x in(20,196):c.tube([(x,0),(x,66)],4,'steel')
        c.re(4,52,208,9,'steel',rad=3,r=4);[c.re(x,56,5,46,'steel',rad=1,r=2) for x in range(8,208,28)];c.re(2,96,212,20,'gold',rad=4,r=7);[c.po([(x,97),(x+10,97),(x+2,114),(x-8,114)],'dark',ol=0,flat=.12) for x in range(16,204,24)];c.re(2,114,212,8,'steel',rad=3,r=3)
    ob('gondola',216,124,gond)
def pack():
    def u(p,q=None):
        im=Image.open(p).convert('RGBA');b=io.BytesIO();im.save(b,'WEBP',**(dict(lossless=True) if q is None else dict(quality=q,alpha_quality=100)),method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
    o={'obj':{f[4:-4]:u(os.path.join(OUT,f)) for f in sorted(os.listdir(OUT)) if f.startswith('obj_')},'strip':u(os.path.join(OUT,'strip.png'),90),'led':[y//2 for y in range(760,4400,180) if not any(a-40<y<b+20 for a,b in ORG.values())]}
    t='/* the living tower, packed by tools/tower_art.py (do not edit by hand) */\nconst TOWERART='+json.dumps(o,separators=(',',':'))+';\n';open(os.path.join(ROOT,'src','towerart.js'),'w').write(t);print('towerart.js',len(t)//1024,'KB',o['led'])
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True)
    if '--pack' not in sys.argv:
        only=[a[2:] for a in sys.argv[1:] if a.startswith('--')]
        if not only or 'strip' in only:strip()
        if not only or 'objs' in only:objs()
        for n,f in(('twun',wun),('tponon',ponon),('tnge',nge),('tlongko',longko)):
            if not only or n in only:sheet(n,f)
    pack()
