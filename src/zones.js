/* ============================================================
   THRESHOLDS (Dec 2026, Brandon: walking up to a lof or a city enters it, no button)
   Each place on the world map owns the open ground around its houses.  Stepping onto that ground, or walking into one
   of its buildings, goes inside.  Roads that only pass by stay roads.  Leaving puts the party on the nearest ground
   outside, so nobody walks straight back in by accident.
   ============================================================ */
const ZONE={},ZWALL={},ZONEK={};let ZLOCK=null,ZOFF=null;
{const W=MAPS.wallmapu,rows=W.rows,at=(x,y)=>rows[y]&&rows[y][x],OPEN=new Set([',','.','"','b']),tile={};
  const kindOf=k=>k.startsWith('cave_')?'cave':WILDS[k]?'wild':k==='c3_loma'||k==='c4_lecho'||k==='c5_lewfu'||k==='c6_estepa'||k==='c7_ribera'?'7':k.startsWith('c_')?'$':'R';
  for(const ek in W.enter){const key=W.enter[ek].to,[ex,ey]=ek.split(',').map(Number),kd=kindOf(key);tile[key]=[ex,ey];ZONE[ek]=key;
    if(kd==='cave'){for(const [a,b] of [[0,-1],[1,-1]])if(at(ex+a,ey+b)==='#')ZWALL[(ex+a)+','+(ey+b)]=key;continue}
    if(kd!=='wild')ZONEK[key]=1;
    const foot=[[ex,ey]],seen=new Set([ek]);                                   /* the houses that belong to this door: each within two tiles of the next */
    if(kd!=='wild')for(let i=0;i<foot.length;i++){const [fx,fy]=foot[i];for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const x=fx+a,y=fy+b,k=x+','+y;
      if(!seen.has(k)&&at(x,y)===kd){seen.add(k);foot.push([x,y]);ZWALL[k]=key}}}
    const big=foot.length>40,xs=foot.map(f=>f[0]),ys=foot.map(f=>f[1]);
    if(big)for(let y=Math.min(...ys)+0;y<=Math.max(...ys);y++)for(let x=Math.min(...xs);x<=Math.max(...xs);x++){if(at(x,y)==='='&&!(x===36&&y>32))ZONE[x+','+y]=key}   /* Santiago's own streets */
    for(const [fx,fy] of foot)for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const k=(fx+a)+','+(fy+b);if(OPEN.has(at(fx+a,fy+b))&&!ZONE[k])ZONE[k]=key}}
  /* a threshold never closes off ground that could be reached before: open the shortest way past it */
  const door=new Set(Object.keys(W.enter)),near4=[[1,0],[-1,0],[0,1],[0,-1]],land=(x,y)=>{const c=at(x,y);return c==='='||c==='d'||c==='*'||OPEN.has(c)||c==='a'};
  const flood=(zones)=>{const S0=WORLDPTS.start,seen=new Set([S0.join()]),q=[S0];for(let i=0;i<q.length;i++){const [x,y]=q[i],nb=near4.map(([a,b])=>[x+a,y+b]);
      if(Math.abs(x-WORLDPTS.boat_n[0])+Math.abs(y-WORLDPTS.boat_n[1])<=1)nb.push([WORLDPTS.boat_s[0],WORLDPTS.boat_s[1]+1]);
      for(const [X,Y] of nb){const k=X+','+Y;if(seen.has(k)||!land(X,Y)||(zones&&ZONE[k]))continue;seen.add(k);q.push([X,Y])}}return seen};
  const all=flood(false);let main=flood(true);
  for(let turn=0;turn<30;turn++){const q=[...main].map(k=>k.split(',').map(Number)),from={},seen=new Set(main);let hit=null;
    for(let i=0;i<q.length&&!hit;i++){const [x,y]=q[i];for(const [a,b] of near4){const X=x+a,Y=y+b,k=X+','+Y;if(seen.has(k)||!land(X,Y)||door.has(k)||!all.has(k))continue;seen.add(k);from[k]=x+','+y;if(!ZONE[k]){hit=k;break}q.push([X,Y])}}
    if(!hit)break;for(let k=from[hit];k&&!main.has(k);k=from[k])delete ZONE[k];main=flood(true)}
  /* where each place lets the party out: the nearest open ground outside every threshold, a road if there is one as near */
  const okT=(x,y)=>{const c=at(x,y);return c==='='||OPEN.has(c)};
  for(const key in tile){const seen=new Set([tile[key].join()]);let ring=[tile[key]],best=null;
    for(let d=0;d<9&&!best;d++){const nx=[];for(const [x,y] of ring)for(const [a,b] of [[0,1],[1,0],[-1,0],[0,-1]]){const X=x+a,Y=y+b,k=X+','+Y;if(seen.has(k)||!okT(X,Y))continue;seen.add(k);nx.push([X,Y])}
      const out=nx.filter(([x,y])=>main.has(x+','+y));best=out.find(([x,y])=>at(x,y)==='=')||out[0]||null;ring=nx}
    if(!best)continue;const m=MAPS[key];if(!m||!m.edges)continue;
    for(const d in m.edges){const E=m.edges[d];if(E.to==='wallmapu'&&(E.x===0&&E.y===0||key!=='lof'&&key!=='nlof'||ZONE[E.x+','+E.y])){E.x=best[0];E.y=best[1]}}}
  for(const e of W.ents)if(ZONE[e.x+','+e.y]&&e.kind==='enemy'){let b=null,bd=99;for(const k of main){const [x,y]=k.split(',').map(Number),d=Math.abs(x-e.x)+Math.abs(y-e.y);if(d<bd){bd=d;b=[x,y]}}if(b){e.x=b[0];e.y=b[1]}}}
const zoneDoor=key=>Object.keys(MAPS.wallmapu.enter).find(k=>MAPS.wallmapu.enter[k].to===key);
{const old=onStep;onStep=function(){
  if(M.world){const z=ZONE[P.x+','+P.y];if(z!==ZOFF){ZOFF=null;if(z){ZOFF=z;P.bump=0;if(enterPlace(zoneDoor(z)))return}}
    if(z)return}
  return old.apply(this,arguments)}}
{const old=tryMove;tryMove=function(d){
  if(ZLOCK===d)return;                                          /* still holding the direction used to come in: wait until it is let go */
  if(M.world){const [dx,dy]=DV[d],k=(P.x+dx)+','+(P.y+dy);if(ZWALL[k]&&!entAt(P.x+dx,P.y+dy)){if(P.bump)return;P.dir=d;P.bump=1;ZOFF=ZWALL[k];enterPlace(zoneDoor(ZWALL[k]));return}}
  return old.apply(this,arguments)}}
{const old=loadMap;loadMap=function(id,x,y){const from=CUR,r=old.apply(this,arguments);P.bump=0;
  if(M.world){ZOFF=ZONE[P.x+','+P.y]||null;const d=heldDir();if(d&&from!=='wallmapu'){const [a,b]=DV[d],k=(P.x+a)+','+(P.y+b);if(ZONE[k]||ZWALL[k])ZLOCK=d}}
  return r}}
{const old=updateMap;updateMap=function(){if(ZLOCK&&!held[ZLOCK])ZLOCK=null;return old.apply(this,arguments)}}
