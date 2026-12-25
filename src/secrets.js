/* ============================================================
   ELLKAWKÜLELU · FIVE HIDDEN PLACES AND THEIR SECRET BOSSES (Dec 24, 2026)
   A radio man in Alimapu looks for the voices of his grandmother's generation: a firm (NubeAustral, invented) copied the cassettes, locked them in its
   machine and threw the cassettes away.  A technician who was ashamed of it cut the password in four words and hid each where the companies hide what
   nobody should see.  Each hidden place has its own kind of puzzle:
     s_wapi    an island of plastic, by boat from the rocks of Kollofwe          · body words: where is each animal tied?        · Fütra Ñeweñ (ghost net)
     s_kuyul   a dead coal mine under the sea at Arawko, dark                    · the cardinal points, said through the land    · Kuyul Makina
     s_litio   a brine cave under the salt flat                                  · a sliding floor                               · Chadi Koynawe (battery crab)
     s_papel   the cellar of the land registry in Santiago                       · numbers                                       · Fütra Papel
     s_voces   behind the Heart, after the end of the story: Elkan Dungu         · the four words in order, then four voices     · Fütra Tromü (the superboss)
   Machines, rubbish and paper; never a ngen, a spirit or a person.  The voices are invented; no real recording is quoted.
   Flags: sw:wapi/kuyul/litio/papel (words), s_*b (bosses), s_open, s_vN (voices), s_voz (freed).   Every line of Mapudungun is a draft (review_all.xlsx, tab 28).
   ============================================================ */
Object.assign(ET,{
 fnewen:{name:'Fütra Ñeweñ',hp:620,atk:26,xp:190,gold:[120,120],bs:98,dirt:1,mini:1,sboss:1},
 kuyulm:{name:'Kuyul Makina',hp:640,atk:25,xp:200,gold:[120,120],bs:98,machine:1,mini:1,sboss:1},
 chadikoy:{name:'Chadi Koynawe',hp:640,atk:30,xp:200,gold:[120,120],bs:98,machine:1,mini:1,sboss:1},
 tromu:{name:'Fütra Tromü',hp:2300,atk:44,xp:700,gold:[500,500],boss:1,sboss:1,bs:98,machine:1,shield:3}});
Object.assign(ET.papel,{hp:500,atk:24});
Object.assign(GEAR,{wampo:{m:'pichi wampo',es:'una canoa chica tallada: +4 de vida para todos',p:0,nobuy:1},lampara:{m:'pelontuwe',es:'la lámpara del minero: defensa +1 para todos',p:0,nobuy:1},
 chadi:{m:'lif chadi',es:'sal limpia de la salina: +5 de vida para todos',p:0,nobuy:1},titulo:{m:'mapu ñi papel',es:'los papeles de la tierra, devueltos: las palabras de poder limpian más (+1)',p:0,nobuy:1},
 kaset:{m:'kaset',es:'la voz de los antiguos: +10 de vida, y cada encuentro empieza con +2 de newen',p:0,nobuy:1}});
{const old=mStats;mStats=function(id){const s=old(id),g=S.gear;if(g.wampo)s.max+=4;if(g.lampara)s.def+=1;if(g.chadi)s.max+=5;if(g.titulo)s.atk+=1;if(g.kaset)s.max+=10;return s}}
{const old=startBattle;startBattle=function(p,o){if(S.gear.kaset&&!(o&&o.noradio))S.sp=Math.min(SPMAX,(S.sp||0)+2);return old.apply(this,arguments)}}

/* ---------- the four words ---------- */
const SWORD={wapi:'Petu',kuyul:'mongeley',litio:'taiñ',papel:'kewün'},SWN=()=>Object.keys(SWORD).filter(k=>S.flags['sw:'+k]).length;
const swGive=k=>{S.flags['sw:'+k]=1;persist();return [L('','Kiñe nemül wirikonküley: «'+SWORD[k]+'».','Alguien dejó una palabra escrita con plumón: «'+SWORD[k]+'». ('+SWN()+' de 4)')]};

/* ---------- pictures ---------- */
/* Brandon's art (src/areaart.js, tools/area_art.py): APIC[name] once loaded; the drawings below stay as a fallback for the first instant */
const APIC={},AGR={},ABG={};for(const k in AREAART.obj){const im=new Image();im.onload=()=>{const w=Math.ceil(im.naturalWidth/2),h=Math.ceil(im.naturalHeight/2);APIC[k]=hiC(w,h,c=>c.drawImage(im,Math.floor((w*2-im.naturalWidth)/2),h*2-im.naturalHeight))};im.src=AREAART.obj[k]}
for(const k in AREAART.ground){const im=new Image();im.src=AREAART.ground[k];AGR[k]=im}for(const k in AREAART.bg){const im=new Image();im.src=AREAART.bg[k];ABG[k]=im}
{const old=animPainted;animPainted=function(c,a){const im=ABG[a];if(im&&im.complete&&im.naturalWidth){c.drawImage(im,Math.round((LW-400)/2),0,400,224);return areaFx(c,a)}return old.apply(this,arguments)}}   /* over the old picture, at twice its sharpness */
function areaFx(c,a){const F=frame,o=Math.round((LW-400)/2);
 if(a==='isla')for(let i=0;i<26;i++){const x=(i*53+Math.floor(F*.3))%LW,y=76+(i*17)%18;if((F+i*9)%60<11)R(c,x,y,3,1,'#cfeaff')}
 if(a==='kuyul')for(let i=0;i<3;i++){const x=[179,195,212][i]+o,g=.10+.05*Math.sin(F/9+i*2);ell(c,x,33,20,15,'rgba(255,190,90,'+g+')')}
 if(a==='sal')for(let i=0;i<16;i++){const x=150+(i*37)%100+o,y=(F*.25+i*31)%110+8;R(c,x,y,1,1,'rgba(255,255,255,'+(.5+.4*Math.sin(F/14+i))+')')}
 if(a==='archivo'){for(let i=0;i<14;i++){const x=(i*61+F*.1)%LW,y=(i*29+F*.08)%150+20;R(c,x,y,1,1,'rgba(255,226,160,.5)')}ell(c,200+o,52,44,34,'rgba(255,214,130,'+(.06+.02*Math.sin(F/5)*Math.sin(F/31))+')')}
 if(a==='nube')for(let i=0;i<34;i++){const L=i%2?270:62,x=L+(i*23)%64+o,y=62+(i*13)%52;if((F+i*17)%50<22)R(c,x,y,1,1,['#60e080','#58d8ff','#ffb040'][i%3])}}
const SPIC={};const sPic=(k,w,h,fn)=>SPIC[k]||(SPIC[k]=hiC(w,h,fn));const SO='#14161c';
const netPic=()=>sPic('net',26,20,(c)=>{ell(c,26,36,24,4,'rgba(0,0,0,.26)');for(const [x,y,r] of [[16,28,11],[34,27,13],[25,20,10]]){ell(c,x,y,r+1.5,r*.72+1.5,SO);ell(c,x,y,r,r*.72,'#5c6660');ell(c,x-2,y-3,r*.7,r*.42,'#8a948a')}
  for(let i=0;i<9;i++){c.strokeStyle=i%2?'#e08a30':'#f0b050';c.lineWidth=1.6;c.beginPath();c.moveTo(6+i*5,14);c.lineTo(i*5,36);c.stroke();c.beginPath();c.moveTo(4+i*5,14);c.lineTo(10+i*5,37);c.stroke()}ell(c,42,20,4,4,SO);ell(c,42,20,3,3,'#d8402c')});
const hatchPic=()=>sPic('hatch',26,18,(c)=>{ell(c,26,32,24,4,'rgba(0,0,0,.28)');ell(c,26,24,24,11,SO);ell(c,26,23,22,9.4,'#6a3a22');ell(c,25,21,20,7.6,'#94522e');for(let i=0;i<5;i++)R(c,12+i*6,15,2,14,'#5a2e1a');R(c,20,18,13,6,SO);R(c,21,19,11,3,'#c8c0b0');for(let i=0;i<12;i++)R(c,6+h2(i,1,401)*40,16+h2(i,2,401)*12,2,2,'#c07a44')});
const crackPic=()=>sPic('crack',26,14,(c)=>{ell(c,26,16,23,9,'rgba(120,180,200,.5)');ell(c,26,16,17,6,'#4a90a8');ell(c,24,15,10,3.4,'#a8e4f0');c.strokeStyle='#8a8878';c.lineWidth=2;for(const [a,b,x,y] of [[8,14,0,6],[42,14,51,5],[14,24,8,27],[38,23,46,27],[26,6,27,0]]){c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()}});
const backPic=()=>sPic('back',24,32,(c)=>{ell(c,24,61,22,3,'rgba(0,0,0,.3)');R(c,4,4,40,56,SO);R(c,6,6,36,52,'#8a7c6a');R(c,10,14,28,44,SO);R(c,12,16,24,42,'#4a5a48');R(c,14,18,9,16,'#5e705a');R(c,25,18,9,16,'#5e705a');R(c,14,38,9,18,'#5e705a');R(c,25,38,9,18,'#5e705a');R(c,31,35,3,4,'#e8c850');R(c,14,7,20,6,SO);R(c,15,8,18,4,'#f4eed8');for(let i=0;i<4;i++)R(c,17+i*4,9,2,2,'#8a2a20')});
const servPic=o=>sPic('serv'+o,28,40,(c)=>{ell(c,28,77,26,4,'rgba(0,0,0,.35)');R(c,4,4,48,72,SO);R(c,7,7,42,66,o?'#e4ecee':'#3a4450');R(c,7,7,42,4,o?'#ffffff':'#5a6674');R(c,11,15,34,20,SO);R(c,13,17,30,16,o?'#1c6a5a':'#101820');for(let i=0;i<4;i++)R(c,16+i*7,28,5,2,o?'#a0ffe0':'#4a5662');
  for(let i=0;i<5;i++){R(c,11,40+i*6,34,4,'#20262e');R(c,38,41+i*6,3,2,(i+o)%2?'#60e080':'#e0503c')}});
const junkPic=i=>sPic('junk'+i,24,24,(c)=>{ell(c,24,45,21,3,'rgba(0,0,0,.3)');const C=[['#3a78c8','#7ab4f0'],['#d84a34','#f48a6c'],['#e8b430','#fce080'],['#4a9a58','#8ad890'],['#d8dcd8','#ffffff']];
  for(let k=0;k<13;k++){const x=6+h2(k,i,411)*34,y=40-(k/13)*28-h2(k,i,412)*4,q=C[Math.floor(h2(k,i,413)*5)],w=6+h2(k,i,414)*6;if(k%3===2){ell(c,x,y,w*.62+1,w*.5+1,SO);ell(c,x,y,w*.62,w*.5,q[0]);ell(c,x-1.5,y-1.5,w*.3,w*.22,q[1])}else{R(c,x-w/2-1,y-4,w+2,8,SO);R(c,x-w/2,y-3,w,6,q[0]);R(c,x-w/2,y-3,w,2,q[1])}}});
const cabPic=(n,d)=>sPic('cab'+n+(d?1:0),18,30,(c)=>{ell(c,18,58,17,2.6,'rgba(0,0,0,.35)');R(c,1,2,34,56,SO);R(c,3,4,30,52,n?'#5a7a6a':'#6a6258');R(c,3,4,30,3,n?'#8ab09c':'#968c7c');for(let i=0;i<3;i++){R(c,5,10+i*15,26,13,SO);R(c,6,11+i*15,24,11,n?'#6e927e':'#7e7466');R(c,14,17+i*15,8,2,'#d8c890')}
  if(n){R(c,6,9,24,14,SO);R(c,7,10,22,12,d?'#a8e080':'#f8f0d0');c.fillStyle='#20160c';c.font='bold 12px monospace';c.textAlign='center';c.fillText(String(n),18,20)}else for(let i=0;i<3;i++)R(c,9+i*7,0,5,4,['#f0e8d0','#d8ccb0','#fff8e4'][i])});
const boardPic=()=>sPic('board',26,26,(c)=>{R(c,6,30,5,20,SO);R(c,41,30,5,20,SO);R(c,2,4,48,30,SO);R(c,4,6,44,26,'#6a4a2a');R(c,7,9,38,20,'#22302a');for(let i=0;i<3;i++)R(c,11,13+i*5,28-(i%2)*8,2,'#d8e4d8')});
const lampPic=o=>sPic('lamp'+o,12,20,(c)=>{R(c,10,0,3,12,SO);R(c,5,11,14,18,SO);R(c,7,13,10,14,o?'#ffd860':'#3a3e44');if(o){ell(c,12,20,4,5,'#fffbe0')}R(c,7,9,10,3,'#8a7450')});
const ladderPic=()=>sPic('ladder',18,34,(c)=>{ell(c,18,64,15,3,'rgba(0,0,0,.4)');for(const x of [8,24]){R(c,x-1,0,6,66,SO);R(c,x,0,4,65,'#9a7040')}for(let i=0;i<7;i++){R(c,9,4+i*9,18,5,SO);R(c,9,5+i*9,18,3,'#c89858')}});
const boatPic=()=>sPic('boat',34,18,(c)=>{ell(c,34,30,32,5,'rgba(20,60,90,.4)');c.fillStyle=SO;c.beginPath();c.moveTo(1,10);c.quadraticCurveTo(34,46,67,10);c.lineTo(58,8);c.lineTo(10,8);c.fill();c.fillStyle='#8a5a30';c.beginPath();c.moveTo(5,12);c.quadraticCurveTo(34,40,63,12);c.fill();c.fillStyle='#4a2c16';c.beginPath();c.ellipse(34,12,24,5,0,0,7);c.fill();R(c,24,10,4,6,'#c89058');R(c,40,10,4,6,'#c89058')});
/* the four animals of the island; the orange net shows where each is tied */
const ANI={lame:{at:'pel',m:'Lame',es:'un lobo marino'},kawkaw:{at:'müpü',m:'Kaukaw',es:'una gaviota'},challwa:{at:'külen',m:'Fütra challwa',es:'un pez grande, en una poza'},yeku:{at:'namun',m:'Yeku',es:'un cormorán'}};
const aniPic=(k,free)=>sPic('ani'+k+(free?1:0),34,30,(c)=>{const N=(x,y,rx,ry)=>{if(free)return;for(let i=0;i<4;i++){c.strokeStyle=i%2?'#f0a040':'#d87420';c.lineWidth=2;c.beginPath();c.ellipse(x+i*1.6-2,y,rx,ry,0,0,7);c.stroke()}for(let i=0;i<4;i++){c.strokeStyle='#f0a040';c.lineWidth=1.4;c.beginPath();c.moveTo(x-rx+i*rx*.6,y-ry);c.lineTo(x-rx+i*rx*.6+3,y+ry);c.stroke()}};ell(c,34,55,28,4,'rgba(0,0,0,.26)');
  if(k==='lame'){ell(c,36,44,25,12,SO);ell(c,36,44,23,10,'#6a4a34');ell(c,33,41,18,6,'#94704e');ell(c,16,26,8,17,SO);ell(c,16,26,6.4,15.4,'#7a583c');ell(c,14,13,10,8.6,SO);ell(c,14,13,8.4,7,'#8a6646');ell(c,8,16,5,4,'#c8a484');ell(c,12,11,1.8,1.8,'#101010');ell(c,5,14,1.8,1.4,'#101010');ell(c,60,48,7,5,SO);ell(c,60,48,5,3.4,'#5a3e2a');ell(c,26,52,9,4,SO);ell(c,26,52,7,2.6,'#5a3e2a');N(16,27,9,6)}
  if(k==='kawkaw'||k==='yeku'){const d=k==='yeku',A=d?'#1c2430':'#f4f6f8',B=d?'#3a4a5e':'#c4d0dc';for(const x of [28,37]){R(c,x,42,3,13,d?'#2c2c2c':'#e8a030');R(c,x-3,54,8,2,d?'#2c2c2c':'#e8a030')}ell(c,34,34,18,12,SO);ell(c,34,34,16.4,10.4,A);ell(c,40,32,15,8,SO);ell(c,40,32,13.4,6.4,B);R(c,16,d?6:12,8,d?24:16,SO);R(c,18,d?7:13,5,d?22:14,A);ell(c,19,d?9:14,8,7,SO);ell(c,19,d?9:14,6.4,5.4,A);R(c,2,d?8:13,12,4,SO);R(c,3,d?9:14,11,2,d?'#c8a050':'#f0b030');ell(c,17,d?8:13,1.6,1.6,d?'#40e0c0':'#101010');d?N(32,49,10,4):N(42,32,14,8)}
  if(k==='challwa'){ell(c,34,40,32,15,SO);ell(c,34,40,30,13,'#2e78a8');ell(c,30,36,20,5,'#6ab4dc');ell(c,30,40,19,9,SO);ell(c,30,40,17.4,7.4,'#c8a4a0');ell(c,28,38,13,4,'#f0d0c4');c.fillStyle=SO;c.beginPath();c.moveTo(44,40);c.lineTo(60,29);c.lineTo(60,51);c.fill();c.fillStyle='#b88078';c.beginPath();c.moveTo(46,40);c.lineTo(58,32);c.lineTo(58,48);c.fill();ell(c,18,38,2,2,'#101010');N(50,40,6,9)}});

/* ---------- the maps ---------- */
const sGrid=(w,h,f,b)=>Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x===0||y===0||x===w-1||y===h-1?(b||'#'):f));
const sMap=(k,o)=>{const m=Object.assign({lv:[10,4],floor:',',bg:'cave',song:'cave',pal:'ash',pave:1,trees:'koyam',region:'place',signs:{},chests:{},ents:[],edges:{}},o);m.w=m.rows[0].length;m.h=m.rows.length;MAPS[k]=m;MAPROWS[k]=m.rows};
const SV={s_wapi:{},s_kuyul:{},s_kuyul2:{},s_papel:{},s_voces:{}};     /* 'V' tiles: what stands there and what it does */
{const W=30,H=19,g=sGrid(W,H,'.','~');for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot((x-14.5)/12.6,(y-8.6)/7.4)+(h2(x,y,421)-.5)*.13;if(d>1)g[y][x]='~'}
 for(let y=12;y<17;y++)for(let x=14;x<17;x++)g[y][x]='.';for(let x=0;x<W;x++)g[17][x]=g[18][x]='~';
 for(const [k,x,y] of [['lame',5,8],['kawkaw',9,4],['yeku',21,5],['challwa',23,11]]){for(let b=y-1;b<y+3;b++)for(let a=x-1;a<x+2;a++)g[b][a]='.';g[y][x]='V';SV.s_wapi[x+','+y]={a:k}}
 g[17][15]='V';SV.s_wapi['15,17']={boat:1};let n=0;for(let y=3;y<14;y++)for(let x=4;x<26;x++)if(g[y][x]==='.'&&h2(x,y,431)<.13&&Math.hypot(x-15,y-6)>2.6&&!(x>13&&x<17&&y>8)&&!(Math.abs(x-9)<2&&Math.abs(y-13)<3)&&!Object.keys(SV.s_wapi).some(k=>{const [a,b]=k.split(',');return Math.abs(a-x)<2&&Math.abs(b-y)<3})){g[y][x]='V';SV.s_wapi[x+','+y]={j:n++%5}}
 g[9][6]='.';g[13][9]='C';for(const [a,b] of [[9,12],[10,13],[8,13],[10,12]])if(g[b][a]!=='.'){g[b][a]='.';delete SV.s_wapi[a+','+b]}
 sMap('s_wapi',{name:'Fotra wapi',g:{es:'Una isla de basura en medio del mar'},floor:'.',bg:'coast',song:'coast',pal:undefined,pave:0,trees:'lafken',rows:g.map(r=>r.join('')),arrive:[15,16],chests:{'9,13':'s_c1'},
  ents:[{kind:'enemy',x:15,y:6,fixed:1,party:['fnewen'],mini:1,flag:'s_wapib',req:'s_ani',lv:[10,4],area:'isla',
   pre:[L('','Kom ñeweñ trawüluwi!','¡Todas las redes se juntan!'),L('Fütra Ñeweñ','... Kom ... nüan ... kom ...','... Voy a atraparlo ... todo ...'),L('Rayen','Iney no rume entukelaeymew. Welu petu nükeimi.','Nadie te recoge. Pero tú sigues atrapando.')],after:()=>sAfter('wapi')}]})}
{const W=20,H=15,g=sGrid(W,H,',');for(let x=0;x<W;x++)g[7][x]='=';for(let y=0;y<H;y++)g[y][10]='=';for(const [x,y] of [[2,2],[3,3],[16,2],[17,11],[2,12],[5,11],[15,12],[14,3]])g[y][x]='#';
 const V=SV.s_kuyul;g[4][7]='V';V['7,4']={b:1};g[4][13]='V';V['13,4']={l:1};for(let i=0;i<5;i++){g[11][3+i*3+(i>2?1:0)]='V';V[(3+i*3+(i>2?1:0))+',11']={p:i}}
 g[7][10]='=';sMap('s_kuyul',{name:'Kuyul rüpü',g:{es:'La mina de carbón que pasa debajo del mar'},rows:g.map(r=>r.join('')),arrive:[12,6],ents:[]});
 const h=sGrid(24,14,',');for(let x=0;x<18;x++)h[7][x]='=';for(const [x,y] of [[3,3],[7,2],[12,3],[18,2],[4,11],[9,10],[14,11],[21,11]])h[y][x]='#';h[3][21]='C';h[3][5]='V';SV.s_kuyul2['5,3']={l:1};
 sMap('s_kuyul2',{name:'Kuyul ruka',g:{es:'El fondo de la mina: aquí quedó una máquina encendida'},rows:h.map(r=>r.join('')),arrive:[2,7],chests:{'21,3':'s_c2'},
  ents:[{kind:'enemy',x:18,y:7,fixed:1,party:['kuyulm'],mini:1,flag:'s_kuyulb',lv:[10,4],area:'kuyul',
   pre:[L('','Dumiñ mew epu kelü nge pelomi.','En lo oscuro se encienden dos ojos rojos.'),L('Kuyul Makina','Chuku, chuku... Doy kuyul! Doy kuyul!','Chucu, chucu... ¡Más carbón! ¡Más carbón!'),L('Nawel','Mina nürüfi mari tripantu dewma. Iney no rume feypilaeymew am?','La mina cerró hace diez años. ¿Nadie te avisó?')],after:()=>sAfter('kuyul')}]})}
sMap('s_litio',{name:'Chadi miñche',g:{es:'Debajo de la salina: el suelo resbala'},floor:'.',pal:'salar',pave:0,arrive:[11,13],chests:{'18,4':'s_c3'},rows:[
 '######################','#.......#............#','#......#.#...........#','#.................#..#','#..#..........##..C..#','#...................##','#....................#','#.....#.#............#',
 '##..........#.......##','#...................##','#......#.......#.....#','#...#........#.......#','#...#.#.........#..#.#','#..........=.........#','###########=##########'],
 ents:[{kind:'enemy',x:5,y:4,fixed:1,party:['chadikoy'],mini:1,flag:'s_litiob',lv:[10,4],area:'sal',
  pre:[L('','Chadi mew epu fütra kuwü nengümi!','¡Dos pinzas enormes se mueven en la sal!'),L('Chadi Koynawe','Bip! Kiñe pataka... aylla mari aylla... Ko! Ko!','¡Bip! Cien por ciento... noventa y nueve... ¡Agua! ¡Agua!'),L('Llankapan','Kom ko pütokoimi. Chadiwe angküley eymi mew.','Te tomaste toda el agua. La salina se seca por tu culpa.')],after:()=>sAfter('litio')}]});
const SCAB=[17,71,38,83,25,52,64,46,99,12];
{const W=24,H=18,g=sGrid(W,H,','),V=SV.s_papel,gaps=[[5,17],[11,21],[3,14],[8,19]];let n=0;[4,7,10,13].forEach((y,r)=>{for(let x=2;x<22;x++){if(gaps[r].includes(x)||x===gaps[r][0]+1)continue;g[y][x]='V';V[x+','+y]={c:0}}});
 [[3,4],[9,4],[14,4],[5,7],[17,7],[6,10],[11,10],[18,10],[4,13],[15,13]].forEach(([x,y],i)=>{g[y][x]='V';V[x+','+y]={c:SCAB[i]}});for(let x=11;x<14;x++)g[17][x]='=';for(let x=0;x<W;x++)if(x<11||x>13)g[17][x]='#';g[1][21]='C';
 sMap('s_papel',{name:'Papel ruka',g:{es:'El sótano del registro de tierras'},rows:g.map(r=>r.join('')),arrive:[12,16],chests:{'21,1':'s_c4'},ents:[{kind:'enemy',x:12,y:2,fixed:1,party:['papel'],mini:1,flag:'s_papelb',req:'s_pap3',lv:[8,4],area:'archivo',
  pre:[L('Fütra Papel','Alto ahí. Esos documentos no salen sin timbre, sin firma, sin copia y sin la copia de la copia.','(en castellano)'),L('Kallfüray','Tüfachi papel mew taiñ lof ñi üy wirikonküley. Iñchiñ taiñ ngey.','En estos papeles están los nombres de nuestros lofs. Son nuestros.'),L('Fütra Papel','¡Vuelva mañana!','(en castellano)')],after:()=>sAfter('papel')}]})}
{const W=28,H=18,g=sGrid(W,H,','),V=SV.s_voces;for(const x of [3,6,9,18,21,24])for(const y of [4,8,12]){g[y][x]='V';V[x+','+y]={r:1}}[[6,8],[21,8],[6,12],[21,12]].forEach(([x,y],i)=>{V[x+','+y]={v:i}});for(let y=2;y<H;y++)g[y][14]='=';g[2][14]='V';V['14,2']={k:1};
 sMap('s_voces',{name:'Elkan dungu',g:{es:'Las palabras guardadas: el archivo de NubeAustral'},lv:[22,4],rows:g.map(r=>r.join('')),arrive:[14,16],ents:[{kind:'enemy',x:14,y:6,fixed:1,party:['tromu'],boss:1,flag:'s_voz',req:'s_v4',lv:[22,4],pre:[
  L('Fütra Tromü','Hemos detectado actividad inusual en su cuenta. Las voces son propiedad de NubeAustral.','(en castellano)'),L('Küyen','Feyti dungu tami ngelay. Kiñe kaset mew küpay, kiñe kuku ñi wün mew.','Esas palabras no son tuyas. Vinieron en un casete, de la boca de una abuela.'),L('Fütra Tromü','¿Acepta los términos y condiciones? Sí. Sí, para siempre.','(en castellano)'),L('Nawel','No!','¡No!')]}]})}
/* the ways in */
const SDOOR={wapi:['w_kollof',()=>APIC.net||netPic()],kuyul:['c_arawko',()=>APIC.hatch||hatchPic()],litio:['w_chadi',()=>APIC.hole||crackPic()],papel:['c_santiago',()=>APIC.door||backPic()]};
for(const k in SDOOR)addPost(SDOOR[k][0],'s_'+k,{pic:SDOOR[k][1],go:()=>sEnter[k]()});
const sAt=k=>{const p=GPOST[SDOOR[k][0]];const [x,y]=Object.keys(p).find(q=>p[q].id==='s_'+k).split(',').map(Number);return [SDOOR[k][0],x,y+1]},sOut=k=>{sfx('door');loadMap(...sAt(k))};
{const m=MAPS.c9_corazon,r=m.rows.map(q=>[...q]);r[13][32]='V';m.rows=r.map(q=>q.join(''));MAPROWS.c9_corazon=m.rows;(GPOST.c9_corazon=GPOST.c9_corazon||{})['32,13']={id:'s_voces',pic:()=>APIC[S.flags.s_open?'vault1':'vault0']||servPic(S.flags.s_open?1:0),go:()=>sLock()}}
for(const k of ['litio','papel']){const [a,x,y]=sAt(k),m=MAPS['s_'+k];m.edges.down={to:a,x,y}}
MAPS.s_voces.edges.down={to:'c9_corazon',x:32,y:14};{const r=[...MAPS.s_voces.rows[17]];r[14]='=';MAPS.s_voces.rows[17]=r.join('')}

/* ---------- getting in ---------- */
const sEnter={
 wapi(){say([L('','Kiñe fütra ñeweñ. Lafken püle amuley, ka afkelay.','Una red enorme. Sigue mar adentro, y no se acaba.')].concat(S.flags['sw:wapi']?[]:F4([L('Nawel','Tüfa mew kiñe wampo ellkaley.','Aquí hay una canoa escondida.')])),()=>choose({m:'Ñeweñ inayafiyiñ?',es:'¿Seguimos la red?'},[{m:'May, wampotuaiñ.',g:gl('Sí, vamos en la canoa'),v:1},{m:'Fewla no.',g:gl('Ahora no'),v:0}],v=>{if(v){sfx('door');loadMap('s_wapi',15,16)}},true,true))},
 /* three, one, four: the old miner's knock */
 kuyul(){const K=[3,1,4];say([L('','Kiñe fücha wülngiñ, pañilwe. Ponwitu nürüfküley.','Una puerta de fierro vieja en el suelo. Está cerrada por dentro.'),L('','Wirikonküley: «Küla, kiñe, meli. Fey allkütungeaimi.»','Hay algo escrito: «Tres, uno, cuatro. Así te van a escuchar».')],()=>{const step=i=>{if(i>2){sfx('door');return say([L('','Trr! Wülngiñ nülay.','¡Trr! Se abre la puerta.')],()=>{S.skuy=0;loadMap('s_kuyul',12,6)})}
    choose({m:['Mütrünge wülngiñ!','Ka wiño!','Ka kiñe rupa!'][i],es:'¿Cuántos golpes?'},[1,2,3,4,5].map(n=>({m:'Tok '.repeat(n).trim()+'.',v:n})),v=>{if(v===null)return;if(v===K[i]){for(let q=0;q<v;q++)setTimeout(()=>sfx('block'),q*130);return step(i+1)}sfx('bad');say([L('','Iney no rume llowdungulay.','Nadie contesta.')])},true,true)};step(0)})},
 litio(){say([L('','Chadi trafoy. Miñche ko lüfkey, kallfü.','La sal está quebrada. Debajo brilla agua azul.')],()=>choose({m:'Konaiñ?',es:'¿Entramos?'},[{m:'May!',g:gl('¡Sí!'),v:1},{m:'No, llükan.',g:gl('No, me da miedo'),v:0}],v=>{if(v){sfx('hurt');say([L('','Trrak! Kom nagiyiñ!','¡Crac! ¡Nos caemos todos!')],()=>loadMap('s_litio',11,13))}},true,true))},
 papel(){if(S.flags['sw:papel']||S.flags.s_papin){sfx('door');return loadMap('s_papel',12,16)}const n=[27,72,62,67,26][rnd(5)],o=[27,72,62,67,26].sort(()=>Math.random()-.5);
  say([L('','Furi wülngiñ. «Atención solo con número.»','La puerta de atrás del registro. Hay una máquina de números y un altoparlante.'),L('Altoparlante','Número... '+numW(n)+'!','(La voz del altoparlante aprendió a contar en mapudungun.)')],()=>choose({m:'Chem número nieimi?',es:'¿Qué número tienes?'},o.map(q=>({m:String(q),v:q})),v=>{if(v===null)return;if(v!==n){sfx('bad');return say([L('Altoparlante','Femlay! Ka üngümnge.','¡No es ese! Espera otra vez.')])}S.flags.s_papin=1;sfx('door');loadMap('s_papel',12,16)},true,true))}};
/* the machine behind the Heart: the four words in order */
function sLock(){const f=S.flags,n=SWN();if(f.s_open){sfx('door');return loadMap('s_voces',14,16)}
 if(!f.c9_done)return say([L('','NubeAustral. Umawküley.','Una máquina de NubeAustral, dormida.')]);
 if(n<4)return say([L('NubeAustral','Contraseña: '+Object.keys(SWORD).map(k=>f['sw:'+k]?'●':'○').join(' '),'(Faltan palabras: '+n+' de 4.)')]);
 const seq=Object.values(SWORD),pick=i=>{if(i>3){f.s_open=1;persist();sfx('lvl');buildLayers();return say([L('','«Petu mongeley taiñ kewün.»','«Nuestra lengua todavía vive.»'),L('','Wülngiñ nülay!','¡Se abre la puerta!')],()=>loadMap('s_voces',14,16))}
  const o=seq.map((m,j)=>({m,v:j,dis:j<i})).sort((a,b)=>h2(a.v,7,441)-h2(b.v,7,441));choose({m:'Contraseña: '+(i?seq.slice(0,i).join(' ')+' ...':'...'),es:'Las cuatro palabras, en orden'},o,v=>{if(v===null)return;if(v===i){sfx('ok');return pick(i+1)}sfx('bad');say([L('NubeAustral','Contraseña incorrecta.','(en castellano)')])},true,true)};pick(0)}

/* ---------- inside ---------- */
const SDIR=[['right','Antü tripakey püle.','Hacia donde sale el sol.'],['up','Santiago müley püle.','Hacia donde está Santiago.'],['left','Antü konkey püle.','Hacia donde se entra el sol.'],['down','Chilwe müley püle.','Hacia donde está Chiloé.'],['right','Puelmapu müley püle.','Hacia donde está Puelmapu.']];
{const old=edge;edge=function(d){if(CUR!=='s_kuyul'&&CUR!=='s_kuyul2')return old.apply(this,arguments);if(CUR==='s_kuyul2'){if(d!=='left')return;S.skuy=0;return loadMap('s_kuyul',12,6)}
  const n=S.skuy||0,ok=SDIR[n][0]===d,at={right:[1,7],left:[18,7],up:[10,13],down:[10,1]}[d];if(ok&&n===4){S.skuy=0;sfx('door');return loadMap('s_kuyul2',2,7)}
  S.skuy=ok?n+1:0;sfx(ok?'ok':'bad');loadMap('s_kuyul',at[0],at[1],true);if(!ok&&n)say([L('','Kom pelom chongi. Ka wüne mew mülepaiñ.','Se apagan todas las lámparas. Estamos otra vez al principio.')])}}
{const m=MAPS.s_kuyul;m.edges={up:{to:'s_kuyul',x:10,y:13},down:{to:'s_kuyul',x:10,y:1},left:{to:'s_kuyul',x:18,y:7},right:{to:'s_kuyul',x:1,y:7}};MAPS.s_kuyul2.edges={left:{to:'s_kuyul',x:12,y:6}}}
/* under the salt the floor slides: on, until something stops you */
{const old=onStep;onStep=function(){const r=old.apply(this,arguments);if(CUR!=='s_litio'||active||mode!=='map'||P.moving||grid[P.y][P.x]!=='.')return r;const [dx,dy]=DV[P.dir],x=P.x+dx,y=P.y+dy,e=entAt(x,y);
  if(y>=M.h)return r;if(e){if(e.kind==='enemy')engage(e);return r}if(walk(x,y)){tryMove(P.dir);P.spd=.3}return r}}
{const old=interact;interact=function(){const T2=SV[CUR];if(T2){const [dx,dy]=DV[P.dir],x=P.x+dx,y=P.y+dy,o=T2[x+','+y];if(o&&!entAt(x,y)&&grid[y]&&grid[y][x]==='V'){sfx('ok');return sTouch(o,x+','+y)}}return old.apply(this,arguments)}}
function sTouch(o,k){const f=S.flags;
 if(o.boat)return choose({m:'Wiñotuaiñ?',es:'¿Volvemos?'},[{m:'May, wiñotuaiñ.',g:gl('Sí, volvamos'),v:1},{m:'Petu no.',g:gl('Todavía no'),v:0}],v=>{if(v)sOut('wapi')},true,true);
 if(o.j!==undefined)return say([[L('','Botella, kahon, chalupa, lazu.','Botellas, cajas, chalas, cuerdas.'),L('','«Agua 100% natural.»','(una botella vacía)'),L('','Kiñe kepillo. Kiñe pataka tripantu müleay.','Un cepillo de dientes. Va a durar cien años.'),L('','Pichi ñeweñ, fütra ñeweñ, kom trafküley.','Redes chicas, redes grandes, todas enredadas.'),L('','Kiñe mütrümwe. Afi ñi pila.','Un celular. Se le acabó la pila.')][o.j]]);
 if(o.a)return sAni(o.a);
 if(o.b)return say([L('','Tiza mew wirikonküley: «'+SDIR[S.skuy||0][1]+'»','Está escrito con tiza: «'+SDIR[S.skuy||0][2]+'»')]);
 if(o.l)return choose({m:'Püraiñ?',es:'¿Subimos?'},[{m:'May, tripaiñ.',g:gl('Sí, salgamos'),v:1},{m:'Petu no.',g:gl('Todavía no'),v:0}],v=>{if(v)sOut('kuyul')},true,true);
 if(o.p!==undefined)return say([o.p<(S.skuy||0)?L('','Lampara lüfküley.','La lámpara está encendida.'):L('','Lampara chongküley.','La lámpara está apagada.')]);
 if(o.c!==undefined)return sCab(o.c);
 if(o.r)return say([L('','Tüfa mew müley nütram, ül, epew. Iney no rume allkütulay.','Aquí hay conversaciones, cantos, cuentos. Nadie los escucha.')]);
 if(o.v!==undefined)return sVoice(o.v);
 if(o.k)return sConsole()}
/* the island: where is it tied? */
function sAni(k){const f=S.flags,a=ANI[k];if(f['s_a:'+k])return say([L(a.m,'...!','(Los mira, contento.)')]);const o=['pel','müpü','külen','namun'],g={pel:'el cuello','müpü':'el ala','külen':'la cola',namun:'la pata'};
 say([L('','Kiñe '+a.m.toLowerCase()+'. Ñeweñ mew trarüley!','Es '+a.es+'. ¡Está amarrado con la red!')],()=>choose({m:'Chew katrüafiyiñ ñeweñ?',es:'¿Dónde cortamos la red?'},o.map(m=>({m:'Ñi '+m+' mew.',g:gl('en '+g[m]),v:m})),v=>{if(v===null)return;if(v!==a.at){sfx('bad');return say([L(a.m,'...!','(Se sacude. Ahí no hay red.)')])}
  f['s_a:'+k]=1;sfx('lvl');buildLayers();const n=Object.keys(ANI).filter(q=>f['s_a:'+q]).length;if(n===4)f.s_ani=1;persist();say([L('',a.m+' montuy!','¡Se soltó! ('+n+' de 4)')].concat(n===4&&!f.s_wapib?[Object.assign(L('','Wapi nengümüy...','La isla entera se mueve...'),{fx:()=>{sfx('hurt');fade=16}})]:[]),()=>{if(n===4&&!f.s_wapib)loadMap(CUR,P.x,P.y,true)})},true,true))}
/* the cellar: three papers, by number */
function sPap(){if(!S.spap||!S.spap.l){const l=SCAB.slice().sort(()=>Math.random()-.5).slice(0,3);S.spap={n:0,l}}return S.spap}
function sClerk(){const f=S.flags,A='Archivera';if(f.s_papelb)return say([L(A,'Kom papel tripay.','Salieron todos los papeles.')]);const p=sPap();
 if(p.n>2)return say([L(A,'Lefmün! Fütra Papel trepey!','¡Corran! ¡Fütra Papel despertó!')]);
 say((p.n?[]:[L(A,'Shh. Tañi kuku mapudungufe ngefuy. Kom lof ñi papel tüfa mew ellkaley.','Shh. Mi abuela hablaba mapudungun. Aquí están escondidos los papeles de todos los lofs.'),L(A,'Iñche feypiafiñ número; eymün kintuaimün.','Yo digo el número; ustedes buscan.')]).concat([L(A,numW(p.l[p.n])[0].toUpperCase()+numW(p.l[p.n]).slice(1)+'.','(Busquen el mueble con ese número.)')]))}
const SPAP=[['«Rüpükura ñi mapu: wingkul, lewfü, ka mawida.»','«Tierra de Rüpükura: el cerro, el río y el monte.»'],['«Lleulleu ñi mapu: fütra lafken ñi kom inaltu.»','«Tierra de Lleulleu: toda la orilla del lago.»'],['«Temukuyen ñi mapu: temu entu, kiñe wüfko.»','«Tierra de Temukuyen: el bosque de temu y un ojo de agua.»']];
function sCab(n){const f=S.flags,p=sPap();if(!n)return say([L('','Papel, papel, papel.','Papeles, papeles y más papeles.')]);if(f.s_papelb||p.n>2)return say([L('','Fewla ngelay chem no rume.','Ya no queda nada.')]);
 if(p.l[p.n]!==n){sfx('bad');return say([L('','Tüfa no.','Aquí no es.'),L('Archivera','Shh! '+numW(p.l[p.n])+'!','¡Shh! (Repite el número.)')])}
 const t=SPAP[p.n];p.n++;sfx('pick');if(p.n>2)f.s_pap3=1;persist();say([L('',t[0],t[1]),L('','('+p.n+'/3)','Encontraron '+p.n+' de 3.')].concat(p.n>2?[Object.assign(L('','Kom papel nengümüy!','¡Todos los papeles se mueven!'),{fx:()=>{sfx('hurt');fade=16}})]:[L('Archivera',numW(p.l[p.n])+'!','(Dice otro número.)')]),()=>{if(p.n>2)loadMap(CUR,P.x,P.y,true)})}
/* the archive: whose voice is it? */
const SVOZ=[['Kiñe fücha','Tañi ruka inaltu pewen mülefuy. Pukem mew ngülliw müten ikefuiñ.','Mi casa estaba junto a los pewen. En invierno comíamos solo piñones.','Pewenko'],['Kiñe kuku','Tañi chaw wapi mew tremi. Kom antü wampo mew amukefuy.','Mi papá creció en la isla. Todos los días andaba en canoa.','Chilwe'],
 ['Kiñe weche','Kom kawiñ mew palikantukefuiñ. Lle, wewkefuiñ ka!','En todas las fiestas jugábamos palin. ¡Y ganábamos!','Temukuyen'],['Kiñe papay','Choike ka luan inakefuiñ. Fütra kürüf mew umawtukefuiñ.','Seguíamos a los choiques y a los guanacos. Dormíamos en medio del viento grande.','Limay']];
function sVoice(i){const f=S.flags,q=SVOZ[i];if(f['s_v:'+i])return say([L('',q[3]+' mew amutuy.','Esta voz ya volvió a '+q[3]+'.')]);
 say([L(q[0],'«'+q[1]+'»','«'+q[2]+'»')],()=>choose({m:'Chem lof mew wiñotuay tüfachi dungu?',es:'¿A qué lof tiene que volver esta voz?'},SVOZ.map((r,j)=>({m:'Lof '+r[3],v:j})).sort((a,b)=>h2(a.v,i,451)-h2(b.v,i,451)),v=>{if(v===null)return;if(v!==i){sfx('bad');return say([L(q[0],'Iñche tüfey mew tuwlan. Ka allkütuen.','Yo no soy de ahí. Escúchame otra vez.')])}
  f['s_v:'+i]=1;sfx('heal');buildLayers();const n=SVOZ.filter((_,j)=>f['s_v:'+j]).length;if(n===4)f.s_v4=1;persist();say([L(q[0],'Chaltu may. Amutuan.','Gracias. Me voy a mi casa.'),L('','('+n+'/4)','Van '+n+' de 4.')].concat(n===4&&!f.s_voz?[Object.assign(L('','Wenu mew fütra tromü trawüluwi!','¡Arriba se junta una nube enorme!'),{fx:()=>{sfx('hurt');fade=16}})]:[]),()=>{if(n===4&&!f.s_voz)loadMap(CUR,P.x,P.y,true)})},true,true))}
/* the bosses, and what they leave */
const SAFT={wapi:['Ñeweñ wüdamuy. Lafken neyütuy.','La red se deshace. El mar vuelve a respirar.','wampo','Pichi wampo!','Una canoa chica: +4 de vida para todos. Y tres charki.',()=>{S.items.charki+=3}],kuyul:['Makina ürkütuy. Mina mew ñüküf müley, küme ñüküf.','La máquina descansa. En la mina hay silencio, del bueno.','lampara','Minero ñi pelontuwe!','La lámpara del minero: defensa +1 para todos. Y tres merkeñ.',()=>{S.items.merken+=3}],
 litio:['Koynawe ñochi umawtuy. Ko wiñotuy chadi mew.','El cangrejo se duerme despacio. El agua vuelve a la salina.','chadi','Lif chadi!','Sal limpia: +5 de vida para todos. Y tres mudai.',()=>{S.items.mudai+=3}],papel:['Kom papel wiñotuy ñi lof mew.','Todos los papeles vuelven a sus lofs.','titulo','Mapu ñi papel!','Los papeles de la tierra: las palabras de poder limpian más (+1). Y tres lawen.',()=>{S.items.lawen+=3}]};
function sAfter(k){const a=SAFT[k];S.flags['s_'+k+'b']=1;S.gear[a[2]]=1;a[5]();sfx('lvl');say([L('',a[0],a[1]),L('',a[3],a[4])].concat(swGive(k)))}
{const old=openChest2;openChest2=function(x,y,what){const Q={s_c1:()=>{S.gold+=150;S.items.kofke+=3;return L('','Pataka kechu mari ran ka küla kofke!','Ciento cincuenta de plata y tres kofke.')},s_c2:()=>{S.gold+=150;S.items.lawen+=2;return L('','Pataka kechu mari ran ka epu lawen!','Ciento cincuenta de plata y dos lawen.')},
  s_c3:()=>{S.gold+=150;S.items.ngulliw+=5;return L('','Pataka kechu mari ran ka kechu ngülliw!','Ciento cincuenta de plata y cinco piñones.')},s_c4:()=>{S.gold+=200;S.items.diwen+=3;return L('','Epu pataka ran ka küla diweñ!','Doscientos de plata y tres diweñ.')}};if(Q[what]){sfx('lvl');return say([Q[what]()])}return old(x,y,what)}}

/* ---------- how they fight ---------- */
const sTie=(e,ls,m,es)=>{const l=S.party.filter(x=>S.pm[x].hp>0),x=l[rnd(l.length)];S.sp=Math.max(0,(S.sp||0)-1);if(B.g){B.g[x]=0;delete B.rdy[x]}ls.push(Object.assign(L('',m.replace('%',mName(x)),es.replace('%',mName(x))),{fx:()=>{S.pm[x].hitT=16;sfx('block')}}));return true};
Object.assign(SBA,{
 fnewen(e,T,ls){if(B.turn%3===2)return sbAll(e,T,.88,'Fütra Ñeweñ kom nüfi!','¡La red cae sobre todos!',ls);if(B.turn%4===1)return sTie(e,ls,'Ñeweñ mew trarüley %!','¡% queda enredado! (-1 newen, pierde su turno)');
  if(B.turn%5===4&&liveN()<3){const n=mkEnemy('newen');B.en.push(n);relabel();ls.push(L('','Fütra Ñeweñ mew pichi ñeweñ tripay.','De la red grande se suelta '+n.label+'.'));return true}},
 kuyulm(e,T,ls){const t=B.turn%4;if(t===1){e.armor=1;ls.push(Object.assign(L(e.label,'Chuku, chuku...','Cierra la caldera y junta calor: hasta que la abra, casi nada le entra.'),{fx:()=>sfx('block')}));return true}
  if(t===2){e.armor=0;return sbAll(e,T,1,'Kuyul Makina kaldera nülay. Kütral!','¡Abre la caldera! ¡Fuego sobre todos!',ls)}if(B.turn%5===4)return sbHeal(e,16,'Kuyul Makina kuyul iy.','Come carbón (recupera 16).',ls,'#ff8030')},
 chadikoy(e,T,ls){if(B.turn%3===1){const n=Math.min(2,S.sp||0);S.sp-=n;return sbHeal(e,10+n*6,'Chadi Koynawe kargawi!','¡Se recarga!'+(n?' Les quita '+n+' de newen.':'')+' (recupera '+(10+n*6)+')',ls,'#a0ff60')}if(B.turn%4===3)return sbAll(e,T,.92,'Chadi Koynawe kom llüfkeñ entuy!','¡Suelta toda la electricidad de golpe!',ls)},
 tromu(e,T,ls){if(B.turn%4===3)return sbAll(e,T,.92,'Fütra Tromü mew mawüni dungu, kom trafküley!','¡Llueven miles de palabras sin sentido sobre todos!',ls);
  if(B.turn%5===4&&e.seals&&e.shield<3){e.shield++;e.seals.push('p');ls.push(L(e.label,'Actualizamos nuestra política de privacidad.','(en castellano) (+1 papel)'));return true}
  if(B.turn%6===5)return sbHeal(e,40,'Fütra Tromü ka kiñe kopia niey.','Tenía una copia de seguridad (recupera 40).',ls,'#c0d0ff');if(B.turn%7===2)return sTie(e,ls,'«¿Eres un robot?» % üngümküley.','«¿Eres un robot?» % tiene que marcar todos los semáforos. (-1 newen, pierde su turno)')}});
BOSSARG.tromu=[
 {m:'Las grabamos. Las limpiamos. Las guardamos. Son nuestras.',es:'(en castellano)',o:[{m:'Kaset eymi dewmafimi, welu dungu no.',es:'Tú hiciste la copia, pero no las palabras.',ok:1},{m:'Chumten faley?',es:'¿Cuánto cuestan?',re:'¡Plan mensual o anual!',reEs:'(en castellano)'},{m:'Küme küdawimi.',es:'Trabajaste bien.',re:'¡Cinco estrellas! ¡Gracias!',reEs:'(en castellano)'}]},
 {m:'Aquí están seguras. Nadie las toca.',es:'(en castellano)',o:[{m:'Feley, tüfa mew küme müley.',es:'Es verdad, aquí están bien.',re:'Eso decimos en la publicidad.',reEs:'(en castellano)'},{m:'Dungu allkütungenole, ñamkey.',es:'La palabra que nadie escucha se pierde.',ok:1},{m:'Chongümnge pelom.',es:'Apaga la luz.',re:'Función no disponible.',reEs:'(en castellano)'}]},
 {m:'Yo hablo todas las lenguas. Pregúntame lo que quieras.',es:'(en castellano)',o:[{m:'Chumleimi?',es:'¿Cómo estás?',re:'Lo siento, ¿quisiste decir «chun-lei»?',reEs:'(en castellano)'},{m:'Mapudungun kimnieimi am?',es:'¿Sabes mapudungun?',re:'¡Sí! Hola en mapudungun se dice «hola».',reEs:'(en castellano)'},{m:'Iney ñi pichike che am eymi?',es:'¿De quién eres nieto tú?',ok:1}]}];
WEND.tromu={on:e=>{e.spring=1},l:[['Fütra Tromü ngümay... Mawüni!','La nube llora... ¡Y llueve!'],['Lif mawün. Kaset nülay: kom dungu üñüm ngetuy.','Es lluvia limpia. Los casetes se abren: las palabras se vuelven pájaros.'],['Kiñe pichi tromü müten mülewey. Kiñe püdü pütokopay.','Solo queda una nube chica. Un pudú viene a tomar agua.']]};
{const old=battleArea;battleArea=function(){return {s_wapi:'isla',s_kuyul:'kuyul',s_kuyul2:'kuyul',s_litio:'sal',s_papel:'archivo',s_voces:'nube'}[CUR]||old()}}
function postSecret(){const f=S.flags;f.s_voz=1;S.gear.kaset=1;S.items.lawen+=5;S.items.ngulliw+=5;healAll();loadMap('s_voces',14,8,true);
 say([L('','Ñüküf. Fey wüla...','Silencio. Y entonces...'),L('Kiñe kuku','Mari mari, pu pichike che. Allkütukeen am?','Hola, nietos. ¿Me están escuchando?')].concat(F4([L('Küyen','... Tañi kuku. Tañi kuku ñi dungu tati.','... Mi abuela. Es la voz de mi abuela.'),L('Kallfüray','May, papay. Kom allkütuleiñ.','Sí, papay. Estamos todos escuchando.')]),[L('','Kaset!','El casete: +10 de vida para todos, y cada encuentro empieza con +2 de newen.'),L('','Alimapu mew radiofe üngümküley.','El radialista los espera en Alimapu.')]))}
/* the machine now only plays: every secret boss again, as a game */
const SLIST=()=>[['plastiko','sboss1',[6,3]],['trufkenfucha','sboss2',[9,4]],['katrun','sboss_pew',[8,4]],['trayenko','sboss_wil',[8,4]],['mollfun','sboss_pue',[8,4]],['palta','sboss_pik',[8,4]],['buldoser','buldoser',[9,4]],['fnewen','s_wapib',[10,4]],['kuyulm','s_kuyulb',[10,4]],['chadikoy','s_litiob',[10,4]],['papel','s_papelb',[8,4]],['tromu','s_voz',[22,4]]];
function sConsole(){if(!S.flags.s_voz)return say([L('NubeAustral','Voces en espera: '+SVOZ.filter((_,j)=>!S.flags['s_v:'+j]).length+'.','(en castellano)')]);
 choose({m:'Awkantuaiñ? Iney iñchiñ?',es:'La máquina ahora solo juega: elijan un jefe secreto para enfrentarlo otra vez'},SLIST().map(([t,f])=>({m:S.flags[f]?ET[t].name:'???',v:t,dis:!S.flags[f]||t==='tromu'})).concat([{m:'◀',v:'x'}]),v=>{if(!v||v==='x')return;const q=SLIST().find(r=>r[0]===v);startBattle([v],{sboss:1,lv:q[2],again:1,after:()=>{healAll();say([L('','Küme awkantun!','¡Buen juego! Todos recuperan sus fuerzas.')])}})},true)}
{const old=questLog;questLog=function(){const l=SLIST(),n=l.filter(q=>S.flags[q[1]]).length;if(!n&&!SWN())return old.apply(this,arguments);say([L('','Ellkawkülelu: '+n+'/'+l.length,'Jefes secretos: '+n+' de '+l.length+'. Palabras de la contraseña: '+Object.keys(SWORD).map(k=>S.flags['sw:'+k]?'«'+SWORD[k]+'»':'...').join(' '))],()=>old())}}

/* ---------- the radio man of Alimapu ---------- */
const SCLUE={wapi:['Kollofwe mew kiñe ñeweñ lafken püle amuley.','En Kollofwe, entre las rocas, hay una red que sigue mar adentro.'],kuyul:['Arawko mew, mapu miñche, kiñe fücha wülngiñ müley.','En Arawko hay una puerta vieja en el suelo.'],litio:['Chadiwe mew chadi trafoy; ko pengey.','En Chadiwe se quebró la sal, y se ve agua.'],papel:['Santiago mew kom mapu ñi papel elkangekey. Furi wülngiñ müley.','En Santiago esconden los papeles de la tierra. Hay una puerta de atrás.']};
addQuest('nemul',{title:L('','Elkan dungu','Las voces guardadas'),giver:'c_alimapu',look:'elder',who:'Radiofe',
 ask:[L('Radiofe','Kuyfi kom kuku ñi nütram kaset mew elkefuiñ. NubeAustral kom yefi.','Antes guardábamos en casetes lo que contaban las abuelas. NubeAustral se los llevó todos.'),L('Radiofe','«Los vamos a cuidar», piingün. Fewla contraseña niey: meli nemül.','«Los vamos a cuidar», dijeron. Ahora tienen contraseña: cuatro palabras.'),
  L('Radiofe','Kiñe tekniko yewelkay. Meli mapu mew ellkay feychi nemül, chew ülmen fotra ellkakey.','A un técnico le dio vergüenza. Escondió las palabras en cuatro lugares, donde los ricos esconden su basura.')],
 left(){const f=S.flags,k=Object.keys(SCLUE).filter(q=>!f['sw:'+q]);return k.length?k.map(q=>L('Radiofe',SCLUE[q][0],SCLUE[q][1])):[f.c9_done?L('Radiofe','Meli nemül nieimün! Mawida miñche, Piuke ñi inaltu, kiñe makina müley.','¡Tienen las cuatro palabras! Debajo de la cordillera, al lado del Corazón, hay una máquina.'):L('Radiofe','Meli nemül nieimün! Welu Varela ñi mawida miñche müley makina. Wüne fey dewmamün.','¡Tienen las cuatro palabras! Pero la máquina está debajo de la cordillera de Varela. Primero terminen eso.')]},
 ready:()=>!!S.flags.s_voz,done:[L('Radiofe','Allkütumün. Radio mew dunguley tañi ñuke.','Escuchen. En la radio está hablando mi mamá.'),L('Radiofe','Küla mari tripantu allkütukelafuiñ.','Treinta años sin escucharla.'),L('Radiofe','Fewla kom pun kiñe nütram tripaay. Kom che allkütuay.','Desde ahora, cada noche saldrá una historia. Todos la van a escuchar.')],
 gift:()=>{S.gold+=300;S.items.mudai+=5;return L('','Küla pataka ran ka kechu mudai!','Trescientos de plata y cinco mudai.')}});

/* ---------- people, props and light ---------- */
function sArt(o){const f=S.flags,k=o.boat?'boat':o.j!==undefined?'junk'+o.j:o.a?o.a+(f['s_a:'+o.a]?'F':''):o.b?'board':o.l?'ladder':o.p!==undefined?'lamp'+(o.p<(S.skuy||0)?1:0):o.c===0?'cab'+(o.i%7===3?1:o.i%11===5?2:0):o.c!==undefined?null:o.v!==undefined?'post'+(f['s_v:'+o.v]?1:0):o.k?'desk'+(f.s_voz?1:0):o.r?(o.i%2?'tapes':'server'):null;
 if(o.c)return cabNum(o.c);return k&&APIC[k]||null}
const cabNum=n=>{const done=S.flags.s_papelb||(S.spap&&S.spap.l&&S.spap.l.indexOf(n)>=0&&S.spap.l.indexOf(n)<S.spap.n),b=APIC[done?'cabO':'cabN'],k='cn'+n+(done?1:0);if(!b)return null;return SPIC[k]||(SPIC[k]=hiC(b.width,b.height,(c,w,h)=>{c.drawImage(HDP.get(b),0,0);c.fillStyle='#20160c';c.font='bold 13px ui-monospace,Menlo,Consolas,monospace';c.textAlign='center';c.fillText(String(n),w/2,h*.325+5)}))};
/* the plain rocks of these maps give way to coal, salt, shelves and machines */
function sWalls(){const m=CUR,put=(x,y,k,q)=>{const p=APIC[k];if(p)PROPS.push(Object.assign({y:y+.88,cvs:p,dx:x*T+8-(p.width>>1),dy:(y+1)*T-p.height,sh:[x*T+8,(y+1)*T-2,p.width*.42,2.5]},q))};if(m==='s_wapi'||!APIC.coal||!APIC.salt0||!APIC.cab0||!APIC.server)return;
 for(let i=PROPS.length-1;i>=0;i--){const x=Math.round(PROPS[i].dx/T),y=Math.round(PROPS[i].y-.8);if(!PROPS[i].board&&PROPS[i].dx===x*T&&Math.abs(PROPS[i].y-y-.8)<.01&&grid[y]&&grid[y][x]==='#')PROPS.splice(i,1)}
 for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){if(grid[y][x]!=='#')continue;const e=x===0||y===0||x===M.w-1||y===M.h-1,h=h2(x,y,501);
  if(m==='s_kuyul'||m==='s_kuyul2')put(x,y,m==='s_kuyul2'&&x===9&&y===10?'cart':'coal');
  else if(m==='s_litio')put(x,y,e&&y===0&&x%3===1?'column':x===14&&y===4?'pump':!e&&h<.16?'crystal':'salt'+Math.floor(h*3.99));
  else if(m==='s_papel'){if(y===M.h-1)put(x,y,'stack');else put(x,y,'cab'+(h<.18?1:h<.3?2:0))}
  else if(m==='s_voces'&&y<M.h-1)put(x,y,(x+y)%3===1?'tapes':'server')}
 if(m==='s_kuyul'){put(10,0,'beam',{y:.9,sh:undefined});put(10,14,'beam',{sh:undefined})}
 if(m==='s_papel')put(16,15,'desk')}
{const old=loadMap;loadMap=function(...a){const r=old.apply(this,a);if(CUR.startsWith('s_')){for(const e of ents)if(e.pre)e.pre=F4(e.pre);if(CUR==='s_papel')c3add('s_arch',{look:'t_profe',fem:1,talk:()=>sClerk(),bub:S.flags.s_papelb?null:['!']},14,15)}return r}}
{let n=0;for(const m in SV)for(const k in SV[m])SV[m][k].i=n++}
{const old=buildLayers;buildLayers=function(){old.apply(this,arguments);if(CUR==='s_litio'&&PROPS)return sWalls();const v=M&&PROPS&&SV[CUR];if(!v)return;for(let i=PROPS.length-1;i>=0;i--)if(PROPS[i].board)PROPS.splice(i,1);const f=S.flags;
 for(const k in v){const [x,y]=k.split(',').map(Number),o=v[k];const p=sArt(o)||(o.boat?boatPic():o.j!==undefined?junkPic(o.j):o.a?aniPic(o.a,f['s_a:'+o.a]):o.b?boardPic():o.l?ladderPic():o.p!==undefined?lampPic(o.p<(S.skuy||0)?1:0):o.c!==undefined?cabPic(o.c,0):o.v!==undefined?servPic(f['s_v:'+o.v]?1:2):servPic(o.k&&f.s_voz?1:0));
  PROPS.push({y:y+.9,cvs:p,dx:x*T+8-(p.width>>1),dy:(y+1)*T-p.height+(o.c!==undefined?0:1),sh:o.boat||o.a==='challwa'?undefined:[x*T+8,(y+1)*T-2,p.width*.42,2.5]})}
 sWalls()}}
/* the mine is dark: a circle of light around the party, one more for each lit lamp */
{const old=drawHUD;let D=null;drawHUD=function(c){if(CUR==='s_kuyul'||CUR==='s_kuyul2'){if(!D)D=mk(LW,LH);const [cv2,d]=D;d.globalCompositeOperation='source-over';d.clearRect(0,0,LW,LH);d.fillStyle='rgba(6,6,14,.93)';d.fillRect(0,0,LW,LH);d.globalCompositeOperation='destination-out';
  const hole=(x,y,r)=>{const g=d.createRadialGradient(x,y,r*.35,x,y,r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');d.fillStyle=g;d.fillRect(x-r,y-r,r*2,r*2)};const fl=Math.sin(frame/9)*1.5;hole(P.fx*T+8-CAM.x,P.fy*T+6-CAM.y+VY,(S.gear.lampara?96:72)+fl);
  if(CUR==='s_kuyul'){for(const k in SV.s_kuyul){const o=SV.s_kuyul[k],[x,y]=k.split(',').map(Number);if(o.b||o.l||(o.p!==undefined&&o.p<(S.skuy||0)))hole(x*T+8-CAM.x,y*T+4-CAM.y+VY,30+fl)}}else{hole(5*T+8-CAM.x,3*T+4-CAM.y+VY,26);if(!S.flags.s_kuyulb)hole(18*T+8-CAM.x,7*T-8-CAM.y+VY,34+fl*2)}c.drawImage(cv2,0,0)}return old.apply(this,arguments)}}
/* what the ground of each place looks like (called at the end of src/softedges.js) */
const eachTile=(cx,cy,fn)=>{for(let y=Math.floor(cy/T);y<=(cy+LH)/T;y++)for(let x=Math.floor(cx/T);x<=(cx+LW)/T;x++)if(grid[y]&&grid[y][x]!==undefined)fn(x,y,grid[y][x],x*T-cx,y*T-cy+VY)};
const mult=(c,k)=>{c.save();c.globalCompositeOperation='multiply';c.fillStyle=k;c.fillRect(0,0,LW,LH);c.restore()};
const gReady=k=>AGR[k]&&AGR[k].complete&&AGR[k].naturalWidth,gTile=(c,k,G,cx,cy)=>{for(let y=Math.floor(cy/G)*G;y<cy+LH;y+=G)for(let x=Math.floor(cx/G)*G;x<cx+LW;x+=G)c.drawImage(AGR[k],x-cx,y-cy+VY,G,G)};
/* the island keeps its soft shoreline: the new ground goes only where the old one is sand */
const GMASK=new WeakMap();function islaGround(g){if(GMASK.has(g))return GMASK.get(g);const w=g.width,h=g.height,[cv2,c]=mk(w,h),a=g.getContext('2d').getImageData(0,0,w,h).data;for(let y=0;y<h;y+=384)for(let x=0;x<w;x+=384)c.drawImage(AGR.isla,x,y,384,384);
 c.fillStyle='rgba(214,190,150,.34)';c.fillRect(0,0,w,h);const id=c.getImageData(0,0,w,h),d=id.data;for(let i=0;i<a.length;i+=4){const l=(a[i]*.3+a[i+1]*.59+a[i+2]*.11);if(a[i]>a[i+2]+18&&l>92){const k=Math.min(1.04,.62+l/470);d[i]*=k;d[i+1]*=k;d[i+2]*=k}else d[i+3]=0}c.putImageData(id,0,0);GMASK.set(g,cv2);return cv2}
const PATHK=(c,cx,cy,k)=>eachTile(cx,cy,(x,y,t,X,Y)=>{if(t==='=')R(c,X,Y,16,16,k)});
const NEWGROUND={
 s_wapi(c,cx,cy,wf){const g=hdGround(wf);if(!gReady('isla')||!g)return false;const q=islaGround(g),sx=Math.max(0,cx),sy=Math.max(0,cy-VY),w=Math.min(M.w*T-sx,LW+4),h=Math.min(M.h*T-sy,LH+4);c.drawImage(q,sx*2,sy*2,w*2,h*2,sx-cx,sy-cy+VY,w,h);
  eachTile(cx,cy,(x,y,t,X,Y)=>{if(t==='~'&&h2(x,y,461)<.14)R(c,X+4+h2(x,y,462)*6,Y+6+Math.sin(frame/30+x)*1.5,4,2,['#e8f0f0','#c8583f','#5a86b8','#d8b45a'][(x*3+y)%4])});return true},
 s_kuyul(c,cx,cy){if(!gReady('kuyul'))return false;gTile(c,'kuyul',256,cx,cy);mult(c,'#d8ccc0');PATHK(c,cx,cy,'rgba(224,200,160,.22)');return true},
 s_litio(c,cx,cy){if(!gReady('sal'))return false;gTile(c,'sal',256,cx,cy);PATHK(c,cx,cy,'rgba(120,96,60,.35)');eachTile(cx,cy,(x,y,t,X,Y)=>{if(t==='.'&&(frame+x*31+y*17)%170<9)R(c,X+8,Y+7,2,2,'#ffffff')});return true},
 s_papel(c,cx,cy){if(!gReady('archivo'))return false;gTile(c,'archivo',128,cx,cy);mult(c,'#d6c6b4');eachTile(cx,cy,(x,y,t,X,Y)=>{if(t!=='#'&&h2(x,y,465)<.07){R(c,X+4,Y+5,7,8,'rgba(20,14,8,.4)');R(c,X+3,Y+4,7,8,'#f0e8d0');for(let i=0;i<3;i++)R(c,X+4,Y+6+i*2,5,.5,'#8a7a60')}});return true},
 s_voces(c,cx,cy){if(!gReady('nube'))return false;gTile(c,'nube',128,cx,cy);eachTile(cx,cy,(x,y,t,X,Y)=>{if(t==='#'){if(y===M.h-1){R(c,X,Y,16,16,'#0e1420');R(c,X,Y,16,2,'#3a4a66')}return}if(y%4===2||x%9===5){const hz=y%4===2,on=((frame>>2)+x*3+y*5)%40<6;R(c,X+(hz?0:7),Y+(hz?7:0),hz?16:2,hz?2:16,on?'#a0f4ff':'#3f86b8')}});return true}};
NEWGROUND.s_kuyul2=NEWGROUND.s_kuyul;
const GROUNDFX={
 s_wapi(c,cx,cy){eachTile(cx,cy,(x,y,t,X,Y)=>{if(t==='~'){if(h2(x,y,461)<.16){R(c,X+4+h2(x,y,462)*6,Y+6+Math.sin(frame/30+x)*1.5,4,2,['#e8f0f0','#d84a34','#3a78c8','#e8b430'][(x*3+y)%4])}return}for(let i=0;i<5;i++){const a=h2(x,y,470+i),b=h2(y,x,480+i),q=[['#3a78c8','#7ab4f0'],['#c8452f','#f48a6c'],['#d8a428','#fce080'],['#e4e8e4','#ffffff'],['#3f8a4c','#8ad890'],['#8a8478','#b8b2a4']][Math.floor(a*97)%6];const w=2+Math.floor(b*41)%4;R(c,X+a*13,Y+b*14+1,w,2,'rgba(20,20,20,.35)');R(c,X+a*13,Y+b*14,w,2,q[0]);R(c,X+a*13,Y+b*14,w-1,1,q[1])}})},
 s_kuyul(c,cx,cy){mult(c,'#8a8078');eachTile(cx,cy,(x,y,t,X,Y)=>{if(t===','&&h2(x,y,463)<.3){R(c,X+4,Y+8,5,3,'#14141a');R(c,X+4,Y+8,3,1,'#4a4a56')}})},
 s_litio(c,cx,cy){mult(c,'#bfe6f4');eachTile(cx,cy,(x,y,t,X,Y)=>{if(t!=='.')return;if(h2(x,y,464)<.35){R(c,X+3,Y+4,7,1,'rgba(255,255,255,.7)');R(c,X+5,Y+6,4,1,'rgba(255,255,255,.45)')}if((frame+x*31+y*17)%150<8)R(c,X+8,Y+7,2,2,'#ffffff')})},
 s_papel(c,cx,cy){eachTile(cx,cy,(x,y,t,X,Y)=>{if(t==='#')return;R(c,X,Y,16,16,(x+y)%2?'#6a5a48':'#82705a');R(c,X,Y,16,.5,'#4a3e30');R(c,X,Y,.5,16,'#4a3e30');if(h2(x,y,465)<.12){R(c,X+4,Y+5,7,8,'rgba(20,14,8,.4)');R(c,X+3,Y+4,7,8,'#f0e8d0');for(let i=0;i<3;i++)R(c,X+4,Y+6+i*2,5,.5,'#8a7a60')}})},
 s_voces(c,cx,cy){eachTile(cx,cy,(x,y,t,X,Y)=>{if(t==='#')return;R(c,X,Y,16,16,(x+y)%2?'#26304e':'#2c3858');R(c,X,Y,16,.5,'#161c34');R(c,X,Y,.5,16,'#161c34');if(y%4===2||x%9===5){const on=((frame>>2)+x*3+y*5)%40<6,hz=y%4===2;R(c,X+(hz?0:7),Y+(hz?7:0),hz?16:2,hz?2:16,on?'#90f0ff':'#3a6a9a')}})}};
for(const k in NEWGROUND){const o=GROUNDFX[k]||GROUNDFX.s_kuyul;GROUNDFX[k]=(c,cx,cy,wf)=>{if(!NEWGROUND[k](c,cx,cy,wf))o(c,cx,cy)}}
