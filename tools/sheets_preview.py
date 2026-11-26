import json,re,sys
from PIL import Image
s=open('/home/claude/pm/src/sheets.js',encoding='utf-8').read();D=json.loads(s[s.index('{'):s.rindex(';')])
def img(rows,pal):
    h=len(rows);w=len(rows[0]);im=Image.new('RGBA',(w,h))
    for y,r in enumerate(rows):
        for x,ch in enumerate(r):
            if ch!='.':c=pal[ch];im.putpixel((x,y),(int(c[1:3],16),int(c[3:5],16),int(c[5:7],16),255))
    return im
names=sys.argv[2].split(',') if len(sys.argv)>2 else list(D)
keys=['m_down','m_up','m_left','por','bat','pet']
rows=[]
for n in names:
    ims=[img(f,D[n]['pal']) for k in keys if k in D[n] for f in D[n][k]]
    rows.append(ims)
k=int(sys.argv[1]) if len(sys.argv)>1 else 3
W=max(sum(i.width+4 for i in r) for r in rows)*k;H=sum(max(i.height for i in r)+4 for r in rows)*k
c=Image.new('RGBA',(W,H),(70,110,70,255));y=0
for r in rows:
    x=0;h=max(i.height for i in r)
    for i in r:c.alpha_composite(i.resize((i.width*k,i.height*k),0),(x,y+(h-i.height)*k));x+=(i.width+4)*k
    y+=(h+4)*k
c.save('/tmp/prev.png');print(c.size)
