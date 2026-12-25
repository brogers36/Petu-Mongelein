/* ============================================================
   TOWNS, STREETS AND GREENERY AT FULL DETAIL (Dec 22, 2026, Brandon: upgrade the environmental, structural and NPC graphics)
   1) Structures: houses, apartment blocks, public buildings, church, stalls... painted at 2x, like the people and the trees.
      Each picture has a 1x canvas (its size and place on the map) and a 2x twin, handed to src/hd.js through HDP.
   2) Streets: asphalt with pavements, kerbs, lane lines and crossings instead of plain slabs; paved plazas; tree pits.
   3) Greenery: wild flowers, ferns, tufts, shells and driftwood on open ground; gardens by the houses; trees in blossom.
   4) Night: street lamps and house windows light up.
   5) People: the towns are peopled with the new looks of tools/townsfolk.py.
   Nothing here changes where one can walk.
   ============================================================ */
const hiC=(w,h,fn,win)=>{const [hi,c]=mk(w*2,h*2);fn(c,w*2,h*2);const [lo,l]=mk(w,h);l.imageSmoothingEnabled=true;l.drawImage(hi,0,0,w,h);HDP.set(lo,hi);if(win)lo._win=win;return lo};
const mixc=(a,b,t)=>{const p=q=>{const n=parseInt(q.slice(1),16);return [n>>16,(n>>8)&255,n&255]},A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.max(0,Math.min(255,Math.round(v+(B[i]-v)*t))).toString(16).padStart(2,'0')).join('')};
const lit_=(c,t)=>mixc(c,'#fff6dc',t),drk=(c,t)=>mixc(c,'#141028',t),INK='#1a141c';
/* a wall panel: lit from the left, darker to the right and at the foot, with a little grain */
function wall2(c,x,y,w,h,col,kind,sd){
  R(c,x,y,w,h,col);
  if(kind==='tabla')for(let j=0;j<h;j+=5){R(c,x,y+j,w,1,lit_(col,.22));R(c,x,y+j+4,w,1,drk(col,.24));for(let i=(j*7+sd)%23;i<w;i+=29)R(c,x+i,y+j+1,1,3,drk(col,.16))}
  else if(kind==='tejuela')for(let j=0;j<h;j+=6)for(let i=-((j/6)%2)*4;i<w;i+=8){const a=Math.max(0,i),b=Math.min(w,i+8),q=h2(i+sd,j,81);if(b<=a)continue;R(c,x+a,y+j,b-a,5,q<.3?drk(col,.12):q>.75?lit_(col,.12):col);R(c,x+a,y+j+5,b-a,1,drk(col,.36));if(i>=0)R(c,x+i,y+j,1,6,drk(col,.28))}
  else if(kind==='ladrillo')for(let j=0;j<h;j+=4)for(let i=-((j/4)%2)*4;i<w;i+=8){const a=Math.max(0,i),b=Math.min(w,i+7),q=h2(i+sd,j,82);if(b>a)R(c,x+a,y+j,b-a,3,q<.35?drk(col,.14):q>.8?lit_(col,.16):col);R(c,x,y+j+3,w,1,mixc(col,'#d8cbb8',.42))}
  else{for(let k=0;k<w*h/46;k++){const a=h2(k,sd,83),b=h2(k,sd,84);R(c,x+a*w,y+b*h,2,1,h2(k,sd,85)<.5?lit_(col,.12):drk(col,.08))}}
  c.fillStyle='rgba(20,14,40,.13)';c.fillRect(x+w-Math.min(10,w>>2),y,Math.min(10,w>>2),h);c.fillStyle='rgba(20,14,40,.10)';c.fillRect(x,y+h-7,w,7);c.fillStyle='rgba(255,246,214,.12)';c.fillRect(x,y,3,h)}
/* a window: frame, panes with a reflection, curtains, a sill and sometimes flowers */
function win2(c,x,y,w,h,o={}){const fr=o.fr||'#f2ecdc';R(c,x-3,y-3,w+6,h+6,INK);R(c,x-2,y-2,w+4,h+4,fr);R(c,x-2,y+h+1,w+4,1,drk(fr,.25));R(c,x,y,w,h,'#2c4460');
  for(let j=0;j<h;j++)R(c,x,y+j,w,1,mixc('#8fc0d8','#35587c',j/h));for(let k=0;k<w;k+=2)R(c,x+k,y+Math.max(0,(w-k)*.5|0),1,2,'#c8e6f0');
  if(o.cur){const q=o.cur;R(c,x,y,Math.max(2,w>>2),h,q);R(c,x+w-Math.max(2,w>>2),y,Math.max(2,w>>2),h,q);R(c,x+Math.max(2,w>>2)-1,y,1,h,drk(q,.25));R(c,x+w-Math.max(2,w>>2),y,1,h,drk(q,.25));R(c,x,y,w,2,lit_(q,.2))}
  if(w>9)R(c,x+(w>>1),y,1,h,fr);if(h>11)R(c,x,y+(h>>1),w,1,fr);R(c,x-4,y+h+2,w+8,2,INK);R(c,x-3,y+h+2,w+6,1,lit_(fr,.3));
  if(o.flor){R(c,x-3,y+h+2,w+6,5,INK);R(c,x-2,y+h+3,w+4,3,'#8a4a2a');for(let i=0;i<w+2;i+=3){R(c,x-1+i,y+h-1+(i%2),3,3,'#3f8a3c');R(c,x-1+i,y+h-2+(i%2),2,2,['#e84a5a','#f6c83c','#f4f0f4','#d86ac0'][(i/3+o.flor)%4|0])}}}
function door2(c,x,y,w,h,col){R(c,x-2,y-2,w+4,h+2,INK);R(c,x-1,y-1,w+2,h+1,'#efe6d2');R(c,x,y,w,h,col);R(c,x,y,1,h,lit_(col,.3));R(c,x+w-1,y,1,h,drk(col,.3));R(c,x+2,y+3,w-4,(h>>1)-5,drk(col,.22));R(c,x+3,y+4,w-6,(h>>1)-7,'#7fb0c8');R(c,x+2,y+(h>>1)+1,w-4,(h>>1)-4,drk(col,.2));R(c,x+3,y+(h>>1)+2,w-6,(h>>1)-6,lit_(col,.08));R(c,x+w-4,y+(h>>1)-1,2,2,'#f0d070');R(c,x-4,y+h-1,w+8,3,INK);R(c,x-3,y+h-1,w+6,2,'#b4aca0')}
/* roofs seen from the front, slope rising away: corrugated zinc or clay tiles */
function roof2(c,x,y,w,h,col,kind,sd,inset=.5){for(let j=0;j<h;j++){const k=Math.round((h-j)*inset),t=j/h;let q=mixc(lit_(col,.16),drk(col,.12),t);R(c,x+k-1,y+j,w-2*k+2,1,INK);R(c,x+k,y+j,w-2*k,1,q)}
  if(kind==='teja')for(let j=2;j<h;j+=6)for(let i=0;i<w;i+=6){const k=Math.round((h-j)*inset),a=i+((j/6|0)%2)*3;if(a<k+1||a+5>w-k)continue;R(c,x+a,y+j+4,5,1,drk(col,.42));R(c,x+a,y+j,1,4,drk(col,.26));R(c,x+a+1,y+j,2,3,lit_(col,h2(a+sd,j,86)*.3))}
  else for(let i=2;i<w;i+=5){for(let j=1;j<h-1;j++){const k=Math.round((h-j)*inset);if(i<k+1||i>w-k-3)continue;R(c,x+i,y+j,1,1,lit_(col,.36));R(c,x+i+2,y+j,1,1,drk(col,.3))}if(h2(i,sd,87)<.16)R(c,x+i,y+(h>>1),4,3,mixc(col,'#a4602c',.5))}
  const kt=Math.round(h*inset);R(c,x+kt-2,y-2,w-2*kt+4,3,INK);R(c,x+kt-1,y-1,w-2*kt+2,1,lit_(col,.45));R(c,x-2,y+h-1,w+4,5,INK);R(c,x-1,y+h,w+2,2,lit_(col,.3));R(c,x-1,y+h+2,w+2,1,drk(col,.3))}
const HW={tabla:['#e6d6b4','#9cc0cc','#d4a868','#a4c49c','#dc9c8c','#8c9cc0','#ece8dc','#c86a54','#d8b84c'],tejuela:['#a8744c','#8c6a54','#c4925c','#7c7468'],ladrillo:['#b4583c','#a4503c','#c07850'],estuco:['#eadcc0','#e4b48c','#b4ccc4','#e8c878','#d4a0a4']},HR=['#a03428','#566476','#7c4430','#3f6654','#8a7a68','#6a3440'],HD2=['#6e3c22','#2f6a58','#9a3a30','#34507e','#c08a34'];
/* one house: bw x bh tiles of footprint; seeds give wall, roof, storeys, a gable, a porch, a chimney */
{const old=houseCanvas,C={};houseCanvas=function(bw,bh,seed){if(bw<2)return old(bw,bh,seed);const key=bw+'x'+bh+'_'+seed+(M&&M.trees||'');if(C[key])return C[key];
  const q=k=>h2(seed,k,91),sur=M&&(M.trees==='mawida'||M.trees==='lafken'),kind=q(1)<(sur?.38:.1)?'tejuela':q(1)<.62?'tabla':q(1)<.8?'ladrillo':'estuco',pals=HW[kind],col=pals[q(2)*pals.length|0],rc=HR[q(3)*HR.length|0],teja=kind==='estuco'||q(4)<.22,two=bw<=3&&q(5)<.3,gable=!two&&bw>=3&&q(6)<.55,porch=!gable&&q(7)<.5,ch=q(8)<.6;
  const w=bw*16+4,rh=two?15:17,wh=bh*16-4+(two?13:0),win=[];
  return C[key]=hiC(w,wh+rh,(c,W,H)=>{const x=5,ww=W-10,y=rh*2,hh=wh*2;
    R(c,x-2,y,ww+4,hh,INK);wall2(c,x,y,ww,hh-1,col,kind,seed);R(c,x,y+2,ww,5,drk(col,.42));R(c,x,y+7,ww,2,drk(col,.2));                       /* the eaves' shadow */
    const tr=kind==='ladrillo'?drk(col,.2):'#efe6d2';if(kind!=='tejuela')for(const a of [x,x+ww-3])R(c,a,y+4,3,hh-6,tr);R(c,x,y+hh-6,ww,5,'#8c867c');for(let i=0;i<ww;i+=9)R(c,x+i,y+hh-6,1,5,'#6a645c');R(c,x,y+hh-6,ww,1,'#b0aa9e');
    const dw=14,dh=30,dx=gable?x+ww-26:bw===2&&!two?(q(9)<.5?x+9:x+ww-23):x+(ww>>1)-7+(bw>3?(q(9)<.5?-18:18):0),dy=y+hh-dh-1,cur=['#f4ead0','#e8b0a0','#a8c8b8',null][q(10)*4|0],fl=q(11)<.6?1+(q(12)*4|0):0,fr=kind==='ladrillo'?'#e8e0cc':'#f6f0e0';
    const n=Math.max(1,Math.floor((ww-26)/30)),wy=y+hh-37;let k=0;for(let i=0;i<=n;i++){const wx=Math.round(x+9+i*(ww-32)/n);if(wx+16>dx-5&&wx<dx+dw+5)continue;if(gable&&wx+8<x+ww*.0)continue;win2(c,wx,wy,14,15,{fr,cur,flor:fl&&(k+seed)%2===0?fl:0});win.push([wx/2,wy/2,7,7.5]);k++}
    if(two){R(c,x,y+hh-46,ww,3,INK);R(c,x,y+hh-45,ww,1,tr);const m=Math.max(1,Math.round(ww/30));for(let i=0;i<m;i++){const wx=Math.round(x+(i+.5)*ww/m-7);win2(c,wx,y+11,14,13,{fr,cur});win.push([wx/2,(y+11)/2,7,6.5])}}
    door2(c,dx,dy,dw,dh,HD2[q(13)*HD2.length|0]);
    roof2(c,1,4,W-2,rh*2-3,rc,teja?'teja':'zinc',seed,two?.36:.5);
    if(gable){const gw=Math.min(52,ww>>1)+6,gx=x-3,gy=10;const A=j=>Math.round((rh*2-2-j)*gw/(rh*4-4));for(let j=0;j<rh*2-2;j++)R(c,gx+A(j)-4,gy+j-7,gw-2*A(j)+8,4,INK);for(let j=0;j<rh*2-2;j++){const a=A(j);R(c,gx+a,gy+j-4,gw-2*a,1,kind==='tabla'||kind==='tejuela'?(j%5===4?drk(col,.24):lit_(col,.06)):lit_(col,.08));R(c,gx+a-2,gy+j-5,4,1,lit_(rc,.25));R(c,gx+gw-a-2,gy+j-5,4,1,drk(rc,.1))}
      const mx=gx+(gw>>1);ell(c,mx,gy+rh*1.25,5,5,INK);ell(c,mx,gy+rh*1.25,4,4,'#7fb0c8');R(c,mx-4,gy+rh*1.25,8,1,fr);R(c,mx,gy+rh*1.25-4,1,8,fr)}
    if(porch){R(c,dx-9,dy-11,dw+18,7,INK);R(c,dx-8,dy-10,dw+16,4,rc);R(c,dx-8,dy-10,dw+16,1,lit_(rc,.4));for(let i=0;i<dw+14;i+=4)R(c,dx-7+i,dy-9,1,3,drk(rc,.3));for(const a of [dx-8,dx+dw+5]){R(c,a-1,dy-4,4,dh+3,INK);R(c,a,dy-4,2,dh+2,'#e8dcc0')}}
    if(ch){const cx=W-34;R(c,cx-1,0,11,19,INK);R(c,cx,1,9,17,kind==='ladrillo'?'#a4503c':'#8c8f98');R(c,cx,1,3,17,'rgba(255,255,255,.22)');R(c,cx-3,0,15,4,INK);R(c,cx-2,1,13,2,'#b8bcc4')}
    if(!ch&&q(14)<.4){const cx=W-36;R(c,cx,1,1,12,INK);for(let i=0;i<4;i++)R(c,cx-6,2+i*3,13-i*2,1,'#c8ccd4')}},win)}}

/* ---------- the big buildings, repainted ---------- */
const flag2=(c,x,y)=>{R(c,x-1,y-1,1,26,INK);R(c,x,y-1,2,26,'#c8ccd4');R(c,x+2,y,17,12,INK);R(c,x+2,y,16,11,'#c0342c');R(c,x+2,y,16,5,'#f4f4f0');R(c,x+2,y,6,5,'#2c4c9c');R(c,x+4,y+2,2,1,'#fff')};
Object.assign(BBP,{
 depto(o){const kinds=['estuco','ladrillo','estuco','tabla','estuco'],cols=['#e2cfa4','#b86848','#9cb8c4','#d8d8cc','#b4c48c'],i0=(o.s||0)%5,col=cols[i0],ac=['#a84c38','#e4d8c0','#2f5a78','#c07c34','#4a6c3c'][i0],fl=o.f||4,w=o.w*16+2,h=fl*14+16,win=[];
  return hiC(w,h+8,(c,W,H)=>{R(c,W-50,0,26,18,INK);R(c,W-49,1,24,16,'#8c95a0');R(c,W-49,1,24,3,'#c4ccd4');for(let k=0;k<24;k+=4)R(c,W-49+k,4,1,13,'#6c7480');R(c,20,4,2,12,INK);R(c,14,5,14,1,'#c8ccd4');R(c,16,8,10,1,'#c8ccd4');
   R(c,1,15,W-2,H-15,INK);wall2(c,3,22,W-6,H-23,col,kinds[i0],o.x);R(c,0,13,W,10,INK);R(c,1,14,W-2,7,'#6a6c74');R(c,1,14,W-2,2,'#b0b2b8');R(c,3,22,W-6,4,drk(col,.35));
   const n=Math.max(2,Math.floor((W-14)/30)),step=(W-8)/n,door=n>>1;for(const a of [3,W-9])R(c,a,22,6,H-24,mixc(col,ac,.55));
   for(let f=0;f<fl;f++){const y=30+f*28;R(c,3,y+23,W-6,2,drk(col,.28));R(c,3,y+22,W-6,1,lit_(col,.3));
    for(let i=0;i<n;i++){const x=Math.round(4+i*step+(step-15)/2);if(f===fl-1&&i===door)continue;const u=h2(o.x*7+i,o.y*5+f,41),bal=(i+f+(o.s||0))%2===0&&f<fl-1;win2(c,x,y,15,bal?18:14,{fr:'#eef0ec',cur:u<.7?['#f4ead0','#c8d8e0','#e8c0a8','#d0d8b8'][u*28%4|0]:null});win.push([x/2,y/2,7.5,bal?9:7]);
     if(bal){R(c,x-6,y+11,27,13,INK);R(c,x-5,y+12,25,11,mixc(ac,'#20202a',.15));for(let k=0;k<25;k+=3)R(c,x-5+k,y+13,1,9,lit_(ac,.35));R(c,x-6,y+10,27,2,'#e4e6e8');if(u<.4){for(let k=0;k<4;k++){ell(c,x-2+k*6,y+9,3,3,'#4a9440');R(c,x-3+k*6,y+7,2,2,['#e84a5a','#f6c83c'][k%2])}}else if(u>.75){R(c,x-3,y+13,6,7,'#e8e4dc');R(c,x+5,y+13,5,6,'#d0584c');R(c,x+12,y+13,6,8,'#4a7ab0')}}}}
   const dx=Math.round(4+door*step+(step-20)/2);R(c,dx-7,H-37,34,6,INK);R(c,dx-6,H-36,32,4,ac);R(c,dx-6,H-36,32,1,lit_(ac,.4));R(c,dx-2,H-31,24,31,INK);R(c,dx,H-29,20,28,'#4a6478');for(let j=0;j<28;j++)R(c,dx+1,H-29+j,8,1,mixc('#a4ccdc','#4a7088',j/28));for(let j=0;j<28;j++)R(c,dx+11,H-29+j,8,1,mixc('#94bccc','#42667e',j/28));R(c,dx+7,H-16,1,5,'#f0f0e8');R(c,dx+12,H-16,1,5,'#f0f0e8');R(c,dx-5,H-2,30,2,'#b4aca0')},win)},
 publico(o){const w=o.w*16,h=o.h*16+20,col=o.col||'#d6d0be',rf=o.roof||'#5a6470',win=[],br=o.h>3;
  return hiC(w,h,(c,W,H)=>{const y0=26,m=W>>1;R(c,1,y0-4,W-2,H-y0+4,INK);wall2(c,3,y0,W-6,H-y0-1,col,o.brick?'ladrillo':'estuco',o.x);
   roof2(c,3,8,W-6,20,rf,'teja',o.x,.3);R(c,3,y0+6,W-6,4,drk(col,.32));R(c,3,H-11,W-6,10,'#8c867c');for(let i=0;i<W-8;i+=14)R(c,4+i,H-11,1,10,'#6a645c');R(c,3,H-12,W-6,1,'#c4beb0');
   const step=26,n=Math.floor((m-30)/step);for(let y=y0+16;y<H-32;y+=30)for(const s of [-1,1])for(let i=0;i<n;i++){const x=m+s*(24+i*step)+(s<0?-16:0);win2(c,x,y,15,17,{fr:'#f2ecdc',cur:h2(x,y,43)<.4?'#f0e8d0':null});win.push([x/2,y/2,7.5,8.5]);R(c,x-3,y-6,21,3,lit_(col,.3))}
   for(let i=0;i<=n;i++)for(const s of [-1,1]){const x=m+s*(19+i*step)+(s<0?-3:0);if(x<4||x>W-8)continue;R(c,x,y0+10,3,H-y0-22,lit_(col,.22));R(c,x+3,y0+10,1,H-y0-22,drk(col,.28))}
   const px=m-20,pw=40;R(c,px-2,14,pw+4,H-14,INK);wall2(c,px,18,pw,H-19,lit_(col,.12),'estuco',o.x+3);for(let j=0;j<14;j++){R(c,m-(j*1.75|0)-2,1+j,(j*3.5|0)+4,1,INK);R(c,m-(j*1.75|0),2+j,(j*3.5|0),1,lit_(col,.26))}R(c,px-3,15,pw+6,4,INK);R(c,px-2,16,pw+4,2,lit_(col,.4));
   if(o.flag)flag2(c,m-1,0);else{R(c,px+3,22,pw-6,11,INK);R(c,px+4,23,pw-8,9,'#f4ecd8');R(c,px+8,25,pw-16,2,drk(rf,.1));R(c,px+11,29,pw-22,1,drk(rf,.1))}
   for(const x of [px+1,px+pw-6]){R(c,x,34,5,H-46,lit_(col,.35));R(c,x+4,34,1,H-46,drk(col,.3));R(c,x-1,34,7,2,lit_(col,.5));R(c,x-1,H-14,7,3,lit_(col,.4))}
   R(c,m-11,H-38,22,38,INK);ell(c,m,H-38,11,7,INK);ell(c,m,H-37,9,5,'#8ab8c8');R(c,m-9,H-34,18,30,'#6e4426');R(c,m-8,H-32,7,12,'#8a5a34');R(c,m+1,H-32,7,12,'#8a5a34');R(c,m-8,H-18,7,12,'#5a361e');R(c,m+1,H-18,7,12,'#5a361e');R(c,m,H-34,1,30,INK);R(c,m-3,H-20,2,2,'#f0d070');R(c,m+2,H-20,2,2,'#f0d070');for(let k=0;k<3;k++)R(c,m-13-k*3,H-5+k*2,26+k*6,2,['#d0cabc','#b8b2a4','#a09a8e'][k])},win)},
 iglesia(o){const w=o.w*16,h=o.h*16+46,col=o.col||'#cfc4ac',two=o.w>=5;
  return hiC(w,h,(c,W,H)=>{const m=W>>1,nx=two?22:8,nw=W-nx*2,ny=64;R(c,nx-2,ny-2,nw+4,H-ny+2,INK);wall2(c,nx,ny,nw,H-ny-1,col,'estuco',o.x);
   for(let j=0;j<35;j++){const a=Math.round(j*(nw/2+4)/34);R(c,m-a-3,ny-36+j,a*2+6,3,INK)}for(let j=0;j<34;j++){const a=Math.round(j*(nw/2+4)/34);R(c,m-a,ny-33+j,a*2,1,lit_(col,.1));R(c,m-a-1,ny-34+j,5,1,'#9a4030');R(c,m+a-4,ny-34+j,5,1,'#7a3026')}
   const tower=(x,wd,top)=>{R(c,x-1,top,wd+2,H-top,INK);wall2(c,x+1,top+2,wd-2,H-top-3,lit_(col,.08),'estuco',x);for(let k=1;k<4;k++){R(c,x-2,top+k*34,wd+4,3,INK);R(c,x-1,top+k*34,wd+2,2,lit_(col,.35))}for(let j=0;j<24;j++){const a=Math.round(j*wd/50);R(c,x+wd/2-a-2,top-24+j,a*2+4,1,INK);R(c,x+wd/2-a-1,top-24+j,a+1,1,'#7a8c9c');R(c,x+wd/2,top-24+j,a+1,1,'#566878')}R(c,x+wd/2-1,top-38,3,16,INK);R(c,x+wd/2-4,top-34,9,3,INK);R(c,x+wd/2,top-37,1,14,'#f0d070');R(c,x+wd/2-3,top-33,7,1,'#f0d070');R(c,x+wd/2-5,top+9,11,20,INK);ell(c,x+wd/2+.5,top+10,5.5,5,INK);R(c,x+wd/2-3,top+11,7,17,'#3a2c38');ell(c,x+wd/2+.5,top+19,3,4,'#d8a840');R(c,x+wd/2-3,top+22,7,2,'#b8842c');win2(c,x+wd/2-3,top+44,7,14)};
   if(two){tower(3,28,38);tower(W-31,28,38)}else tower(m-13,26,30);
   R(c,nx,ny-1,nw,5,INK);R(c,nx,ny,nw,3,lit_(col,.35));if(two){for(const q of [-1,1]){R(c,m+q*24-3,ny+6,6,H-ny-14,lit_(col,.22));R(c,m+q*24+3,ny+6,1,H-ny-14,drk(col,.28));R(c,m+q*24-5,ny+4,10,4,lit_(col,.4));const wx=m+q*42-6;if(wx>nx+4&&wx+12<nx+nw-4){win2(c,wx,ny+34,12,30,{fr:lit_(col,.3)});for(let k=0;k<6;k++)R(c,wx+(k%2)*6+1,ny+36+(k>>1)*9,4,6,['#d8604a','#e8c050','#5a9ac0'][k%3])}}R(c,nx,ny+72,nw,3,lit_(col,.25));R(c,nx,ny+75,nw,1,drk(col,.3))}
   if(two){ell(c,m,ny+12,14,14,INK);ell(c,m,ny+12,12,12,'#4a7a9c');for(let k=0;k<8;k++){const a=k/8*6.283;ell(c,m+Math.cos(a)*7.5,ny+12+Math.sin(a)*7.5,3,3,['#e06a4a','#f0c84c','#6ac0a0','#d88ac0'][k%4])}ell(c,m,ny+12,3,3,'#f4ecd0')}
   R(c,m-14,H-46,28,46,INK);ell(c,m,H-46,14,11,INK);for(let k=0;k<3;k++)ell(c,m,H-45,12-k*3,9-k*2,[lit_(col,.35),drk(col,.15),'#5a3820'][k]);R(c,m-9,H-44,18,42,'#6e4426');for(let j=0;j<3;j++)for(const a of [m-8,m+1]){R(c,a,H-42+j*13,7,10,'#54321c');R(c,a+1,H-41+j*13,5,8,'#865430')}R(c,m,H-46,1,44,INK);for(let k=0;k<3;k++)R(c,m-18-k*4,H-5+k*2,36+k*8,2,['#d8d2c4','#beb8aa','#a49e92'][k])})},
 campanil(o){const w=o.w*16,h=158;return hiC(w,h,(c,W,H)=>{const m=W>>1;R(c,m-28,H-14,56,14,INK);R(c,m-27,H-13,54,12,'#aca698');R(c,m-27,H-13,54,3,'#dcd6c8');R(c,m-22,H-24,44,11,INK);R(c,m-21,H-23,42,10,'#c4beb0');
   R(c,m-16,34,32,H-56,INK);for(let x=0;x<28;x++)R(c,m-14+x,36,1,H-60,x<4?'#fbf8ee':x<18?mixc('#f2eee2','#dcd6c8',x/18):mixc('#c8c2b6','#a29c94',(x-18)/10));for(const x of [m-9,m+6]){R(c,x,94,2,H-124,'#c0baac');R(c,x+2,94,1,H-124,'#8c8680')}
   for(let y=100;y<H-40;y+=22){R(c,m-4,y,9,14,INK);R(c,m-3,y+1,7,12,'#52687c');R(c,m-3,y+1,3,12,'#86a8bc')}for(let y=92;y<H-30;y+=22)R(c,m-14,y,28,1,'#b8b2a4');R(c,m-6,H-46,12,22,INK);R(c,m-5,H-45,10,20,'#5a3a22');
   R(c,m-19,82,38,6,INK);R(c,m-18,83,36,3,'#efeadc');R(c,m-20,28,40,8,INK);R(c,m-19,29,38,5,'#e8e2d4');R(c,m-19,33,38,1,'#a8a298');for(let i=0;i<18;i++){const a=17-i*.95;R(c,m-a-1,28-i,a*2+2,1,INK);R(c,m-a,28-i,a,1,'#c04c38');R(c,m,28-i,a,1,'#8c3226');if(i%4===3)R(c,m-a,28-i,a*2,1,'#6e261e')}R(c,m-1,0,2,12,INK);
   ell(c,m,58,14,14,INK);ell(c,m,58,12.5,12.5,'#d8b860');ell(c,m,58,11,11,'#fbf6e4');for(let k=0;k<12;k++){const a=k/12*6.283;R(c,m+Math.cos(a)*9-.5,58+Math.sin(a)*9-.5,k%3?1:2,k%3?1:2,INK)}R(c,m,50,1,9,INK);R(c,m,58,6,1,INK);R(c,m-1,57,3,3,'#a83428')})},
 arco(o){const w=o.w*16,h=o.h*16+44,col='#d4c6a2';return hiC(w,h,(c,W,H)=>{const p=66;R(c,0,18,W,H-18,INK);wall2(c,2,20,W-4,H-21,col,'estuco',5);R(c,p,54,W-2*p,H-54,'rgba(0,0,0,0)');c.clearRect(p,60,W-2*p,H-60);for(let i=0;i<W-2*p;i++){const t=(i/(W-2*p)-.5)*2,y=60-Math.sqrt(1-t*t)*14;c.clearRect(p+i,y,1,62-y);R(c,p+i,y-3,1,3,lit_(col,.4));R(c,p+i,y-4,1,1,INK)}R(c,p-2,58,2,H-58,INK);R(c,W-p,58,2,H-58,INK);
   R(c,0,10,W,10,INK);R(c,1,11,W-2,7,'#ece2c4');R(c,1,16,W-2,2,drk(col,.2));for(let x=5;x<W-6;x+=9)R(c,x,19,5,3,lit_(col,.3));for(let x=14;x<W-20;x+=16){R(c,x,26,12,14,INK);R(c,x+1,27,10,12,drk(col,.28));ell(c,x+6,31,2.4,2.8,'#c89868');R(c,x+3,34,7,5,'#c89868');R(c,x+2,36,3,3,'#a87848')}R(c,2,43,W-4,3,lit_(col,.35));R(c,2,46,W-4,1,drk(col,.35));
   for(const x of [10,p-22,W-p+8,W-24]){R(c,x,52,14,H-60,INK);R(c,x+1,53,12,H-62,lit_(col,.2));R(c,x+4,58,6,H-72,drk(col,.18));R(c,x+5,59,3,H-74,'#b08c60')}R(c,2,H-8,p-4,7,'#a8a090');R(c,W-p+2,H-8,p-4,7,'#a8a090')})},
 pileta(o){const w=o.w*16,h=o.h*16+34,big=o.w>2;return hiC(w,h,(c,W,H)=>{const m=W/2,ry=o.h*16-3,by=H-ry-1,rx=W/2-1;ell(c,m,by+3,rx,ry,'rgba(10,14,30,.4)');ell(c,m,by,rx,ry,INK);ell(c,m,by,rx-2,ry-2,'#d4cdbc');ell(c,m,by+2,rx-4,ry-3,'#a49c8c');ell(c,m,by+1,rx-7,ry-6,INK);ell(c,m,by+2,rx-8,ry-7,'#2f5aa4');ell(c,m,by+3,rx-12,ry-10,'#4a80c8');for(let k=0;k<(big?26:8);k++){const a=k*2.4,q=.35+.55*h2(k,3,71);R(c,m+Math.cos(a)*(rx-14)*q,by+3+Math.sin(a)*(ry-11)*q,5,1,k%3?'#8cc0ec':'#e4f6ff')}
   for(let k=0;k<14;k++){const a=k/14*6.283;R(c,m+Math.cos(a)*(rx-4)-1,by+Math.sin(a)*(ry-3)-1,1,3,'#8a8274')}const cy=by-4;R(c,m-9,cy-20,18,24,INK);R(c,m-8,cy-19,16,22,'#c4bca8');R(c,m+3,cy-19,5,22,'#948c7c');ell(c,m,cy-20,20,6,INK);ell(c,m,cy-21,18.5,4.8,'#dcd4c2');ell(c,m,cy-21,15,3,'#6aa0dc');
   R(c,m-5,cy-60,10,40,INK);R(c,m-4,cy-59,8,38,'#e4dcc8');R(c,m+1,cy-59,3,38,'#a8a08e');for(let j=0;j<36;j+=2)R(c,m-2,cy-58+j,1,1,'#c4bca8');R(c,m-8,cy-63,16,4,INK);R(c,m-7,cy-62,14,2,'#efe8d6');/* the bronze figure */ell(c,m,cy-80,3,3.4,INK);ell(c,m,cy-80,2,2.4,'#7aa48c');R(c,m-4,cy-77,8,14,INK);R(c,m-3,cy-76,6,13,'#5c8872');R(c,m-3,cy-76,2,13,'#9cc4a8');R(c,m+3,cy-78,3,8,INK);R(c,m+4,cy-80,2,8,'#7aa48c');
   for(const s of [-1,1])for(let k=0;k<17;k++){const px=m+s*(14+k*(big?1.5:.7)),py=cy-22+k*k*(big?.13:.09);R(c,px,py,2,3,k%3?'#d4ecfc':'#ffffff');if(k>14)ell(c,px,py+2,3,1.4,'#e8f8ff')}})},
 puesto(o){const w=o.w*16,h=o.h*16+18,s=(o.s||0)%4,A=[['#cc3c30','#f8efdc'],['#2f8250','#f8efdc'],['#2f70ac','#f8efdc'],['#e09a2c','#fbf3dc']][s],F=[['#d83a2e','#f09030','#74b03c'],['#f0c83c','#74b03c','#8a3a62'],['#c8a878','#e4d4b0','#8c5a34'],['#e84a5a','#f8f0e8','#d86ac0']][s];
  return hiC(w,h,(c,W,H)=>{for(const x of [4,W-8]){R(c,x-1,20,6,H-20,INK);R(c,x,20,3,H-21,'#8a5c34');R(c,x+3,20,1,H-21,'#5a3a1e')}R(c,8,24,W-16,H-46,'#3a2a34');R(c,2,H-32,W-4,30,INK);R(c,3,H-31,W-6,28,'#94643a');for(let x=3;x<W-4;x+=9)R(c,x,H-14,1,11,'#6a4424');R(c,3,H-15,W-6,1,'#b8845a');
   for(let i=0,x=6;x<W-14;x+=17,i++){R(c,x,H-30,16,14,INK);R(c,x+1,H-29,14,12,'#6e4626');const q=F[i%3];for(let j=0;j<3;j++)for(let k=0;k<4;k++){ell(c,x+3+k*3.3+(j%2),H-27+j*3.6,2.1,2.1,drk(q,.3));ell(c,x+2.6+k*3.3+(j%2),H-27.4+j*3.6,1.5,1.5,q);R(c,x+2+k*3.3+(j%2),H-28+j*3.6,1,1,lit_(q,.6))}R(c,x+4,H-14,8,5,'#f8f4e4');R(c,x+6,H-12,4,1,'#54443c')}
   R(c,0,1,W,24,INK);for(let x=1;x<W-1;x++){const b=((x-1)>>3)&1,q=A[b];R(c,x,2,1,18,q);R(c,x,2,1,3,lit_(q,.35));R(c,x,15,1,5,drk(q,.14));const v=(x-1)%8,d=v<1||v>6?2:4;R(c,x,20,1,d,drk(q,.06));R(c,x,20+d,1,1,INK)}for(let x=12;x<W-10;x+=13){R(c,x,25,1,4,INK);ell(c,x,31,2.6,3.2,F[(x/13|0)%3])}})},
 mural(o){const w=o.w*16,h=o.h*16+18;return hiC(w,h,(c,W,H)=>{R(c,0,6,W,H-6,INK);R(c,2,8,W-4,H-9,'#cabfa8');R(c,0,2,W,7,INK);R(c,1,3,W-2,4,'#7a6654');const x0=5,y0=12,mw=W-10,mh=H-20;for(let j=0;j<mh;j++)R(c,x0,y0+j,mw,1,mixc('#f0a458','#3a7cb0',Math.min(1,j/mh*1.6)));
   ell(c,x0+mw*.82,y0+12,9,9,'#f8d450');for(let k=0;k<12;k++){const a=k/12*6.283;R(c,x0+mw*.82+Math.cos(a)*12,y0+12+Math.sin(a)*12,2,2,'#f8d450')}for(let x=0;x<mw;x++){const a=mh*.42+Math.sin(x/19+1)*6-Math.abs(((x/46)%1)-.5)*16;R(c,x0+x,y0+a,1,mh-a,'#35607a');const b=mh*.6+Math.sin(x/15)*4;R(c,x0+x,y0+b,1,mh-b,'#2f8a50');const d=mh*.76+Math.sin(x/11)*3;R(c,x0+x,y0+d,1,5,'#5cb8e4');R(c,x0+x,y0+d,1,1,'#d0f0fc')}
   for(let k=0;k<3;k++){const bx=x0+mw*(.4+k*.13),by=y0+8+(k%2)*5;for(let i=0;i<7;i++){R(c,bx-i,by-3+Math.abs(i-4)*.6,1,2,'#fff');R(c,bx+i,by-3+Math.abs(i-4)*.6,1,2,'#fff')}}
   const fw=Math.min(54,mw*.34);R(c,x0,y0,fw,mh,'#26202a');for(let q=0;q<Math.floor(fw/17);q++)for(let r=0;r<Math.floor(mh/17)+1;r++){const cx=x0+9+q*17,cy=y0+9+r*17,cl=['#d8402e','#f4ecdc','#e0a030'][(q+r)%3];for(let i=0;i<8;i++){const a=7-i;if(cy-i>=y0)R(c,cx-a,cy-i,a*2,1,cl);if(cy+i<y0+mh)R(c,cx-a,cy+i,a*2,1,cl)}ell(c,cx,cy,2.5,2.5,'#26202a')}
   const tx=x0+mw*.6,ty=y0+mh;R(c,tx-2,ty-22,5,22,'#5a3820');for(const [a,b,r] of [[0,-26,9],[-8,-21,7],[8,-21,7]])ell(c,tx+a,ty+b,r,r*.8,'#48a448');ell(c,tx-3,ty-29,5,3,'#8cd068')})},
 anden(o){const w=o.w*16,h=o.h*16+26;return hiC(w,h,(c,W,H)=>{for(const x of [6,W-12]){R(c,x-1,22,7,H-22,INK);R(c,x,22,5,H-23,'#8c98a4');R(c,x,22,2,H-23,'#d4dce4')}for(let j=0;j<24;j++)R(c,14,24+j,W-28,1,'rgba(150,200,220,.34)');R(c,14,24,W-28,1,'#c4d4dc');R(c,14,46,W-28,1,'#8c98a4');
   R(c,0,2,W,22,INK);for(let j=0;j<18;j++)R(c,1,3+j,W-2,1,mixc('#5c9cd0','#24588c',j/18));for(let x=6;x<W-3;x+=8)R(c,x,4,1,16,'#1e4a78');R(c,1,20,W-2,2,'#e8edf0');R(c,12,25,W-24,12,INK);R(c,13,26,W-26,10,'#f6f6f0');ell(c,19,31,3.4,3.4,'#c83c30');ell(c,19,31,1.8,1.8,'#f6f6f0');R(c,25,29,W-44,2,'#2f5c8c');R(c,25,33,W-50,1,'#6a7c8c');
   R(c,12,H-20,W-24,8,INK);R(c,13,H-19,W-26,2,'#d89c5c');R(c,13,H-16,W-26,2,'#b87c40');for(const x of [15,W-19]){R(c,x,H-12,4,12,INK);R(c,x+1,H-12,2,11,'#6c7884')}})},
 tren(o){const w=36,h=o.h*16+14;return hiC(w,h,(c,W,H)=>{const n=o.n||2,L=Math.floor((H-24)/n);for(let k=0;k<n;k++){const y=k*L;R(c,3,y,W-6,L-5,INK);for(let x=0;x<W-10;x++)R(c,5+x,y+2,1,L-9,x<5?'#2f78b8':x>W-16?'#1f4c7c':mixc('#f6f8f8','#c4ccd2',x/(W-10)));R(c,11,y+2,1,L-9,'#c83c30');R(c,W-13,y+2,1,L-9,'#982c24');
    for(const yy of [y+10,y+L-34]){R(c,18,yy,36,22,INK);R(c,19,yy+1,34,20,'#98a2ac');for(let q=0;q<5;q++){R(c,21,yy+3+q*4,30,1,'#5c6670');R(c,21,yy+4+q*4,30,1,'#c8d0d8')}}for(let yy=y+38;yy<y+L-38;yy+=8)R(c,14,yy,W-28,1,'#aab4bc');if(k<n-1){R(c,18,y+L-5,36,6,INK);for(let q=0;q<34;q+=3)R(c,19+q,y+L-4,1,4,'#5a6068')}}
   const y=H-38;R(c,3,y,W-6,37,INK);R(c,5,y+1,W-10,35,'#2f78b8');R(c,5,y+1,W-10,18,INK);for(let j=0;j<15;j++)R(c,8,y+3+j,W-16,1,mixc('#b4dcec','#2a4864',j/12>1?1:j/12));R(c,(W>>1)-1,y+3,2,15,INK);for(let i=0;i<9;i++)R(c,12+i,y+15-i,3,1,'#e8f8fc');R(c,5,y+20,W-10,2,'#c83c30');R(c,(W>>1)-13,y+23,26,7,INK);R(c,(W>>1)-12,y+24,24,5,'#20202a');R(c,(W>>1)-9,y+26,18,1,'#f8b83c');for(const x of [8,W-18]){R(c,x,y+24,10,7,INK);R(c,x+1,y+25,8,5,'#fff6c4')}R(c,10,y+33,W-20,3,'#3a4048')})},
 bote(o){const w=o.w*16+4,cs=['#e0a42c','#c83c30','#2f78b8','#ece8dc'][(o.s||0)%4];return hiC(w,26,(c,W,H)=>{ell(c,W/2,H-6,W/2-5,5,'rgba(20,16,30,.35)');for(let i=0;i<26;i++){const k=Math.round(Math.pow(i/26,2.2)*20),y=18+i;R(c,1+k-1,y,W-2-k*2+2,1,INK);R(c,1+k+1,y,W-2-k*2-2,1,i<4?'#8a5a30':i<6?'#f4ecd8':i<17?mixc(lit_(cs,.18),cs,i/17):drk(cs,.35));if(i%5===4&&i>6)R(c,1+k+1,y,W-2-k*2-2,1,drk(cs,.2))}ell(c,W/2,19,W/2-5,5,INK);ell(c,W/2,19,W/2-7,4,'#6a4424');for(const x of [.3,.52,.74])R(c,W*x-3,15,6,9,INK),R(c,W*x-2,16,4,7,'#c89458');for(let i=0;i<24;i++)R(c,W*.2+i*1.6,12-i*.35,3,2,i<4||i>20?'#e8dcc0':'#a87040');R(c,8,24,9,3,'#f4ecd8');for(let k=0;k<5;k++)ell(c,W*.6+k*4,14+(k%2)*2,3,2.4,k%2?'#3f8a7a':'#58a898')})},
 farol(){return hiC(16,46,(c,W,H)=>{const m=W>>1;ell(c,m,H-3,7,2.5,'rgba(16,14,30,.4)');R(c,m-6,H-9,12,8,INK);R(c,m-5,H-8,10,6,'#3f6458');R(c,m-5,H-8,3,6,'#6c9484');R(c,m-3,20,6,H-28,INK);R(c,m-2,20,4,H-28,'#365a50');R(c,m-2,20,1,H-28,'#84ac9c');R(c,m-4,40,8,3,INK);R(c,m-3,41,6,1,'#6c9484');R(c,m-9,4,18,18,INK);for(let j=0;j<14;j++)R(c,m-7+(j*.2|0),6+j,14-2*(j*.2|0),1,mixc('#fffbe0','#f8c860',j/14));R(c,m-1,6,1,14,'#c89c4c');R(c,m-10,2,20,4,INK);R(c,m-9,3,18,1,'#6c9484');R(c,m-4,0,8,3,INK)})}});
/* everything else keeps its drawing, smoothed to 2x */

/* ---------- streets ---------- */
let UR=null;
{const old=waterBodies;waterBodies=function(){UR=null;
  /* trees, signs and chests in the middle of paving or sand stand on it, not on a square of grass */
  if(!M.world&&!M.interior)for(let y=1;y<M.h-1;y++)for(let x=1;x<M.w-1;x++){const ch=grid[y][x];if(!'TIC'.includes(ch)||GT[y][x]!==','&&GT[y][x]!==M.floor)continue;for(const g of ['=','.'])if([[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>GT[y+b][x+a]===g).length>=3)GT[y][x]=g}
  old.apply(this,arguments);if(!M.urb)return;
  const is=(x,y)=>x<0||y<0||x>=M.w||y>=M.h||GT[y][x]==='=';UR=GT.map((r,y)=>r.map((g,x)=>{if(g!=='='||M.urb==='puente')return 0;for(let b=-2;b<=0;b++)for(let a=-2;a<=0;a++){let all=true;for(let j=0;j<3&&all;j++)for(let i=0;i<3;i++)if(!is(x+a+i,y+b+j)){all=false;break}if(all)return 1}return 0}))}}
const isSt=(x,y)=>x<0||y<0||x>=M.w||y>=M.h||GT[y][x]==='=';
function streetPix(gx,gy){const tx=Math.floor(gx/16),ty=Math.floor(gy/16),lx=gx-tx*16,ly=gy-ty*16,E=15.5,fx=GFN(gx),fy=GFN(gy);
  const L=!isSt(tx-1,ty),Rr=!isSt(tx+1,ty),U=!isSt(tx,ty-1),D=!isSt(tx,ty+1);let d=99;if(L)d=Math.min(d,lx+.5);if(Rr)d=Math.min(d,E-lx);if(U)d=Math.min(d,ly+.5);if(D)d=Math.min(d,E-ly);
  if(!isSt(tx-1,ty-1))d=Math.min(d,Math.hypot(lx+.5,ly+.5));if(!isSt(tx+1,ty-1))d=Math.min(d,Math.hypot(E-lx,ly+.5));if(!isSt(tx-1,ty+1))d=Math.min(d,Math.hypot(lx+.5,E-ly));if(!isSt(tx+1,ty+1))d=Math.min(d,Math.hypot(E-lx,E-ly));
  const n=h2(fx,fy,70),pl=UR&&UR[ty]&&UR[ty][tx];
  if(pl){if(d<1)return [92,86,84];if(d<3)return [214,206,190];const a=Math.floor(gx/8),b=Math.floor(gy/8),u=gx-a*8,v=gy-b*8,e=GS>1?.5:1;if(u<e||v<e)return [142,132,122];if(u<e*2||v<e*2)return [226,216,198];const q=h2(a,b,71),k=(a+b)%4===0?[190,150,124]:q<.3?[186,178,164]:q<.65?[198,190,174]:[206,196,178];const s=n<.07?-12:n>.95?9:0;return [k[0]+s,k[1]+s,k[2]+s]}
  const one=(L&&Rr)||(U&&D),sw=one?2.7:4.7;
  if(d<.8)return [84,80,82];
  if(d<sw){const p=(L||Rr)&&!(U||D)?gy:gx,u=((p%6)+6)%6,q=h2(Math.floor(p/6),Math.floor((L||Rr?gx:gy)/16),72),s=(q-.5)*16+(n<.08?-10:0);return u<(GS>1?.5:1)?[150,144,136]:[200+s,194+s,182+s]}
  if(d<sw+.9)return [232,226,212];if(d<sw+1.7)return [58,58,68];
  let col=[96,97,106];const m=vnoise(gx,gy,22,73)*14-7+vnoise(gx,gy,7,74)*6-3+(n<.12?-9:n>.9?10:0);
  /* a crossing where the street meets a corner */
  const v2=(L!==Rr||one&&L)&&!U&&!D,h_=(U!==D||one&&U)&&!L&&!Rr,open=(x,y)=>isSt(x,y)&&x>=0&&y>=0&&x<M.w&&y<M.h&&!(UR[y][x])&&((v2&&isSt(x-1,y)&&isSt(x+1,y))||(h_&&isSt(x,y-1)&&isSt(x,y+1)));
  if(v2){const up=open(tx,ty-1),dn=open(tx,ty+1);if((up&&ly>2&&ly<10)||(dn&&ly>6&&ly<14)){if(((gx%4)+4)%4<2.1)return [224+m*.4,222+m*.4,212+m*.4]}else if(!one&&d>14.9&&((gy%22)+22)%22<11&&!up&&!dn)return [226,196,96]}
  if(h_){const lf=open(tx-1,ty),rt=open(tx+1,ty);if((lf&&lx>2&&lx<10)||(rt&&lx>6&&lx<14)){if(((gy%4)+4)%4<2.1)return [224+m*.4,222+m*.4,212+m*.4]}else if(!one&&d>14.9&&((gx%22)+22)%22<11&&!lf&&!rt)return [226,196,96]}
  if(h2(tx,ty,75)<.1){const r=Math.hypot(lx-8,ly-8);if(!one&&r<3.4)return r>2.6?[50,50,58]:((Math.floor(gx)+Math.floor(gy))%2?[112,110,112]:[78,78,86])}                    /* a manhole */
  if(h2(tx,ty,76)<.16){const k=lx+Math.sin(ly*.7+tx)*2-8;if(Math.abs(k)<.6)return [66,66,76]}                                                               /* a crack */
  return [col[0]+m,col[1]+m,col[2]+m]}
{const old=gpix;gpix=function(gx,gy,f,gov){if(M.urb&&!gov){const x=Math.floor(gx/16),y=Math.floor(gy/16);if(x>=0&&y>=0&&x<M.w&&y<M.h&&GT[y][x]==='=')return streetPix(gx,gy)}return old.apply(this,arguments)}}
/* tree pits in the paving */
{const old=drawGroundStatics;drawGroundStatics=function(c){old(c);if(!M.urb)return;for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)if(grid[y][x]==='T'&&GT[y][x]==='='){const X=x*T+8,Y=y*T+11;ell(c,X,Y,8,5.5,'#5a5250');ell(c,X,Y,7,4.6,'#d6cebc');ell(c,X,Y,5.6,3.4,'#5a4230');ell(c,X-1,Y-.5,4,2,'#7a5a3e');for(let k=0;k<4;k++)R(c,X-4+k*2.4,Y-1+(k%2)*2,1,1,'#6aa84c')}}}

/* ---------- greenery and small things on the ground ---------- */
const DEC={};
function decor(k,v){const id=k+v;if(DEC[id])return DEC[id];const q=i=>h2(v,i,95),P=['#e8485c','#f8cc3c','#f6f2f6','#c878e0','#f08c3c','#6c9cf0'];
  const leaf=(c,x,y,h,b,col)=>{for(let i=0;i<h;i++)R(c,x+b*(i/h)*(i/h),y-i,i>h*.7?1:2,1,i>h*.55?lit_(col,.25):col)};
  return DEC[id]=hiC(16,16,(c,W,H)=>{
   if(k==='flor'){const col=P[v%6];for(let i=0;i<6;i++){const x=4+q(i)*22,y=26-q(i+9)*14,h=6+q(i+20)*5;ell(c,x+1,y+1,3,1.2,'rgba(8,30,16,.35)');leaf(c,x,y,h,(q(i+30)-.5)*4,'#2f7a34');R(c,x-2,y-2,2,1,'#48a044');const fx=x+(q(i+30)-.5)*4,fy=y-h;R(c,fx-2,fy-1,5,3,INK);R(c,fx-1,fy-2,3,5,INK);R(c,fx-1,fy-1,3,3,col);R(c,fx-2,fy,5,1,col);R(c,fx,fy-2,1,5,col);R(c,fx,fy,1,1,col==='#f8cc3c'?'#a85a20':'#f8dc50')}}
   else if(k==='mata'){for(let i=0;i<11;i++)leaf(c,6+q(i)*19,27-q(i+7)*3,9+q(i+14)*8,(q(i+21)-.5)*14,i%3?'#2c7030':'#489c40')}
   else if(k==='helecho'){ell(c,16,27,10,3,'rgba(8,24,16,.35)');for(let i=0;i<7;i++){const a=-2.8+i*.42;for(let t=2;t<14;t++){const x=16+Math.cos(a)*t,y=26+Math.sin(a)*t*.9+t*t*.035;R(c,x,y,1,1,'#1c5430');if(t%2)for(const s of [-1,1])R(c,x+s*(4-t*.24)*.5,y+s,3-(t>9),1,t%4>1?'#3c9048':'#2a7038')}}}
   else if(k==='piedra'){for(let i=0;i<4;i++){const x=6+q(i)*19,y=14+q(i+5)*12,r=2+q(i+9)*2.5;ell(c,x,y+1,r+1.5,r*.8+1,INK);ell(c,x,y,r+.5,r*.75,'#8a8c94');ell(c,x-.8,y-.8,r*.55,r*.4,'#bcc0c8')}}
   else if(k==='hongo'){for(let i=0;i<3;i++){const x=8+i*7+q(i)*3,y=25-q(i+4)*8;R(c,x-1,y-4,3,5,INK);R(c,x,y-4,2,4,'#f4ead4');ell(c,x+.5,y-5,4,2.8,INK);ell(c,x+.5,y-5.4,3,1.9,v%2?'#e08a34':'#c83c30');R(c,x-1,y-6,1,1,'#fff4e0');R(c,x+2,y-5,1,1,'#fff4e0')}}
   else if(k==='nalca'){ell(c,16,28,11,3,'rgba(8,24,16,.4)');for(const [x,y,r] of [[9,18,8],[23,17,8],[16,11,9]]){R(c,x+(16-x)*.4,y+3,2,26-y,'#8a3c3c');ell(c,x,y,r,r*.7,INK);ell(c,x,y,r-1,r*.7-1,'#2f7c3c');ell(c,x-1.5,y-1.5,r*.6,r*.36,'#58ac50');for(let i=0;i<5;i++){const a=i/5*6.283+.6;for(let t=1;t<r-2;t++)R(c,x+Math.cos(a)*t,y+Math.sin(a)*t*.65,1,1,'#a4d47c')}}}
   else if(k==='concha'){for(let i=0;i<4;i++){const x=6+q(i)*20,y=9+q(i+6)*17,cl=['#f8ece0','#f0b8a8','#d8c0e0'][i%3];ell(c,x,y,3.4,2.8,'#8a6a50');ell(c,x,y-.4,2.6,2,cl);R(c,x-1,y-2,1,3,drk(cl,.2));R(c,x+1,y-2,1,3,drk(cl,.2))}}
   else if(k==='palo'){for(let i=0;i<22;i++){const y=22-i*.35+Math.sin(i/4)*1.4;R(c,5+i,y+3,1,1,'rgba(60,40,20,.4)');R(c,5+i,y-1,1,5,INK);R(c,5+i,y,1,3,i%5?'#b49c80':'#94785c');R(c,5+i,y,1,1,'#dccab0')}R(c,18,12,2,7,INK);R(c,19,12,1,7,'#b49c80')}
   else if(k==='kollof'){for(let i=0;i<5;i++){let x=7+i*4,y=26;for(let t=0;t<15;t++){R(c,x,y,2,2,t%4?'#5a4a24':'#8a7034');x+=Math.sin(t*.7+i)*1.4;y-=1.1}}ell(c,16,27,8,2,'#4a3c1e')}
   else if(k==='jardin'){R(c,1,20,30,11,INK);R(c,2,21,28,9,'#5c4030');R(c,2,21,28,1,'#8a6448');for(let i=0;i<8;i++){const x=3+i*3.5,y=24+(i%2)*2,col=P[(v+i%3)%6];ell(c,x+1,y-3,3,3.4,i%2?'#2f7a34':'#45983f');R(c,x-1,y-7+(i%3),4,3,INK);R(c,x,y-7+(i%3),2,3,col);R(c,x-1,y-6+(i%3),4,1,col);R(c,x,y-6+(i%3),1,1,'#fff4c0')}for(let x=2;x<30;x+=5){R(c,x,28,4,3,'#c4bcae');R(c,x,30,4,1,'#8a8478')}}
   else if(k==='seto'){for(let i=0;i<9;i++){const x=3+i*3.3;ell(c,x,22+(i%2),4.5,7,INK)}for(let i=0;i<9;i++){const x=3+i*3.3;ell(c,x,22+(i%2),3.6,6,'#2c6c34');ell(c,x-1,19+(i%2),2.4,2.6,'#54a448');R(c,x,16+(i*5)%7,1,1,'#a4dc78')}if(v%2)for(let i=0;i<6;i++)R(c,4+i*5,18+(i*3)%7,2,2,'#f4a8c0')}
   else if(k==='macetero'){for(const x of [8,22]){R(c,x-5,20,11,10,INK);R(c,x-4,21,9,8,'#b85c38');R(c,x-5,20,11,3,INK);R(c,x-4,21,9,1,'#e08c60');for(let i=0;i<5;i++){ell(c,x-3+i*1.7,17-(i%2)*3,2.6,2.8,'#3a8a3c');R(c,x-4+i*2,14+(i%2)*3,2,2,P[(v+i)%6])}}}
   else if(k==='lena'){for(let r=0;r<3;r++)for(let i=0;i<6-r;i++){const x=4+r*2.4+i*4.8,y=27-r*4.6;ell(c,x+1,y,2.9,2.9,INK);ell(c,x+1,y,2.1,2.1,'#d8ac70');ell(c,x+1,y,1,1,'#a87844')}}
  })}
const HOJA={aromo:[['#f8d838','#f0b820','#fff07c'],.6],notro:[['#e83c2c','#c02820','#ff7850'],.42],cerezo:[['#f8b4cc','#ec88b0','#ffe0ec'],.62],arrayan:[['#fbf6ec','#e8dcc8','#ffffff'],.34],chacay:[['#8a9a48','#66743a','#b4bc68'],2]},BLOS={};
/* a tree in flower: the same Gemini tree with some of its leaves turned to blossom */
function bloom(lk,kind){const id=lk+kind;if(BLOS[id])return BLOS[id];const im=kyLandIm(lk);if(!im)return null;const w=im.naturalWidth,h=im.naturalHeight,[hi,c]=mk(w,h);c.drawImage(im,0,0);const D=c.getImageData(0,0,w,h),d=D.data,[cols,am]=HOJA[kind],rgb=cols.map(q=>C3(q));
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3]<40)continue;const r=d[i],g=d[i+1],b=d[i+2];if(g<=r*1.04||g<44)continue;const n=vnoise(x,y,5,97)*.6+h2(x>>1,y>>1,98)*.4;if(n>am)continue;const k=g>140?rgb[2]:g>86?rgb[0]:rgb[1],s=Math.min(1.08,.62+g/255);d[i]=Math.min(255,k[0]*s);d[i+1]=Math.min(255,k[1]*s);d[i+2]=Math.min(255,k[2]*s)}
  c.putImageData(D,0,0);const [lo,l]=mk(w>>1,h>>1);l.imageSmoothingEnabled=true;l.drawImage(hi,0,0,w>>1,h>>1);HDP.set(lo,hi);return BLOS[id]=lo}
const OPENG=m=>!m.world&&!m.interior&&!m.dungeon&&!m.under&&!/^cave/.test(m.bg||'')&&!['ash'].includes(m.pal);
{const old=buildLayers;buildLayers=function(){const r=old.apply(this,arguments);if(!OPENG(M)||!GT)return r;
  const at=(x,y)=>x<0||y<0||x>=M.w||y>=M.h?'':grid[y][x],used=new Set((M.ents||[]).map(e=>e.x+','+e.y)),wet=M.trees==='mawida'||M.bg==='forest',dry=M.trees==='chacay',field=(x,y)=>(M.ov||[]).some(o=>(o.k==='cancha'||o.k==='estrado')&&x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h)||(M.scenes||[]).some(s=>x>=s.x&&x<s.x+s.w&&y>=s.y&&y<s.y+s.h);
  const add=(x,y,k,v,dy)=>PROPS.push({y:y+(dy===undefined?.3:dy),cvs:decor(k,v),dx:x*T,dy:y*T,dec:1});
  for(let y=1;y<M.h-1;y++)for(let x=0;x<M.w;x++){const ch=grid[y][x],u=h2(x,y,111),v=Math.floor(h2(x,y,112)*6);if(used.has(x+','+y)||field(x,y))continue;
    if(ch===','){
      const up=at(x,y-1);
      if(up==='$'&&(M.urb||M.place)){let a=x;while(at(a-1,y-1)==='$')a--;let b=x;while(at(b+1,y-1)==='$')b++;if(u<.5&&(x===a||x===b)){add(x,y,u<.2?'jardin':u<.34?'seto':u<.44?'macetero':'lena',v,-.02);continue}}
      if((up==='&'||up==='¤')&&u<.34){add(x,y,u<.17?'seto':'jardin',v,-.02);continue}
      const wat=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>at(x+a,y+b)==='~');
      const t=u*(M.urb?1.7:1);if(wat&&u<.4)add(x,y,'mata',v);else if(t<.035)add(x,y,'flor',v);else if(t<.06)add(x,y,'flor',(v+1)%6);else if(t<.1)add(x,y,'mata',v);else if(t<.118)add(x,y,'piedra',v);else if(wet&&t<.16)add(x,y,'helecho',v);else if(wet&&t<.172)add(x,y,'nalca',v);else if(wet&&t<.182)add(x,y,'hongo',v)}
    else if(ch==='.'&&!dry&&M.bg==='coast'){const sea=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>at(x+a,y+b)==='~');if(u<.045)add(x,y,'concha',v);else if(u<.06)add(x,y,'palo',v);else if(sea&&u<.16&&M.trees==='lafken')add(x,y,'kollof',v)}
    else if(ch==='.'&&u<.04)add(x,y,'piedra',v)}
  /* the steppe's chacay, in the same drawing as the other trees */
  for(const p of PROPS){const lk=p.cvs&&p.cvs._lk;if(!lk||!/^tree_chacay/.test(lk))continue;const cv=bloom('tree_koyam_'+lk.slice(-1),'chacay');if(cv){const ox=p.dx+p.cvs.width/2,oy=p.dy+p.cvs.height;p.cvs=cv;p.dx=Math.round(ox-cv.width/2);p.dy=oy-cv.height}}
  /* trees in flower */
  const kinds=M.urb?['cerezo','aromo','cerezo','arrayan']:M.trees==='mawida'?['notro','arrayan']:M.trees==='lafken'?['notro','aromo']:M.trees==='koyam'?['aromo','notro']:null;
  if(kinds)for(const p of PROPS){const lk=p.cvs&&p.cvs._lk;if(!lk||!/^tree_(koyam|lafken|mawida)/.test(lk))continue;const tx=Math.round(p.dx/T),ty=Math.round(p.dy/T),u=h2(tx,ty,113);if(u<(M.urb?.26:.1)){const cv=bloom(lk,kinds[Math.floor(h2(tx,ty,114)*kinds.length)]);if(cv){const ox=p.dx+p.cvs.width/2,oy=p.dy+p.cvs.height;p.cvs=cv;p.dx=Math.round(ox-cv.width/2);p.dy=oy-cv.height}}}
  return r}}

/* ---------- night: lamps and windows ---------- */
{const old=nightLights;nightLights=function(c){if(M&&OUTBG[M.bg]&&!M.world){const d=dayPhase();if(d.dark>=.05){const k=d.dark/.34,cx=CAM.x,cy=CAM.y-VY;
    for(const o of M.bld||[])if(o.k==='farol'){const X=o.x*T+8-cx,Y=(o.y+1)*T-40-cy;if(X>-60&&X<LW+60&&Y>-60&&Y<LH+60)GLOWS.push([X,Y])}
    c.save();c.globalCompositeOperation='lighter';for(const p of PROPS){const w=p.cvs&&p.cvs._win;if(!w)continue;const X=p.dx-cx,Y=p.dy-cy;if(X>LW||Y>LH||X<-140||Y<-140)continue;w.forEach((q,i)=>{if(h2(p.dx+i,p.dy,115)>.55)return;c.fillStyle='rgba(255,190,90,'+(.62*k).toFixed(3)+')';c.fillRect(X+q[0],Y+q[1],q[2],q[3]);c.fillStyle='rgba(255,170,70,'+(.16*k).toFixed(3)+')';c.fillRect(X+q[0]-2,Y+q[1]-2,q[2]+4,q[3]+5)})}c.restore()}}
  return old.apply(this,arguments)}}

/* ---------- the towns: asphalt, and people in everyday clothes ---------- */
for(const k of ['t_hombre','t_hombre2','t_peni','t_pescador','t_tren','t_jardin','t_joven','t_joven2','t_mujer','t_mujer2','t_lamngen','t_profe','t_nina','t_nino','t_abuelo','t_abuela','t_feria','t_varela'])LOOKS[k]=Object.assign({},/^t_(feria|tren|joven2|mujer|lamngen|profe|nina|abuela)/.test(k)?LOOKS.teacher:LOOKS.vecino,/^t_ni/.test(k)?{small:1}:{});
for(const k in PLACEDEF){const m=MAPS[k];if(!m)continue;if(PLACEDEF[k].kind==='city'&&!SPKEYS.includes(k)){m.urb=1;m.pave=1;m.pal=m.pal||'waria';m.amb=m.amb||'city';
    const who=(PLACEDEF[k].wingka[0]||{}).who||'',fem=/a$/.test(who),r=prng(k+'w'),F=['t_mujer','t_mujer2','t_abuela','t_profe'],H=['t_hombre','t_hombre2','t_abuelo','t_joven'];
    for(const e of m.ents){if(e.id===k+'_seller'){e.look='t_feria';e.fem=1}else if(e.id===k+'_chofer')e.look='t_hombre2';else if(e.id===k+'_mapu'){e.look='t_lamngen';e.fem=1}else if(e.id===k+'_wingka'){e.look=(fem?F:H)[Math.floor(r()*4)];e.fem=fem?1:0}}}}
{const W={c_concepcion:{chofer:'t_hombre2',w1:'t_mujer2',w2:'t_joven',foro:'t_joven2',rio:'t_abuelo'},bb_puente:{pesca:'t_pescador',nino:'t_nino'},c_sanpedro:{chofer:'t_hombre2',w1:'t_abuelo',w2:'t_mujer',m1:'t_nina'},sp_candelaria:{m:'t_profe',w1:'t_hombre',kid:'t_nino'},sp_bocasur:{w1:'t_abuelo',w2:'t_abuela',kid:'t_nina'},sp_costa:{m:'t_lamngen',w1:'t_mujer2',w2:'t_pescador',kid:'t_nino'},sp_huertos:{w1:'t_abuela'},sp_grande:{m:'t_peni',w1:'t_mujer',kid:'t_nina',t2:'t_profe',t5:'t_nino'},sp_michaihue:{w1:'t_hombre',kid:'t_nino',w2:'t_mujer'},sp_idahue:{w1:'t_joven',w2:'t_mujer2',m2:'t_nino'},sp_andalue:{m:'t_hombre',w1:'t_mujer',w2:'t_jardin'},c_lomas:{m:'t_peni',w1:'t_mujer2',kid:'t_nina',w2:'t_hombre2'}};
 for(const k in W){const m=MAPS[k];for(const e of m.ents)if(e.id){const s=e.id.slice(k.length+1);if(W[k][s])e.look=W[k][s];else if(s==='tren')e.look='t_tren',e.fem=1;else if(s==='seller'){e.look='t_feria';e.fem=1}}}
 for(const k of [...SPKEYS,'bb_puente'])if(MAPS[k].pave)MAPS[k].urb=k==='bb_puente'?'puente':1;
 /* a few passers-by in every neighbourhood */
 const say1=[[L('Peñi','Mari mari! Chumleimi?','¡Hola! ¿Cómo estás?'),'t_peni',0],[L('Lamngen','Mari mari, lamngen! Chew amuaimi?','¡Hola, hermana! ¿A dónde vas?'),'t_lamngen',1],[L('Vecina','Buenas tardes, que les vaya bien.','(en castellano)'),'t_mujer',1],[L('Vecino','¡Permiso, permiso, que se me va la micro!','(en castellano)'),'t_hombre',0],[L('Estudiante','Tengo prueba mañana y no he abierto el cuaderno.','(en castellano)'),'t_joven2',1],[L('Pichi domo','Mari mari! Chumleimi?','¡Hola! ¿Cómo estás?'),'t_nina',1],[L('Vecino','Bonito día para caminar, ¿no?','(en castellano)'),'t_abuelo',0],[L('Estudiante','¿Han visto un perro café? Se llama Tarro.','(en castellano)'),'t_joven',0]];
 SPKEYS.forEach((k,i)=>{for(let j=0;j<3;j++){const [ln,look,fem]=say1[(i*3+j)%8],m=MAPS[k],g=m.rows.map(q=>[...q]),R2=reachable(g,m.arrive[0],m.arrive[1]).filter(([x,y])=>x>4&&y>4&&x<m.w-5&&y<m.h-5&&g[y][x]==='='&&!m.ents.some(e=>Math.abs(e.x-x)+Math.abs(e.y-y)<6)),p=R2[Math.floor(prng(k+j+'paseo')()*R2.length)];if(p)m.ents.push({id:k+'_p'+j,kind:'npc',look,fem,x:p[0],y:p[1],dir:'down',fixed:0,talk:()=>say([ln])})}})}
/* the two home lofs have earth paths, not slabs */
MAPS.lof.pave=0;MAPS.nlof.pave=0;
