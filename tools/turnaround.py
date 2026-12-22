"""Secret bosses from Gemini's 8-direction turnarounds (art/turnaround/<id>.png, 4 x 2 cells: front, front-right, right,
back-right / back, back-left, left, front-left) -> the 2 x 2 battle sheets tools/foes_art.py cuts (art/foes/<id>.png).
A turnaround has no action frames, so they are derived: idle B breathes, the attack leans into the blow, the hurt frame
leans back and dims.  When a real idle / idle / attack / hurt sheet arrives, save it as art/foes/<id>.png and take the
id out of IDS.  Run: python3 tools/turnaround.py, then foes_art.py and hd_battle.py"""
import os,sys
import numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from foes_art import cells
from scipy import ndimage
from crossover_art import crop
def views(path):
    """the eight figures cut as whole shapes, since arms and tools cross the cell lines; small loose parts go to the nearest figure"""
    im=cells(path,1,1)[0][0];a=np.asarray(im);lab,n=ndimage.label(a[...,3]>0,np.ones((3,3)));ids=range(1,n+1);sz=ndimage.sum(a[...,3]>0,lab,ids);box=ndimage.find_objects(lab)
    big=[k for k in range(n) if sz[k]>.12*max(sz)]
    if len(big)!=8:print('  figures touch, cut on the grid:',len(big),path);return [f for r in cells(path,2,4) for f in r]
    mid=lambda k:((box[k][0].start+box[k][0].stop)/2,(box[k][1].start+box[k][1].stop)/2)
    H=a.shape[0];big.sort(key=lambda k:(mid(k)[0]>H/2,mid(k)[1]));own={k:[k] for k in big}
    dist=lambda k,b:max(box[b][1].start-box[k][1].stop,box[k][1].start-box[b][1].stop,0)+max(box[b][0].start-box[k][0].stop,box[k][0].start-box[b][0].stop,0)
    for k in range(n):
        if k not in own and sz[k]>12:
            b=min(big,key=lambda b:dist(k,b))
            if dist(k,b)<40:own[b].append(k)
    out=[]
    for b in big:
        m=np.isin(lab,[k+1 for k in own[b]]);c=a.copy();c[~m]=0;f=Image.fromarray(c,'RGBA');out.append(f.crop(f.getbbox()))
    return out
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDS={'katrun':2,'trayenko':2,'mollfun':2,'palta':2,'papel':1}      # which view the attack uses (2 = right profile)
def tilt(f,deg):                                                     # turn about the feet, clockwise positive
    c=Image.new('RGBA',(f.width*2,f.height*2));c.paste(f,(f.width//2,f.height),f)
    c=c.rotate(-deg,Image.NEAREST,center=(f.width,f.height*2-4));return c.crop(c.getbbox())
def main():
    for i,atk in IDS.items():
        top=views(os.path.join(ROOT,'art','turnaround',i+'.png'));a=top[1]
        b=a.resize((round(a.width*1.02),round(a.height*.97)),Image.LANCZOS)
        h=np.asarray(tilt(a,-9)).copy();h[...,:3]=(h[...,:3]*.72).astype(np.uint8);fr=[a,b,tilt(top[atk],10),Image.fromarray(h,'RGBA')]
        C=max(max(f.width,f.height) for f in fr)+50;out=Image.new('RGB',(C*2,C*2),(255,0,255))
        for k,f in enumerate(fr):
            m=f.split()[3].point(lambda v:255 if v>127 else 0);out.paste(f.convert('RGB'),((k%2)*C+(C-f.width)//2,(k//2)*C+C-25-f.height),m)
        out.save(os.path.join(ROOT,'art','foes',i+'.png'));print(i,out.size)
if __name__=='__main__':main()
