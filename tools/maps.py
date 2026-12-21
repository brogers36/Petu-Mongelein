"""Map tile grids for Petu Mongeleiñ. Edit here, then run: python3 tools/maps.py
Writes src/maprows.js. Tiles:
 . sand   , grass   " bushes(walk)  = path   _ floor(interior)  % wall
 T tree   # rock    ~ water   R ruka block   F kütral (save)   C chest   I sign
 f wooden fence   V board   U pot   Z loom   Y paliwe
 6 salmon cage (in water)   9 metal fence   7 shed / container
"""
import json, os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','maprows.js')
M={}
class C:
    def __init__(s,w,h,fill=',',border='T'):
        s.w,s.h=w,h;s.g=[[fill]*w for _ in range(h)]
        for x in range(w):s.g[0][x]=s.g[h-1][x]=border
        for y in range(h):s.g[y][0]=s.g[y][w-1]=border
    def p(s,x,y,c):s.g[y][x]=c
    def r(s,x,y,w,h,c):
        for yy in range(y,y+h):
            for xx in range(x,x+w):s.g[yy][xx]=c
    def rows(s):return[''.join(r) for r in s.g]

# --- ruka: Kallfüray's ruka (interior) ---
c=C(14,9,'_','%')
c.r(6,8,2,1,'_')
c.p(7,3,'F');c.p(3,2,'Z');c.p(4,5,'U');c.p(11,2,'C')
M['ruka']=c.rows()

# --- lof: the Lafkenche community above the bay ---
c=C(34,16)
c.r(1,1,32,2,'~')                # the sea along the top
c.r(1,3,32,1,'.')                # beach
c.r(2,5,3,2,'R')                 # Kallfüray's ruka (door 3,6)
c.r(8,5,3,2,'R');c.r(24,5,3,2,'R');c.r(28,10,3,2,'R');c.r(3,11,3,2,'R')
c.r(1,8,33,1,'=')                # the road through the lof
c.r(16,4,1,4,'=')
c.r(12,11,10,3,'Y')              # paliwe
c.p(18,6,'F');c.p(14,6,'V');c.p(21,5,'U');c.p(6,9,'I')
c.r(30,2,3,1,'#')
for (x,y) in [(9,13),(25,13),(31,6),(1,13)]:c.p(x,y,'T')
c.p(33,8,'=')
M['lof']=c.rows()

# --- rupu: the coast road, fenced off by the salmonera ---
c=C(34,14)
c.r(1,1,32,2,'~');c.r(1,3,32,1,'.')
c.p(0,7,'=');c.r(0,7,34,1,'=');c.p(33,7,'=')
for x in range(3,31,4):
    if x not in (15,):c.p(x,4,'9')
c.r(3,4,28,1,'9');c.p(11,4,','); c.p(23,4,',')   # gaps to the beach
c.r(4,10,3,2,'"');c.r(18,10,4,2,'"');c.r(26,9,2,3,'#')
for (x,y) in [(25,1),(29,1),(25,3),(29,3)]:c.p(x,y,'#')
c.p(9,6,'I');c.p(2,11,'F');c.p(29,10,'C');c.p(13,11,'C')
c.r(20,5,2,2,'7')
for (x,y) in [(8,12),(15,12),(24,12),(31,11),(1,9)]:c.p(x,y,'T')
M['rupu']=c.rows()

# --- lafken: the bay with the salmon cages ---
c=C(34,14,'.')
c.r(1,1,32,6,'~')
for (x,y) in [(5,2),(9,4),(14,2),(19,4),(24,2),(28,4)]:c.r(x,y,2,2,'6')
c.r(0,9,34,1,'=');c.p(0,9,'=');c.p(33,9,'=')
c.r(2,11,3,1,'#');c.r(22,11,4,1,'"');c.p(16,11,'F');c.p(30,11,'C');c.p(8,8,'I')
c.r(12,7,1,2,'f');c.r(13,7,4,1,'f')
# stone-and-plate nook: push the two stones onto the plates and the gate at (26,10) opens onto a hidden cove with a chest
c.r(23,10,9,3,'#');c.r(24,11,7,1,'.');c.p(26,10,'G');c.r(27,11,4,1,'.');c.p(30,11,'C')
c.p(18,11,'B');c.p(20,12,'B');c.p(19,10,'O');c.p(21,10,'O')
for x in range(1,33):c.g[13][x]='T'
M['lafken']=c.rows()

# --- salmonera: the fenced compound ---
c=C(30,13,'=','9')
c.r(1,1,28,11,',')
c.r(1,6,28,1,'=')
c.r(3,2,5,3,'7');c.r(10,2,4,3,'7');c.r(20,8,6,3,'7');c.r(4,8,5,3,'7')
c.r(16,2,10,3,'_')                # the concrete yard in front of the office
c.r(26,2,3,4,'7')                 # the office
c.p(0,6,'=')
c.p(14,9,'C');c.p(2,10,'F')
M['salmonera']=c.rows()

# reachability check
OPEN=set('.,"=_FCIYQq')
def bfs(rows,start):
    H=len(rows);W=len(rows[0]);seen={start};st=[start]
    while st:
        x,y=st.pop()
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
            X,Y=x+dx,y+dy
            if 0<=X<W and 0<=Y<H and (X,Y) not in seen and rows[Y][X] in set('.,"=_Y'):seen.add((X,Y));st.append((X,Y))
    return seen
STARTS={'ruka':(6,7),'lof':(3,7),'rupu':(1,7),'lafken':(1,9),'salmonera':(1,6)}
for k,st in STARTS.items():
    rows=M[k];R=bfs(rows,st)
    need=[(x,y) for y in range(len(rows)) for x in range(len(rows[0])) if rows[y][x] in 'FCI']
    bad=[p for p in need if not any((p[0]+dx,p[1]+dy) in R for dx,dy in((1,0),(-1,0),(0,1),(0,-1)))]
    print(k,len(rows[0]),'x',len(rows),'reach',len(R),'UNREACHABLE '+str(bad) if bad else 'ok')
open(OUT,'w',encoding='utf-8').write('const MAPROWS='+json.dumps(M,ensure_ascii=False)+';\n')

# ============================ CHAPTER 2 · NAGCHE (the forestal) ============================
# extra tiles: j stump   8 log pile   h burnt tree   a ash ground (walkable)   w dry stream bed (walkable)
M2={}
# --- nlof: the Nagche community, hemmed in by pine rows
c=C(34,16)
c.r(1,1,32,3,'T')                 # the plantation pressing in from the north
c.r(1,8,33,1,'=');c.p(33,8,'=')   # the road east out of the lof
c.p(0,8,'=')
c.r(3,5,3,2,'R');c.r(9,5,3,2,'R');c.r(26,5,3,2,'R')           # rukas
c.r(14,4,5,3,'R')                                                 # the school (bigger)
c.r(4,11,3,2,'R');c.r(28,11,3,2,'R')
c.p(20,6,'F');c.p(23,6,'V');c.p(7,9,'I');c.p(12,11,'U')
c.p(19,7,'I')                     # the poster by the school door (the forest saying)
c.r(16,11,6,1,'w');c.r(16,12,1,2,'w');c.r(21,10,1,1,'w')          # the dry stream bed
c.r(9,13,3,1,'"');c.r(24,13,2,1,'"')
for (x,y) in [(1,13),(32,13),(13,14),(22,14),(31,5)]:c.p(x,y,'T')
M2['nlof']=c.rows()
# --- pinal: the plantation, rows of pine with narrow corridors
c=C(36,18)
for y in range(1,17):
    for x in range(1,35):
        c.p(x,y,'T' if (y%3!=2 and x not in (9,18,27)) else ',')
c.r(1,8,34,1,',');c.p(0,8,'=');c.p(35,8,',');c.p(35,8,'=')      # the main corridor across
c.r(1,8,34,1,'=')
for x in (9,18,27):
    for y in range(1,17):c.p(x,y,',')
c.p(5,2,'I');c.p(31,2,'C');c.p(4,14,'C');c.p(23,14,'F')
c.r(12,11,3,1,'j');c.r(21,5,2,1,'8');c.r(30,11,3,1,'j')
c.r(19,13,8,4,',');c.p(21,14,'B');c.p(24,15,'B');c.p(20,16,'O');c.p(25,16,'O');c.r(19,13,8,1,'T');c.p(22,13,'G');c.p(22,12,'C')
c.p(35,8,'=')
M2['pinal']=c.rows()
# --- mawida: what is left of the native forest, burned
c=C(34,16,'a','h')
c.r(1,1,32,14,'a')
for (x,y) in [(3,3),(6,2),(12,4),(20,3),(27,2),(30,5),(5,9),(14,12),(24,10),(31,12),(9,6),(17,8),(22,13)]:c.p(x,y,'h')
for (x,y) in [(2,12),(10,13),(28,13),(32,8)]:c.p(x,y,'T')         # a few living trees
c.r(1,7,33,1,'w');c.p(0,7,'w');c.p(33,7,'w')                       # the dry stream across the forest
c.r(13,6,8,1,'a')
c.r(16,2,2,1,'8');c.p(8,10,'j');c.p(26,6,'j');c.p(19,11,'j')
for (x,y) in [(21,3),(25,3),(21,5),(25,5)]:c.p(x,y,'h')
c.p(23,4,'a')
c.p(4,5,'C');c.p(29,10,'C');c.p(16,13,'F');c.p(11,9,'I')
M2['mawida']=c.rows()
# --- forestal: the company camp, logs and machines behind a fence
c=C(32,13,'=','9')
c.r(1,1,30,11,',')
c.r(1,6,30,1,'=')
c.r(3,2,6,2,'8');c.r(11,2,5,2,'8');c.r(3,9,7,2,'8');c.r(13,9,4,2,'8')     # log piles
c.r(19,2,8,3,'_');c.r(27,2,4,4,'7')                                        # yard and office
c.r(22,9,5,2,'7')
c.p(0,6,'=');c.p(18,10,'C');c.p(2,5,'F')
M2['forestal']=c.rows()
OPEN2=set('.,"=_Yaw')
def bfs2(rows,start):
    H=len(rows);W=len(rows[0]);seen={start};st=[start]
    while st:
        x,y=st.pop()
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
            X,Y=x+dx,y+dy
            if 0<=X<W and 0<=Y<H and (X,Y) not in seen and rows[Y][X] in OPEN2:seen.add((X,Y));st.append((X,Y))
    return seen
for k,st in {'nlof':(1,8),'pinal':(1,8),'mawida':(1,7),'forestal':(1,6)}.items():
    rows=M2[k];Rr=bfs2(rows,st)
    need=[(x,y) for y in range(len(rows)) for x in range(len(rows[0])) if rows[y][x] in 'FCI']
    bad=[p for p in need if not any((p[0]+dx,p[1]+dy) in Rr for dx,dy in((1,0),(-1,0),(0,1),(0,-1)))]
    print(k,len(rows[0]),'x',len(rows),'reach',len(Rr),'UNREACHABLE '+str(bad) if bad else 'ok')
M.update(M2)
open(OUT,'w',encoding='utf-8').write('const MAPROWS='+json.dumps(M,ensure_ascii=False)+';\n')
