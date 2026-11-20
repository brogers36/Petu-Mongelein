/* ============================================================
   SCRIPTS · dialogue, shop, chests · Chapter 1 (Lafkenche)
   Every line: Mapudungun first; the Spanish gloss shows only when the
   gloss is switched on. All new Mapudungun is listed in docs/review.md.
   ============================================================ */
const K='Kallfüray';
function learnRoot(r){if(!S.roots.includes(r))S.roots.push(r)}
function newRootLines(r,m,es){sfx('lvl');return[L('',ROOTS[r].m,'Nueva raíz: '+ROOTS[r].m+' «'+ROOTS[r].es+'».'),
  L('',conj(r,1,0)+' · '+conj(r,2,0)+' · '+conj(r,3,0),'yo · nosotros dos · nosotros (tres o más)'),L('',m,es)]}
function levelUpCheck(){}
function fireSave(){
  healAll();S.sp=SPMAX;S.save={map:CUR,x:P.x,y:P.y};persist();sfx('heal');
  say([L('','Kütral mew ürkütuiñ.','Descansan junto al kütral: todos recuperan su fuerza y su newen. El camino queda guardado.')]);
}
function introScript(){say([L('','Chuchu mew dungunge.','(Habla con tu chuchu: acércate y presiona A.)')])}

/* ---------- ruka ---------- */
function chuchuTalk(){
  if(S.flags.chuchu1)return say(S.flags.free1?[L('Chuchu','Petu mongeleiñ, '+K+'. Küme küdaw.','Todavía estamos vivos, '+K+'. Buen trabajo.')]:
    [L('Chuchu','Amunge lof mew. Lonko eymi ngütrümeymew.','Ve al lof. El lonko te mandó llamar.')]);
  say([L('Chuchu','Mari mari, '+K+'.','Hola, '+K+'.'),
    L(K,'Mari mari, chuchu. Chumleymi?','Hola, chuchu. ¿Cómo estás?'),
    L('Chuchu','Kümelelan. Lafken kutranküley.','No estoy bien. El mar está enfermo.'),
    L('Chuchu','Salmonera ñi fotra lafken mew tripay. Challwa layngün.','El fango de la salmonera salió al mar. Los peces murieron.'),
    L('Chuchu','Fewla trawün müley lof mew. Lonko eymi ngütrümeymew.','Ahora hay un trawün en el lof. El lonko te mandó llamar.'),
    L('Chuchu','Eymi werken ngeymi: amunge, dungunge.','Tú eres werken: ve, habla.'),
    L('Chuchu','Tüfa pifillka yenge. Pifillkatuaymi, ka püdü küpayay.','Lleva esta pifillka. La vas a tocar y vendrá el püdü.'),
    Object.assign(L('','Pifillka · püdü','Recibes la pifillka. En batalla, su silbido llama a un animal compañero; el püdü cura a todos (cuesta newen ✦).'),{fx:()=>sfx('lvl')})],
    ()=>{S.flags.chuchu1=1;if(!S.obj.includes('pifillka'))S.obj.push('pifillka');if(!S.pets.includes('pudu'))S.pets.push('pudu');persist()});
}
/* ---------- lof ---------- */
function lonkoTalk(){
  if(S.flags.free1)return say([L('Lonko','Taiñ lafken wiñotuy. Petu mongeleiñ!','Nuestro mar volvió. ¡Todavía estamos vivos!')]);
  if(S.flags.trawun)return say([L('Lonko',(S.party.length===2?'Amumu':'Amumün')+'! Rumel ñamlayay taiñ lafken.','¡Vayan! Nuestro mar nunca se perderá.')]);
  if(!S.flags.chuchu1)return say([L('Lonko','Mari mari, '+K+'. Tami chuchu eymi kintueymew.','Hola, '+K+'. Tu chuchu te estaba buscando.')]);
  say([L('Lonko','Küme mi küpan, '+K+'.','Qué bueno que viniste, '+K+'.'),
    L('Lonko','Tüfa Nawel. Wenteche ngey; Temuko mew küpay.','Este es Nawel. Es wenteche; vino de Temuco.'),
    L('Nawel','Mari mari, lamngen. Iñche weychafe ngen.','Hola, hermana. Soy weychafe.'),
    L('Nawel','Taiñ mapu mew ka kom püle konpay empresa.','En nuestras tierras también entraron empresas por todas partes.'),
    L('Lonko','Don Ruperto Lodo ñi salmonera taiñ lafken weñefi.','La salmonera de Don Ruperto Lodo nos robó el mar.'),
    L('Lonko','Amumu, epu weche! Petu mongeleiñ: rumel ñamlayay taiñ lafken.','¡Vayan, jóvenes! Todavía estamos vivos: nuestro mar nunca se perderá.'),
    Object.assign(L('','Nawel kellualu ngey.','Nawel se une. Ahora pueden actuar juntos (trawün): si actúan dos, el verbo termina en -fiyu; si actúan tres o más, en -fiyiñ.'),{fx:()=>sfx('lvl')}),
    L('Nawel','Kewan mew, kiñeke antü nieiñ. Iñche kewafiñ. Trawün mew: iñchiu kewafiyu.','En la pelea cada uno tiene su turno. Yo solo: kewafiñ. Juntos (trawün): kewafiyu, los dos.'),
    L('Nawel','Weda dungu pilmi, kakelu kimlayay. Chumngechi? pinge kewan mew.','Si dices una forma incorrecta, los demás no te entienden y pierdes el turno. En la pelea, elige «Chumngechi?» si tienes dudas.'),
    L('Nawel','Nentu- kimfimi? Fey mew nentuafiyu kayñe.','¿Conoces nentu- («sacar»)? Con eso vamos a sacar a los enemigos.')].concat(
    newRootLines('nentu','Kayñe nentungey: ñamüy.','A un enemigo debilitado lo sacan de la tierra y no vuelve. Entre varios se puede sacar antes.')),
    ()=>{S.flags.trawun=1;joinParty('nawel');learnRoot('nentu');ents=ents.filter(e=>e.id!=='nawel0');persist()});
}
function shop(){
  say([L('Ngillakafe','Mari mari! Chem ngillayaymi?','¡Hola! ¿Qué vas a comprar?')],list);
  function list(){
    const opts=[];
    for(const k in ITEMS)opts.push({m:ITEMS[k].m+'  ·  '+ITEMS[k].p,g:gl(ITEMS[k].p+' ngülliw · '+ITEMS[k].es),v:'i:'+k});
    for(const k in GEAR)opts.push({m:GEAR[k].m+'  ·  '+GEAR[k].p,g:gl(S.gear[k]?'(ya lo tienen)':GEAR[k].p+' ngülliw · '+GEAR[k].es),v:'g:'+k,dis:!!S.gear[k]});
    opts.push({m:'Pewkayal',g:gl('Hasta luego (salir)'),v:'x'});
    choose({m:numW(S.gold)+' ngülliw',es:'Tienen '+S.gold+' ngülliw.'},opts,v=>{
      if(v===null||v==='x')return say([L('Ngillakafe','Pewkayal!','¡Hasta luego!')]);
      const [t,k]=v.split(':'),it=t==='i'?ITEMS[k]:GEAR[k];
      if(S.gold<it.p){sfx('bad');return say([L('Ngillakafe','Ngülliw ngelay.','No les alcanzan los ngülliw (faltan '+(it.p-S.gold)+').')],list)}
      choose({m:it.m+' · '+numW(it.p)+' ngülliw',es:'¿Lo compras?'},[{m:'Ngillayafiñ',g:gl('Lo voy a comprar'),v:1},{m:'Ngillalayafiñ',g:gl('No lo voy a comprar'),v:0}],y=>{
        if(!y)return list();
        S.gold-=it.p;if(t==='i')S.items[k]++;else S.gear[k]=1;
        persist();sfx('pick');say([L('Ngillakafe','Chaltu may!','¡Gracias!')],list)},true,false)
    },true,true);
  }
}
function fisherwTalk(){
  if(S.flags.free1)return say([L('Lafkenche zomo','Challwa wiñotuy! Chaltu may, '+K+'.','¡Volvieron los peces! Gracias, '+K+'.')]);
  say([L('Lafkenche zomo','Kiñe challwa rume pelan lafken mew.','No veo ni un solo pez en el mar.'),L('Lafkenche zomo','Ko kurüngey. Kuyfi kom challwa müleyngün.','El agua se volvió negra. Antes había toda clase de peces.')]);
}
function palinTalk(){
  if(!S.flags.wino){S.flags.wino=1;if(!S.obj.includes('wino'))S.obj.push('wino');persist();
    return say([L('Pichi weche','Palin ayükeiñ!','¡Nos gusta el palin!'),L('Pichi weche','Tüfa wiño yenge, lamngen. Tüfa wiño mew kayñe kewayafimi.','Lleva este wiño, hermana. Con este wiño les pegarás a los enemigos.'),
      Object.assign(L('','Wiño!','Reciben un wiño. En batalla: un golpe triple a un enemigo, una vez por pelea.'),{fx:()=>sfx('lvl')})])}
  say([L('Pichi weche','Ayüwün! Palin ayükeiñ!','¡Qué alegría! ¡Nos gusta el palin!')]);
}
function vecinoTalk(){
  say([L('Wenüy','Radio mew allkün: kiñe forestal ka konpay Nagche mapu mew.','Escuché en la radio: una forestal también entró en tierra nagche.'),L('Wenüy','Petu mongeleiñ, welu newentuaiñ.','Todavía estamos vivos, pero tenemos que hacer fuerza.')]);
}
function kidTalk(){
  say([L('Pichi zomo',K+'! Eymi ka weychafe ngeymi?','¡'+K+'! ¿Tú también eres weychafe?'),L(K,'Iñche werken ngen. Dungukelu ngen.','Yo soy werken. Soy la que habla.')]);
}
/* ---------- rupu / lafken ---------- */
function rayenJoins(){
  joinParty('rayen');learnRoot('liftu');persist();
  say([L('Rayen','Chaltu may, lamngen. Iñche Rayen; pewenche ngen, lawentuchefe ngen.','Gracias, hermana. Soy Rayen; soy pewenche, soy lawentuchefe.'),
    L('Rayen','Tüfa lafken mew lawen kintukefun... welu fewla fotra müten müley.','Antes buscaba lawen en esta costa... pero ahora solo hay fango.'),
    L('Rayen','Fotra kewangekelay: liftungeay!','Al fango no se le pega: ¡hay que limpiarlo!'),
    Object.assign(L('','Rayen kellualu ngey.','Rayen se une. Su newen, Lawentun, cura a todos.'),{fx:()=>sfx('lvl')})].concat(
    newRootLines('liftu','Kurü fotra liftungey.','El fango negro se limpia con liftu-: así se va mucho más rápido que a golpes.')));
}
function fisherTalk(){
  if(S.flags.free1)return say([L('Challwafe','Lafken ka kümeley. Chaltu may!','El mar está bien otra vez. ¡Gracias!')]);
  if(S.flags.trari)return say([L('Challwafe','Kayñe trariafimi, ka ñüküfküleay.','Si amarras al enemigo, se quedará quieto.')]);
  S.flags.trari=1;learnRoot('trari');persist();
  say([L('Challwafe','Mari mari. Kuyfi tüfa lafken mew challwatukefun.','Hola. Antes yo pescaba en este mar.'),
    L('Challwafe','Tüfa lazu yenge: kayñe trariafimi.','Lleva este lazo: vas a amarrar a los enemigos.')].concat(
    newRootLines('trari','Trariley kayñe.','Un enemigo amarrado pierde dos turnos. A las máquinas y a los jefes no se los puede amarrar.')));
}
function openChest(x,y,what){
  setTileFlag(x,y);sfx('pick');
  if(what==='rukagift'){S.items.kulon+=2;S.gold+=10;persist();return say([L('','Epu külon, mari ngülliw!','Adentro hay dos külon y diez ngülliw.')])}
  if(what==='rupugift'){S.items.kofke++;S.items.diwen++;persist();return say([L('','Kofke ka diweñ!','Adentro hay un kofke y un diweñ.')])}
  if(what==='salgift'){S.items.lawen++;S.items.ngulliw+=2;persist();return say([L('','Lawen ka epu ngülliw!','Adentro hay un lawen y dos ngülliw.')])}
  if(what==='trutruka'){if(!S.obj.includes('trutruka'))S.obj.push('trutruka');persist();sfx('lvl');
    return say([L('','Trutruka!','Una trutruka escondida entre las redes. En batalla, su sonido deja quietos a los enemigos (una vez por pelea).')])}
  if(what==='chine'){if(!S.pets.includes('chine'))S.pets.push('chine');persist();
    return say([L('','Kiñe chiñe trampa mew müley.','Un chiñe está atrapado en una trampa de la empresa.'),L(K,'Amutunge, pichi chiñe!','¡Vete, chiñecito!'),
      Object.assign(L('','Chiñe kellualu ngey.','El chiñe no se va: se queda con ustedes. Con la pifillka lo pueden llamar; su olor debilita a los enemigos.'),{fx:()=>sfx('lvl')})])}
  say([L('','Ngelay.','Está vacío.')]);
}
/* ---------- the boss and the recovery of the shore ---------- */
function postBoss(o){
  S.flags.free1=1;healAll();persist();
  say([L('Don Ruperto Lodo','Tañi helicóptero! Tañi helicóptero! Amutuan... welu wiñoan! Allkümün: WIÑOAN!','¡Mi helicóptero! ¡Mi helicóptero! Me voy... ¡pero volveré! Óiganme: ¡VOLVERÉ!'),
    L('','Don Ruperto helicóptero mew pürapuy. Ñi papel kom püle üngüy.','Don Ruperto se sube a su helicóptero. Sus papeles vuelan por todas partes.'),
    L('','Kom pu che lof mew küpaingün.','Llega toda la gente del lof.'),
    L('Lonko','Taiñ lafken wiñotuy!','¡Nuestro mar volvió!'),
    L('Nawel','Petu mongeleiñ!','¡Todavía estamos vivos!'),
    L('Rayen','Fewla liftuafiyiñ kom lafken.','Ahora vamos a limpiar todo el mar.'),
    Object.assign(L('','Lafken ka kümeleay.','Las jaulas se desarman y la comunidad recupera la orilla. El mar estará bien otra vez.'),{fx:()=>sfx('lvl')}),
    L('','Kiñe trokiñ · afi','Fin del capítulo 1. Próximo capítulo: Nagche, la forestal (en construcción).')],()=>{loadMap('lafken',16,10)});
}
function goTitle(){
  persist();active=null;menu.style.display='none';dlg.style.display='none';banner.style.display='none';B=null;
  mode='title';$('title').style.display='';$('bCont').style.display='';AU.name=null;playSong('intro');
}
/* engine hooks from the Kewün engine that this game does not use (yet) */
function konew(){}function digFind(){}function kulonBush(){}function pickSpot(){}function portalMenu(){}function pzTouch(){}
function sbossWake(){}function stoneTalk(){}function warpMenu(){}function animalTalk(){}function animalStep(){}
function secretsDone(){return false}let PZ={n:0,lit:new Set()};
