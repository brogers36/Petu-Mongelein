/* ============================================================
   CHAPTER 6 · PUELMAPU: BEYOND THE ANDES (Dec 2026; story bible, "6 · Puelmapu")
   Wenuray's chapter: she joins, and her family lives on both sides of the mountains.  Dr. Mercurio's gold mine poisons the water.
   The party finds three relatives (her weku, her palu, her chuchu), greets each by the right kin word at a trawün of lofs from both sides,
   and there the lofs decide.  In the mine they set the switches of a cart track to plug the poisoned stream with clay.
   Behind the laboratory is the way down to El Corazón (Chapter 7).
   Flags, in order: c5_done opens it, c6_wenu, c6_weku / c6_palu / c6_chuchu (heard), c6_plan = 'a' the roads are cut, 'b' the water is shown in
   the city, 'c' the grandmother's path; c6_kamion, c6_rag (the stream is plugged), free6, c6_rest, c6_lana / c6_tinte / c6_ngumin, c6_done.
   S.c6sw = the four switches; S.c6vis = visits to the steppe since the weaving.
   Every line of Mapudungun is a draft for review (docs/review_all.xlsx, tab 21).
   ============================================================ */
Object.assign(ET,{
  mercurio:{name:'Dr. Mercurio',hp:780,atk:31,xp:260,gold:[220,220],boss:1,bs:92,human:1,shield:3,bloom:1},
  azogue:{name:'azogue',hp:56,atk:11,xp:18,gold:[8,13],bs:46,dirt:1}});
Object.assign(GEAR,{lama:{m:'lama',es:'el tejido de la familia de Wenuray: +6 de vida y defensa +1 para todos',p:0,nobuy:1}});
{const old=mStats;mStats=function(id){const s=old(id);if(S.gear.lama){s.max+=6;s.def+=1}return s}}
{const old=startBattle;startBattle=function(p,o){const r=old.apply(this,arguments);if(S.flags.c6_plan==='b')for(const e of B.en)if(e.t==='mercurio'&&e.shield>2){e.shield=2;if(e.seals)e.seals.pop()}return r}}

/* ---------- the maps ---------- */
const LEVER={'11,6':0,'20,6':1,'7,12':2,'20,12':3},CARTBTN='3,6',C6DOOR='28,6',C6PASS='7,2';
function c6Steppe(){const W=42,H=20,g=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>y===0||y===H-1||x===0?'T':x>38?'#':',')),el=(cx,cy,rx,ry,ch)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1)g[y][x]=ch};
  for(let y=1;y<H-1;y++){const a=22+Math.round(3*Math.sin(y/3.4));for(let k=0;k<3;k++)g[y][a+k]='~'}el(33,15,4,2.4,'~');for(let x=24;x<31;x++)g[15][x]='~';
  for(let x=0;x<39;x++)g[9][x]=g[9][x]==='~'?'b':'=';for(let x=39;x<W;x++)g[9][x]='=';
  for(const [x,y] of [[5,1],[6,1],[7,1],[8,1],[6,2],[7,2],[8,2],[28,3],[29,3],[14,16],[36,12],[37,4],[38,5],[38,13],[12,4]])g[y][x]='#';
  for(let y=1;y<H-1;y++)for(let x=1;x<38;x++)if(g[y][x]===','&&y!==8&&y!==10){const r=h2(x,y,201);if(r<.045)g[y][x]='T';else if(r<.17)g[y][x]='"'}
  g[8][3]='I';g[8][35]='I';g[3][33]='C';g[17][10]='C';for(const [x,y] of [[32,3],[33,4],[34,3],[10,16],[9,17],[11,17],[7,3],[6,3],[7,4],[7,5],[7,6],[7,7],[7,8]])g[y][x]=',';return g.map(r=>r.join(''))}
function c6Tunnel(){const W=38,H=18,g=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>x===0||y===0||x===W-1||y===H-1?'#':'.'));
  for(let y=1;y<H-1;y++)g[y][33]=g[y][34]='~';for(const [x,y] of [[12,7],[13,7],[14,7],[22,7],[23,7],[24,7],[25,7],[4,8],[5,8],[4,13],[5,14],[12,14],[13,14],[23,14],[24,14],[25,14],[28,13],[28,1],[27,1],[14,1],[13,1],[30,6],[29,7],[1,16],[2,16],[1,1]])g[y][x]='#';
  g[10][0]='=';g[10][W-1]='=';for(const k of Object.keys(LEVER).concat([CARTBTN])){const [x,y]=k.split(',');g[y][x]='V'}g[16][15]='C';g[2][30]='C';return g.map(r=>r.join(''))}
Object.assign(MAPS,{
c6_estepa:{lv:[16,4],name:'Mina «Aurora Verde»',g:{es:'La estepa, junto a la mina de oro'},floor:',',bg:'pampa',song:'puel',pal:'puelmapu',trees:'chacay',region:'puelche',rows:c6Steppe(),
 edges:{left:{to:'wallmapu',x:0,y:0},right:{to:'c6_tunel',x:1,y:10,req:'c6_kamion',reqMsg:[L('','Kamion ka guardia rüpü mew müley.','Un camión y sus guardias tapan la entrada.')]}},
 signs:{'3,8':[L('','MINA «AURORA VERDE» · ORO LIMPIO DE NUEVO AMANECER','(El cartel está en castellano.) El arroyo que baja de la mina es anaranjado.')],'35,8':[L('','PROHIBIDO BEBER EL AGUA','(El cartel está en castellano, muy chiquito.)'),L('Wenuray','Ufisa chillkatulay.','Las ovejas no leen.')]},
 chests:{'33,3':'c6_c1','10,17':'c6_c2'},
 ents:[{kind:'enemy',x:12,y:8,party:['azogue','azogue']},{kind:'enemy',x:18,y:13,party:['dron','azogue','dron']},{kind:'enemy',x:28,y:8,party:['operario','azogue','operario'],human:1},{kind:'enemy',x:31,y:5,party:['azogue','tubo']},
   {kind:'enemy',x:38,y:9,fixed:1,party:['kamion','guardia2','azogue'],mini:1,flag:'c6_kamion',pre:[L('Guardia','Mina mew konkelay che!','¡A la mina no entra gente!'),L('Wenuray','Welu fuñapue tripakey.','Pero sí sale veneno.')]},
   {kind:'enemy',x:5,y:14,party:['kuruf','azogue']},{kind:'enemy',x:16,y:4,party:['azogue','kuruf']},{kind:'enemy',x:13,y:14,party:['fbarril']},{kind:'enemy',x:29,y:13,party:['guardia2','dron'],human:1},{kind:'enemy',x:36,y:6,party:['fbarril','azogue']},{kind:'enemy',x:36,y:16,party:['kuruf','dron','kuruf']},{kind:'enemy',x:8,y:5,party:['dron','dron']}]},
c6_tunel:{lv:[17,4],name:'Mina ponwi',g:{es:'La galería: los rieles y el arroyo envenenado'},floor:'.',bg:'cave',song:'cave',pal:'ash',region:'puelche',rows:c6Tunnel(),
 edges:{left:{to:'c6_estepa',x:40,y:9},right:{to:'c6_lab',x:1,y:6}},chests:{'15,16':'c6_c3','30,2':'c6_c4'},
 ents:[{kind:'enemy',x:14,y:10,party:['azogue','azogue','azogue']},{kind:'enemy',x:23,y:5,party:['guardia2','dron'],human:1},{kind:'enemy',x:26,y:11,party:['dron','azogue','tubo']}]},
c6_lab:{lv:[18,4],name:'Laboratorio',g:{es:'El laboratorio del Dr. Mercurio'},floor:',',bg:'cave',song:'ngoy',pal:'ash',pave:1,region:'puelche',
 rows:['##############################','#,,,,,,,,,,,,,,,,,,,,,,,,,,,,#','#,,,,,,,,,,,,,,,,,,,,,,,,,,,,#','#,,,,,,,,,,,,,,,,,,,,,,,,,,,,#','#,,,,,,,,,,,,,,,,,,,,,,,,,,,##','#,,,,,,,,,,,,,,,,,,,,,,,,,,,##','=,,,,,,,,,,,,,,,,,,,,,,,,,,,V#','#,,,,,,,,,,,,,,,,,,,,,,,,,,,##','#,,,,,,,,,,,,,,,,,,,,,,,,,,,##','#,,,,,,,,,,,,,,,,,,,,,,,,,,C,#','#,,,,,,,,,,,,,,,,,,,,,,,,,,,,#','##############################'].map((r,y)=>[...r].map((c,x)=>y>=1&&y<=2&&[4,5,9,10,14,15,19,20].includes(x)?'V':y>=9&&y<=10&&[6,7,12,13,18,19].includes(x)?'V':c).join('')),
 edges:{left:{to:'c6_tunel',x:36,y:10}},chests:{'27,9':'c6_c5'},
 ents:[{kind:'enemy',x:9,y:6,party:['azogue','dron','azogue']},
   {kind:'enemy',x:21,y:6,fixed:1,party:['mercurio','azogue'],boss:1,flag:'free6',pre:[
     L('Dr. Mercurio','Milla! Milla! Mari mari! Iney am eymün? Milla küpalimün?','¡Oro! ¡Oro! ¡Hola! ¿Quiénes son? ¿Me trajeron oro?'),
     L('Wenuray','Tañi weku ñi ufisa küpalfiñ, piwke mew. Kayu mari lay.','Traigo a las ovejas de mi tío, en el corazón. Murieron sesenta.'),
     L('Dr. Mercurio','Ufisa milla ngelay! Don Alejandro milla müten duami, «Corazón» mew!','¡Las ovejas no son oro! ¡Don Alejandro solo necesita oro, para el «Corazón»!'),
     L('Küyen','«Corazón»? Chem corazón am?','¿«Corazón»? ¿Qué corazón?'),
     L('Dr. Mercurio','Feypilayan! Secreto tati! ... Mawida minche müley! Ay!','¡No lo voy a decir! ¡Es secreto! ... ¡Está debajo de la cordillera! ¡Ay!'),
     L('Wenuray','Kewalayafiyiñ. Epuñpüle pu lof dulliingün ñi dungu: tüfachi mina nürüfngeay.','No vamos a pelear con usted. Los lof de los dos lados ya decidieron: esta mina se va a cerrar.')]}]}});
for(const k of ['c6_estepa','c6_tunel','c6_lab']){const m=MAPS[k];m.w=m.rows[0].length;m.h=m.rows.length;MAPROWS[k]=m.rows}
MAPS.wallmapu.enter[WP('c6_estepa')]={to:'c6_estepa',x:1,y:9,dir:'right',req:'c6_plan',reqMsg:()=>F4([
  L('','MINA «AURORA VERDE» · PROHIBIDO EL PASO','(El cartel está en castellano.) De la mina baja un arroyo anaranjado.'),
  S.flags.c5_done?L('Kallfüray','Wüne Ruka Choroy mew trawüaiñ. Feymew konaiñ.','Primero nos reunimos en Ruka Choroy. Después entramos.'):L('Kallfüray','Petu konlayaiñ. Ka dungu wüne dewmayaiñ.','Todavía no entramos. Primero terminaremos lo otro.')])};
MAPS.wallmapu.signs[WP('c6_estepa_sign')]=[L('','MINA «AURORA VERDE» · NUEVO AMANECER','(El cartel está en castellano.)')];
MAPS.c6_estepa.edges.left.x=WORLDPTS.c6_estepa[0]-1;MAPS.c6_estepa.edges.left.y=WORLDPTS.c6_estepa[1];

{const old=loadMap;loadMap=function(...a){if(a[0]==='c6_estepa')MAPS.c6_estepa.doors=S.flags.c6_plan==='c'?{[C6PASS]:{to:'c6_tunel',x:2,y:10}}:null;const r=old.apply(this,a),f=S.flags;
  if(['l_rukachoroy','l_pichileufu','l_limay','l_pewenko'].includes(CUR))c6People();
  if(CUR.startsWith('c6_')){if(f.c6_plan==='a')ents=ents.filter(e=>!e.human);for(const e of ents)if(e.pre)e.pre=F4(e.pre)}
  if(CUR==='c6_estepa'&&f.free6){ents=ents.filter(e=>e.kind!=='enemy');if(f.c6_done)S.c6vis=Math.min(4,(S.c6vis||0)+1);buildLayers()}
  if(CUR==='c6_tunel'&&(f.c6_rag||f.free6))c6Dry();
  return r}}
function c6Dry(){for(let y=1;y<M.h-1;y++)for(const x of [33,34])if(grid[y][x]==='~')grid[y][x]='.';buildLayers()}

/* ---------- pictures: the track, its cart and levers, vats, the great door, the weaving, animals of the steppe ---------- */
const C6PIC={};
/* the track: nodes and what each switch does (bit 0..3 of S.c6sw).  All four start in the wrong place */
const RN={S:[3,4],A:[9,4],B:[18,4],X:[27,4],C:[9,10],H:[13,10],D:[18,10],Y:[9,15],Z:[18,15],E:[31,10]};
const RSEG=[['S','A'],['A','B'],['B','X'],['A','C'],['C','Y'],['C','D'],['B','D'],['D','Z'],['D','E']];
function railRoute(){const s=S.c6sw||0,p=['S','A'];let full=false;const atD=()=>p.push(s&8?'E':'Z');
  if(s&1){p.push('C');if(s&4){p.push('H','D');full=true;atD()}else p.push('Y')}else{p.push('B');if(s&2){p.push('D');atD()}else p.push('X')}return {p,full,end:p[p.length-1]}}
function railPic(){const key='r'+(S.c6sw||0);if(C6PIC[key])return C6PIC[key];const on=new Set(),rt=railRoute().p.filter(n=>n!=='H');for(let i=1;i<rt.length;i++)on.add(rt[i-1]+rt[i]);
  return C6PIC[key]=hiC(38*T,18*T,(c,w,h)=>{const P2=n=>[RN[n][0]*32+16,RN[n][1]*32+18];
    for(const [a,b] of RSEG){const [x0,y0]=P2(a),[x1,y1]=P2(b),hz=y0===y1,len=hz?x1-x0:y1-y0,lit=on.has(a+b);
      for(let i=0;i<len;i+=11){const x=hz?x0+i:x0,y=hz?y0:y0+i;if(hz){R(c,x-3,y-12,7,24,'#14100c');R(c,x-2,y-11,5,22,'#5a4028');R(c,x-2,y-11,5,2,'#7a5a38')}else{R(c,x-12,y-3,24,7,'#14100c');R(c,x-11,y-2,22,5,'#5a4028');R(c,x-11,y-2,22,1,'#7a5a38')}}
      for(const o of [-7,7]){const X=hz?x0:x0+o,Y=hz?y0+o:y0;if(hz){R(c,X,Y-2,len,5,'#14161c');R(c,X,Y-1,len,2,lit?'#f0d890':'#8a94a2')}else{R(c,X-2,Y,5,len,'#14161c');R(c,X-1,Y,2,len,lit?'#f0d890':'#8a94a2')}}}
    for(const n of ['A','B','C','D']){const [x,y]=P2(n);ell(c,x,y,13,13,'#14161c');ell(c,x,y,11,11,'#5c6470');ell(c,x-2,y-2,7,6,'#8a94a2');const rt2=railRoute(),i=rt2.p.indexOf(n),s=S.c6sw||0,dir={A:s&1?'d':'r',B:s&2?'d':'r',C:s&4?'r':'d',D:s&8?'r':'d'}[n];c.fillStyle='#f8cc30';c.beginPath();if(dir==='r'){c.moveTo(x-5,y-7);c.lineTo(x+9,y);c.lineTo(x-5,y+7)}else{c.moveTo(x-7,y-5);c.lineTo(x,y+9);c.lineTo(x+7,y-5)}c.fill()}
    for(const n of ['X','Y','Z']){const [x,y]=P2(n);R(c,x-14,y-14,28,28,'#14161c');R(c,x-12,y-12,24,24,'#c83828');R(c,x-12,y-3,24,6,'#f4f0e4')}
    {const [x,y]=P2('H');R(c,x-26,y-46,52,30,'#14161c');R(c,x-24,y-44,48,26,'#7a5a38');for(let i=0;i<14;i++)ell(c,x-20+i*3,y-40-(i%3)*4,6,5,i%2?'#a8683c':'#c88a58');R(c,x-24,y-36,48,3,'#5a4028');c.fillStyle='#14161c';c.beginPath();c.moveTo(x-10,y-16);c.lineTo(x+10,y-16);c.lineTo(x+5,y-8);c.lineTo(x-5,y-8);c.fill()}
    {const [x,y]=P2('E');R(c,x+12,y-22,34,44,'#14161c');R(c,x+14,y-20,30,40,'#8a94a2');R(c,x+14,y-20,30,6,'#c0c8d2');ell(c,x+17,y,9,14,'#14161c');ell(c,x+17,y,7,11,S.flags.c6_rag||S.flags.free6?'#b8784a':'#e89a40')}})}
function cartPic(full){const k='k'+(full?1:0);if(C6PIC[k])return C6PIC[k];return C6PIC[k]=hiC(22,18,(c,w,h)=>{const O='#14161c';if(full)for(let i=0;i<6;i++)ell(c,9+i*5,9-(i%2)*3,6,5,i%2?'#a8683c':'#c88a58');c.fillStyle=O;c.beginPath();c.moveTo(2,9);c.lineTo(42,9);c.lineTo(36,28);c.lineTo(8,28);c.fill();c.fillStyle='#7c8694';c.beginPath();c.moveTo(5,12);c.lineTo(39,12);c.lineTo(34,26);c.lineTo(10,26);c.fill();R(c,5,12,34,3,'#b8c2ce');for(const x of [13,31]){ell(c,x,30,5,5,O);ell(c,x,30,3,3,'#c0c8d2')}})}
function leverPic(on){const k='l'+(on?1:0);if(C6PIC[k])return C6PIC[k];return C6PIC[k]=hiC(20,24,(c,w,h)=>{const O='#14161c';R(c,8,32,24,12,O);R(c,10,34,20,8,'#5c6470');R(c,10,34,20,2,'#8a94a2');c.strokeStyle=O;c.lineWidth=7;c.lineCap='round';const x=on?32:8;c.beginPath();c.moveTo(20,36);c.lineTo(x,10);c.stroke();c.strokeStyle='#c0c8d2';c.lineWidth=3;c.stroke();ell(c,x,9,6,6,O);ell(c,x,9,4.4,4.4,on?'#58c070':'#d84030')})}
function vatProp(v,x,y,clean){const cv=vatPic(v,clean);PROPS.push({y:y+.9,cvs:cv,dx:Math.round(x*T+16-cv.width/2),dy:(y+1)*T+2-cv.height,tall:40})}
function vatPic(v){const k='v'+v;if(C6PIC[k])return C6PIC[k];return C6PIC[k]=hiC(36,48,(c,w,h)=>{const O='#14161c',L1=[['#e8a040','#f8d080'],['#aab4c2','#f0f4f8'],['#8ac860','#d0f0a0'],['#f0c830','#fff0a0']][v%4];R(c,6,10,60,82,O);R(c,9,16,54,70,'#d4e8ee');R(c,9,36,54,50,L1[0]);R(c,9,36,54,3,L1[1]);for(let i=0;i<7;i++)ell(c,16+i*7,46+((i*13)%34),2+i%2,2+i%2,L1[1]);R(c,12,18,5,66,'rgba(255,255,255,.55)');for(const y of [8,84]){R(c,4,y,64,9,O);R(c,6,y+2,60,5,'#c89018');R(c,6,y+2,60,1,'#f8dc70')}R(c,30,0,12,10,O);R(c,32,0,8,9,'#8a94a2')})}
function doorPic(o){const k='d'+o;if(C6PIC[k])return C6PIC[k];return C6PIC[k]=hiC(44,84,(c,w,h)=>{const O='#14161c';R(c,2,2,84,164,O);R(c,6,6,76,156,'#3a4450');R(c,6,6,76,4,'#5c6878');for(const x of [10,46]){R(c,x,14,32,144,O);R(c,x+2,16,28,140,'#e4ecf0');R(c,x+2,16,4,140,'#ffffff');R(c,x+24,16,6,140,'#b4c2cc')}
  c.strokeStyle=o?'#58e0a0':'#3a9a70';c.lineWidth=5;c.beginPath();c.moveTo(44,112);c.bezierCurveTo(8,86,16,56,34,60);c.bezierCurveTo(42,62,44,70,44,74);c.bezierCurveTo(44,70,48,62,56,60);c.bezierCurveTo(74,56,80,86,44,112);c.stroke();if(o){c.fillStyle='rgba(88,224,160,.35)';c.fill()}})}
function lamaPic(){if(C6PIC.lama)return C6PIC.lama;return C6PIC.lama=hiC(54,46,(c,w,h)=>{const O='#14100c',A='#f0e8d8',B2='#a82830',K='#1c1a20',G='#e0a030';R(c,2,2,6,88,O);R(c,4,4,2,84,'#7a5230');R(c,100,2,6,88,O);R(c,102,4,2,84,'#7a5230');R(c,0,6,108,7,O);R(c,2,8,104,3,'#a87a48');R(c,12,13,84,66,O);R(c,14,14,80,63,B2);
  for(const x of [14,84])for(let y=14;y<77;y+=6)R(c,x,y,10,3,(y/6|0)%2?K:A);
  for(let r=0;r<2;r++)for(let q=0;q<2;q++){const X=39+q*31,Y=30+r*31;for(let i=0;i<12;i+=3){const s=12-i;R(c,X-s,Y-i,s*2,3,i%6?K:A);R(c,X-s,Y+i,s*2,3,i%6?K:A)}R(c,X-3,Y-3,7,7,G)}
  for(let x=14;x<94;x+=6)R(c,x,79,2,8,A)})}
function luanPic(f){const k='g'+f;if(C6PIC[k])return C6PIC[k];return C6PIC[k]=hiC(28,32,(c,w,h)=>{const O='#1c120c',B2='#c07a40',B3='#e0a468',W2='#f4e8d4';ell(c,28,60,20,3,'rgba(0,0,0,.28)');for(const [x,d] of [[17,0],[23,2],[36,0],[42,2]]){R(c,x-1,40,6,20,O);R(c,x,40,4,18,d?W2:B3)}ell(c,30,36,18,11,O);ell(c,30,35,16,9,B2);ell(c,28,31,12,4,B3);ell(c,31,41,12,4,W2);const hy=f?16:8;c.strokeStyle=O;c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(16,34);c.lineTo(f?7:12,hy+4);c.stroke();c.strokeStyle=B2;c.lineWidth=7;c.stroke();ell(c,f?6:10,hy+2,8,6,O);ell(c,f?6:10,hy+2,6.4,4.6,'#6a5a50');R(c,f?2:6,hy+1,2,2,O);R(c,f?8:12,hy-7,3,7,O);R(c,f?11:15,hy-6,3,6,O);R(c,46,30,5,4,B3)})}
function choikePic(f){const k='c'+f;if(C6PIC[k])return C6PIC[k];return C6PIC[k]=hiC(24,32,(c,w,h)=>{const O='#1a1614';ell(c,24,60,14,3,'rgba(0,0,0,.28)');for(const x of [20,29]){R(c,x-1,40,4,20,O);R(c,x,40,2,18,'#a89880');R(c,x-4,58,6,2,O)}ell(c,26,34,17,12,O);ell(c,26,33,15,10,'#8a7a6a');for(let i=0;i<9;i++)ell(c,16+i*3,30+(i%3)*4,3,2,i%2?'#b8a894':'#5e5044');c.strokeStyle=O;c.lineWidth=7;c.beginPath();c.moveTo(14,30);c.quadraticCurveTo(4,22,11,8+f);c.stroke();c.strokeStyle='#a89884';c.lineWidth=4;c.stroke();ell(c,11,7+f,5,4,O);ell(c,11,7+f,3.6,2.8,'#b8a894');R(c,2,7+f,6,2,'#c89858');R(c,9,6+f,2,1.6,O)})}
function passPic(){if(C6PIC.pass)return C6PIC.pass;return C6PIC.pass=hiC(32,30,(c,w,h)=>{c.fillStyle='#14100c';c.beginPath();c.moveTo(2,58);c.quadraticCurveTo(4,8,32,4);c.quadraticCurveTo(60,8,62,58);c.fill();c.fillStyle='#8a7050';c.beginPath();c.moveTo(6,56);c.quadraticCurveTo(8,12,32,8);c.quadraticCurveTo(56,12,58,56);c.fill();c.fillStyle='#0a0806';c.beginPath();c.moveTo(16,58);c.quadraticCurveTo(16,22,32,20);c.quadraticCurveTo(48,22,48,58);c.fill();for(const [x,y] of [[10,30],[16,16],[42,14],[52,32]])ell(c,x,y,5,3,'#b89a70')})}
{const old=buildLayers;buildLayers=function(){old.apply(this,arguments);if(!M||!PROPS)return;const f=S.flags;
  if(CUR==='l_rukachoroy'&&f.c6_done){let best=null,bd=99;const [ax,ay]=M.arrive;for(let y=5;y<M.h-3;y++)for(let x=3;x<M.w-3;x++){let ok=true;for(let b=-2;b<=2&&ok;b++)for(let a=-1;a<=1&&ok;a++)if(!',"'.includes(grid[y+b]&&grid[y+b][x+a]||'#'))ok=false;const d=Math.abs(x-ax)+Math.abs(y-(ay-5));if(ok&&d<bd){bd=d;best=[x,y]}}
    if(best)PROPS.push({y:best[1]+.4,cvs:lamaPic(),dx:best[0]*T-19,dy:best[1]*T-38,sh:[best[0]*T+8,best[1]*T+7,26,3]})}   /* the weaving, on its loom, in the open */
  if(!CUR.startsWith('c6_'))return;for(let i=PROPS.length-1;i>=0;i--)if(PROPS[i].board)PROPS.splice(i,1);
  if(CUR==='c6_estepa'){if(f.c6_plan==='c'){for(let i=PROPS.length-1;i>=0;i--){const x=Math.round(PROPS[i].dx/T),y=Math.floor(PROPS[i].y);if(y<=2&&x>=6&&x<=8&&grid[y]&&grid[y][x]==='#')PROPS.splice(i,1)}PROPS.push({y:2.8,cvs:passPic(),dx:7*T-8,dy:3*T-30})}
    if(f.free6)[[14,12,0],[30,12,1],[17,5,0],[11,6,1],[33,7,0],[26,17,1]].slice(0,f.c6_done?2+(S.c6vis||0):2).forEach(([x,y,t],i)=>PROPS.push({y:y+.9,cvs:t?choikePic(i%2):luanPic(i%2),dx:x*T-5,dy:y*T-17}))}
  if(CUR==='c6_tunel'){PROPS.push({y:-2,cvs:railPic(),dx:0,dy:0,wide:620,tall:300,rail:1});for(const k in LEVER){const [x,y]=k.split(',').map(Number);PROPS.push({y:y+.9,cvs:leverPic((S.c6sw||0)>>LEVER[k]&1),dx:x*T-2,dy:y*T-8})}
    const [x,y]=CARTBTN.split(',').map(Number);PROPS.push({y:y+.9,cvs:panelPic(f.c6_rag?0:1),dx:x*T-4,dy:y*T-6});PROPS.push(CARTP=Object.assign({y:RN.S[1]+.7,cvs:cartPic(0),cart:1},{dx:RN.S[0]*T-3,dy:RN.S[1]*T-3}))}
  if(CUR==='c6_lab'){for(let i=PROPS.length-1;i>=0;i--)if(PROPS[i].board)PROPS.splice(i,1);
    [4,9,14,19].forEach((x,i)=>vatProp(i,x,2,f.free6));[6,12,18].forEach((x,i)=>vatProp(i+1,x,10,f.free6));PROPS.push({y:7.8,cvs:doorPic(f.free6?1:0),dx:27*T+4,dy:8*T-80})}}}
let CARTP=null;

/* ---------- 1 and 2 · Wenuray, and her family on both sides ---------- */
const KIN={weku:{who:'Weku',say:'Iñche Wenuray ñi ñuke ñi lamngen.',es:'Soy hermano de la mamá de Wenuray.'},palu:{who:'Palu',say:'Iñche Wenuray ñi chaw ñi lamngen.',es:'Soy hermana del papá de Wenuray.'},chuchu:{who:'Chuchu',say:'Wenuray ñi ñuke iñche ñi püñen.',es:'La mamá de Wenuray es hija mía.'}};
const c6Heard=()=>['c6_weku','c6_palu','c6_chuchu'].filter(k=>S.flags[k]).length;
const c6Threads=()=>['c6_lana','c6_tinte','c6_ngumin'].filter(k=>S.flags[k]).length;
const C6WANT={l_rukachoroy_lonko:()=>{const f=S.flags;return f.c5_done&&!f.c6_done&&(!f.c6_wenu||(!f.c6_plan&&c6Heard()>=2)||(f.free6&&(!f.c6_rest||c6Threads()===3)))},c6_wenuray:()=>!S.flags.c6_wenu,
  c6_weku:()=>(S.flags.c6_wenu&&!S.flags.c6_weku)||(S.flags.c6_rest&&!S.flags.c6_lana),c6_palu:()=>(S.flags.c6_wenu&&!S.flags.c6_palu)||(S.flags.c6_rest&&!S.flags.c6_tinte),c6_chuchu:()=>(S.flags.c6_wenu&&!S.flags.c6_chuchu)||(S.flags.c6_rest&&!S.flags.c6_ngumin)};
function c6Refresh(){persist();for(const e of ents)if(C6WANT[e.id])e.bub=C6WANT[e.id]()?['!']:null}
function c6People(){const f=S.flags;if(!f.c5_done)return;
  if(CUR==='l_rukachoroy'){const lk=ents.find(e=>e.id==='l_rukachoroy_lonko');if(lk)lk.talk=()=>c6Werken();if(!f.c6_wenu)c3add('c6_wenuray',{look:'wenuray',fem:1,talk:()=>c6Wenuray()},M.arrive[0]+2,M.arrive[1]-4)}
  if(f.c6_wenu){if(CUR==='l_pichileufu')c3add('c6_weku',{look:'t_peni',talk:()=>c6Kin('weku')},9,13);if(CUR==='l_limay')c3add('c6_palu',{look:'t_mujer2',fem:1,talk:()=>c6Kin('palu')},9,13);if(CUR==='l_pewenko')c3add('c6_chuchu',{look:'kuku',fem:1,talk:()=>c6Kin('chuchu')},12,14)}
  c6Refresh()}
function c6Wenuray(){S.flags.c6_wenu=1;const W='Wenuray';
  say(F4([L('Kallfüray','Wenuray? Radio mew allkütufiyiñ tami dungu.','¿Wenuray? Escuchamos tu palabra por la radio.')]).concat([L(W,'Akuimün! Mari mari, pu lamngen. Iñche Wenuray, ngürekafe.','¡Llegaron! Hola, hermanos. Soy Wenuray, tejedora.'),
    L(W,'Tüfa mew kiñe milla mina müley. Ko mew fuñapue müley: ufisa lakey, luan ka lakey.','Aquí hay una mina de oro. En el agua hay veneno: se mueren las ovejas, y también los guanacos.'),
    L(W,'Ñidol «Dr. Mercurio» pingey. Milla müten pekey.','Al jefe le dicen «Dr. Mercurio». Solo ve oro.')],
    F4([L('Nawel','Tüfa ka mapu. Fewla trawüaiñ kom, kam no?','Esta es otra tierra. ¿Nos reunimos todos ahora, o no?')]),
    [L(W,'Ka mapu no: kiñe mapu müten. Tañi reyñma epuñpüle müley. Mawida wüdalkelaeiñmew.','Otra tierra no: es una sola. Mi familia está a los dos lados. La cordillera no nos separa.'),
    L(W,'Küla reyñma mütrümaiñ: tañi weku Pichi Lewfü mew, tañi palu Limay mew, ka tañi chuchu Gulumapu mew, Pewenko lof mew.','Vamos a llamar a tres parientes: mi weku en Pichi Lewfü, mi palu en Limay, y mi chuchu en Gulumapu, en el lof Pewenko.'),
    Object.assign(L('','Wenuray kellualu ngey.','Wenuray se une. Su newen, «Ngürekan», teje una protección para todos.'),{fx:()=>{joinParty('wenuray');sfx('lvl')}})]),()=>{ents=ents.filter(e=>e.id!=='c6_wenuray');c6People()})}
function c6Kin(k){const f=S.flags,who=KIN[k].who;
  if(f.c6_rest&&!f[{weku:'c6_lana',palu:'c6_tinte',chuchu:'c6_ngumin'}[k]])return c6Give(k);
  if(f.free6)return say([{weku:L(who,'Ufisa ka lif ko pütokoy. Epu pichi ufisa choyüngey!','Las ovejas beben agua limpia otra vez. ¡Nacieron dos corderitos!'),palu:L(who,'Tüfachi metawe mew lif ko müley. Lelinge!','En este jarro hay agua limpia. ¡Mira!'),chuchu:L(who,'Ka kawellu mew rupayaiñ, tañi pu chuchuwen iñchiñ.','Vamos a cruzar a caballo otra vez, con mis nietos.')}[k]]);
  if(f.c6_plan)return say([L(who,'Trawün mew küme dunguiñ. Amumün!','En el trawün hablamos bien. ¡Vayan!')]);
  f['c6_'+k]=1;const K=L(who,'Mari mari. '+KIN[k].say,'Hola. '+KIN[k].es);
  const T3={weku:[K,L(who,'Pataka ufisa niefun. Fewla meli mari müten: mina ñi ko pütokoingün.','Tenía cien ovejas. Ahora solo cuarenta: bebieron el agua de la mina.'),
      L(who,'Kuyfi soltaw küpay, ka taiñ pu laku lefi. Welu petu tüfa mew müleiñ.','Antiguamente vinieron soldados, y nuestros abuelos huyeron. Pero todavía estamos aquí.'),
      L(who,'Fewla kamion küpaley. Lefwelayaiñ: rüpü katrüafiyiñ.','Ahora vienen camiones. Ya no vamos a huir: les cortaremos el camino.')],
    palu:[K,L(who,'Küla metawe mew ko nien: wüfko ñi ko, lewfü ñi ko, mina ñi ko.','Tengo agua en tres jarros: agua de vertiente, agua del río, agua de la mina.'),
      L(who,'Mina ñi ko chodküley, milla reke. Adngey, welu langümkey.','El agua de la mina es amarilla, como el oro. Es bonita, pero mata.'),
      L(who,'Neuken waria ka pütokokey tüfachi lewfü. Kimlaingün.','La ciudad de Neuquén también bebe de este río. No lo saben.')],
    chuchu:[K,L(who,'Kuyfi kawellu mew rupakefuiñ. Iñche Puelmapu mew kureyewün.','Antes cruzábamos a caballo. Yo me casé en Puelmapu.'),
      L(who,'Frontera? Mawida kimlay fey.','¿Frontera? La montaña no conoce eso.'),
      L(who,'Mawida ponwi kiñe rüpü müley. Tañi chuchu pengelenew.','Por dentro de la montaña hay un camino. Me lo mostró mi abuela.')]}[k];
  say(T3.concat(F4([L('Wenuray','Küpange trawün mew, Ruka Choroy mew.','Ven al trawün, en Ruka Choroy.')])),c6Refresh)}

/* ---------- 3 · the trawün of both sides ---------- */
function c6Werken(){const f=S.flags,W='Werken';
  if(!f.c6_wenu)return say([L(W,'Mari mari, pu weche. Wenuray eymün mew küpa dunguy.','Hola, jóvenes. Wenuray quiere hablar con ustedes.')]);
  if(f.c6_done)return say([L(W,'Tüfachi lama lelimün: epuñpüle füw müley.','Miren este tejido: tiene hilos de los dos lados.')]);
  if(f.c6_rest)return c6Threads()===3?c6Alliance():c6RestLeft();
  if(f.free6){f.c6_rest=1;return say([L(W,'Ko lifngetuy. Mina nürüfngey, kamion ngewelay.','El agua se limpió. La mina se cerró, ya no hay camiones.')].concat(F4([
    L('Wenuray','Kiñe lama ngüreafun, taiñ reyñma ñi lama. Welu epuñpüle füw duamniey.','Quisiera tejer una lama, la de nuestra familia. Pero necesita hilos de los dos lados.')]),[
    L(W,'Tami weku kal niey. Tami palu kelütun kimniey. Tami chuchu ngümin kimniey.','Tu weku tiene lana. Tu palu sabe teñir de rojo. Tu chuchu conoce los dibujos.'),
    L('','Weku: kal. Palu: kelü. Chuchu: ngümin.','Pidan la lana en Pichi Lewfü, el color en Limay y el dibujo en Pewenko.')]),c6Refresh)}
  if(f.c6_plan)return say([L(W,'Epuñpüle lof dulliingün ñi dungu. Mina mew amumün, willi püle.','Los lof de los dos lados ya decidieron. Vayan a la mina, hacia el sur.')]);
  const n=c6Heard();
  if(n<2){const left=[f.c6_weku?null:['weku, Pichi Lewfü mew','el weku, en Pichi Lewfü'],f.c6_palu?null:['palu, Limay mew','la palu, en Limay'],f.c6_chuchu?null:['chuchu, Pewenko mew','la chuchu, en Pewenko (Gulumapu)']].filter(x=>x);
    return say([L(W,'Petu akulay kom reyñma.','Todavía no llega toda la familia.'),L('','Petu: '+left.map(x=>x[0]).join('; ')+'.','Falta llamar a: '+left.map(x=>x[1]).join('; ')+'.')])}
  if(n<3)return say([L(W,'Kiñe reyñma petu küpalay. Fewla trawüaiñ, kam petu üngümaiñ?','Un pariente todavía no viene. ¿Nos reunimos ahora, o esperamos?')],
    ()=>choose({m:'Fewla trawüaiñ?',es:'¿Hacemos el trawün ahora? (lo que no escucharon no lo podrán proponer)'},[{m:'Petu üngümaiñ.',g:gl('Esperamos: falta alguien'),v:0},{m:'Fewla trawüaiñ.',g:gl('Lo hacemos ahora'),v:1}],v=>{if(v)c6Trawun()},true,true));
  c6Trawun()}
/* each guest says who they are; Wenuray's friends greet them with the right kin word */
function c6Trawun(){const f=S.flags,G2=['weku','palu','chuchu'].filter(k=>f['c6_'+k]);let good=0;
  const greet=i=>{if(i===G2.length)return c6Decide(good);const k=G2[i],K=KIN[k],o=['weku','palu','chuchu','malle','ñukentu','laku'].filter(x=>x!==k).sort((a,b)=>h2(a.length*7+a.charCodeAt(0),i,211)-h2(b.length*7+b.charCodeAt(0),i,211)).slice(0,3).concat([k]).sort((a,b)=>h2(a.charCodeAt(1),i,212)-h2(b.charCodeAt(1),i,212));
    say([L(['Kiñe wentru','Kiñe domo','Kiñe kuku'][['weku','palu','chuchu'].indexOf(k)],'Mari mari kom pu che. '+K.say,'Hola a todos. '+K.es)],()=>choose({m:'Wenuray chumngechi chaliafi?',es:'¿Con qué palabra lo saluda Wenuray?'},o.map(x=>({m:'Mari mari, '+x+'!',v:x})),v=>{
      const ok=v===k;if(ok){good++;sfx('lvl');S.sp=Math.min(SPMAX,(S.sp||0)+1)}else sfx('bad');
      say([ok?L(K.who,'Mari mari, Wenuray! Küme chalien.','¡Hola, Wenuray! Me saludaste bien.'):L(K.who,'Jaja! «'+(v||'...')+'» no: «'+k+'» pingen.','¡Jaja! «'+(v||'...')+'» no: me dicen «'+k+'».')],()=>greet(i+1))},true,true))};
  say([L('','Gulumapu ka Puelmapu ñi pu lof trawüingün.','Se reúnen los lof de Gulumapu y de Puelmapu.'),L('','Rüpükura, Ralko ka Wente Williche ka akuy!','¡También llegan Rüpükura, Ralko y Wente Williche, como prometieron!'),
    L('Werken','Kuyfi femngechi trawükefuiñ. Wüne chaliwaiñ.','Así nos reuníamos antiguamente. Primero, a saludarnos.')],()=>greet(0))}
function c6Decide(good){const f=S.flags;
  const opts=[{m:'Rüpü katrüaiñ: kamion konlayay.',g:gl('Cortemos el camino: que no entren camiones.'),v:'a',dis:!f.c6_weku},{m:'Mina ñi ko waria mew pengelaiñ.',g:gl('Mostremos el agua de la mina en la ciudad.'),v:'b',dis:!f.c6_palu},{m:'Chuchu ñi rüpü mew konaiñ, mawida ponwi.',g:gl('Entremos por el camino de la chuchu, por dentro de la montaña.'),v:'c',dis:!f.c6_chuchu}];
  say((good===['c6_weku','c6_palu','c6_chuchu'].filter(k=>f[k]).length?[Object.assign(L('Werken','Küme chaliimün. Tüfa meli mudai.','Saludaron bien. Aquí tienen cuatro mudai.'),{fx:()=>{S.items.mudai+=4;sfx('pick')}})]:[]).concat([L('Werken','Chem piimün, pu weche? Dungumün. Epuñpüle lof dulliay.','¿Qué dicen ustedes, jóvenes? Hablen. Los lof de los dos lados van a decidir.')]),
    ()=>choose({m:'Chem piaiñ?',es:'¿Qué propondremos? (solo pueden proponer lo que escucharon)'},opts,v=>{if(!v)return;f.c6_plan=v;
      const R1={a:[L('Weku','Feley! Taiñ pu kawellu rüpü mew anüay.','¡Así es! Nuestros caballos se van a sentar en el camino.'),L('Palu','Ñochi, yamüwün mew. Kewan no.','Con calma, con respeto. Sin peleas.'),
          Object.assign(L('','Rüpü katrüngey. Kamion ka guardia wiñoy!','El camino está cortado. ¡Los camiones y los guardias se devuelven! (la entrada queda libre)'),{fx:()=>{f.c6_kamion=1;sfx('lvl')}})],
        b:[L('Palu','Kiñe vaso mina ñi ko elufiñ alcalde. Pütokolay!','Le ofreceré al alcalde un vaso de agua de la mina. ¡No lo va a tomar!'),L('Weku','Feymew kimay kom waria.','Entonces toda la ciudad lo sabrá.'),
          Object.assign(L('','Dr. Mercurio ñi kiñe papel ñamüy!','¡El Dr. Mercurio perdió uno de sus papeles! (empieza la pelea con uno menos)'),{fx:()=>sfx('lvl')})],
        c:[L('Chuchu','Wülngiñ kura furi mew müley. Tamün longko küme kuydamün: pichi rüpü.','La puerta está detrás de las rocas. Cuiden la cabeza: el paso es bajito.'),L('Weku','Iñche ayekan mina wülngiñ mew. Lelilayaeymünmew!','Yo me pondré a tocar música en la puerta de la mina. ¡Así no los van a ver!'),
          Object.assign(L('','Chuchu ñi rüpü pengelngey!','¡El camino de la chuchu! (un paso secreto al norte de la estepa lleva directo a la mina)'),{fx:()=>sfx('lvl')})]}[v];
      say(R1.concat(F4([L('Wenuray','Iñche rumel kisu miawken. Fewla kimnien: kisu ngelan.','Yo siempre ando de viaje, sola. Ahora lo sé: no estoy sola.')]),[L('','Mina mew amumün, willi püle, Rayenlelfün lof inafül.','Vayan a la mina: está al sur, cerca del lof Rayenlelfün.')]),c6Refresh)},true))}

/* ---------- 4 · the cart ---------- */
const JN=['A','B','C','D'];
function railTouch(k){const f=S.flags;if(LEVER[k]===undefined&&k!==CARTBTN)return false;
  if(f.c6_rag||f.free6)return say([L('','Karo dewma küdawi.','El carro ya hizo su trabajo.')]),true;
  const hint=f.c6_hint?[]:F4([L('Küyen','Ese tubo escupe el veneno. Con un carro lleno de greda, rag, lo tapamos.','(en castellano y mapudungun) «Greda»'),L('Wenuray','Füw reke: kiñe rüpü müten küme amukey.','Es como un hilo: un solo camino va bien.'),L('Küyen','Las palancas cambian los rieles. Y el carro tiene que pasar por la greda.','(en castellano)')]);
  if(hint.length){f.c6_hint=1;persist();return say(hint),true}
  if(k!==CARTBTN){S.c6sw=(S.c6sw||0)^(1<<LEVER[k]);sfx('door');persist();buildLayers();return true}
  choose({m:'Karo amupe?',es:'¿Soltamos el carro?'},[{m:'May, amupe!',g:gl('¡Sí, que parta!'),v:1},{m:'Petu no.',g:gl('Todavía no'),v:0}],v=>{if(v)cartRun()},true,true);return true}
function cartRun(){const rt=railRoute(),pts=rt.p.map(n=>RN[n]);let i=0,t=0,full=false;const map=CUR;
  const line=L('','Karo lefi...','El carro parte...');say([line],()=>cartEnd(rt));const a=active;if(!a){return cartEnd(rt)}const go=a.a.bind(a),bk=a.b.bind(a);let done=false;a.a=()=>{};a.b=()=>{};
  const end=()=>{if(done)return;done=true;clearInterval(iv);a.a=go;a.b=bk;if(active===a)go()};
  const iv=setInterval(()=>{if(CUR!==map||active!==a||!CARTP)return end();const p=pts[i],q=pts[i+1];if(!q)return end();const len=Math.abs(q[0]-p[0])+Math.abs(q[1]-p[1]);t+=.34;if(t>=len){t=0;i++;if(rt.p[i]==='H'){full=true;CARTP.cvs=cartPic(1);sfx('pick')}return}
    const k=t/len,x=p[0]+(q[0]-p[0])*k,y=p[1]+(q[1]-p[1])*k;CARTP.dx=x*T-3;CARTP.dy=y*T-3;CARTP.y=y+.7},33)}
function cartEnd(rt){const f=S.flags;
  if(rt.end==='E'&&rt.full){f.c6_rag=1;persist();sfx('lvl');c6Dry();return say([L('','Rag tubo takufi! Fuñapue ko afi.','¡La greda tapa el tubo! El arroyo envenenado se corta.')].concat(F4([L('Küyen','Funcionó! Rag doy küme que cemento.','(en castellano y mapudungun) «La greda es mejor.»'),L('Wenuray','Rüpü nülay. Amuaiñ.','El camino se abrió. Vamos.')])))}
  sfx('bad');buildLayers();say([rt.end==='E'?L('','Karo akuy, welu welliley: rag nielay.','El carro llega, pero vacío: no lleva greda.'):L('','Karo tüfa mew afi. Tubo mew akulay.','El carro se detiene aquí. No llegó al tubo.')])}
{const old=interact;interact=function(){const [dx,dy]=DV[P.dir],k=(P.x+dx)+','+(P.y+dy);if(CUR==='c6_tunel'&&railTouch(k))return;
  if(CUR==='c6_lab'&&k===C6DOOR)return say(F4([L('','EL CORAZÓN DEL NUEVO MUNDO · ACCESO','(El letrero está en castellano.) Una puerta blanca, enorme, sin manilla.'),S.flags.free6?L('Küyen','Petu nülalan. Necesito tiempo... y a todos los lof.','(en castellano y mapudungun) «Todavía no la abro.»'):L('Küyen','Eso no es de una mina.','(en castellano)')]));
  if(CUR==='c6_estepa'&&grid[P.y+dy]&&grid[P.y+dy][P.x+dx]==='~')return say([S.flags.free6?L('','Ko lifküley.','El agua está limpia.'):L('','Fuñapue ko: chodküley.','Agua envenenada, amarilla como el oro.')]);
  return old.apply(this,arguments)}}
{const old=openChest2;openChest2=function(x,y,what){
  const T6={c6_c1:()=>{S.items.charki+=4;S.items.lawen+=1;return L('','Meli charki ka kiñe lawen!','Cuatro charki y un lawen.')},c6_c2:()=>{S.gold+=110;return L('','Pataka mari ngülliw!','Ciento diez ngülliw.')},c6_c3:()=>{S.items.lawen+=3;return L('','Küla lawen!','Tres lawen.')},
    c6_c4:()=>{S.items.merken+=5;S.items.mudai+=2;return L('','Kechu merkeñ ka epu mudai!','Cinco merkeñ y dos mudai.')},c6_c5:()=>{S.gold+=100;S.items.lawen+=2;return L('','Pataka ngülliw ka epu lawen!','Cien ngülliw y dos lawen.')}};
  if(T6[what]){sfx('lvl');return say([T6[what]()])}return old(x,y,what)}}

/* ---------- 5 · Dr. Mercurio ---------- */
BOSSARG.mercurio=[
  {m:'Milla küme ngey! Milla wilüfkey! Milla iney no rume langümkelay!',es:'¡El oro es bueno! ¡El oro brilla! ¡El oro no mata a nadie!',o:[
    {m:'Kiñe pichi milla mew, fentren ko weda ngetuy. Ko mew mongeleiñ.',es:'Por un poquito de oro se daña muchísima agua. Vivimos del agua.',ok:1},
    {m:'Milla ayüken.',es:'Me gusta el oro.',re:'Iñche ka! Milla foro nien! Lelinge!',reEs:'¡A mí también! ¡Tengo un diente de oro! ¡Mira!'},
    {m:'Tunten faliy?',es:'¿Cuánto vale?',re:'Fentren! Welu fendelayan! Iñche tañi!',reEs:'¡Mucho! ¡Pero no lo vendo! ¡Es mío!'}]},
  {m:'Tüfa mew iney no rume mülelay! Kürüf müten, wayun müten!',es:'¡Aquí no vive nadie! ¡Solo hay viento y espinas!',o:[
    {m:'Iñchiñ müleiñ. Kuyfi müleiñ, ka müleaiñ.',es:'Estamos nosotros. Estamos desde antiguo, y vamos a seguir estando.',ok:1},
    {m:'Feley, fentren kürüf müley.',es:'Es verdad, hay mucho viento.',re:'Kürüf tañi papel yey! Nüfimün!',reEs:'¡El viento se lleva mis papeles! ¡Agárrenlos!'},
    {m:'Wayun kutrankey.',es:'Las espinas duelen.',re:'Feymew fütra bota nien! Milla bota!',reEs:'¡Por eso tengo botas grandes! ¡Botas de oro!'}]},
  {m:'Frontera müley! Eymün Gulumapu tuwimün: tüfa mew dungulayaimün!',es:'¡Hay una frontera! Ustedes vienen del otro lado: ¡aquí no pueden hablar!',o:[
    {m:'Ko kimlay frontera. Mawida epuñpüle kiñe reyñma müten ngeiñ.',es:'El agua no conoce fronteras. A los dos lados de la cordillera somos una sola familia.',ok:1},
    {m:'Pasaporte nien.',es:'Tengo pasaporte.',re:'Timbre niey? Küla timbre duamniey!',reEs:'¿Tiene timbre? ¡Necesita tres timbres!'},
    {m:'Feley, amutuaiñ.',es:'Es verdad, nos vamos.',re:'Kümey! Pewkayal! ... Chumngelu amutulaimün?',reEs:'¡Bien! ¡Adiós! ... ¿Por qué no se van?'}]}];
Object.assign(SBA,{mercurio(e,T,ls){
  if(B.turn%3===1&&liveN()<3){const ne=mkEnemy('azogue');B.en.push(ne);relabel();ls.push(L(e.label,'Azogue! Tañi pichi azogue! Küpange!','¡Azogue! ¡Mi azoguito! ¡Ven! (aparece '+ne.label+')'));return true}
  if(B.turn%4===2)return sbAll(e,T,.85,'Fuñapue mawün nagi!','¡Cae una lluvia de veneno sobre todos!',ls);
  if(B.turn%5===3&&e.shield<3&&e.seals){e.shield++;e.seals.push('p');ls.push(L(e.label,'Ka kiñe milla papel! Jejeje!','¡Otro papel, de oro! ¡Jejeje! (+1 papel)'));return true}
  if(B.turn%5===4)return sbHeal(e,20,e.label+' milla iy.','Se come una pepita de oro (recupera 20).',ls,'#f8cc30');
  if(Math.random()<.2){ls.push(L(e.label,'Tañi termómetro! Rume areley! Ay!','¡Mi termómetro! ¡Está muy caliente! ¡Ay! (le revienta en el casco y pierde el turno)'));return true}}});
{const old=battleArea;battleArea=function(){if(CUR==='c6_estepa')return 'pampa';if(CUR==='c6_tunel')return 'cave';if(CUR==='c6_lab')return 'laboratorio';return old()}}
/* his ending: the gold melts into the ground and comes up as yellow flowers */
{const old=bossStage;bossStage=function(cb){const fb=B.en.find(e=>ET[e.t].bloom&&e.dead&&!e.taken);if(!fb)return old.apply(this,arguments);
  const mins=B.en.filter(e=>e!==fb&&!e.dead);for(const e of mins){e.taken=1;e.dead=false;e.hp=0;e.sink=1}fb.taken=1;fb.dead=false;fb.hp=0;
  const hold=ms=>{const a=active;if(!a)return;const f=a.a.bind(a),g=a.b.bind(a);a.a=()=>{};a.b=()=>{};setTimeout(()=>{a.a=f;a.b=g},ms)};
  const ls=[Object.assign(L('','Dr. Mercurio kom milla ngetuy.','El Dr. Mercurio se vuelve todo de oro.'),{fx:()=>{fb.bloom=1;B.shake=8;sfx('cast');hold(2200)}}),
    Object.assign(L('','Milla wüdamuy, ka mapu mew chod rayen choyüy.','El oro se deshace, y de la tierra brotan flores amarillas.'),{fx:()=>{sfx('heal');hold(2600)}}),
    Object.assign(L('','Kiñe choike küpay, ka kiñe luan.','Llega un ñandú, y un guanaco.'),{fx:()=>{B.flash=10;sfx('lvl');hold(2600)}}),
    L('','Ñuke Mapu Dr. Mercurio nüfi: fewla rayenlelfün ngey. Tüfachi milla langümkelay.','Ñuke Mapu toma al Dr. Mercurio: ahora es un campo de flores. Este oro no mata a nadie.')];
  if(typeof atbModal==='function'&&B.atb)atbModal();
  say(ls,()=>{for(const e of mins){e.dead=true;e.fadeT=1}fb.dead=true;fb.fadeT=1;victory()})}}
function drawBloom(c,e,cvs,cx,base,y){const st=e.bloom++,w=cvs.width,h=cvs.height,gold=Math.min(1,st/80),melt=st<80?0:Math.min(1,(st-80)/90),grow=st<150?0:Math.min(1,(st-150)/120),up=st<230?0:Math.min(1,(st-230)/100);
  const r=18+44*Math.min(1,st/150);ell(c,cx,base+2,r+2,8,'#4a3410');ell(c,cx,base+1,r,6.5,grow>.4?'#5a7a34':'#d8a020');if(grow<=.4)ell(c,cx-6,base,r*.7,3.5,'#fff0a0');else ell(c,cx-6,base,r*.7,3.5,'#8aa850');
  if(melt<1){const [tc,tg]=mk(w,h);tg.drawImage(cvs,0,0);tg.globalCompositeOperation='source-atop';const wh=Math.round(h*gold);tg.fillStyle='rgba(244,192,40,.82)';tg.fillRect(0,h-wh,w,wh);for(let i=0;i<wh;i+=4){tg.fillStyle=i%8?'rgba(255,246,190,.55)':'rgba(170,110,10,.5)';tg.fillRect((i*17+(st>>2))%w,h-wh+i,6,1)}
    const dh=Math.round(h*(1-melt*.96)),ww=w*(1+melt*.5);c.drawImage(tc,cx-ww/2,base-dh+2,ww,dh);if(melt>0)for(let i=0;i<8;i++){const q=((st+i*9)%36)/36;ell(c,cx-w*.35+i*w*.1,base-dh*.8*(1-q),1.6,2.6,'#f8d040')}}
  if(up>0){const t=Math.min(1,up*1.3),b=luanPic(0);c.drawImage(b,Math.round(-30+(cx-14+30)*t),base-b.height-13)}
  if(grow>0)for(let i=0;i<26;i++){const x=cx-58+i*4.6,l=(9+Math.floor(h2(i,1,221)*17))*grow,s=Math.sin(st/20+i)*1.4,b=base+2-(i%3)*2;R(c,x,b-l,1,l,i%2?'#3a7a30':'#5a9a40');if(grow>.5){ell(c,x+s,b-l,4*grow,3.2*grow,'#7a5208');ell(c,x+s,b-l,3.3*grow,2.6*grow,i%4?'#f8d030':'#f0a820');R(c,x+s-1,b-l-1,2,2,'#fff4b0')}}
  if(up>0){const t=Math.min(1,up*1.3),a=choikePic(Math.floor(frame/10)%2),ax=Math.round(-40+(cx-86+40)*t);c.drawImage(a,ax,base-a.height+3)}}
function postBoss6(){const f=S.flags,V='Alejandro Varela';
  f.free6=1;f.free_puel=1;f.c6_rag=1;healAll();persist();
  say(F4([L('Wenuray','Ko lifngetuay. Weku, palu, chuchu: dewma!','El agua se va a limpiar. Weku, palu, chuchu: ¡ya está!'),
    L('Küyen','Chem am tüfa? Una puerta. Y no es de la mina.','(en castellano y mapudungun) «¿Qué es esto?»')]).concat([
    L(V,'Buenas tardes. Así que ustedes son los que apagan mis máquinas.','(una voz tranquila, por un altoparlante, en castellano)'),
    L(V,'No estoy enojado. Al contrario: me gustaría mostrarles para qué eran.','(en castellano)')],F4([
    L('Küyen','Mapa nien. «El Corazón del Nuevo Mundo»: mawida minche müley.','Tengo el mapa. «El Corazón del Nuevo Mundo»: está debajo de la cordillera.'),
    L('Nawel','Konaiñ!','¡Entremos!'),L('Kallfüray','Petu no. Wüne pu lof mew kimelaiñ.','Todavía no. Primero les contaremos a los lof.')]),[
    Object.assign(L('','Puelmapu ka mongetuy. Vaca Muerta ñi wülngiñ ka nülay.','Puelmapu vuelve a vivir. También se abrió el portón de Vaca Muerta, al norte.'),{fx:()=>sfx('lvl')})]),()=>{const a=MAPS.l_rukachoroy.arrive;loadMap('l_rukachoroy',a[0],a[1])})}

/* ---------- 6 · the family's weaving, and the alliance ---------- */
function c6Give(k){const f=S.flags,who=KIN[k].who;f[{weku:'c6_lana',palu:'c6_tinte',chuchu:'c6_ngumin'}[k]]=1;
  say(({weku:[L(who,'Kal? Fentren nien. Ufisa üyüw trekaley, kürüf mew.','¿Lana? Tengo mucha. Las ovejas andan por allá, en el viento.'),L(who,'Lig kal ka kurü kal. Kurü ufisa rume illkutukey!','Lana blanca y lana negra. ¡La oveja negra se enoja mucho!'),Object.assign(L('','Kal!','Reciben la lana.'),{fx:()=>sfx('pick')})],
    palu:[L(who,'Kelü? Relfün folil mew kelütukey kal.','¿Rojo? La lana se tiñe de rojo con raíz de relbún.'),L(who,'Tami chaw ka kimfuy. Llownge, Wenuray.','Tu papá también sabía. Toma, Wenuray.'),Object.assign(L('','Relfün!','Reciben raíz de relbún, para teñir de rojo.'),{fx:()=>sfx('pick')})],
    chuchu:[L(who,'Taiñ ngümin duamtufimi, Wenuray?','¿Te acuerdas de nuestro dibujo, Wenuray?'),L(who,'Tañi chuchu kimeltuenew, ka fewla eymi kimeltuaeyu.','Mi abuela me lo enseñó, y ahora yo te lo enseño a ti.'),Object.assign(L('','Ngümin!','Wenuray aprende el dibujo de su familia.'),{fx:()=>sfx('pick')})]})[k],c6Refresh)}
function c6RestLeft(){const f=S.flags,l=[f.c6_lana?0:['kal, weku mew','la lana, con el weku (Pichi Lewfü)'],f.c6_tinte?0:['kelü, palu mew','el color, con la palu (Limay)'],f.c6_ngumin?0:['ngümin, chuchu mew','el dibujo, con la chuchu (Pewenko)']].filter(x=>x);
  say([L('Werken','Lama petu dewngelay.','La lama todavía no está lista.'),L('','Petu: '+l.map(x=>x[0]).join('; ')+'.','Falta: '+l.map(x=>x[1]).join('; ')+'.')])}
function c6Alliance(){S.flags.c6_done=1;S.gear.lama=1;S.gold+=160;healAll();buildLayers();
  say(F4([L('Wenuray','Dewma! Gulumapu ñi ngümin, Puelmapu ñi kal.','¡Lista! El dibujo de Gulumapu, la lana de Puelmapu.')]).concat([L('Werken','Kiñe füw katrürumekey. Fentren füw, no.','Un solo hilo se corta de repente. Muchos hilos, no.'),
    L('Werken','Eymün ka füw ngeimün fewla.','Ustedes también son hilo ahora.'),Object.assign(L('','Kiñe lama ka pataka kayu mari ngülliw!','La lama de la familia: +6 de vida y defensa +1 para todos. Y ciento sesenta ngülliw.'),{fx:()=>sfx('lvl')})],F4([
    L('Küyen','Meli lof, meli dungu. El Corazón mew kom amuaiñ, kisu no.','(en castellano y mapudungun) «Al Corazón iremos todos, no solos.»'),
    L('Kallfüray','Feley. Wüne ürkütuaiñ.','Así es. Primero vamos a descansar.')]),F4([L('Ñanku','Radio mew kiñe weda dungu akuy: Mapocho lewfü karü ngetuy!','Llegó una mala noticia a la radio: ¡el río Mapocho se puso verde!'),L('Kallfüray','Wüne lewfü. Pikunmapu mew amuaiñ, Ruka Pudawel mew.','Primero el río. Vamos a Pikunmapu, a la Ruka Pudawel.')])),c6Refresh)}
function mainStep6(q){const f=S.flags;
  if(!f.c6_wenu)return q('Puelmapu mew amumün: Ruka Choroy lof mew Wenuray müley.','Capítulo 6: crucen la cordillera hasta el lof Ruka Choroy, en Puelmapu. Ahí está Wenuray.');
  if(!f.c6_plan){const l=[f.c6_weku?0:'al weku (Pichi Lewfü)',f.c6_palu?0:'a la palu (Limay)',f.c6_chuchu?0:'a la chuchu (Pewenko, en Gulumapu)'].filter(x=>x);
    return l.length?q('Wenuray ñi reyñma mütrümmün. Feymew trawün müleay.','Capítulo 6: llamen '+l.join(', ')+'. Después, el trawün en Ruka Choroy.'):q('Ruka Choroy mew trawün müley.','Capítulo 6: hablen con la werken de Ruka Choroy para el trawün.')}
  if(!f.c6_rag)return q('Mina mew konmün; rag tubo takupe.','Capítulo 6: entren a la mina, al sur de Ruka Choroy. En la galería, muevan las palancas para que el carro pase por la greda y tape el tubo.');
  if(!f.free6)return q('Laboratorio mew Dr. Mercurio kintufimün.','Capítulo 6: busquen al Dr. Mercurio en el laboratorio, al fondo de la mina.');
  if(!f.c6_rest)return q('Ruka Choroy mew werken dunguaeymünmew.','Capítulo 6: hablen con la werken de Ruka Choroy.');
  if(!f.c6_done){const l=[f.c6_lana?0:'la lana (weku, Pichi Lewfü)',f.c6_tinte?0:'el color (palu, Limay)',f.c6_ngumin?0:'el dibujo (chuchu, Pewenko)'].filter(x=>x);return l.length?q('Lama ñi füw kintumün.','Capítulo 6: junten para el tejido '+l.join(', ')+'.'):q('Ruka Choroy mew wiñomün.','Capítulo 6: vuelvan a Ruka Choroy con todo.')}
  return mainStep7(q)}
