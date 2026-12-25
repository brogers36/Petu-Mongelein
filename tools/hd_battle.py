"""Battle art at twice the detail (Dec 2026): the same Gemini sheets and cuts as tools/foes_art.py, made a second time at
2x the scale and fitted to exactly twice each 1x frame's size (feet on the bottom row, centred), so src/hd.js can draw
them in the 1x frame's place on the 2x battle frame.  Writes src/bthd.js: BTHD[key] = [PNG per frame], with keys
fa_<creature>, hero_<guard look> and bx_<party member>, as in src/poses.js.  Run: python3 tools/hd_battle.py"""
import os,sys,io,json,base64
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import foes_art as F
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));OUT=os.path.join(ROOT,'src','bthd.js')
def png(im):b=io.BytesIO();im.save(b,'WEBP',lossless=True,exact=False,method=4);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()   # lossless: the same pixels, much smaller
def fit2(f2,f1):
    W,H=f1.width*2,f1.height*2;c=Image.new('RGBA',(W,H),(0,0,0,0))
    x=(W-f2.width)//2;y=H-f2.height;c.paste(f2,(x,y),f2);return c
def pair(frames,scale,**kw):
    one=F.frameset(frames,scale,**kw);two=F.frameset(frames,scale*2,pad=2,**kw)
    return [png(fit2(b,a)) for a,b in zip(one,two)]
def main():
    D={}
    for n in F.CREAT:
        p=os.path.join(F.FO,n+'.png')
        if not os.path.exists(p):continue
        c=F.cells(p,2,2);fr=[c[0][0],c[0][1],c[1][0],c[1][1]];bb,_=F.CREAT[n]
        D['fa_'+n]=pair(fr,F.fitscale(fr[0],bb))
    for n in F.BOSSMAN:
        D['fa_'+n]=[png(fit2(b,a)) for a,b in zip(F.bossframes(n)[0],F.bossframes(n,2,2))]
    for n in F.HUMAN:
        p=os.path.join(F.FO,n+'.png')
        if not os.path.exists(p):continue
        c=F.cells(p,4,4);stance=c[3][0];s=F.HUMAN[n]/(F.bbox(stance)[3]-F.bbox(stance)[1])
        one=F.frameset([c[3][0],c[3][2],c[3][3]],s);two=F.frameset([c[3][0],c[3][2],c[3][3]],s*2,pad=2)
        st1,st2=one[0],two[0]
        D['hero_'+n]=[png(fit2(two[0],one[0])),png(fit2(F.breath(two[0]),F.breath(one[0]))),png(fit2(two[1],one[1])),png(fit2(two[2],one[2]))]
    for n in F.PARTY:
        p=os.path.join(F.SH,n+'_battle.png')
        if not os.path.exists(p):continue
        c=F.cells(p,4,4);fr=[c[r][k] for r in range(4) for k in range(4)]
        if n in F.FIX:fr=F.FIX[n](fr)
        D['bx_'+n]=pair(fr,46/(F.bbox(fr[0])[3]-F.bbox(fr[0])[1]))
    js='/* battle art at 2x, cut by tools/hd_battle.py (do not edit by hand) */\nconst BTHD='+json.dumps(D,separators=(',',':'))+';\n'
    open(OUT,'w').write(js);print('wrote',OUT,len(js)//1024,'KB',len(D),'sets')
if __name__=='__main__':main()
