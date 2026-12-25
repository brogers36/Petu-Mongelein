"""Build the game from src/.
  python3 build.py           -> www/index.html  (the player version)
  python3 build.py --master  -> master/index.html (testing copy: start at any checkpoint; not committed)
"""
import os,sys,subprocess,time
ROOT=os.path.dirname(os.path.abspath(__file__))
ORDER=['core1','audio','ui','state','spr','spr2','paintbg','retro','polish','sheets','cast','foeart','poses','maprows','worldrows','worldart','maps','mapstate','maplogic','cutart','cutlogic','scripts','world','places','extend','quests','wilds','pause','battle','render','r2art','summons','sboss','cashduo','party','ch3','ch4','ch5','ch6','ch7','ch8','games','foe360','foes18','ch9','areaart','secrets','towerart','climbart','tower','biobio','zones','owhd','landart','bthd','hd','softedges','townart','extendart','titleart','endart','ends','music','boot']
MASTER='--master' in sys.argv
src=lambda f:open(os.path.join(ROOT,'src',f),encoding='utf-8').read()
try:BUILD=subprocess.run(['git','rev-parse','--short','HEAD'],cwd=ROOT,capture_output=True,text=True).stdout.strip() or time.strftime('%Y%m%d%H%M%S')
except Exception:BUILD=time.strftime('%Y%m%d%H%M%S')
BUILD+='-'+time.strftime('%Y%m%d%H%M')
SPLIT='--split' in sys.argv      # for claude.ai: the same game with its art in files of their own (a page with hundreds of embedded pictures cannot be opened by outsiders)
ART=['bthd','areaart','owhd','landart','paintbg','foe360','endart','cutart','titleart','towerart','climbart'] if SPLIT else []
js='\n'.join(src(f+'.js') for f in ORDER if f not in ART).replace('</script>\n</body>\n</html>\n','')
head=src('head.html').replace('KEWUN_BUILD_ID',BUILD)
if MASTER:
    js='window.KEWUN_MASTER=1;\n'+js+'\n'+src('master.js')+'\n'+src('atb.js')   # atb.js: the trial battle system, testing copy only
    head=head.replace('<title>Petu Mongeleiñ','<title>MAESTRO · Petu Mongeleiñ',1)
    i0=head.find('<!--PWA-->');i1=head.find('<!--/PWA-->')
    if i0>=0 and i1>=0:head=head[:i0]+head[i1+len('<!--/PWA-->'):]
out=os.path.join(ROOT,('master' if MASTER else 'www') if not SPLIT else os.path.join('split','master' if MASTER else 'www'))
os.makedirs(out,exist_ok=True)
if SPLIT:
    import json
    os.makedirs(os.path.join(out,'art'),exist_ok=True);tags=[]
    def put(n,t):open(os.path.join(out,'art',n+'.js'),'w',encoding='utf-8').write(t);tags.append('<script src="art/%s.js"></script>'%n)
    for f in ART:
        t=src(f+'.js')
        if t.count('data:image')<90:put(f,t);continue
        a=t.index('const ');name=t[a+6:t.index('=',a)];d=json.loads(t[t.index('=',a)+1:].rstrip().rstrip(';'));part={};n=0;k=0
        for q,v in list(d.items())+[(None,None)]:
            if q is None or n+json.dumps(v).count('data:image')>80:
                k+=1;put(f+str(k),('const %s=%s;' if k==1 else 'Object.assign(%s,%s);')%(name,json.dumps(part)));part={};n=0
            if q is not None:part[q]=v;n+=json.dumps(v).count('data:image')
    i=head.rindex('<script>');head=head[:i]+'\n'.join(tags)+'\n'+head[i:]
open(os.path.join(out,'index.html'),'w',encoding='utf-8').write(head+js+'\n</script>\n</body>\n</html>\n')
if not MASTER and not SPLIT:open(os.path.join(out,'version.txt'),'w',encoding='utf-8').write(BUILD+'\n')
print('built',os.path.relpath(os.path.join(out,'index.html'),ROOT),BUILD)
