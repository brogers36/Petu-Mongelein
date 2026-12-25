/* ============================================================
   OPEN COUNTRY (Dec 2026, second round): places to walk into that are neither a lof nor a city, and the
   thresholds of every place on the world map.  Every line of Mapudungun is a draft for review.
   ============================================================ */
Object.assign(KONEW,{
  man1:{who:'Pichi domo',q:[L('Pichi domo','Konew! Lipang niey, welu kuwü nielay; wenu amukey, welu namun mew ka trekakey. Chem am?','¡Adivinanza! Tiene alas (brazos), pero no manos; anda por el cielo, pero también camina. ¿Qué es?')],
    o:[{m:'Mañke',ok:1},{m:'Küyen'},{m:'Tromü'}],win:[L('Pichi domo','Mañke! Feley!','¡El cóndor! ¡Así es!')],gift:()=>{S.items.ngulliw+=3;return L('','Küla ngülliw elueymew.','Te regala tres piñones.')}},
  kul1:{who:'Fücha',q:[L('Fücha','Konew! Wün nielay, welu dungukey; namun nielay, welu lefkey. Chem am?','¡Adivinanza! No tiene boca, pero habla; no tiene pies, pero corre. ¿Qué es?')],
    o:[{m:'Lewfü',ok:1},{m:'Kura'},{m:'Ruka'}],win:[L('Fücha','Lewfü! Küme allküimi.','¡El río! Escuchaste bien.')],gift:()=>{S.items.mudai+=2;return L('','Epu mudai elueymew.','Te regala dos mudai.')}},
  wen1:{who:'Pichi domo',q:[L('Pichi domo','Konew! Kom pun amukey, kom antü umawkey; epu fütrake nge niey. Chem am?','¡Adivinanza! Anda toda la noche, duerme todo el día; tiene dos ojos grandes. ¿Qué es?')],
    o:[{m:'Kongkong',ok:1},{m:'Achawall'},{m:'Challwa'}],win:[L('Pichi domo','Kongkong! Kimnieimi!','¡El tucúquere (búho)! ¡Sabes!')],gift:()=>{S.gold+=40;return L('','Meli mari ngülliw!','Cuarenta ngülliw.')}}});

/* rows are written without their borders: 24 wide, padded with the floor; the way out is in the middle of the south side */
const WILDW=26;
function wildRows(border,floor,rows,top){
  const mid=WILDW>>1,out=[(top||border).repeat(WILDW)];
  for(const r of rows)out.push(border+r.padEnd(WILDW-2,floor)+border);
  out.push(border.repeat(mid)+'='+border.repeat(WILDW-mid-1));return out}
const WILDS={
 w_welen:{name:'Welen wingkul',es:'El cerro Huelén: un mirador sobre Santiago',floor:',',bg:'field',trees:'koyam',song:'epew',rows:wildRows('T',',',[
   '####,,,####,,,,####,,,##','##C#,,,,,#,,,,,,#,,,,,,#','#,,,,"",,,,,,,,,,"",,,,,',',,##,,,,,,I,,,,,,,,,,##,',',,,,,,,,,======,,,,,,,,,','T,,,"",,,=,,T,=,,,,"",,,',',,,,,,,,,=,,,,=,,T,,,,,T',',,T,,,,,,==,,==,,,,,,,,,',',,,,,,,,,,=,,=,,,,,T,,,,','T,,"",,,,,====,,,,,,,,,,',',,,,,,T,,,,,=,,,,"",,,T,',',,,,,,,,,,,,=,,,,,,,,,,,']),
  signs:{'11,4':[L('','Kom waria pengekey tüfa mew. Kuyfi «Welen» pingekefuy tüfachi wingkul.','Desde aquí se ve toda la ciudad. Antes este cerro se llamaba «Welen».')]},chest:()=>{S.gold+=70;S.items.kofke+=2;return L('','Regle mari ngülliw ka epu kofke!','Setenta ngülliw y dos kofke.')},
  folk:[{look:'child',at:[15,6],who:'Weche wentru',lines:[L('Weche wentru','Tüfa mew küpaken mapudungun chillkatualu. Santiago mew ñüküf ngelay, tüfa mew müten.','Vengo aquí a estudiar mapudungun. En Santiago no hay silencio; solo aquí.')]}],
  foes:[{x:5,y:7,party:['dron','guardia'],lv:[8,4]}]},
 w_tren:{name:'Kuyfi estasion',es:'La estación vieja: el tren ya no pasa',floor:',',bg:'field',trees:'koyam',song:'epew',rows:wildRows('T',',',[
   '7777,,,,,,#,C,#,,,,,,777','7777,,,,,,#,,,#,,,,,,777',',,,,,,,,,,##G##,,,,,,,,,','b=b=b=b=b=b=b=b=b=b=b=b=','======================= ',',,,,,,,,,,,,,,,,,,,,,,,,',',,O,,,,,,,,,,,,,,,,,,O,,',',,,,,,B,,,,,,,,,,B,,,,,,',',,,,,,,,,,,,,,,,,,,,,,,,',',,888,,,,,,,,,,,,,,888,,',',,888,,,,,,,,,,,,,,888,,',',,,,,,,,,,,,=,,,,,,,,,,,'].map(r=>r.replace(' ','='))),
  chest:()=>{S.gold+=90;S.items.charki+=3;return L('','Aylla mari ngülliw ka küla charki!','Noventa ngülliw y tres charki.')},
  folk:[{look:'elder',at:[9,7],who:'Ferroviario',lines:[L('Ferroviario','Treinta años cambié las agujas aquí. Las dos piedras van en las dos losas, y la bodega se abre sola.','(en castellano)')]}],foes:[]},
 w_trayenko:{name:'Trayenko',es:'Un salto de agua al pie de la cordillera',floor:',',bg:'forest',trees:'mawida',song:'nag',rows:wildRows('T',',',[
   '#######,,,~~~,,,########','######,,,,~~~,,,,#######','####,,,,,,~~~,,,,,,,#C##','###,"",,,,~~~,,,,"",,,##','T,,,,,,,~~~~~~~,,,,,,,,T',',,,,,,,~~~~~~~~~,,,,T,,,',',,T,,,,~~~~~~~~~,,,,,,,,',',,,,"",,~~~~~~~,,,,"",,,','T,,,,,,,,,~~,,,,,,,,,,T,',',,,,T,,,,bbbb,,,,,T,,,,,',',,,,,,,,,,~~=,,,,,,,,,,,',',,"",,,,,~~,=,,,,,"",,,,']),
  chest:()=>{S.items.lawen+=3;S.items.diwen+=2;return L('','Küla lawen ka epu diweñ!','Tres lawen y dos diweñ.')},
  folk:[{look:'kuku',fem:1,at:[18,8],who:'Lawentuchefe',lines:[L('Lawentuchefe','Trayenko mew ñochi dungungekey. Ko ka allkütukey.','Junto al salto se habla despacio. El agua también escucha.'),L('Lawentuchefe','Tüfa ko mew lawen küme tremkey.','Con esta agua los remedios crecen bien.')]}],
  foes:[{x:5,y:6,party:['fotra','pichifotra'],lv:[7,4]}]},
 w_kollof:{name:'Kollofwe',es:'Las rocas donde se saca cochayuyo',floor:'.',bg:'coast',trees:'lafken',song:'coast',rows:wildRows('T','.',[
   '~~~~~~~~~~~~~~~~~~~~~~~~','~~#~~~~~~~##~~~~~~~#~~~~','~~##~~~#~~~~~~~##~~~~~~~','~~~~~~~~~~~~~~~#C~~~~~~~','..~~~~....~~~~~..~~~....','.....................#..','..#.........#...........','.................#......','......#.................','..#...............#.....','..........#.............','............=...........'],'~'),
  chest:()=>{S.gold+=60;S.items.charki+=2;S.items.merken+=2;return L('','Kayu mari ngülliw, epu charki ka epu merkeñ!','Sesenta ngülliw, dos charki y dos merkeñ.')},
  folk:[{look:'fisherw',fem:1,at:[7,7],who:'Kollofkamañ',lines:[L('Kollofkamañ','Lafken nagle, kollof entukeiñ. Kom entukelayiñ: ka tripantu ka duamyeafiyiñ.','Cuando baja la marea sacamos cochayuyo. No lo sacamos todo: el otro año también lo vamos a necesitar.')]},
    {look:'childf',fem:1,at:[18,10],who:'Pichi domo',lines:[L('Pichi domo','Kiñe lame pefiñ! Kurantu mew umawküley.','¡Vi un lobo marino! Está durmiendo entre las piedras.')]}],
  foes:[{x:14,y:8,party:['pichifotra','pichifotra','pichifotra'],lv:[6,4]}]},
 w_areko:{name:'Are ko',es:'Aguas calientes: aquí se descansa',floor:',',bg:'forest',trees:'mawida',song:'lof',rows:wildRows('T',',',[
   '####,,,,,,,,,,,,,,,,####','#,,,,~~~~,,,,,,~~~~,,,C#',',,,,~~~~~~,,,,~~~~~~,,,,',',,,,~~~~~~,,,,~~~~~~,,,,','T,,,,####,,,,,,####,,,,T',',,,,,,,,,,,,,,,,,,,,,,,,',',,"",,,,,,F,,,,,,,"",,,,',',,,,,,,,,,,,,,,,,,,,,,,,',',,T,,,,,,,,,,,,,,,,T,,,,',',,,,,,,,,,,,=,,,,,,,,,,,']),
  chest:()=>{S.items.mudai+=3;return L('','Küla mudai!','Tres mudai.')},
  folk:[{look:'kuku',fem:1,at:[9,8],who:'Kuku',talk:()=>say([L('Kuku','Are ko mew ürkütupamün. Fütra mawida ñi piwke ka are ngey.','Vengan a descansar en el agua caliente. El corazón de la gran montaña también es caliente.')],
      ()=>{healAll();S.sp=SPMAX;persist();sfx('heal');say([L('','Kom tamün newen wiñotuy.','Todos recuperan sus fuerzas.')])})}],foes:[]},
 w_mallin:{name:'Malliñ',es:'Un humedal en medio de la tierra seca',floor:'"',bg:'field',trees:'chacay',song:'epew',pal:'puelmapu',rows:wildRows('#',',',[
   ',,,,,,,,,,,,,,,,,,#,C,#,',',,"",,~~~~~,,,,,,,#,,,#,',',,,,~~~~~~~~,,"",,##G##,',',"",~~~""~~~~,,,,,,,,,,,',',,,,~~~~~~~~~,,,,,,O,,,,',',,,,,~~~~~~~,,,,,,,,,,,,',',,"",,,~~~,,,,,,,B,,,"",',',,,,,,,,,,,,,,,,,,,,,,,,',',"",,,,,,,,,"",,,,,,,,,,',',,,,,,,,,,,,=,,,,"",,,,,']),
  chest:()=>{S.items.merken+=2;S.items.lawen+=2;S.gold+=50;return L('','Epu merkeñ, epu lawen ka kechu mari ngülliw!','Dos merkeñ, dos lawen y cincuenta ngülliw.')},
  folk:[{look:'vecino',at:[13,6],who:'Kawellu kamañ',lines:[L('Kawellu kamañ','Malliñ mew kom kulliñ pütokokey: kawellu, luan, pu üñüm.','En el humedal beben todos los animales: caballos, guanacos, pájaros.'),L('Kawellu kamañ','Malliñ angküle, iñchiñ ka amutuaiñ.','Si se seca el humedal, nosotros también tendremos que irnos.')]}],
  foes:[{x:18,y:9,party:['guardia','dron'],lv:[8,4]}]},
 w_pewenentu:{name:'Pewenentu',es:'Un gran bosque de pewen (araucarias)',floor:',',bg:'forest',trees:'pewen',song:'nag',rows:wildRows('y',',',[
   ',,,y,,,,,y,,,,y,,,,,y,C,',',,,,,,y,,,,,,,,,y,,,,,,,','y,,,y,,,,,,y,,,,,,,,y,,,',',,,,,,,,y,,,,,y,,,,,,,,y',',,y,,,,,,,,,,,,,,,y,,,,,',',,,,,y,,,,y,,,,,y,,,,y,,','y,,,,,,,,,,,,y,,,,,,,,,,',',,,y,,,y,,,,,,,,,,y,,,,,',',,,,,,,,,,,,,,,y,,,,,y,,',',,y,,,y,,,,,=,,,,,,,,,,,']),
  chest:()=>{S.items.ngulliw+=8;return L('','Pura ngülliw!','Ocho piñones.')},
  folk:[{look:'kuku',fem:1,at:[13,8],who:'Kuku',talk:()=>{if(S.flags.pewgift)return say([L('Kuku','Ka tripantu ka küpatumün.','Vuelvan el otro año también.')]);S.flags.pewgift=1;S.items.ngulliw+=4;persist();
      say([L('Kuku','Ngülliw nagi. Pichin nüiñ, pichin elkeiñ: choroy, kulliñ, che, kom iingün.','Cayó el piñón. Tomamos un poco y dejamos un poco: los choroyes, los animales y la gente, todos comen.'),L('','Meli ngülliw elueymünmew.','Les regala cuatro piñones.')])}},
    {look:'childf',fem:1,at:[7,5],who:'Pichi domo',lines:[L('Pichi domo','Tüfachi pewen doy fücha ngey tañi laku ñi laku mew!','¡Este pewen es más viejo que el abuelo de mi abuelo!')]}],
  foes:[{x:18,y:4,party:['operario','dron'],lv:[8,4]}]},
 w_chadi:{name:'Chadiwe',es:'La salina: tierra blanca de sal',floor:'.',bg:'field',trees:'chacay',song:'epew',pal:'salar',rows:wildRows('#','.',[
   '........................','..#.............777..C..','................777.....','....~~~~.......9999999..','...~~~~~................','...~~~~.......#.........','.................~~~~...','.#...............~~~~~..','..................~~~~..','............=...........']),
  chest:()=>{S.items.charki+=4;S.gold+=40;return L('','Meli charki ka meli mari ngülliw!','Cuatro charki y cuarenta ngülliw.')},
  signs:{},
  folk:[{look:'elder',at:[9,7],who:'Chadife',lines:[L('Chadife','Tüfa mew kuyfi chadi yekefuiñ, ka Gulu mapu mew trafkintukefuiñ.','Desde antiguo sacábamos sal aquí y la intercambiábamos en Gulumapu, al otro lado de la cordillera.'),L('Chadife','Fewla kake che «litio» kintupay.','Ahora otra gente viene a buscar «litio».')]}],
  foes:[{x:16,y:6,party:['dron','dron','guardia2'],lv:[9,4]},{x:4,y:8,party:['operario','dron'],lv:[8,4]}]}};
for(const key in WILDS){if(!WORLDPTS[key])continue;const w=WILDS[key],rows=w.rows,chests={};
  rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='C')chests[x+','+y]='wild:'+key}));
  MAPS[key]={name:w.name,g:{es:w.es},floor:w.floor,bg:w.bg,trees:w.trees,song:w.song,pal:w.pal,region:'place',rows,w:rows[0].length,h:rows.length,signs:w.signs||{},chests,lv:[7,4],
    ents:w.folk.map((f,i)=>({id:key+'_'+i,kind:'npc',look:f.look,fem:f.fem,x:f.at[0],y:f.at[1],dir:'down',fixed:1,talk:f.talk||(()=>say(f.lines)),bub:['Mari mari!']})).concat(w.foes.map(f=>Object.assign({kind:'enemy'},f))),
    edges:{down:{to:'wallmapu',x:0,y:0}},arrive:[WILDW>>1,rows.length-2]};
  MAPS.wallmapu.enter[WP(key)]={to:key,x:WILDW>>1,y:rows.length-2,dir:'up'};
  MAPS.wallmapu.signs[WP(key+'_sign')]=[L('',w.name,w.es)]}
{const old=openChest2;openChest2=function(x,y,what){if(typeof what==='string'&&what.startsWith('wild:')){sfx('lvl');return say([WILDS[what.slice(5)].chest()])}return old(x,y,what)}}

