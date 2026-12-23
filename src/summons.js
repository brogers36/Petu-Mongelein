/* ============================================================
   ROUND 2 ART (Gemini, Dec 2026; src/r2art.js, cut by tools/round2_art.py)
   - the pinar: plantation pines, a few stumps, log piles, slash and saplings by the paths, a floor of needles
   - the summoned animals: each runs in, does its own thing (the püdü brings lawen, the chiñe lifts its tail,
     the pangi roars from a rock, the ñamku dives and lands on a post) and its effect is drawn where it lands
   ============================================================ */
{const reg=(key,pal,f)=>{SPR2[key]={pal,f,hand:1}};
 reg('r2pine_t',R2ART.pines.pal,R2ART.pines.t);reg('r2pine_s',R2ART.pines.pal,R2ART.pines.s);
 for(const k of ['pudu','chine','pangi','namku'])if(R2ART[k]){reg('r2a_'+k,R2ART[k].pal,R2ART[k].a);reg('r2x_'+k,R2ART[k].pal,R2ART[k].x)}}
/* pines: three of the four tall ones (the broken-top one is kept for the edges of the paths) */
{const old=treeCanvas;treeCanvas=function(v,style){if(style==='pino')return tplCanvas('r2pine_t',[0,3,1][((v%3)+3)%3],1);return old(v,style)}}
/* the needle floor */
const PINEFLOOR=(()=>{const g=R2ART.ground,a=new Uint8Array(g.w*g.h*3);for(let i=0;i<a.length;i++)a[i]=parseInt(g.px.substr(i*2,2),16);return {w:g.w,h:g.h,a}})();
{const old=gpix;gpix=function(gx,gy,f,gov){
  if(M&&M.trees==='pino'&&!M.world){const g=gov||GT[gy>>4]&&GT[gy>>4][gx>>4];
    if(g===','){const i=((Math.max(0,Math.floor(gy))%PINEFLOOR.h)*PINEFLOOR.w+(Math.max(0,Math.floor(gx))%PINEFLOOR.w))*3,a=PINEFLOOR.a;return [a[i],a[i+1],a[i+2]]}}
  return old(gx,gy,f,gov)}}
/* by the paths, a few trees are something else: a sapling, a stump, a log pile, slash, a broken-top pine */
{const old=buildLayers;buildLayers=function(){old.apply(this,arguments);if(!M||M.world||M.trees!=='pino'||!PROPS)return;
  for(const p of PROPS){if(!p.sh||!p.cvs)continue;const x=(p.sh[0]-8)/T,y=(p.sh[1]-14)/T;if(x%1||y%1||!grid[y]||grid[y][x]!=='T')continue;
    if(y<2||y>M.h-3||x<1||x>M.w-2)continue;
    if(![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>WALK.has(grid[y+b][x+a])))continue;
    const r=h2(x,y,91);if(r>.16)continue;
    const cv=r<.04?tplCanvas('r2pine_t',2,1):tplCanvas('r2pine_s',Math.floor(r/.03)%4,1);
    p.cvs=cv;p.dx=x*T+8-(cv.width>>1);p.dy=y*T+16-cv.height}}}
/* ---------- the summoned animals in battle ---------- */
function summonArt(t){return !!(typeof R2ART!=='undefined'&&R2ART[t]&&SPR2['r2a_'+t])}
function flipped(cv){const k='flip'+(cv.__id||(cv.__id=Math.random()));if(PCACHE[k])return PCACHE[k];const [o,c]=mk(cv.width,cv.height);c.translate(cv.width,0);c.scale(-1,1);c.drawImage(cv,0,0);return PCACHE[k]=o}
function drawSummon(c,pt){
  const k=pt.t,STOP=150,GROUND=150;pt.tt++;const t=pt.tt;let fr,flip=false,yo=0;
  if(pt.leave){pt.x+=4;fr=Math.floor(t/5)%3;flip=true;if(pt.x>LW+40){B.pet=null;return}}
  else if(pt.arr==null){pt.x=Math.max(STOP,pt.x-3);fr=Math.floor(t/5)%3;if(pt.x<=STOP)pt.arr=t}
  else{const a=t-pt.arr;
    fr=a<14?3:a<62?4+Math.floor((a-14)/12):a<120?7:3;if(a>170)pt.leave=true;
    const fa=a-50;if(fa>=0&&fa<52){const fi=Math.min(3,Math.floor(fa/13)),fc=tplCanvas('r2x_'+k,fi,1);
      const al=B.en.filter(e=>!e.dead&&e.px!=null),ex=al.length?al.reduce((s,e)=>s+e.px,0)/al.length:80;let fx,fy;
      if(k==='pudu'){fx=214;fy=104}
      else if(k==='pangi'){const tg=pt.tg&&pt.tg.px!=null?pt.tg.px:ex;fx=Math.round(tg+(pt.x-tg)*(.55-fi*.12));fy=GROUND-34}
      else if(k==='chine'){fx=Math.round((ex+pt.x)/2);fy=GROUND-30}
      else{fx=ex;fy=GROUND-fc.height/2+4}
      c.drawImage(fc,Math.round(fx-fc.width/2),Math.round(fy-fc.height/2))}}
  if(k==='namku'){const a=pt.arr==null||pt.leave?-1:t-pt.arr;yo=a<0||a<14?-34-Math.round(Math.sin(t/9)*3):fr===4?-20:fr===5?-9:fr===6?-4:0}
  let sp=tplCanvas('r2a_'+k,fr,1);if(flip)sp=flipped(sp);
  const x=Math.round(pt.x),y=GROUND-sp.height+yo;
  ell(c,x+sp.width/2,GROUND,sp.width/2.6,3,'rgba(0,0,0,'+(yo<-10?.15:.3)+')');c.drawImage(sp,x,y)}
/* ---------- the objects in battle: their sound and their drawn effect ---------- */
{const reg=(key,pal,f)=>{SPR2[key]={pal,f,hand:1}};for(const k of ['trutruka','foye','lazu','wada','kaskawilla','pifillka'])if(R2ART['o_'+k])reg('r2o_'+k,R2ART['o_'+k].pal,R2ART['o_'+k].x)}
const OBJSND={trutruka:'trut',foye:'foye',lazu:'lazu',wada:'wada',kaskawilla:'kask',pifillka:'pifi'};
function objFx(k,e){sfx(OBJSND[k]||'cast');if(SPR2['r2o_'+k])B.ofx={k,t:0,e}}
function drawObjFx(c,o){
  const k=o.k,n=SPR2['r2o_'+k].f.length,LEN={trutruka:90,pifillka:60,kaskawilla:80,wada:80,foye:70,lazu:60}[k]||70;o.t++;
  if(o.t>LEN){B.ofx=null;return}
  const p=o.t/LEN,fi=Math.min(n-1,Math.floor(p*(n+.6))),fc=tplCanvas('r2o_'+k,fi,1);
  const al=B.en.filter(x=>!x.dead&&x.px!=null),ex=al.length?al.reduce((s,x)=>s+x.px,0)/al.length:80;let x,y;
  if(k==='trutruka'){x=185-p*70;y=108}
  else if(k==='pifillka'){x=176+p*70;y=84}
  else if(k==='kaskawilla'){x=166;y=92+Math.sin(o.t/4)*2}
  else if(k==='wada'){x=ex+30-p*20;y=110}
  else if(k==='foye'){x=(ex+190)/2;y=104}
  else{const t=o.e&&o.e.px!=null?o.e:null;x=t?t.px:ex;y=t?t.py:110}
  const fade=p>.8&&fi===n-1?Math.max(0,(1-p)/.2):1;c.globalAlpha=fade;c.drawImage(fc,Math.round(x-fc.width/2),Math.round(y-fc.height/2));c.globalAlpha=1}
