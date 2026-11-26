"""Wallmapu, the walkable world map (64 x 48 tiles), written to src/worldrows.js.
West: the sea and the Lafkenche coast.  North: Nagche hills and the pine plantations of Forestal Pinorama.
Centre: the Wenteche valley and Temuko.  East: the Andes with pewen forests, and Puelmapu beyond the pass.
South: Williche lakes and native forest.  Gate tiles ('d'), entrances ('e'), chests ('C') and signs ('I') are
described in src/world.js; the coordinates printed at the end must match it.  A walk check at the end proves that
every chest behind a gate can only be reached through that gate.  Run: python3 tools/wallmapu.py"""
import os,math,json,random
from collections import deque
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W,H=64,48
random.seed(7)
g=[[',' for _ in range(W)] for _ in range(H)]
def put(x,y,c):
    if 0<=x<W and 0<=y<H:g[y][x]=c
def get(x,y):return g[y][x] if 0<=x<W and 0<=y<H else None
def rect(x0,y0,x1,y1,c):
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):put(x,y,c)
def ell(cx,cy,rx,ry,c):
    for y in range(H):
        for x in range(W):
            if ((x-cx)/rx)**2+((y-cy)/ry)**2<=1:put(x,y,c)
def n(x,y,s=1.0):return math.sin(x*.37*s+y*.21)+math.sin(x*.13-y*.29*s)*.8
def coast(y):return 7+int(round(1.6*math.sin(y/5.0)+0.8*math.sin(y/2.3)))
def road(pts,c='='):
    for (ax,ay),(bx,by) in zip(pts,pts[1:]):
        x,y=ax,ay
        while (x,y)!=(bx,by):
            put(x,y,c)
            if x!=bx:x+=1 if bx>x else -1
            elif y!=by:y+=1 if by>y else -1
        put(bx,by,c)
def stamp(x0,y0,art):
    """a hand-drawn block: ' ' keeps what is there"""
    for dy,row in enumerate(art.strip('\n').split('\n')):
        for dx,ch in enumerate(row):
            if ch!=' ':put(x0+dx,y0+dy,ch)

# ---------------- base terrain
for y in range(H):
    xc=coast(y)
    for x in range(0,xc):put(x,y,'~')
    put(xc,y,'.');put(xc+1,y,'.')
for y in range(H):                                  # the Andes, Puelmapu steppe beyond
    a=48+int(round(1.4*math.sin(y/4.0)))
    for x in range(a,56):put(x,y,'u')
    for x in range(56,W):
        r=random.random();put(x,y,'"' if r<.10 else '#' if r<.13 else '.')
for (vx,vy) in ((51,8),(52,30),(50,41)):put(vx,vy,'z')
for y in range(2,16):                               # Nagche: pine plantations
    for x in range(12,47):
        if get(x,y)==',' and n(x,y)>.25:put(x,y,'i')
rect(30,9,35,13,'a')                                # the burnt hillside by the forestry camp (grows back when Nagche is freed)
for y in range(9,14):
    for x in range(30,36):
        if random.random()<.35:put(x,y,'h')
for y in range(16,46):                              # native forest, koyam groves in the south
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
for x in range(W):                                  # closed edges
    for y in (0,1):
        if get(x,y) not in ('~','u'):put(x,y,'i' if x<56 else '#')
    for y in (H-2,H-1):
        if get(x,y) not in ('~','u'):put(x,y,'T')

# ---------------- roads (bridges where they cross a river)
road([(13,27),(36,27)])                 # coastal road: Lof Kallfülafken to Ruta 5
road([(36,2),(36,45)])                  # Ruta 5
road([(18,27),(18,13),(21,13)])         # north to Lof Kurümawida
road([(36,21),(55,21)])                 # east: Temuko, the forestry gate, the pewen foothills, the pass
road([(36,39),(30,39),(30,42)])         # south-west to the Williche lakes
for x in range(48,56):put(x,20,'u');put(x,22,'u')

# ---------------- places
stamp(9,22,"""
,,,,,,,,,
,,RRR,RRR
,,RRR,RRR
,,,,,,,,,
,,,Ie,,,,
""")                                    # Lof Kallfülafken: entrance e at (13,26)
put(13,27,'=')
stamp(8,29,"""
 999999999
 9,,,,,,,9
 9,7777,,9
 9,7777,,9
 9,,,,,,,9
 999999999
""")                                    # the salmonera, fenced, south of the lof
for (cx,cy) in ((3,29),(3,32),(4,35)):rect(cx,cy,cx+1,cy+1,'6')
put(19,31,'I')
stamp(14,6,"""
iiiiiiiiiiii
i,,,,,,,,,,i
i,RRR,,RRR,i
i,RRR,,RRR,i
i,,,,RRR,,,i
i,,,,RRR,,,i
iiiiiieiiiii
iiiiii=iiiii
""")                                    # Lof Kurümawida: entrance e at (20,12), the werken stands at (20,13)
road([(18,13),(20,13)])
stamp(25,2,"""
9999999999
9777788809
9777,,,C,9
9,,,,,,,,9
9999d99999
,,,,=,,I,,
""")                                    # Forestal Pinorama's camp, fenced; the dogs (G8) guard the gap d at (29,6)
road([(29,7),(29,8)]);road([(29,8),(36,8)])
stamp(37,22,"""
,77,777
,77,777
=,,,,,,
I,777,,
,,777,,
""")                                    # Temuko, east of Ruta 5; the Wenteche messenger stands at (37,24)

# ---------------- gates (d) and what lies behind them
# G1 community permission: the Nagche werken (an npc at 20,13, in world.js)
# G2 Nawel moves a fallen koyam: trail west off the Nagche road to a clearing
stamp(11,19,"""
TTTTTTT
T,,,,,T
T,C,,,d
T,,,,,T
TTTTTTT
""")                                    # log d at (17,21), chest at (13,21)
# G3 Llankapan reads the carved stone; the brush over the old trail to a menoko pulls back
stamp(23,28,"""
TTTdTTT
T,,,,,T
T,~~,,T
T,~~,,T
T,C,,,T
TTTTTTT
""")                                    # brush d at (26,28) under the coastal road, chest at (25,32); the carved stone d at (27,26) by the road
put(27,26,'d')
# G6 the puma clears the retamo thicket over the path to a hidden cove south of the salmonera
stamp(9,37,"""
TTTTTTT
T,,,,,T
TC,,,,d
T,,,,,T
TTTTTTT
""")                                    # thicket d at (15,39), chest at (10,39)
# G8 the chiñe drives off the forestry's guard dogs at the camp gate (29,6): see the camp above
# G9 the salmonera's sludge on the beach path north of the lof (cleared when the coast is freed)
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
put(coast(14)+2,14,'C')
for y in range(2,10):                               # the north end of the beach meets the Nagche coast
    xc=coast(y)
    for x in range(xc+1,xc+3):
        if get(x,y)=='T':put(x,y,',')
# G10 the forestry's gate on the road east, fenced; behind it the pewen foothills
put(41,21,'d')
for y in range(2,46):
    if y!=21 and get(41,y) not in ('~',):put(41,y,'9' if 19<=y<=23 else ('i' if y<21 else 'T'))
# G4 Rayen heals the sick püdü lying on a trail into a pewen grove
stamp(42,14,"""
yyyyy
y,C,y
y,,,y
yy,yy
yydyy
""")
road([(44,19),(44,20)])
# G7 the ñamku and the cliff nest in the Andes, at the end of a short track
road([(43,22),(43,25)]);put(44,25,'d')
# G5 Ñüküfkülen stops the excavator on the track into the gravel pit by the Toltén
stamp(31,40,"""
TTdTT
T,,,T
T,C,T
TTTTT
""")
# ---------------- soften the hand-drawn pockets: a ragged fringe of trees around them (never next to a gate or a road)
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
rows=[''.join(r) for r in g]

# ---------------- walk check
WALKS=set('.,"=_PmgpSqkAb@aweCI')            # C and I are not walkable in the game; treat as goals here
def reach(start,open_gates):
    seen={start};q=deque([start])
    while q:
        x,y=q.popleft()
        for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
            X,Y=x+dx,y+dy
            if not(0<=X<W and 0<=Y<H) or (X,Y) in seen:continue
            c=rows[Y][X]
            if c in ('C','I'):seen.add((X,Y));continue
            if c in '.,"=_aWwe' or (c=='d' and (X,Y) in open_gates):seen.add((X,Y));q.append((X,Y))
    return seen
gates=[(x,y) for y in range(H) for x in range(W) if rows[y][x]=='d']
chests=[(x,y) for y in range(H) for x in range(W) if rows[y][x]=='C']
start=(13,27)
NPC={(20,13),(37,24),(44,21),(30,42)}
def reach2(open_gates):
    global rows
    saved=rows;rows=[''.join('#' if (x,y) in NPC else c for x,c in enumerate(r)) for y,r in enumerate(saved)]
    try:return reach(start,open_gates)
    finally:rows=saved
allg=set(gates);base=reach2(allg)
print('chests reachable with every gate shut:',[c for c in chests if c in reach2(set())])
for c in chests:
    if c not in base:print(' chest',c,'UNREACHABLE');continue
    need=[gt for gt in gates if c not in reach2(allg-{gt})]
    print(' chest',c,'needs gates',need)
for gt in gates:
    if not any((gt[0]+a,gt[1]+b) in reach2(allg) for a,b in((1,0),(-1,0),(0,1),(0,-1))):print(' gate',gt,'CANNOT BE REACHED')
for name,p in (('Lof Kurümawida entrance',(20,12)),('Temuko messenger',(37,24)),('Williche end',(30,42)),('pass',(47,21)),('salmonera sign',(19,31))):
    print(name,p,'reachable' if p in reach2(set()) or any((p[0]+a,p[1]+b) in base for a,b in((1,0),(-1,0),(0,1),(0,-1))) else 'NOT reachable')
open(os.path.join(ROOT,'src','worldrows.js'),'w',encoding='utf-8').write('/* Wallmapu, the world map: tools/wallmapu.py */\nMAPROWS.wallmapu='+json.dumps(rows,ensure_ascii=False)+';\n')
print('\n'.join(rows))
