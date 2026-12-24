/* ============================================================
   CHAPTER 8 · MAWIDA MIÑCHE: THE PRICE OF PARADISE (Dec 2026; story bible, "8 · The price of paradise")
   Behind the white door of Chapter 6 is Varela's garden: clean water, food, light, an engineered river, chosen species.  It works.
   The party looks at each of its five wonders and says what is missing; a wild napor (yuyo) has come up through a crack anyway.
   Varela offers to protect their culture in exchange for their territory.  The party does not answer for anyone: it carries the paper to
   four lofs, and each one answers and says what it can look after.  That is the alliance Chapter 9 needs.
   Flags, in order: c7_done opens the door, c8_in, c8_ing / c8_jar (the two workers), c8_A..c8_P (what is missing), c8_napor (the plant is safe),
   c8_trato (the offer), free8, c8_r1..r4 (the lofs' answers), c8_done.
   Every line of Mapudungun is a draft for review (docs/review_all.xlsx, tab 24).
   ============================================================ */
RFLAG.corazon='free8';
Object.assign(ET,{
  perfecto:{name:'Don Perfecto',hp:940,atk:36,xp:340,gold:[260,260],boss:1,bs:100,machine:1,shield:3,wildend:1},
  podador:{name:'podador',hp:58,atk:14,xp:22,gold:[10,15],bs:36,fly:1,machine:1}});
Object.assign(GEAR,{pron:{m:'pron füw',es:'el cordón con nudos del werken, un nudo por cada lof: +6 de vida y defensa +1',p:0,nobuy:1}});
{const old=mStats;mStats=function(id){const s=old(id);if(S.gear.pron){s.max+=6;s.def+=1}return s}}

/* ---------- the maps ---------- */
const C8ST={'6,5':'A','20,5':'E','32,5':'P','8,17':'K','20,11':'R'},C8NAP='27,17';
function c8Garden(){const W=40,H=22,g=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>x===0||y===0||x===W-1||y===H-1?'#':','));
  for(let x=1;x<W-1;x++){g[8][x]=g[9][x]='~';g[14][x]='='}for(const x of [10,29])g[8][x]=g[9][x]='b';
  for(let x=3;x<36;x+=4){g[2][x]='T';g[19][x]='T'}
  for(const [a,b] of [[11,16],[14,16],[17,16],[11,3],[14,3],[24,3],[27,3]])for(let y=b;y<b+2;y++)for(let x=a;x<a+2;x++)g[y][x]='"';
  for(let y=1;y<H-1;y++)g[y][36]='9';g[8][36]=g[9][36]='~';g[14][36]='G';g[14][0]='=';g[14][W-1]='=';
  for(const k in C8ST){const [x,y]=k.split(',');g[y][x]='V'}{const [x,y]=C8NAP.split(',');g[y][x]='V'}
  g[17][3]='C';g[5][15]='C';return g.map(r=>r.join(''))}
function c8View(){const W=26,H=12,g=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>x===0||y===0||x===W-1||y===H-1?'#':','));
  for(let y=1;y<3;y++)for(let x=1;x<W-1;x++)g[y][x]='~';for(let x=1;x<W-1;x++)g[3][x]='9';for(const x of [4,9,20])g[9][x]='T';g[7][0]='=';g[9][23]='C';return g.map(r=>r.join(''))}
Object.assign(MAPS,{
c8_jardin:{lv:[20,4],name:'Varela ñi tukukawe',g:{es:'«El Corazón del Nuevo Mundo»: el jardín de Varela, debajo de la cordillera'},floor:',',bg:'field',song:'epew',trees:'koyam',region:'corazon',rows:c8Garden(),
 edges:{left:{to:'c6_lab',x:26,y:6},right:{to:'c8_mirador',x:1,y:7}},signs:{},chests:{'3,17':'c8_c1','15,5':'c8_c2'},
 ents:[{kind:'enemy',x:14,y:13,party:['podador','podador','podador']},{kind:'enemy',x:26,y:5,party:['podador','dron','podador']},{kind:'enemy',x:32,y:12,party:['podador','guardia2','podador'],human:1},
   {kind:'enemy',x:26,y:17,fixed:1,party:['podador','podador','podador','podador'],mini:1,flag:'c8_napor',pre:[L('','ESPECIE NO ELEGIDA. CORTAR.','(una voz de máquina, en castellano)'),L('Rayen','Napor! Baldosa mew choyüy! Katrükilmün!','¡Un yuyo! ¡Brotó entre las baldosas! ¡No lo corten!')]}]},
c8_mirador:{lv:[21,4],name:'Mirador',g:{es:'El mirador: desde aquí Varela mira su jardín'},floor:',',bg:'field',song:'epew',trees:'koyam',region:'corazon',rows:c8View(),
 edges:{left:{to:'c8_jardin',x:38,y:14}},chests:{'23,9':'c8_c3'},
 ents:[{kind:'enemy',x:19,y:7,fixed:1,party:['perfecto','podador'],boss:1,flag:'free8',pre:[
     L('Don Perfecto','Kom lifi. Kom norümküley. ... Kake kulliñ konpay!','Todo limpio. Todo derecho. ... ¡Entraron otros animales!'),
     L('Don Perfecto','CUATRO ESPECIES NO ELEGIDAS. HAY QUE PODAR.','(en castellano)'),
     L('Nawel','Iñchiñ? Iñchiñ podangeaiñ?!','¿Nosotros? ¡¿A nosotros nos va a podar?!'),
     L('Rayen','Napor reke ngeiñ. Chew rume choyükeiñ.','Somos como el yuyo: brotamos en cualquier parte.')]}]}});
for(const k of ['c8_jardin','c8_mirador']){const m=MAPS[k];m.arrive=k==='c8_jardin'?[2,14]:[2,7];m.w=m.rows[0].length;m.h=m.rows.length;MAPROWS[k]=m.rows}

const c8Miss=()=>['A','E','P','K','R'].filter(k=>S.flags['c8_'+k]).length,c8Open=()=>c8Miss()===5&&!!S.flags.c8_napor;
{const old=loadMap;loadMap=function(...a){const r=old.apply(this,a),f=S.flags;
  if(f.c7_done&&f.free8)c8Lofs();
  if(!CUR.startsWith('c8_'))return r;
  for(const e of ents)if(e.pre)e.pre=F4(e.pre);
  if(CUR==='c8_jardin'){
    if(f.free8)ents=ents.filter(e=>e.kind!=='enemy');
    c3add('c8_ingP',{look:'t_joven2',fem:1,talk:()=>c8Ing()},13,11);c3add('c8_jarP',{look:'t_jardin',talk:()=>c8Jar()},24,12);
    if(c8Open()||f.free8)c8Gate();c8Bub()}
  if(CUR==='c8_mirador'){if(!f.c8_trato)ents=ents.filter(e=>!e.boss);if(!f.free8)c3add('c8_varela',{look:'t_varela',dir:'left',talk:()=>c8Varela(),bub:f.c8_trato?null:['!']},13,6)}
  return r}}
function c8Gate(){for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)if(grid[y][x]==='G')grid[y][x]='=';buildLayers()}
function c8Bub(){for(const e of ents){if(e.id==='c8_ingP')e.bub=S.flags.c8_ing?null:['!'];if(e.id==='c8_jarP')e.bub=S.flags.c8_jar?null:['!']}}

/* ---------- pictures ---------- */
const C8PIC={};
function c8Pic(k){if(C8PIC[k])return C8PIC[k];const O='#14161c',WH='#e8f0ee',SH2='#a8b8ba',MT='#3ad0a8';
  if(k==='nap'||k==='nap2')return C8PIC[k]=hiC(24,30,(c,w,h)=>{R(c,6,50,36,3,O);R(c,8,46,32,5,'#4a4038');R(c,10,46,28,2,'#6a5c4a');for(let i=0;i<7;i++){const x=12+i*4,l=16+(i*13%20)+(k==='nap2'?8:0);c.strokeStyle='#14260e';c.lineWidth=5;c.beginPath();c.moveTo(24,48);c.quadraticCurveTo(24+(x-24)*.4,48-l/2,x,48-l);c.stroke();c.strokeStyle=i%2?'#4a8a34':'#6aac48';c.lineWidth=2.4;c.stroke();for(const [a,b] of [[0,0],[-4,2],[4,2],[0,-4]]){ell(c,x+a,48-l+b,3.4,3,'#7a5208');ell(c,x+a,48-l+b,2.4,2,i%3?'#f8d83a':'#ffe878')}}ell(c,14,42,7,3,'#3a7a2c');ell(c,34,43,7,3,'#4a8a34')});
  return C8PIC[k]=hiC(30,38,(c,w,h)=>{ell(c,30,72,26,4,'rgba(0,0,0,.28)');R(c,6,56,48,16,O);R(c,8,58,44,12,SH2);R(c,8,58,44,3,WH);R(c,12,64,8,3,MT);R(c,24,64,20,3,'#7c8c90');
    const glass=(a,b,cc,d,col)=>{R(c,a,b,cc,d,O);R(c,a+2,b+2,cc-4,d-4,col);R(c,a+4,b+4,2,d-8,'rgba(255,255,255,.75)')};
    if(k==='A'){glass(14,8,32,48,'#58aee4');R(c,16,14,28,3,'#d4f2ff');for(let i=0;i<9;i++)ell(c,20+(i*7%22),22+(i*11%30),1.6,1.6,'#e8fbff');R(c,12,4,36,6,O);R(c,14,5,32,3,WH)}
    if(k==='K'){for(let r=0;r<3;r++){const y=10+r*16;R(c,8,y+10,44,5,O);R(c,9,y+11,42,2,WH);for(let i=0;i<4;i++){const x=14+i*10;ell(c,x,y+6,5,5,'#14260e');ell(c,x,y+6,4,4,'#5aa83c');ell(c,x-1,y+5,2,2,'#a8e070')}}R(c,6,4,3,54,O);R(c,51,4,3,54,O);R(c,6,4,48,4,O);R(c,8,5,44,2,'#ffc8f0')}
    if(k==='E'){R(c,28,30,5,28,O);R(c,29,30,2,28,WH);ell(c,30,20,19,19,O);ell(c,30,20,17,17,'#ffe27a');ell(c,30,20,12,12,'#fff6c8');ell(c,27,16,5,5,'#ffffff');for(let i=0;i<8;i++){const a=i*Math.PI/4;R(c,29+Math.cos(a)*22,19+Math.sin(a)*19,3,3,'#ffd040')}}
    if(k==='R'){glass(8,26,44,30,'#8ad0ee');for(let i=0;i<4;i++)R(c,10,31+i*6,40,2,i%2?'#4a98d8':'#d4f2ff');R(c,28,6,6,22,O);R(c,29,6,3,22,SH2);ell(c,31,8,12,5,O);ell(c,31,8,10,3.4,MT)}
    if(k==='P'){c.fillStyle=O;c.beginPath();c.arc(30,30,24,Math.PI,0);c.lineTo(54,57);c.lineTo(6,57);c.fill();c.fillStyle='#bfe8e4';c.beginPath();c.arc(30,30,21,Math.PI,0);c.lineTo(51,55);c.lineTo(9,55);c.fill();R(c,28,28,5,26,'#4a2e18');for(let i=0;i<4;i++){const y=24+i*6,l=16-i*1.5;R(c,30-l,y,l*2,4,'#1c3a18');R(c,30-l+1,y,l*2-3,2,'#4a8a40')}R(c,14,18,3,22,'rgba(255,255,255,.8)')}})}
{const old=buildLayers;buildLayers=function(){old.apply(this,arguments);if(!M||!PROPS||!CUR.startsWith('c8_'))return;
  for(let i=PROPS.length-1;i>=0;i--)if(PROPS[i].board)PROPS.splice(i,1);
  if(CUR==='c8_jardin'){for(const k in C8ST){const [x,y]=k.split(',').map(Number);PROPS.push({y:y+.9,cvs:c8Pic(C8ST[k]),dx:x*T-7,dy:y*T-21})}
    const [x,y]=C8NAP.split(',').map(Number);PROPS.push({y:y+.9,cvs:c8Pic(S.flags.free8?'nap2':'nap'),dx:x*T-4,dy:y*T-13});
    if(S.flags.free8)for(const [a,b] of [[22,17],[31,16],[5,12],[17,12],[33,18],[24,6],[9,6]])PROPS.push({y:b+.7,cvs:c8Pic('nap'),dx:a*T-4,dy:b*T-13})}}}

/* ---------- 1 · the white door ---------- */
{const old=interact;interact=function(){const [dx,dy]=DV[P.dir],x=P.x+dx,y=P.y+dy,k=x+','+y,f=S.flags;
  if(CUR==='c6_lab'&&k===C6DOOR&&f.c7_done){
    if(f.c8_in)return loadMap('c8_jardin',1,14,true);
    return say(F4([L('Küyen','Los cables de Cardenillo terminan aquí. Con el mapa completo, sí puedo.','(en castellano)'),
      L('Nawel','Trafoaiñ wülngiñ?','¿Rompemos la puerta?'),L('Küyen','No. Le pido permiso, en su idioma.','(en castellano)')]).concat([
      Object.assign(L('','Lig wülngiñ nülay, ñüküfkechi.','La puerta blanca se abre, sin ruido.'),{fx:()=>sfx('door')}),
      L('Alejandro Varela','Bienvenidos. Bajen, por favor. Nadie los va a detener.','(por un altoparlante, en castellano)')]),
      ()=>{f.c8_in=1;loadMap('c8_jardin',1,14,true);say([L('','Mawida miñche antü müley! Lewfü, aliwen, ketran...','¡Debajo de la cordillera hay sol! Un río, árboles, sembrados...')].concat(F4([L('Küyen','No puede ser. Funciona.','(en castellano)'),L('Rayen','Feley, azngey. Welu... allküymün?','Sí, es bonito. Pero... ¿oyen?'),L('Kallfüray','Chem no rume allkülan.','No oigo nada.')])))})}
  if(CUR==='c8_jardin'&&grid[y]){if(C8ST[k])return c8Look(C8ST[k]);
    if(k===C8NAP)return say(F4([L('Rayen','Napor. Iney no rume tukulafi: kisu küpay.','Yuyo. Nadie lo plantó: vino solo.')]).concat([L('','Pichi kürüf mew fün akuy, wülngiñ nülalu.','La semilla llegó con el viento, cuando se abrió la puerta.')]));
    if(grid[y][x]==='~')return say([L('','Nor lewfü. Dungulay.','Un río derecho. No suena.')])}
  if(CUR==='c8_mirador'&&grid[y]&&(grid[y][x]==='~'||grid[y][x]==='9'))return say([L('','Tüfa mew kom tukukawe pengekey, ka doy miñche fütrake makina.','Desde aquí se ve todo el jardín, y más abajo unas máquinas enormes.')]);
  return old.apply(this,arguments)}}

/* ---------- 2 · five wonders: what is missing? ---------- */
const C8Q={
 A:{say:L('','AGUA PERFECTA: SIN SAL, SIN LODO, SIN VIDA NO DESEADA.','(una pantalla, en castellano)'),o:[
   {m:'Challwa ngelay, llüngki ka ngelay.',es:'No hay peces, tampoco ranas.',ok:1},{m:'Chadi ngelay.',es:'No hay sal.',re:L('','Chadi müten? Challwa ka?','¿Solo la sal? ¿Y los peces?')},{m:'Chem no rume ngewelafuy.',es:'No falta nada.',re:L('','Allkütunge: kiñe llüngki no rume.','Escucha: ni una sola rana.')}],
   re:[L('Rayen','Lif ko, welu kisuley. Iney no rume mongelelay fey mew.','Agua limpia, pero sola. Nadie vive en ella.')]},
 K:{say:L('','ALIMENTO PERFECTO: CADA LECHUGA PESA LO MISMO.','(una pantalla, en castellano)'),o:[
   {m:'Merkeñ ngelay.',es:'No hay merkeñ.',re:L('','Feley... welu ka dungu ka ngelay.','Es verdad... pero falta otra cosa también.')},{m:'Fün ngelay: ka tripantu ngillangeay.',es:'No dan semilla: al otro año hay que comprarla.',ok:1},{m:'Doy fütra lechuga ngelay.',es:'No hay lechugas más grandes.',re:L('','Kom trürümtuley. Fey no.','Son todas iguales. No es eso.')}],
   re:[L('Kallfüray','Fün ngenole, trafkintu ka ngelayay.','Sin semilla no hay trafkintu.'),L('Rayen','Trafkintu ngenole, chumngechi pewkeaiñ?','Y sin trafkintu, ¿cómo nos vamos a visitar?')]},
 E:{say:L('','LUZ PERFECTA: VEINTICUATRO HORAS, TODOS LOS DÍAS.','(una pantalla, en castellano)'),o:[
   {m:'Are ngelay.',es:'No hace calor.',re:L('','Areley. Ka dungu ngelay.','Sí hace calor. Falta otra cosa.')},{m:'Antü ngelay.',es:'No hay sol.',re:L('','Lámpara antü reke felerkey. Welu rupan antü, chem küpakey?','La lámpara es como un sol. Pero después del día, ¿qué llega?')},{m:'Pun ngelay: wanglen ngelay, epew ka ngelay.',es:'No hay noche: ni estrellas, ni epew.',ok:1}],
   re:[L('Llankapan','Epew pun mew nütramkangekey. Antü mew no.','Los epew se cuentan de noche. De día no.'),L('Küyen','Y nadie duerme. Mira las ojeras de los trabajadores.','(en castellano)')]},
 R:{say:L('','RÍO PERFECTO: DERECHO. NUNCA SE DESBORDA.','(una pantalla, en castellano)'),o:[
   {m:'Tüfachi lewfü üy nielay. Iney no rume chalikelafi.',es:'Este río no tiene nombre. Nadie lo saluda.',ok:1},{m:'Kuykuy ngelay.',es:'No hay puente.',re:L('','Epu kuykuy müley, tüfey.','Hay dos puentes, ahí están.')},{m:'Wampo ngelay.',es:'No hay wampo.',re:L('','Kiñe wampo mew, chew amuafuyiñ? Lewfü tüfa mew afi.','¿A dónde iríamos en wampo? El río termina aquí mismo.')}],
   re:[L('Kallfüray','«Lewfü chaliafimi», pi kuku Pudawel mew.','«Al río se lo saluda», dijo la kuku en Pudawel.'),L('Nawel','Mari mari, lewfü! ... Llowdungulay.','¡Mari mari, río! ... No contesta.')]},
 P:{say:L('','ESPECIES ELEGIDAS: CUARENTA. LAS DEMÁS NO HACEN FALTA.','(una pantalla, en castellano)'),o:[
   {m:'Pewen pichi ngey.',es:'El pewen es chiquito.',re:L('','Tremay. Welu iney engu?','Va a crecer. Pero ¿con quién?')},{m:'Tüfachi pewen kisuley: choroy ngelay, reyñma ngelay.',es:'Este pewen está solo: sin choroyes, sin familia.',ok:1},{m:'Rayen ngelay.',es:'No hay flores.',re:L('','Rayen müley, welu diwmeñ ngelay.','Flores hay. Abejorros no.')}],
   re:[L('Wenuray','Pewen lofkülekey. Kisu wüla no.','El pewen vive en comunidad. Solo, no.'),L('Rayen','Cuarenta! Tañi chuchu ñi tukukawe mew doy fentren lawen müley.','¡Cuarenta! En la huerta de mi chuchu hay más plantas que eso.')]}};
function c8Look(s){const f=S.flags,q=C8Q[s];
  if(f['c8_'+s])return say([q.say].concat(F4(q.re)));
  const first=f.c8_hint?[]:F4([L('Küyen','Todo mide bien. Todo. ¿Qué es lo que no me gusta?','(en castellano)'),L('Rayen','Chem müley, fey pengeli. Chem ngelay, fey ka pefinge.','Lo que hay, te lo muestran. Mira también lo que no hay.')]);f.c8_hint=1;
  say(first.concat([q.say]),()=>choose({m:'Chem am ngelay tüfa mew?',es:'¿Qué falta aquí?'},q.o.map((o,i)=>({m:o.m,g:gl(o.es),v:i})),v=>{if(v===null)return;const o=q.o[v];
    if(!o.ok){sfx('bad');return say([o.re])}
    f['c8_'+s]=1;sfx('lvl');persist();say(F4(q.re).concat(c8Miss()===5?[L('','Kechu azkunungechi dungu, kechu ngenochi dungu.','Cinco maravillas, y en las cinco falta algo.')]:[]),c8Try)},true,true))}
function c8Try(){if(CUR!=='c8_jardin'||!c8Open()||S.flags.c8_gate)return;S.flags.c8_gate=1;c8Gate();sfx('door');persist();
  say([L('Alejandro Varela','Ya miraron bastante. Suban al mirador: quiero escucharlos.','(por un altoparlante, en castellano)'),L('','Wülngiñ nülay, tripawe antü püle.','Se abre la puerta del este.')])}
{const old=updateMap;updateMap=function(){old.apply(this,arguments);if(CUR==='c8_jardin'&&!active&&mode==='map'&&!S.flags.c8_gate&&c8Open())c8Try()}}
function c8Ing(){const f=S.flags,K='Ingeniera';
  if(f.free8)return say([L(K,'Si van a cambiar esto, avísenme. Sé dónde está cada llave.','(en castellano)')]);
  f.c8_ing=1;persist();c8Bub();say([L(K,'Mari mari. Külonko lof mew tuwün. Tüfa mew küdawken, küla tripantu.','Hola. Soy del lof Külonko. Hace tres años que trabajo aquí.'),
    L(K,'Sé lo que piensan. Pero esta agua llega a cuatro postas y a tres escuelas. Antes llegaba en camión.','(en castellano)'),
    L(K,'Tañi ñuke ñi ruka ka pelom niey, tüfa ñi kable mew.','La casa de mi mamá también tiene luz, por este cable.')].concat(F4([L('Nawel','Feymew Varela kellulkefimi?','¿Y por eso ayudas a Varela?'),]),[
    L(K,'Ayudo a mi gente. Lo que no me gusta es que él sea el único que tiene la llave.','(en castellano)')]),null)}
function c8Jar(){const f=S.flags,K='Jardinero';
  if(f.free8)return say([L(K,'Vino un chincol. Uno solo. Me puse a llorar, fíjese.','(en castellano)')]);
  f.c8_jar=1;persist();c8Bub();say([L(K,'¡No pisen el pasto! Lo miden cada mañana. Con regla.','(en castellano)'),L(K,'El jefe de aquí es Don Perfecto. Es una máquina. Corta todo lo que no está en su lista.','(en castellano)'),
    L(K,'Ayer salió un yuyo, allá abajo, entre las baldosas. Yo no dije nada.','(en castellano) (hacia el sureste)')].concat(F4([L('Rayen','Napor? Feyentulan... Pemeaiñ!','¿Un yuyo? No lo creo... ¡Vamos a verlo!')])))}

/* ---------- 3 · Varela ---------- */
function c8Varela(){const f=S.flags,V='Alejandro Varela';
  if(f.c8_trato)return say([L(V,'Él obedece su lista. Yo la escribí. Discúlpenme: a veces es demasiado perfecto.','(en castellano)')]);
  say([L(V,'Mari mari kom pu che. ¿Lo dije bien? Llevo dos años estudiando.','(en castellano y mapudungun)')].concat(F4([L('Kallfüray','Küme piymi. Mari mari.','Lo dijo bien. Mari mari.')]),[
    L(V,'Allá arriba los ríos se secan y el bosque se quema. Yo no puedo esperar a que la Tierra se arregle sola.','(en castellano)'),
    L(V,'Así que construí una madre mejor. Sin hambre, sin sed, sin incendios. Ya la vieron: funciona.','(en castellano)')],F4([
    L('Küyen','Sí, funciona. Eso es lo que me da rabia.','(en castellano)'),L('Rayen','Kiñe üñüm no rume pelan tüfa mew.','Aquí no he visto ni un solo pájaro.'),L('Nawel','Kisu lewfü angkümi, feymew ko fendekey!','¡Él mismo seca los ríos, y después vende el agua!')]),[
    L(V,'Mi oferta es esta. Su lengua, sus fiestas, sus tejidos: todo protegido y pagado, para siempre.','(en castellano)'),
    L(V,'A cambio, el territorio lo administro yo. Ustedes no tendrían que preocuparse de nada más.','(en castellano)')],F4([
    L('Kallfüray','Mapu ngenole, taiñ dungun chem mew dunguafuy?','Sin tierra, ¿de qué hablaría nuestra lengua?')])),()=>c8Ask([]))}
function c8Ask(done){const V='Alejandro Varela',f=S.flags;
  const o=[{m:'Iñchiñ dullilayaiñ. Pu lof dulliay.',g:gl('Nosotros no decidimos. Deciden los lofs.'),v:'a'},{m:'Chumngelu «ñuke» pingey tami makina?',g:gl('¿Por qué le dice «madre» a su máquina?'),v:'b',dis:done.includes('b')},{m:'Kom tüfa trafoafiyiñ!',g:gl('¡Vamos a romper todo esto!'),v:'c',dis:done.includes('c')}];
  choose({m:'Chem piafiyiñ?',es:'¿Qué le respondemos?'},o,v=>{if(v===null)v='b';
    if(v==='b')return say([L(V,'Porque cuida. Nunca se cansa y nunca se enoja.','(en castellano)')].concat(F4([L('Kallfüray','Ñuke allkütukey. Tami makina dungukey müten.','Una madre escucha. Su máquina solo habla.')]),[L(V,'... Eso no lo había pensado.','(en castellano)')]),()=>c8Ask(done.concat('b')));
    if(v==='c')return say([L(V,'Pueden. Pero esta noche se apagan cuatro postas y tres escuelas. ¿Van a ir ustedes a explicarles?','(en castellano)')].concat(F4([L('Nawel','...','...'),L('Küyen','Tiene razón en eso. Si la rompemos, pagan los de siempre.','(en castellano)')])),()=>c8Ask(done.concat('c')));
    f.c8_trato=1;persist();say([L(V,'Los lofs. Muy bien. Es una respuesta lenta, pero es una respuesta.','(en castellano)'),
      Object.assign(L('','Varela kiñe papel elueymünmew: «Convenio de Protección Total».','Varela les entrega un papel: «Convenio de Protección Total».'),{fx:()=>sfx('pick')}),
      Object.assign(L('','ALERTA. ALERTA. MALEZA EN EL MIRADOR.','(una voz de máquina, en castellano)'),{fx:()=>{sfx('bad')}}),
      L(V,'¡No! Don Perfecto, son invitados... No me escucha.','(en castellano)')].concat(F4([L('Kallfüray','Feypifiyiñ: allkütukelay.','Se lo dijimos: no escucha.')])),()=>loadMap('c8_mirador',P.x,P.y,true))},false,true)}
{const old=openChest2;openChest2=function(x,y,what){
  const T8={c8_c1:()=>{S.items.lawen+=4;return L('','Meli lawen!','Cuatro lawen.')},c8_c2:()=>{S.gold+=140;return L('','Pataka meli mari ngülliw!','Ciento cuarenta ngülliw.')},c8_c3:()=>{S.items.mudai+=4;S.items.merken+=4;return L('','Meli mudai ka meli merkeñ!','Cuatro mudai y cuatro merkeñ.')}};
  if(T8[what]){sfx('lvl');return say([T8[what]()])}return old(x,y,what)}}

/* ---------- 4 · Don Perfecto ---------- */
BOSSARG.perfecto=[
  {m:'Kom norümküley! Kom trürümküley! Fey küme ngey!',es:'¡Todo derecho! ¡Todo parejo! ¡Eso es bueno!',o:[
    {m:'Lewfü nor ngelay, mawida ka. Welu mongeley engu.',es:'El río no es derecho, y el monte tampoco. Pero los dos están vivos.',ok:1},
    {m:'May, azngey.',es:'Sí, es bonito.',re:'Gracias! Eymün wülngin mew üngümün: podayaeymün!',reEs:'¡Gracias! Esperen en la puerta: ¡los voy a podar!'},
    {m:'Tami lonko nor ngelay.',es:'Su cabeza está chueca.',re:'Chem?! Espejo! Espejo eluen!',reEs:'¡¿Qué?! ¡Un espejo! ¡Denme un espejo!'}]},
  {m:'Napor tañi lista mew mülelay! Nentungeay!',es:'¡El yuyo no está en mi lista! ¡Hay que sacarlo!',o:[
    {m:'Tañi üy ka mülelay?',es:'¿Mi nombre tampoco está?',re:'Mülelay! Nentungeaymi ka!',reEs:'¡No está! ¡También hay que sacarlo!'},
    {m:'Napor iyael ngey, lawen ka ngey. Iney wirituy tami lista?',es:'El yuyo es comida, y también es remedio. ¿Quién escribió tu lista?',ok:1},
    {m:'Iñche nentuafiñ.',es:'Yo lo saco.',re:'Küme küdawfe! ... Reglawe nieymi?',reEs:'¡Buen trabajador! ... ¿Tienes regla?'}]},
  {m:'Üñüm wakeñkey! Üñüm pofrekey tañi baldosa!',es:'¡Los pájaros hacen ruido! ¡Me ensucian las baldosas!',o:[
    {m:'Tapaboca tukulelfinge.',es:'Ponles un tapabocas.',re:'Pataka tapaboca! Anotan!',reEs:'¡Cien tapabocas! ¡Anotado!'},
    {m:'Feley, rume wakeñkey.',es:'Es verdad, son muy ruidosos.',re:'Fey! Ka eymi rume dungukeymi!',reEs:'¡Eso! ¡Y tú también hablas mucho!'},
    {m:'Üñüm fün miyawülkey. Üñüm ngenole, mawida ngelayay.',es:'Los pájaros llevan las semillas. Sin pájaros no habrá monte.',ok:1}]}];
Object.assign(SBA,{perfecto(e,T,ls){
  if(B.turn%3===1&&liveN()<3){const ne=mkEnemy('podador');B.en.push(ne);relabel();ls.push(L(e.label,'Podador! Norümpafinge tüfa engün!','¡Podador! ¡Ven a enderezar a estos! (aparece '+ne.label+')'));return true}
  if(B.turn%4===2)return sbAll(e,T,.85,'Fütra katrüwe wiñoy!','¡La gran podadora barre todo el mirador!',ls);
  if(B.turn%5===3&&e.shield<3&&e.seals){e.shield++;e.seals.push('p');ls.push(L(e.label,'Ka kiñe lista! Pataka reglawe!','¡Otra lista! ¡Con cien reglas! (+1 papel)'));return true}
  if(B.turn%5===4)return sbHeal(e,20,e.label+' liftuwi.','Se limpia con un pañito (recupera 20).',ls,'#c8fff0');
  if(Math.random()<.2){ls.push(L(e.label,'Kiñe tapül! Tañi baldosa mew kiñe tapül!','¡Una hoja! ¡Una hoja en mi baldosa! (corre a recogerla y pierde el turno)'));return true}}});
{const old=battleArea;battleArea=function(){return CUR.startsWith('c8_')?'jardin':old()}}
/* his ending: the garden he pruned grows over him, and the first birds come in */
{const old=bossStage;bossStage=function(cb){const fb=B.en.find(e=>ET[e.t].wildend&&e.dead&&!e.taken);if(!fb||ENDKEY[fb.t])return old.apply(this,arguments);
  const mins=B.en.filter(e=>e!==fb&&!e.dead);for(const e of mins){e.taken=1;e.dead=false;e.hp=0;e.sink=1}fb.taken=1;fb.dead=false;fb.hp=0;
  const hold=ms=>{const a=active;if(!a)return;const f=a.a.bind(a),g=a.b.bind(a);a.a=()=>{};a.b=()=>{};setTimeout(()=>{a.a=f;a.b=g},ms)};
  if(typeof atbModal==='function'&&B.atb)atbModal();
  say(C8END.map(([m,es],i)=>Object.assign(L('',m,es),{fx:()=>{if(!i){fb.wild=1;B.shake=8}sfx(['cast','heal','lvl','lvl'][i]);if(i<3)hold(2300)}})),()=>{for(const e of mins){e.dead=true;e.fadeT=1}fb.dead=true;fb.fadeT=1;victory()})}}
const C8END=[['Don Perfecto ñi lista ñamüy. Katrüwe chongi.','Don Perfecto pierde su lista. La podadora se apaga.'],['Napor püray ñi namun mew, ñi lipang mew.','El yuyo le sube por los pies, y por el brazo.'],['Kiñe üñüm konpay. Ka kiñe. Ka kiñe!','Entra un pájaro. Y otro. ¡Y otro!'],['Ñuke Mapu Don Perfecto nüfi: fewla rayen ñi anüwe ngey, ka pu üñüm ñi ruka.','Ñuke Mapu toma a Don Perfecto: ahora las flores se sientan en él, y es la casa de los pájaros.']];
function drawWildEnd(c,e,cvs,cx,base){const st=e.wild++,w=cvs.width,h=cvs.height,gr=Math.min(1,st/200),up=st<200?0:Math.min(1,(st-200)/140);
  const [tc,tg]=mk(w,h);tg.drawImage(cvs,0,0);tg.globalCompositeOperation='source-atop';tg.fillStyle='rgba(60,80,50,'+(.45*gr).toFixed(2)+')';tg.fillRect(0,0,w,h);
  c.drawImage(tc,cx-Math.floor(w/2),base-h+3);ell(c,cx,base+2,22+44*gr,4,'#33502a');ell(c,cx,base+1,20+42*gr,3,'#5a8a3c');
  const dt=tg.getImageData(0,0,w,h).data;                                                          /* leaves grow only where there is metal to climb, from the ground up */
  for(let i=0;i<150;i++){const x=Math.floor(h2(i,1,261)*w),y=Math.floor(h2(i,2,261)*h);if((h-y)/h>gr*1.15||dt[(y*w+x)*4+3]<200)continue;const X=cx-(w>>1)+x,Y=base-h+3+y;ell(c,X,Y,3.4,2.6,'#1c3414');ell(c,X,Y,2.6,1.9,['#3a7a30','#5a9a40','#7ab850'][i%3]);
    if(gr>.6&&i%4===0){ell(c,X,Y-2,2.6,2.2,'#7a5208');ell(c,X,Y-2,1.8,1.5,'#f8d83a')}}
  for(let i=0;i<20;i++){const x=cx-60+i*6.2,l=(8+h2(i,3,261)*16)*gr;R(c,x,base+2-l,1,l,i%2?'#3a7a30':'#5a9a40');if(gr>.5)ell(c,x,base+1-l,2.4*gr,2*gr,i%3?'#f8d83a':'#fff0a0')}
  for(const [ox,oy,d,cl,bl] of [[-30,-h*.55,0,'#b86a40','#8a4a2c'],[10,-h*.86,.2,'#6a7a58','#4a5a3c'],[36,-h*.34,.45,'#d8d0c0','#a89a80']]){const t=Math.min(1,Math.max(0,(up-d)/.5));if(t<=0)continue;const sx=Math.round(-20+(cx+ox+20)*t),sy=Math.round(12+(base+oy-12)*t+Math.sin(t*9)*6*(1-t)),fl=t<1?Math.floor(frame/4)%2:0;
    R(c,sx-1,sy-1,8,5,'#14161c');R(c,sx,sy,6,3,cl);R(c,sx+5,sy-3,4,4,'#14161c');R(c,sx+5,sy-2,3,3,cl);R(c,sx+8,sy-1,2,1,'#f0a020');R(c,sx-2,sy-1-fl*2,5,2,bl);R(c,sx+6,sy-2,1,1,'#14161c')}}
function postBoss8(){const f=S.flags,V='Alejandro Varela';f.free8=1;f.c8_napor=1;f.c8_gate=1;healAll();persist();
  say([L(V,'Cuarenta especies. Le enseñé cuarenta. Nunca se me ocurrió preguntarle a nadie por las otras.','(en castellano)')].concat(F4([
    L('Rayen','Fentreley. Ka küpalu petu.','Son muchísimas. Y siguen llegando.')]),[
    L(V,'La oferta sigue en pie. Pero les digo una cosa: el Corazón se enciende completo dentro de poco, con o sin firma.','(en castellano)')],F4([
    L('Küyen','Encendido completo... se tragaría toda el agua de aquí al mar.','(en castellano)'),
    L('Nawel','Fewla amuaiñ trafoafiel!','¡Entonces vamos ahora a romperlo!'),L('Kallfüray','Pu lof wüne. Tüfachi papel yeaiñ meli lof mew.','Los lofs primero. Llevemos este papel a cuatro lofs.')]),[
    Object.assign(L('','Pudawel, Ruka Choroy, Temukuyen, Külonko.','Ruka Pudawel, Ruka Choroy, Temukuyen y Külonko.'),{fx:()=>sfx('lvl')})]),()=>{const a=MAPS.l_temukuykuy.arrive;loadMap('l_temukuykuy',a[0],a[1])})}

/* ---------- 5 · four lofs answer ---------- */
const C8LOF={l_pudawel:{f:'c8_r1',n:'Ruka Pudawel',t:'ko',ls:()=>[L('Lonko','«Protección total». Papel azngey. Welu lewfü firmakelay.','«Protección total». El papel es bonito. Pero el río no firma.'),
    L('Lonko','Mapocho petu tremolelay. Kom küyen pemekefiyiñ, pichikeche engu.','El Mapocho todavía no está sano. Todos los meses vamos a verlo, con los niños.'),L('Lonko','May pilayaiñ. Ko mew kelluaiñ, fey kimiyiñ.','No diremos que sí. Con el agua sí ayudaremos: eso ya lo sabemos hacer.')]},
  l_rukachoroy:{f:'c8_r2',n:'Ruka Choroy',t:'kulliñ',ls:()=>[L('Werken','Cuarenta especies? Luan mülepey lista mew?','¿Cuarenta especies? ¿Está el guanaco en la lista?')].concat(F4([L('Wenuray','Mülelay. Choike ka mülelay.','No está. El choike tampoco.')]),[
    L('Werken','Feymew may pilayaiñ. Luan papel kimlay, frontera ka kimlay.','Entonces no diremos que sí. El guanaco no sabe de papeles ni de fronteras.'),L('Werken','Iñchiñ kulliñ kamañ ngeiñ. Chew amule kulliñ, fey inayafiyiñ.','Nosotros cuidamos animales. A donde vayan ellos, los seguiremos.')])},
  l_temukuykuy:{f:'c8_r3',n:'Temukuyen',t:'mawida',ls:()=>[L('Lonko','«Territorio administrado»... Kuyfi ka femngechi feypingerkeiñ.','«Territorio administrado»... Eso mismo nos dijeron antes.'),
    L('Lonko','Mawida müley kuyfi, feymew pino. Fewla koyam choyütuy.','Antes hubo monte; después, pinos. Ahora vuelven a brotar los robles.'),L('Lonko','May pilayaiñ. Mawida tukuaiñ ka tremümaiñ: tripantu mew, papel mew no.','No diremos que sí. Vamos a plantar monte y a criarlo: con años, no con papeles.')]},
  l_kulonko:{f:'c8_r4',n:'Külonko',t:'pelom',ls:()=>[L('Lonko','Tüfa mew küdawngelay dungu. Chillkatuwe pelom niey, Varela ñi kable mew.','Aquí la cosa no es tan fácil. La escuela tiene luz, por el cable de Varela.'),
    L('Lonko','Kable katrüngele, pichikeche dumiñ mew mülewey.','Si se corta el cable, los niños se quedan a oscuras.')].concat(F4([L('Küyen','Por eso no se puede romper nada. Hay que cambiarlo de manos.','(en castellano)')]),[
    L('Lonko','Fey. Papel mew may pilayaiñ. Pelom mew kelluaiñ: taiñ pu weche panel tukun kimi.','Eso. Al papel no le diremos que sí. Con la luz ayudaremos: nuestros jóvenes saben poner paneles.')])}};
const c8Said=()=>Object.values(C8LOF).filter(o=>S.flags[o.f]).length;
function c8Lofs(){const f=S.flags,o=C8LOF[CUR];if(!o||f.c8_done)return;const lk=ents.find(e=>e.id===CUR+'_lonko');if(!lk)return;const old=lk.talk;
  lk.talk=()=>{if(!f[o.f]){f[o.f]=1;sfx('ok');persist();return say(o.ls().concat([L('','('+o.n+': lladkülelay, welu «may» pilay.)','('+o.n+' respondió: '+c8Said()+' de 4.)')]),()=>c8LofBub())}
    if(CUR==='l_temukuykuy'&&c8Said()===4)return c8Trawun();
    if(CUR==='l_temukuykuy')return say([L('Lonko','Kake lof petu dungulay. Üngümaiñ.','Los otros lofs todavía no han hablado. Vamos a esperarlos.')]);old()};
  c8LofBub()}
function c8LofBub(){const o=C8LOF[CUR],lk=ents.find(e=>e.id===CUR+'_lonko');if(!o||!lk)return;lk.bub=!S.flags[o.f]||(CUR==='l_temukuykuy'&&c8Said()===4&&!S.flags.c8_done)?['!']:null}
const C8JOB=[['ko','Iney lewfü ñi ko kuydayay?','¿Quién va a cuidar el agua y el río?'],['mawida','Iney mawida kuydayay?','¿Quién va a cuidar el bosque?'],['pelom','Iney pelom kuydayay?','¿Quién se va a hacer cargo de la luz?'],['kulliñ','Iney kulliñ kuydayay?','¿Quién va a cuidar a los animales?']];
function c8Trawun(){say([L('','Temukuyen mew meli lof trawüy.','Cuatro lofs se reúnen en Temukuyen.'),L('Lonko','Kom «may pilayaiñ» piiñ. Welu «no» pin müten, fey pichi dungu müten.','Todos dijimos que no diremos que sí. Pero decir solamente «no» es poca cosa.'),L('Lonko','Varela ñi makina nüngele, iney chem kuydayay? Eymün allküfimün: feypimün.','Si le quitamos la máquina a Varela, ¿quién va a cuidar qué? Ustedes los escucharon: digan.')],()=>c8Assign(0))}
function c8Assign(i){if(i>=C8JOB.length)return c8End();const [t,m,es]=C8JOB[i],ks=Object.keys(C8LOF);
  choose({m,es},ks.map(k=>({m:C8LOF[k].n,v:k})),v=>{if(v===null)return c8Assign(i);const o=C8LOF[v];
    if(o.t===t){sfx('ok');return say([L(o.n,'May. Iñchiñ femaiñ.','Sí. Eso lo haremos nosotros.')],()=>c8Assign(i+1))}
    sfx('bad');say([L(o.n,'Iñchiñ ka dungu feypiyiñ. Duamtumün.','Nosotros dijimos otra cosa. Acuérdense.')],()=>c8Assign(i))},false,true)}
function c8End(){S.flags.c8_done=1;S.gear.pron=1;S.gold+=200;healAll();
  say([L('Lonko','Ko, mawida, pelom, kulliñ. Meli lof, meli küdaw.','Agua, bosque, luz, animales. Cuatro lofs, cuatro trabajos.')].concat(F4([L('Kallfüray','Kuyfi werken pron füw yekefuy. Kake antü kiñe pron nentukefuy, trawün akule wüla.','Antes el werken llevaba un cordón con nudos. Cada día desataba uno, hasta que llegaba el trawün.')]),[
    Object.assign(L('','Kiñe pron füw ka epu pataka ngülliw!','El cordón con nudos: +6 de vida y defensa +1 para todos. Y doscientos ngülliw.'),{fx:()=>sfx('lvl')}),
    L('Lonko','Meli pron niey. Meli pron ngewenole, kom amuaiñ mawida miñche.','Tiene cuatro nudos. Cuando no quede ninguno, iremos todos debajo de la cordillera.')],F4([
    L('Küyen','Cuatro días para entender esa máquina. Me sobra uno.','(en castellano)'),L('Nawel','Fewla kisu no amuaiñ. Kom iñchiñ.','Ahora no iremos solos. Iremos todos.')]),[
    L('','(Ñuke Mapu trepey · deumangeay)','(Capítulo 9, Ñuke Mapu despierta: en construcción.)')]),()=>{persist();c8LofBub()})}
function mainStep8(q){const f=S.flags;
  if(!f.c8_in)return q('Dr. Mercurio ñi laboratorio mew wiñomün: lig wülngiñ nülaymün.','Capítulo 8: vuelvan al laboratorio del Dr. Mercurio, en la mina de Puelmapu (al sur de Ruka Choroy). Küyen ya puede abrir la puerta blanca.');
  if(!c8Open()&&!f.free8){const n=5-c8Miss(),l=[n?'miren las maravillas del jardín y digan qué falta (quedan '+n+')':0,f.c8_napor?0:'busquen el yuyo que brotó entre las baldosas, al sureste'].filter(x=>x);return q('Tukukawe mew pemün: chem am ngelay?','Capítulo 8: '+l.join('; ')+'.')}
  if(!f.c8_trato)return q('Mirador mew Varela üngümeymünmew.','Capítulo 8: Varela los espera en el mirador, al este del jardín.');
  if(!f.free8)return q('Don Perfecto kintufimün mirador mew.','Capítulo 8: enfrenten a Don Perfecto en el mirador.');
  if(!f.c8_done){const l=Object.values(C8LOF).filter(o=>!f[o.f]).map(o=>o.n);return l.length?q('Varela ñi papel yemün meli lof mew.','Capítulo 8: lleven el papel de Varela a '+l.join(', ')+'.'):q('Temukuyen mew trawün müley.','Capítulo 8: vuelvan a Temukuyen para el trawün.')}
  return q('Ñuke Mapu trepeay.','Capítulo 9, Ñuke Mapu despierta: en construcción. Mientras tanto, hay juegos, encargos y lugares por conocer.')}
