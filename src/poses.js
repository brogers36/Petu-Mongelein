/* ============================================================
   BATTLE POSES from the Gemini sheets (src/foeart.js, made by tools/foes_art.py)
   - creatures and machines: idle A/B, attack (while e.lunge), hurt (while e.hit); a smaller pair on the map
   - the guards and the forestry worker: stance, breath, strike, hurt
   - a party member with an extended sheet (PARTYBX): idle, ready, attack, ability, item, hurt, knocked out, victory
   ============================================================ */
for(const t in FOEART){const d=FOEART[t];SPR2['fa_'+t]={pal:d.pal,f:d.b,hand:1};SPR2['fam_'+t]={pal:d.pal,f:d.m,hand:1}}
for(const lk in FOEHUM){const d=FOEHUM[lk];SPR2['hero_'+lk]={pal:d.pal,f:d.bat,big:1,aura:0,hand:1,poses:1}}
for(const id in PARTYBX){const d=PARTYBX[id];SPR2['bx_'+id]={pal:d.pal,f:d.bx,hand:1};if(d.vx)SPR2['vx_'+id]={pal:d.pal,f:d.vx,hand:1}}
/* the art a creature is drawn from: battle size (as big as ET's bs) or the small map pair */
function foeArtCanvas(t,size,fr,noaura){
  const bat=size>=ET[t].bs,base=bat?tplCanvas('fa_'+t,fr%4,1):tplCanvas('fam_'+t,fr%2,1),aura=FOEART[t].aura;
  if(!aura||noaura)return base;
  const pd=6,[cv,cc]=mk(base.width+pd*2,base.height+pd);
  for(const [r,al] of [[1,.10],[.8,.12],[.6,.14]]){cc.fillStyle='rgba('+aura+','+al+')';cc.beginPath();cc.ellipse(cv.width/2,cv.height*.45,cv.width/2*r,cv.height/2*r,0,0,6.283);cc.fill()}
  cc.drawImage(base,pd,pd);return cv}
/* which frame an enemy shows in battle: its attack while it lunges, its hurt pose while it flickers from a hit */
function foePoses(t){return !!(FOEART[t]||(ET[t]&&ET[t].look&&SPR2['hero_'+ET[t].look]&&SPR2['hero_'+ET[t].look].poses))}
function foeFrame(e,idle){return !foePoses(e.t)||e.dead?idle:e.lunge>0?2:e.hit>0?3:idle}
/* a party member's pose: null when the member has no extended sheet (the old four battle frames are used) */
function partyPose(id,m,cur){
  if(!SPR2['bx_'+id])return null;let i;
  if(m.hp<=0)i=13;
  else if(m.hitT>0)i=12;
  else if(m.abilT>0){m.abilT--;i=8+Math.min(2,Math.floor((36-m.abilT)/12))}
  else if(m.itemT>0){m.itemT--;i=11}
  else if(m.lunge>0)i=m.lunge>12?4:m.lunge>5?5:6;
  else if(B&&B.won){if(SPR2['vx_'+id])return tplCanvas('vx_'+id,Math.floor(frame/18)%2,1);i=15}
  else if(cur)i=Math.floor(frame/14)%2?2:0;
  else i=Math.floor(frame/22)%2;
  return tplCanvas('bx_'+id,i,1)}
