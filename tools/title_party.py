"""The party for the start screen: the four front walking frames of each member's finished sheet (art/sheets/<id>.png), cut
like the battle art at 2x and packed in one strip.  Writes src/titleart.js.  Küyen is still a recoloured stand-in: add her to
WHO when her sheet arrives.  Run: python3 tools/title_party.py"""
import os,sys,io,json,base64
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import foes_art as F
WHO=[('lienkura',90),('nanku',94),('wenuray',92),('nawel',90),('kallfuray',94),('rayen',92),('llankapan',94),('ayelen',88),('liwen',80),('kuyen',90)]
W,H=64,100
def main():
    S=Image.new('RGBA',(W*4,H*len(WHO)),(0,0,0,0))
    for j,(n,h) in enumerate(WHO):
        fr=F.cells(os.path.join(F.SH,n+'.png'),4,4)[0];b=F.bbox(fr[0]);fs=F.frameset(fr,(h-2)/(b[3]-b[1]))
        for i,f in enumerate(fs):
            if f.width>W:f=f.crop(((f.width-W)//2,0,(f.width-W)//2+W,f.height))
            S.paste(f,(i*W+(W-f.width)//2,j*H+H-f.height),f)
    b=io.BytesIO();S.quantize(200,method=Image.Quantize.FASTOCTREE).save(b,'PNG',optimize=True);S.save('/tmp/t/party.png')
    open(os.path.join(F.ROOT,'src','titleart.js'),'w').write('/* the party on the start screen, cut by tools/title_party.py (do not edit by hand) */\nconst TPARTY={w:%d,h:%d,who:%s,src:"data:image/png;base64,%s"};\n'%(W,H,json.dumps([w for w,_ in WHO]),base64.b64encode(b.getvalue()).decode()))
    print(S.size,len(b.getvalue())//1024,'KB')
main()
