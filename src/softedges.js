/* ============================================================
   SOFT EDGES (Dec 22, 2026, Brandon: use the tool from Kewün Newen and Kuyfi Mapu to smooth and round the landscapes)
   Ported from Kewün's src/touchup.js (softenGround) and src/hd.js (hdSoften, hdGroundJob); the organic shores and the
   rounded lakes are in gpix, src/mapstate.js; the world map does the same in worldGround, src/world.js.
   Where two kinds of open ground meet, the border is broken into a soft ragged line and the outer corners are rounded, with the
   ground's own pixels.  Then the whole ground is painted again on a grid twice as fine, a few rows per frame, so its
   curves are smooth on the 2x frame; until that is ready the classic ground shows.  Nothing here changes where one can walk.
   Not in caves or indoors; slabs of concrete keep their straight edges.
   ============================================================ */
const SOFTG=new Set(['.',',','=','"','a']);
const softT=t=>SOFTG.has(t)&&!(t==='='&&M.pave);
const softG=t=>t===','||t==='"',softPair=(a,b)=>b!==a&&softT(b)&&!(softG(a)&&softG(b))&&!(softG(a)&&(b==='.'||b==='='))&&!(softG(b)&&(a==='.'||a==='='))&&!(a!=='a'&&b!=='a');   // grass meets sand and paths along a drawn curve (gpix): only the other pairs are broken up here
function softenGround(){
  if(!M||M.interior||M.dungeon||M.under||M.world||/^cave/.test(M.bg||'')||!LAYERS.length)return;
  const mw=M.w*T,mh=M.h*T,g=(x,y)=>(x<0||y<0||x>=M.w||y>=M.h)?null:GT[y][x];
  for(const cv of LAYERS){const c=cv.getContext('2d'),id=c.getImageData(0,0,mw,mh),d=id.data,s=new Uint8ClampedArray(d);
    const cp=(px,py,qx,qy)=>{if(px<0||py<0||px>=mw||py>=mh||qx<0||qy<0||qx>=mw||qy>=mh)return;const i=(py*mw+px)*4,j=(qy*mw+qx)*4;d[i]=s[j];d[i+1]=s[j+1];d[i+2]=s[j+2]};
    for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const a=g(x,y);if(!softT(a))continue;const X=x*T,Y=y*T;
      // ragged straight borders (each border handled once, from its left / upper tile)
      const b=g(x+1,y);if(softPair(a,b))for(let k=0;k<T;k++){const h=h2(x*T+T,y*T+(k>>1),61),n=h<.3?0:h<.6?1:h<.85?2:3,into=h2(x,y*T+(k>>2),62)<.5;
        for(let q=0;q<n;q++)into?cp(X+T-1-q,Y+k,X+T+7-q,Y+k):cp(X+T+q,Y+k,X+T-8+q,Y+k)}
      const u=g(x,y+1);if(softPair(a,u))for(let k=0;k<T;k++){const h=h2(x*T+(k>>1),y*T+T,63),n=h<.3?0:h<.6?1:h<.85?2:3,into=h2(x*T+(k>>2),y,64)<.5;
        for(let q=0;q<n;q++)into?cp(X+k,Y+T-1-q,X+k,Y+T+7-q):cp(X+k,Y+T+q,X+k,Y+T-8+q)}
      // rounded outer corners
      for(const [sx,sy] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=g(x+sx,y),ny=g(x,y+sy);if(!softPair(a,nx)||ny!==nx)continue;
        const r=4+Math.floor(h2(x+sx,y+sy,65)*3),ox=sx>0?X+T-r:X+r-1,oy=sy>0?Y+T-r:Y+r-1;   // circle centre, r px in from the corner
        for(let j=0;j<r;j++)for(let i=0;i<r;i++){const px=ox+sx*i,py=oy+sy*j;if(i*i+j*j<=(r-1)*(r-1)+h2(px,py,66)*4)continue;cp(px,py,px+sx*8,py)}}}
    c.putImageData(id,0,0)}}
(function(){const _bl=buildLayers;buildLayers=function(){const r=_bl.apply(this,arguments);try{softenGround()}catch(e){}return r}})();
function hdSoften(cv,K){
  if(!M||M.interior||M.dungeon||M.under||M.world||/^cave/.test(M.bg||''))return;
  const mw=cv.width,mh=cv.height,T2=T*K,g=(x,y)=>(x<0||y<0||x>=M.w||y>=M.h)?null:GT[y][x];
  const c=cv.getContext('2d'),id=c.getImageData(0,0,mw,mh),d=id.data,s=new Uint8ClampedArray(d);
  const cp=(px,py,qx,qy)=>{if(px<0||py<0||px>=mw||py>=mh||qx<0||qy<0||qx>=mw||qy>=mh)return;const i=(py*mw+px)*4,j=(qy*mw+qx)*4;d[i]=s[j];d[i+1]=s[j+1];d[i+2]=s[j+2]};
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const a=g(x,y);if(!softT(a))continue;const X=x*T2,Y=y*T2;
    const b=g(x+1,y);if(softPair(a,b))for(let k=0;k<T2;k++){const h=.55*h2(x*T2+T2,y*T2+(k>>1),61)+.45*vnoise(k,y*T2,5,67),n=Math.round(Math.max(0,h*3.6-.6)*K),into=vnoise(k,x*T2+y*91,9,62)<.5;
      for(let q=0;q<n;q++)into?cp(X+T2-1-q,Y+k,X+T2+7*K-q,Y+k):cp(X+T2+q,Y+k,X+T2-8*K+q,Y+k)}
    const u=g(x,y+1);if(softPair(a,u))for(let k=0;k<T2;k++){const h=.55*h2(x*T2+(k>>1),y*T2+T2,63)+.45*vnoise(k,x*T2,5,68),n=Math.round(Math.max(0,h*3.6-.6)*K),into=vnoise(k,y*T2+x*91,9,64)<.5;
      for(let q=0;q<n;q++)into?cp(X+k,Y+T2-1-q,X+k,Y+T2+7*K-q):cp(X+k,Y+T2+q,X+k,Y+T2-8*K+q)}
    for(const [sx,sy] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=g(x+sx,y),ny=g(x,y+sy);if(!softPair(a,nx)||ny!==nx)continue;
      const r=(4+Math.floor(h2(x+sx,y+sy,65)*3))*K,ox=sx>0?X+T2-r:X+r-1,oy=sy>0?Y+T2-r:Y+r-1;
      for(let j=0;j<r;j++)for(let i=0;i<r;i++){const px=ox+sx*i,py=oy+sy*j;if(i*i+j*j<=(r-1)*(r-1)+h2(px,py,66)*4*K)continue;cp(px,py,px+sx*8*K,py)}}}
  c.putImageData(id,0,0)}
function* hdGroundJob(){
  const mw=M.w*T,mh=M.h*T,W2=mw*2,H2=mh*2,out=[];const [sc,sx]=mk(mw,mh);drawGroundStatics(sx);const st=sc2xCv(sc);let base=null;
  for(let f=0;f<3;f++){const [cvs,c]=mk(W2,H2),id=c.createImageData(W2,H2),d=id.data;
    if(!base){for(let v=0;v<H2;v++){GS=2;try{const gy=v/2-.25;for(let u=0;u<W2;u++){const col=gpix(u/2-.25,gy,0),i=(v*W2+u)*4;d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];d[i+3]=255}}finally{GS=1}if(v%4===3)yield}base=new Uint8ClampedArray(d)}
    else{d.set(base);let any=false;for(let ty=0;ty<M.h;ty++){for(let tx=0;tx<M.w;tx++){if(GT[ty][tx]!=='~')continue;any=true;GS=2;
          try{for(let v=ty*32;v<ty*32+32;v++)for(let u=tx*32;u<tx*32+32;u++){const col=gpix(u/2-.25,v/2-.25,f),i=(v*W2+u)*4;d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2]}}finally{GS=1}}yield}
      if(!any){out.push(out[0]);continue}}
    c.putImageData(id,0,0);hdSoften(cvs,2);c.drawImage(st,0,0);out.push(cvs);yield}
  return out}
let HDG=null;   // {L: the LAYERS array it was made from, c: [2x canvases], job}
function hdGround(wf){if(HDK<2||!M||M.world||!LAYERS||!LAYERS[wf])return null;
  if(!HDG||HDG.L!==LAYERS)HDG={L:LAYERS,c:null,ms:0,job:hdGroundJob()};
  if(!HDG.c&&HDG.job){const t0=performance.now();try{let r;do r=HDG.job.next();while(!r.done&&performance.now()-t0<8);HDG.ms+=performance.now()-t0;if(r.done){HDG.c=r.value;HDG.job=null}}catch(e){console.error(e);HDG.job=null;HDG.c=[]}}
  return HDG.c&&HDG.c[wf]||null}
{const old=hdGroundOverlay;hdGroundOverlay=function(c,wf,cx,cy){const g=hdGround(wf);
  if(!g)return M.world?old.apply(this,arguments):undefined;
  const sx=Math.max(0,cx),sy=Math.max(0,cy-VY),w=Math.min(LAYERS[wf].width-sx,LW+4),h=Math.min(LAYERS[wf].height-sy,LH+4);
  if(w>0&&h>0)c.drawImage(g,sx*2,sy*2,w*2,h*2,sx-cx,sy-cy+VY,w,h)}}
/* Chapter 9: cold light underground, green once he is gone */
{const old=hdGroundOverlay;hdGroundOverlay=function(c,wf,cx,cy){const r=old.apply(this,arguments);if(GROUNDFX[CUR])GROUNDFX[CUR](c,cx,cy,wf);if(CUR.startsWith('c9_')){c.save();c.globalCompositeOperation='multiply';c.fillStyle=S.flags.free9?'#a8d8a0':CUR==='c9_corazon'?'#86ccd0':'#9cb8dc';c.fillRect(0,0,LW,LH);c.restore()}return r}}
