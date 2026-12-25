/* ============================================================
   STATE · Petu Mongeleiñ
   A party of up to four active members (more join over the game).
   ============================================================ */
const HPQ=4,SPMAX=6,PARTYMAX=4;

/* ---------- party roster: territory + role ----------
   join: the chapter in which the member joins (later chapters are not built yet). */
const MEMBERS={
  kallfuray:{name:'Kallfüray',look:'kallfuray',fem:1,terr:'lafkenche',role:'werken',hp:30,atk:5,def:1,abil:'werkun',word:'winotu',
    es:'Lafkenche · werken (vocera de su lof)'},
  nawel:{name:'Nawel',look:'nawel',terr:'wenteche',role:'weychafe',hp:40,atk:7,def:2,abil:'inaltu',word:'nukuf',
    es:'Wenteche · weychafe (defensor de la tierra)'},
  rayen:{name:'Rayen',look:'rayen',fem:1,terr:'pewenche',role:'lawentuchefe',hp:26,atk:4,def:1,abil:'lawentun',word:'monge',
    es:'Pewenche · lawentuchefe (conoce y da el lawen)'},
  llankapan:{name:'Llankapan',look:'llankapan',terr:'nagche',role:'kimeltuchefe',hp:30,atk:5,def:1,abil:'kimeltun',word:'kim',
    es:'Nagche · kimeltuchefe (profesor)'},
  nanku:{name:'Ñanku',look:'nanku',terr:'williche',role:'ngütramkafe',hp:28,atk:5,def:1,abil:'epewtun',word:'allkutu',
    es:'Williche · ngütramkafe (cuenta las historias, en la radio comunitaria)'},
  wenuray:{name:'Wenuray',look:'wenuray',fem:1,terr:'puelche',role:'ngürekafe',hp:32,atk:5,def:2,abil:'ngürekan',
    es:'Puelche (Neuquén) · ngürekafe (tejedora)'},
  /* Dec 2026: three heroes from Kewün Newen and Kuyfi Mapu, each joining through a side quest (optional) */
  lienkura:{name:'Lienkura',look:'lienkura',fem:1,terr:'lafkenche',role:'chillkatufe',hp:30,atk:6,def:1,abil:'kewunnewen',word:'choyu',
    es:'Lafkenche · chillkatufe (aprende y junta las palabras de los mayores)'},
  liwen:{name:'Liwen',look:'liwen',fem:1,terr:'pewenche',role:'ülkantufe',hp:26,atk:4,def:2,abil:'ulkantun',word:'urkutu',
    es:'Pewenche · ülkantufe (cantora; parece venir de otro tiempo)'},
  ayelen:{name:'Ayelen',look:'ayelen',fem:1,terr:'wenteche',role:'palife',hp:34,atk:6,def:1,abil:'ayekan',word:'ayuw',
    es:'Wenteche · palife (jugadora de palin)'},
  /* Chapter 3: she joins after the trawün at Rüpükura; her Mapudungun grows over the game (story bible) */
  kuyen:{name:'Küyen',look:'kuyen',fem:1,terr:'wenteche',role:'chillkatufe',hp:28,atk:6,def:1,abil:'nulan',word:'kumelka',
    es:'Temuko · estudia ingeniería; sabe abrir y apagar cualquier máquina'}};
const TERR={lafkenche:'Lafkenche',nagche:'Nagche',wenteche:'Wenteche',pewenche:'Pewenche',williche:'Williche',puelche:'Puelche'};

function mStats(id){const b=MEMBERS[id],l=S.lvl-1;return{max:b.hp+l*5+(S.gear.makun?4:0),atk:b.atk+l+(S.gear.trarilonko?2:0),def:b.def+Math.floor(l/2)+(S.gear.makun?1:0)}}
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
  party:['kallfuray'],roster:['kallfuray'],pm:{kallfuray:{id:'kallfuray',hp:30,st:{}}},
  items:{kulon:2,diwen:1,ngulliw:0,kofke:0,lawen:0,charki:0,mudai:0,merken:0},gear:{},obj:[],pets:[],flags:{},sp:0,keys:0,
  pw:{speed:0,pewen:0,gold:0},save:{map:'ruka',x:6,y:7},wn:1}}
function persist(){try{if(M){S.map=CUR;S.x=P.x;S.y=P.y}localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){}}
function loadSave(){try{const t=localStorage.getItem(SAVE_KEY);return t?JSON.parse(t):null}catch(e){return null}}
const heroLook=()=>MEMBERS[S.party[0]].look;
const lead=()=>MEMBERS[S.party[0]].name;

/* ---------- words of power (newen dungu) ----------
   The longko gives each member a word according to their role. Nobody hits anyone:
   a word cleanses (liftu-) the contamination an enemy carries, and balance returns.
   Every member also has the shared word "Liftunge!". A role word works twice as well
   on the kind of enemy it is meant for (human / machine / dirt) and weakly elsewhere. */
const WORDS={
  liftu:{m:'Liftun',say:['Liftungeaimi!','Liftungeaimu!','Liftungeaimün!'],es:'limpiar: limpia a cualquier enemigo',kind:null},
  winotu:{m:'Wiñotun',say:['Wiñotuaimi!','Wiñotuaimu!','Wiñotuaimün!'],es:'volver: la palabra de la werken; a una persona la manda de vuelta con su gente (si ya está débil, se va de inmediato)',kind:'human'},
  nukuf:{m:'Ñüküfkülen',say:['Ñüküfküleaimi!','Ñüküfküleaimu!','Ñüküfküleaimün!'],es:'quedarse quieto: la palabra del weychafe; detiene a las máquinas (pierden un turno)',kind:'machine'},
  monge:{m:'Mongen',say:['Mongeaimi!','Mongeaimu!','Mongeaimün!'],es:'vivir: la palabra de la lawentuchefe; devuelve la vida al fango',kind:'dirt'},
  kim:{m:'Kimün',say:['Kimaimi!','Kimaimu!','Kimaimün!'],es:'entender: la palabra del kimeltuchefe; abre los ojos a las personas',kind:'human'},
  allkutu:{m:'Allkütun',say:['Allkütuaimi!','Allkütuaimu!','Allkütuaimün!'],es:'escuchar: la palabra del ngütramkafe; las máquinas se callan',kind:'machine'},
  trawu:{m:'Trawün',say:['Trawüaimi!','Trawüaimu!','Trawüaimün!'],es:'juntarse: la palabra de la ngürekafe; teje el fango de vuelta a la tierra',kind:'dirt'},
  choyu:{m:'Choyün',say:['Choyüaimi!','Choyüaimu!','Choyüaimün!'],es:'brotar: la palabra de Lienkura; del fango vuelve a brotar la tierra',kind:'dirt'},
  urkutu:{m:'Ürkütun',say:['Ürkütuaimi!','Ürkütuaimu!','Ürkütuaimün!'],es:'descansar: la palabra de Liwen; su canto hace descansar a las máquinas',kind:'machine'},
  ayuw:{m:'Ayüwün',say:['Ayüwaimi!','Ayüwaimu!','Ayüwaimün!'],es:'alegrarse: la palabra de Ayelen; la persona se alegra y vuelve con su gente',kind:'human'},
  kumelka:{m:'Kümelkan',say:['Kümelkayaimi!','Kümelkayaimu!','Kümelkayaimün!'],es:'hacer bien las cosas: la palabra de Küyen; la máquina deja de hacer daño',kind:'machine'}};
const nIdx=n=>n<=1?0:n===2?1:2;   // what is said to the enemy: future 2s/2d/2p (-a-ymi/-ymu/-imün), passive -nge- for liftun
const WORDGL={human:'persona',machine:'máquina',dirt:'fango'};
function memberWords(id){return['liftu',MEMBERS[id].word]}
const enemyKind=T=>T.human?'human':T.machine?'machine':T.dirt?'dirt':null;
/* how a cleansed enemy leaves (no one is killed) */
function goneLine(e){const T=ET[e.t],k=enemyKind(T);
  if(k==='human')return L('',e.label+' wiñotuy ñi pu che mew.',e.label+' vuelve en sí y se va con su gente.');
  if(k==='machine')return L('',e.label+' ñüküfi.',e.label+' se apaga.');
  return L('',e.label+' lifngey: mapu mew wiñotuy.',e.label+' queda limpio: vuelve a la tierra.')}
/* ---------- enemies (all firms fictional) ---------- */
const ET={
  guardia:{name:'guardia',hp:16,atk:5,xp:5,gold:[3,6],bs:40,human:1,look:'guardia'},
  guardia2:{name:'fütra guardia',hp:30,atk:7,xp:12,gold:[8,12],bs:46,human:1,look:'guardia2',mini:0},
  dron:{name:'dron',hp:11,atk:4,xp:5,gold:[2,5],bs:34,fly:1,machine:1},
  fotra:{name:'kurü fotra',hp:18,atk:5,xp:6,gold:[3,6],bs:40,dirt:1},
  pichifotra:{name:'pichi fotra',hp:9,atk:3,xp:3,gold:[1,3],bs:30,dirt:1},
  kamion:{name:'kamion',hp:34,atk:7,xp:14,gold:[8,12],bs:72,machine:1,armor:1,mini:1},
  ruperto:{name:'Don Ruperto Lodo',hp:190,atk:9,xp:80,gold:[80,80],boss:1,bs:64,human:1,shield:3},
  operario:{name:'operario',hp:20,atk:6,xp:7,gold:[4,7],bs:40,human:1,look:'operario'},
  trufken:{name:'trufken',hp:22,atk:6,xp:8,gold:[4,8],bs:40,dirt:1},
  pichitrufken:{name:'pichi trufken',hp:11,atk:4,xp:4,gold:[2,4],bs:30,dirt:1},
  kosechadora:{name:'kosechadora',hp:60,atk:9,xp:22,gold:[14,20],bs:84,machine:1,armor:1,mini:1},
  taladra:{name:'Doña Taladra Serrucho',hp:230,atk:11,xp:120,gold:[120,120],boss:1,bs:64,human:1,shield:3,tree:1},
  plastiko:{name:'Plastiko Filu',hp:170,atk:10,xp:90,gold:[60,60],bs:96,dirt:1,mini:1,sboss:1},
  trufkenfucha:{name:'Trufken Fücha',hp:210,atk:12,xp:130,gold:[90,90],bs:104,dirt:1,mini:1,sboss:1},
  ruperto2:{name:'Fotra Ruperto',hp:130,atk:10,xp:0,gold:[0,0],boss:1,bs:104,dirt:1}};

/* ---------- items, objects, companions ---------- */
const ITEMS={
  kulon:{m:'külon',es:'maqui: +12 a un compañero',p:5,heal:12},
  diwen:{m:'diweñ',es:'digüeñes: +18 a un compañero',p:8,heal:18},
  ngulliw:{m:'ngülliw',es:'piñones: +10 y +1 de newen',p:10,heal:10,sp:1},
  kofke:{m:'kofke',es:'pan: +24 a un compañero',p:12,heal:24},
  lawen:{m:'lawen',es:'remedio: levanta a un compañero caído (+12)',p:20,heal:12,rev:1},
  charki:{m:'charki',es:'carne seca: +30 a un compañero',p:18,heal:30},
  mudai:{m:'mudai',es:'bebida de trigo: +2 de newen (✦) para todos',p:16,heal:0,sp:2},
  merken:{m:'merkeñ',es:'ají ahumado: la próxima palabra de ese compañero limpia el doble',p:14,heal:0,spice:1}};
/* cultural objects: each can be used once per battle */
const OBJS={
  trutruka:{m:'trutruka',es:'su sonido detiene a todos los enemigos (pierden su turno)'},
  foye:{m:'foye',es:'rama de foye (canelo): limpia a todos los enemigos a la vez'},
  pifillka:{m:'pifillka',es:'su silbido llama a un animal compañero'},
  lazu:{m:'lazu',es:'amarra a un enemigo: pierde dos turnos'},
  wada:{m:'wada',es:'la sonaja: todos los enemigos quedan débiles tres rondas, y algunos se quedan quietos'},
  kaskawilla:{m:'kaskawilla',es:'los cascabeles despiertan a todos los compañeros caídos'}};
/* animal companions, called with the pifillka; cost shared newen */
const PETS={
  pudu:{m:'püdü',cost:3,es:'el püdü trae hierbas: +14 a todos'},
  chine:{m:'chiñe',cost:3,es:'el chiñe espanta con su olor: los enemigos quedan débiles y pueden perder el turno'},
  pangi:{m:'pangi',cost:4,es:'el pangi (puma) ruge: el enemigo más fuerte pierde mucha contaminación'},
  namku:{m:'ñamku',cost:3,es:'el ñamku baja del cielo: hace bajar a los que vuelan y los limpia'}};
const GEAR={
  makun:{m:'makuñ',es:'poncho: +4 newen máximo y defensa +1 para todos',p:40},
  trarilonko:{m:'trarilongko',es:'cintillo: las palabras de poder limpian más (+2)',p:60}};
function itemOpts(){return Object.keys(ITEMS).map(k=>({m:ITEMS[k].m+' ×'+S.items[k],g:gl(ITEMS[k].es),v:k,dis:!S.items[k]}))}
function useItem(k,id){const it=ITEMS[k],m=S.pm[id];if(!S.items[k])return null;
  if(m.hp<=0&&!it.rev)return null;if(it.spice&&!(typeof B!=='undefined'&&B))return null;S.items[k]--;
  if(it.rev&&m.hp<=0)m.hp=0;m.hp=Math.min(maxHP(id),m.hp+it.heal);if(it.sp)S.sp=Math.min(SPMAX,(S.sp||0)+it.sp);if(it.spice&&typeof B!=='undefined'&&B)B.spice=Object.assign(B.spice||{},{[id]:1});sfx('heal');
  const v=k==='lawen'||k==='mudai'?['pütokoy','toma']:['iy','come'];
  return L('',MEMBERS[id].name+' '+v[0]+' '+it.m+'.',MEMBERS[id].name+' '+v[1]+' '+it.m+' (+'+it.heal+').')}
