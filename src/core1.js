/* ============================================================
   Petu Mongeleiñ · engine forked from Kewün ñi Newen
   ============================================================ */
const W=512,H=448,LW=256,LH=224,T=16,VY=0,VH=LH;
const cv=document.getElementById('cv'),ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=false;
const LO=document.createElement('canvas');LO.width=LW;LO.height=LH;const lx=LO.getContext('2d');lx.imageSmoothingEnabled=false;
const $=id=>document.getElementById(id);
const CT=true;
const SAVE_KEY='petu_mongelein_v1'+(window.KEWUN_MASTER?'_maestro':''),MUTE_KEY='petu_mongelein_mute';
let LANG='none',S=null,mode='title',frame=0,active=null,grace=0,fade=0,HERO='millaray';
const rnd=n=>Math.floor(Math.random()*n);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* gloss: 'none' (Mapudungun only, the default) or 'es' (Spanish gloss under every line) */
const glossOn=()=>(S?S.gloss:LANG)==='es';
const OUTBG={coast:1,field:1,forest:1};
/* day and night: a 12-minute cycle of play time (S.wtime counts map frames) */
function dayPhase(){
  const CYC=43200,t=(((S&&S.wtime)||0)%CYC)/CYC;
  const ramp=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
  let dark=0,warm=0,name='day';
  if(t<.60){name='day'}
  else if(t<.70){name='dusk';warm=.14*ramp(.60,.66);dark=.34*ramp(.63,.70)}
  else if(t<.92){name='night';dark=.34;warm=0}
  else{name='dawn';dark=.34*(1-ramp(.92,.97));warm=.12*(1-ramp(.95,1))}
  return {name,dark,warm,t}}
function dayTint(c,h){
  if(!M||!OUTBG[M.bg])return;h=h||LH;
  const d=dayPhase();if(!d.dark&&!d.warm)return;
  if(d.warm){c.fillStyle='rgba(255,150,70,'+d.warm.toFixed(3)+')';c.fillRect(0,0,LW,h)}
  if(d.dark){c.fillStyle='rgba(8,14,42,'+d.dark.toFixed(3)+')';c.fillRect(0,0,LW,h);
    c.fillStyle='rgba(4,6,24,'+(d.dark*.5).toFixed(3)+')';c.fillRect(0,0,LW,34)}
}
function G(o){if(!o||!glossOn())return'';return o.es||''}
const gl=s=>glossOn()?s:'';
const h2=(x,y,s)=>{let n=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul((s|0)+7,982451653))|0;n=Math.imul(n^(n>>>13),1274126177);n^=n>>>16;return (n>>>0)/4294967296};
const hexRGB=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const leadFem=()=>!!(S&&MEMBERS[S.party[0]].fem);
const GA=(m,f)=>leadFem()?f:m;
const addr=npcFem=>leadFem()||npcFem?'lamngen':'peñi';
