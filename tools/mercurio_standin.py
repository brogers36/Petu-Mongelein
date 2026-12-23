"""Dr. Mercurio and the mercury blob (azogue), drawn stand-ins until Gemini sheets arrive (Dec 2026).  Same layout and pen as
tools/sequia_standin.py.  Brandon's finished sheets replaced them on 23 Dec 2026, so this writes to art/held/ch456_flat_v1 only."""
import os,math,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sequia_standin import Pen,H,INK,N,ROOT,drop
from PIL import Image
SIL=['#7c8694','#aab4c2','#d4dce6','#ffffff']
def blob(p,x,y,rx,ry,o=4):
    p.el(x,y,rx,ry,SIL[1],o);p.el(x+rx*.12,y+ry*.25,rx*.72,ry*.55,SIL[0],0);p.el(x-rx*.05,y-ry*.05,rx*.72,ry*.66,SIL[1],0);p.el(x-rx*.3,y-ry*.38,rx*.38,ry*.28,SIL[2],0);p.el(x-rx*.36,y-ry*.44,rx*.16,ry*.12,SIL[3],0)
def mercurio(kind):
    p=Pen();c=p.c;c.translate(22,34);c.scale(.87,.88);b={'a':0,'b':4,'atk':2,'hurt':0}[kind];t={'a':0,'b':0,'atk':.09,'hurt':-.14}[kind];SK='#e8c49c'
    for x in (144,204):p.line([(x,268),(x,308)],'#5a4a3a',18);p.poly([(x-16,300),(x+14,300),(x+32,326),(x+32,340),(x-16,340)],'#8a5a2c');p.poly([(x-16,334),(x+32,334),(x+32,342),(x-16,342)],'#3a2818',3)
    c.save();c.translate(174,282);c.rotate(t);c.translate(-174,-282+b)
    # a sack of gold on his back, nuggets falling out
    p.el(92,196,44,56,'#a87a48',5,-.2);p.line([(66,160),(114,146)],'#5a3a20',7);[p.el(x,y,r,r*.8,'#f8cc30',3) for x,y,r in ((74,142,11),(92,134,13),(112,138,10),(86,150,10))];p.el(88,130,4,3,'#fff4b0',0);p.poly([(70,196),(92,180),(114,196),(92,212)],'#f8cc30',4)
    # the lab coat: splashed, patched, with gold buttons
    p.poly([(132,148),(216,148),(236,286),(112,286)],'#eef0ec',6);p.poly([(200,150),(216,148),(236,286),(208,286)],'#c4ccd0',0);p.poly([(160,148),(174,196),(190,148)],'#4a7a5a',4);p.poly([(170,152),(180,152),(184,186),(175,196),(166,186)],'#c83848',3)
    p.line([(175,198),(175,284)],'#1a1418',4,0);[p.el(184,y,5,5,'#f8cc30',3) for y in (214,238,262)];p.el(136,250,14,9,'#a8b860',0);p.el(214,232,10,7,'#a8b860',0);p.poly([(196,206),(222,204),(224,230),(200,232)],'#ffffff',4);p.line([(204,206),(203,196)],'#c83848',4,4);p.line([(212,206),(213,194)],'#3870c0',4,4)
    def arm(pts):p.line(pts,'#eef0ec',20);p.el(pts[-1][0],pts[-1][1],12,12,'#4a9a6a')                                   # green rubber gloves
    def flask(x,y,a,full=True):
        c.save();c.translate(x,y);c.rotate(a);p.poly([(-7,-34),(7,-34),(7,-14),(24,18),(18,26),(-18,26),(-24,18),(-7,-14)],'#d8eef4',5)
        if full:p.poly([(-13,2),(13,2),(22,18),(17,24),(-17,24),(-22,18)],SIL[1],0);p.el(-6,12,7,4,SIL[3],0)
        p.poly([(-10,-40),(10,-40),(10,-32),(-10,-32)],'#8a94a2',4);c.restore()
    if kind=='atk':
        arm([(214,166),(252,152),(276,138)]);flask(292,122,1.0);blob(p,326,150,17,13);blob(p,336,112,10,9);blob(p,318,184,8,7);arm([(134,166),(106,140),(116,104)])
    elif kind=='hurt':
        arm([(214,166),(250,138),(246,100)]);arm([(134,166),(100,136),(108,98)]);flask(286,196,1.9,False);blob(p,300,240,15,9);blob(p,274,262,9,6)
    else:arm([(214,168),(246,190),(240,206)]);flask(252,190,.12);arm([(134,168),(112,200),(140,218)])
    p.line([(174,146),(175,128)],SK,18);x,y=180,94
    # hair like a cloud of steam, a long chin, round goggles, one gold tooth
    for hx,hy,r in ((-34,-6,18),(-38,14,13),(-24,-26,17),(34,-24,13)):p.el(x+hx,y+hy,r,r*.9,'#dce2ea',4)
    p.poly([(x-32,y-26),(x+28,y-28),(x+34,y+10),(x+16,y+44),(x-10,y+42),(x-32,y+12)],SK,5);p.el(x-31,y+6,8,11,'#d0a47c',4);p.el(x+36,y+10,14,9,'#d89c78',4)
    p.line([(x-32,y-10),(x+30,y-12)],'#5a3a20',7,4);dy=6 if kind=='hurt' else 0
    for gx in (0,28):p.el(x+gx,y-8+dy,16,16,'#f8cc30',4);p.el(x+gx,y-8+dy,11,11,'#8af0a0' if kind!='hurt' else '#e8fff0',3);p.el(x+gx+3,y-8+dy,3.4,3.4 if kind!='hurt' else 2,'#143a20',0);p.el(x+gx-4,y-13+dy,3,2.4,'#ffffff',0)
    if kind=='atk':p.el(x+14,y+27,14,10,'#5a1c1c',4);p.poly([(x+8,y+18),(x+16,y+18),(x+15,y+25),(x+9,y+25)],'#f8cc30',2)
    elif kind=='hurt':p.el(x+12,y+28,9,9,'#5a1c1c',4)
    else:c.move_to(x-2,y+24);c.curve_to(x+8,y+34,x+22,y+32,x+30,y+20);c.set_source_rgb(*INK);c.set_line_width(5);c.stroke();p.poly([(x+10,y+27),(x+18,y+27),(x+17,y+34),(x+11,y+34)],'#f8cc30',2)
    # a miner's helmet of gold with a thermometer for a feather
    c.save();c.translate(x-2,y-34);c.rotate({'hurt':.26,'atk':-.1}.get(kind,-.05));c.move_to(-38,4);c.curve_to(-38,-36,34,-38,36,4);c.close_path();p.fs('#f0c028',6);p.el(-10,-16,12,7,'#fff0a0',0);p.poly([(-46,2),(50,0),(52,9),(-46,11)],'#c89018',4)
    lv={'a':.45,'b':.5,'atk':.95,'hurt':1}[kind];p.line([(-22,-22),(-34,-72)],'#f4fafc',11);p.line([(-22,-22),(-22-12*lv,-22-50*lv)],'#d83038',5,0);p.el(-21,-20,9,9,'#d83038',4)
    if kind in('atk','hurt'):p.el(-36,-82,5,5,'#d83038',3)
    p.el(18,-14,11,11,'#fff8c8' if kind!='atk' else '#ffffff',4);c.restore();c.restore();return p.done()
def azogue(kind):
    p=Pen();c=p.c;q={'a':1,'b':1.08,'atk':1.1,'hurt':1.2}[kind];y=232;rx=96*q;ry=84/q
    if kind=='atk':blob(p,286,150,24,20,5);blob(p,318,112,13,12);blob(p,262,214,60,30,5)
    if kind=='hurt':[blob(p,a,b,r,r*.9) for a,b,r in ((52,120,15),(300,130,18),(312,196,11),(40,196,10))]
    c.move_to(176-rx,y+66);c.curve_to(176-rx-8,y-10,176-rx*.7,y-ry,176,y-ry);c.curve_to(176+rx*.7,y-ry,176+rx+8,y-10,176+rx,y+66);c.curve_to(176+rx*.9,y+92,176-rx*.9,y+92,176-rx,y+66);c.close_path();p.fs(SIL[1],6)
    p.el(186,y+44,rx*.78,30,SIL[0],0);p.el(172,y+10,rx*.8,ry*.6,SIL[1],0);p.el(142,y-ry*.42,rx*.4,ry*.3,SIL[2],0);p.el(132,y-ry*.52,rx*.17,ry*.13,SIL[3],0);p.el(230,y+20,10,16,SIL[2],0)
    if kind in 'ab':blob(p,60 if kind=='a' else 54,300,16,11);blob(p,292,304 if kind=='a' else 300,12,9)
    dy=-10 if kind=='hurt' else 0;p.el(184,y-6+dy,17,20,'#ffffff',4);p.el(228,y-8+dy,16,19,'#ffffff',4);p.el(190,y-3+dy*2,6,8,'#1a1418',0);p.el(233,y-5+dy*2,6,8,'#1a1418',0)
    if kind!='hurt':p.line([(166,y-32),(192,y-24)],'#1a1418',6,0);p.line([(244,y-34),(222,y-25)],'#1a1418',6,0)
    if kind=='atk':p.el(208,y+34,20,13,'#2a3240',4)
    elif kind=='hurt':p.el(206,y+34,10,11,'#2a3240',4)
    else:p.line([(192,y+36),(206,y+30),(222,y+36)],'#2a3240',6,0)
    return p.done()
if __name__=='__main__':
    for name,fn in (('mercurio',mercurio),('azogue',azogue)):
        g=Image.new('RGB',(2*N,2*N))
        for i,k in enumerate(('a','b','atk','hurt')):g.paste(fn(k),(i%2*N,i//2*N))
        g.save(os.path.join(ROOT,'art','held','ch456_flat_v1',name+'.png'))
