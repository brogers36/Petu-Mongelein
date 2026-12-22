/* ============================================================
   SECRET BOSSES OF THE OTHER TERRITORIES (Dec 2026)
   Pollution and paperwork, never a ngen, a spirit or a person.  Art: art/turnaround/ -> tools/turnaround.py.
   On the world map each waits on one tile among a few hints and wakes when someone steps on it, like the first two.
   Fütra Papel belongs to the end of the story: it can only be fought from the MAESTRO copy until that chapter exists.
   All the Mapudungun here is a draft for review.
   ============================================================ */
Object.assign(ET,{
  katrun:{name:'Katrün Lewfü',hp:230,atk:11,xp:130,gold:[90,90],bs:98,machine:1,mini:1,sboss:1},
  trayenko:{name:'Kurü Trayenko',hp:220,atk:11,xp:130,gold:[90,90],bs:96,dirt:1,mini:1,sboss:1},
  mollfun:{name:'Kurü Mollfüñ',hp:220,atk:12,xp:130,gold:[90,90],bs:98,machine:1,mini:1,sboss:1},
  palta:{name:'Wüywün Palta',hp:240,atk:10,xp:130,gold:[90,90],bs:96,dirt:1,mini:1,sboss:1},
  papel:{name:'Fütra Papel',hp:330,atk:13,xp:220,gold:[200,200],bs:98,mini:1,sboss:1}});
/* what each does besides a plain attack; true = it has used its turn (called from enemyPhase in src/battle.js) */
const sbAll=(e,T,k,m,es,ls)=>{for(const x of S.party)if(S.pm[x].hp>0){const p=S.pm[x];let d=Math.max(1,Math.round(T.atk*k*(e.weak>0?.5:1))-def(x));if(B.weave>0)d=Math.max(1,Math.round(d/2));p.hp=Math.max(0,p.hp-d)}
  ls.push(Object.assign(L('',m,es),{fx:()=>{e.lunge=16;B.shake=12;B.red=10;for(const x of S.party)S.pm[x].hitT=16;sfx('hurt')}}));return true};
const sbHeal=(e,n,m,es,ls,col)=>{e.hp=Math.min(e.max,e.hp+n);ls.push(Object.assign(L('',m,es),{fx:()=>{const q=epos(e);spark(q.x,q.y,col,14);sfx('cast')}}));return true};
const SBA={
  katrun(e,T,ls){const t=B.turn%4;
    if(t===1){e.armor=1;ls.push(Object.assign(L('','Katrün Lewfü ko katrüy.','Cierra las compuertas: hasta que las abra, casi nada le entra.'),{fx:()=>sfx('block')}));return true}
    if(t===2){e.armor=0;return sbAll(e,T,.95,'Katrün Lewfü mew fütra ko tripay!','¡Abre las compuertas de golpe! El agua cae sobre todos.',ls)}},
  trayenko(e,T,ls){
    if(B.turn%3===2)return sbAll(e,T,.85,'Kurü Trayenko kom fotrantükufi!','¡Una ola de desechos de la celulosa cae sobre todos!',ls);
    if(B.turn%4===1)return sbHeal(e,12,'Kurü Trayenko doy fotra iy.','Traga más desechos y su espuma crece (+12).',ls,'#f0e8b0')},
  mollfun(e,T,ls){
    if(B.turn%3===2)return sbAll(e,T,.85,'Kurü Mollfüñ kom fotrantükufi!','¡El petróleo salta y cae sobre todos!',ls);
    if(B.turn%4===3&&liveN()<3){const ne=mkEnemy('pichifotra');B.en.push(ne);relabel();ls.push(L('','Kurü Mollfüñ mew pichi fotra tripay.','Del petróleo que gotea sale '+ne.label+'.'));return true}},
  palta(e,T,ls){
    if(B.turn%3===1){const n=Math.min(2,S.sp||0);S.sp-=n;return sbHeal(e,8+n*4,'Wüywün Palta kom ko pütokoy!','Se bebe toda el agua'+(n?': les quita '+n+' de newen':'')+' (recupera '+(8+n*4)+').',ls,'#60c0ff')}
    if(B.turn%5===4)return sbAll(e,T,.8,'Wüywün Palta kom ko wirarfi!','¡Escupe el agua que robó sobre todos!',ls)},
  papel(e,T,ls){
    if(B.turn%3===2)return sbAll(e,T,.8,'Fütra Papel mew fentren papel tripay!','¡Una lluvia de papeles y timbres cae sobre todos!',ls);
    if(B.turn%5===3)return sbHeal(e,18,'Fütra Papel ka kiñe papel niey.','Se firma otro permiso a sí mismo (+18).',ls,'#fff0c0')}};

/* ---------- where they wait ---------- */
const SBW={
  katrun:{t:'40,78',flag:'sboss_pew',lv:[8,4],wake:'Junto a las rocas del lago, algo de cemento se mueve...',up:'¡Una represa se pone de pie: Katrün Lewfü!',
    end:L('','Katrün Lewfü lifngey. Ko wiñotuy!','La represa queda en silencio. ¡El agua vuelve a correr!'),gift:()=>{S.items.ngulliw+=5;S.items.mudai+=2},gl:'Cien ngülliw, cinco piñones y dos mudai.',gm:'Pataka ngülliw, kechu ngülliw ka epu mudai.'},
  trayenko:{t:'14,152',flag:'sboss_wil',lv:[8,4],wake:'El agua del estero huele mal, y burbujea...',up:'¡Los desechos de la celulosa se levantan: Kurü Trayenko!',
    end:L('','Kurü Trayenko lifngey. Ko ka lifngey!','La ola negra se deshace. ¡El agua también queda limpia!'),gift:()=>{S.items.charki+=3;S.items.lawen+=2},gl:'Cien ngülliw, tres charki y dos lawen.',gm:'Pataka ngülliw, küla charki ka epu lawen.'},
  mollfun:{t:'79,90',flag:'sboss_pue',lv:[8,4],wake:'La tierra tiembla. Algo perfora por debajo...',up:'¡Un pozo de petróleo sale caminando: Kurü Mollfüñ!',
    end:L('','Kurü Mollfüñ lifngey. Mapu ka lifngey!','El pozo se apaga. ¡La tierra también queda limpia!'),gift:()=>{S.items.merken+=3;S.items.lawen+=2},gl:'Cien ngülliw, tres merkeñ y dos lawen.',gm:'Pataka ngülliw, küla merkeñ ka epu lawen.'},
  palta:{t:'39,10',flag:'sboss_pik',lv:[8,4],wake:'En el cauce seco se oye a alguien bebiendo...',up:'¡Una palta enorme, hinchada con el agua del río: Wüywün Palta!',
    end:L('','Wüywün Palta lifngey. Ko wiñotuy!','La palta suelta toda el agua. ¡El río vuelve!'),gift:()=>{S.items.mudai+=3;S.items.kofke+=3},gl:'Cien ngülliw, tres mudai y tres kofke.',gm:'Pataka ngülliw, küla mudai ka küla kofke.'}};
MAPS.wallmapu.sbts=Object.keys(SBW).map(k=>({t:[SBW[k].t],flag:SBW[k].flag,id:k}));
const sbtsOf=m=>(m.sbt?[m.sbt]:[]).concat(m.sbts||[]).filter(s=>!S.flags[s.flag]&&!(s.req&&!S.flags[s.req]));
{const old=sbossWake;sbossWake=function(sb){const w=SBW[sb.id];if(!w)return old(sb);const nm=ET[sb.id].name;
  return say([L('','Chem am ta nengümkey?',w.wake),Object.assign(L('',nm+' tripay!',w.up),{fx:()=>sfx('enc')})],
    ()=>startBattle([sb.id],{sboss:1,sflag:w.flag,lv:w.lv,after:()=>{S.flags[w.flag]=1;S.gold+=100;w.gift();persist();sfx('lvl');say([w.end,L('',w.gm,w.gl)])}}))}}
