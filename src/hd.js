/* ============================================================
   PETU MONGELEIÑ · THE OVERWORLD AT TWICE THE DETAIL (Dec 2026)
   Brandon: "update all the graphics and sprites so they are of the same quality as Kuyfi and Kewün Newen".
   The same approach as Kewün Newen's src/hd.js (from Kuyfi Mapu): the map frame is drawn at 2x (setHD, src/core1.js)
   and anything that has twice the detail is drawn at half its pixel size, in the same place and at the same size:
   1) People: the walk frames cut at 2x from the same Gemini sheets (OWHD, src/owhd.js, tools/hd_people.py).
   2) Wekufü and machines on the map: drawn from their battle art (FOEART) instead of the small map pair.
   3) Ground: enlarged with Scale2x (a pixel-art 2x that rounds every diagonal step), in chunks made as they come into
      view, so even the long world map never needs one huge canvas.
   4) Objects: Kewün/Kuyfi's Gemini 2x drawings where Petu draws the same object (the koyam, lafken, mawida and
      trees (not the pewen, which Petu draws larger), the rocks, the rukas, the bushes, the board: src/landart.js, KYLAND), everything else through Scale2x.
   ============================================================ */
function HD_ON(){return true}
/* ---------- Scale2x ---------- */
function sc2xData(s,w,h){const o=new Uint8ClampedArray(w*h*16),px=(x,y)=>{x=x<0?0:x>=w?w-1:x;y=y<0?0:y>=h?h-1:y;return (y*w+x)*4},
  eq=(i,j)=>s[i]===s[j]&&s[i+1]===s[j+1]&&s[i+2]===s[j+2]&&s[i+3]===s[j+3],W2=w*2,
  put=(X,Y,i)=>{const q=(Y*W2+X)*4;o[q]=s[i];o[q+1]=s[i+1];o[q+2]=s[i+2];o[q+3]=s[i+3]};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const E=px(x,y),B=px(x,y-1),D=px(x-1,y),F=px(x+1,y),H=px(x,y+1);let e0=E,e1=E,e2=E,e3=E;
    if(!eq(B,H)&&!eq(D,F)){if(eq(D,B))e0=D;if(eq(B,F))e1=F;if(eq(D,H))e2=D;if(eq(H,F))e3=F}
    put(2*x,2*y,e0);put(2*x+1,2*y,e1);put(2*x,2*y+1,e2);put(2*x+1,2*y+1,e3)}
  return o}
function sc2xCv(src){const w=src.width,h=src.height;if(!w||!h)return src;let s;
  try{if(src.getContext)s=src.getContext('2d').getImageData(0,0,w,h).data;else{const [a,ac]=mk(w,h);ac.drawImage(src,0,0);s=ac.getImageData(0,0,w,h).data}}catch(e){return src}
  const [o,oc]=mk(w*2,h*2),od=oc.createImageData(w*2,h*2);od.data.set(sc2xData(s,w,h));oc.putImageData(od,0,0);return o}
/* ---------- 1) people ---------- */
const OWHDI={};
/* each character is one picture with its frames side by side (tools/hd_people.py); they are cut out once it has loaded */
function owhd(look){if(typeof OWHD==='undefined'||!OWHD[look])return null;let q=OWHDI[look];
  if(!q){q=OWHDI[look]={im:new Image(),f:null};q.im.src=OWHD[look].s}
  if(!q.f){if(!q.im.complete||!q.im.naturalWidth)return null;q.f={};const cut={};
    for(const d in OWHD[look].f)q.f[d]=OWHD[look].f[d].map(([x,w,h])=>{if(!cut[x]){const [cv,c]=mk(w,h);c.drawImage(q.im,x,0,w,h,0,0,w,h);cut[x]=cv}return cut[x]})}
  return q.f}
{const _dc=drawChar;drawChar=function(c,look,x,y,dir,fr,seated){
  if(c!==lx||HDK<2||seated)return _dc.apply(this,arguments);
  const q=owhd(look);if(!q)return _dc.apply(this,arguments);
  const d=dir==='right'?'left':(q[dir]?dir:'down'),flip=dir==='right',f=(fr|0)%4,i=[0,1,0,2][f]===0?0:f,im=q[d][i];
  if(!im)return _dc.apply(this,arguments);
  const w=im.width/2,h=im.height/2,X=Math.round((x+9-w/2)*2)/2,Y=y+16-h;
  ell(c,x+9,y+15,8,2.8,'rgba(16,26,12,.22)');ell(c,x+9,y+15,5.5,1.9,'rgba(0,6,20,.32)');
  if(flip){c.save();c.translate(X+w,Y);c.scale(-1,1);c.drawImage(im,0,0,w,h);c.restore()}else c.drawImage(im,X,Y,w,h)}}
/* preload every look's frames shortly after start, so nobody pops from 1x to 2x on the first screen */
setTimeout(()=>{if(typeof OWHD!=='undefined')for(const k in OWHD)owhd(k)},300);
/* ---------- 2) wekufü and machines on the map ---------- */
const FOEHDC={};
function drawFoeMap(c,cvs,t,fr,X,Y){
  if(HDK<2||typeof FOEART==='undefined'||!FOEART[t]||FOEART[t].aura||!SPR2['fa_'+t])return c.drawImage(cvs,X,Y);
  const key=t+'_'+fr+'_'+cvs.width+'x'+cvs.height;let hd=FOEHDC[key];
  if(!hd){const b=tplCanvas('fa_'+t,fr%2,1),W2=cvs.width*2,H2=cvs.height*2,k=Math.min(W2/b.width,H2/b.height),w=Math.round(b.width*k),h=Math.round(b.height*k);
    const [cv,cc]=mk(W2,H2);cc.imageSmoothingEnabled=true;cc.imageSmoothingQuality='high';cc.drawImage(b,Math.round((W2-w)/2),H2-h,w,h);
    const d=cc.getImageData(0,0,W2,H2),a=d.data;for(let p=3;p<a.length;p+=4)a[p]=a[p]>110?255:0;cc.putImageData(d,0,0);hd=FOEHDC[key]=cv}
  c.drawImage(hd,X,Y,cvs.width,cvs.height)}
/* ---------- 3) the ground, in 2x chunks ---------- */
const GCH=128,GCACHE=new Map();let GSRC=null,GSRCD=null;
function hdChunk(L,wf,i,j){const key=wf+':'+i+':'+j;let ch=GCACHE.get(key);if(ch){GCACHE.delete(key);GCACHE.set(key,ch);return ch}
  if(hdChunk.budget<=0)return null;hdChunk.budget--;
  if(GSRC!==L){GSRC=L;GSRCD=new Map()}
  let sd=GSRCD.get(wf);if(!sd){const cv=LAYERS[wf];try{sd={d:cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,w:cv.width,h:cv.height}}catch(e){return null}GSRCD.set(wf,sd)}
  const x0=i*GCH-1,y0=j*GCH-1,w=GCH+2,h=GCH+2,s=new Uint8ClampedArray(w*h*4);
  for(let y=0;y<h;y++){const yy=Math.max(0,Math.min(sd.h-1,y0+y));for(let x=0;x<w;x++){const xx=Math.max(0,Math.min(sd.w-1,x0+x)),a=(yy*sd.w+xx)*4,b=(y*w+x)*4;s[b]=sd.d[a];s[b+1]=sd.d[a+1];s[b+2]=sd.d[a+2];s[b+3]=sd.d[a+3]}}
  const o=sc2xData(s,w,h),[cv,cc]=mk(GCH*2,GCH*2),id=cc.createImageData(GCH*2,GCH*2);
  for(let y=0;y<GCH*2;y++)id.data.set(o.subarray(((y+2)*w*2+2)*4,((y+2)*w*2+2+GCH*2)*4),y*GCH*2*4);
  cc.putImageData(id,0,0);GCACHE.set(key,cv);while(GCACHE.size>90)GCACHE.delete(GCACHE.keys().next().value);return cv}
function hdGroundOverlay(c,wf,cx,cy){
  const L=LAYERS;if(!L||!L[wf])return;if(GSRC!==L){GCACHE.clear();GSRC=null}
  hdChunk.budget=3;   // at most three new chunks a frame: entering a map, the classic ground shows for a moment
  const i0=Math.max(0,Math.floor(cx/GCH)),j0=Math.max(0,Math.floor((cy-VY)/GCH)),i1=Math.floor((cx+LW)/GCH),j1=Math.floor((cy-VY+LH)/GCH),mw=L[wf].width,mh=L[wf].height;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(i*GCH>=mw||j*GCH>=mh)continue;const ch=hdChunk(L,wf,i,j);if(!ch)continue;
    const w=Math.min(GCH,mw-i*GCH),h=Math.min(GCH,mh-j*GCH);c.drawImage(ch,0,0,w*2,h*2,i*GCH-cx,j*GCH-cy+VY,w,h)}}
/* ---------- 4) objects ---------- */
{const _t=treeCanvas;treeCanvas=function(v,style){const cv=_t.apply(this,arguments);if(cv&&!cv._lk)cv._lk='tree_'+(style||'lafken')+'_'+v;return cv}}
{const _r=rockCanvas;rockCanvas=function(v){const cv=_r.apply(this,arguments);if(cv&&!cv._lk)cv._lk='rock_'+v;return cv}}
{const _k=kulonCanvas;kulonCanvas=function(v){const cv=_k.apply(this,arguments);if(cv&&!cv._lk)cv._lk='kulon_'+v;return cv}}
{const _p=pickCanvas;pickCanvas=function(style,v){const cv=_p.apply(this,arguments);if(cv&&!cv._lk)cv._lk='pick_'+style+'_'+v;return cv}}
{const _b=boardCanvas;boardCanvas=function(){const cv=_b.apply(this,arguments);if(cv&&!cv._lk)cv._lk='board';return cv}}
{const _k=rukaCanvas;rukaCanvas=function(bw,bh){const r=_k.apply(this,arguments);if(r&&r.cvs&&!r.cvs._lk)r.cvs._lk='ruka_'+bw+'x'+bh;return r}}
const HDP=new WeakMap(),KYLANDI={};
function kyLandIm(k){if(typeof KYLAND==='undefined'||!k||!KYLAND[k])return null;let i=KYLANDI[k];if(!i){i=KYLANDI[k]=new Image();i.src=KYLAND[k]}return i.complete&&i.naturalWidth?i:null}
setTimeout(()=>{if(typeof KYLAND!=='undefined')for(const k in KYLAND)kyLandIm(k)},500);
function drawProp(c,cv,X,Y){
  if(HDK<2||!cv||!cv.width)return c.drawImage(cv,X,Y);
  const g=cv._lk&&!/^tree_pewen/.test(cv._lk)&&kyLandIm(cv._lk);   // Petu's pewen are its own, larger drawing: they go through Scale2x
  if(g){const w=g.naturalWidth/2,h=g.naturalHeight/2;c.drawImage(g,Math.round((X+cv.width/2-w/2)*2)/2,Y+cv.height-h,w,h);return}
  let q=HDP.get(cv);if(!q){q=sc2xCv(cv);HDP.set(cv,q)}
  c.drawImage(q,X,Y,cv.width,cv.height)}
/* ---------- 5) battles at 2x: the foes and the party from the same Gemini sheets cut at twice the scale (BTHD, src/bthd.js,
   tools/hd_battle.py). A 1x frame made by tplCanvas carries its 2x twin (_hd2); whenever the 2x frame buffer draws a canvas
   that has one, at its own size and place, the twin is drawn instead. Composites made off-screen keep the 1x art. ---------- */
const BTHDI={};
function bthdIm(key,fr){if(typeof BTHD==='undefined'||!BTHD[key])return null;let q=BTHDI[key];if(!q)q=BTHDI[key]=BTHD[key].map(u=>{const i=new Image();i.src=u;return i});
  const i=q[fr];return i&&i.complete&&i.naturalWidth?i:null}
setTimeout(()=>{if(typeof BTHD!=='undefined')for(const k in BTHD)BTHD[k].forEach((_,f)=>bthdIm(k,f))},800);
{const _tc=tplCanvas;tplCanvas=function(key,fr,k){const cv=_tc.apply(this,arguments);
  if(cv&&!cv._hd2&&(k===1||k===undefined)&&typeof BTHD!=='undefined'&&BTHD[key]){const im=bthdIm(key,fr);if(im)cv._hd2=im}return cv}}
/* the ones with a glow (Fotra Ruperto, Plastiko Filu, Trufken Fücha) are put together off-screen: their twin gets the same glow */
{const old=enemyCanvas;enemyCanvas=function(t,size,fr,noaura){const cv=old.apply(this,arguments);
  if(cv&&!cv._hd2&&!noaura&&FOEART[t]&&FOEART[t].aura&&size>=ET[t].bs){const im=bthdIm('fa_'+t,fr%4);if(im){const [h,c]=mk(cv.width*2,cv.height*2),a=FOEART[t].aura;
    for(const [r,al] of [[1,.10],[.8,.12],[.6,.14]]){c.fillStyle='rgba('+a+','+al+')';c.beginPath();c.ellipse(cv.width,cv.height*.9,cv.width*r,cv.height*r,0,0,6.283);c.fill()}
    c.drawImage(im,12,12);cv._hd2=h}}
  else if(cv&&!cv._hd2&&ET[t]&&ET[t].look&&BTHD['hero_'+ET[t].look]){const im=bthdIm('hero_'+ET[t].look,fr%4);if(im)cv._hd2=mirror(im)}   /* the guards and workers, turned to face the party */
  return cv}}
{const DI=CanvasRenderingContext2D.prototype.drawImage;
 CanvasRenderingContext2D.prototype.drawImage=function(src,a,b,c2,d){
   if(this===lx&&HDK>1&&src&&src._hd2&&(arguments.length===3||arguments.length===5))
     return DI.call(this,src._hd2,a,b,arguments.length===5?c2:src.width,arguments.length===5?d:src.height);
   return DI.apply(this,arguments)}}
