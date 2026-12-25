"""Battle art from the Gemini sheets (flat #FF00FF key) for the enemies and the party's extended battle poses.
  art/foes/<enemy>.png      creatures and machines: 2 x 2 cells, facing right  -> idle A, idle B, attack, hurt
  art/foes/<guard>.png      the human foes: 4 x 4 walking sheet, row 4 = stance, wind-up, strike, hurt (facing left)
  art/sheets/<m>_battle.png party member: 4 x 4, facing left (see BX below)
Every sheet is cut on its exact grid, so the frames keep the registration Gemini drew; each set is scaled so the first
frame fills the size the old sprite had, and the frames share one canvas centred on that first frame's body, feet on
its bottom row.  Writes src/foeart.js (FOEART, FOEHUM, PARTYBX).  Run: python3 tools/foes_art.py"""
import os,sys,json
import numpy as np
from PIL import Image
from scipy import ndimage
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sheet_cut import shrink
from sheets_pm import outline,encode,bbox
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FO=os.path.join(ROOT,'art','foes');SH=os.path.join(ROOT,'art','sheets');OUT=os.path.join(ROOT,'src','foeart.js')

# creature/machine: battle box (w,h) and map box (w,h), the sizes the old sprites had in the game
CREAT={'pichifotra':((26,21),(14,11)),'fotra':((34,28),(14,11)),'pichitrufken':((26,23),(14,12)),'trufken':((34,30),(14,12)),
       'dron':((30,16),(14,8)),'kamion':((118,66),(50,29)),'kosechadora':((152,74),(66,36)),'plastiko':((168,119),(84,60)),
       'trufkenfucha':((112,132),(56,67)),'ruperto2':((119,91),(60,46)),
       'katrun':((104,122),(50,58)),'trayenko':((112,104),(54,50)),'mollfun':((108,136),(52,64)),'palta':((98,114),(48,56)),'papel':((112,122),(54,58)),
       'duo_tall':((60,78),(28,36)),'duo_short':((60,61),(28,28)),'duo':((120,86),(50,36)),'baron':((116,134),(50,58)),'sequia':((92,118),(40,54)),'tubo':((56,54),(26,25)),'capitan':((112,118),(48,51)),'bolsa':((52,64),(21,26)),'mercurio':((92,116),(40,52)),'perfecto':((122,108),(56,50)),'podador':((46,30),(20,13)),'chonchon':((46,42),(20,18)),'anchumallen':((42,46),(18,20)),'kuruf':((50,56),(22,25)),'pichepanilwe':((38,52),(18,25)),'barrilfotra':((60,52),(26,23)),'fitrunulmen':((46,54),(22,26)),'fbarril':((62,46),(27,20)),'plastikoche':((46,58),(22,28)),
       'motosierra':((48,54),(22,26)),'lamilla':((42,46),(20,22)),'koynawe':((58,44),(25,19)),'trufkenche':((50,58),(24,28)),'papelife':((38,50),(18,24)),'diwmen':((54,40),(23,17)),'pidwin':((46,48),(21,22)),'newen':((44,48),(21,23)),'dewu':((52,38),(22,16)),'buldoser':((122,96),(50,39)),   # Brandon's 18, from art/foes360/ (tools/foes360.py)
       'fnewen':((120,122),(54,55)),'kuyulm':((124,124),(56,56)),'chadikoy':((138,112),(62,50)),'tromu':((124,126),(58,59)),'twun':((152,134),(40,38)),'tponon':((142,134),(40,38)),'tnge':((142,134),(40,38)),'tlongko':((146,138),(40,40)),'varela':((134,128),(56,54)),'cardenillo':((102,120),(48,56)),'relave':((46,38),(21,18)),'azogue':((55,43),(24,19))}
AURA={'plastiko':'60,160,60','trufkenfucha':'255,90,20','ruperto2':'120,90,40'}
HUMAN={'guardia':52,'guardia2':59,'operario':53}          # visible height of the old battle sprite
BOSSMAN={'ruperto':(86,34),'taladra':(86,34)}                   # the two bosses of the first chapters: row 4 of their own 4 x 4 sheets (art/sheets), as tall in battle and on the map
PARTY=['kallfuray','nawel','rayen','llankapan','nanku','wenuray','lienkura','liwen','ayelen','kuyen']

TAPER={'kuyulm','chadikoy','tromu','tponon','tnge','tlongko','varela'}
def cells(path,rows,cols):
    """cut a sheet on its exact grid -> [[RGBA cell]] with the magenta keyed out and its pink cast removed"""
    im=Image.open(path).convert('RGB');a=np.asarray(im).astype(np.int16);H,W=a.shape[:2]
    r,g,b=a[...,0],a[...,1],a[...,2];mag=np.minimum(r,b)-g
    bg=(mag>60)&(np.abs(r-b)<120)
    keep=os.path.basename(path).startswith('kuyen_')                             # her purple streak is hers: only what joins the pure magenta is background
    if keep:bg=ndimage.binary_propagation((r>200)&(b>200)&(g<90),mask=bg)
    fg=ndimage.binary_opening(~bg,iterations=1);fg=ndimage.binary_erosion(fg,iterations=1)
    lab,n=ndimage.label(fg);sz=ndimage.sum(fg,lab,range(1,n+1));small=np.isin(lab,np.nonzero(sz<30)[0]+1);fg&=~small
    q=a.copy();tint=(np.minimum(q[...,0],q[...,2])-q[...,1]>14)
    if keep:tint&=ndimage.binary_dilation(bg,iterations=3)
    q[...,1]=np.where(tint,np.minimum(q[...,0],q[...,2])-6,q[...,1])        # translucent smoke, rotors, nets: grey, not pink
    rgba=np.zeros((H,W,4),np.uint8);rgba[...,:3]=np.clip(q,0,255);rgba[...,3]=fg*255
    ch=H/rows;cw=W/cols
    if os.path.basename(path)[:-4] in TAPER:                                      # flames, bolts, smoke and water drawn past their cell: a ragged end instead of a straight cut
        n=ndimage.gaussian_filter1d(np.random.default_rng(7).random(H+W),2.2);n=(n-n.min())/(n.max()-n.min());Y,X=np.mgrid[0:H,0:W]
        dx=cw-1-(X%cw);dy=Y%ch;on=(rgba[...,3]>0)&((Y>=ch)&(X<cw) if os.path.basename(path)[:-4] in('tponon','tnge','tlongko','varela') else True);rgba[(dx<3+n[Y]*34)&on,3]=0;rgba[(dy<2+n[X+H//2]*16)&on,3]=0
    return [[Image.fromarray(rgba[int(rr*ch):int((rr+1)*ch),int(cc*cw):int((cc+1)*cw)],'RGBA') for cc in range(cols)] for rr in range(rows)]

def frameset(frames,scale,base=0,pad=1):
    """scale the cells, outline them, crop all to one canvas: centred on frame `base`'s body, bottom = its feet"""
    sm=[outline(shrink(f,scale)) for f in frames]
    x0,y0,x1,y1=bbox(sm[base]);ax=(x0+x1)/2;foot=y1
    top=min(bbox(f)[1] for f in sm)
    R=max(max(ax-bbox(f)[0],bbox(f)[2]-ax) for f in sm)
    L=int(np.floor(ax-R))-pad;Rr=int(np.ceil(ax+R))+pad
    out=[]
    for f in sm:
        c=Image.new('RGBA',(Rr-L,foot-top+pad),(0,0,0,0));c.paste(f,(-L,-top),f)
        out.append(c)
    return out

def fitscale(f,box):
    x0,y0,x1,y1=bbox(f);return min(box[0]/(x1-x0),box[1]/(y1-y0))

def breath(im):
    """idle B for a standing figure: the upper body one pixel lower"""
    a=np.asarray(im).copy();b=a.copy();_,y0,_,y1=bbox(im);split=y0+int((y1-y0)*.62)
    b[y0+1:split+1]=a[y0:split];b[y0]=0;return Image.fromarray(b,'RGBA')

def creature(name):
    c=cells(os.path.join(FO,name+'.png'),2,2);fr=[c[0][0],c[0][1],c[1][0],c[1][1]]
    bb,mb=CREAT[name];s=fitscale(fr[0],bb);sm=fitscale(fr[0],mb)
    return {'b':frameset(fr,s),'m':frameset(fr[:2],sm)}

def bossman(name):
    """stance, breath, attack, hurt, turned to face the party"""
    c=cells(os.path.join(SH,name+'.png'),4,4)[3];return [largest(c[i]).transpose(Image.FLIP_LEFT_RIGHT) if i!=1 or name!='ruperto' else c[i].transpose(Image.FLIP_LEFT_RIGHT) for i in (0,1,3)]
def largest(im):
    a=np.asarray(im).copy();lab,n=ndimage.label(ndimage.binary_dilation(a[...,3]>0,iterations=2));sz=ndimage.sum(np.ones(lab.shape),lab,range(1,n+1));a[lab!=1+int(np.argmax(sz))]=0;return Image.fromarray(a,'RGBA')
def bossframes(name,k=1,pad=1):
    f=bossman(name);h=bbox(f[0])[3]-bbox(f[0])[1];H,m=BOSSMAN[name];st,at,hu=frameset(f,H*k/h,pad=pad);b=[st,breath(st),at,hu]
    return (b,frameset([f[0],f[0]],m/h)) if k==1 else b

def human(name):
    p=os.path.join(FO,name+'.png');c=cells(p,4,4)
    stance=c[3][0];s=HUMAN[name]/(bbox(stance)[3]-bbox(stance)[1])
    st,strike,hurt=frameset([c[3][0],c[3][2],c[3][3]],s)
    return {'bat':[st,breath(st),strike,hurt]}

def ochre_belt(im):
    """Wenuray's belt: Gemini wove it in red checks; her walking sheet has it ochre. Red becomes the dress's ochre."""
    a=np.asarray(im).astype(np.float32);r,g,b,al=a[...,0],a[...,1],a[...,2],a[...,3]
    red=(al>0)&(r>90)&(g<.42*r)&(b<.5*r)
    lum=(.6*r+.4*g)/255.0                                   # brightness of the red thread
    lo=np.array([118,78,22.]);hi=np.array([222,168,74.])    # ochre ramp from her dress
    t=np.clip((lum-.25)/.55,0,1)[...,None];new=lo+(hi-lo)*t
    out=a.copy();out[...,:3]=np.where(red[...,None],new,a[...,:3]);return Image.fromarray(out.astype(np.uint8),'RGBA')

def body_only(im):
    """keep the figure, drop effects floating free of it (her sound rings)"""
    a=np.asarray(im).copy();lab,n=ndimage.label(a[...,3]>0)
    if n>1:
        sz=ndimage.sum(np.ones(lab.shape),lab,range(1,n+1));keep=1+int(np.argmax(sz));a[lab!=keep]=0
    return Image.fromarray(a,'RGBA')

def kallfuray_fix(fr):
    """victory: the werken's call. Fist raised and calling out (her ability's opening pose, without the sound rings);
    replaced in the game by art/sheets/kallfuray_victory.png when that sheet is present"""
    fr=list(fr);fr[15]=body_only(fr[8]);return fr

def wenuray_fix(fr):
    """the belt in every frame but the three of Ngürekan, where her red woven band is drawn across it"""
    return [f if i in (8,9,10) else ochre_belt(f) for i,f in enumerate(fr)]

FIX={'kallfuray':kallfuray_fix,'wenuray':wenuray_fix}

def member(name):
    """the extended battle sheet: idle A, idle B, ready, run | wind-up, strike, follow-through, step back |
    ability x3, item | hurt, knocked out, rising, victory.  Standing figure 46 px, like the old battle frames."""
    c=cells(os.path.join(SH,name+'_battle.png'),4,4);fr=[c[r][k] for r in range(4) for k in range(4)]
    if name in FIX:fr=FIX[name](fr)
    s=46/(bbox(fr[0])[3]-bbox(fr[0])[1])
    out={'bx':frameset(fr,s)}
    vp=os.path.join(SH,name+'_victory.png')                 # optional: a two-frame victory loop drawn on its own (1 x 2 cells)
    if os.path.exists(vp):
        v=cells(vp,1,2)[0];sv=47/(bbox(v[0])[3]-bbox(v[0])[1]);out['vx']=frameset(v,sv)
    return out

def main():
    A={};Hm={};P={}
    for n in CREAT:
        if os.path.exists(os.path.join(FO,n+'.png')):
            pal,fr=encode(creature(n));A[n]={'pal':pal,**fr}
            if n in AURA:A[n]['aura']=AURA[n]
    for n in BOSSMAN:
        b,m=bossframes(n);pal,fr=encode({'b':b,'m':m});A[n]={'pal':pal,**fr}
    for n in HUMAN:
        if os.path.exists(os.path.join(FO,n+'.png')):pal,fr=encode(human(n));Hm[n]={'pal':pal,**fr}
    for n in PARTY:
        if os.path.exists(os.path.join(SH,n+'_battle.png')):pal,fr=encode(member(n));P[n]={'pal':pal,**fr}
    js=('/* Battle art cut from the Gemini sheets in art/foes/ and art/sheets/*_battle.png by tools/foes_art.py (do not edit by hand) */\n'
        'const FOEART='+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\n'
        'const FOEHUM='+json.dumps(Hm,ensure_ascii=False,separators=(',',':'))+';\n'
        'const PARTYBX='+json.dumps(P,ensure_ascii=False,separators=(',',':'))+';\n')
    open(OUT,'w',encoding='utf-8').write(js);print('wrote',OUT,len(js)//1024,'KB')
    for D in (A,Hm,P):
        for k,v in D.items():print(' ',k,{g:(len(fs[0][0]),len(fs[0]),len(fs)) for g,fs in v.items() if g not in ('pal','aura')},len(v['pal']),'colours')

if __name__=='__main__':main()
