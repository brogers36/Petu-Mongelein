"""The cash duo's ties (Dec 2026, Brandon): the tall one's bow tie blue, white and red; the short one's tie baby blue, white and
baby blue.  Recolours only the tie pixels of the four sheets, keeping their shading and outline.  Originals: art/held/ties_v1/.
Run: python3 tools/duo_ties.py, then sheets_pm.py, hd_people.py, foes_art.py, hd_battle.py"""
import os,shutil
import cv2
import numpy as np
from scipy import ndimage as N
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));HELD=os.path.join(ROOT,'art','held','ties_v1')
FILES={'turnaround/cash_duo.png':'both','sheets/duo_tall.png':'bow','sheets/duo_short.png':'tie','foes/duo.png':'both'}
BLUE,WHITE,RED,BABY=[np.array(c[::-1],float) for c in ((38,78,190),(246,246,250),(214,44,52),(128,196,242))]
def paint(im,m,bands,v):
    ys,xs=np.nonzero(m);P=np.stack([xs,ys],1).astype(float);P-=P.mean(0);w,V=np.linalg.eigh(np.cov(P.T))
    long=V[:,1]*(1 if abs(V[1,1])<abs(V[0,1]) and V[0,1]>0 or abs(V[1,1])>=abs(V[0,1]) and V[1,1]>0 else -1);across=np.array([long[1],-long[0]])
    if len(bands)==3 and bands[0] is BLUE:u=P@long;t=(u-u.min())/max(1,np.ptp(u))              # bow tie: left, knot, right
    else:                                                                                       # long tie: stripes down its length, following its width
        u=P@across;k=np.round(P@long/3).astype(int);t=np.zeros(len(u))
        for q in np.unique(k):s=k==q;t[s]=(u[s]-u[s].min())/max(1,np.ptp(u[s]))
    ref=np.percentile(v[m],70);sh=np.clip(v[m]/ref,.5,1.08)
    im[ys,xs]=np.clip(np.stack([bands[i] for i in np.minimum(2,(t*3).astype(int))])*sh[:,None],0,255)
def main():
    os.makedirs(HELD,exist_ok=True)
    for f,what in FILES.items():
        p=os.path.join(ROOT,'art',f);o=os.path.join(HELD,os.path.basename(f))
        if not os.path.exists(o):shutil.copy(p,o)
        im=cv2.imread(o)[:,:,:3];h,s,v=[c.astype(int) for c in cv2.split(cv2.cvtColor(im,cv2.COLOR_BGR2HSV))];n=[0,0]
        if what!='tie':
            g=(h>=11)&(h<=30)&(s>120)&(v>70);core=N.binary_closing((h>=13)&(h<=27)&(s>150)&(v>90));lab,c=N.label(core,np.ones((3,3)))
            for i,b in enumerate(N.find_objects(lab)):
                k=lab==i+1
                if (k&g).sum()>110 and np.median(s[k&g])<188:
                    m=np.zeros_like(k);y,x=b;m[max(0,y.start-3):y.stop+3,max(0,x.start-3):x.stop+3]=1;m&=g;paint(im,m,(BLUE,WHITE,RED),v);n[0]+=1
        if what!='bow':
            g=(h>=44)&(h<=76)&(s>75)&(v>35);core=N.binary_closing((h>=50)&(h<=70)&(s>105)&(v>60));lab,c=N.label(core,np.ones((3,3)))
            for i,b in enumerate(N.find_objects(lab)):
                k=lab==i+1;a=(k&g).sum();y,x=b
                if a>210 or (a>140 and 'cash' in f and y.start>400) or (a>30 and 'cash' in f and 535<y.start<560 and abs((x.start+x.stop)/2%352-177)<20):
                    m=np.zeros_like(k);m[max(0,y.start-14):y.stop+3,max(0,x.start-3):x.stop+3]=1;m&=g;l2,_=N.label(m,np.ones((3,3)))
                    m&=np.isin(l2,np.unique(l2[k&m]));paint(im,m,(BABY,WHITE,BABY),v);n[1]+=1
        cv2.imwrite(p,im);print(f,'bow ties',n[0],'ties',n[1])
    im=cv2.imread(os.path.join(ROOT,'art','turnaround','cash_duo.png'));w,h2=im.shape[1]//4,im.shape[0]//2
    for r,nm in enumerate(['duo_tall','duo_short']):
        g=np.full((h2*2,w*2,3),(255,0,255),np.uint8)
        for k in range(4):g[k//2*h2:k//2*h2+h2,k%2*w:k%2*w+w]=im[r*h2:r*h2+h2,k*w:k*w+w]
        cv2.imwrite(os.path.join(ROOT,'art','foes',nm+'.png'),g)
if __name__=='__main__':main()
