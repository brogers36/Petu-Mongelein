"""The people on the map at twice the detail (Dec 2026, Brandon: bring the graphics up to Kewün Newen and Kuyfi Mapu).
The same Gemini sheets as tools/sheets_pm.py (art/sheets/<look>.png), cut the same way, but the map frames are made
at 60 px tall (48 for children) instead of 30, so src/hd.js can draw them at half size on the 2x map frame: same
place, same size, twice the pixels.  Writes src/owhd.js (OWHD: look -> down/up/left, four PNG frames each).
Run: python3 tools/hd_people.py"""
import os,sys,io,json,base64
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sheets_pm import cut,shrink,trim_rows,outline,sharpen_edges,uncrop,bbox,PARTY,PEOPLE,ROWS4,SMALL,TALL,WALK,SH
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));OUT=os.path.join(ROOT,'src','owhd.js')
def png(im):b=io.BytesIO();im.save(b,'WEBP',lossless=True,exact=False,method=4);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()   # lossless: the same pixels, much smaller
def look(name,party):
    rows=cut(os.path.join(SH,name+'.png'),4 if party or name in ROWS4 else 3,4)
    front,back,side=rows[0],rows[1],rows[2]
    if front[0].info.get('y0',9)<=1:front=[uncrop(f,back[0]) for f in front]
    x0,y0,x1,y1=bbox(front[0]);s=2*TALL.get(name,24 if name in SMALL else 30)/(y1-y0)
    G={}
    for key,row in (('down',front),('up',back),('left',side)):
        fr=trim_rows([shrink(f,s) for f in row]);fr=[outline(sharpen_edges(f)) for f in fr]
        G[key]=[fr[i] for i in WALK]
    return strip(G)
def strip(G):
    """all twelve frames of a character side by side in one picture: {s: png, f: {dir: [[x,w,h] x4]}} (frame 2 repeats frame 0)"""
    fr=[];pos={}
    for d in G:
        pos[d]=[]
        for im in G[d]:
            k=next((q for q in fr if q[1] is im),None)
            if k is None:k=(sum(q[1].width for q in fr),im);fr.append(k)
            pos[d].append([k[0],im.width,im.height])
    W=Image.new('RGBA',(sum(q[1].width for q in fr),max(q[1].height for q in fr)),(0,0,0,0))
    for x,im in fr:W.paste(im,(x,0))
    return {'s':png(W),'f':pos}
def main():
    D={}
    for n in PARTY:D[n]=look(n,True)
    for n in PEOPLE:D[n]=look(n,False)
    js='/* the people on the map at 2x, cut from art/sheets/ by tools/hd_people.py (do not edit by hand) */\nconst OWHD='+json.dumps(D,separators=(',',':'))+';\n'
    open(OUT,'w').write(js);print('wrote',OUT,len(js)//1024,'KB',len(D),'looks')
if __name__=='__main__':main()
