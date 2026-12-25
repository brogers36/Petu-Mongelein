/* ============================================================
   WALLMAPU · the semi-open world
   The world map (src/worldrows.js, made by tools/wallmapu.py, with WORLDPTS naming its places) links the lofs.
   Travel is free: north past the Biobío to the Aconcagua, south to Chilwe, east over the passes into Puelmapu. The story is linear
   (the coast first, then the Nagche land); the side quests are not, and they open with
   - community permission (the Nagche werken asks who you are),
   - a party member (Nawel's strength, Llankapan's reading, Rayen's lawen),
   - words of power and the animals (Ñüküfkülen, the pangi, the chiñe, the ñamku),
   - freeing a land (the salmonera's sludge on the beach, the forestry's gate on the road east).
   Pictures: the tileset cut by tools/world_art.py (src/worldart.js).
   Every new line of Mapudungun here is a draft for review (docs/review_all.xlsx, tab 12).
   ============================================================ */
const WP=(k)=>WORLDPTS[k].join(',');
const WAT=(k,dx,dy)=>{const p=WORLDPTS[k];return {x:p[0]+(dx||0),y:p[1]+(dy||0)}};
const MUD=[L('','Fotra. Salmonera ñi weda dungu.','Fango negro de la salmonera. Mientras la salmonera siga, no se puede pasar.')];
MAPS.wallmapu={name:'Wallmapu',g:{es:'El territorio mapuche'},floor:',',bg:'field',song:'epew',region:'wallmapu',world:1,trees:'mawida',lv:[4,3],
 enter:{[WP('lofK')]:{to:'lof',x:1,y:8,dir:'right'},[WP('lofN')]:{to:'nlof',x:1,y:8,dir:'right'}},
 signs:{
   [WP('lofK_sign')]:[L('','Lof Kallfülafken','Comunidad Kallfülafken, en la costa (lafkenche)')],
   [WP('salmon_sign')]:[L('','SALMONERA LODOMAR · PROPIEDAD PRIVADA','(El cartel está en castellano.)')],
   [WP('camp_sign')]:[L('','FORESTAL PINORAMA · PROHIBIDO EL PASO','(El cartel está en castellano.)'),L('','Trewa mew kuñiwküley.','Lo cuidan perros.')],
   [WP('temuko_sign')]:[L('','Temuko · Wenteche mapu','Temuco, en tierra wenteche')],
   [WP('lleulleu_sign')]:[L('','Lof Lleulleu · Lafkenche mapu','Comunidad del lago Lleulleu, tierra lafkenche')],
   [WP('temukuykuy_sign')]:[L('','Lof Temukuyen · Nagche mapu','Comunidad Temukuyen, tierra nagche')],
   [WP('ralko_sign')]:[L('','Lof Ralko · Pewenche mapu','Ralko, en el Alto Biobío (tierra pewenche)')],
   [WP('biobio_sign')]:[L('','Biobío lewfü. Fey püle Pikunmapu.','Río Biobío. Al otro lado, Pikunmapu: la tierra del norte.')],
   [WP('aconcagua_sign')]:[L('','Aconcagua lewfü','Río Aconcagua. Más arriba el cauce está seco: el agua no llega al mar.')],
   [WP('palta_sign')]:[L('','AGRÍCOLA LA PALTA DORADA · PROHIBIDO EL PASO','(El cartel está en castellano.) Los paltos riegan; el río no.')],
   [WP('agro_sign')]:[L('','AGROINDUSTRIAL VALLE VERDE · PROHIBIDO EL PASO','(El cartel está en castellano.) Huele a pesticida.')],
   [WP('celulosa_sign')]:[L('','PLANTA CELULOSA PINORAMA','(El cartel está en castellano.) La planta echa sus aguas al río Maule.')],
   [WP('malargue_oil_sign')]:[L('','PETROLERA · PROHIBIDO EL PASO','(El cartel está en castellano.)')],
   [WP('pehuenche_sign')]:[L('','Paso Pehuenche','(El nombre está en castellano.) Por aquí se cruza la cordillera hacia Malargüe.')],
   [WP('libertadores_sign')]:[L('','Paso Los Libertadores','(El nombre está en castellano.) Por aquí se cruza la cordillera hacia Mendoza, junto al Aconcagua.')],
   [WP('ainil_sign')]:[L('','Ainil','Valdivia')],
   [WP('williche_sign')]:[L('','Wente Williche mapu','Tierra williche de la costa (San Juan de la Costa)')],
   [WP('ptomontt_sign')]:[L('','Puerto Montt','(El nombre está en castellano.)')],
   [WP('chilwe_sign')]:[L('','Chilwe · Williche mapu','Chiloé, tierra williche')],
   [WP('rukachoroy_sign')]:[L('','Lof Ruka Choroy · Puel mapu','Ruka Choroy, en Puelmapu')],
   [WP('oil_sign')]:[L('','VACA MUERTA · PROHIBIDO EL PASO','(El cartel está en castellano.)')],
   [WP('bariloche_sign')]:[L('','Bariloche','(El nombre está en castellano.)')]},
 chests:{[WP('log_chest')]:'w_log',[WP('menoko_chest')]:'w_menoko',[WP('pewen_chest')]:'w_pewen',[WP('cove_chest')]:'w_cove',[WP('camp_chest')]:'w_camp',
   [WP('beach_chest')]:'w_beach',[WP('pit_chest')]:'w_pit',[WP('nahuel_chest')]:'w_nahuel',[WP('chilwe_chest')]:'w_chilwe',[WP('nahuel_chest2')]:'w_nahuel2'},
 gates:{
  [WP('g_log')]:{kind:'log',need:{member:'nawel'},flag:'g_log',
    no:[L('','Kiñe koyam trantuy rüpü mew. Duamniengekey fentren newen.','Un roble caído cierra el sendero. Se necesita mucha fuerza.')],
    ok:[L('Nawel','Iñche nentuafiñ. Ya!','Yo lo saco. ¡Ya!'),L('','Nawel ñi newen mew koyam nengümi.','Con la fuerza de Nawel, el roble se mueve.')]},
  [WP('g_stone')]:{kind:'stone',need:{member:'llankapan'},flag:'g_stone',stay:1,
    no:[L('','Kiñe kura wirikey. Kiñeke wirin kimlan.','Una piedra con marcas talladas. No entiendes las marcas.')],
    ok:[L('Llankapan','Kuyfi dungu tüfa. "Menoko inaltu rüpü mew müley" pi.','Es un mensaje antiguo. Dice: "El menoko está junto al sendero".'),
      L('Llankapan','Fey mew müley ta rüpü: ngürüf trufken mew ellkawküley.','Ahí está el sendero: lo tapa el matorral.'),
      L('','Rüpü wiñotuy.','El sendero se abre otra vez.')],
    done:[L('Llankapan','"Menoko inaltu rüpü mew müley."','"El menoko está junto al sendero."')]},
  [WP('g_brush')]:{kind:'brush',need:{flag:'g_stone'},flag:'g_stone',
    no:[L('','Doy mawida.','Matorral espeso. Quizás algo cerca dice cómo pasar.')]},
  [WP('g_pudu')]:{kind:'pudu',need:{member:'rayen'},flag:'g_pudu',
    no:[L('','Kiñe püdü kutranküley rüpü mew. Nengümlay.','Un püdü enfermo está tendido en el sendero. No se mueve.')],
    ok:[L('Rayen','Pichi püdü, lawen eluaeyu.','Pequeño püdü, te voy a dar lawen.'),L('','Püdü witrapüray, ka pewen mew amutuy.','El püdü se levanta y se va entre los pewenes.')]},
  [WP('g_pudu2')]:{kind:'pudu',need:{member:'rayen'},flag:'g_pudu2',
    no:[L('','Kiñe püdü kutranküley rüpü mew. Nengümlay.','Un püdü enfermo está tendido en el sendero. No se mueve.')],
    ok:[L('Rayen','Pichi püdü, lawen eluaeyu.','Pequeño püdü, te voy a dar lawen.'),L('','Püdü witrapüray, ka pewen mew amutuy.','El püdü se levanta y se va entre los pewenes.')]},
  [WP('g_machine')]:{kind:'machine',need:{member:'nawel'},flag:'g_machine',
    no:[L('','Kiñe makina lewfü ñi kura entukey.','Una máquina saca piedras del río.')],
    ok:[L('Nawel','«Ñüküfkülen»!','«¡Quédate quieta!»'),L('','Makina ñüküfküley. Rüpü ka nülay.','La máquina se queda quieta. El camino se abre.')]},
  [WP('g_thicket')]:{kind:'thicket',need:{pet:'pangi'},flag:'g_thicket',
    no:[L('','Retamo ka wayun. Rüpüngelay.','Retamo y espinas. No hay paso.')],
    ok:[L('','Pangi wirarüy ka retamo katrüy.','El pangi ruge y abre el retamo a zarpazos.')]},
  [WP('g_thicket2')]:{kind:'thicket',need:{pet:'pangi'},flag:'g_thicket2',
    no:[L('','Retamo ka wayun. Rüpüngelay.','Retamo y espinas. No hay paso.')],
    ok:[L('','Pangi wirarüy ka retamo katrüy.','El pangi ruge y abre el retamo a zarpazos.')]},
  [WP('g_nest')]:{kind:'nest',need:{pet:'namku'},flag:'g_nest',stay:1,
    no:[L('','Wenu kura mew kiñe ñamku ñi dañe müley.','Arriba, en la roca, hay un nido de ñamku. No se puede subir.')],
    ok:[L('','Ñamku dañe mew amuy, ka küpaltuy ngülliw!','El ñamku vuela al nido y vuelve con sesenta ngülliw y tres ngülliw (piñones).')],
    give:()=>{S.gold+=60;S.items.ngulliw+=3},
    done:[L('','Ñamku ñi dañe.','El nido del ñamku.')]},
  [WP('g_dogs')]:{kind:'dogs',need:{pet:'chine'},flag:'g_dogs',under:'=',
    no:[L('','Epu trewa wirarüy: wau! wau!','Dos perros de la forestal ladran y no dejan pasar.')],
    ok:[L('','Chiñe küpay... ka trewa lefmawüy!','Llega el chiñe... ¡y los perros salen corriendo!')]},
  [WP('g_fgate')]:{kind:'fgate',need:{flag:'free2'},flag:'free2',under:'=',
    no:[L('','FORESTAL PINORAMA · PROHIBIDO EL PASO','(El cartel está en castellano.) Un portón cerrado con candado. Mientras la forestal siga, no se puede pasar.')]},
  [WP('g_boulder')]:{kind:'boulder',need:{member:'nawel'},flag:'g_boulder',
    no:[L('','Fütra kura trantuy rüpü mew.','Una gran roca cierra el sendero.')],
    ok:[L('Nawel','Kom taiñ newen mew! Ya!','¡Con toda nuestra fuerza! ¡Ya!'),L('','Kura nengümi; rüpü nülay.','La roca se mueve; el sendero se abre.')]},
  [WP('g_lanin')]:{kind:'stone',need:{member:'llankapan'},flag:'g_lanin',stay:1,
    no:[L('','Kiñe kura wirikey, Lanin pünon mew.','Una piedra tallada al pie del Lanín. No entiendes las marcas.')],
    ok:[L('Llankapan','"Lanin mew mülekey pu ngen. Yamüwün mew rupamün" pi.','Dice: "En el Lanín viven los ngen. Pasen con respeto".'),L('','Kura ñi furi mew müley kiñe pichi ponwitu: mari ngülliw.','Detrás de la piedra hay una bolsita: diez ngülliw.')],
    give:()=>{S.gold+=40;S.items.ngulliw+=1},
    done:[L('Llankapan','"Yamüwün mew rupamün."','"Pasen con respeto."')]},
  [WP('g_oil')]:{kind:'fgate',need:{flag:'free_puel'},flag:'free_puel',
    no:[L('','VACA MUERTA · PROHIBIDO EL PASO','(El cartel está en castellano.) Una petrolera cerrada con candado.'),L('','(Puel mapu ñi nütram · dewmangeay)','(La historia de Puelmapu: en construcción.)')]}},
 ents:[{id:'nwerken',kind:'npc',look:'fisherw',fem:1,...WAT('nwerken'),dir:'down',fixed:1,flag:'nagpermit',talk:()=>nagWerken(),bub:['Iney am?']},
   {id:'wenteche',kind:'npc',look:'vecino',...WAT('wenteche'),dir:'left',fixed:1,talk:()=>closedLand('wenteche'),bub:['Temuko!']},
   {id:'pewenche',kind:'npc',look:'elder',...WAT('pewenche'),dir:'down',fixed:1,talk:()=>closedLand('pewenche'),bub:['Pewen...']},
   {id:'williche',kind:'npc',look:'fisher',...WAT('williche'),dir:'down',fixed:1,talk:()=>closedLand('williche'),bub:['Mari mari!']},
   {id:'puelche',kind:'npc',look:'teacher',fem:1,...WAT('puelche'),dir:'down',fixed:1,talk:()=>closedLand('puelche'),bub:['Puel mapu!']},
   {id:'ralko',kind:'npc',look:'nanaN',fem:1,...WAT('ralko_elder'),dir:'down',fixed:1,talk:()=>ralkoTalk(),bub:['Biobío...']},
   {id:'lleukid',kind:'npc',look:'childf',fem:1,...WAT('lleu_kid'),dir:'down',fixed:1,talk:()=>konew('lleu1'),bub:['Konew!']},
   {id:'lleufisher',kind:'npc',look:'fisherw',fem:1,...WAT('lleu_fisher'),dir:'left',fixed:1,talk:()=>say([L('Lafkenche challwafe','Lleulleu lafken petu liftuley. Salmonera tüfa mew konlay.','El lago Lleulleu todavía está limpio. La salmonera no ha entrado aquí.'),L('Lafkenche challwafe','Iñchiñ adkintukeiñ taiñ lafken.','Nosotros cuidamos nuestro lago.')])},
   {id:'temelder',kind:'npc',look:'elder',...WAT('temukuykuy_elder'),dir:'down',fixed:1,talk:()=>{say([L('Nagche fücha','Tüfa Temukuyen, Nagche mapu ñi piwke.','Esto es Temukuyen, el corazón de la tierra nagche.')],()=>konew('tem1'))},bub:['Konew!']},
   {id:'chilelder',kind:'npc',look:'kuku',fem:1,...WAT('chilwe_elder'),dir:'down',fixed:1,talk:()=>konew('chil1'),bub:['Konew!']},
   {id:'boatn',kind:'npc',look:'fisher',...WAT('boat_n',0,0),dir:'down',fixed:1,talk:()=>ferry('s'),bub:['Wampo!']},
   {id:'boats',kind:'npc',look:'fisher',...WAT('boat_s',1,0),dir:'up',fixed:1,talk:()=>ferry('n'),bub:['Wampo!']},
   {kind:'enemy',x:25,y:129,party:['pichifotra','pichifotra'],lv:[2,2],area:'coast'},
   {kind:'enemy',x:21,y:131,party:['guardia','dron'],lv:[3,2],area:'coast'},
   {kind:'enemy',x:18,y:118,party:['operario'],lv:[6,3],area:'pinal'},
   {kind:'enemy',x:36,y:113,party:['dron','dron'],lv:[5,3],area:'field'},
   {kind:'enemy',x:32,y:114,party:['pichitrufken','trufken'],lv:[7,4],area:'burnt'},
   {kind:'enemy',x:34,y:130,party:['guardia2'],lv:[5,3],area:'field'},
   {kind:'enemy',x:34,y:140,party:['operario','dron'],lv:[6,3],area:'forest'},
   {kind:'enemy',x:42,y:125,party:['operario','trufken'],lv:[8,4],area:'pinal'},
   {kind:'enemy',x:36,y:84,party:['operario','operario'],lv:[6,3],area:'pinal'},
   {kind:'enemy',x:20,y:96,party:['dron','guardia'],lv:[5,3],area:'field'},
   {kind:'enemy',x:36,y:158,party:['fotra','pichifotra'],lv:[6,3],area:'forest'},
   {kind:'enemy',x:24,y:162,party:['guardia','guardia'],lv:[6,3],area:'coast'},
   {kind:'enemy',x:72,y:94,party:['dron','guardia2'],lv:[7,4],area:'field'},
   {kind:'enemy',x:62,y:128,party:['trufken','pichitrufken'],lv:[7,4],area:'forest'},
   {kind:'enemy',x:76,y:148,party:['operario','dron'],lv:[7,4],area:'field'},
   /* Pikunmapu, the north */
   {kind:'enemy',...WAT('foeN1'),party:['operario','operario'],lv:[7,4],area:'pinal'},
   {kind:'enemy',...WAT('foeN2'),party:['guardia','dron'],lv:[7,4],area:'pinal'},
   {kind:'enemy',...WAT('foeN3'),party:['dron','dron','guardia'],lv:[8,4],area:'field'},
   {kind:'enemy',...WAT('foeN4'),party:['guardia2','operario'],lv:[8,4],area:'field'},
   {kind:'enemy',...WAT('foeN5'),party:['guardia2','dron'],lv:[9,4],area:'field'},
   {kind:'enemy',...WAT('foeN6'),party:['dron','guardia2'],lv:[8,4],area:'field'},
   {kind:'enemy',...WAT('foeN7'),party:['operario','dron'],lv:[8,4],area:'field'},
   /* Dec 2026, second round */
   {kind:'enemy',...WAT('foeD1'),party:['guardia','dron'],lv:[8,4],area:'field'},
   {kind:'enemy',...WAT('foeD2'),party:['operario','pichitrufken'],lv:[8,4],area:'field'},
   {kind:'enemy',...WAT('foeD3'),party:['fotra','guardia'],lv:[7,4],area:'field'},
   {kind:'enemy',...WAT('foeD4'),party:['fotra','fotra'],lv:[7,4],area:'forest'},
   {kind:'enemy',...WAT('foeD5'),party:['dron','operario'],lv:[8,4],area:'field'},
   {kind:'enemy',...WAT('foeD6'),party:['guardia2','guardia'],lv:[9,4],area:'field'},
   {kind:'enemy',...WAT('foeD7'),party:['dron','dron'],lv:[8,4],area:'field'},
   {kind:'enemy',...WAT('foeN8'),party:['guardia','guardia2'],lv:[9,4],area:'field'}]};
{const m=MAPS.wallmapu;m.rows=MAPROWS.wallmapu;m.w=m.rows[0].length;m.h=m.rows.length;
  /* the salmonera's sludge: every 'd' without its own entry; it goes when the coast is freed */
  m.rows.forEach((r,y)=>[...r].forEach((ch,x)=>{const k=x+','+y;if(ch==='d'&&!m.gates[k])m.gates[k]={kind:'sludge',need:{flag:'free1'},flag:'free1',under:'.',no:MUD}}));
  /* anyone placed on a tree, a roof or the water steps to the nearest open ground */
  const OK=new Set([',','.','"','=','b','a']),taken=new Set();
  for(const e of m.ents){let best=null;
    for(let r=0;r<6&&!best;r++)for(let dy=-r;dy<=r&&!best;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const X=e.x+dx,Y=e.y+dy,c=m.rows[Y]&&m.rows[Y][X];
      if(c&&OK.has(c)&&!taken.has(X+','+Y)){best=[X,Y];break}}
    if(best){e.x=best[0];e.y=best[1]}taken.add(e.x+','+e.y)}}
/* the lofs open onto the map where the generator put them */
MAPS.lof.edges.left.x=WORLDPTS.start[0];MAPS.lof.edges.left.y=WORLDPTS.start[1];
MAPS.nlof.edges.left.x=WORLDPTS.nwerken[0];MAPS.nlof.edges.left.y=WORLDPTS.nwerken[1];

/* ---------- gates ---------- */
function gateMet(n){return n.member?inRoster(n.member):n.pet?S.pets.includes(n.pet):n.flag?!!S.flags[n.flag]:false}
function gateTiles(){if(!M.gates)return;
  for(const k in M.gates){const g=M.gates[k];if(g.stay||!S.flags[g.flag])continue;const [x,y]=k.split(',').map(Number);if(grid[y]&&grid[y][x]==='d')grid[y][x]=g.under||M.floor}
  if(M.world){for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const c=grid[y][x];
    if(S.flags.free2&&(c==='a'||c==='h'))grid[y][x]=c==='a'?',':'T';      /* the burnt hillside grows back */
    if(S.flags.free1&&c==='6')grid[y][x]='~'}}}                              /* the salmon cages are gone */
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
  const opts=[{m:good,v:1},{m:'Eymi '+K+' pingeimi. Lafkenche ngeimi.',v:0},{m:K+' pingey iñche, werken ngeimi.',v:0}];
  for(let a=opts.length-1;a>0;a--){const b=rnd(a+1);[opts[a],opts[b]]=[opts[b],opts[a]]}
  say([L('Nagche werken','Mari mari. Iney am eymi? Chew küpaimi?','Hola. ¿Quién eres? ¿De dónde vienes?'),
    L('Nagche werken','Taiñ lof mew konpaimi, chumngechi ta mi feypial.','Para entrar a nuestro lof, preséntate como corresponde.')],
    ()=>choose({m:'Chem pian?',es:'¿Qué digo?'},opts,v=>{if(v===null)return;
      if(!v){sfx('bad');return say([L('Nagche werken','Kimlan chem pimi. Ka feypinge.','No entiendo lo que dices. Dilo otra vez.')])}
      S.flags.nagpermit=1;persist();sfx('lvl');
      say([L(K,good,'Me llamo '+K+'. Soy lafkenche, soy werken.'),
        L('Nagche werken','Küme dungu. Konpamün taiñ lof mew; ñaña longko eymün mew dunguay.','Bien dicho. Entren a nuestro lof; la ñaña longko va a hablar con ustedes.')],
        ()=>{ents=ents.filter(e=>e.id!=='nwerken')})},true,true));
}
/* the four territories whose stories are still to come */
const LANDS={
  wenteche:{who:'Wenteche werken',m:'Tüfa Temuko, Wenteche mapu.',es:'Esto es Temuco, tierra wenteche.',mem:'nawel',
    own:[L('Nawel','Tañi mapu! Kiñe antü tüfa mew wiñotuaiñ.','¡Mi tierra! Un día volveremos aquí.')]},
  pewenche:{who:'Pewenche werken',m:'Tüfa mew konpay Pewenche mapu. Pewen mew mongeleiñ.',es:'Aquí empieza la tierra pewenche. Vivimos del pewen.',mem:'rayen',
    own:[L('Rayen','Tañi lof feyti pewen mew müley.','Mi lof está allá, entre los pewenes.')]},
  williche:{who:'Williche werken',m:'Tüfa Wente Williche mapu.',es:'Esta es la tierra williche de la costa.'},
  puelche:{who:'Puelche werken',m:'Tüfa Ruka Choroy, Puel mapu.',es:'Esto es Ruka Choroy, en Puelmapu.',
    more:[L('Puelche werken','Puel mapu mew ka müley weda dungu: Vaca Muerta pingey.','En Puelmapu también hay daño: le dicen Vaca Muerta.')]}};
function closedLand(id){const d=LANDS[id],land=d.who.split(' ')[0];
  say([L(d.who,'Mari mari, pu weche. '+d.m,'Hola, jóvenes. '+d.es),
    L(d.who,'Petu trawülayiñ. Kiñe antü kom trawüaiñ.','Todavía no hacemos nuestro trawün. Un día nos vamos a reunir todos.')]
    .concat(d.more||[]).concat(d.mem&&inRoster(d.mem)?d.own:[])
    .concat([L('','('+land+' mapu ñi nütram · dewmangeay)','(La historia de la tierra '+land.toLowerCase()+': en construcción.)')]));
}
function ralkoTalk(){
  say([L('Pewenche fücha','Tüfa Ralko. Kuyfi tüfa mew Biobío lewfü kom amukefuy.','Esto es Ralko. Antes el río Biobío corría libre aquí.'),
    L('Pewenche fücha','Fewla fütra kura trapelkey lewfü: represa pingey.','Ahora un gran muro amarra el río: le dicen represa.'),
    L('Pewenche fücha','Petu trawülayiñ. Kiñe antü eymün mew dunguaiñ.','Todavía no hacemos nuestro trawün. Un día vamos a hablar con ustedes.'),
    L('','(Pewenche mapu ñi nütram · dewmangeay)','(La historia de la tierra pewenche: en construcción.)')]);
}
/* the ferry over the Chacao channel to Chilwe */
function ferry(to){
  const ask=to==='s'?L('Wampuchefe','Mari mari. Chilwe püle amuaimün? Wampo mew yewayiñ.','Hola. ¿Van hacia Chiloé? Los llevo en mi wampo (canoa).')
                    :L('Wampuchefe','Mari mari. Puerto Montt püle amuaimün? Wampo mew yewayiñ.','Hola. ¿Van hacia Puerto Montt? Los llevo en mi wampo (canoa).');
  const went=to==='s'?L('','Wampo mew Chilwe püle rupaimün.','Cruzan en wampo hacia Chiloé.'):L('','Wampo mew Puerto Montt püle rupaimün.','Cruzan en wampo hacia Puerto Montt.');
  say([ask],()=>choose({m:'Amuaimün?',es:'¿Van?'},[{m:'May, amuaiñ.',v:1},{m:'Mu, petu.',v:0}],v=>{if(!v)return;
      sfx('door');const p=to==='s'?WORLDPTS.boat_s:WORLDPTS.boat_n;loadMap('wallmapu',p[0],p[1]+(to==='s'?1:-1),true);P.dir=to==='s'?'down':'up';say([went])},true,true));
}
/* riddles out in the world */
Object.assign(KONEW,{
  lleu1:{who:'Pichi domo',q:[L('Pichi domo','Konew! Kom antü amukey, welu wiñokelay. Chem am?','¡Adivinanza! Va todos los días, pero nunca vuelve. ¿Qué es?')],
    o:[{m:'Lewfü',ok:1},{m:'Mawida'},{m:'Kura'}],win:[L('Pichi domo','Lewfü! Feley!','¡El río! ¡Así es!')],gift:()=>{S.items.kofke+=2;return L('','Epu kofke elueymew.','Te regala dos kofke.')}},
  tem1:{who:'Nagche fücha',q:[L('Nagche fücha','Konew! Longko niey, namun nielay; ko mew mongekey. Chem am?','¡Adivinanza! Tiene cabeza, no tiene pies; vive en el agua. ¿Qué es?')],
    o:[{m:'Challwa',ok:1},{m:'Achawall'},{m:'Pangi'}],win:[L('Nagche fücha','Challwa! Küme rakiduamimi.','¡El pez! Pensaste bien.')],gift:()=>{S.items.merken+=2;S.gold+=20;return L('','Epu merkeñ ka epu mari ngülliw!','Dos merkeñ y veinte ngülliw.')}},
  chil1:{who:'Williche kuku',q:[L('Williche kuku','Konew! Pun mew pelomtukey, antü mew ellkawkey; wenu mew fentren müley. Chem am?','¡Adivinanza! De noche alumbra, de día se esconde; en el cielo hay muchas. ¿Qué es?')],
    o:[{m:'Wangülen',ok:1},{m:'Antü'},{m:'Kütral'}],win:[L('Williche kuku','Wangülen! Kimnieimi!','¡Las estrellas! Sabes.')],gift:()=>{S.items.lawen+=2;return L('','Epu lawen elueymew.','Te regala dos lawen.')}}});
/* entering a lof from the world map */
function enterPlace(k){const E=M.enter&&M.enter[k];if(!E)return false;if(E.req&&!S.flags[E.req]){sfx('bad');say(E.reqMsg());return true}const hd=heldDir(),X2=hd&&MAPS[E.to].edges&&MAPS[E.to].edges[hd];if(held.down||X2&&X2.to==='wallmapu')ZLOCK=held.down?'down':hd;sfx('door');loadMap(E.to,E.x,E.y);if(E.dir)P.dir=E.dir;showBanner(M.name,G(M.g));return true}
/* the chests out in the world */
{const old=openChest2;openChest2=function(x,y,what){
  const W={w_log:()=>{S.items.charki+=2;S.items.diwen+=2;return L('','Epu charki ka epu diweñ!','Dos charki y dos diweñ.')},
    w_menoko:()=>{S.items.lawen+=3;S.items.mudai+=2;return L('','Menoko mew: küla lawen ka epu mudai!','Junto al menoko: tres lawen y dos mudai.')},
    w_pewen:()=>{S.items.ngulliw+=6;return L('','Kayu ngülliw!','Seis ngülliw (piñones).')},
    w_cove:()=>{S.gold+=50;S.items.kofke+=2;return L('','Kechu mari ngülliw ka epu kofke!','Cincuenta ngülliw y dos kofke.')},
    w_camp:()=>{S.gear.makun=1;return L('','Makuñ!','Un makuñ (poncho) que la forestal le quitó a alguien: más newen y defensa para todos.')},
    w_beach:()=>{S.items.merken+=2;S.gold+=30;return L('','Epu merkeñ ka küla mari ngülliw!','Dos merkeñ y treinta ngülliw.')},
    w_pit:()=>{S.items.charki+=2;S.items.kulon+=3;S.gold+=20;return L('','Epu charki, küla külon ka epu mari ngülliw!','Dos charki, tres külon y veinte ngülliw.')},
    w_nahuel:()=>{S.items.ngulliw+=8;return L('','Pura ngülliw, Nawelfüta mawida mew!','Ocho ngülliw (piñones) de los pewenes de Nahuelbuta.')},
    w_chilwe:()=>{S.items.kofke+=2;S.gold+=60;return L('','Epu kofke ka kayu mari ngülliw!','Dos kofke y sesenta ngülliw.')},
    w_nahuel2:()=>{S.items.lawen+=2;S.items.mudai+=2;return L('','Epu lawen ka epu mudai!','Dos lawen y dos mudai.')}};
  if(W[what]){sfx('lvl');return say([W[what]()])}
  return old(x,y,what)}}

/* ---------- the world map's pictures ---------- */
const WCACHE={};
function wDecode(e){const rows=e.f[0],h=rows.length,w=rows[0].length,[cv,c]=mk(w,h),img=c.createImageData(w,h),o=img.data,rgb={};
  for(const ch in e.pal){const hx=e.pal[ch];rgb[ch]=[parseInt(hx.slice(1,3),16),parseInt(hx.slice(3,5),16),parseInt(hx.slice(5,7),16)]}
  for(let y=0;y<h;y++){const r=rows[y];for(let x=0;x<w;x++){const ch=r[x];if(ch==='.')continue;const q=(y*w+x)*4,v=rgb[ch];o[q]=v[0];o[q+1]=v[1];o[q+2]=v[2];o[q+3]=255}}
  c.putImageData(img,0,0);return cv}
function wSpr(k){return WCACHE['s'+k]||(WCACHE['s'+k]=wDecode(WORLDART.spr[k]))}
function wTex(k){if(WCACHE['t'+k])return WCACHE['t'+k];const cv=wDecode(WORLDART.tex[k]),d=cv.getContext('2d').getImageData(0,0,32,32).data;return WCACHE['t'+k]=d}
/* ground: each tile has a terrain; textures cover 2x2 tiles; edges are pushed about by a smooth noise so
   coasts, roads and forest floors meet raggedly, with foam on the water's edge and wet sand along it */
/* the river's bed between the dam and Concepción: every water tile there but one thread */
function bioDry(x,y){if(x<24||x>47||y<74||y>78)return false;let top=y;while(grid[top-1][x]==='~')top--;let bot=y;while(grid[bot+1][x]==='~')bot++;if(top===bot)return false;return y!==(h2(x>>2,3,97)<.5?top:bot)&&!(x%4===0&&true)}
function worldGround(){
  const mw=M.w*T,mh=M.h*T,[cv,c]=mk(mw,mh),img=c.createImageData(mw,mh),o=img.data;
  const sea=Array.from({length:M.h},()=>new Uint8Array(M.w));{const q=[];for(let y=0;y<M.h;y++)if(grid[y][0]==='~'){sea[y][0]=1;q.push([0,y])}
    while(q.length){const [x,y]=q.pop();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<M.w&&Y<M.h&&!sea[Y][X]&&(grid[Y][X]==='~'||grid[Y][X]==='6')){sea[Y][X]=1;q.push([X,Y])}}}}
  const isW=(x,y)=>x<0||y<0||x>=M.w||y>=M.h?true:grid[y][x]==='~'||grid[y][x]==='6';
  const dist=Array.from({length:M.h},()=>new Uint8Array(M.w).fill(9));
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)if(isW(x,y)){let d=9;for(let r=1;r<=3&&d===9;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(!isW(x+a,y+b)&&Math.max(Math.abs(a),Math.abs(b))===r)d=Math.min(d,r);dist[y][x]=d}
  const near=(x,y)=>{const m={};for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=M.w||Y>=M.h)continue;const k=cls(X,Y,1);if(k)m[k]=(m[k]||0)+1}let best=null,bn=0;for(const k in m)if(m[k]>bn){bn=m[k];best=k}return best||'grass'};
  function cls(x,y,noRec){const ch=grid[y][x],east=x>=56;
    if(ch!=='='&&ZONE[x+','+y]&&ZONEK[ZONE[x+','+y]])return 'yard';                    /* the trodden ground at a lof's or a city's door */
    if(ch==='~'&&!S.flags.free4&&bioDry(x,y))return 'sand';                              /* the Biobío below the dam, a thread of water until Chapter 4 is done */
    if(ch==='~'||ch==='6')return sea[y][x]?(dist[y][x]>=3?'sea':'shallow'):'river';
    if(ch==='.')return 'sand';if(ch==='b'||ch==='#'&&east)return 'steppe';if(ch==='=')return 'road';if(ch==='W')return 'wheat';
    if(ch==='a'||ch==='h')return 'ash';if(ch==='"')return east?'steppe':'tall';if(ch==='7')return 'road';if(ch==='u'||ch==='z')return 'rock';
    if(ch==='i')return 'grass2';if(ch==='d'||ch==='C'||ch==='I'||ch==='e')return noRec?null:near(x,y);
    if(east&&ch===',')return 'grass';
    const v=h2(x>>2,y>>2,31);return v<.08?'flowers':'grass'}
  /* soft edges (Dec 22, 2026): every pixel looks at the nine tiles around it, each weighted by a smooth bump, and takes the kind of
     ground that weighs most.  Straight borders stay where they are, corners become curves and staircases become slopes. */
  const NAMES=['grass','grass2','flowers','tall','sand','road','sea','shallow','river','wheat','ash','steppe','rock','yard'],ID={};NAMES.forEach((k,i)=>ID[k]=i);
  const W0=M.w,H0=M.h,C=new Uint8Array(W0*H0);for(let y=0;y<H0;y++)for(let x=0;x<W0;x++)C[y*W0+x]=ID[cls(x,y)];
  { /* a river that reaches the sea stays a river: shallows only near deep water */
    const D=new Uint8Array(W0*H0).fill(99),q=[];for(let i=0;i<C.length;i++)if(C[i]===ID.sea){D[i]=0;q.push(i)}
    for(let h=0;h<q.length;h++){const i=q[h],x=i%W0;if(D[i]>=5)continue;for(const [ok,n] of [[x>0,i-1],[x<W0-1,i+1],[i>=W0,i-W0],[i<C.length-W0,i+W0]])if(ok&&D[n]===99&&(C[n]===ID.shallow)){D[n]=D[i]+1;q.push(n)}}
    for(let i=0;i<C.length;i++)if(C[i]===ID.shallow&&D[i]===99)C[i]=ID.river}
  const FL=new Uint8Array(W0*H0);   // tiles whose eight neighbours are all the same need no weighing
  for(let y=1;y<H0-1;y++)for(let x=1;x<W0-1;x++){const i=y*W0+x,k=C[i];FL[i]=C[i-1]===k&&C[i+1]===k&&C[i-W0]===k&&C[i+W0]===k&&C[i-W0-1]===k&&C[i-W0+1]===k&&C[i+W0-1]===k&&C[i+W0+1]===k?1:0}
  const TX=NAMES.map(k=>wTex(k==='rock'?'steppe':k==='yard'?'road':k));
  // smooth noise so no border is ruler-straight: a coarse random grid, interpolated
  const NC=18,NW=Math.ceil(mw/NC)+2,NH=Math.ceil(mh/NC)+2,nx=new Float32Array(NW*NH),ny=new Float32Array(NW*NH);
  for(let i=0;i<NW*NH;i++){nx[i]=h2(i,7,3)*9-4.5;ny[i]=h2(i,9,5)*9-4.5}
  const samp=(a,gx,gy)=>{const fx=gx/NC,fy=gy/NC,ix=fx|0,iy=fy|0,tx=fx-ix,ty=fy-iy,sx=tx*tx*(3-2*tx),sy=ty*ty*(3-2*ty),i=iy*NW+ix;return (a[i]*(1-sx)+a[i+1]*sx)*(1-sy)+(a[i+NW]*(1-sx)+a[i+NW+1]*sx)*sy};
  const kind=new Uint8Array(mw*mh),vote=new Float32Array(NAMES.length);
  for(let gy=0;gy<mh;gy++)for(let gx=0;gx<mw;gx++){
    const wx=Math.max(0,Math.min(mw-.01,gx+.5+samp(nx,gx,gy)))/T,wy=Math.max(0,Math.min(mh-.01,gy+.5+samp(ny,gx,gy)))/T,ix=wx|0,iy=wy|0,i0=iy*W0+ix;
    if(FL[i0]){kind[gy*mw+gx]=C[i0];continue}
    const u=wx-ix,v=wy-iy,a0=.5*(1-u)*(1-u),a2=.5*u*u,a1=1-a0-a2,b0=.5*(1-v)*(1-v),b2=.5*v*v,b1=1-b0-b2;let best=C[i0],bw=0;
    for(let q=-1;q<=1;q++){const Y=Math.max(0,Math.min(H0-1,iy+q)),bq=q<0?b0:q?b2:b1;for(let p=-1;p<=1;p++){const X=Math.max(0,Math.min(W0-1,ix+p)),k=C[Y*W0+X],w=(vote[k]+=bq*(p<0?a0:p?a2:a1));if(w>bw){bw=w;best=k}}}
    for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++)vote[C[Math.max(0,Math.min(H0-1,iy+q))*W0+Math.max(0,Math.min(W0-1,ix+p))]]=0;
    kind[gy*mw+gx]=best}
  const BLK=!S.flags.free5;
  const wetK=k=>k===ID.sea||k===ID.shallow||k===ID.river;
  for(let gy=0;gy<mh;gy++)for(let gx=0;gx<mw;gx++){
    const at=gy*mw+gx,k=kind[at],t=TX[k],ti=((gy&31)*32+(gx&31))*4,q=at*4;let r=t[ti],g=t[ti+1],b=t[ti+2];
    if((k===ID.river||k===ID.shallow)&&BLK&&gy>150*T&&gy<157*T&&gx<31*T){const l=(r+g+b)/3,m=Math.min(1,Math.max(0,(gx/T-4+(h2(gx>>2,gy>>2,161)-.5)*2)/5));r+=(l*.62-r)*m;g+=(l*.52-g)*m;b+=(l*.4-b)*m}   /* the black river at Ainil, until Chapter 5 is done */
    if(k===ID.rock){const l=(r+g+b)/3;r=g=b=l*.78;r+=6;b+=10}
    // foam and wet sand where land and water meet
    const wet=wetK(k),k2=kind[Math.min(mh-1,gy+2)*mw+gx],k3=kind[Math.max(0,gy-2)*mw+gx],k4=kind[gy*mw+Math.min(mw-1,gx+2)],k5=kind[gy*mw+Math.max(0,gx-2)];
    if(wetK(k2)!==wet||wetK(k3)!==wet||wetK(k4)!==wet||wetK(k5)!==wet){
      if(wet){if((gx+gy)&1||h2(gx,gy,4)<.5){r=r*.3+200;g=g*.3+225;b=b*.3+228}}
      else if(k===ID.sand||k===ID.steppe){r*=.82;g*=.82;b*=.86}
      else{r*=.9;g*=.9;b*=.9}}
    o[q]=r;o[q+1]=g;o[q+2]=b;o[q+3]=255}
  c.putImageData(img,0,0);return cv}
/* a fence tile, posts and two rails, in the tileset's wood */
function wFence(h,v){const k='fence'+h+v;if(WCACHE[k])return WCACHE[k];const [cv,c]=mk(16,18);
  const D='#4a2c14',M2='#7a4a24',Lt='#a8703a';
  if(h){R(c,0,6,16,2,M2);R(c,0,6,16,1,Lt);R(c,0,11,16,2,M2);R(c,0,11,16,1,Lt)}
  if(v){R(c,7,0,2,18,M2);R(c,7,0,1,18,Lt)}
  R(c,6,3,4,14,D);R(c,7,3,2,13,M2);R(c,7,3,1,13,Lt);if(!h&&!v){R(c,0,6,16,2,M2)}
  return WCACHE[k]=cv}
const WGATE={log:'log',stone:'stone',brush:'bush',machine:'machine',thicket:'thicket',nest:'nest',sludge:'sludge',fgate:'fgate',boulder:'boulder'};
function worldProp(ch,x,y){
  const S1=(k,yy,ox,oy,sh)=>{const cv=wSpr(k);return {y:yy,cvs:cv,dx:x*T+8-(cv.width>>1)+(ox||0),dy:y*T+16-cv.height+(oy||0),sh:sh||[x*T+8,y*T+14,7,2]}};
  if(ch==='T')return S1(h2(x,y,2)<.5?'roble':'roble2',y+.9);
  if(ch==='o')return S1('koyam',y+.9);
  if(ch==='i')return S1(h2(x,y,3)<.5?'pino':'pino2',y+.9);
  if(ch==='y')return S1('pewen',y+.9);
  if(ch==='h')return S1('burnt',y+.9);
  if(ch==='#')return S1('boulder',y+.8,0,0,[x*T+8,y*T+14,8,2]);
  if(ch==='u'){if(y%2||x%2!==((y>>1)%2))return null;   /* one peak per 2x2 tiles, staggered, so the range reads as mountains */
    const k=x<30?'peak0':['peak1','peak2','peak3','peak0'][Math.floor(h2(x,y,5)*3.4)];return S1(k,y+1.4,8,14,[x*T+16,y*T+30,14,3])}
  if(ch==='z')return S1('volcano',y+.97,0,6,[x*T+8,y*T+15,16,3]);
  if(ch==='e')return S1('arch',y+.5,0,0,[x*T+8,y*T+15,9,2]);
  if(ch==='9'){const hz=(x>0&&grid[y][x-1]==='9')||(x<M.w-1&&grid[y][x+1]==='9'),vt=(y>0&&grid[y-1][x]==='9')||(y<M.h-1&&grid[y+1][x]==='9');const cv=wFence(hz?1:0,vt?1:0);return {y:y+.7,cvs:cv,dx:x*T,dy:y*T-2,sh:[x*T+8,y*T+14,6,1]}}
  if(ch==='R'&&(x===0||grid[y][x-1]!=='R')&&(y===0||grid[y-1][x]!=='R')){let bw=0,bh=0;while(x+bw<M.w&&grid[y][x+bw]==='R')bw++;while(y+bh<M.h&&grid[y+bh][x]==='R')bh++;
    const cv=wSpr('ruka');RUKAS.push([x*T+bw*8+8,y*T+bh*16-cv.height+4]);return {y:y+bh-.1,cvs:cv,dx:x*T+bw*8-(cv.width>>1),dy:y*T+bh*16-cv.height+2,sh:[x*T+bw*8,y*T+bh*16-1,bw*8+2,3]}}
  if(ch==='7'){const lx2=(x===0||grid[y][x-1]!=='7')?0:((()=>{let k=0;while(x-k-1>=0&&grid[y][x-k-1]==='7')k++;return k})()),ty=(y===0||grid[y-1][x]!=='7')?0:1;
    if(ty||lx2%2)return null;const cv=wSpr('shed');return {y:y+1.9,cvs:cv,dx:x*T,dy:y*T+32-cv.height,sh:[x*T+16,y*T+31,14,2]}}
  if(ch==='6'&&(x===0||grid[y][x-1]!=='6')&&(y===0||grid[y-1][x]!=='6')){const cv=wSpr('cage');return {y:y+.2,cvs:cv,dx:x*T,dy:y*T+4,sh:[x*T+16,y*T+30,.1,.1]}}
  if(ch==='d'&&M.gates){const g=M.gates[x+','+y];if(!g)return null;
    if(g.kind==='pudu'||g.kind==='dogs'){const cv=gateCanvas(g.kind);return {y:y+.9,cvs:cv,dx:x*T+8-(cv.width>>1),dy:y*T+16-cv.height,sh:[x*T+8,y*T+14,7,2]}}
    return S1(WGATE[g.kind]||'stone',y+.9)}
  return null}
/* the two gates drawn from the cast's own sprites: the sick püdü and the forestry's dogs */
function gateCanvas(kind){const k='gate'+kind;if(WCACHE[k])return WCACHE[k];let cvs,c;
  if(kind==='pudu'){const s=SHEETS.pet_pudu?shFrame('pet_pudu','pet',0):null;[cvs,c]=mk(24,16);
    if(s){c.save();c.translate(12,15);c.rotate(-.12);c.drawImage(s,-12,-Math.round(s.height*24/s.width),24,Math.round(s.height*24/s.width));c.restore();c.globalCompositeOperation='source-atop';c.fillStyle='rgba(90,90,110,.35)';c.fillRect(0,0,24,16);c.globalCompositeOperation='source-over'}}
  else{[cvs,c]=mk(26,16);const d=SHEETS.dog?shDir('dog','m_','down',0):null;if(d){c.drawImage(d,0,16-d.height);c.drawImage(d,26-d.width,16-d.height)}}
  return WCACHE[k]=cvs}
