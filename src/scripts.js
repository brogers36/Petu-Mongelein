/* ============================================================
   SCRIPTS · dialogue, shop, chests · Chapter 1 (Lafkenche)
   Every line: Mapudungun first; the Spanish gloss shows only when the
   gloss is switched on. All new Mapudungun is listed in docs/review.md.
   ============================================================ */
const K='Kallfüray';
function levelUpCheck(){}
function fireSave(){
  healAll();S.sp=SPMAX;S.save={map:CUR,x:P.x,y:P.y};persist();sfx('heal');
  const n=nIdx(S.party.length),v=['ürkütuimi','ürkütuimu','ürkütuimün'][n],pos=['tami','tamu','tamün'][n];
  say([L('','Inaltu kütral mew '+v+'. Wiñotuay kom '+pos+' newen ka guardangekey '+pos+' femün.',(n?'Descansan':'Descansas')+' alrededor del kütral. Todo '+(n?'su':'tu')+' newen y fuerza vuelve y se guarda '+(n?'su':'tu')+' progreso.')]);
}
function introScript(){say([L('','Chuchu mew dungunge. Konpafinge ka pantalla mew füllmafinge mi dunguafiel.','Habla con tu chuchu. Acercate y toca la pantalla para hablar con ella.')])}

/* ---------- ruka ---------- */
function chuchuTalk(){
  if(S.flags.chuchu1)return say(S.flags.free1?[L('Chuchu','Petu mongeleiñ, '+K+'. Küme küdaw.','Todavía estamos vivos, Buen trabajo.'+K+'. Buen trabajo.')]:
    [L('Chuchu','Amuyiawnge lof mew. Longko eymi mütrümeymew.','Ve al lof. El longko te mandó llamar.')]);
  say([L('Chuchu','Mari mari, '+K+'.','Hola, Kallfüray.'+K+'.'),
    L(K,'Mari mari, chuchu. Chumleimi?','Hola, chuchu. ¿Cómo estás?'),
    L('Chuchu','Kümelelan. Lafken kutranküley.','No estoy bien. El mar está enfermo.'),
    L('Chuchu','Salmonera pingechi empüresa ñi pu podnechi dungu lafken mew konürkey. Pu challwa langümniefi.','la suciedad de la empresa salmonera ha entrado al mar. Está matando los peces.'),
    L('Chuchu','Fewla trawüay pu mülechi che lof mew. Longko eymi mütrümeymew.','Ahora la gente del lof hará un trawün. El longko te mandó llamar.'),
    L('Chuchu','Eymi werkenngeimi: amupunge, dungupunge.','Tú eres werken: ve, habla.'),
    L('Chuchu','Tüfachi pifillka yenge. Pifillkatuaimi, ka püdü küpayay.','Lleva esta pifillka. La vas a tocar y vendrá el püdü.'),
    Object.assign(L('','Llowfimi ta pifillka. Kewan mew, pifillkatuyüm eymi, küpayay kulliñ kompañ. Feyti püdu mongelkeafi kom mi wenüy (feli newen ✦)','Recibes la pifillka. En batalla, su silbido llama a un animal compañero; el püdü cura a todos tus amigos (cuesta newen ✦).'),{fx:()=>sfx('lvl')})],
    ()=>{S.flags.chuchu1=1;if(!S.obj.includes('pifillka'))S.obj.push('pifillka');if(!S.pets.includes('pudu'))S.pets.push('pudu');persist()});
}
/* ---------- lof ---------- */
function lonkoTalk(){
  if(S.flags.free1)return say([L('Longko','Taiñ lafken wiñotuy. Petu mongeleiñ!','Nuestro mar volvió. ¡Todavía estamos vivos!')]);
  if(S.flags.trawun)return say([L('Longko',(S.party.length===2?'Amumu':'Amumün')+'! Turpu ñamfallayay taiñ lafken.','¡Vayan! Nuestro mar nunca deberá perderse.')]);
  if(!S.flags.chuchu1)return say([L('Longko','Mari mari, '+K+'. Tami chuchu eymi kintunieeymew.','Hola, '+K+'. Tu chuchu te busca.')]);
  say([L('Longko','Küme mi küpan, '+K+'.','Qué bueno que viniste, '+K+'.'),
    L('Longko','Tüfa Nawel. Wenteche ngey; Temuko mew küpay.','Este es Nawel. Es wenteche; vino de Temuco.'),
    L('Nawel','Mari mari, lamngen. Iñche weychafe ngen.','Hola, hermana. Soy weychafe.'),
    L('Nawel','Taiñ mapu mew ka kom püle konpay empresa.','En nuestras tierras también entraron empresas por todas partes.'),
    L('Longko','Don Ruperto Lodo ñi salmonera ti lafken müntunenturkefi.','La salmonera de Don Ruperto Lodo robó el mar.'),
    L('Longko','Amumu, wekeche! Petu mongeleiñ: turpu ñamfallayay ti lafken.','¡Vayan, jóvenes! Todavía estamos vivos: el mar nunca se deberá perder.'),
    Object.assign(L('','Nawel ka eymi weichatuaimu.','Ahora Nawel peleará a tu lado.'),{fx:()=>sfx('lvl')}),
    L('Longko','Kewalayaimu. Newen dungu mew liftuaimu kom weda dungu.','No van a pelear. Con palabras de poder van a limpiar todo lo malo.'),
    L('Longko','Kallfüray, eymi werken: tami dungu «Wiñotun». Pu che wiñotuay ñi pu che mew.','Kallfüray, tú eres werken: tu palabra es «Wiñotun». Las personas volverán con su gente.'),
    L('Longko','Nawel, eymi weychafe: tami dungu «Ñüküfkülen». Makina ñüküfküleay.','Nawel, tú eres weychafe: tu palabra es «Ñüküfkülen». Las máquinas se quedarán quietas.'),
    L('Longko','Kom eymu: «Liftun». Ka tüfa foye yemu.','Y para los dos: «Liftun». Lleven también esta rama de foye.'),
    L('Longko','Wallmapu mew kom püle müley weda dungu. Wüne taiñ lafken liftumu; feymew kake mapu.','En todo Wallmapu hay daño. Primero limpien nuestro mar; después, las otras tierras.'),
    L('','Lof ñi ngulu püle Wallmapu rüpü müley; puel püle, lafken rüpü.','Por el oeste del lof salen a los caminos de Wallmapu; por el este, al camino de la costa y la salmonera.'),
    Object.assign(L('','Newen dungu · foye','Reciben las palabras de poder y una rama de foye (en Chemkün: limpia a todos los enemigos, una vez por encuentro). En un encuentro, elige «?» si tienes dudas.'),{fx:()=>sfx('lvl')}),
    Object.assign(L('','Nawel weichatuay eymu mew.','Ahora Nawel peleará a su lado.'),{fx:()=>sfx('lvl')})],
    ()=>{S.flags.trawun=1;joinParty('nawel');if(!S.obj.includes('foye'))S.obj.push('foye');ents=ents.filter(e=>e.id!=='nawel0');persist()});
}
function shop(){
  say([L('Ngillakafe','Mari mari! Chem ngillayaimi?','¡Hola! ¿Qué vas a comprar?')],list);
  function list(){
    const opts=[];
    for(const k in ITEMS)opts.push({m:ITEMS[k].m+'  ·  '+ITEMS[k].p,g:gl(ITEMS[k].p+' ngülliw · '+ITEMS[k].es),v:'i:'+k});
    for(const k in GEAR)if(!GEAR[k].nobuy)opts.push({m:GEAR[k].m+'  ·  '+GEAR[k].p,g:gl(S.gear[k]?'(ya lo tienen)':GEAR[k].p+' ngülliw · '+GEAR[k].es),v:'g:'+k,dis:!!S.gear[k]});
    opts.push({m:'Pewkayal',g:gl('Hasta luego (salir)'),v:'x'});
    choose({m:numW(S.gold)+' ngülliw',es:'Tienen '+S.gold+' ngülliw.'},opts,v=>{
      if(v===null||v==='x')return say([L('Ngillakafe','Pewkayal!','¡Hasta luego!')]);
      const [t,k]=v.split(':'),it=t==='i'?ITEMS[k]:GEAR[k];
      if(S.gold<it.p){sfx('bad');return say([L('Ngillakafe','Doy ngülliw duamniemi.','Necesitas más ngülliw (faltan '+(it.p-S.gold)+').')],list)}
      choose({m:it.m+' · '+numW(it.p)+' ngülliw',es:'¿Lo compras?'},[{m:'Ngillayafiñ',g:gl('Lo voy a comprar'),v:1},{m:'Ngillalayafiñ',g:gl('No lo voy a comprar'),v:0}],y=>{
        if(!y)return list();
        S.gold-=it.p;if(t==='i')S.items[k]++;else S.gear[k]=1;
        persist();sfx('pick');say([L('Ngillakafe','Chaltu may!','¡Gracias!')],list)},true,false)
    },true,true);
  }
}
function fisherwTalk(){
  if(S.flags.free1)return say([L('Lafkenche domo','Challwa wiñoturkey! Chaltu may, '+K+'.','¡Volvieron los peces! Gracias, '+K+'.')]);
  if(S.flags.trawun&&!S.flags.trut){S.flags.trut=1;if(!S.obj.includes('trutruka'))S.obj.push('trutruka');persist();sfx('lvl');
    return say([L('Lafkenche domo','Tañi chaw ñi trutruka. Yemün: ñi awkin kom pu che allkükey.','La trutruka de mi padre. Llévenla: su sonido lo escucha todo el mundo.'),
      L('','Llowfimün trutruka. Pengey "chemkün" menú mew. Ñi awkin mew ñüküfnagkefi pu kayñe (kiñe nag).','Reciben una trutruka. En el menú se encuentra en "Chemkün". Su sonido deja quietos a los enemigos (una vez por encuentro).')])}
  say([L('Lafkenche domo','Chem challwa rume pengeley lafken mew.','Ni un pez se ve en el mar.'),L('Lafkenche domo','Ko kurüngetuy. Kuyfi itrofill challwa mülekefuy.','El agua se volvió negra. Antes había toda clase de peces.')]);
}
function palinTalk(){
  say([L('Pichi weche','Palin ayükefiyiñ! Wüño mew küme awkantukeiñ.','¡Nos gusta el palin! Con el wiño jugamos bien.'),L('Pichi weche','Eymi ka awkantuaimi, lamngen?','¿Tú también vas a jugar, hermana?')]);
}
function vecinoTalk(){
  say([L('Wenüy','Radio mew allkütun: kiñe forestal ka konparkey Nagche mapu mew.','Escuché en la radio: una forestal también entró en tierra nagche.'),L('Wenüy','Petu mongeleiñ, welu müley taiñ doy newentuael.','Todavía estamos vivos, pero tenemos que hacer fuerza.')]);
}
function kidTalk(){
  say([L('Pichi domo',K+'! Eymi am ka weychafengeimi?','¡'+K+'! ¿Tú también eres weychafe?'),L(K,'Iñche werken ngen. Dungukelu ngen.','Yo soy werken. Soy la que habla.')]);
}
/* ---------- rupu / lafken ---------- */
function rayenJoins(){
  joinParty('rayen');persist();
  say([L('Rayen','Chaltu may, lamngen. Iñche Rayen; pewenche ngen, lawentuchefe ngen.','Gracias, hermana. Soy Rayen; soy pewenche, soy lawentuchefe.'),
    L('Rayen','Tüfa lafken mew lawen kintukefun... welu fewla fotra müten müley.','Antes buscaba lawen en esta costa... pero ahora solo hay fango.'),
    L('Rayen','Tañi dungu «Mongen»: fotra mongetuay, mapu mew wiñotuay.','Mi palabra es «Mongen»: el fango volverá a vivir y volverá a la tierra.'),
    Object.assign(L('','Rayen kellualu ngey.','Rayen se une. Su newen, Lawentun, cura a todos; su palabra limpia el doble al fango.'),{fx:()=>sfx('lvl')})]);
}
function fisherTalk(){
  if(S.flags.free1)return say([L('Challwafe','Lafken ka kümeley. Chaltu may!','El mar está bien otra vez. ¡Gracias!')]);
  if(S.flags.trari)return say([L('Challwafe','Lazu mew kayñe trariafimi.','Con el lazo puedes amarrar a un enemigo.')]);
  S.flags.trari=1;if(!S.obj.includes('lazu'))S.obj.push('lazu');persist();sfx('lvl');
  say([L('Challwafe','Mari mari. Kuyfi tüfa lafken mew challwatukefun.','Hola. Antes yo pescaba en este mar.'),
    L('Challwafe','Tüfa lazu yenge: kayñe trariafimi.','Lleva este lazo: vas a amarrar a los enemigos.'),
    L('','Lazu!','Reciben un lazo. En un encuentro (Chemkün): amarra a un enemigo, que pierde dos turnos. No sirve con máquinas ni jefes.')]);
}
function openChest(x,y,what){
  setTileFlag(x,y);sfx('pick');
  if(openChest2(x,y,what)!==false){persist();return}
  if(what==='rukagift'){S.items.kulon+=2;S.gold+=10;persist();return say([L('','Ponwitu mew müley epu külon ka mari ngülliw engün','Adentro hay dos külon y diez ngülliw.')])}
  if(what==='rupugift'){S.items.kofke++;S.items.diwen++;S.items.charki++;persist();return say([L('','Kofke, diweñ ka charki!','Adentro hay un kofke, un diweñ y un charki.')])}
  if(what==='salgift'){S.items.lawen++;S.items.ngulliw+=2;persist();return say([L('','Lawen ka epu ngülliw!','Adentro hay un lawen y dos ngülliw.')])}
  if(what==='wada'){if(!S.obj.includes('wada'))S.obj.push('wada');persist();sfx('lvl');
    return say([L('','Wada!','Una wada escondida en la caleta. En un encuentro (Chemkün): su sonido debilita a todos los enemigos por tres rondas.')])}
  if(what==='chine'){if(!S.pets.includes('chine'))S.pets.push('chine');persist();
    return say([L('','Kiñe chiñe trampa mew müley.','Un chiñe está atrapado en una trampa de la empresa.'),L(K,'Amutunge, pichi chiñe!','¡Vete, chiñecito!'),
      Object.assign(L('','Chiñe kellualu ngey.','El chiñe no se va: se queda con ustedes. Con la pifillka lo pueden llamar; su olor debilita a los enemigos.'),{fx:()=>sfx('lvl')})])}
  say([L('','Ngelay.','Está vacío.')]);
}
/* ---------- the boss and the recovery of the shore ---------- */
function postBoss(o){
  if(M.region==='nagche')return postBoss2(o);
  if(M.region==='wenteche')return postBoss3(o);
  if(M.region==='pewenche')return postBoss4(o);
  if(M.region==='williche'&&CUR==='c5_muelle')return postBoss5(o);
  if(CUR==='c6_lab')return postBoss6(o);
  if(CUR==='c7_tranque')return postBoss7(o);
  if(CUR==='c8_mirador')return postBoss8(o);
  if(CUR==='c9_corazon')return postBoss9(o);
  if(CUR==='s_voces')return postSecret(o);
  S.flags.free1=1;healAll();persist();
  say([L('','Fotra ngewelay. Don Ruperto ñi papel müten mapu mew tranaley.','Ya no hay fango. Solo quedan los papeles de Don Ruperto tirados en la tierra.'),
    L('','Kom pu che lof mew küpaingün.','Llega toda la gente del lof.'),
    L('Longko','Taiñ lafken wiñotuy!','¡Nuestro mar volvió!'),
    L('Nawel','Petu mongeleiñ!','¡Todavía estamos vivos!'),
    L('Rayen','Fewla liftuafiyiñ kom lafken.','Ahora vamos a limpiar todo el mar.'),
    Object.assign(L('','Lafken ka kümeleay.','Las jaulas se desarman y la comunidad recupera la orilla. El mar estará bien otra vez.'),{fx:()=>sfx('lvl')}),
    landsLeft()],()=>{loadMap('lafken',16,10)});
}
function landsLeft(){
  if(S.flags.free1&&S.flags.free2)return L('','Epu mapu liftungey. Kake mapu petu üngümkeeiñmew.','Dos tierras quedaron limpias. Las otras tierras todavía nos esperan.');
  if(S.flags.free1)return L('','Lafken mapu liftungey. Nagche mapu petu kutranküley.','La tierra del mar quedó limpia. La tierra nagche todavía está enferma: búsquenla en Wallmapu, al norte.');
  return L('','Nagche mapu liftungey. Lafken mapu petu kutranküley.','La tierra nagche quedó limpia. La costa todavía está enferma: vuelvan al lof Kallfülafken por Wallmapu.');
}
/* the speaker who is there: the first of these in the party */
const who=(...ids)=>MEMBERS[ids.find(i=>inRoster(i))||S.party[0]].name;
function goTitle(){
  persist();active=null;menu.style.display='none';dlg.style.display='none';banner.style.display='none';B=null;
  mode='title';document.body.classList.remove('inb');$('title').style.display='';$('bCont').style.display='';AU.name=null;playSong('intro');
}
/* engine hooks from the Kewün engine that this game does not use (yet) */
function digFind(){}function kulonBush(){}function pickSpot(){}function portalMenu(){}function pzTouch(){}
function stoneTalk(){}function warpMenu(){}function animalTalk(){}function animalStep(){}
function secretsDone(){return false}let PZ={n:0,lit:new Set()};

/* ============================================================
   CHAPTER 2 · NAGCHE (Forestal Pinorama)
   ============================================================ */
function choferTalk(to,x,y){
  if(!S.flags.trawun)return say([L('Chofer','Mikro petu amulay. Wüle!','El bus todavía no sale. ¡Mañana!')]);
  const there=to==='nlof'?'Nagche mapu':'Lafken';
  if(!S.flags['v:'+to])return say([L('Chofer','Tüfa mikro '+there+' püle amuy. Welu wünelu trekayaimün: rüpü mew kimaimün mapu.','Este bus va hacia '+(to==='nlof'?'tierra nagche':'la costa')+'. Pero la primera vez vayan caminando: en el camino van a conocer la tierra.')]);
  choose({m:'Mikro: '+there+' püle amuaimi?',es:'¿Vas en bus hacia '+(to==='nlof'?'tierra nagche':'la costa')+'?'},[{m:'May, amuan.',g:gl('Sí, voy'),v:1},{m:'Fewla no.',g:gl('Ahora no'),v:0}],v=>{
    if(!v)return;say([L('Chofer','Pürange! Amuiñ!','¡Súbete! ¡Vamos!')],()=>{AU.name=null;loadMap(to,x,y);showBanner(M.name,G(M.g))})},true,true);
}
function nlonkoTalk(){
  if(S.flags.free2)return say([L('Ñaña longko','Witrunko wiñotuy. Mawida ka choyüay. Chaltu may, pu weche.','El estero volvió. El bosque también va a brotar. Gracias, jóvenes.')]);
  if(S.flags.llanka)return say([L('Ñaña longko','Pinal rume rupamün, mawida püle. Forestal ñi campamento fey mew müley.','Crucen el pinar hasta el bosque. El campamento de la forestal está ahí.')]);
  if(!S.flags.free1)return say([L('Ñaña longko','Mari mari, pu weche. Lafken püle küpaimün, pingey.','Hola, jóvenes. Dicen que vienen de la costa.'),
    L('Ñaña longko','Wüne taiñ lafkenche lamngen kellumün; feymew tüfa mew wiñomün.','Primero ayuden a nuestros hermanos lafkenche; después vuelvan aquí.')]);
  say([L('Ñaña longko','Mari mari, pu weche. Lafken püle küpaimün, pingey.','Hola, jóvenes. Dicen que vienen de la costa.'),
    L('Ñaña longko','Fachi lof mew ko ngewelay. Witrunko angküy.','En esta comunidad ya no hay agua. El estero se secó.'),
    L('Ñaña longko','Pino kom ko pütokoy. Forestal Pinorama mawida katrüy, ka kütraltuy.','El pino se bebe toda el agua. La Forestal Pinorama cortó el bosque y lo quemó.'),
    L('Ñaña longko','Chillkatuwe mew müley Llankapan, kimeltuchefe. Fey eymün kelluaimün.','En la escuela está Llankapan, el profesor. Él los va a ayudar.')]);
}
function llankaTalk(){
  if(!S.flags.llanka&&!S.flags.free1)return say([L('Llankapan','Mari mari! Iñche Llankapan, kimeltuchefe ngen.','¡Hola! Soy Llankapan, profesor.'),
    L('Llankapan','Wüne lafken mapu liftumün. Feymew eymün iñchiñ amuaiñ.','Primero limpien la tierra del mar. Después voy con ustedes.')]);
  if(!S.flags.llanka){
    return say([L('Llankapan','Mari mari! Iñche Llankapan, nagche ngen. Pichikeche kimeltukefiñ: mapudungun, mapu, kuyfi dungu.','¡Hola! Soy Llankapan, soy nagche. Enseño a los niños: mapudungun, la tierra, la historia.'),
      L('Llankapan','Pu pichikeche ramtukeenew: "Chumngelu ko ngewelay?" Iñche feypikefiñ: pino mew, forestal mew.','Los niños me preguntan: "¿Por qué ya no hay agua?" Yo les digo: por el pino, por la forestal.'),
      L('Llankapan','Welu dungu müten pilayan. Eymün iñchiñ amuaiñ.','Pero no me voy a quedar en palabras. Voy con ustedes.'),
      L('Llankapan','Tañi dungu: «Kimün». Pu che kimtuay chem ta mapu.','Mi palabra es «Kimün». La gente volverá a entender qué es la tierra.'),
      Object.assign(L('','Llankapan kellualu ngey.','Llankapan se une. Su newen, Kimeltun, muestra a los enemigos y los debilita.'),{fx:()=>sfx('lvl')})],
      ()=>{S.flags.llanka=1;joinParty('llankapan');ents=ents.filter(e=>e.id!=='llanka0');persist()})}
}
function nkidTalk(){say([L('Pichi domo','Kuyfi witrunko mew awkantukefuiñ. Fewla kura müten.','Antes jugábamos en el estero. Ahora solo hay piedras.')])}
function nkid2Talk(){say([L('Pichi wentru','Profesor feypi: pino mawida no. Mawida koyam ngey, foye ngey, lawen ngey.','El profesor dice: el pino no es bosque. El bosque es roble, es foye, es remedio.')])}
function nelderTalk(){
  say([L('Fücha','Kuyfi tüfa mew fütra mawida mülefuy. Lemu, koyam, foye, pewen.','Antes aquí había un gran bosque. Lingue, roble, canelo, pehuén.'),
    L('Fücha','Kiñe antü forestal akuy. Papel nieingün, pingey. Chem papel? Iñchiñ taiñ mapu.','Un día llegó la forestal. Dicen que tenían papeles. ¿Qué papeles? Es tierra nuestra.'),
    L('Fücha','Kütral mew mawida afi. Trufken müten mülewey.','Con el fuego se acabó el bosque. Solo quedó ceniza.')]);
}
function nwomanTalk(){
  if(S.flags.free2)return say([L('Nagche domo','Ko wiñotuy! Fewla ka ngürekayan, ka küdawan.','¡Volvió el agua! Ahora voy a tejer y a trabajar otra vez.')]);
  say([L('Nagche domo','Kamion mew ko ngillakeiñ. Kiñe semana, kiñe tanke.','Compramos agua de un camión. Una semana, un tanque.'),L('Nagche domo','Kuyfi kom ko taiñ ngefuy.','Antes toda el agua era nuestra.')]);
}
function mawidaKukuTalk(){
  if(S.flags.kuku2)return say([L('Kuku','Mongenge, mawida!','¡Vive, bosque!')]);
  S.flags.kuku2=1;S.items.lawen++;persist();sfx('pick');
  say([L('Kuku','Tüfa mew lawen kintukefun. Fewla trufken müten.','Aquí buscaba remedios. Ahora solo hay ceniza.'),
    L('Kuku','Küla katrün mamüll müley: wünelu ngulu püle, ka puel püle, inangechi willi püle. Fey mew ngütrümfinge: kiñe, epu, küla.','Hay tres tocones: primero el del oeste, después el del este, al final el del sur. Tócalos en ese orden: uno, dos, tres.'),
    L('Kuku','Welu mapu petu mongeley. Minche trufken mew folil müley.','Pero la tierra todavía vive. Debajo de la ceniza hay raíces.'),
    L('Kuku','Tüfa lawen yemün. Tañi pu wenüy kelluaimün.','Lleven este lawen. Ayuden a mis amigos.'),
    L('','Lawen!','Reciben un lawen.')]);
}
function pangiTalk(){
  if(S.flags.pangi)return say([L('','Pangi wirarüy!','El pangi ruge.')]);
  S.flags.pangi=1;if(!S.pets.includes('pangi'))S.pets.push('pangi');persist();
  say([L('','Kiñe pangi trufken mew ellkawküley. Ñi mawida ngewelay.','Un pangi se esconde en la ceniza. Ya no tiene bosque.'),
    L(who('rayen','llankapan'),'Küpange, pangi. Eymi iñchiñ amuaiñ. Mawida wiñoay.','Ven, pangi. Vas a ir con nosotros. El bosque volverá.'),
    Object.assign(L('','Pangi kellualu ngey.','El pangi se une. Con la pifillka lo pueden llamar: su rugido limpia mucho al enemigo más fuerte.'),{fx:()=>sfx('lvl')})]);
}
function openChest2(x,y,what){
  if(what==='pinalgift'){S.items.ngulliw+=2;S.items.kofke++;return say([L('','Epu ngülliw ka kiñe kofke!','Adentro hay dos ngülliw y un kofke.')])}
  if(what==='pinalgift2'){S.gold+=30;return say([L('','Küla mari ngülliw!','Treinta ngülliw.')])}
  if(what==='mawidagift'){S.items.diwen+=2;S.items.lawen++;return say([L('','Epu diweñ ka kiñe lawen!','Dos diweñ y un lawen.')])}
  if(what==='pinalsecret'){S.items.merken+=3;S.items.charki+=2;S.items.mudai+=2;sfx('lvl');return say([L('','Küla merkeñ, epu charki, epu mudai!','Tres merkeñ, dos charki y dos mudai.')])}
  if(what==='forgift'){S.gear.trarilonko=1;sfx('lvl');return say([L('','Trarilongko!','Un trarilongko. Las palabras de poder de todos limpian más.')])}
  return false;
}
function postBoss2(o){
  S.flags.free2=1;healAll();persist();
  say([L('','Trufken ngewelay. Doña Taladra ñi papel müten mapu mew tranaley.','Ya no hay ceniza. Solo quedan los papeles de Doña Taladra tirados en la tierra.'),
    L('','Minche mapu mew ko dunguy... Witrunko wiñotuy!','Bajo la tierra suena el agua... ¡El estero vuelve!'),
    L('Llankapan','Mawida choyüay. Koyam, foye, lemu: kom wiñotuay.','El bosque va a brotar. Roble, canelo, lingue: todo volverá.'),
    L('Llankapan','Tañi chillkatuwe mew wirintukuley: «Pülata ñi pepi ingekenon».','En la puerta de mi escuela está escrito: «El dinero no se puede comer».'),
    L('Nawel','Petu mongeleiñ!','¡Todavía estamos vivos!'),
    Object.assign(L('','Mawida ka choyüy.','Los pinos caen solos y el bosque nativo brota entre las cenizas. La comunidad recupera el agua.'),{fx:()=>sfx('lvl')}),
    landsLeft()],()=>{loadMap('nlof',20,10)});
}

/* ============================================================
   PUZZLES · konew (riddles), word order, stones, stumps · SECRET BOSSES
   ============================================================ */
const KONEW={
  lof1:{who:'Pichi wentru',q:[L('Pichi wentru','Kiñe konew! Antü mew inakeenew, pun mew ñamkey. Chem am?','¡Una adivinanza! De día me sigue, de noche desaparece. ¿Qué es?')],
    o:[{m:'Llawfeñ',ok:1},{m:'Küyen'},{m:'Kürüf'}],win:[L('Pichi wentru','Feley! Llawfeñ!','¡Así es! ¡La sombra!')],gift:()=>{S.items.mudai+=2;return L('','Epu mudai elueymew.','Te regala dos mudai.')}},
  rupu1:{who:'Pichi domo',q:[L('Pichi domo','Konew! Wenu mew müley, lüfkelay, welu pun mew pelomtukey. Chem am?','¡Adivinanza! Está en el cielo, no arde, pero alumbra de noche. ¿Qué es?')],
    o:[{m:'Küyen',ok:1},{m:'Antü'},{m:'Kütral'}],win:[L('Pichi domo','Küyen! Kimnieimi!','¡La luna! ¡Sí que sabes!')],gift:()=>{S.gold+=25;S.items.ngulliw+=2;return L('','Epu mari kechu ngülliw ka epu ngülliw!','Veinticinco ngülliw y dos piñones.')}},
  nlof1:{who:'Kimeltuchefe domo',q:[L('Kimeltuchefe domo','Konew! Mawida mew choyükey, ko ayükey, pataka tripantu mongelekey. Chem am?','¡Adivinanza! Brota en el bosque, ama el agua, vive cien años. ¿Qué es?')],
    o:[{m:'Koyam',ok:1},{m:'Pino'},{m:'Kachu'}],win:[L('Kimeltuchefe domo','Koyam! Pino no. Küme kimeltuwün.','¡El roble! No el pino. Bien aprendido.')],gift:()=>{S.items.charki+=2;S.items.merken+=1;return L('','Epu charki ka kiñe merkeñ!','Dos charki y un merkeñ.')}}};
function konew(id){
  const k=KONEW[id];if(!k)return;
  if(S.flags['konew:'+id])return say([L(k.who,'Ka konew kimlan. Wüle!','No sé más adivinanzas. ¡Mañana!')]);
  const opts=k.o.map((o,i)=>({m:o.m,v:i}));for(let a=opts.length-1;a>0;a--){const b=rnd(a+1);[opts[a],opts[b]]=[opts[b],opts[a]]}
  say(k.q,()=>choose({m:'Chem am?',es:'¿Qué es?'},opts,v=>{if(v===null)return;
    if(k.o[v].ok){S.flags['konew:'+id]=1;sfx('lvl');const g=k.gift();persist();say(k.win.concat([g]))}
    else{sfx('bad');say([L(k.who,'Femlay. Ka rakiduamnge.','No es eso. Piénsalo otra vez.')])}},true,true));
}
/* word order: pick the sentence that is put together right */
function wordOrder(){
  if(S.flags.wordorder)return say([L('Pichi domo','Kimnieimi dungu!','¡Sabes ordenar las palabras!')]);
  const good='Llankapan pichikeche kimeltukefi chillkatuwe mew.';
  const opts=[{m:good,v:1},{m:'Kimeltukefi mew chillkatuwe Llankapan pichikeche.',v:0},{m:'Pichikeche mew Llankapan chillkatuwe kimeltukefi.',v:0}];
  for(let a=opts.length-1;a>0;a--){const b=rnd(a+1);[opts[a],opts[b]]=[opts[b],opts[a]]}
  say([L('Pichi domo','Profesor kiñe dungu eluenew, welu kom pu nemül trafkintuy. Chem ta küme dungu?','El profesor me dio una oración, pero se me revolvieron las palabras. ¿Cuál es la oración bien dicha?')],
    ()=>choose({m:'Chem ta küme dungu?',es:'¿Cuál está bien?'},opts,v=>{if(v===null)return;
      if(v){S.flags.wordorder=1;S.items.mudai+=2;S.items.kofke+=2;persist();sfx('lvl');say([L('Pichi domo','Feley! '+good,'¡Así es!'),L('','Epu mudai ka epu kofke!','Dos mudai y dos kofke.')])}
      else{sfx('bad');say([L('Pichi domo','Femlay... ka kintunge.','Así no... busca otra vez.')])}},true,true));
}
function stoneHint(){
  say([L('Pichi wentru','Epu kura, epu losa. Kura losa mew anüle, malal nülayay.','Dos piedras, dos losas. Si cada piedra se sienta en una losa, la reja se abrirá.'),
    L('Pichi wentru','Kura kintunge: rüpü mew trekanfinge, A mew witranfinge.','Para mover una piedra: camina contra ella para empujarla; con A tiras de ella si tienes espacio atrás.')]);
}
/* the kuku's stumps: touch the three stumps in the order she says */
const STUMPS={'8,10':1,'26,6':2,'19,11':3};
function stumpTouch(x,y){
  const k=x+','+y;if(!STUMPS[k])return false;
  if(S.flags.stumps)return say([L('','Folil petu mongeley.','Las raíces del tocón todavía viven.')])||true;
  if(!S.flags.kuku2)return say([L('','Kiñe fücha katrün mamüll... kuku mew ramtunge.','Un tocón de árbol viejo. Pregúntale a la kuku.')])||true;
  const seq=S.seq||[];seq.push(STUMPS[k]);S.seq=seq;
  const ok=seq.every((v,i)=>v===i+1);
  if(!ok){S.seq=[];sfx('bad');return say([L('','Femlay. Kuku feypi: wünelu, kiñe...','Así no. La kuku dijo: primero, uno...')])||true}
  sfx('pick');
  if(seq.length===3){S.flags.stumps=1;S.seq=[];S.items.lawen+=2;S.items.charki+=2;S.items.merken+=2;persist();sfx('lvl');
    return say([L('','Küla katrün mamüll dunguy: folil mongeley!','Los tres tocones suenan: ¡las raíces viven!'),L('','Epu lawen, epu charki, epu merkeñ!','Dos lawen, dos charki y dos merkeñ.')])||true}
  return say([L('',['Kiñe...','Epu...'][seq.length-1],'')])||true;
}
/* secret bosses: triggered by walking onto a tile among the hints */
function sbossWake(sb){
  if(sb.flag==='sboss1'){
    return say([L('','Lafken mew chem am ta nengümkey?','Algo se mueve en el mar entre las rocas...'),
      Object.assign(L('','Plastiko Filu tripay!','¡De entre las bolsas y botellas sale una serpiente de plástico: Plastiko Filu!'),{fx:()=>{sfx('enc');B&&0}})],
      ()=>startBattle(['plastiko'],{sboss:1,sflag:'sboss1',lv:[6,3],after:()=>{S.flags.sboss1=1;if(!S.obj.includes('kaskawilla'))S.obj.push('kaskawilla');S.gold+=60;persist();sfx('lvl');
        say([L('','Plastiko Filu lifngey. Lafken mew ka kaskawilla müley!','La serpiente de plástico queda limpia y se deshace. Entre lo que deja, unas kaskawilla.'),
          L('','Kaskawilla · kayu mari ngülliw','Reciben las kaskawilla (en Chemkün: levantan a todos los caídos) y sesenta ngülliw.')])}}));}
  if(sb.flag==='sboss2'){
    return say([L('','Trufken witrapüray...','La ceniza se levanta...'),
      Object.assign(L('','Trufken Fücha tripay!','¡Un gigante de ceniza se alza entre los árboles quemados: Trufken Fücha!'),{fx:()=>sfx('enc')})],
      ()=>startBattle(['trufkenfucha'],{sboss:1,sflag:'sboss2',lv:[9,4],after:()=>{S.flags.sboss2=1;if(!S.pets.includes('namku'))S.pets.push('namku');S.gold+=80;persist();sfx('lvl');
        say([L('','Trufken Fücha lifngey. Wenu mew kiñe ñamku wirarüy!','El gigante de ceniza queda limpio. ¡En el cielo grita un ñamku!'),
          L(who('rayen','llankapan'),'Ñamku! Eymi iñchiñ amuaiñ.','¡Ñamku! Vas a ir con nosotros.'),
          L('','Ñamku kellualu ngey · pura mari ngülliw','El ñamku se une (con la pifillka: hace bajar a los que vuelan y los limpia). Ochenta ngülliw.')])}}));}
}
