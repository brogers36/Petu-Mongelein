/* ============================================================
   EIGHTEEN MORE ENEMIES (Brandon's art, 24 Dec 2026: art/foes360/, tools/foes360.py)
   Pollution and greed that walks, one for each kind of harm, placed where that harm happens.  On the map they turn and walk
   (FOE360 has all four sides); in battle they have idle, attack and hurt poses.
   The wind, the chonchoñ and the anchümalleñ are not garbage: here they are dirtied or lost, and cleansing sets them free, as with
   every other enemy in this game.  To be checked with speakers (docs/review_all.xlsx, tab 26), like every name below.
   ============================================================ */
Object.assign(ET,{
  lamilla:{name:'pod lamilla',hp:18,atk:5,xp:6,gold:[3,6],bs:42,dirt:1,fly:1},                 /* salmon-cage algae */
  newen:{name:'ñeweñ bolsa',hp:17,atk:5,xp:6,gold:[3,6],bs:44,dirt:1,fly:1},                   /* ghost net */
  dewu:{name:'diesel dewü',hp:19,atk:6,xp:7,gold:[4,7],bs:44,machine:1},
  motosierra:{name:'motosierra',hp:28,atk:7,xp:10,gold:[6,10],bs:48,machine:1},
  diwmen:{name:'fuñapue diwmeñ',hp:21,atk:7,xp:8,gold:[4,8],bs:44,machine:1,fly:1},            /* pesticide wasp */
  pichepanilwe:{name:'pañilwe che',hp:32,atk:8,xp:12,gold:[7,11],bs:46,machine:1},             /* ironwood automaton */
  chonchon:{name:'chonchoñ',hp:22,atk:7,xp:9,gold:[4,8],bs:44,fly:1},
  anchumallen:{name:'anchümalleñ',hp:24,atk:7,xp:9,gold:[5,9],bs:44,fly:1},
  fitrunulmen:{name:'fitruñ ülmen',hp:30,atk:8,xp:12,gold:[12,18],bs:48,dirt:1,fly:1},         /* smog baron */
  trufkenche:{name:'trufken che',hp:38,atk:9,xp:14,gold:[7,11],bs:52,dirt:1},                  /* coal-ash golem */
  pidwin:{name:'tubo pidwiñ',hp:42,atk:9,xp:14,gold:[7,11],bs:46,dirt:1},                      /* drainpipe leech */
  barrilfotra:{name:'barril fotra',hp:52,atk:11,xp:17,gold:[8,12],bs:52,dirt:1},               /* oil-slick sludge */
  plastikoche:{name:'plastiko che',hp:54,atk:11,xp:18,gold:[8,13],bs:52,dirt:1},               /* plastic-tide golem */
  kuruf:{name:'pod kürüf',hp:54,atk:11,xp:18,gold:[8,13],bs:50,fly:1},                         /* the wind, full of dust */
  fbarril:{name:'fuñapue barril',hp:58,atk:12,xp:19,gold:[9,14],bs:52,machine:1},              /* toxic barrel beetle */
  koynawe:{name:'relave koynawe',hp:66,atk:13,xp:21,gold:[10,15],bs:50,dirt:1},                /* tailings crab */
  papelife:{name:'papel ife',hp:62,atk:13,xp:21,gold:[16,22],bs:46,machine:1},                 /* contract shredder */
  buldoser:{name:'Fütra Buldoser',hp:400,atk:15,xp:150,gold:[120,120],bs:96,machine:1,mini:1,sboss:1}});

/* ---------- on the map: four sides ---------- */
const F360I={};
function f360Im(t){let i=F360I[t];if(!i){i=F360I[t]=new Image();i.src=FOE360[t].s}return i.complete&&i.naturalWidth?i:null}
setTimeout(()=>{for(const t in FOE360)f360Im(t)},700);
function drawFoe360(c,e,sx,sy){const t=e.party[0],d=FOE360[t];if(!d||c!==lx)return false;const im=f360Im(t);if(!im)return false;
  const vx=e.x-e.fx,vy=e.y-e.fy;
  if(Math.abs(vx)+Math.abs(vy)>.03){e.fdir=Math.abs(vx)>Math.abs(vy)?(vx>0?'right':'left'):(vy>0?'down':'up');e.fw=12}
  else if(e.fw>0)e.fw--;
  else if(Math.abs(e.x-P.fx)+Math.abs(e.y-P.fy)<5){const ax=P.fx-e.x,ay=P.fy-e.y;e.fdir=Math.abs(ax)>Math.abs(ay)?(ax>0?'right':'left'):(ay>0?'down':'up')}   /* it has seen you */
  const row={down:0,up:1,left:2,right:3}[e.fdir||'down'],fr=d.fly?Math.floor(frame/8+e.y)%4:e.fw>0?Math.floor(frame/7)%4:0,w=d.w/2,h=d.h/2,
    up=ET[t].fly?5+Math.round(Math.sin(frame/9+e.x)*3)/2:0;
  c.drawImage(im,fr*d.w,row*d.h,d.w,d.h,Math.round((sx+8-w/2)*2)/2,sy+16-h-up,w,h);return true}

/* ---------- where they live: [map, which roaming group (in order), its new members] ---------- */
{const SW=[['rupu',1,['dron','dewu']],['lafken',0,['newen','fotra']],['lafken',1,['pichifotra','lamilla','pichifotra']],['salmonera',0,['lamilla','dron']],['salmonera',2,['lamilla','guardia2']],
   ['pinal',1,['dron','motosierra']],['pinal',3,['motosierra','operario']],['pinal',4,['diwmen','trufken']],['mawida',3,['motosierra','trufken']],['forestal',0,['pichepanilwe']],['forestal',2,['diwmen','diwmen','operario']],
   ['c3_loma',1,['trufken','fitrunulmen']],['c3_loma',2,['diwmen','trufken','diwmen']],['c3_patio',0,['pichepanilwe','dron']],['c3_patio',3,['fitrunulmen','dron','trufken']],['c3_horno',0,['trufkenche','pichitrufken']],['c3_horno',1,['fitrunulmen','dron','operario']],
   ['c4_lecho',1,['pidwin','pichifotra']],['c4_lecho',3,['pidwin','tubo']],['c4_canal',1,['pidwin','pidwin']],['c4_valvula',0,['pidwin','dron','tubo']],
   ['c5_lewfu',2,['barrilfotra','bolsa']],['c5_lewfu',4,['tubo','barrilfotra']],['c5_planta',1,['barrilfotra','bolsa']],['c5_planta',3,['plastikoche','bolsa']],['c5_muelle',0,['plastikoche','bolsa']],
   ['c6_estepa',1,['kuruf','azogue']],['c6_estepa',3,['kuruf','kuruf']],['c6_tunel',0,['fbarril','azogue']],['c6_tunel',2,['fbarril','azogue','dron']],['c6_lab',0,['fbarril','dron','fbarril']],
   ['c7_ribera',0,['koynawe','relave']],['c7_ribera',3,['bolsa','koynawe']],['c7_planta',0,['koynawe','dron']],['c7_planta',1,['papelife','relave','operario']],['c7_tranque',0,['relave','koynawe','relave']],['c8_jardin',2,['papelife','podador','guardia2']],
   ['w_welen',0,['dewu','dewu']],['w_trayenko',0,['chonchon','pichifotra']],['w_kollof',0,['newen','newen']],['w_mallin',0,['diwmen','dron']],['w_pewenentu',0,['chonchon','motosierra']],['w_chadi',0,['anchumallen','anchumallen']],
   ['wallmapu',0,['newen','pichifotra']],['wallmapu',5,['dewu','guardia']],['wallmapu',7,['motosierra','trufken']],['wallmapu',9,['diwmen','guardia']],['wallmapu',10,['lamilla','pichifotra']],['wallmapu',13,['chonchon','chonchon']],['wallmapu',15,['motosierra','operario']],
   ['wallmapu',17,['diwmen','dron']],['wallmapu',19,['dewu','dron']],['wallmapu',21,['pichepanilwe']],['wallmapu',23,['fitrunulmen']],['wallmapu',25,['fotra','newen']],['wallmapu',28,['pichepanilwe','guardia']],['wallmapu',29,['dewu','dewu']]];
 for(const [k,i,p] of SW){const l=MAPS[k]&&MAPS[k].ents.filter(e=>e.kind==='enemy'&&!e.fixed&&!e.boss);if(!l||!l[i]){if(window.KEWUN_MASTER)console.error('foes18: no group',k,i);continue}l[i].party=p;l[i].human=p.some(t=>ET[t].human)?1:undefined}}

/* ---------- the bulldozer in the pewen forest: a secret boss ---------- */
{const m=MAPS.w_pewenentu;m.ents.push({kind:'enemy',x:12,y:6,fixed:1,party:['buldoser'],mini:1,flag:'buldoser',lv:[9,4],area:'forest',
  pre:[L('','Fütra makina küpaley!','¡Viene una máquina enorme!'),L('Fütra Buldoser','Trrrr! Kom pewen katrüan! Fütra rüpü dewmayan!','¡Trrrr! ¡Voy a cortar todos los pewen! ¡Voy a hacer un camino grande!'),
    L('Rayen','Tüfachi pewen doy fücha ngey tami pu ülmen mew. Femngelayaymi.','Estos pewen son más viejos que todos tus jefes. No lo vas a hacer.')],
  after:()=>{S.items.ngulliw+=6;S.items.lawen+=2;S.gold+=80;sfx('lvl');persist();say([L('','Makina ürkütuy. Choroy wiñotuy pewen mew.','La máquina descansa. Los choroyes vuelven a los pewen.'),L('','Kayu ngülliw, epu lawen ka pura mari ran!','Seis piñones, dos lawen y ochenta de plata.')])}})}
Object.assign(SBA,{buldoser(e,T,ls){const t=B.turn%4;
  if(t===1){e.armor=1;ls.push(Object.assign(L(e.label,'Trrrr...','Baja la pala y se cubre: hasta que la suba, casi nada le entra.'),{fx:()=>sfx('block')}));return true}
  if(t===2){e.armor=0;return sbAll(e,T,.95,'Fütra Buldoser kom rüngküntükufi!','¡Sube la pala y empuja a todos!',ls)}
  if(B.turn%5===4)return sbHeal(e,14,'Fütra Buldoser petroleo pütokoy.','Bebe petróleo (recupera 14).',ls,'#e8b040')}});

