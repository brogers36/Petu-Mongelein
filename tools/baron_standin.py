"""El Barón del Humo, a drawn stand-in until the Gemini sheet arrives (Dec 2026).  Writes art/foes/baron.png in the usual
2 x 2 layout (idle A, idle B, attack, hurt; facing right; magenta key).  Once a Gemini sheet replaces that file, do not run this."""
import os,math
import numpy as np,cairocffi as cairo
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));N=352
INK=(.08,.06,.08)
def H(h):return tuple(int(h[i:i+2],16)/255 for i in (1,3,5))
def frame(kind):
    s=cairo.ImageSurface(cairo.FORMAT_RGB24,N,N);c=cairo.Context(s);c.set_source_rgb(1,0,1);c.paint();c.translate(N*.07,N*.145);c.scale(.85,.85);c.set_line_join(cairo.LINE_JOIN_ROUND);c.set_line_cap(cairo.LINE_CAP_ROUND)
    def fs(col,w=5):
        c.set_source_rgb(*H(col));c.fill_preserve();c.set_source_rgb(*INK);c.set_line_width(w);c.stroke()
    def poly(p,col,w=5):
        c.move_to(*p[0]);[c.line_to(*q) for q in p[1:]];c.close_path();fs(col,w)
    def el(x,y,rx,ry,col,w=5,a=0):
        c.save();c.translate(x,y);c.rotate(a);c.scale(rx,ry);c.arc(0,0,1,0,2*math.pi);c.restore();fs(col,w) if w else (c.set_source_rgb(*H(col)),c.fill())
    def line(p,col,w):
        c.move_to(*p[0]);[c.line_to(*q) for q in p[1:]];c.set_source_rgb(*INK);c.set_line_width(w+8);c.stroke_preserve();c.set_source_rgb(*H(col));c.set_line_width(w);c.stroke()
    def smoke(x,y,r,n,dx,dy):
        for i in range(n):
            q=r*(1+.28*i);el(x+dx*i,y+dy*i,q,q*.86,['#5a5660','#6e6a74','#86828c'][min(2,i)],4);el(x+dx*i-q*.25,y+dy*i-q*.28,q*.45,q*.33,['#74707a','#8a8690','#a29eaa'][min(2,i)],0)
    b={'a':0,'b':4,'atk':6,'hurt':-4}[kind];tilt={'a':0,'b':0,'atk':.10,'hurt':-.13}[kind]
    # legs: three pistons with clawed iron feet
    for x,k in ((108,-1),(176,0),(240,1)):
        line([(x,250),(x+k*10,292),(x+k*16,322)],'#8a8f98',15);el(x+k*16,300,9,9,'#c8a040',4);poly([(x+k*16-24,340),(x+k*16-17,320),(x+k*16+19,320),(x+k*16+30,340)],'#4a4e58')
    c.save();c.translate(174,250);c.rotate(tilt);c.translate(-174,-250+b)
    # back exhaust pipes, with smoke
    line([(82,214),(56,196),(56,136)],'#7a5a3a',20);poly([(40,140),(44,120),(70,120),(74,140)],'#9a7448',4);smoke(56,104,13 if kind!='atk' else 18,2,-12,-24)
    # the boiler: a fat iron pot with rivets, a glowing furnace door, a gauge
    c.save();c.translate(172,220);c.scale(1.12,.78);c.arc(0,0,86,0,2*math.pi);c.restore();fs('#5b616e',6)
    c.save();c.translate(172,220);c.scale(1.12,.78);c.arc(0,0,83,0,2*math.pi);c.restore();c.clip()
    el(140,186,60,34,'#7c8492',0);el(196,276,96,30,'#3e434e',0);c.reset_clip()
    poly([(80,196),(82,180),(264,180),(268,196)],'#b08a34',4)
    for i in range(7):el(94+i*27,188,4,4,'#e8c868',2)
    el(206,234,35,31,'#2a2026',5);el(206,236,25,22,'#f07a1c' if kind!='atk' else '#ffd24a',0);el(206,242,15,13,'#ffd24a' if kind!='atk' else '#fff4c0',0)
    for x in (192,206,220):c.move_to(x,212);c.line_to(x,258);c.set_source_rgb(*INK);c.set_line_width(5);c.stroke()
    el(128,236,19,19,'#f2ead0',5);c.move_to(128,236);a={'a':-.9,'b':-.5,'atk':.7,'hurt':2.2}[kind];c.line_to(128+13*math.cos(a),236+13*math.sin(a));c.set_source_rgb(.8,.1,.1);c.set_line_width(4);c.stroke()
    # the Barón himself, sticking out of the top
    poly([(116,184),(124,138),(148,124),(204,124),(226,140),(232,184)],'#4a2f5e')                       # plum tailcoat
    poly([(160,126),(178,176),(198,126)],'#f4efe2',4);poly([(170,136),(154,127),(154,147),(172,141),(190,148),(190,128)],'#c83838',4)
    head=(182,88)
    # arms
    if kind=='atk':line([(222,146),(262,132),(292,108)],'#4a2f5e',20);el(300,102,13,12,'#f2ead0');line([(126,148),(98,166),(112,186)],'#4a2f5e',19);el(114,186,11,11,'#f2ead0')
    elif kind=='hurt':line([(222,146),(256,116),(250,82)],'#4a2f5e',19);el(249,72,13,12,'#f2ead0');line([(126,148),(92,118),(98,84)],'#4a2f5e',19);el(99,74,13,12,'#f2ead0')
    else:line([(222,148),(250,164),(238,184)],'#4a2f5e',19);el(236,186,12,11,'#f2ead0');line([(126,148),(102,166),(118,186)],'#4a2f5e',19);el(120,186,12,11,'#f2ead0')
    x,y=head;el(x,y,37,38,'#e0b494');el(x-33,y+4,9,12,'#d49c7c',4)
    for q in (-20,-4,12):el(x+q-4,y+27,5,3,'#8a7468',0)                                                     # soot on his chin
    el(x+29,y+6,19,13,'#d8886c')                                                                          # a big red nose
    el(x+2,y-7,9,10 if kind!='hurt' else 12,'#ffffff',4);el(x+5,y-6 if kind!='hurt' else y-9,3.6,4,'#1a1418',0)
    el(x+23,y-9,10,11,'#ffffff',4);el(x+26,y-8 if kind!='hurt' else y-12,3.6,4,'#1a1418',0);el(x+23,y-9,15,15,'#ffffff',0) if 0 else None
    c.arc(x+23,y-9,15,0,2*math.pi);c.set_source_rgb(*H('#e8c868'));c.set_line_width(4);c.stroke();c.move_to(x+34,y+2);c.line_to(x+38,y+30);c.set_line_width(3);c.stroke()   # monocle
    up=-4 if kind!='hurt' else 6
    c.move_to(x-12,y-21-up*.3);c.line_to(x+10,y-22+up*-1);c.set_source_rgb(*H('#8c8890'));c.set_line_width(7);c.stroke()
    if kind=='atk':el(x+17,y+27,13,10,'#5a1c1c',4)
    elif kind=='hurt':el(x+14,y+28,11,8,'#5a1c1c',4)
    # handlebar moustache
    for sgn in (-1,1):
        c.move_to(x+18,y+15);c.curve_to(x+18+sgn*16,y+12,x+18+sgn*32,y+26,x+18+sgn*(40),y+(6 if kind!='hurt' else 26));c.curve_to(x+18+sgn*36,y+30,x+18+sgn*14,y+32,x+18,y+20);c.close_path();fs('#a8a4ac',4)
    # the hat: a brick chimney with a brim
    c.save();c.translate(x-2,y-30);c.rotate(-.08 if kind!='hurt' else .22);el(0,0,47,10,'#2e2a34')
    if kind!='hurt' or 1:
        poly([(-29,-2),(-24,-46),(24,-46),(29,-2)],'#9c4a34')
        for r in range(4):
            yy=-10-r*10;c.move_to(-27+r,yy);c.line_to(27-r,yy);c.set_source_rgb(*H('#5e2a20'));c.set_line_width(3);c.stroke()
            for q in range(-1,2):c.move_to(q*16+(8 if r%2 else 0),yy);c.line_to(q*16+(8 if r%2 else 0),yy-9);c.stroke()
        el(0,-47,30,8,'#6e3426');el(0,-48,21,4.5,'#1c1418',0);poly([(-29,-2),(-28,-11),(28,-11),(29,-2)],'#e8c868',4)
    c.restore()
    if kind!='hurt':smoke(x-1,y-90+(0 if kind=='a' else -3) if kind!='atk' else y-88,9 if kind!='atk' else 13,1 if kind!='atk' else 2,16,-3)
    else:el(x+16,y-84,6,6,'#86828c',3)
    if kind=='atk':smoke(300,196,15,2,24,-6)
    c.restore()
    a=np.frombuffer(bytes(s.get_data()),np.uint8).reshape(N,-1,4)[:,:N][...,2::-1]
    im=Image.fromarray(a.copy());k=176;q=np.asarray(im.resize((k,k),Image.BOX)).astype(int)                      # pixel look, with a hard key
    mg=(np.minimum(q[...,0],q[...,2])-q[...,1]>90);q[mg]=(255,0,255);q[~mg]=(q[~mg]//10)*10+4
    return Image.fromarray(q.clip(0,255).astype(np.uint8)).resize((N,N),Image.NEAREST)
g=Image.new('RGB',(2*N,2*N))
for i,k in enumerate(('a','b','atk','hurt')):g.paste(frame(k),(i%2*N,i//2*N))
g.save(os.path.join(ROOT,'art','held','ch456_flat_v1','baron.png'))
