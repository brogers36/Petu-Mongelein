/* ============================================================
   BOOT
   ============================================================ */
function fit(){
  const pad=matchMedia('(hover:hover) and (pointer:fine)').matches?60:14;
  const s=Math.max(1,Math.min((innerWidth-12)/256,(innerHeight-pad)/224));
  const si=s>=2?Math.floor(s*2)/2:s;$('screen').style.setProperty('--s',si);setBacking(si);
}
addEventListener('resize',fit);fit();
const sv=loadSave();if(sv)$('bCont').style.display='';
function updLang(){$('copy').textContent='© 2026 Brandon M. A. Rogers · Todos los derechos reservados. Prohibido usar este sitio para entrenar inteligencia artificial.';$('bLang').textContent=LANG==='es'?'Glosa: castellano':'Glosa: ngelay (solo mapudungun)';$('skip').textContent='Wüñon ▶▶'}
$('bLang').onclick=()=>{LANG=LANG==='es'?'none':'es';updLang()};
$('bMus').onclick=()=>toggleMute();
$('bMus').textContent=AU.muted?'♪ Ül: ngelay':'♪ Ül: müley';$('pN').textContent=AU.muted?'♪×':'♪';
for(const [id,lk] of [['hK','kallfuray'],['hN','nawel'],['hR','rayen']]){const cvs=$(id).querySelector('canvas'),c=cvs.getContext('2d');c.imageSmoothingEnabled=false;
  let t=0;setInterval(()=>{t++;c.clearRect(0,0,32,48);c.drawImage(ctCharSprite(lk,'down',Math.floor(t)%4),0,0,18,32,4,0,27,48)},180)}
$('title').addEventListener('pointerdown',()=>{auInit();if(!AU.name)playSong('intro')});
/* saves made before Pikunmapu (Dec 2026) was added on top of the world map: move their world positions down */
function worldMigrate(sv){if(sv.wn)return;const N=72;
  if(sv.map==='wallmapu')sv.y+=N;if(sv.save&&sv.save.map==='wallmapu')sv.save.y+=N;
  const f={};for(const k in sv.flags||{}){const m=k.match(/^t:wallmapu:(\d+),(\d+)$/);f[m?'t:wallmapu:'+m[1]+','+(+m[2]+N):k]=sv.flags[k]}sv.flags=f;sv.wn=1}
playSong('intro');
$('bNew').onclick=()=>{auInit();S=newState();S.gloss=LANG;$('title').style.display='none';startCut()};
$('bCont').onclick=()=>{
  auInit();const sv=loadSave();if(!sv)return;worldMigrate(sv);if(!sv.roster)sv.roster=(sv.party||[]).slice();if(sv.party&&sv.party.length>PARTYMAX)sv.party=sv.party.slice(0,PARTYMAX);
  S=Object.assign(newState(),sv);for(const k in ITEMS)if(S.items[k]===undefined)S.items[k]=0;S.gloss=LANG;S.pw={speed:0,pewen:0,gold:0};$('title').style.display='none';mode='map';AU.name=null;loadMap(MAPS[S.map]?S.map:'ruka',S.x,S.y);
};
if(CT){const st=document.createElement('style');st.textContent=`.box{background:linear-gradient(180deg,#5a6a9e 0%,#2a3468 50%,#141a3c 100%)!important;border:3px solid #e8ecf8!important;border-radius:4px!important;box-shadow:inset 0 0 0 1px #9aa2c8,inset -2px -2px 0 1px #5a5e74,0 0 0 2px #000!important}
.opt{background:linear-gradient(#3a4680,#1e2652)!important;border:2px solid #8890b8!important}.opt.sel{border-color:#fff!important;background:linear-gradient(#5a68b0,#2e3a78)!important}.opt.sel .om::before{content:'▶ ';color:#ffe060}
#dlg .who{color:#ffe890!important}`;document.head.appendChild(st);}
updLang();
requestAnimationFrame(loop);
</script>
</body>
</html>
