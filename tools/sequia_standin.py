"""Doña Sequía and the pipe snake (tubo filu), drawn stand-ins until Gemini sheets arrive (Dec 2026).  Same 2 x 2 layout as
tools/baron_standin.py (idle A, idle B, attack, hurt; facing right; magenta key).  Brandon's finished sheets replaced them on 23 Dec 2026, so this writes to art/held/ch45_standins only."""
import os,math
import numpy as np,cairocffi as cairo
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));N=352
INK=(.08,.06,.08);H=lambda h:tuple(int(h[i:i+2],16)/255 for i in (1,3,5))
class Pen:
    def __init__(s):
        s.s=cairo.ImageSurface(cairo.FORMAT_RGB24,N,N);c=s.c=cairo.Context(s.s);c.set_source_rgb(1,0,1);c.paint();c.set_line_join(cairo.LINE_JOIN_ROUND);c.set_line_cap(cairo.LINE_CAP_ROUND)
    def fs(s,col,w=5):
        s.c.set_source_rgb(*H(col))
        if w:s.c.fill_preserve();s.c.set_source_rgb(*INK);s.c.set_line_width(w);s.c.stroke()
        else:s.c.fill()
    def poly(s,p,col,w=5):
        s.c.move_to(*p[0]);[s.c.line_to(*q) for q in p[1:]];s.c.close_path();s.fs(col,w)
    def el(s,x,y,rx,ry,col,w=5,a=0):
        c=s.c;c.save();c.translate(x,y);c.rotate(a);c.scale(rx,ry);c.arc(0,0,1,0,2*math.pi);c.restore();s.fs(col,w)
    def line(s,p,col,w,o=8):
        c=s.c;c.move_to(*p[0])
        if len(p)==4 and o==9:c.curve_to(*p[1],*p[2],*p[3])
        else:[c.line_to(*q) for q in p[1:]]
        if o:c.set_source_rgb(*INK);c.set_line_width(w+8);c.stroke_preserve()
        c.set_source_rgb(*H(col));c.set_line_width(w);c.stroke()
    def done(s):
        a=np.frombuffer(bytes(s.s.get_data()),np.uint8).reshape(N,-1,4)[:,:N][...,2::-1]
        q=np.asarray(Image.fromarray(a.copy()).resize((176,176),Image.BOX)).astype(int);mg=(np.minimum(q[...,0],q[...,2])-q[...,1]>90);q[mg]=(255,0,255);q[~mg]=(q[~mg]//10)*10+4
        return Image.fromarray(q.clip(0,255).astype(np.uint8)).resize((N,N),Image.NEAREST)
def drop(p,x,y,r,col='#58b8f0'):
    c=p.c;c.move_to(x,y-r*1.7);c.curve_to(x+r*.4,y-r*.8,x+r,y-r*.2,x+r,y+r*.2);c.arc(x,y+r*.2,r,0,math.pi);c.curve_to(x-r,y-r*.2,x-r*.4,y-r*.8,x,y-r*1.7);c.close_path();p.fs(col,4);p.el(x-r*.3,y,r*.25,r*.35,'#e0f6ff',0)
def sequia(kind):
    p=Pen();c=p.c;c.translate(16,38);c.scale(.88,.88);b={'a':0,'b':4,'atk':2,'hurt':0}[kind];t={'a':0,'b':0,'atk':.09,'hurt':-.14}[kind]
    # golden rubber boots
    for x in (146,196):
        p.line([(x,262),(x,306)],'#e8c8a0',13);p.poly([(x-15,290),(x+15,290),(x+16,322),(x+34,328),(x+34,340),(x-15,340)],'#f0b820');p.poly([(x-15,290),(x+15,290),(x+15,298),(x-15,298)],'#fff0a0',3)
    c.save();c.translate(170,280);c.rotate(t);c.translate(-170,-280+b)
    # the water tank on her back, half full, with a gauge
    p.poly([(66,142),(118,132),(122,240),(70,246)],'#b8e4f4');c.move_to(69,186);c.line_to(120,180);c.line_to(121,238);c.line_to(71,243);c.close_path();p.fs('#3898d8',0)
    p.poly([(62,132),(118,122),(120,142),(66,150)],'#c8a040',4);p.poly([(68,236),(122,230),(123,246),(70,252)],'#c8a040',4);p.el(84,206,6,8,'#a8e0ff',0);p.el(104,218,5,6,'#a8e0ff',0)
    # the dress: dry cracked earth, buttoned to the neck
    p.poly([(140,140),(202,140),(214,200),(236,284),(104,284),(128,200)],'#c89058',6)
    for q in ([(134,214),(156,226),(150,250),(170,262)],[(156,226),(184,214),(206,226)],[(184,214),(178,190),(196,172)],[(150,250),(124,262)],[(170,262),(204,250),(222,266)],[(204,250),(206,226)],[(178,190),(152,184),(140,196)],[(170,262),(166,282)]):p.line(q,'#7a4c2a',4,0)
    p.poly([(124,276),(216,276),(238,292),(100,292)],'#8a5a34',4)
    p.line([(146,146),(208,206)],'#e8dcc0',12);[p.el(154+i*17,154+i*16,6,8,'#58b8f0',3) for i in range(4)]         # a bandolier of little bottles
    p.poly([(130,204),(212,204),(214,218),(127,218)],'#5a3a20',4);p.poly([(162,200),(182,200),(182,222),(162,222)],'#f0c840',4)
    # arms: one holds the hose nozzle like a sceptre, the other a tiny glass
    SK='#e8c8a0'
    def nozzle(x,y,a):
        c.save();c.translate(x,y);c.rotate(a);p.poly([(-12,-9),(26,-9),(34,-15),(46,-15),(46,15),(34,15),(26,9),(-12,9)],'#e0a828',5);p.el(8,-14,14,5,'#d84030',4);c.restore()
    if kind=='atk':
        p.line([(118,238),(150,330),(230,250),(240,158)],'#3a8a58',9,9);p.line([(200,150),(236,164),(258,146)],SK,13);nozzle(262,140,-.12)
        c.move_to(306,122);c.curve_to(326,112,338,116,350,104);c.line_to(350,176);c.curve_to(336,160,322,160,306,146);c.close_path();p.fs('#58b8f0',4);p.line([(312,134),(344,136)],'#e0f6ff',5,0);drop(p,322,196,8);drop(p,336,84,7)
        p.line([(144,150),(116,132),(110,98)],SK,12);p.el(108,90,10,10,SK,4)
    elif kind=='hurt':
        p.line([(118,238),(140,320),(236,300),(262,236)],'#3a8a58',9,9);p.line([(200,150),(240,130),(248,96)],SK,13);p.el(249,88,11,11,SK,4);nozzle(262,232,1.2);p.line([(144,150),(108,124),(112,88)],SK,12);p.el(112,82,11,11,SK,4);drop(p,290,276,9);drop(p,86,92,8)
    else:
        p.line([(118,238),(150,320),(240,300),(248,190)],'#3a8a58',9,9);p.line([(200,150),(232,182),(250,176)],SK,13);nozzle(248,172,-1.1);p.line([(144,150),(118,176),(140,196)],SK,12)
        p.poly([(128,172),(152,172),(149,204),(131,204)],'#d8f2ff',4);c.rectangle(133,190,15,11);p.fs('#3898d8',0)
    # neck, long face, huge sunglasses, a tiny smile
    p.line([(172,142),(174,118)],SK,16);x,y=178,88
    p.el(x-6,y+4,40,30,'#5a3018',5);p.el(x,y,31,38,SK,5);p.el(x-24,y+16,6,8,'#f0c840',3)
    p.el(x+26,y+10,14,8,'#d8a880',4)
    c.save();c.translate(x+10,y-4);c.rotate(.18 if kind=='hurt' else 0);p.el(-12,0,14,13,'#3a2a5a',4);p.el(16,0,14,13,'#3a2a5a',4);p.line([(-18,-5),(-11,-8)],'#b8a8f0',4,0);p.line([(10,-5),(17,-8)],'#b8a8f0',4,0);c.restore()
    if kind=='atk':p.el(x+12,y+24,12,8,'#6a1c24',4)
    elif kind=='hurt':p.el(x+12,y+25,8,9,'#6a1c24',4)
    else:c.move_to(x+4,y+22);c.curve_to(x+10,y+30,x+20,y+28,x+24,y+20);c.set_source_rgb(*H('#b82838'));c.set_line_width(6);c.stroke()
    # the hat: a sun hat as wide as a parasol with a golden tap on top
    c.save();c.translate(x-2,y-30);c.rotate({'hurt':.24,'atk':-.1}.get(kind,-.05));p.el(0,0,86,17,'#f0dca0',6);p.el(0,-3,70,10,'#fff0c0',0);p.poly([(-38,-4),(-30,-34),(28,-34),(38,-4)],'#f0dca0',6);p.poly([(-38,-6),(-36,-16),(35,-16),(38,-6)],'#3898d8',4)
    p.line([(-2,-36),(-2,-48),(18,-48),(18,-40)],'#f0b820',8);p.line([(-12,-56),(8,-56)],'#d84030',6);c.restore()
    if kind in 'ab':drop(p,x+20+{'a':0,'b':3}[kind],y-52+{'a':0,'b':8}[kind],5)
    c.restore();return p.done()
def tubo(kind):
    p=Pen();c=p.c;c.translate(0,20);c.scale(.94,.94);b={'a':0,'b':6,'atk':0,'hurt':0}[kind]
    def pipe(pts,w=40):
        for i,col in ((w+10,None),(w,'#8a98a8'),(w*.5,'#b4c0cc')):
            c.move_to(*pts[0]);[c.line_to(*q) for q in pts[1:]];c.set_source_rgb(*(H(col) if col else INK));c.set_line_width(i);c.stroke()
        for q in pts[1:-1]:p.el(q[0],q[1],w*.66,w*.66,'#c8804a',5);p.el(q[0]-w*.2,q[1]-w*.2,w*.24,w*.2,'#f0b888',0);[p.el(q[0]+w*.42*math.cos(a),q[1]+w*.42*math.sin(a),3,3,'#5a3018',0) for a in (.8,2.4,3.9,5.5)]
    hd={'a':(250,140),'b':(250,146),'atk':(286,196),'hurt':(212,104)}[kind];nk={'a':(196,176),'b':(196,182),'atk':(214,196),'hurt':(176,176)}[kind]
    pipe([(40,312-b),(70,262),(70,312)][1:]+[(150,312),(150,248+b),(196,248+b) if kind!='atk' else (206,262),nk,(hd[0]-16,nk[1]-20 if kind!='atk' else nk[1])],38)
    c.save();c.translate(*hd);c.rotate({'a':.05,'b':.1,'atk':.0,'hurt':-.6}[kind])
    p.poly([(-34,-34),(8,-34),(46,-14 if kind!='atk' else -34),(46,-2 if kind!='atk' else -14),(-34,2)],'#e0a828',6);p.poly([(-34,2),(40,6 if kind!='atk' else 18),(30,28 if kind!='atk' else 40),(-34,30)],'#c08820',6)
    p.el(-6,-40,24,9,'#d84030',5);p.line([(-6,-40),(-6,-28)],'#a02c20',8,0);p.el(6,-18,9,9,'#ffffff',4);p.el(9,-17 if kind!='hurt' else -21,4,5,'#1a1418',0)
    if kind=='atk':
        c.move_to(44,-8);c.curve_to(56,-20,60,-14,64,-26);c.line_to(64,36);c.curve_to(58,22,52,24,40,18);c.close_path();p.fs('#58b8f0',4)
    c.restore()
    if kind!='atk':drop(p,hd[0]+44,hd[1]+44+b*2,8)
    if kind=='hurt':drop(p,90,220,9);drop(p,270,190,10)
    return p.done()
if __name__=='__main__':
    for name,fn in (('sequia',sequia),('tubo',tubo)):
        g=Image.new('RGB',(2*N,2*N))
        for i,k in enumerate(('a','b','atk','hurt')):g.paste(fn(k),(i%2*N,i//2*N))
        g.save(os.path.join(ROOT,'art','held','ch45_standins',name+'.png'))
