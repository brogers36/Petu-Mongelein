/* ============================================================
   MASTER COPY (testing build only; never in the player build)
   Start at any region with the earlier ones already done,
   jump to any map, heal, skip battles.
   ============================================================ */
const MCHK=[
  {m:'Lafkenche · inicio',es:'En la ruka, sin la escena inicial',lvl:1,at:['ruka',6,6],set:[]},
  {m:'Lafkenche · trawün',es:'Con la chuchu ya escuchada, antes del lonko',lvl:1,at:['lof',17,8],set:['chuchu']},
  {m:'Lafkenche · camino',es:'Kallfüray y Nawel en el camino de la costa',lvl:2,at:['rupu',1,7],set:['chuchu','trawun']},
  {m:'Lafkenche · Rayen',es:'Frente a los guardias que tienen a Rayen',lvl:3,at:['rupu',24,7],set:['chuchu','trawun']},
  {m:'Lafkenche · orilla',es:'Los tres en la orilla de las jaulas',lvl:4,at:['lafken',1,9],set:['chuchu','trawun','rayen','kamion1']},
  {m:'Lafkenche · jefe',es:'Frente a Don Ruperto Lodo (weupin, dos formas)',lvl:5,at:['salmonera',21,5],set:['chuchu','trawun','rayen','kamion1','trari','trutruka']},
  {m:'Lafkenche · completa',es:'El mar recuperado',lvl:6,at:['lafken',16,10],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1']}];
const MSET={
  chuchu:s=>{s.flags.chuchu1=1;s.obj.push('pifillka');s.pets.push('pudu')},
  trawun:s=>{s.flags.trawun=1;s.party.push('nawel');s.pm.nawel={id:'nawel',hp:1,st:{}};s.obj.push('foye')},
  rayen:s=>{s.flags.rayen=1;s.party.push('rayen');s.pm.rayen={id:'rayen',hp:1,st:{}};s.pets.push('chine')},
  kamion1:s=>{s.flags.kamion1=1},
  trari:s=>{s.flags.trari=1;s.obj.push('lazu')},
  trutruka:s=>{s.obj.push('trutruka')},
  free1:s=>{s.flags.free1=1}};
function mBuild(c){
  const s=newState();
  for(const k of c.set)MSET[k](s);
  s.obj=[...new Set(s.obj)];s.pets=[...new Set(s.pets)];
  s.lvl=c.lvl;s.items.kofke+=c.lvl;s.items.lawen+=1;
  s.gold=60*c.lvl;s.save={map:c.at[0],x:c.at[1],y:c.at[2]};
  return s}
function mStart(c){auInit();S=mBuild(c);S.gloss=LANG;healAll();S.sp=SPMAX;$('title').style.display='none';mode='map';AU.name=null;loadMap(c.at[0],c.at[1],c.at[2]);persist()}
function mCheckpoints(back){
  choose({m:'Maestro',es:'¿Desde dónde empiezas?'},MCHK.map((c,i)=>({m:c.m,g:c.es,v:i})).concat([{m:'◀',v:'x'}]),v=>{
    if(v===null||v==='x')return back&&back();
    mStart(MCHK[v])},true);
}
let MNOENC=false;
const _mEngage=engage;
engage=function(e){if(MNOENC&&!e.boss&&!e.mini)return;_mEngage(e)};
function mMenu(){
  const en=false;
  if(mode==='battle'){
    return choose({m:'Maestro'},[{m:en?'Win this battle':'Ganar esta pelea',v:'win'},{m:en?'Back':'Volver',v:'x'}],v=>{
      if(v==='win'&&B){B.en.forEach(e=>{e.hp=0;if(!ET[e.t].boss){e.dead=true;e.fadeT=20}});const r1=B.en.find(e=>e.t==='ruperto'&&!e.dead);if(r1){r1.dead=true;r1.fadeT=20}bossStage(()=>{B.en.forEach(e=>{e.hp=0;e.dead=true;e.fadeT=20});bossStage(victory)})}else battleMenu()},true);
  }
  if(mode!=='map')return;
  choose({m:'Maestro'},[
    {m:en?'Start from a region':'Empezar desde una región',v:'chk'},
    {m:en?'Go to a map':'Ir a un mapa',v:'map'},
    {m:en?'Heal fully':'Sanar todo',v:'heal'},
    {m:'+100 ngülliw',v:'gold'},
    {m:(en?'Battles: ':'Peleas: ')+(MNOENC?(en?'off':'no'):(en?'on':'sí')),g:en?'Off: only minibosses and bosses fight':'No: solo pelean minijefes y jefes',v:'enc'},
    {m:en?'Close':'Cerrar',v:'x'}],v=>{
    if(v==='chk')return mCheckpoints(mMenu);
    if(v==='map')return choose({m:'¿A qué mapa?'},Object.keys(MAPS).map(k=>({m:MAPS[k].name,g:k,v:k})).concat([{m:en?'Back':'Volver',v:'x'}]),k=>{
      if(!k||k==='x')return mMenu();const m=MAPS[k];sfx('cast');loadMap(k,Math.floor(m.w/2),Math.floor(m.h/2))},true);
    if(v==='heal'){healAll();S.sp=SPMAX;sfx('heal');persist();return mMenu()}
    if(v==='gold'){S.gold+=100;sfx('pick');persist();return mMenu()}
    if(v==='enc'){MNOENC=!MNOENC;return mMenu()}
  },true);
}
(function(){
  menu.style.zIndex='20';
  const row=document.createElement('div');row.className='row';
  const b=document.createElement('button');b.id='bMaster';b.textContent='Maestro · Elegir región';row.appendChild(b);
  $('bNew').parentNode.after(row);
  b.onclick=()=>{auInit();mCheckpoints()};
  const pb=document.createElement('button');pb.className='sm';pb.id='pX';pb.textContent='MAE';$('ab').prepend(pb);
  const open=()=>{if(!S||!M)return;if(mode==='battle'&&active&&active.kind==='menu'){menu.style.display='none';active=null;return mMenu()}if(!active)mMenu()};
  pb.onclick=open;
  addEventListener('keydown',e=>{if(e.key==='g'||e.key==='G'){e.preventDefault();open()}});
  const tag=document.createElement('div');tag.textContent='MAESTRO';tag.style.cssText='position:fixed;top:4px;left:6px;font:bold 11px monospace;color:#ffd060;background:#000a;padding:2px 6px;border-radius:3px;z-index:99;pointer-events:none';document.body.appendChild(tag);
})();
