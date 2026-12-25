/* ============================================================
   BATTLE · words of power, weupin, objects, animal companions
   Nobody fights with their hands. Each member speaks a word of power that
   cleanses the contamination an enemy carries; a cleansed enemy leaves
   (people go back to their own, machines fall silent, sludge returns to the
   earth). Bosses, once cleansed, are taken by Ñuke Mapu.
   ============================================================ */
let B=null;
const quizPend=()=>false;
function engage(e){
  if(grace>0||active)return;
  const go=()=>startBattle(e.party,{ent:e,boss:e.boss,mini:e.mini,sflag:e.sflag});
  if(e.pre)say(e.pre,go);else go();
}
function relabel(){const cnt={},seen={};B.en.forEach(e=>cnt[e.t]=(cnt[e.t]||0)+1);
  B.en.forEach(e=>{seen[e.t]=(seen[e.t]||0)+1;if(e.label)return;e.label=ET[e.t].name+(cnt[e.t]>1?' '+'ABCDE'[seen[e.t]-1]:'')})}
function mkEnemy(t){const T=ET[t];return scaleEnemy({t,hp:T.hp,max:T.hp,sl:0,stun:0,weak:0,hit:0,dead:false,fadeT:0,gr:0,armor:T.armor?1:0,shield:T.shield||0,seals:T.shield?Array(T.shield).fill('p'):null})}
/* enemies follow the party: each fight has the level and party size it was tuned for (the map's lv, or the encounter's);
   hit points follow the party's combined strength, attack follows the level, rewards follow the hit points */
let CURLV=null;
function scaleEnemy(e){const lv=CURLV;if(!lv)return e;const [l0,n0]=lv,l=S.lvl,n=Math.max(1,S.party.length),off=(l,n)=>n*(5.25+l-1),T=ET[e.t];
  const s=Math.max(.45,Math.min(2.6,off(l,n)/off(l0,n0)));if(Math.abs(s-1)<.03&&l===l0)return e;
  e.T=Object.assign({},T,{atk:Math.max(2,Math.min(T.atk*2,Math.round(T.atk+.55*(l-l0)))),xp:Math.round(T.xp*Math.max(.6,Math.min(1.6,s))),
    gold:T.gold.map(g=>Math.round(g*Math.max(.6,Math.min(1.6,s))))});
  e.hp=e.max=Math.max(4,Math.round(T.hp*s));return e}
function startBattle(party0,o){
  if(typeof stopAmb==='function')stopAmb();
  mode='battle';document.body.classList.add('inb');banner.style.display='none';held.up=held.down=held.left=held.right=0;
  CURLV=o.lv||(o.ent&&o.ent.lv)||M.lv||null;
  B={en:party0.map(mkEnemy),o,shake:0,area:(o.ent&&o.ent.area)||battleArea(),turn:0,cursor:null,pcur:null,pops:[],parts:[],flash:0,red:0,intro:24,
    queue:[],charge:null,used:{},buff:0,guard:null,argI:0,pet:null,taking:null,snap:null,atb:typeof atbWant==='function'&&atbWant(o)?1:0};
  relabel();sfx('enc');playSong(rsong(o.boss||o.sboss?'boss':'battle'));
  const n=B.en.length,same=party0.every(t=>t===party0[0]),nm0=same?ET[party0[0]].name:'kayñe';
  say([L('','Müley '+numW(n)+' '+nm0+'!','¡Hay '+n+' '+(same?nm0:'enemigos ('+party0.map(t=>ET[t].name).join(', ')+')')+'!')],newRound);
}
const aliveE=()=>B.only?[B.only]:B.en.filter(e=>!e.dead);   // B.only: one enemy acting by itself (src/atb.js)
const liveN=()=>B.en.filter(e=>!e.dead).length;
const mName=id=>MEMBERS[id].name;
function newRound(){B.queue=S.party.filter(id=>S.pm[id].hp>0);
  if(B.charge){const c=B.charge;B.charge=null;
    const live=c.ids.filter(id=>S.pm[id].hp>0);
    if(live.length)return doClause(c.r,c.tgt,live,true,()=>nextActor(),c.mult);}
  nextActor()}
function nextActor(){
  if(!aliveE().length)return victory();
  B.queue=B.queue.filter(id=>S.pm[id].hp>0);
  if(!B.queue.length)return enemyPhase();
  battleMenu();
}
function battleMenu(){
  const id=B.queue[0],me=MEMBERS[id];B.cursor=null;B.pcur=id;
  const boss=aliveE().find(e=>ET[e.t].boss);
  const rest=B.queue.slice(1).filter(x=>S.pm[x].hp>0);
  const ab=ABIL[me.abil],opts=[];
  for(const w of memberWords(id))opts.push({m:WORDS[w].m,g:gl(WORDS[w].es),v:'w:'+w});
  if(rest.length)opts.push({m:'Trawün',g:gl('Hablar todos juntos: '+[id].concat(rest).map(mName).join(', ')+' limpian a todos los enemigos'),v:'t'});
  if(boss)opts.push({m:'Weupin',g:gl('Rebatir a '+boss.label+' y quitarle sus papeles'),v:'u'});
  opts.push({m:ab.m+' · '+ab.cost+'✦',g:gl(ab.es),v:'a',dis:(S.sp||0)<ab.cost});
  opts.push({m:'Chemkün',g:gl('Comida, remedios, objetos y animales'),v:'c'});
  opts.push({m:'Lefmawün',g:gl('Huir'),v:'r'});
  opts.push({m:'?',g:gl('Cómo se juega'),v:'h'});
  choose({m:me.name+' ñi antü.',es:'Turno de '+me.name+' (newen ✦ '+(S.sp||0)+'/'+SPMAX+')'},opts,v=>{
    if(v&&v.startsWith('w:'))return pickTarget([id],v.slice(2));
    if(v==='t')return doWord([id].concat(rest),'liftu',{en:aliveE().map(e=>B.en.indexOf(e)),all:1});
    if(v==='u')return weupin(boss);
    if(v==='a')return doAbil(id);
    if(v==='h')return battleHelp();
    if(v==='c')return pickItem();
    if(v==='r'){if(B.o.boss||B.o.mini||B.o.sboss){sfx('bad');return say([L('','Lefkelayiñ! Tüfa fütra dungu.','¡No huimos! Esto es importante.')],battleMenu)}
      if(Math.random()<.65)return say([L('','Lefiyiñ!','Huimos corriendo.')],()=>endBattle('flee'));
      sfx('bad');B.queue.shift();return say([L('','Pepi leflayiñ!','¡No pudimos huir!')],nextActor)}
  },false);
}
function battleHelp(){
  say([L('','Kewalayiñ. Newen dungu mew liftukeiñ.','Nadie pelea con las manos. Con las palabras de poder (newen dungu) limpiamos la contaminación que cada enemigo lleva.'),
    L('','Liftun: kom kayñe liftukefi. Kake dungu kiñeke kayñe mew doy newen niey.','«Liftun» limpia a cualquiera. La palabra de cada rol limpia el doble a su clase de enemigo: Wiñotun a las personas, Ñüküfkülen a las máquinas, Mongen al fango.'),
    L('','Lifngelu kayñe amutukey: che wiñotuy, makina ñüküfi, fotra mapu mew wiñotuy.','Un enemigo limpio se va: la persona vuelve con su gente, la máquina se apaga, el fango vuelve a la tierra. Nadie muere.'),
    L('','Trawün: kom dunguiñ, kom kayñe liftungey.','Trawün: los que faltan por actuar hablan juntos y limpian a todos los enemigos a la vez.'),
    L('','Fütra kayñe: weupin. Lifngelu, Ñuke Mapu nükefi.','A los jefes hay que rebatirlos con weupin para quitarles sus papeles. Cuando quedan limpios, Ñuke Mapu se los lleva.'),
    L('','Küme dungu mew newen (✦) küpay.','Cada palabra y cada buen argumento dan newen (✦) para las habilidades y para los animales de la pifillka (en Chemkün).')],battleMenu);
}
function pickTarget(ids,w){
  const al=aliveE();
  if(al.length===1)return doWord(ids,w,{en:[B.en.indexOf(al[0])]});
  const K=WORDS[w].kind;
  const opts=al.map(e=>({m:e.label,g:gl(K&&enemyKind(ET[e.t])===K?'esta palabra es para él':''),v:B.en.indexOf(e)})).concat([{m:'Kom',g:gl('a todos (más suave)'),v:'all'}]);
  choose({m:WORDS[w].m+': iney mew?',es:'¿A quién se lo dices?'},opts,v=>{B.cursor=null;if(v===null)return battleMenu();doWord(ids,w,{en:v==='all'?al.map(e=>B.en.indexOf(e)):[v],all:v==='all'})},true,false,(i,o)=>{B.cursor=o.v});
}
function power(ids){const base=ids.reduce((a,x)=>a+atk(x),0);return base*[1,1.15,1.3][nIdx(ids.length)]*(B.buff>0?1.3:1)}
function cleanse(e,d,fx){
  const T=ET[e.t];
  if(e.shield>0){d=Math.max(1,Math.round(d*.25));fx.push(L('',e.label+' ñi papel kellueyew. Weupin mew nentuafimi!',e.label+': sus papeles lo protegen (la palabra casi no entra). Quítaselos con weupin.'))}
  if(e.armor)d=Math.max(1,Math.round(d*.4));
  if(T.fly&&e.gr<=0)d=Math.max(1,Math.round(d*.5));
  e.hp-=d;e.pend=(e.pend||0)+d;return d}
function doWord(ids,w,tgt){
  S.sp=Math.min(SPMAX,(S.sp||0)+1);B.queue=B.queue.filter(x=>!ids.includes(x));
  const n=ids.length,W=WORDS[w],names=ids.map(mName).join(n===2?' ka ':', '),fx=[];
  const nt=tgt.en.map(i=>B.en[i]).filter(e=>e&&!e.dead).length,shout=W.say[nIdx(nt)];
  const head=L(names,n>1?'Kom: '+shout:shout,n>1?'Todos juntos: '+W.es.split(':')[0]:W.es.split(':')[0]);head.fx=()=>{sfx('cast');B.flash=8;for(const id of ids)if(S.pm[id])S.pm[id].lunge=18};
  const targets=tgt.en.map(i=>B.en[i]).filter(e=>e&&!e.dead);
  if(!targets.length)return say([head,L('','Ngewelay.','Ya no está.')],nextActor);
  let spiced=0;for(const x of ids)if(B.spice&&B.spice[x]){spiced=1;delete B.spice[x]}
  const spread=targets.length>1?(B.spread||(n>1?.8:.6)):1,P0=power(ids)*spread*(spiced?2:1);
  if(spiced)head.es+=' (¡con merkeñ: el doble!)';
  for(const e of targets){const T=ET[e.t],k=enemyKind(T);let mult=W.kind?(W.kind===k?2:.7):1;
    if(w==='winotu'&&k==='human'&&!T.boss&&!T.sboss&&e.hp<=e.max*.5){e.hp=0;e.pend=1;fx.push(L('',e.label+' allkütuy...',e.label+' escucha... y se va.'));continue}
    if(w==='nukuf'&&k==='machine'&&!T.boss&&!T.sboss){e.stun=Math.max(e.stun,1)}
    const d=cleanse(e,Math.round(P0*mult+rnd(3)),fx);
    fx.push(L('',e.label+' −'+d+(w==='nukuf'&&k==='machine'&&!T.boss&&!T.sboss&&e.hp>0?' · ñüküfküley':''),''))}
  fx[0].fx=()=>{for(const e of targets){const p=epos(e);spark(p.x,p.y,'#a0e8ff',12);if(e.pend){e.hit=12;pop(p.x,p.y-10,'-'+e.pend,'#c8f0ff');sfx('heal');e.pend=0}}};
  const gone=targets.filter(e=>e.hp<=0&&!ET[e.t].boss).map(goneLine);
  say([head].concat(fx,gone),()=>{for(const e of targets)if(e.hp<=0&&!e.dead){e.dead=true;e.fadeT=20}bossStage(nextActor)});
}
function spark(x,y,col,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=.6+Math.random()*1.6;B.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,t:30+rnd(15),col})}}
function epos(e){return{x:e.px||128,y:e.py||100}}
function pop(x,y,txt,col){B.pops.push({x,y,txt,col,t:50})}
/* which hand-built backdrop a fight on this map uses */
function battleArea(){const id=CUR;
  if(id==='salmonera')return 'salmon';if(id==='c3_loma')return S.flags.free3?'forest':'burnt';if(id==='c3_patio'||id==='c3_horno')return 'yard';if(id==='forestal')return 'yard';if(id==='pinal')return 'pinal';
  if(id==='mawida')return S.flags.free2?'forest':'burnt';
  return M.bg==='coast'?'coast':M.bg==='forest'?'forest':'field'}
/* every pair of feet on the ground: the backdrops' floors begin between y 100 and 135 (Dec 25: the two at the back used to stand on the wall or the water).
   Two rows, the front one half a step to the left, so nobody hides the feet of the one behind */
function ppos(id){const i=S.party.indexOf(id),n=S.party.length;
  if(n<=3)return n===1?{x:212,y:152}:{x:(n===2?[204,224]:[206,232,190])[i],y:(n===2?[142,161]:[138,151,163])[i]};
  const p=[[202,138],[235,143],[184,160],[218,165],[170,146]][i]||[206,138];return{x:p[0],y:p[1]}}
/* ---------- role abilities ---------- */
const ABIL={
  werkun:{m:'Werkün',cost:2,es:'la werken alza la voz: todos pegan más fuerte por tres rondas'},
  inaltu:{m:'Inaltun',cost:2,es:'el weychafe se pone delante: esta ronda los golpes van a él, y aguanta el doble'},
  lawentun:{m:'Lawentun',cost:3,es:'la lawentuchefe cura a todos (+12) y levanta a los caídos'},
  kimeltun:{m:'Kimeltun',cost:2,es:'el kimeltuchefe muestra el punto débil del enemigo'},
  epewtun:{m:'Epewtun',cost:3,es:'un epew confunde a los enemigos'},
  ngurekan:{m:'Ngürekan',cost:3,es:'tejido protector: menos daño por dos rondas'},
  kewunnewen:{m:'Kewün newen',cost:3,es:'«la lengua es poder»: un golpe de palabras a todos los enemigos'},
  ulkantun:{m:'Ülkantun',cost:3,es:'su canto protege: dos rondas con la mitad del daño, y +6 de vida a todos'},
  ayekan:{m:'Ayekan',cost:3,es:'su alegría contagia: +6 de vida a todos y todos pegan más fuerte por dos rondas'},
  nulan:{m:'Nülan',cost:3,es:'Küyen abre las máquinas: sin blindaje y quietas; a un jefe le quita un papel; todos quedan débiles por dos rondas'}};
function doAbil(id){
  const ab=ABIL[MEMBERS[id].abil];S.sp-=ab.cost;B.queue.shift();const ls=[];if(S.pm[id])S.pm[id].abilT=36;
  if(MEMBERS[id].abil==='werkun'){B.buff=3;const l=L(mName(id),'Kom kiñe piwke ngeiñ!','¡Todos somos un solo corazón! (todos pegan más fuerte por tres rondas)');l.fx=()=>{sfx('lvl');B.flash=10};ls.push(l)}
  else if(MEMBERS[id].abil==='inaltu'){B.guard=id;const l=L(mName(id),'Iñche müten kewaechi!','¡Pégame solo a mí! (esta ronda los golpes van a '+mName(id)+', y aguanta el doble)');l.fx=()=>sfx('block');ls.push(l)}
  else if(MEMBERS[id].abil==='kimeltun'){for(const e of aliveE())e.weak=Math.max(e.weak,2);
    const kinds=aliveE().map(e=>e.label+': '+({human:'che',machine:'makina',dirt:'fotra'}[enemyKind(ET[e.t])]||'?')).join(' · ');
    const l=L(mName(id),'Kimnge! Tüfa '+kinds+'.','El kimeltuchefe muestra qué es cada uno ('+kinds+'): quedan débiles por dos rondas.');l.fx=()=>{sfx('lvl');B.flash=8};ls.push(l)}
  else if(MEMBERS[id].abil==='epewtun'){for(const e of aliveE())if(!ET[e.t].boss&&!ET[e.t].sboss)e.stun=Math.max(e.stun,1);
    const l=L(mName(id),'Kiñe epew nütramkayan...','Cuenta un epew: los enemigos se quedan escuchando y pierden el turno (los jefes no).');l.fx=()=>sfx('cast');ls.push(l)}
  else if(MEMBERS[id].abil==='ngurekan'){B.weave=2;
    const l=L(mName(id),'Ngürekan!','Teje una protección: dos rondas con la mitad del daño.');l.fx=()=>{sfx('block');B.flash=6};ls.push(l)}
  else if(MEMBERS[id].abil==='lawentun'){for(const x of S.party){const m=S.pm[x];if(m.hp<=0)m.hp=Math.round(maxHP(x)*.3);else m.hp=Math.min(maxHP(x),m.hp+12)}
    const l=L(mName(id),'Lawentufiñ kom pu che.','Curo a todos (+12; los caídos se levantan).');l.fx=()=>{sfx('heal');spark(200,90,'#80ff90',18)};ls.push(l)}
  else if(MEMBERS[id].abil==='kewunnewen'){const tg=aliveE(),fx=[],d0=Math.round(atk(id)*1.6+4);
    const head=L(mName(id),'Ti kewün ta newen!','¡La lengua es poder! (un golpe de palabras a cada enemigo)');head.fx=()=>{sfx('cast');B.flash=10;B.shake=4};
    for(const e of tg){const d=cleanse(e,d0+rnd(3),fx);fx.push(L('',e.label+' −'+d,''))}
    if(fx.length)fx[0].fx=()=>{for(const e of tg){const p=epos(e);spark(p.x,p.y,'#ffe080',12);if(e.pend){e.hit=12;pop(p.x,p.y-10,'-'+e.pend,'#ffe080');e.pend=0}}};
    const gone=tg.filter(e=>e.hp<=0&&!ET[e.t].boss).map(goneLine);
    return say([head].concat(fx,gone),()=>{for(const e of tg)if(e.hp<=0&&!e.dead){e.dead=true;e.fadeT=20}bossStage(nextActor)})}
  else if(MEMBERS[id].abil==='ulkantun'){B.weave=Math.max(B.weave||0,2);for(const x of S.party){const m=S.pm[x];if(m.hp>0)m.hp=Math.min(maxHP(x),m.hp+6)}
    const l=L(mName(id),'Ülkantuan!','¡Voy a cantar! (dos rondas con la mitad del daño; +6 de vida a todos)');l.fx=()=>{sfx('pifi');spark(200,90,'#a0e0ff',16)};ls.push(l)}
  else if(MEMBERS[id].abil==='ayekan'){B.buff=Math.max(B.buff||0,2);for(const x of S.party){const m=S.pm[x];if(m.hp>0)m.hp=Math.min(maxHP(x),m.hp+6)}
    const l=L(mName(id),'Ayüwün mew!','¡Con alegría! (+6 de vida a todos; pegan más fuerte por dos rondas)');l.fx=()=>{sfx('kask');B.flash=8};ls.push(l)}
  else if(MEMBERS[id].abil==='nulan'){for(const e of aliveE()){const T=ET[e.t];e.weak=Math.max(e.weak,2);if(T.machine){e.armor=0;if(!T.boss&&!T.sboss)e.stun=Math.max(e.stun,1)}if(T.boss&&e.shield>0){e.shield--;if(e.seals)e.seals.pop()}}
    const l=L(mName(id),'Nülay! Kom ñi dungu pen.','¡Se abrió! Veo todo lo que esconde. (máquinas sin blindaje y quietas; un jefe pierde un papel; todos débiles por dos rondas)');l.fx=()=>{sfx('door');B.flash=8;for(const e of aliveE()){const q=epos(e);spark(q.x,q.y,'#80f0e0',12)}};ls.push(l)}
  say(ls,nextActor);
}
/* ---------- weupin: oratory against a boss ---------- */
function weupin(e){
  const id=B.queue[0],A=(BOSSARG[e.t]||BOSSARG.ruperto),Q=A[B.argI%A.length];
  const opts=Q.o.map((o,i)=>({m:o.m,g:gl(o.es),v:i}));
  for(let a=opts.length-1;a>0;a--){const b=rnd(a+1);[opts[a],opts[b]]=[opts[b],opts[a]]}
  say([L(e.label,Q.m,Q.es)],()=>choose({m:mName(id)+' ñi weupin',es:'¿Qué le respondes?'},opts,v=>{
    if(v===null)return battleMenu();
    B.queue.shift();const o=Q.o[v],ls=[L(mName(id),o.m,o.es)];
    if(o.ok){B.argI++;S.sp=Math.min(SPMAX,(S.sp||0)+1);
      const d=Math.round(10+atk(id)*(MEMBERS[id].role==='werken'?3:2));e.hp-=d;e.pend=d;
      if(e.shield>0){e.shield--;if(e.seals)e.seals.pop()}
      const l=L('',e.label+' −'+d+'. '+(e.shield>0?numW(e.shield)+' papel petu niey.':'Papel ngewelay!'),e.shield>0?'El argumento le pega. Le quedan '+e.shield+' papeles.':'¡Sin papeles ni excusas! Ahora los golpes sí le entran.');
      l.fx=()=>{const p=epos(e);e.hit=14;pop(p.x,p.y-10,'-'+e.pend,'#ffe080');e.pend=0;sfx('lvl');B.flash=12;B.shake=6};ls.push(l);
      if(!e.shield&&!B.shHint){B.shHint=1;ls.push(L('',e.label+' ñi permiso ñamüy! Fewla liftuafiyiñ!','¡Sus permisos se perdieron! ¡Ahora sí lo limpiamos!'))}}
    else{sfx('bad');e.hp=Math.min(e.max,e.hp+8);ls.push(L(e.label,o.re||'Ha! Fey ta küme dungu ngelay.',(o.reEs||'¡Ja! Eso no es un buen argumento.')+' (recupera 8)'))}
    say(ls,()=>{if(e.hp<=0&&!e.dead){e.dead=true;e.fadeT=20}bossStage(nextActor)})},true,true));
}
/* ---------- items ---------- */
function pickItem(){
  const opts=itemOpts();
  for(const k of S.obj)opts.push({m:OBJS[k].m,g:gl(OBJS[k].es+' (una vez por pelea)'),v:'o:'+k,dis:!!B.used[k]||(k==='pifillka'&&!S.pets.length)});
  choose({m:'Chemkün',es:'¿Qué usas?'},opts.concat([{m:'◀',g:gl('Volver'),v:'x'}]),k=>{
    if(!k||k==='x')return battleMenu();
    if(k.startsWith&&k.startsWith('o:'))return useObj(k.slice(2));
    const it=ITEMS[k],tg=S.party.filter(x=>it.rev?true:S.pm[x].hp>0);
    choose({m:it.m,es:'¿Para quién?'},tg.map(x=>({m:mName(x)+' · '+S.pm[x].hp+'/'+maxHP(x),v:x})),x=>{B.pcur=B.queue[0];if(x===null)return pickItem();
      const l=useItem(k,x);if(!l){sfx('bad');return pickItem()}if(S.pm[B.queue[0]])S.pm[B.queue[0]].itemT=24;B.queue.shift();say([l],nextActor)},true,true,(i,o)=>{B.pcur=o.v})},true);
}
/* ---------- cultural objects and companions ---------- */
function useObj(k){
  const id=B.queue[0];
  if(k==='pifillka')return choose({m:'Pifillka',es:'¿A quién llamas? (cuesta newen ✦)'},S.pets.map(p=>({m:PETS[p].m+' · '+PETS[p].cost+'✦',g:gl(PETS[p].es),v:p,dis:(S.sp||0)<PETS[p].cost})).concat([{m:'◀',g:gl('Volver'),v:'x'}]),p=>{
    if(!p||p==='x')return pickItem();callPet(id,p)},true);
  B.used[k]=1;B.queue.shift();const ls=[];
  if(k==='trutruka'){const l=L(mName(id),'Trutruka!','El sonido largo de la trutruka retumba.');l.fx=()=>objFx('trutruka');ls.push(l);
    for(const e of aliveE()){if(ET[e.t].boss||ET[e.t].sboss){e.weak=Math.max(e.weak,2)}else e.stun=1}
    ls.push(L('','Kom kayñe ñüküfküley.','Los enemigos se quedan quietos: pierden su turno (los jefes solo se debilitan).'))}
  if(k==='lazu'){const al=aliveE().filter(e=>!ET[e.t].boss&&!ET[e.t].machine);
    if(!al.length){B.used[k]=0;B.queue.unshift(id);sfx('bad');return say([L('','Traringelay.','Aquí no hay a quién amarrar (máquinas y jefes no se amarran).')],battleMenu)}
    return choose({m:'Lazu: iney?',es:'¿A quién amarras?'},al.map(e=>({m:e.label,v:B.en.indexOf(e)})),i=>{B.cursor=null;if(i===null){B.used[k]=0;B.queue.unshift(id);return battleMenu()}
      const e=B.en[i];e.sl=2;say([Object.assign(L(mName(id),'Trarifiñ '+e.label+'!','¡Lo amarro! ('+e.label+' pierde dos turnos)'),{fx:()=>objFx('lazu',e)})],nextActor)},true,false,(i,o)=>{B.cursor=o.v})}
  if(k==='wada'){const l=L(mName(id),'Wada!','Agita la wada: su sonido seco recorre el campo.');l.fx=()=>{objFx('wada');B.shake=4};ls.push(l);
    for(const e of aliveE()){e.weak=Math.max(e.weak,3);if(!ET[e.t].boss&&!ET[e.t].sboss&&Math.random()<.4)e.stun=Math.max(e.stun,1)}
    ls.push(L('','Kom kayñe newen ngewelay.','Todos los enemigos quedan débiles tres rondas; algunos se quedan quietos.'))}
  if(k==='kaskawilla'){const up=S.party.filter(x=>S.pm[x].hp<=0);for(const x of up)S.pm[x].hp=Math.round(maxHP(x)*.45);
    const l=L(mName(id),'Kaskawilla!',up.length?'Suenan los cascabeles: '+up.map(mName).join(', ')+' se levantan.':'Suenan los cascabeles... pero nadie estaba caído.');l.fx=()=>{objFx('kaskawilla');B.flash=8};ls.push(l)}
  if(k==='foye'){const l=L(mName(id),'Foye!','Alza la rama de foye: su olor limpio llega a todos.');l.fx=()=>{objFx('foye');B.flash=10;for(const e of aliveE()){const q=epos(e);spark(q.x,q.y,'#b0ffb0',14)}};ls.push(l);
    const fx=[];for(const e of aliveE()){const d=cleanse(e,Math.round(atk(id)*1.5+6),fx);fx.push(L('',e.label+' −'+d,''))}
    fx[0]&&(fx[0].fx=()=>{for(const e of aliveE()){if(e.pend){const q=epos(e);e.hit=10;pop(q.x,q.y-10,'-'+e.pend,'#c8f0ff');e.pend=0}}sfx('heal')});
    const gone=aliveE().filter(e=>e.hp<=0&&!ET[e.t].boss).map(goneLine);
    return say(ls.concat(fx,gone),()=>{for(const e of B.en)if(e.hp<=0&&!e.dead){e.dead=true;e.fadeT=20}bossStage(nextActor)})}
  say(ls,nextActor);
}
function callPet(id,p){
  const pt=PETS[p];S.sp-=pt.cost;B.used.pifillka=1;B.queue.shift();B.pet={t:p,x:LW+20,y:128,tt:0};
  const ls=[Object.assign(L(mName(id),'Küpape '+pt.m+'!','¡Que venga el '+pt.m+'! (suena la pifillka)'),{fx:()=>objFx('pifillka')})];
  if(p==='pudu'){for(const x of S.party){const m=S.pm[x];if(m.hp>0)m.hp=Math.min(maxHP(x),m.hp+14)}
    ls.push(Object.assign(L('','Püdü küpay.','El püdü llega saltando con hierbas en la boca: todos +14.'),{fx:()=>{sfx('heal');spark(200,90,'#a0ffa0',16)}}))}
  if(p==='chine'){for(const e of aliveE()){e.weak=3;if(!ET[e.t].boss&&!ET[e.t].sboss&&Math.random()<.4)e.stun=1}
    ls.push(Object.assign(L('','Chiñe küpay!','El chiñe levanta la cola... ¡qué olor! Los enemigos quedan débiles.'),{fx:()=>{for(const e of aliveE()){const q=epos(e);spark(q.x,q.y,'#c8e070',10)}}}))}
  if(p==='pangi'){const e=aliveE().sort((a,b)=>b.hp-a.hp)[0],fx=[];B.pet.tg=e;const d=cleanse(e,20+S.lvl*4,fx);
    ls.push(Object.assign(L('','Pangi wirarüy!','El pangi ruge frente a '+e.label+' (−'+d+').'),{fx:()=>{const q=epos(e);e.hit=14;pop(q.x,q.y-10,'-'+d,'#ffd060');e.pend=0;sfx('hit');B.shake=10}}),...fx)}
  if(p==='namku'){for(const e of aliveE()){const fx=[];const d=ET[e.t].fly?cleanse(e,14+S.lvl*3,fx)*1:cleanse(e,4,fx);e.gr=3;ls.push(L('',e.label+' −'+d,''))}
    ls[1].fx=()=>{for(const e of B.en){if(e.pend){const q=epos(e);e.hit=10;pop(q.x,q.y-10,'-'+e.pend,'#ffffff');e.pend=0}}sfx('hit')}}
  const gone=aliveE().filter(e=>e.hp<=0&&!ET[e.t].boss).map(goneLine);
  say(ls.concat(gone),()=>{for(const e of B.en)if(e.hp<=0&&!e.dead){e.dead=true;e.fadeT=20}bossStage(nextActor)});
}
/* ---------- enemies ---------- */
function pickVictim(){const al=S.party.filter(x=>S.pm[x].hp>0);if(B.guard&&S.pm[B.guard].hp>0)return B.guard;return al[rnd(al.length)]}
function enemyPhase(){
  const ls=[];
  const hit=(e,mult,verb)=>{const v=pickVictim();if(!v)return;const T=e.T||ET[e.t],m=S.pm[v];
    let d=Math.max(1,Math.round((T.atk+rnd(3)-1)*(mult||1)*(e.weak>0?.5:1))-def(v));if(v===B.guard)d=Math.max(1,Math.round(d/2));if(B.weave>0)d=Math.max(1,Math.round(d/2));
    m.hp=Math.max(0,m.hp-d);
    const T2=ET[e.t],vb=verb||(T2.human?'wirarfi':T2.dirt||T2.machine?'fotrantukufi':'kewafi');const l=L('',e.label+' '+vb+' '+mName(v)+' (−'+d+')'+(m.hp<=0?'. '+mName(v)+' tranay.':'.'),'');
    l.fx=()=>{e.lunge=16;const q=ppos(v);pop(q.x,q.y-20,'-'+d,'#ff6050');S.pm[v].hitT=16;B.shake=10;B.red=8;sfx('hurt')};ls.push(l)};
  for(const e of aliveE()){const T=e.T||ET[e.t];
    if(e.sl>0){e.sl--;ls.push(L('',e.label+' trariley.',e.label+' sigue amarrado.'));continue}
    if(e.stun>0){e.stun--;ls.push(L('',e.label+' ñüküfküley.',e.label+' se queda quieto.'));continue}
    if(e.t==='ruperto'){
      if(B.turn%3===1&&liveN()<4){const ne=mkEnemy('guardia');B.en.push(ne);relabel();ls.push(L(e.label,'Guardia! Guardia! Chew müleimi?! Küpange!','¡Guardia! ¡Guardia! ¿¡Dónde estás!? ¡Ven! (aparece '+ne.label+')'));continue}
      if(B.turn%4===2&&e.shield<3&&e.seals){e.shield++;e.seals.push('p');ls.push(L(e.label,'Jajaja! Tañi abogado doy nien! Ley kelluenew!','¡Jajaja! ¡Tengo más abogados! ¡La ley me ayuda! (saca otro papel: +1 protección)'));continue}
      if(B.turn%5===4){e.hp=Math.min(e.max,e.hp+12);ls.push(Object.assign(L(e.label,'Jajaja! Ngülliw, ngülliw, ngülliw! Rakian...','¡Jajaja! ¡Plata, plata, plata! Voy a contar... (se distrae contando billetes y recupera 12)'),{fx:()=>{const q=epos(e);spark(q.x,q.y,'#4ad070',12)}}));continue}
      if(Math.random()<.25){ls.push(L(e.label,'Rüf weda ngeimün! Tañi cigarro ñamüy!','¡Son unos malvados! ¡Se me cayó el puro! (pierde el turno)'));continue}
      hit(e,1,'wirarfi');continue}
    if(false){
      if(B.turn%3===0&&liveN()<4){const ne=mkEnemy('pichifotra');B.en.push(ne);relabel();ls.push(L('','Fotra Ruperto ñi fotra tripay.','Del fango de Fotra Ruperto sale '+ne.label+'.'));continue}
      if(B.turn%3===2){for(const x of S.party)if(S.pm[x].hp>0){const m=S.pm[x],d=Math.max(1,Math.round(T.atk*.7)-def(x));m.hp=Math.max(0,m.hp-d)}
        ls.push(Object.assign(L('','Fotra Ruperto kom fotrantukufi!','¡Una ola de fango negro cae sobre todos!'),{fx:()=>{B.shake=12;B.red=10;sfx('hurt')}}));continue}
      hit(e,1.2);continue}
    if(e.t==='plastiko'){
      if(B.turn%3===2){for(const x of S.party)if(S.pm[x].hp>0){const m=S.pm[x],d=Math.max(1,Math.round(T.atk*.8)-def(x));m.hp=Math.max(0,m.hp-d)}
        ls.push(Object.assign(L('','Plastiko Filu kom trarifi!','La serpiente de plástico se enrosca en todos.'),{fx:()=>{B.shake=12;B.red=10;sfx('hurt')}}));continue}
      if(B.turn%4===1){e.hp=Math.min(e.max,e.hp+10);ls.push(Object.assign(L('','Plastiko Filu doy fotra iy.','Traga más basura de la playa y crece (+10).'),{fx:()=>{const q=epos(e);spark(q.x,q.y,'#60c0ff',10)}}));continue}
      hit(e,1,'fotrantukufi');continue}
    if(e.t==='trufkenfucha'){
      if(B.turn%3===2){for(const x of S.party)if(S.pm[x].hp>0){const m=S.pm[x],d=Math.max(1,Math.round(T.atk*.9)-def(x));m.hp=Math.max(0,m.hp-d)}
        ls.push(Object.assign(L('','Trufken Fücha kom trufkentukufi!','El gigante de ceniza sopla ceniza ardiente sobre todos.'),{fx:()=>{B.shake=12;B.red=12;sfx('hurt')}}));continue}
      if(B.turn%4===3&&liveN()<4){const ne=mkEnemy('pichitrufken');B.en.push(ne);relabel();ls.push(L('','Trufken Fücha mew pichi trufken tripay.','Del gigante se desprende '+ne.label+'.'));continue}
      hit(e,1.2,'fotrantukufi');continue}
    if(e.t==='taladra'){
      if(B.turn%3===1&&liveN()<4){const ne=mkEnemy('operario');B.en.push(ne);relabel();ls.push(L(e.label,'Operario! Operario! Kom katrümün!','¡Operario! ¡Operario! ¡Corten todo! (aparece '+ne.label+')'));continue}
      if(B.turn%4===2&&e.shield<3&&e.seals){e.shield++;e.seals.push('p');ls.push(L(e.label,'Jajaja! Tañi abogado ka papel elueneu!','¡Jajaja! ¡Mi abogado me dio otro papel! (+1 protección)'));continue}
      if(B.turn%5===4){e.hp=Math.min(e.max,e.hp+14);ls.push(Object.assign(L(e.label,'Madera, madera, madera! Rakian...','¡Madera, madera, madera! Voy a contar los troncos... (se distrae y recupera 14)'),{fx:()=>{const q=epos(e);spark(q.x,q.y,'#e8a020',12)}}));continue}
      if(Math.random()<.2){ls.push(L(e.label,'Tañi motosierra arrancalay!','¡Mi motosierra no arranca! (pierde el turno)'));continue}
      hit(e,1.1,'motosierra mew wirarfi');continue}
    if(SBA[e.t]&&SBA[e.t](e,T,ls))continue;
    if(T.machine&&T.fly&&Math.random()<.3){ls.push(L('',e.label+' lelifi kom.',e.label+' los graba a todos con su cámara (nada más).'));continue}
    hit(e)}
  for(const e of aliveE()){if(e.weak>0)e.weak--;if(e.gr>0)e.gr--}
  if(!B.atb){if(B.buff>0)B.buff--;if(B.weave>0)B.weave--;B.guard=null;B.turn++}
  say(ls.length?ls:[L('','...','')],()=>{
    if(!S.party.some(x=>S.pm[x].hp>0))return defeat();
    newRound()});
}
/* bosses with a second form */
function bossStage(cb){
  // Ñuke Mapu takes a cleansed boss together with whatever minions are still with him
  const fb=B.en.find(e=>ET[e.t].boss&&e.dead&&!e.taken);
  if(fb&&ET[fb.t].tree){ // a forester's end: she takes root and becomes a tree; the forest gathers round
    const mins=B.en.filter(e=>e!==fb&&!e.dead);for(const e of mins){e.taken=1;e.dead=false;e.hp=0;e.sink=1}
    fb.taken=1;fb.dead=false;fb.hp=0;
    const hold=ms=>{const a=active;if(!a)return;const f=a.a.bind(a),g=a.b.bind(a);a.a=()=>{};a.b=()=>{};setTimeout(()=>{a.a=f;a.b=g},ms)};
    const ls=[];
    if(mins.length){setTimeout(()=>hold(1800),0);ls.push(Object.assign(L('',fb.label+' ñi pu operario weda fotra ngeingün! Folil nüfingün.','Los operarios se convierten en desechos tóxicos; las raíces se los llevan.'),{fx:()=>{sfx('bad');B.flash=6;B.shake=8}}))}
    ls.push(Object.assign(L('',fb.label+' ñi namun mew folil tripay. Ñi trawa mamüll ngetuy.','De los pies de '+fb.label+' salen raíces. Su piel se vuelve corteza.'),{fx:()=>{fb.tree=1;B.shake=10;sfx('cast');hold(2600)}}),
      Object.assign(L('','Ñi lipang row ngetuy; ñi lonko mew tapül choyüy.','Sus brazos se hacen ramas; de su cabeza brotan hojas.'),{fx:()=>{sfx('lvl');hold(2400)}}),
      Object.assign(L('','Rayen choyüy ñi inafül. Pu kulliñ küpaingün; pu üñüm ñi row mew anüingün.','A su alrededor brotan flores. Los animales se acercan; los pájaros se posan en sus ramas.'),{fx:()=>{B.flash=10;sfx('heal');hold(3000)}}),
      L('','Ñuke Mapu '+fb.label+' nüfi: fewla mawida ñi mamüll ngey.','Ñuke Mapu toma a '+fb.label+': ahora es un árbol del bosque.'));
    return say(ls,()=>{for(const e of mins){e.dead=true;e.fadeT=1}fb.dead=true;fb.fadeT=1;victory()})}
  if(fb){const grp=[fb].concat(B.en.filter(e=>e!==fb&&!e.dead));
    for(const e of grp){e.taken=1;e.dead=false;e.hp=0;e.sink=1}
    const hold=ms=>{const a=active;if(!a)return;const f=a.a.bind(a),g=a.b.bind(a);a.a=()=>{};a.b=()=>{};setTimeout(()=>{a.a=f;a.b=g},ms)};
    setTimeout(()=>hold(1800),0);
    const who=grp.length>1?fb.label+' ka ñi pu '+(ET[grp[1].t].human?(grp[1].t==='operario'?'operario':'guardia'):ET[grp[1].t].dirt?'trufken':'makina'):fb.label;
    return say([Object.assign(L('',who+' weda fotra ngey'+(grp.length>1?'ngün':'')+'!',(grp.length>1?fb.label+' y los suyos se convierten':fb.label+' se convierte')+' en desechos tóxicos.'),{fx:()=>{sfx('bad');B.flash=6}}),
      Object.assign(L('','Mapu nengümi... folil tripay!','La tierra tiembla... ¡salen raíces!'),{fx:()=>{B.shake=14;sfx('cast');hold(2600)}}),
      Object.assign(L('','Ñuke Mapu '+who+' nüfi. Mapu mew wiñotuingün.','Ñuke Mapu toma a '+(grp.length>1?fb.label+' y a los suyos':fb.label)+'. Vuelven a la tierra.'),{fx:()=>{B.flash=12;sfx('lvl');hold(1500)}}),
      L('','Lif wingkul choyüy: kachu, rayen.','Donde estaban, crece un montículo limpio: pasto y flores.')],()=>{for(const e of grp){e.dead=true;e.fadeT=1}victory()})}
  if(!aliveE().length)return victory();
  cb();
}
function victory(){
  B.won=1;
  const xp=B.en.reduce((a,e)=>a+(e.T||ET[e.t]).xp,0);let gold=B.en.reduce((a,e)=>{const g=(e.T||ET[e.t]).gold;return a+g[0]+rnd(g[1]-g[0]+1)},0);
  if(S.pw.gold){gold*=2;S.pw.gold=0}
  S.xp+=xp;S.gold+=gold;
  const after=SONGS.win;after.after=()=>mapSong();playSong('win');
  const np=S.party.length,ls=[np>2?L('','Wewiyiñ!','¡Ganamos!'):np===2?L('','Wewiyu!','¡Ganamos los dos!'):L('','Wewün!','¡Gané!'),L('','+'+numW(gold)+' ngülliw · +'+xp+' kimün','Ganan '+numP(gold)+' ngülliw y '+xp+' de kimün.')];
  while(S.xp>=xpNeed()){S.xp-=xpNeed();S.lvl++;for(const x of S.party)S.pm[x].hp=Math.min(maxHP(x),S.pm[x].hp+6);
    const l=L('','Doy kimün!','¡Más conocimiento! Todos llegan a kimün '+S.lvl+': más newen y más fuerza.');l.fx=()=>sfx('lvl');ls.push(l)}
  for(const x of S.party)if(S.pm[x].hp<=0)S.pm[x].hp=1;
  say(ls,()=>endBattle('win'));
}
function endBattle(how){
  const o=B.o;mode='map';document.body.classList.remove('inb');grace=how==='flee'?90:30;
  if(how==='win'&&o.ent){ents=ents.filter(e=>e!==o.ent);if(o.ent.flag)S.flags[o.ent.flag]=1}
  B=null;persist();
  if(how!=='win'||!AU.song||AU.name!=='win')playSong(mapSong());
  if(typeof playAmb==='function')playAmb(ambFor(M.bg));
  if(how==='win'&&o.after)return o.after();
  if(how==='win'&&o.ent&&o.ent.after)return o.ent.after();
  if(how==='win'&&o.boss&&typeof postBoss==='function')postBoss(o);
}
function defeat(){
  const lost=Math.floor(S.gold/4);S.gold-=lost;playSong('intro');
  say([L('','Wewngeiñ...','Nos vencieron... La gente del lof los encuentra y los lleva junto al kütral.'+(lost?' Pierden '+numP(lost)+' ngülliw.':''))],()=>{
    healAll();mode='map';document.body.classList.remove('inb');B=null;const sv=S.save;AU.name=null;loadMap(sv.map,sv.x,sv.y)});
}
/* ---------- weupin arguments (pending Brandon's review: docs/review.md) ---------- */
const BOSSARG={
  ruperto:[
    {m:'Jajaja! Tüfa mapu iñche ñi mapu! Ngillan! Kom ngillan! Lafken ka ngillan!',es:'¡Jajaja! ¡Esta tierra es mía! ¡La compré! ¡Compré todo! ¡Hasta el mar compré!',o:[
      {m:'Mapu ngillangekelay. Iñchiñ mapuche ngeiñ: mapu ñi che.',es:'La tierra no se compra. Somos mapuche: gente de la tierra.',ok:1},
      {m:'Kümey, ngillafimi.',es:'Bueno, la compraste.',re:'Feley! Eymi ka feypimi! Jajaja!',reEs:'¡Así es! ¡Tú misma lo dices! ¡Jajaja!'},
      {m:'Eymi weda che ngeimi.',es:'Eres mala persona.',re:'Jajaja! Fey ta küme dungu ngelay. Ka: kimnien.',reEs:'¡Jajaja! Eso no es un argumento. Además: ya lo sé.'}]},
    {m:'Salmonera küdaw elukey kom che mew! Iñche küme wentru ngen! Ayüenew kom che!',es:'¡La salmonera le da trabajo a toda la gente! ¡Yo soy un hombre bueno! ¡Todos me quieren!',o:[
      {m:'Lafken lladküy: challwa laingün, ko kurüngey. Tami küdaw lafken langümi.',es:'El mar está triste: los peces murieron, el agua se volvió negra. Tu trabajo mató el mar.',ok:1},
      {m:'Küdaw ayüken.',es:'Me gusta el trabajo.',re:'Feley! Wüle küdawaimi iñche mew! Jajaja!',reEs:'¡Claro! ¡Mañana trabajas para mí! ¡Jajaja!'},
      {m:'Salmon ayüfiñ.',es:'Me gusta el salmón.',re:'Iñche ka! Welu iñche ñi salmon ngey.',reEs:'¡A mí también! Pero el salmón es mío.'}]},
    {m:'Ley kelluenew! Kom papel nien! Mari abogado nien! Kiñe helicóptero ka nien!',es:'¡La ley me ayuda! ¡Tengo todos los papeles! ¡Tengo diez abogados! ¡Y un helicóptero!',o:[
      {m:'Ad mapu doy fütra ley ngey. Taiñ pu kuyfikeche tüfa mapu nieingün. Tami papel chem pilay.',es:'El ad mapu es una ley más grande. Nuestros antepasados tenían esta tierra. Tus papeles no dicen nada.',ok:1},
      {m:'Ley kimlan.',es:'No conozco la ley.',re:'Fey mew dungulaimi! Jajaja!',reEs:'¡Entonces no hables! ¡Jajaja!'},
      {m:'Helicóptero ayüfiñ.',es:'Me gusta el helicóptero.',re:'Iñche ka! Welu eymi pürapelayaimi. Jajaja!',reEs:'¡A mí también! Pero tú no te vas a subir. ¡Jajaja!'}]}],
  taladra:[
    {m:'Jajaja! Pino doy küme ngey! Pürüm tremkey, pürüm katrüngekey, pürüm ngülliw!',es:'¡Jajaja! ¡El pino es mejor! Crece rápido, se corta rápido, ¡plata rápida!',o:[
      {m:'Pino kom ko pütokokey. Witrunko angküy, lof ko ngewelay.',es:'El pino se bebe toda el agua. El estero se secó y la comunidad no tiene agua.',ok:1},
      {m:'Pino ayülan.',es:'No me gusta el pino.',re:'Jajaja! Eymi ayülaimi, welu ngülliw ayükey!',reEs:'¡Jajaja! A ti no te gusta, ¡pero a la plata sí!'},
      {m:'Koyam doy küme ngey.',es:'El roble es mejor.',re:'Koyam? Ha! Koyam pataka tripantu tremkey. Iñche üngümlayan.',reEs:'¿Roble? ¡Ja! El roble tarda cien años. Yo no voy a esperar.'}]},
    {m:'Mawida? Chem mawida? Iñche pelan mawida. Trufken müten pen!',es:'¿Bosque? ¿Qué bosque? Yo no veo bosque. ¡Solo veo ceniza!',o:[
      {m:'Eymi kütraltufimi. Fücha pefi: koyam, foye, lemu mülefuy. Trufken tami küdaw.',es:'Tú lo quemaste. El abuelo lo vio: había roble, canelo, lingue. La ceniza es tu obra.',ok:1},
      {m:'Trufken weda ngey.',es:'La ceniza es mala.',re:'Feley! Fey mew pino anümaiñ. Jajaja!',reEs:'¡Claro! Por eso plantamos pino. ¡Jajaja!'},
      {m:'Kimlan.',es:'No sé.',re:'Fey mew dungulaimi. Operario!',reEs:'Entonces no hables. ¡Operario!'}]},
    {m:'Papel nien! Ley nien! Mari abogado nien, epu helicóptero ka!',es:'¡Tengo papeles! ¡Tengo la ley! ¡Tengo diez abogados y dos helicópteros!',o:[
      {m:'Ad mapu doy fütra ley ngey. Tüfa mapu lof ñi mapu, kuyfi mew. Tami papel chem pilay.',es:'El ad mapu es una ley más grande. Esta tierra es de la comunidad desde siempre. Tus papeles no dicen nada.',ok:1},
      {m:'Helicóptero ayüfiñ.',es:'Me gusta el helicóptero.',re:'Iñche ka! Welu eymi pürapelayaimi. Jajaja!',reEs:'¡A mí también! Pero tú no te vas a subir. ¡Jajaja!'},
      {m:'Ley kimlan.',es:'No conozco la ley.',re:'Jajaja! Iñche kimnien: iñche ñi ley.',reEs:'¡Jajaja! Yo sí la conozco: es mi ley.'}]}],
  ruperto2:[
    {m:'Fotra ta kom püle müleay! Fotra mew kom ngülliw ngey!',es:'¡El fango estará en todas partes! ¡El fango es puro dinero!',o:[
      {m:'Liftuafiyiñ tami fotra: lafken ka kümeleay.',es:'Vamos a limpiar tu fango: el mar volverá a estar bien.',ok:1},
      {m:'Fotra ayülan.',es:'No me gusta el fango.',re:'Jajaja! Ayülaimi, welu müleay.',reEs:'¡Jajaja! No te gusta, pero estará.'},
      {m:'Lefaiñ.',es:'Vamos a huir.',re:'Feley, lefnge! Jajaja!',reEs:'¡Eso, huye! ¡Jajaja!'}]}]};
