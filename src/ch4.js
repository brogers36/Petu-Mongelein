/* ============================================================
   CHAPTER 4 · PEWENMAPU: THE RIVER THAT WAS SOLD (Dec 2026; story bible, "4 · Pewenmapu")
   Rayen's homecoming.  Doña Sequía's dam holds the Biobío; the lofs downstream have the water on paper and none in the river,
   and she offers to sell them pipes.  Arrive, listen (Ralko, Pewenko, Boca Sur at the river's mouth), trawün, act, restore, alliance.
   Flags, in order: c3_done opens it, c4_nana, c4_fucha / c4_kuku / c4_mar (heard), c4_plan = 'a' the river back now, 'b' pipes this
   summer and no signature, 'c' open it slowly, c4_kamion, free4, c4_rest 1, c4_pl1..3 (planted), c4_r1 c4_r2 (the water roster), c4_done.
   S.c4w = the canal's water (one bit per channel); S.c4vis = visits to the bank since planting (it grows back over four of them).
   Every line of Mapudungun is a draft for review (docs/review_all.xlsx, tab 19).  Invented people only: nobody here stands for a real
   person, and nothing sacred is shown or used.
   ============================================================ */
Object.assign(ET,{
  sequia:{name:'Doña Sequía',hp:620,atk:25,xp:190,gold:[170,170],boss:1,bs:92,human:1,shield:3,spring:1},
  tubo:{name:'tubo filu',hp:40,atk:9,xp:14,gold:[6,10],bs:52,machine:1}});
Object.assign(GEAR,{metawe:{m:'metawe',es:'jarro de greda de Ralko: +8 de vida a todos después de cada encuentro',p:0,nobuy:1}});
{const old=endBattle;endBattle=function(how){const r=old.apply(this,arguments);if(how==='win'&&S.gear.metawe)for(const id of S.party)if(S.pm[id]&&S.pm[id].hp>0)S.pm[id].hp=Math.min(maxHP(id),S.pm[id].hp+8);return r}}
const F4=ls=>ls.filter(l=>{const id=Object.keys(MEMBERS).find(k=>MEMBERS[k].name===l.who);return !id||inRoster(id)});

/* ---------- the maps: the dry riverbed, the canal on top of the dam, the valve ---------- */
const C4DAM={x:0,w:21,h:5};
function c4Bed(){const W=28,H=28,g=Array.from({length:H},()=>Array(W).fill(',')),box=(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)g[y][x]=c};
  for(let y=0;y<H;y++){g[y][0]=g[y][W-1]='T'}box(0,H-1,W-1,H-1,'T');box(0,0,W-1,0,'T');
  box(1,0,C4DAM.x+C4DAM.w,C4DAM.h-1,'9');                                                             /* the wall stands here (a picture covers it) */
  for(let y=C4DAM.h;y<H-1;y++){const a=6+Math.round(1.2*Math.sin(y/3.1)),b=16+Math.round(1.2*Math.sin(y/3.7+1));box(a,y,b,y,'w')}
  for(const [x,y] of [[8,7],[14,8],[10,11],[13,11],[7,13],[15,14],[9,17],[12,18],[14,20],[8,22],[11,14],[16,17],[13,24],[10,25],[6,19]])if(g[y][x]==='w')g[y][x]='#';
  for(const [x,y] of [[11,8],[12,8],[9,14],[14,16],[10,20],[11,20]])g[y][x]='~';                         /* the puddles that are left */
  for(let y=C4DAM.h;y<H-1;y++)for(let x=1;x<5;x++)if((x*7+y*3)%5<2||x<2)g[y][x]='T';                       /* the far bank */
  box(3,12,4,13,',');g[12][3]='C';g[13][5]='w';g[12][5]='w';
  box(22,0,23,H-1,'=');for(let y=1;y<H-1;y++)for(let x=24;x<27;x++)if((x*5+y*3)%7<3)g[y][x]='T';           /* the road up the near bank */
  box(18,15,26,15,'9');g[15][22]=g[15][23]='G';for(let x=17;x<18;x++)g[15][x]='#';                         /* the company's fence: around it, by the dry bed */
  for(const [x,y] of [[19,24],[20,9],[19,18],[20,21],[21,12]])g[y][x]='"';
  g[24][26]='C';g[25][20]='I';g[6][20]='I';
  for(const k of ['20,19','19,22','20,11'])if(1){const [x,y]=k.split(',');g[y][x]='r'}                     /* bare earth where Rayen plants */
  g[H-1][22]=g[H-1][23]='=';g[0][24]='T';g[0][22]=g[0][23]='=';
  return g.map(r=>r.join(''))}
function c4Canal(){const W=41,H=13,g=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>x===0||y===0||x===W-1||y===H-1?'9':','));
  for(const x of CH4)for(let y=1;y<H-1;y++)g[y][x]=g[y][x+1]='~';
  g[6][0]=g[6][W-1]='=';for(const k in WHEEL){const [x,y]=k.split(',');g[y][x]='V'}
  g[10][21]='C';g[2][29]='C';g[10][34]='C';for(const [x,y] of [[2,1],[3,1],[36,10],[37,10],[38,10]])g[y][x]='7';g[5][1]=',';
  return g.map(r=>r.join(''))}
const CH4=[6,15,23,31];                                                       /* the west column of each channel; bit i of S.c4w = channel i+1 has water */
const WHEEL={'3,3':14,'4,9':5,'10,3':12,'12,9':9,'19,3':3};                    /* which channels each wheel changes: 1-2-4-8.  All full at first; one way through */
Object.assign(MAPS,{
c4_lecho:{lv:[12,4],name:'Angkün lewfü',g:{es:'El lecho seco del Biobío, al pie de la represa'},floor:',',bg:'field',song:'nag',pal:'pewenche',trees:'pewen',region:'pewenche',
 rows:c4Bed(),gateMsg:[L('','Kiñe malal. «Propiedad privada», pi. Angkün lewfü mew rupayafuiñ.','Una reja: «Propiedad privada». Se podría pasar por el lecho seco del río.')],
 edges:{down:{to:'wallmapu',x:0,y:0},up:{to:'c4_canal',x:1,y:6,req:'c4_kamion',reqMsg:[L('','Rüpü petu nürüfküley.','El camino todavía está cerrado.')]}},
 signs:{'20,25':[L('','REPRESA NUEVO AMANECER · EL AGUA ES PROGRESO','(El cartel está en castellano.) Detrás, el río es un camino de piedras.')],
   '20,6':[L('','AGUA A LA VENTA · CONSULTE POR CUOTAS','(El cartel está en castellano.)'),L('Rayen','Ko fendekeyngün. Lewfü mew entufingün.','Venden el agua. La sacaron del río.')]},
 chests:{'3,12':'c4_c1','26,24':'c4_c2'},
 ents:[{kind:'enemy',x:12,y:22,party:['fotra','pichifotra','pichifotra'],bed:1},
   {kind:'enemy',x:8,y:16,party:['tubo','pichifotra'],bed:1},
   {kind:'enemy',x:13,y:13,party:['dron','tubo'],bed:1},
   {kind:'enemy',x:9,y:9,party:['fotra','tubo'],bed:1},
   {kind:'enemy',x:22,y:3,fixed:1,party:['guardia2','kamion','guardia'],mini:1,flag:'c4_kamion',big:1,
     pre:[L('Guardia','Tubo yeniefiñ! Ngillayaymün?','¡Traigo tubos! ¿Van a comprar?'),L('Küyen','Trae ochenta tubos y ni una gota. Ko ngelay!','(en castellano y mapudungun) «¡No hay agua!»'),L('Rayen','Lewfü müten duamiñ. Rupayaiñ!','Solo necesitamos el río. ¡Vamos a pasar!')]}]},
c4_canal:{lv:[13,4],name:'Represa',g:{es:'El canal sobre el muro: cuatro canales y sus ruedas'},floor:',',bg:'field',song:'ngoy',pal:'ash',pave:1,region:'pewenche',
 rows:c4Canal(),edges:{left:{to:'c4_lecho',x:22,y:2},right:{to:'c4_valvula',x:1,y:7}},
 chests:{'21,10':'c4_c3','29,2':'c4_c4','34,10':'c4_c5'},
 ents:[{kind:'enemy',x:12,y:6,party:['guardia2','dron'],human:1},
   {kind:'enemy',x:20,y:7,party:['tubo','tubo']},
   {kind:'enemy',x:28,y:5,party:['operario','tubo','dron'],human:1},
   {kind:'enemy',x:36,y:5,party:['tubo','tubo','dron']}]},
c4_valvula:{lv:[14,4],name:'Fütra válvula',g:{es:'La sala de la válvula: aquí se amarra el río'},floor:',',bg:'field',song:'ngoy',pal:'ash',pave:1,region:'pewenche',
 rows:['999999999999999999999999999999',
       '9~~~~~~~~~~~~~~~~~~~~~~~~~~~~9',
       '9~~~~~~~~~~~~~~~~~~~~~~~~~~~~9',
       '999999999999999999999999999999',
       '9,,,,,,,,,,,,,,,,,,,,,,,,,,,,9',
       '9,,777,,,,,,777,,,,,,,,,,,,,,9',
       '9,,,,,,,,,,,,,,,,,,,,,,,,,,,,9',
       '=============================9',
       '9,,,,,,,,,,,,,,,,,,,,,,,,,,,,9',
       '9,,,777,,,,,,777,,,,,,,,,,,C,9',
       '9,,,,,,,,,,,,,,,,,,,,,,,,,,,,9',
       '999999999999999999999999999999'],
 edges:{left:{to:'c4_canal',x:39,y:6}},chests:{'27,9':'c4_c6'},
 ents:[{kind:'enemy',x:9,y:6,party:['tubo','dron','tubo']},
   {kind:'enemy',x:15,y:9,party:['guardia2','operario','dron'],human:1},
   {kind:'enemy',x:21,y:7,fixed:1,party:['sequia','tubo'],boss:1,flag:'free4',pre:[
     L('Doña Sequía','Mari mari, mari mari! Ko küpa pütokoymün? Kiñe vaso, pataka ngülliw! Jijiji!','¡Hola, hola! ¿Quieren tomar agua? ¡Un vaso, cien ngülliw! ¡Jijiji!'),
     L('Rayen','Tüfachi ko lewfü ngefuy. Lawen mongelkefuy, challwa mongelkefuy.','Esta agua era un río. Daba vida al lawen, daba vida a los peces.'),
     L('Doña Sequía','Lewfü? «Infraestructura» pingey tüfa! Kom ko tañi papel mew müley!','¿Río? ¡Esto se llama «infraestructura»! ¡Toda el agua está en mi papel!'),
     L('Küyen','Revisé sus cuentas: küla rupa fendey la misma agua.','(en castellano y mapudungun) «Tres veces vendió la misma agua.»'),
     L('Rayen','Kewalayafiyiñ. Pu lof dulliyngün ñi dungu: lewfü amutuay.','No vamos a pelear con usted. Los lof ya decidieron: el río va a correr otra vez.')]}]}});
for(const k of ['c4_lecho','c4_canal','c4_valvula']){const m=MAPS[k];m.w=m.rows[0].length;m.h=m.rows.length;MAPROWS[k]=m.rows;for(const e of m.ents)if(e.pre)e.pre0=e.pre}
MAPS.wallmapu.enter[WP('c4_lecho')]={to:'c4_lecho',x:22,y:26,dir:'up',req:'c4_plan',reqMsg:()=>F4([
  L('','REPRESA NUEVO AMANECER · PROHIBIDO EL PASO','(El cartel está en castellano.) Un muro enorme corta el Biobío.'),
  S.flags.c3_done?L('Rayen','Wüne Ralko mew trawüaiñ. Feymew konaiñ.','Primero nos reunimos en Ralko. Después entramos.'):L('Kallfüray','Petu konlayaiñ. Ka dungu wüne dewmayaiñ.','Todavía no entramos. Primero terminaremos lo otro.')])};
MAPS.wallmapu.signs[WP('c4_lecho_sign')]=[L('','REPRESA NUEVO AMANECER','(El cartel está en castellano.)')];
MAPS.c4_lecho.edges.down.x=WORLDPTS.c4_lecho[0];MAPS.c4_lecho.edges.down.y=WORLDPTS.c4_lecho[1]+1;

/* ---------- 1 · the river on the map, the bed and the bank ---------- */
{const old=loadMap;loadMap=function(...a){const r=old.apply(this,a),f=S.flags;
  if(['l_ralko','l_pewenko','sp_bocasur'].includes(CUR))c4People();
  if(CUR.startsWith('c4_')&&f.c4_plan==='b')ents=ents.filter(e=>!e.human);                         /* everyone is out carrying pipes */
  for(const e of ents)if(e.pre)e.pre=F4(e.pre);
  if(CUR==='c4_lecho'){if(f.free4)ents=ents.filter(e=>!e.bed);
    if(f.free4&&[1,2,3].every(i=>f['c4_pl'+i]))S.c4vis=Math.min(4,(S.c4vis||0)+1)}
  if(CUR==='c4_canal')c4Water();
  return r}}
function c4Water(){if(CUR!=='c4_canal')return;if(S.c4w===undefined)S.c4w=15;
  CH4.forEach((x,i)=>{const c=S.flags.free4?'b':S.c4w>>i&1?'~':'w';for(let y=1;y<M.h-1;y++)grid[y][x]=grid[y][x+1]=c});buildLayers()}

/* ---------- pictures: the wall of the dam, the wheels, the number plates, the planted bank, the great valve ---------- */
const C4PIC={};
function damPic(open){const k='d'+open;if(C4PIC[k])return C4PIC[k];const W=C4DAM.w*T,H=C4DAM.h*T+6;
  return C4PIC[k]=hiC(W,H,(c,w,h)=>{const O='#14161c',G=['#5c6068','#747a84','#8e949e','#a8aeb6','#c6cad0'];
    R(c,0,0,w,h-8,O);R(c,3,3,w-6,h-14,G[2]);
    for(let y=3;y<h-12;y++){const t=y/(h-12);R(c,3,y,w-6,1,t<.12?G[3]:t<.55?G[2]:t<.85?G[1]:G[0])}
    for(let y=34;y<h-14;y+=22){R(c,3,y,w-6,1,G[0]);R(c,3,y+1,w-6,1,G[3])}for(let y=12,j=0;y<h-14;y+=22,j++)for(let x=(j%2)*26+20;x<w-6;x+=52)R(c,x,y,1,22,G[0]);
    for(let i=0;i<70;i++){const x=6+Math.floor(h2(i,3,90)*(w-14)),y=30+Math.floor(h2(i,4,90)*(h-60)),l=8+Math.floor(h2(i,5,90)*30);R(c,x,y,1+i%2,Math.min(l,h-14-y),i%3?'rgba(60,64,60,.28)':'rgba(220,226,232,.22)')}   /* streaks */
    R(c,0,0,w,14,O);R(c,2,2,w-4,9,G[4]);R(c,2,9,w-4,2,G[1]);for(let x=8;x<w-4;x+=18){R(c,x,0,3,12,O);R(c,x+1,1,1,10,'#e8c040')}R(c,0,4,w,2,'#e8c040');                  /* the walkway and its rail */
    const n=5,gw=52,gap=(w-n*gw)/(n+1);
    for(let i=0;i<n;i++){const x=Math.round(gap+i*(gw+gap)),y=36;R(c,x-5,y-8,gw+10,h-y-8,O);R(c,x-3,y-6,gw+6,h-y-12,G[3]);R(c,x-3,y-6,3,h-y-12,G[4]);R(c,x+gw,y-6,3,h-y-12,G[0]);R(c,x,y,gw,h-y-14,'#1c2026');
      if(open){for(let q=0;q<gw;q++){const v=h2(q>>1,i,91);R(c,x+q,y+12,1,h-y-24,v<.3?'#4a8ad8':v<.65?'#78b4ec':'#c4e4fa')}R(c,x,y,gw,13,'#3a4048');R(c,x,y+11,gw,2,O);for(let q=0;q<gw+10;q+=5)ell(c,x-3+q,h-13+(q%3),6,5,q%2?'#e8f6ff':'#b8dcf4')}
      else{R(c,x+2,y+2,gw-4,h-y-20,'#9a4a30');for(let j=y+6;j<h-22;j+=12){R(c,x+2,j,gw-4,3,'#6e3020');R(c,x+2,j-1,gw-4,1,'#c87850')}for(const q of [10,gw-14])R(c,x+q,y+2,4,h-y-20,'#7a3824');ell(c,x+gw/2,y+22,9,9,O);ell(c,x+gw/2,y+22,7,7,'#e8b030');ell(c,x+gw/2,y+22,3,3,O);R(c,x+gw/2,h-20,2,6,'#78b4ec')}}
    R(c,0,h-10,w,3,O)})}
function wheelPic(a){const k='w'+a;if(C4PIC[k])return C4PIC[k];return C4PIC[k]=hiC(26,28,(c,w,h)=>{const O='#14161c';R(c,19,30,14,24,O);R(c,21,32,10,20,'#5c6470');R(c,21,32,3,20,'#8a94a2');R(c,12,50,28,6,O);R(c,14,51,24,3,'#6e7684');
    c.lineCap='round';const g=(lw,col)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.arc(26,22,16,0,7);c.stroke();for(let i=0;i<3;i++){const t=a*.5+i*Math.PI/3;c.beginPath();c.moveTo(26-Math.cos(t)*16,22-Math.sin(t)*16);c.lineTo(26+Math.cos(t)*16,22+Math.sin(t)*16);c.stroke()}};
    g(9,O);g(5,'#c83828');c.strokeStyle='#f07860';c.lineWidth=1.6;c.beginPath();c.arc(25,21,17,3.4,5);c.stroke();ell(c,26,22,6,6,O);ell(c,26,22,4,4,'#e8b838')})}
function platePic(n){const k='n'+n;if(C4PIC[k])return C4PIC[k];return C4PIC[k]=hiC(26,14,(c,w,h)=>{R(c,0,2,w,24,'#14161c');R(c,2,4,w-4,20,'#e8ecf0');R(c,2,4,w-4,3,'#ffffff');R(c,2,21,w-4,3,'#a8b0ba');for(let i=0;i<n;i++)R(c,26-n*5+i*10+2,8,6,12,'#1c58a8')})}
function plantPic(kind,st){const k='p'+kind+st;if(C4PIC[k])return C4PIC[k];const big=[0,.35,.55,.8,1][st];return C4PIC[k]=hiC(34,34,(c,w,h)=>{const cx=34,by=60;ell(c,cx,by,20,6,'#4a3020');ell(c,cx,by-1,17,4,'#6e4a30');if(!kind)return ell(c,cx,by-1,6,2,'#2e1c10');
    if(kind===1)for(let i=0;i<7;i++){const a=-Math.PI*(.12+i*.127),l=34*big,x=cx+Math.cos(a)*l,y=by-6+Math.sin(a)*l;c.strokeStyle='#7a3a30';c.lineWidth=2.5;c.beginPath();c.moveTo(cx,by-2);c.lineTo(x,y);c.stroke();ell(c,x,y,12*big+1,8*big+1,'#12301a');ell(c,x,y,12*big,8*big,i%2?'#3a8a3c':'#56a848');ell(c,x-3*big,y-2*big,6*big,3*big,'#8ed068')}
    else{const tr=kind===2?'#6a4030':'#5a4a38',lf=kind===2?['#1e5a34','#2f7c44','#58a85c']:['#1a4a3a','#2a6a4c','#6aa878'];R(c,cx-2,by-34*big,5,34*big,'#1c120c');R(c,cx-1,by-34*big,3,34*big,tr);
      for(let i=0;i<9;i++){const a=i*2.4,r=13*big*Math.sqrt(i/9+.1);ell(c,cx+Math.cos(a)*r,by-38*big+Math.sin(a)*r*.8,10*big+1,8*big+1,'#0e2416')}
      for(let i=0;i<9;i++){const a=i*2.4,r=13*big*Math.sqrt(i/9+.1);ell(c,cx+Math.cos(a)*r,by-38*big+Math.sin(a)*r*.8,10*big,8*big,lf[i%2]);ell(c,cx+Math.cos(a)*r-2,by-38*big+Math.sin(a)*r*.8-2,4*big,3*big,lf[2])}
      if(kind===2&&st>2)for(let i=0;i<12;i++)R(c,cx-18+Math.floor(h2(i,6,92)*36),by-50*big+Math.floor(h2(i,7,92)*24),3,3,'#5a2a78')}})}
function valvePic(open){const k='v'+open;if(C4PIC[k])return C4PIC[k];return C4PIC[k]=hiC(64,60,(c,w,h)=>{const O='#14161c',X=64,Y=56;R(c,50,60,28,56,O);R(c,53,60,22,54,'#5c6470');R(c,53,60,6,54,'#8a94a2');R(c,30,108,68,10,O);R(c,33,110,62,5,'#6e7684');
    const g=(lw,col)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.arc(X,Y,44,0,7);c.stroke();for(let i=0;i<4;i++){const t=(open?.4:0)+i*Math.PI/4;c.beginPath();c.moveTo(X-Math.cos(t)*44,Y-Math.sin(t)*44);c.lineTo(X+Math.cos(t)*44,Y+Math.sin(t)*44);c.stroke()}};
    g(16,O);g(10,open?'#3a9a58':'#e0a828');c.strokeStyle=open?'#90e0a0':'#fff0a0';c.lineWidth=3;c.beginPath();c.arc(X,Y,47,3.5,5.2);c.stroke();ell(c,X,Y,15,15,O);ell(c,X,Y,12,12,'#c83828');ell(c,X-3,Y-3,5,5,'#f07860')})}
/* the dry bed: cracked mud over the whole river, with the puddles that are left; stones and people stand on it */
function bedPic(){if(C4PIC.bed)return C4PIC.bed;const R0=MAPS.c4_lecho.rows,W=28*32,H=28*32,[hi,c]=mk(W,H),id=c.createImageData(W,H),d=id.data;
  const kind=(x,y)=>{const q=R0[y]&&R0[y][x];return q==='w'||q==='#'||q==='~'?1:0},bed=(px,py)=>{const x=px>>5,y=py>>5;return kind(x,y)};
  const CS=26,GW=Math.ceil(W/CS)+3,pt=[];for(let j=-1;j<GW;j++)for(let i=-1;i<GW;i++)pt.push([(i+.15+.7*h2(i+5,j+5,121))*CS,(j+.15+.7*h2(i+5,j+5,122))*CS,h2(i+5,j+5,123)]);
  const PUD=[];R0.forEach((r,y)=>[...r].forEach((q,x)=>{if(q==='~')PUD.push([x*32+16,y*32+16])}));
  const C=[[92,72,50],[120,96,68],[146,118,84],[168,140,102],[190,164,124]];
  for(let y=5*32;y<H;y++)for(let x=3*32;x<20*32;x++){
    const wx=x+(vnoise(x,y,34,124)-.5)*30,wy=y+(vnoise(x,y,34,125)-.5)*30,inn=bed(wx|0,wy|0);if(!inn)continue;
    let e=99;for(const [a,b] of [[7,0],[-7,0],[0,7],[0,-7]])if(!bed((wx+a)|0,(wy+b)|0)&&wy+b>5*32+2&&wy+b<27*32)e=0;
    const gi=Math.floor(x/CS),gj=Math.floor(y/CS);let d1=1e9,d2=1e9,tn=0;
    for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const P0=pt[(gj+b+1)*(GW+1)+gi+a+1];if(!P0)continue;const D=Math.hypot(x-P0[0],(y-P0[1])*1.15);if(D<d1){d2=d1;d1=D;tn=P0[2]}else if(D<d2)d2=D}
    let k=2+(tn-.5)*1.6+(vnoise(x,y,60,126)-.5)*2+(((x>>1)+(y>>1))&1?.22:-.22);const g=d2-d1;let col;
    if(g<2.2)col=[58,42,30];else if(g<4.4&&x*.5+y>0)k+=.9;
    if(!e)col=[104,82,56];
    if(!col){let pd=99;for(const q of PUD){const D=Math.hypot((x-q[0])/24,(y-q[1])/15)+(vnoise(x,y,9,127)-.5)*.35;if(D<pd)pd=D}
      if(pd<.72)col=pd<.5?[92,148,206]:[66,112,176];else if(pd<.86)col=[206,232,246];else if(pd<1.35)k-=1.5}
    if(!col)col=C[Math.max(0,Math.min(4,Math.round(k)))];
    const i=(y*W+x)*4;d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];d[i+3]=255}
  c.putImageData(id,0,0);const [lo,l]=mk(W/2,H/2);l.imageSmoothingEnabled=true;l.drawImage(hi,0,0,W/2,H/2);HDP.set(lo,hi);return C4PIC.bed=lo}
/* an empty channel: a concrete trough with a wet floor */
function troughPic(){if(C4PIC.tr)return C4PIC.tr;return C4PIC.tr=hiC(32,176,(c,w,h)=>{R(c,0,0,w,h,'#14161c');R(c,2,2,w-4,h-4,'#8a929c');R(c,8,8,w-16,h-16,'#2c323a');R(c,10,12,w-20,h-22,'#4a525c');
  for(let y=14;y<h-12;y+=20){R(c,10,y,w-20,1,'#363c46');R(c,10,y+1,w-20,1,'#5e6772')}for(let i=0;i<26;i++){const x=14+Math.floor(h2(i,1,128)*30),y=18+Math.floor(h2(i,2,128)*(h-44));ell(c,x,y,4+i%4,2,i%3?'#3c5670':'#5a86ae')}R(c,2,2,3,h-4,'#c0c6ce');R(c,2,2,w-4,3,'#c0c6ce')})}
/* the dam as the world map shows it */
function damMini(o){const k='m'+o;if(C4PIC[k])return C4PIC[k];return C4PIC[k]=hiC(116,30,(c,w,h)=>{R(c,0,6,w,h-8,'#14161c');for(let y=8;y<h-4;y++)R(c,2,y,w-4,1,['#c6cad0','#a8aeb6','#8e949e','#747a84'][Math.min(3,(y-8)>>4)]);R(c,0,2,w,3,'#e8c040');for(let x=4;x<w;x+=14)R(c,x,2,2,8,'#14161c');
  for(let i=0;i<7;i++){const x=12+i*32;R(c,x-2,20,20,h-24,'#14161c');R(c,x,22,16,h-26,o?'#78b4ec':'#9a4a30');if(o){for(let q=0;q<16;q+=3)R(c,x+q,24,1,h-28,'#d0eafc')}else for(let j=26;j<h-6;j+=6)R(c,x,j,16,1,'#6e3020')}})}
{const old=buildLayers;buildLayers=function(){old.apply(this,arguments);if(!M||!M.world||!PROPS)return;const [px,py]=WORLDPTS.ralko_dam,o=S.flags.free4?1:0;
  for(let i=PROPS.length-1;i>=0;i--){const x=Math.round((PROPS[i].dx||0)/T),y=Math.floor(PROPS[i].y);if(y===py&&x>=px-3&&x<=px+3&&grid[py][x]==='#')PROPS.splice(i,1)}
  PROPS.push({y:py+.9,cvs:damMini(o),dx:(px-3)*T-2,dy:py*T-16,wide:116})}}
const plantAt={'19,22':1,'20,19':2,'20,11':3};
{const old=buildLayers;buildLayers=function(){old.apply(this,arguments);if(!M||!PROPS||M.region!=='pewenche'||!CUR.startsWith('c4_'))return;const f=S.flags,o=f.free4?1:0;
  for(let i=PROPS.length-1;i>=0;i--)if(PROPS[i].board||CUR==='c4_lecho'&&PROPS[i].y<C4DAM.h&&PROPS[i].dx<(C4DAM.x+C4DAM.w)*T)PROPS.splice(i,1);
  if(CUR==='c4_lecho'){PROPS.push({y:C4DAM.h-.6,cvs:damPic(o),dx:C4DAM.x*T,dy:0,wide:340});if(!o)PROPS.push({y:-2,cvs:bedPic(),dx:0,dy:0,wide:460,tall:460});
    for(const k in plantAt){const [x,y]=k.split(',').map(Number),n=plantAt[k],on=f['c4_pl'+n],st=on?Math.max(1,Math.min(4,S.c4vis||1)):0;PROPS.push({y:y+.9,cvs:plantPic(on?n:0,st),dx:x*T-9,dy:y*T-17})}}
  if(CUR==='c4_canal'){for(const k in WHEEL){const [x,y]=k.split(',').map(Number);PROPS.push({y:y+.9,cvs:wheelPic((S.c4turn&&S.c4turn[k]||0)%2),dx:x*T-5,dy:y*T-12,sh:[x*T+8,y*T+15,9,2]})}
    CH4.forEach((x,i)=>{if(!o&&!(S.c4w>>i&1))PROPS.push({y:-2,cvs:troughPic(),dx:x*T,dy:T,tall:180})});
    CH4.forEach((x,i)=>{PROPS.push({y:.95,cvs:platePic(i+1),dx:x*T+3,dy:3});PROPS.push({y:M.h,cvs:platePic(i+1),dx:x*T+3,dy:(M.h-1)*T+1})})}
  if(CUR==='c4_valvula')PROPS.push({y:5.6,cvs:valvePic(o),dx:22*T,dy:4*T-28,sh:[24*T,6*T-6,26,4]})}}

/* ---------- 2 · listening: Ralko, Pewenko, the river's mouth ---------- */
const c4Heard=()=>['c4_fucha','c4_kuku','c4_mar'].filter(k=>S.flags[k]).length;
const c4Planted=()=>[1,2,3].filter(i=>S.flags['c4_pl'+i]).length;
const c4RestOK=()=>c4Planted()===3&&S.flags.c4_r1&&S.flags.c4_r2;
const C4WANT={l_ralko_lonko:()=>{const f=S.flags;return f.c3_done&&!f.c4_done&&(!f.c4_nana||(!f.c4_plan&&c4Heard()>=2)||(f.free4&&(!f.c4_rest||c4RestOK())))},
  c4_fucha:()=>S.flags.c4_nana&&!S.flags.c4_fucha,c4_kuku:()=>S.flags.c4_nana&&!S.flags.c4_kuku,
  c4_mar:()=>(S.flags.c4_nana&&!S.flags.c4_mar)||(S.flags.c4_rest&&!S.flags.c4_r2),l_pewenko_lonko:()=>S.flags.c4_rest&&!S.flags.c4_r1};
function c4Refresh(){persist();for(const e of ents)if(C4WANT[e.id])e.bub=C4WANT[e.id]()?['!']:null}
function c4People(){const f=S.flags;if(!f.c3_done)return;
  if(CUR==='l_ralko')c3add('c4_fucha',{look:'t_abuelo',talk:()=>c4Fucha()},8,13);
  if(CUR==='l_pewenko'){c3add('c4_kuku',{look:'t_abuela',fem:1,talk:()=>c4Kuku()},8,13);
    const lk=ents.find(e=>e.id==='l_pewenko_lonko');if(lk){const t0=lk.talk;lk.talk=()=>S.flags.c4_rest&&!S.flags.c4_r1?c4Roster1():t0.apply(lk)}}
  if(CUR==='sp_bocasur')c3add('c4_mar',{look:'fisher',talk:()=>c4Mar()},13,22);
  c4Refresh()}
ralkoTalk=function(){const f=S.flags;
  if(!f.c3_done)return say([L('Ñaña','Tüfa Ralko. Kuyfi tüfa mew Biobío lewfü kom amukefuy.','Esto es Ralko. Antes el río Biobío corría libre aquí.'),
    L('Ñaña','Fewla fütra kura trapelkey lewfü: represa pingey.','Ahora un gran muro amarra el río: le dicen represa.'),
    L('Ñaña','Petu trawülayiñ. Kiñe antü eymün mew dunguaiñ.','Todavía no hacemos nuestro trawün. Un día vamos a hablar con ustedes.')]);
  if(f.c4_done)return say([L('Ñaña','Allkütunge: lewfü dunguley.','Escucha: el río está hablando.')]);
  if(f.c4_rest)return c4RestOK()?c4Alliance():c4RestLeft();
  if(f.free4){f.c4_rest=1;return say(F4([
    L('Ñaña','Pun mew allkütufiñ lewfü. Ngüman, welu ayüwün mew.','De noche escuché el río. Lloré, pero de alegría.'),
    L('Ñaña','Welu lewfü inaltu petu angküley. Lawen ka mongetuay, kellufiliiñ.','Pero la orilla sigue seca. El lawen también va a revivir, si le ayudamos.'),
    L('Rayen','Iñche nganayan. Kimnien chew mongekey kake lawen.','Yo voy a sembrar. Sé dónde vive cada lawen.'),
    L('Ñaña','Ka trawün mew wirintukuyiñ chem antü ko nüay kiñeke lof. Tüfachi chillka yemün Pewenko mew ka Boca Sur mew.','Y en el trawün anotamos qué día toma agua cada lof. Lleven esta carta a Pewenko y a Boca Sur.'),
    L('','Küla lawen lewfü inaltu, ka epu chillka.','Siembren en los tres lugares de la orilla (al pie de la represa) y lleven la carta a Pewenko y a Boca Sur.')]),c4Refresh)}
  if(f.c4_plan)return say([L('Ñaña','Pu lof dulliyngün ñi dungu. Represa mew amumün, Ralko pikun püle.','Los lof ya decidieron. Vayan a la represa, al norte de Ralko.')]);
  if(!f.c4_nana){f.c4_nana=1;return say(F4([
    L('Ñaña','Mari mari, pu weche. Rayen, wiñotuymi!','Hola, jóvenes. ¡Rayen, volviste!'),
    L('Rayen','May, ñaña. Chem rupay lewfü mew?','Sí, ñaña. ¿Qué pasó en el río?'),
    L('Ñaña','Fütra kura trapelkey lewfü. Kiñe domo küpay, «Doña Sequía» pingey. «Ko iñche tañi», pi.','Un gran muro amarra el río. Vino una mujer, le dicen «Doña Sequía». «El agua es mía», dice.'),
    L('Ñaña','Lewfü angküy. Fewla Doña Sequía ko fendekey: tubo ka papel eluaeiñmew, pi.','El río se secó. Ahora Doña Sequía vende el agua: dice que nos va a dar tubos y un papel.'),
    L('Nawel','Wüne kom pu che allkütuaiñ.','Primero escucharemos a toda la gente.'),
    L('Kallfüray','Nawel, eymi feypimi?','Nawel, ¿tú dijiste eso?'),
    L('Ñaña','Tüfa mew fücha allkütumün; Pewenko mew, kiñe kuku; lewfü ñi afpun mew, Boca Sur, kiñe challwafe.','Escuchen al fücha, aquí; en Pewenko, a una kuku; y donde termina el río, en Boca Sur, a un pescador.')]),c4Refresh)}
  const n=c4Heard();
  if(n<2){const left=[f.c4_fucha?null:['fücha','el fücha, aquí en Ralko'],f.c4_kuku?null:['kuku, Pewenko mew','la kuku, en Pewenko'],f.c4_mar?null:['challwafe, Boca Sur mew','el pescador, en Boca Sur (San Pedro de la Paz)']].filter(x=>x);
    return say([L('Ñaña','Petu allkütulaymün kom pu che.','Todavía no han escuchado a toda la gente.'),L('','Petu: '+left.map(x=>x[0]).join(', ')+'.','Falta escuchar a: '+left.map(x=>x[1]).join('; ')+'.')])}
  if(n<3)return say([L('Ñaña','Kiñe che petu dungulay. Fewla trawüaiñ, kam petu üngümaiñ?','Una persona todavía no ha hablado. ¿Nos reunimos ahora, o esperamos?')],
    ()=>choose({m:'Fewla trawüaiñ?',es:'¿Hacemos el trawün ahora? (lo que no escucharon no lo podrán proponer)'},[{m:'Petu üngümaiñ.',g:gl('Esperamos: falta escuchar a alguien'),v:0},{m:'Fewla trawüaiñ.',g:gl('Lo hacemos ahora'),v:1}],v=>{if(v)c4Trawun()},true,true));
  c4Trawun()};
function c4Fucha(){const f=S.flags;
  if(f.c4_done||f.free4)return say([L('Fücha','Lewfü ñi rüpü kimtuy. Ngoymalafuy.','El río reconoció su camino. No lo había olvidado.')]);
  if(!f.c4_nana)return say([L('Fücha','Mari mari. Ñaña eymün mew küpa dunguy.','Hola. La ñaña quiere hablar con ustedes.')]);
  if(f.c4_plan)return say([L('Fücha','Ñochi nülafimün. Lewfü newen niey.','Ábranlo despacio. El río tiene fuerza.')]);
  f.c4_fucha=1;
  say(F4([L('Fücha','Iñche kuyfi lewfü inaltu mülefun. Represa küpay, ka ko püray.','Antes yo vivía a la orilla del río. Llegó la represa, y el agua subió.'),
    L('Fücha','Tañi ruka fewla ko mew müley. Wingkul mew amutuiñ, tüfa mew fentren pire nagkey.','Mi casa ahora está bajo el agua. Nos tuvimos que ir al cerro; aquí cae mucha nieve.'),
    L('Rayen','Iñche pichi zomo ngefun. Rume ngümaymün.','Yo era niña. Ustedes lloraron mucho.'),
    L('Fücha','Feley. Welu allkütumün: ko matu tripale, lewfü inaltu pu ruka yeay.','Así fue. Pero escuchen: si el agua sale de golpe, se va a llevar las casas de la orilla.'),
    L('Fücha','Lewfü ñi rüpü kimnien. Ñochi nülangeay.','Yo conozco el camino del río. Hay que abrirlo despacio.')]),c4Refresh)}
function c4Kuku(){const f=S.flags;
  if(f.free4)return say([L('Kuku','Fewla lewfü mew ko yemeken, ka challwa pekefiñ!','¡Ahora voy al río a buscar agua, y veo peces!')]);
  if(!f.c4_nana)return say([L('Kuku','Mari mari. Ngülliw müley, welu ko ngelay.','Hola. Hay piñones, pero no hay agua.')]);
  if(f.c4_plan)return say([L('Kuku',f.c4_plan==='b'?'Tubo mew ko küpaley. Papel firmalaiñ!':'Üngümkülen. Pichikeche ka üngümküley.',f.c4_plan==='b'?'Ya viene agua por los tubos. ¡No firmamos ningún papel!':'Estoy esperando. Los niños también esperan.')]);
  f.c4_kuku=1;
  say(F4([L('Kuku','Ngülliw müley, welu ko ngelay. Kom antü ka mapu mew ko yemeken.','Hay piñones, pero no hay agua. Todos los días voy lejos a buscar agua.'),
    L('Kuku','Walüng mew pichikeche ko duamniey. Üngümlayayngün.','En verano los niños necesitan agua. No pueden esperar.'),
    L('Kuku','Doña Sequía tubo eluaeiñmew, pi. Welu papel firmaliiñ, kom küyen kulliafiyiñ.','Doña Sequía dice que nos va a dar tubos. Pero si firmamos el papel, vamos a pagarle todos los meses.'),
    L('Rayen','Lawen ka ko duamkey. Lewfü inaltu pangke mülefuy; fewla kura müten.','El lawen también necesita agua. A la orilla del río había nalca; ahora solo hay piedras.')]),c4Refresh)}
function c4Mar(){const f=S.flags;
  if(f.c4_rest&&!f.c4_r2){f.c4_r2=1;S.items.charki+=3;return say(F4([
    L('Challwafe','Challwa wiñotuy! Lewfü ka lafken ka trawütuyngu.','¡Volvieron los peces! El río y el mar se juntaron otra vez.'),
    L('Rayen','Tüfachi chillka mew wirintukuley chem antü ko nüay kiñeke lof.','En esta carta está anotado qué día toma agua cada lof.'),
    L('Challwafe','Iñchiñ inangechi nüaiñ: tüfa mew lewfü afkey. Feley.','Nosotros tomaremos al final: aquí termina el río. Está bien.'),
    Object.assign(L('','Küla charki!','Les regala tres charki.'),{fx:()=>sfx('pick')})]),c4Refresh)}
  if(f.free4)return say([L('Challwafe','Chadi ko lafken mew amutuy. Lewfü ko ka kochüngetuy!','El agua salada volvió al mar. ¡El agua del río es dulce otra vez!')]);
  if(!f.c4_nana)return say([L('Challwafe','Lewfü pichi ko müten küpalkey. Chem rupay wenu püle?','El río trae muy poca agua. ¿Qué pasó allá arriba?')]);
  if(f.c4_plan)return say([L('Challwafe',f.c4_plan==='a'?'Iñchiñ ka amuaiñ represa mew. Papel yeniefiyiñ.':'Lewfü üngümniefiñ.',f.c4_plan==='a'?'Nosotros también iremos a la represa, con el papel.':'Estoy esperando al río.')]);
  f.c4_mar=1;
  say(F4([L('Challwafe','Tüfa mew Biobío lafken mew konkefuy. Fewla lafken lewfü mew konkey.','Aquí el Biobío entraba al mar. Ahora es el mar el que entra al río.'),
    L('Challwafe','Challwa amuy. Tañi wampu kura mew anüley.','Los peces se fueron. Mi bote está sentado sobre las piedras.'),
    L('Challwafe','Papel nieiñ: «ko tamün», pi. Welu lewfü mew ko ngelay!','Tenemos un papel que dice «el agua es de ustedes». ¡Pero en el río no hay agua!'),
    L('Kallfüray','Papel mew müley ko. Lewfü mew ngelay.','En el papel hay agua. En el río no hay.'),
    L('Challwafe','Tüfachi papel yemün. Kom lof niey kiñe.','Lleven este papel. Cada lof tiene uno.')]),c4Refresh)}

/* ---------- 3 · the trawün: the community decides ---------- */
function c4Trawun(){const f=S.flags;
  const opts=[{m:'Lewfü amutupe fewla! Kom pu lof papel niey.',g:gl('¡Que el río corra ahora! Todos los lof tienen su papel.'),v:'a',dis:!f.c4_mar},
    {m:'Tüfachi walüng tubo llowaiñ, welu chem papel no rume firmalayaiñ.',g:gl('Este verano recibiremos los tubos, pero no firmaremos ningún papel.'),v:'b',dis:!f.c4_kuku},
    {m:'Represa ñochi nülaiñ. Fücha lewfü ñi rüpü kimniey.',g:gl('Abramos la represa despacio. El fücha conoce el camino del río.'),v:'c',dis:!f.c4_fucha}];
  say([L('','Pewenmapu ñi pu lof trawüyngün.','Se reúnen los lof de Pewenmapu.'),L('Ñaña','Chem pieymün, pu weche? Dungumün. Pu lof dulliay.','¿Qué dicen ustedes, jóvenes? Hablen. Los lof van a decidir.')],
    ()=>choose({m:'Chem piaiñ?',es:'¿Qué propondremos? (solo pueden proponer lo que escucharon)'},opts,v=>{if(!v)return;f.c4_plan=v;
      const R1={a:[L('Lonko Pewenko','Feley. Kom pu lof papel yeaiñ represa mew.','Así es. Todos los lof llevaremos los papeles a la represa.'),
          L('Fücha','Welu ñochi, pu weche. Lewfü inaltu che müley.','Pero despacio, jóvenes. En la orilla del río vive gente.'),
          L('Ñaña','Femaiñ. Nülngeay, welu ñochi.','Así lo haremos. Se abrirá, pero despacio.'),
          Object.assign(L('','Doña Sequía ñi kiñe papel ñamüy!','¡Doña Sequía perdió uno de sus papeles! (empieza la pelea con uno menos)'),{fx:()=>sfx('lvl')})],
        b:[L('Kuku','Kümey. Wüne pichikeche pütokoay.','Bien. Primero van a beber los niños.'),
          L('Fücha','Ka lewfü? Tubo lewfü ngelay.','¿Y el río? Un tubo no es un río.'),
          L('Ñaña','Tubo tüfachi walüng müten. Lewfü ka wiñotuay: represa mew amuaymün.','Los tubos, solo este verano. El río también va a volver: ustedes irán a la represa.'),
          Object.assign(L('','Guardia tubo yeniey. Represa mew pichin che müley.','Los guardias andan repartiendo tubos: en la represa queda poca gente. (menos enemigos)'),{fx:()=>sfx('lvl')})],
        c:[L('Fücha','Iñche kimeluwayiñ. Kiñe witrunko, ka kiñe, ka kiñe. Kom no.','Yo les voy a enseñar. Un canal, después otro, después otro. No todos a la vez.'),
          L('Kuku','Üngümaiñ pichin. Lewfü küme wiñotuay.','Esperaremos un poco. El río volverá bien.'),
          L('Ñaña','Femngechi kiñe ruka no rume ñamlayay.','Así no se perderá ninguna casa.'),
          Object.assign(L('Kuku','Tüfa küla lawen yemün.','Lleven estos tres lawen. (y la gran ola de Doña Sequía no les hará daño)'),{fx:()=>{S.items.lawen+=3;sfx('pick')}})]}[v];
      say(R1.concat(F4([L('Rayen','Lewfü mew kimün lawen: kom mongen trawüley. Amuaiñ.','En el río aprendí el lawen: toda la vida está unida. Vamos.')]),
        [L('','Represa mew amumün, Ralko pikun püle.','Vayan a la represa, al norte de Ralko.')]),c4Refresh)},true))}

/* ---------- 4 · the canal: five wheels, four channels ---------- */
const NUM4=['kiñe','epu','küla','meli'];
function wheelTouch(k){const m=WHEEL[k];if(m===undefined)return false;
  if(S.flags.free4)return say([L('','Lewfü amuley. Rueda nengümngekelay.','El río corre. La rueda ya no se toca.')]),true;
  const ch=[0,1,2,3].filter(i=>m>>i&1).map(i=>NUM4[i]),txt=ch.length>1?ch.slice(0,-1).join(', ')+' ka '+ch[ch.length-1]:ch[0];
  const go=()=>choose({m:'Tüfachi rueda: witrunko '+txt+'.',es:'Mueve esos canales: el que lleva agua se vacía y el vacío se llena. ¿La giran?'},[{m:'May, nengümafiyiñ.',g:gl('Sí, la giramos'),v:1},{m:'Petu no.',g:gl('Todavía no'),v:0}],v=>{if(!v)return;
    S.c4w=(S.c4w===undefined?15:S.c4w)^m;S.c4turn=S.c4turn||{};S.c4turn[k]=(S.c4turn[k]||0)+1;sfx('door');c4Water();persist();
    const dry=[0,1,2,3].filter(i=>!(S.c4w>>i&1)).map(i=>NUM4[i]);
    if(!S.c4w&&!S.flags.c4_pz){S.flags.c4_pz=1;sfx('lvl')}
    say([L('',dry.length?'Angküley: '+dry.join(', ')+'.':'Kom witrunko apoley.',dry.length?'Canales sin agua. Por ahí se puede pasar.':'Todos los canales están llenos.')])},true,true);
  if(!S.flags.c4_hint){S.flags.c4_hint=1;persist();return say(F4([L('Küyen','Cada rueda mueve varios canales a la vez. Miren los números: kiñe, epu, küla, meli.','(en castellano y mapudungun)'),
    L('Rayen','Ko mülele, rupalayaiñ. Angküle, rupayaiñ.','Si hay agua, no pasaremos. Si está seco, pasamos.')]),go),true}
  go();return true}
/* ---------- planting: Rayen knows where each plant lives ---------- */
const PLANT={1:{q:L('','Ko inafül; mapu narfüley.','Junto al agua; la tierra está mojada.'),ok:'pangke'},2:{q:L('','Antü müley; mapu angküley.','Da el sol; la tierra está seca.'),ok:'külon'},3:{q:L('','Llaufeñ müley, fütrake aliwen inafül.','Hay sombra, junto a los árboles grandes.'),ok:'triwe'}};
const PLES={pangke:'nalca: hojas enormes; vive con los pies en el agua',['külon']:'maqui: crece rápido, a pleno sol',triwe:'laurel: le gusta la sombra del bosque'};
function plantTouch(k){const n=plantAt[k];if(!n)return false;const f=S.flags,p=PLANT[n];
  if(f['c4_pl'+n]){const s=Math.min(4,S.c4vis||1);return say([L('',s<3?'Pichi '+p.ok+' choyüy.':'Fütra '+p.ok+' ngetuy.',(s<3?'Brotó: ':'Ya creció: ')+PLES[p.ok].split(':')[0]+'.')]),true}
  if(!f.c4_rest)return say(F4([L('Rayen',f.free4?'Tüfa mew nganaiñ. Wüne ñaña mew dunguaiñ.':'Tüfa mew kuyfi lawen mülefuy.',f.free4?'Aquí sembraremos. Primero hablemos con la ñaña.':'Aquí antes había lawen.')]).concat(inRoster('rayen')?[]:[L('','Angkün mapu.','Tierra seca.')])),true;
  say([p.q],()=>choose({m:'Chem lawen nganaiñ tüfa mew?',es:'¿Qué plantaremos aquí?'},['pangke','külon','triwe'].map(x=>({m:x,g:gl(PLES[x]),v:x})),v=>{if(!v)return;
    if(v!==p.ok){sfx('bad');return say([L(inRoster('rayen')?'Rayen':'','Tüfa mew mongelayay. Ka lelifiyiñ mapu.','Aquí no va a vivir. Miremos otra vez la tierra.')])}
    f['c4_pl'+n]=1;S.c4vis=Math.max(1,S.c4vis||0);sfx('lvl');persist();buildLayers();const left=3-c4Planted();
    say([L('',v+' nganngey.','Plantaron: '+PLES[v].split(':')[0]+'.')].concat(left?[]:F4([L('Rayen','Ñochi choyüay. Wiñotuaiñ ka lelituafiyiñ.','Va a brotar despacio. Volveremos para verlo.')])),c4Refresh)},true,true));return true}
{const old=interact;interact=function(){const [dx,dy]=DV[P.dir],k=(P.x+dx)+','+(P.y+dy);
  if(CUR==='c4_canal'&&wheelTouch(k))return;if(CUR==='c4_lecho'&&plantTouch(k))return;return old.apply(this,arguments)}}
{const old=openChest2;openChest2=function(x,y,what){
  const T4={c4_c1:()=>{S.items.lawen+=2;S.items.ngulliw+=3;return L('','Epu lawen ka küla ngülliw!','Dos lawen y tres piñones.')},
    c4_c2:()=>{S.gold+=90;return L('','Aylla mari ngülliw!','Noventa ngülliw.')},
    c4_c3:()=>{S.items.mudai+=3;return L('','Küla mudai!','Tres mudai.')},
    c4_c4:()=>{S.items.merken+=4;S.items.kofke+=2;return L('','Meli merkeñ ka epu kofke!','Cuatro merkeñ y dos kofke.')},
    c4_c5:()=>{S.gold+=80;S.items.charki+=2;return L('','Pura mari ngülliw ka epu charki!','Ochenta ngülliw y dos charki.')},
    c4_c6:()=>{S.items.lawen+=3;S.items.mudai+=2;return L('','Küla lawen ka epu mudai!','Tres lawen y dos mudai.')}};
  if(T4[what]){sfx('lvl');return say([T4[what]()])}return old(x,y,what)}}

/* ---------- 5 · Doña Sequía ---------- */
BOSSARG.sequia=[
  {m:'Ko iñche tañi! Papel mew wirintukuley!',es:'¡El agua es mía! ¡Está escrita en el papel!',o:[
    {m:'Papel pütokongekelay. Lewfü kom che ka kom kulliñ mongelkey.',es:'El papel no se bebe. El río da vida a toda la gente y a todos los animales.',ok:1},
    {m:'Iñche ka papel nien.',es:'Yo también tengo un papel.',re:'Tami papel pichi! Tañi papel fütra! Jijiji!',reEs:'¡Tu papel es chico! ¡El mío es grande! ¡Jijiji!'},
    {m:'Tunten kulliaiñ?',es:'¿Cuánto pagaremos?',re:'Femngechi! Küme che eymi! Jijiji!',reEs:'¡Así me gusta! ¡Eres buena gente! ¡Jijiji!'}]},
  {m:'Tubo eluwayiñ! Tubo lewfü reke, welu doy elegante!',es:'¡Les daré tubos! ¡Un tubo es como un río, pero más elegante!',o:[
    {m:'Tubo mew challwa ngelay, lawen ka ngelay. Lewfü duamiñ.',es:'En el tubo no hay peces ni lawen. Necesitamos el río.',ok:1},
    {m:'Tubo rume azngey.',es:'El tubo es muy bonito.',re:'May! Kelü tubo ka nien, kallfü tubo ka!',reEs:'¡Sí! ¡También tengo tubos rojos, y tubos azules!'},
    {m:'Epu tubo küpa nien.',es:'Quiero tener dos tubos.',re:'Epu? Mari! Pataka tubo! Jijiji!',reEs:'¿Dos? ¡Diez! ¡Cien tubos! ¡Jijiji!'}]},
  {m:'Lewfü trapelnofili, kom ko lafken mew amuay! Ñamay!',es:'¡Si no amarro el río, toda el agua se irá al mar! ¡Se perderá!',o:[
    {m:'Ñamkelay. Lafken mew amukey, mawün ngetukey, ka wiñotukey.',es:'No se pierde. Va al mar, se vuelve lluvia y regresa.',ok:1},
    {m:'Feley, lafken fentren ko niey.',es:'Es verdad, el mar tiene mucha agua.',re:'Feyürke! Lafken ka ngillayan!',reEs:'¡Mira tú! ¡También voy a comprar el mar!'},
    {m:'Iñche weyelkelan.',es:'Yo no sé nadar.',re:'Iñche ka weyelkelan! Feymew bota nien!',reEs:'¡Yo tampoco sé nadar! ¡Por eso tengo botas!'}]}];
Object.assign(SBA,{sequia(e,T,ls){
  if(B.turn%3===1&&liveN()<3){const ne=mkEnemy(B.turn%2?'dron':'tubo');B.en.push(ne);relabel();ls.push(L(e.label,'Küpange! Kulliael yelelfinge!','¡Ven! ¡Llévales la cuenta! (aparece '+ne.label+')'));return true}
  if(B.turn%4===2){if(S.flags.c4_plan==='c'){ls.push(L('','Fütra ko tripay... welu ñochi rupay.','Suelta una gran ola... pero el canal está abierto como enseñó el fücha, y el agua pasa despacio. (sin daño)'));return true}
    return sbAll(e,T,.85,'Fütra ko tripay manguera mew!','¡De la manguera sale una ola que cae sobre todos!',ls)}
  if(B.turn%5===3&&e.shield<3&&e.seals){e.shield++;e.seals.push('p');ls.push(L(e.label,'Ka kiñe papel ngillan! Jijiji!','¡Compré otro papel! ¡Jijiji! (+1 papel)'));return true}
  if(B.turn%5===4){const n=Math.min(2,S.sp||0);S.sp-=n;return sbHeal(e,8+n*5,e.label+' kom ko pütokoy!','¡Se bebe toda el agua'+(n?' y les quita '+n+' de newen':'')+'! (recupera '+(8+n*5)+')',ls,'#60c0ff')}
  if(Math.random()<.2){ls.push(L(e.label,'Wüywün... Chew müley tañi vaso?','Tengo sed... ¿Dónde está mi vaso? (lo tiene en la mano; pierde el turno)'));return true}}});
{const old=startBattle;startBattle=function(p,o){const r=old.apply(this,arguments);if(S.flags.c4_plan==='a')for(const e of B.en)if(e.t==='sequia'&&e.shield>2){e.shield=2;if(e.seals)e.seals.pop()}return r}}
{const old=battleArea;battleArea=function(){if(CUR==='c4_lecho')return S.flags.free4?'forest':'lecho';if(CUR==='c4_canal'||CUR==='c4_valvula')return 'represa';return old()}}
/* her ending: she who kept the water becomes a spring that nobody owns */
{const old=bossStage;bossStage=function(cb){const fb=B.en.find(e=>ET[e.t].spring&&e.dead&&!e.taken);if(!fb)return old.apply(this,arguments);
  const mins=B.en.filter(e=>e!==fb&&!e.dead);for(const e of mins){e.taken=1;e.dead=false;e.hp=0;e.sink=1}fb.taken=1;fb.dead=false;fb.hp=0;
  const hold=ms=>{const a=active;if(!a)return;const f=a.a.bind(a),g=a.b.bind(a);a.a=()=>{};a.b=()=>{};setTimeout(()=>{a.a=f;a.b=g},ms)};
  const ls=[Object.assign(L('',fb.label+' ñi bota mew ko tripay.','De las botas de Doña Sequía empieza a salir agua.'),{fx:()=>{fb.spring=1;B.shake=8;sfx('cast');hold(2200)}}),
    Object.assign(L('','Ñi trawa lif ngetuy, ko reke.','Su piel se vuelve transparente, como el agua.'),{fx:()=>{sfx('heal');hold(2200)}}),
    Object.assign(L('','Mapu mew kiñe wüfko tripay. Pangke choyüy ñi inafül.','De la tierra nace un manantial. A su alrededor brotan nalcas.'),{fx:()=>{B.flash=10;sfx('lvl');hold(2600)}}),
    L('','Ñuke Mapu '+fb.label+' nüfi: fewla wüfko ngey. Kom che pütokoay, iney no rume kullilayay.','Ñuke Mapu toma a Doña Sequía: ahora es un manantial. Toda la gente va a beber, y nadie va a pagar.')];
  if(typeof atbModal==='function'&&B.atb)atbModal();
  say(ls,()=>{for(const e of mins){e.dead=true;e.fadeT=1}fb.dead=true;fb.fadeT=1;victory()})}}
function drawSpring(c,e,cvs,cx,base,y){const st=e.spring++,w=cvs.width,h=cvs.height,wet=Math.min(1,st/90),fall=st<90?0:Math.min(1,(st-90)/90),up=st<170?0:Math.min(1,(st-170)/110);
  const pr=Math.min(1,st/140);ell(c,cx,base+2,14+44*pr,3+7*pr,'#2a4a34');ell(c,cx,base+1,12+42*pr,2+6*pr,'#2f78c8');ell(c,cx-4,base,8+34*pr,1+4*pr,'#64acf0');
  for(let i=0;i<3;i++){const q=((st+i*22)%66)/66;c.strokeStyle='rgba(224,244,255,'+(.7*(1-q)).toFixed(2)+')';c.lineWidth=1;c.beginPath();c.ellipse(cx,base+1,(12+40*pr)*q+2,(2+6*pr)*q+1,0,0,7);c.stroke()}
  if(fall<1){const [tc,tg]=mk(w,h);tg.drawImage(cvs,0,0);tg.globalCompositeOperation='source-atop';const wh=Math.round(h*wet);tg.fillStyle='rgba(84,168,240,.78)';tg.fillRect(0,h-wh,w,wh);
    for(let i=0;i<wh;i+=5){tg.fillStyle='rgba(230,246,255,.55)';tg.fillRect(((i*11+st)%Math.max(1,w)),h-wh+i,5,1)}
    const dh=Math.round(h*(1-fall));if(dh>0){c.globalAlpha=1-fall*.4;c.drawImage(tc,cx-Math.floor(w/2)-fall*8,base-dh+2,w+fall*16,dh);c.globalAlpha=1}}
  if(fall>.3)for(let i=0;i<26;i++){const q=((st*1.4+i*17)%60)/60,a=(i/26-.5)*1.5,sp=26*fall;R(c,Math.round(cx+a*sp*q*1.6),Math.round(base-2-Math.sin(q*Math.PI)*sp*(1-Math.abs(a)*.5)),i%3?1:2,2,i%2?'#bfe4ff':'#78bcf4')}
  if(up>0){for(let i=0;i<7;i++){const s=i<4?-1:1,x=cx+s*(38+(i%4)*9),l=(12+(i%3)*4)*up;R(c,x,base-l,1,l+2,'#5a3a2c');ell(c,x,base-l,8*up+1,4*up+1,'#12301a');ell(c,x,base-l,8*up,4*up,i%2?'#3a8a3c':'#58aa48');ell(c,x-2,base-l-1,4*up,1.5*up,'#94d470')}
    const t=Math.min(1,up*1.3),sp=enemyCanvas('pudu',40,t<1?Math.floor(frame/8)%2:0),ax=Math.round(-50+(cx-88+50)*t);ell(c,ax+sp.width/2,base+4,sp.width/2.6,3,'rgba(0,0,0,.3)');c.drawImage(sp,ax,base-sp.height+4)}}
function postBoss4(){const f=S.flags;
  f.free4=1;f['gate:c4_lecho']=1;healAll();persist();
  say(F4([L('','Represa ñi wülngiñ ñochi nülay. Lewfü amutuy!','Las compuertas de la represa se abren despacio. ¡El río vuelve a correr!'),
    L('Küyen','La dejé abierta al ritmo del río. Y la clave ahora pu lof niey, no la empresa.','(en castellano y mapudungun) «La tienen los lof.»'),
    L('Rayen','Allkütumün! Lewfü... Rume kuyfi allkülafun.','¡Escuchen! El río... Hacía mucho que no lo oía.'),
    L('Nawel','Kewalayiñ, ka lewfü wiñotuy.','No peleamos, y el río volvió.'),
    L('Rayen','Ralko mew amuaiñ. Petu müley küdaw lewfü inaltu.','Vamos a Ralko. Todavía hay trabajo en la orilla del río.'),
    Object.assign(L('','Pewenmapu ka mongetuy.','Pewenmapu vuelve a vivir.'),{fx:()=>sfx('lvl')})]),()=>{const a=MAPS.l_ralko.arrive;loadMap('l_ralko',a[0],a[1])})}

/* ---------- 6 · restoration: the bank, the water roster, the alliance ---------- */
function c4RestLeft(){const f=S.flags,n=3-c4Planted(),l=[n?'sembrar en la orilla, al pie de la represa ('+numP(n)+')':0,f.c4_r1?0:'llevar la carta al lonko de Pewenko',f.c4_r2?0:'llevar la carta al pescador de Boca Sur'].filter(x=>x);
  say([L('Ñaña','Petu müley küdaw, pu weche.','Todavía hay trabajo, jóvenes.'),L('',[n?'lewfü inaltu: '+numW(n)+' lawen':0,f.c4_r1?0:'Pewenko',f.c4_r2?0:'Boca Sur'].filter(x=>x).join(', ')+'.','Falta: '+l.join('; ')+'.')])}
function c4Roster1(){S.flags.c4_r1=1;S.items.ngulliw+=3;
  say(F4([L('Rayen','Mari mari, lonko. Tüfachi chillka Ralko mew küpaley.','Hola, lonko. Esta carta viene de Ralko.'),
    L('Lonko','Regle antü, regle lof. Kümey: kom che ko nieay.','Siete días, siete lof. Está bien: toda la gente va a tener agua.'),
    L('Lonko','Doña Sequía ñi tubo mew achawall ñi ruka dewmayiñ!','¡Con los tubos de Doña Sequía hicimos una casa para las gallinas!'),
    Object.assign(L('','Küla ngülliw!','Les regala tres piñones.'),{fx:()=>sfx('pick')})]),c4Refresh)}
function c4Alliance(){S.flags.c4_done=1;S.gear.metawe=1;S.gold+=120;healAll();
  say(F4([L('Ñaña','Rayen, lawentuchefe ngetuymi rüf.','Rayen, ahora eres lawentuchefe de verdad.'),
    L('Rayen','Lewfü ka eymün kimelenew, ñaña.','El río y ustedes me enseñaron, ñaña.'),
    L('Ñaña','Pewenche ngoymakelay. Kiñe antü duamle, küpayaiñ.','El pewenche no olvida. Si un día hace falta, iremos.'),
    Object.assign(L('','Kiñe metawe ka pataka epu mari ngülliw!','Un metawe, jarro de greda: +8 de vida a todos después de cada encuentro. Y ciento veinte ngülliw.'),{fx:()=>sfx('lvl')}),
    L('Ñaña','Willi püle, Ainil mew, ka lewfü kutranküley. Kurü ko yeniey, pi.','Al sur, en Valdivia, otro río está enfermo. Dicen que lleva agua negra.'),
    L('Ñanku','Tañi mapu tati. Radio mew ka allkün.','Esa es mi tierra. También lo oí en la radio.'),
    L('Kallfüray','Willi püle amuaiñ.','Iremos hacia el sur.'),
    L('','(Willimapu ñi nütram · deumangeay)','(Capítulo 5, Willimapu: en construcción.)')]),c4Refresh)}

/* ---------- the main road in the quest log ---------- */
function mainStep4(q){const f=S.flags;
  if(!f.c4_nana)return q('Ralko lof mew amumün: ñaña mew dungumün.','Capítulo 4: vayan al lof Ralko, en el Alto Biobío, y hablen con la ñaña.');
  if(!f.c4_plan){const l=[f.c4_fucha?0:'al fücha (Ralko)',f.c4_kuku?0:'a la kuku (Pewenko)',f.c4_mar?0:'al pescador (Boca Sur, en San Pedro de la Paz)'].filter(x=>x);
    return l.length?q('Lewfü ñi pu che allkütumün. Feymew trawün müleay.','Capítulo 4: escuchen '+l.join(', ')+'. Después, el trawün con la ñaña de Ralko.'):q('Ralko mew trawün müley.','Capítulo 4: hablen con la ñaña de Ralko para el trawün.')}
  if(!f.c4_kamion)return q('Represa mew amumün: angkün lewfü rüpü ngey.','Capítulo 4: la represa está al norte de Ralko. La reja está cerrada; el lecho seco del río sirve de camino.');
  if(!f.free4)return q('Witrunko rupamün, Doña Sequía kintufimün.','Capítulo 4: crucen los cuatro canales con las ruedas y busquen a Doña Sequía en la sala de la válvula.');
  if(!f.c4_rest)return q('Ralko mew ñaña dunguaeymünmew.','Capítulo 4: hablen con la ñaña en Ralko.');
  if(!f.c4_done){const n=3-c4Planted(),l=[n?'siembren en la orilla, al pie de la represa ('+numP(n)+')':0,f.c4_r1?0:'lleven la carta al lonko de Pewenko',f.c4_r2?0:'lleven la carta al pescador de Boca Sur'].filter(x=>x);
    return l.length?q('Lewfü inaltu nganmün, ka chillka yemün.','Capítulo 4: '+l.join('; ')+'.'):q('Ralko mew wiñomün.','Capítulo 4: vuelvan donde la ñaña de Ralko.')}
  return q('Willimapu ñi nütram deumangeay.','Capítulo 5, Willimapu: en construcción. Mientras tanto, hay muchos encargos y lugares por conocer.')}
