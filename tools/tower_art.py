"""The living tower of Chapter 9, from Brandon's art (art/tower/sheets, Dec 24, 2026) -> src/towerart.js, art/foes/t*.png, art/ends/t*.png.
  the wall    pieces 2, 3 and 1 of tower_facade.png joined into one strip (380 x 4840, twice the game's size), with small ledges added between the balconies;
              its outline, its lit windows and its pipes (for the light that runs up them) are measured from the picture
  the rest    hand, window eyes, platform and contracts; twelve objects; floors and walls; the two story pictures, and the sky behind the tower without it
The code-drawn stand-ins and their tool are in art/held/standins_tower.   Run: python3 tools/tower_art.py, then foes_art.py, hd_battle.py, ends_art.py"""
import os,sys,io,json,base64
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SH=os.path.join(ROOT,'art','tower','sheets');L=Image.LANCZOS
op=lambda n:Image.open(os.path.join(SH,n+'.png')).convert('RGB')
def key(im,glass=False,cast=False):
    a=np.asarray(im).astype(int);r,g,b=a[...,0],a[...,1],a[...,2];m=np.minimum(r,b)-g;bg=(m>88)&(np.abs(r-b)<120)
    if glass:lab,n=nd.label(bg);sz=nd.sum(bg,lab,range(1,n+1));bg=np.isin(lab,np.nonzero(sz>1500)[0]+1)
    near=nd.binary_dilation(bg,iterations=3);q=a.copy();t=(near|glass|cast)&(m>6)&~bg;v=g+4
    for i in(0,2):q[...,i]=np.where(t,np.minimum(q[...,i],v+np.maximum(0,q[...,i]-np.minimum(r,b))),q[...,i])
    fg=~bg;lab,n=nd.label(fg);sz=nd.sum(fg,lab,range(1,n+1));fg&=~np.isin(lab,np.nonzero(sz<12)[0]+1)
    return Image.fromarray(np.dstack([q,fg*255]).clip(0,255).astype(np.uint8),'RGBA')
def rs(im,w=None,h=None):
    k=w/im.width if w else h/im.height;f=np.asarray(im).astype(np.float32);al=f[...,3:]/255;f=np.dstack([f[...,:3]*al,f[...,3]]);sz=(max(1,round(im.width*k)),max(1,round(im.height*k)))
    c=[np.asarray(Image.fromarray(f[...,i]).resize(sz,L if k<1.2 else Image.BICUBIC)) for i in range(4)];A=np.clip(c[3],0,255);o=np.dstack([np.clip(c[i]/np.maximum(A/255,.02),0,255) for i in range(3)]+[np.where(A>110,255,0)]).astype(np.uint8);return Image.fromarray(o,'RGBA')
trim=lambda im:im.crop(im.getbbox())
def b64(im,q=None):b=io.BytesIO();im.save(b,'WEBP',method=6,**(dict(lossless=True) if q is None else dict(quality=q,alpha_quality=100)));return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
def foes():
    for n in('twun','tponon','tnge','tlongko'):
        a=np.asarray(op(n)).astype(int).copy();r,g,b=a[...,0],a[...,1],a[...,2];pure=(r>190)&(b>190)&(g<110);t=(np.minimum(r,b)-g>12)&~nd.binary_dilation(pure,iterations=4)
        a[t,2]=(g[t]+.3*(b[t]-g[t])).astype(int)                                          # red eyes and carpets that lean to purple: red, or they would be keyed out
        Image.fromarray(a.astype(np.uint8)).save(os.path.join(ROOT,'art','foes',n+'.png'));op('end_'+n).save(os.path.join(ROOT,'art','ends',n+'.png'))
K=380/240
def asleep(im):                                                                        # the head before it wakes: the same drawing with the light out of its eyes
    a=np.asarray(im).astype(float).copy();h,w=a.shape[:2];Y,X=np.mgrid[0:h,0:w];r,g,b=a[...,0],a[...,1],a[...,2];m=(a[...,3]>0)&(Y>h*.34)&(Y<h*.56)&(abs(X/w-.5)<.32)&(g>r+18)&(b>r+12);m=nd.binary_dilation(m,iterations=1)&(a[...,3]>0)&(Y<h*.56)&(g>r+4)
    l=(g/255)[...,None];a[...,:3]=np.where(m[...,None],np.array([14,24,34])+l*np.array([22,34,44]),a[...,:3]);return Image.fromarray(a.clip(0,255).astype(np.uint8),'RGBA')
HW=372                                                                                    # the head's shoulders, as wide as the building
def head():
    '''the head as the top of the building (Dec 24, 2026: "it needs to blend naturally into the rest"): shoulders cut along their own rim, the facade rises to that line'''
    fr=[];rng=np.random.default_rng(3)
    for n,c,i in(('tlongko',2,0),('tlongko',2,1),('tlongko',2,2),('tlongko',2,3),('end_tlongko',3,8)):
        s=key(op(n),cast=True);w=s.width/c;q=s.crop((round(i%c*w),round(i//c*w),round((i%c+1)*w),round((i//c+1)*w)))
        a=np.asarray(q).copy()
        if not fr:M0=a[...,3]
        if n=='tlongko' and i==2:                                                         # lightning past the cell: a ragged end
            H,W=a.shape[:2];r=nd.gaussian_filter1d(rng.random(H),2);r=(r-r.min())/np.ptp(r);X=np.arange(W)[None];a[...,3][(X>W-6-r[:,None]*40)&(np.arange(H)[:,None]<H*.9)&~nd.binary_dilation(np.asarray(M0)[:H,:W]>0,iterations=2)]=0
        q=Image.fromarray(a)
        lo=np.nonzero(np.asarray(q)[int(w*.965):,:,3].max(0)>0)[0];x0,x1=lo[0],lo[-1]+1;q=q.crop((max(0,x0-40),0,min(q.width,x1+40),q.height));k=HW/(x1-x0);z=rs(q,w=q.width*k);fr.append((z,round((x0-max(0,x0-40))*k)));print('head',n,i,z.size,x0,x1)
    return fr
def wall():
    s=key(op('tower_facade'),cast=True);P=lambda i:s.crop((i*256+8,0,i*256+248,1024));W,H=380,4840;S=Image.new('RGBA',(W,H),(0,0,0,0));led=[]
    y4=564-round(94*K);p=rs(P(1),w=W);y3=y4+p.height;led+=[y4+v*K for v in(233,506,780)]
    a=np.asarray(p).copy();b=np.zeros_like(a);Y0,Y1=524-y4,740-y4                          # the last floors open out to the width of the shoulders
    for y in range(p.height):
        t=np.clip((Y1-y)/(Y1-Y0),0,1);f=1+(HW/326-1)*t*t*(3-2*t);X=np.round((np.arange(W)-W/2+.5)/f+W/2-.5).astype(int);ok=(X>=0)&(X<W);b[y,ok]=a[y,X[ok]]
    H0=HEAD[0][0];ha=np.asarray(H0);rim=np.full(W,564.)                                    # the rim of the shoulders, measured on the picture
    for x in range(W):
        hx=x-(W-HW)//2+HEAD[0][1]
        if 0<=hx<H0.width:
            col=ha[:,hx,3]>0;yy=H0.height-1
            while yy>0 and col[yy]:yy-=1
            rim[x]=564-(H0.height-1-yy)
    nk=np.abs(np.arange(W)-W/2);edge=np.median([rim[q] for q in range(W) if 116<abs(q-W/2)<124]);top=np.where(nk<120,edge+8+7*(1-(nk/120)**2),np.minimum(rim+7,563));top=nd.gaussian_filter1d(top,3);top[:4]=top[4];top[-4:]=top[-5]
    for i,(h,off) in enumerate(HEAD):                                                      # and every head is cut along that same line, so the wall closes over the neck
        a2=np.asarray(h).copy()
        for x in range(W):
            hx=x-(W-HW)//2+off
            if 0<=hx<h.width:a2[max(0,h.height-1-int(564-top[x])+3):,hx,3]=0
        a2[-34:,:max(0,off+2),3]=0;a2[-34:,off+HW-2:,3]=0;HEAD[i]=(Image.fromarray(a2),off)
    for x in range(W):
        t=int(round(top[x]))-y4;b[:max(0,t),x,3]=0
        if b[t+14,x,3]:
            for i,c in enumerate([(24,22,20),(226,220,202),(212,205,186),(196,189,170),(186,178,160),(176,168,150),(168,160,142),(160,152,134),(148,140,124),(120,113,100),(84,79,70),(30,28,26)]):b[t+i,x]=(*c,255)
            for i in range(12,34):b[t+i,x,:3]=(b[t+i,x,:3]*(.55+.45*(i-12)/22)).astype(np.uint8)
    p=Image.fromarray(b);S.paste(p,(0,y4),p)
    p=rs(P(2),w=W);S.paste(p,(0,y3),p);y1=y3+p.height;led+=[y3+v*K for v in(233,506,780)]
    c=1024-(H-y1)/K;p=rs(s.crop((0,int(c),256,1024)),w=round(256*K));S.paste(p,(round((W-256*K)/2),H-p.height),p);led.append(H-p.height+(322-c)*K)
    slab=rs(P(1).crop((0,237,240,264)),w=round(W*.96));rl=Image.new('RGBA',(slab.width,slab.height+26),(0,0,0,0));rl.paste(slab,(0,26),slab);d=ImageDraw.Draw(rl)
    for x in range(6,slab.width-6,19):d.rectangle([x-1,4,x+3,28],fill='#1c2024');d.rectangle([x,4,x+2,28],fill='#6e7c82')
    d.rectangle([4,1,slab.width-5,6],fill='#1c2024');d.rectangle([5,2,slab.width-6,5],fill='#7c8a90');d.rectangle([5,2,slab.width-6,2],fill='#aab6ba');d.rectangle([4,14,slab.width-5,16],fill='#4c585e');slab=rl                                    # small ledges between the balconies: a place to rest
    for y in(1040,1436,1836,2624,3056,3900,4080,4260):S.alpha_composite(slab,(round((W-slab.width)/2),y-24));led.append(y+4)
    a=np.asarray(S).astype(int);r,g,b,al=[a[...,i] for i in range(4)];on=al>0
    half=[int(max(abs(np.nonzero(on[min(H-1,y)])[0]-190))/2) if on[min(H-1,y)].any() else 60 for y in range(0,H+1,40)]
    lit=on&(((r>195)&(g>165)&(r-b>30)&(b>90))|((g>165)&(b>160)&(g-r>30)));lab,n=nd.label(nd.binary_closing(lit,iterations=3));win=[]
    for sl in nd.find_objects(lab):
        h,w=sl[0].stop-sl[0].start,sl[1].stop-sl[1].start
        if 12<=h<=44 and 12<=w<=90 and sl[0].start>640:win.append([sl[1].start//2,sl[0].start//2,(w+1)//2,(h+1)//2])
    pipe=on&(g-r>17)&(g-r<62)&(np.abs(b-g)<17)&(g>50)&(g<185);jn=nd.binary_closing(pipe,structure=np.ones((9,3)));lab,n=nd.label(jn)
    for i,sl in enumerate(nd.find_objects(lab)):
        if sl[0].stop-sl[0].start<84:pipe[sl][lab[sl]==i+1]=False
    v=(g/150).clip(.4,1);G=np.dstack([v*110,v*255,v*225,nd.gaussian_filter(nd.binary_dilation(pipe)*255.,1)]).clip(0,255).astype(np.uint8)
    S.save('/tmp/t/strip2.png');Image.fromarray(G,'RGBA').save('/tmp/t/glow2.png');print('ledges',sorted(round(y/2) for y in led),'windows',len(win))
    return S,Image.fromarray(G,'RGBA').resize((190,H//2),L),sorted(round(y/2) for y in led),half,win
def cellsof(n,c,r,glass=False):s=key(op(n),glass);w,h=s.width/c,s.height/r;return [s.crop((round(x*w),round(y*h),round((x+1)*w),round((y+1)*h))) for y in range(r) for x in range(c)]
def objects():
    o={};q=cellsof('tower_objects',4,3);q[3]=cellsof('tower_objects',4,3,True)[3]
    for i,(n,a) in enumerate([('desk0',dict(w=112)),('desk1',dict(w=112)),('pillar',dict(h=100)),('part',dict(w=70)),('valve0',dict(w=80)),('valve1',dict(w=80)),('post0',dict(h=92)),('post1',dict(h=92)),('gate0',dict(w=172)),('gate1',dict(w=172)),('gate2',dict(w=172)),('lift',dict(w=100))]):o[n]=rs(trim(q[i]),**a)
    c=cellsof('tower_climb',3,2);k=.72
    for i,n in((0,'hand0'),(1,'hand1')):
        im=c[i];x0,_,x1,_=im.getbbox();im=im.crop((x0,0,x1,im.getbbox()[3]));o[n]=rs(im,w=im.width*k)
    o['eye1']=rs(trim(c[2]),w=58);o['eye0']=rs(trim(c[3]),w=58)
    a=np.asarray(c[5]);lab,n=nd.label(nd.binary_dilation(a[...,3]>0,iterations=2));pp=[sl for sl in nd.find_objects(lab) if sl[0].stop-sl[0].start>40]
    for i,sl in enumerate(pp[:6]):o['paper%d'%i]=rs(trim(Image.fromarray(a[sl])),w=26)
    b=key(Image.open(os.path.join(SH,'nature.png')).convert('RGB').crop((1024,512,1536,1024)),cast=True);a=np.asarray(b).copy();a[...,3][(a[...,1].astype(int)-a[...,0]<-2)|(a[...,3]==0)]=0;b=trim(Image.fromarray(a));b=b.crop((0,0,b.width,int(b.height*.93)))
    for i,w in enumerate((20,30,40)):o['leaf%d'%i]=rs(b,w=w)
    g=trim(c[4]);g=rs(g,w=200);o['gondola']=g;print('gondola',g.size,'papers',len(pp));return o
def ground():
    g=op('tower_ground');cw,ch=g.width//4,g.height//2;c=lambda x,y:g.crop((x*cw,y*ch,(x+1)*cw,(y+1)*ch));o={}
    for i,n in enumerate(('wun','ponon','nge','longko')):o['f_'+n]=c(i,0).crop((2,2,cw-2,ch-2)).resize((256,256),L)
    for i,n in enumerate(('wun','ponon','nge')):o['w_'+n]=c(i,1).crop((3,1,cw-3,ch-2)).resize((96,72),L)
    o['carpet']=c(3,1).crop((42,4,294,ch-4)).resize((96,128),L);return {k:v.convert('RGBA') for k,v in o.items()}
def storm(o):                                                                           # the last battle: his two skies, the mist in front cut from them, and the piece of roof
    for k in('night','dawn'):
        im=op('storm_'+k);o['st_'+k]=im.resize((800,450),L).convert('RGBA');f=im.crop((0,500,1344,756)).resize((800,152),L).convert('RGBA');rng=np.random.default_rng(6);n=nd.gaussian_filter1d(rng.random(800),14,mode='wrap');n=(n-n.min())/np.ptp(n)
        y=np.arange(152)[:,None];f.putalpha(Image.fromarray((np.clip((y-n[None]*34)/40,0,1)*255).astype(np.uint8)));o['mist_'+k]=f
def vats():
    z=key(op('vats'),cast=True);r={};q=[z.crop((i%4*256,i//4*512,i%4*256+256,i//4*512+512)) for i in range(8)]                 # cast: no pink left in the glass
    for i,c in enumerate(q):
        a=np.asarray(c).copy();lab,n=nd.label(nd.binary_dilation(a[...,3]>0,iterations=2));sz=nd.sum(a[...,3]>0,lab,range(1,n+1));a[...,3][(lab!=np.argmax(sz)+1)]=0;v=trim(Image.fromarray(a));r['vat%d'%i]=rs(v,h=146 if i<4 else 154);
        if i<4:r['vatb%d'%i]=rs(v,h=206)
    return r
def scenes():
    def plate(n):                                                                         # the same place with nothing in the middle
        A=np.asarray(op(n)).astype(float);H,W=A.shape[:2];P=A.copy();rng=np.random.default_rng(4);x0=352
        for r0,r1,x1 in((0,352,1000),(352,H,872)):
            lf=nd.gaussian_filter1d(np.median(A[:,x0-24:x0],1),3,axis=0);rt=nd.gaussian_filter1d(np.median(A[:,x1:x1+24],1),3,axis=0) if r0==0 else lf;t=np.linspace(0,1,x1-x0)[None,:,None];t=t*t*(3-2*t)
            Q=lf[:,None]*(1-t)+rt[:,None]*t+(rng.random((H,x1-x0,1))-.5)*5;m=np.clip((np.arange(H)[:,None,None]-470)/34,0,1);ln=A[:,20:360];ln=np.concatenate([ln[:,::-1],ln],1)[:,20:20+x1-x0];Q=Q*(1-m)+ln*m
            f=np.zeros((1,x1-x0,1));f[0,:36,0]=1-np.linspace(0,1,36);f[0,-36:,0]=np.linspace(0,1,36);Q=A[:,x0:x1]*f+Q*(1-f);P[r0:r1,x0:x1]=Q[r0:r1]
        return P
    P=plate('tower_wakes');H,W=P.shape[:2]
    P=Image.fromarray(P.clip(0,255).astype(np.uint8));M=Image.new('L',(W,H),0);ImageDraw.Draw(M).polygon([(576,10),(770,10),(772,180),(792,208),(792,430),(838,520),(842,640),(980,700),(700,756),(380,712),(498,640),(516,520),(560,430),(554,204),(574,170)],fill=255);M=M
    A=np.asarray(op('tower_wakes')).astype(float);inn=np.asarray(M)>127;d=np.sqrt(((A-np.asarray(P).astype(float))**2).sum(-1));like=(d<27)|(~inn);like[470:]=~inn[470:]         # sky that touches the outline is not tower
    lab,_=nd.label(like);out=lab==lab[5,5];lab,n=nd.label(~out,structure=np.ones((3,3)));sz=nd.sum(~out,lab,range(1,n+1));body=np.isin(lab,np.nonzero(sz>40)[0]+1)
    M=Image.fromarray((nd.gaussian_filter(np.where(body&inn,255.,0),.9)).astype(np.uint8));M2=np.asarray(M).copy();q=np.asarray(Image.fromarray(np.where(inn,255,0).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6)));M2[470:]=q[470:];M=Image.fromarray(M2)
    T=op('tower_wakes').convert('RGBA');T.putalpha(M);T.save('/tmp/t/tlay.png');sz=(800,450);P.save('/tmp/t/plate.png')
    D=Image.fromarray(plate('tower_hill').clip(0,255).astype(np.uint8))
    def soft(im):im=im.resize(sz,L).convert('RGBA');im.putalpha(Image.fromarray(np.repeat((np.clip(np.arange(450)/110,0,1)*255).astype(np.uint8)[:,None],800,1)));return im
    return {'night':op('tower_wakes').resize(sz,L),'plate':soft(P),'tower':T.resize(sz,L),'hill':op('tower_hill').resize(sz,L),'day':soft(D)}
def portrait():                                                                            # Varela's face in the dialogue box: his own portrait when there is one, or the one on his giant screen
    q=os.path.join(SH,'varela_portrait.png')
    if os.path.exists(q):im=op('varela_portrait');im=im.crop((120,44,990,835))
    else:im=Image.open(os.path.join(ROOT,'art','cut','pantalla.png')).convert('RGB').crop((574,98,772,278))
    return im.resize((132,120),L).convert('RGBA')
if __name__=='__main__':
    foes();HEAD=head();S,G,led,half,win=wall();ob=objects();ob.update({'head%d'%i:h[0] for i,h in enumerate(HEAD)});HEAD.append((asleep(HEAD[1][0]),HEAD[1][1]));ob['head5']=HEAD[5][0];gr=ground();sc=scenes();storm(sc);ob.update(vats());import foes_art as F,hd_battle as HB;c=F.cells(os.path.join(ROOT,'art','foes','tlongko.png'),2,2);bb,_=F.CREAT['tlongko'];k=F.fitscale(c[0][0],bb);fr=[c[0][0],c[0][1],c[1][0],c[1][1]];ob['sleep']=asleep(HB.fit2(F.frameset(fr,k*2,pad=2)[1],F.frameset(fr,k)[1]));sl=trim(key(op('roof_slab')));print('slab',sl.size);ob['slab']=rs(sl,w=640)
    o={'strip':b64(S,88),'glow':b64(G,60),'por':b64(portrait()),'led':led,'half':half,'win':win,'obj':{k:b64(v,90 if k[:4]=='head' else None) for k,v in ob.items()},'headx':[round((h[1]+HW/2-h[0].width/2)/2,1) for h in HEAD],'gr':{k:b64(v,90) for k,v in gr.items()},'sc':{k:b64(v,86) for k,v in sc.items()}}
    t='/* the living tower, from Brandon\'s art, by tools/tower_art.py (do not edit by hand) */\nconst TOWERART='+json.dumps(o,separators=(',',':'))+';\n';open(os.path.join(ROOT,'src','towerart.js'),'w').write(t);print('towerart.js',len(t)//1024,'KB')
    s=S;V=Image.new('RGB',(1900,1330),(90,110,150))
    for i in range(4):p=s.crop((0,i*1210,380,i*1210+1210));V.paste(p,(i*390,5),p)
    p=G.crop((0,1200,190,1840)).resize((330,1110));V.paste(p,(1565,5),p);V.save('/tmp/t/ws.png')
    V=Image.new('RGB',(960,1000),(70,84,120))
    for j,i in enumerate((0,4)):h,x=HEAD[i];V.paste(S.crop((0,200,380,1100)),(50+j*480,100),S.crop((0,200,380,1100)));V.paste(h,(50+j*480+4-x,100+364-h.height),h)
    V.save('/tmp/t/crown.png');V=Image.new('RGB',(1600,1500),(90,110,150));x=y=4;mh=0
    for k,p in list(ob.items())+list(gr.items()):
        if x+p.width>1590:x=4;y+=mh+4;mh=0
        V.paste(p,(x,y),p);x+=p.width+6;mh=max(mh,p.height)
    V.paste(sc['plate'],(0,1030));V.paste(sc['day'],(800,1030));V.save('/tmp/t/wo.png')
