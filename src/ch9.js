/* ============================================================
   CHAPTER 9 · ÑUKE MAPU TREPEY (Dec 24, 2026; story bible, "9 · Ñuke Mapu wakes"; Brandon's Act V)
   Varela starts the machine and the Great Silence spreads: no music, no colour, people open their mouths and no words come.  Each of the four
   allied lofs gets back the sentence it gave in Chapter 8.  Then everybody goes under the mountain.  The Heart is not smashed (schools
   and clinics live on it): four lofs work its four sides, Küyen turns it from taking to giving back, and the party chooses who holds the
   key.  Varela, afraid to lose it, puts on his suit.  He is not taken by Ñuke Mapu: he walks out of it, and stays to answer for it.
   The ending shows what the player did in the side quests; recovery is slow; Brandon's closing exchange ends the game.
   Küyen speaks only Mapudungun here.
   Flags: c9_sil, c9_w1..w4 (sentences returned), c9_woke, c9_guard, c9_ko/_mawida/_pelom/_kullin, c9_key ('a'|'b'), c9_ready, free9, c9_done.
   Every line of Mapudungun is a draft for review (docs/review_all.xlsx, tab 27).
   ============================================================ */
RFLAG.corazon9='free9';
Object.assign(ET,{varela:{name:'Varela',hp:1700,atk:41,xp:400,gold:[300,300],boss:1,bs:98,human:1,machine:1,shield:3,suitend:1}});

/* ---------- the maps ---------- */
const C9CAB={'5,4':0,'10,4':1,'15,4':2,'20,4':3,'25,4':4},C9ST={'6,4':'ko','29,4':'mawida','6,15':'pelom','29,15':'kullin'};
const C9VAT=[[3,2],[14,2],[21,2],[32,2],[11,14],[23,14],[31,7],[3,17],[17,18]];
function c9Down(){const W=34,H=14,g=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>x===0||y===0||x===W-1||y===H-1?'#':','));
  for(let x=0;x<W;x++)g[6][x]='=';for(let y=1;y<H-1;y++)g[y][29]='9';g[6][29]='G';for(const k in C9CAB){const [x,y]=k.split(',');g[y][x]='V'}for(const [x,y] of [[3,11],[13,10],[24,11],[8,1],[18,1]])g[y][x]='#';g[10][31]='C';return g.map(r=>r.join(''))}
function c9Heart(){const W=36,H=20,g=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>x===0||y===0||x===W-1||y===H-1?'#':','));
  for(let x=0;x<16;x++)g[10][x]='=';for(let y=4;y<17;y++){g[y][10]='=';g[y][25]='='}for(let x=10;x<26;x++){g[4][x]='=';g[16][x]='='}
  for(const k in C9ST){const [x,y]=k.split(',');g[y][x]='V'}for(let y=8;y<11;y++)for(let x=16;x<20;x++)g[y][x]='V';for(const [x,y] of C9VAT)g[y][x]='V';g[10][33]='C';return g.map(r=>r.join(''))}
Object.assign(MAPS,{
c9_bajada:{lv:[21,4],name:'Nagpan rüpü',g:{es:'La bajada: aquí se juntan los cables de todo Wallmapu'},floor:',',bg:'cave',song:'cave',pal:'ash',pave:1,trees:'koyam',region:'corazon9',rows:c9Down(),arrive:[2,6],
 edges:{left:{to:'c8_mirador',x:24,y:7},right:{to:'c9_corazon',x:1,y:10}},chests:{'31,10':'c9_c1'},signs:{},
 ents:[{kind:'enemy',x:12,y:8,party:['papelife','podador','papelife']},{kind:'enemy',x:21,y:8,party:['fbarril','koynawe']},{kind:'enemy',x:17,y:3,party:['plastikoche','barrilfotra']}]},
c9_corazon:{lv:[22,4],name:'Mapu ñi piuke',g:{es:'El Corazón del Nuevo Mundo, debajo de la cordillera'},floor:',',bg:'cave',song:'cave',pal:'ash',pave:1,trees:'koyam',region:'corazon9',rows:c9Heart(),arrive:[2,10],
 edges:{left:{to:'c9_bajada',x:32,y:6}},chests:{'33,10':'c9_c2'},signs:{},
 ents:[{kind:'enemy',x:18,y:12,fixed:1,party:['varela'],boss:1,flag:'free9',req:'c9_ready',pre:[
   L('Alejandro Varela','Treinta años. Treinta años me costó. No se la voy a entregar a gente que ni siquiera la quiere encendida.','(en castellano)'),
   L('Küyen','Chonglayay. Ka mollfüñ niey fewla, fey müten.','No se va a apagar. Ahora lleva otra sangre, nada más.'),
   L('Alejandro Varela','Sin mí, se mueren de sed. ¡Yo soy el que cuida!','(en castellano)'),
   L('Kallfüray','Allkütulaymi. Fewla femngechi pin: allkütunge.','Usted no escuchó. Ahora se lo digo así: escuche.')]}]}});
for(const k of ['c9_bajada','c9_corazon']){const m=MAPS[k];m.w=m.rows[0].length;m.h=m.rows.length;MAPROWS[k]=m.rows}
{const m=MAPS.c8_mirador,r=m.rows.map(q=>[...q]);r[7][m.w-1]='=';m.rows=r.map(q=>q.join(''));MAPROWS.c8_mirador=m.rows;
  m.edges.right={to:'c9_bajada',x:1,y:6,req:'c9_woke',reqMsg:()=>[L('','Doy miñche rüpü müley. Petu nürüfküley.','Un camino baja todavía más. Está cerrado.')]}}

/* ---------- the Great Silence ---------- */
const c9Silent=()=>!!(S&&S.flags.c9_sil&&!S.flags.c9_woke);
const C9LOF={
 l_pudawel:{f:'c9_w1',st:'ko',pre:'Kom küyen lewfü ...',es:'«Todos los meses, al río...»',o:[['pemekefiyiñ','lo vamos a ver',1],['pemekeeiñmew','él nos viene a ver'],['pemelafiyiñ','no lo fuimos a ver']],full:L('Lonko','Kom küyen lewfü pemekefiyiñ! ... Dungun! Ka dungun!','¡Todos los meses vamos a ver el río! ... ¡Hablé! ¡Hablé otra vez!')},
 l_temukuykuy:{f:'c9_w2',st:'mawida',pre:'Mawida tukuaiñ ka ...',es:'«Vamos a plantar monte y...»',o:[['tremaiñ','a crecer'],['tremümaiñ','a criarlo',1],['katrüaiñ','a cortarlo']],full:L('Lonko','Mawida tukuaiñ ka tremümaiñ. May. Fey pifun.','Vamos a plantar monte y a criarlo. Sí. Eso era lo que yo decía.')},
 l_kulonko:{f:'c9_w3',st:'pelom',pre:'Taiñ pu weche panel ... kimi.',es:'«Nuestros jóvenes saben ... los paneles.»',o:[['nentun','sacar'],['tukungen','ser puestos'],['tukun','poner',1]],full:L('Lonko','Taiñ pu weche panel tukun kimi! Allküymün, pichikeche?','¡Nuestros jóvenes saben poner paneles! ¿Oyeron, niños?')},
 l_rukachoroy:{f:'c9_w4',st:'kullin',pre:'Chew amule kulliñ, fey ...',es:'«A donde vayan los animales...»',o:[['inayafiyiñ','los seguiremos',1],['inayaeiñmew','ellos nos seguirán'],['ñamümafiyiñ','los perderemos']],full:L('Werken','Chew amule kulliñ, fey inayafiyiñ. Tañi nemül wiñotuy!','A donde vayan los animales, los seguiremos. ¡Volvieron mis palabras!')}};
const c9Words=()=>Object.values(C9LOF).filter(o=>S.flags[o.f]).length;
function c9Look(){cv.style.filter=c9Silent()&&!(C9LOF[CUR]&&S.flags[C9LOF[CUR].f])?'saturate(.18) brightness(.82) contrast(1.05)':''}
{const old=mapSong;mapSong=function(){if(S.flags.c9_sil&&!S.flags.c9_woke&&!(C9LOF[CUR]&&S.flags[C9LOF[CUR].f]))return 'ñüküf';if(CUR==='c9_corazon'&&S.flags.free9)return 'epew';return old.apply(this,arguments)}}
{const old=interact;interact=function(){const [dx,dy]=DV[P.dir],x=P.x+dx,y=P.y+dy,k=x+','+y,e=entAt(x,y);
  if(e&&e.kind==='npc'&&c9Silent()&&/^[lc]_|lof$/.test(CUR)&&!(C9LOF[CUR]&&(e.id===CUR+'_lonko'||S.flags[C9LOF[CUR].f]))){e.dir=OPP[P.dir];e.wait=Math.max(e.wait||0,90);
    return say([[L('','...','(Abre la boca, pero no le sale ninguna palabra.)'),L('','...','(Te mira y te toma la mano. No puede hablar.)'),L('','... ...','(Escribe algo en la tierra con un palo, y lo borra.)')][(x+y)%3]])}
  if(!e&&CUR==='c9_bajada'&&C9CAB[k]!==undefined)return c9Cable(C9CAB[k]);
  if(!e&&CUR==='c9_corazon'){if(C9ST[k])return c9Station(C9ST[k]);if(x>15&&x<20&&y>7&&y<11)return c9Console();if(C9VAT.some(v=>v[0]===x&&v[1]===y))return say([L('','Ko, pelom, dungu: kom tüfa mew elkay.','Agua, luz, palabras: aquí guardaba de todo.')])}
  return old.apply(this,arguments)}}
{const old=loadMap;loadMap=function(...a){const r=old.apply(this,a),f=S.flags;c9Look();
  if(f.c8_done&&!f.c9_woke){const o=C9LOF[CUR],lk=o&&ents.find(e=>e.id===CUR+'_lonko');
    if(lk&&(f.c9_sil||CUR==='l_temukuykuy')){const old2=lk.talk;lk.talk=()=>!f.c9_sil?c9Start():!f[o.f]?c9Word(o):old2();lk.bub=!f.c9_sil||!f[o.f]?['...']:null}}
  if(!CUR.startsWith('c9_'))return r;for(const e of ents)if(e.pre)e.pre=F4(e.pre);
  if(CUR==='c9_bajada'){if(f.c9_guard||f.free9)c8Gate();if(f.free9)ents=ents.filter(e=>e.kind!=='enemy');c3add('c9_g',{look:'guardia2',talk:()=>c9Guard(),bub:f.c9_guard?null:['!']},27,5)}
  if(CUR==='c9_corazon'&&f.c9_guard){for(const [k,look,fem,x,y] of [['ko','kuku',1,8,4],['mawida','lonko',0,27,4],['pelom','t_profe',1,8,15],['kullin','t_peni',0,27,15]])c3add('c9_'+k+'P',{look,fem,talk:()=>c9Ally(k),bub:f['c9_'+k]?null:['!']},x,y);
    if(f.free9)c3add('c9_var',{look:'t_varela',talk:()=>say([L('Alejandro Varela','Buenos días. Hoy me toca limpiar las rejillas del agua. ¿Sabía que cantan las ranas a esta hora?','(en castellano)')])},14,13)}
  return r}}

/* ---------- 1 · the last knot, and the silence ---------- */
function c9Start(){say(F4([L('Kallfüray','Kiñe pron müten mülewey.','Queda un solo nudo.')]).concat([L('Lonko','Fewla kom amuaiñ mawida miñche. Wüne feypian kiñe...','Ahora iremos todos debajo de la cordillera. Primero voy a decir una...'),
    Object.assign(L('Lonko','...','...'),{fx:()=>{S.flags.c9_sil=1;c9Look();AU.name=null;playSong('ñüküf');B2shake();persist()}}),
    L('','Ñüküf. Üñüm dungulay. Kürüf dungulay. Che dungulay.','Silencio. No canta un pájaro. No suena el viento. Nadie habla.')],F4([
    L('Nawel','... Chem rupay? Iñche pepi dungun. Eymün kay?','... ¿Qué pasó? Yo puedo hablar. ¿Y ustedes?'),
    L('Küyen','Varela ñi makina trekay. Kom ko, kom pelom, ka kom dungun yeniey.','La máquina de Varela arrancó. Se está llevando toda el agua, toda la luz, y también las palabras.'),
    L('Rayen','Welu iñchiñ kom allkütufiyiñ, tüfachi meli lof. Taiñ piuke mew mülewey ñi dungun.','Pero nosotros los escuchamos a todos, a estos cuatro lofs. Lo que dijeron sigue en nuestro corazón.'),
    L('Kallfüray','Fey wiñoleltuafiyiñ. Werken ngeiñ.','Entonces se lo vamos a devolver. Para eso somos werken.')])),()=>{const lk=ents.find(e=>e.id===CUR+'_lonko');if(lk){const o=C9LOF[CUR];lk.talk=()=>c9Word(o)}})}
function B2shake(){sfx('hurt');fade=16}
function c9Word(o){say([L('','...','(Mueve los labios. Falta una palabra.)')],()=>choose({m:o.pre,es:o.es},o.o.map(([m,g,ok])=>({m,g:gl(g),v:ok?1:0})),v=>{if(v===null)return;
  if(!v){sfx('bad');return say([L('','...','(Niega con la cabeza. No era eso lo que había dicho.)')])}
  S.flags[o.f]=1;sfx('lvl');c9Look();AU.name=null;playSong(mapSong());const n=c9Words();
  const lk=ents.find(e=>e.id===CUR+'_lonko');if(lk)lk.bub=null;
  say([o.full,L('','Kom lof ka dunguy!','¡Todo el lof vuelve a hablar! ('+n+' de 4)')].concat(n<4?[]:[
    L('Lonko','Chew iney rume allkütule, ñüküf pepi konlay.','Donde alguien escucha, el silencio no puede entrar.')].concat(F4([L('Küyen','Kom Wallmapu mew ka dungungey. Fewla mawida miñche!','En todo Wallmapu se vuelve a hablar. ¡Ahora, debajo de la cordillera!')])).concat([
    L('','Varela ñi mirador mew kiñe wülngiñ nülay. Meli lof küpaley.','En el mirador de Varela se abrió una puerta. Los cuatro lofs vienen en camino.')])),()=>{if(n===4){S.flags.c9_woke=1;c9Look();AU.name=null;playSong(mapSong())}persist();
      if(lk)lk.talk=()=>say([L(lk.who||'Lonko','Amupemün. Iñchiñ inaleaiñ.','Vayan. Nosotros vamos detrás de ustedes.')])})},true,true))}

/* ---------- 2 · the way down ---------- */
const C9CABT=[['Salmonera ñi kable. «Lodomar»','El cable de la salmonera: «Lodomar».','Lafkenche mapu wiñotuy. Kable angküley.','La tierra lafkenche volvió. Este cable está seco.'],['Pino ñi kable. «Pinorama»','El cable de los pinos: «Pinorama».','Koyam choyütuy tüfa ñi wente.','Encima de este ya brotan robles.'],['Fitruñ ñi kable.','El cable del humo.','Barón del Humo ñi kütral chongi.','El fuego del Barón ya se apagó.'],['Ko ñi kable. Doy fütra.','El cable del agua. Es el más grueso.','Sequía, Plástico... kom tüfa mew konkefuy.','La Sequía, el Plástico... todo entraba por aquí.'],['Pañilwe ñi kable. Karü.','El cable del metal. Está verde.','Mercurio ka Cardenillo ñi küdaw.','Obra de Mercurio y de Cardenillo.']];
function c9Cable(i){const t=C9CABT[i];say([L('',t[0],t[1]),L('',t[2],t[3])].concat(i===4?F4([L('Küyen','Kom kisuke wesa dungu, kiñe müten ngefuy.','Tantas cosas malas por separado, y era una sola.')]):[]))}
function c9Guard(){const f=S.flags,K='Guardia';if(f.c9_guard)return say([L(K,'Pasen. Yo no vi nada. Yo escuché, que es distinto.','(en castellano)')]);
  say([L(K,'Alto. ... No. Esperen. ¿Ustedes hablan?','(en castellano)'),L(K,'Anoche llamé a mi hija y no le salían las palabras. Ni a mí. Estuvimos así, callados, una hora.','(en castellano)')].concat(F4([
    L('Rayen','Fewla kay? Mütrümtuge.','¿Y ahora? Llámela otra vez.')]),[L(K,'... «Papá», dijo. ¡Dijo papá!','(en castellano)'),L(K,'Mari... mari mari. ¿Así se dice? Pasen. Que nadie más se quede callado.','(en castellano y mapudungun)')]),
    ()=>{f.c9_guard=1;c8Gate();sfx('door');persist();const e=ents.find(e=>e.id==='c9_g');if(e)e.bub=null;say([L('','Wülngiñ nülay. Furi mew meli lof akuy!','Se abre la puerta. ¡Detrás llegan los cuatro lofs!')])})}

/* ---------- 3 · the four sides of the Heart ---------- */
const c9Done=()=>Object.values(C9ST).filter(k=>S.flags['c9_'+k]).length;
const C9A={ko:{who:'Kuku',m:'Pudawel mew küpan. Ko tañi rüpü kimniey: iñche feypiafiñ, eymün nülamün.',es:'Vengo de Pudawel. El agua conoce su camino: yo se lo digo, ustedes abran.'},mawida:{who:'Lonko',m:'Mawida ñochi tremkey. Wüne pichikelu, fey wüla füchakelu.',es:'El monte crece despacio. Primero los chicos, después los grandes.'},
  pelom:{who:'Kimeltufe',m:'Külonko tuwün. Kom chillkatuwe pelom nieay, tüfa chongnole.',es:'Vengo de Külonko. Que todas las escuelas tengan luz, sin apagar esto.'},kullin:{who:'Werken',m:'Tüfa mew epu warangka corral müley. Kom kulliñ ñi dungun allkütunge, fey nülange.',es:'Aquí hay dos mil corrales. Escucha la voz de cada animal, y ábrele.'}};
function c9Ally(k){const a=C9A[k];say([L(a.who,a.m,a.es)].concat(S.flags['c9_'+k]?[L(a.who,'Dewi. Küme küdawiyiñ.','Ya está. Trabajamos bien.')]:[]))}
function c9Mark(k,ls){S.flags['c9_'+k]=1;sfx('lvl');buildLayers();persist();const e=ents.find(e=>e.id==='c9_'+k+'P');if(e)e.bub=null;
  say(ls.concat(c9Done()===4?F4([L('Küyen','Meli kellun dewi. Fewla iñche: Piuke mew küdawan.','Las cuatro partes están listas. Ahora yo: voy a trabajar en el Corazón.')]):[L('','('+c9Done()+'/4)','Van '+c9Done()+' de 4.')]))}
/* put four things in order; one mistake and it closes again */
function c9Order(k,q,es,seq,ok){const n=seq.length,pick=i=>{if(i>=n)return ok();const o=seq.map((s,j)=>({m:s[0],g:gl(s[1]),v:j,dis:j<i}));o.sort((a,b)=>h2(a.v,k.length,311)-h2(b.v,k.length,311));
    choose({m:i?'Fey wüla?':q,es:i?'¿Y después?':es},o,v=>{if(v===null)return;if(v===i){sfx('ok');return pick(i+1)}sfx('bad');say([L(C9A[k].who,seq[i][2],seq[i][3])])},true,true)};pick(0)}
function c9Station(k){const f=S.flags,a=C9A[k];if(f['c9_'+k])return say([L('','Küme amuley.','Funciona bien, y ya no quita nada.')]);
  if(k==='ko')return say([L(a.who,a.m,a.es)],()=>c9Order('ko','Ko chew wüne tripakey?','¿De dónde sale primero el agua?',[['Wüfko','el ojo de agua','Wüne wüfko. Mapu mew tripakey ko.','Primero el ojo de agua. El agua sale de la tierra.'],['Trayen','la cascada','Mawida mew nagkey: trayen.','Baja del cerro: la cascada.'],['Lewfü','el río','Trayen rupan mew, lewfü.','Después de la cascada, el río.'],['Lafken','el mar','Afpun mew lafken müley.','Al final está el mar.']],
    ()=>c9Mark('ko',[L('','Kom nor lewfü ka wallotuy. Dungutuy!','Todos los ríos derechos vuelven a dar vueltas. ¡Suenan otra vez!'),L('Kuku','Mari mari, ko. Wiñotuymi.','Mari mari, agua. Volviste.')])));
  if(k==='mawida')return say([L(a.who,a.m,a.es),L(a.who,'Kopiwe kake aliwen mew pürakey. Chukaw dumiñ mawida mew müten mongekey.','El copihue trepa en otros árboles. El chucao solo vive en el monte oscuro.')],()=>c9Order('mawida','Pütren mapu mew, chem wüne tremkey?','En la tierra quemada, ¿qué crece primero?',[['Külon','el maqui','Wüne külon: fey pichi llawfeñ elukey kakelu.','Primero el maqui: les da un poco de sombra a los demás.'],['Koyam','el roble','Külon ñi llawfeñ mew koyam tremkey.','A la sombra del maqui crece el roble.'],['Kopiwe','el copihue','Fey wüla kopiwe püray.','Después trepa el copihue.'],['Chukaw','el chucao','Dumiñngele, chukaw akuy.','Cuando ya está oscuro, llega el chucao.']],
    ()=>c9Mark('mawida',[L('','Cuarenta especies? Kom fün tripay fewla!','¿Cuarenta especies? ¡Ahora salen todas las semillas!'),L('Lonko','Iñche pelayan ñi fütra mawida ngen. Tañi pichikeche peay.','Yo no voy a ver el bosque grande. Lo van a ver mis nietos.')])));
  if(k==='kullin')return say([L(a.who,a.m,a.es)],()=>c9Voice(0));
  say([L(a.who,a.m,a.es),L('','(Kom ruka pelomtukunge.)','(Enciendan todas las casas. Al tocar una, cambian también las de al lado. En el teléfono: toquen la casa.)')],()=>playGame(lightsGame(r=>{if(!r)return;c9Mark('pelom',[L('','Kom ruka pelom niey. Varela ñi kable mew no: antü mew.','Todas las casas tienen luz. No por el cable de Varela: por el sol.'),L('Kimeltufe','Chillkatuwe mew petu pelom müley! Iney no rume dumiñ mew mülewelay.','¡En la escuela sigue la luz! Nadie quedó a oscuras.')])})))}
const C9V=[['«Tregül! Tregül!»','«¡Tregül! ¡Tregül!»','Tregül','queltehue'],['«Kongkong... kongkong...»','«Kongkong... kongkong...»','Kongkong','búho'],['«Chukaw! Chukaw!»','«¡Chukaw! ¡Chukaw!»','Chukaw','chucao'],['Dungulay. Welu trufür mew ñi namun pengey.','No dice nada. Pero en el polvo se ven sus huellas.','Pangi','puma']];
function c9Voice(i){if(i>=C9V.length)return c9Mark('kullin',[L('','Kom malal nülay. Fentren kulliñ tripay!','Se abren todos los corrales. ¡Salen miles de animales!'),L('Werken','Pangi ka tripay. Leliafimün müten: fey kimi ñi rüpü.','El puma también sale. Solo mírenlo: él conoce su camino.')]);
  const q=C9V[i],o=C9V.map((r,j)=>({m:r[2],g:gl(r[3]),v:j}));o.sort((a,b)=>h2(a.v,i,317)-h2(b.v,i,317));
  choose({m:'Iney am? '+q[0],es:'¿Quién es? '+q[1]},o,v=>{if(v===null)return;if(v===i){sfx('ok');return c9Voice(i+1)}sfx('bad');say([L('Werken','No. Üñüm kisu ñi üy feypikey: allkütunge.','No. El pájaro dice su propio nombre: escucha.')],()=>c9Voice(i))},true,true)}
/* the light: a small village of nine houses */
function lightsGame(done){const n=3,on=Array(9).fill(1),press=i=>{const x=i%n,y=Math.floor(i/n);for(const [a,b] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X>=0&&Y>=0&&X<n&&Y<n)on[Y*n+X]^=1}};
  let cu=4,rep=0,win=0,mv=0;{const c=[0,1,2,3,4,5,6,7,8].sort(()=>Math.random()-.5).slice(0,3+rnd(2));for(const i of c)press(i);if(on.every(q=>q))press(4)}
  return {on,press,song:'epew',a(){if(win)return;press(cu);mv++;sfx('move');if(on.every(q=>q)){win=80;sfx('lvl')}},
   tick(){this.t++;if(win){if(--win===0)endGame(()=>done(true));return}const d=held.right?1:held.left?-1:held.down?3:held.up?-3:0;if(!d){rep=0;return}if(rep-->0)return;rep=13;const x=cu%n+(Math.abs(d)===1?d:0),y=Math.floor(cu/n)+(Math.abs(d)===3?d/3:0);if(x>=0&&x<n&&y>=0&&y<n){cu=y*n+x;sfx('move')}},
   tap(x,y){for(let i=0;i<9;i++)if(Math.abs(x-58-(i%n)*70)<30&&Math.abs(y-70-Math.floor(i/n)*46)<23){cu=i;return this.a()}},   /* a finger on a house */
   quit(){endGame(()=>done(false))},
   draw(c){const im=PBGI.field;if(im&&im.complete&&im.naturalWidth)c.drawImage(im,Math.round((LW-400)/2),0);R(c,0,0,LW,LH,'rgba(8,10,34,.72)');for(let i=0;i<46;i++)if((frame+i*17)%90<74)R(c,(i*59)%LW,(i*31)%74,1,1,i%5?'#c8d4ff':'#ffffff');
     for(let i=0;i<9;i++){const x=i%n,y=Math.floor(i/n);for(const [a,b] of [[1,0],[0,1]])if(x+a<n&&y+b<n){const q=on[i]&&on[(y+b)*n+x+a];for(let k=0;k<10;k++)R(c,58+x*70+(a?k*7:0),72+y*46+(b?k*4.6:0),a?5:2,b?3:2,q?'#ffe27a':'#3a4460')}}
     for(let i=0;i<9;i++){const x=58+(i%n)*70,y=72+Math.floor(i/n)*46,l=on[i];if(l){ell(c,x,y,25,19,'rgba(255,220,110,.16)');ell(c,x,y,18,14,'rgba(255,220,110,.2)')}
       R(c,x-14,y-3,28,16,'#14100c');R(c,x-13,y-2,26,14,l?'#8a6238':'#3a3034');c.fillStyle='#14100c';c.beginPath();c.moveTo(x-19,y-2);c.lineTo(x,y-19);c.lineTo(x+19,y-2);c.fill();c.fillStyle=l?'#b08a4c':'#4a4448';c.beginPath();c.moveTo(x-16,y-3);c.lineTo(x,y-17);c.lineTo(x+16,y-3);c.fill();
       R(c,x-10,y+1,6,6,'#14100c');R(c,x-9,y+2,4,4,l?'#fff0a0':'#1c2030');R(c,x+3,y+1,7,11,'#14100c');R(c,x+4,y+2,5,10,l?'#ffd060':'#241c20');R(c,x+6,y-14,8,3,'#14100c');R(c,x+7,y-13,6,1,l?'#6ab0ff':'#2c3850');
       if(i===cu&&!win){const p=Math.floor(frame/10)%2;for(const [a,b] of [[-22,-21],[18,-21],[-22,13],[18,13]]){R(c,x+a-p*(a<0?1:-1),y+b,4,1,'#ffffff');R(c,x+a+(a<0?0:3)-p*(a<0?1:-1),y+b+(b<0?0:-3),1,4,'#ffffff')}}}
     gTxt(win?'Kom ruka pelomi!':'Pelom',LW/2,24,'#ffe890',17);gTxt(on.filter(q=>q).length+'/9',LW/2,LH-14,'#e8ecff',13)}}}

/* ---------- 4 · who holds the key ---------- */
function c9Console(){const f=S.flags;
  if(f.free9)return say([L('','Piuke ñochi trekay. Mollfüñ reke, ko reke.','El Corazón late despacio. Como la sangre, como el agua.')]);
  if(f.c9_ready)return say([L('','Varela!','¡Varela!')]);
  if(c9Done()<4)return say(F4([L('Küyen','Trafolayafiyiñ! Tüfa chongle, meli lawentuwe ka küla chillkatuwe dumiñ mew mülewey.','¡No la vamos a romper! Si esto se apaga, cuatro postas y tres escuelas quedan a oscuras.'),L('Küyen','Wüne meli kellun: ko, mawida, pelom, kulliñ.','Primero las cuatro partes: el agua, el bosque, la luz y los animales.')]));
  say(F4([L('Küyen','Pemün. Fentren tripantu nüy müten. Fewla... wülay.','Miren. Tantos años solamente tomó. Ahora... va a dar.'),L('Nawel','Chumngechi kimürkeymi kom tüfa mapudungun mew?','¿Y desde cuándo sabes decir todo esto en mapudungun?'),L('Küyen','Eymün mew. Allkütukefun.','Por ustedes. Yo iba escuchando.'),L('Küyen','Kiñe dungu müten müley: iney llafe nieay?','Queda una sola cosa: ¿quién va a tener la llave?')]),()=>c9Key([]))}
function c9Key(done){const f=S.flags;choose({m:'Iney llafe nieay?',es:'¿Quién va a tener la llave?'},[
  {m:'Meli llafe, meli lof. Kom mür pile müten, amuay.',g:gl('Cuatro llaves, una en cada lof. Solo se mueve si las cuatro quieren.'),v:'a'},
  {m:'Ñochi chongümafiyiñ, kom mapu kisu ñi pelom nieay wüla.',g:gl('La apagamos de a poco, hasta que cada lugar tenga su propia luz.'),v:'b'},
  {m:'Küyen nieay: fey doy kimi.',g:gl('Que la tenga Küyen: ella es la que más sabe.'),v:'c',dis:done.includes('c')}],v=>{if(v===null)return;
  if(v==='c')return say(F4([L('Küyen','Iñche no. «Iñche doy kimün», fey pikefuy Varela ka.','Yo no. «Yo sé más»: eso mismo decía Varela.')]),()=>c9Key(['c']));
  f.c9_key=v;f.c9_ready=1;sfx('lvl');persist();say((v==='a'?[L('Lonko','Trawün mew küme dunguaiñ. Küdawngeay, welu küme küdaw ngeay.','Vamos a tener que ponernos de acuerdo. Será trabajo, pero buen trabajo.')]:[L('Lonko','Küla tripantu, kechu tripantu... Ñochi, welu norkechi.','Tres años, cinco años... Despacio, pero bien hecho.')]).concat([
    Object.assign(L('','Mapu nengümüy!','¡Tiembla la tierra!'),{fx:()=>{sfx('hurt');fade=16}}),L('Alejandro Varela','¡Aléjense de ella!','(por los altoparlantes, en castellano)')]),()=>tRise())},true,true)}
{const old=openChest2;openChest2=function(x,y,what){const T9={c9_c1:()=>{S.items.lawen+=5;S.items.mudai+=5;return L('','Kechu lawen ka kechu mudai!','Cinco lawen y cinco mudai.')},c9_c2:()=>{S.items.merken+=6;S.items.charki+=6;return L('','Kayu merkeñ ka kayu charki!','Seis merkeñ y seis charki.')}};
  if(T9[what]){sfx('lvl');return say([T9[what]()])}return old(x,y,what)}}

/* ---------- pictures ---------- */
const C9PIC={};
function c9HeartPic(n){const K='h'+n;if(C9PIC[K])return C9PIC[K];return C9PIC[K]=hiC(84,92,(c,w,h)=>{const O='#10141a',cx=84,cy=78,t=n/4,mix=(a,b)=>{const p=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)),A=p(a),B1=p(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B1[i]-v)*t)).join()+')'};
  ell(c,84,172,76,10,'rgba(0,0,0,.35)');for(let i=0;i<7;i++){const x=20+i*21;c.strokeStyle=O;c.lineWidth=11;c.beginPath();c.moveTo(x,174);c.quadraticCurveTo(x,132,cx+(x-cx)*.5,112);c.stroke();c.strokeStyle=['#7a3a2a','#3a6a4a','#5a5a62','#2a6a9a','#4a8a72','#8a6a2a','#5a5a62'][i];c.lineWidth=7;c.stroke();c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;c.stroke()}
  R(c,30,150,108,26,O);R(c,33,153,102,20,'#8a989c');R(c,33,153,102,5,'#dce8e8');for(let i=0;i<8;i++)R(c,40+i*12,163,6,5,i%2?'#28c098':'#3a4a50');
  ell(c,cx,cy,68,66,O);ell(c,cx,cy,64,62,mix('#0c5a54','#2c5a24'));ell(c,cx-4,cy-5,56,54,mix('#1a8a7a','#4a8a34'));ell(c,cx-10,cy-12,42,40,mix('#3ac8b0','#8ac04c'));ell(c,cx-16,cy-19,24,22,mix('#a0f8e8','#e8f090'));ell(c,cx-21,cy-25,10,8,'#ffffff');
  for(const a of [-.9,-.3,.3,.9]){c.strokeStyle=O;c.lineWidth=6;c.beginPath();c.ellipse(cx,cy,Math.abs(Math.sin(a))*64+2,63,0,a>0?-Math.PI/2:Math.PI/2,a>0?Math.PI/2:Math.PI*1.5);c.stroke();c.strokeStyle='#c8d8da';c.lineWidth=2.6;c.stroke()}
  for(const y of [-26,26]){c.strokeStyle=O;c.lineWidth=6;c.beginPath();c.ellipse(cx,cy+y,58,10,0,0,Math.PI);c.stroke();c.strokeStyle='#c8d8da';c.lineWidth=2.6;c.stroke()}
  for(let i=0;i<n*22;i++){const a=h2(i,1,321)*6.28,r=60+h2(i,2,321)*8,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;ell(c,x,y,6,4.4,'#16300e');ell(c,x,y,4.6,3.2,['#3a7a30','#5a9a40','#7ab850'][i%3]);if(i%6===0)ell(c,x,y-2,2.6,2.4,i%12?'#f8d83a':'#d83a30')}})}
function c9StPic(k,ok){const K=k+(ok?1:0);if(C9PIC[K])return C9PIC[K];const O='#10141a';return C9PIC[K]=hiC(30,36,(c,w,h)=>{ell(c,30,68,26,4,'rgba(0,0,0,.3)');R(c,6,40,48,28,O);R(c,8,42,44,24,'#8a989c');R(c,8,42,44,5,'#dce8e8');for(let i=0;i<4;i++)R(c,14+i*9,54,6,6,ok?'#8ae060':'#c84a38');R(c,8,6,44,34,O);R(c,11,9,38,28,'#0c2028');
  if(k==='ko'){for(let i=0;i<4;i++){c.strokeStyle=ok?'#58c0f8':'#4a6070';c.lineWidth=3;c.beginPath();for(let x=0;x<34;x+=2)c.lineTo(13+x,14+i*6+(ok?Math.sin(x/4+i)*2.4:0));c.stroke()}}
  if(k==='mawida'){for(const [x,s] of ok?[[18,9],[30,13],[41,8]]:[[30,5]]){R(c,x-1,30-s,3,s+5,'#7a4a28');ell(c,x,28-s,s*.7,s*.65,'#2c5a24');ell(c,x-1,27-s,s*.5,s*.45,'#6aa844')}}
  if(k==='pelom'){ell(c,30,22,11,11,ok?'#c88a20':'#2c3440');ell(c,30,22,9,9,ok?'#ffe070':'#3c4654');if(ok)ell(c,28,19,4,3.6,'#ffffff')}
  if(k==='kullin'){for(let i=0;i<(ok?0:5);i++)R(c,14+i*7,12,2,22,'#c8d0d4');const m=ok?'#e8c078':'#6a5a48';ell(c,28,25,9,5,m);ell(c,38,20,4,4,m);R(c,22,28,2,7,m);R(c,33,28,2,7,m);R(c,39,14,2,4,m)}})}
function c9CabPic(i){const K='c'+i;if(C9PIC[K])return C9PIC[K];const col=['#b86a5a','#4a7a3a','#8a8a92','#3a88c8','#4a9a80'][i],O='#10141a';return C9PIC[K]=hiC(22,58,(c,w,h)=>{ell(c,22,111,18,4,'rgba(0,0,0,.3)');for(const [x,l] of [[8,9],[18,11],[30,9]]){R(c,x-1,0,l+2,112,O);R(c,x,0,l,112,'#2a2e36');R(c,x+1,0,l-3,112,x===18?col:'#4a505c');R(c,x+2,0,2,112,'rgba(255,255,255,.28)')}for(const y of [20,58,94]){R(c,4,y,37,9,O);R(c,6,y+2,33,5,'#a8b4b8');R(c,6,y+2,33,1,'#eef6f6')}})}
{const old=buildLayers;buildLayers=function(){old.apply(this,arguments);if(!M||!PROPS||!CUR.startsWith('c9_'))return;for(let i=PROPS.length-1;i>=0;i--)if(PROPS[i].board)PROPS.splice(i,1);
  if(CUR==='c9_bajada')for(const k in C9CAB){const [x,y]=k.split(',').map(Number);PROPS.push({y:y+.9,cvs:c9CabPic(C9CAB[k]),dx:x*T-3,dy:(y+1)*T-58})}
  else{for(const k in C9ST){const [x,y]=k.split(',').map(Number);PROPS.push({y:y+.9,cvs:c9StPic(C9ST[k],S.flags['c9_'+C9ST[k]]),dx:x*T-7,dy:(y+1)*T-36})}C9VAT.forEach(([x,y],i)=>PROPS.push({y:y+.9,cvs:vatPic(i),dx:x*T-2,dy:(y+1)*T-46}));PROPS.push({y:10.9,cvs:c9HeartPic(S.flags.free9?4:c9Done()),dx:16*T-10,dy:11*T-90})}}}

/* ---------- 5 · Varela ---------- */
BOSSARG.varela=[
  {m:'¡Yo soy el que cuida! ¡Sin mí se mueren de sed!',es:'(en castellano)',o:[
    {m:'Ko eymi tami küdaw no. Eymi küpanolu, dewma mülefuy.',es:'El agua no es obra tuya. Antes de que tú llegaras, ya estaba.',ok:1},{m:'Feley, ko duamkeiñ.',es:'Es verdad, necesitamos agua.',re:'¿Ven? ¡Me necesitan!',reEs:'(en castellano)'},{m:'Pütokolayaiñ, fey müten.',es:'No tomaremos, y ya está.',re:'Eso no es un plan, joven.',reEs:'(en castellano)'}]},
  {m:'¡Yo les iba a guardar su lengua! ¡En un archivo, para siempre!',es:'(en castellano)',o:[
    {m:'Chew müley tüfachi archivo?',es:'¿Dónde está ese archivo?',re:'En un servidor. Con contraseña.',reEs:'(en castellano)'},{m:'Taiñ kewün archivo mew mongekelay: wün mew mongekey.',es:'Nuestra lengua no vive en un archivo: vive en la boca.',ok:1},{m:'Chaltu may.',es:'Gracias.',re:'¡De nada! ¡Firmen aquí!',reEs:'(en castellano)'}]},
  {m:'¡Una madre no pregunta! ¡Una madre sabe!',es:'(en castellano)',o:[
    {m:'Eymi ñuke ngelaymi.',es:'Tú no eres madre.',re:'¡Es una metáfora!',reEs:'(en castellano)'},{m:'Tañi ñuke rume ramtukey.',es:'Mi mamá pregunta muchísimo.',re:'¿Ah, sí? ... ¿Y qué pregunta?',reEs:'(en castellano)'},{m:'Ñuke allkütukey. Ñüküf mew chem allküymi?',es:'Una madre escucha. ¿Qué oíste en el silencio?',ok:1}]}];
const C9HELP=[
  ['Kuku: «Ko, küpange!»','La kuku de Pudawel suelta el agua limpia: todos se recuperan (+22).',()=>{for(const id of S.party){const m=S.pm[id];if(m.hp>0)m.hp=Math.min(maxHP(id),m.hp+22)}sfx('heal')}],
  ['Kimeltufe: «Pelom!»','La profesora de Külonko enciende todas las luces: Varela queda deslumbrado y débil.',e=>{e.weak=Math.max(e.weak,2);B.flash=8;sfx('lvl')}],
  ['Lonko: «Mawida tremüy!»','Las raíces de Temukuyen suben por el traje: +2 de newen.',()=>{S.sp=Math.min(SPMAX,(S.sp||0)+2);sfx('cast')}],
  ['Werken: «Kulliñ rupape!»','Pasa una tropilla de guanacos: el traje pierde contaminación (-45).',e=>{e.hp=Math.max(1,e.hp-45);e.hit=14;B.shake=12;sfx('hurt')}]];
Object.assign(SBA,{varela(e,T,ls){
  if(B.turn%2===0){B.c9h=(B.c9h||0);const h=C9HELP[B.c9h++%4];ls.push(Object.assign(L('',h[0],h[1]),{fx:()=>h[2](e)}))}                      /* the lofs answer every other round */
  if(B.turn%4===3)return sbAll(e,T,.9,'Varela ñi makina kom ko witrafi!','¡El traje de Varela les tira encima un río derecho!',ls);
  if(B.turn%5===4&&e.shield<3&&e.seals){e.shield++;e.seals.push('p');ls.push(L(e.label,'¡Otro convenio! ¡Letra más chica!','(en castellano) (+1 papel)'));return true}
  if(B.turn%6===5)return sbHeal(e,26,'Varela ñi makina ko pütokoy.','El traje bebe del Corazón (recupera 26).',ls,'#90f8d8')}});
{const old=battleArea;battleArea=function(){return CUR.startsWith('c9_')?'corazon':old()}}
/* he is not taken: the suit stays behind and becomes a tree-covered thing; the man walks out */
const C9END=[['Varela ñi makina chongi. Nülay.','El traje de Varela se apaga. Se abre.'],['Napor, kopiwe, külon püray fey mew.','Le suben el yuyo, el copihue y el maqui.'],['Üñüm konpay. Ka ülkantuy!','Entran los pájaros. ¡Y vuelven a cantar!'],['Ñuke Mapu makina müten nüfi. Wentru tripay, namuntu.','Ñuke Mapu toma solamente la máquina. El hombre sale caminando.']];
const WEND={varela:{on:e=>{e.wild=1},l:C9END}};
{const old=bossStage;bossStage=function(cb){const fb=B.en.find(e=>ET[e.t].suitend&&e.dead&&!e.taken);if(!fb||ENDKEY[fb.t])return old.apply(this,arguments);
  fb.taken=1;fb.dead=false;fb.hp=0;const hold=ms=>{const a=active;if(!a)return;const f=a.a.bind(a),g=a.b.bind(a);a.a=()=>{};a.b=()=>{};setTimeout(()=>{a.a=f;a.b=g},ms)};
  if(typeof atbModal==='function'&&B.atb)atbModal();
  say(WEND[fb.t].l.map(([m,es],i)=>Object.assign(L('',m,es),{fx:()=>{if(!i){WEND[fb.t].on(fb);B.shake=8}sfx(['cast','heal','lvl','lvl'][i]);if(i<3)hold(2300)}})),()=>{fb.dead=true;fb.fadeT=1;victory()})}}
function postBoss9(){const f=S.flags,V='Alejandro Varela';f.free9=1;healAll();loadMap('t_longko',10,8,true);
  say([L(V,'... Está cantando algo. ¿Qué es eso?','(en castellano)')].concat(F4([L('Rayen','Chukaw. Kom antü ülkantukey. Eymi allkükelafuymi.','Un chucao. Canta todos los días. Usted no lo oía.')]),[
    L(V,'Treinta años arreglando el mundo, y nunca le pregunté nada.','(en castellano)')],F4([
    L('Nawel','Ka kom tami papel eluaymi: lewfü ñi papel, mapu ñi papel. Waria mew ka lof mew dunguaymi.','Y va a entregar todos sus papeles: los del río y los de la tierra. Va a responder en la ciudad y en los lofs.'),]),[
    L(V,'Sí. ... Y después, si me dejan, quisiera ayudar. En lo que me digan.','(en castellano)'),
    L('Kuku','Ko ñi malal liftungekey pu liwen. Kayu hora mew.','Las rejillas del agua se limpian en la mañana. A las seis.')]),()=>c9Finale())}

/* ---------- 6 · the ending ---------- */
const c9Q=id=>S.flags['q:'+id]===2,c9Helped=()=>Object.keys(QUESTS).filter(c9Q).length;
function c9Finale(){const f=S.flags,go=(k,ls,cb)=>{const a=(MAPS[k].arrive)||[Math.floor(MAPS[k].w/2),Math.floor(MAPS[k].h/2)];loadMap(k,a[0],a[1],true);say(ls,cb)};
  go('l_pudawel',[L('','Kayu küyen rupay.','Pasan seis meses.'),L('','Mapocho petu pichi karüley. Welu kiñe challwa pengey.','El Mapocho todavía está un poco verde. Pero ya vieron un pez.')],()=>
  go('l_temukuykuy',[L('','Kiñe tripantu rupay. Koyam kiñe metro ngey: pichikeche ñi trür.','Pasa un año. Los robles miden un metro: lo mismo que los niños.')].concat(c9Q('palin')?[L('','Kechu lof ka palikantuy. Tüfachi rupa Temukuyen wewi.','Los cinco lofs vuelven a jugar palin. Esta vez gana Temukuyen.')]:[]),()=>
  go('l_kulonko',[L('',f.c9_key==='a'?'Meli llafe müley. Küla rupa «may» piyngün; kiñe rupa «no».':'Piuke doy ñochi trekay. Kom küyen ka kiñe lof kisu ñi pelom niey.',f.c9_key==='a'?'Hay cuatro llaves. Tres veces dijeron que sí, y una vez que no.':'El Corazón late cada vez más lento. Cada mes, otro lof tiene su propia luz.')]
    .concat(c9Q('ul')?[L('','Pun mew radio dunguy: «Petu mongeleiñ».','De noche habla la radio: «Todavía estamos vivos».')]:[]).concat(c9Q('uy')?[L('','Lote ngewelay: Koyamentu, Lamekura, Ligmapu, Luanko, Fitruñko.','Ya no hay lotes: Koyamentu, Lamekura, Ligmapu, Luanko, Fitruñko.')]:[]),()=>
  go('l_rukachoroy',[L('','Luan rupay, frontera ramtulay.','Pasan los guanacos, sin preguntar por la frontera.')].concat(c9Q('foto')?[L('','Chillkatuwe mew kiñe album: we foto müley, epu pichi pangi.','En la escuela hay un álbum con una foto nueva: dos cachorros de puma.')]:[])
    .concat([c9Helped()>=8?L('','Kom Wallmapu mew che kelluwi. Fentren küdaw petu müley, welu kom küdawingün.','En todo Wallmapu la gente se ayuda. Queda mucho por hacer, pero lo hacen entre todos.'):L('','Fentren küdaw petu müley. Kiñeke lof petu üngümküley.','Queda muchísimo por hacer. Algunos lofs todavía esperan.')]),()=>
  go('lof',[L('','Wiñotuyngün lafken inaltu.','Y ellos vuelven a la orilla del mar.')].concat([
    L('Nawel','Iñche rakiduamkefun: Ñuke Mapu montulafiyiñ, pikefun.','Yo creía que teníamos que salvar a Ñuke Mapu.'),L('Rayen','Fewla kay?','¿Y ahora?'),
    L('Nawel','Fewla kimün. Kimaiñ chumngechi taiñ mongeleal fey iñchiñ.','Ahora entiendo. Tenemos que aprender a vivir con ella.')]),()=>playGame(creditsGame(()=>{f.c9_done=1;persist();showBanner('Petu mongeleiñ',glossOn()?'Todavía estamos vivos':'');
      say([L('','Wallmapu nülaküley: dungu, awkantun, ka ruka petu müley.','Wallmapu sigue abierto: quedan encargos, juegos y lugares por conocer.')])})))))))}
function creditsGame(done){const l=[['Petu Mongeleiñ',22,'#ffe890'],['Mapu ñi mütrüm',14,'#d8e4ff'],0,['Dewmafe',11,'#a8c0e0'],['Brandon M. A. Rogers',16,'#ffffff'],0,['Mapuche ñi pin',11,'#a8c0e0'],['@frases.mapuzungun',15,'#ffffff'],0,...Object.keys(MEMBERS).filter(inRoster).map(k=>[MEMBERS[k].name,14,'#ffffff']),0,['Lleulleu · Temukuyen · Rüpükura',13,'#e0f0d8'],['Külonko · Ruka Choroy · Ruka Pudawel',13,'#e0f0d8'],0,['Chaltu may, pu mapudungufe',14,'#ffe890'],0,0,['Petu mongeleiñ.',20,'#ffe890']];
  const H=l.length*17+LH;let off=0;const bg=new Image();bg.src=TITLEBG;
  return {song:'intro',a(){off+=60},quit(){off+=400},tick(){this.t++;off+=.42;if(off>H-40)endGame(done)},
   draw(c){if(bg.complete&&bg.naturalWidth){const s=Math.max(LW/bg.naturalWidth,LH/bg.naturalHeight),w=bg.naturalWidth*s,h=bg.naturalHeight*s;c.drawImage(bg,(LW-w)/2,(LH-h)/2,w,h)}R(c,0,0,LW,LH,'rgba(8,10,28,.45)');
     const al=Object.keys(MEMBERS).filter(inRoster);al.forEach((id,i)=>{const x=((frame*.35+i*30)%(LW+60+Math.max(0,al.length*30-LW)))-30;drawChar(c,MEMBERS[id].look,Math.round(x),LH-26+(i%2)*4,'right',Math.floor(frame/8+i)%4)});
     l.forEach((r,i)=>{if(!r)return;const y=LH-20+i*17-off;if(y>14&&y<LH-34)gTxt(r[0],LW/2,y,r[2],r[1])})}}}
function mainStep9(q){const f=S.flags;
  if(!f.c9_sil)return q('Temukuyen mew lonko dungunge.','Capítulo 9: queda un solo nudo en el pron füw. Hablen con el lonko de Temukuyen.');
  if(!f.c9_woke){const N={l_pudawel:'Ruka Pudawel',l_temukuykuy:'Temukuyen',l_kulonko:'Külonko',l_rukachoroy:'Ruka Choroy'};return q('Meli lof ñi nemül wiñoltumün.','Capítulo 9: el Gran Silencio. Devuélvanles sus palabras a los cuatro lofs: '+Object.keys(C9LOF).filter(k=>!f[C9LOF[k].f]).map(k=>N[k]).join(', ')+'.')}
  if(!f.c9_guard)return q('Varela ñi mirador mew nagmün.','Capítulo 9: bajen desde el mirador de Varela (en el jardín, detrás de la puerta blanca de la mina).');
  if(!f.c9_ready)return q('Piuke ñi meli kellun küdawmün.',c9Done()<4?'Capítulo 9: trabajen con los cuatro lofs en el Corazón: agua, bosque, luz y animales ('+c9Done()+' de 4).':'Capítulo 9: Küyen está lista. Vayan al Corazón, en el centro.');
  if(!f.free9)return q('Mongelechi ruka püramün.','Capítulo 9: suban la torre viva desde el Corazón. '+(!f.t_wun?'La boca: despierten a los cinco dormidos.':!f.t_c1?'Trepen por afuera.':!f.t_ponon?'Los pulmones: suelten los cuatro vientos.':!f.t_c2?'Sigan trepando.':!f.t_nge?'Los ojos: duerman a los tres ojos chicos.':!f.t_c3?'El último tramo, hasta el techo.':'Varela está en el techo.'));
  return q('Petu mongeleiñ.','La historia terminó, pero Wallmapu sigue abierto: hay encargos, juegos y lugares por conocer.')}
