"""Water and smoke that Gemini ran off the edge of a cell leave a flat cut.  This reshapes only the last stretch before the
edge into rounded lobes (smoke puffs, the splash at the end of a jet).  Run once on a new 2 x 2 sheet:
    python3 tools/round_cuts.py in.png art/foes/<name>.png"""
import sys
import numpy as np
from PIL import Image
def key(a):
    r,g,b=[a[...,i].astype(int) for i in range(3)];return (np.minimum(r,b)-g>60)&(abs(r-b)<120)
def lobes(cell,side):
    """cell: rgb array; side: l r t.  Turns it so that the cut is at the right, reshapes, turns back."""
    k={'r':0,'t':3,'l':2}[side];c=np.rot90(cell,k).copy();H,W=c.shape[:2];fg=~key(c)
    ys=np.nonzero(fg[:,W-10:W-3].any(1))[0]
    if len(ys)<6:return cell,0
    runs=np.split(ys,np.nonzero(np.diff(ys)>24)[0]+1);n=0
    for run in runs:
        y0,y1=run[0],run[-1];span=y1-y0+1
        if span<6:continue
        n+=1;m=max(1,round(span/95));r=span/m/2*1.18;D=int(min(150,max(26,r*1.25)));Y,X=np.mgrid[0:H,0:W]
        zone=(X>W-D-6)&(Y>=y0-40)&(Y<=y1+40);keep=np.zeros((H,W),bool)
        for i in range(m):
            cy=y0+span*(i+.5)/m;off=(0,.34,.12,.42,.2)[(i+n)%5]*r
            keep|=(X-(W-14-r-off))**2+(Y-cy)**2<r*r
            keep|=(X<=W-14-r-off)&(abs(Y-cy)<r)
        c[zone&~keep]=(255,0,255)
    return np.rot90(c,-k),n
if __name__=='__main__':
    a=np.asarray(Image.open(sys.argv[1]).convert('RGB')).copy();H,W=a.shape[0]//2,a.shape[1]//2
    for j in (0,1):
        for i in (0,1):
            c=a[j*H:j*H+H,i*W:i*W+W].copy();got=[]
            for s in 'rtl':
                c,n=lobes(c,s)
                if n:got.append(s+str(n))
            a[j*H:j*H+H,i*W:i*W+W]=c
            if got:print(sys.argv[2],'cell',j,i,got)
    if 'grey' in sys.argv:                                  # smoke that thins out over the magenta: grey, not purple
        r,g,b=[a[...,i].astype(int) for i in range(3)];s=(abs(r-b)<22)&(np.minimum(r,b)-g>3)&(np.minimum(r,b)-g<=60)&(np.maximum(r,b)<150)
        for i in range(3):a[...,i][s]=np.clip(g[s]+3,0,255)
    Image.fromarray(a).resize((1024,1024),Image.LANCZOS).save(sys.argv[2])
