/* ============================================================
   GRAPHICS POLISH: overworld props get the same 3D repaint as characters and creatures
   (ported from Kewün ñi Newen)
   ============================================================ */
(function(){
  const P2={};
  const wrap=(name,opt,keyf)=>{const f=window[name];if(typeof f!=='function')return;
    window[name]=function(){const k=name+':'+(keyf?keyf.apply(null,arguments):[...arguments].join(','));if(P2[k])return P2[k];const r=f.apply(this,arguments);
      if(r&&r.cvs){return P2[k]=Object.assign({},r,{cvs:repaintSmall(r.cvs,opt)})}
      return P2[k]=r&&r.getContext?repaintSmall(r,opt):r}};
  wrap('rockCanvas',{amp:1,capG:5,capP:4});
  wrap('kulonCanvas',{amp:.8,capG:6});
  wrap('pickCanvas',{amp:.8});
  wrap('rukaCanvas',{amp:.75,capG:10,capP:6,lift:.2});
  wrap('boardCanvas',{amp:.8});
  wrap('potCanvas',{amp:.8});
  wrap('loomCanvas',{amp:.8});
  wrap('sbtCanvas',{amp:.6});
  wrap('burntTree',{amp:.8,capG:5,capP:3});
  wrap('pineTree',{amp:.7,capG:6,capP:4,lift:.2});
  const DYNP=new Set(['C','K','B','L','H','N','J','I','G','O','Q','q','S','E','D','P','k','g','p','m']);
  const fdyn=window.dynCanvas;if(typeof fdyn==='function'){const DC={};
    window.dynCanvas=function(ch,f){if(!DYNP.has(ch))return fdyn(ch,f);const k=ch+'|'+f;if(DC[k])return DC[k];return DC[k]=repaintSmall(fdyn(ch,f),{amp:.85,capG:5,capP:4})}}
})();
/* front-view characters at double resolution, for cutscenes and portraits */
function ctCharSprite2x(look,dir,fr){const key='X2'+look+dir+fr;if(CCACHE[key])return CCACHE[key];
  return CCACHE[key]=repaintSmall(scale2xCanvas(ctCharSpriteRaw(look,dir,fr,false)),{amp:.95,capG:9,capP:5,lift:.14,sh:.7})}
/* battle-size party member at 1.5x: scale2x (smooth diagonals) with side-view feet, every fourth row and column
   dropped, then the 3D repaint at that resolution, so the shading is drawn at the size it is shown */
function ctCharSpriteMid(look,dir,fr){const key='MID'+look+dir+fr;if(CCACHE[key])return CCACHE[key];
  if(dir==='left'&&typeof SPR2!=='undefined'&&SPR2['hero_'+look])return CCACHE[key]=tplCanvas('hero_'+look,fr%4,1);   // hand-painted party member
  const raw=ctCharSpriteRaw(look,dir==='left'?'right':dir,fr,false),big=withFeet(scale2xCanvas(raw),fr),w=big.width,h=big.height;
  const keep=n=>[...Array(n).keys()].filter(i=>i%4!==3),xs=keep(w),ys=keep(h),a=big.getContext('2d').getImageData(0,0,w,h).data;
  const [cv,c]=mk(xs.length,ys.length),img=c.createImageData(xs.length,ys.length),o=img.data;
  ys.forEach((y,j)=>xs.forEach((x,i)=>{const q=(y*w+x)*4,t=(j*xs.length+i)*4;o[t]=a[q];o[t+1]=a[q+1];o[t+2]=a[q+2];o[t+3]=a[q+3]}));
  c.putImageData(img,0,0);let out=cv;if(dir==='left')out=mirror(out);
  return CCACHE[key]=repaintSmall(out,{amp:.95,capG:7,capP:4,lift:.14,sh:.7})}
