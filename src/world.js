/* ============================================================
   WALLMAPU · the open world
   The world map (tiles in src/worldrows.js, made by tools/wallmapu.py) links the lofs. Players choose the order:
   each territory has its own story, and these open the rest of the map:
   - community permission (the Nagche werken asks who you are),
   - a party member's skill (Nawel's strength, Llankapan's reading, Rayen's lawen),
   - words of power and the animals (Ñüküfkülen, the pangi, the chiñe, the ñamku),
   - freeing a territory (the coast's sludge goes, the forestry's gate opens).
   Every new line of Mapudungun here is a draft for review (docs/review_all.xlsx).
   ============================================================ */
MAPS.wallmapu={name:'Wallmapu',g:{es:'El territorio mapuche'},floor:',',bg:'field',song:'epew',region:'wallmapu',world:1,trees:'mawida',
 enter:{'13,26':{to:'lof',x:1,y:8,dir:'right'},'20,12':{to:'nlof',x:1,y:8,dir:'right'}},
 signs:{'12,26':[L('','Lof Kallfülafken','Comunidad Kallfülafken, en la costa (lafkenche)')],
   '19,31':[L('','SALMONERA LODOMAR · PROPIEDAD PRIVADA','(El cartel está en castellano.)')],
   '32,7':[L('','FORESTAL PINORAMA · PROHIBIDO EL PASO','(El cartel está en castellano.)'),L('','Trewa mew kuñiwküley.','Lo cuidan perros.')],
   '37,25':[L('','Temuko · Wenteche mapu','Temuco, en tierra wenteche')]},
 chests:{'13,21':'w_log','25,32':'w_menoko','44,15':'w_pewen','10,39':'w_cove','32,4':'w_camp','9,14':'w_beach','33,42':'w_pit'},
 gates:{
  '17,21':{kind:'log',need:{member:'nawel'},flag:'g_log',
    no:[L('','Kiñe koyam trantuy rüpü mew. Fütra newen duamküley.','Un roble caído cierra el sendero. Se necesita mucha fuerza.')],
    ok:[L('Nawel','Iñche nentuafiñ. Ya!','Yo lo saco. ¡Ya!'),L('','Nawel ñi newen mew koyam nengümi.','Con la fuerza de Nawel, el roble se mueve.')]},
  '27,26':{kind:'stone',need:{member:'llankapan'},flag:'g_stone',stay:1,
    no:[L('','Kiñe kura wirikey. Kiñeke wirin kimlan.','Una piedra con marcas talladas. No entiendes las marcas.')],
    ok:[L('Llankapan','Kuyfi dungu tüfa. "Menoko inaltu rüpü mew müley" pi.','Es un mensaje antiguo. Dice: "El menoko está junto al sendero".'),
      L('Llankapan','Fey mew müley ta rüpü: ngürüf trufken mew ellkawküley.','Ahí está el sendero: lo tapa el matorral.'),
      L('','Rüpü wiñotuy.','El sendero se abre otra vez.')],
    done:[L('Llankapan','"Menoko inaltu rüpü mew müley."','"El menoko está junto al sendero."')]},
  '26,28':{kind:'brush',need:{flag:'g_stone'},flag:'g_stone',
    no:[L('','Doy mawida.','Matorral espeso. Quizás algo cerca dice cómo pasar.')]},
  '44,18':{kind:'pudu',need:{member:'rayen'},flag:'g_pudu',
    no:[L('','Kiñe püdü kutranküley rüpü mew. Nengümlay.','Un püdü enfermo está tendido en el sendero. No se mueve.')],
    ok:[L('Rayen','Pichi püdü, lawen eluayu.','Pequeño püdü, te voy a dar lawen.'),
      L('','Püdü witrapüray, ka pewen mew amutuy.','El püdü se levanta y se va entre los pewenes.')]},
  '33,40':{kind:'machine',need:{member:'nawel'},flag:'g_machine',
    no:[L('','Kiñe makina lewfü ñi kura entukey.','Una máquina saca piedras del río.')],
    ok:[L('Nawel','«Ñüküfkülen»!','«¡Quédate quieta!»'),L('','Makina ñüküfküley. Rüpü ka nülay.','La máquina se queda quieta. El camino se abre.')]},
  '15,39':{kind:'thicket',need:{pet:'pangi'},flag:'g_thicket',
    no:[L('','Retamo ka chepiw. Rüpüngelay.','Retamo y espinas. No hay paso.')],
    ok:[L('','Pangi wirarüy ka retamo katrüy.','El pangi ruge y abre el retamo a zarpazos.')]},
  '44,25':{kind:'nest',need:{pet:'namku'},flag:'g_nest',stay:1,
    no:[L('','Wenu kura mew kiñe ñamku ñi dañe müley.','Arriba, en la roca, hay un nido de ñamku. No se puede subir.')],
    ok:[L('','Ñamku dañe mew amuy, ka küpaltuy ngülliw!','El ñamku vuela al nido y vuelve con sesenta ngülliw y tres ngülliw (piñones).')],
    give:()=>{S.gold+=60;S.items.ngulliw+=3},
    done:[L('','Ñamku ñi dañe.','El nido del ñamku.')]},
  '29,6':{kind:'dogs',need:{pet:'chine'},flag:'g_dogs',under:'=',
    no:[L('','Epu trewa wirarüy: wau! wau!','Dos perros de la forestal ladran y no dejan pasar.')],
    ok:[L('','Chiñe küpay... ka trewa lefmawüy!','Llega el chiñe... ¡y los perros salen corriendo!')]},
  '41,21':{kind:'fgate',need:{flag:'free2'},flag:'free2',under:'=',
    no:[L('','FORESTAL PINORAMA · PROHIBIDO EL PASO','(El cartel está en castellano.) Un portón cerrado con candado. Mientras la forestal siga, no se puede pasar.')]}},
 lv:[4,3],
 ents:[{id:'nwerken',kind:'npc',look:'fisherw',fem:1,x:20,y:13,dir:'down',fixed:1,flag:'nagpermit',talk:()=>nagWerken(),bub:['Iney am?']},
   {id:'wenteche',kind:'npc',look:'vecino',x:37,y:24,dir:'left',fixed:1,talk:()=>closedLand('wenteche'),bub:['Temuko!']},
   {id:'pewenche',kind:'npc',look:'elder',x:44,y:21,dir:'left',fixed:1,talk:()=>closedLand('pewenche'),bub:['Pewen...']},
   {id:'williche',kind:'npc',look:'fisher',x:30,y:42,dir:'up',fixed:1,talk:()=>closedLand('williche'),bub:['Mari mari!']},
   {kind:'enemy',x:25,y:27,party:['pichifotra','pichifotra'],lv:[2,2],area:'coast'},
   {kind:'enemy',x:21,y:29,party:['guardia','dron'],lv:[3,2],area:'coast'},
   {kind:'enemy',x:18,y:16,party:['operario'],lv:[6,3],area:'pinal'},
   {kind:'enemy',x:36,y:11,party:['dron','dron'],lv:[5,3],area:'field'},
   {kind:'enemy',x:32,y:12,party:['pichitrufken','trufken'],lv:[7,4],area:'burnt'},
   {kind:'enemy',x:34,y:28,party:['guardia2'],lv:[5,3],area:'field'},
   {kind:'enemy',x:34,y:38,party:['operario','dron'],lv:[6,3],area:'forest'},
   {kind:'enemy',x:42,y:23,party:['operario','trufken'],lv:[8,4],area:'pinal'}]};
{const m=MAPS.wallmapu;m.rows=MAPROWS.wallmapu;m.w=m.rows[0].length;m.h=m.rows.length;
  /* the salmonera's sludge on the beach path: every 'd' without its own entry; it goes when the coast is freed */
  const mud=[L('','Fotra. Salmonera ñi weda dungu.','Fango negro de la salmonera. Mientras la salmonera siga, no se puede pasar.')];
  m.rows.forEach((r,y)=>[...r].forEach((ch,x)=>{const k=x+','+y;if(ch==='d'&&!m.gates[k])m.gates[k]={kind:'sludge',need:{flag:'free1'},flag:'free1',under:'.',no:mud}}))}

/* ---------- gates ---------- */
function gateMet(n){return n.member?S.party.includes(n.member):n.pet?S.pets.includes(n.pet):n.flag?!!S.flags[n.flag]:false}
function gateTiles(){if(!M.gates)return;
  for(const k in M.gates){const g=M.gates[k];if(g.stay||!S.flags[g.flag])continue;const [x,y]=k.split(',').map(Number);if(grid[y]&&grid[y][x]==='d')grid[y][x]=g.under||M.floor}}
function gateTalk(x,y){
  const k=x+','+y,g=M.gates&&M.gates[k];if(!g)return;
  if(S.flags[g.flag])return say(g.done||g.no);
  if(!gateMet(g.need)||!g.ok){sfx('bad');return say(g.no)}
  say(g.ok,()=>{S.flags[g.flag]=1;if(g.give)g.give();sfx('lvl');gateTiles();buildLayers();persist()});
}
/* the Nagche werken: say who you are, in Mapudungun, to be let in */
function nagWerken(){
  if(S.flags.nagpermit)return;
  const good='Iñche '+K+' pingen. Lafkenche ngen, werken ngen.';
  const opts=[{m:good,v:1},{m:'Eymi '+K+' pingeymi. Lafkenche ngeymi.',v:0},{m:K+' pingey iñche, werken ngeymi.',v:0}];
  for(let a=opts.length-1;a>0;a--){const b=rnd(a+1);[opts[a],opts[b]]=[opts[b],opts[a]]}
  say([L('Nagche werken','Mari mari. Iney am eymi? Chew küpaymi?','Hola. ¿Quién eres? ¿De dónde vienes?'),
    L('Nagche werken','Taiñ lof mew konpaymi, chumngechi ta mi feypial.','Para entrar a nuestro lof, preséntate como corresponde.')],
    ()=>choose({m:'Chem pian?',es:'¿Qué digo?'},opts,v=>{if(v===null)return;
      if(!v){sfx('bad');return say([L('Nagche werken','Kimlan chem pimi. Ka feypinge.','No entiendo lo que dices. Dilo otra vez.')])}
      S.flags.nagpermit=1;persist();sfx('lvl');
      say([L(K,good,'Me llamo '+K+'. Soy lafkenche, soy werken.'),
        L('Nagche werken','Küme dungu. Konpange taiñ lof mew; ñaña lonko eymün mew dunguay.','Bien dicho. Entren a nuestro lof; la ñaña lonko va a hablar con ustedes.')],
        ()=>{ents=ents.filter(e=>e.id!=='nwerken')})},true,true));
}
/* the four territories still to come: their messengers say the trawün has not happened yet */
const LANDS={
  wenteche:{who:'Wenteche werken',m:'Tüfa Temuko, Wenteche mapu.',es:'Esto es Temuco, tierra wenteche.',mem:'nawel',
    own:[L('Nawel','Tañi mapu! Kiñe antü tüfa mew wiñotuaiñ.','¡Mi tierra! Un día volveremos aquí.')]},
  pewenche:{who:'Pewenche werken',m:'Tüfa mew konpay Pewenche mapu. Pewen mew mongeleiñ.',es:'Aquí empieza la tierra pewenche. Vivimos del pewen.',mem:'rayen',
    own:[L('Rayen','Tañi lof feyti pewen mew müley.','Mi lof está allá, entre los pewenes.')],
    more:[L('Pewenche werken','Puel mapu ka petu trawülay.','Puelmapu, al otro lado de la cordillera, tampoco está lista.')]},
  williche:{who:'Williche werken',m:'Tüfa mew konpay Williche mapu.',es:'Aquí empieza la tierra williche.'}};
function closedLand(id){const d=LANDS[id];
  say([L(d.who,'Mari mari, pu weche. '+d.m,'Hola, jóvenes. '+d.es),
    L(d.who,'Petu trawülayiñ. Kiñe antü kom trawüaiñ.','Todavía no hacemos nuestro trawün. Un día nos vamos a reunir todos.')]
    .concat(d.more||[]).concat(d.mem&&S.party.includes(d.mem)?d.own:[])
    .concat([L('','('+d.who.split(' ')[0]+' mapu · deumangeay)','(Tierra '+d.who.split(' ')[0].toLowerCase()+': en construcción.)')]));
}
/* entering a lof from the world map */
function enterPlace(k){const E=M.enter&&M.enter[k];if(!E)return false;sfx('door');loadMap(E.to,E.x,E.y);if(E.dir)P.dir=E.dir;showBanner(M.name,G(M.g));return true}
/* the chests out in the world */
{const old=openChest2;openChest2=function(x,y,what){
  const W={w_log:()=>{S.items.charki+=2;S.items.diwen+=2;return L('','Epu charki ka epu diweñ!','Dos charki y dos diweñ.')},
    w_menoko:()=>{S.items.lawen+=3;S.items.mudai+=2;return L('','Menoko mew: küla lawen ka epu mudai!','Junto al menoko: tres lawen y dos mudai.')},
    w_pewen:()=>{S.items.ngulliw+=6;return L('','Kayu ngülliw!','Seis ngülliw (piñones).')},
    w_cove:()=>{S.gold+=50;S.items.kofke+=2;return L('','Kechu mari ngülliw ka epu kofke!','Cincuenta ngülliw y dos kofke.')},
    w_camp:()=>{S.gear.makun=1;return L('','Makuñ!','Un makuñ (poncho) que la forestal le quitó a alguien: más newen y defensa para todos.')},
    w_beach:()=>{S.items.merken+=2;S.gold+=30;return L('','Epu merkeñ ka küla mari ngülliw!','Dos merkeñ y treinta ngülliw.')},
    w_pit:()=>{S.items.charki+=2;S.items.kulon+=3;S.gold+=20;return L('','Epu charki, küla külon ka epu mari ngülliw!','Dos charki, tres külon y veinte ngülliw.')}};
  if(W[what]){sfx('lvl');return say([W[what]()])}
  return old(x,y,what)}}

/* ---------- pictures for the world map's tiles ---------- */
function mountainCanvas(v,snow){const k='mtn'+v+snow;if(PCACHE[k])return PCACHE[k];const [cvs,c]=mk(28,30);
  const peak=6+v*3,base=29;
  for(let y=4;y<=base;y++){const t=(y-4)/(base-4),half=Math.round(2+t*12),cx=14+((v%2)?1:-1)*Math.round((1-t)*2);
    for(let x=cx-half;x<=cx+half;x++){const lit=x<cx-1,f=(x-(cx-half))/(2*half+1);
      let col=lit?(f<.15?'#9a9488':'#857f74'):(f>.85?'#3e3a36':'#5e5952');
      if(snow&&y<10+v*2+(x%3))col=lit?'#f4f6fa':'#c8d0dc';
      if(!snow&&y<9&&lit)col='#a8a296';
      R(c,x,y,1,1,col)}}
  for(let i=0;i<6;i++){const x=7+Math.floor(h2(i,v,71)*14),y=14+Math.floor(h2(i,v,72)*12);R(c,x,y,2,1,'#4a4640')}
  outline(cvs,'#1e1c1a');return PCACHE[k]=cvs}
function volcanoCanvas(){const k='volc';if(PCACHE[k])return PCACHE[k];const [cvs,c]=mk(40,40);
  for(let y=8;y<=39;y++){const t=(y-8)/31,half=Math.round(4+t*15);
    for(let x=20-half;x<=20+half;x++){const lit=x<19,col=y<14?(lit?'#f4f6fa':'#c8d0dc'):lit?'#7a7268':'#4e4842';R(c,x,y,1,1,col)}}
  R(c,16,7,9,2,'#2a2420');R(c,18,7,5,1,'#d84a18');outline(cvs,'#1a1614');return PCACHE[k]=cvs}
function archCanvas(){const k='arch';if(PCACHE[k])return PCACHE[k];const [cvs,c]=mk(20,22);
  R(c,2,4,3,18,'#6a4626');R(c,3,4,1,18,'#8a6236');R(c,15,4,3,18,'#6a4626');R(c,16,4,1,18,'#8a6236');
  R(c,0,3,20,3,'#5a3a1e');R(c,0,3,20,1,'#9a7444');for(let x=2;x<18;x+=4)R(c,x,6,2,2,'#c83a2a');
  outline(cvs,'#1a120a');return PCACHE[k]=cvs}
function gateCanvas(kind){const k='gate'+kind;if(PCACHE[k])return PCACHE[k];let cvs,c;
  if(kind==='log'){[cvs,c]=mk(20,14);R(c,1,5,18,7,'#6a4a2a');R(c,1,5,18,2,'#8a6a3a');R(c,1,10,18,2,'#4a3018');ell(c,18,8,2.5,3.5,'#c8a060');ell(c,18,8,1.5,2,'#a07840');
    for(let i=0;i<4;i++)R(c,4+i*4,4+(i%2),2,2,'#3e6a28')}
  else if(kind==='stone'){[cvs,c]=mk(16,18);ell(c,8,10,7,8,'#6e6a64');ell(c,7,9,6,7,'#8e8a82');for(const [x,y] of [[5,6],[8,6],[6,9],[9,10],[6,12],[9,13]])R(c,x,y,2,1,'#3a3630');R(c,4,5,1,9,'#a8a49c')}
  else if(kind==='brush'||kind==='thicket'){[cvs,c]=mk(18,18);for(let i=0;i<9;i++){const x=3+Math.floor(h2(i,kind.length,81)*12),y=4+Math.floor(h2(i,7,82)*10);ell(c,x,y,4,3,kind==='thicket'?'#5a6a1c':'#3e5a22')}
    for(let i=0;i<14;i++){const x=2+Math.floor(h2(i,3,83)*14),y=3+Math.floor(h2(i,4,84)*12);R(c,x,y,1,1,kind==='thicket'?'#f0d020':'#6a8a3a')}}
  else if(kind==='pudu'){const s=typeof shFrame==='function'&&SHEETS.pet_pudu?shFrame('pet_pudu','pet',0):null;[cvs,c]=mk(24,16);
    if(s){c.save();c.translate(12,15);c.rotate(-.12);c.drawImage(s,-12,-Math.round(s.height*24/s.width),24,Math.round(s.height*24/s.width));c.restore();c.globalCompositeOperation='source-atop';c.fillStyle='rgba(90,90,110,.35)';c.fillRect(0,0,24,16);c.globalCompositeOperation='source-over'}
    else{ell(c,12,10,9,4,'#8a5a3a')}}
  else if(kind==='machine'){[cvs,c]=mk(28,22);R(c,2,14,22,6,'#2a2a2e');for(let x=3;x<24;x+=3)R(c,x,15,2,4,'#4a4a50');R(c,6,6,12,8,'#e0a810');R(c,6,6,12,2,'#f8d040');R(c,8,8,5,4,'#7ab0d0');
    R(c,17,4,9,2,'#c89010');R(c,24,5,2,8,'#c89010');R(c,22,12,5,3,'#5a5a60')}
  else if(kind==='nest'){[cvs,c]=mk(18,30);R(c,3,6,12,24,'#6a645c');R(c,3,6,4,24,'#8a8478');R(c,12,6,3,24,'#4a4640');ell(c,9,6,6,2.5,'#7a5a30');ell(c,9,5,4,1.5,'#5a4020');R(c,8,3,3,2,'#e8e0d0')}
  else if(kind==='dogs'){[cvs,c]=mk(24,16);const d=typeof shDir==='function'&&SHEETS.dog?shDir('dog','m_','down',0):null;
    if(d){c.drawImage(d,0,16-d.height);c.drawImage(d,24-d.width,16-d.height)}else{ell(c,6,10,5,4,'#6a4a2a');ell(c,18,10,5,4,'#6a4a2a')}}
  else if(kind==='sludge'){[cvs,c]=mk(16,16);ell(c,8,9,8,6,'#14100c');ell(c,7,8,6,4,'#221a14');R(c,4,7,3,1,'#5a5a6a');R(c,10,10,2,1,'#3a6a5a');R(c,6,11,1,1,'#6a3a7a')}
  else if(kind==='fgate'){[cvs,c]=mk(18,22);R(c,1,2,2,20,'#5a5e66');R(c,15,2,2,20,'#5a5e66');for(let y=4;y<20;y+=3)R(c,3,y,12,1,'#8a9098');for(let x=4;x<15;x+=3)R(c,x,4,1,16,'#8a9098');
    R(c,3,9,12,5,'#e8e0c8');R(c,4,10,10,1,'#c02020');R(c,4,12,8,1,'#202020');R(c,8,15,2,3,'#c8a020')}
  else{[cvs,c]=mk(16,16);R(c,2,2,12,12,'#ff00ff')}
  outline(cvs,'#120c08');return PCACHE[k]=cvs}
/* props for the world map's tiles (called by buildLayers) */
function worldProp(ch,x,y){
  if(ch==='i'||ch==='y'||ch==='o'){const tc=treeCanvas(Math.floor(h2(x,y,2)*3),ch==='i'?'pino':ch==='y'?'pewen':'koyam');
    return {y:y+.9,cvs:tc,dx:x*T+8-(tc.width>>1),dy:y*T+16-tc.height+(y===0?6:0),sh:[x*T+8,y*T+14,7,2]}}
  if(ch==='u'){const v=Math.floor(h2(x,y,5)*3),cv=mountainCanvas(v,h2(x,y,6)<.55);return {y:y+.95,cvs:cv,dx:x*T+8-14,dy:y*T+16-30,sh:[x*T+8,y*T+15,9,2]}}
  if(ch==='z'){const cv=volcanoCanvas();return {y:y+.97,cvs:cv,dx:x*T+8-20,dy:y*T+16-40,sh:[x*T+8,y*T+15,13,3],smoke:1}}
  if(ch==='e'){const cv=archCanvas();return {y:y+.5,cvs:cv,dx:x*T-2,dy:y*T-8,sh:[x*T+8,y*T+15,9,2]}}
  if(ch==='d'&&M.gates){const g=M.gates[x+','+y];if(!g)return null;const cv=gateCanvas(g.kind);return {y:y+.9,cvs:cv,dx:x*T+8-(cv.width>>1),dy:y*T+16-cv.height,sh:[x*T+8,y*T+14,7,2]}}
  return null}
