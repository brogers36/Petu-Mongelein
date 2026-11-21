"""Hand-painted pixel templates for the Petu Mongeleiñ bosses (and the camión mini-boss).
Run: python3 tools/sprites_pm.py   -> writes src/spr2.js (base frames + hi-res '@b' frames).
The drawing helpers (G, scale2x, hires) come from the Kewün ñi Newen toolchain in sprites2.py."""
import json,os,re
HERE=os.path.dirname(os.path.abspath(__file__))
src=open(os.path.join(HERE,'sprites2.py'),encoding='utf-8').read()
BIGCH='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&()*+,-/:;<=>?@[]^_{|}~'+''.join(chr(c) for c in range(0x391,0x3a2))+''.join(chr(c) for c in range(0x3a3,0x3ca))+''.join(chr(c) for c in range(0x410,0x450))+''.join(chr(c) for c in range(0xc0,0xd7))+''.join(chr(c) for c in range(0xd8,0xf7))
exec(src[:src.index('\nD={}')].replace("CH='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&()*+,-/:;<=>?@[]^_{|}~'","CH=BIGCH"))          # helpers, PAL, HI (nothing is written); wider palette alphabet
OUT=os.path.join(HERE,'..','src','spr2.js')

# ---------------------------------------------------------------- Don Ruperto Lodo (40 x 56): the tycoon looming forward, sludge running off his coat
def ln(g,x0,y0,x1,y1,c):
    n=max(abs(x1-x0),abs(y1-y0),1)
    for i in range(n+1):g.p(round(x0+(x1-x0)*i/n),round(y0+(y1-y0)*i/n),c)
def ruperto(fr):
    g=G(40,56);b=1 if fr else 0
    # oil puddle he stands in, drips
    g.e(20,53,17,2.4,'F');g.e(21,53,13,1.6,'f')
    # shoes sunk in the sludge
    g.r(9,49,9,3,'d');g.r(22,49,9,3,'d');g.r(9,49,9,1,'D');g.r(22,49,9,1,'D');g.r(8,51,11,1,'f');g.r(21,51,11,1,'f')
    # legs: long dark trousers
    g.r(10,38+b,8,12,'p');g.r(22,38+b,8,12,'p');g.r(13,38+b,1,12,'P');g.r(25,38+b,1,12,'P')
    # long coat, hunched: wide shoulders, high collar, hem dripping sludge
    g.e(20,30+b,16,13,'c');g.r(5,22+b,30,18,'c');g.e(20,20+b,15,6,'c')
    g.r(6,39+b,28,3,'c')
    for i,x in enumerate(range(6,34,4)):g.r(x,41+b,2,2+(i%3),'c');g.p(x,43+b+(i%3),'f');g.p(x+1,44+b+(i%3),'F')   # dripping hem
    for x in range(7,34,4):                      # faint pinstripes
        for y in range(18,40):
            if g.get(x,y)=='c':g.p(x,y,'C')
    g.r(14,18+b,12,22,'w');g.e(20,37+b,6,5,'w')  # shirt
    g.r(13,17+b,2,24,'q');g.r(25,17+b,2,24,'q')  # lapels
    for i in range(7):g.r(12-i//3,18+b+i*3,2,3,'q');g.r(26+i//3,18+b+i*3,2,3,'q')
    g.r(19,18+b,2,3,'n');g.r(18,21+b,4,11,'n');g.r(19,32+b,2,3,'n');g.r(19,21+b,1,11,'N')   # blood-red tie
    g.e(20,36+b,1.6,1.4,'z')                    # gold tie pin
    for i in range(10):g.p(11+i*2,38+b+(1 if 2<i<7 else 0),'z')   # gold chain
    g.p(20,40+b,'z');g.p(20,42+b,'z')
    # arms: left fist of bills, right hand raised with the cigar
    g.r(2,22+b,6,15,'c');g.r(32,20+b,6,13,'c');g.r(4,22+b,1,15,'C');g.r(34,20+b,1,13,'C')
    g.r(2,36+b,6,2,'w');g.r(32,32+b,6,2,'w')
    g.e(5,40+b,3,2.6,'s');g.p(3,39+b,'S');g.p(7,41+b,'S')
    g.r(0,33+b-(1 if fr else 0),8,4,'m');g.r(0,33+b-(1 if fr else 0),8,1,'M');g.r(0,36+b-(1 if fr else 0),8,1,'M');g.p(3,34+b-(1 if fr else 0),'M')
    if fr:g.r(1,30,6,3,'m');g.r(1,30,6,1,'M')
    g.e(35,35+b,3,2.6,'s');g.p(37,36+b,'S');g.p(36,33+b,'z')     # gold ring
    # head pushed forward: heavy jowls, sunk between the shoulders
    g.e(20,11+b,9,8,'s');g.r(11,10+b,18,7,'s');g.e(20,17+b,8,3,'S');g.e(20,16+b,7.5,2.6,'s')
    g.r(11,14+b,2,3,'S');g.r(27,14+b,2,3,'S')
    g.e(20,20+b,6,1.8,'S')                      # double chin
    g.r(10,8+b,2,3,'g');g.r(28,8+b,2,3,'g');g.p(10,8+b,'G');g.p(29,8+b,'G')
    # hat brim casting a shadow over the eyes
    g.r(8,5+b,24,2,'h');g.r(12,0+b,16,6,'h');g.r(12,4+b,16,1,'n');g.r(8,5+b,24,1,'H');g.r(12,0+b,16,1,'H')
    g.r(10,7+b,20,2,'S')                        # the shadow band
    g.r(10,7+b,20,1,'k')
    # brows, and eyes lit from below
    g.r(12,8+b,6,1,'k');g.r(22,8+b,6,1,'k');g.p(17,9+b,'k');g.p(22,9+b,'k')
    g.r(13,9+b,4,2,'E');g.r(23,9+b,4,2,'E');g.p(15,10+b,'e');g.p(24,10+b,'e');g.p(14,9+b,'e');g.p(25,9+b,'e')
    g.r(13,11+b,4,1,'S');g.r(23,11+b,4,1,'S')
    g.r(19,9+b,2,5,'S');g.e(20,13+b,2,1.3,'s');g.p(19,13+b,'S')   # nose
    # enormous jagged grin with a gold tooth
    g.r(12,15+b,16,1,'k');g.r(12,16+b,16,3,'m2');g.r(12,16+b,16,3,'r')
    for i in range(8):g.r(12+i*2,16+b,1,1 if i%2 else 2,'w')
    g.p(16,16+b,'z');g.p(16,17+b,'z')
    g.r(13,19+b,14,1,'k');g.p(11,15+b,'k');g.p(28,15+b,'k');g.p(10,14+b,'k');g.p(29,14+b,'k')
    g.p(12,17+b,'t');g.p(27,17+b,'t')
    # the cigar, ember and a thick coil of smoke
    g.r(27,16+b,7,2,'c2');g.r(27,16+b,7,2,'u2');g.r(27,16+b,7,2,'a');g.p(34,16+b,'O');g.p(34,17+b,'O');g.p(35,16+b,'O')
    g.p(36,14+b,'u');g.p(37,12+b,'u');g.p(37,10+b,'u');g.p(38,8+b,'u');g.p(38,6+b,'u');g.p(37,4+b,'u')
    if fr:g.p(36,3,'u');g.p(35,2,'u')
    else:g.p(38,3,'u')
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

# ---------------------------------------------------------------- Doña Taladra Serrucho (40 x 56): a hulking forester with a bloodied chainsaw
def taladra(fr):
    g=G(40,56);b=1 if fr else 0
    g.e(20,54,16,2,'o')
    # a stump she stands on, sawdust around
    g.e(20,51,13,3,'t');g.e(20,50,11,2,'T');g.r(8,51,24,3,'t')
    for x in (4,7,33,36):g.p(x,53,'T')
    g.r(9,46,8,5,'d');g.r(23,46,8,5,'d');g.r(9,46,8,1,'D');g.r(23,46,8,1,'D')    # steel-toed boots
    g.r(10,36+b,7,10,'p');g.r(23,36+b,7,10,'p');g.r(12,36+b,1,10,'P');g.r(25,36+b,1,10,'P')
    # black vest with orange stripes, wide shoulders
    g.e(20,27+b,13,11,'v');g.r(8,18+b,24,13,'v');g.e(20,18+b,13,5,'v')
    for i in range(3):g.r(8,21+b+i*4,24,1,'V')
    g.r(15,18+b,10,11,'w');g.r(19,19+b,2,9,'n')                                  # shirt, tie
    g.r(2,19+b,6,13,'v');g.r(32,19+b,6,13,'v');g.r(2,31+b,6,2,'w');g.r(32,31+b,6,2,'w')
    g.e(5,35+b,3,2.6,'s');g.e(35,35+b,3,2.6,'s')
    g.p(3,24+b,'z');g.p(4,27+b,'z');g.p(36,24+b,'z');g.p(37,27+b,'z')                 # gold bracelets
    # the chainsaw: a big orange body, long bar raised to the right, chain and red stains
    g.r(26,29+b,12,7,'c');g.r(26,29+b,12,1,'C');g.r(28,36+b,4,4,'C');g.r(37,27+b,1,3,'C');g.r(27,31+b,3,2,'k')
    g.r(35,8+b,3,22,'z');g.r(37,8+b,1,22,'Z');g.e(36,8+b,2,1.6,'z')
    for i in range(11):g.p(35+((i+fr)%2)*3,9+b+i*2,'k')                                 # the chain
    for y in (12,17,23):g.p(36,y+b,'R');g.p(35,y+1+b,'R')                               # stains on the bar
    g.p(34,14+b,'R');g.p(34,20+b,'R')
    if fr:g.p(33,10,'u');g.p(32,8,'u');g.p(31,6,'u');g.p(34,12,'u')
    g.p(29,27+b,'u');g.p(30,25+b,'u')
    # head: hard hat with a dark visor, wild hair, lipstick grin of pointed teeth
    g.e(20,11+b,8,7,'s');g.r(12,10+b,16,7,'s');g.e(20,16+b,7,2.6,'S');g.e(20,15+b,6.5,2.4,'s')
    g.r(7,8+b,4,10,'g');g.r(29,8+b,4,10,'g');g.r(6,13+b,2,6,'g');g.r(32,13+b,2,6,'g');g.p(7,8+b,'G');g.p(31,8+b,'G');g.p(6,18+b,'G');g.p(33,18+b,'G')
    g.e(20,4+b,9,4.4,'y');g.r(10,5+b,20,3,'y');g.r(9,7+b,22,2,'y');g.r(11,4+b,18,1,'Y');g.r(18,1+b,4,2,'Y')
    g.r(9,9+b,22,4,'k');g.r(9,9+b,22,1,'K')                                             # the visor, pulled down
    g.r(12,10+b,6,2,'E');g.r(22,10+b,6,2,'E');g.p(14,11+b,'e');g.p(25,11+b,'e')          # eyes glowing behind it
    g.r(19,13+b,2,2,'S')
    g.r(12,15+b,16,1,'k');g.r(12,16+b,16,3,'m');g.r(13,16+b,14,1,'w')
    for i in range(7):g.p(13+i*2,17+b,'w')                                               # pointed teeth
    g.p(17,16+b,'z');g.r(13,19+b,14,1,'k');g.p(11,15+b,'k');g.p(28,15+b,'k')
    g.e(12,16+b,1.4,1.4,'R');g.e(28,16+b,1.4,1.4,'R')                                   # red lips
    g.outline('o')
    return g.rows()

# ---------------------------------------------------------------- the harvester (60 x 32): a rusted logging machine, red eyes in the cab
def kosechadora(fr):
    g=G(60,32);b=1 if fr else 0
    g.e(30,30,27,1.8,'o')
    g.r(2,24,56,4,'d');g.r(2,24,56,1,'D')
    for x in range(3,57,4):g.r(x,24+(1 if (x//4+fr)%2 else 0),2,2,'D')
    g.r(6,12+b,30,12,'r');g.r(6,12+b,30,2,'R');g.r(8,14+b,11,7,'c');g.r(9,15+b,9,3,'C')      # cab
    for (x,y) in [(12,20),(24,16),(30,22),(16,13)]:g.r(x,y+b,3,1,'q')                        # rust
    g.r(21,14+b,13,7,'q');g.r(22,15+b,11,1,'Q');g.r(23,17+b,9,1,'k')                        # engine
    g.r(36,9+b,5,15,'q');g.r(38,1+b,4,10,'q');g.r(38,1+b,18,4,'q');g.r(54,2+b,5,9,'q')      # boom
    g.r(52,10+b,8,3,'k');g.r(52,13+b,2,7,'k');g.r(58,13+b,2,7,'k')                          # grab head
    g.r(53,15+b,6,3,'z');g.r(53,16+b,6,1,'Z')
    for i in range(3):g.p(54+i*2,18+b,'k')                                                   # saw teeth
    g.p(55,20+b,'R');g.p(57,21+b,'R')
    if fr:g.r(53,19,6,1,'u')
    g.r(10,8+b,3,4,'u');g.p(11,6+b,'u');g.p(12,4+b,'u');g.p(13,2+b,'u');g.p(12,0+b,'u')
    g.r(11,17+b,2,1,'e');g.r(15,17+b,2,1,'e')                                               # red eyes in the dark cab
    g.r(7,21+b,2,2,'E');g.r(33,21+b,2,2,'E')                                                # headlights
    g.outline('o')
    return g.rows()

# ---------------------------------------------------------------- Plastiko Filu (72 x 34): a serpent of trash with a jaw of broken bottles
def plastiko(fr):
    g=G(72,34);b=1 if fr else 0
    g.e(36,32,34,1.8,'o')
    g.e(36,31,30,1.4,'F')                                                             # oily water
    segs=[(16,22),(25,18),(34,15),(43,16),(52,20),(60,24)]
    for i,(x,y) in enumerate(segs):
        yy=y+(1 if (i+fr)%2 else 0)
        g.r(x-5,yy-7,10,14,'t');g.r(x-4,yy-7,2,14,'T');g.r(x+3,yy-7,2,14,'q');g.r(x-3,yy-9,6,2,'c');g.r(x-2,yy-10,4,1,'c')
        g.r(x-5,yy-2,10,3,'l' if i%2 else 'L')
        g.p(x-1,yy+5,'F');g.p(x+1,yy+7,'F');g.r(x-5,yy+4,10,2,'f')                    # slime at the base
    for i,(x,y) in enumerate(segs[:-1]):
        nx=segs[i+1][0];g.e((x+nx)//2,y+2+b,5,3.4,'w' if i%2 else 'W');g.p((x+nx)//2-1,y-2+b,'w');g.p((x+nx)//2+2,y-1+b,'W')
    # tail: fishing line, net, a hook
    g.r(63,22+b,8,2,'n');g.r(66,19+b,2,8,'n');g.r(69,25+b,3,1,'n');g.p(71,24+b,'n');g.p(70,21+b,'n');g.p(69,18+b,'n');g.p(68,27+b,'z');g.p(69,28+b,'z')
    # head: crumpled bag with a gaping jaw, jagged bottle-glass teeth, glowing cap eyes
    g.e(10,12+b,9,7,'W');g.e(8,9+b,5,4,'w');g.r(1,13+b,11,4,'W');g.r(2,10+b,3,2,'w')
    g.e(6,8+b,1.8,1.8,'c');g.e(13,8+b,1.8,1.8,'c');g.p(6,8+b,'E');g.p(13,8+b,'E');g.p(5,8+b,'E');g.p(14,8+b,'E')
    g.r(1,16+b,15,2,'k');g.r(0,18+b,14,3,'r');g.r(0,21+b,12,1,'k')                          # open mouth
    for i in range(7):g.r(1+i*2,16+b,1,2+(i%2),'g')                                          # upper teeth of glass
    for i in range(6):g.p(2+i*2,21+b-(i%2),'g')
    g.r(0,19+b,3,1,'R');g.p(3,20+b,'R')                                                   # a shred of red plastic tongue
    g.r(14,10+b,4,1,'k');g.r(15,12+b,4,1,'k')                                             # creases
    g.p(4,23+b,'F');g.p(9,24+b,'F')                                                      # dripping
    g.outline('o')
    return g.rows()

# ---------------------------------------------------------------- Trufken Fücha (52 x 52): a giant of ash, embers burning in the cracks
def trufkenfucha(fr):
    g=G(52,52);b=1 if fr else 0
    g.e(26,49,24,2.6,'o');g.e(26,49,21,1.8,'a')
    # heap of a body, two long arms planted on the ground
    g.e(26,34+b,19,14,'a');g.r(8,30+b,36,16,'a');g.e(26,22+b,15,9,'a')
    g.e(18,20+b,8,6,'A');g.e(14,17+b,4,3,'B')                                             # lighter flank
    g.e(31,38+b,12,7,'d')                                                                  # dark underbelly
    g.r(1,24+b,8,22,'a');g.r(43,22+b,8,24,'a');g.r(2,24+b,2,22,'A');g.r(44,22+b,2,24,'A')   # arms
    g.e(5,46,5,3,'a');g.e(47,46,5,3,'a');g.r(0,44,10,3,'a');g.r(42,44,10,3,'a')           # fists
    for x in (1,3,5,7):g.p(x,43,'d')
    for x in (43,45,47,49):g.p(x,42,'d')
    # head: a heavy sloping skull with a burning mouth
    g.e(26,11+b,11,8,'a');g.r(15,10+b,22,7,'a');g.e(26,16+b,9,3,'A')
    g.r(16,14+b,20,1,'k');g.r(17,15+b,18,2,'e');g.r(18,17+b,16,1,'k')                       # mouth
    for i in range(8):g.p(17+i*2+(fr%2),15+b,'E')
    g.r(16,7+b,8,3,'k');g.r(28,7+b,8,3,'k');g.r(17,8+b,6,2,'e');g.r(29,8+b,6,2,'e');g.p(19,8+b,'E');g.p(31,8+b,'E')   # eyes
    g.r(15,6+b,9,1,'d');g.r(28,6+b,9,1,'d')                                                # brow
    # cracks with embers
    import random;rnd=random.Random(7)
    for (x0,y0,L,dx) in [(10,29,8,1),(31,25,9,1),(20,37,8,-1),(37,39,7,1),(4,29,7,0),(46,27,7,0),(23,21,7,1),(14,40,5,1),(28,44,4,-1)]:
        x=x0
        for i in range(L):
            y=y0+b+i;x+= (dx if i%2 else 0)+rnd.choice((-1,0,0,1));g.p(x,y,'k');g.p(x+1,y,'e' if i%3 else 'E')
            if i%4==2:g.p(x-1,y,'k')
    # charred tree limb stuck in its shoulder, half-burnt branches
    g.r(38,4+b,3,14,'d');g.r(40,0+b,2,6,'d');g.r(35,2+b,4,2,'d');g.p(34,1+b,'d');g.r(41,6+b,4,2,'d')
    g.p(39,5+b,'E');g.p(41,8+b,'E')
    # ash floating off
    for i in range(6):g.p(6+i*8+(fr%2)*2,2+(i%3),'u')
    g.outline('o')
    return g.rows()

PM_PAL={
 'plastiko':{'o':'#060c10','t':'#4a8aa0','T':'#8ac8d8','q':'#1e4a5c','c':'#1a3a80','l':'#8a1818','L':'#9a7a10','w':'#9aa0a8','W':'#5c6670','n':'#6a8088','k':'#060606','r':'#5a0a12','R':'#c01828','g':'#d8f4f0','E':'#7aff50','z':'#b0b0b8','f':'#2a3a18','F':'#141c0a'},
 'taladra':{'o':'#0a0a0e','d':'#141008','D':'#3a3024','p':'#1c2a3e','P':'#101a28','v':'#1c1c22','V':'#ff8a1c','w':'#d8d8dc','n':'#5a1020','s':'#e0b090','S':'#b07050',
            'c':'#c83a10','C':'#ff7a30','k':'#0a0a0a','K':'#303038','z':'#9a9aa4','Z':'#5a5a64','u':'#8a8a92','g':'#c8a020','G':'#f0d060','y':'#e8e0c8','Y':'#fff8e8','m':'#3a0808','R':'#e0102a','E':'#ff3a20','e':'#ffe060','t':'#5a3a20','T':'#8a6038'},
 'kosechadora':{'o':'#0a0a0e','d':'#1a1a1c','D':'#4a4a4e','r':'#8a5a14','R':'#c08a2a','c':'#20262e','C':'#3a4250','q':'#5a4a28','Q':'#8a7a40','k':'#161618','z':'#a0a0a8','Z':'#60606a','u':'#6a6a70','e':'#ff2020','E':'#ffd040'},
 'ruperto':{'o':'#0a080e','d':'#0a0a0c','D':'#2a2a30','p':'#1a1a24','P':'#30303e','c':'#1c1826','C':'#2e2838','q':'#100c18','w':'#e0e0e4','n':'#9a0c1c','N':'#5a0810','z':'#f0c020',
            's':'#dca888','S':'#a87050','m':'#3aa858','M':'#1e6a34','g':'#8a8a92','G':'#b8b8c0','h':'#0e0c12','H':'#28242e','k':'#080808','E':'#ffe040','e':'#c02010',
            'r':'#4a0810','t':'#8a1828','a':'#5a3a1e','O':'#ff6020','u':'#9a9aa0','f':'#243018','F':'#101808'},
 'trufkenfucha':{'o':'#0a0806','a':'#3a3632','A':'#56524c','B':'#6a665e','d':'#1e1c1a','k':'#0a0806','e':'#ff5a10','E':'#ffd040','u':'#8a8680'},
 'ruperto2':{'o':'#0a0806','f':'#2a2016','F':'#161008','m':'#4a3a26','M':'#6a5a40','w':'#e8e0d0','y':'#a0b0b0','k':'#101010','h':'#1a1a1e','H':'#34343a','n':'#8a1818',
             'E':'#ffe060','z':'#f0c020','c':'#6a4a2a','O':'#ff5020','u':'#9a9a9a'},
 'kamion':{'o':'#101014','w':'#d8d8d0','W':'#f0f0e8','d':'#2a2a2a','D':'#8a8a8a','n':'#c02020','r':'#c83a2a','R':'#e85a4a','c':'#9ac8e8','C':'#d0e8f8','y':'#f0d040','k':'#101010','e':'#ffffff','u':'#9a9a9a'}}
PM_HI={'plastiko':{'glow':'E','tex':{'t':'streak','W':'speck','w':'speck','q':'streak'}},'taladra':{'glow':'ER','tex':{'v':'speck','s':'speck','S':'speck','g':'strand','t':'strand'}},'kosechadora':{'glow':'eE','tex':{'r':'crack','q':'speck','d':'speck'}},'ruperto':{'glow':'OEe','tex':{'c':'streak','C':'streak','p':'streak','s':'speck','S':'speck','f':'pore'}},
       'trufkenfucha':{'glow':'eE','tex':{'a':'pore','A':'pore','d':'pore','B':'speck'}},
       'ruperto2':{'glow':'EO','tex':{'f':'pore','F':'pore','m':'speck'}},
       'kamion':{'glow':'y','tex':{'w':'streak','d':'speck'}}}
PAL.update(PM_PAL);HI.update(PM_HI)
D={}
for name,fn in [('ruperto',ruperto),('ruperto2',ruperto2),('kamion',kamion),('taladra',taladra),('kosechadora',kosechadora),('plastiko',plastiko),('trufkenfucha',trufkenfucha)]:
    D[name]={'pal':PM_PAL[name],'f':[fn(0),fn(1)],'big':2,'aura':{'ruperto':'90,60,20','ruperto2':'120,90,40','taladra':'200,40,20','plastiko':'60,160,60','trufkenfucha':'255,90,20'}.get(name,0)}
CH=BIGCH
for name in list(D):
    fr=[hires(name,f,PM_PAL[name]) for f in D[name]['f']]
    allc=[]
    for p,rows in fr:
        for v in p.values():
            if v not in allc:allc.append(v)
    # rank colours by frequency so the 90 slots go to the ones that matter, map the rest to the nearest
    cnt={}
    for p,rows in fr:
        for r in rows:
            for ch in r:
                if ch!='.':cnt[p[ch]]=cnt.get(p[ch],0)+1
    allc=sorted(cnt,key=lambda c:-cnt[c])
    cmap={c:CH[i] for i,c in enumerate(allc[:len(CH)])}
    def near(hx):
        if hx in cmap:return cmap[hx]
        best=min(cmap,key=lambda k:sum((int(k[i:i+2],16)-int(hx[i:i+2],16))**2 for i in (1,3,5)));return cmap[best]
    frames=[]
    for p,rows in fr:
        frames.append([''.join('.' if ch=='.' else near(p[ch]) for ch in r) for r in rows])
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
