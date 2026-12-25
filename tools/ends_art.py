"""Boss endings: 3 x 3 sheets on magenta (art/ends/<boss>.png, Brandon's Gemini art, 23 Dec 2026) -> src/endart.js, one WebP strip of
nine frames per boss at twice the game's size, every frame standing on its own bottom row.  Also the start screen's background.
Repairs made here, never on the originals: scenes cut square by their cell get a rounded, ragged edge; see FIXES for the rest.
Run: python3 tools/ends_art.py"""
import os,sys,io,json,base64
import numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import foes_art as F
D=os.path.join(F.ROOT,'art','ends')
#        height of the figure in frame 1 (game px), how much the last scene grows, exponent of the rounded edge per frame range
SPEC={'ruperto':(86,1.14),'taladra':(86,1.24),'baron':(112,1.0),'sequia':(116,1.0),'capitan':(112,1.0),'mercurio':(112,1.0),'plastiko':(92,1.0),'trufkenfucha':(118,1.0),
      'katrun':(118,1.0),'trayenko':(100,1.05),'mollfun':(120,1.0),'palta':(108,1.0),'papel':(118,1.0),'duo':(84,1.35),'cardenillo':(118,1.0),'perfecto':(112,1.0),
      'fnewen':(116,1.12),'kuyulm':(118,1.12),'chadikoy':(104,1.12),'tromu':(124,1.05),
      'twun':(134,1.0),'tponon':(134,1.0),'tnge':(134,1.0),'tlongko':(138,1.0),'varela':(128,1.05)}
EDGE={'capitan':3.2,'plastiko':2.7,'katrun':4.2,'mollfun':5.5,'palta':3.0,'fnewen':5.0,'tponon':9.0}
def cells(path):
    """like foes_art.cells, but thin lines (lattice, reeds, rain) survive: no opening, no erosion, the pink cast taken out instead"""
    a=np.asarray(Image.open(path).convert('RGB')).astype(int);H,W=a.shape[:2];r,g,b=a[...,0],a[...,1],a[...,2];mag=np.minimum(r,b)-g
    fg=~((mag>88)&(np.abs(r-b)<120));near=nd.binary_dilation(~fg,iterations=3);t=near&(mag>6)&(np.abs(r-b)<70);q=a.copy();v=np.clip(g+3,0,255)
    for i in (0,2):q[...,i]=np.where(t,np.minimum(q[...,i],v+np.maximum(0,(q[...,i]-np.minimum(r,b)))),q[...,i])
    lab,n=nd.label(fg);sz=nd.sum(fg,lab,range(1,n+1));fg&=~np.isin(lab,np.nonzero(sz<7)[0]+1)
    o=np.dstack([q,fg*255]).clip(0,255).astype(np.uint8);return [o[int(j*H/3):int((j+1)*H/3),int(i*W/3):int((i+1)*W/3)].copy() for j in range(3) for i in range(3)]
def ragged(a,p,seed,full=False):
    if full:                                                                             # the scene is a square inside its cell: work on that square
        fg=a[...,3]>0;ys=np.nonzero(fg.any(1))[0];xs=np.nonzero(fg.any(0))[0];o=np.zeros_like(a);sl=np.s_[ys[0]:ys[-1]+1,xs[0]:xs[-1]+1];o[sl]=ragged(a[sl],p,seed);return o
    H,W=a.shape[:2];fg=a[...,3]>0;ys=np.nonzero(fg.any(1))[0];y0,y1=ys[0],ys[-1]
    if not(fg[:,:3].any() or fg[:,-3:].any() or fg[-3:].any()):return a
    n=nd.gaussian_filter(np.random.default_rng(seed).random((H,W)),5);n=(n-n.mean())/n.std()
    Y,X=np.mgrid[0:H,0:W];nx=np.abs((X-W/2)/(W/2-3));cy=y0+(y1-y0)*.42;ny=np.where(Y>cy,(Y-cy)/(y1-cy-1),(cy-Y)/(cy-y0+1)*.93)
    r=(nx**p+np.abs(ny)**p)**(1/p)+n*.011;a=a.copy();a[...,3]=np.where(r<=.99,a[...,3],0)
    lab,k=nd.label(a[...,3]>0);sz=nd.sum(np.ones(lab.shape),lab,range(1,k+1));a[np.isin(lab,np.nonzero(sz<40)[0]+1)]=0;return a
def swans(a):
    """the two swans: black-necked, not black: the bodies become white, the necks and heads stay"""
    r,g,b=[a[...,i].astype(int) for i in range(3)];l=(r+g+b)/3;dark=(a[...,3]>0)&(l<82)&(np.abs(r-b)<34)&(np.abs(r-g)<26)
    H,W=l.shape;box=np.zeros((H,W),bool);box[int(H*.42):int(H*.80),int(W*.27):int(W*.74)]=True;dark=nd.binary_closing(dark&box,iterations=2)&box
    lab,k=nd.label(dark);
    if not k:return a
    sz=nd.sum(dark,lab,range(1,k+1))
    for i in np.argsort(sz)[::-1][:2]:
        m=lab==i+1;ys,xs=np.nonzero(m);print('  swan',xs.min(),xs.max(),ys.min(),ys.max(),int(sz[i]))
        body=nd.binary_opening(m,structure=np.ones((13,13)));body=nd.binary_dilation(body,iterations=3)&m
        e=nd.binary_erosion(m,iterations=1);L=np.clip((l-14)/62,0,1);cols=np.array([[96,108,124],[164,176,190],[214,222,230],[250,252,255]],float);t=np.clip(.35+L*.9,0,.999)*3;j=t.astype(int);f=(t-j)[...,None];c=cols[j]*(1-f)+cols[np.minimum(j+1,3)]*f
        s=body&e;a[s,:3]=c[s].astype(np.uint8)
    return a
def fixes(n,c):
    WARM={'mollfun':.62,'mercurio':.45,'plastiko':0,'trufkenfucha':.6}                    # dry grass that took the magenta's pink: straw again
    if n in WARM:
        for a in c[4:] if n!='mollfun' else c:
            r,g,b=[a[...,i].astype(int) for i in range(3)];nr=nd.binary_dilation(a[...,3]==0,iterations=4);t=nr&(a[...,3]>0)&(b>g*.78)&(r>g+28)&(r>120);t[:int(a.shape[0]*WARM[n])]=False
            v=np.maximum(g,(r*.55+g*.45).astype(int))[t];a[t,0]=np.minimum(r[t],v*1.08+12).clip(0,255);a[t,1]=(v*.93).clip(0,255);a[t,2]=(v*.58).clip(0,255)
    if n=='palta':
        for a in c:
            r,g,b=[a[...,i].astype(int) for i in range(3)];t=(a[...,3]>0)&(np.minimum(r,b)-g>5);a[t,1]=np.minimum(r,b)[t]
    if n in('kuyulm','tromu','chadikoy','twun','tponon','tnge','tlongko','varela'):                                                # smoke, rain and grass tips that took the magenta: grey, blue, green
        for a in c:
            r,g,b=[a[...,i].astype(int) for i in range(3)];t=(a[...,3]>0)&(np.minimum(r,b)-g>5)
            if n=='kuyulm':v=(np.minimum(r,b)[t]*.6+g[t]*.4).astype(int);a[t,0]=v+4;a[t,1]=v+2;a[t,2]=v   # smoke: grey
            else:
                w=t&(b>=r-18);a[w,0]=(g[w]*.92).clip(0,255);a[w,1]=np.minimum(255,g[w]+14);w=t&(b<r-18);a[w,2]=(g[w]*.8).clip(0,255)
            lab,k=nd.label(nd.binary_dilation(a[...,3]>0,iterations=1));W2=a.shape[1]     # crumbs of the neighbouring frame
            for i,sl in enumerate(nd.find_objects(lab)):
                if (sl[1].start<3 or sl[1].stop>W2-3) and (sl[1].stop-sl[1].start)<26:a[sl][lab[sl]==i+1]=0
    for a in c:                                                                          # hairlines left on the border between cells
        lab,k=nd.label(a[...,3]>0)
        for i,sl in enumerate(nd.find_objects(lab)):
            hh,ww=sl[0].stop-sl[0].start,sl[1].stop-sl[1].start
            if (hh<=3 and ww>12 and sl[0].start<5) or (ww<=3 and hh>12 and (sl[1].start<4 or sl[1].stop>a.shape[1]-4)):a[sl][lab[sl]==i+1]=0
    if n=='trufkenfucha':c[2],c[3]=c[3],c[2]                                             # it was out in frame 3 and glowing again in 4
    if n=='trayenko':c[8]=swans(c[8])
    if n=='baron':                                                                       # the furnace is out from frame 2 on
        a,b=c[1],c[2];best=None;H,W=a.shape[:2];ga=a[...,:3].mean(-1);gb=b[...,:3].mean(-1);Y0,Y1,X0,X1=int(H*.62),int(H*.88),int(W*.18),int(W*.72)
        for dy in range(-8,9):
            for dx in range(-14,15):
                d=np.abs(ga[Y0:Y1,X0:X1]-gb[Y0+dy:Y1+dy,X0+dx:X1+dx]);s=np.median(d)+d.mean()*.2
                if best is None or s<best[0]:best=(s,dy,dx)
        _,dy,dx=best;r,g,bl=[b[...,i].astype(int) for i in range(3)];fire=(r>150)&(r-bl>80)&(b[...,3]>0);fire[:int(H*.62)]=False;fire[:,:int(W*.4)]=False;fire[:,int(W*.74):]=False;fire[int(H*.86):]=False
        ys,xs=np.nonzero(fire);y0,y1,x0,x1=ys.min()-5,ys.max()+6,xs.min()-5,xs.max()+6;print('  furnace',best,(x0,x1,y0,y1));b[y0:y1,x0:x1]=a[y0-dy:y1-dy,x0-dx:x1-dx]
    if n=='duo':                                                                         # frame 8 cut the tall one in half: take him, running, from his own sheet
        a=c[7];lab,k=nd.label(nd.binary_dilation(a[...,3]>0,iterations=2));H,W=a.shape[:2]
        for i in range(1,k+1):
            m=lab==i;xs=np.nonzero(m.any(0))[0]
            if xs[0]<4:a[m]=0
        t=np.asarray(F.cells(os.path.join(F.FO,'duo_tall.png'),2,2)[1][0]).copy();L2,k2=nd.label(t[...,3]>0);s=nd.sum(np.ones(L2.shape),L2,range(1,k2+1));t[L2!=1+int(np.argmax(s))]=0
        t=Image.fromarray(t[:,::-1].copy(),'RGBA');t=t.crop(t.getbbox());q=H*.62/t.height;t=t.resize((int(t.width*q),int(t.height*q)),Image.LANCZOS)
        o=Image.new('RGBA',(int(W*1.7),H),(0,0,0,0));o.paste(Image.fromarray(a,'RGBA'),(o.width-W,0));ys=np.nonzero(a[...,3].any(1))[0];o.alpha_composite(t,(int(o.width-W+W*.30-t.width),int(ys[-1]-t.height-2)));c[7]=np.asarray(o).copy()
    return c
n0=''
def resize(a,s):
    f=a.astype(np.float32);al=f[...,3:]/255;f[...,:3]*=al;h,w=max(1,round(a.shape[0]*s)),max(1,round(a.shape[1]*s))
    ch=[np.asarray(Image.fromarray(f[...,i]).resize((w,h),Image.LANCZOS if s<1.2 else Image.BICUBIC)) for i in range(4)];A=np.clip(ch[3],0,255);o=np.zeros((h,w,4),np.uint8)
    for i in range(3):o[...,i]=np.clip(ch[i]/np.maximum(A/255,.02),0,255)
    o[...,3]=np.where(A>(70 if n0 in('mollfun','trayenko','trufkenfucha') else 105),255,0);return o
def webp(im,q):b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6,alpha_quality=100);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode(),len(b.getvalue())
def main():
    global n0
    out={};tot=0
    for n,(h,g) in SPEC.items():
        cs=cells(os.path.join(D,n+'.png'));print(n);n0=n
        cs=fixes(n,cs)
        if n in EDGE:cs=[ragged(a,EDGE[n],i,n=='katrun') for i,a in enumerate(cs)]
        ys=np.nonzero(cs[0][...,3].any(1))[0];s=h/(ys[-1]-ys[0]+1)*g*2;fr=[resize(a,s) for a in cs];W=max(a.shape[1] for a in fr);H=0;cut=[]
        for a in fr:
            y=np.nonzero(a[...,3].any(1))[0];b=a[y[0]:y[-1]+1];cut.append(b);H=max(H,b.shape[0])
        S=Image.new('RGBA',(W*3,H*3),(0,0,0,0))
        for i,b in enumerate(cut):S.paste(Image.fromarray(b,'RGBA'),(i%3*W+(W-b.shape[1])//2,i//3*H+H-b.shape[0]))
        S.save('/tmp/t/end_%s.png'%n);u,k=webp(S,86);tot+=k;out[n]={'w':W,'h':H,'g':g,'s':u};print('  ',W,H,k//1024,'KB')
    bg=Image.open(os.path.join(D,'title_bg.png')).convert('RGB');u,k=webp(bg,88);print('title',bg.size,k//1024,'KB; endings',tot//1024,'KB')
    open(os.path.join(F.ROOT,'src','endart.js'),'w').write('/* boss endings and the start screen, made by tools/ends_art.py (do not edit by hand) */\nconst ENDART='+json.dumps(out,separators=(',',':'))+';\nconst TITLEBG="'+u+'";\n')
main()
