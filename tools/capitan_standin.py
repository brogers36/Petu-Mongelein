"""Capitán Plástico and the plastic-bag jellyfish (bolsa), drawn stand-ins until Gemini sheets arrive (Dec 2026).  Same layout and pen as
tools/sequia_standin.py.  Brandon's finished sheets replaced them on 23 Dec 2026, so this writes to art/held/ch45_standins only."""
import os,math,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sequia_standin import Pen,H,INK,N,ROOT,drop
from PIL import Image
def bottle(p,x,y,s,a,col='#a8e0e8',cap='#e04838',o=4):
    c=p.c;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)
    p.poly([(-8,-14),(-4,-20),(4,-20),(8,-14),(9,18),(-9,18)],col,o);p.poly([(-5,-27),(5,-27),(5,-19),(-5,-19)],cap,o);p.poly([(-9,-4),(9,-4),(9,7),(-9,7)],'#ffffff',2);p.line([(-5,-12),(-5,-7)],'#eefcff',3,0);c.restore()
def capitan(kind):
    p=Pen();c=p.c;c.translate(20,36);c.scale(.88,.88);b={'a':0,'b':4,'atk':2,'hurt':0}[kind];t={'a':0,'b':0,'atk':.08,'hurt':-.13}[kind];SK='#e0a880'
    for x,f in ((140,-1),(206,1)):                                                              # short legs in swim fins
        p.line([(x,262),(x,304)],SK,20);p.poly([(x-14,300),(x+14,300),(x+48,334),(x+40,342),(x-12,342),(x-20,334)],'#38b070');[p.line([(x-2+i*12,312),(x+8+i*13,332)],'#1f7a48',3,0) for i in range(3)]
    c.save();c.translate(172,280);c.rotate(t);c.translate(-172,-280+b)
    for i,(x,y,a) in enumerate(((84,150,-.5),(70,196,-.9),(92,232,-1.2))):bottle(p,x,y,1.25,a,['#a8e0e8','#b8e8b0','#e8d8a0'][i],['#e04838','#3870c0','#e8a020'][i])      # a cape of bottles
    c.save();c.translate(174,206);c.scale(1,.98);c.arc(0,0,78,0,2*math.pi);c.restore();p.fs('#2c5aa0',6)   # round navy coat
    c.save();c.translate(174,206);c.scale(1,.98);c.arc(0,0,75,0,2*math.pi);c.restore();c.clip();p.el(140,170,56,40,'#4478c0',0);p.el(200,270,90,34,'#1c3c74',0);c.reset_clip()
    for y in (176,204,232):
        for x in (166,200):p.el(x+8,y,7,7,'#f0c840',3)
    p.poly([(150,134),(188,150),(226,134),(214,160),(188,154),(160,160)],'#f4f0e4',4)
    # a float ring round his belly, orange and white
    c.save();c.translate(174,246);c.scale(1,.36);c.arc(0,0,92,0,2*math.pi);c.restore();c.set_source_rgb(*INK);c.set_line_width(38);c.stroke()
    for i in range(12):
        c.save();c.translate(174,246);c.scale(1,.36);c.new_sub_path();c.arc(0,0,92,i*math.pi/6,(i+1)*math.pi/6+.02);c.restore();c.set_source_rgb(*H('#f07828' if i%2 else '#fff4e0'));c.set_line_width(28);c.set_line_cap(0);c.stroke();c.set_line_cap(1)
    def arm(pts):p.line(pts,'#2c5aa0',22);p.line([(pts[-1][0]-3,pts[-1][1]),(pts[-1][0]+3,pts[-1][1])],'#f0c840',14,6)
    def spy(x,y,a):
        c.save();c.translate(x,y);c.rotate(a);p.poly([(-10,-7),(20,-9),(20,9),(-10,7)],'#e8d8a0');p.poly([(20,-12),(46,-15),(46,15),(20,12)],'#a8e0e8');p.el(47,0,5,15,'#e8fcff',4);c.restore()   # a spyglass made of a bottle
    if kind=='atk':
        arm([(236,176),(270,164),(292,150)]);p.el(300,146,13,13,SK);
        for i,(x,y,a) in enumerate(((318,98,.5),(334,140,1.4),(312,186,2.2))):bottle(p,x,y,1.0,a,['#a8e0e8','#e8d8a0','#b8e8b0'][i],['#e04838','#3870c0','#e8a020'][i])
        arm([(112,176),(84,148),(92,112)]);p.el(93,102,13,13,SK)
    elif kind=='hurt':arm([(236,176),(270,146),(262,104)]);p.el(261,94,13,13,SK);arm([(112,176),(76,146),(84,104)]);p.el(84,94,13,13,SK);spy(292,196,1.1);bottle(p,48,98,.9,.6)
    else:arm([(236,178),(266,196),(250,218)]);p.el(248,220,13,13,SK);spy(262,214,-1.0);arm([(112,178),(92,206),(116,222)]);p.el(120,223,12,12,SK)
    x,y=184,92
    p.el(x,y,42,38,SK,5);p.el(x-36,y+4,9,11,'#c88e68',4)
    # a beard of tangled net and kelp-green rope
    c.move_to(x-32,y+8);c.curve_to(x-36,y+58,x-8,y+72,x+8,y+68);c.curve_to(x+40,y+66,x+44,y+34,x+36,y+10);c.curve_to(x+18,y+26,x-12,y+26,x-32,y+8);c.close_path();p.fs('#3c9a80',5)
    for q in range(5):p.line([(x-24+q*13,y+22),(x-16+q*10,y+56)],'#1e6a58',3,0)
    for q in range(3):p.line([(x-28+q*3,y+28+q*12),(x+38-q*7,y+28+q*12)],'#8ad8c0',2.5,0)
    p.el(x+34,y+4,17,12,'#d07858')
    p.el(x+6,y-10,10,11 if kind!='hurt' else 13,'#ffffff',4);p.el(x+9,y-9 if kind!='hurt' else y-13,3.6,4.4,'#1a1418',0);p.poly([(x+20,y-20),(x+42,y-16),(x+38,y+0),(x+22,y-2)],'#e04838',4);p.line([(x-34,y-20),(x+22,y-13)],'#1a1418',4,0)      # eye patch: a bottle cap
    if kind=='atk':p.el(x+16,y+27,14,10,'#5a1c1c',4)
    elif kind=='hurt':p.el(x+14,y+28,9,9,'#5a1c1c',4)
    else:c.move_to(x+2,y+25);c.curve_to(x+10,y+33,x+22,y+31,x+28,y+23);c.set_source_rgb(*H('#5a1c1c'));c.set_line_width(5);c.stroke()
    # his hat: a paper-boat of plastic with a bottle for a mast
    c.save();c.translate(x-2,y-32);c.rotate({'hurt':.26,'atk':-.1}.get(kind,-.04));bottle(p,0,-34,1.1,0,'#a8e0e8','#e8a020');p.poly([(-60,-16),(-34,-20),(0,-38),(34,-20),(60,-16),(40,10),(-40,10)],'#f4f4f0',6);p.poly([(-46,-4),(46,-4),(40,10),(-40,10)],'#2c5aa0',4);p.el(0,-14,9,9,'#f0c840',4);c.restore()
    c.restore();return p.done()
def bolsa(kind):
    p=Pen();c=p.c;b={'a':0,'b':10,'atk':0,'hurt':0}[kind];c.save();c.translate(176,150+b);c.rotate({'atk':.5,'hurt':-.5}.get(kind,0));q={'a':1,'b':.92,'atk':1.06,'hurt':1.1}[kind];c.scale(q,2-q)
    for i in range(6):                                                                              # tentacles: strips and rings
        x=-62+i*25;s=(-1)**i*(1 if kind!='b' else -1);col=['#f4f8fa','#e04838','#cfe6ee','#f0c840','#f4f8fa','#4a90d0'][i]
        p.line([(x,40),(x+s*12,80),(x-s*10,116),(x+s*8,146)],col,9)
    c.arc(76,-20,13,0,0);p.line([(30,104),(30,112)],'#f0c840',1,0)
    c.move_to(-86,44);c.curve_to(-98,-60,-52,-104,0,-104);c.curve_to(52,-104,98,-60,86,44)
    for i in range(6):c.curve_to(86-i*28.7-6,62,86-i*28.7-22,62,86-(i+1)*28.7,44)
    c.close_path();p.fs('#e6f2f6',6);p.el(-34,-50,26,30,'#ffffff',0);p.line([(-70,24),(-60,-30)],'#b4ccd6',5,0);p.line([(66,28),(60,-36)],'#b4ccd6',5,0);p.line([(-10,-98),(4,-70)],'#b4ccd6',4,0)
    p.line([(-34,-96),(-44,-126),(-18,-128),(-14,-102)],'#e6f2f6',9);p.line([(14,-102),(20,-128),(44,-124),(34,-96)],'#e6f2f6',9)           # its handles
    p.el(6,-14,14,16,'#ffffff',4);p.el(46,-14,13,15,'#ffffff',4);dy=-20 if kind=='hurt' else -12;p.el(11,dy,5,6,'#1a1418',0);p.el(50,dy,5,6,'#1a1418',0)
    if kind=='atk':p.el(30,20,13,11,'#3a4a68',4)
    elif kind=='hurt':p.el(30,18,8,8,'#3a4a68',4)
    else:p.line([(20,16),(30,20),(40,16)],'#3a4a68',5,0)
    c.restore();return p.done()
if __name__=='__main__':
    for name,fn in (('capitan',capitan),('bolsa',bolsa)):
        g=Image.new('RGB',(2*N,2*N))
        for i,k in enumerate(('a','b','atk','hurt')):g.paste(fn(k),(i%2*N,i//2*N))
        g.save(os.path.join(ROOT,'art','held','ch45_standins',name+'.png'))
