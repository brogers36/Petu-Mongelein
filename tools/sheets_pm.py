"""Build src/sheets.js from the Chrono Trigger-style sprite sheets in art/sheets/ (flat #FF00FF key).
Party sheets are 4x4 (front, back, left walk, battle poses); people, the dog and the companions are 4x3.
Every character gets: map frames (down/up/left x4), a dialogue portrait, and (party + cutscene cast) cutscene frames;
the party also gets battle frames; the companions get their two battle/map frames.  Run: python3 tools/sheets_pm.py"""
import os,sys,json
import numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sheet_cut import cut,shrink
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SH=os.path.join(ROOT,'art','sheets');OUT=os.path.join(ROOT,'src','sheets.js')
CH=('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&()*+,-/:;<=>?@[]^_{}~'
    +''.join(chr(c) for c in range(0x391,0x3a2))+''.join(chr(c) for c in range(0x3a3,0x3ca)))
PARTY=['kallfuray','nawel','rayen','llankapan','nanku','wenuray','lienkura','liwen','ayelen','kuyen']
PEOPLE=['kuku','lonko','nanaN','elder','fisher','fisherw','seller','vecino','teacher','palinA','palinB','childf','child','duo_tall','duo_short',
        't_hombre','t_hombre2','t_peni','t_pescador','t_tren','t_jardin','t_joven','t_joven2','t_mujer','t_mujer2','t_lamngen','t_profe','t_nina','t_nino','t_abuelo','t_abuela','t_feria','t_varela']   # townspeople: tools/townsfolk.py
ROWS4=set()                                 # people drawn from party sheets (none now)
TALL={'duo_tall':38,'duo_short':28,'t_hombre':31,'t_tren':32,'t_abuela':27,'t_nina':25,'t_nino':25}          # map height of the cartoon pair
SMALL={'child','childf','t_nina','t_nino'}
CUTCAST=set(PARTY)|{'kuku','fisher','fisherw','vecino'}
PETS={'pudu':('side','h',46),'chine':('side','h',46),'pangi':('side','h',50),'namku':('front','h',62)}
# walking cycle used by the map: game frames 0..3 = stand, step, stand, other step
WALK=[0,1,0,3]

def bbox(im):
    a=np.asarray(im)[...,3];ys,xs=np.nonzero(a);return xs.min(),ys.min(),xs.max()+1,ys.max()+1

def outline(im):
    """1px dark outline outside the figure (Chrono Trigger style), from the darkened neighbour colour"""
    a=np.asarray(im).astype(np.int16);H,W=a.shape[:2]
    out=np.zeros((H+2,W+2,4),np.int16);out[1:-1,1:-1]=a;al=out[...,3]>0;res=out.copy()
    for y in range(H+2):
        for x in range(W+2):
            if al[y,x]:continue
            for dx,dy in ((0,1),(1,0),(-1,0),(0,-1)):
                xx,yy=x+dx,y+dy
                if 0<=xx<W+2 and 0<=yy<H+2 and al[yy,xx]:
                    c=out[yy,xx,:3];res[y,x,:3]=(c*.28).astype(int);res[y,x,3]=255;break
    return Image.fromarray(res.astype(np.uint8),'RGBA')

def sharpen_edges(im):
    """darken the outermost ring of the figure a little so the silhouette reads at map size"""
    a=np.asarray(im).astype(np.float32);al=a[...,3]>0;H,W=al.shape
    pad=np.pad(al,1);inner=pad[:-2,1:-1]&pad[2:,1:-1]&pad[1:-1,:-2]&pad[1:-1,2:]
    edge=al&~inner;a[edge,:3]*=.72
    return Image.fromarray(a.astype(np.uint8),'RGBA')

def fit(im,w,h,anchor='bottom'):
    """place im on a w x h canvas, centred horizontally, feet on the bottom row"""
    c=Image.new('RGBA',(w,h),(0,0,0,0));x=(w-im.width)//2;y=h-im.height if anchor=='bottom' else (h-im.height)//2
    c.alpha_composite(im,(x,y)) if (0<=x and 0<=y and im.width<=w and im.height<=h) else c.paste(im,(x,y),im)
    return c

def trim_rows(frames):
    """crop a list of same-size frames to their shared bounding box"""
    bs=[bbox(f) for f in frames];x0=min(b[0] for b in bs);y0=min(b[1] for b in bs);x1=max(b[2] for b in bs);y1=max(b[3] for b in bs)
    return [f.crop((x0,y0,x1,y1)) for f in frames]

def encode(groups):
    """groups: {key:[RGBA images]} -> palette (shared by the character) and frames as row strings"""
    px=np.concatenate([np.asarray(f)[np.asarray(f)[...,3]>0][:,:3] for fs in groups.values() for f in fs])
    n=min(len(CH),96)
    q=Image.fromarray(px.reshape(1,-1,3).astype(np.uint8)).quantize(colors=n,method=Image.Quantize.MEDIANCUT)
    pal=np.array(q.getpalette()[:n*3]).reshape(-1,3).astype(int)
    def enc(f):
        a=np.asarray(f).astype(int);H,W=a.shape[:2];rows=[]
        idx=((a[...,None,:3]-pal[None,None])**2).sum(-1).argmin(-1)
        for y in range(H):rows.append(''.join('.' if a[y,x,3]==0 else CH[idx[y,x]] for x in range(W)))
        return rows
    out={k:[enc(f) for f in fs] for k,fs in groups.items()}
    used=sorted({ch for fs in out.values() for rows in fs for r in rows for ch in r if ch!='.'},key=CH.index)
    return {ch:'#%02x%02x%02x'%tuple(pal[CH.index(ch)]) for ch in used},out

def uncrop(f,ref):
    """the sheet cut the top of this figure's head: rebuild the missing crown from the back view, which is not cut"""
    a=np.asarray(f).astype(np.int16)
    if not a[0,:,3].any():return f
    rb=np.asarray(ref).astype(np.int16);ys,xs=np.nonzero(rb[...,3]);hb=ys.max()-ys.min()+1
    fy,fx=np.nonzero(a[...,3]);hf=fy.max()-fy.min()+1
    m=int(max(0,min(60,round(hb*.97-hf))))
    if m<=0:return f
    top=np.nonzero(a[0,:,3])[0];fcx=(top.min()+top.max())/2
    # silhouette of the back view: the m rows above the row where its width matches the front's cut width
    wcut=top.max()-top.min()+1;by0=ys.min();k=0
    while k<60:
        r=np.nonzero(rb[by0+k,:,3])[0]
        if len(r) and r.max()-r.min()+1>=wcut:break
        k+=1
    capc=rb[max(by0,by0+k-m):by0+k];capc=capc[-m:] if capc.shape[0]>=m else np.pad(capc,((m-capc.shape[0],0),(0,0),(0,0)))
    cap=capc[...,3]>0
    cr=np.nonzero(rb[by0+k,:,3])[0];bcx=(cr.min()+cr.max())/2 if len(cr) else rb.shape[1]/2
    H,W=a.shape[:2];out=np.zeros((H+m,W,4),np.int16);out[m:]=a
    cols=a[0,:,:3];op=a[0,:,3]>0;idx=np.nonzero(op)[0]
    for y in range(m):
        for x in range(W):
            sx=int(round(x-fcx+bcx))
            if 0<=sx<cap.shape[1] and cap[y,sx]:
                out[y,x,:3]=capc[y,sx,:3];out[y,x,3]=255     # hair of the crown, as seen in the back view
    im=Image.fromarray(out.clip(0,255).astype(np.uint8),'RGBA');im.info['y0']=0;return im

def person(name,party):
    rows=cut(os.path.join(SH,name+'.png'),4 if party or name in ROWS4 else 3,4)
    front,back,side=rows[0],rows[1],rows[2]
    if front[0].info.get('y0',9)<=1:front=[uncrop(f,back[0]) for f in front]   # head cut off by the top of the sheet
    stand=front[0];x0,y0,x1,y1=bbox(stand);hsrc=y1-y0
    G={}
    # ---- map frames: 30 px tall figure (24 for children) + 1 px outline
    hm=TALL.get(name,24 if name in SMALL else 30);s=hm/hsrc
    for key,row in (('down',front),('up',back),('left',side)):
        fr=trim_rows([shrink(f,s) for f in row])
        fr=[outline(sharpen_edges(f)) for f in fr]
        G['m_'+key]=[fr[i] for i in WALK]
    # ---- dialogue portrait: head and shoulders, 40 px box
    sp=.34 if name not in SMALL else .36
    big=shrink(stand,sp);a=np.asarray(big)[...,3];ys,xs=np.nonzero(a);top=ys.min()
    head=a[top:top+int(big.height*.3)];hx=np.nonzero(head.any(0))[0];cx=int((hx.min()+hx.max())/2)
    por=big.crop((cx-20,top-1,cx+20,top+37))
    G['por']=[outline(por).crop((1,1,41,39))]
    # ---- cutscene frames: 54 x 96 canvas (callers draw it at 54x96, 36x64 or 27x48)
    if name in CUTCAST:
        sc=min(92/hsrc,50/max(f.width for f in front))
        for key,row,ids in (('down',front,[0]),('up',back,[0]),('left',side,WALK)):
            fr=trim_rows([shrink(row[i],sc) for i in sorted(set(ids))]);m=dict(zip(sorted(set(ids)),fr))
            G['c_'+key]=[fit(outline(m[i]),54,96) for i in ids]
    # ---- battle frames (party): idle, step, lunge, step back, facing left, 46 px tall standing (six fit in the column)
    if party:
        bat=rows[3];sb=46/hsrc
        bf=[shrink(bat[0],sb),shrink(side[1],sb),shrink(bat[1],sb),shrink(side[3],sb)]
        # the battle-pose row shares one crop window, so the lunge keeps its forward reach;
        # the two walk frames are placed so their body centre sits where the idle body is
        W=max(f.width for f in bf)+2;H=max(f.height for f in bf)+2
        ix0,iy0,ix1,iy1=bbox(bf[0]);icx=(ix0+ix1)/2+(W-2-bf[0].width)//2+1
        out=[]
        for k,f in enumerate(bf):
            o=outline(f);c=Image.new('RGBA',(W,H),(0,0,0,0))
            if k in (0,2):x=(W-o.width)//2
            else:fx0,_,fx1,_=bbox(o);x=int(round(icx-(fx0+fx1)/2))
            x=max(0,min(W-o.width,x));c.alpha_composite(o,(x,H-o.height));out.append(c)
        G['bat']=out
    return G

def pet(name):
    rows=cut(os.path.join(SH,name+'.png'),3,4);view,dim,val=PETS[name]
    row=rows[0] if view=='front' else rows[2]
    b=[bbox(f) for f in row[:2]];w=max(x[2]-x[0] for x in b);h=max(x[3]-x[1] for x in b)
    s=val/(h if dim=='h' else w)
    fr=trim_rows([shrink(f,s) for f in row[:2]])
    return {'pet':[outline(f) for f in fr]}

def dog():
    rows=cut(os.path.join(SH,'dog.png'),3,4);G={}
    x0,y0,x1,y1=bbox(rows[2][0]);s=13/(y1-y0)
    for key,row in (('down',rows[0]),('up',rows[1]),('left',rows[2])):
        fr=trim_rows([shrink(row[i],s) for i in (0,1)]);G['m_'+key]=[outline(f) for f in fr]
    return G

def main():
    D={}
    for n in PARTY:pal,fr=encode(person(n,True));D[n]={'pal':pal,**fr}
    for n in PEOPLE:pal,fr=encode(person(n,False));D[n]={'pal':pal,**fr}
    pal,fr=encode(dog());D['dog']={'pal':pal,**fr}
    for n in PETS:pal,fr=encode(pet(n));D['pet_'+n]={'pal':pal,**fr}
    js='/* Chrono Trigger-style character sprites cut from art/sheets/ by tools/sheets_pm.py (do not edit by hand) */\nconst SHEETS='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n'
    open(OUT,'w',encoding='utf-8').write(js)
    print('wrote',OUT,len(js)//1024,'KB')
    for k,v in D.items():print(' ',k,{g:(len(fs[0][0]),len(fs[0]),len(fs)) for g,fs in v.items() if g!='pal'},len(v['pal']),'colours')

if __name__=='__main__':main()
