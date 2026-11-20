/* ============================================================
   STATE · Petu Mongeleiñ
   A party of up to four active members (more join over the game).
   ============================================================ */
const HPQ=4,SPMAX=6,PARTYMAX=4;

/* ---------- party roster: territory + role ----------
   join: the chapter in which the member joins (later chapters are not built yet). */
const MEMBERS={
  kallfuray:{name:'Kallfüray',look:'kallfuray',fem:1,terr:'lafkenche',role:'werken',hp:30,atk:5,def:1,abil:'werkun',
    es:'Lafkenche · werken (vocera de su lof)'},
  nawel:{name:'Nawel',look:'nawel',terr:'wenteche',role:'weychafe',hp:40,atk:7,def:2,abil:'inaltu',
    es:'Wenteche · weychafe (defensor de la tierra)'},
  rayen:{name:'Rayen',look:'rayen',fem:1,terr:'pewenche',role:'lawentuchefe',hp:26,atk:4,def:1,abil:'lawentun',
    es:'Pewenche · lawentuchefe (conoce y da el lawen)'},
  llankapan:{name:'Llankapan',look:'llankapan',terr:'nagche',role:'kimeltuchefe',hp:30,atk:5,def:1,abil:'kimeltun',
    es:'Nagche · kimeltuchefe (profesor)'},
  nanku:{name:'Ñanku',look:'nanku',terr:'williche',role:'ngütramkafe',hp:28,atk:5,def:1,abil:'epewtun',
    es:'Williche · ngütramkafe (cuenta las historias, en la radio comunitaria)'},
  wenuray:{name:'Wenuray',look:'wenuray',fem:1,terr:'puelche',role:'ngürekafe',hp:32,atk:5,def:2,abil:'ngürekan',
    es:'Puelche (Neuquén) · ngürekafe (tejedora)'}};
const TERR={lafkenche:'Lafkenche',nagche:'Nagche',wenteche:'Wenteche',pewenche:'Pewenche',williche:'Williche',puelche:'Puelche'};

function mStats(id){const b=MEMBERS[id],l=S.lvl-1;return{max:b.hp+l*5+(S.gear.makun?4:0),atk:b.atk+l+(S.gear.futrawino?2:0),def:b.def+Math.floor(l/2)+(S.gear.makun?1:0)}}
const pm=id=>S.pm[id];
const party=()=>S.party.map(id=>S.pm[id]);
const alivePM=()=>party().filter(m=>m.hp>0);
function maxHP(id){return mStats(id||S.party[0]).max}
function atk(id){return Math.max(1,mStats(id||S.party[0]).atk)}
function def(id){return mStats(id||S.party[0]).def}
function xpNeed(){return 12+S.lvl*12}
function healAll(){for(const id of S.party){S.pm[id].hp=maxHP(id);S.pm[id].st={}}}
function joinParty(id){if(S.party.includes(id))return;S.party.push(id);S.pm[id]={id,hp:maxHP(id),st:{}}}
function newState(){return{gloss:LANG,map:'ruka',x:6,y:7,lvl:1,xp:0,gold:20,
  party:['kallfuray'],pm:{kallfuray:{id:'kallfuray',hp:30,st:{}}},
  items:{kulon:2,diwen:1,ngulliw:0,kofke:0,lawen:0},gear:{},roots:['kewa','kellu'],obj:[],pets:[],flags:{},sp:0,keys:0,
  pw:{speed:0,pewen:0,gold:0},save:{map:'ruka',x:6,y:7}}}
function persist(){try{if(M){S.map=CUR;S.x=P.x;S.y=P.y}localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){}}
function loadSave(){try{const t=localStorage.getItem(SAVE_KEY);return t?JSON.parse(t):null}catch(e){return null}}
const heroLook=()=>MEMBERS[S.party[0]].look;
const lead=()=>MEMBERS[S.party[0]].name;

/* ---------- verbs: every command is a full transitive clause ----------
   root + (future -a- / -ya- after a) + 3rd-person object -fi- + subject person/number.
   The subject is the party members who act together (trawün): 1 → -ñ, 2 → -yu, 3+ → -yiñ. */
const ROOTS={
  kewa:{m:'kewa-',es:'pelear, golpear',ally:0},
  kellu:{m:'kellu-',es:'ayudar (a un compañero)',ally:1},
  liftu:{m:'liftu-',es:'limpiar',ally:0},
  trari:{m:'trari-',es:'amarrar',ally:0},
  nentu:{m:'nentu-',es:'sacar, echar fuera',ally:0}};
const SUBJ=['ñ','yu','yiñ'],SUBJG=['yo','nosotros dos','nosotros (tres o más)'];
const nIdx=n=>n<=1?0:n===2?1:2;
function conj(r,n,fut){return r+(fut?(r.endsWith('a')?'ya':'a'):'')+'fi'+SUBJ[nIdx(n)]}
function conjIntr(r,n){return r+(['n','yu','iñ'][nIdx(n)])}
/* Spanish gloss of a form */
const VGL={kewa:['le pego','le pegamos (los dos)','le pegamos'],kellu:['lo ayudo','lo ayudamos (los dos)','lo ayudamos'],
  liftu:['lo limpio','lo limpiamos (los dos)','lo limpiamos'],trari:['lo amarro','lo amarramos (los dos)','lo amarramos'],
  nentu:['lo saco','lo sacamos (los dos)','lo sacamos']};
const VGLF={kewa:['le voy a pegar','le vamos a pegar (los dos)','le vamos a pegar'],kellu:['lo voy a ayudar','lo vamos a ayudar (los dos)','lo vamos a ayudar'],
  liftu:['lo voy a limpiar','lo vamos a limpiar (los dos)','lo vamos a limpiar'],trari:['lo voy a amarrar','lo vamos a amarrar (los dos)','lo vamos a amarrar'],
  nentu:['lo voy a sacar','lo vamos a sacar (los dos)','lo vamos a sacar']};

/* ---------- enemies (all firms fictional) ---------- */
const ET={
  guardia:{name:'guardia',hp:16,atk:5,xp:5,gold:[3,6],bs:40,human:1,look:'guardia'},
  guardia2:{name:'fütra guardia',hp:30,atk:7,xp:12,gold:[8,12],bs:46,human:1,look:'guardia2',mini:0},
  dron:{name:'dron',hp:11,atk:4,xp:5,gold:[2,5],bs:34,fly:1,machine:1},
  fotra:{name:'kurü fotra',hp:18,atk:5,xp:6,gold:[3,6],bs:40,dirt:1},
  pichifotra:{name:'pichi fotra',hp:9,atk:3,xp:3,gold:[1,3],bs:30,dirt:1},
  kamion:{name:'kamion',hp:34,atk:7,xp:14,gold:[8,12],bs:56,machine:1,armor:1,mini:1},
  ruperto:{name:'Don Ruperto Lodo',hp:150,atk:9,xp:80,gold:[80,80],boss:1,bs:64,human:1,shield:3},
  ruperto2:{name:'Fotra Ruperto',hp:130,atk:10,xp:0,gold:[0,0],boss:1,bs:104,dirt:1}};

/* ---------- items, objects, companions ---------- */
const ITEMS={
  kulon:{m:'külon',es:'maqui: +12 a un compañero',p:5,heal:12},
  diwen:{m:'diweñ',es:'digüeñes: +18 a un compañero',p:8,heal:18},
  ngulliw:{m:'ngülliw',es:'piñones: +10 y +1 de newen',p:10,heal:10,sp:1},
  kofke:{m:'kofke',es:'pan: +24 a un compañero',p:12,heal:24},
  lawen:{m:'lawen',es:'remedio: levanta a un compañero caído (+12)',p:20,heal:12,rev:1}};
/* cultural objects: each can be used once per battle */
const OBJS={
  trutruka:{m:'trutruka',es:'su sonido aturde a todos los enemigos (pierden su turno)'},
  wino:{m:'wiño',es:'golpe de palin: daño triple a uno'},
  pifillka:{m:'pifillka',es:'su silbido llama a un animal compañero'},
  lazu:{m:'lazu',es:'amarra a un enemigo: pierde dos turnos'}};
/* animal companions, called with the pifillka; cost shared newen */
const PETS={
  pudu:{m:'püdü',cost:3,es:'el püdü trae hierbas: +14 a todos'},
  chine:{m:'chiñe',cost:3,es:'el chiñe espanta con su olor: los enemigos quedan débiles y pueden perder el turno'},
  pangi:{m:'pangi',cost:4,es:'el pangi (puma) ataca: daño enorme a uno'},
  namku:{m:'ñamku',cost:3,es:'el ñamku baja del cielo: derriba a los que vuelan'}};
const GEAR={
  makun:{m:'makuñ',es:'poncho: +4 newen máximo y defensa +1 para todos',p:40},
  futrawino:{m:'fütra wiño',es:'wiño grande: fuerza +2 para todos',p:60}};
function itemOpts(){return Object.keys(ITEMS).map(k=>({m:ITEMS[k].m+' ×'+S.items[k],g:gl(ITEMS[k].es),v:k,dis:!S.items[k]}))}
function useItem(k,id){const it=ITEMS[k],m=S.pm[id];if(!S.items[k])return null;
  if(m.hp<=0&&!it.rev)return null;S.items[k]--;
  if(it.rev&&m.hp<=0)m.hp=0;m.hp=Math.min(maxHP(id),m.hp+it.heal);if(it.sp)S.sp=Math.min(SPMAX,(S.sp||0)+1);sfx('heal');
  const v=k==='lawen'?['pütokoy','toma']:['iy','come'];
  return L('',MEMBERS[id].name+' '+v[0]+' '+it.m+'.',MEMBERS[id].name+' '+v[1]+' '+it.m+' (+'+it.heal+').')}
