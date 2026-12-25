"""Brandon's art for the secret areas (Dec 24, 2026): art/areas/bg_*.png, obj_*.png, ground_*.png -> src/areaart.js.
Backgrounds 800x448, objects cut out of their magenta cells at twice their size on the map, grounds as repeating squares.  Run: python3 tools/area_art.py"""
import os,io,base64,json
import numpy as np
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));A=os.path.join(R,'art','areas')
def uri(im):b=io.BytesIO();im.save(b,'WEBP',lossless=True,quality=100,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
def bg(k):
    im=Image.open(os.path.join(A,'bg_'+k+'.png')).convert('RGB');w,h=im.size;t=400/224
    if w/h>t:n=round(h*t);im=im.crop(((w-n)//2,0,(w-n)//2+n,h))
    else:n=round(w/t);im=im.crop((0,(h-n)//2,w,(h-n)//2+n))
    return uri(im.resize((800,448),Image.LANCZOS).quantize(200,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB'))
def ground(k,px):
    im=Image.open(os.path.join(A,'ground_'+k+'.png')).convert('RGB').resize((px,px),Image.LANCZOS);a=np.asarray(im).astype(float)
    b=8                                                                                       # the last pixels blend into the first ones, so that no seam shows
    if k in('isla','kuyul','sal'):
        for ax in (0,1):
            a=np.moveaxis(a,ax,0);s=a.copy()
            for i in range(b):t=(b-i)/(2*b);a[i]=s[i]*(1-t)+s[-1-i]*t;a[-1-i]=s[-1-i]*(1-t)+s[i]*t
            a=np.moveaxis(a,0,ax)
    return uri(Image.fromarray(a.clip(0,255).astype(np.uint8)).quantize(96,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB'))
def cells(k,cols,rows,names):
    """names: (name, 'w' or 'h', size on the map in game pixels) or (name, '=', other name) for the same scale as another"""
    a=np.asarray(Image.open(os.path.join(A,'obj_'+k+'.png')).convert('RGB')).astype(int);H,W=a.shape[:2];r,g,b=a[...,0],a[...,1],a[...,2]
    if k=='isla':                                                                              # the sea lion: only the net on the neck stays, so that the puzzle has one answer
        from scipy import ndimage
        z=a[100:200,128:186];o=(z[...,0]>z[...,2]+62)&(z[...,0]>118);o=ndimage.binary_dilation(o,iterations=1);bgd=(np.minimum(z[...,0],z[...,2])-z[...,1]>70);o&=~ndimage.binary_dilation(bgd,iterations=1);ok=~o&~bgd
        idx=ndimage.distance_transform_edt(~ok,return_distances=False,return_indices=True);z[o]=z[idx[0],idx[1]][o];r,g,b=a[...,0],a[...,1],a[...,2]
    al=~((np.minimum(r,b)-g>70)&(abs(r-b)<90));out={};sc={}
    for i,(n,how,v) in enumerate(names):
        cx,cy=i%cols,i//cols;y0,y1,x0,x1=cy*H//rows,(cy+1)*H//rows,cx*W//cols,(cx+1)*W//cols;m=al[y0:y1,x0:x1]
        ys=np.nonzero(m.sum(1)>1)[0];xs=np.nonzero(m.sum(0)>1)[0];ya,yb,xa,xb=ys[0],ys[-1]+1,xs[0],xs[-1]+1
        c=a[y0+ya:y0+yb,x0+xa:x0+xb].astype(float);m=m[ya:yb,xa:xb].astype(float);h,w=m.shape
        e=np.minimum(c[...,0],c[...,2])-c[...,1];f=(e>14)&(m>0)&(abs(c[...,0]-c[...,2])<60)                    # a trace of magenta at the rim
        c[...,0]-=np.where(f,e*.8,0);c[...,2]-=np.where(f,e*.8,0)
        s=sc[v] if how=='=' else (2*v/w if how=='w' else 2*v/h);sc[n]=s;nw,nh=max(1,round(w*s)),max(1,round(h*s))
        P=np.dstack([c*m[...,None],m*255]).clip(0,255).astype(np.uint8);q=[np.asarray(Image.fromarray(P[...,j]).resize((nw,nh),Image.LANCZOS)).astype(float) for j in range(4)]
        qa=q[3]/255;rgb=np.dstack([np.where(qa>.02,q[j]/np.maximum(qa,.02),0) for j in range(3)]).clip(0,255);o=np.dstack([rgb,np.where(qa>.5,255,0)]).astype(np.uint8);o[o[...,3]==0]=0
        z=o.astype(int);pk=(z[...,3]>0)&(z[...,2]>z[...,1]+14)&(z[...,0]>z[...,1]+42)                            # pink left over from the background
        o[pk,2]=(z[pk,1]*.72).astype(np.uint8);o[pk,0]=(z[pk,0]*.84).astype(np.uint8)
        out[n]=uri(Image.fromarray(o,'RGBA'))
    return out
O={}
O.update(cells('isla',4,4,[('lame','w',38),('kawkaw','w',32),('challwa','w',38),('yeku','h',34),('lameF','=','lame'),('kawkawF','=','kawkaw'),('challwaF','=','challwa'),('yekuF','=','yeku'),
 ('junk0','w',32),('junk1','w',31),('junk2','w',32),('junk3','w',32),('junk4','w',30),('boat','w',48),('net','w',34),('floats','w',24)]))
O.update(cells('kuyul',4,2,[('hatch','w',30),('board','w',32),('ladder','h',42),('coal','w',23),('lamp0','h',27),('lamp1','=','lamp0'),('cart','w',36),('beam','w',46)]))
O.update(cells('sal',4,2,[('salt0','w',23),('salt1','w',23),('salt2','w',23),('salt3','w',24),('column','h',40),('crystal','h',28),('hole','w',36),('pump','w',26)]))
O.update(cells('archivo',4,2,[('cab0','w',17),('cab1','=','cab0'),('cab2','=','cab0'),('cabN','=','cab0'),('cabO','=','cab0'),('door','h',42),('desk','w',36),('stack','w',17)]))
O.update(cells('nube',4,2,[('server','h',42),('tapes','=','server'),('post0','h',34),('post1','=','post0'),('vault0','h',40),('vault1','=','vault0'),('desk0','w',46),('desk1','=','desk0')]))
D={'bg':{k:bg(k) for k in ('isla','kuyul','sal','archivo','nube')},'ground':{'isla':ground('isla',512),'kuyul':ground('kuyul',512),'sal':ground('sal',512),'archivo':ground('archivo',256),'nube':ground('nube',256)},'obj':O}
open(os.path.join(R,'src','areaart.js'),'w').write("/* generated by tools/area_art.py from Brandon's art for the secret areas */\nconst AREAART="+json.dumps(D)+';\n')
print({k:sum(len(v) for v in D[k].values())//1024 for k in D})
