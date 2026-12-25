"""Extract every Mapudungun line from the sources, grouped by stage, into docs/review_<stage>.xlsx
plus docs/review_all.xlsx (one tab per stage, with a summary).  Run: python3 tools/review_xlsx.py
Each row: speaker, Mapudungun, Spanish gloss, context, Estado (dropdown), Corrección, Nota.
"""
import re,os,json
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
SRC=lambda f:open(os.path.join(ROOT,'src',f),encoding='utf-8').read()
LPAT=re.compile(r"L\('((?:[^'\\]|\\.)*)',\s*((?:'(?:[^'\\]|\\.)*'|[^,'][^,]*?)(?:\s*\+\s*(?:'(?:[^'\\]|\\.)*'|[^,'][^,]*?))*),\s*'((?:[^'\\]|\\.)*)'")
def clean(m):
    m=m.strip()
    parts=re.findall(r"'((?:[^'\\]|\\.)*)'|([A-Za-z_][\w.()\[\]']*)",m)
    out=''
    for lit,code in parts:
        if lit!='' or code=='':out+=lit
        else:out+='{'+code+'}'
    return out.replace("\\'","'")
FIX={'{e.label} −{d}{w}nukuf{k}machine{T.boss}{e.hp} · ñüküfküley':'dron −7 · ñüküfküley  (tras Ñüküfkülenge! a una máquina)','{e.label} {vb} {mName(v)} (−{d}){m.hp}. {mName(v)} tranay..':'guardia wirarfi Kallfüray (−4). Kallfüray tranay.  (verbos: wirarfi = persona; fotrantükufi = fango o máquina)','{e.label} −{d}':'kurü fotra −12','{numW(n)} ngeimün: {n}-fiyu-fiyiñ.':'Epu ngeimün: -fiyu. / Küla ngeimün: -fiyiñ.','Müley {numW(n)} {nm0}!':'Müley kiñe/epu/küla kayñe!  (o el nombre del enemigo)','{names} {conj3(r,n)}!':'Kallfüray engu Nawel kewafingu!  (3ª persona: -fi / -fingu / -fingün)','Kom {numW(n)} {nm0}!':''}
FIXES={'¡Hay ':'¡Hay N enemigos!','Son ':'Son dos: -fiyu / son tres: -fiyiñ.'}
def lines(src,start=None,end=None):
    a=src.index(start) if start else 0
    b=src.index(end,a) if end else len(src)
    rows=[]
    for m in LPAT.finditer(src[a:b]):
        who,mm,es=m.groups();mm=clean(mm);who=who.replace("'+K+'",'Kallfüray').replace("{K}",'Kallfüray')
        mm=mm.replace('{K}','Kallfüray')
        if not re.search(r'[A-Za-zñü]',mm):continue
        if mm in ('...',''):continue
        mm=FIX.get(mm,mm);es=FIXES.get(es,es)
        rows.append((who,mm,es))
    return rows
APAT=re.compile(r"\{m:'((?:[^'\\]|\\.)*)',es:'((?:[^'\\]|\\.)*)'(?:,ok:1)?(?:,re:'((?:[^'\\]|\\.)*)',reEs:'((?:[^'\\]|\\.)*)')?")
def args(src,start,end):
    a=src.index(start);b=src.index(end,a);out=[]
    for m in APAT.finditer(src[a:b]):
        mm,es,re_,reEs=m.groups();out.append(('(weupin)',mm.replace("\\'","'"),es.replace("\\'","'")))
        if re_:out.append(('(weupin · réplica)',re_.replace("\\'","'"),reEs.replace("\\'","'")))
    return out
def kon(start,end):
    a=sc.index(start);b=sc.index(end,a);seg=sc[a:b];out=[]
    for m in re.finditer(r"\{m:'([^']+)'(,ok:1)?\}",seg):out.append(('(konew · respuesta)',m.group(1)+(' ✓' if m.group(2) else ''),''))
    return out
def fn(src,name):
    a=src.index('function '+name+'(');b=src.find('\nfunction ',a+1);return src[a:b if b>0 else None]
sc=SRC('scripts.js');bt=SRC('battle.js');mp=SRC('maps.js');cu=SRC('cutlogic.js');st=SRC('state.js');pa=SRC('pause.js');ml=SRC('maplogic.js')
STAGES=[
 ('0 Apertura','Escena inicial (la chuchu cuenta, radio, pantalla, celular, silencio, bus, comercial, los jefes, llegada)',lines(cu)),
 ('1 Ruka','La ruka de Kallfüray: la chuchu, el cofre',lines(fn(sc,'chuchuTalk'))+lines(fn(sc,'introScript'))+[('(kütral · 1 / 2 / 3+)','Inaltu kütral mew ürkütuymi/ürkütuymu/ürkütuymün. Wiñotuay kom tami/tamu/tamün newen ka guardangekey tami/tamu/tamün femün.','Descansas/descansan alrededor del kütral. Todo tu/su newen y fuerza vuelve y se guarda tu/su progreso. (la forma se elige según cuántos van)')]+[r for r in lines(fn(sc,'openChest')) if 'külon' in r[1]]+lines(mp,"ruka:{","lof:{")),
 ('2 Lof','La comunidad: longko, Nawel, almacén, pescadora, palin, vecino, niña',lines(fn(sc,'lonkoTalk'))+lines(fn(sc,'shop'))+lines(fn(sc,'fisherwTalk'))+lines(fn(sc,'vecinoTalk'))+lines(fn(sc,'kidTalk'))+lines(mp,"lof:{","rupu:{")+lines(sc,"  lof1:{","  rupu1:{")+kon("  lof1:{","  rupu1:{")+lines(fn(sc,'konew'))),
 ('3 Rüpü','El camino de la costa: letreros, guardias, Rayen, el camión, cofres',lines(mp,"rupu:{","lafken:{")+lines(fn(sc,'rayenJoins'))+lines(fn(sc,'palinTalk'))+lines(sc,"  rupu1:{","  nlof1:{")+kon("  rupu1:{","  nlof1:{")+lines(sc,"  if(sb.flag==='sboss1'){","  if(sb.flag==='sboss2'){")+[r for r in lines(fn(sc,'openChest')) if 'chiñe' in r[1].lower() or 'Kofke' in r[1] or 'Amutunge' in r[1]]),
 ('4 Lafken','La orilla: el pescador (lazu), la caleta de las piedras (wada)',lines(mp,"lafken:{","salmonera:{")+lines(fn(sc,'fisherTalk'))+lines(fn(sc,'stoneHint'))+[r for r in lines(fn(sc,'openChest')) if 'Wada' in r[1]]),
 ('5 Salmonera','El recinto, Don Ruperto (diálogo previo, weupin, segunda forma), el final del capítulo',lines(mp,"salmonera:{","/* ---------- Chapter 2")+lines(bt,"const BOSSARG={")+args(bt,"  ruperto:[","  taladra:[")+lines(fn(bt,'bossStage'))+lines(fn(sc,'postBoss'))+[r for r in lines(fn(sc,'openChest')) if 'Lawen ka' in r[1]]+[(w,m,e) for w,m,e in lines(fn(bt,'enemyPhase')) if 'Ruperto' in m or 'Guardia' in m or 'ngülliw' in m or 'cigarro' in m or ('abogado' in m and 'Madera' not in m and 'ka papel' not in m)]),
 ('6 Batalla','Encuentros: menús, palabras de poder, objetos, animales, enemigos',lines(bt,None,"const BOSSARG={")+lines(fn(st,'goneLine'))),
 ('7 Menús','Pausa, inventario, objetos, texto genérico del mapa',lines(pa)+lines(st)+lines(ml)),
 ('8 Nagche lof','Capítulo 2 · el bus, la comunidad Kurümawida: ñaña longko, Llankapan, niños, abuelo, mujer',lines(fn(sc,'choferTalk'))+lines(mp,"nlof:{","pinal:{")+lines(fn(sc,'nlonkoTalk'))+lines(fn(sc,'llankaTalk'))+lines(fn(sc,'nkidTalk'))+lines(fn(sc,'nkid2Talk'))+lines(fn(sc,'nelderTalk'))+lines(fn(sc,'nwomanTalk'))+lines(sc,"  nlof1:{","function konew(")+kon("  nlof1:{","function konew(")+lines(fn(sc,'wordOrder'))+[('(orden de palabras)','Llankapan pichikeche kimeltukefi chillkatuwe mew. (correcta) · Kimeltukefi mew chillkatuwe Llankapan pichikeche. · Pichikeche mew Llankapan chillkatuwe kimeltukefi.','la oración bien ordenada y dos desordenadas')]),
 ('9 Pinal','Capítulo 2 · el pinar: letrero, cosechadora, cofres',lines(mp,"pinal:{","mawida:{")+[r for r in lines(fn(sc,'openChest2')) if 'ngülliw' in r[1]]),
 ('10 Mawida','Capítulo 2 · el bosque quemado: la kuku, el pangi, cofres',lines(mp,"mawida:{","forestal:{")+lines(fn(sc,'mawidaKukuTalk'))+lines(fn(sc,'pangiTalk'))+lines(fn(sc,'stumpTouch'))+lines(sc,"  if(sb.flag==='sboss2'){","      ()=>startBattle(['trufkenfucha']")+lines(sc,"      ()=>startBattle(['trufkenfucha']","\n}\n")+[r for r in lines(fn(sc,'openChest2')) if 'diweñ' in r[1]]),
 ('11 Forestal','Capítulo 2 · el campamento, Doña Taladra (diálogo previo, weupin, turnos), el final del capítulo',lines(mp,"forestal:{")+args(bt,"  taladra:[","  ruperto2:[")+[(w,m,e) for w,m,e in lines(fn(bt,'enemyPhase')) if 'Operario' in m or 'Madera' in m or 'motosierra' in m or 'abogado ka' in m]+[r for r in lines(fn(sc,'openChest2')) if 'Trarilongko' in r[1]]+lines(fn(sc,'postBoss2'))),
 ('12 Wallmapu','Mundo abierto (nuevo, sin revisar): el mapa de Wallmapu, la werken nagche, los pasos que se abren, los mensajeros de las otras tierras, los cofres, el cierre de cada tierra',lines(SRC('world.js'))+lines(fn(sc,'landsLeft'))),
 ('15 Batalla nueva','Jefes secretos, mensajes y palabras conjuntas de la batalla de prueba (nuevo, sin revisar). Las palabras conjuntas (-yu, -iñ) van primero',
  lines('\n'.join("L('"+w+"','"+m+"','"+e+"')" for w,m,e in re.findall(r"ids:\[([^\]]*)\],m:'([^']*)',es:'([^']*)'",SRC('atb.js').replace("','",' + ').replace("['",'[').replace("']",']')))+'\nL(\'tres juntos\',\'Trawüaiñ!\',\'¡Juntémonos!\')\n'+SRC('sboss.js')+'\n'+'\n'.join("L('','"+m+"','"+e+"')" for m,e in re.findall(r"sb(?:All|Heal)\([em],[^']*'([^']*)','([^']*)'",SRC('sboss.js')+SRC('cashduo.js'))+re.findall(r"duoAlone\(e,ls,'([^']*)','([^']*)'",SRC('cashduo.js'))+[(m,e) for e,m in re.findall(r"gl:'([^']*)',gm:'([^']*)'",SRC('sboss.js'))]))),
 ('14 Dungu','Encargos secundarios (nuevo, sin revisar): objetos perdidos, semillas, mensajes entre longko, acompañar a alguien, cuevas, tesoros escondidos',lines(SRC('quests.js'))),
 ('13 Lof ka waria','Los lof dispersos de cada fütal mapu y las ciudades (nuevo, sin revisar): longko, gente del lof, ganchos de cada tierra, ciudades (castellano de Chile y de Argentina), la feria y el micro',lines(SRC('places.js'))),
 ('16 Paisajes','Lugares abiertos del mapa (nuevo, sin revisar): Welen, la estación, Trayenko, Kollofwe, Are ko, Malliñ, Pewenentu, Chadiwe; tres adivinanzas nuevas',
  lines(SRC('wilds.js'))+[('(konew · respuesta)',m+(' ✓' if ok else ''),'') for m,ok in re.findall(r"\{m:'([^']+)'(,ok:1)?\}",SRC('wilds.js'))]+[('(nombre del lugar)',m,e) for m,e in re.findall(r"name:'([^']+)',es:'([^']+)'",SRC('wilds.js'))]),
 ('17 Wenteche','Capítulo 3 · el humo sobre Temuco (nuevo, sin revisar): el mapa, Rüpükura, Küyen, el trawün, la planta, el Barón del Humo, el trafkintu y la alianza',
  lines(SRC('ch3.js'))+[('(opción)',m,e) for m,e in re.findall(r"\{m:'([^']+)',g:gl\('([^']+)'\)",SRC('ch3.js'))]+args(SRC('ch3.js'),'BOSSARG.baron=[','Object.assign(SBA,{baron')
  +[('(cómo se apaga · trabajador o letrero)',m,e) for m,e in re.findall(r"L\(w,'([^']+)','([^']+)'\)",SRC('ch3.js'))]+[('(Dungu · camino principal)',m,e) for m,e in re.findall(r"q\('([^']+)','([^']+)'",SRC('ch3.js'))]
  +[('(nombre del lugar)',m,e) for m,e in re.findall(r"name:'([^']+)',g:\{es:'([^']+)'",SRC('ch3.js'))]+[('Küyen','Nülay! Kom ñi dungu pen.','¡Se abrió! Veo todo lo que esconde.')]),
 ('18 San Pedro','Concepción y San Pedro de la Paz (nuevo, sin revisar): letreros y gente de los diez barrios, el puente, el encargo del trawün, los cofres',
  lines(SRC('biobio.js'))+lines(SRC('townart.js'))+[('(nombre del lugar)',m,e) for m,e in re.findall(r"b\.done\('([^']+)','([^']+)'",SRC('biobio.js'))]+[('(menú del tren)','Chew amuaimün?','Biotrén: ¿a qué estación van?')]),
 ('19 Pewenmapu','Capítulo 4 · el río vendido (nuevo, sin revisar): Ralko, Pewenko, Boca Sur, el trawün, el lecho seco, las ruedas del canal, Doña Sequía, la siembra en la orilla y la alianza',
  [r for r in lines(SRC('ch4.js')) if not r[1].startswith('{')]+[('(opción)',m,e) for m,e in re.findall(r"\{m:'([^']+)',g:gl\('([^']+)'\)",SRC('ch4.js'))]+[('(menú)',m,e) for m,e in re.findall(r"choose\(\{m:'([^']+)',es:'([^']+)'\}",SRC('ch4.js'))]+args(SRC('ch4.js'),'BOSSARG.sequia=[','Object.assign(SBA,{sequia')
  +[('(rueda)','Tüfachi rueda: witrunko kiñe, küla ka meli.','Mueve esos canales: el que lleva agua se vacía y el vacío se llena. ¿La giran?'),('(rueda)','Angküley: kiñe, epu.','Canales sin agua. Por ahí se puede pasar.'),('Doña Sequía','Fütra ko tripay manguera mew!','¡De la manguera sale una ola que cae sobre todos!'),('Doña Sequía','Doña Sequía kom ko pütokoy!','¡Se bebe toda el agua!')]
  +[('Kuku','Tubo mew ko küpaley. Papel firmalaiñ!','Ya viene agua por los tubos. ¡No firmamos ningún papel!'),('Kuku','Üngümkülen. Pichikeche ka üngümküley.','Estoy esperando. Los niños también esperan.'),('Challwafe','Iñchiñ ka amuaiñ represa mew. Papel yeniefiyiñ.','Nosotros también iremos a la represa, con el papel.'),('Challwafe','Lewfü üngümniefiñ.','Estoy esperando al río.'),('Rayen','Tüfa mew nganaiñ. Wüne ñaña mew dunguaiñ.','Aquí sembraremos. Primero hablemos con la ñaña.'),('Rayen','Tüfa mew kuyfi lawen mülefuy.','Aquí antes había lawen.'),('Rayen','Tüfa mew mongelayay. Ka lelifiyiñ mapu.','Aquí no va a vivir. Miremos otra vez la tierra.'),('(la planta)','Pichi pangke choyüy.','Brotó: nalca.'),('(la planta)','Fütra pangke ngetuy.','Ya creció: nalca.'),('(la planta)','Pangke nganngey.','Plantaron: nalca.')]
  +[('(Dungu · camino principal)',m,e) for m,e in re.findall(r"q\('([^']+)','([^']+)'",SRC('ch4.js'))]+[('(nombre del lugar)',m,e) for m,e in re.findall(r"name:'([^']+)',g:\{es:'([^']+)'",SRC('ch4.js'))]),
 ('20 Willimapu','Capítulo 5 · el río negro y el mar de plástico (nuevo, sin revisar): Ñanku y la radio, las tres voces, el trawün, el humedal, la planta, el Capitán Plástico, la limpieza y la alianza',
  [r for r in lines(SRC('ch5.js')) if not r[1].startswith('{') and '{left' not in r[1]]+[('(opción)',m,e) for m,e in re.findall(r"\{m:'([^']+)',g:gl\('([^']+)'\)",SRC('ch5.js'))]+[('(menú)',m,e) for m,e in re.findall(r"choose\(\{m:'([^']+)',es:'([^']+)'\}",SRC('ch5.js'))]+[('(consola · la historia)',m,e) for m,e in re.findall(r"\['([^']+)','([^']+)'\]",SRC('ch5.js').split('const STORY=')[1].split('function spkTouch')[0])]
  +[('(consola)','Wüne?','¿Qué va primero?'),('(consola)','Feymew?','¿Y después?'),('(consola)','Inangechi?','¿Y al final?')]+[('(plástico)',m,e) for m,e in re.findall(r"\['([^']+)','([^']+)'\]",SRC('ch5.js').split('const HEAPS=')[1].split('function heapTouch')[0])]
  +args(SRC('ch5.js'),'BOSSARG.capitan=[','Object.assign(SBA,{capitan')+[('Capitán Plástico','Fütra reu küpay, plastiko apoley!','¡Viene una ola enorme, llena de plástico!'),('Capitán Plástico','Capitán Plástico plastiko mew takuwi.','Se tapa con más plástico.'),('Ñanku','Tüfa mew dunguaiñ. Welu wüne altoparlante trapelaiñ: petu epu.','Desde aquí hablaremos. Pero primero conectemos los altoparlantes: faltan dos.'),('Challwafe','Pepafimün? Cisne wiñotuy!','¿Los vieron? ¡Volvieron los cisnes!'),('Challwafe','Ko petu lifngey. Ñochi, welu lifngey.','El agua se está limpiando. Despacio, pero se limpia.'),('Challwafe','Taiñ wampu dewma tripay!','¡Nuestros botes ya salieron!'),('Challwafe','Radio mew allkütuleiñ.','Estamos escuchando la radio.')]
  +[('(Dungu · camino principal)',m,e) for m,e in re.findall(r"q\('([^']+)','([^']+)'",SRC('ch5.js'))]+[('(nombre del lugar)',m,e) for m,e in re.findall(r"name:'([^']+)',g:\{es:'([^']+)'",SRC('ch5.js'))]),
 ('21 Puelmapu','Capítulo 6 · más allá de la cordillera (nuevo, sin revisar): Wenuray y su familia, las palabras de parentesco, el trawün de los dos lados, la mina y el carro, el Dr. Mercurio, el tejido y la alianza',
  [r for r in lines(re.sub(r'L\((W|who|V),',lambda m:"L('"+{'W':'Wenuray / Werken','who':'(pariente)','V':'Alejandro Varela'}[m[1]]+"',",SRC('ch6.js'))) if '{' not in r[1]]+[(who,'Mari mari. '+m,'Hola. '+e) for who,m,e in re.findall(r"who:'([^']+)',say:'([^']+)',es:'([^']+)'",SRC('ch6.js'))]+[('(opción)',m,e) for m,e in re.findall(r"\{m:'([^']+)',g:gl\('([^']+)'\)",SRC('ch6.js'))]+[('(menú)',m,e) for m,e in re.findall(r"choose\(\{m:'([^']+)',es:'([^']+)'\}",SRC('ch6.js'))]
  +[('(parentesco)','weku','hermano de la madre'),('(parentesco)','palu','hermana del padre'),('(parentesco)','chuchu','madre de la madre'),('(parentesco · distractor)','malle','hermano del padre'),('(parentesco · distractor)','ñukentu','hermana de la madre'),('(parentesco · distractor)','laku','padre del padre'),('Weku','Jaja! «malle» no: «weku» pingen.','¡Jaja! «malle» no: me dicen «weku».')]
  +args(SRC('ch6.js'),'BOSSARG.mercurio=[','Object.assign(SBA,{mercurio')+[('Dr. Mercurio','Fuñapue mawün nagi!','¡Cae una lluvia de veneno sobre todos!'),('Dr. Mercurio','Dr. Mercurio milla iy.','Se come una pepita de oro.')]
  +[('(Dungu · camino principal)',m,e) for m,e in re.findall(r"q\('([^']+)','([^']+)'",SRC('ch6.js'))]+[('(nombre del lugar)',m,e) for m,e in re.findall(r"name:'([^']+)',g:\{es:'([^']+)'",SRC('ch6.js'))]),
 ('22 Pikunmapu','Capítulo 7 · el río verde (nuevo, sin revisar): Ruka Pudawel, las tres voces, el trawün en la ciudad, las seis máquinas del agua, Don Cardenillo, el barro y las lechugas. Inspirado en la contaminación del Mapocho (nov-dic 2026); la mina y el villano son inventados',
  [r for r in lines(re.sub(r'L\(K,',"L('Longko / Kuku / Feriante / Küdawfe',",SRC('ch7.js'))) if '{' not in r[1]]+[('(opción)',m,e) for m,e in re.findall(r"\{m:'([^']+)',g:gl\('([^']+)'\)",SRC('ch7.js'))]+[('(menú)',m,e) for m,e in re.findall(r"choose\(\{m:'([^']+)',es:'([^']+)'\}",SRC('ch7.js'))]
  +[('(máquinas)',m,e) for m,e in re.findall(r"[VCRBFS]:\['([^']+)','([^']+)'\]",SRC('ch7.js'))]+[('(máquinas)',m,e) for m,e in re.findall(r"no\('([^']+)','([^']+)'\)",SRC('ch7.js'))]
  +args(SRC('ch7.js'),'BOSSARG.cardenillo=[','Object.assign(SBA,{cardenillo')+[('Don Cardenillo','Karü ko witruy!','¡Se rebalsa una ola de agua verde sobre todos!'),('Don Cardenillo','Don Cardenillo cal tukuwi.','Se echa cal encima, para verse limpio.'),('Longko','Rangkül wiñotuy. Üñüm ka.','Volvieron los juncos. Los pájaros también.'),('Longko','Lewfü petu tremolelay. Welu mongeley.','El río todavía no está sano. Pero está vivo.')]
  +[('(Dungu · camino principal)',m,e) for m,e in re.findall(r"q\('([^']+)','([^']+)'",SRC('ch7.js'))]+[('(nombre del lugar)',m,e) for m,e in re.findall(r"name:'([^']+)',g:\{es:'([^']+)'",SRC('ch7.js'))]),
 ('23 Finales','Los finales de los jefes (nuevo, sin revisar): lo que dice el juego mientras cada uno se transforma. Los de Don Ruperto y Doña Taladra no cambian; los de Doña Sequía y el Dr. Mercurio tienen líneas nuevas en sus pestañas (19 y 21)',
  [('(final) '+k,m,e) for k,body in re.findall(r"(\w+):(\[\[.*?\]\])",SRC('ends.js').split('const END9={')[1].split('function endSay')[0]) for m,e in re.findall(r"\['([^']+)','([^']+)'\]",body)]),
 ('24 Mawida miñche','Capítulo 8 · el precio del paraíso (nuevo, sin revisar): el jardín de Varela, las cinco maravillas y lo que falta en cada una, el yuyo, la oferta, Don Perfecto, la respuesta de los cuatro lofs y el pron füw',
  [r for r in lines(re.sub(r'L\((K|V|o\.n),',lambda m:"L('"+{'K':'Ingeniera / Jardinero','V':'Alejandro Varela','o.n':'(un lof)'}[m[1]]+"',",SRC('ch8.js'))) if '{' not in r[1]]+[('(opción)',m,e) for m,e in re.findall(r"\{m:'([^']+)',g:gl\('([^']+)'\)",SRC('ch8.js'))]+[('(opción · qué falta)',m,e) for m,e in re.findall(r"\{m:'([^']+)',es:'([^']+)'(?:,ok:1|,re:L)",SRC('ch8.js'))]+[('(menú)',m,e) for m,e in re.findall(r"choose\(\{m:'([^']+)',es:'([^']+)'\}",SRC('ch8.js'))]
  +[('(trawün · quién hace qué)',m,e) for m,e in re.findall(r"\['\w+','([^']+)','(¿[^']+)'\]",SRC('ch8.js'))]+[('(final) perfecto',m,e) for m,e in re.findall(r"\['([^']+)','([^']+)'\]",SRC('ch8.js').split('const C8END=[')[1].split(';')[0])]
  +args(SRC('ch8.js'),'BOSSARG.perfecto=[','Object.assign(SBA,{perfecto')+[('Don Perfecto','Fütra katrüwe wiñoy!','¡La gran podadora barre todo el mirador!'),('Don Perfecto','Don Perfecto liftuwi.','Se limpia con un pañito.')]
  +[('(Dungu · camino principal)',m,e) for m,e in re.findall(r"q\('([^']+)','([^']+)'",SRC('ch8.js'))]+[('(nombre del lugar)',m,e) for m,e in re.findall(r"name:'([^']+)',g:\{es:'([^']+)'",SRC('ch8.js'))]),
 ('25 Juegos','Los juegos y los encargos nuevos (sin revisar): el gran palin, los cantos para la radio (letras inventadas para el juego), las fotos, los nombres de lugares (inventados) y el awar kuden',
  [r for r in lines(re.sub(r'L\((K|W),',"L('(anciana / cantor / jugador)',",SRC('games.js'))) if '{' not in r[1] and not r[1].startswith('(')]+[('(opción)',m,e) for m,e in re.findall(r"\{m:'([^']+)',g:gl\('([^']+)'\)",SRC('games.js'))]+[('(menú)',m,e) for m,e in re.findall(r"choose\(\{m:'([^']+)',es:'([^']+)'\}",SRC('games.js'))]
  +[('(canto)',m,e) for m,e in re.findall(r"n:'([^']+)',es:'(El canto[^']+)'",SRC('games.js'))]+[('(canto · letra)',m,e) for m,e in re.findall(r"\['([^']+)','([^']+)'\]",SRC('games.js').split('const SONGS3=')[1].split('function songNotes')[0])]
  +[('(nombre de lugar)',m,e) for m,e in re.findall(r"n:'([^']+)',nes:'([^']+)'",SRC('games.js'))]+[('Kimche',m,e) for m,e in re.findall(r"c:\['([^']+)','([^']+)'\]",SRC('games.js'))]+[('(animal)',m,e) for m,e in re.findall(r"a:'\w+',m:'([^']+)',es:'([^']+)'",SRC('games.js'))]
  +[('(pantalla · palin)','Iñchiñ taiñ raya!','¡Raya para nosotros!'),('(pantalla · palin)','Wewiyiñ!','¡Ganamos!'),('(pantalla · palin)','Wewngeiñ...','Nos ganaron...'),('(pantalla · fotos)','Nengümüy! Ka kiñechi.','¡Se movió! Otra vez.'),('(pantalla · fotos)','Pengelay.','No se ve.'),('(pantalla · fotos)','Lefi!','¡Se escapó!'),('(pantalla · awar kuden)','Kom trür! +epu','Todas iguales: dos puntos'),('(pantalla · awar kuden)','Meli ka meli! +kiñe','Cuatro y cuatro: un punto')]),
 ('26 Enemigos nuevos','Dieciocho enemigos nuevos con el arte de Brandon (sin revisar): nombres y dónde viven, y el Fütra Buldoser. Consultar en especial si «chonchoñ», «anchümalleñ» y el viento («pod kürüf») deben aparecer como enemigos',
  [('(nombre)',m,e) for m,e in [('pod lamilla','alga tóxica de las jaulas de salmón'),('ñeweñ bolsa','red fantasma con bolsas'),('diesel dewü','ratón de escape diésel'),('motosierra','robot de tala'),('fuñapue diwmeñ','abejorro fumigador (fuñapue: veneno)'),('pañilwe che','hombre de fierro'),('chonchoñ','chonchón'),('anchümalleñ','anchimallén'),('fitruñ ülmen','el rico de humo'),('trufken che','hombre de ceniza'),('tubo pidwiñ','sanguijuela de desagüe'),('barril fotra','barro de petróleo con su barril'),('plastiko che','hombre de plástico'),('pod kürüf','viento sucio'),('fuñapue barril','escarabajo con barril de veneno'),('relave koynawe','jaiba de relave'),('papel ife','el que come papeles: trituradora de contratos'),('Fütra Buldoser','jefe secreto del Pewenentu')]]
  +[r for r in lines(SRC('foes18.js')) if '{' not in r[1]]+[('Fütra Buldoser','Fütra Buldoser kom rüngküntükufi!','¡Sube la pala y empuja a todos!'),('Fütra Buldoser','Fütra Buldoser petroleo pütokoy.','Bebe petróleo (recupera 14).')]),
 ('27 Capítulo 9','la bajada y el Corazón; Varela; el final (borradores, castellano de los personajes no mapuche marcado)',
  [r for r in lines(re.sub(r'L\((K|V|a\.who|C9A\[k\]\.who),',lambda m:"L('"+{'K':'Guardia','V':'Alejandro Varela'}.get(m[1],'(un lof)')+"',",SRC('ch9.js'))) if '{' not in r[1]]+[('(opción)',m,e) for m,e in re.findall(r"\{m:'([^']+)',g:gl\('([^']+)'\)",SRC('ch9.js'))]
  +[('(pregunta)',m,e) for m,e in re.findall(r"m:'([^']+)',es:'([¿¡][^']+)'",SRC('ch9.js').split('/* ---------- 5')[0])]+[('(el Silencio · frase con hueco)',m,e) for m,e in re.findall(r"pre:'([^']+)',es:'([^']+)'",SRC('ch9.js'))]
  +[('(el Silencio · opción)',m,e) for m,e in re.findall(r"\['([^']+)','([^']+)'(?:,1)?\]",SRC('ch9.js').split('const C9LOF=')[1].split('const c9Words')[0])]
  +[('(cable)',m,e) for t in re.findall(r"\['([^']+)','([^']+)','([^']+)','([^']+)'\]",SRC('ch9.js').split('const C9CABT=')[1].split('function c9Cable')[0]) for m,e in (t[:2],t[2:])]
  +[('(orden · opción y pista)',m,e) for t in re.findall(r"\['([^']+)','([^']+)','([^']+)','([^']+)'\]",SRC('ch9.js').split('function c9Station')[1].split('const C9V=')[0]) for m,e in (t[:2],t[2:])]
  +[('(voz del animal)',m,e) for t in re.findall(r"\['([^']+)','([^']+)','([^']+)','([^']+)'\]",SRC('ch9.js').split('const C9V=')[1].split('function c9Voice')[0]) for m,e in (t[:2],t[2:])]
  +[('(lof en el Corazón)',m,e) for m,e in re.findall(r"who:'[^']+',m:'([^']+)',es:'([^']+)'",SRC('ch9.js'))]
  +args(SRC('ch9.js'),'BOSSARG.varela=[','const C9HELP=')+[('(ayuda de los lofs)',m,e) for m,e in re.findall(r"\['(\w+: «[^']+)','([^']+)'",SRC('ch9.js'))]+[('Varela',m,e) for m,e in re.findall(r"'(Varela ñi makina[^']+)','([^']+)',ls",SRC('ch9.js'))]
  +[('(final) Varela',m,e) for m,e in re.findall(r"\['([^']+)','([^']+)'\]",SRC('ch9.js').split('const C9END=[')[1].split(';')[0])]
  +[('(Dungu · camino principal)',m,e) for m,e in re.findall(r"q\('([^']+)','([^']+)'",SRC('ch9.js'))]+[('(nombre del lugar)',m,e) for m,e in re.findall(r"name:'([^']+)',g:\{es:'([^']+)'",SRC('ch9.js'))]
  +[('(Dungu · camino principal)','Piwke ñi meli kellun küdawmün.','Trabajen con los cuatro lofs en el Corazón.'),('Longko','Amupemün. Iñchiñ inaleaiñ.','Vayan. Nosotros vamos detrás de ustedes.'),('(final · cuatro llaves)','Meli llafe müley. Küla rupa «may» piingün; kiñe rupa «no».','Hay cuatro llaves. Tres veces dijeron que sí, y una vez que no.'),
   ('(final · apagar de a poco)','Piwke doy ñochi trekay. Kom küyen ka kiñe lof kisu ñi pelom niey.','El Corazón late cada vez más lento. Cada mes, otro lof tiene su propia luz.'),('(orden)','Ko chew wüne tripakey?','¿De dónde sale primero el agua?'),('(orden)','Pütren mapu mew, chem wüne tremkey?','En la tierra quemada, ¿qué crece primero?'),('(orden)','Fey wüla?','¿Y después?'),('(animales)','Iney am?','¿Quién es?'),('(luz)','Kom ruka pelomi!','¡Todas las casas están encendidas!'),('(créditos)','Dewmafe / Mapuche ñi pin / Chaltu may, pu mapudungufe','Autor / Dichos mapuche / Gracias, hablantes')]),
 ('28 Lugares secretos','cinco lugares escondidos, sus jefes secretos y las voces guardadas (borradores)',
  [r for r in lines(re.sub(r'L\((A|e\.label),',lambda m:"L('"+{'A':'Archivera'}.get(m[1],'(jefe)')+"',",SRC('secrets.js'))) if '{' not in r[1]]
  +[('(voz del archivo)',q[1],q[2]) for q in re.findall(r"\['(Kiñe \w+)','([^']+)','([^']+)','\w+'\]",SRC('secrets.js'))]+[('(papel de la tierra)',m,e) for m,e in re.findall(r"\['(«[^']+)','(«[^']+)'\]",SRC('secrets.js'))]
  +[('(tiza en la mina)',m,e) for m,e in re.findall(r"\['(?:right|up|left|down)','([^']+)','([^']+)'\]",SRC('secrets.js'))]+[('Radiofe · pista',m,e) for m,e in re.findall(r"(?:wapi|kuyul|litio|papel):\['([^']+)','([^']+)'\]",SRC('secrets.js').split('const SCLUE=')[1].split('};')[0])]
  +[('(jefe vencido)',m,e) for t in re.findall(r"\['([^']+)','([^']+)','\w+','([^']+)','([^']+)',\(\)",SRC('secrets.js')) for m,e in (t[:2],t[2:])]
  +[('(pregunta)',m,e) for m,e in re.findall(r"choose\(\{m:'([^']+)',es:'([^']+)'",SRC('secrets.js'))]+[('(opción)',m,e) for m,e in re.findall(r"\{m:'([^']+)',g:gl\('([^']+)'\)",SRC('secrets.js'))]
  +[('(partes del cuerpo)',m,e) for m,e in (('pel','el cuello'),('müpü','el ala'),('külen','la cola'),('namun','la pata'),('Lame','lobo marino'),('Kaukaw','gaviota'),('Yeku','cormorán'),('Fütra challwa','pez grande'))]
  +args(SRC('secrets.js'),'BOSSARG.tromu=[','WEND.tromu=')+[('(final) Fütra Tromü',m,e) for m,e in re.findall(r"\['([^']+)','([^']+)'\]",SRC('secrets.js').split('WEND.tromu=')[1].split(';\n')[0])]
  +[('(final) '+k,m,e) for k in('fnewen','kuyulm','chadikoy') for m,e in re.findall(r"\['([^']+)','([^']+)'\]",SRC('ends.js').split('\n  '+k+':')[1].split(']],')[0]+']')]
  +[('(ataque)',m,e) for m,e in re.findall(r"'([^']+)','(¡[^']+)',ls",SRC('secrets.js'))]+[('(ataque)',"Ñeweñ mew trarüley Kallfüray!","¡Kallfüray queda enredada!"),('(contraseña)','Petu mongeley taiñ kewün.','Nuestra lengua todavía vive.')]
  +[('(equipo)',m,e) for m,e in re.findall(r"\{m:'([^']+)',es:'([^']+)',p:0",SRC('secrets.js'))]+[('(nombre del lugar)',m,e) for m,e in re.findall(r"name:'([^']+)',g:\{es:'([^']+)'",SRC('secrets.js'))]
  +[('(nombre de jefe)',m,e) for m,e in (('Fütra Ñeweñ','La gran red (red fantasma)'),('Kuyul Makina','La máquina de carbón'),('Chadi Koynawe','El cangrejo de sal (y de litio)'),('Fütra Tromü','La gran nube (NubeAustral)'))]),
 ('29 La torre viva','el final del capítulo 9: la torre, sus cuatro órganos, la subida y los gritos (borradores)',
  [r for r in lines(re.sub(r"L\((V|A\.who|n\[0\]|e\.label),",lambda m:"L('"+{'V':'Alejandro Varela','A.who':'(quien ayuda)','n[0]':'(trabajador)'}.get(m[1],'(jefe)')+"',",SRC('tower.js'))) if '{' not in r[1]]
  +[('(quien ayuda en cada piso)',m,e) for t in re.findall(r"ls:\['([^']+)','([^']+)'\],h:\['([^']+)','([^']+)'\]",SRC('tower.js')) for m,e in (t[:2],t[2:])]
  +[('(grito en la subida)',m,e) for m,e in re.findall(r"(?:'-1'|1|0|g):\['([^']+)','([^']+)'\]",SRC('tower.js').split('const TSH=')[1].split('};')[0])]
  +[('(apellido: '+n+')',m,e) for n,m,e in re.findall(r"\['(\w+)','([^']+)','([^']+)',\[",SRC('tower.js').split('const TNAME=')[1].split('const TWIND')[0])]
  +[('(apellido · opción falsa)',m,e) for m,e in re.findall(r"\['([^']+)','([^']+)'\]",SRC('tower.js').split('const TNAME=')[1].split('const TWIND')[0])]
  +[('(viento de los pulmones)',m,e) for m,e in re.findall(r"\['([^']+)','([^']+)','(?:pikun|willi|puel|lafken)'\]",SRC('tower.js'))]
  +[('(respuesta a los ojos)',m,e) for m,e in re.findall(r"\['([^']+)','([^']+)'(?:,1)?\]",SRC('tower.js').split('const TEYE=')[1].split('const tRow17')[0]) if e!='TSP']
  +[('(pregunta)',m,e) for m,e in re.findall(r"m:'([^']+)',es:'([¿¡][^']+)'",SRC('tower.js').split('/* ============================================================ the battles')[0])]
  +[('(puerta abierta)',m,e) for m,e in re.findall(r"\['([^']+)','([^']+)'\]",SRC('tower.js').split('const TWON=')[1].split('function tUp')[0])]
  +args(SRC('tower.js'),'Object.assign(BOSSARG,{','const TEND=')
  +[('(final)',m,e) for m,e in re.findall(r"\['([^']+)','([^']+)'\]",SRC('tower.js').split('const TEND=')[1].split('/* the head falls')[0])]
  +[('(ataque)',re.sub(r"'\+n\+' ?|' ?\+n\+'",'Kallfüray ',m).strip().strip("'"),re.sub(r"'\+n\+'",'Kallfüray',e).strip("'")) for m,e in re.findall(r"n=>('?(?:[^',]|'\+n\+')+'?),n=>('?(?:[^',]|'\+n\+'|,)+')",SRC('tower.js'))]
  +[('(ataque)',m,e) for m,e in re.findall(r"T,[\d.]+,'([^']+)','(¡[^']+|Los[^']+)',ls",SRC('tower.js'))]+[('(ataque)','Fütra Ponon kom kürüf neyüy...','Los pulmones toman todo el aire. ¡Va a soplar!'),('(ataque)','Fütra Longko ka kiñe trokiñ iy.','La cabeza se come otro piso.')]
  +[('(nombre del lugar)',m,e) for m,e in re.findall(r"name:'([^']+)',g:\{es:'([^']+)'",SRC('tower.js'))]+[('(nombre)',m,e) for m,e in (('Mongelechi ruka','La torre viva (casa que vive)'),('Fütra Wün','La gran boca'),('Fütra Ponon','Los grandes pulmones'),('Fütra Nge','El gran ojo'),('Fütra Longko','La gran cabeza'),('Mongelechi ruka püramün.','Suban la torre viva.'),('Püruaiñ!','(al llegar arriba) ¡Subimos!'))]),
]
# de-duplicate within stage; drop from later stages what an earlier one already has
seen=set()
for i,(name,desc,rows) in enumerate(STAGES):
    out=[];
    for r in rows:
        k=(r[1],r[2])
        if k in seen:continue
        seen.add(k);out.append(r)
    STAGES[i]=(name,desc,out)
# battle: the words of power
import re as _re
wsrc=SRC('state.js');gen=[]
for m in _re.finditer(r"(\w+):\{m:'([^']+)',say:\[([^\]]*)\],es:'([^']+)',kind",wsrc):
    forms=[x.strip("'") for x in m.group(3).split(',')]
    gen.append(('(newen dungu: menú · 2s · 2d · 2p)',' · '.join([m.group(2)]+forms),m.group(4)))
STAGES[6]=(STAGES[6][0],STAGES[6][1],STAGES[6][2]+gen)
# carry over Brandon's finished review: rows whose text already carries his correction are marked OK
import sys
from endings_i import conv   # a workbook from before Dec 25 writes -ymi, -yngu...; the game writes -imi, -ingu: marks are matched in the new spelling
CARRY={}
if len(sys.argv)>1:
    from openpyxl import load_workbook as _lw
    _wb=_lw(sys.argv[1])
    for _n in _wb.sheetnames:
        if _n=='Resumen':continue
        for r in _wb[_n].iter_rows(min_row=5,values_only=True):
            idx,who,m,es,ctx,est,corr,nota=(list(r)+[None]*8)[:8]
            if not m or not est:continue
            key=(corr or m).strip() if est=='Corregir' else m.strip()
            key=conv(key);CARRY[key]=(est if est!='Corregir' else 'OK',nota);CARRY[key.rstrip('.!')]=CARRY[key]
            if 'ürkütuymi/mu/mün' in key:CARRY['Inaltu kütral mew ürkütuymi/ürkütuymu/ürkütuymün. Wiñotuay kom tami/tamu/tamün newen ka guardangekey tami/tamu/tamün femün.']=CARRY[key]
HDR=['#','Hablante','Mapudungun','Glosa (castellano)','Contexto','Estado','Corrección','Nota']
thin=Side(style='thin',color='BBBBBB');BD=Border(left=thin,right=thin,top=thin,bottom=thin)
def sheet(wb,name,desc,rows):
    ws=wb.create_sheet(name[:31]);ws.sheet_properties.tabColor='2F8D4A'
    ws['A1']=name+' · '+desc;ws['A1'].font=Font(name='Arial',bold=True,size=12,color='1E5A32')
    ws['A2']='Marca Estado en cada fila (OK / Corregir / Duda); escribe la forma correcta en Corrección. Solo las columnas F–H se rellenan; el resto viene del código.';ws['A2'].font=Font(name='Arial',italic=True,size=9,color='555555')
    for j,h in enumerate(HDR,1):
        c=ws.cell(row=4,column=j,value=h);c.font=Font(name='Arial',bold=True,color='FFFFFF');c.fill=PatternFill('solid',fgColor='2F8D4A');c.alignment=Alignment(vertical='center',wrap_text=True);c.border=BD
    for i,(who,mm,es) in enumerate(rows,1):
        r=4+i;cv=CARRY.get(mm.strip()) or CARRY.get(mm.strip().rstrip('.!'));vals=[i,who,mm,es,'',cv[0] if cv else '','',(cv[1] or '') if cv else '']
        for j,v in enumerate(vals,1):
            c=ws.cell(row=r,column=j,value=v);c.font=Font(name='Arial',size=10);c.alignment=Alignment(wrap_text=True,vertical='top');c.border=BD
        for j in (6,7,8):ws.cell(row=r,column=j).fill=PatternFill('solid',fgColor='FFFFE0')
    n=len(rows)
    dv=DataValidation(type='list',formula1='"OK,Corregir,Duda"',allow_blank=True);ws.add_data_validation(dv);dv.add(f'F5:F{4+n}')
    for col,w in zip('ABCDEFGH',[5,18,52,52,22,11,40,30]):ws.column_dimensions[col].width=w
    ws.freeze_panes='A5'
    return n
def build(path,stages):
    wb=Workbook();ws=wb.active;ws.title='Resumen'
    ws['A1']='Petu Mongeleiñ · revisión del mapudungun';ws['A1'].font=Font(name='Arial',bold=True,size=14,color='1E5A32')
    ws['A2']='Generado desde src/*.js por tools/review_xlsx.py. Las filas marcadas OK ya llevan las correcciones de Brandon; las demás están sin revisar. Las palabras de poder están en la hoja 6 Batalla.';ws['A2'].font=Font(name='Arial',italic=True,size=9)
    for j,h in enumerate(['Etapa','Líneas','OK','Corregir','Duda','Sin revisar'],1):
        c=ws.cell(row=4,column=j,value=h);c.font=Font(name='Arial',bold=True,color='FFFFFF');c.fill=PatternFill('solid',fgColor='2F8D4A');c.border=BD
    for i,(name,desc,rows) in enumerate(stages):
        n=sheet(wb,name,desc,rows);r=5+i;sn="'"+name[:31]+"'"
        ws.cell(row=r,column=1,value=name);ws.cell(row=r,column=2,value=f'=COUNTA({sn}!C5:C{4+n})')
        ws.cell(row=r,column=3,value=f'=COUNTIF({sn}!F5:F{4+n},"OK")');ws.cell(row=r,column=4,value=f'=COUNTIF({sn}!F5:F{4+n},"Corregir")')
        ws.cell(row=r,column=5,value=f'=COUNTIF({sn}!F5:F{4+n},"Duda")');ws.cell(row=r,column=6,value=f'=B{r}-C{r}-D{r}-E{r}')
        for j in range(1,7):ws.cell(row=r,column=j).font=Font(name='Arial',size=10);ws.cell(row=r,column=j).border=BD
    R=5+len(stages);ws.cell(row=R,column=1,value='Total').font=Font(name='Arial',bold=True)
    for j,col in zip(range(2,7),'BCDEF'):ws.cell(row=R,column=j,value=f'=SUM({col}5:{col}{R-1})').font=Font(name='Arial',bold=True)
    for col,w in zip('ABCDEF',[22,10,10,12,10,12]):ws.column_dimensions[col].width=w
    wb.save(path)
os.makedirs(os.path.join(ROOT,'docs'),exist_ok=True)
build(os.path.join(ROOT,'docs','review_all.xlsx'),STAGES)
for name,desc,rows in STAGES:
    build(os.path.join(ROOT,'docs','review_'+name.split(' ',1)[1].lower().replace('ü','u').replace('ú','u')+'.xlsx'),[(name,desc,rows)])
for name,desc,rows in STAGES:print(name,len(rows))
