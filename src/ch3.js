/* ============================================================
   CHAPTER 3 · WENTECHE MAPU: THE SMOKE OVER TEMUKO (Dec 2026; story bible, "3 · Wenteche mapu")
   Arrive, listen, trawün, act, restore, alliance.  El Barón del Humo's "Planta Energía Limpia" burns Temuko's rubbish;
   the smoke settles on Lof Rüpükura.  The party listens to four people, and what they heard decides what they can put
   forward at the trawün.  The community decides, not the party: each path changes what happens at the plant.
   Küyen joins.  Flags, in order: c3 (the map in Doña Taladra's papers), c3_lonko, c3_work / c3_papay / c3_kuyen (heard),
   c3_plan = 'a' close it now, 'b' work first, 'c' show the city, free3, c3_seed 1..2, c3_done.
   Every line of Mapudungun is a draft for review (docs/review_all.xlsx, tab 17).
   ============================================================ */
LOOKS.kuyen=LOOKS.kuyen||Object.assign({},LOOKS.vecino);
Object.assign(ET,{baron:{name:'Barón del Humo',hp:480,atk:21,xp:160,gold:[150,150],boss:1,bs:88,human:1,shield:3}});
Object.assign(GEAR,{trarikuwu:{m:'trariküwü',es:'pulsera tejida de Rüpükura: +4 de vida y defensa +1 para todos',p:0,nobuy:1}});
{const old=mStats;mStats=function(id){const s=old(id);if(S.gear.trarikuwu){s.max+=4;s.def+=1}return s}}

/* ---------- the maps: the hill, the yard, the furnace hall ---------- */
Object.assign(MAPS,{
c3_loma:{lv:[10,4],name:'Lüfchi wingkul',g:{es:'El cerro quemado, camino a la planta'},floor:'a',bg:'field',song:'nagG',pal:'ash',trees:'koyam',region:'wenteche',
 rows:['TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
       'TaaahaaahaaaTTaaaahaaaaaaahaahaaaT',
       'TaCaaaaaaaaaahaaaaaaajaaaaaaaahaaT',
       'ThaaajaaaahaaaaaahaaaaaaahaaaaaaaT',
       'TaaaaaaaaaaaaaaaaaaaaaaaaaaaIaaaaT',
       'Taahaaaa=========aaaajaa==========',
       '=========aaahaaa=========aaaahaaaT',
       'TaaaajaaaaaaaaaaaaaaaaaaaaaaaaaahT',
       'ThaaaaaaahaaaajaaahaaaahaaaaajaaaT',
       'TaaahaaaaaaaaaaaaaaaaaaaaahaaaaaaT',
       'TaaaaaaahaaaahaaaaaaahTTaaaaaaCahT',
       'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'],
 edges:{left:{to:'wallmapu',x:0,y:0},right:{to:'c3_patio',x:1,y:7,req:'c3_kamion',reqMsg:[L('','Kamion rüpü mew müley.','El camión de la basura bloquea el camino.')]}},
 signs:{'28,4':[L('','PLANTA ENERGÍA LIMPIA · UN PROYECTO NUEVO AMANECER','(El cartel está en castellano.) Está cubierto de ceniza.'),L('Kallfüray','«Limpia» pi. Welu wirin ka takuley trufken mew.','Dice «limpia». Pero hasta el letrero está tapado de ceniza.')]},
 chests:{'2,2':'c3_c1','30,10':'c3_c2'},
 ents:[{id:'c3_bomb',kind:'npc',look:'vecino',x:6,y:4,dir:'down',fixed:1,talk:()=>bomberoTalk(),bub:['¡Agua!']},
   {kind:'enemy',x:12,y:7,party:['trufken','pichitrufken','pichitrufken']},
   {kind:'enemy',x:19,y:3,party:['trufken','trufken']},
   {kind:'enemy',x:24,y:9,party:['dron','trufken','pichitrufken']},
   {kind:'enemy',x:31,y:5,fixed:1,party:['kamion','guardia2','pichitrufken'],mini:1,flag:'c3_kamion',
     pre:[L('Guardia','Fentren basura küpaliyiñ! Rüpü nülamün!','¡Traemos mucha basura! ¡Abran el camino!'),L('Küyen','Ese camión no trae ni patente. Ñüküf... ¿cómo era?','(casi todo en castellano)'),L('Nawel','«Ñüküfkülenge!»','«¡Quédate quieto!»')]}]},
c3_patio:{lv:[11,4],name:'Planta Energía Limpia',g:{es:'El patio: la basura de toda la ciudad'},floor:',',bg:'field',song:'ngoy',pal:'ash',pave:1,region:'wenteche',
 rows:['9999999999999999999999999999999999',
       '9,7777,,,,,rrrr,,,,,9,,,,,,7777,,9',
       '9,7777,,,,,,rr,,,,,,9,,C,,,7777,,9',
       '9,,,V,,,,,,,,,,,,,,,9,,,,,,7777,,9',
       '9,,,,,,,,7777,,,,V,,99999,,,,,,,,9',
       '9,,,,,,,,7777,,,,,,,,,,,9,,,,,,,,9',
       '9,,rrrr,,,,,,,,,,,,,,,,,G,,,,,,,,9',
       '=========================G========',
       '9,,rrr,,,,,,,,,rrrr,,,,,G,,,,,,,,9',
       '9,,,,,,,,,,,,,,,rr,,,,,,9,,,,,,,,9',
       '9,7777,,,V,,,,,,,,,,,,,,9,,,rrrr,9',
       '9,7777,,,,,,,,,,,,,,rrrr999999,,,9',
       '9,,,,,,,,,,,C,,,,,,,,,,,,,,,,9,,,9',
       '9999999999999999999999999999999999'].map((r,y)=>y===7?'========================G=========':r),
 edges:{left:{to:'c3_loma',x:32,y:5},right:{to:'c3_horno',x:1,y:7}},gateMsg:[L('','Kiñe malal. Küla tablero ñüküfle, nülayay.','Una reja. Se abrirá cuando los tres tableros estén apagados.')],
 chests:{'23,2':'c3_c3','12,12':'c3_c4'},
 ents:[{kind:'enemy',x:12,y:6,party:['operario','dron'],human:1},
   {kind:'enemy',x:7,y:9,party:['trufken','pichitrufken']},
   {kind:'enemy',x:19,y:9,party:['guardia2','operario'],human:1},
   {kind:'enemy',x:29,y:5,party:['dron','dron','trufken']}]},
c3_horno:{lv:[12,4],name:'Fütra kütral',g:{es:'La sala del horno'},floor:',',bg:'field',song:'ngoy',pal:'ash',pave:1,region:'wenteche',
 rows:['999999999999999999999999999999',
       '9,7777777,,,,,,,,,7777777777,9',
       '9,7777777,,,,,,,,,7777777777,9',
       '9,7777777,,,,,,,,,7777777777,9',
       '9,,,,,,,,,,,,,,,,,,,,,,,,,,,,9',
       '9,,,rrrr,,,,,,,,,,,,,,rrrr,,,9',
       '9,,,,,,,,,,,,,,,,,,,,,,,,,,,,9',
       '==============================',
       '9,,,,,,,,,,,,,,,,,,,,,,,,,,,,9',
       '9,,rrr,,,,,,,,,,,,,,,rrr,,,C,9',
       '9,,,,,,,,,,,,,,,,,,,,,,,,,,,,9',
       '999999999999999999999999999999'].map((r,y)=>y===7?r.slice(0,-1)+'9':r),
 edges:{left:{to:'c3_patio',x:32,y:7}},
 chests:{'27,9':'c3_c5'},
 ents:[{kind:'enemy',x:9,y:5,party:['trufken','trufken','pichitrufken']},
   {kind:'enemy',x:14,y:9,party:['guardia2','dron','operario'],human:1},
   {kind:'enemy',x:22,y:7,fixed:1,party:['baron','trufken'],boss:1,flag:'free3',pre:[
     L('Barón del Humo','Cof, cof! Mari mari, pu weche! Küme kürüf, felelay? Jojojo!','¡Cof, cof! ¡Hola, jóvenes! Buen aire, ¿no? ¡Jojojo!'),
     L('Kallfüray','Kürüf ngewelay tüfa mew: fitruñ müten. Pichikeche küme neyentulay.','Aquí ya no hay aire: solo humo. Los niños no respiran bien.'),
     L('Barón del Humo','Fitruñ? «Energía limpia» pingey tüfa! Don Alejandro Varela femngechi feypi!','¿Humo? ¡Esto se llama «energía limpia»! ¡Así lo dijo Don Alejandro Varela!'),
     L('Küyen','Tengo todos sus planos, Barón. Kom dungu nien.','(en castellano y mapudungun) «Lo tengo todo.»'),
     L('Nawel','Kewalayafiyiñ. Lof dulliy ñi dungu: tüfa planta nürüfngeay.','No vamos a pelear con él. El lof ya decidió: esta planta se va a cerrar.')]}]}});
for(const k of ['c3_loma','c3_patio','c3_horno']){const m=MAPS[k];m.w=m.rows[0].length;m.h=m.rows.length;MAPROWS[k]=m.rows}
/* the way in from the world map; closed until the trawün */
MAPS.wallmapu.enter[WP('c3_loma')]={to:'c3_loma',x:1,y:6,dir:'right',req:'c3_plan',reqMsg:()=>[
  L('','PLANTA ENERGÍA LIMPIA · PROHIBIDO EL PASO','(El cartel está en castellano.) Una chimenea echa humo negro sobre Temuco.'),
  S.flags.c3?L('Kallfüray','Wüne Rüpükura mew trawüaiñ. Feymew konaiñ.','Primero nos reunimos en Rüpükura. Después entramos.'):L('Kallfüray','Petu konlayaiñ. Ka dungu wüne dewmayaiñ.','Todavía no entramos. Primero terminaremos lo otro.')]};
MAPS.wallmapu.signs[WP('c3_loma_sign')]=[L('','PLANTA ENERGÍA LIMPIA · NUEVO AMANECER','(El cartel está en castellano.)')];
{const d=ZDOOR3();MAPS.c3_loma.edges.left.x=d[0];MAPS.c3_loma.edges.left.y=d[1]}
function ZDOOR3(){const [x,y]=WORLDPTS.c3_loma;return [x-1,y]}

/* ---------- the smoke: over the lofs, the city and the map around Temuko, until the plant stops ---------- */
const SMOKY={l_rupukura:1,c_temuko:.9,l_pailawe:.6,l_kulonko:.45,c3_loma:1,c3_patio:1,c3_horno:1};
function smokeHaze(c,cx,cy){
  if(S.flags.free3||!M)return;let k=SMOKY[CUR]||0;
  if(M.world){const [px,py]=WORLDPTS.c3_loma,d=Math.hypot(P.fx-px,(P.fy-py)*1.1);k=Math.max(0,Math.min(1,(24-d)/14));
    if(d<26){const X=px*T-cx+4,Y=(py-2)*T-cy+VY;for(let i=0;i<9;i++){const ph=((frame*.6+i*26)%234)/234;ell(c,X+Math.sin(ph*5+i)*5+ph*34,Y-ph*88,6+ph*26,5+ph*17,'rgba(40,36,42,'+(.75*(1-ph)).toFixed(2)+')')}}}
  if(k<=0)return;
  for(let i=0;i<9;i++){const fx=((i*61+frame*(.12+(i%3)*.07))%(LW+140))-70,fy=VY+((i*47)%LH);ell(c,fx,fy,48+(i%3)*14,15+(i%2)*7,'rgba(66,58,58,'+(.34*k).toFixed(3)+')')}
  c.fillStyle='rgba(92,70,54,'+(.36*k).toFixed(3)+')';c.fillRect(0,VY,LW,VH);
  for(let i=0;i<14;i++){const x=(i*37+Math.sin((frame+i*40)/50)*9+LW)%LW,y=VY+((frame*(.22+(i%4)*.07)+i*29)%LH);R(c,Math.round(x),Math.round(y),1,1,'rgba(200,196,192,'+(.55*k).toFixed(2)+')')}}   /* falling ash */

/* ---------- pictures: rubbish heaps ('r'), the control panels, a tall chimney ---------- */
const C3PIC={};
function heapPic(v){const k='h'+v;if(C3PIC[k])return C3PIC[k];const [cv,c]=mk(22,20),O='#1a1416',BAG=['#2c2a34','#3a3846','#25303a'],BIT=['#d8c8a0','#c04838','#3a78b0','#e0b040','#8ab070','#e8e4dc','#8a5a34'];
  const bag=(x,y,rx,ry,col)=>{ell(c,x,y,rx+1,ry+1,O);ell(c,x,y,rx,ry,col);ell(c,x-rx*.35,y-ry*.4,rx*.4,ry*.3,'#5c5a6c')};
  bag(6,14,5,4,BAG[v%3]);bag(15,14,6,4.5,BAG[(v+1)%3]);bag(10,8,6,5,BAG[(v+2)%3]);R(c,9,2,3,2,O);R(c,10,1,1,2,'#5c5a6c');
  for(let i=0;i<11;i++){const x=1+Math.floor(h2(i,v,71)*18),y=5+Math.floor(h2(i,v,72)*13),w=2+Math.floor(h2(i,v,73)*3);if(y<11&&(x<5||x>14))continue;R(c,x-1,y-1,w+2,4,O);R(c,x,y,w,2,BIT[(i+v)%7]);R(c,x,y,w,1,'#f4f0e8')}
  return C3PIC[k]=cv}
function panelPic(on){const k='p'+on;if(C3PIC[k])return C3PIC[k];const [cv,c]=mk(24,22),O='#14161c';R(c,1,1,22,16,O);R(c,2,2,20,14,'#59616e');R(c,2,2,20,1,'#98a2b0');R(c,4,4,9,6,O);R(c,5,5,7,4,on?'#3a1a14':'#12281c');
  for(let i=0;i<7;i++)R(c,5+i,on?6+((i*5)%3):7,1,1,on?'#ff9040':'#58e090');R(c,15,4,5,3,on?'#e03828':'#5a2a28');R(c,15,4,5,1,on?'#ff8070':'#7a4440');R(c,15,9,2,2,'#e0b040');R(c,18,9,2,2,'#58a0d0');R(c,5,12,14,2,'#2c323c');R(c,5+(on?9:1),11,3,4,'#d8dce4');R(c,4,17,3,5,O);R(c,17,17,3,5,O);return C3PIC[k]=cv}
{const old=buildLayers;buildLayers=function(){old.apply(this,arguments);if(!M||M.region!=='wenteche'||!PROPS)return;
  for(let i=PROPS.length-1;i>=0;i--)if(PROPS[i].board)PROPS.splice(i,1);
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const ch=grid[y][x];
    if(ch==='r'){const cv=heapPic(Math.floor(h2(x,y,70)*4));PROPS.push({y:y+.85,cvs:cv,dx:x*T-3,dy:y*T-4,sh:[x*T+8,y*T+14,9,2]})}
    if(ch==='V'){const p=PANEL[x+','+y],done=S.flags['gate:'+CUR]||(p&&(S.c3seq||0)>=p.k),cv=panelPic(done?0:1);PROPS.push({y:y+.9,cvs:cv,dx:x*T-4,dy:y*T-6,sh:[x*T+8,y*T+15,10,2]})}}}}
/* ---------- 1 · the map among Doña Taladra's papers ---------- */
{const old=loadMap;loadMap=function(...a){const r=old.apply(this,a);
  if(S.flags.free1&&S.flags.free2&&!S.flags.c3&&!active&&['nlof','lafken','lof'].includes(CUR)){S.flags.c3=1;persist();
    say([L('Llankapan','Doña Taladra ñi papel mew kiñe mapa müley.','Entre los papeles de Doña Taladra hay un mapa.'),
      L('Llankapan','Salmonera ka forestal kiñe ñidol müten nieingu: «Nuevo Amanecer» pingey.','La salmonera y la forestal tienen un mismo dueño: se llama «Nuevo Amanecer».'),
      L('Llankapan','Ka müley ñi pu makina Temuko mew, Ralko mew, Ainil mew, Puelmapu mew.','También tiene máquinas en Temuco, en Ralco, en Valdivia y en Puelmapu.'),
      L('Nawel','Temuko mew? Tañi mapu tati! Fewla amuaiñ, fewla nentuafiyiñ!','¿En Temuco? ¡Esa es mi tierra! ¡Vamos ahora mismo, los sacamos ahora mismo!'),
      L('Kallfüray','Amuaiñ, Nawel. Welu wüne allkütuaiñ.','Vamos, Nawel. Pero primero escucharemos.'),
      L('','Rüpükura lof mew amumün, Temuko inafül.','Capítulo 3: vayan al lof Rüpükura, junto a Temuco. (El camino siempre se puede ver en el menú, en Dungu.)')])}
  if(CUR==='l_rupukura'||CUR==='c_temuko')c3People();
  if(CUR.startsWith('c3_')&&S.flags.c3_plan==='b')ents=ents.filter(e=>!e.human);                     /* the workers walked out: only machines, guards at the truck and ash are left */
  if(CUR==='c3_patio'&&S.flags.c3_plan==='b'&&!S.flags.free3)ents.push(c3npc({id:'c3_work2',look:'vecino',x:4,y:6,talk:()=>say(shutHint('Küdawfe')),bub:['Mari mari!']}));
  return r}}
const c3npc=o=>Object.assign({kind:'npc',dir:'down',fixed:1,fx:o.x,fy:o.y,ox:o.x,oy:o.y,cd:40,pi:0,wait:0,bt:0},o);

/* ---------- 2 · listening: Rüpükura and Temuko ---------- */
function c3spot(px,py){const m=M,g=grid.map(r=>r.slice()),R2=reachable(g,m.arrive[0],m.arrive[1]).filter(([x,y])=>y<m.h-3&&g[y][x]!=='='&&Math.abs(x-m.arrive[0])>1&&!entAt(x,y)&&!(x===P.x&&y===P.y));
  R2.sort((a,b)=>Math.abs(a[0]-px)+Math.abs(a[1]-py)-Math.abs(b[0]-px)-Math.abs(b[1]-py));return R2[0]||[px,py]}
function c3add(id,o,px,py){if(ents.some(e=>e.id===id))return;const [x,y]=c3spot(px,py);ents.push(c3npc(Object.assign({id,x,y},o)))}
function c3People(){const f=S.flags;if(!f.c3)return;
  if(CUR==='l_rupukura'){const lk=ents.find(e=>e.id==='l_rupukura_lonko');if(lk){lk.talk=()=>c3Lonko();lk.bub=c3LonkoWants()?['!']:null}
    c3add('c3_work',{look:'vecino',talk:()=>c3Work(),bub:f.c3_lonko&&!f.c3_work?['!']:null},8,12);
    c3add('c3_papay',{look:'nanaN',fem:1,talk:()=>c3Papay(),bub:(f.c3_lonko&&!f.c3_papay)||(f.free3&&f.c3_seed!==1&&!f.c3_done)?['!']:null},5,14);
    if(f.c3_done)for(let y=1;y<M.h-1;y++)for(let x=1;x<M.w-1;x++)if(MAPS.l_rupukura.rows[y][x]==='W')c3bloom(x,y)}
  if(CUR==='c_temuko'){if(!f.c3_plan)c3add('c3_kuyen',{look:'kuyen',fem:1,talk:()=>c3Kuyen(),bub:f.c3_kuyen?null:['!']},12,12);
    if(f.free3&&f.c3_seed)c3add('c3_feria',{look:'kuku',fem:1,talk:()=>c3Feria(),bub:f.c3_seed===1?['!']:null},21,18)}}
function c3bloom(x,y){}                                                                                  /* the garden's own wheat already shows; the smoke lifting does the rest */
const c3Heard=()=>['c3_work','c3_papay','c3_kuyen'].filter(k=>S.flags[k]).length;
const c3LonkoWants=()=>{const f=S.flags;return !f.c3_lonko||(!f.c3_plan&&c3Heard()>=2)||(f.c3_seed===3&&!f.c3_done)};
function c3Refresh(){persist();for(const id of ['l_rupukura_lonko','c3_work','c3_papay','c3_kuyen','c3_feria']){const e=ents.find(e=>e.id===id);if(!e)continue;const f=S.flags;
  e.bub=(id==='l_rupukura_lonko'?c3LonkoWants():id==='c3_work'?f.c3_lonko&&!f.c3_work:id==='c3_papay'?(f.c3_lonko&&!f.c3_papay)||(f.free3&&!f.c3_seed)||f.c3_seed===2:id==='c3_kuyen'?!f.c3_kuyen:f.c3_seed===1)?['!']:null}}
function c3Lonko(){const f=S.flags;
  if(f.c3_seed===3&&!f.c3_done)return c3Alliance();
  if(f.c3_done)return say([L('Longko','Allkütuimün, ka dunguimün. Ngoymalayaiñ.','Escucharon y hablaron. No lo olvidaremos.')]);
  if(f.free3)return say([L('Longko','Fitruñ ngewelay! Welu mapu petu trufkenküley. Papay eymün mew dunguay.','¡Ya no hay humo! Pero la tierra sigue llena de ceniza. La papay va a hablar con ustedes.')]);
  if(f.c3_plan)return say([L('Longko','Lof dulliy ñi dungu. Amumün planta mew: Temuko pikun püle müley.','El lof ya decidió. Vayan a la planta: está al norte de Temuco.')]);
  if(!f.c3_lonko){f.c3_lonko=1;return say([
    L('Longko','Mari mari, pu weche. Nawel, wiñotuimi!','Hola, jóvenes. ¡Nawel, volviste!'),
    L('Nawel','May, chaw. Chem fitruñ am tüfa?','Sí, padre. ¿Qué humo es este?'),
    L('Longko','«Planta Energía Limpia» pingey. Kiñe wentru küpalfi, «Barón del Humo» pingelu.','La llaman «Planta Energía Limpia». La trajo un hombre al que llaman «Barón del Humo».'),
    L('Longko','Temuko ñi basura kütraltukey kom antü, kom pun. Fitruñ tüfa mew nagkey.','Quema la basura de Temuco todo el día y toda la noche. El humo cae aquí.'),
    L('Nawel','Fewla nentuafiyiñ!','¡Lo sacamos ahora mismo!'),
    L('Longko','Petu no, Nawel. Wüne kom pu che allkütuafimi. Feymew trawüaiñ.','Todavía no, Nawel. Primero vas a escuchar a toda la gente. Después nos reuniremos.'),
    L('','Papay, küdawfe, ka Temuko mew kiñe weche domo: Küyen pingey.','Escuchen a la papay del huerto, al trabajador de la planta y, en Temuco, a una joven que se llama Küyen.')],c3Refresh)}
  const n=c3Heard();
  if(n<2){const left=[f.c3_papay?null:['papay','la papay del huerto'],f.c3_work?null:['küdawfe','el trabajador de la planta'],f.c3_kuyen?null:['Küyen, Temuko mew','Küyen, en Temuco']].filter(x=>x);
    return say([L('Longko','Petu allkütulaimün kom pu che.','Todavía no han escuchado a toda la gente.'),L('','Petu: '+left.map(x=>x[0]).join(', ')+'.','Falta escuchar a: '+left.map(x=>x[1]).join('; ')+'.')])}
  if(n<3)return say([L('Longko','Kiñe che petu dungulay. Fewla trawüaiñ, kam petu üngümaiñ?','Una persona todavía no ha hablado. ¿Nos reunimos ahora, o esperamos?')],
    ()=>choose({m:'Fewla trawüaiñ?',es:'¿Hacemos el trawün ahora? (lo que no escucharon no lo podrán proponer)'},[{m:'Petu üngümaiñ.',g:gl('Esperamos: falta escuchar a alguien'),v:0},{m:'Fewla trawüaiñ.',g:gl('Lo hacemos ahora'),v:1}],v=>{if(v)c3Trawun()},true,true));
  c3Trawun()}
function c3Work(){const f=S.flags;
  if(f.c3_done||f.free3)return say([L('Küdawfe','Fewla taiñ mapu mew küdawken. Pun mew chafowelan.','Ahora trabajo en nuestra tierra. De noche ya no toso.')]);
  if(f.c3_plan==='b')return say([L('Küdawfe','Kom küdawfe tripayiñ. Planta mew che ngewelay, makina müten.','Salimos todos los trabajadores. En la planta ya no hay gente, solo máquinas.')].concat(shutHint('Küdawfe')));
  if(f.c3_plan)return say([L('Küdawfe','Ñochi amumün. Tañi pu wenüy petu müley fey mew.','Vayan con cuidado. Mis compañeros todavía están allá.')].concat(shutHint('Küdawfe')));
  if(!f.c3_lonko)return say([L('Küdawfe','Mari mari. Umawtulan; kom pun küdawün.','Hola. No dormí; trabajé toda la noche.')]);
  f.c3_work=1;
  say([L('Küdawfe','Iñche planta mew küdawken. Küla pichikeche nien.','Yo trabajo en la planta. Tengo tres hijos.'),
    L('Küdawfe','Pun mew chafoken. Welu ka küdaw ngelay tüfa mew.','De noche toso. Pero aquí no hay otro trabajo.'),
    L('Küdawfe','Planta nürüfngele, chem mew mongeaiñ?','Si cierran la planta, ¿de qué vamos a vivir?'),
    L('Nawel','Tüfa kimlafun. Planta mew küdawkelu kayñe trokikefun.','Esto no lo sabía. Yo pensaba que los que trabajan en la planta eran mis enemigos.'),
    L('Küdawfe','Iñche tami peñi, Nawel.','Yo soy tu hermano, Nawel.')],c3Refresh)}
function c3Papay(){const f=S.flags;
  if(f.c3_done)return say([L('Papay','Lelinge: choyüy dengüll!','¡Mira: brotó el poroto!')]);
  if(f.c3_seed===3)return say([L('Papay','Kom nganiyiñ. Longko eymün mew küpa dunguy.','Ya sembramos todo. El longko quiere hablar con ustedes.')]);
  if(f.c3_seed===2){f.c3_seed=3;S.items.lawen+=2;return say([
    L('Papay','Awar, dengüll ka dawe! Kom nganafiyiñ.','¡Haba, poroto y quinoa! Vamos a sembrarlo todo.'),
    L('','Kom lof ngani: küdawfe, pichikeche, fücha che.','Todo el lof siembra: los trabajadores, los niños, los mayores.'),
    Object.assign(L('Papay','Trufken mew choyüay tukukan. Ñochi, welu choyüay.','De la ceniza va a brotar el huerto. Despacio, pero va a brotar.'),{fx:()=>sfx('lvl')}),
    L('Papay','Tüfa epu lawen yemün. Longko eymün mew küpa dunguy.','Lleven estos dos lawen. El longko quiere hablar con ustedes.')],c3Refresh)}
  if(f.c3_seed===1)return say([L('Papay','Temuko feria mew trafkintumün tañi fün.','Intercambien mis semillas en la feria de Temuco.')]);
  if(f.free3){f.c3_seed=1;return say([
    L('Papay','Wenu lifi! Tañi pu laku ka allküngetuy: küme neyentukey.','¡Se limpió el cielo! Mis nietos ya respiran bien.'),
    L('Papay','Welu mapu petu trufkenküley. We fün duamiyiñ.','Pero la tierra sigue con ceniza. Necesitamos semillas nuevas.'),
    L('Papay','Temuko feria mew trafkintu müleay. Tüfa tañi fün yemün, ka trafkintumün.','En la feria de Temuco va a haber un trafkintu, un intercambio de semillas. Lleven las mías e intercámbienlas.'),
    L('','(Papay ñi fün)','Reciben las semillas que la papay tenía guardadas.')],c3Refresh)}
  if(!f.c3_lonko)return say([L('Papay','Mari mari, pu weche. Longko mew dungumün wüne.','Hola, jóvenes. Primero hablen con el longko.')]);
  if(f.c3_plan)return say([L('Papay','Küme amumün. Fün petu elkanien.','Que les vaya bien. Todavía tengo semillas guardadas.')]);
  f.c3_papay=1;
  say([L('Papay','Tañi tukukan kom angküy. Trufken wenu mew nagkey, mawün reke.','Mi huerto se secó entero. La ceniza cae del cielo como lluvia.'),
    L('Papay','Tañi pu laku küme neyentulay. Kom pun chafokeingün.','Mis nietos no respiran bien. Tosen toda la noche.'),
    L('Rayen','Lawen elufiñ, papay. Welu fitruñ amule, lawen ta pepi mongeltulayafi.','Les doy lawen, papay. Pero si el humo sigue, el lawen no los va a poder sanar.'),
    L('Papay','Fün petu elkanien. Kiñe antü ka choyüay, piken.','Todavía tengo semillas guardadas. Un día van a brotar otra vez, digo yo.')].filter(l=>l.who!=='Rayen'||inRoster('rayen')),c3Refresh)}
function c3Kuyen(){const f=S.flags;
  if(f.c3_kuyen)return say([L('Küyen','Nos vemos en Rüpükura. Pewkayaiñ, ¿cierto? ¿Lo dije bien?','(en castellano y mapudungun) «Nos vemos.»'),L('Kallfüray','May. Küme pimi.','Sí. Lo dijiste bien.')]);
  f.c3_kuyen=1;
  say([L('Küyen','Mari mari... Eso es casi todo lo que sé. Soy Küyen, estudio ingeniería.','(en castellano)'),
    L('Kallfüray','Iñche Kallfüray. Planta mew ñi dungu kimnieimi, pingey.','Soy Kallfüray. Dicen que sabes algo de la planta.'),
    L('Küyen','Me metí en la red de la planta. ¿«Energía limpia»? Mentira. Fitruñ müten.','(en castellano y mapudungun) «Puro humo.»'),
    L('Küyen','Y los planos son de Nuevo Amanecer: los mismos de su salmonera y su forestal.','(en castellano)'),
    L('Kallfüray','Kimnieimi chumngechi ñi ñüküfümngeken tüfachi makina?','¿Sabes cómo se apaga esa máquina?'),
    L('Küyen','May. Tres tableros, en orden. Pero sola no puedo. Iñche... no: iñchiñ. ¿Así?','(en castellano y mapudungun) «Yo... no: nosotros.»'),
    L('Kallfüray','Femngechi: iñchiñ.','Así es: nosotros.')],c3Refresh)}

/* ---------- 3 · the trawün: the community decides ---------- */
function c3Trawun(){const f=S.flags;
  const opts=[{m:'Planta nürüfngepe fewla. Pichikeche küme neyentulay.',g:gl('Que la planta se cierre ahora. Los niños no respiran bien.'),v:'a',dis:!f.c3_papay},
    {m:'Wüne ka küdaw kintuaiñ, pu küdawfe iñchiñ. Feymew nürüfafiyiñ planta.',g:gl('Primero buscaremos otro trabajo, junto con los trabajadores. Después la cerraremos.'),v:'b',dis:!f.c3_work},
    {m:'Kom waria kimpe: Küyen ñi papel pengelafiyiñ.',g:gl('Que toda la ciudad lo sepa: mostremos los planos de Küyen.'),v:'c',dis:!f.c3_kuyen}];
  say([L('','Kom lof trawüy.','Todo el lof se reúne.'),L('Longko','Chem piimün, pu weche? Dungumün. Lof dulliay.','¿Qué dicen ustedes, jóvenes? Hablen. El lof va a decidir.')],
    ()=>choose({m:'Chem piaiñ?',es:'¿Qué propondremos? (solo pueden proponer lo que escucharon)'},opts,v=>{if(!v)return;f.c3_plan=v;
      const R1={a:[L('Papay','Feley. Tañi pu laku üngümlayay.','Así es. Mis nietos no pueden esperar.'),
          L('Küdawfe','Ka tañi pu yall? Chem iyaingün?','¿Y mis hijos? ¿Qué van a comer?'),
          L('Longko','Nürüfngeay planta. Welu küdawfe kisu mülewelayaingün: kom kelluafiyiñ.','La planta se cerrará. Pero los trabajadores no van a quedar solos: todos los ayudaremos.'),
          Object.assign(L('Papay','Tüfa küla lawen yemün: fitruñ mew duamyeaimün.','Lleven estos tres lawen: los van a necesitar en el humo.'),{fx:()=>{S.items.lawen+=3;sfx('pick')}})],
        b:[L('Küdawfe','Iñchiñ ka küpa tripayiñ fey mew. Tukukan mew küdawafuiñ, kom iñchiñ.','Nosotros también queremos salir de ahí. Podríamos trabajar en los huertos, todos juntos.'),
          L('Longko','Kümey. Wüle küdawfe planta mew konwelayaingün. Feymew nürüfngeay.','Bien. Mañana los trabajadores ya no van a entrar a la planta. Entonces se cerrará.'),
          Object.assign(L('Küdawfe','Kom küdawfe tripayaiñ. Makina ñi dungu ka kimeluwayiñ.','Saldremos todos los trabajadores. También les vamos a enseñar cómo funcionan las máquinas.'),{fx:()=>sfx('lvl')})],
        c:[L('Küyen','Ya lo subí todo. Kom waria kimi. O sea... kimay, ¿no? Futuro.','(en castellano y mapudungun) «Toda la ciudad lo sabe... lo sabrá.»'),
          L('Longko','Kümey. Dungu amuay waria mew. Feymew Barón kisu mületuay.','Bien. La noticia correrá por la ciudad. Entonces el Barón se va a quedar solo.'),
          Object.assign(L('','Barón ñi kiñe papel ñamüy!','¡El Barón perdió uno de sus papeles! (empieza la pelea con uno menos)'),{fx:()=>sfx('lvl')})]}[v];
      say(R1.concat([L('Nawel','Iñche kewan ayüfun. Welu tüfa kom taiñ dungu: femaiñ.','Yo quería pelear. Pero esta es la palabra de todos: así lo haremos.'),
        L('Küyen','Voy con ustedes. Alguien tiene que apagar esa cosa sin que explote.','(en castellano)'),
        Object.assign(L('','Küyen kellualu ngey.','Küyen se une. Su newen, «Nülan», abre las máquinas y les quita papeles a los jefes; su palabra es «Kümelkan».'),{fx:()=>{joinParty('kuyen');sfx('lvl')}}),
        L('','Planta mew amumün: Temuko pikun püle.','Vayan a la planta: está al norte de Temuco.')]),()=>{f.c3_kuyen=1;c3Refresh()})},true))}

/* ---------- 4 · the plant ---------- */
function bomberoTalk(){
  if(S.flags.free3)return say([L('Bombero','¡Se apagó! Dos años subiendo este cerro con baldes...','(en castellano)')]);
  if(S.flags.c3_bomb)return say([L('Bombero','Cuidado con la ceniza: se levanta sola.','(en castellano)')]);
  S.flags.c3_bomb=1;S.items.mudai+=2;persist();sfx('pick');
  say([L('Bombero','¡Cuidado! El cerro se prende con las chispas de la chimenea. Todas las semanas.','(en castellano)'),L('Bombero','Mi señora es de Külonko; me manda mudai. Llévense dos, que les hace más falta.','(en castellano)'),L('','Epu mudai!','Dos mudai.')])}
/* three panels, shut down in order: belt, fan, gas.  The order is told in Mapudungun, by a worker or by Küyen */
const PANEL={'4,3':{k:3,m:'GAS',es:'Tablero del gas'},'17,4':{k:1,m:'CINTA',es:'Tablero de la cinta que lleva la basura al horno'},'9,10':{k:2,m:'VENTILADOR',es:'Tablero del ventilador que sopla el fuego'}};
const shutHint=w=>[L(w,'Wüne ñüküfümngekey basura yekelu. Feymew kürüf küpalkelu. Inangechi, gas.','Primero se apaga lo que lleva la basura. Después, lo que trae el aire. Al final, el gas.')];
function panelTouch(k){const p=PANEL[k];if(!p)return false;
  if(S.flags['gate:c3_patio'])return say([L('','Ñüküfküley.','Está apagado.')]),true;
  const n=S.c3seq||0;
  if(!n&&!S.flags.c3_hint){S.flags.c3_hint=1;return say([L('Küyen','Tres tableros. El orden está en mapudungun; un trabajador lo dejó escrito en la pared. Léelo tú.','(en castellano)')].concat(shutHint('(wirin)'))),true}
  choose({m:p.m,es:p.es+'. ¿Lo apagan?'},[{m:'May, ñüküfümafiyiñ.',g:gl('Sí, lo apagamos'),v:1},{m:'Petu no.',g:gl('Todavía no'),v:0}],v=>{if(!v)return;
    if(p.k!==n+1){S.c3seq=0;buildLayers();sfx('bad');persist();return say([L('','ALARMA! ALARMA!','¡No era ese! Suena la alarma y todo vuelve a encenderse.')],()=>startBattle(S.flags.c3_plan==='b'?['dron','dron']:['guardia2','dron'],{lv:[11,4]}))}
    S.c3seq=n+1;sfx('door');
    buildLayers();if(p.k<3){persist();return say([L('',p.m+' ñüküfi.',p.k===1?'La cinta se detiene. ¿Y ahora?':'El ventilador se detiene. Falta uno.')])}
    S.flags['gate:c3_patio']=1;for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)if(grid[y][x]==='G')grid[y][x]=M.floor;buildLayers();persist();sfx('lvl');
    say([L('Küyen','¡Listo! La reja se abre sola cuando no hay gas. Ñüküfi. ¡Ñüküfi!','(en castellano y mapudungun) «¡Se calló!»'),L('Nawel','Küme küdawimi, lamngen.','Buen trabajo, hermana.')])},true,true);return true}
{const old=interact;interact=function(){if(CUR==='c3_patio'){const [dx,dy]=DV[P.dir];if(panelTouch((P.x+dx)+','+(P.y+dy)))return}
  if(M.region==='wenteche'){const [dx,dy]=DV[P.dir];if(grid[P.y+dy]&&grid[P.y+dy][P.x+dx]==='r')return say([L('','Basura, kom Temuko mew küpalu.','Basura traída de todo Temuco: esperando el horno.')])}return old.apply(this,arguments)}}
{const old=openChest2;openChest2=function(x,y,what){
  const T3={c3_c1:()=>{S.items.lawen+=2;S.items.mudai+=1;return L('','Epu lawen ka kiñe mudai!','Dos lawen y un mudai.')},
    c3_c2:()=>{S.gold+=80;return L('','Pura mari ngülliw!','Ochenta ngülliw.')},
    c3_c3:()=>{S.items.merken+=4;S.items.charki+=3;return L('','Meli merkeñ ka küla charki!','Cuatro merkeñ y tres charki.')},
    c3_c4:()=>{S.gold+=60;S.items.kofke+=2;return L('','Kayu mari ngülliw ka epu kofke!','Sesenta ngülliw y dos kofke.')},
    c3_c5:()=>{S.items.lawen+=2;S.items.mudai+=3;return L('','Epu lawen ka küla mudai!','Dos lawen y tres mudai.')}};
  if(T3[what]){sfx('lvl');return say([T3[what]()])}return old(x,y,what)}}

/* ---------- 5 · El Barón del Humo ---------- */
BOSSARG.baron=[
  {m:'Basura kütralngele, energía ngetukey! Magia tati! Cof, cof!',es:'¡Si se quema la basura, se vuelve energía! ¡Es magia! ¡Cof, cof!',o:[
    {m:'Basura kütralngele, fitruñ ka trufken ngetukey. Taiñ tukukan mew nagkey.',es:'Si se quema la basura, se vuelve humo y ceniza. Cae en nuestros huertos.',ok:1},
    {m:'Magia ayüken.',es:'Me gusta la magia.',re:'Iñche ka! Tañi chumpiru mew fitruñ tripakey! Jojojo!',reEs:'¡A mí también! ¡De mi sombrero sale humo! ¡Jojojo!'},
    {m:'Fitruñ wenu püle amukey müten.',es:'El humo solo se va para el cielo.',re:'Feley! Wenu rume fütra ngey! Jojojo!',reEs:'¡Claro! ¡El cielo es muy grande! ¡Jojojo!'}]},
  {m:'Iñche küdaw elufiñ pu weche! Iñche mülenoli, chem iyaingün?',es:'¡Yo les di trabajo a los jóvenes! Si yo no estuviera, ¿qué comerían?',o:[
    {m:'Tami küdaw mew kutraningün. Mapu mew küdawaiñ kom iñchiñ.',es:'Con tu trabajo se enfermaron. Trabajaremos la tierra, todos juntos.',ok:1},
    {m:'Rüf küdaw ngelay.',es:'De verdad no hay trabajo.',re:'Iñche müten nien! Jojojo!',reEs:'¡Solo yo tengo! ¡Jojojo!'},
    {m:'Iñche ngüñün.',es:'Yo tengo hambre.',re:'Trufken iyaimi? Fentren nien! Cof!',reEs:'¿Quieres comer ceniza? ¡Tengo mucha! ¡Cof!'}]},
  {m:'Tüfachi papel feypi: «fitruñ ngelay». Küla timbre ka niey!',es:'Este papel dice: «no hay humo». ¡Y tiene tres timbres!',o:[
    {m:'Tami papel koylatukey. Wenu lelinge: kurüley.',es:'Tu papel miente. Mira el cielo: está negro.',ok:1},
    {m:'Fütra küme timbre!',es:'¡Qué buenos timbres!',re:'Feley may? Fillantü kiñe ngillaken! Jojojo!',reEs:'¿Verdad que sí? ¡Me compro uno cada día! ¡Jojojo!'},
    {m:'Papel chillkatulaken.',es:'Yo no leo papeles.',re:'Kümey! Femngechi doy küme! Jojojo!',reEs:'¡Bien! ¡Así es mejor! ¡Jojojo!'}]}];
Object.assign(SBA,{baron(e,T,ls){
  if(S.flags.c3_plan==='c'&&!e.told){e.told=1;if(e.shield>2){e.shield=2;if(e.seals)e.seals.pop()}}
  if(B.turn%3===1&&liveN()<4){const ne=mkEnemy('pichitrufken');B.en.push(ne);relabel();ls.push(L(e.label,'Trufken! Küpange! Cof!','¡Ceniza! ¡Ven! ¡Cof! (de la chimenea sale '+ne.label+')'));return true}
  if(B.turn%4===2)return sbAll(e,T,.8,'Barón ñi chumpiru mew fütra fitruñ tripay!','¡De su sombrero sale una nube de humo que cae sobre todos!',ls);
  if(B.turn%5===3&&e.shield<3&&e.seals){e.shield++;e.seals.push('p');ls.push(L(e.label,'Ka kiñe timbre! Jojojo!','¡Otro timbre! ¡Jojojo! (+1 papel)'));return true}
  if(Math.random()<.22){ls.push(L(e.label,'Cof, cof, cof! Tañi fitruñ...!','¡Cof, cof, cof! ¡Mi propio humo...! (se atora y pierde el turno)'));return true}}});
{const old=startBattle;startBattle=function(p,o){const r=old.apply(this,arguments);if(S.flags.c3_plan==='c')for(const e of B.en)if(e.t==='baron'&&e.shield>2){e.shield=2;if(e.seals)e.seals.pop();e.told=1}return r}}
function postBoss3(o){
  S.flags.free3=1;healAll();persist();
  say([L('','Fitruñ ngewelay. Wenu lif ngetuy.','Ya no hay humo. El cielo vuelve a estar limpio.'),
    L('Küyen','La apagué; no la rompí. Algún día esto podría servir para otra cosa.','(en castellano)'),
    L('Nawel','Kewan ayüfun. Welu lof ñi dungu doy newen niey.','Yo quería pelear. Pero la palabra del lof tiene más fuerza.'),
    L('Llankapan','Nawel ka kimeltuchefe ngey fewla.','Ahora Nawel también es maestro.'),
    L('Kallfüray','Rüpükura mew wiñotuaiñ. Petu müley küdaw.','Volvamos a Rüpükura. Todavía hay trabajo.'),
    Object.assign(L('','Wenteche mapu ka neyentuy.','La tierra wenteche respira otra vez.'),{fx:()=>sfx('lvl')})],()=>{const a=MAPS.l_rupukura.arrive;loadMap('l_rupukura',a[0],a[1])})}

/* ---------- 6 · restoration: the trafkintu, the garden, the alliance ---------- */
function c3Feria(){const f=S.flags;
  if(f.c3_seed!==1)return say([L('Trafkintufe','Fün elungekey, fün llowngekey. Femngechi mongeley.','Las semillas se dan y se reciben. Así siguen vivas.')]);
  f.c3_seed=2;S.items.ngulliw+=2;
  say([L('Trafkintufe','Papay ñi fün? Fücha fün tüfa! Kuyfi petu pelafun.','¿Semillas de la papay? ¡Son semillas antiguas! Hacía mucho que no las veía.'),
    L('Trafkintufe','Trafkintuaiñ: awar, dengüll ka dawe yemün.','Hagamos trafkintu: lleven haba, poroto y quinoa.'),
    L('Küyen','¿Y no se paga? ... Ah. Trafkintu. Eluwün. Ya entendí.','(en castellano y mapudungun) «Darse el uno al otro.»'),
    Object.assign(L('','Awar, dengüll ka dawe ñi fün!','Reciben semillas de haba, poroto y quinoa, y dos piñones. Llévenlas a la papay.'),{fx:()=>sfx('pick')})],c3Refresh)}
function c3Alliance(){S.flags.c3_done=1;S.gear.trarikuwu=1;S.gold+=100;healAll();
  say([L('Longko','Allkütuimün, ka dunguimün. Lof dulliy, ka eymün kelluimün.','Escucharon y hablaron. El lof decidió y ustedes ayudaron.'),
    L('Longko','Ngoymalayaiñ. Kiñe antü duamle, Rüpükura küpaay.','No lo olvidaremos. Si un día hace falta, Rüpükura vendrá.'),
    Object.assign(L('','Kiñe trariküwü ka pataka ngülliw!','Una pulsera tejida (trariküwü): +4 de vida y defensa +1 para todos. Y cien ngülliw.'),{fx:()=>sfx('lvl')}),
    L('Longko','Pewenche peñi ka weñangküley: Biobío lewfü trapelküley, pi.','Los hermanos pewenche también están tristes: dicen que el río Biobío está amarrado.'),
    L('Rayen','Tañi mapu... Fey mew amuaiñ.','Mi tierra... Hacia allá iremos.'),
    L('','Ralko lof mew amumün.','Capítulo 4: vayan al lof Ralko, en el Alto Biobío.')].filter(l=>l.who!=='Rayen'||inRoster('rayen')),c3Refresh)}

/* ---------- the main road, always first in the quest log (Dungu) ---------- */
function mainStep(){const f=S.flags,q=(m,es)=>L('',m,es);
  if(!f.trawun)return q('Lof Kallfülafken: longko mew dungunge.','Habla con el longko en Kallfülafken.');
  if(!f.free1)return q('Lafken: salmonera mew amumün.','Capítulo 1: sigan el camino de la costa hasta la salmonera.');
  if(!f.free2)return q('Nagche mapu: Kurümawida lof mew amumün.','Capítulo 2: vayan al lof Kurümawida, al norte, entre los pinos.');
  if(!f.c3_lonko)return q('Rüpükura lof mew amumün: longko mew dungumün.','Capítulo 3: vayan al lof Rüpükura, junto a Temuco, y hablen con el longko.');
  if(!f.c3_plan){const l=[f.c3_papay?0:'a la papay (Rüpükura)',f.c3_work?0:'al trabajador (Rüpükura)',f.c3_kuyen?0:'a Küyen (Temuco)'].filter(x=>x);
    return l.length?q('Kom pu che allkütumün. Feymew trawün müleay.','Capítulo 3: escuchen '+l.join(', ')+'. Después, el trawün con el longko.'):q('Rüpükura mew trawün müley.','Capítulo 3: hablen con el longko de Rüpükura para el trawün.')}
  if(!f.free3)return q('Planta mew amumün: Temuko pikun püle.','Capítulo 3: entren a la planta, al norte de Temuco'+(f['gate:c3_patio']?', y busquen al Barón.':'. En el patio, apaguen los tres tableros en orden.'));
  if(!f.c3_seed)return q('Rüpükura mew papay dunguaeymünmew.','Capítulo 3: hablen con la papay en Rüpükura.');
  if(f.c3_seed===1)return q('Temuko feria mew trafkintu müley.','Capítulo 3: lleven las semillas al trafkintu, en la feria de Temuco.');
  if(f.c3_seed===2)return q('Papay mew yemün fün.','Capítulo 3: lleven las semillas nuevas a la papay de Rüpükura.');
  if(!f.c3_done)return q('Rüpükura longko mew dungumün.','Capítulo 3: hablen con el longko de Rüpükura.');
  return mainStep4(q)}
{const old=questLog;questLog=function(){say([mainStep()],()=>old())}}
