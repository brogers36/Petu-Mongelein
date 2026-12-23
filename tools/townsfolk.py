"""Townspeople in everyday clothes (Dec 2026, Brandon: upgrade the NPC graphics).  Each one is re-dressed from one of the
Gemini people sheets (art/sheets/<base>.png): the same drawing and walk, new clothes, hair, caps, bags.  Writes
art/sheets/t_*.png, which tools/sheets_pm.py and tools/hd_people.py then cut like any other sheet.
Run: python3 tools/townsfolk.py   (then sheets_pm.py and hd_people.py)"""
import os,sys
from scipy import ndimage
import numpy as np
from PIL import Image,ImageDraw
from matplotlib.colors import rgb_to_hsv
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sheet_cut import load_mask,seam
SH=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'art','sheets')
GEMINI={'t_mujer','t_hombre','t_lamngen','t_peni','t_joven','t_joven2','t_nina','t_nino','t_abuela','t_abuelo','t_tren','t_feria'}   # Brandon's own Gemini sheets (Dec 22): never overwritten here
hx=lambda s:np.array([int(s[i:i+2],16) for i in (1,3,5)],float)
class Doll:
    def __init__(s,base,rows=3):
        s.im=np.asarray(Image.open(os.path.join(SH,base+'.png')).convert('RGB')).astype(float).copy()
        _,fg=load_mask(os.path.join(SH,base+'.png'));H,W=fg.shape;s.H,s.W=H,W
        a=s.im;bg=((np.minimum(a[...,0],a[...,2])-a[...,1])>70)&(np.abs(a[...,0]-a[...,2])<110);s.fg=~bg
        ch=H/rows;cuts=[np.zeros(W,int)]+[seam(fg,int(ch*k-70),int(ch*k+70)) for k in range(1,rows)]+[np.full(W,H)]
        yy,xx=np.mgrid[0:H,0:W];s.row=np.zeros((H,W),int)
        for r in range(rows):s.row[(yy>=cuts[r][None,:])&(yy<cuts[r+1][None,:])]=r
        s.col=np.minimum(3,(xx/(W/4)).astype(int));s.fy=np.full((H,W),9.);s.fx=np.full((H,W),9.);s.box={}
        s.bh={}
        for r in (1,2,0):
            for c in range(4):
                m=s.fg&(s.row==r)&(s.col==c);ys,xs=np.nonzero(m)
                if not len(ys):continue
                y0,y1=np.percentile(ys,.2),ys.max();top=y0 if y0>3 or r else y1-s.bh[c]
                if r==1:s.bh[c]=y1-y0
                x0,x1=xs.min(),xs.max();s.box[r,c]=(x0,top,x1,y1);k=(s.row==r)&(s.col==c)
                s.fy[k]=((yy-top)/(y1-top))[k];s.fx[k]=((xx-x0)/(x1-x0))[k]
        s.people=s.row<3;s.hsv();s.src=s.im.copy();s.u=(s.box[1,0][3]-s.box[1,0][1])/240.
    def hsv(s):
        h=rgb_to_hsv(np.clip(s.im,0,255)/255);s.h=h[...,0]*360;s.s=h[...,1];s.v=h[...,2]
    def sel(s,h=None,sat=(0,1),v=(0,1),y=(-1,2),rows=(0,1,2)):
        m=s.fg&(s.s>=sat[0])&(s.s<=sat[1])&(s.v>=v[0])&(s.v<=v[1])&(s.fy>=y[0])&(s.fy<=y[1])&np.isin(s.row,rows)
        if h:m&=((s.h>=h[0])&(s.h<=h[1])) if h[0]<=h[1] else ((s.h>=h[0])|(s.h<=h[1]))
        return m
    def dye(s,m,col,ref=None):
        if not m.any():return
        ref=ref or np.percentile(s.v[m],72);k=(s.v[m]/max(ref,.05))[:,None];c=hx(col)[None,:]*k;over=np.clip(k-1,0,1)
        s.im[m]=np.clip(c+(255-c)*over*.35,4,255)
    def grid(s,m,every,wide,f,both=True):
        yy,xx=np.mgrid[0:s.H,0:s.W];u=s.u;l=((yy/u)%every<wide);q=((xx/u)%every<wide) if both else np.zeros_like(l)
        for a in ((l,q) if both else (l,)):s.im[m&a]=np.clip(s.im[m&a]*f,0,255)
    def edge(s,band):
        """where the headband's lower edge is in every frame, measured on the forehead (beside the knot, from behind)"""
        out={};xx=np.arange(s.W)[None,:]
        for (r,c),(x0,t,x1,b) in s.box.items():
            k=band&(s.row==r)&(s.col==c)&(s.fy<.3);xs=np.nonzero(k)[1]
            if len(xs)<5:continue
            head=s.fg&(s.row==r)&(s.col==c)&(s.fy<.2);hx_=np.nonzero(head)[1];cx=(np.percentile(hx_,2)+np.percentile(hx_,98))/2;d=np.abs(xx-cx)
            q=k&((d>20*s.u)&(d<46*s.u) if r==1 else d<20*s.u);ys=np.nonzero(q if q.any() else k)[0]
            out[r,c]=(np.percentile(ys,90 if r!=1 else 60),cx)
        return out
    def tails(s,band,E,hair):
        """the ribbon's loose ends: gone beside the head, hair colour where they lie on the hair"""
        yy,xx=np.mgrid[0:s.H,0:s.W];it=max(2,int(5*s.u))
        for (r,c),(lo,cx) in E.items():
            k=(s.row==r)&(s.col==c);far=np.abs(xx-cx)>(30 if r==0 else 40)*s.u;t=band&k&(yy>lo+3*s.u);out=(t&far)|(band&k&(np.abs(xx-cx)>52*s.u))
            if r==1:s.dye(t,hair,.6);continue
            if out.any():
                z=ndimage.binary_dilation(out,iterations=it)&k&(s.v<.34)&(np.abs(xx-cx)>(38 if r==0 else 44)*s.u);z|=out;s.im[z]=(255,0,255);s.fg&=~z
            s.dye(t&~out,hair,.6)
    def noband(s,band,hair='#2a2420'):
        """the headband becomes hair"""
        E=s.edge(band);s.tails(band,E,hair);yy=np.arange(s.H)[:,None]
        for (r,c),(lo,cx) in E.items():
            m=band&s.fg&(s.row==r)&(s.col==c)&(yy<=lo+3*s.u);s.dye(m,hair,.75);s.im[m&((np.arange(s.W)[None,:]/s.u)%9<3)]*=.72
    def hair(s,col,y=.5):
        m=s.sel(v=(0,.34),y=(0,y))&(s.s<.35);s.dye(m,col,.2)
    def cap(s,band,col,bill=None,pom=None,edge=.2):
        """a knitted cap (or a cap with a bill): all the hair above the headband's lower edge takes the cap's colour"""
        E=s.edge(band);s.tails(band,E,'#241e1c')
        for (r,c),(lo,_) in E.items():
            k=(s.row==r)&(s.col==c);yy=np.arange(s.H)[:,None];m=k&s.fg&(yy<=lo+2*s.u)
            m&=~((s.s>.35)&(s.h>8)&(s.h<34)&(s.v>.42)&~band)
            v=s.v[m];w=np.clip(.62+.7*np.clip(s.v[m],0,.8),.5,1.2);yy2=np.nonzero(m)[0];sh=1-.28*((yy2-yy2.min())/max(1,np.ptp(yy2)))
            s.im[m]=np.clip(hx(col)[None,:]*(w*sh)[:,None],0,255)
            rim=m&(yy>lo-9*s.u);s.im[rim]*=.78
            if bill and r!=1:
                d=ImageDraw.Draw(P:=Image.fromarray(np.clip(s.im,0,255).astype(np.uint8)));xs=np.nonzero(m)[1];a,z=xs.min(),xs.max();q=hx(bill).astype(int);u=s.u
                if r==0:d.rounded_rectangle([a+6*u,lo-5*u,z-6*u,lo+7*u],4*u,fill=tuple(q),outline=(18,16,20),width=max(1,int(3*u)))
                else:d.rounded_rectangle([a-22*u,lo-5*u,a+34*u,lo+6*u],4*u,fill=tuple(q),outline=(18,16,20),width=max(1,int(3*u)))
                s.im=np.asarray(P).astype(float).copy()
            if pom:
                d=ImageDraw.Draw(P:=Image.fromarray(np.clip(s.im,0,255).astype(np.uint8)));xs=np.nonzero(m)[1];cx=(xs.min()+xs.max())/2;u=s.u;ty=np.nonzero(m)[0].min()
                d.ellipse([cx-11*u,ty-4*u,cx+11*u,ty+16*u],fill=tuple(hx(pom).astype(int)),outline=(18,16,20),width=max(1,int(3*u)));s.im=np.asarray(P).astype(float).copy()
        s.mask()
    def mask(s):
        a=s.im;s.fg=~(((np.minimum(a[...,0],a[...,2])-a[...,1])>70)&(np.abs(a[...,0]-a[...,2])<110))
    def draw(s,fn):
        P=Image.fromarray(np.clip(s.im,0,255).astype(np.uint8));d=ImageDraw.Draw(P)
        for (r,c),b in s.box.items():fn(d,r,c,b,s.u)
        s.im=np.asarray(P).astype(float).copy();s.mask()
    def skin(s,col):
        m=s.src;h=rgb_to_hsv(np.clip(m,0,255)/255);k=s.fg&(h[...,0]*360>8)&(h[...,0]*360<33)&(h[...,1]>.4)&(h[...,1]<.82)&(h[...,2]>.38)&(s.fy<.72)&(np.abs(s.im-m).sum(-1)<12);s.dye(k,col,.78)
    def save(s,name):
        if name in GEMINI:return
        s.im[~s.fg]=(255,0,255);Image.fromarray(np.clip(s.im,0,255).astype(np.uint8)).save(os.path.join(SH,name+'.png'))
K=(20,16,20)
def backpack(col,dark):
    def f(d,r,c,b,u):
        x0,t,x1,y1=b;h=y1-t;cx=(x0+x1)/2;w=max(3,int(4*u))
        if r==1:
            d.rounded_rectangle([cx-30*u,t+h*.44,cx+30*u,t+h*.7],10*u,fill=col,outline=K,width=w);d.rounded_rectangle([cx-20*u,t+h*.57,cx+20*u,t+h*.675],5*u,fill=dark,outline=K,width=max(2,int(2*u)));d.line([cx-18*u,t+h*.5,cx+18*u,t+h*.5],fill=dark,width=w)
        elif r==0:
            for s_ in (-1,1):d.line([cx+s_*22*u,t+h*.42,cx+s_*24*u,t+h*.6],fill=col,width=int(7*u))
        else:
            d.rounded_rectangle([x0+(x1-x0)*.62,t+h*.42,x0+(x1-x0)*.62+27*u,t+h*.67],9*u,fill=col,outline=K,width=w)
    return f
def glasses(y):
    def f(d,r,c,b,u):
        x0,t,x1,y1=b;h=y1-t;cx=(x0+x1)/2;w=max(2,int(3*u));Y=t+h*y
        if r==0:
            for s_ in (-1,1):d.rectangle([cx+s_*15*u-11*u,Y-8*u,cx+s_*15*u+11*u,Y+9*u],outline=(24,20,24),width=w)
            d.line([cx-4*u,Y,cx+4*u,Y],fill=(24,20,24),width=w)
    return f
BLUE=lambda D,**k:D.sel((190,240),(.3,1),(.15,1),**k)
def fisher():
    D=Doll('fisher');band=BLUE(D,y=(-1,.34))&(D.s>.5);shirt=D.sel((160,215),(.12,.5),(.16,.8),(.24,.75))&~band;pants=D.sel((170,250),(.05,.6),(.06,.4),(.66,.92));return D,band,shirt,pants
def make():
    def flannel(a,b,jeans,name,band=None,hair=None,cap=None,**kw):
        D,bd,sh,pa=fisher();D.dye(sh,a);D.grid(sh,22,6,.62);D.dye(pa,jeans,.26)
        belt=D.sel((20,60),(.05,.6),(.3,1),(.55,.68));
        if cap:D.cap(bd,cap,**kw)
        elif not band:D.noband(bd,hair or '#2a2420')
        else:D.dye(bd,band)
        if hair:D.hair(hair,.34)
        return D
    flannel('#c04438',None,'#3a5488','x').save('t_hombre')
    flannel('#4a7a58',None,'#4a4640','x',band='#e8e0d0').save('t_peni')
    D,b,s,p=fisher();D.dye(s,'#2c4a7a');D.grid(s,17,4,.6,False);D.dye(p,'#4a4a50',.26);D.cap(b,'#8a3038',pom='#e8dcc8');D.skin('#dca580');D.save('t_hombre2')
    D,b,s,p=fisher();D.dye(s,'#e8b42c');D.dye(p,'#c08a1c',.24);D.cap(b,'#24406a');D.save('t_pescador')
    D,b,s,p=fisher();D.dye(s,'#2a5a9a');D.dye(p,'#22283a',.26);D.cap(b,'#1e3a66',bill='#16243c')
    def tie(d,r,c,bx,u):
        x0,t,x1,y1=bx;h=y1-t;cx=(x0+x1)/2
        if r==0:d.polygon([(cx-6*u,t+h*.41),(cx+6*u,t+h*.41),(cx+8*u,t+h*.56),(cx,t+h*.59),(cx-8*u,t+h*.56)],fill=(200,60,50),outline=K);d.rectangle([cx+17*u,t+h*.45,cx+33*u,t+h*.48],fill=(240,236,220))
        if r<2:d.line([x0+20*u,t+h*.63,x1-20*u,t+h*.63],fill=(24,24,34),width=int(7*u))
    D.draw(tie);D.save('t_tren')
    D,b,s,p=fisher();D.dye(s,'#6a8a4a');D.dye(p,'#6a5236',.26);D.noband(b)
    def straw(d,r,c,bx,u):
        x0,t,x1,y1=bx;h=y1-t;cx=(x0+x1)/2-(6*u if r==2 else 0);w=max(3,int(4*u));y=t-h*.02
        d.ellipse([cx-66*u,y+h*.1,cx+66*u,y+h*.215],fill=(214,178,96),outline=K,width=w);d.rounded_rectangle([cx-38*u,y-h*.01,cx+38*u,y+h*.16],16*u,fill=(228,196,116),outline=K,width=w);d.rectangle([cx-36*u,y+h*.115,cx+36*u,y+h*.15],fill=(150,60,44));d.arc([cx-62*u,y+h*.11,cx+62*u,y+h*.205],15,165,fill=(176,140,70),width=w)
    D.draw(straw);D.save('t_jardin')
    # a young man: hoodie, jeans, backpack
    def nanku():
        D=Doll('nanku',4);band=D.sel((38,62),(.4,1),(.5,1),(-1,.4));sh=D.sel((205,260),(.25,1),(.08,.5),(.3,.66));pa=D.sel((205,260),(.15,1),(.05,.5),(.66,.9));belt=D.sel((30,65),(.15,1),(.45,1),(.52,.72));return D,band,sh,pa,belt
    D,b,s,p,bl=nanku();D.dye(s,'#d08a34',.29);D.dye(bl&~D.sel((8,30),(.4,.8)),'#b87828');D.dye(p,'#3a5488',.36);D.noband(b);D.draw(backpack((52,74,110),(34,50,80)));D.save('t_joven')
    # women
    def fw():
        D=Doll('fisherw');band=D.sel((345,12),(.55,1),(.25,1),(-1,.4));dress=D.sel((205,245),(.4,1),(.18,1),(.24,.95));gem=D.sel((180,260),(0,.42),(.3,1),(.29,.6));belt=D.sel((340,14),(.15,1),(.4,1),(.5,.7))|D.sel(None,(0,.3),(.75,1),(.53,.68));trim=D.sel((190,240),(.05,.45),(.6,1),(.55,.95));return D,band,dress,gem,belt,trim
    D,b,dr,g,bl,tr=fw();up=D.fy<.585;D.dye((dr|g)&up,'#e6d8bc',.68);D.dye((dr|tr)&~up,'#34507e',.68);D.dye(bl,'#6a4a30',.8);D.noband(b);D.skin('#dca580');D.save('t_mujer')
    D,b,dr,g,bl,tr=fw();up=D.fy<.66;D.dye((dr|g|bl)&up,'#5478a8',.68);D.dye((dr|tr)&~up,'#8a3440',.68);D.save('t_lamngen')
    def te():
        D=Doll('teacher');band=D.sel((345,12),(.55,1),(.25,1),(-1,.42));dress=(D.sel((25,54),(.7,1),(.16,1),(.27,.93))|D.sel((33,54),(.5,1),(.3,1),(.27,.93)));belt=D.sel((330,14),(.1,1),(.4,1),(.5,.64));return D,band,dress,belt
    D,b,dr,bl=te();D.dye(dr,'#a83848');D.dye(bl,'#3a2a2a');D.noband(b,'#5a3420');D.hair('#6a3e24');D.save('t_mujer2')
    D,b,dr,bl=te();D.dye(dr&(D.fy<.6),'#4a8078');D.dye(dr&(D.fy>=.6),'#4a4650');D.dye(bl,'#3a2a2a');D.noband(b);D.draw(glasses(.2));D.save('t_profe')
    # a student
    D=Doll('kuyen',4);b=D.sel((245,290),(.2,1),(.3,1),(-1,.45));dr=D.sel((160,195),(.35,1),(.15,1),(.28,.9));bl=D.sel((330,30),(.05,.5),(.6,1),(.5,.62))
    D.dye(dr&(D.fy<.56),'#e0a030');D.dye(dr&(D.fy>=.56),'#3a5488');D.noband(b);D.draw(backpack((168,58,74),(118,38,54)));D.save('t_joven2')
    # children in school uniform
    D=Doll('childf');dr=D.sel((14,45),(.8,1),(.2,1),(.25,.93));bl=D.sel((80,150),(.3,1),(.15,1),(.4,.75));D.dye(dr,'#2c3e6e');D.dye(bl,'#24335c',.5)
    def collar(d,r,c,bx,u):
        x0,t,x1,y1=bx;h=y1-t;cx=(x0+x1)/2
        if r==0:
            for q in (-1,1):d.polygon([(cx,t+h*.44),(cx+q*20*u,t+h*.415),(cx+q*17*u,t+h*.475)],fill=(246,244,238),outline=K)
            d.line([cx,t+h*.45,cx,t+h*.55],fill=(190,50,50),width=int(7*u))
    D.draw(collar);D.save('t_nina')
    D=Doll('child');sh=D.sel((285,345),(.15,1),(.15,.9),(.34,.74));tr=D.sel((0,40),(.3,1),(.3,1),(.36,.6))&~D.sel((10,32),(.4,.72));D.dye(sh,'#e8e4da',.5);D.dye(D.sel((345,12),(.5,1),(.3,1),(.36,.7)),'#c8c4ba',.7)
    D.draw(lambda d,r,c,bx,u:d.line([(bx[0]+bx[2])/2,bx[1]+(bx[3]-bx[1])*.42,(bx[0]+bx[2])/2,bx[1]+(bx[3]-bx[1])*.55],fill=(44,62,110),width=int(9*u)) if r==0 else None);D.save('t_nino')
    # the old
    D=Doll('elder');b=D.sel((255,300),(.15,1),(.2,1),(-1,.4));co=D.sel(None,(.02,.36),(.14,.75),(.27,.88))&~D.sel((230,340),(.1,1));D.dye(co,'#3e5a52',.5);D.cap(b,'#6a5a48',bill='#54463a');D.save('t_abuelo')
    D=Doll('nanaN');b=D.sel((80,150),(.2,1),(.15,1),(-1,.45));pk=D.sel((305,345),(.25,1),(.45,1),(.25,1));pu=D.sel((250,300),(.25,1),(.08,.6),(.25,1));D.dye(pu,'#5a7a8a',.34);D.dye(pk,'#d8ccb4',.75);D.dye(b,'#d8d8e0',.6);D.save('t_abuela')
    # the market
    D=Doll('seller');b=D.sel((80,150),(.25,1),(.12,1),(-1,.4));sh=D.sel((26,50),(.55,1),(.2,1),(.27,.76));D.dye(sh,'#e4dccb');D.cap(b,'#b83a30',bill='#8a2822')
    def apron(d,r,c,bx,u):
        x0,t,x1,y1=bx;h=y1-t;cx=(x0+x1)/2-(10*u if c in(0,2) and r==0 else 0)
        if r==0:d.rounded_rectangle([cx-25*u,t+h*.46,cx+25*u,t+h*.74],6*u,fill=(58,120,72),outline=K,width=max(2,int(3*u)));d.rectangle([cx-13*u,t+h*.62,cx+13*u,t+h*.69],outline=(34,78,46),width=max(2,int(3*u)));d.line([cx-20*u,t+h*.46,cx-14*u,t+h*.4],fill=(58,120,72),width=int(5*u));d.line([cx+20*u,t+h*.46,cx+14*u,t+h*.4],fill=(58,120,72),width=int(5*u))
        if r==1:d.line([x0+(x1-x0)*.3,t+h*.6,x1-(x1-x0)*.15,t+h*.6],fill=(58,120,72),width=int(7*u))
    D.draw(apron);D.save('t_feria')
LOOKS=['t_hombre','t_hombre2','t_peni','t_pescador','t_tren','t_jardin','t_joven','t_joven2','t_mujer','t_mujer2','t_lamngen','t_profe','t_nina','t_nino','t_abuelo','t_abuela','t_feria']
if __name__=='__main__':make();print(len(LOOKS),'townspeople')
