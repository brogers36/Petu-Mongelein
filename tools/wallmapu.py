"""Wallmapu, the walkable world map (100 x 114 tiles), written to src/worldrows.js together with WORLDPTS,
the named places that src/world.js uses (entrances, gates, chests, people), so the two never drift apart.

North to south on the Chilean side (Gulumapu): the Biobío and the pine border; Lago Lleulleu and the Nahuelbuta
range with its pewen; the Nagche heartland (Temukuykuy) and Alto Biobío (Ralko); then the core of the game
(Lof Kallfülafken, the salmonera, Lof Kurümawida, Forestal Pinorama, Temuko); then the Williche south: Ainil
(Valdivia), Lago Ranco, San Juan de la Costa, the Osorno volcano, the Chacao channel and Chilwe (Chiloé).
East of the Andes, Puelmapu: Pino Hachado pass, Vaca Muerta, Ruka Choroy and Lago Aluminé, the Lanin, and
Nahuel Huapi with the Cardenal Samoré pass.
Tiles: ~ water  . sand  b steppe  , grass  " tall grass  = road  W wheat  a ash  T roble  o koyam  i pine  y pewen
h burnt trunk  u mountain  z volcano  # boulder  R ruka  $ city houses  7 shed  9 fence  6 salmon cage  e entrance  d gate  C chest  I sign
A walk check at the end proves every chest behind a gate needs that gate.  Run: python3 tools/wallmapu.py"""
import os,math,json,random
from collections import deque
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W,H=100,114
OY=30                                   # the original map sits at rows 30..77
random.seed(7)
g=[[',' for _ in range(W)] for _ in range(H)]
OFF=[0,0]
PTS={}
def put(x,y,c):
    x+=OFF[0];y+=OFF[1]
    if 0<=x<W and 0<=y<H:g[y][x]=c
def get(x,y):
    x+=OFF[0];y+=OFF[1]
    return g[y][x] if 0<=x<W and 0<=y<H else None
def pt(name,x,y):PTS[name]=[x+OFF[0],y+OFF[1]]
def rect(x0,y0,x1,y1,c):
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):put(x,y,c)
def ell(cx,cy,rx,ry,c):
    for y in range(int(cy-ry)-1,int(cy+ry)+2):
        for x in range(int(cx-rx)-1,int(cx+rx)+2):
            if ((x-cx)/rx)**2+((y-cy)/ry)**2<=1:put(x,y,c)
def n(x,y,s=1.0):return math.sin(x*.37*s+y*.21)+math.sin(x*.13-y*.29*s)*.8
def coastA(Y):return 7+int(round(1.6*math.sin((Y-OY)/5.0)+0.8*math.sin((Y-OY)/2.3)))
def andesA(Y):return 48+int(round(1.4*math.sin((Y-OY)/4.0)))
def coast(y):return coastA(y+OFF[1])
def road(pts,c='='):
    for (ax,ay),(bx,by) in zip(pts,pts[1:]):
        x,y=ax,ay
        while (x,y)!=(bx,by):
            if get(x,y)!='d':put(x,y,c)
            if x!=bx:x+=1 if bx>x else -1
            elif y!=by:y+=1 if by>y else -1
        put(bx,by,c)
def stamp(x0,y0,art):
    for dy,row in enumerate(art.strip('\n').split('\n')):
        for dx,ch in enumerate(row):
            if ch!=' ':put(x0+dx,y0+dy,ch)
def scatter(x0,y0,x1,y1,c,p,on=(',',)):
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):
            if get(x,y) in on and random.random()<p:put(x,y,c)
def river_we(y0,x0,x1,amp,seed,width=2):
    """a river from the Andes (x1) to the sea (x0), wobbling around row y0"""
    for x in range(x0,x1+1):
        yy=y0+int(round(amp*math.sin(x/5.0+seed)))
        for k in range(width):
            if get(x,yy+k)!='u':put(x,yy+k,'~')
def river_ew(y0,x0,x1,amp,seed):
    for x in range(x0,x1+1):
        yy=y0+int(round(amp*math.sin(x/6.0+seed)))
        for k in (0,1):
            if get(x,yy+k) not in ('u','z'):put(x,yy+k,'~')

# ================= whole map: sea, coast, Andes, Puelmapu
for Y in range(H):
    xc=coastA(Y)
    for x in range(0,xc):g[Y][x]='~'
    g[Y][xc]='.';g[Y][xc+1]='.'
    a=andesA(Y)
    for x in range(a,56):g[Y][x]='u'
    for x in range(56,W):
        r=random.random();g[Y][x]='"' if r<.07 else '#' if r<.09 else 'b'
for Y in range(H):                                   # the eastern foothills of Puelmapu: grass and pewen near the range
    for x in range(56,62):
        if g[Y][x]=='b' and random.random()<.55-(x-56)*.08:g[Y][x]=','

# ================= the original map (rows 30..77), as before
OFF[:]=[0,OY]
for y in range(2,16):                               # Nagche: pine plantations
    for x in range(12,47):
        if get(x,y)==',' and n(x,y)>.25:put(x,y,'i')
rect(30,9,35,13,'a')
for y in range(9,14):
    for x in range(30,36):
        if random.random()<.35:put(x,y,'h')
for y in range(16,48):                              # native forest, koyam groves in the south
    for x in range(10,47):
        if get(x,y)!=',':continue
        v=n(x,y,1.3)
        if v>1.05:put(x,y,'T')
        elif v>.8 and y>33:put(x,y,'o')
for y in range(3,42):                               # pewen on the foothills
    for x in range(42,49):
        if get(x,y) in (',','i','T') and random.random()<.6:put(x,y,'y')
def river(y0,amp,seed):
    for x in range(8,48):
        yy=y0+int(round(amp*math.sin(x/5.0+seed)))
        for k in (0,1):
            if get(x,yy+k)!='u':put(x,yy+k,'~')
        for k in (-1,2):
            if get(x,yy+k)=='i':put(x,yy+k,',')
river(17,1.0,0.4);river(36,1.0,1.7)
ell(44,6,2.4,1.6,'~');ell(40,43,5,2.2,'~');ell(24,43,3,1.5,'~')
for (fx,fy) in ((24,21),(30,29),(40,30),(23,31)):rect(fx,fy,fx+2,fy+1,'W')
road([(13,27),(36,27)])                 # coastal road: Lof Kallfülafken to Ruta 5
road([(18,27),(18,13),(21,13)])         # north to Lof Kurümawida
road([(36,21),(55,21)])                 # east: Temuko, the forestry gate, the pewen foothills, the Mamuil Malal pass
road([(36,39),(30,39),(30,47)])         # south-west to the Williche lakes and on south
for x in range(48,56):put(x,20,'u');put(x,22,'u')
stamp(9,22,"""
,,,,,,,,,
,,RRR,RRR
,,RRR,RRR
,,,,,,,,,
,,,Ie,,,,
""");put(13,27,'=');pt('lofK',13,26);pt('lofK_sign',12,26);pt('start',13,27)
stamp(8,29,"""
 999999999
 9,,,,,,,9
 9,7777,,9
 9,7777,,9
 9,,,,,,,9
 999999999
""")
for (cx,cy) in ((3,29),(3,32),(4,35)):rect(cx,cy,cx+1,cy+1,'6')
put(19,31,'I');pt('salmon_sign',19,31)
stamp(14,6,"""
iiiiiiiiiiii
i,,,,,,,,,,i
i,RRR,,RRR,i
i,RRR,,RRR,i
i,,,,RRR,,,i
i,,,,RRR,,,i
iiiiiieiiiii
iiiiii=iiiii
""");pt('lofN',20,12);pt('nwerken',20,13)
road([(18,13),(20,13)])
stamp(25,2,"""
9999999999
9777788809
9777,,,C,9
9,,,,,,,,9
9999d99999
,,,,=,,I,,
""");pt('camp_chest',32,4);pt('g_dogs',29,6);pt('camp_sign',32,7)
road([(29,7),(29,8)]);road([(29,8),(36,8)])
stamp(37,22,"""
,77,777
,77,777
=,,,,,,
I,777,,
,,777,,
""");pt('temuko_sign',37,25);pt('wenteche',38,26)
# G2 Nawel's log
stamp(11,19,"""
TTTTTTT
T,,,,,T
T,C,,,d
T,,,,,T
TTTTTTT
""");pt('g_log',17,21);pt('log_chest',13,21)
# G3 Llankapan's stone and the brush over the trail to a menoko
stamp(23,28,"""
TTTdTTT
T,,,,,T
T,~~,,T
T,~~,,T
T,C,,,T
TTTTTTT
""");put(27,26,'d');pt('g_brush',26,28);pt('g_stone',27,26);pt('menoko_chest',25,32)
# G6 the puma's thicket and the cove
stamp(9,37,"""
TTTTTTT
T,,,,,T
TC,,,,d
T,,,,,T
TTTTTTT
""");pt('g_thicket',15,39);pt('cove_chest',10,39)
# G9 the salmonera's sludge on the beach path north of the lof
for y in range(10,22):
    xc=coast(y);put(xc+1,y,'.');put(xc+2,y,',')
    for x in range(xc+3,xc+5):
        if get(x,y) in (',','i','T','.'):put(x,y,'T')
for yy in (10,21):
    xc=coast(yy)
    for x in range(xc,xc+3):put(x,yy,'d')
for y in (16,17,18,19):
    for x in range(coast(y),coast(y)+3):
        if get(x,y)=='~':put(x,y,'=')
put(coast(14)+2,14,'C');pt('beach_chest',coast(14)+2,14)
for y in range(2,10):
    xc=coast(y)
    for x in range(xc+1,xc+3):
        if get(x,y)=='T':put(x,y,',')
# G10 the forestry's gate on the road east; behind it the pewen foothills
put(41,21,'d');pt('g_fgate',41,21)
for y in range(2,46):
    if y!=21 and get(41,y) not in ('~',):put(41,y,'9' if 19<=y<=23 else ('i' if y<21 else 'T'))
# G4 Rayen and the sick püdü
stamp(42,14,"""
yyyyy
y,C,y
y,,,y
yy,yy
yydyy
""");road([(44,19),(44,20)]);pt('g_pudu',44,18);pt('pewen_chest',44,15)
# G7 the ñamku's nest
road([(43,22),(43,25)]);put(44,25,'d');pt('g_nest',44,25)
pt('pewenche',45,20)                            # the Pewenche werken stands beside the road now, not on it
# G5 the excavator and the gravel pit
stamp(31,40,"""
TTdTT
T,,,T
T,C,T
TTTTT
""");pt('g_machine',33,40);pt('pit_chest',33,42)
POCKETS=[(11,19,17,23),(23,28,29,33),(9,37,15,41),(31,40,35,43)]
PROTECT=[(8,21,18,28),(8,28,19,35)]
prot=lambda x,y:any(a<=x<=c and b<=y<=d for a,b,c,d in PROTECT)
near_gate=lambda x,y:any(get(x+a,y+b)=='d' for a in (-1,0,1) for b in (-1,0,1))
for (x0,y0,x1,y1) in POCKETS:
    for y in range(y0-2,y1+3):
        for x in range(x0-2,x1+3):
            if (x0<=x<=x1 and y0<=y<=y1) or prot(x,y):continue
            if get(x,y)==',' and not near_gate(x,y) and not any(get(x+a,y+b)=='=' for a,b in((1,0),(-1,0),(0,1),(0,-1))) and random.random()<.45:
                put(x,y,'o' if y>33 else 'T')

# ================= the north (rows 0..29)
OFF[:]=[0,0]
for y in range(0,30):                                # Biobío at the top; beyond it the pine border of the wingka plantations
    for x in range(coastA(y)+2,andesA(y)):
        v=n(x,y)
        if y<=2:put(x,y,'i')
        elif get(x,y)==',' and v>.9:put(x,y,'T')
        elif get(x,y)==',' and v>.5 and 26<=x<=40:put(x,y,'i')
for x in range(coastA(4),andesA(4)):
    yy=4+int(round(math.sin(x/6.0)))
    for k in (0,1):
        if get(x,yy+k)!='u':put(x,yy+k,'~')
for y in range(6,22):                                # the Nahuelbuta range: low peaks and pewen
    for x in range(19,27):
        d=abs(x-23)+abs(y-14)*.5
        if d<3.2 and random.random()<.8:put(x,y,'u')
        elif d<6 and get(x,y) in (',','T','i'):put(x,y,'y' if random.random()<.65 else ',')
ell(13,13,3.2,3.0,'~')                               # Lago Lleulleu
stamp(8,17,"""
,,,,,,,,
,RRR,RRR
,RRR,RRR
,,,,,,,,
,,I,,,,,
""");pt('lleulleu_sign',10,21);pt('lleu_kid',13,21);pt('lleu_fisher',15,18)
rect(29,10,39,17,',');stamp(30,11,"""
RRR,,RRR
RRR,,RRR
,,,,,,,,
,RRR,,I,
,RRR,,,,
""");pt('temukuykuy_sign',36,14);pt('temukuykuy_elder',34,16)   # Temukuykuy, the Nagche heartland
rect(41,8,47,14,',');stamp(42,9,"""
RRR,
RRR,
,,,I
""");pt('ralko_sign',45,11);pt('ralko_elder',43,12)          # Ralko, Alto Biobío (Pewenche)
for x in range(41,48):
    if get(x,6)=='~' or get(x,5)=='~':put(x,6,'#')        # the Ralko dam on the Biobío
pt('ralko_dam',44,6)
for y in range(9,16):
    for x in range(41,48):
        if get(x,y)==',' and random.random()<.25:put(x,y,'y')
# roads: Ruta 5 to the Biobío bridge, the coast road to Lleulleu, Nahuelbuta, Ralko and the Pino Hachado pass
road([(36,OY+27),(36,4)])
for y in (4,5):put(36,y,'=')
road([(36,3),(36,3)])
put(36,2,'I');pt('biobio_sign',36,2)
road([(coastA(OY+9)+2,OY+9),(coastA(OY+9)+2,24),(14,24),(14,21)])
road([(36,24),(14,24)])
road([(36,18),(32,18),(32,17)])
road([(36,9),(44,9),(44,13)])
road([(44,9),(55,9)]);[put(x,8,'u') or put(x,10,'u') for x in range(andesA(9),56)]
# G11 the boulder over the path to a pewen grove in Nahuelbuta (Nawel)
stamp(17,24," ")
stamp(24,24,"""
yyyyy
y,,,y
y,C,y
yyyyy
""");put(24,25,'d');pt('g_boulder',24,25);pt('nahuel_chest',26,26)
road([(23,24),(23,25)])

# ================= the south (rows 78..113)
for y in range(78,H):
    for x in range(coastA(y)+2,andesA(y)):
        v=n(x,y,1.2)
        if get(x,y)!=',':continue
        if v>1.0:put(x,y,'T')
        elif v>.6:put(x,y,'o')
river_we(81,coastA(81),40,1.0,.8)                     # the Kalle Kalle at Ainil (Valdivia)
ell(33,88,5.5,2.2,'~')                               # Lago Ranco
ell(43,93,2.6,1.4,'~')                               # Lago Puyehue
ell(41,101,4.0,2.6,'~')                              # Llanquihue
put(47,100,'z');pt('osorno',47,100)
for y in range(95,98):                               # the Chacao channel, and Chilwe (Chiloé) beyond it
    for x in range(0,31):put(x,y,'~')
for y in range(98,H):
    for x in range(0,34):put(x,y,'~')
for y in range(99,112):
    for x in range(3,22):
        if ((x-12.5)/9.5)**2+((y-105.5)/6.8)**2<=1:put(x,y,'T' if n(x,y)>.7 else ',')
for y in range(98,H):                                # the mainland south of the channel
    for x in range(30,andesA(y)):
        if get(x,y)=='~' and x>=33 and not (37<=x<=45 and 98<=y<=104):put(x,y,'T' if n(x,y)>.8 else ',')
ell(41,101,4.0,2.6,'~')
stamp(9,83,"""
,7777,
,7777,
,,,,I,
""");pt('ainil_sign',13,85)                           # Ainil (Valdivia)
stamp(9,88,"""
,,,,,,,,
,RRR,RRR
,RRR,RRR
,,,,,,,,
,,I,,,,,
""");pt('williche_sign',11,92);pt('williche',14,92)   # San Juan de la Costa
stamp(31,92,"""
7777,
7777,
,,,,I
""");pt('ptomontt_sign',35,94)                        # Puerto Montt, by the channel
stamp(9,102,"""
,,,,,,
,RRR,,
,RRR,,
,,,I,,
""");pt('chilwe_sign',12,105);pt('chilwe_elder',14,105)   # a Williche lof on Chilwe
pt('boat_n',24,94);pt('boat_s',16,99)
for y in (99,):
    for x in range(14,19):put(x,y,'.')
road([(30,OY+47),(30,80),(30,86)])
road([(36,OY+45),(36,94)])
road([(36,82),(14,82),(14,86)])
for x in range(14,20):
    if get(x,81)=='~' or get(x,82)=='~':put(x,82,'=')
road([(36,90),(16,90),(16,93)])
road([(36,92),(55,92)]);[put(x,91,'u') or put(x,93,'u') for x in range(andesA(92),56)]
road([(36,94),(24,94)]);road([(16,100),(16,103),(13,103)])
# G12 the thicket over the path to a hidden cove on Chilwe (pangi)
stamp(16,106,"""
TTTTT
T,C,T
T,,,T
TTdTT
""");pt('g_thicket2',18,109);pt('chilwe_chest',18,107)
road([(16,103),(15,103),(15,110),(18,110)])

# ================= Puelmapu (east of the Andes)
river_ew(18,56,W-1,1.0,.3)                           # the Neuquén
river_ew(70,56,W-1,1.0,1.9)                          # the Limay
ell(66,47,4.0,2.0,'~')                               # Lago Aluminé
ell(70,88,9.0,3.2,'~');ell(72,88,2,1,',')            # Nahuel Huapi with its island
put(54,58,'z');pt('lanin',54,58)                     # the Lanin, on the border
for y in range(36,56):                               # pewen around Ruka Choroy and Aluminé
    for x in range(56,70):
        if get(x,y) in (',','b') and random.random()<.35:put(x,y,'y')
stamp(60,39,"""
,,,,,,,
,RRR,R,
,RRR,,,
,,,,I,,
""");rect(60,39,66,42,',');stamp(60,39,"""
,,,,,,,
,RRR,,,
,RRR,,,
,,,,I,,
""");pt('rukachoroy_sign',64,42);pt('puelche',62,42)
stamp(78,12,"""
999999999999
9,,7,,,,7,,9
9,,,,,7,,,,9
9,7,,,,,,7,9
9,,,,7,,,,,9
99999d999999
""");pt('g_oil',83,17);pt('oil_sign',85,18)            # Vaca Muerta: a fenced oil field (a later chapter)
put(85,18,'I');put(84,18,',');put(82,18,',')
stamp(80,84,"""
,7777,
,7777,
,,,,I,
""");pt('bariloche_sign',84,86)
# roads in Puelmapu: from the three passes
road([(55,9),(66,9),(66,36),(62,36),(62,42)])
road([(55,OY+21),(62,OY+21),(62,42)])
road([(62,42),(62,66),(76,66),(76,86)])
road([(55,92),(66,92),(66,86),(76,86)])
road([(66,22),(83,22),(83,18)])
for x in range(56,W):
    for y in (18,19,70,71):
        if get(x,y)=='~' and any(get(x,yy)=='=' for yy in (y-1,y+1,y-2,y+2)):put(x,y,'=')
# G13 the Lanin stone (Llankapan reads the old story)
put(57,58,'d');pt('g_lanin',57,58);road([(62,58),(58,58)])
# G14 a sick püdü by Nahuel Huapi (Rayen)
stamp(58,78,"""
yyyyy
y,C,y
y,,,y
yydyy
""");pt('g_pudu2',60,81);pt('nahuel_chest2',60,79);road([(60,82),(60,86),(66,86)])

# ================= lofs and cities
# No central lof: each lof is its own community under its own lonko, scattered over its fütal mapu; the cities
# (Temuko, Ainil, Chawra Kawin...) mix Mapuche and wingka.  Every place is a 'e' entrance on open ground beside a road,
# a ruka (lof) or a block of houses '$' (city) behind it and a sign beside it.
OFF[:]=[0,0]
OPEN=(',','b','"')
def site(key,kind,tx,ty,R=9):
    best=None
    for y in range(max(3,ty-R),min(H-3,ty+R+1)):
        for x in range(max(3,tx-R),min(W-3,tx+R+1)):
            if get(x,y) not in OPEN:continue
            if not any(get(x+a,y+b)=='=' for a,b in((1,0),(-1,0),(0,1),(0,-1))):continue
            blk=[(x+dx,y+dy) for dx in ((-1,0) if kind=='lof' else (-1,0,1)) for dy in ((-1,) if kind=='lof' else (-2,-1))]
            if not all(get(a,b) in OPEN+('T','i','o','y') for a,b in blk):continue
            sx=x+1 if get(x+1,y) in OPEN else (x-1 if get(x-1,y) in OPEN else None)
            if sx is None:continue
            d=(x-tx)**2+(y-ty)**2
            if best is None or d<best[0]:best=(d,x,y,blk,sx)
    assert best,key
    _,x,y,blk,sx=best
    for a,b in blk:put(a,b,'R' if kind=='lof' else '$')
    put(x,y,'e');put(sx,y,'I');pt(key,x,y);pt(key+'_sign',sx,y)
def entry(key,nx,ny,city=False,R=5):
    """an entrance into a place already drawn on the map (its rukas, or its sheds turned into houses)"""
    if city:
        for y in range(ny-5,ny+3):
            for x in range(nx-6,nx+7):
                if get(x,y)=='7':put(x,y,'$')
    best=None;mark='$' if city else 'R'
    for y in range(ny-R,ny+R+1):
        for x in range(nx-R,nx+R+1):
            if get(x,y) not in OPEN:continue
            if not any(get(x+a,y+b)==mark for a,b in((0,-1),(1,0),(-1,0))):continue
            if not any(get(x+a,y+b) in OPEN+('=',) for a,b in((1,0),(-1,0),(0,1))):continue
            d=(x-nx)**2+(y-ny)**2
            if best is None or d<best[0]:best=(d,x,y)
    assert best,key
    _,x,y=best;put(x,y,'e');pt(key,x,y)
# roads to the places that had none
road([(44,56),(44,70),(46,70)])                      # the foothills behind the forestry fence
road([(78,66),(78,76)])
road([(84,22),(95,22)])                             # on to Neuken
road([(30,75),(12,75)])                             # the coast road south of the Kangkan (Imperial)
# the lofs, by fütal mapu
entry('l_lleulleu',10,21)                            # Lafkenmapu
site('l_pilmaiken','lof',11,33)
site('l_wapi','lof',14,74)
entry('l_temukuykuy',36,14)                          # Lelfünmapu: Nagche and Wenteche
site('l_rupukura','lof',33,62)
site('l_maniwe','lof',28,23)
site('l_folilko','lof',46,70)                        # Inapiremapu, the foothills
entry('l_ralko',45,11)                               # Pewenmapu
site('l_pewenko','lof',46,13)
entry('l_williche',11,92)                            # Willimapu
site('l_rawe','lof',35,86)
site('l_puyewe','lof',44,93)
entry('l_chilwe',12,105)
entry('l_rukachoroy',64,42)                          # Puelmapu
site('l_pichileufu','lof',72,23)
site('l_laninpewen','lof',63,55)
site('l_limay','lof',79,76)
# the cities
entry('c_temuko',37,55,city=True)
entry('c_ainil',13,85,city=True)
entry('c_melipulli',35,94,city=True)
entry('c_bariloche',84,86,city=True)
site('c_kanete','city',18,25)
site('c_chawrakawin','city',28,90)
site('c_kastro','city',18,101)
site('c_neuken','city',93,23)
site('c_junin','city',64,65)

# ================= secrets: hidden pockets behind a false tree, and caves
# A '*' looks like any tree but can be walked through; behind it, a chest no road leads to.
TREES=('T','o','i','y')
WALKS=(',','.','"','=','b','a')
def hidden(key,tx,ty,R=10):
    best=None
    for y in range(max(3,ty-R),min(H-3,ty+R+1)):
        for x in range(max(3,tx-R),min(W-3,tx+R+1)):
            if get(x,y) not in TREES:continue
            for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
                if get(x-dx,y-dy) not in WALKS:continue          # the false tree touches open ground on one side
                cx,cy=x+dx,y+dy                                   # the chest, one further in
                if get(cx,cy) not in TREES:continue
                ring=[(cx+a,cy+b) for a in (-1,0,1) for b in (-1,0,1) if (a,b)!=(0,0) and (cx+a,cy+b)!=(x,y)]
                if any(get(a,b) not in TREES for a,b in ring):continue
                side=[(x+a,y+b) for a,b in ((dy,dx),(-dy,-dx))]
                if any(get(a,b) not in TREES for a,b in side):continue
                d=(x-tx)**2+(y-ty)**2
                if best is None or d<best[0]:best=(d,x,y,cx,cy)
    if best is None and R>3:                               # no grove thick enough: plant one, then look again
        for yy in range(ty-2,ty+3):
            for xx in range(tx-2,tx+3):
                if get(xx,yy) in OPEN:put(xx,yy,'y' if tx>=56 else 'T')
        return hidden(key,tx,ty,R=3)
    assert best,key
    _,x,y,cx,cy=best;put(x,y,'*');put(cx,cy,'C');pt(key,x,y);pt(key+'_chest',cx,cy)
hidden('hid1',14,16)          # by Lago Lleulleu
hidden('hid2',17,79)          # the coast south of the Kangkan
hidden('hid3',33,28)          # near Lof Mañiwe
hidden('hid4',46,64)          # the foothills, near Lof Folilko
hidden('hid5',31,84)          # Lago Ranco
hidden('hid6',70,54)          # a pewen grove on the Puelmapu steppe
def cave(key,tx,ty,R=9):
    """a cave mouth: two boulders over an entrance on open ground"""
    best=None
    for y in range(max(3,ty-R),min(H-3,ty+R+1)):
        for x in range(max(3,tx-R),min(W-3,tx+R+1)):
            if get(x,y) not in OPEN or get(x,y-1) not in OPEN+TREES+('u','#') or get(x+1,y-1) not in OPEN+TREES+('u','#'):continue
            if not any(get(x+a,y+b) in WALKS for a,b in((0,1),(1,0),(-1,0))):continue
            d=(x-tx)**2+(y-ty)**2
            if best is None or d<best[0]:best=(d,x,y)
    assert best,key
    _,x,y=best;put(x,y-1,'#');put(x+1,y-1,'#');put(x,y,'e');pt(key,x,y)
cave('cave_nahuel',25,19)     # Nahuelbuta: the stones and the plates
cave('cave_puyewe',46,96)     # under the volcano: the locked doors
cave('cave_chilwe',10,108)    # a sea cave on Chilwe
cave('cave_limay',84,72)      # the Limay canyon

# Dec 2026: new villages and towns (invented lof names; the towns are real, by their Mapudungun names).
# Placed by hand: the entrance 'e' at (x,y), its ruka (lof) or houses (town) above it, the sign beside it, and a
# short spur to the nearest road where there is none.
def place_at(key,kind,x,y,sign=1,spur=None):
    if spur:road(spur)
    blk=[(x-1,y-1),(x,y-1)] if kind=='lof' else [(x+dx,y+dy) for dx in (-1,0,1) for dy in (-2,-1)]
    for a,b in blk:put(a,b,'R' if kind=='lof' else '$')
    put(x,y,'e');put(x+sign,y,'I');pt(key,x,y);pt(key+'_sign',x+sign,y)
place_at('l_lafkenmawida','lof',17,45,-1)                         # Lafkenmapu: Lienkura's lof, inland from the coast road
place_at('l_kallfukura','lof',35,45,-1)                           # Lelfünmapu (nagche): beside the main road
place_at('l_pailawe','lof',40,43,-1,spur=[(37,44),(40,44)])       # Lelfünmapu (wenteche): Ayelen's lof, north-east of Temuko
place_at('l_kuyfiko','lof',44,30,1,spur=[(37,30),(43,30)])        # Pewenmapu foothills: where young Liwen turns up
place_at('c_angol','city',26,30,1,spur=[(26,31),(36,31)])         # Angol
place_at('c_pukon','city',46,62,1,spur=[(44,62),(45,62)])         # Pukon (Pucón), by Mallolafken
place_at('c_pangipulli','city',40,78,1,spur=[(37,78),(39,78)])    # Pangipulli (Panguipulli)

# ================= Pikunmapu, the north: from the Biobío up to the Aconcagua (added Dec 2026)
# NN new rows go on top; everything drawn above moves down by NN.  South to north: Ñuble and the Itata (pine
# plantations), the Maule (fields and agroindustry in the central valley, a pulp mill at the river's mouth),
# Santiago between the Maipo and the Mapocho, and the Aconcagua valley, where the plantations on the hills take
# the river's water and its lower bed runs dry.  East of the Andes: Cuyo, drier than Neuquén, with Mendoza's
# irrigated oasis, the Malargüe country and the Río Colorado.  Passes: Pehuenche (Talka to Malargüe) and
# Los Libertadores (the Aconcagua to Mendoza).
NN=72
g=[[',' for _ in range(W)] for _ in range(NN)]+g
H=len(g)
for k in PTS:PTS[k][1]+=NN
OFF[:]=[0,0]
random.seed(11)
BAY=lambda Y:2 if 12<=Y<=16 else 0                       # the bay of Valparaíso
def cN(Y):return coastA(Y-NN)+BAY(Y)
def aN(Y):return andesA(Y-NN)-(2 if Y<22 else 1 if Y<46 else 0)   # the Andes grow wider to the north
for Y in range(0,NN+3):                                  # the old pine border on the Biobío (rows NN..NN+2) opens up
    xc=cN(Y);row=g[Y]
    for x in range(W):row[x]=','
    for x in range(0,xc):row[x]='~'
    row[xc]='.';row[xc+1]='.'
    for x in range(aN(Y),56):row[x]='u'
    for x in range(56,W):
        r=random.random();row[x]='"' if r<.03 else '#' if r<.09 else 'b'
    for x in range(56,60):
        if row[x]=='b' and random.random()<.35:row[x]=','
for Y in range(0,NN+3):
    for x in range(cN(Y)+2,aN(Y)):
        if g[Y][x]!=',':continue
        v=n(x,Y,1.1)
        if Y>=58:                                        # Ñuble and the Itata: pine plantations
            if v>.15:g[Y][x]='i'
            elif v>-.2 and random.random()<.15:g[Y][x]='T'
        elif Y>=38:                                      # the Maule: pine on the coast range, open valley inland
            if x<cN(Y)+12 and v>-.1:g[Y][x]='i'
            elif v>1.25:g[Y][x]='T'
        else:                                            # Santiago and the Aconcagua: dry hills, espino, dry grass
            if v>1.15:g[Y][x]='o'
            elif v>.25:g[Y][x]='b'
            elif v<-1.0:g[Y][x]='"'
for (fx,fy,fw,fh) in ((25,41,3,2),(30,43,4,2),(40,40,3,2),(26,53,3,2),(41,55,3,2),(31,57,4,1),(44,45,2,2),(24,46,2,2)):
    rect(fx,fy,fx+fw-1,fy+fh-1,'W')                      # fields and vineyards in the central valley
river_we(64,cN(64),aN(64)-1,1.0,2.2)                     # the Itata
river_we(50,cN(50),aN(50)-1,1.0,.5)                      # the Maule
river_we(35,cN(35),aN(35)-1,1.0,1.4)                     # the Maipo
river_we(26,24,aN(26)-1,.6,.3,width=1)                   # the Mapocho, through Santiago
for x in range(cN(9),aN(9)):                             # the Aconcagua: water by the sea, a dry bed inland
    yy=9+int(round(.8*math.sin(x/5.0+.9)))
    for k in (0,1):
        if get(x,yy+k)!='u':put(x,yy+k,'~' if x<cN(9)+5 or (x%9==0 and k==0) else '.')
pt('aconcagua_sign',25,11)
# Santiago: a grid of blocks, streets every few tiles, the Mapocho through the middle, open ground around it
rect(27,21,45,33,',')
for y in range(22,33):
    for x in range(28,45):
        put(x,y,'=' if (x-28)%4==3 or (y-22)%3==2 else '$')
for x in range(28,45):                                    # the Mapocho runs along one street, bridged at the cross streets
    if (x-28)%4!=3:put(x,27,'~')
for y in (21,33):
    for x in range(27,46):put(x,y,',')
# the Aconcagua plantations: avocado trees in rows on the hills, behind a fence, taking the river's water
stamp(30,3,"""
99999999999
9o,o,o,o,o9
9,,,,,,,,,9
9o,o,o,o,o9
9,,,,,,,,,9
99999999999
""");pt('palta_sign',35,9)
stamp(40,3,"""
999999
9o,o,9
9,,,,9
9o,o,9
999999
""")
# the Maule: an agroindustrial packing plant by the valley's fields, and a pulp mill at the river's mouth
stamp(38,42,"""
9999999
9,77,,9
9,77,,9
9,,,,,9
9999999
""");pt('agro_sign',41,47)
stamp(cN(46)+3,45,"""
9999999
977,779
977,779
9,,,,,9
9999999
""");pt('celulosa_sign',cN(NN-3)+5,52)
stamp(cN(14)+1,13,"""
77,7
77,7
""")                                                     # the port of Valparaíso
# east of the Andes: Mendoza's oasis and vineyards, the Malargüe oil field, the Río Colorado
for y in range(8,22):
    for x in range(70,88):
        if ((x-79)/9)**2+((y-14.5)/7)**2<=1:put(x,y,'W' if (x+y)%7==0 and y>10 else ',')
river_ew(18,56,W-1,.6,1.1)                               # the Río Mendoza
river_ew(66,56,W-1,1.0,2.6)                              # the Río Colorado, between Mendoza and Neuquén
stamp(74,55,"""
99999999
9,7,,7,9
9,,7,,,9
99999999
""");pt('malargue_oil_sign',77,59)
put(53,10,'u');put(52,10,'u')                            # the Aconcagua itself, on the border
# roads: Ruta 5 north to Santiago and on to the Aconcagua; the coast road; the two passes; Cuyo's road north
road([(36,NN+3),(36,35)]);road([(36,35),(26,35),(26,8)])
road([(36,34),(36,33)])
road([(36,NN-3),(cN(NN-3)+4,NN-3),(cN(NN-3)+4,51)])     # the coast road: Penko, then north to the Maule's mouth
road([(36,48),(aN(48)-1,48)]);road([(56,48),(70,48),(70,50)]);[put(x,47,'u') or put(x,49,'u') for x in range(aN(48),56)]
road([(26,14),(aN(14)-1,14)]);road([(56,14),(76,14)]);[put(x,13,'u') or put(x,15,'u') for x in range(aN(14),56)]
for x in range(aN(48),56):put(x,48,'=')
for x in range(aN(14),56):put(x,14,'=')
road([(66,NN+9),(66,48)]);road([(66,48),(66,14)])
road([(36,55),(30,55)])                                  # to Lof Pikunko
road([(26,9),(38,9)])                                    # along the dry river to the plantations
road([(70,50),(70,60),(77,60)])                          # to the Malargüe oil field
pt('pehuenche_sign',aN(48)-2,47);pt('libertadores_sign',aN(14)-6,13)
pt('biobio_sign',37,NN+2)
def sign(name):
    """put a sign on the open tile nearest its point that touches a road"""
    tx,ty=PTS[name];best=None
    for y in range(ty-3,ty+4):
        for x in range(tx-3,tx+4):
            if get(x,y) not in OPEN+('.',):continue
            if not any(get(x+a,y+b)=='=' for a,b in((1,0),(-1,0),(0,1),(0,-1))):continue
            d=(x-tx)**2+(y-ty)**2
            if best is None or d<best[0]:best=(d,x,y)
    assert best,name
    _,x,y=best;put(x,y,'I');PTS[name]=[x,y]
for s in ('aconcagua_sign','palta_sign','agro_sign','celulosa_sign','malargue_oil_sign','pehuenche_sign','libertadores_sign','biobio_sign'):sign(s)
# the places of the north
site('c_penko','city',cN(NN-5)+6,NN-5)                 # Penco
site('c_talka','city',39,47)                             # Talca
site('l_pikunko','lof',29,54)                            # a lof in the Maule (invented name)
entry('c_santiago',36,33,city=True)
site('l_pudawel','lof',24,24)                            # Mapuche of Santiago: a ruka on the city's west side (invented)
site('c_kilota','city',24,12)                            # Quillota, in the Aconcagua valley
site('c_mendoza','city',77,15)
site('l_malalwe','lof',69,51)                            # southern Mendoza, near Malargüe (invented name)
hidden('hid7',cN(56)+6,56)    # the pines of the Maule coast
hidden('hid8',40,18)          # the espino hills above Santiago
for i,(fx,fy) in enumerate(((36,62),(cN(58)+5,58),(33,44),(30,30),(26,16),(66,30),(60,52),(80,24))):pt('foeN%d'%(i+1),fx,fy)

# ================= Dec 2026, second round: more cities, lofs and open country to walk into (rows as they are now, with the north on top)
# Lof names are invented; the towns are real, by their Mapudungun names or spelling.
place_at('c_alimapu','city',16,16,1,spur=[(25,17),(16,17)])               # Alimapu (Valparaíso), above the port
place_at('c_rankawa','city',33,41,1,spur=[(35,42),(33,42)])               # Rankawa (Rancagua)
place_at('c_chillan','city',40,60,-1,spur=[(37,61),(40,61)])              # Chillan
place_at('c_arawko','city',13,81,-1,spur=[(16,96),(16,92),(18,92),(18,81),(14,81)])   # Arawko, at the mouth of the Biobío
place_at('c_karawe','city',19,151,1,spur=[(16,147),(16,152),(19,152)])    # Karawe (Carahue), by the Imperial
place_at('c_lonkoche','city',33,150,-1,spur=[(35,151),(33,151)])          # Lonkoche
place_at('c_sapala','city',72,101,1,spur=[(67,102),(72,102)])             # Sapala (Zapala)
place_at('l_mankekura','lof',45,57,-1,spur=[(37,58),(45,58)])             # Pewenmapu, the foothills of Ñuble
place_at('l_lafkenkura','lof',16,101,1,spur=[(11,102),(16,102)])          # Lafkenmapu
place_at('l_foyemawida','lof',22,127,1,spur=[(19,128),(22,128)])          # Lelfünmapu (nagche)
place_at('l_kulonko','lof',34,135,1,spur=[(34,136),(31,136),(31,130)])    # Lelfünmapu (wenteche)
place_at('l_wenulewfu','lof',42,180,1,spur=[(36,166),(36,181),(42,181)])  # Willimapu, south of Melipulli
place_at('l_rayenlelfun','lof',84,118,1,spur=[(78,137),(78,119),(84,119)])# Puelmapu, out on the steppe
def wild(key,x,y,sign=1,spur=None,clear=1):
    """open country: an arch on the ground, a sign, a little room around it"""
    if spur:road(spur)
    for a in range(-clear,clear+1):
        for b in range(-1,1):
            if get(x+a,y+b) in ('T','i','o','y','#'):put(x+a,y+b,',' if x<56 else 'b')
    put(x,y,'e');put(x+sign,y,'I');pt(key,x,y);pt(key+'_sign',x+sign,y)
wild('w_welen',23,28,-1,spur=[(25,29),(23,29)])                           # a hill lookout beside Santiago
wild('w_tren',40,38,1,spur=[(37,39),(40,39)])                             # an old railway station
wild('w_trayenko',45,66,-1,spur=[(37,67),(45,67)])                        # a waterfall under the Andes
wild('w_kollof',9,159,1,spur=[(14,160),(9,160)])                          # a rocky shore where kollof is gathered
wild('w_areko',42,157,1,spur=[(37,158),(42,158)])                         # hot springs
wild('w_mallin',70,30,1,spur=[(67,31),(70,31)])                           # a wetland in Cuyo
wild('w_pewenentu',60,105,-1,spur=[(65,106),(60,106)])                    # a great pewen grove
wild('w_chadi',82,104,1,spur=[(67,105),(82,105)])                         # a salt flat
# Chapter 3: the incinerator north of Temuko, its sheds behind the entrance
rect(37,117,40,118,'7');put(39,119,'e');put(40,119,'I');put(37,119,'=');put(38,119,'=')
pt('c3_loma',39,119);pt('c3_loma_sign',40,119)
# Chapter 4: the way in at the foot of the Ralko dam
put(42,79,'e');put(41,79,'I')
pt('c4_lecho',42,79);pt('c4_lecho_sign',41,79)
# Chapter 5: the pulp mill on the river at Ainil, its sheds along the bank
rect(20,155,24,156,'7');put(21,157,'e');put(22,157,'I');pt('c5_lewfu',21,157);pt('c5_lewfu_sign',22,157)
# Chapter 6: the gold mine on the steppe, between Rayenlelfün and the Limay
rect(81,131,84,132,'7');put(82,133,'e');put(83,133,'I');pt('c6_estepa',82,133);pt('c6_estepa_sign',83,133)
# Chapter 7: the copper mine above Santiago, where the river comes out of the mountains
rect(46,31,47,32,'7');put(46,33,'e');put(47,33,'I');pt('c7_ribera',46,33);pt('c7_ribera_sign',47,33)
# Concepción and San Pedro de la Paz, either side of the Biobío, with a bridge between them (src/biobio.js holds the
# twelve maps): two ways into San Pedro, by the bridge (Histórico) and from the south (Lomas Coloradas)
road([(17,70),(17,75)]);road([(17,75),(17,81)]);road([(17,80),(19,80)]);road([(17,81),(17,82)])
rect(18,72,24,75,',');rect(19,72,23,73,'$');put(21,74,'e');put(22,74,'I');pt('c_concepcion',21,74);pt('c_concepcion_sign',22,74);road([(17,75),(21,75)])
rect(16,79,24,79,',');put(17,79,'=');put(16,80,',');put(16,76,',');rect(18,79,23,81,',');rect(19,79,22,79,'$');road([(17,80),(19,80)]);put(20,80,'e');put(21,80,'I');pt('c_sanpedro',20,80);pt('c_sanpedro_sign',21,80)
rect(19,83,23,85,',');rect(20,83,22,83,'$');put(20,84,'e');put(21,84,'I');pt('c_lomas',20,84);pt('c_lomas_sign',21,84);put(19,84,'=')
for i,(fx,fy) in enumerate(((22,42),(42,58),(24,148),(38,170),(74,104),(80,125),(60,33))):pt('foeD%d'%(i+1),fx,fy)

# ================= closed edges
for x in range(W):
    for y in (0,1):
        if g[y][x] not in ('~','u'):g[y][x]='#'                   # the dry hills north of the Aconcagua
    for y in (H-2,H-1):
        if g[y][x] not in ('~','u'):g[y][x]='T' if x<56 else '#'
for y in range(H):
    for x in (W-2,W-1):
        if g[y][x] not in ('~',):g[y][x]='#'
rows=[''.join(r) for r in g]

# ================= walk check (the ferry links boat_n and boat_s)
def reach(start,open_gates,block=()):
    seen={start};q=deque([start])
    while q:
        x,y=q.popleft()
        nb=[(x+dx,y+dy) for dx,dy in ((1,0),(-1,0),(0,1),(0,-1))]
        if (x,y)==tuple(PTS['boat_n']):nb.append(tuple(PTS['boat_s']))
        if (x,y)==tuple(PTS['boat_s']):nb.append(tuple(PTS['boat_n']))
        for X,Y in nb:
            if not(0<=X<W and 0<=Y<H) or (X,Y) in seen or (X,Y) in block:continue
            c=rows[Y][X]
            if c in ('C','I'):seen.add((X,Y));continue
            if c in '.,"=_aWwb*' or (c=='d' and (X,Y) in open_gates):seen.add((X,Y));q.append((X,Y))
            elif c=='e':seen.add((X,Y))                 # an entrance: you step on it and go in
    return seen
NPCB={tuple(PTS['nwerken'])}
gates=[(x,y) for y in range(H) for x in range(W) if rows[y][x]=='d']
chests=[(x,y) for y in range(H) for x in range(W) if rows[y][x]=='C']
start=tuple(PTS['start'])
allg=set(gates);base=reach(start,allg,NPCB)
print('chests reachable with every gate shut:',[c for c in chests if c in reach(start,set(),NPCB)])
for c in chests:
    if c not in base:print(' chest',c,'UNREACHABLE');continue
    print(' chest',c,'needs gates',[gt for gt in gates if c not in reach(start,allg-{gt},NPCB)])
for gt in gates:
    if not any((gt[0]+a,gt[1]+b) in base for a,b in((1,0),(-1,0),(0,1),(0,-1))):print(' gate',gt,'CANNOT BE REACHED')
free=reach(start,set(),NPCB)
for name in PTS:
    p=tuple(PTS[name])
    ok=p in free or any((p[0]+a,p[1]+b) in free for a,b in((1,0),(-1,0),(0,1),(0,-1)))
    if not ok:print(' place',name,p,'not reachable with every gate shut')
open(os.path.join(ROOT,'src','worldrows.js'),'w',encoding='utf-8').write('/* Wallmapu, the world map: tools/wallmapu.py */\nMAPROWS.wallmapu='+json.dumps(rows,ensure_ascii=False)+';\nconst WORLDPTS='+json.dumps(PTS)+';\n')
open('/tmp/wallmapu.txt','w').write('\n'.join(rows))
print(W,'x',H,'written')
