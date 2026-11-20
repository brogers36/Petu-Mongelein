/* ============================================================
   BATTLE · party turns, clauses, weupin, cultural objects, companions
   Round: every standing member gets a turn, in party order. A member can
   pull the others who have not acted yet into a trawün (acting together);
   the verb must then agree with how many act: -fiñ / -fiyu / -fiyiñ.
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
function mkEnemy(t){const T=ET[t];return{t,hp:T.hp,max:T.hp,sl:0,stun:0,weak:0,hit:0,dead:false,fadeT:0,gr:0,armor:T.armor?1:0,shield:T.shield||0,seals:T.shield?Array(T.shield).fill('p'):null}}
function startBattle(party0,o){
  mode='battle';banner.style.display='none';held.up=held.down=held.left=held.right=0;
  B={en:party0.map(mkEnemy),o,shake:0,area:M.bg,turn:0,cursor:null,pcur:null,pops:[],parts:[],flash:0,red:0,intro:24,
    queue:[],charge:null,used:{},buff:0,guard:null,argI:0};
  relabel();sfx('enc');playSong(rsong(o.boss?'boss':'battle'));
  const n=B.en.length,same=party0.every(t=>t===party0[0]),nm0=same?ET[party0[0]].name:'kayñe';
  say([L('','Müley '+numW(n)+' '+nm0+'!','¡Hay '+n+' '+(same?nm0:'enemigos ('+party0.map(t=>ET[t].name).join(', ')+')')+'!')],newRound);
}
const aliveE=()=>B.en.filter(e=>!e.dead);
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
  const opts=[];
  for(const r of S.roots)opts.push({m:conj(r,1,0),g:gl(ROOTS[r].es+' (yo, sola/solo)'),v:'r:'+r});
  if(rest.length)opts.push({m:'Trawün · '+(rest.length+1),g:gl('Actuar juntos: '+[id].concat(rest).map(mName).join(', ')+' (más fuerte; el verbo cambia)'),v:'t'});
  if(boss)opts.push({m:'Weupin',g:gl('Discurso: rebatir a '+boss.label+' y quitarle sus papeles'),v:'w'});
  const ab=ABIL[me.abil];opts.push({m:ab.m+' · '+ab.cost+'✦',g:gl(ab.es),v:'a',dis:(S.sp||0)<ab.cost});
  opts.push({m:'Iyael · lawen',g:gl('Comida y remedios'),v:'i'});
  if(S.obj.length)opts.push({m:'Chemkün',g:gl('Objetos: '+S.obj.map(k=>OBJS[k].m).join(', ')+' (una vez por pelea)'),v:'c'});
  opts.push({m:'Lef',g:gl('Huir'),v:'r'});
  opts.push({m:'Chumngechi?',g:gl('Cómo se pelea'),v:'h'});
  choose({m:me.name+' ñi antü. Chem femaymi?',es:'Turno de '+me.name+'. ¿Qué vas a hacer? (newen ✦ '+(S.sp||0)+'/'+SPMAX+')'},opts,v=>{
    if(v&&v.startsWith('r:'))return pickObj(v.slice(2),[id]);
    if(v==='t')return pickTrawun([id].concat(rest));
    if(v==='w')return weupin(boss);
    if(v==='a')return doAbil(id);
    if(v==='i')return pickItem();
    if(v==='h')return battleHelp();
    if(v==='c')return choose({m:'Chemkün',es:'¿Qué usas?'},S.obj.map(k=>({m:OBJS[k].m,g:gl(OBJS[k].es),v:k,dis:!!B.used[k]||(k==='pifillka'&&!S.pets.length)})).concat([{m:'◀',v:'x'}]),k=>{if(!k||k==='x')return battleMenu();useObj(k)},true);
    if(v==='r'){if(B.o.boss||B.o.mini){sfx('bad');return say([L('','Lefkelayiñ! Tüfa fütra kewan.','¡No huimos! Esta es una pelea grande.')],battleMenu)}
      if(Math.random()<.65)return say([L('','Lefiyiñ!','Huimos corriendo.')],()=>endBattle('flee'));
      sfx('bad');B.queue.shift();return say([L('','Pepi leflayiñ!','¡No pudimos huir!')],nextActor)}
    if(v&&v.startsWith('o:'))return useObj(v.slice(2));
  },false);
}
function battleHelp(){
  say([L('','Kiñeke antü: kiñe che, kiñe dungu.','Cada miembro tiene un turno. En su turno dice una oración.'),
    L('','kewafiñ: iñche kewafiñ. Trawün: iñchiu kewafiyu, iñchiñ kewafiyiñ.','kewafiñ: yo le pego. Trawün (juntos): nosotros dos le pegamos (-fiyu), nosotros le pegamos (-fiyiñ). Los que se suman gastan su turno, pero el golpe es más fuerte.'),
    L('','Küme dungu: kewafiñ. Weda dungu: kewan, kewafiyu (kiñe müten ngelu).','Oración correcta: kewafiñ. Oraciones incorrectas: kewan (sin -fi-), kewafiyu (si estás sola/solo). Si te equivocas, pierdes el turno.'),
    L('','kewayafiñ: wüle doy newentu kewafiñ.','Con el futuro -a- (kewayafiñ) preparas un golpe más fuerte para la próxima ronda.'),
    L('','Fotra: liftufiñ. Kayñe: trarifiñ, nentufiñ. Kellu: kellufiñ.','Al fango se lo limpia (liftu-), no se le pega. trari- lo amarra dos turnos; nentu- saca a un enemigo débil para siempre; kellu- cura o levanta a un compañero.'),
    L('','Fütra kayñe: weupin. Ñi papel nentuafimi.','A los jefes hay que rebatirlos con weupin: cada buen argumento les quita un papel. Con papeles, los golpes casi no entran.'),
    L('','Küme dungu mew newen (✦) küpay.','Cada oración correcta da newen (✦) para las habilidades y los animales de la pifillka.')],battleMenu);
}
/* ---------- a clause: root → object → form ---------- */
function pickTrawun(ids){
  const opts=S.roots.map(r=>({m:conj(r,ids.length,0),g:gl(ROOTS[r].es+' · '+ids.map(mName).join(', ')),v:r}));opts.push({m:'◀',g:gl('Volver'),v:'x'});
  choose({m:'Trawün: '+(ids.length===2?'iñchiu':'iñchiñ'),es:ids.map(mName).join(', ')+' actúan juntos. Elige el verbo.'},opts,r=>{if(!r||r==='x')return battleMenu();pickObj(r,ids)},true);
}
function pickObj(r,ids){
  const id=B.queue[0],back=ids.length>1?()=>pickTrawun(ids):battleMenu;
  if(ROOTS[r].ally){const al=S.party.filter(x=>!ids.includes(x));if(!al.length){sfx('bad');return say([L('','Kakelu ngelay.','No hay nadie más a quien ayudar.')],back)}
    return choose({m:r+'-fi-___',es:'¿A quién ayudas?'},al.map(x=>({m:mName(x)+(S.pm[x].hp<=0?' (tranay)':'')+' · '+S.pm[x].hp+'/'+maxHP(x),v:x})),v=>{B.pcur=id;if(v===null)return back();pickForm(r,{ally:v},ids)},true,false,(i,o)=>{B.pcur=o.v})}
  const al=aliveE();
  if(al.length===1)return pickForm(r,{en:[B.en.indexOf(al[0])]},ids);
  const opts=al.map(e=>({m:e.label,g:gl('solo a este'),v:B.en.indexOf(e)})).concat([{m:'Kom',g:gl('a todos (más suave)'),v:'all'}]);
  choose({m:r+'-fi-___ · iney?',es:'¿A quién? -fi- marca al que recibe la acción.'},opts,v=>{B.cursor=null;if(v===null)return back();pickForm(r,{en:v==='all'?al.map(e=>B.en.indexOf(e)):[v],all:v==='all'},ids)},true,false,(i,o)=>{B.cursor=o.v});
}
function pickForm(r,tgt,ids){
  const n=ids.length,ni=nIdx(n),cand=[{f:conj(r,n,0),ok:1},{f:conj(r,n,1),ok:1,fut:1}];
  const wrongN=[1,2,3].filter(k=>nIdx(k)!==ni);cand.push({f:conj(r,wrongN[rnd(wrongN.length)],0)});
  cand.push({f:conjIntr(r,n),intr:1});
  for(let a=cand.length-1;a>0;a--){const b=rnd(a+1);[cand[a],cand[b]]=[cand[b],cand[a]]}
  const who=n===1?'Iñche':n===2?'Iñchiu':'Iñchiñ';
  choose({m:who+' ... ___!',es:'¿Cómo lo dicen? (el futuro -a- prepara un golpe más fuerte para la próxima ronda)'},cand.map((c,i)=>({m:c.f+'!',v:i})),i=>{
    if(i===null)return pickObj(r,ids);
    const c=cand[i];
    if(!c.ok){sfx('bad');const why=c.intr?L('','-fi- ngelay. Küme dungu: '+conj(r,n,0)+'.','Falta -fi-: hay alguien que recibe la acción. Lo correcto: '+conj(r,n,0)+'.'):
        L('',(n===1?'Kiñe müten ngeymi':numW(n)+' ngeymün')+'. Küme dungu: '+conj(r,n,0)+'.',(n===1?'Estás sola/solo':'Son '+n)+'. Lo correcto: '+conj(r,n,0)+'.');
      const l0=L(ids.map(mName).join(', '),c.f+'!','');
      B.queue=B.queue.filter(x=>!ids.includes(x));
      return say([l0,L('','Chem pimi? Kakelu kimlay.','¿Qué dijiste? Los demás no entienden (turno perdido).'),why],nextActor)}
    S.sp=Math.min(SPMAX,(S.sp||0)+1);
    B.queue=B.queue.filter(x=>!ids.includes(x));
    if(c.fut){B.charge={r,tgt,ids,mult:1.8};
      const l=L(ids.map(mName).join(', '),c.f+'! (wüle)',VGLF[r][ni]+'. (Se preparan: el golpe llega en la próxima ronda, más fuerte.)');l.fx=()=>{sfx('cast');B.flash=6};
      return say([l,praise()],nextActor)}
    doClause(r,tgt,ids,false,nextActor,1,c.f);
  },true,false);
}
const conj3=(r,n)=>r+'fi'+['','ngu','ngün'][nIdx(n)];
function power(ids){const base=ids.reduce((a,x)=>a+atk(x),0);return base*[1,1.15,1.3][nIdx(ids.length)]*(B.buff>0?1.3:1)}
function hurt(e,d,fx){
  const T=ET[e.t];
  if(e.shield>0){d=Math.max(1,Math.round(d*.25));fx.push(L('',e.label+' ñi papel kellueyew. Weupin mew nentuafimi!',e.label+': sus papeles lo protegen (el golpe casi no entra). Quítaselos con weupin.'))}
  if(e.armor)d=Math.max(1,Math.round(d*.4));
  if(T.fly&&e.gr<=0)d=Math.max(1,Math.round(d*.5));
  e.hp-=d;e.pend=(e.pend||0)+d;return d}
function doClause(r,tgt,ids,charged,cb,mult,form){
  mult=mult||1;const n=ids.length,ni=nIdx(n),fx=[],names=ids.map(mName).join(n===2?' engu ':', ');
  const head=charged?L('',names+' '+conj3(r,n)+'!','Ahora sí, '+names+': '+VGL[r][ni]+' (el golpe preparado).'):
    L(names,(form||conj(r,n,0))+'!',VGL[r][ni]+'.');
  head.fx=()=>{sfx('cast');B.flash=8};
  const lines=[head];let targets=[];
  if(ROOTS[r].ally){const m=S.pm[tgt.ally];
    if(m.hp<=0){m.hp=Math.round(maxHP(tgt.ally)*.4);fx.push(L('',mName(tgt.ally)+' witrapüray!',mName(tgt.ally)+' se levanta (+'+m.hp+').'))}
    else{const h=Math.round(power(ids)*1.6*mult);m.hp=Math.min(maxHP(tgt.ally),m.hp+h);fx.push(L('',mName(tgt.ally)+' +'+h,mName(tgt.ally)+' recupera '+h+'.'))}
    lines.push(...fx);lines[lines.length-1].fx=()=>{sfx('heal')};return say(lines,cb)}
  targets=tgt.en.map(i=>B.en[i]).filter(e=>e&&!e.dead);
  if(!targets.length){lines.push(L('','Ngelay.','Ya no está.'));return say(lines,cb)}
  const spread=targets.length>1?.6:1,P0=power(ids)*mult*spread;
  for(const e of targets){const T=ET[e.t];
    if(r==='kewa'){let d=Math.round(P0+rnd(3));if(T.dirt)d=Math.max(1,Math.round(d*.5));d=hurt(e,d,fx);
      fx.push(L('',e.label+' −'+d+(e.hp<=0?' · ñamüy!':''),''));if(T.dirt&&!fx.dirtHint){fx.push(L('','Fotra kewangekelay: liftungekey!','Al fango no se le pega: ¡se lo limpia (liftu-)!'));fx.dirtHint=1}}
    else if(r==='liftu'){if(!T.dirt){fx.push(L('',e.label+': fotra ngelay.',e.label+' no es fango: no hay nada que limpiar.'));continue}
      let d=Math.round(P0*2.2+rnd(4));d=hurt(e,d,fx);fx.push(L('',e.label+' −'+d+(e.hp<=0?' · lifngey!':''),e.hp<=0?'Queda limpio: desaparece.':''))}
    else if(r==='trari'){if(T.boss||T.machine){fx.push(L('',e.label+' traringelay.',T.machine?'A una máquina no se la amarra.':e.label+' es demasiado fuerte para amarrarlo.'));continue}
      if(n>=2||Math.random()<.7){e.sl=2;fx.push(L('',e.label+' trariley.',e.label+' queda amarrado: pierde dos turnos.'))}else fx.push(L('',e.label+' lefi.',e.label+' se escapa de la cuerda.'))}
    else if(r==='nentu'){const lim=n>=2?.6:.4;
      if(T.boss){fx.push(L('',e.label+' nentungelay.','No se deja sacar.'));continue}
      if(e.hp<=e.max*lim){e.hp=0;e.pend=0;fx.push(L('',e.label+' nentungey!',e.label+' es sacado de la tierra: no vuelve.'))}
      else fx.push(L('',e.label+' petu newen niey: nentungelay.',e.label+' todavía tiene fuerza: no se deja sacar'+(n<2?' (entre varios se puede antes).':'.')))}}
  const eff=fx.length?fx:[L('','...','')];
  eff[0].fx=()=>{for(const e of targets){const p=epos(e);spark(p.x,p.y,r==='liftu'?'#a0e8ff':'#ffffff',10);
    if(e.pend){e.hit=12;pop(p.x,p.y-10,'-'+e.pend,'#ffffff');sfx('hit');e.pend=0}
    if(e.hp<=0&&!e.dead){e.dead=true;e.fadeT=20}}};
  lines.push(...eff);
  say(lines,()=>{for(const e of targets)if(e.hp<=0&&!e.dead){e.dead=true;e.fadeT=20}bossStage(cb)});
}
function spark(x,y,col,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=.6+Math.random()*1.6;B.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,t:30+rnd(15),col})}}
function epos(e){return{x:e.px||128,y:e.py||100}}
function pop(x,y,txt,col){B.pops.push({x,y,txt,col,t:50})}
function ppos(id){const i=S.party.indexOf(id);return{x:200,y:60+i*28}}
/* ---------- role abilities ---------- */
const ABIL={
  werkun:{m:'Werkün',cost:2,es:'la werken alza la voz: todos pegan más fuerte por tres rondas'},
  inaltu:{m:'Inaltu',cost:2,es:'el weychafe se pone delante: esta ronda los golpes van a él, y aguanta el doble'},
  lawentun:{m:'Lawentun',cost:3,es:'la lawentuchefe cura a todos (+12) y levanta a los caídos'},
  kimeltun:{m:'Kimeltun',cost:2,es:'el kimeltuchefe muestra el punto débil del enemigo'},
  epewtun:{m:'Epewtun',cost:3,es:'un epew confunde a los enemigos'},
  ngurekan:{m:'Ngürekan',cost:3,es:'tejido protector: menos daño por dos rondas'}};
function doAbil(id){
  const ab=ABIL[MEMBERS[id].abil];S.sp-=ab.cost;B.queue.shift();const ls=[];
  if(MEMBERS[id].abil==='werkun'){B.buff=3;const l=L(mName(id),'Kom kiñe piwke ngeiñ!','¡Todos somos un solo corazón! (todos pegan más fuerte por tres rondas)');l.fx=()=>{sfx('lvl');B.flash=10};ls.push(l)}
  else if(MEMBERS[id].abil==='inaltu'){B.guard=id;const l=L(mName(id),'Iñche müten kewaechi!','¡Pégame solo a mí! (esta ronda los golpes van a '+mName(id)+', y aguanta el doble)');l.fx=()=>sfx('block');ls.push(l)}
  else if(MEMBERS[id].abil==='lawentun'){for(const x of S.party){const m=S.pm[x];if(m.hp<=0)m.hp=Math.round(maxHP(x)*.3);else m.hp=Math.min(maxHP(x),m.hp+12)}
    const l=L(mName(id),'Lawentufiñ kom pu che.','Curo a todos (+12; los caídos se levantan).');l.fx=()=>{sfx('heal');spark(200,90,'#80ff90',18)};ls.push(l)}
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
      if(!e.shield&&!B.shHint){B.shHint=1;ls.push(L('',e.label+' ñi permiso ñamüy! Fewla kewafiyiñ!','¡Sus permisos se perdieron! ¡Ahora sí le pegamos!'))}}
    else{sfx('bad');e.hp=Math.min(e.max,e.hp+8);ls.push(L(e.label,o.re||'Ha! Fey ta küme dungu ngelay.',(o.reEs||'¡Ja! Eso no es un buen argumento.')+' (recupera 8)'))}
    say(ls,()=>{if(e.hp<=0&&!e.dead){e.dead=true;e.fadeT=20}bossStage(nextActor)})},true,true));
}
/* ---------- items ---------- */
function pickItem(){
  choose({m:'Iyael · lawen',es:'¿Qué usas?'},itemOpts().concat([{m:'◀',g:gl('Volver'),v:'x'}]),k=>{
    if(!k||k==='x')return battleMenu();
    const it=ITEMS[k],tg=S.party.filter(x=>it.rev?true:S.pm[x].hp>0);
    choose({m:it.m,es:'¿Para quién?'},tg.map(x=>({m:mName(x)+' · '+S.pm[x].hp+'/'+maxHP(x),v:x})),x=>{B.pcur=B.queue[0];if(x===null)return pickItem();
      const l=useItem(k,x);if(!l){sfx('bad');return pickItem()}B.queue.shift();say([l],nextActor)},true,true,(i,o)=>{B.pcur=o.v})},true);
}
/* ---------- cultural objects and companions ---------- */
function useObj(k){
  const id=B.queue[0];
  if(k==='pifillka')return choose({m:'Pifillka',es:'¿A quién llamas? (cuesta newen ✦)'},S.pets.map(p=>({m:PETS[p].m+' · '+PETS[p].cost+'✦',g:gl(PETS[p].es),v:p,dis:(S.sp||0)<PETS[p].cost})).concat([{m:'◀',g:gl('Volver'),v:'x'}]),p=>{
    if(!p||p==='x')return battleMenu();callPet(id,p)},true);
  B.used[k]=1;B.queue.shift();const ls=[];
  if(k==='trutruka'){const l=L(mName(id),'Trutruka!','El sonido largo de la trutruka retumba.');l.fx=()=>sfx('trut');ls.push(l);
    for(const e of aliveE()){if(ET[e.t].boss){e.weak=Math.max(e.weak,2)}else e.stun=1}
    ls.push(L('','Kom kayñe ñüküfküley: kewalayay.','Los enemigos se quedan quietos: pierden su turno (los jefes solo se debilitan).'))}
  if(k==='wino'){const al=aliveE();
    return choose({m:'Wiño',es:'¿A quién?'},al.map(e=>({m:e.label,v:B.en.indexOf(e)})),i=>{B.cursor=null;if(i===null){B.used[k]=0;B.queue.unshift(id);return battleMenu()}
      const e=B.en[i],fx=[];let d=hurt(e,atk(id)*3+rnd(4),fx);const l=L(mName(id),'Wiño mew kewafiñ!','¡Le pego con el wiño! ('+e.label+' −'+d+')');
      l.fx=()=>{const p=epos(e);e.hit=12;pop(p.x,p.y-10,'-'+d,'#ffffff');e.pend=0;sfx('hit');B.shake=8};
      say([l].concat(fx),()=>{if(e.hp<=0&&!e.dead){e.dead=true;e.fadeT=20}bossStage(nextActor)})},true,false,(i,o)=>{B.cursor=o.v})}
  say(ls,nextActor);
}
function callPet(id,p){
  const pt=PETS[p];S.sp-=pt.cost;B.used.pifillka=1;B.queue.shift();
  const ls=[Object.assign(L(mName(id),'Küpape '+pt.m+'!','¡Que venga el '+pt.m+'! (suena la pifillka)'),{fx:()=>sfx('trut')})];
  if(p==='pudu'){for(const x of S.party){const m=S.pm[x];if(m.hp>0)m.hp=Math.min(maxHP(x),m.hp+14)}
    ls.push(Object.assign(L('','Püdü küpay.','El püdü llega saltando con hierbas en la boca: todos +14.'),{fx:()=>{sfx('heal');spark(200,90,'#a0ffa0',16)}}))}
  if(p==='chine'){for(const e of aliveE()){e.weak=3;if(!ET[e.t].boss&&Math.random()<.4)e.stun=1}
    ls.push(Object.assign(L('','Chiñe küpay!','El chiñe levanta la cola... ¡qué olor! Los enemigos quedan débiles.'),{fx:()=>{for(const e of aliveE()){const q=epos(e);spark(q.x,q.y,'#c8e070',10)}}}))}
  if(p==='pangi'){const e=aliveE().sort((a,b)=>b.hp-a.hp)[0],fx=[];const d=hurt(e,20+S.lvl*4,fx);
    ls.push(Object.assign(L('','Pangi küpay!','El pangi salta sobre '+e.label+' (−'+d+').'),{fx:()=>{const q=epos(e);e.hit=14;pop(q.x,q.y-10,'-'+d,'#ffd060');e.pend=0;sfx('hit');B.shake=10}}),...fx)}
  if(p==='namku'){for(const e of aliveE()){const fx=[];const d=ET[e.t].fly?hurt(e,14+S.lvl*3,fx)*1:hurt(e,4,fx);e.gr=3;ls.push(L('',e.label+' −'+d,''))}
    ls[1].fx=()=>{for(const e of B.en){if(e.pend){const q=epos(e);e.hit=10;pop(q.x,q.y-10,'-'+e.pend,'#ffffff');e.pend=0}}sfx('hit')}}
  say(ls,()=>{for(const e of B.en)if(e.hp<=0&&!e.dead){e.dead=true;e.fadeT=20}bossStage(nextActor)});
}
/* ---------- enemies ---------- */
function pickVictim(){const al=S.party.filter(x=>S.pm[x].hp>0);if(B.guard&&S.pm[B.guard].hp>0)return B.guard;return al[rnd(al.length)]}
function enemyPhase(){
  const ls=[];
  const hit=(e,mult,verb)=>{const v=pickVictim();if(!v)return;const T=ET[e.t],m=S.pm[v];
    let d=Math.max(1,Math.round((T.atk+rnd(3)-1)*(mult||1)*(e.weak>0?.5:1))-def(v));if(v===B.guard)d=Math.max(1,Math.round(d/2));
    m.hp=Math.max(0,m.hp-d);
    const l=L('',e.label+' '+(verb||'kewafi')+' '+mName(v)+' (−'+d+')'+(m.hp<=0?'. '+mName(v)+' tranay.':'.'),'');
    l.fx=()=>{e.lunge=16;const q=ppos(v);pop(q.x,q.y,'-'+d,'#ff6050');B.shake=10;B.red=8;sfx('hurt')};ls.push(l)};
  for(const e of aliveE()){const T=ET[e.t];
    if(e.sl>0){e.sl--;ls.push(L('',e.label+' trariley.',e.label+' sigue amarrado.'));continue}
    if(e.stun>0){e.stun--;ls.push(L('',e.label+' ñüküfküley.',e.label+' se queda quieto.'));continue}
    if(e.t==='ruperto'){
      if(B.turn%3===1&&aliveE().length<4){const ne=mkEnemy('guardia');B.en.push(ne);relabel();ls.push(L(e.label,'Guardia! Guardia! Chew müleymi?! Küpange!','¡Guardia! ¡Guardia! ¿¡Dónde estás!? ¡Ven! (aparece '+ne.label+')'));continue}
      if(B.turn%4===2&&e.shield<3&&e.seals){e.shield++;e.seals.push('p');ls.push(L(e.label,'Jajaja! Tañi abogado doy nien! Ley kelluenew!','¡Jajaja! ¡Tengo más abogados! ¡La ley me ayuda! (saca otro papel: +1 protección)'));continue}
      if(B.turn%5===4){e.hp=Math.min(e.max,e.hp+12);ls.push(Object.assign(L(e.label,'Jajaja! Ngülliw, ngülliw, ngülliw! Rakian...','¡Jajaja! ¡Plata, plata, plata! Voy a contar... (se distrae contando billetes y recupera 12)'),{fx:()=>{const q=epos(e);spark(q.x,q.y,'#4ad070',12)}}));continue}
      if(Math.random()<.25){ls.push(L(e.label,'Rüf weda ngeymün! Tañi cigarro ñamüy!','¡Son unos malvados! ¡Se me cayó el puro! (pierde el turno)'));continue}
      hit(e,1,'wiño mew kewafi');continue}
    if(e.t==='ruperto2'){
      if(B.turn%3===0&&aliveE().length<4){const ne=mkEnemy('pichifotra');B.en.push(ne);relabel();ls.push(L('','Fotra Ruperto ñi fotra tripay.','Del fango de Fotra Ruperto sale '+ne.label+'.'));continue}
      if(B.turn%3===2){for(const x of S.party)if(S.pm[x].hp>0){const m=S.pm[x],d=Math.max(1,Math.round(T.atk*.7)-def(x));m.hp=Math.max(0,m.hp-d)}
        ls.push(Object.assign(L('','Fotra Ruperto kom kewafi!','¡Una ola de fango negro golpea a todos!'),{fx:()=>{B.shake=12;B.red=10;sfx('hurt')}}));continue}
      hit(e,1.2);continue}
    if(T.machine&&T.fly&&Math.random()<.3){ls.push(L('',e.label+' lelifi kom.',e.label+' los graba a todos con su cámara (nada más).'));continue}
    hit(e)}
  for(const e of aliveE()){if(e.weak>0)e.weak--;if(e.gr>0)e.gr--}
  if(B.buff>0)B.buff--;B.guard=null;B.turn++;
  say(ls.length?ls:[L('','...','')],()=>{
    if(!S.party.some(x=>S.pm[x].hp>0))return defeat();
    newRound()});
}
/* bosses with a second form */
function bossStage(cb){
  const b=B.en.find(e=>e.t==='ruperto'&&e.dead&&!e.staged);
  if(b){b.staged=1;const ne=mkEnemy('ruperto2');ne.label='Fotra Ruperto';
    return say([L('Don Ruperto Lodo','Jajaja... jaja... ja. Afi, pimün? Ngelay!','Jajaja... jaja... ja. ¿Creen que se acabó? ¡No!'),
      L('Don Ruperto Lodo','Iñche ñi fotra, iñche ñi lafken, iñche ñi newen! Iñche ta fotra ngen!','¡Mi fango, mi mar, mi poder! ¡Yo soy el fango!'),
      Object.assign(L('','Don Ruperto fotra ngey!','Don Ruperto se deshace en el lodo de la salmonera... y el lodo se levanta, enorme: Fotra Ruperto.'),{fx:()=>{sfx('lvl');B.flash=16;B.shake=12}})],
      ()=>{B.en=B.en.filter(e=>e.t!=='ruperto'||!e.dead).concat([ne]);for(const e of B.en)if(e.t==='guardia'){e.dead=true;e.fadeT=20}B.en=B.en.filter(e=>!e.dead||e.fadeT>0);cb()})}
  if(!aliveE().length)return victory();
  cb();
}
function victory(){
  const xp=B.en.reduce((a,e)=>a+ET[e.t].xp,0);let gold=B.en.reduce((a,e)=>{const g=ET[e.t].gold;return a+g[0]+rnd(g[1]-g[0]+1)},0);
  if(S.pw.gold){gold*=2;S.pw.gold=0}
  S.xp+=xp;S.gold+=gold;
  const after=SONGS.win;after.after=()=>mapSong();playSong('win');
  const ls=[L('','Wewiyiñ!','¡Ganamos!'),L('','+'+numW(gold)+' ngülliw · +'+xp+' kimün','Ganan '+numP(gold)+' ngülliw y '+xp+' de kimün.')];
  while(S.xp>=xpNeed()){S.xp-=xpNeed();S.lvl++;for(const x of S.party)S.pm[x].hp=Math.min(maxHP(x),S.pm[x].hp+6);
    const l=L('','Doy kimün!','¡Más conocimiento! Todos llegan a kimün '+S.lvl+': más newen y más fuerza.');l.fx=()=>sfx('lvl');ls.push(l)}
  for(const x of S.party)if(S.pm[x].hp<=0)S.pm[x].hp=1;
  say(ls,()=>endBattle('win'));
}
function endBattle(how){
  const o=B.o;mode='map';grace=how==='flee'?90:30;
  if(how==='win'&&o.ent){ents=ents.filter(e=>e!==o.ent);if(o.ent.flag)S.flags[o.ent.flag]=1}
  B=null;persist();
  if(how!=='win'||!AU.song||AU.name!=='win')playSong(mapSong());
  if(how==='win'&&o.ent&&o.ent.after)return o.ent.after();
  if(how==='win'&&o.boss&&typeof postBoss==='function')postBoss(o);
}
function defeat(){
  const lost=Math.floor(S.gold/4);S.gold-=lost;playSong('intro');
  say([L('','Wewngeiñ...','Nos vencieron... La gente del lof los encuentra y los lleva junto al kütral.'+(lost?' Pierden '+numP(lost)+' ngülliw.':''))],()=>{
    healAll();mode='map';B=null;const sv=S.save;AU.name=null;loadMap(sv.map,sv.x,sv.y)});
}
/* ---------- weupin arguments (pending Brandon's review: docs/review.md) ---------- */
const BOSSARG={
  ruperto:[
    {m:'Jajaja! Tüfa mapu iñche ñi mapu! Ngillan! Kom ngillan! Lafken ka ngillan!',es:'¡Jajaja! ¡Esta tierra es mía! ¡La compré! ¡Compré todo! ¡Hasta el mar compré!',o:[
      {m:'Mapu ngillangekelay. Iñchiñ mapuche ngeiñ: mapu ñi che.',es:'La tierra no se compra. Somos mapuche: gente de la tierra.',ok:1},
      {m:'Kümey, ngillafimi.',es:'Bueno, la compraste.',re:'Feley! Eymi ka feypimi! Jajaja!',reEs:'¡Así es! ¡Tú misma lo dices! ¡Jajaja!'},
      {m:'Eymi weda che ngeymi.',es:'Eres mala persona.',re:'Jajaja! Fey ta küme dungu ngelay. Ka: kimnien.',reEs:'¡Jajaja! Eso no es un argumento. Además: ya lo sé.'}]},
    {m:'Salmonera küdaw elukey kom che mew! Iñche küme wentru ngen! Ayüenew kom che!',es:'¡La salmonera le da trabajo a toda la gente! ¡Yo soy un hombre bueno! ¡Todos me quieren!',o:[
      {m:'Lafken lladküy: challwa layngün, ko kurüngey. Tami küdaw lafken langümi.',es:'El mar está triste: los peces murieron, el agua se volvió negra. Tu trabajo mató el mar.',ok:1},
      {m:'Küdaw ayüken.',es:'Me gusta el trabajo.',re:'Feley! Wüle küdawaymi iñche mew! Jajaja!',reEs:'¡Claro! ¡Mañana trabajas para mí! ¡Jajaja!'},
      {m:'Salmon ayüfiñ.',es:'Me gusta el salmón.',re:'Iñche ka! Welu iñche ñi salmon ngey.',reEs:'¡A mí también! Pero el salmón es mío.'}]},
    {m:'Ley kelluenew! Kom papel nien! Mari abogado nien! Kiñe helicóptero ka nien!',es:'¡La ley me ayuda! ¡Tengo todos los papeles! ¡Tengo diez abogados! ¡Y un helicóptero!',o:[
      {m:'Ad mapu doy fütra ley ngey. Taiñ pu kuyfikeche tüfa mapu nieyngün. Tami papel chem pilay.',es:'El ad mapu es una ley más grande. Nuestros antepasados tenían esta tierra. Tus papeles no dicen nada.',ok:1},
      {m:'Ley kimlan.',es:'No conozco la ley.',re:'Fey mew dungulaymi! Jajaja!',reEs:'¡Entonces no hables! ¡Jajaja!'},
      {m:'Helicóptero ayüfiñ.',es:'Me gusta el helicóptero.',re:'Iñche ka! Welu eymi pürapelayaymi. Jajaja!',reEs:'¡A mí también! Pero tú no te vas a subir. ¡Jajaja!'}]}],
  ruperto2:[
    {m:'Fotra ta kom püle müleay! Fotra mew kom ngülliw ngey!',es:'¡El fango estará en todas partes! ¡El fango es puro dinero!',o:[
      {m:'Liftuafiyiñ tami fotra: lafken ka kümeleay.',es:'Vamos a limpiar tu fango: el mar volverá a estar bien.',ok:1},
      {m:'Fotra ayülan.',es:'No me gusta el fango.',re:'Jajaja! Ayülaymi, welu müleay.',reEs:'¡Jajaja! No te gusta, pero estará.'},
      {m:'Lefaiñ.',es:'Vamos a huir.',re:'Feley, lefnge! Jajaja!',reEs:'¡Eso, huye! ¡Jajaja!'}]}]};
