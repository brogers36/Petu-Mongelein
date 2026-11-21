"""Hand-painted pixel templates for the Petu Mongeleiñ bosses (and the camión mini-boss).
Run: python3 tools/sprites_pm.py   -> writes src/spr2.js (base frames + hi-res '@b' frames).
The drawing helpers (G, scale2x, hires) come from the Kewün ñi Newen toolchain in sprites2.py."""
import json,os,re
HERE=os.path.dirname(os.path.abspath(__file__))
src=open(os.path.join(HERE,'sprites2.py'),encoding='utf-8').read()
exec(src[:src.index('\nD={}')])          # helpers, PAL, HI (nothing is written)
OUT=os.path.join(HERE,'..','src','spr2.js')

# ---------------------------------------------------------------- Don Ruperto Lodo (36 x 50)
def ruperto(fr):
    g=G(36,50);b=1 if fr else 0            # frame 2: a little bounce, cigar flares, bills wave
    # shadow
    g.e(18,48,13,1.6,'o')
    # shoes
    g.r(8,45,8,3,'d');g.r(20,45,8,3,'d');g.r(8,45,8,1,'D');g.r(20,45,8,1,'D')
    # trouser legs
    g.r(9,38+b,7,8,'p');g.r(20,38+b,7,8,'p');g.r(12,38+b,1,8,'P');g.r(23,38+b,1,8,'P')
    # the belly: coat open over a white shirt
    g.e(18,28+b,14,12,'p')                 # coat
    g.e(18,25+b,13,9,'p')
    for x in range(6,31,3):                # pinstripes
        for y in range(16,41):
            if g.get(x,y)=='p':g.p(x,y,'P')
    g.r(13,16+b,10,22,'w')                 # shirt
    g.e(18,30+b,6,9,'w')
    g.r(13,16+b,1,22,'q');g.r(22,16+b,1,22,'q')   # lapels
    for i in range(6):g.r(12-i//3,17+b+i*3,2,3,'q');g.r(23+i//3,17+b+i*3,2,3,'q')
    # tie
    g.r(17,17+b,2,3,'n');g.r(16,20+b,4,9,'n');g.r(17,29+b,2,3,'n');g.r(17,20+b,1,9,'N')
    g.e(18,33+b,1.6,1.4,'z')               # gold tie pin
    # gold chain across the belly
    for i in range(9):g.p(10+i*2,34+b+(1 if 2<i<6 else 0),'z')
    # buttons straining
    g.p(18,37+b,'z');g.p(18,39+b,'z')
    # arms
    g.r(3,20+b,5,13,'p');g.r(28,20+b,5,13,'p');g.r(5,20+b,1,13,'P');g.r(30,20+b,1,13,'P')
    g.r(4,32+b,4,2,'w');g.r(28,32+b,4,2,'w')     # cuffs
    # left hand: a fist full of bills (frame 2 fans them)
    g.e(5,36+b,2.6,2.2,'s');g.p(3,35+b,'S');g.p(6,37+b,'S')
    g.r(0,31+b-(1 if fr else 0),7,4,'b');g.r(0,31+b-(1 if fr else 0),7,1,'B');g.r(0,34+b-(1 if fr else 0),7,1,'B');g.p(3,32+b-(1 if fr else 0),'B')
    if fr:g.r(1,28,5,3,'b');g.r(1,28,5,1,'B')
    # right hand: holds the cigar up
    g.e(30,35+b,2.6,2.2,'s');g.p(32,36+b,'S')
    # head: wide jowly face
    g.e(18,10+b,8,7,'s');g.r(10,9+b,16,6,'s');g.e(18,15+b,7,2.6,'S');g.e(18,14+b,6.5,2.4,'s')
    g.r(10,13+b,2,2,'S');g.r(24,13+b,2,2,'S')                       # jowl shadows
    # grey hair only above the ears, hat on top
    g.r(9,7+b,2,3,'g');g.r(25,7+b,2,3,'g');g.p(9,7+b,'G');g.p(26,7+b,'G')
    g.r(8,4+b,20,2,'h');g.r(11,0+b,14,5,'h');g.r(11,3+b,14,1,'n');g.r(8,4+b,20,1,'H');g.r(11,0+b,14,1,'H')
    # heavy brows, small greedy eyes with bags
    g.r(12,6+b,5,1,'k');g.r(19,6+b,5,1,'k')
    g.r(13,8+b,3,2,'w');g.r(20,8+b,3,2,'w');g.p(14,9+b,'e');g.p(21,9+b,'e');g.p(15,8+b,'e');g.p(20,8+b,'e')
    g.r(13,10+b,3,1,'S');g.r(20,10+b,3,1,'S')
    # big nose
    g.r(17,8+b,2,4,'S');g.e(18,11+b,1.8,1.2,'s');g.p(17,11+b,'S')
    # enormous grin with a gold tooth
    g.r(11,13+b,14,1,'k');g.r(11,14+b,14,2,'m');g.r(12,14+b,12,1,'w');g.p(15,14+b,'z');g.p(10,13+b,'k');g.p(25,13+b,'k')
    g.p(11,15+b,'t');g.p(24,15+b,'t');g.r(12,16+b,12,1,'k')
    # cigar from the mouth corner, smoke
    g.r(25,13+b,6,2,'c');g.p(31,13+b,'O');g.p(31,14+b,'O')
    g.p(32,11+b,'u');g.p(33,10+b,'u');g.p(33,8+b,'u');g.p(34,6+b,'u')
    if fr:g.p(34,5,'u');g.p(33,4,'u')
    g.outline('o')
    return g.rows()

# ---------------------------------------------------------------- Fotra Ruperto (60 x 46): the tycoon rising out of a wave of black sludge
def ruperto2(fr):
    g=G(60,46);b=1 if fr else 0
    # pool of sludge
    g.e(30,43,29,3,'F');g.e(30,42,26,2.4,'f')
    # the body of mud: a heaving dome with a second lump
    g.e(30,30+b,23,14,'f');g.e(22,22+b,13,10,'f');g.e(38,25+b,12,9,'f')
    g.e(30,34+b,19,8,'F')                  # shadow under the belly
    g.e(23,22+b,9,6,'m');g.e(21,20+b,5,3,'M')   # wet highlight on the crest
    # drips and blobs hanging off
    for x,h in [(8,5),(14,8),(44,7),(51,5),(26,4),(36,6)]:g.r(x,38+b,2,h,'f');g.p(x,38+b+h,'F')
    # salmon bones and a dead fish stuck in the mud
    g.r(9,31+b,6,1,'w');g.p(8,30+b,'w');g.p(8,32+b,'w');g.p(15,31+b,'w');g.r(11,30+b,1,3,'w')
    g.e(47,36+b,4,1.6,'y');g.p(44,36+b,'w');g.p(50,35+b,'y');g.p(51,37+b,'y');g.p(46,36+b,'k')
    # bubbles
    for x,y in [(12,22),(50,28),(40,16),(18,34),(45,33)]:
        g.p(x,y+b,'M');g.p(x+1,y+1+b,'m')
    # Don Ruperto's upper half, mud-coloured, rising from the top: hat, grin, cigar, arms
    g.e(30,12+b,8,7,'f');g.r(22,12+b,16,5,'f')
    g.r(20,6+b,20,2,'h');g.r(23,1+b,14,6,'h');g.r(23,4+b,14,1,'n');g.r(20,6+b,20,1,'H')
    g.r(25,9+b,3,2,'E');g.r(32,9+b,3,2,'E');g.p(26,10+b,'k');g.p(33,10+b,'k')       # glowing eyes
    g.r(24,8+b,4,1,'k');g.r(32,8+b,4,1,'k')
    g.r(23,14+b,14,1,'k');g.r(23,15+b,14,2,'w');g.p(28,15+b,'z');g.r(23,17+b,14,1,'F')  # grin, gold tooth
    g.r(37,14+b,6,2,'c');g.p(43,14+b,'O');g.p(44,12+b,'u');g.p(45,10+b,'u');g.p(45,8+b,'u')
    # mud arms reaching out, fingers dripping
    g.e(10,18+b,6,4,'f');g.r(4,16+b,8,4,'f');g.r(2,17+b,4,2,'f')
    for i in range(4):g.r(1+i*2,19+b,1,2+i%2,'f')
    g.e(50,20+b,6,4,'f');g.r(48,18+b,9,4,'f');g.r(54,19+b,4,2,'f')
    for i in range(4):g.r(53+i*2,21+b,1,2+i%2,'f')
    # the tie, half sunk
    g.r(29,18+b,2,6,'n');g.r(28,24+b,4,2,'n')
    # gold coins sunk in the mud
    for x,y in [(16,28),(42,30),(34,38),(24,36)]:g.p(x,y+b,'z')
    g.outline('o')
    return g.rows()

# ---------------------------------------------------------------- the company truck (44 x 26)
def kamion(fr):
    g=G(44,26);b=1 if fr else 0
    g.e(22,24,20,1.6,'o')
    g.r(2,4+b,26,14,'w');g.r(2,4+b,26,2,'W');g.r(2,16+b,26,2,'d')     # box
    g.r(5,8+b,20,4,'n')                                           # red stripe: LODOMAR
    for x in range(6,24,3):g.p(x,9+b,'w')
    g.r(28,8+b,13,10,'r');g.r(28,8+b,13,1,'R');g.r(30,9+b,8,5,'c');g.r(31,10+b,6,3,'C')   # cab, windscreen
    g.r(41,13+b,2,3,'y');g.r(40,16+b,3,2,'d')                     # headlight, bumper
    g.r(0,18+b,44,2,'d')                                          # chassis
    for x in (5,13,32):g.e(x+2,21,3.2,3.2,'k');g.p(x+2,21,'D')  # wheels
    g.r(26,2+b,2,3,'D');g.p(27,0+b,'u')                           # exhaust pipe, smoke
    if fr:g.p(28,0,'u');g.p(29,-1,'u')
    g.r(36,10+b,2,2,'e')                                          # the driver's eyes
    g.outline('o')
    return g.rows()

# ---------------------------------------------------------------- Doña Taladra Serrucho (36 x 50): forestry tycoon with a chainsaw
def taladra(fr):
    g=G(36,50);b=1 if fr else 0
    g.e(18,48,13,1.6,'o')
    g.r(9,45,7,3,'d');g.r(20,45,7,3,'d');g.r(9,45,7,1,'D');g.r(20,45,7,1,'D')       # boots
    g.r(10,36+b,6,10,'p');g.r(20,36+b,6,10,'p');g.r(12,36+b,1,10,'P');g.r(22,36+b,1,10,'P')   # trousers
    g.e(18,27+b,11,10,'v');g.r(9,19+b,18,12,'v')                                     # safety vest
    for i in range(3):g.r(9,21+b+i*4,18,1,'V')                                        # reflective stripes
    g.r(14,18+b,8,10,'w');g.r(17,19+b,2,8,'n')                                        # shirt, tie
    g.r(4,20+b,5,12,'v');g.r(27,20+b,5,12,'v');g.r(4,31+b,5,2,'w');g.r(27,31+b,5,2,'w')   # arms
    g.e(6,34+b,2.6,2.2,'s');g.e(29,34+b,2.6,2.2,'s')                                 # hands
    # chainsaw held across the right, bar pointing out
    g.r(24,30+b,11,5,'c');g.r(24,30+b,11,1,'C');g.r(26,35+b,3,3,'C');g.r(32,28+b,1,2,'C')
    g.r(33,30+b,3,3,'k');g.r(34,24+b,2,7,'z');g.r(35,24+b,1,7,'Z')
    for i in range(4):g.p(34+(i%2),25+b+i*2,'k' if fr else 'Z')                      # the chain
    if fr:g.p(33,23,'u');g.p(34,22,'u');g.p(35,21,'u')
    # head: hard hat, big hair, lipstick grin, sunglasses
    g.e(18,10+b,7,6.5,'s');g.r(11,9+b,14,6,'s');g.e(18,14+b,6,2.4,'S');g.e(18,13+b,5.5,2.2,'s')
    g.r(8,8+b,3,8,'g');g.r(25,8+b,3,8,'g');g.r(9,15+b,2,3,'g');g.r(25,15+b,2,3,'g');g.p(8,8+b,'G');g.p(27,8+b,'G')   # hair at the sides
    g.e(18,4+b,8,4,'y');g.r(9,5+b,18,3,'y');g.r(8,7+b,20,2,'y');g.r(10,4+b,16,1,'Y');g.r(16,1+b,4,2,'Y')         # hard hat
    g.r(12,9+b,5,3,'k');g.r(19,9+b,5,3,'k');g.r(17,10+b,2,1,'k');g.p(13,9+b,'D');g.p(20,9+b,'D')             # sunglasses
    g.r(17,12+b,2,2,'S')                                                                                        # nose
    g.r(12,14+b,12,1,'k');g.r(12,15+b,12,2,'m');g.r(13,15+b,10,1,'w');g.p(16,15+b,'z');g.p(11,14+b,'k');g.p(24,14+b,'k');g.r(12,17+b,12,1,'k')   # grin, gold tooth
    g.e(13,15+b,1,1,'R');g.e(23,15+b,1,1,'R')                                                                   # red lips at the corners
    g.p(5,24+b,'z');g.p(6,27+b,'z');g.p(30,24+b,'z');g.p(31,27+b,'z')                                           # gold bracelets
    g.outline('o')
    return g.rows()

# ---------------------------------------------------------------- the harvester (56 x 30): a logging machine with a grab arm
def kosechadora(fr):
    g=G(56,30);b=1 if fr else 0
    g.e(28,28,25,1.8,'o')
    g.r(2,22,52,4,'d');                                                           # tracks
    for x in range(3,53,4):g.r(x,22+(1 if (x//4+fr)%2 else 0),2,2,'D')
    g.r(6,12+b,28,10,'r');g.r(6,12+b,28,2,'R');g.r(8,14+b,10,6,'c');g.r(9,15+b,8,3,'C')      # cab, windscreen
    g.r(20,14+b,12,6,'q');g.r(21,15+b,10,1,'Q')                                               # engine housing
    g.r(34,10+b,4,12,'q');g.r(36,2+b,3,10,'q');g.r(36,2+b,16,3,'q');g.r(50,3+b,4,8,'q')      # boom and arm
    g.r(48,10+b,8,2,'k');g.r(48,12+b,2,6,'k');g.r(54,12+b,2,6,'k')                           # the grab head
    g.r(49,14+b,6,2,'z');g.r(50,16+b,4,1,'Z')                                                # the saw in the head
    if fr:g.r(49,18,6,1,'u')
    g.r(10,9+b,3,3,'u');g.p(11,7+b,'u');g.p(12,5+b,'u');g.p(13,3+b,'u')                     # exhaust smoke
    g.r(12,16+b,2,2,'e')                                                                      # the driver's eyes
    g.outline('o')
    return g.rows()

# ---------------------------------------------------------------- Plastiko Filu (64 x 30): a serpent of bottles and bags out of the bay
def plastiko(fr):
    g=G(64,30);b=1 if fr else 0
    g.e(32,28,30,1.8,'o')
    # the body: a chain of plastic bottles, rising and falling
    segs=[(8,20),(16,16),(24,14),(32,15),(40,18),(48,20)]
    for i,(x,y) in enumerate(segs):
        yy=y+(1 if (i+fr)%2 else 0)
        g.r(x-4,yy-6,9,12,'t');g.r(x-3,yy-6,2,12,'T');g.r(x+3,yy-6,1,12,'q');g.r(x-2,yy-8,5,2,'c');g.r(x-1,yy-9,3,1,'c')   # bottle, cap
        g.r(x-4,yy-1,9,3,'l' if i%2 else 'L')                                                                           # label
    # bags caught between the bottles
    for i,(x,y) in enumerate(segs[:-1]):
        nx=segs[i+1][0];g.e((x+nx)//2,y+2+b,4,3,'w' if i%2 else 'W');g.p((x+nx)//2-1,y-1+b,'w')
    # tail: a tangle of fishing line and a net scrap
    g.r(52,20+b,8,2,'n');g.r(55,18+b,2,6,'n');g.r(58,22+b,4,1,'n');g.p(61,21+b,'n');g.p(60,19+b,'n')
    # head: a crumpled bag with bottle-cap eyes and a jagged mouth
    g.e(8,12+b,7,6,'W');g.e(6,10+b,4,3.5,'w');g.r(1,13+b,8,3,'W')
    g.e(5,10+b,1.6,1.6,'c');g.e(10,10+b,1.6,1.6,'c');g.p(5,10+b,'k');g.p(10,10+b,'k')
    for i in range(5):g.p(2+i*2,15+b+(i%2),'k')
    g.r(1,16+b,3,1,'r');g.p(0,17+b,'r')                   # a shred of red plastic tongue
    g.outline('o')
    return g.rows()

PM_PAL={
 'plastiko':{'o':'#0a1418','t':'#8ad0f0','T':'#d0f0ff','q':'#3a7a9a','c':'#2060c0','l':'#f04040','L':'#f0c020','w':'#e8e8f0','W':'#b8c0c8','n':'#9ab0b8','k':'#101010','r':'#f04040'},
 'taladra':{'o':'#101014','d':'#2a1a10','D':'#4a3a30','p':'#2a4a7a','P':'#1a3058','v':'#f08020','V':'#f8f080','w':'#f6f6f6','n':'#6a2080','s':'#f0c0a0','S':'#d0906a',
            'c':'#e85020','C':'#ff8040','k':'#101010','z':'#c0c0c8','Z':'#8a8a94','u':'#c8c8d0','g':'#f0d030','G':'#fff0a0','y':'#f8f8f8','Y':'#ffffff','m':'#6a1818','R':'#ff2040'},
 'kosechadora':{'o':'#101014','d':'#2a2a2a','D':'#6a6a6a','r':'#e8a020','R':'#ffd060','c':'#9ac8e8','C':'#d0e8f8','q':'#8a8a30','Q':'#b0b050','k':'#2a2a2a','z':'#c0c0c8','Z':'#8a8a94','u':'#9a9a9a','e':'#ffffff'},

 'ruperto':{'o':'#101014','d':'#101010','D':'#3a3a40','p':'#2a2a34','P':'#4a4a58','q':'#1c1c24','w':'#f6f6f6','n':'#c02020','N':'#8a1818','z':'#f0c020',
            's':'#f0b898','S':'#d08868','b':'#4ad070','B':'#2a8a4a','g':'#9a9aa0','G':'#c8c8d0','h':'#1a1a1e','H':'#34343a','k':'#101010','e':'#101010',
            'm':'#6a1818','t':'#c04040','c':'#6a4a2a','O':'#ff5020','u':'#c8c8d0'},
 'ruperto2':{'o':'#0a0806','f':'#2a2016','F':'#161008','m':'#4a3a26','M':'#6a5a40','w':'#e8e0d0','y':'#a0b0b0','k':'#101010','h':'#1a1a1e','H':'#34343a','n':'#8a1818',
             'E':'#ffe060','z':'#f0c020','c':'#6a4a2a','O':'#ff5020','u':'#9a9a9a'},
 'kamion':{'o':'#101014','w':'#d8d8d0','W':'#f0f0e8','d':'#2a2a2a','D':'#8a8a8a','n':'#c02020','r':'#c83a2a','R':'#e85a4a','c':'#9ac8e8','C':'#d0e8f8','y':'#f0d040','k':'#101010','e':'#ffffff','u':'#9a9a9a'}}
PM_HI={'plastiko':{'glow':'','tex':{'t':'streak','W':'speck'}},'taladra':{'glow':'R','tex':{'v':'streak','s':'speck','S':'speck'}},'kosechadora':{'glow':'','tex':{'r':'streak','q':'speck'}},'ruperto':{'glow':'O','tex':{'p':'streak','P':'streak','s':'speck','S':'speck'}},
       'ruperto2':{'glow':'EO','tex':{'f':'pore','F':'pore','m':'speck'}},
       'kamion':{'glow':'y','tex':{'w':'streak','d':'speck'}}}
PAL.update(PM_PAL);HI.update(PM_HI)
D={}
for name,fn in [('ruperto',ruperto),('ruperto2',ruperto2),('kamion',kamion),('taladra',taladra),('kosechadora',kosechadora),('plastiko',plastiko)]:
    D[name]={'pal':PM_PAL[name],'f':[fn(0),fn(1)],'big':2,'aura':{'ruperto':'240,200,60','ruperto2':'120,90,40','taladra':'255,120,40'}.get(name,0)}
CH='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&()*+,-/:;<=>?@[]^_{|}~'
for name in list(D):
    fr=[hires(name,f,PM_PAL[name]) for f in D[name]['f']]
    allc=[]
    for p,rows in fr:
        for v in p.values():
            if v not in allc:allc.append(v)
    cmap={c:CH[i] for i,c in enumerate(allc[:len(CH)])}
    frames=[]
    for p,rows in fr:
        frames.append([''.join('.' if ch=='.' else cmap.get(p[ch],CH[0]) for ch in r) for r in rows])
    D[name+'@b']={'pal':{v:k for k,v in cmap.items()},'f':frames,'big':1,'aura':D[name]['aura']}
open(OUT,'w',encoding='utf-8').write('const SPR2='+json.dumps(D,ensure_ascii=False)+';\n')
print('wrote',OUT,{k:(len(v['f'][0][0]),len(v['f'][0])) for k,v in D.items()})
# preview
try:
    from PIL import Image
    ims=[]
    for name in ['plastiko']:
        d=D[name+'@b']
        for f in d['f']:
            w,h=len(f[0]),len(f);im=Image.new('RGBA',(w,h),(60,80,120,255))
            for y,r in enumerate(f):
                for x,ch in enumerate(r):
                    if ch!='.':im.putpixel((x,y),tuple(int(d['pal'][ch][i:i+2],16) for i in (1,3,5))+(255,))
            ims.append(im.resize((w*3,h*3),Image.NEAREST))
    W=sum(i.width for i in ims)+10*len(ims);Hh=max(i.height for i in ims)
    sheet=Image.new('RGBA',(W,Hh),(60,80,120,255));x=0
    for i in ims:sheet.paste(i,(x,Hh-i.height));x+=i.width+10
    sheet.save('/home/claude/tests/bosses.png')
except Exception as e:print('preview skipped',e)

# ---------------------------------------------------------------- animal companions (base 24 x 20, drawn 2x)
def pudu(fr):
    g=G(24,20);b=1 if fr else 0
    g.e(13,11+b,7,4.5,'b');g.e(13,9+b,6,3,'B')                 # body, back
    g.e(5,8+b,3.4,3,'b');g.r(2,6+b,4,3,'b');g.p(1,7+b,'n')      # head, muzzle
    g.p(3,6+b,'k');g.p(4,5+b,'b');g.p(6,4+b,'b');g.p(7,3+b,'h');g.p(5,4+b,'h')  # eye, small antlers
    g.r(4,2+b,1,3,'h');g.r(7,3+b,1,2,'h')
    for x in (8,11,15,18):g.r(x,15+b-(1 if fr and x in(8,15) else 0),2,4,'b');g.p(x,19,'k')
    g.p(20,9+b,'B');g.r(6,10+b,4,2,'w')                          # tail, belly
    g.outline('o');return g.rows()
def chine(fr):
    g=G(24,20);b=1 if fr else 0
    g.e(12,13+b,8,5,'k');g.r(6,10+b,12,3,'w');g.r(5,11+b,14,1,'w')   # body with the white stripe
    g.e(5,12+b,3.2,2.8,'k');g.r(3,10+b,4,2,'w');g.p(1,13+b,'n');g.p(3,12+b,'e')
    for i in range(6):g.r(16+i,10+b-i,2,2+i//2,'k')               # raised tail
    g.r(17,5+b,5,2,'w');g.r(19,4+b,3,1,'w')
    for x in (7,10,14,17):g.r(x,17+b,2,3,'k')
    g.outline('o');return g.rows()
def pangi(fr):
    g=G(28,20);b=1 if fr else 0
    g.e(15,12+b,9,5,'t');g.e(15,10+b,8,3.5,'T')
    g.e(5,8+b,4,3.5,'t');g.r(2,8+b,3,3,'t');g.p(1,9+b,'n');g.p(3,7+b,'e');g.p(4,5+b,'t');g.p(6,5+b,'t')
    g.r(2,10+b,3,2,'w')                                           # muzzle
    if fr:g.r(2,10,3,1,'m')                                       # roar
    for x in (9,12,18,21):g.r(x,15+b,2,5,'t');g.p(x,19,'T')
    for i in range(6):g.p(23+i//2,11+b-i,'t')                      # tail
    g.outline('o');return g.rows()
def namku(fr):
    g=G(30,18);b=1 if fr else 0
    g.e(15,10,5,3.5,'w');g.e(15,9,4,2,'g')                        # white chest, grey back
    g.e(16,5,2.6,2.4,'w');g.p(19,5,'y');g.p(15,4,'e')              # head, yellow beak
    for i in range(10):                                            # wings (up or down)
        g.r(4+i,(10-i if fr else 6+i//2)-b,1,3,'g' if i%2 else 'G')
        g.r(26-i,(10-i if fr else 6+i//2)-b,1,3,'g' if i%2 else 'G')
    g.r(12,13,6,2,'g');g.r(11,15,8,1,'G')                          # tail feathers
    g.outline('o');return g.rows()
PM_PAL.update({
 'pudu':{'o':'#1a1208','b':'#8a5a30','B':'#6a4220','n':'#1a1008','k':'#101010','h':'#3a2a1a','w':'#e8d8b8'},
 'chine':{'o':'#101010','k':'#1c1c1c','w':'#f0f0f0','n':'#2a2020','e':'#ffffff'},
 'pangi':{'o':'#2a1a08','t':'#c89a58','T':'#a07a40','n':'#2a1a10','e':'#1a1a10','w':'#f0e8d8','m':'#8a2020'},
 'namku':{'o':'#1a1a20','w':'#f0f0f0','g':'#6a6a74','G':'#8a8a94','y':'#f0c020','e':'#101010'}})
PM_HI.update({'pudu':{'glow':'','tex':{'b':'speck','B':'speck'}},'chine':{'glow':'','tex':{'k':'strand'}},'pangi':{'glow':'','tex':{'t':'speck'}},'namku':{'glow':'','tex':{'g':'streak'}}})
PAL.update(PM_PAL);HI.update(PM_HI)
for name,fn in [('pudu',pudu),('chine',chine),('pangi',pangi),('namku',namku)]:
    D[name]={'pal':PM_PAL[name],'f':[fn(0),fn(1)],'big':1,'aura':0}
    fr=[hires(name,f,PM_PAL[name]) for f in D[name]['f']];allc=[]
    for p_,rows in fr:
        for v in p_.values():
            if v not in allc:allc.append(v)
    cmap={c:CH[i] for i,c in enumerate(allc[:len(CH)])}
    D[name+'@b']={'pal':{v:k for k,v in cmap.items()},'f':[[''.join('.' if ch=='.' else cmap[p_[ch]] for ch in r) for r in rows] for p_,rows in fr],'big':1,'aura':0}
open(OUT,'w',encoding='utf-8').write('const SPR2='+json.dumps(D,ensure_ascii=False)+';\n')
try:
    from PIL import Image
    ims=[]
    for name in ['pudu','chine','pangi','namku']:
        d=D[name+'@b']
        for f in d['f']:
            w,h=len(f[0]),len(f);im=Image.new('RGBA',(w,h),(60,80,120,255))
            for y,r in enumerate(f):
                for x,ch in enumerate(r):
                    if ch!='.':im.putpixel((x,y),tuple(int(d['pal'][ch][i:i+2],16) for i in (1,3,5))+(255,))
            ims.append(im.resize((w*4,h*4),Image.NEAREST))
    W=sum(i.width for i in ims)+10*len(ims);Hh=max(i.height for i in ims)
    sheet=Image.new('RGBA',(W,Hh),(60,80,120,255));x=0
    for i in ims:sheet.paste(i,(x,Hh-i.height));x+=i.width+10
    sheet.save('/home/claude/tests/pets.png')
except Exception as e:print('preview skipped',e)
