"""Lienkura, young Liwen and Ayelen (Dec 2026): their Kuyfi Mapu Gemini sheets (art/kuyfi/, copied from
brogers36/Kuyfi-Mapu art/kuyfi/) re-laid in Petu Mongeleiñ's sheet formats, so tools/sheets_pm.py and tools/foes_art.py
cut them like the rest of the party:
  art/sheets/<id>.png         4 x 4: front walk, back walk, left walk, battle row (stance, call, stance, call)
  art/sheets/<id>_battle.png  4 x 4 extended battle sheet, facing left
Kuyfi's battle row is stance / strike / arms raised / hurt.  Petu Mongeleiñ has no physical fighting, so the
strike frame (a punch) is never used: every action pose is the arms-raised call.  Run: python3 tools/crossover_art.py"""
import os,sys
import numpy as np
from PIL import Image
from scipy import ndimage
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from foes_art import cells,bbox
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KY=os.path.join(ROOT,'art','kuyfi');SH=os.path.join(ROOT,'art','sheets')
IDS=['lienkura','liwen','ayelen']
FLIPSIDE={'liwen'}          # Gemini drew Liwen's side row walking right; Petu's sheets have the left walk
MAG=(255,0,255)

def crop(f):
    a=np.asarray(f).copy();lab,n=ndimage.label(a[...,3]>0)
    if n>1:                                                         # keep the figure, drop specks cut in from the next cell
        sz=ndimage.sum(np.ones(lab.shape),lab,range(1,n+1));keep=[k+1 for k in range(n) if sz[k]>=.04*sz.max()];a[~np.isin(lab,keep)]=0
    f=Image.fromarray(a,'RGBA');return f.crop(bbox(f))
def sheet(frames,rows,cols,scale=1.0):
    """lay cropped RGBA frames on a magenta grid with even cells, feet on a shared baseline per cell"""
    fr=[crop(f) for f in frames]
    if scale!=1.0:fr=[f.resize((max(1,round(f.width*scale)),max(1,round(f.height*scale))),Image.LANCZOS) for f in fr]
    cw=max(f.width for f in fr)+60;ch=max(f.height for f in fr)+60
    out=Image.new('RGB',(cw*cols,ch*rows),MAG)
    for k,f in enumerate(fr):
        r,c=divmod(k,cols);x=c*cw+(cw-f.width)//2;y=r*ch+ch-30-f.height
        m=f.split()[3].point(lambda v:255 if v>0 else 0);out.paste(f.convert('RGB'),(x,y),m)
    return out

def main():
    for i in IDS:
        ow=cells(os.path.join(KY,'ow_'+i+'.png'),3,4)              # rows: down, left, up
        down,left,up=ow
        if i in FLIPSIDE:left=[f.transpose(Image.FLIP_LEFT_RIGHT) for f in left]
        bat=cells(os.path.join(KY,'battle_'+i+'.png'),1,4)[0]       # stance, strike, call, hurt
        stance,call,hurt=bat[0],bat[2],bat[3]
        hb=bbox(stance)[3]-bbox(stance)[1];hw=bbox(down[0])[3]-bbox(down[0])[1]
        s=hw/hb                                                     # battle row at the walking figure's height
        # walk frames and the battle row share one grid, so scale the battle poses down to the walk size first
        small=[f.resize((max(1,round(f.width*s)),max(1,round(f.height*s))),Image.LANCZOS) for f in (crop(stance),crop(call))]
        sheet(down+up+left+[small[0],small[1],small[0],small[1]],4,4).save(os.path.join(SH,i+'.png'))
        # extended battle sheet: idle A, idle B, ready, run | wind-up, strike, follow-through, step back |
        # ability x3, item | hurt, knocked out, rising, victory
        seq=[stance,stance,stance,stance, stance,call,call,stance, call,call,call,call, hurt,hurt,stance,call]
        sheet(seq,4,4).save(os.path.join(SH,i+'_battle.png'))
        print(i,'ok')
if __name__=='__main__':main()
