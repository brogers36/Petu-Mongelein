/* ============================================================
   CHAPTER 5 · WILLIMAPU: THE BLACK RIVER AND THE PLASTIC SEA (Dec 2026; story bible, "5 · Willimapu")
   Ñanku's chapter: he joins with his recorder.  Capitán Plástico's pulp mill has turned the river at Ainil black and the swans have left;
   plastic washes up on Chilwe.  The party records voices instead of only hearing them, and at the trawün the lof decides how the river's story
   will be told.  In the mill they plug the radio into the loudspeakers and put the story in order: the workers hear it and walk out.
   Flags, in order: c4_done opens it, c5_nanku, c5_cisne / c5_obrera / c5_mar (recorded), c5_plan = 'a' on the radio, 'b' the real report,
   'c' by boat with the fishers, c5_p1..3 (loudspeakers), gate:c5_planta (the story told), c5_cap (the Capitán), free5 (Fütra Plastiko Filu),
   c5_rest, c5_h1..5 (heaps picked up), c5_grab (the recorder for Chilwe's children), c5_done.  S.c5vis = visits since the wetland was cleaned.
   Every line of Mapudungun is a draft for review (docs/review_all.xlsx, tab 20).  "Cisne" is kept in Spanish: its Mapudungun name is for review.
   ============================================================ */
Object.assign(ET,{
  capitan:{name:'Capitán Plástico',hp:700,atk:28,xp:220,gold:[190,190],boss:1,bs:90,human:1,shield:3,reef:1},
  plastiko5:{name:'Fütra Plastiko Filu',hp:430,atk:23,xp:150,gold:[90,90],bs:96,dirt:1,mini:1,sboss:1},
  bolsa:{name:'bolsa',hp:46,atk:10,xp:16,gold:[6,11],bs:44,dirt:1,fly:1}});
FOEART.plastiko5=FOEART.plastiko;SPR2.fa_plastiko5=SPR2.fa_plastiko;SPR2.fam_plastiko5=SPR2.fam_plastiko;
Object.assign(GEAR,{pichiradio:{m:'pichi radio',es:'la radio de Ñanku: cada encuentro empieza con +1 de newen',p:0,nobuy:1}});
{const old=startBattle;startBattle=function(p,o){if(S.gear.pichiradio&&!(o&&o.noradio))S.sp=Math.min(SPMAX,(S.sp||0)+1);const r=old.apply(this,arguments);
  if(S.flags.c5_plan==='b')for(const e of B.en)if(e.t==='capitan'&&e.shield>2){e.shield=2;if(e.seals)e.seals.pop()}
  if(S.flags.c5_plan==='c')for(const e of B.en)if(e.t==='plastiko5')e.hp=Math.round(e.hp*.65);
  return r}}

/* ---------- the maps: the wetland, the mill's yard, the dock ---------- */
const C5HEAP={'13,4':1,'14,16':2,'23,12':3,'30,3':4,'31,17':5},C5SPK={'11,5':1,'4,9':2,'22,10':3},C5CON='27,4';
function c5Wet(){const W=43,H=21,g=Array.from({length:H},()=>Array(W).fill('~')),I=[[5,10,5,3.2],[13,5,4,2.6],[14,15,4,2.6],[23,10,4.4,3.2],[31,5,4,2.6],[31,15,4,2.6],[38,10,4.6,3.2]];
  const road=(a,b)=>{let [x,y]=a;const [X,Y]=b;const put=()=>{if(g[y][x]==='~')g[y][x]='b'};while(x!==X){x+=Math.sign(X-x);put();if(g[y+1][x]==='~'&&0)g[y+1][x]='b'}while(y!==Y){y+=Math.sign(Y-y);put()}};
  for(const [cx,cy,rx,ry] of I)for(let y=0;y<H;y++)for(let x=0;x<W;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2;if(q<=1)g[y][x]=q>.62&&(x*3+y*5)%4<2?'"':','}
  const C=I.map(i=>[i[0],i[1]]);for(const [a,b] of [[1,0],[2,0],[1,3],[2,3],[4,3],[5,3],[4,6],[5,6]])road(C[a],C[b]);
  for(let y=9;y<=11;y++){for(let x=0;x<3;x++)g[y][x]=',';for(let x=40;x<W;x++)g[y][x]=','}
  for(let x=0;x<3;x++)g[10][x]='=';for(let x=39;x<W;x++)g[10][x]='=';for(const y of [8,12])g[y][0]=g[y][W-1]='T';
  for(const k in C5HEAP){const [x,y]=k.split(',');g[y][x]='r'}
  g[8][5]='I';g[6][15]='C';g[14][12]='C';g[4][33]='C';for(const [x,y] of [[11,6],[16,16],[21,8],[33,16],[36,8]])g[y][x]='T';
  return g.map(r=>r.join(''))}
function c5Mill(){const W=38,H=16,g=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>x===0||y===0||x===W-1||y===H-1?'9':',')),box=(a,b,c,d,ch)=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)g[y][x]=ch};
  box(13,1,25,3,'7');box(2,2,7,4,'7');box(8,12,16,13,'7');box(31,1,35,3,'7');box(32,11,35,13,'7');box(30,1,30,14,'9');g[7][30]=g[8][30]='G';g[7][0]='=';g[7][W-1]='=';box(1,7,29,7,'=');box(31,7,36,7,'=');
  for(const k of Object.keys(C5SPK).concat([C5CON])){const [x,y]=k.split(',');g[y][x]='V'}
  g[13][3]='C';g[12][27]='C';g[10][34]='C';return g.map(r=>r.join(''))}
function c5Dock(){const W=32,H=15,g=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>y<1?'9':y<4?',':y<9?'b':'~'));
  for(let y=1;y<9;y++)g[y][W-1]='~';for(let y=4;y<9;y++)for(let x=26;x<W;x++)g[y][x]='~';for(let x=26;x<W-1;x++)g[3][x]=',';for(let y=0;y<9;y++)if(y!==6)g[y][0]=y<9?'9':'~';g[6][0]='=';
  for(const [a,b] of [[3,1],[4,1],[5,1],[14,1],[15,1],[16,1]])g[b][a]='7';g[2][28]='C';for(const y of [9,10])for(const x of [6,7,16,17])g[y][x]='b';return g.map(r=>r.join(''))}
Object.assign(MAPS,{
c5_lewfu:{lv:[14,4],name:'Kurü lewfü',g:{es:'El humedal de Ainil: los cisnes ya no están'},floor:',',bg:'field',song:'wil',pal:'williche',trees:'mawida',region:'williche',
 rows:c5Wet(),edges:{left:{to:'wallmapu',x:0,y:0},right:{to:'c5_planta',x:1,y:7}},
 signs:{'5,8':[L('','HUMEDAL PROTEGIDO · CELULOSA NUEVO AMANECER CUIDA LA NATURALEZA','(El cartel está en castellano.) Debajo, el agua es negra y tiene espuma.')]},
 chests:{'15,6':'c5_c1','12,14':'c5_c2','33,4':'c5_c3'},
 ents:[{kind:'enemy',x:12,y:5,party:['bolsa','bolsa']},{kind:'enemy',x:15,y:14,party:['fotra','bolsa','pichifotra']},{kind:'enemy',x:24,y:9,party:['bolsa','fotra','bolsa']},
   {kind:'enemy',x:30,y:6,party:['dron','bolsa']},{kind:'enemy',x:30,y:14,party:['tubo','fotra']}]},
c5_planta:{lv:[15,4],name:'Celulosa Nuevo Amanecer',g:{es:'El patio de la planta: huele a huevo podrido'},floor:',',bg:'field',song:'ngoy',pal:'ash',pave:1,region:'williche',
 rows:c5Mill(),gateMsg:[L('','Kiñe malal. Müna newen niey.','Una reja muy firme. Solo la abren los trabajadores, desde adentro.')],
 edges:{left:{to:'c5_lewfu',x:41,y:10},right:{to:'c5_muelle',x:1,y:6}},chests:{'3,13':'c5_c4','27,12':'c5_c5','34,10':'c5_c6'},
 ents:[{kind:'enemy',x:12,y:6,party:['guardia2','dron'],human:1},{kind:'enemy',x:6,y:10,party:['bolsa','fotra','bolsa']},{kind:'enemy',x:21,y:12,party:['operario','dron','tubo'],human:1},{kind:'enemy',x:26,y:8,party:['tubo','bolsa','bolsa']}]},
c5_muelle:{lv:[16,4],name:'Muelle',g:{es:'El muelle: el barco del Capitán'},floor:',',bg:'coast',song:'coast',pal:'ash',pave:1,region:'williche',rows:c5Dock(),edges:{left:{to:'c5_planta',x:36,y:7}},chests:{'28,2':'c5_c7'},
 ents:[{kind:'enemy',x:9,y:5,party:['bolsa','dron','bolsa']},
   {kind:'enemy',x:20,y:6,fixed:1,party:['capitan','bolsa'],boss:1,flag:'c5_cap',pre:[
     L('Capitán Plástico','Mari mari, mari mari! Plastiko ngillayaimün? Rangiñ kullin müten! Jojojoy!','¡Hola, hola! ¿Van a comprar plástico? ¡A mitad de precio! ¡Jojojoy!'),
     L('Ñanku','Kom Willimapu radio mew allkütuley, Capitán. Dungunge.','Todo Willimapu está escuchando por la radio, Capitán. Hable.'),
     L('Capitán Plástico','Radio? Kümey! Mari mari, Willimapu! Plastiko lakelay: rumel mongeley!','¿La radio? ¡Qué bien! ¡Hola, Willimapu! ¡El plástico no muere: vive para siempre!'),
     L('Kallfüray','Feley: lafken mew lakelay. Feymew challwa lakey.','Así es: en el mar no muere. Por eso mueren los peces.'),
     L('Ñanku','Kewalayafiyiñ. Pu lof dulliingün ñi dungu: lewfü liftungeay.','No vamos a pelear con usted. Los lof ya decidieron: el río se va a limpiar.')]},
   {kind:'enemy',x:21,y:6,fixed:1,party:['plastiko5','bolsa'],mini:1,flag:'c5_filu',req:'c5_cap',after:()=>c5Free(),
     pre:[L('','Capitán ñi plastiko trawüy lafken mew...','El plástico del Capitán se junta en el mar...'),L('','Fütra Plastiko Filu tripay!','¡Sale la gran serpiente de plástico!')]}]}});
for(const k of ['c5_lewfu','c5_planta','c5_muelle']){const m=MAPS[k];m.w=m.rows[0].length;m.h=m.rows.length;MAPROWS[k]=m.rows}
MAPS.wallmapu.enter[WP('c5_lewfu')]={to:'c5_lewfu',x:1,y:10,dir:'right',req:'c5_plan',reqMsg:()=>F4([
  L('','CELULOSA NUEVO AMANECER · PROHIBIDO EL PASO','(El cartel está en castellano.) El río baja negro, con espuma amarilla.'),
  S.flags.c4_done?L('Kallfüray','Wüne Wente Williche mew trawüaiñ. Feymew konaiñ.','Primero nos reunimos en Wente Williche. Después entramos.'):L('Kallfüray','Petu konlayaiñ. Ka dungu wüne dewmayaiñ.','Todavía no entramos. Primero terminaremos lo otro.')])};
MAPS.wallmapu.signs[WP('c5_lewfu_sign')]=[L('','CELULOSA NUEVO AMANECER','(El cartel está en castellano.)')];
MAPS.c5_lewfu.edges.left.x=WORLDPTS.c5_lewfu[0]-1;MAPS.c5_lewfu.edges.left.y=WORLDPTS.c5_lewfu[1];
/* spoiled water, used by gpix (src/mapstate.js): e edge, f foam, w shallow, t six depths */
const WBLACK={e:[34,27,22],f:[214,202,156],w:[146,128,92],t:[[112,96,70],[92,78,56],[74,62,46],[60,50,38],[48,40,32],[38,32,27]]},WRUST={e:[104,58,24],f:[255,236,176],w:[246,206,120],t:[[240,186,84],[228,160,60],[208,134,46],[182,108,40],[150,84,36],[116,64,32]]};
let waterTint=()=>!S.flags.free5&&(CUR.startsWith('c5_')||CUR==='c_ainil')?WBLACK:!S.flags.free6&&(CUR==='c6_estepa'||CUR==='c6_tunel')?WRUST:null;

{const old=loadMap;loadMap=function(...a){const r=old.apply(this,a),f=S.flags;
  if(['c_ainil','l_williche','l_chilwe'].includes(CUR))c5People();
  if(CUR==='c5_planta'&&(f.c5_plan==='a'||f['gate:c5_planta']))ents=ents.filter(e=>!e.human);       /* the guards are listening to the radio */
  if(CUR.startsWith('c5_'))for(const e of ents)if(e.pre)e.pre=F4(e.pre);
  if(CUR==='c5_lewfu'&&f.free5){ents=ents.filter(e=>e.kind!=='enemy');for(const k in C5HEAP)if(f['c5_h'+C5HEAP[k]]){const [x,y]=k.split(',');grid[y][x]=','}
    if(c5Heaps()===5)S.c5vis=Math.min(4,(S.c5vis||0)+1);buildLayers()}
  return r}}

/* ---------- pictures ---------- */
const C5PIC={};
function trashPic(v){const k='t'+v;if(C5PIC[k])return C5PIC[k];return C5PIC[k]=hiC(26,22,(c,w,h)=>{ell(c,26,40,22,4,'rgba(20,20,24,.4)');const COL=['#a8e0e8','#e04838','#f0c840','#b8e8b0','#f4f4f0','#4a90d0'];
  for(let i=0;i<11;i++){const x=6+Math.floor(h2(i,v,131)*34),y=12+Math.floor(h2(i,v,132)*20)+(i>6?0:4),a=h2(i,v,133)*3;c.save();c.translate(x+4,y);c.rotate(a);R(c,-5,-9,10,18,'#14161c');R(c,-3,-7,6,14,COL[(i+v)%6]);R(c,-3,-7,2,14,'#ffffff');R(c,-3,-12,6,4,'#14161c');R(c,-2,-11,4,3,COL[(i*2+v+1)%6]);c.restore()}
  c.strokeStyle='#2f8a70';c.lineWidth=1.5;for(let i=0;i<4;i++){c.beginPath();c.moveTo(4+i*11,18);c.lineTo(14+i*8,38);c.stroke()}})}
function spkPic(on){const k='s'+on;if(C5PIC[k])return C5PIC[k];return C5PIC[k]=hiC(24,34,(c,w,h)=>{R(c,21,24,6,42,'#14161c');R(c,23,24,2,40,'#8a94a2');R(c,14,62,20,5,'#14161c');c.fillStyle='#14161c';c.beginPath();c.moveTo(6,13);c.lineTo(18,13);c.lineTo(42,2);c.lineTo(42,40);c.lineTo(18,29);c.lineTo(6,29);c.fill();
  c.fillStyle='#b8c0ca';c.beginPath();c.moveTo(9,16);c.lineTo(19,16);c.lineTo(39,7);c.lineTo(39,35);c.lineTo(19,26);c.lineTo(9,26);c.fill();R(c,38,6,3,30,'#5c6470');ell(c,15,46,4,4,'#14161c');ell(c,15,46,3,3,on?'#58e080':'#c83828');if(on){c.strokeStyle='#f0c840';c.lineWidth=2;for(const r of [5,9])if(r<6){c.beginPath();c.arc(41,21,r,-.9,.9);c.stroke()}}})}
function consPic(on){const k='c'+on;if(C5PIC[k])return C5PIC[k];return C5PIC[k]=hiC(30,28,(c,w,h)=>{R(c,2,14,56,36,'#14161c');R(c,4,16,52,32,'#59616e');R(c,4,16,52,2,'#98a2b0');R(c,8,22,24,14,'#14161c');R(c,9,23,22,12,on?'#1c4a2c':'#4a1c18');for(let i=0;i<10;i++){const q=on?2+Math.floor(h2(i,1,134)*9):1;R(c,10+i*2,34-q,1,q,on?'#58e090':'#ff7050')}for(let i=0;i<3;i++){ell(c,40+i*6,26,2.5,2.5,'#e0b040');ell(c,40+i*6,34,2.5,2.5,'#58a0d0')}R(c,8,40,44,4,'#2c323a');for(let i=0;i<5;i++)R(c,10+i*9,39,3,6,'#d8dce4');R(c,28,2,3,14,'#14161c');ell(c,29,4,5,5,'#14161c');ell(c,29,4,3.5,3.5,'#c83828');R(c,6,48,6,6,'#14161c');R(c,48,48,6,6,'#14161c')})}
function millPic(o){const k='m'+o;if(C5PIC[k])return C5PIC[k];const W=13*T+8,H=92;return C5PIC[k]=hiC(W,H,(c,w,h)=>{const O='#14161c';
  for(const [x,y,ww] of [[70,6,34],[140,22,28],[330,12,34]]){R(c,x-2,y-2,ww+4,h-y-30,O);for(let q=0;q<ww;q++)R(c,x+q,y,1,h-y-34,['#e8ecf0','#ccd2da','#a8b0ba','#808892'][Math.min(3,Math.floor(q/ww*4))]);for(const q of [8,30])R(c,x,y+q,ww,8,'#c83828');
    if(!o)for(let i=0;i<4;i++){ell(c,x+ww/2+i*9,y-2-i*1.5+4,10+i*3,6+i,'#b8b098');ell(c,x+ww/2+i*9-3,y-4-i*1.5+4,7+i*2,3+i,'#dcd6c0')}}
  R(c,0,72,w,h-74,O);R(c,3,75,w-6,h-82,'#7c8894');for(let x=3;x<w-3;x+=6){R(c,x,75,1,h-82,'#9aa6b2');R(c,x+3,75,1,h-82,'#5c6874')}R(c,0,70,w,8,O);R(c,2,72,w-4,4,'#4a90a0');
  for(let i=0;i<6;i++){const x=22+i*66;R(c,x-2,94,40,26,O);R(c,x,96,36,22,o?'#e8c878':'#3a4858');R(c,x+17,96,2,22,O);R(c,x,106,36,2,O)}
  for(const [x0,x1,y] of [[104,140,60],[168,330,52]]){R(c,x0-2,y-2,x1-x0+4,12,O);R(c,x0,y,x1-x0,8,'#c8804a');R(c,x0,y,x1-x0,2,'#f0b888')}
  R(c,176,120,60,h-126,O);R(c,179,123,54,h-130,'#c8a040');for(let y=126;y<h-8;y+=8)R(c,179,y,54,2,'#8a6a20');R(c,0,h-6,w,4,O)})}
function shipPic(gone){const k='b'+gone;if(C5PIC[k])return C5PIC[k];return C5PIC[k]=hiC(150,96,(c,w,h)=>{const O='#14161c';ell(c,150,176,140,10,'rgba(16,20,28,.4)');
  c.fillStyle=O;c.beginPath();c.moveTo(6,104);c.lineTo(294,92);c.lineTo(268,178);c.lineTo(40,178);c.fill();c.fillStyle=gone?'#3a9a70':'#c83828';c.beginPath();c.moveTo(12,109);c.lineTo(287,97);c.lineTo(264,174);c.lineTo(43,174);c.fill();c.fillStyle='#f4f0e4';c.beginPath();c.moveTo(12,109);c.lineTo(287,97);c.lineTo(282,112);c.lineTo(18,123);c.fill();for(let i=0;i<5;i++){ell(c,70+i*42,138,8,8,O);ell(c,70+i*42,138,5,5,'#a8e0f0')}
  R(c,60,44,80,64,O);R(c,63,47,74,58,'#f4f0e4');for(let i=0;i<3;i++){R(c,70+i*22,56,16,16,O);R(c,72+i*22,58,12,12,'#78b4d8')}R(c,56,40,88,8,O);R(c,58,42,84,4,'#2c5aa0');R(c,90,8,20,34,O);R(c,92,10,16,30,'#f0c840');R(c,92,18,16,7,'#2c5aa0');
  if(!gone){for(let i=0;i<26;i++){const x=160+Math.floor(h2(i,2,135)*96),y=62+Math.floor(h2(i,3,135)*38);ell(c,x,y,13,10,O);ell(c,x,y,11,8,['#e8f2f6','#a8e0e8','#f0c840','#e04838','#b8e8b0'][i%5]);ell(c,x-3,y-3,4,2,'#ffffff')}}
  else{R(c,200,20,4,78,O);c.fillStyle='#2c5aa0';c.fillRect(204,22,40,26);c.fillStyle='#f4f0e4';c.fillRect(204,32,40,6)}})}
function swanPic(f){const k='w'+f;if(C5PIC[k])return C5PIC[k];return C5PIC[k]=hiC(24,22,(c,w,h)=>{const O='#1a1820';ell(c,26,38,18,3,'rgba(230,244,255,.5)');ell(c,28,31,17,9,O);ell(c,28,31,15,7,'#f6f6f2');ell(c,32,28,11,5,'#ffffff');c.fillStyle='#f6f6f2';c.beginPath();c.moveTo(40,28);c.lineTo(48,20+f);c.lineTo(42,34);c.fill();ell(c,30,33,10,3,'#d4dae0');
  c.strokeStyle=O;c.lineCap='round';c.lineWidth=7;c.beginPath();c.moveTo(15,30);c.bezierCurveTo(6,22,20,16,12,8+f);c.stroke();ell(c,11,8+f,5,4,O);R(c,2,8+f,6,3,'#c83838');R(c,3,11+f,5,2,'#8a2020');R(c,9,6+f,2,2,'#ffffff')})}
{const old=buildLayers;buildLayers=function(){old.apply(this,arguments);if(!M||!PROPS||!CUR.startsWith('c5_'))return;const f=S.flags,o=f.free5?1:0;
  for(let i=PROPS.length-1;i>=0;i--)if(PROPS[i].board)PROPS.splice(i,1);
  const at=(k,y,cvs,dx,dy,ex)=>{const [x,yy]=k.split(',').map(Number);PROPS.push(Object.assign({y:yy+y,cvs,dx:x*T+dx,dy:yy*T+dy},ex))};
  if(CUR==='c5_lewfu'){for(const k in C5HEAP)if(!f['c5_h'+C5HEAP[k]])at(k,.9,trashPic(C5HEAP[k]),-5,-6);
    const n=o?[0,2,4,6,8][Math.min(4,S.c5vis||0)]:0;[[9,8],[18,12],[27,9],[20,4],[35,13],[10,12],[26,16],[36,5]].slice(0,n).forEach(([x,y],i)=>{if(grid[y][x]==='~')PROPS.push({y:y+.7,cvs:swanPic(i%2),dx:x*T-4,dy:y*T-6})})}
  if(CUR==='c5_planta'){for(const k in C5SPK)at(k,.9,spkPic(f['c5_p'+C5SPK[k]]||f['gate:c5_planta']?1:0),-4,-18,{sh:[+k.split(',')[0]*T+8,+k.split(',')[1]*T+15,7,2]});at(C5CON,.9,consPic(f['gate:c5_planta']?1:0),-7,-12);
    PROPS.push({y:3.95,cvs:millPic(o),dx:13*T-4,dy:4*T-92,wide:230})}
  if(CUR==='c5_muelle')PROPS.push({y:9.4,cvs:shipPic(o),dx:22*T-4,dy:5*T-14,wide:160,tall:100})}}

/* ---------- 1 and 2 · Ñanku, and the three voices he records ---------- */
const c5Heard=()=>['c5_cisne','c5_obrera','c5_mar'].filter(k=>S.flags[k]).length;
const c5Heaps=()=>[1,2,3,4,5].filter(i=>S.flags['c5_h'+i]).length;
const c5RestOK=()=>c5Heaps()===5&&S.flags.c5_grab;
const C5WANT={c5_nanku:()=>!S.flags.c5_nanku,c5_cisne:()=>S.flags.c5_nanku&&!S.flags.c5_cisne,c5_obrera:()=>S.flags.c5_nanku&&!S.flags.c5_obrera,
  c5_mar:()=>(S.flags.c5_nanku&&!S.flags.c5_mar)||(S.flags.c5_rest&&!S.flags.c5_grab),
  l_williche_lonko:()=>{const f=S.flags;return f.c5_nanku&&!f.c5_done&&((!f.c5_plan&&c5Heard()>=2)||(f.free5&&(!f.c5_rest||c5RestOK())))}};
function c5Refresh(){persist();for(const e of ents)if(C5WANT[e.id])e.bub=C5WANT[e.id]()?['!']:null}
function c5People(){const f=S.flags;if(!f.c4_done)return;
  if(CUR==='c_ainil'){if(!f.c5_nanku)c3add('c5_nanku',{look:'nanku',talk:()=>c5Nanku()},12,14);
    if(f.c5_nanku){c3add('c5_cisne',{look:'t_abuela',fem:1,talk:()=>c5Cisne()},7,14);c3add('c5_obrera',{look:'t_mujer',fem:1,talk:()=>c5Obrera()},19,12)}}
  if(CUR==='l_williche'){const lk=ents.find(e=>e.id==='l_williche_lonko');if(lk)lk.talk=()=>c5Lonko()}
  if(CUR==='l_chilwe'&&f.c5_nanku){c3add('c5_mar',{look:'fisherw',fem:1,talk:()=>c5Mar()},10,14);if(f.c5_grab)c3add('c5_kid',{look:'t_nina',fem:1,talk:()=>say([L('Pichi domo','Mari mari, Willimapu! Fachantü epu wampo akuy, ka kiñe trewa.','¡Hola, Willimapu! Hoy llegaron dos botes y un perro.')]),bub:['Mari mari, Willimapu!']},12,12)}
  c5Refresh()}
function c5Nanku(){S.flags.c5_nanku=1;say(F4(c5Join().map(l=>l.who==='Ñanku'?Object.assign(l,{who:'Ñanku '}):l)).map(l=>Object.assign(l,{who:l.who.trim()})),c5After)}
function c5Join(){return [L('Ñanku','Mari mari, pu weche! Iñche Ñanku. Kiñe pichi radio mew küdawken.','¡Hola, jóvenes! Soy Ñanku. Trabajo en una radio chiquita.'),
    L('Ñanku','Radio mew allkün: Biobío lewfü wiñotuy. Welu taiñ lewfü kurüley.','En la radio oí que el Biobío volvió. Pero nuestro río está negro.'),
    L('Ñanku','Pu che ñi dungu wirintukuken. Welu fentren che müley, ka kisu pepi femlan.','Yo grabo la palabra de la gente. Pero son muchos, y solo no puedo.'),
    L('Kallfüray','Kom amuaiñ.','Iremos todos.'),
    L('Küyen','Tengo micrófono, cables y cero paciencia para las celulosas. Amuaiñ!','(en castellano y mapudungun) «¡Vamos!»'),
    Object.assign(L('','Ñanku kellualu ngey.','Ñanku se une. Su newen, «Epewtun», confunde a los enemigos con un epew; su palabra es «Allkütun».'),{fx:()=>{joinParty('nanku');sfx('lvl')}}),
    L('','Küla dungu wirintukuaiñ: Ainil mew kiñe challwafe ka kiñe küdawfe; Chilwe mew kiñe challwafe.','Graben tres voces: en Valdivia, una pescadora y una trabajadora; en Chiloé (en el lof Chilwe, cruzando en bote), una pescadora.')]}
const c5After=()=>{ents=ents.filter(e=>e.id!=='c5_nanku');c5People()};
function c5Cisne(){const f=S.flags;
  if(f.free5)return say([L('Challwafe',S.c5vis?'Pepafimün? Cisne wiñotuy!':'Ko petu lifngey. Ñochi, welu lifngey.',S.c5vis?'¿Los vieron? ¡Volvieron los cisnes!':'El agua se está limpiando. Despacio, pero se limpia.')]);
  if(f.c5_plan)return say([L('Challwafe','Radio mew allkütumekefiyiñ.','Los estamos escuchando por la radio.')]);
  f.c5_cisne=1;
  say(F4([L('Challwafe','Kuyfi tüfa mew fentren cisne mülefuy. Kom lewfü ligngefuy.','Antes aquí había muchos cisnes. Todo el río se veía blanco.'),
    L('Challwafe','Kiñe antü ko kurüngetuy. Fentren cisne lay; kakelu amutuy.','Un día el agua se puso negra. Murieron muchos cisnes; los otros se fueron.'),
    L('Challwafe','Fewla iney no rume ngillakelay taiñ challwa. «Nümüy», piingün.','Ahora nadie compra nuestro pescado. «Huele», dicen.'),
    L('Ñanku','Tami dungu wirintukunien. Kom che allkütuay.','Tengo grabada su palabra. Toda la gente la va a escuchar.')]),c5Refresh)}
function c5Obrera(){const f=S.flags;
  if(f.free5)return say([L('Küdawfe','Ahora mido el agua para el lof, no para la empresa. Kümey tüfachi küdaw.','(en castellano y mapudungun) «Es bueno este trabajo.»')]);
  if(f.c5_plan)return say([L('Küdawfe','Cuando la radio suene adentro, nosotros paramos las máquinas.','(en castellano)')]);
  f.c5_obrera=1;
  say(F4([L('Küdawfe','Trabajo en el laboratorio de la celulosa. Mi nombre no lo digan al aire, ¿ya?','(en castellano)'),
    L('Küdawfe','Todas las noches abren el tubo grande. Y el informe siempre dice «agua limpia».','(en castellano)'),
    L('Küdawfe','Este es el informe verdadero. Tañi kuku Rawe mew tuwi; ella no me perdonaría callarme.','(en castellano y mapudungun) «Mi abuela viene de Rawe.»'),
    L('Nawel','Pu küdawfe ka ingkakeyfi lewfü.','Los trabajadores también defienden el río.'),
    L('Ñanku','Chaltu may. Tami üy feypilayaiñ.','Gracias. No diremos tu nombre.')]),c5Refresh)}
function c5Mar(){const f=S.flags;
  if(f.c5_rest&&!f.c5_grab){f.c5_grab=1;return say(F4([
    L('Ñanku','Tüfa tañi grabadora. Fewla eymün dunguaimün.','Esta es mi grabadora. Ahora van a hablar ustedes.'),
    L('Pichi domo','Rüf? Mari mari, Willimapu! Iñche... iñche Chilwe mew mongelen!','¿De verdad? ¡Hola, Willimapu! Yo... ¡yo vivo en Chiloé!'),
    L('Challwafe','Fewla ñüküfwelayay!','¡Ahora no se va a callar más!'),
    L('Ñanku','Femngechi. Radio kom che ñi dungu ngey.','Así debe ser. La radio es la palabra de todos.')]),()=>{c5People()})}
  if(f.free5)return say([L('Challwafe','Tañi llika mew ka challwa müley. Botella ngewelay!','En mi red hay peces otra vez. ¡Ya no hay botellas!')]);
  if(f.c5_plan)return say([L('Challwafe',f.c5_plan==='c'?'Taiñ wampo dewma tripay!':'Radio mew allkütuleiñ.',f.c5_plan==='c'?'¡Nuestros botes ya salieron!':'Estamos escuchando la radio.')]);
  f.c5_mar=1;
  say(F4([L('Challwafe','Lafken mew plastiko müten küpakey. Tañi llika mew challwa ngelay: botella müley.','Del mar solo llega plástico. En mi red no hay peces: hay botellas.'),
    L('Challwafe','Salmonera amutuy, welu kom ñi plastiko tüfa mew mülewey.','La salmonera se fue, pero todo su plástico se quedó aquí.'),
    L('Challwafe','Capitán Plástico wampo mew rupakey. «Ayüwün küpaleluwayiñ», pi.','El Capitán Plástico pasa en su barco. «Les traigo alegría», dice.'),
    L('Pichi domo','Iñche ka küpa dungun radio mew!','¡Yo también quiero hablar en la radio!'),
    L('Ñanku','Wüle, lamngen. Wüne tüfachi dungu.','Mañana, hermana. Primero este asunto.')]),c5Refresh)}

/* ---------- 3 · the trawün: how will the river's story be told? ---------- */
function c5Lonko(){const f=S.flags;
  if(!f.c4_done||!f.c5_nanku)return say([L('Longko','Mari mari, pu weche. Iñchiñ williche ngeiñ; willi mapu mew mülekeiñ.','Hola, jóvenes. Somos williche; vivimos en la tierra del sur.'),
    f.c4_done?L('Longko','Ainil mew kiñe weche wentru müley, Ñanku pingey. Fey mew dungumün.','En Valdivia hay un joven que se llama Ñanku. Hablen con él.'):L('Longko','Petu trawülayiñ. Kiñe antü eymün mew dunguaiñ.','Todavía no hacemos nuestro trawün. Un día vamos a hablar con ustedes.')]);
  if(f.c5_done)return say([L('Longko','Radio mew kom antü allkütukefiñ Chilwe ñi pu pichikeche.','Todos los días escucho en la radio a los niños de Chiloé.')]);
  if(f.c5_rest)return c5RestOK()?c5Alliance():c5RestLeft();
  if(f.free5){f.c5_rest=1;return say(F4([
    L('Longko','Radio mew kom allkütufiyiñ. Tañi kuku ngümay, ka ayey.','Lo escuchamos todo por la radio. Mi abuela lloró, y también se rio.'),
    L('Longko','Welu lewfü mew petu müley plastiko. Cisne wiñolayay, liftunofiliiñ.','Pero en el río todavía hay plástico. Los cisnes no volverán si no lo limpiamos.'),
    L('Ñanku','Ka Chilwe mew kiñe pichi domo radio mew küpa dunguy. Tañi grabadora elufiñ.','Y en Chiloé una niña quiere hablar en la radio. Le voy a dar mi grabadora.'),
    L('','Lewfü mew kechu plastiko nentuaimün; Chilwe mew grabadora yeaimün.','Saquen los cinco montones de plástico del humedal y lleven la grabadora al lof Chilwe.')]),c5Refresh)}
  if(f.c5_plan)return say([L('Longko','Lof dulliy ñi dungu. Planta mew amumün, Ainil inafül.','El lof ya decidió. Vayan a la planta, junto a Valdivia.')]);
  const n=c5Heard();
  if(n<2){const left=[f.c5_cisne?null:['challwafe, Ainil mew','la pescadora, en Valdivia'],f.c5_obrera?null:['küdawfe, Ainil mew','la trabajadora, en Valdivia'],f.c5_mar?null:['challwafe, Chilwe mew','la pescadora, en Chiloé']].filter(x=>x);
    return say([L('Longko','Petu müley dungu wirintukuael.','Todavía hay voces que grabar.'),L('','Petu: '+left.map(x=>x[0]).join('; ')+'.','Falta grabar a: '+left.map(x=>x[1]).join('; ')+'.')])}
  if(n<3)return say([L('Longko','Kiñe che petu dungulay. Fewla trawüaiñ, kam petu üngümaiñ?','Una persona todavía no ha hablado. ¿Nos reunimos ahora, o esperamos?')],
    ()=>choose({m:'Fewla trawüaiñ?',es:'¿Hacemos el trawün ahora? (lo que no grabaron no lo podrán proponer)'},[{m:'Petu üngümaiñ.',g:gl('Esperamos: falta grabar a alguien'),v:0},{m:'Fewla trawüaiñ.',g:gl('Lo hacemos ahora'),v:1}],v=>{if(v)c5Trawun()},true,true));
  c5Trawun()}
function c5Trawun(){const f=S.flags;
  const opts=[{m:'Radio mew dunguaiñ: kom Willimapu allkütupe.',g:gl('Hablemos por la radio: que escuche todo Willimapu.'),v:'a',dis:!f.c5_cisne},
    {m:'Rüf papel pengelaiñ: planta koylatukey.',g:gl('Mostremos el informe verdadero: la planta miente.'),v:'b',dis:!f.c5_obrera},
    {m:'Wampo mew amuaiñ, Chilwe ñi pu challwafe iñchiñ.',g:gl('Vayamos en bote, junto con los pescadores de Chiloé.'),v:'c',dis:!f.c5_mar}];
  say(F4([L('','Willimapu ñi pu lof trawüingün.','Se reúnen los lof de Willimapu.'),L('Ñanku','Iñche dunguan radio mew. Kimnien chem pian.','Yo voy a hablar en la radio. Sé qué voy a decir.'),
    L('Longko','Petu no, Ñanku. Wüne allkütuaimi. Chem piimün, pu weche?','Todavía no, Ñanku. Primero vas a escuchar. ¿Qué dicen ustedes, jóvenes?')]),
    ()=>choose({m:'Chem piaiñ?',es:'¿Qué propondremos? (solo pueden proponer lo que grabaron)'},opts,v=>{if(!v)return;f.c5_plan=v;
      const R1={a:[L('Longko','Kümey. Femngechi iney no rume «kimlafun» pilayay.','Bien. Así nadie va a decir «yo no sabía».'),L('Kuku','Welu kom dungu, Ñanku: tami dungu müten no.','Pero todas las voces, Ñanku: no solo la tuya.'),
          Object.assign(L('','Radio mew kom dungu tripay. Guardia ka allkütuy!','Todas las voces salen por la radio. ¡Los guardias también escuchan! (menos enemigos en la planta)'),{fx:()=>sfx('lvl')})],
        b:[L('Kuku','Papel mew lif ko, lewfü mew kurü ko.','En el papel, agua limpia; en el río, agua negra.'),L('Longko','Kümey. Rüf papel kom waria mew amuay. Welu iney ñi papel, feypilayaiñ.','Bien. El informe verdadero irá por todas las ciudades. Pero no diremos de quién es.'),
          Object.assign(L('','Capitán Plástico ñi kiñe papel ñamüy!','¡El Capitán Plástico perdió uno de sus papeles! (empieza la pelea con uno menos)'),{fx:()=>sfx('lvl')})],
        c:[L('Longko','Kümey. Lafken mew ka müley taiñ mapu.','Bien. Nuestra tierra también está en el mar.'),L('Kuku','Kom llika yeaimün: challwa no, plastiko nüaiñ.','Lleven todas las redes: no para peces, para atrapar plástico.'),
          Object.assign(L('','Mari wampo tripay Chilwe mew!','¡Diez botes salen de Chiloé! Van sacando el plástico del mar. (lo que venga del mar llegará más débil)'),{fx:()=>sfx('lvl')})]}[v];
      say(R1.concat(F4([L('Ñanku','Rüf dungu. Iñche müten dungukefun radio mew. Fewla kom che dunguay.','Es verdad. En la radio hablaba solo yo. Ahora va a hablar toda la gente.')]),
        [L('','Planta mew amumün, Ainil inafül. Altoparlante mew radio trapelaiñ.','Vayan a la planta, junto a Valdivia. Hay que conectar la radio a los altoparlantes.')]),c5Refresh)},true))}

/* ---------- 4 · the mill: three loudspeakers, one story in order ---------- */
const STORY=[['Kuyfi lewfü lifkülefuy; cisne mülekefuy.','Antes el río estaba limpio; aquí vivían los cisnes.'],['Feymew planta küpay, ka kurü ko tripay.','Entonces llegó la planta, y salió agua negra.'],
  ['Cisne amutuy; challwafe challwa pewelay.','Los cisnes se fueron; los pescadores ya no vieron peces.'],['Fewla kom trawüleiñ: lewfü liftungeay!','Ahora estamos todos juntos: ¡el río se va a limpiar!']];
function spkTouch(k){const f=S.flags,n=C5SPK[k];
  if(n){if(f['c5_p'+n]||f['gate:c5_planta'])return say([L('','Radio dewma trapelküley.','La radio ya está conectada.')]),true;
    choose({m:'Tüfa mew radio trapelaiñ?',es:'Un altoparlante de la planta. ¿Conectamos la radio aquí?'},[{m:'May, trapelaiñ.',g:gl('Sí, la conectamos'),v:1},{m:'Petu no.',g:gl('Todavía no'),v:0}],v=>{if(!v)return;f['c5_p'+n]=1;sfx('pick');persist();buildLayers();const q=3-[1,2,3].filter(i=>f['c5_p'+i]).length;
      say([L('','Kiñe altoparlante trapeli.'+(q?' Petu müley '+numW(q)+'.':' Kom trapeli!'),q?'Un altoparlante conectado. '+(q===1?'Falta uno.':'Faltan '+q+'.'):'¡Los tres conectados! Ahora, la consola.')])},true,true);return true}
  if(k!==C5CON)return false;
  if(f['gate:c5_planta'])return say([L('','Radio petu dunguley.','La radio sigue hablando.')]),true;
  const m=3-[1,2,3].filter(i=>f['c5_p'+i]).length;
  if(m)return say([L('Ñanku','Tüfa mew dunguaiñ. Welu wüne altoparlante trapelaiñ: petu '+numW(m)+'.','Desde aquí hablaremos. Pero primero conectemos los altoparlantes: '+(m===1?'falta uno.':'faltan '+m+'.'))]),true;
  say([L('Ñanku','Meli dungu nien. Welu nütram rüpü niey: chem rupay wüne, chem rupay inangechi?','Tengo cuatro voces. Pero un relato tiene un camino: ¿qué pasó primero, qué pasó después?')],()=>tellStory([]));return true}
function tellStory(done){const n=done.length;
  if(n===4){const f=S.flags;f['gate:c5_planta']=1;for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)if(grid[y][x]==='G')grid[y][x]=M.floor;ents=ents.filter(e=>!e.human);buildLayers();persist();sfx('lvl');
    return say(F4([L('','Kom planta mew radio dunguy. Pu küdawfe allkütuy.','La radio suena en toda la planta. Los trabajadores escuchan.'),L('Küdawfe','Tüfa rüf dungu. Paramos la máquina.','(en castellano y mapudungun) «Esto es verdad.»'),
      L('','Makina ñüküfi. Pu küdawfe tripay, ka malal nülay.','La máquina se calla. Los trabajadores salen, y la reja se abre.'),L('Ñanku','Iñche dungulan... Welu doy küme allküngey.','Yo no hablé... Pero se oyó mejor.')]))}
  const left=STORY.map((s,i)=>i).filter(i=>!done.includes(i)),ord=left.slice().sort((a,b)=>h2(a,n,141+(S.c5try||0))-h2(b,n,141+(S.c5try||0)));
  choose({m:['Wüne?','Feymew?','Ka feymew?','Inangechi?'][n],es:['¿Qué va primero?','¿Y después?','¿Y después?','¿Y al final?'][n]},ord.map(i=>({m:STORY[i][0],g:gl(STORY[i][1]),v:i})),v=>{if(v===null||v===undefined)return;
    if(v!==n){sfx('bad');S.c5try=(S.c5try||0)+1;return say([L('Ñanku','Petu no. Femngechi iney no rume kimlayay chem rupay.','Todavía no. Así nadie va a entender qué pasó.'),L('','Wüne: chem mülefuy kuyfi?','Empiecen de nuevo: ¿qué había antes?')])}
    sfx('pick');tellStory(done.concat([v]))},true,true)}
const HEAPS=[['Epu pataka botella, ka kiñe chumpiru.','Doscientas botellas y un sombrero.'],['Kiñe zapatu. Kangelu chew müley?','Un zapato. ¿Dónde está el otro?'],['Kiñe silla! Iney anüy tüfa mew?','¡Una silla! ¿Quién se sentaba aquí?'],['Fütra llika. Feypi: «Salmonera Lodomar».','Una red enorme. Dice: «Salmonera Lodomar».'],['Kangelu zapatu!','¡El otro zapato!']];
function heapTouch(k){const n=C5HEAP[k],f=S.flags;if(!n||grid[+k.split(',')[1]][+k.split(',')[0]]!=='r')return false;
  if(!f.c5_rest)return say([L('','Plastiko: botella, bolsa, llika.','Plástico: botellas, bolsas, redes. Sigue bajando por el río.')]),true;
  f['c5_h'+n]=1;const [x,y]=k.split(',');grid[y][x]=',';const h=HEAPS[c5Heaps()-1],left=5-c5Heaps();if(!left)S.c5vis=1;S.gold+=12;sfx('pick');persist();buildLayers();
  say([L('',h[0],h[1]+' (doce ngülliw por reciclarlo)')].concat(left?[]:F4([L('Kallfüray','Kom nentufiyiñ. Lelimün!','Lo sacamos todo. ¡Miren!'),Object.assign(L('','Epu cisne wiñotuy.','Vuelven dos cisnes.'),{fx:()=>sfx('lvl')})])));return true}
{const old=interact;interact=function(){const [dx,dy]=DV[P.dir],k=(P.x+dx)+','+(P.y+dy);if(CUR==='c5_planta'&&spkTouch(k))return;if(CUR==='c5_lewfu'&&heapTouch(k))return;return old.apply(this,arguments)}}
{const old=openChest2;openChest2=function(x,y,what){
  const T5={c5_c1:()=>{S.items.charki+=3;S.items.lawen+=1;return L('','Küla charki ka kiñe lawen!','Tres charki y un lawen.')},c5_c2:()=>{S.gold+=100;return L('','Pataka ngülliw!','Cien ngülliw.')},c5_c3:()=>{S.items.mudai+=3;return L('','Küla mudai!','Tres mudai.')},
    c5_c4:()=>{S.items.merken+=5;return L('','Kechu merkeñ!','Cinco merkeñ.')},c5_c5:()=>{S.items.lawen+=3;return L('','Küla lawen!','Tres lawen.')},c5_c6:()=>{S.gold+=90;S.items.kofke+=3;return L('','Aylla mari ngülliw ka küla kofke!','Noventa ngülliw y tres kofke.')},
    c5_c7:()=>{S.items.lawen+=2;S.items.mudai+=3;return L('','Epu lawen ka küla mudai!','Dos lawen y tres mudai.')}};
  if(T5[what]){sfx('lvl');return say([T5[what]()])}return old(x,y,what)}}

/* ---------- 5 · Capitán Plástico, then what he left in the sea ---------- */
BOSSARG.capitan=[
  {m:'Kom che plastiko ayükey! Bolsa, vaso, juguete: kom plastiko!',es:'¡A toda la gente le gusta el plástico! Bolsas, vasos, juguetes: ¡todo de plástico!',o:[
    {m:'Bolsa kiñe antü müten küdawkey. Lafken mew pataka tripantu mülekey.',es:'Una bolsa trabaja un solo día. En el mar se queda cien años.',ok:1},
    {m:'Kelü bolsa ayüken.',es:'Me gusta la bolsa roja.',re:'Mari eluaeyu! Welu kulliaimi! Jojojoy!',reEs:'¡Te doy diez! ¡Pero las pagas! ¡Jojojoy!'},
    {m:'Tañi ruka mew fentren bolsa nien.',es:'En mi casa tengo muchas bolsas.',re:'Kümey! Kiñe bolsa ngillange, kom bolsa elkael!',reEs:'¡Bien! ¡Compra una bolsa para guardar todas las bolsas!'}]},
  {m:'Planta ñi ko lifküley! Kurüley, may, welu café reke: rume kümey!',es:'¡El agua de la planta está limpia! Es negra, sí, pero como el café: ¡muy rica!',o:[
    {m:'Lifkülele, eymi wüne pütokonge.',es:'Si está limpia, tómala tú primero.',ok:1},
    {m:'Café ayüken.',es:'Me gusta el café.',re:'Kümey! Pütokonge! Iñche no: wüywülan.',reEs:'¡Bien! ¡Toma! Yo no: no tengo sed.'},
    {m:'Azúcar müley?',es:'¿Hay azúcar?',re:'Müley! Plastiko azúcar! Jojojoy!',reEs:'¡Hay! ¡Azúcar de plástico! ¡Jojojoy!'}]},
  {m:'Cisne vacaciones mew amuy! Kisu wiñotuay!',es:'¡Los cisnes se fueron de vacaciones! ¡Van a volver solos!',o:[
    {m:'Wiñotuay, lewfü liftungele. Radio mew kom che kimi chem rupay.',es:'Volverán si se limpia el río. Por la radio toda la gente supo qué pasó.',ok:1},
    {m:'Chew amuy?',es:'¿A dónde fueron?',re:'Rume ka mapu! Kiñe postal küpalelenew! Jojojoy!',reEs:'¡Muy lejos! ¡Me mandaron una postal! ¡Jojojoy!'},
    {m:'Iñche ka küpa amun.',es:'Yo también quiero ir.',re:'Tañi wampo mew! Plastiko wampo! Konkey ko, welu pichin müten.',reEs:'¡En mi barco! ¡Es de plástico! Le entra agua, pero solo un poco.'}]}];
Object.assign(SBA,{capitan(e,T,ls){
  if(B.turn%3===1&&liveN()<3){const ne=mkEnemy('bolsa');B.en.push(ne);relabel();ls.push(L(e.label,'Bolsa! Küpange! Müpünge!','¡Bolsa! ¡Ven! ¡Vuela! (aparece '+ne.label+')'));return true}
  if(B.turn%4===2)return sbAll(e,T,.85,'Fütra reu küpay, plastiko apoley!','¡Viene una ola enorme, llena de plástico!',ls);
  if(B.turn%5===3&&e.shield<3&&e.seals){e.shield++;e.seals.push('p');ls.push(L(e.label,'Ka kiñe sello: «amigo del mar»! Jojojoy!','¡Otro sello: «amigo del mar»! ¡Jojojoy! (+1 papel)'));return true}
  if(B.turn%5===4)return sbHeal(e,18,e.label+' plastiko mew takuwi.','Se tapa con más plástico (recupera 18).',ls,'#a8e0e8');
  if(Math.random()<.2){ls.push(L(e.label,'Ko! Ko konkey tañi wampo mew!','¡Agua! ¡Le entra agua a mi barco! (achica con el sombrero y pierde el turno)'));return true}},
 plastiko5(e,T,ls){
  if(B.turn%3===2)return sbAll(e,T,.8,'Fütra Plastiko Filu kom trarifi!','La serpiente de plástico se enrosca en todos.',ls);
  if(B.turn%4===1)return sbHeal(e,16,'Fütra Plastiko Filu doy fotra iy.','Traga más basura del mar y crece (+16).',ls,'#60c0ff')}});
{const old=battleArea;battleArea=function(){if(CUR==='c5_lewfu')return S.flags.free5?'field':'humedal';if(CUR==='c5_planta')return 'yard';if(CUR==='c5_muelle')return 'salmon';return old()}}
/* his ending: he turns into a rock in the sea, covered in kollof, where animals live */
{const old=bossStage;bossStage=function(cb){const fb=B.en.find(e=>ET[e.t].reef&&e.dead&&!e.taken);if(!fb)return old.apply(this,arguments);
  const mins=B.en.filter(e=>e!==fb&&!e.dead);for(const e of mins){e.taken=1;e.dead=false;e.hp=0;e.sink=1}fb.taken=1;fb.dead=false;fb.hp=0;
  const hold=ms=>{const a=active;if(!a)return;const f=a.a.bind(a),g=a.b.bind(a);a.a=()=>{};a.b=()=>{};setTimeout(()=>{a.a=f;a.b=g},ms)};
  const ls=[Object.assign(L('','Capitán Plástico ñi plastiko kom llangküy.','Todo el plástico del Capitán se le cae.'),{fx:()=>{fb.reef=1;B.shake=8;sfx('cast');hold(2200)}}),
    Object.assign(L('','Ñi trawa kura ngetuy; ñi payun kollof ngetuy.','Su piel se vuelve roca; su barba, cochayuyo.'),{fx:()=>{sfx('heal');hold(2400)}}),
    Object.assign(L('','Pu üñüm ñi wente anüy. Kiñe lame ka püray.','Los pájaros se posan encima. También sube un lobo marino.'),{fx:()=>{B.flash=10;sfx('lvl');hold(2600)}}),
    L('','Ñuke Mapu Capitán Plástico nüfi: fewla lafken ñi kura ngey. Fentren kulliñ mongeay fey mew.','Ñuke Mapu toma al Capitán Plástico: ahora es una roca del mar. Muchos animales van a vivir en él.')];
  if(typeof atbModal==='function'&&B.atb)atbModal();
  say(ls,()=>{for(const e of mins){e.dead=true;e.fadeT=1}fb.dead=true;fb.fadeT=1;victory()})}}
function drawReef(c,e,cvs,cx,base,y){const st=e.reef++,w=cvs.width,h=cvs.height,turn=Math.min(1,st/130),melt=st<130?0:Math.min(1,(st-130)/60),up=st<190?0:Math.min(1,(st-190)/110);
  ell(c,cx,base+2,56*turn+16,7*turn+3,'#1e4a78');ell(c,cx,base+1,50*turn+14,5*turn+2,'#4a90c8');for(let i=0;i<9;i++)R(c,Math.round(cx-50+i*12+Math.sin(st/14+i)*3),base+(i%3)*2-1,5,1,'#d8f0ff');
  if(st<150)for(let i=0;i<22;i++){const t0=i*4;if(st<t0)continue;const q=(st-t0)/40;if(q>1.6)continue;R(c,Math.round(cx+(h2(i,1,151)-.5)*70+(h2(i,2,151)-.5)*40*q),Math.round(base-h*.7*(1-q*q)+(q>1?8:0)-6),4,6,['#a8e0e8','#e04838','#f0c840','#f4f4f0','#b8e8b0'][i%5])}
  /* the rock grows over him */
  const rk=(ox,rw,rh,cl)=>{const n=[];for(let i=0;i<=10;i++){const t=i/10,k=Math.sin(Math.PI*Math.pow(t,.9))*(.82+.3*h2(i,rw,152));n.push([cx+ox+(t-.5)*rw,base+2-rh*k])}c.fillStyle='#14161c';c.beginPath();c.moveTo(cx+ox-rw/2-2,base+3);for(const [a,b] of n)c.lineTo(a,b-1.5);c.lineTo(cx+ox+rw/2+2,base+3);c.fill();
    for(let s=0;s<cl.length;s++){c.fillStyle=cl[s];c.beginPath();c.moveTo(cx+ox-rw/2,base+2);n.forEach(([a,b],i)=>c.lineTo(Math.min(cx+ox+rw/2,a+s*3*(i<5?.4:1.6)),Math.min(base+2,b+s*rh*.09)));c.lineTo(cx+ox+rw/2,base+2);c.fill()}};
  if(melt<1){const [tc,tg]=mk(w,h);tg.drawImage(cvs,0,0);tg.globalCompositeOperation='source-atop';const wh=Math.round(h*turn);tg.fillStyle='rgba(98,104,112,.86)';tg.fillRect(0,h-wh,w,wh);for(let i=0;i<wh;i+=4){tg.fillStyle=i%8?'rgba(60,64,72,.8)':'rgba(160,166,174,.7)';tg.fillRect((i*13)%w,h-wh+i,5,2)}c.globalAlpha=1-melt;c.drawImage(tc,cx-Math.floor(w/2),base-h+2);c.globalAlpha=1}
  if(turn>.6){const g=Math.min(1,(st-78)/90);rk(-16,64*g,40*g,['#8a9098','#6c727c','#505660']);rk(14,72*g,66*g,['#a4aab2','#7e858f','#5c636d','#444a54'])}
  if(melt>0){for(let i=0;i<9;i++){const x=cx-34+i*10,l=(16+(i%3)*8)*melt,s=Math.sin(st/18+i)*2;c.strokeStyle='#3a2a10';c.lineWidth=4;c.beginPath();c.moveTo(x,base-24-(i%4)*6);c.quadraticCurveTo(x+s*2,base-24-(i%4)*6+l*.5,x+s,base-24-(i%4)*6+l);c.stroke();c.strokeStyle=i%2?'#a87a28':'#8a6420';c.lineWidth=2.4;c.stroke()}}
  if(up>0){for(let i=0;i<4;i++){const tg=[[cx+6,base-66],[cx+24,base-60],[cx-22,base-41],[cx+38,base-42]][i],t=Math.min(1,Math.max(0,(up-i*.12)/.5)),x=Math.round(-16+(tg[0]+16)*t),yy=Math.round(10+(tg[1]-10)*t),fl=t<1&&Math.floor(frame/5)%2;R(c,x-1,yy-1,8,5,'#14161c');R(c,x,yy,6,3,'#f8f8f4');R(c,x+5,yy-2,3,3,'#f8f8f4');R(c,x+8,yy-1,2,1,'#f0a020');R(c,x+1,yy-(fl?4:0),4,fl?4:2,'#8a929c');R(c,x+2,yy+4,1,2,'#f0a020')}
    const t=Math.min(1,up*1.2),x=Math.round(cx-100+44*t),yy=base-2;ell(c,x,yy-6,18,8,'#14161c');ell(c,x,yy-6,16,6.5,'#5a4030');ell(c,x+13,yy-15,8,9,'#14161c');ell(c,x+13,yy-15,6.5,7.5,'#6e5040');R(c,x+18,yy-17,2,2,'#14161c');R(c,x+20,yy-13,3,2,'#14161c');ell(c,x-2,yy-9,8,2.4,'#8a6a54');R(c,x-19,yy-3,6,3,'#3a281c');R(c,x+4,yy-1,8,3,'#3a281c')}}
function postBoss5(o){healAll();persist();
  say(F4([L('Ñanku','Willimapu, allkütumün: Capitán ngewelay!','Willimapu, escuchen: ¡el Capitán ya no está!'),L('Küyen','Eh... ¿y todo su plástico? Lelimün lafken!','(en castellano y mapudungun) «¡Miren el mar!»')]),
    ()=>{loadMap('c5_muelle',P.x,P.y,true);const e=ents.find(e=>e.flag==='c5_filu');if(e){grace=0;engage(e)}})}
function c5Free(){const f=S.flags;f.free5=1;healAll();persist();
  say(F4([L('','Kom wampo küpay. Pu challwafe llika mew plastiko nüfi.','Llegan todos los botes. Los pescadores atrapan el plástico con sus redes.'),
    L('Küyen','El tubo está cerrado. Y esta planta puede limpiar agua, ¿sabían? Kimafiyiñ chumngechi.','(en castellano y mapudungun) «Aprenderemos cómo.»'),
    L('Ñanku','Mari mari, Willimapu. Fachantü lewfü dunguy, ka iñchiñ allkütuiñ.','Hola, Willimapu. Hoy habló el río, y nosotros escuchamos.'),
    L('Kallfüray','Wente Williche mew amuaiñ. Petu müley küdaw.','Vamos a Wente Williche. Todavía hay trabajo.'),
    Object.assign(L('','Willimapu ka mongetuy.','Willimapu vuelve a vivir.'),{fx:()=>sfx('lvl')})]),()=>{const a=MAPS.l_williche.arrive;loadMap('l_williche',a[0],a[1])})}

/* ---------- 6 · restoration and alliance ---------- */
function c5RestLeft(){const f=S.flags,n=5-c5Heaps(),l=[n?'sacar plástico del humedal ('+numP(n)+')':0,f.c5_grab?0:'llevar la grabadora al lof Chilwe'].filter(x=>x);
  say([L('Longko','Petu müley küdaw, pu weche.','Todavía hay trabajo, jóvenes.'),L('',[n?'lewfü mew plastiko: '+numW(n):0,f.c5_grab?0:'Chilwe'].filter(x=>x).join(', ')+'.','Falta: '+l.join('; ')+'.')])}
function c5Alliance(){S.flags.c5_done=1;S.gear.pichiradio=1;S.gold+=140;healAll();
  say(F4([L('Longko','Ñanku, kuyfi eymi müten dungukefuimi. Fewla allkütukeimi.','Ñanku, antes hablabas solo tú. Ahora escuchas.'),
    L('Ñanku','Allkütun mew küme dungu tripakey, longko.','De escuchar sale la buena palabra, longko.'),
    L('Longko','Kiñe antü duamle, williche küpayay. Wampo mew, namun mew.','Si un día hace falta, los williche irán. En bote, a pie.'),
    Object.assign(L('','Kiñe pichi radio ka pataka meli mari ngülliw!','Una radio chiquita: cada encuentro empieza con +1 de newen. Y ciento cuarenta ngülliw.'),{fx:()=>sfx('lvl')}),
    L('Radio','Mari mari! Iñche Wenuray, Puelmapu mew mülen. Iney allkütuley?','¡Hola! Soy Wenuray, estoy en Puelmapu. ¿Quién está escuchando?'),
    L('Radio','Tüfa mew ko kutrantukey pu kulliñ. Küpamün, pu lamngen!','Aquí el agua enferma a los animales. ¡Vengan, hermanos!'),
    L('Kallfüray','Puelmapu mew amuaiñ.','Iremos a Puelmapu.'),
    L('','Ruka Choroy lof mew amumün.','Capítulo 6: crucen la cordillera hasta el lof Ruka Choroy.')]),c5Refresh)}
function mainStep5(q){const f=S.flags;
  if(!f.c5_nanku)return q('Ainil waria mew amumün: Ñanku mew dungumün.','Capítulo 5: vayan a Ainil (Valdivia) y hablen con Ñanku, el joven de la radio.');
  if(!f.c5_plan){const l=[f.c5_cisne?0:'a la pescadora (Valdivia)',f.c5_obrera?0:'a la trabajadora (Valdivia)',f.c5_mar?0:'a la pescadora de Chiloé (lof Chilwe, en bote)'].filter(x=>x);
    return l.length?q('Pu che ñi dungu wirintukumün. Feymew trawün müleay.','Capítulo 5: graben '+l.join(', ')+'. Después, el trawün con el longko de Wente Williche.'):q('Wente Williche mew trawün müley.','Capítulo 5: hablen con el longko de Wente Williche para el trawün.')}
  if(!f['gate:c5_planta'])return q('Planta mew amumün, ka radio trapelmün.','Capítulo 5: crucen el humedal junto a Valdivia. En la planta, conecten la radio a los tres altoparlantes y cuenten la historia en la consola.');
  if(!f.free5)return q('Muelle mew Capitán Plástico kintufimün.','Capítulo 5: busquen al Capitán Plástico en el muelle, detrás de la planta.');
  if(!f.c5_rest)return q('Wente Williche mew longko dunguaeymünmew.','Capítulo 5: hablen con el longko de Wente Williche.');
  if(!f.c5_done){const n=5-c5Heaps(),l=[n?'saquen el plástico del humedal ('+numP(n)+')':0,f.c5_grab?0:'lleven la grabadora al lof Chilwe'].filter(x=>x);return l.length?q('Lewfü liftumün, ka grabadora yemün.','Capítulo 5: '+l.join('; ')+'.'):q('Wente Williche mew wiñomün.','Capítulo 5: vuelvan donde el longko de Wente Williche.')}
  return mainStep6(q)}
