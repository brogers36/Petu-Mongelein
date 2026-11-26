/* ---------- the cast, drawn from the hand-made sprite sheets (src/sheets.js, built by tools/sheets_pm.py) ----------
   map walking frames, dialogue portraits, cutscene figures, the party's battle poses, the dog and the companions.
   Every caller keeps its own movement and timing; only the pictures change. Looks without a sheet keep the old sprites. */
const SHC={};
function shFrame(look,kind,i){
  const d=SHEETS[look];if(!d||!d[kind])return null;const fs=d[kind],n=((i|0)%fs.length+fs.length)%fs.length,key=look+'|'+kind+'|'+n;
  if(SHC[key])return SHC[key];
  const rows=fs[n],h=rows.length,w=rows[0].length,[cv,c]=mk(w,h),img=c.createImageData(w,h),o=img.data,rgb={};
  for(const ch in d.pal){const hx=d.pal[ch];rgb[ch]=[parseInt(hx.slice(1,3),16),parseInt(hx.slice(3,5),16),parseInt(hx.slice(5,7),16)]}
  for(let y=0;y<h;y++){const r=rows[y];for(let x=0;x<w;x++){const ch=r[x];if(ch==='.')continue;const q=(y*w+x)*4,v=rgb[ch];o[q]=v[0];o[q+1]=v[1];o[q+2]=v[2];o[q+3]=255}}
  c.putImageData(img,0,0);return SHC[key]=cv}
function shDir(look,pre,dir,fr){const right=dir==='right',d=right?'left':dir,k=pre+(d==='left'||d==='up'?d:'down');
  const cv=shFrame(look,k,fr);if(!cv)return null;if(!right)return cv;const key=look+'|'+k+'|R'+fr;return SHC[key]||(SHC[key]=mirror(cv))}
/* map walking sprite (feet on the tile's bottom row; drawChar centres it on the tile) */
{const old=ctCharSprite;ctCharSprite=function(look,dir,fr,seated){if(!seated&&SHEETS[look])return shDir(look,'m_',dir,fr);return old(look,dir,fr,seated)}}
/* cutscene figure on a 54x96 canvas */
{const old=ctCharSprite2x;ctCharSprite2x=function(look,dir,fr){const d=SHEETS[look];if(d&&d.c_down)return shDir(look,'c_',dir,fr);return old(look,dir,fr)}}
/* the party's battle poses and the companions go into SPR2, where the battle code already looks for them */
for(const id in MEMBERS){const lk=MEMBERS[id].look,d=SHEETS[lk];if(d&&d.bat)SPR2['hero_'+lk]={pal:d.pal,f:d.bat,big:1,aura:0,hand:1}}
for(const t of ['pudu','chine','pangi','namku']){const d=SHEETS['pet_'+t];if(d){const e={pal:d.pal,f:d.pet,big:1,aura:0,hand:1};SPR2[t]=e;SPR2[t+'@b']=e}}
/* the dog: front, back and side views */
{const old=dogSprite;dogSprite=function(fr,dir){if(SHEETS.dog)return shDir('dog','m_',dir||'left',fr);return old(fr,dir)}}
/* the human foes, repainted from the sheets by tools/foes_pm.py: the guards and the worker stand in the party's
   battle slot format (mirrored to face the party); the two bosses keep their glow and their small map-size version */
for(const lk of ['guardia','guardia2','operario']){const d=SHEETS['foe_'+lk];if(d)SPR2['hero_'+lk]={pal:d.pal,f:d.bat,big:1,aura:0,hand:1}}
for(const t of ['ruperto','taladra']){const d=SHEETS['foe_'+t];if(!d)continue;const aura=(SPR2[t]&&SPR2[t].aura)||0;
  SPR2[t]={pal:d.pal,f:d.small,big:2,aura,hand:1};SPR2[t+'@b']={pal:d.pal,f:d.big,big:1,aura,hand:1}}
