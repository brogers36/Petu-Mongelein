/* ============================================================
   THE CASH DUO (Dec 2026): two invented cartoon villains who fight as a pair.  Working names, for Brandon to decide:
   Fütra Ran (the tall one) and Pichi Ran (the short one); ran = plata.  Art: art/turnaround/cash_duo.png (battle),
   art/foes/duo.png (together), art/sheets/duo_*.png (walking, looks duo_tall and duo_short).
   While both stand: the short one pays the tall one's way (heals him, and he him), and every third turn of the tall one the
   short one climbs on his shoulders and empties the sack over everyone.  Alone, each loses heart now and then.
   They have no place in the story yet: for now they are fought from the MAESTRO copy.
   ============================================================ */
Object.assign(ET,{
  duo_tall:{name:'Fütra Ran',hp:180,atk:11,xp:110,gold:[80,80],bs:66,human:1,mini:1,sboss:1},
  duo_short:{name:'Pichi Ran',hp:160,atk:9,xp:110,gold:[80,80],bs:60,human:1,mini:1,sboss:1}});
for(const k of ['duo_tall','duo_short'])LOOKS[k]=Object.assign({},LOOKS.vecino);
const isDuo=e=>e.t==='duo_tall'||e.t==='duo_short';
const duoMate=e=>B.en.find(x=>x!==e&&isDuo(x)&&!x.dead&&x.hp>0);
const duoAlone=(e,ls,m,es)=>{ls.push(L(e.label,m,es));return true};
Object.assign(SBA,{
  duo_tall(e,T,ls){const m=duoMate(e);
    if(m&&B.turn%3===1){sbAll(e,T,.85,'Fütra Ran ka Pichi Ran: kom ran!','¡El bajito se sube a los hombros del alto y les vacía un saco de plata encima!',ls);
      const l=ls[ls.length-1],f=l.fx;l.long=1;l.fx=()=>{B.duo={t:0,hit:f};sfx('cast')};return true}
    if(!m&&B.turn%3===2)return duoAlone(e,ls,'Chew müley ñi wenüy?!','¿¡Dónde está mi amigo!? (pierde el turno)')},
  duo_short(e,T,ls){const m=duoMate(e);
    if(m&&B.turn%3===2)return sbHeal(m,10,'Pichi Ran ran eluy: '+m.label+' ka newen niey.','El bajito le mete más plata en los bolsillos al alto (+10).',ls,'#70d070');
    if(!m&&B.turn%3===2)return duoAlone(e,ls,'Ñi ran! Ñi ran!','¡Mi plata! ¡Mi plata! (recoge billetes y pierde el turno)')}});
/* when the second one is cleansed they sit down together, pockets empty */
{const old=goneLine;goneLine=function(e){const l=old(e);if(isDuo(e)&&!duoMate(e)&&B.en.filter(isDuo).length>1)l.fx=()=>{B.duo={t:0,end:1};sfx('lvl')};return l}}
function duoHides(e){return !!(B.duo&&isDuo(e))}
function drawDuo(c){const d=B.duo;if(!d)return;d.t++;const al=B.en.filter(isDuo),g=70,x=Math.round(al.reduce((a,e)=>a+(e.px||80),0)/Math.max(1,al.length));
  const cx=Math.max(58,Math.min(116,x)),fr=d.end?3:d.t<34?0:d.t<100?1:2;
  if(d.t===48&&d.hit){d.hit();d.hit=null}
  const cv=tplCanvas('fa_duo',fr,1),sh=!d.end&&fr===1?(d.t%6<3?1:0):0;ell(c,cx,149,30,4,'rgba(16,26,12,.36)');c.drawImage(cv,cx-Math.floor(cv.width/2)+sh,152-cv.height);
  if(!d.end&&d.t>126)B.duo=null}
