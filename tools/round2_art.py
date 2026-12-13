"""Round 2 art (Gemini, Dec 2026) cut for the game -> src/r2art.js.
- art/world/pinar_trees.png: four plantation pines, a sapling, a stump, a log pile, slash (4 x 2)
- art/world/pinar_ground.png: the pinar floor, a seamless tile (Gemini returned it tiled 2 x 2: one tile is used)
- art/summons/<animal>.png (4 x 2: run x3, pose | action x4) and <animal>_fx.png (4 x 1: the effect, start to fade)
The human foes' sheets in art/foes/ are cut by tools/foes_art.py as before.  Run: python3 tools/round2_art.py"""
import os,sys,json
import numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from foes_art import cells,frameset,fitscale
from sheets_pm import encode,bbox
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W=os.path.join(ROOT,'art','world');SU=os.path.join(ROOT,'art','summons');OUT=os.path.join(ROOT,'src','r2art.js')

def fitted(fr,h):
    """scale so frame 0 is h px tall, every frame on one canvas (shared centre and baseline)"""
    s=h/(bbox(fr[0])[3]-bbox(fr[0])[1]);return frameset(fr,s)

def each(fr,hs):
    """each piece scaled on its own to its own height"""
    out=[]
    for f,h in zip(fr,hs):out+=frameset([f],h/(bbox(f)[3]-bbox(f)[1]))
    return out

# battle heights in game pixels (the party stands 46 px tall)
ANIMAL={'pudu':34,'chine':22,'pangi':38,'namku':38}
FXH={'pudu':66,'chine':54,'pangi':60,'namku':64}
FXORDER={'chine':[3,2,1,0]}                 # Gemini drew the stink cloud from fade to start
# the objects' effects (art/summons/obj_<k>.png, 4 x 1): height of the biggest frame in game pixels; the foye is flipped
# so the branch is on the party's side and the sweep goes toward the enemies
OBJ={'trutruka':52,'foye':64,'lazu':34,'wada':60,'kaskawilla':56,'pifillka':22}

def main():
    D={}
    c=cells(os.path.join(W,'pinar_trees.png'),2,4)
    pal,fr=encode({'t':each(c[0],[58,58,56,58]),'s':each(c[1],[24,14,16,13])});D['pines']={'pal':pal,**fr}
    g=Image.open(os.path.join(W,'pinar_ground.png')).convert('RGB');g=g.crop((0,0,1024,1024)).resize((96,96),Image.LANCZOS)
    a=np.asarray(g);D['ground']={'w':96,'h':96,'px':''.join('%02x%02x%02x'%tuple(p) for p in a.reshape(-1,3))}
    for k in ANIMAL:
        c=cells(os.path.join(SU,k+'.png'),2,4);fr=c[0]+c[1]
        f=fitted(fr[3:4]+fr[:3]+fr[4:],ANIMAL[k]);f=[f[1],f[2],f[3],f[0]]+f[4:]     # sized on the standing pose
        x=cells(os.path.join(SU,k+'_fx.png'),1,4)[0];x=[x[i] for i in FXORDER.get(k,[0,1,2,3])]
        big=max(range(4),key=lambda i:(lambda b:(b[2]-b[0])*(b[3]-b[1]))(bbox(x[i])))
        s=FXH[k]/max(bbox(x[big])[3]-bbox(x[big])[1],1)
        fx=frameset(x,s,base=big)
        pal,fr2=encode({'a':f,'x':fx});D[k]={'pal':pal,**fr2}
    for k,h in OBJ.items():
        x=cells(os.path.join(SU,'obj_'+k+'.png'),1,4)[0]
        if k=='foye':x=[f.transpose(Image.FLIP_LEFT_RIGHT) for f in x]
        x=[f for f in x if (np.asarray(f)[...,3]>0).sum()>400]   # a fade frame drawn in pink is keyed away with the background: the game fades the last frame instead
        big=max(range(len(x)),key=lambda i:(lambda b:(b[2]-b[0])*(b[3]-b[1]))(bbox(x[i])))
        fx=frameset(x,h/max(bbox(x[big])[3]-bbox(x[big])[1],1),base=big)
        pal,fr2=encode({'x':fx});D['o_'+k]={'pal':pal,**fr2}
    js='/* Round 2 art cut by tools/round2_art.py from art/world/pinar_*.png and art/summons/ (do not edit by hand) */\nconst R2ART='+json.dumps(D,separators=(',',':'))+';\n'
    open(OUT,'w').write(js);print('wrote',OUT,len(js)//1024,'KB')
    for k,v in D.items():
        if 'pal' in v:print(' ',k,{g:[(len(f[0]),len(f)) for f in fs] for g,fs in v.items() if g!='pal'})

if __name__=='__main__':main()
