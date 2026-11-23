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

# ---------------------------------------------------------------- Plastiko Filu (84 x 60): a dragon woven from bottles, wings of lattice, jaws of glass
def plastiko(fr):
    g=G(84,60);b=1 if fr else 0
    import random;rnd=random.Random(3)
    g.e(46,57,26,2,'o');g.e(46,57,22,1.3,'F')
    BOT='tgybpr'                                   # bottle colours: teal, green, yellow, blue, pink, red
    def weave(x0,y0,w,h,bw=3,bh=6):                 # rows of upright bottles bound with twine
        for yy in range(y0,y0+h):
            for xx in range(x0,x0+w):
                if g.get(xx,yy)!='Z':continue
                col=(xx-x0)//bw;row=(yy-y0)//bh;ix=(xx-x0)%bw;iy=(yy-y0)%bh
                c=BOT[(col*7+row*3+(col*row)%5)%6]
                if iy==0:g.p(xx,yy,'n' if ix!=bw//2 else 'q')          # twine row with the cap
                elif ix==0:g.p(xx,yy,c.upper())                          # highlight edge
                elif ix==bw-1 and bw>2:g.p(xx,yy,'k2');g.p(xx,yy,c)
                else:g.p(xx,yy,c)
                if iy==bh-1 and ix==bw//2:g.p(xx,yy,c.upper())
    def tri(p0,p1,p2,ch):
        (x0,y0),(x1,y1),(x2,y2)=p0,p1,p2
        for yy in range(min(y0,y1,y2),max(y0,y1,y2)+1):
            for xx in range(min(x0,x1,x2),max(x0,x1,x2)+1):
                d=(y1-y2)*(x0-x2)+(x2-x1)*(y0-y2)
                if d==0:continue
                l1=((y1-y2)*(xx-x2)+(x2-x1)*(yy-y2))/d;l2=((y2-y0)*(xx-x2)+(x0-x2)*(yy-y2))/d;l3=1-l1-l2
                if l1>=0 and l2>=0 and l3>=0:g.p(xx,yy,ch)
    # wings (behind): fans of twine spars, panes of translucent plastic in a lattice
    PANE={'t':'T','g':'G','y':'Y','b':'B','p':'P','r':'R'}
    def wing(cx,cy,pts):
        for i in range(len(pts)-1):tri((cx,cy),pts[i],pts[i+1],'Z')
        for yy in range(60):
            for xx in range(84):
                if g.get(xx,yy)=='Z':
                    if (xx+yy)%7==0 or (xx-yy)%9==0:g.p(xx,yy,'n')
                    else:g.p(xx,yy,PANE[BOT[((xx//5)+(yy//6)*2)%6]])
        for (ex,ey) in pts:ln(g,cx,cy,ex,ey,'N')
        for i in range(len(pts)-1):ln(g,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],'n')
    wing(40,30,[(30,3-b),(40,0-b),(50,2-b),(56,10)])
    wing(52,30,[(58,2-b),(70,1-b),(80,8-b),(83,20)])
    # the body: long arched neck down to a heavy chest, haunches, and a tail curling right
    g.e(44,38+b,19,13,'Z');g.r(26,30+b,36,16,'Z')                  # chest
    for i in range(10):g.r(22+i*2,46+b+i//3,5,4,'Z')               # belly line to the haunches
    g.e(60,44+b,10,8,'Z')                                          # haunch
    for i in range(14):g.r(66+i,48+b+(i//3 if i<9 else 3-(i-9)//2),4,3,'Z')   # tail
    g.r(80,45+b,3,3,'Z');g.r(81,43+b,2,2,'Z')
    # neck rising to the left, arched
    for i in range(16):
        t=i/15;X=round(30-18*t+4*t*t*2);Y=round(32-20*t)+b
        g.r(X-4,Y-3,8,7,'Z')
    weave(0,0,84,60)
    # scales of twine along the spine
    for i in range(12):g.p(28+i*4,30+b-(i%2),'N');g.p(29+i*4,29+b-(i%2),'N')
    # legs with claws
    g.r(34,46+b,7,10,'Z');g.r(56,47+b,7,9,'Z');weave(34,46,7,10);weave(56,47,7,9)
    g.r(32,55,10,3,'q');g.r(54,55,10,3,'q');g.r(33,56,10,1,'Q')
    for x in (31,34,37,53,56,59):g.p(x,57,'w');g.p(x-1,58,'w')
    # head: a horned skull of bottles, jaw open with glass fangs, a blue-white eye
    g.e(14,12+b,10,6,'Z');g.r(4,10+b,14,7,'Z');g.e(8,15+b,6,2.4,'Z')
    weave(0,4,30,24)
    g.r(2,17+b,16,2,'k');g.r(0,19+b,14,4,'r');g.r(1,23+b,12,1,'k')         # open jaws
    for i in range(7):g.r(2+i*2,17+b,1,2+(i%2),'g2');g.r(2+i*2,17+b,1,2+(i%2),'w')
    for i in range(6):g.p(1+i*2,23+b-(i%2),'w')
    g.r(0,21+b,4,1,'R')                                                      # tongue
    g.e(16,10+b,2,1.6,'E');g.p(16,10+b,'k');g.p(17,10+b,'e')                 # eye
    g.r(19,5+b,2,5,'q');g.r(21,2+b,2,4,'q');g.p(23,1+b,'Q');g.r(14,5+b,2,4,'q');g.p(15,3+b,'Q')   # horns
    g.r(10,9+b,3,1,'n');g.r(5,12+b,4,1,'n')                                   # twine on the muzzle
    # drips of oily water, a stuck fish skeleton on the flank
    g.p(40,53+b,'F');g.p(47,54+b,'F')
    g.r(46,40+b,6,1,'w');g.p(45,39+b,'w');g.p(45,41+b,'w');g.r(48,39+b,1,3,'w');g.p(52,40+b,'w')
    g.outline('o')
    return [r[::-1] for r in g.rows()]   # head towards the party, on the right

# ---------------------------------------------------------------- Trufken Fücha (56 x 68): a towering golem of charred crust, fire in the cracks and the mouth
def trufkenfucha(fr):
    g=G(56,68);b=1 if fr else 0
    import random;rnd=random.Random(11)
    g.e(28,65,24,2.4,'o');g.e(28,65,20,1.6,'d')
    # legs: thick columns of crust
    g.r(13,46+b,11,18,'a');g.r(32,46+b,11,18,'a');g.r(15,46+b,2,18,'A');g.r(34,46+b,2,18,'A')
    g.r(11,60,15,5,'d');g.r(30,60,15,5,'d');g.r(11,60,15,1,'a');g.r(30,60,15,1,'a')
    # torso: broad shoulders tapering to the waist, pectoral slabs
    g.e(28,30+b,22,12,'a');g.r(8,26+b,40,16,'a');g.e(28,42+b,16,8,'a')
    g.e(20,30+b,8,5,'A');g.e(36,30+b,8,5,'A');g.e(28,38+b,6,3,'d')            # pecs, dark hollow
    g.e(28,44+b,9,4,'d')
    # shoulders with jagged spikes
    g.e(8,27+b,7,6,'a');g.e(48,27+b,7,6,'a')
    for (x,y,h) in [(3,22,5),(6,19,8),(10,21,5),(46,21,5),(50,18,9),(53,22,5)]:
        for k in range(h):g.r(x+(k//3),y+b+h-k-1,2-(k//4),1,'a' if k%2 else 'A')
    # arms: hanging heavy, forearms thick, fists like boulders
    g.r(1,30+b,9,22,'a');g.r(46,30+b,9,22,'a');g.r(2,30+b,2,22,'A');g.r(47,30+b,2,22,'A')
    g.e(5,54+b,6,5,'a');g.e(51,54+b,6,5,'a');g.r(0,52+b,11,5,'a');g.r(45,52+b,11,5,'a')
    for x in (1,4,7):g.r(x,56+b,2,2,'d')
    for x in (47,50,53):g.r(x,56+b,2,2,'d')
    # head: a squared, hooded skull sunk between the shoulders; hollow eyes and a furnace mouth
    g.r(20,8+b,16,18,'a');g.e(28,8+b,8,3.4,'a');g.r(18,12+b,20,10,'a')
    g.r(19,10+b,2,12,'A');g.r(35,10+b,2,12,'A')
    g.r(21,12+b,5,3,'k');g.r(30,12+b,5,3,'k');g.r(22,13+b,3,2,'e');g.r(31,13+b,3,2,'e');g.p(23,13+b,'E');g.p(32,13+b,'E')   # eyes
    g.r(20,11+b,6,1,'d');g.r(30,11+b,6,1,'d')
    g.r(23,17+b,10,7,'k');g.r(24,18+b,8,6,'e');g.r(25,19+b,6,4,'E');g.r(26,20+b,4,2,'W')     # the mouth: a furnace
    for i in range(5):g.p(23+i*2,17+b,'k');g.p(24+i*2,24+b,'k')
    # charred crust: plates and the cracks of fire between them
    def crack(x0,y0,L,drift):
        x=x0
        for i in range(L):
            y=y0+b+i;x+=rnd.choice((-1,0,0,1))+(drift if i%3==0 else 0)
            if g.get(x,y) in 'aA':g.p(x,y,'k');g.p(x+1,y,'e' if i%3 else 'E')
    for (x0,y0,L,dr) in [(12,28,10,1),(40,27,11,-1),(26,32,7,0),(16,40,8,1),(38,41,9,-1),(4,34,9,0),(50,33,10,0),(15,50,9,1),(35,52,10,-1),(23,28,5,0),(30,47,5,1),(8,46,5,0),(46,45,6,0)]:crack(x0,y0,L,dr)
    for i in range(70):                                              # scattered pits and embers in the crust
        x,y=rnd.randint(2,53),rnd.randint(8,62)
        if g.get(x,y)=='a':g.p(x,y,'d' if i%3 else 'E')
    # sparks rising
    for i in range(7):g.p(4+i*8+(fr%2)*3,2+(i*5)%6,'E' if i%2 else 'e')
    g.outline('o')
    return g.rows()

PM_PAL={
 'plastiko':{'o':'#08100c','t':'#3aa8b8','T':'#8ae0ec','g':'#48b048','G':'#90e080','y':'#e0c030','Y':'#fff080','b':'#2a60c8','B':'#70a0ff','p':'#d050a0','P':'#ff90d0','r':'#c83028','R':'#ff6050','n':'#4a3418','N':'#7a5a2c','q':'#5a4a30','Q':'#9a8a60','k':'#060606','w':'#f0f4f0','E':'#d0f0ff','e':'#60b0ff','F':'#1a2410','Z':'#3aa8b8'},
 'taladra':{'o':'#0a0a0e','d':'#141008','D':'#3a3024','p':'#1c2a3e','P':'#101a28','v':'#1c1c22','V':'#ff8a1c','w':'#d8d8dc','n':'#5a1020','s':'#e0b090','S':'#b07050',
            'c':'#c83a10','C':'#ff7a30','k':'#0a0a0a','K':'#303038','z':'#9a9aa4','Z':'#5a5a64','u':'#8a8a92','g':'#c8a020','G':'#f0d060','y':'#e8e0c8','Y':'#fff8e8','m':'#3a0808','R':'#e0102a','E':'#ff3a20','e':'#ffe060','t':'#5a3a20','T':'#8a6038'},
 'kosechadora':{'o':'#0a0a0e','d':'#1a1a1c','D':'#4a4a4e','r':'#8a5a14','R':'#c08a2a','c':'#20262e','C':'#3a4250','q':'#5a4a28','Q':'#8a7a40','k':'#161618','z':'#a0a0a8','Z':'#60606a','u':'#6a6a70','e':'#ff2020','E':'#ffd040'},
 'ruperto':{'o':'#0a080e','d':'#0a0a0c','D':'#2a2a30','p':'#1a1a24','P':'#30303e','c':'#1c1826','C':'#2e2838','q':'#100c18','w':'#e0e0e4','n':'#9a0c1c','N':'#5a0810','z':'#f0c020',
            's':'#dca888','S':'#a87050','m':'#3aa858','M':'#1e6a34','g':'#8a8a92','G':'#b8b8c0','h':'#0e0c12','H':'#28242e','k':'#080808','E':'#ffe040','e':'#c02010',
            'r':'#4a0810','t':'#8a1828','a':'#5a3a1e','O':'#ff6020','u':'#9a9aa0','f':'#243018','F':'#101808'},
 'trufkenfucha':{'o':'#060404','a':'#2c2826','A':'#48423e','B':'#5a544e','d':'#161210','k':'#080604','e':'#ff5a10','E':'#ffc830','W':'#fff6c0','u':'#8a8680'},
 'ruperto2':{'o':'#0a0806','f':'#2a2016','F':'#161008','m':'#4a3a26','M':'#6a5a40','w':'#e8e0d0','y':'#a0b0b0','k':'#101010','h':'#1a1a1e','H':'#34343a','n':'#8a1818',
             'E':'#ffe060','z':'#f0c020','c':'#6a4a2a','O':'#ff5020','u':'#9a9a9a'},
 'kamion':{'o':'#101014','w':'#d8d8d0','W':'#f0f0e8','d':'#2a2a2a','D':'#8a8a8a','n':'#c02020','r':'#c83a2a','R':'#e85a4a','c':'#9ac8e8','C':'#d0e8f8','y':'#f0d040','k':'#101010','e':'#ffffff','u':'#9a9a9a'}}
PM_HI={'plastiko':{'glow':'Ee','tex':{'t':'streak','g':'streak','y':'streak','b':'streak','p':'streak','r':'streak','n':'strand','q':'speck'}},'taladra':{'glow':'ER','tex':{'v':'speck','s':'speck','S':'speck','g':'strand','t':'strand'}},'kosechadora':{'glow':'eE','tex':{'r':'crack','q':'speck','d':'speck'}},'ruperto':{'glow':'OEe','tex':{'c':'streak','C':'streak','p':'streak','s':'speck','S':'speck','f':'pore'}},
       'trufkenfucha':{'glow':'eEW','tex':{'a':'crack','A':'pore','d':'pore','B':'speck'}},
       'ruperto2':{'glow':'EO','tex':{'f':'pore','F':'pore','m':'speck'}},
       'kamion':{'glow':'y','tex':{'w':'streak','d':'speck'}}}
PAL.update(PM_PAL);HI.update(PM_HI)
D={}
for name,fn in [('ruperto',ruperto),('ruperto2',ruperto2),('kamion',kamion),('taladra',taladra),('kosechadora',kosechadora),('plastiko',plastiko),('trufkenfucha',trufkenfucha)]:
    D[name]={'pal':PM_PAL[name],'f':[fn(0),fn(1)],'big':2,'aura':{'ruperto':'90,60,20','ruperto2':'120,90,40','taladra':'200,40,20','plastiko':'60,160,60','trufkenfucha':'255,90,20'}.get(name,0)}
# ---- the 3D repaint (Kewün's Yewen method, tools/repaint.py): scale2x, per-part ramps lit from the upper left,
#      dithered bands, shadow-side seams, selective outline and an aura-tinted rim down the back
import sys as _sys,os as _os;_sys.path.insert(0,_os.path.dirname(_os.path.abspath(__file__)))
import repaint as _rp
import numpy as _np
from PIL import Image as _Img
def _encode(frames):
    CH0='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&()*+,-/:;<=>?@[]^_{|}~'
    allpx=_np.concatenate([f[f[...,3]>0][:,:3] for f in frames])
    q=_Img.fromarray(allpx.reshape(1,-1,3).astype(_np.uint8)).quantize(colors=len(CH0),method=_Img.Quantize.MEDIANCUT)
    pal=_np.array(q.getpalette()[:len(CH0)*3]).reshape(-1,3);out=[]
    for f in frames:
        rows=[]
        for y in range(f.shape[0]):
            r=''
            for x in range(f.shape[1]):
                if f[y,x,3]==0:r+='.';continue
                r+=CH0[int(((pal-f[y,x,:3].astype(int))**2).sum(1).argmin())]
            rows.append(r)
        out.append(rows)
    used=sorted({ch for rows in out for r in rows for ch in r if ch!='.'})
    return {ch:'#%02x%02x%02x'%tuple(pal[CH0.index(ch)]) for ch in used},out
def _paint3d(name,frames,pal,aura):
    g=PM_HI.get(name,{}).get('glow','')
    fr=[_rp.repaint(scale2x(f),pal,g,aura or None) for f in frames]
    p,f=_encode(fr);return {'pal':p,'f':f,'big':1,'aura':aura or 0,'hand':1}
for name in list(D):
    D[name+'@b']=_paint3d(name,D[name]['f'],PM_PAL[name],D[name]['aura'])
# hand-painted battle sprites of the party (tools/party_paint.py)
_pp=_os.path.join(_os.path.dirname(_os.path.abspath(__file__)),'party.json')
if _os.path.exists(_pp):
    for _n,_h in json.load(open(_pp)).items():D['hero_'+_n]={'pal':_h['pal'],'f':_h['f'],'big':1,'aura':0,'hand':1}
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
    # a püdü: the little deer of the south, rounded and reddish, spike antlers, pale muzzle and belly
    g=G(30,24);b=1 if fr else 0
    g.e(17,14+b,9,5.6,'b');g.e(17,11.5+b,7.5,3,'B');g.e(22,13+b,5,5,'b')                # body, lit back, rump
    g.e(17,18+b,6,1.6,'d');g.e(16,18.6+b,4.5,1,'w')                                      # shadow and pale belly
    g.e(9,12+b,3.6,4,'b');g.e(7,8+b,3.8,3.4,'b');g.e(7,7+b,2.4,1.5,'B')                 # neck and head
    g.r(3,8+b,4,3,'b');g.r(2,9+b,3,2,'w');g.p(2,8+b,'n');g.p(3,8+b,'n')                 # muzzle, dark nose
    g.p(6,7+b,'k');g.p(7,7+b,'W');g.p(5,8+b,'w')                                          # eye with a glint, pale ring
    g.r(5,4+b,2,3,'b');g.r(9,4+b,2,3,'b');g.p(5,4+b,'o');g.p(10,4+b,'o');g.p(6,5+b,'w');g.p(9,5+b,'w')   # ears, pale insides
    g.r(8,2+b,1,3,'h');g.r(10,1+b,1,4,'h');g.p(9,2+b,'h')                                 # spike antlers
    g.r(9,11+b,2,3,'d')                                                                   # shadow under the throat
    g.r(11,19+b,2,5,'b');g.r(14,19,2,4,'d');g.r(21,19+b,2,5,'b');g.r(24,19,2,4,'d')     # short legs, far ones darker
    for x in (11,21):g.p(x,23+b,'k');g.p(x+1,23+b,'k')
    for x in (14,24):g.p(x,22,'k');g.p(x+1,22,'k')
    g.r(26,11+b,2,2,'B');g.p(27,10+b,'w')                                                 # stub tail
    if fr:g.p(4,11,'w');g.p(3,11,'w')                                                     # nibbling
    g.outline('o');return g.rows()
def chine(fr):
    # a chiñe: a low black skunk with a broad white stripe from the crown to the tail, and the great plume raised
    g=G(34,24);b=1 if fr else 0
    g.e(14,16+b,9,5.4,'k');g.e(13,13.6+b,8,2.6,'K')                                      # body, lit back
    g.e(14,19+b,7,1.4,'d')                                                                # underside
    g.e(5,15+b,3.6,3.2,'k');g.e(5,14+b,2.4,1.4,'K');g.r(1,15+b,4,2,'k');g.p(1,15+b,'p');g.p(0,16+b,'p')   # head and pointed snout, pink nose
    g.p(4,14+b,'e');g.p(5,14+b,'W')                                                        # eye
    g.r(4,11+b,2,2,'k');g.p(4,11+b,'o');g.p(5,12+b,'w')                                   # ear
    g.r(5,12+b,3,1,'w');g.r(6,12+b,12,2,'w');g.r(8,11+b,14,3,'w');g.r(18,12+b,4,2,'w')   # the stripe
    g.r(7,12+b,9,1,'W')                                                                   # stripe highlight
    # the plume: an arc of black fur with a white crest, raised over the back
    for i,(x,y,r) in enumerate([(22,13,3),(25,10,3.4),(28,7,3.6),(30,4,3.2),(31,2,2.4)]):
        g.e(x,y+b-(1 if fr and i>2 else 0),r,r*.9,'k')
    for i,(x,y,r) in enumerate([(23,12,1.6),(26,9,2),(29,6,2.2),(31,3,2),(32,1,1.4)]):
        g.e(x,y+b-(1 if fr and i>2 else 0),r,r*.8,'w')
    g.p(27,11+b,'K');g.p(30,8+b,'K')
    g.r(8,20+b,3,4,'k');g.r(11,21,2,3,'d');g.r(17,20+b,3,4,'k');g.r(20,21,2,3,'d')      # short legs
    for x in (8,17):g.r(x,23+b,3,1,'d')
    if fr:g.p(1,17,'w');g.p(2,17,'w')                                                     # sniffing
    g.outline('o');return g.rows()
def pangi(fr):
    # a puma, painted pixel by pixel: tawny coat lit from above, cream belly and chin, dark tail tip and ear backs
    g=G(44,24);b=1 if fr else 0
    # torso: a long tube that sags a little behind the shoulders, haunch raised
    g.e(23,13+b,13,5.2,'t');g.e(32,12+b,6.5,5.4,'t');g.e(14,12+b,7,5.4,'t')
    g.e(23,10+b,11,2.6,'T');g.e(31,9+b,5,2,'T');g.e(14,9+b,5,2.2,'T')          # lit back
    g.e(23,16+b,10,2,'d');g.e(22,17.5+b,7,1.1,'w');g.e(13,15+b,4,1.4,'w')        # shadowed flank, cream belly and chest
    g.r(10,12+b,2,4,'d');g.r(27,13+b,2,3,'d')                                   # muscle creases
    # neck and head, looking a touch down and forward
    g.e(9,10+b,4,3.4,'t');g.e(7,8+b,4.2,3.6,'t');g.e(7,7+b,2.6,1.6,'T')
    g.r(3,9+b,4,2,'t');g.r(2,10+b,4,2,'w');g.p(2,9+b,'t');g.p(2,10+b,'n');g.p(3,9+b,'n')   # muzzle, nose
    g.r(3,12+b,3,1,'d');g.p(2,11+b,'d')                                          # mouth line
    g.r(4,8+b,2,1,'E');g.p(4,8+b,'k');g.p(4,7+b,'d');g.p(5,7+b,'d');g.p(6,8+b,'w')   # eye with a dark corner and a pale ring below the brow
    g.r(4,4+b,3,3,'t');g.r(9,4+b,3,3,'t');g.p(4,4+b,'o');g.p(11,4+b,'o');g.p(5,4+b,'k');g.p(10,4+b,'k');g.p(5,5+b,'w');g.p(10,5+b,'w');g.p(6,6+b,'t');g.p(9,6+b,'t')   # rounded ears, dark backs, pale insides
    g.p(7,10+b,'d');g.p(8,11+b,'d')                                              # cheek shadow
    if fr:g.r(2,12,4,1,'m');g.p(2,12,'w');g.p(5,12,'w');g.p(3,13,'w')            # snarl, teeth
    # legs: near legs lit, far legs darker; paws
    g.r(11,16+b,3,6,'t');g.r(13,16+b,1,6,'d');g.r(30,16+b,3,6,'t');g.r(32,16+b,1,6,'d')
    g.r(15,17,3,5,'d');g.r(34,17,3,5,'d')
    for x in (11,30):g.r(x,21+b,4,1,'T')
    for x in (15,34):g.r(x,21,3,1,'d')
    # tail: thick at the root, long sweep, dark tip
    pts=[(37,10),(39,9),(40,8),(41,7),(42,6),(42,5),(41,4)] if fr else [(37,11),(39,11),(40,10),(41,9),(42,8),(42,6),(41,5)]
    for n,(x,y) in enumerate(pts):
        g.p(x,y+b,'t' if n<4 else 'd');g.p(x,y+1+b,'d' if n<4 else 'k')
    g.p(36,11+b,'t');g.p(37,12+b,'d')
    g.outline('o');return g.rows()
def namku(fr):
    # a ñamku seen from below as it circles: white underwings edged in grey, black fingered primaries, grey head, barred tail
    g=G(48,26)
    def wing(sgn):
        cx=24
        for i in range(19):                      # from the shoulder outward
            x=cx+sgn*(5+i)
            top=(8-i//2 if fr else 11+i//3)      # wings raised or lowered
            h=8-i//4
            for y in range(top,top+h):g.p(x,y,'w')
            g.p(x,top+h-1,'g');g.p(x,top+h-2,'G')                        # grey trailing edge
            if i%3==0:g.p(x,top+2,'G')                                   # faint barring
            if i>=14:                                                    # the fingered primaries
                for y in range(top-1,top+h):g.p(x,y,'k' if (i-14)%2==0 else 'g')
                g.p(x,top-2+(i-14)%2,'k')
        for k in range(5):                                               # tips splayed
            x=cx+sgn*(24+k//2);y=(1-k if fr else 14+k)
            g.p(x,y,'k')
    wing(-1);wing(1)
    g.e(24,15,5.5,5.2,'w');g.e(24,11.5,5,2.8,'g');g.e(24,17,4,2.4,'W')                 # breast, grey shoulders
    for x in (21,24,27):g.p(x,15,'d')
    g.e(24,7.5,3.4,3.2,'w');g.e(24,6,2.8,1.8,'g');g.p(22,8,'e');g.p(26,8,'e');g.p(21,7,'d');g.p(27,7,'d')   # head, dark eye lines
    g.p(24,9,'y');g.p(24,10,'y');g.p(24,11,'k');g.p(25,10,'k');g.p(23,10,'k')                              # cere and hooked beak
    g.r(20,20,9,2,'w');g.r(19,22,11,2,'w');g.r(19,24,11,1,'d');g.r(20,21,9,1,'G');g.r(19,23,11,1,'g')      # tail with bands
    g.r(22,19,1,2,'y');g.r(26,19,1,2,'y');g.p(21,21,'y');g.p(27,21,'y')
    g.outline('o');return g.rows()

PM_PAL.update({
 'pudu':{'o':'#1a1208','b':'#8e5a30','B':'#b8804a','d':'#5e3818','n':'#1a1008','k':'#101010','W':'#ffffff','h':'#3a2a1a','w':'#e8d8b8'},
 'chine':{'o':'#0a0a0c','k':'#1e1e22','K':'#3a3a42','d':'#101012','w':'#eeeef0','W':'#ffffff','p':'#d08090','e':'#101010'},
 'pangi':{'o':'#2a1a08','t':'#c89656','T':'#e2b878','d':'#8e6434','n':'#3a2418','k':'#1a1410','E':'#e8d060','w':'#f0e8d4','m':'#8a2020'},
 'namku':{'o':'#1a1a20','w':'#f0f0f0','W':'#ffffff','g':'#6a6a74','G':'#8a8a94','d':'#4a4a52','k':'#16161a','y':'#f0c020','e':'#101010'}})
PM_HI.update({'pudu':{'glow':'','tex':{}},'chine':{'glow':'','tex':{}},'pangi':{'glow':'','tex':{}},'namku':{'glow':'','tex':{}}})
PAL.update(PM_PAL);HI.update(PM_HI)
for name,fn in [('pudu',pudu),('chine',chine),('pangi',pangi),('namku',namku)]:
    D[name]={'pal':PM_PAL[name],'f':[fn(0),fn(1)],'big':1,'aura':0}
    D[name+'@b']=_paint3d(name,D[name]['f'],PM_PAL[name],0)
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
