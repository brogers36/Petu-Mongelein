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
