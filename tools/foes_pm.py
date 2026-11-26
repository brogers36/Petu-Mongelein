"""Human foes in the style of the hand-made sprite sheets: the two guards and the forestry worker are repainted
from the cast's sheets; Don Ruperto Lodo and Doña Taladra Serrucho come from their own sheets (art/sheets/ruperto.png,
taladra.png) when present, else from the same repaint.  Each one starts from a side-view walking figure in art/sheets/
(so the drawing, proportions and shading match the new cast), gets new clothes by recolouring, and new
headgear and props painted at game resolution.  Appends to src/sheets.js.  Run after tools/sheets_pm.py."""
import os,sys,json,colorsys
import numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sheet_cut import cut,shrink
from sheets_pm import bbox,outline,encode,uncrop,OUT,SH

def hx(s):return np.array([int(s[1:3],16),int(s[3:5],16),int(s[5:7],16)])
def ramp(*c):return [hx(x) for x in c]

def side_frames(name,H,widen=1.0):
    """walking side view (faces left), standing frame and step frame, H px tall"""
    rows=cut(os.path.join(SH,name+'.png'),3,4)
    front=rows[0][0]
    if front.info.get('y0',9)<=1:front=uncrop(front,rows[1][0])
    _,y0,_,y1=bbox(front);h=y1-y0
    out=[]
    for i in (0,1):
        f=rows[2][i]
        if widen!=1.0:f=f.resize((int(f.width*widen),f.height),Image.LANCZOS)
        out.append(np.asarray(shrink(f,H/h)).astype(np.int16).copy())
    W=max(a.shape[1] for a in out);Hh=max(a.shape[0] for a in out)
    res=[]
    for a in out:                       # same canvas, feet on the bottom row, left-aligned on the face
        c=np.zeros((Hh+6,W+8,4),np.int16);c[Hh+6-a.shape[0]:,4:4+a.shape[1]]=a;res.append(c)
    return res

def hsv(a):
    rgb=a[...,:3].astype(np.float32)/255;mx=rgb.max(-1);mn=rgb.min(-1);d=mx-mn+1e-6
    r,g,b=rgb[...,0],rgb[...,1],rgb[...,2]
    h=np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))*60
    s=np.where(mx>0,d/(mx+1e-6),0);return h,s,mx

def remap(a,mask,rp):
    """recolour masked pixels onto a new ramp, keeping their light and shade"""
    if not mask.any():return
    l=a[...,:3].astype(np.float32)@np.array([.3,.59,.11]);lo,hi=np.percentile(l[mask],3),np.percentile(l[mask],97)
    t=np.clip((l-lo)/max(1,hi-lo),0,1);idx=np.clip((t*(len(rp)-1)+.5).astype(int),0,len(rp)-1)
    for k,c in enumerate(rp):m=mask&(idx==k);a[m,:3]=c

def regions(a):
    al=a[...,3]>0;h,s,v=hsv(a);ys,xs=np.nonzero(al);top,bot=ys.min(),ys.max()
    Y=np.arange(a.shape[0])[:,None]+np.zeros(a.shape[1],int)[None,:]
    warm=al&(((h>=4)&(h<=34))|(h>=350))&(s>.28)&(s<.80)&(v>.30)
    fm=warm.copy();fm[int(top+(bot-top)*.40):]=False
    fy,fx=np.nonzero(fm)
    face=(fx.min(),fy.min(),fx.max(),fy.max()) if len(fx) else (xs.min(),top+6,xs.min()+8,top+14)
    head=al.copy();head[face[3]+1:]=False;hy,hxs=np.nonzero(head)
    foot=int(bot-(bot-top)*.15)
    body=al&(Y>face[3])&(Y<foot)
    hands=warm&body&(Y>face[3]+3)
    cloth=body&~hands&~((v<.16)&(s<.5))          # everything worn between the neck and the boots (not the darkest outline pixels)
    mid=int(face[3]+(foot-face[3])*.58)
    return dict(al=al,h=h,s=s,v=v,top=top,bot=bot,face=face,head=(hxs.min(),top,hxs.max(),face[3]),skin=warm,
                hands=hands,cloth=cloth,shirt=cloth&(Y<mid),pants=cloth&(Y>=mid),foot=foot,Y=Y)

def P(a,x,y,c):
    if 0<=y<a.shape[0] and 0<=x<a.shape[1]:a[y,x,:3]=c;a[y,x,3]=255
def rect(a,x0,y0,x1,y1,c):
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):P(a,x,y,c)
def shade_rect(a,x0,y0,x1,y1,rp):
    """a block lit from the top left: light edge, body, dark edge"""
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):
            k=1
            if y==y0 or x==x0:k=2
            if y==y1 or x==x1:k=0
            P(a,x,y,rp[min(k,len(rp)-1)])

def clear_band(a,R,hair):
    """the headband and its tails go: coloured cloth on the head becomes hair"""
    red=((R['h']>=340)|(R['h']<=8))&(R['s']>.62)
    band=R['al']&(R['Y']<=R['face'][3]+3)&(R['s']>.22)&(~R['skin']|red)
    remap(a,band,hair)

# ---------------------------------------------------------------- headgear (figure faces left)
def cap(a,R,rp,badge):
    x0,top,x1,_=R['head'];fx0,fy0,fx1,fy1=R['face'];by=fy0+1          # crown down to the brow
    for y in range(top-1,by+1):
        w0=x0+ (1 if y==top-1 else 0);w1=x1-(1 if y==top-1 else 0)
        for x in range(w0,w1+1):P(a,x,y,rp[2] if (y<=top+1 and x<(w0+w1)//2) else rp[1] if y<by else rp[0])
    for x in range(fx0-4,x0+3):P(a,x,by+1,rp[0])                       # peak over the face
    P(a,x0+2,top+1,badge);P(a,x0+3,top+1,badge)

def helmet(a,R,rp):
    x0,top,x1,_=R['head'];fx0,fy0,fx1,fy1=R['face'];by=fy0+2;cx=(x0+x1)/2;rx=(x1-x0)/2+1;ry=by-top+2
    for y in range(top-2,by+1):
        for x in range(x0-1,x1+2):
            if ((x+.5-cx)/rx)**2+((y+.5-by)/ry)**2<=1:
                k=2 if (x<cx-1 and y<top+2) else 0 if (x>cx+rx*.5 or y==by) else 1;P(a,x,y,rp[k])
    for x in range(x0-2,x1+2):P(a,x,by+1,rp[0])

def hardhat(a,R,rp,brim=2):
    x0,top,x1,_=R['head'];fx0,fy0,fx1,fy1=R['face'];by=fy0+1;cx=(x0+x1)/2;rx=(x1-x0)/2;ry=by-top+2
    for y in range(top-2,by+1):
        for x in range(x0,x1+1):
            if ((x+.5-cx)/rx)**2+((y+.5-by)/ry)**2<=1:
                k=3 if (x<cx-1 and y<=top) else 2 if x<cx+1 else 1;P(a,x,y,rp[k])
        if y==top+1:P(a,int(cx),y,rp[3])                               # ridge
    for x in range(x0-brim-1,x1+brim):P(a,x,by+1,rp[1] if x>x0 else rp[2])
    for x in range(x0-brim-1,x1+brim):P(a,x,by+2,rp[0])

def tophat(a,R,rp,band):
    x0,top,x1,_=R['head'];fx0,fy0,fx1,fy1=R['face'];by=fy0;hh=int((by-top)*1.9)+4
    c0,c1=x0+1,x1-1
    for y in range(top-hh,by):
        for x in range(c0,c1+1):
            k=2 if x<=c0+1 else 0 if x>=c1-1 else 1;P(a,x,y,rp[k])
    for y in range(by-3,by-1):
        for x in range(c0,c1+1):P(a,x,y,band[0] if y==by-2 else band[1])
    for x in range(x0-3,x1+3):P(a,x,by,rp[1]);P(a,x,by+1,rp[0])

def glasses(a,R,c,glint):
    fx0,fy0,fx1,fy1=R['face'];y=fy0+(fy1-fy0)*2//5
    for x in range(fx0,fx0+max(4,(fx1-fx0)*2//3)):P(a,x,y,c);P(a,x,y+1,c)
    P(a,fx0+1,y,glint)

def eye_at(a,R):
    """the eye white of the side-view face (light, unsaturated pixels inside the face box)"""
    fx0,fy0,fx1,fy1=R['face'];m=R['al']&(R['v']>.72)&(R['s']<.38);m[:fy0]=False;m[fy1+1:]=False;m[:,:fx0]=False;m[:,fx1+1:]=False
    ys,xs=np.nonzero(m)
    if not len(xs):return fx0+3,fy0+(fy1-fy0)*2//5
    return int(round(xs.mean())),int(round(ys.mean()))

def eyes_glow(a,R,c,hot):
    ex,ey=eye_at(a,R)
    for x in range(ex-1,ex+2):
        for y in range(ey-1,ey+1):P(a,x,y,c)
    P(a,ex-1,ey-1,hot);P(a,ex,ey-1,hot)
    for k,x in enumerate(range(ex-3,ex+3)):P(a,x,ey-3+(1 if k<2 else 0),hx('#140c0c'))      # brow slanting down to the nose

def stripes(a,R,mask,c,rows):
    ys,xs=np.nonzero(mask)
    if not len(ys):return
    y0,y1=ys.min(),ys.max()
    for f in rows:
        y=int(y0+(y1-y0)*f)
        for x in range(xs.min(),xs.max()+1):
            if mask[y,x]:a[y,x,:3]=c

# ---------------------------------------------------------------- the foes
NAVY=ramp('#0c1022','#18213e','#26345e','#3a4c82','#5466a0')
BLACK=ramp('#08080c','#14141c','#22222e','#33333f','#4a4a58')
ORANGE=ramp('#5a1e06','#a0380c','#e05a14','#ff8a2a','#ffb860')
SUIT=ramp('#0a0810','#16121e','#241e30','#342c44')
WORK=ramp('#141414','#24242a','#36363e','#4a4a54')
HAIR=ramp('#0a0608','#1a1216','#2a2026','#3a2e34')
PALE=ramp('#6a3a30','#a8705c','#d09a80','#ecc0a4')

def make_guard(name,base,H,heavy):
    fr=side_frames(base,H)
    for a in fr:
        R=regions(a);clear_band(a,R,HAIR);R=regions(a)
        if heavy:
            remap(a,R['shirt'],BLACK);remap(a,R['pants'],BLACK[:4])
            stripes(a,R,R['shirt'],hx('#b01818'),[.34,.38]);helmet(a,R,BLACK);glasses(a,R,hx('#050508'),hx('#8aa0c0'))
        else:
            remap(a,R['shirt'],NAVY[:4]);remap(a,R['pants'],BLACK[:4])
            cap(a,R,NAVY[1:],hx('#e8c030'))
            ys,xs=np.nonzero(R['shirt']);P(a,xs.min()+2,ys.min()+3,hx('#e8c030'))      # badge
    return fr

def make_worker(base,H):
    fr=side_frames(base,H)
    for a in fr:
        R=regions(a);clear_band(a,R,HAIR);R=regions(a)
        remap(a,R['shirt'],ORANGE);remap(a,R['pants'],ramp('#0e1626','#1a2840','#26385a','#34507a'))
        stripes(a,R,R['shirt'],hx('#e8ecf0'),[.45,.75])
        hardhat(a,R,ramp('#6a5008','#c09810','#f0c828','#fff080'))
    return fr

def grin(a,R):
    fx0,fy0,fx1,fy1=R['face'];y=fy0+int((fy1-fy0)*.76);w=max(4,(fx1-fx0)//2)
    row=np.nonzero(R['skin'][y])[0];x0=(row.min()+1) if len(row) else fx0+1
    for x in range(x0,x0+w):P(a,x,y-1,hx('#1a0808'));P(a,x,y,hx('#f4f0e0') if x%2==0 else hx('#c8c0b0'));P(a,x,y+1,hx('#1a0808'))

def make_ruperto(H):
    fr=side_frames('fisher',H,widen=1.32)
    for a in fr:
        R=regions(a);clear_band(a,R,HAIR);R=regions(a)
        face=R['skin']&(R['Y']<=R['face'][3]+2);remap(a,face,PALE);remap(a,R['hands'],PALE)
        remap(a,R['shirt'],SUIT);remap(a,R['pants'],SUIT[:3])
        boots=R['al']&(R['Y']>=R['foot'])&~((R['v']<.16)&(R['s']<.5));remap(a,boots,ramp('#08080a','#1c1a20','#3a3640'))
        fx0,fy0,fx1,fy1=R['face'];ys,xs=np.nonzero(R['shirt']);cx=xs.min()+3
        for y in range(fy1+1,fy1+1+int((ys.max()-fy1)*.85)):
            for x in range(cx-2,cx+3):
                if R['shirt'][y,x]:a[y,x,:3]=hx('#e8e4dc') if abs(x-cx)==2 else hx('#c01828') if y>fy1+2 else hx('#8a0c18')
        eyes_glow(a,R,hx('#f0c020'),hx('#fff8a0'));grin(a,R);tophat(a,R,SUIT,ramp('#5a0810','#9a0c1c'))
        hy,hxs=np.nonzero(R['hands'])
        if len(hy):
            x=hxs.min();y=int(np.median(hy[hxs<=x+3]))
            shade_rect(a,x-6,y-2,x,y+2,ramp('#1c5a20','#2e8a34','#6ac060'))
    return fr

def make_taladra(H):
    fr=side_frames('fisherw',H)
    for a in fr:
        R=regions(a);clear_band(a,R,HAIR);R=regions(a)
        red=(R['h']<14)|(R['h']>340)
        sash=R['cloth']&red&(R['s']>.45)
        hem=R['al']&(R['Y']>=R['foot'])&(R['h']>200)&(R['h']<260)&(R['s']>.2)
        remap(a,(R['cloth']&~sash)|hem,WORK);remap(a,sash,ORANGE[:4]);stripes(a,R,R['cloth']&~sash,hx('#d8dce0'),[.30,.66])
        hardhat(a,R,ramp('#70747a','#b8bcc0','#e4e6e8','#ffffff'),brim=1)
        fx0,fy0,fx1,fy1=R['face'];ex,y=eye_at(a,R)                     # glowing red goggles over the eyes
        for x in range(fx0-1,ex+4):P(a,x,y-2,hx('#1a0808'));P(a,x,y-1,hx('#e02018'));P(a,x,y,hx('#ff5a30'));P(a,x,y+1,hx('#1a0808'))
        P(a,ex-1,y-1,hx('#ffd0a0'));P(a,ex,y-1,hx('#ffd0a0'))
        hy,hxs=np.nonzero(R['hands'])
        if len(hy):
            x=hxs.min();y=int(np.median(hy[hxs<=x+3]))
            shade_rect(a,x-3,y-4,x+3,y+2,ramp('#6a2a06','#d04a10','#ff7a28'))
            L=max(10,a.shape[0]//7)
            for xx in range(x-L,x-3):P(a,xx,y-2,hx('#2a2a30'));P(a,xx,y-1,hx('#9aa0a8'));P(a,xx,y,hx('#6a7078'))
            for xx in range(x-L,x-3,2):P(a,xx,y-3,hx('#d0d4d8'));P(a,xx,y+1,hx('#d0d4d8'))
            P(a,x-L-1,y-1,hx('#9aa0a8'));P(a,x-L-1,y,hx('#6a7078'))
    return fr


def boss_sheet(name,H):
    """a boss from its own 4x4 sheet: the battle row's ready stance, facing the party, plus a breathing frame
    (upper body one pixel lower), H px tall standing"""
    rows=cut(os.path.join(SH,name+'.png'),4,4)
    front=rows[0][0]
    if front.info.get('y0',9)<=1:front=uncrop(front,rows[1][0])
    _,y0,_,y1=bbox(front);h=y1-y0
    f0=outline(shrink(rows[3][0],H/h));x0,y0,x1,y1=bbox(f0);f0=f0.crop((x0,y0,x1,y1)).transpose(Image.FLIP_LEFT_RIGHT)
    a=np.asarray(f0).copy();b=a.copy();split=int(a.shape[0]*.62)
    b[1:split+1]=a[0:split];b[0]=0
    W,Hh=f0.size;out=[]
    for arr in (a,b):
        c=Image.new('RGBA',(W,Hh),(0,0,0,0));c.alpha_composite(Image.fromarray(arr,'RGBA'));out.append(c)
    return out

def finish(fr,mirror=False):
    out=[]
    for a in fr:
        im=Image.fromarray(np.clip(a,0,255).astype(np.uint8),'RGBA')
        x0,y0,x1,y1=bbox(im);im=outline(im.crop((0,y0,im.width,y1)))
        out.append(im.transpose(Image.FLIP_LEFT_RIGHT) if mirror else im)
    bs=[bbox(f) for f in out];X0=min(b[0] for b in bs);X1=max(b[2] for b in bs)
    W=X1-X0;H=max(f.height for f in out);res=[]
    for f in out:
        c=Image.new('RGBA',(W,H),(0,0,0,0));c.alpha_composite(f.crop((X0,0,X1,f.height)),(0,H-f.height));res.append(c)
    return res

def main():
    s=open(OUT,encoding='utf-8').read();D=json.loads(s[s.index('{'):s.rindex(';')])
    G={'foe_guardia':{'bat':finish(make_guard('guardia','fisher',46,False))},
       'foe_guardia2':{'bat':finish(make_guard('guardia2','fisher',52,True))},
       'foe_operario':{'bat':finish(make_worker('fisher',46))},
       }
    for t in ('ruperto','taladra'):        # their own sheets when there are any, otherwise the repaint
        if os.path.exists(os.path.join(SH,t+'.png')):G['foe_'+t]={'big':boss_sheet(t,100),'small':boss_sheet(t,52)}
        else:mk=make_ruperto if t=='ruperto' else make_taladra;G['foe_'+t]={'big':finish(mk(100),True),'small':finish(mk(52),True)}
    for k,g in G.items():
        if 'bat' in g:g['bat']=g['bat']+g['bat']          # idle, step, idle, step (the foes only use the first two)
        pal,fr=encode(g);D[k]={'pal':pal,**fr}
    js='/* Chrono Trigger-style character sprites cut from art/sheets/ by tools/sheets_pm.py and tools/foes_pm.py (do not edit by hand) */\nconst SHEETS='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n'
    open(OUT,'w',encoding='utf-8').write(js);print('wrote',OUT,len(js)//1024,'KB',{k:{g:(len(v[g][0][0]),len(v[g][0])) for g in v if g!='pal'} for k,v in D.items() if k.startswith('foe_')})

if __name__=='__main__':main()
