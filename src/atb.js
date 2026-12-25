/* ============================================================
   TRIAL · BATTLES IN TIME (Dec 2026, Brandon: "overhaul the battle system modeled after Chrono Trigger")
   MAESTRO copy only (build.py --master).  The battle screen stays; what changes:
   - gauges: every member and every enemy has one that fills by speed; whoever is full may act (no rounds)
   - joint words: two or three members who are ready at the same time speak together (-yu for two, -iñ for three)
   - places: enemies move about the field, and each word reaches one enemy, a circle or a line
   - routine lines are short banners over the action; only the weupin, the endings and the menus stop everything
   "Espera" (default): time stops while a menu is open.  "Activo": it does not, except in the weupin.
   It runs the same abilities, objects, animals and enemy behaviour as src/battle.js: say() is played as banners
   while B.atb is on, and nextActor/newRound/battleMenu are replaced.  Joint words are drafts for review.
   ============================================================ */
let ATB_ALL=false,ATB_ACTIVE=false,TRIAL=null;
const atbWant=o=>o&&o.tower?false:TRIAL?TRIAL.sys==='new':ATB_ALL;
const SPD={kallfuray:7,nawel:5,rayen:6,llankapan:5,nanku:6,wenuray:6,lienkura:7,liwen:8,ayelen:9,kuyen:7};
const ESPD={fnewen:4.6,kuyulm:4.4,chadikoy:4.8,tromu:6,varela:5.8,lamilla:4.4,newen:4.6,dewu:5.6,motosierra:3.8,diwmen:6,pichepanilwe:3.2,chonchon:5.6,anchumallen:5.4,fitrunulmen:4.6,trufkenche:3,pidwin:4.2,barrilfotra:3.2,plastikoche:3.4,kuruf:6,fbarril:4,koynawe:3.8,papelife:4.8,buldoser:4.6,perfecto:5.6,podador:5.6,cardenillo:5.6,relave:4.4,mercurio:5.8,azogue:4.5,capitan:5.5,plastiko5:6,bolsa:6,sequia:5.5,tubo:4,baron:5.5,guardia:4,guardia2:4,dron:6,fotra:3,pichifotra:5,kamion:2.6,operario:4,trufken:3.4,pichitrufken:5,kosechadora:2.6,ruperto:6,taladra:6,plastiko:6,trufkenfucha:5,katrun:4.5,trayenko:5.5,mollfun:5.5,palta:6,papel:6.5,duo_tall:5.2,duo_short:5.2};
const GRATE=.07,ACTRATE=.35;          // gauge per tick and speed point; how fast time runs while someone is acting
const FOEATK=1.9,FOEHP=1.6;
const AREA={liftu:'one',winotu:'one',nukuf:'line',monge:'circle',kim:'line',allkutu:'circle',trawu:'circle',choyu:'circle',urkutu:'line',ayuw:'circle'};
const RAD=40,LINEW=13,AREAES={one:'a uno',circle:'en círculo',line:'en línea',all:'a todos'};
/* joint words */
const JOINT=[
 {id:'dungu',ids:['kallfuray','nawel'],m:'Dunguayu!',es:'¡Hablemos los dos!',cost:2,area:'circle',mult:1.5,k:'fuerte, en círculo, y los atrasa'},
 {id:'mutrum',ids:['kallfuray','liwen'],m:'Mütrümayu!',es:'¡Llamemos los dos!',cost:2,area:'all',mult:.6,k:'junta a los enemigos en un solo lugar'},
 {id:'nutram',ids:['kallfuray','lienkura'],m:'Nütramkayayu!',es:'¡Conversemos los dos!',cost:2,area:'all',mult:.6,k:'a todos: quedan débiles y las personas se quedan escuchando'},
 {id:'liftua',ids:['nawel','lienkura'],m:'Liftuafiyu!',es:'¡Lo limpiaremos los dos!',cost:2,area:'line',mult:1.7,k:'muy fuerte, en línea'},
 {id:'kellu',ids:['nawel','liwen'],m:'Kelluayu!',es:'¡Ayudemos los dos!',cost:2,area:'self',mult:0,k:'+18 a todos y protección'},
 {id:'ulkantu',ids:['lienkura','liwen'],m:'Ülkantuayu!',es:'¡Cantemos los dos!',cost:2,area:'all',mult:.9,k:'a todos los enemigos, y +8 a los nuestros'}];
const TRIO={id:'trawu3',m:'Trawüaiñ!',es:'¡Juntémonos!',cost:4,area:'all',mult:1.15,k:'tres voces: muy fuerte, a todos'};

/* ---------- banners ---------- */
const BNR=document.createElement('div');BNR.style.cssText='position:absolute;left:50%;top:2%;transform:translateX(-50%);max-width:86%;display:none;z-index:6;pointer-events:none;text-align:center;padding:.25em .9em;border:2px solid #c8d0f0;border-radius:4px;background:rgba(16,20,64,.86);color:#fff;font-weight:bold;line-height:1.25';
($('dlg').parentNode).appendChild(BNR);
const isNum=l=>!l.es&&/ −\d+/.test(l.m||'')&&!/\(−/.test(l.m);
function bannerShow(l){if(isNum(l))return;BNR.innerHTML='';const a=document.createElement('div');a.textContent=(l.who?l.who+': ':'')+l.m;BNR.appendChild(a);
  const g=G(l);if(g){const d=document.createElement('div');d.textContent=g;d.style.cssText='font-weight:normal;font-style:italic;font-size:.82em;color:#c8e0ff';BNR.appendChild(d)}BNR.style.display='block'}
const lineTime=l=>isNum(l)?16:Math.min(150,46+(l.m||'').length*.7+(G(l)?G(l).length*.5:0));
{const old=say;say=function(lines,cb){
  if(!B||!B.atb||B.modal)return old(lines,cb);
  if(!B.jobs)atbInit();
  if(B.actor&&!B.queue.length)atbSpend([B.actor]);
  B.jobs.push({lines:lines.filter(Boolean),cb,i:-1,t:0})}}
function closeMenu(){BNR.style.display='none';if(active&&active.kind==='menu'){menu.style.display='none';active=null}if(B){B.cursor=null;B.mark=null;B.shape=null}}
function atbModal(){if(!B||!B.atb)return;closeMenu();B.modal=1;B.jobs=[];BNR.style.display='none'}
function atbSpend(ids){for(const id of ids){B.g[id]=0;delete B.rdy[id];delete B.defer[id]}B.defer={}}

/* in these battles the menu stays small, so the field can be read while choosing: one line per option (the word and a short
   gloss), and the full explanation of the option selected goes in the banner */
{const st=document.createElement('style');st.textContent=`body.atb #menu{max-height:46%}body.atb #menu .p .g{display:none}body.atb #menu .p{font-size:.9em;margin:0}
body.atb #menu .opt{display:flex;gap:.4em;align-items:baseline;white-space:nowrap;overflow:hidden;padding:.06em .3em;font-size:.86em;min-width:0}
body.atb #menu .og{overflow:hidden;text-overflow:ellipsis;font-size:.82em}body.atb #menu .om{flex:none}
body.atb.box #menu{padding:.5em .5em}body.atb #menu.box{padding:.55em .5em .4em;min-height:0}`;document.head.appendChild(st)}
const optHelp=(i,o)=>{if(o&&o.h&&glossOn())bannerShow({m:o.m,es:o.h});else BNR.style.display='none'};
/* ---------- time ---------- */
function atbInit(){document.body.classList.add('atb');B.g={};B.rdy={};B.defer={};B.jobs=[];B.n=0;B.actor=null;S.party.forEach((id,i)=>B.g[id]=35+((SPD[id]||6)*4+i*7)%40)}
function atbPlace(e,k,n){const T=ET[e.t],big=T.boss||T.bs>=70;
  if(big){e.ax=T.boss?116:88;e.ay=148;e.still=1}
  else if(B.en.some(x=>ET[x.t].boss)){e.ax=[26,52,34,60][k%4];e.ay=[150,140,130,152][k%4]}   // beside a boss, never hidden behind it
  else{const sl=[[46,126],[104,134],[62,150],[134,150],[24,140]][k%5];e.ax=sl[0]+(e.still?0:rnd(9)-4);e.ay=sl[1]}
  /* enemies act one at a time and less often than the old rounds: they carry more and hit harder to match */
  e.T=Object.assign({},e.T||T,{atk:Math.round((e.T||T).atk*FOEATK)});const f=T.boss?1.15:FOEHP;e.max=Math.round(e.max*f);e.hp=Math.round(e.hp*f);
  e.tx=e.ax;e.ty=e.ay;e.g=rnd(35);e.turns=0;e.mvT=60+rnd(120)}
function atbTick(){
  if(!B.jobs)atbInit();
  B.en.forEach((e,i)=>{if(e.ax===undefined)atbPlace(e,i,B.en.length)});
  if(B.modal)return;
  /* the action being shown */
  const J=B.jobs[0];
  if(J){J.t--;
    if(J.t<=0){J.i++;
      if(J.i<J.lines.length){const l=J.lines[J.i];J.t=lineTime(l);bannerShow(l);if(l.fx)l.fx()}
      else if((B.pet||B.ofx||(B.duo&&!B.duo.end))&&(J.w=(J.w||0)+1)<260){J.i--;J.t=1}
      else{BNR.style.display='none';B.jobs.shift();if(J.cb)J.cb();if(!B||!B.atb||B.modal)return}}}
  const pick=active&&active.kind==='menu';
  if(pick&&B.actor&&S.pm[B.actor].hp<=0)closeMenu();
  const run=(pick&&!ATB_ACTIVE)?0:B.jobs.length?ACTRATE:1;
  if(run){B.n+=run;
    for(const id of S.party){if(S.pm[id].hp<=0){B.g[id]=0;delete B.rdy[id];continue}
      if(B.g[id]<100){B.g[id]=Math.min(100,B.g[id]+(SPD[id]||6)*GRATE*run);if(B.g[id]>=100){B.rdy[id]=B.n;B.defer={};sfx('move')}}}
    for(const e of B.en){if(e.dead||e.hp<=0)continue;
      if(e.g<100){e.g=Math.min(100,e.g+(ESPD[e.t]||4)*GRATE*run);if(e.g>=100)e.rdy=B.n}
      if(!e.still){if((e.mvT-=run)<=0){e.mvT=150+rnd(170);e.tx=B.en.some(x=>ET[x.t].boss)?22+rnd(40):26+rnd(122);e.ty=122+rnd(30)}
        const dx=e.tx-e.ax,dy=e.ty-e.ay,d=Math.hypot(dx,dy),v=(e.pull>0?2.4:.22)*run;if(e.pull>0)e.pull--;if(d>.5&&e.stun<=0&&e.sl<=0){e.ax+=dx/d*Math.min(v,d);e.ay+=dy/d*Math.min(v,d)}}}
    B.eff=(B.eff||0)+run;if(B.eff>=330){B.eff=0;if(B.buff>0)B.buff--;if(B.weave>0)B.weave--;B.guard=null}}
  if(B.jobs.length)return;
  const menuOpen=active&&active.kind==='menu';if(active&&!menuOpen)return;
  const en=B.en.filter(e=>!e.dead&&e.hp>0&&e.g>=100).sort((a,b)=>a.rdy-b.rdy)[0];
  const me=S.party.filter(id=>S.pm[id].hp>0&&B.g[id]>=100&&!B.defer[id]).sort((a,b)=>B.rdy[a]-B.rdy[b])[0];
  if(en&&(!me||menuOpen||en.rdy<=B.rdy[me]))return atbEnemy(en);
  if(me&&!menuOpen)atbMenu(me)}
function atbEnemy(e){e.g=0;const t=B.turn;B.turn=e.turns++;B.only=e;const a=B.actor;B.actor=null;try{enemyPhase()}finally{B.only=null;B.turn=t;B.actor=a}}

/* ---------- the menu ---------- */
const readyIDs=()=>S.party.filter(id=>S.pm[id].hp>0&&B.g[id]>=100);
function jointsFor(id){const r=readyIDs(),o=JOINT.filter(j=>j.ids.includes(id)&&j.ids.every(x=>r.includes(x)));
  if(r.length>=3)o.push(Object.assign({},TRIO,{ids:[id].concat(r.filter(x=>x!==id)).slice(0,3)}));return o}
function atbMenu(id){
  B.actor=id;B.pcur=id;B.queue=[id];B.cursor=null;B.mark=null;B.shape=null;
  const me=MEMBERS[id],ab=ABIL[me.abil],boss=aliveE().find(e=>ET[e.t].boss),opts=[],js=jointsFor(id),sp=S.sp||0;
  for(const j of js)opts.push({m:'★ '+j.m+' · '+j.cost+'✦',g:gl(j.ids.length>2?'los tres':'con '+mName(j.ids.find(x=>x!==id))),h:j.ids.map(mName).join(' + ')+': '+j.k,v:'j:'+js.indexOf(j),dis:sp<j.cost});
  for(const w of memberWords(id))opts.push({m:WORDS[w].m,g:gl(WORDS[w].es.split(':')[0]),h:WORDS[w].es.split(':')[0]+', '+AREAES[AREA[w]||'one']+(WORDS[w].kind?' · doble contra '+WORDGL[WORDS[w].kind]:' · a cualquiera'),v:'w:'+w});
  if(boss)opts.push({m:'Weupin',g:gl('rebatir'),h:'Rebatir a '+boss.label+' y quitarle sus papeles',v:'u'});
  opts.push({m:ab.m+' · '+ab.cost+'✦',h:ab.es,v:'a',dis:sp<ab.cost});
  opts.push({m:'Chemkün',g:gl('usar algo'),h:'Comida, remedios, objetos y animales',v:'c'});
  if(S.party.some(x=>x!==id&&S.pm[x].hp>0&&B.g[x]<100))opts.push({m:'Üngümün',g:gl('esperar'),h:'Esperar a un compañero, para hablar juntos',v:'z'});
  opts.push({m:'Lefmawün',g:gl('huir'),v:'r'});opts.push({m:'?',g:gl('ayuda'),v:'h'});
  choose({m:me.name+' ñi antü · ✦ '+sp+'/'+SPMAX},opts,v=>{BNR.style.display='none';
    if(!v)return;
    if(v[0]==='j'&&v[1]===':')return atbJoint(js[+v.slice(2)]);
    if(v.startsWith('w:'))return pickTarget([id],v.slice(2));
    if(v==='u'){B.modal=1;return weupin(boss)}
    if(v==='a')return doAbil(id);if(v==='c')return pickItem();
    if(v==='z'){B.defer[id]=1;B.actor=null;B.pcur=null;return}
    if(v==='h'){B.modal=1;return battleHelp()}
    if(v==='r'){if(B.o.boss||B.o.mini||B.o.sboss){sfx('bad');return say([L('','Lefkelayiñ! Tüfa fütra dungu.','¡No huimos! Esto es importante.')],battleMenu)}
      if(Math.random()<.65)return say([L('','Lefiyiñ!','Huimos corriendo.')],()=>endBattle('flee'));
      sfx('bad');B.queue.shift();return say([L('','Pepi leflayiñ!','¡No pudimos huir!')],nextActor)}},false,false,optHelp)}
{const old=battleMenu;battleMenu=function(){if(!B.atb)return old();B.modal=0;
  const id=B.actor;if(id&&S.pm[id].hp>0&&B.g[id]>=100)atbMenu(id)}}
{const old=nextActor;nextActor=function(){if(!B.atb)return old();B.modal=0;
  if(!B.en.some(e=>!e.dead))return victory();
  if(B.actor&&!B.queue.length)atbSpend([B.actor]);B.actor=null;B.pcur=null;B.cursor=null}}
{const old=newRound;newRound=function(){if(!B.atb)return old()}}
{const old=battleHelp;battleHelp=function(){if(!B.atb)return old();
  say([L('','Kewalayiñ. Newen dungu mew liftukeiñ.','Nadie pelea con las manos: con las palabras de poder limpiamos.'),
    L('','(prueba)','Cuando la barra blanca de alguien se llena, puede hablar. Los enemigos también tienen la suya.'),
    L('','(prueba)','Cada palabra llega a uno, a un círculo o a una línea. Los enemigos se mueven: elige el momento en que están juntos.'),
    L('','(prueba)','★ Si dos o tres están listos a la vez, pueden hablar juntos. Con «Üngümün» uno espera hasta que otro esté listo.')],battleMenu)}}
{const old=bossStage;bossStage=function(cb){if(B.atb&&(B.en.some(e=>ET[e.t].boss&&e.dead&&!e.taken)||!B.en.some(e=>!e.dead)))atbModal();return old(cb)}}
{const old=victory;victory=function(){atbModal();return old()}}

/* ---------- where a word reaches ---------- */
function reach(shape,t,ids){const al=aliveE();if(shape==='all')return al;if(shape==='one')return[t];
  if(shape==='circle')return al.filter(e=>Math.hypot(e.ax-t.ax,(e.ay-t.ay)*1.6)<=RAD);
  const p=ppos(ids[0]),dx=t.ax-p.x,dy=t.ay-p.y,L2=Math.hypot(dx,dy)||1;
  return al.filter(e=>e===t||Math.abs((e.ax-p.x)*dy-(e.ay-p.y)*dx)/L2<=LINEW)}
function pickArea(ids,shape,title,go){
  const al=aliveE(),show=e=>{B.mark=reach(shape,e,ids);B.shape={k:shape,e,p:ppos(ids[0])}},done=e=>{const r=reach(shape,e,ids);B.mark=null;B.shape=null;B.cursor=null;go(r,e)};
  if(al.length===1)return done(al[0]);
  choose({m:title+': iney mew?',es:'¿A quién? ('+AREAES[shape]+')'},al.map(e=>({m:e.label,g:gl(shape==='one'?'':'alcanza a '+reach(shape,e,ids).length),v:B.en.indexOf(e)})),
    v=>{if(v===null){B.mark=null;B.shape=null;return battleMenu()}let e=B.en[v];if(e.dead||e.hp<=0)e=aliveE()[0];if(e)done(e);else battleMenu()},true,false,(i,o)=>show(B.en[o.v]))}
{const old=pickTarget;pickTarget=function(ids,w){if(!B.atb)return old(ids,w);
  pickArea(ids,AREA[w]||'one',WORDS[w].m,r=>{B.spread=.8;try{doWord(ids,w,{en:r.map(e=>B.en.indexOf(e))})}finally{B.spread=0}})}}

/* ---------- joint words ---------- */
function atbJoint(j){if(j.area==='circle'||j.area==='line')return pickArea(j.ids,j.area,j.m.replace('!',''),r=>doJoint(j,r));doJoint(j,j.area==='all'?aliveE():[])}
function doJoint(j,tg){
  S.sp-=j.cost;B.queue=[];const fx=[],heal=n=>{for(const x of S.party){const m=S.pm[x];if(m.hp>0)m.hp=Math.min(maxHP(x),m.hp+n)}};
  const P0=power(j.ids)*j.mult*(tg.length>1?.8:1);
  const head=L(j.ids.map(mName).join(j.ids.length===2?' engu ':', '),j.m,j.es);
  head.fx=()=>{sfx(j.id==='ulkantu'?'pifi':j.id==='mutrum'?'trut':'cast');B.flash=10;B.shake=4;for(const id of j.ids)if(S.pm[id])S.pm[id].lunge=18};
  if(j.id==='mutrum'){const al=tg.filter(e=>!e.still),cx=tg.some(e=>ET[e.t].boss)?42:80,cy=138;al.forEach((e,i)=>{const a=i*6.28/Math.max(1,al.length);e.tx=cx+Math.cos(a)*15;e.ty=cy+Math.sin(a)*7;e.pull=60;e.mvT=420})}
  for(const e of tg){const d=cleanse(e,Math.round(P0+rnd(3)),fx);fx.push(L('',e.label+' −'+d,''));
    if(j.id==='dungu')e.g=Math.max(0,e.g-50);
    if(j.id==='nutram'){e.weak=Math.max(e.weak,2);if(ET[e.t].human&&!ET[e.t].boss&&!ET[e.t].sboss)e.stun=Math.max(e.stun,1)}}
  if(j.id==='ulkantu')heal(8);
  if(j.id==='kellu'){heal(18);B.weave=Math.max(B.weave||0,2)}
  if(fx.length){const f=fx[fx.length-1];f.fx=()=>{for(const e of tg){const p=epos(e);spark(p.x,p.y,'#ffe080',14);if(e.pend){e.hit=12;pop(p.x,p.y-10,'-'+e.pend,'#ffe080');e.pend=0}}sfx('heal')}}
  else head.fx=()=>{sfx('heal');spark(205,110,'#a0ffa0',22);for(const id of j.ids)S.pm[id].lunge=18};
  atbSpend(j.ids);B.actor=null;B.pcur=null;
  const gone=tg.filter(e=>e.hp<=0&&!ET[e.t].boss).map(goneLine);
  say([head].concat(fx,gone),()=>{for(const e of tg)if(e.hp<=0&&!e.dead){e.dead=true;e.fadeT=20}bossStage(nextActor)})}

/* ---------- drawing ---------- */
function atbUnder(c){const s=B.shape;if(!s||s.e.ax===undefined)return;const a=.22+.1*Math.sin(frame/7);
  if(s.k==='circle')ell(c,s.e.ax,s.e.ay,RAD,RAD/1.6,'rgba(255,240,120,'+a+')');
  if(s.k==='line'){const dx=s.e.ax-s.p.x,dy=s.e.ay-s.p.y,d=Math.hypot(dx,dy)||1;c.save();c.strokeStyle='rgba(255,240,120,'+a+')';c.lineWidth=LINEW*1.4;c.beginPath();c.moveTo(s.p.x-16,s.p.y);c.lineTo(s.p.x+dx/d*230,s.p.y+dy/d*230);c.stroke();c.restore()}}
function atbBar(c,e,cx,y,sz){if(e.g===undefined||e.hp<=0)return;const bw=Math.max(28,Math.min(60,sz*.7)),bx=Math.round(cx-bw/2),by=Math.max(13,y-7)+3;R(c,bx-1,by,bw+2,2,'#181018');R(c,bx,by,Math.round(bw*e.g/100),1,e.g>=100?'#ffe060':'#b8c8ff')}
function atbGauge(c,id,y){if(!B.g)return;const g=B.g[id]||0;R(c,226,y-1,22,3,'#181018');R(c,227,y,Math.round(20*g/100),1,g>=100?(frame%20<12?'#ffffff':'#ffe060'):'#8aa0ff')}

/* ---------- the trial fights: started from the title of the MAESTRO copy; they never touch the saved game ---------- */
{const old=persist;persist=function(){if(!TRIAL)old()}}
const TSB=['katrun','trayenko','mollfun','palta','papel','fnewen','kuyulm','chadikoy'];
const TDUO={m:'El dúo de la plata',en:['duo_tall','duo_short'],o:{lv:[5,4],sboss:1}};
const TFIGHT={normal:{m:'Pelea normal',es:'guardia, kurü fotra, pichi fotra y dron',en:['guardia','fotra','dron','pichifotra'],o:{lv:[5,3]}},
  boss:{m:'Jefe: Don Ruperto Lodo',es:'con un guardia y weupin',en:['ruperto','guardia'],o:{lv:[5,3],boss:1}}};
for(const k of TSB)TFIGHT[k]={m:ET[k].name,en:[k],o:{lv:[5,4],sboss:1}};
TFIGHT.duo=TDUO;
function trialBosses(){choose({m:'Jefes secretos'},[{m:'El dúo de la plata · NUEVO',v:'duo:new'},{m:'El dúo · actual',v:'duo:old'}].concat(TSB.map(k=>({m:ET[k].name+' · NUEVO',v:k+':new'})).flatMap((o,i)=>[o,{m:ET[TSB[i]].name+' · actual',v:TSB[i]+':old'}])).concat([{m:'◀',v:'x'}]),v=>{if(!v||v==='x')return trialMenu();const [f,sys]=v.split(':');trialStart(f,sys)},true)}
function trialMenu(){
  mode='title';$('title').style.display='none';
  choose({m:'Prueba de batalla',es:''},[
    {m:'Pelea normal · sistema NUEVO',g:TFIGHT.normal.es,v:'normal:new'},{m:'Jefe · sistema NUEVO',g:'Don Ruperto y un guardia, con weupin',v:'boss:new'},
    {m:'Pelea normal · sistema actual',g:'la misma pelea, para comparar',v:'normal:old'},{m:'Jefe · sistema actual',g:'el mismo jefe, para comparar',v:'boss:old'},
    {m:'Jefes secretos',g:'los cinco y el dúo de la plata, en los dos sistemas',v:'sb'},
    {m:'Tiempo: '+(ATB_ACTIVE?'activo':'espera'),g:ATB_ACTIVE?'el tiempo sigue mientras eliges':'el tiempo se detiene mientras eliges',v:'time'},
    {m:'Traducción: '+(LANG==='es'?'sí':'no'),v:'gl'},{m:'◀ Volver al título',v:'x'}],v=>{
    if(v==='sb')return trialBosses();
    if(v==='time'){ATB_ACTIVE=!ATB_ACTIVE;return trialMenu()}
    if(v==='gl'){LANG=LANG==='es'?'none':'es';return trialMenu()}
    if(!v||v==='x'){TRIAL=null;S=null;M=null;mode='title';$('title').style.display='';AU.name=null;playSong('intro');return}
    const [f,sys]=v.split(':');trialStart(f,sys)},true)}
function trialStart(f,sys){auInit();TRIAL={f,sys};
  S=mBuild({lvl:5,at:['rupu',10,7],set:['chuchu','trawun','trari','trutruka']});S.gloss=LANG;
  S.party=['kallfuray','nawel','lienkura','liwen'];S.roster=S.party.slice();for(const id of S.party)S.pm[id]={id,hp:1,st:{}};
  if(!S.pets.includes('chine'))S.pets.push('chine');healAll();S.sp=3;mode='map';loadMap(f==='boss'?'salmonera':'rupu',f==='boss'?21:10,f==='boss'?5:7,true);active=null;
  startBattle(TFIGHT[f].en,Object.assign({},TFIGHT[f].o))}
{const old=endBattle;endBattle=function(how){BNR.style.display='none';document.body.classList.remove('atb');if(!TRIAL)return old(how);document.body.classList.remove('inb');B=null;trialMenu()}}
{const old=defeat;defeat=function(){atbModal();if(!TRIAL)return old();playSong('intro');say([L('','Wewngeiñ...','Nos vencieron...')],()=>endBattle('lose'))}}
{const row=document.createElement('div');row.className='row';const b=document.createElement('button');b.id='bTrial';b.textContent='Maestro · Probar la batalla nueva';row.appendChild(b);$('bMaster').parentNode.after(row);b.onclick=()=>{auInit();trialMenu()}}
