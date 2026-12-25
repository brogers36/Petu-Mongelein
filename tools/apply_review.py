"""Apply Brandon's corrections from a review workbook to the sources.
Usage: python3 tools/apply_review.py path/to/review.xlsx [tab-name ...]
Rows with Estado = Corregir: the Mapudungun text is replaced by Corrección; if Nota is filled, the gloss is replaced by it.
Rows with Estado = OK and a Nota: the gloss is replaced by the Nota (Brandon's wording). Reports every row it could not find."""
import sys,os,re,glob
from openpyxl import load_workbook
from endings_i import conv   # rows from a workbook older than Dec 25 (-ymi, -yngu) are looked up in the new spelling too
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
FILES=glob.glob(os.path.join(ROOT,'src','*.js'))
SRC={f:open(f,encoding='utf-8').read() for f in FILES}
def esc(t):return t.replace("\\","\\\\").replace("'","\\'")
def variants(m):
    out=[esc(m)]
    if 'Kallfüray' in m:out.append(esc(m).replace('Kallfüray',"'+K+'"))
    return out
wb=load_workbook(sys.argv[1]);tabs=sys.argv[2:] or [n for n in wb.sheetnames if n!='Resumen']
done=miss=0;log=[]
for n in tabs:
    ws=wb[n]
    for r in ws.iter_rows(min_row=5,values_only=True):
        idx,who,m,es,ctx,est,corr,nota=(list(r)+[None]*8)[:8]
        if not m or est not in('Corregir','OK'):continue
        corr=(corr or '').strip() if est=='Corregir' else ''
        nota=(nota or '').strip()
        if est=='Corregir' and not corr:log.append(f'{n} #{idx}: Corregir sin corrección');continue
        if est=='OK' and not nota:continue
        if conv(m)!=m and not any(v in s for v in variants(m) for s in SRC.values()):m=conv(m)
        hit=False
        for f in FILES:
            s=SRC[f]
            for v in variants(m):
                pat=re.compile(r"L\('((?:[^'\\]|\\.)*)',\s*'"+re.escape(v)+r"',\s*'((?:[^'\\]|\\.)*)'")
                mm=pat.search(s)
                if not mm:continue
                newm=esc(corr) if corr else v
                newes=esc(nota) if nota else mm.group(2)
                s=s[:mm.start()]+"L('"+mm.group(1)+"','"+newm+"','"+newes+"'"+s[mm.end():]
                SRC[f]=s;hit=True;break
            if hit:break
        if not hit and who and who.startswith('(newen dungu'): # words of power: 'menu · 2s · 2d · 2p'
            parts=[p.strip() for p in m.split('·')]
            if corr:
                newp=[p.strip() for p in corr.split('·')]
                if len(newp)==4:
                    s2=SRC['state.js']
                    pat=re.compile(r"m:'"+re.escape(parts[0])+r"',say:\[[^\]]*\],es:'((?:[^'\\]|\\.)*)'")
                    mm=pat.search(s2)
                    if mm:
                        newes=esc(nota) if nota else mm.group(1)
                        s2=s2[:mm.start()]+"m:'"+esc(newp[0])+"',say:["+','.join("'"+esc(x)+"'" for x in newp[1:])+"],es:'"+newes+"'"+s2[mm.end():];SRC['state.js']=s2;hit=True
        if not hit: # weupin entries: {m:'..',es:'..'} and re:'..',reEs:'..'
            for f in FILES:
                s2=SRC[f]
                for v in variants(m):
                    for key,ekey in (('m','es'),('re','reEs')):
                        pat=re.compile(key+r":'"+re.escape(v)+r"',"+ekey+r":'((?:[^'\\]|\\.)*)'")
                        mm=pat.search(s2)
                        if not mm:continue
                        newm=esc(corr) if corr else v;newes=esc(nota) if nota else mm.group(1)
                        s2=s2[:mm.start()]+key+":'"+newm+"',"+ekey+":'"+newes+"'"+s2[mm.end():];SRC[f]=s2;hit=True;break
                    if hit:break
                if hit:break
        if hit:done+=1
        else:miss+=1;log.append(f'{n} #{idx}: no encontrado: {m[:60]}')
for f,s in SRC.items():open(f,'w',encoding='utf-8').write(s)
print('aplicadas',done,'no encontradas',miss);print('\n'.join(log))
