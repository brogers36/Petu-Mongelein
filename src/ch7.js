/* ============================================================
   CHAPTER 7 · PIKUNMAPU: THE GREEN RIVER (Dec 2026)
   After the contamination of the Mapocho in November and December 2026 (acid mine solution, manganese and copper in the river, the
   irrigation canals closed).  The river, the city and the kinds of harm are real; the mine «Los Cobrizos», its owner and everything he says are
   invented.  What the chapter teaches is what was reported: closing the leak is not the end, lime alone does not take the metals away,
   they stay in the mud, and good-looking lettuce proves nothing.  So the recovery here is slow, and it does not finish.
   Flags, in order: c6_done opens it, c7_lonko, c7_kuku / c7_feria / c7_obrero (heard), c7_plan = 'a' the canals are closed and clean water is
   brought, 'b' the worker's logbook, 'c' the pots; c7_porton, c7_ok (the water is treated), free7, c7_rest, c7_b1..3 (mud), c7_lechuga, c7_done.
   S.c7st = the step of the treatment (0..5); S.c7vis = visits to the bank since the mud was taken out.
   Every line of Mapudungun is a draft for review (docs/review_all.xlsx, tab 22).
   ============================================================ */
RFLAG.pikun='free7';
Object.assign(ET,{
  cardenillo:{name:'Don Cardenillo',hp:860,atk:34,xp:300,gold:[240,240],boss:1,bs:94,machine:1,shield:3,verdin:1},
  relave:{name:'relave',hp:62,atk:13,xp:20,gold:[9,14],bs:44,dirt:1}});
Object.assign(GEAR,{challa:{m:'challa',es:'la olla de la kuku, la que sonó por el río: +5 de vida y las palabras de poder limpian más (+1)',p:0,nobuy:1}});
{const old=mStats;mStats=function(id){const s=old(id);if(S.gear.challa){s.max+=5;s.atk+=1}return s}}
{const old=startBattle;startBattle=function(p,o){const r=old.apply(this,arguments);if(S.flags.c7_plan==='b')for(const e of B.en)if(e.t==='cardenillo'&&e.shield>2){e.shield=2;if(e.seals)e.seals.pop()}return r}}

/* ---------- the maps ---------- */
const C7MUD={'9,8':1,'20,8':2,'31,8':3},C7ST={'5,4':'V','11,4':'C','17,4':'R','23,4':'B','8,12':'F','20,12':'S'};
function c7Bank(){const W=42,H=20,g=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>y===0||y===H-1||x===0||y<4?'T':','));
  for(let x=0;x<W;x++){for(let y=5;y<8;y++)g[y][x]='~';g[4][x]=x%7===3?'#':'"';g[10][x]='='}
  for(const x of [14,26]){for(let y=8;y<H-1;y++)g[y][x]='~';g[10][x]='b'}
  for(let y=9;y<H-1;y++)for(let x=1;x<W-1;x++)if(g[y][x]===','&&y!==9&&y!==11){const r=h2(x,y,231);if(r<.04)g[y][x]='T';else if(r<.16)g[y][x]='"'}
  for(const [x,y] of [[20,15],[36,14]])for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)g[y+b][x+a]=',';g[15][20]='C';g[14][36]='C';g[9][3]='I';g[9][38]='I';for(const x of [40,41])for(let y=11;y<H;y++)g[y][x]='#';for(const x of [40,41])for(const y of [8,9])g[y][x]='#';
  return g.map(r=>r.join(''))}
function c7Hall(){const W=32,H=16,g=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>x===0||y===0||x===W-1||y===H-1?'#':','));
  for(let y=1;y<H-1;y++)g[y][28]='9';g[8][28]=g[9][28]='G';g[8][0]='=';g[8][W-1]='=';for(const k in C7ST){const [x,y]=k.split(',');g[y][x]='V'}
  for(let y=6;y<=9;y++)for(let x=12;x<=18;x++)g[y][x]='7';g[13][26]='C';return g.map(r=>r.join(''))}
function c7Dam(){const W=30,H=14,g=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>x===0||y===0||x===W-1||y===H-1?'#':'.'));
  for(let y=1;y<4;y++)for(let x=1;x<W-1;x++)g[y][x]='~';for(let y=10;y<H-1;y++)for(let x=1;x<W-1;x++)if(h2(x,y,232)<.1)g[y][x]='#';g[7][0]='=';g[11][26]='C';g[10][26]=g[10][25]=g[11][25]='.';return g.map(r=>r.join(''))}
Object.assign(MAPS,{
c7_ribera:{lv:[18,4],name:'Mapocho ñi inaltu',g:{es:'La orilla del río Mapocho, bajo la mina «Los Cobrizos»'},floor:',',bg:'field',song:'cave',trees:'koyam',region:'pikun',rows:c7Bank(),
 edges:{left:{to:'wallmapu',x:0,y:0},right:{to:'c7_planta',x:1,y:8,req:'c7_porton',reqMsg:[L('','Guardia portón mew müley.','Unos guardias tapan el portón.')]}},
 signs:{'3,9':[L('','CANAL DE RIEGO CERRADO HASTA NUEVO AVISO','(El cartel está en castellano.)'),L('','Mapocho lewfü karüley.','El río Mapocho está verde.')],'38,9':[L('','MINERA «LOS COBRIZOS» · UNA EMPRESA NUEVO AMANECER','(El cartel está en castellano.) «Cobre verde para un mundo verde.»'),L('Nawel','Karü, may. Lewfü ka.','Verde, sí. El río también.')]},
 chests:{'20,15':'c7_c1','36,14':'c7_c2'},
 ents:[{kind:'enemy',x:11,y:13,party:['relave','relave']},{kind:'enemy',x:21,y:12,party:['relave','tubo','relave']},{kind:'enemy',x:31,y:13,party:['dron','relave','dron']},{kind:'enemy',x:23,y:16,party:['bolsa','relave']},
   {kind:'enemy',x:37,y:10,fixed:1,party:['guardia2','relave','guardia'],mini:1,flag:'c7_porton',human:1,pre:[L('Guardia','Aquí no pasa nada. El río siempre fue verde.','(en castellano)'),L('Rayen','Kolü ngefuy, pukem mew. Karü ngelafuy.','Era café, en invierno. Verde no era.')]}]},
c7_planta:{lv:[19,4],name:'Ko lifwe',g:{es:'La planta que debía limpiar el agua'},floor:',',bg:'cave',song:'ngoy',pal:'ash',pave:1,region:'pikun',rows:c7Hall(),
 edges:{left:{to:'c7_ribera',x:39,y:10},right:{to:'c7_tranque',x:1,y:7}},chests:{'26,13':'c7_c3'},
 ents:[{kind:'enemy',x:9,y:8,party:['relave','dron','relave']},{kind:'enemy',x:22,y:9,party:['guardia2','relave','operario'],human:1}]},
c7_tranque:{lv:[20,4],name:'Relave tranque',g:{es:'El tranque de relaves, sobre el valle'},floor:'.',bg:'mount',song:'ngoy',pal:'ash',region:'pikun',rows:c7Dam(),
 edges:{left:{to:'c7_planta',x:30,y:8}},chests:{'26,11':'c7_c4'},
 ents:[{kind:'enemy',x:9,y:7,party:['relave','relave','relave']},
   {kind:'enemy',x:21,y:7,fixed:1,party:['cardenillo','relave'],boss:1,flag:'free7',pre:[
     L('Don Cardenillo','Buenas tardes, buenas tardes. ¡Todo está bajo control!','(en castellano)'),
     L('Don Cardenillo','Ko dewma lifi! Cal tukufiñ. Lelinge!','¡El agua ya está limpia! Le eché cal. ¡Miren!'),
     L('Küyen','La cal aclara el agua. Los metales bajan al barro, y ahí siguen.','(en castellano)'),
     L('Don Cardenillo','Pele? Pele iney rume pelay!','¿El barro? ¡El barro no lo mira nadie!'),
     L('Rayen','Lawen pekey. Pichi challwa pekey.','Lo miran las plantas. Lo miran los pececitos.'),
     L('Don Cardenillo','Don Alejandro necesita mi cobre. ¡Sin cobre no hay «Corazón»!','(en castellano)'),
     L('Kallfüray','Kewalayafiyiñ. Lewfü ñi dungu küpalfiyiñ.','No vamos a pelear con usted. Le traemos la palabra del río.')]}]}});
for(const k of ['c7_ribera','c7_planta','c7_tranque']){const m=MAPS[k];m.w=m.rows[0].length;m.h=m.rows.length;MAPROWS[k]=m.rows}
MAPS.wallmapu.enter[WP('c7_ribera')]={to:'c7_ribera',x:1,y:10,dir:'right',req:'c7_plan',reqMsg:()=>F4([
  S.flags.c6_done?L('','Lewfü karüley, ka kisu nümükey.','El río está verde, y huele raro.'):L('','MINERA «LOS COBRIZOS» · PROHIBIDO EL PASO','(El cartel está en castellano.)'),
  S.flags.c6_done?L('Kallfüray','Wüne Ruka Pudawel mew trawüaiñ. Feymew konaiñ.','Primero nos reunimos en Ruka Pudawel. Después entramos.'):L('Kallfüray','Petu konlayaiñ. Ka dungu wüne dewmayaiñ.','Todavía no entramos. Primero terminaremos lo otro.')])};
MAPS.wallmapu.signs[WP('c7_ribera_sign')]=[L('','MINERA «LOS COBRIZOS» · NUEVO AMANECER','(El cartel está en castellano.)')];
MAPS.c7_ribera.edges.left.x=WORLDPTS.c7_ribera[0]-1;MAPS.c7_ribera.edges.left.y=WORLDPTS.c7_ribera[1];
/* the water: green while the mine runs, then cloudy with the mud still in it, and clearer with each visit after the cleaning */
const WGREEN={e:[20,62,46],f:[214,250,214],w:[150,214,150],t:[[108,190,128],[84,172,114],[62,150,100],[46,126,88],[34,102,74],[26,80,62]]},WCLOUD={e:[64,72,60],f:[236,240,224],w:[186,196,170],t:[[158,174,152],[140,160,144],[122,146,138],[104,130,130],[86,114,120],[70,98,108]]};
{const old=waterTint;waterTint=()=>{const f=S.flags;if(!CUR.startsWith('c7_'))return old();if(!f.free7)return CUR==='c7_planta'?null:WGREEN;return (S.c7vis||0)<2?WCLOUD:null}}

const c7Mud=()=>[1,2,3].filter(i=>S.flags['c7_b'+i]).length;
{const old=loadMap;loadMap=function(...a){const r=old.apply(this,a),f=S.flags;
  if(['l_pudawel','c_santiago','c_kilota'].includes(CUR))c7People();
  if(!CUR.startsWith('c7_'))return r;
  for(const e of ents)if(e.pre)e.pre=F4(e.pre);
  if(CUR==='c7_ribera'){if(f.c7_plan==='a')ents=ents.filter(e=>!(e.kind==='enemy'&&!e.fixed&&e.x>18));
    if(f.free7)ents=ents.filter(e=>e.kind!=='enemy');if(f.c7_rest)for(const k in C7MUD)if(!f['c7_b'+C7MUD[k]]){const [x,y]=k.split(',');grid[y][x]='V'}
    if(c7Mud()===3)S.c7vis=Math.min(4,(S.c7vis||0)+1);buildLayers()}
  if(CUR==='c7_planta'&&(f.c7_ok||f.free7))c7Open();
  return r}}
function c7Open(){for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)if(grid[y][x]==='G')grid[y][x]=M.floor;if(S.flags.free7)ents=ents.filter(e=>e.kind!=='enemy');buildLayers()}

/* ---------- pictures ---------- */
const C7PIC={},TKC=[['#3a9a64','#78d08c'],['#3a9a64','#78d08c'],['#9ab88c','#e4f0d0'],['#8ab4c0','#d4eef0'],['#8ab8c8','#dcf4f4'],['#4a98d8','#c4e8ff']];
function tankPic(st){const k='t'+st;if(C7PIC[k])return C7PIC[k];return C7PIC[k]=hiC(118,74,(c,w,h)=>{const O='#14161c',[W1,W2]=TKC[st];R(c,2,16,w-4,h-20,O);R(c,6,20,w-12,h-28,'#7c8694');for(let i=0;i<w-12;i+=26){R(c,6+i,h-46,2,38,'#5c6470');R(c,8+i,h-46,1,38,'#a4aebc')}R(c,6,20,w-12,3,'#b8c2ce');
  R(c,14,28,w-28,h-78,O);R(c,17,31,w-34,h-84,W1);for(let i=0;i<34;i++){const x=20+h2(i,1,241)*(w-46),y=33+h2(i,2,241)*(h-92);R(c,x|0,y|0,6+(i%3)*4,2,W2)}
  if(st===2)for(let i=0;i<46;i++)ell(c,22+h2(i,3,241)*(w-46),36+h2(i,4,241)*(h-98),3,2,i%2?'#f0ecd0':'#7a8a58');
  const by=h-46;R(c,16,by,w-32,30,O);R(c,19,by+3,w-38,24,W1);R(c,19,by+3,w-38,2,W2);                                                                 /* a window in the side: what lies at the bottom */
  if(st===3){R(c,19,by+15,w-38,12,'#4a3c28');for(let i=0;i<40;i++)R(c,20+(h2(i,5,241)*(w-44)|0),by+15+(h2(i,6,241)*10|0),4,2,i%3?'#6a5a38':'#58784a')}else if(st===2)for(let i=0;i<30;i++)ell(c,22+h2(i,7,241)*(w-46),by+6+h2(i,8,241)*18,2.6,2,'#6a7a48');else if(st>3)R(c,19,by+25,w-38,2,'#8a94a2')})}
function statPic(k){if(C7PIC[k])return C7PIC[k];return C7PIC[k]=hiC(26,34,(c,w,h)=>{const O='#14161c';ell(c,26,64,22,4,'rgba(0,0,0,.3)');
  if(k==='V'){R(c,20,26,12,38,O);R(c,22,28,8,34,'#8a94a2');R(c,4,44,44,12,O);R(c,6,46,40,8,'#a8683c');R(c,6,46,40,2,'#e09a60');ell(c,26,20,17,17,O);ell(c,26,20,14,14,'#c83828');ell(c,26,20,9,9,O);R(c,24,5,4,30,'#e05a48');R(c,11,18,30,4,'#e05a48');ell(c,26,20,4,4,'#f0d0a0')}
  if(k==='C'){c.fillStyle=O;c.beginPath();c.moveTo(6,6);c.lineTo(46,6);c.lineTo(44,40);c.lineTo(32,54);c.lineTo(20,54);c.lineTo(8,40);c.fill();c.fillStyle='#d8dcd8';c.beginPath();c.moveTo(9,9);c.lineTo(43,9);c.lineTo(41,39);c.lineTo(31,51);c.lineTo(21,51);c.lineTo(11,39);c.fill();R(c,9,9,8,30,'#ffffff');R(c,34,9,7,30,'#a8b0b0');R(c,14,20,24,12,O);R(c,16,22,20,8,'#f0c030');for(let i=0;i<7;i++)ell(c,20+i*2,60-(i%3)*2,4,3,'#f4f4ec');for(const x of [8,40]){R(c,x,40,4,24,O)}}
  if(k==='R'){R(c,4,30,44,34,O);R(c,6,32,40,30,'#5c6470');R(c,6,32,40,3,'#98a2b0');ell(c,26,18,16,16,O);ell(c,26,18,13,13,'#f0ead8');c.strokeStyle=O;c.lineWidth=3;c.beginPath();c.moveTo(26,18);c.lineTo(26,8);c.moveTo(26,18);c.lineTo(33,21);c.stroke();ell(c,16,46,5,5,'#58c070');ell(c,34,46,5,5,'#30363e')}
  if(k==='B'){for(let i=0;i<4;i++)ell(c,12+i*9,58-(i%2)*4,10,8,i%2?'#5a4a30':'#46382a');c.strokeStyle=O;c.lineWidth=7;c.beginPath();c.moveTo(38,6);c.lineTo(20,48);c.stroke();c.strokeStyle='#a87a48';c.lineWidth=3;c.stroke();c.fillStyle=O;c.beginPath();c.moveTo(8,40);c.lineTo(28,46);c.lineTo(22,62);c.lineTo(6,58);c.fill();c.fillStyle='#9aa4b2';c.beginPath();c.moveTo(11,43);c.lineTo(25,48);c.lineTo(20,59);c.lineTo(9,55);c.fill()}
  if(k==='F'){R(c,2,42,48,24,O);R(c,4,44,44,20,'#8a6a44');R(c,4,44,44,6,'#d8c080');for(let i=0;i<9;i++){const x=6+i*5,l=26+(i*7%14);c.strokeStyle=O;c.lineWidth=4;c.beginPath();c.moveTo(x,46);c.quadraticCurveTo(x,46-l/2,x+(i%2?5:-3),46-l);c.stroke();c.strokeStyle=i%2?'#5a9a40':'#3a7a34';c.lineWidth=2;c.stroke();if(i%3===1)R(c,x+2,44-l,4,9,'#7a4a24')}}
  if(k==='S'){for(const x of [4,42]){R(c,x,4,7,62,O);R(c,x+2,6,3,58,'#a4aebc')}R(c,2,4,48,8,O);R(c,4,6,44,4,'#e0a030');R(c,11,24,31,40,O);R(c,13,26,27,36,'#6a7482');for(let i=0;i<4;i++)R(c,13,30+i*9,27,2,'#98a2b0');R(c,24,10,4,16,O)}})}
function mudPic(){if(C7PIC.mud)return C7PIC.mud;return C7PIC.mud=hiC(24,18,(c,w,h)=>{ell(c,24,29,22,6,'rgba(0,0,0,.3)');for(const [x,y,r,q] of [[14,24,12,'#3a3626'],[33,25,12,'#3a3626'],[24,17,13,'#4c4830']]){ell(c,x,y,r+1.5,r*.72+1.5,'#14120c');ell(c,x,y,r,r*.72,q)}for(let i=0;i<22;i++){const x=6+h2(i,1,251)*36,y=10+h2(i,2,251)*20;R(c,x|0,y|0,3,2,['#6a9a70','#8ac090','#6a6040','#2a2818'][i%4])}})}
{const old=buildLayers;buildLayers=function(){old.apply(this,arguments);if(!M||!PROPS||!CUR.startsWith('c7_'))return;const f=S.flags;
  for(let i=PROPS.length-1;i>=0;i--)if(PROPS[i].board)PROPS.splice(i,1);
  if(CUR==='c7_ribera'){if(f.c7_rest)for(const k in C7MUD){if(f['c7_b'+C7MUD[k]])continue;const [x,y]=k.split(',').map(Number);PROPS.push({y:y+.9,cvs:mudPic(),dx:x*T-4,dy:y*T-2})}
    if((S.c7vis||0)>=2)[[7,8],[17,8],[23,8],[34,8]].slice(0,S.c7vis).forEach(([x,y])=>PROPS.push({y:y+.8,cvs:reedPic(),dx:x*T-3,dy:y*T-12}))}
  if(CUR==='c7_planta'){for(let i=PROPS.length-1;i>=0;i--)if(grid[Math.floor(PROPS[i].y)]&&grid[Math.floor(PROPS[i].y)][Math.round(PROPS[i].dx/T)]==='7')PROPS.splice(i,1);
    PROPS.push({y:9.9,cvs:tankPic(f.c7_ok?5:S.c7st||0),dx:12*T-3,dy:10*T-74,wide:130,tall:90});for(const k in C7ST){const [x,y]=k.split(',').map(Number);PROPS.push({y:y+.9,cvs:statPic(C7ST[k]),dx:x*T-5,dy:y*T-17})}}}}
function reedPic(){if(C7PIC.reed)return C7PIC.reed;return C7PIC.reed=hiC(24,28,(c,w,h)=>{for(let i=0;i<13;i++){const x=6+i*3,l=28+(i*11%22),b=52-(i%3)*2;c.strokeStyle='#12240e';c.lineWidth=4;c.beginPath();c.moveTo(x,b);c.quadraticCurveTo(x,b-l/2,x+(i%2?5:-5),b-l);c.stroke();c.strokeStyle=['#3a7a34','#5a9a40','#86bc58'][i%3];c.lineWidth=2;c.stroke();if(i%4===1){R(c,x+3,b-l-2,4,10,'#3a2010');R(c,x+3,b-l-2,2,9,'#8a5a30')}}})}

/* ---------- 1 · Ruka Pudawel, and the three voices ---------- */
const c7Heard=()=>['c7_kuku','c7_feria','c7_obrero'].filter(k=>S.flags[k]).length;
const C7WANT={l_pudawel_lonko:()=>{const f=S.flags;return f.c6_done&&!f.c7_done&&(!f.c7_lonko||(!f.c7_plan&&c7Heard()>=2)||(f.free7&&(!f.c7_rest||(c7Mud()===3&&f.c7_lechuga))))},
  c7_kukuP:()=>S.flags.c7_lonko&&!S.flags.c7_kuku,c7_feriaP:()=>(S.flags.c7_lonko&&!S.flags.c7_feria)||(S.flags.c7_rest&&!S.flags.c7_lechuga),c7_obreroP:()=>S.flags.c7_lonko&&!S.flags.c7_obrero};
function c7Refresh(){persist();for(const e of ents)if(C7WANT[e.id])e.bub=C7WANT[e.id]()?['!']:null}
function c7People(){const f=S.flags;if(!f.c6_done)return;
  if(CUR==='l_pudawel'){const lk=ents.find(e=>e.id==='l_pudawel_lonko');if(lk)lk.talk=()=>c7Lonko();if(f.c7_lonko)c3add('c7_kukuP',{look:'t_abuela',fem:1,talk:()=>c7Kuku()},M.arrive[0]+3,M.arrive[1]-4)}
  if(f.c7_lonko){if(CUR==='c_santiago')c3add('c7_feriaP',{look:'t_feria',fem:1,talk:()=>c7Feria()},M.arrive[0]+3,M.arrive[1]-5);if(CUR==='c_kilota')c3add('c7_obreroP',{look:'t_hombre',talk:()=>c7Obrero()},M.arrive[0]+3,M.arrive[1]-5)}
  c7Refresh()}
function c7Lonko(){const f=S.flags,K='Lonko';
  if(!f.c7_lonko){f.c7_lonko=1;return say([L(K,'Akuymün! Mapocho lewfü kutrankületuy.','¡Llegaron! El río Mapocho está enfermo.'),L(K,'Kiñe kumpañilwe mina wente mawida müley. Ko tripay, ka lewfü karü ngetuy.','Arriba, en la cordillera, hay una mina de cobre. Se salió el agua, y el río se puso verde.')].concat(F4([
      L('Nawel','Santiago mew ka?','¿En Santiago también?')]),[L(K,'Tüfa mew ka mapu müley, pavimento miñche.','Aquí también hay tierra, debajo del pavimento.'),L(K,'Lewfü ñi üy mapudungun ngey. Petu dungukey.','El nombre del río es mapudungun. Todavía habla.'),
      L(K,'Wüne allkütumün: kuku tüfa mew, Santiago ñi feria mew, ka kiñe küdawfe Kilota mew.','Primero escuchen: a la kuku, aquí; a la gente de la feria, en Santiago; y a un trabajador, en Kilota.')]),()=>c7People())}
  if(f.c7_done)return say([L(K,(S.c7vis||0)>=4?'Rangkül wiñotuy. Üñüm ka.':'Lewfü petu tremolelay. Welu mongeley.',(S.c7vis||0)>=4?'Volvieron los juncos. Los pájaros también.':'El río todavía no está sano. Pero está vivo.')]);
  if(f.c7_rest)return c7Mud()===3&&f.c7_lechuga?c7End():c7RestLeft();
  if(f.free7){f.c7_rest=1;return say([L(K,'Mina nürüfi. Ko petu karü ngewelay.','La mina se cerró. El agua ya no está verde.')].concat(F4([L('Nawel','Dewma! Wewiñ!','¡Listo! ¡Ganamos!')]),[
      L(K,'Petu no. Pele lelinge.','Todavía no. Mira el barro.')],F4([L('Küyen','Los metales quedaron en el fondo. Si no los sacamos, la próxima lluvia los mueve otra vez.','(en castellano)')]),[
      L(K,'Küla pele trawün lewfü inaltu müley: nentumün. Ka feria ñi lechuga pemün.','En la orilla hay tres montones de barro: sáquenlos. Y vean las lechugas de la feria.')]),c7Refresh)}
  if(f.c7_plan)return say([L(K,'Trawün mew dullifiyiñ. Lewfü ñi inaltu amumün, Santiago ñi tripawe antü püle.','En el trawün ya decidimos. Vayan a la orilla del río, al este de Santiago.')]);
  const n=c7Heard();
  if(n<2){const left=[f.c7_kuku?null:['kuku, tüfa mew','la kuku, aquí mismo'],f.c7_feria?null:['feria, Santiago mew','la feriante, en Santiago'],f.c7_obrero?null:['küdawfe, Kilota mew','el trabajador, en Kilota']].filter(x=>x);
    return say([L(K,'Petu allkütumün.','Escuchen un poco más.'),L('','Petu: '+left.map(x=>x[0]).join('; ')+'.','Falta escuchar a: '+left.map(x=>x[1]).join('; ')+'.')])}
  if(n<3)return say([L(K,'Kiñe che petu dungulay. Fewla trawüaiñ?','Una persona todavía no ha hablado. ¿Nos reunimos ahora?')],
    ()=>choose({m:'Fewla trawüaiñ?',es:'¿Hacemos el trawün ahora? (lo que no escucharon no lo podrán proponer)'},[{m:'Petu üngümaiñ.',g:gl('Esperamos: falta alguien'),v:0},{m:'Fewla trawüaiñ.',g:gl('Lo hacemos ahora'),v:1}],v=>{if(v)c7Trawun()},true,true));
  c7Trawun()}
function c7Kuku(){const f=S.flags,K='Kuku';
  if(f.c7_done)return say([L(K,'Challa eluwfiñ, may? Dunguñmaafimi lewfü.','Te di la olla, ¿no? Hazla hablar por el río.')]);
  if(f.free7)return say([L(K,'Tañi pu laku küpa müñetuy lewfü mew. «Petu no», pifiñ.','Mis nietos quieren bañarse en el río. Les dije: «todavía no».')]);
  if(f.c7_plan)return say([L(K,'Amumün. Challa allkütuaymün.','Vayan. Van a oír las ollas.')]);
  f.c7_kuku=1;say([L(K,'Temuko püle tuwün. Santiago mew küdawmeken, pülle lewfü.','Vengo de por Temuco. Vine a trabajar a Santiago, cerca del río.'),
    L(K,'Pichi domo ngelu iñche, kiñe kuku feypienew: «Lewfü chaliafimi».','Cuando era niña, una abuela me dijo: «Al río se lo saluda».'),
    L(K,'Kom wün chalikefiñ. Tüfachi karü wün, llowlaenew.','Lo saludo cada mañana. Esa mañana verde, no me contestó.'),
    L(K,'Pun mew kom che challa trawawi. Kewan no: wakeñün müten.','En la noche toda la gente golpeó sus ollas. Pelea no: solo ruido.')],c7Refresh)}
function c7Feria(){const f=S.flags,K='Feriante';
  if(f.c7_rest&&!f.c7_lechuga){f.c7_lechuga=1;return say([L(K,'Mire qué linda salió esta lechuga. ¿Se podrá comer?','(en castellano)')].concat(F4([L('Küyen','No se ve. Eso es lo malo. Hay que analizarla, y la tierra también.','(en castellano)')]),[
      L(K,'Hervirla no sirve, me dijeron. Lavarla, tampoco del todo.','(en castellano)'),L(K,'Entonces esta temporada no la vendo. Prefiero perderla yo a que se enferme un niño.','(en castellano)'),
      Object.assign(L('','Lechuga ka tue yengey, kimngeael.','Llevan una lechuga y un poco de tierra, para que las analicen.'),{fx:()=>sfx('pick')})]),c7Refresh)}
  if(f.c7_done)return say([L(K,'Sembré en otra parte, con agua de pozo. Volveremos al río cuando el río esté bien.','(en castellano)')]);
  if(f.c7_plan)return say([L(K,'Vayan con cuidado. Y gracias por preguntar por nosotros.','(en castellano)')]);
  f.c7_feria=1;say([L(K,'Lechuga, cilantro, acelga... ¡Barato! Aunque hoy no me compra nadie.','(en castellano)'),
    L(K,'Riego con el Mapocho, abajo, en El Monte. Cerraron los canales, y está bien: el agua venía verde.','(en castellano)'),
    L(K,'Pero hace calor, y la verdura no espera. Son miles de familias, no solo yo.','(en castellano)'),
    L(K,'La lechuga se ve igual que siempre. ¿Cómo sé yo lo que trae adentro?','(en castellano)')].concat(F4([L('Rayen','Lawen ka femngechi: azngey, welu ko kimniey.','Con las plantas medicinales es igual: se ven lindas, pero el agua sabe.')])),c7Refresh)}
function c7Obrero(){const f=S.flags,K='Küdawfe';
  if(f.free7)return say([L(K,'Me quedé sin pega. Pero ahora me llamaron para limpiar. Eso sí es trabajo.','(en castellano)')]);
  if(f.c7_plan)return say([L(K,'La planta tiene seis máquinas. Primero cierren el tubo. Si no, no sirve nada.','(en castellano)')]);
  f.c7_obrero=1;say([L(K,'Yo trabajaba en «Los Cobrizos». Me vine para acá, donde mi hermana.','(en castellano)'),
    L(K,'Una noche se cortó la luz y se pararon las bombas. El ácido rebalsó, y se fue al estero.','(en castellano)'),
    L(K,'Después vaciaron un estanque para arreglarlo, y salió más. Yo lo anoté todo: día y hora.','(en castellano)'),
    L(K,'El jefe dice: «Échenle cal, que se vea clarita». Clarita, sí. ¿Y el fondo?','(en castellano)'),
    Object.assign(L('','Küdawfe ñi chillka pengelngey.','Les muestra su cuaderno.'),{fx:()=>sfx('pick')})],c7Refresh)}

/* ---------- 2 · the trawün in the city ---------- */
function c7Trawun(){const f=S.flags;
  const opts=[{m:'Kanal nürüfaiñ; lif ko yeaiñ feria mew.',g:gl('Cerremos bien los canales y llevemos agua limpia a los huertos.'),v:'a',dis:!f.c7_feria},{m:'Küdawfe ñi chillka pengelaiñ.',g:gl('Mostremos el cuaderno del trabajador.'),v:'b',dis:!f.c7_obrero},{m:'Challa mew wakeñaiñ, mina ñi wülngiñ mew.',g:gl('Hagamos sonar las ollas, en la puerta de la mina.'),v:'c',dis:!f.c7_kuku}];
  say([L('','Ruka Pudawel mew kom küpay: mapuche, winka, fücha che, pichikeche.','A Ruka Pudawel llegan todos: mapuche, chilenos, ancianos, niños.'),L('Lonko','Santiago mew ka trawün müley. Chem piaymün?','En Santiago también hay trawün. ¿Qué van a decir?')],
    ()=>choose({m:'Chem piaiñ?',es:'¿Qué propondremos? (solo pueden proponer lo que escucharon)'},opts,v=>{if(!v)return;f.c7_plan=v;
      const R1={a:[L('Feriante','¿De verdad? Con unos camiones de agua salvamos los almácigos.','(en castellano)'),L('Lonko','Kilota, Rankawa, Talka: kom kelluay.','Quillota, Rancagua, Talca: todos van a ayudar.'),
          Object.assign(L('','Lif ko akuy. Feria küla lawen ka kechu kofke wüli.','Llega el agua limpia. La feria agradece: tres lawen y cinco panes. (y habrá menos relave en la orilla)'),{fx:()=>{S.items.lawen+=3;S.items.kofke+=5;sfx('lvl')}})],
        b:[L('Küdawfe','Está todo ahí: día y hora. Pongan mi nombre, no más. Ya no tengo miedo.','(en castellano)'),
          Object.assign(L('','Don Cardenillo ñi kiñe papel ñamüy!','¡Don Cardenillo perdió uno de sus papeles! (empieza la pelea con uno menos)'),{fx:()=>sfx('lvl')})],
        c:[L('Kuku','Tañi challa yean. Epu mari tripantu nien fey.','Voy a llevar mi olla. Tiene veinte años conmigo.'),L('','Tan, tan, tan! Kom waria allkütuy.','¡Tan, tan, tan! Toda la ciudad escucha.'),
          Object.assign(L('','Pu guardia ka challa trawawi, ka amutuy!','Los guardias también golpean una olla, ¡y se van a su casa! (el portón queda libre)'),{fx:()=>{f.c7_porton=1;sfx('lvl')}})]}[v];
      say(R1.concat(F4([L('Kallfüray','Santiago ka Wallmapu tati.','Santiago también es Wallmapu.')]),[L('','Lewfü inaltu amumün, Santiago ñi tripawe antü püle.','Vayan a la orilla del río, al este de Santiago.')]),c7Refresh)},true))}

/* ---------- 3 · the plant: cleaning water takes every step, in order ---------- */
function c7Station(k){const s=C7ST[k],f=S.flags;if(!s)return false;const st=S.c7st||0;
  if(f.c7_ok||f.free7)return say([L('','Lif ko witrulerpuy.','El agua limpia sigue corriendo.')]),true;
  if(!f.c7_hint){f.c7_hint=1;persist();return say(F4([L('Küyen','Seis máquinas y un estanque. Limpiar agua no es un truco: es un orden.','(en castellano)'),L('Küyen','El ácido tiene los metales disueltos. Con cal se hacen barro. El barro baja... y después hay que sacarlo.','(en castellano)'),L('Kallfüray','Ko ñi pünon inayaiñ.','Vamos a seguir los pasos del agua.')])),true}
  const up=(n,ls,g)=>{S.c7st=n;sfx(g||'lvl');persist();buildLayers();say(ls)},no=(m,e)=>{sfx('bad');say([L('',m,e)])};
  const Q={V:['Tubo nürüfaiñ?','¿Cerramos el tubo del ácido?'],C:['Cal tukuaiñ?','¿Echamos cal?'],R:['Üngümaiñ?','¿Esperamos, sin tocar nada?'],B:['Pele nentuaiñ?','¿Sacamos el barro del fondo?'],F:['Rangkül mew rupaay ko?','¿Pasamos el agua por la arena y los juncos?'],S:['Ko nentuaiñ lewfü mew?','¿Soltamos el agua al río?']}[s];
  choose({m:Q[0],es:Q[1]},[{m:'May.',g:gl('Sí'),v:1},{m:'Petu no.',g:gl('Todavía no'),v:0}],v=>{if(!v)return;
    if(s==='V')return st>0?no('Dewma nürüfküley.','Ya está cerrado.'):up(1,[L('','Tubo nürüfi. Karü ko konwelay.','El tubo se cierra. Ya no entra agua verde.')],'door');
    if(s==='C')return st<1?no('Karü ko petu konküley. Cal müten ñamüy.','Sigue entrando agua verde. La cal se pierde.'):st>1?no('Dewma tukungey cal.','Ya le echaron cal.'):up(2,[L('','Ko lig ngetuy. Pichi pele tripay.','El agua se pone blanca: los metales salen del agua y se vuelven barro.')]);
    if(s==='R')return st<2?no('Chem rume naglay. Weda ko femngechi müley.','No baja nada: los metales siguen disueltos en el agua.'):st>2?no('Dewma üngümiyiñ.','Ya esperamos.'):up(3,[L('','Ñochi... ñochi... Pele nagi.','Despacio... despacio... El barro baja.'),L('','Ko wente lifküley. Miñche pele müley.','Arriba el agua se ve limpia. Abajo está el barro.')]);
    if(s==='B')return st<2?no('Pele petu ngelay.','Todavía no hay barro.'):st===2?no('Pele petu naglay. Reyfiyiñ müten.','El barro todavía no baja. Solo lo revolvemos.'):st>3?no('Dewma nentungey pele.','Ya sacaron el barro.'):up(4,[L('','Fentren pele! Costal mew tukufiyiñ.','¡Cuánto barro! Lo guardamos en sacos, lejos del agua.')],'pick');
    if(s==='F'){if(st<4){S.c7st=Math.min(st,1);persist();buildLayers();return no('Pele rangkül takufi! Ka llituaiñ.','¡El barro tapa los juncos! Hay que empezar casi de nuevo.')}return st>4?no('Dewma rupay.','Ya pasó.'):up(5,[L('','Kuyüm, kura, rangkül. Ko ñochi rupay.','Arena, piedra, juncos. El agua pasa despacio.')])}
    if(st<5)return st===3?(sfx('bad'),say(F4([L('Nawel','Lifi, feley? Nentuaiñ!','Está limpia, ¿no? ¡Soltémosla!'),L('Küyen','Se ve limpia. Eso mismo dice el jefe. Mira el fondo.','(en castellano)')]).concat([L('','Petu no: pele miñche müley.','Todavía no: el barro está en el fondo.')]))):no('Tüfachi ko petu wedaley. Lewfü mew amulayay.','Esta agua todavía está mala. No puede ir al río.');
    f.c7_ok=1;sfx('lvl');persist();c7Open();say([L('','Lif ko lewfü mew konpuy!','¡El agua limpia entra al río!')].concat(F4([L('Küyen','Seis pasos. El jefe solo hacía uno.','(en castellano)'),L('Rayen','Rangkül kimniey tüfa, kuyfi.','Los juncos ya sabían esto, desde siempre.')]),[L('','Wülngiñ nülay, tripawe antü püle.','Se abre la puerta del este.')]))},true,true);return true}
{const old=interact;interact=function(){const [dx,dy]=DV[P.dir],x=P.x+dx,y=P.y+dy,k=x+','+y,f=S.flags;
  if(CUR==='c7_planta'){if(c7Station(k))return;if(grid[y]&&grid[y][x]==='7')return say([[L('','Karü ko konküley.','Entra agua verde, sin parar.')],[L('','Karü ko, küyümküley.','Agua verde, quieta.')],[L('','Lig ko, pichi pele miyawi.','Agua blanca, llena de copitos de barro.')],[L('','Wente lif, miñche pele.','Arriba, clara. En el fondo, barro.')],[L('','Pele ngewelay. Petu pichi chodküley.','Ya no hay barro. Todavía está un poco amarilla.')],[L('','Lif ko.','Agua limpia.')]][f.c7_ok?5:S.c7st||0])}
  if(CUR==='c7_ribera'){const n=C7MUD[k];if(n&&grid[y][x]==='V'&&!f['c7_b'+n]){f['c7_b'+n]=1;grid[y][x]=',';const c=c7Mud();if(c===3)S.c7vis=1;S.gold+=15;sfx('pick');persist();buildLayers();
      return say([[L('','Karü pele, pañilwe reke faney.','Barro verde, pesado como el fierro.')],F4([L('Rayen','Guante mew nüaiñ, kuwü mew no.','Con guantes, con la mano no.')]).concat([L('','Epu trawün dewma.','Ya van dos montones.')]),F4([L('Nawel','Tüfa wewün fey: pala mew.','Esto sí es ganar: con una pala.')]).concat([L('','Kom pele nentungey. Rangkül choyüay tüfa mew.','Sacaron todo el barro. Aquí van a brotar juncos.')])][c-1],c7Refresh),undefined}
    if(grid[y]&&grid[y][x]==='~')return say([!f.free7?L('','Karü ko. Pütokolaaymün, ka tükülaaymün.','Agua verde. No la beban, y no la toquen.'):(S.c7vis||0)<2?L('','Ko trufürküley. Pele petu müley.','El agua está turbia. Todavía hay barro.'):(S.c7vis||0)<4?L('','Ko lifngekey. Petu pütokongekelay.','El agua se va aclarando. Todavía no se bebe.'):L('','Pichi challwa pengey!','¡Se ve un pececito!')])}
  if(CUR==='c7_tranque'&&grid[y]&&grid[y][x]==='~')return say([L('','Mina ñi pele. Rume alüley, rume fanelu.','El barro de la mina. Es muchísimo, y muy pesado.')]);
  return old.apply(this,arguments)}}
{const old=openChest2;openChest2=function(x,y,what){
  const T7={c7_c1:()=>{S.items.charki+=4;S.items.mudai+=2;return L('','Meli charki ka epu mudai!','Cuatro charki y dos mudai.')},c7_c2:()=>{S.gold+=120;return L('','Pataka epu mari ngülliw!','Ciento veinte ngülliw.')},c7_c3:()=>{S.items.lawen+=3;return L('','Küla lawen!','Tres lawen.')},c7_c4:()=>{S.gold+=100;S.items.merken+=5;return L('','Pataka ngülliw ka kechu merkeñ!','Cien ngülliw y cinco merkeñ.')}};
  if(T7[what]){sfx('lvl');return say([T7[what]()])}return old(x,y,what)}}

/* ---------- 4 · Don Cardenillo ---------- */
BOSSARG.cardenillo=[
  {m:'Lewfü lif ngey! Lelinge: ko azngey!',es:'¡El río está limpio! Miren: ¡el agua es preciosa!',o:[
    {m:'Wente lifküley. Pele miñche müley: fey pengelnge.',es:'Limpia por arriba. El barro está en el fondo: muéstrelo.',ok:1},
    {m:'May, azngey.',es:'Sí, es preciosa.',re:'Feypifiñ! Kiñe foto nentunge!',reEs:'¡Se los dije! ¡Tómenme una foto!'},
    {m:'Iñche ka karü ayün.',es:'A mí también me gusta el verde.',re:'Iñche ka karü ngen! Lelinge tañi trawa!',reEs:'¡Yo también soy verde! ¡Miren mi piel!'}]},
  {m:'Kiñe multa kullian, feymew dewma! Lewfü ñi faliln tunten?',es:'Pago una multa, ¡y listo! ¿Cuánto cuesta un río?',o:[
    {m:'Lewfü falilngelay. Dewma langümngele, plata ngillatulayafi.',es:'Un río no tiene precio. Si se muere, la plata no lo compra de vuelta.',ok:1},
    {m:'Pataka ngülliw.',es:'Cien ngülliw.',re:'Pataka müten? Epu ngillayan!',reEs:'¿Solo cien? ¡Me llevo dos!'},
    {m:'Kimlan.',es:'No sé.',re:'Iñche ka! Tañi contador kimi!',reEs:'¡Yo tampoco! ¡Mi contador sabe!'}]},
  {m:'Kom che kumpañilwe duamniey! Eymün ñi teléfono ka!',es:'¡Todos necesitan cobre! ¡Sus teléfonos también!',o:[
    {m:'Feley. Welu ko wüne: ko ngenole, iney rume dungulayay.',es:'Es verdad. Pero el agua va primero: sin agua, no va a haber nadie que llame.',ok:1},
    {m:'Teléfono nielan.',es:'No tengo teléfono.',re:'Chumngechi mongeleymi?!',reEs:'¡¿Y cómo vives?!'},
    {m:'Tañi teléfono batería ngewelay.',es:'A mi teléfono se le acabó la batería.',re:'Iñche ñi trawa mew enchufange!',reEs:'¡Enchúfalo en mí!'}]}];
Object.assign(SBA,{cardenillo(e,T,ls){
  if(B.turn%3===1&&liveN()<3){const ne=mkEnemy('relave');B.en.push(ne);relabel();ls.push(L(e.label,'Relave! Fütra pele, küpange!','¡Relave! ¡Barro grande, ven! (aparece '+ne.label+')'));return true}
  if(B.turn%4===2)return sbAll(e,T,.85,'Karü ko witruy!','¡Se rebalsa una ola de agua verde sobre todos!',ls);
  if(B.turn%5===3&&e.shield<3&&e.seals){e.shield++;e.seals.push('p');ls.push(L(e.label,'Ka kiñe informe! Timbre niey!','¡Otro informe! ¡Con timbre! (+1 papel)'));return true}
  if(B.turn%5===4)return sbHeal(e,20,e.label+' cal tukuwi.','Se echa cal encima, para verse limpio (recupera 20).',ls,'#f4f4e8');
  if(Math.random()<.2){ls.push(L(e.label,'Ay! Tañi podgün karü ngetuy!','¡Ay! ¡Se me puso verde el codo! (se lustra y pierde el turno)'));return true}}});
{const old=battleArea;battleArea=function(){if(CUR==='c7_ribera')return 'relave';if(CUR==='c7_planta')return 'cave';if(CUR==='c7_tranque')return 'relave';return old()}}
/* his ending: the green spreads over him, and he stays as an old copper statue in clean water, where the birds sit */
{const old=bossStage;bossStage=function(cb){const fb=B.en.find(e=>ET[e.t].verdin&&e.dead&&!e.taken);if(!fb)return old.apply(this,arguments);
  const mins=B.en.filter(e=>e!==fb&&!e.dead);for(const e of mins){e.taken=1;e.dead=false;e.hp=0;e.sink=1}fb.taken=1;fb.dead=false;fb.hp=0;
  const hold=ms=>{const a=active;if(!a)return;const f=a.a.bind(a),g=a.b.bind(a);a.a=()=>{};a.b=()=>{};setTimeout(()=>{a.a=f;a.b=g},ms)};
  const ls=[Object.assign(L('','Don Cardenillo ñi trawa kom karü ngetuy.','La piel de Don Cardenillo se pone toda verde.'),{fx:()=>{fb.verdin=1;B.shake=8;sfx('cast');hold(2200)}}),
    Object.assign(L('','Nengümwelay. Ñi namun mew lif ko witruy.','Ya no se mueve. A sus pies corre agua limpia.'),{fx:()=>{sfx('heal');hold(2400)}}),
    Object.assign(L('','Pu üñüm ñi lipang mew anüpay. Rangkül choyüy.','Los pájaros se posan en sus brazos. Brotan juncos.'),{fx:()=>{B.flash=10;sfx('lvl');hold(2600)}}),
    L('','Ñuke Mapu Don Cardenillo nüfi: fewla pu üñüm ñi anüwe ngey.','Ñuke Mapu toma a Don Cardenillo: ahora es una estatua vieja, y los pájaros descansan en él.')];
  if(typeof atbModal==='function'&&B.atb)atbModal();
  say(ls,()=>{for(const e of mins){e.dead=true;e.fadeT=1}fb.dead=true;fb.fadeT=1;victory()})}}
function drawVerdin(c,e,cvs,cx,base,y){const st=e.verdin++,w=cvs.width,h=cvs.height,g=Math.min(1,st/110),pr=st<80?0:Math.min(1,(st-80)/110),up=st<180?0:Math.min(1,(st-180)/110);
  if(pr>0){ell(c,cx,base+2,20+46*pr,2+7*pr,'#2a4a34');ell(c,cx,base+1,18+44*pr,2+6*pr,'#2f78c8');ell(c,cx-4,base,12+36*pr,1+4*pr,'#64acf0');for(let i=0;i<3;i++){const q=((st+i*22)%66)/66;c.strokeStyle='rgba(224,244,255,'+(.7*(1-q)).toFixed(2)+')';c.lineWidth=1;c.beginPath();c.ellipse(cx,base+1,(16+44*pr)*q+2,(2+6*pr)*q+1,0,0,7);c.stroke()}}
  const [tc,tg]=mk(w,h);tg.drawImage(cvs,0,0);tg.globalCompositeOperation='source-atop';const gh=Math.round(h*g);tg.fillStyle='rgba(64,164,130,.62)';tg.fillRect(0,h-gh,w,gh);for(let i=0;i<gh;i+=3){tg.fillStyle=i%2?'rgba(170,236,204,.35)':'rgba(20,70,56,.35)';tg.fillRect((i*23)%w,h-gh+i,7,1)}
  c.drawImage(tc,cx-Math.floor(w/2),base-h+3);
  if(up>0){for(let i=0;i<9;i++){const s=i<5?-1:1,x=cx+s*(44+(i%5)*6),l=(16+(i%3)*7)*up;R(c,x,base+1-l,1,l,i%2?'#3a7a34':'#6aa84c');R(c,x-1,base+1-l,3,5*up,'#7a4a24')}
    for(const [ox,oy,d,cl,bl] of [[-26,-h*.62,0,'#e8ecf0','#c8d0d8'],[24,-h*.6,.25,'#3a3e48','#5a6070'],[0,-h-1,.45,'#b86a40','#d89868']]){const t=Math.min(1,Math.max(0,(up-d)/.5));if(t<=0)continue;const sx=Math.round(-20+(cx+ox+20)*t),sy=Math.round(10+(base+oy+4-10)*t+Math.sin(t*9)*6*(1-t)),fl=t<1?Math.floor(frame/4)%2:0;R(c,sx-1,sy-1,8,5,'#14161c');R(c,sx,sy,6,3,cl);R(c,sx+5,sy-3,4,4,'#14161c');R(c,sx+5,sy-2,3,3,cl);R(c,sx+8,sy-1,2,1,'#f0a020');R(c,sx-2,sy-1-fl*2,5,2,bl);R(c,sx+6,sy-2,1,1,'#14161c')}}}
function postBoss7(){const f=S.flags;f.free7=1;f.c7_ok=1;f.c7_porton=1;healAll();persist();
  say(F4([L('Kallfüray','Mina nürüfi. Welu lewfü petu kutranküley.','La mina se cerró. Pero el río sigue enfermo.'),
    L('Küyen','Miren estos cables. No bajan a Santiago: van para adentro de la cordillera.','(en castellano)'),
    L('Küyen','Todo este cobre... es para el Corazón. Le faltaba un pedazo a mi mapa. Era este.','(en castellano)'),
    L('Nawel','Alejandro Varela ka tüfa mew...','Alejandro Varela, aquí también...'),L('Rayen','Wüne lewfü. Ruka Pudawel mew wiñotuaiñ.','Primero el río. Volvamos a Ruka Pudawel.')]).concat([Object.assign(L('','Ko karü ngewelay.','El agua deja de salir verde.'),{fx:()=>sfx('lvl')})]),()=>{const a=MAPS.l_pudawel.arrive;loadMap('l_pudawel',a[0],a[1])})}

/* ---------- 5 · what is left to do ---------- */
function c7RestLeft(){const f=S.flags,n=3-c7Mud(),l=[n?[numW(n)+' pele trawün','sacar el barro de la orilla ('+n+')']:0,f.c7_lechuga?0:['feria ñi lechuga','ver las lechugas de la feria, en Santiago']].filter(x=>x);
  say([L('Lonko','Petu müley küdaw.','Todavía hay trabajo.'),L('','Petu: '+l.map(x=>x[0]).join('; ')+'.','Falta: '+l.map(x=>x[1]).join('; ')+'.')])}
function c7End(){S.flags.c7_done=1;S.gear.challa=1;S.gold+=180;healAll();
  say([L('Lonko','Pele nentungey. Lechuga kimngeay. Kümey.','El barro salió. La lechuga se va a analizar. Está bien.')].concat(F4([L('Nawel','Tunten antü mew tremotuay lewfü?','¿En cuántos días va a sanar el río?')]),[
    L('Lonko','Antü no: tripantu. Pichikeche kom küyen ko peay, ka wiriay.','Días no: años. Cada mes los niños van a mirar el agua, y lo van a anotar.'),
    L('Kuku','Tüfa tañi challa. Lewfü ñi kutrankületule, trawawge.','Esta es mi olla. Si el río se enferma otra vez, hazla sonar.'),
    Object.assign(L('','Kiñe challa ka pataka pura mari ngülliw!','La olla de la kuku: +5 de vida y las palabras de poder limpian más. Y ciento ochenta ngülliw.'),{fx:()=>sfx('lvl')})],F4([
    L('Küyen','El mapa está completo. Ahora sí: mawida miñche.','(en castellano y mapudungun) «Debajo de la cordillera.»')]),[
    L('','Mapocho lewfü rüf kutrankületuy, 2026 tripantu mew. Tüfachi nütram fey ñi dungu.','El río Mapocho se enfermó de verdad, a fines de 2026. Este capítulo es por él. (La mina y el villano de este juego son inventados.)'),
    L('','(Mawida miñche ñi nütram · deumangeay)','(Capítulo 8, debajo de la cordillera: en construcción.)')]),c7Refresh)}
function mainStep7(q){const f=S.flags;
  if(!f.c7_lonko)return q('Mapocho lewfü karü ngetuy. Ruka Pudawel mew amumün, Santiago mew.','Capítulo 7: el río Mapocho se puso verde. Vayan a Ruka Pudawel, junto a Santiago.');
  if(!f.c7_plan){const l=[f.c7_kuku?0:'a la kuku (Ruka Pudawel)',f.c7_feria?0:'a la feriante (Santiago)',f.c7_obrero?0:'al trabajador (Kilota)'].filter(x=>x);
    return l.length?q('Allkütumün. Feymew trawün müleay.','Capítulo 7: escuchen '+l.join(', ')+'. Después, el trawün en Ruka Pudawel.'):q('Ruka Pudawel mew trawün müley.','Capítulo 7: hablen con el lonko de Ruka Pudawel para el trawün.')}
  if(!f.c7_ok)return q('Lewfü inaltu amumün; ko lifmafimün.','Capítulo 7: entren por la orilla del río, al este de Santiago. En la planta, limpien el agua con las seis máquinas, en orden.');
  if(!f.free7)return q('Tranque mew Don Cardenillo kintufimün.','Capítulo 7: busquen a Don Cardenillo en el tranque de relaves.');
  if(!f.c7_rest)return q('Ruka Pudawel mew lonko dunguaeymünmew.','Capítulo 7: hablen con el lonko de Ruka Pudawel.');
  if(!f.c7_done){const l=[c7Mud()<3?'saquen el barro de la orilla ('+(3-c7Mud())+')':0,f.c7_lechuga?0:'vean las lechugas de la feria, en Santiago'].filter(x=>x);return l.length?q('Pele nentumün lewfü inaltu.','Capítulo 7: '+l.join('; ')+'.'):q('Ruka Pudawel mew wiñomün.','Capítulo 7: vuelvan a Ruka Pudawel.')}
  return q('Mawida miñche ñi nütram deumangeay.','Capítulo 8, debajo de la cordillera: en construcción. Mientras tanto, hay muchos encargos y lugares por conocer.')}
/* the world map: while the mine runs, the Mapocho (and the Maipo below it) is green there too */
{const old=worldGround;let src=null,gr=null;worldGround=function(){const cv=old.apply(this,arguments),f=S.flags;if(!f.c6_done||f.free7)return cv;if(src===cv&&gr)return gr;
  const k=cv.width/(MAPS.wallmapu.w*T),X=Math.round(16*T*k),Y=Math.round(25*T*k),w=Math.round(33*T*k),h=Math.round(13*T*k),[g,c]=mk(cv.width,cv.height);c.drawImage(cv,0,0);const id=c.getImageData(X,Y,w,h),d=id.data,rows=MAPS.wallmapu.rows,ramp=[WGREEN.t[5],WGREEN.t[3],WGREEN.t[1],WGREEN.w,WGREEN.f];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,r=d[i],q=d[i+1],b=d[i+2],tx=Math.floor((X+x)/k/T),ty=Math.floor((Y+y)/k/T);if(b<r+18||b<q-2)continue;
    let wet=false;for(let a=-1;a<2&&!wet;a++)for(let e=-1;e<2;e++)if((rows[ty+a]||'')[tx+e]==='~'){wet=true;break}if(!wet||(rows[ty]||'')[tx]==='u'||(rows[ty]||'')[tx]==='$')continue;
    const l=Math.min(.999,(r*.3+q*.59+b*.11)/255*1.15)*4,j=Math.floor(l),t=l-j;for(let z=0;z<3;z++)d[i+z]=ramp[j][z]*(1-t)+ramp[Math.min(4,j+1)][z]*t}
  c.putImageData(id,X,Y);src=cv;gr=g;return g}}
