/* ============================================================
   BIGGER LOFS AND A REAL SANTIAGO (Dec 25, 2026)
   Brandon: "The lofs need to be more populated with rukas and people", "Santiago should look more urban", "In puel mapu, there needs to be
   more enemy sprites on the map".
   1) Every lof drawn by genPlace grows sixteen tiles to the east: a second quarter with its own rukas, garden, pen and people.  The first
      thirty columns keep their places, so nothing of the story moves.
   2) The two home lofs get more rukas and more people where there was open grass.
   3) Santiago is drawn by hand: 72 x 52 tiles, the river, the plaza, the Alameda with its traffic, towers, the station, the feria.
   4) Puelmapu: more groups on the world map and in the steppe by the mine.
   The people say lines that were already in the review workbook (tab 13), or speak Spanish: no new Mapudungun here.
   ============================================================ */
/* '▓' is a building standing on pavement */
{const old=gtype;gtype=function(ch){return ch==='▓'?'_':M.concrete&&ch==='T'?'_':old(ch)}}
const XFOLK=[['t_peni',0,'Peñi','Mari mari! Chumleimi?','¡Hola! ¿Cómo estás?'],['t_lamngen',1,'Lamngen','Mari mari, lamngen! Chew amuaimi?','¡Hola, hermana! ¿A dónde vas?'],['kuku',1,'Kuku','Tüfa mew kom mapudungukeiñ.','Aquí todos hablamos mapudungun.'],
 ['elder',0,'Fücha','Ñi chaw kuyfi dungu nütramkakefuy.','Mi padre contaba historias antiguas.'],['childf',1,'Pichi domo','Mari mari! Chumleimi?','¡Hola! ¿Cómo estás?'],['child',0,'Pichi wentru','Ayükefiñ palin!','¡Me gusta el palin!'],
 ['t_nina',1,'Pichi domo','Tañi chuchu kom aliwen ñi üy kimi.','Mi abuela sabe los nombres de todos los árboles.'],['vecino',0,'Wentru','Kachilla ka poñü ngankeiñ.','Sembramos trigo y papas.'],['t_abuela',1,'Kuku','Kuyfi tüfa mew fentren aliwen mülefuy.','Antes aquí había muchos árboles nativos.'],
 ['fisherw',1,'Domo','Mawida mew lawen kintukeiñ.','En el monte buscamos remedios.'],['t_nino',0,'Pichi wentru','Palikayan! Palikayan!','¡Voy a jugar palin! ¡Voy a jugar palin!'],['t_abuelo',0,'Fücha','Tüfa mew ko ka mawida müley.','Aquí hay agua y bosque.'],['t_jardin',0,'Wentru','Iñchiñ adkintukeiñ taiñ lafken.','Nosotros cuidamos nuestro lago.']];
const XSTEP=['Ufisa ka kawellu nieiñ.','Tenemos ovejas y caballos.'];
function xfolk(m,key,n,area,skip){const g=m.rows.map(r=>[...r]),r=prng(key+'gente'),used=m.ents.map(e=>[e.x,e.y]);
 const R2=reachable(g,m.arrive[0],m.arrive[1]).filter(([x,y])=>x>=area[0]&&y>=area[1]&&x<=area[2]&&y<=area[3]&&g[y][x]!=='='&&g[y][x]!=='Y'&&!(m.scenes||[]).some(s=>x>=s.x-1&&x<=s.x+s.w&&y>=s.y-1&&y<=s.y+s.h));let i=Math.floor(r()*XFOLK.length);
 for(let k=0;k<n;k++){const ok=R2.filter(([x,y])=>!used.some(([a,b])=>Math.abs(a-x)+Math.abs(b-y)<4));if(!ok.length)break;const p=ok[Math.floor(r()*ok.length)];used.push(p);let f=XFOLK[i++%XFOLK.length];if(skip&&skip.test(f[3]))f=XFOLK[i++%XFOLK.length];
  const ln=PLACEDEF[key]&&PLACEDEF[key].steppe&&f[2]==='Wentru'?XSTEP:[f[3],f[4]];
  m.ents.push({id:key+'_x'+k,kind:'npc',look:f[0],fem:f[1],x:p[0],y:p[1],dir:['down','left','right'][k%3],fixed:k%3===0?1:0,talk:()=>say([L(f[2],ln[0],ln[1])]),bub:k%4===1?['Mari mari!']:null})}}
/* everybody and every door that could be reached before must still be within reach */
const xsafe=(m,g)=>{const s=new Set(reachable(g,m.arrive[0],m.arrive[1]).map(p=>p.join()));return m.ents.every(e=>[[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>s.has((e.x+a)+','+(e.y+b))))};
function xruka(m,g,slots,n){let k=0;for(const [x,y] of slots){if(k>=n)break;let ok=y+2<m.h-1&&x+2<m.w-1;for(let j=0;j<3&&ok;j++)for(let i=-1;i<4;i++){const c=(g[y+j]||[])[x+i];if(j===2?(i>=0&&i<3&&!',."='.includes(c)):(i<0||i>2)?'RFUZVIC$'.includes(c):!',"'.includes(c)){ok=false;break}if(m.ents.some(e=>e.x===x+i&&e.y===y+j))ok=false}
  if(!ok)continue;const t=g.map(r=>r.slice());for(let j=0;j<2;j++)for(let i=0;i<3;i++)t[y+j][x+i]='R';if(!xsafe(m,t))continue;for(let j=0;j<2;j++)for(let i=0;i<3;i++)g[y+j][x+i]='R';k++}return k}
for(const key in PLACEDEF){const d=PLACEDEF[key],m=MAPS[key];if(!m||d.kind!=='lof')continue;
 const r=prng(key+'puel'),g=m.rows.map(q=>[...q]),W0=m.w,W=W0+16,H=m.h,top=d.water?5:2;m.w=W;m.bld=m.bld||[];m.fauna=[];
 for(let y=0;y<H;y++)for(let x=W0;x<W;x++)g[y][x]=y<2||y===H-1||x===W-1?'T':d.water&&y<4?'~':d.water&&y===4?'.':',';
 for(let y=2;y<H-1;y++){g[y][W0-1]=d.water&&y<4?'~':d.water&&y===4?'.':(y>top+2&&y<8)||y>12?(r()<.4?'T':','):',';if(d.water&&y<4)g[y][W0-2]='~'}
 for(let x=W0-2;x<W-2;x++)g[10][x]='=';for(let y=top+1;y<17;y++)if(g[y][37]!=='~')g[y][37]='=';
 m.rows=g.map(q=>q.join(''));
 const east=d.water?[[32,6],[40,6],[32,12],[40,12],[32,16],[41,16]]:[[32,3],[40,3],[32,7],[41,7],[32,12],[40,12],[33,16],[40,16]];
 for(let i=east.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[east[i],east[j]]=[east[j],east[i]]}
 xruka(m,g,east,d.water?4:5);xruka(m,g,[[3,top+1],[9,top+1],[18,top+1],[24,top+1],[3,12],[9,13],[19,12],[24,13],[19,15],[4,16],[10,16]],2);
 /* what a house keeps outside: firewood, an oven, wool drying, a cart, a garden, a pen with its animals */
 const free=(x,y,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!',"'.includes((g[y+j]||[])[x+i]||'?')||m.ents.some(e=>e.x===x+i&&e.y===y+j))return false;return true};
 const put=(k,w,h,o)=>{for(let t=0;t<60;t++){const x=(t%3?31:2)+Math.floor(r()*(t%3?12:25)),y=top+2+Math.floor(r()*(H-top-5));if(!free(x-1,y-1,w+2,h+2))continue;const c=g.map(q=>q.slice());for(let j=0;j<h;j++)for(let i=0;i<w;i++)c[y+j][x+i]='&';if(!xsafe(m,c))continue;for(let j=0;j<h;j++)for(let i=0;i<w;i++)g[y+j][x+i]='&';m.bld.push(Object.assign({k,x,y,w,h,s:m.bld.length},o));return [x,y]}};
 const herd=d.steppe?['ufisa','ufisa','kapura','kawell']:d.water?['achawall','ufisa','achawall','kawell']:['ufisa','achawall','kawell','ufisa'];
 for(let t=0;t<40;t++){const x=31+Math.floor(r()*9),y=11+Math.floor(r()*3);if(!free(x,y,5,4))continue;const c=g.map(q=>q.slice());for(let i=0;i<5;i++){c[y][x+i]='f';if(i!==2)c[y+3][x+i]='f'}for(let j=0;j<4;j++){c[y+j][x]='f';c[y+j][x+4]='f'}if(!xsafe(m,c))continue;for(let j=0;j<4;j++)for(let i=0;i<5;i++)g[y+j][x+i]=c[y+j][x+i];for(let k=0;k<3;k++)m.fauna.push({k:herd[k%2],x:x+1+k,y:y+1+(k&1),r:.8,box:[x+1,y+1,x+3,y+2]});break}
 for(let t=0;t<30;t++){const x=31+Math.floor(r()*10),y=top+2+Math.floor(r()*9);if(free(x-1,y,6,3)){for(let j=0;j<2;j++)for(let i=0;i<4;i++)g[y+j][x+i]='W';break}}
 put('leno',2,1);put('horno',2,1);put('tendal',3,1);put('carreta',3,1);if(r()<.6)put('leno',2,1);if(d.water)for(let i=0;i<2;i++){const x=6+i*24+Math.floor(r()*8);if(g[4][x]==='.'&&g[4][x+1]==='.'&&!m.ents.some(e=>e.y===4&&Math.abs(e.x-x)<3)){g[4][x]=g[4][x+1]='§';m.bld.push({k:'bote',x,y:4,w:2,h:1,s:i+key.length})}}
 for(let k=0;k<5;k++){for(let t=0;t<30;t++){const x=3+Math.floor(r()*(W-6)),y=top+2+Math.floor(r()*(H-top-5));if(free(x-1,y-1,3,2)){m.fauna.push({k:k<3?'achawall':herd[k],x,y,r:2});break}}}
 for(let y=top;y<H-1;y++)for(let x=W0;x<W-1;x++)if(g[y][x]===','&&![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>'=R$FUYWMVZf&'.includes(g[y+b][x+a]))&&r()<(d.trees==='pewen'?.08:d.steppe?.03:.05))g[y][x]='T';
 m.rows=g.map(q=>q.join(''));if(!xsafe(m,g)&&window.KEWUN_MASTER)console.error('extend: out of reach in',key);
 xfolk(m,key,4,[31,top,W-2,H-3],d.water?null:/lafken/);xfolk(m,key,3,[2,top,W0-2,H-3],d.water?null:/lafken/);
 if(d.steppe)m.pal=m.pal||'puelmapu'}
/* the two home lofs */
{const edit=(k,ar,rk,bl,fa,n,area)=>{const m=MAPS[k];m.w=m.w||m.rows[0].length;m.h=m.h||m.rows.length;const had=m.arrive;m.arrive=ar;const g=m.rows.map(q=>[...q]);xruka(m,g,rk,9);m.bld=(m.bld||[]).concat(bl.map(([kk,x,y,w,h],s)=>{for(let i=0;i<w;i++)g[y][x+i]='&';return {k:kk,x,y,w,h,s}}));m.fauna=fa.map(([kk,x,y])=>({k:kk,x,y,r:1.6}));m.rows=g.map(q=>q.join(''));if(MAPROWS[k])MAPROWS[k]=m.rows;xfolk(m,k,n,area,/lafken|adkintu/);if(!had)delete m.arrive};
 for(const k of ['lof','nlof'])if(!MAPS[k].rows)MAPS[k].rows=MAPROWS[k];
 edit('lof',[16,9],[[28,5],[8,11],[20,4]],[['leno',5,6,2,1],['horno',2,9,2,1],['tendal',12,5,2,1],['carreta',2,14,3,1]],[['achawall',12,9],['achawall',14,10],['achawall',24,9],['ufisa',8,14],['ufisa',27,14]],5,[2,4,31,14]);
 edit('nlof',[16,9],[[23,10],[12,12],[6,13]],[['leno',7,6,2,1],['horno',21,4,2,1],['carreta',29,9,3,1]],[['achawall',9,10],['achawall',14,10],['kawell',20,13],['ufisa',23,14]],5,[2,5,31,14])}

/* ============================================================ SANTIAGO */
{const old=MAPS.c_santiago,K='c_santiago',b=BB(K,72,52,'_');
 b.box(0,0,71,0,'T');b.box(0,1,71,4,'~');b.box(12,6,58,7,',');b.trees(12,6,58,7,.34);                       /* the Mapocho and the park along it */
 for(const y of [9,18,28,31,41])b.hr(y,1,70);for(const x of [10,22,35,48,60])b.vr(x,9,50);b.box(35,50,36,51,'=');
 b.box(11,30,70,30,',');for(const x of [10,22,35,48,60])b.box(x,30,x+1,30,'=');for(let x=1;x<71;x++)if(b.at(x,30)===','&&x%4===1)b.put(x,30,'T');b.box(1,30,9,30,',');b.put(3,30,'T');b.put(7,30,'T');
 /* Plaza de Armas: the cathedral, the post office, palms and the fountain */
 b.box(24,11,34,17,'=');b.b('pileta',28,13,3,2);for(const [x,y] of [[25,12],[33,12],[25,16],[33,16],[31,11],[27,11]])b.b('palma',x,y,1,1);b.sign(29,17,L('','Plaza de Armas','La plaza de Santiago, donde todos se juntan'));for(const [x,y] of [[26,14],[31,15]])b.b('banca',x,y,2,1);
 b.b('iglesia',15,12,6,4,{col:'#d8ccb0'});b.b('publico',37,13,6,3,{col:'#d8a890',roof:'#5a6470',flag:1});
 const E=(x,y,w,h,f,s,t)=>b.b('edif',x,y,w,h,{f,s,t}),TW=(x,y,w,h,f,s)=>b.b('torre',x,y,w,h,{f,s});
 b.b('depto',1,13,4,3,{f:5,s:2});b.b('depto',5,13,4,3,{f:6,s:0});b.put(12,13,'_');E(12,13,3,3,5,1,'LIBROS');E(43,13,5,3,5,2,'CAFÉ');E(50,13,5,3,6,0,'ZAPATOS');E(55,13,4,3,5,3,'FOTOS');TW(62,12,4,4,9,1);E(66,13,5,3,6,4,'HOTEL');
 E(1,22,4,4,5,3,'ROPA');E(5,22,5,4,6,1,'BAZAR');E(12,22,5,4,7,4,'BANCO');E(17,22,5,4,6,2,'RADIO');b.b('palacio',24,22,11,4);TW(37,21,5,5,10,0);TW(43,21,4,5,8,2);TW(50,21,5,5,11,3);E(55,22,5,4,6,0,'DISCOS');TW(62,21,4,5,13,1);TW(66,21,5,5,9,0);
 b.b('estacion',1,35,9,4);E(12,35,5,4,6,2,'EMPANADAS');E(17,35,5,4,7,0,'RELOJES');b.b('publico',24,35,6,4,{col:'#b86a4a',roof:'#5a6470',brick:1});E(30,35,5,4,5,1,'COPIAS');E(37,35,5,4,7,3,'FARMACIA');E(42,35,5,4,5,4,'JUGOS');b.b('depto',50,35,4,4,{f:7,s:1});b.b('depto',54,35,5,4,{f:6,s:2});b.b('depto',62,35,4,4,{f:8,s:3});b.b('depto',66,35,5,4,{f:7,s:0});
 b.b('depto',1,45,4,3,{f:5,s:4});b.b('depto',5,45,4,3,{f:4,s:1});b.b('depto',12,45,5,3,{f:6,s:0});b.b('depto',17,45,4,3,{f:5,s:3});E(24,45,5,3,5,2,'PAN');b.b('depto',29,45,4,3,{f:4,s:2});b.b('depto',50,45,4,3,{f:6,s:2});b.b('depto',55,45,4,3,{f:5,s:0});b.b('mural',62,45,7,1);b.b('juegos',63,48,4,1);
 /* the feria, by the way in */
 for(const [x,y,s] of [[40,44,0],[43,44,1],[46,44,2],[40,48,3],[43,48,0],[46,48,1]])b.b('puesto',x,y,2,1,{s});
 b.sign(38,50,L('','Santiago','Santiago de Chile'));b.sign(24,27,L('','Palacio','El palacio, en el centro cívico'));b.sign(11,40,L('','Estación','La vieja estación de trenes, de fierro'));
 for(const [x,y] of [[26,33],[52,27],[8,27],[64,33]])b.b('metro',x,y,2,1);for(const [x,y] of [[33,40],[19,17],[57,40],[45,17]])b.b('kiosko',x,y,2,1);b.b('paradero',44,33,2,1);b.b('paradero',14,33,2,1);
 for(const [x,y] of [[9,17],[21,17],[37,17],[47,20],[59,17],[9,27],[21,27],[34,27],[50,27],[62,27],[9,33],[24,33],[37,33],[50,33],[62,33],[9,43],[24,43],[37,43],[50,43],[62,43]])if(b.at(x,y)==='_')b.b('semaforo',x,y,1,1);
 b.lamps([[3,17],[6,17],[14,17],[40,17],[53,17],[65,17],[68,17],[14,27],[18,27],[28,27],[31,27],[40,27],[45,27],[56,27],[66,27],[69,27],[5,33],[19,33],[31,33],[40,33],[55,33],[59,33],[67,33],[4,40],[15,40],[27,40],[45,40],[53,40],[65,40],[4,49],[14,49],[26,49],[53,49],[58,49],[68,43]]);
 for(const [x,y] of [[12,17],[17,17],[42,17],[55,17],[4,27],[16,27],[42,27],[59,27],[21,33],[29,33],[42,33],[58,33],[69,33],[7,40],[20,40],[30,40],[47,40],[60,40],[69,40],[7,49],[20,49],[31,49],[60,49]])if(b.at(x,y)==='_')b.put(x,y,'T');
 for(const [x,y] of [[28,33],[54,33],[17,40],[40,40],[3,40]])if(b.at(x,y)==='_'&&b.at(x+1,y)==='_')b.b('banca',x,y,2,1);
 for(let y=5;y<51;y++){if(!'='.includes(b.at(0,y)))b.put(0,y,'T');if(b.at(71,y)!=='=')b.put(71,y,'T')}for(let x=0;x<72;x++)if(b.at(x,51)!=='=')b.put(x,51,'T');for(const y of [9,18,28,31,41])for(const x of [0,71])b.box(x,y,x,y+1,'T');
 b.npc('seller','seller',42,46,{fem:1,talk:()=>citySeller(K),bub:['Merkeñ!']});b.npc('chofer','vecino',46,33,{talk:()=>micro(K),bub:['¡Súbanse!']});
 b.npc('wingka','teacher',32,14,{fem:1,fixed:0,talk:()=>say(PLACEDEF[K].wingka)});b.npc('mapu','child',27,16,{fixed:0,talk:()=>say(PLACEDEF[K].mapu),bub:['Mari mari!']});
 const C='(en castellano)',W=[['t_hombre',0,'Oficinista','Perdón, voy atrasado. En Santiago uno siempre va atrasado.'],['t_mujer',1,'Vecina','Buenas tardes, que les vaya bien.'],['t_joven',0,'Estudiante','¿Han visto un perro café? Se llama Tarro.'],['t_joven2',1,'Estudiante','Tengo prueba mañana y no he abierto el cuaderno.'],['t_abuelo',0,'Lustrabotas','Desde este banco he visto pasar a todo Chile. Y todo Chile pasa apurado.'],['t_mujer2',1,'Vecina','En un día claro se ve la cordillera. Días claros hay como tres al año.'],['t_hombre2',0,'Vecino','¡Permiso, permiso, que se me va la micro!'],['t_abuela',1,'Señora','¿El metro? Baje por ahí, mijita. Y afírmese la cartera.'],['t_profe',1,'Profesora','En mi curso hay siete niños mapuche. Este año pidieron clases de mapudungun, y las vamos a tener.'],['t_tren',1,'Maquinista','Antes los trenes salían de esta estación hasta Puerto Montt.'],['t_nino',0,'Niño','¡Conté cuarenta micros! ¡Cuarenta!'],['t_nina',1,'Niña','Mi papá trabaja en esa torre. Dice que desde arriba la gente se ve chiquitita.']],
  M2=[['t_peni',0,'Peñi','Santiago mew fentren mapuche mülekeiñ.','En Santiago vivimos muchos mapuche.'],['t_lamngen',1,'Lamngen','Mari mari, lamngen! Chew amuaimi?','¡Hola, hermana! ¿A dónde vas?'],['t_nina',1,'Pichi domo','Iñche Santiago mew llegün.','Yo nací en Santiago.'],['kuku',1,'Kuku','Kuyfi Temuko püle mülefun.','Antes yo vivía por Temuco.']];
 const P2=[[14,17],[30,27],[41,17],[33,16],[25,14],[53,27],[46,27],[28,34],[58,17],[6,34],[61,34],[52,43]],P3=[[44,46],[39,46],[20,34],[56,43]];
 W.forEach(([lk,fm,wh,t],i)=>{const [x,y]=P2[i];b.npc('g'+i,lk,x,y,{fem:fm,fixed:lk==='t_abuelo'?1:0,talk:()=>say([L(wh,t,C)])})});M2.forEach(([lk,fm,wh,m,es],i)=>{const [x,y]=P3[i];b.npc('m'+i,lk,x,y,{fem:fm,fixed:0,talk:()=>say([L(wh,m,es)]),bub:i%2?null:['Mari mari!']})});
 /* eight more who just walk by */
 [['t_hombre',12,27],['t_mujer',20,40],['t_joven2',38,27],['t_hombre2',63,17],['t_mujer2',67,40],['t_abuela',3,33],['t_joven',57,33],['t_peni',49,44]].forEach(([lk,x,y],i)=>{const q=W[(i*5+1)%W.length];b.npc('p'+i,lk,x,y,{fem:/mujer|joven2|abuela/.test(lk)?1:0,fixed:0,talk:()=>say([lk==='t_peni'?L('Peñi','Mari mari! Chumleimi?','¡Hola! ¿Cómo estás?'):L(q[2],q[3],C)])})});
 const [wx,wy]=[old.edges.down.x,old.edges.down.y];
 b.done('Santiago','Santiago de Chile',{pal:'waria',pave:1,concrete:1,amb:'city',place:K,trees:'koyam',arrive:[35,50],bus:[46,32],edges:{down:{to:'wallmapu',x:wx,y:wy}},
  traffic:[[28,-1,4],[29,-1,3],[31,1,3],[32,1,4],[9,-1,2],[10,1,2],[18,-1,2],[19,1,2],[41,-1,2],[42,1,2]]});
 const en=MAPS.wallmapu.enter[WP(K)];en.x=35;en.y=50}

/* ============================================================ PUELMAPU: more of what is wrong with it, walking about */
{const W=MAPS.wallmapu,near=(x,y,d)=>W.ents.some(e=>Math.abs(e.x-x)+Math.abs(e.y-y)<d)||Object.keys(WORLDPTS).some(k=>{const p=WORLDPTS[k];return Array.isArray(p)&&Math.abs(p[0]-x)+Math.abs(p[1]-y)<4}),
  G=[['diwmen','dron'],['kuruf'],['dewu','dewu'],['fotra','guardia2'],['kuruf','dron'],['azogue','azogue'],['barrilfotra'],['guardia2','dewu'],['anchumallen','anchumallen'],['fbarril','dron'],['pichepanilwe'],['chonchon','kuruf']],r=prng('puelmapu+');let n=0;
 for(let y=10;y<182;y+=11)for(let x=60;x<96;x+=12){let at=null;for(let t=0;t<26&&!at;t++){const X=x+Math.floor(r()*10)-4,Y=y+Math.floor(r()*8)-3;if('b"'.includes((W.rows[Y]||'')[X]||'?')&&!near(X,Y,10)&&X<96)at=[X,Y]}
  if(!at)continue;const far=Math.abs(at[1]-133)<16&&at[0]>70,p=G[n++%G.length].slice();W.ents.push({kind:'enemy',x:at[0],y:at[1],party:p,lv:far?[13,4]:[9,4],area:'pampa',puel:1})}}
