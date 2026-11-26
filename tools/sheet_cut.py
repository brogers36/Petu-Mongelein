"""Cut the Chrono Trigger-style sprite sheets (flat #FF00FF key) into frames.
cut(path,rows,cols) -> frames[row][col] = RGBA image (cell-relative crop window shared by the whole row) plus anchor info."""
import numpy as np
from PIL import Image
from scipy import ndimage

def load_mask(path):
    a=np.asarray(Image.open(path).convert('RGB')).astype(np.int16)
    r,g,b=a[...,0],a[...,1],a[...,2]
    mag=np.minimum(r,b)-g          # how magenta a pixel is
    bg=(mag>70)&(np.abs(r-b)<110)
    fg=~bg
    fg=ndimage.binary_opening(fg,iterations=1)
    fg=ndimage.binary_erosion(fg,iterations=1)      # drop the pink fringe left by the key
    return a.astype(np.uint8),fg

def seam(fg,y0,y1,step=3):
    """lowest-cost left-to-right path through rows y0..y1 (cost = foreground), so touching figures are split along the gap"""
    H,W=fg.shape;y0=max(0,y0);y1=min(H,y1);band=fg[y0:y1].astype(np.float32)
    n=y1-y0;mid=(n-1)/2;cost=band+0.002*np.abs(np.arange(n)-mid)[:,None]
    acc=cost[:,0].copy();back=np.zeros((n,W),np.int16)
    for x in range(1,W):
        best=np.full(n,np.inf);arg=np.zeros(n,np.int16)
        for d in range(-step,step+1):
            sh=np.full(n,np.inf)
            if d>=0:sh[d:]=acc[:n-d] if d else acc
            else:sh[:d]=acc[-d:]
            m=sh<best;best[m]=sh[m];arg[m]=d
        acc=best+cost[:,x];back[:,x]=arg
    ys=np.zeros(W,int);y=int(np.argmin(acc))
    for x in range(W-1,-1,-1):ys[x]=y;y=y-back[y,x]
    return ys+y0

def cut(path,rows,cols):
    a,fg=load_mask(path);H,W=fg.shape;ch=H/rows;cw=W/cols
    cuts=[np.zeros(W,int)]+[seam(fg,int(ch*k-70),int(ch*k+70)) for k in range(1,rows)]+[np.full(W,H)]
    yy=np.arange(H)[:,None]
    cells={}
    for r in range(rows):
        band=fg&(yy>=cuts[r][None,:])&(yy<cuts[r+1][None,:])
        lab,n=ndimage.label(band);objs=ndimage.find_objects(lab);sz=ndimage.sum(band,lab,range(1,n+1))
        for i in range(n):
            if sz[i]<25:continue
            sl=objs[i];cx=(sl[1].start+sl[1].stop)/2;c=min(cols-1,int(cx//cw))
            cells.setdefault((r,c),[]).append((sz[i],sl,lab==i+1))
    frames={}
    for (r,c),comps in cells.items():
        comps.sort(key=lambda t:-t[0]);main=comps[0][1]
        m=np.zeros_like(fg)
        for s,sl,mk in comps:
            near=sl[0].start<main[0].stop+24 and sl[0].stop>main[0].start-24 and sl[1].start<main[1].stop+24 and sl[1].stop>main[1].start-24
            if mk is comps[0][2] or (near and s>=25):m|=mk
        frames[(r,c)]=m
    out=[]
    for r in range(rows):
        boxes=[]
        for c in range(cols):
            m=frames[(r,c)];ys,xs=np.nonzero(m);boxes.append((xs.min()-c*cw,ys.min(),xs.max()-c*cw,ys.max()))
        x0=min(b[0] for b in boxes);y0=min(b[1] for b in boxes);x1=max(b[2] for b in boxes);y1=max(b[3] for b in boxes)
        row=[]
        for c in range(cols):
            m=frames[(r,c)];X0=int(round(x0+c*cw));X1=int(round(x1+c*cw))+1
            rgba=np.zeros((int(y1-y0+1),X1-X0,4),np.uint8)
            sub=m[int(y0):int(y1)+1,max(0,X0):min(W,X1)];col=a[int(y0):int(y1)+1,max(0,X0):min(W,X1)]
            ox=max(0,X0)-X0
            rgba[:,ox:ox+sub.shape[1],:3]=col;rgba[:,ox:ox+sub.shape[1],3]=sub*255
            im=Image.fromarray(rgba,'RGBA');im.info['y0']=int(y0);row.append(im)
        out.append(row)
    return out

def shrink(im,scale):
    """area-average downscale in premultiplied alpha, hard alpha"""
    a=np.asarray(im).astype(np.float32)/255;al=a[...,3:4];pm=np.concatenate([a[...,:3]*al,al],-1)
    W=max(1,round(im.width*scale));H=max(1,round(im.height*scale))
    chans=[np.asarray(Image.fromarray(pm[...,k]).resize((W,H),Image.BOX)) for k in range(4)]
    pm2=np.stack(chans,-1);A=pm2[...,3:4];rgb=np.where(A>1e-4,pm2[...,:3]/np.maximum(A,1e-4),0)
    out=np.zeros((H,W,4),np.uint8);out[...,:3]=np.clip(rgb*255,0,255);out[...,3]=(A[...,0]>.45)*255
    return Image.fromarray(out,'RGBA')
