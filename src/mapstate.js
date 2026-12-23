/* ============================================================
   MAP STATE + LAYER BUILDING
   ============================================================ */
const PENSPOT=[[10,2],[12,3],[14,2],[11,3],[15,3]];
let CUR='rupu',M=null,grid=null,ents=[],LAYERS=[],GT=null,PROPS=[],RUKAS=[],SCN=[];
const P={x:1,y:6,fx:1,fy:6,ox:1,oy:6,t:0,moving:false,dir:'down',spd:.125};
const WALK=new Set(['.',',','"','=','_','P','m','g','p','S','q','k','A','b','@','a','w','e']);
function inB(x,y){return x>=0&&y>=0&&x<M.w&&y<M.h}
function walk(x,y){return inB(x,y)&&WALK.has(grid[y][x])}
function entAt(x,y,skip){return ents.find(e=>e!==skip&&e.x===x&&e.y===y)}
const C3=h=>hexRGB(h);
const PL={G0:C3('#18481c'),G1:C3('#307c34'),G2:C3('#48a048'),G3:C3('#80c868'),GY:C3('#58b058'),GL:C3('#90d890'),GM:C3('#70b870'),
  S0:C3('#b08848'),S1:C3('#d8b878'),S2:C3('#ecd498'),S3:C3('#f8ecc0'),
  W0:C3('#182060'),W1:C3('#2c4c9c'),W2:C3('#4068b8'),W3:C3('#6890d8'),WF:C3('#a8c8f8'),
  D1:C3('#a87848'),D2:C3('#c89860'),D3:C3('#e0bc80'),
  C0:C3('#201810'),C1:C3('#3c2c20'),C2:C3('#5a4430'),C3:C3('#78604a'),CD:C3('#4a3828'),
  FW:C3('#f8f8f8'),FY:C3('#f8d848'),FR:C3('#e85868')};
const PL0=Object.assign({},PL);
const PALS={
  nagche:{G0:'#24461a',G1:'#3e7426',G2:'#5c9c34',G3:'#9ccc58',GY:'#6aa83c',GL:'#a4d070',GM:'#80b450',D1:'#9a6438',D2:'#b8844c',D3:'#d6aa68',FR:'#d83850',FY:'#f8d040',FW:'#fff8e8'},
  nagforest:{G0:'#10301e',G1:'#1e4e30',G2:'#2e6a3e',G3:'#5a9a5c',GY:'#3a7a46',GL:'#6aa070',GM:'#4a8a56',D1:'#5a4a30',D2:'#6e5a3a',D3:'#8a7450',FR:'#c8a0f0',FY:'#f0e890',FW:'#e8fff0'},
  pewenche:{G0:'#1e3a2a',G1:'#2e5a3e',G2:'#4a7a54',G3:'#7aa880',GY:'#5a8a62',GL:'#9ac0a0',GM:'#6a9a72',S0:'#8a98b0',S1:'#c4d0e2',S2:'#e6edf6',S3:'#ffffff',D1:'#7a6a5a',D2:'#948472',D3:'#b0a08c',FR:'#f0f0ff',FY:'#ffe0a0',FW:'#ffffff'},
  ash:{G0:'#2a2a24',G1:'#4a4a3a',G2:'#62624e',G3:'#8a8a70',GY:'#6a6a54',GL:'#9a9a80',GM:'#7a7a62',S0:'#3a3434',S1:'#5a5252',S2:'#6e6464',S3:'#8a8080',D1:'#4a3a32',D2:'#5a4a40',D3:'#74645a',FR:'#f86018',FY:'#ffb040',FW:'#d0c0b0'},
  williche:{G0:'#123a2a',G1:'#1e5a3c',G2:'#2e7a4c',G3:'#5aa870',GY:'#3a8a58',GL:'#7ab890',GM:'#4a9a66',S0:'#7a7a6a',S1:'#a8a894',S2:'#c4c2ac',S3:'#e0dec8',D1:'#5a4a3a',D2:'#6e5c48',D3:'#8a7860',FR:'#e04880',FY:'#f0e070',FW:'#ffffff'},
  wilcave:{C0:'#0a1214',C1:'#1e2e34',C2:'#2a3e46',C3:'#46606a',CD:'#22343a'},
  pewcave:{C0:'#140808',C1:'#3a1a14',C2:'#4a2620',C3:'#6a382c',CD:'#2c1410'},
  nagcave:{C0:'#0e1610',C1:'#26322a',C2:'#3a4a3c',C3:'#56685a',CD:'#2e3c30'},
  rukain:{C0:'#1a0e06',C1:'#38220e',C2:'#54381c',C3:'#74542e',CD:'#2a180a'},
  puelmapu:{G0:'#5a4a16',G1:'#8a7224',G2:'#b09434',G3:'#d8c05c',GY:'#c0a040',GL:'#e8d47c',GM:'#caa84c',S0:'#9a8456',S1:'#c4ac78',S2:'#dcc896',S3:'#f0e2b8',D1:'#8a6a3a',D2:'#aa8850',D3:'#c8a86c',FR:'#d84830',FY:'#f8e048',FW:'#fff8e0'},
  salar:{G0:'#6a6240',G1:'#8a8258',G2:'#a89e70',G3:'#c8c094',GY:'#b0a878',GL:'#d8d0a8',GM:'#beb484',S0:'#c0bcae',S1:'#dedacc',S2:'#efecdf',S3:'#fffdf2',D1:'#a89a7e',D2:'#c0b496',D3:'#d8ccb0',W0:'#4a6a62',W1:'#6a9a8a',W2:'#8ab8a6',W3:'#b0d8c6',WF:'#e0f4ea',FR:'#d84830',FY:'#f8e048',FW:'#ffffff'},
  puelcave:{C0:'#160f06',C1:'#3a2a12',C2:'#55401e',C3:'#74582c',CD:'#2c2010'},
  ngoylaf:{G0:'#2e3a30',G1:'#44544a',G2:'#5a6e60',G3:'#84988a',GY:'#68806e',GL:'#98ac9e',GM:'#788c7e',S0:'#8a887c',S1:'#aaa89a',S2:'#c2c0b2',S3:'#d8d6c8',W0:'#20303e',W1:'#32485a',W2:'#466078',W3:'#64809a',WF:'#9ab4c8',D1:'#7a7468',D2:'#948e80',D3:'#aca698',FR:'#9a8a90',FY:'#c0b890',FW:'#e8e8e0'},
  ngoynag:{G0:'#323a2c',G1:'#485444',G2:'#5e6c58',G3:'#869480',GY:'#6c7c66',GL:'#9aa894',GM:'#7c8c76',D1:'#78705e',D2:'#8e8674',D3:'#a8a08e',FR:'#9a8488',FY:'#bcb488',FW:'#e4e4da'},
  ngoypew:{G0:'#303a38',G1:'#46544e',G2:'#5c6c64',G3:'#84948c',GY:'#6a7c72',GL:'#98a8a0',GM:'#7a8c82',S0:'#8e96a2',S1:'#b2bac4',S2:'#ccd2da',S3:'#e4e8ee',D1:'#767270',D2:'#8c8886',D3:'#a6a2a0',FR:'#a0929a',FY:'#c2bca0',FW:'#f0f0f4'},
  ngoywil:{G0:'#243430',G1:'#384c44',G2:'#4a6056',G3:'#70877a',GY:'#587064',GL:'#84988c',GM:'#667c70',S0:'#767a72',S1:'#9aa096',S2:'#b4b8ac',S3:'#ccd0c4',D1:'#5e584c',D2:'#746e60',D3:'#8e887a',FR:'#8e8290',FY:'#b0ac84',FW:'#e2e6dc'},
  ngoypuel:{G0:'#4a4630',G1:'#645e42',G2:'#7c7654',G3:'#9e9878',GY:'#8a8462',GL:'#aea890',GM:'#948e6e',S0:'#8e887a',S1:'#aea896',S2:'#c4beac',S3:'#d8d4c4',D1:'#7e7662',D2:'#948c76',D3:'#aaa28c',FR:'#9a8a84',FY:'#beb48e',FW:'#e8e6da'},
  stgo:{C0:'#3a3a44',C1:'#5a5a66',C2:'#73737e',C3:'#8e8e98',CD:'#4a4a54',G0:'#1e4420',G1:'#2f6630',G2:'#428442',G3:'#6aa862',GY:'#4e8a4a',GL:'#80b878',GM:'#60a058',S0:'#7a7a80',S1:'#9a9aa2',S2:'#b2b2ba',S3:'#c8c8d0',D1:'#8a7050',D2:'#a28866',D3:'#bca380',FR:'#d84850',FY:'#f8d048',FW:'#ffffff'},
  munche:{C0:'#083038',C1:'#114a56',C2:'#1a5e6c',C3:'#2a7a88',CD:'#0c3a44',G0:'#0a3a42',G1:'#11525c',G2:'#1a6c76',G3:'#2e919a',GY:'#207a84',GL:'#48aab2',GM:'#2a8690',S0:'#1e5e74',S1:'#2a7a92',S2:'#3996ae',S3:'#52b2c8',W0:'#041824',W1:'#082836',W2:'#0e3a4c',W3:'#165064',WF:'#2a7a92',D1:'#1a5a6a',D2:'#247486',D3:'#3290a2',FR:'#ff8a9a',FY:'#ffe9a0',FW:'#d8fbff'},
  munchedeep:{C0:'#06242e',C1:'#0e3a48',C2:'#164c5c',C3:'#246478',CD:'#0a2e3a',G0:'#062830',G1:'#0a3a44',G2:'#104c58',G3:'#1c6874',GY:'#145866',GL:'#2a7e8c',GM:'#1a6472',S0:'#123e50',S1:'#1a5468',S2:'#246a80',S3:'#328298',W0:'#020e16',W1:'#041a26',W2:'#082634',W3:'#0e3444',WF:'#1a5468',D1:'#0e4050',D2:'#165264',D3:'#206678',FR:'#ff8a9a',FY:'#ffe9a0',FW:'#d8fbff'},
  ngoycave:{C0:'#10141a',C1:'#242c38',C2:'#323c4a',C3:'#4c5868',CD:'#1c242e'},
  niebla:{G0:'#3a4440',G1:'#4e5a54',G2:'#64726a',G3:'#8a988e',GY:'#708076',GL:'#9aa89e',GM:'#7a8a80',D1:'#5a5a52',D2:'#6e6e64',D3:'#88887c',FR:'#a8b8c0',FY:'#c8d8d0',FW:'#e8f4f0'}};
const WALLS={ruka:['#6a4a26','#9a7444','#84603a','#3a2812','#140c04'],williche:['#34464e','#5e7a84','#4a626a','#1c2a30','#0a1214'],lafken:['#5a4430','#8a7058','#78604a','#3c2c20','#201810'],pewenche:['#2e2224','#5a4448','#463438','#1a1214','#0a0606'],puelmapu:['#4a3a22','#7a6240','#604c30','#2a2012','#120c04'],ngoyman:['#2e3a4a','#54667e','#425264','#1a222e','#0a0e14'],chumpall:['#0e4a56','#2a8a9a','#1a6a7a','#062a34','#02141a'],santiago:['#7e7e88','#b2b2bc','#9898a2','#44444e','#1c1c22'],nagche:['#3c4c3e','#6e8a68','#5a7058','#243026','#0e160e']};
function applyPal(){Object.assign(PL,PL0);const p=PALS[M.pal];if(p)for(const k in p)PL[k]=C3(p[k])}
function gtype(ch){if(ch==='~'||ch==='v'||ch==='6')return'~';if(ch==='a'||ch==='w'||ch==='h'||ch==='j'||ch==='8')return'a';if(ch==='.'||ch===','||ch==='='||ch==='_'||ch==='%'||ch==='"'||ch==='Y'||ch==='b')return ch;if(ch==='T'||ch==='W'||ch==='f')return',';return M.floor}
function gAt(x,y){if(x<0||y<0||x>=M.w||y>=M.h)return null;return GT[y][x]}
function edgeDist(tx,ty,lx,ly,pred){let d=99;const E=15.5;
  if(pred(gAt(tx-1,ty)))d=Math.min(d,lx+.5);if(pred(gAt(tx+1,ty)))d=Math.min(d,E-lx);
  if(pred(gAt(tx,ty-1)))d=Math.min(d,ly+.5);if(pred(gAt(tx,ty+1)))d=Math.min(d,E-ly);
  if(d<99)return d;
  if(pred(gAt(tx-1,ty-1)))d=Math.min(d,Math.hypot(lx+.5,ly+.5));if(pred(gAt(tx+1,ty-1)))d=Math.min(d,Math.hypot(E-lx,ly+.5));
  if(pred(gAt(tx-1,ty+1)))d=Math.min(d,Math.hypot(lx+.5,E-ly));if(pred(gAt(tx+1,ty+1)))d=Math.min(d,Math.hypot(E-lx,E-ly));
  return d}
const isLand=g=>g!==null&&g!=='~',isWater=g=>g==='~',isGrass=g=>g===','||g==='"'||g==='Y';
function vnoise(x,y,s,k){const gx=Math.floor(x/s),gy=Math.floor(y/s),fx=x/s-gx,fy=y/s-gy,a=h2(gx,gy,k),b=h2(gx+1,gy,k),c=h2(gx,gy+1,k),d=h2(gx+1,gy+1,k),u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const BAYER=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
/* Dec 13: the ground can be evaluated on a finer grid (GS=2: the 2x overworld, src/kuyhd.js). gx, gy may then be fractional
   game pixels; GFN() gives the index of the fine pixel, so dithers, grain and checkers come out at the fine size. At GS=1
   with whole pixels every result is exactly what it was. */
let GS=1;const GFN=v=>Math.floor(v*GS);
function ditherRamp(ramp,n,gx,gy){const t=Math.max(0,Math.min(.999,n))*(ramp.length-1),i=Math.floor(t),f=t-i;return ramp[Math.min(ramp.length-1,f>(BAYER[GFN(gy)&3][GFN(gx)&3]+.5)/16?i+1:i)]}
function ctGrass(gx,gy){
  let n=vnoise(gx,gy,44,5)*.75+vnoise(gx,gy,14,6)*.25;n=Math.max(0,Math.min(1,(n-.22)/.56));
  const ramp=[lerp3(PL.G0,PL.G1,.35),PL.G1,lerp3(PL.G1,PL.G2,.5),PL.G2,lerp3(PL.G2,PL.G3,.4),lerp3(PL.G2,PL.G3,.7)];
  let col=ditherRamp(ramp,n,gx,gy);
  const cx=gx>>2,cy=gy>>2;if(h2(cx,cy,41)<.16){const lx=gx&3,ly=gy&3;if((lx===1&&ly<3)||(lx===2&&ly===1))col=lerp3(col,PL.G3,.6);else if(lx===1&&ly===3)col=lerp3(col,PL.G0,.5)}
  if(h2(gx>>4,gy>>4,11)<.07){const fx=3+Math.floor(h2(gx>>4,gy>>4,12)*10),fy=3+Math.floor(h2(gx>>4,gy>>4,13)*10),dx=(gx&15)-fx,dy=(gy&15)-fy;if(dx===0&&dy===0)return PL.FY;if(Math.abs(dx)+Math.abs(dy)===1)return PL.FW}
  return col}
function grassPix(gx,gy,base){
  if(CT)return ctGrass(gx,gy);
  const tx=gx>>4,ty=gy>>4,lx=gx&15,ly=gy&15;
  if(h2(tx,ty,11)<.18){const fx=3+Math.floor(h2(tx,ty,12)*10),fy=3+Math.floor(h2(tx,ty,13)*10),dx=lx-fx,dy=ly-fy;
    if(dx===0&&dy===0)return PL.FY;if(Math.abs(dx)+Math.abs(dy)===1)return h2(tx,ty,14)<.5?PL.FW:PL.FR}
  for(let k=0;k<3;k++){const fx=2+Math.floor(h2(tx,ty,20+k)*12),fy=3+Math.floor(h2(tx,ty,30+k)*11),dx=lx-fx,dy=ly-fy;
    if((dx===0&&dy===0)||(dy===1&&Math.abs(dx)===1))return PL.G1;if(dx===0&&dy===-1&&k===0)return PL.G3}
  return base}
/* organic edges, ported from Kewün Newen and Kuyfi Mapu (Dec 22, 2026): the sand of a shore reaches a few pixels into the water tiles beside it, never the other way, so nothing
   the player can walk on ever looks like water; grass and sand meet along a soft noisy line instead of tile squares */
function nearLand(tx,ty,lx,ly){let best=null,bd=99;const E=15.5;
  for(const [dx,dy,d] of [[-1,0,lx+.5],[1,0,E-lx],[0,-1,ly+.5],[0,1,E-ly],[-1,-1,Math.hypot(lx+.5,ly+.5)],[1,-1,Math.hypot(E-lx,ly+.5)],[-1,1,Math.hypot(lx+.5,E-ly)],[1,1,Math.hypot(E-lx,E-ly)]]){
    const g=gAt(tx+dx,ty+dy);if(isLand(g)&&d<bd){bd=d;best=g}}return best}
function coastOff(tx,ty,gx,gy){const narrow=(isLand(gAt(tx-1,ty))&&isLand(gAt(tx+1,ty)))||(isLand(gAt(tx,ty-1))&&isLand(gAt(tx,ty+1)));
  const o=.5+vnoise(gx,gy,15,93)*7.5+vnoise(gx,gy,5,94)*1.8;return narrow?Math.min(o,3):o}
const gsb=(gx,gy)=>-3.5+vnoise(gx,gy,11,95)*9+vnoise(gx,gy,4,96)*1.5;   // where grass meets sand: >0 grass reaches into the sand tile, <0 sand into the grass tile
/* paths meet grass along the same kind of soft line, a little tighter, and every corner between two kinds of ground is a quarter circle */
const isB=(x,y)=>gAt(x,y-1)==='b'||gAt(x,y+1)==='b'||gAt(x-1,y)==='b'||gAt(x+1,y)==='b';   // a bridge stands over the water: no bank beside it
const psb=(gx,gy)=>-1.6+vnoise(gx,gy,13,87)*4.2;
function softDist(tx,ty,lx,ly,pred,r){let d=edgeDist(tx,ty,lx,ly,pred);const E=15.5,dx=Math.min(pred(gAt(tx-1,ty))?lx+.5:99,pred(gAt(tx+1,ty))?E-lx:99),dy=Math.min(pred(gAt(tx,ty-1))?ly+.5:99,pred(gAt(tx,ty+1))?E-ly:99);
  if(dx<r&&dy<r)d=Math.min(d,r-Math.hypot(r-dx,r-dy));return d}
const isPath=g=>g==='=',isSand=g=>g==='.';
const ASH0=C3('#4a4438'),ASH1=C3('#3a362c'),ASH2=C3('#5e5848');
function ashPix(gx,gy){const h=h2(GFN(gx),GFN(gy),21);return h<.032?ASH1:h<.042?ASH2:ASH0}
function gpix(gx,gy,f,gov){
  const tx=gx>>4,ty=gy>>4,lx=gx-(tx<<4),ly=gy-(ty<<4),g=gov||GT[ty][tx];
  if(g==='a')return ashPix(gx,gy);
  if(g==='~'){
    let dl=edgeDist(tx,ty,lx,ly,isLand);
    if(!M.lava&&WB){   // round the convex corners of lakes and ponds (small enclosed water gets a wider radius)
      const E=15.5,dx=Math.min(isLand(gAt(tx-1,ty))?lx+.5:99,isLand(gAt(tx+1,ty))?E-lx:99),dy=Math.min(isLand(gAt(tx,ty-1))?ly+.5:99,isLand(gAt(tx,ty+1))?E-ly:99);
      const nar=(isLand(gAt(tx-1,ty))&&isLand(gAt(tx+1,ty)))||(isLand(gAt(tx,ty-1))&&isLand(gAt(tx,ty+1))),r=nar?6:WB[ty][tx]<=90?15:11;
      if(dx<r&&dy<r)dl=Math.min(dl,r-Math.hypot(r-dx,r-dy))}
    if(!M.lava&&dl<12){const off=coastOff(tx,ty,gx,gy);const lg=dl<off||isB(tx,ty)?nearLand(tx,ty,lx,ly):null;if(lg==='b')dl=99;else{if(dl<off){if(lg&&lg!=='~'){if(off-dl<1.6&&(lg==='.'||lg==='='))return PL.S1;return gpix(gx,gy,f,lg==='='?'.':lg)}}dl-=off}}
    const BW=blackWater();if(dl<1)return M.lava?[40,16,12]:BW?[34,27,22]:PL.W0;
    if(dl<2.2+(((gx>>1)+f)%3===0?1:0))return M.lava?[255,236,150]:BW?[214,202,156]:PL.WF;
    if(dl<3.6)return M.lava?[255,170,60]:BW?[146,128,92]:PL.W3;
    let dep=dl<99?dl:wdep(gx,gy);dep+=Math.sin(gx*.09+gy*.05)*1.6+Math.sin(gx*.031-gy*.07)*2;
    const TIERS=BW?[[112,96,70],[92,78,56],[74,62,46],[60,50,38],[48,40,32],[38,32,27]]:M.lava?[[255,200,80],[250,150,40],[230,100,30],[200,70,24],[170,50,20],[140,36,16]]:[[104,152,228],[80,128,214],[64,108,198],[52,90,180],[42,74,160],[34,60,140]];
    let ti=dep<6?0:dep<10?1:dep<16?2:dep<24?3:dep<34?4:5;
    const nb=[6,10,16,24,34][ti];if(ti<5&&nb-dep<1.4&&((GFN(gx)+GFN(gy))&1)===0)ti++;
    let col=TIERS[ti];
    const ph=f*2.094,w1=Math.sin(gx*.21+gy*.62+ph)+Math.sin(gx*.07-gy*.33+ph*.5+1.3);
    if(M.lava){if(w1>1.5)col=lerp3(col,[255,240,170],.6);else if(w1<-1.5)col=lerp3(col,[60,20,10],.5);return col}
    if(w1>1.62)col=lerp3(col,[176,212,248],.65);else if(w1>1.45&&(GFN(gx)&1))col=lerp3(col,[150,196,244],.45);else if(w1<-1.6)col=lerp3(col,[20,40,100],.3);
    const u=(gx+f*3+((gy>>3)%2)*6)%14,v=gy%9;
    if(ti<=2&&((v===3&&(u===0||u===3))||(v===4&&(u===1||u===2))))col=lerp3(col,[200,224,252],.6);
    if(h2(gx>>2,gy,f+50)<.012)return[236,246,255];
    return col}
  if(g==='.'||g==='='){
    const dg=gov?99:g==='='&&M.pave?edgeDist(tx,ty,lx,ly,isGrass):softDist(tx,ty,lx,ly,isGrass,g==='='?6:9),thr=g==='='?(M.pave?1.6+((gx*7+gy*3)%3)*.7:psb(gx,gy)+1):gsb(gx,gy)+1;
    if(dg<thr-1)return grassPix(gx,gy,PL.G2);if(dg<thr)return PL.G0;
    if(g==='.'&&dg<thr+5&&h2(GFN(gx),GFN(gy),97)<.035)return (h2(GFN(gx),GFN(gy),98)<.5?PL.G1:PL.G2);   // stray tufts out on the sand
    if(g==='.'&&!gov&&!M.pave&&softDist(tx,ty,lx,ly,isPath,8)<-psb(gx,gy))return gpix(gx,gy,f,'=');
    if(g==='.'&&CT){const dw=edgeDist(tx,ty,lx,ly,isWater);if(M.lava?dw<2.2:dw+.5+vnoise(gx,gy,15,93)*7.5<1.6)return PL.S1;return ditherRamp([PL.S1,lerp3(PL.S1,PL.S2,.5),PL.S2,lerp3(PL.S2,PL.S3,.5)],vnoise(gx,gy,14,21)*.6+vnoise(gx,gy,5,22)*.4,gx,gy)}
    if(g==='.'){const dw=edgeDist(tx,ty,lx,ly,isWater);if(M.lava?dw<2.2:dw+.5+vnoise(gx,gy,15,93)*7.5<1.6)return PL.S1;
      const n=h2(gx,gy,1);if(n<.03)return PL.S1;if(n>.992)return PL.S3;
      if(gy%4===0&&(gx+((gy>>2)%3)*5)%14<3&&h2(gx>>4,gy>>2,5)<.5)return PL.S1;return PL.S2}
    if(M.pave){ // concrete slabs, each a little different, bevelled, cracked, stained, with the sheds' shadows on them
      const u=gx&7,v=gy&7,tone=(h2(gx>>3,gy>>3,69)-.5)*14;let col;
      if(u===7||v===7)col=PL.GM;else if(u===0||v===0)col=lerp3(PL.GL,[255,255,255],.25);else if(u===6||v===6)col=lerp3(PL.GL,PL.GM,.45);
      else{const n=h2(gx,gy,70);col=n<.08?lerp3(PL.GL,PL.GM,.3):n>.95?lerp3(PL.GL,[255,255,255],.15):PL.GL}
      col=[col[0]+tone,col[1]+tone,col[2]+tone];
      if(h2(gx>>3,gy>>3,72)<.07&&Math.abs(u-v)<1&&u>0&&u<6)col=lerp3(col,PL.GM,.6);
      if(h2(gx>>4,gy>>4,73)<.12){const dx=lx-8,dy=ly-9,r=dx*dx/30+dy*dy/12;if(r<1)col=lerp3(col,[60,64,60],.22*(1-r))}   // oil and rust stains
      const sh=(a,b)=>GT[b]&&grid[b]&&grid[b][a]==='7';let ao=0;
      if(sh(tx,ty-1)&&ly<9)ao=Math.max(ao,ly<6?.36:(9-ly)/3*.36*(((gx+gy)&1)?1:.6));
      if(sh(tx-1,ty)&&lx<6)ao=Math.max(ao,(6-lx)/6*.3);
      if(ao)col=[col[0]*(1-ao),col[1]*(1-ao),col[2]*(1-ao)*1.04];
      return col}
    if(!gov&&softDist(tx,ty,lx,ly,isSand,6)<psb(gx,gy)+.6)return gpix(gx,gy,f,'.');
    if(CT){if(h2(gx>>1,gy>>1,8)<.035)return (gy&1)?PL.D1:lerp3(PL.D3,[255,255,255],.25);return ditherRamp([PL.D1,lerp3(PL.D1,PL.D2,.5),PL.D2,lerp3(PL.D2,PL.D3,.5),PL.D3],vnoise(gx,gy,12,31)*.7+vnoise(gx,gy,4,32)*.3,gx,gy)}
    if(h2(gx>>1,gy>>1,8)<.07)return (gy&1)?PL.D1:PL.D3;return PL.D2}
  if(g==='b'){const vy=Math.floor(ly),vx=((Math.floor(gx)%4)+4)%4;if(vy<2||vy>13)return vy<=0||vy>=15?[60,36,20]:[120,78,40];return vx===0?[90,58,30]:(h2(gx>>2,Math.floor(gy),3)<.2?[150,100,56]:[170,118,66])}
  if(g===','||g==='"'){if(!gov){if(!M.pave){const dp=softDist(tx,ty,lx,ly,isPath,8),bp=-psb(gx,gy);if(dp<bp)return gpix(gx,gy,f,'=');if(dp<bp+1)return PL.G0}
    const ds=softDist(tx,ty,lx,ly,isSand,9),b=-gsb(gx,gy);if(ds<b)return gpix(gx,gy,f,'.');if(ds<b+1)return PL.G0}if(g===',')return grassPix(gx,gy,PL.G2)}
  if(g==='Y')return grassPix(gx,gy,PL.GY);
  if(g==='"'&&CT){const u=gx%8,v=gy%8,ox=(gx>>3)%2?1:0,d=Math.hypot(u-3.5-ox*.5,v-4);if(d>3.9)return ctGrass(gx,gy);if(d>3.2)return PL.G0;
    if(h2(gx,gy,77)<.07&&d<2.8)return PL.FY;const fu=Math.max(0,Math.floor(u)),fv=Math.max(0,Math.floor(v)),leaf=(fu*2+fv+((gx>>3)*3))%4;return leaf===0?PL.G0:(fu+fv<6?PL.G3:leaf===1?PL.G1:PL.G2)}
  if(g==='"'){const u=gx%8,v=gy%8,d=Math.hypot(u-3.5,v-3.5);if(d>3.6)return PL.G2;if(d>2.9)return PL.G0;if(u+v<5&&d<2.4)return PL.G3;if((u===3||u===4)&&(v===3||v===4))return PL.G0;return PL.G1}
  if(g==='_'){const u=gx%8,v=gy%8,fu=(u+8)%8,fv=(v+8)%8,fine=GS>1;   // on the 2x ground gx is fractional: the slab joints are drawn as one fine pixel (they had vanished, leaving only the dark slabs)
    let col=(fine?(fu>=7.5||fv>=7.5):(u===7||v===7))?PL.C1:(fine?(fu<.5||fv<.5):(u===0||v===0))?PL.C3:(h2(gx>>3,gy>>3,4)<.25?PL.CD:PL.C2);
    if(gAt(tx,ty-1)==='%'&&ly<4)col=lerp3(col,[10,6,4],.45);return col}
  if(g==='%'){if(GS>1){const fu=(gx%4+4)%4,fv=(gy%4+4)%4;return ((gx>>2)+(gy>>2))%2&&(fu<.5||fv<.5)?PL.C1:PL.C0}return ((gx>>2)+(gy>>2))%2&&(gx%4===0||gy%4===0)?PL.C1:PL.C0}
  return PL.S2;
}
function wdep(gx,gy){const fx=(gx-8)/16,fy=(gy-8)/16,x0=Math.floor(fx),y0=Math.floor(fy),ax=fx-x0,ay=fy-y0;
  const W=(x,y)=>{x=Math.max(0,Math.min(M.w-1,x));y=Math.max(0,Math.min(M.h-1,y));return WD[y][x]};
  const v=(W(x0,y0)*(1-ax)+W(x0+1,y0)*ax)*(1-ay)+(W(x0,y0+1)*(1-ax)+W(x0+1,y0+1)*ax)*ay;return v*16-8}
let WD=null,WB=null;
function waterBodies(){WB=GT.map(r=>r.map(()=>0));const seen=GT.map(r=>r.map(()=>0));
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){if(GT[y][x]!=='~'||seen[y][x])continue;const q=[[x,y]],cells=[];seen[y][x]=1;let edge=false;
    while(q.length){const [a,b]=q.pop();cells.push([a,b]);if(a===0||b===0||a===M.w-1||b===M.h-1)edge=true;
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=a+dx,yy=b+dy;if(xx<0||yy<0||xx>=M.w||yy>=M.h||seen[yy][xx]||GT[yy][xx]!=='~')continue;seen[yy][xx]=1;q.push([xx,yy])}}
    const n=edge?999:cells.length;for(const [a,b] of cells)WB[b][a]=n}}
function buildLayers(){
  applyPal();GT=grid.map(r=>r.map(gtype));waterBodies();
  WD=GT.map(r=>r.map(g=>g==='~'?99:0));
  for(let it=0;it<40;it++){let ch=0;for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){if(WD[y][x]===0)continue;let m=WD[y][x];
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy;const n=(xx<0||yy<0||xx>=M.w||yy>=M.h)?6:WD[yy][xx];if(n+1<m)m=n+1}
    if(m!==WD[y][x]){WD[y][x]=m;ch=1}}if(!ch)break}
  const mw=M.w*T,mh=M.h*T;LAYERS=[];
  if(M.world){const gcv=worldGround();LAYERS=[gcv,gcv,gcv];PROPS=[];RUKAS=[];
    for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const wp=worldProp(grid[y][x],x,y);if(wp)PROPS.push(wp)}return}
  const [sc,sx]=mk(mw,mh);drawGroundStatics(sx);
  let base=null;
  for(let f=0;f<3;f++){
    const [cvs,c]=mk(mw,mh),id=c.createImageData(mw,mh),d=id.data;
    if(!base){for(let gy=0;gy<mh;gy++)for(let gx=0;gx<mw;gx++){const col=gpix(gx,gy,0),i=(gy*mw+gx)*4;d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];d[i+3]=255}base=new Uint8ClampedArray(d)}
    else{d.set(base);for(let ty=0;ty<M.h;ty++)for(let tx=0;tx<M.w;tx++){if(GT[ty][tx]!=='~')continue;
      for(let gy=ty*T;gy<ty*T+T;gy++)for(let gx=tx*T;gx<tx*T+T;gx++){const col=gpix(gx,gy,f),i=(gy*mw+gx)*4;d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2]}}}
    c.putImageData(id,0,0);c.drawImage(sc,0,0);LAYERS.push(cvs);
  }
  PROPS=[];RUKAS=[];
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const ch=grid[y][x];
    if('iyouzed'.includes(ch)){const wp=worldProp(ch,x,y);if(wp)PROPS.push(wp)}
    else if(ch==='T'){const tc=treeCanvas(Math.floor(h2(x,y,2)*3),M.trees);PROPS.push({y:y+.9,cvs:tc,dx:x*T+8-(tc.width>>1),dy:y*T+16-tc.height+(y===0?6:0),sh:[x*T+8,y*T+14,7,2]})}
    else if(ch==='h'){const tc=burntTree(Math.floor(h2(x,y,26)*3));PROPS.push({y:y+.9,cvs:tc,dx:x*T+8-(tc.width>>1),dy:y*T+16-tc.height,sh:[x*T+8,y*T+14,6,2]})}
    else if(ch==='#')PROPS.push({y:y+.8,cvs:rockCanvas(Math.floor(h2(x,y,2)*2)),dx:x*T,dy:y*T+2,sh:[x*T+8,y*T+14,7,2]});
    else if(ch==='V')PROPS.push({y:y+.9,cvs:boardCanvas(),dx:x*T-4,dy:y*T-6,sh:[x*T+8,y*T+15,10,2],board:1});
    else if(ch==='Z')PROPS.push({y:y+.9,loom:1,dx:x*T,dy:y*T-6,sh:[x*T+8,y*T+15,8,2]});
    else if(ch==='U')PROPS.push({y:y+.9,pot:1,dx:x*T,dy:y*T,sh:[x*T+8,y*T+14,7,2]});
    else if(ch==='M')PROPS.push({y:y+.9,cvs:kulonCanvas(Math.floor(h2(x,y,7)*2)),dx:x*T-2,dy:y*T-8,sh:[x*T+8,y*T+14,8,2]});
    else if(ch==='x')PROPS.push({y:y+.9,cvs:pickCanvas(M.pickStyle||'diwen',Math.floor(h2(x,y,7)*2)),dx:x*T-2,dy:y*T-10,sh:[x*T+8,y*T+14,7,2]});
    else if(ch==='$'&&(x===0||grid[y][x-1]!=='$')&&(y===0||grid[y-1][x]!=='$'))PROPS.push(houseProp(x,y));
    else if(ch==='R'&&(x===0||grid[y][x-1]!=='R')&&(y===0||grid[y-1][x]!=='R')){
      let bw=0,bh=0;while(x+bw<M.w&&grid[y][x+bw]==='R')bw++;while(y+bh<M.h&&grid[y+bh][x]==='R')bh++;
      const rk=rukaCanvas(bw,bh);PROPS.push({y:y+bh-.1,cvs:rk.cvs,dx:x*T-rk.ox,dy:y*T-rk.oy,sh:[x*T+bw*8+3,y*T+bh*16-1,bw*8+2,3]});
      RUKAS.push([x*T+rk.smoke[0],y*T+rk.smoke[1]]);
      const dtx=x+(bw>>1),dty=y+bh-1;
      if(M.doors&&M.doors[dtx+','+dty])PROPS.push({y:y+bh-.05,door:1,dx:dtx*T+3,dy:y*T+bh*16-13,sh:[dtx*T+8,dty*T+15,5,2]})}}
}
function drawGroundStatics(c){
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const ch=grid[y][x],X=x*T,Y=y*T;
    if(ch==='%'){const below=y+1<M.h?grid[y+1][x]:'%';
      const WC=WALLS[M.wall||(M.region==='nagche'?'nagche':M.region==='pewenche'?'pewenche':M.region==='williche'?'williche':M.region==='puelmapu'?'puelmapu':M.region==='ngoyman'?'ngoyman':M.region==='chumpall'?'chumpall':M.region==='santiago'?'santiago':'lafken')];
      if(below!=='%'){R(c,X,Y+5,16,11,WC[0]);R(c,X,Y+4,16,1,WC[1]);R(c,X,Y+5,16,1,WC[2]);
        for(let r=0;r<3;r++){const yy=Y+6+r*3+ (r===2?1:0),off=((r+x)%2)*4;R(c,X,yy+2,16,1,WC[3]);for(let k=0;k<3;k++)R(c,X+((off+k*7)%16),yy,1,2,WC[3])}
        R(c,X,Y+15,16,1,WC[4]);
        if(M.region==='williche'){for(let k=0;k<3;k++){const mx=Math.floor(h2(x,y,80+k)*14);if(h2(x,y,90+k)<.6){R(c,X+mx,Y+5,2,1,'#3a8a5a');R(c,X+mx,Y+6+k*3,1,1,'#e8e0c8')}}}
        if(M.region==='pewenche'){for(let k=0;k<3;k++){const mx=Math.floor(h2(x,y,80+k)*14);if(h2(x,y,90+k)<.55){R(c,X+mx,Y+6+k*3,1,2,'#f86018');R(c,X+mx+1,Y+7+k*3,1,1,'#ffb040')}}}
        if(M.region==='nagche'){for(let k=0;k<4;k++){const mx=Math.floor(h2(x,y,80+k)*15);if(h2(x,y,90+k)<.6)R(c,X+mx,Y+5,2,1+Math.floor(h2(x,y,95+k)*3),'#4a7a3a')}
          if(h2(x,y,99)<.35){const rx=X+3+Math.floor(h2(x,y,98)*10);for(let i=0;i<6;i++)R(c,rx+(i%3===2?1:0),Y+6+i,1,1,'#5a3e22')}}}}
  }
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const ch=grid[y][x],X=x*T,Y=y*T;
    if(ch==='W'){R(c,X,Y,16,16,'#a07a30');for(let r=0;r<4;r++)for(let k=0;k<5;k++){const sx=X+1+k*3+(r%2),sy=Y+1+r*4;R(c,sx,sy,1,3,'#e8c050');R(c,sx,sy,1,1,'#f8e090');R(c,sx+1,sy+2,1,1,'#806020')}}
    else if(ch==='f'){const L=x>0&&grid[y][x-1]==='f',Rr=x<M.w-1&&grid[y][x+1]==='f',U=y>0&&grid[y-1][x]==='f',D=y<M.h-1&&grid[y+1][x]==='f';
      R(c,X+6,Y+3,4,12,'#181018');R(c,X+7,Y+4,2,10,'#8a5a30');R(c,X+7,Y+4,1,10,'#b07a40');
      if(L||Rr){const x0=L?X:X+7,x1=Rr?X+16:X+9;R(c,x0,Y+5,x1-x0,3,'#181018');R(c,x0,Y+6,x1-x0,1,'#a86c38');R(c,x0,Y+10,x1-x0,3,'#181018');R(c,x0,Y+11,x1-x0,1,'#a86c38')}
      if(U)R(c,X+7,Y,2,4,'#8a5a30');if(D)R(c,X+7,Y+14,2,2,'#8a5a30')}}
  // Nagche tiles: a ash ground, w dry stream bed, j stump, 8 log pile, h burnt tree
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const ch=grid[y][x],X=x*T,Y=y*T;
    if(ch==='a'||ch==='w'||ch==='j'||ch==='8'||ch==='h'){
      if(h2(x,y,23)<.25)R(c,X+Math.floor(h2(x,y,24)*12),Y+Math.floor(h2(x,y,25)*12),3,1,'#2a2622')}
    if(ch==='w'){const L2=grid[y][x-1]==='w',R2=grid[y][x+1]==='w',U2=grid[y-1]&&grid[y-1][x]==='w',D2=grid[y+1]&&grid[y+1][x]==='w';
      R(c,X,Y+3,16,10,'#8a7a5a');R(c,X,Y+5,16,6,'#a08c66');for(let k=0;k<7;k++){const px=X+1+((k*5+x*3)%14),py=Y+5+((k*3+y)%6);ell(c,px,py,1.6,1,'#b8a480');R(c,px,py,1,1,'#d0bc96')}
      if(!U2&&!L2&&!R2){}if(!U2)R(c,X,Y+3,16,1,'#5a4e3a');if(!D2)R(c,X,Y+12,16,1,'#5a4e3a');if(!L2)R(c,X,Y+3,1,10,'#5a4e3a');if(!R2)R(c,X+15,Y+3,1,10,'#5a4e3a');
      for(let k=0;k<3;k++)R(c,X+2+k*5,Y+8+(k%2),2,1,'#6a5a40')}
    if(ch==='j'){ell(c,X+8,Y+13,7,3,'#1a1410');R(c,X+3,Y+6,10,7,'#6a4a2a');R(c,X+3,Y+6,2,7,'#4a3018');R(c,X+11,Y+6,2,7,'#4a3018');ell(c,X+8,Y+6,5.5,2.5,'#c8a060');ell(c,X+8,Y+6,4,1.6,'#a88048');ell(c,X+8,Y+6,2,.9,'#c8a060');R(c,X+7,Y+5,1,1,'#e0c080');R(c,X+5,Y+9,1,3,'#3a2410')}
    if(ch==='8'){const e=(a,b)=>grid[b]&&grid[b][a]==='8';for(let r=0;r<2;r++)for(let k=0;k<2;k++){const lx=X+k*8+(r?4:0),ly=Y+2+r*7;R(c,lx-4,ly,16,5,'#7a5a34');R(c,lx-4,ly,16,1,'#9a7848');R(c,lx-4,ly+4,16,1,'#4a3018')}
      if(!e(x+1,y)){for(let r=0;r<2;r++){ell(c,X+13,Y+4+r*7,3,2.5,'#c8a060');ell(c,X+13,Y+4+r*7,2,1.6,'#a88048');ell(c,X+13,Y+4+r*7,1,.8,'#e0c080')}}
      if(!e(x,y-1))R(c,X,Y,16,2,'#3a3028')}
}
  // Petu Mongeleiñ tiles: 6 salmon cage, 9 metal fence, 7 shed roof
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const ch=grid[y][x],X=x*T,Y=y*T,at=(a,b)=>a>=0&&b>=0&&a<M.w&&b<M.h?grid[b][a]:'';
    if(ch==='6'){const L=at(x-1,y)==='6',U=at(x,y-1)==='6',cx=L?X:X+16,cy=U?Y:Y+16;
      if(!L&&!U){ell(c,X+16,Y+16,14,12,'#2a2a30');ell(c,X+16,Y+16,12,10,'#3a2c1c');ell(c,X+16,Y+16,11,9,'#4a3a26');
        for(let k=0;k<12;k++){const a=k/12*6.283;R(c,Math.round(X+16+Math.cos(a)*13),Math.round(Y+16+Math.sin(a)*11),2,2,'#c8c8c0')}
        for(let k=0;k<6;k++)R(c,X+8+k*3,Y+12+(k%2)*6,2,1,'#7a6a58');void cx;void cy}}
    else if(ch==='9'){const Lh=at(x-1,y)==='9',Rh=at(x+1,y)==='9',Uv=at(x,y-1)==='9',Dv=at(x,y+1)==='9';
      R(c,X+7,Y+1,2,14,'#5a5e66');R(c,X+7,Y+1,1,14,'#9aa0aa');
      if(Lh||Rh){const x0=Lh?X:X+7,x1=Rh?X+16:X+9;for(let yy=Y+3;yy<Y+13;yy+=3)for(let xx=x0;xx<x1;xx+=2)R(c,xx+((yy>>1)%2),yy,1,1,'#8a9098');R(c,x0,Y+2,x1-x0,1,'#b0b6c0')}
      if(Uv||Dv){for(let yy=Y;yy<Y+16;yy+=2)R(c,X+5+((yy>>1)%2)*5,yy,1,1,'#8a9098')}}
    else if(ch==='7'){const e=(a,b)=>at(a,b)==='7';   // a corrugated metal shed: ridged roof lit from the upper left, eaves, a front wall
      let up=0;while(e(x,y-up-1))up++;let dn=0;while(e(x,y+dn+1))dn++;const hgt=up+dn+1,t0=up/hgt;
      for(let yy=0;yy<16;yy++){const t=(up*16+yy)/(hgt*16),base=lerp3([176,182,190],[112,118,126],t);
        for(let xx=0;xx<16;xx+=1){const ph=(X+xx)%4,col=ph===0?lerp3(base,[236,240,246],.45):ph===1?base:ph===2?lerp3(base,[60,64,72],.25):lerp3(base,[40,44,50],.45);
          c.fillStyle='rgb('+col.map(Math.round).join(',')+')';c.fillRect(X+xx,Y+yy,1,1)}}
      if(h2(x,y,31)<.3){R(c,X+3+((x*5)%8),Y+4+((y*3)%6),3,2,'rgba(150,80,40,.45)')}                           // rust patches
      if(!e(x,y-1)){R(c,X,Y,16,1,'#e8ecf2');R(c,X,Y+1,16,1,'#c8ccd2')}
      if(!e(x,y+1)){R(c,X,Y+10,16,1,'#2a2e34');R(c,X,Y+11,16,4,'#5a5e66');for(let k=1;k<16;k+=4)R(c,X+k,Y+11,1,4,'#4a4e56');R(c,X,Y+15,16,1,'#1a1c20');
        if(h2(x,y,33)<.5)R(c,X+5,Y+11,6,4,'#2e3238')}                                                            // front wall, a dark door
      if(!e(x-1,y)){R(c,X,Y,1,16,'#d8dce2')}if(!e(x+1,y)){R(c,X+15,Y,1,16,'#2a2e34');R(c,X+14,Y,1,16,'#4e525a')}
      void t0}}
  for(const sc of (M.scenes||[]))if(sc.type==='palin'){const X=sc.x*T+2,Y=sc.y*T+2,w=sc.w*T-4,h=sc.h*T-4;
    R(c,X,Y,w,1,'#f8f8f0');R(c,X,Y+h-1,w,1,'#f8f8f0');R(c,X,Y,1,h,'#f8f8f0');R(c,X+w-1,Y,1,h,'#f8f8f0');R(c,X+w/2,Y,1,h,'#e8e8e0');
    ell(c,X+w/2,Y+h/2,5,4,'#e8e8e0');ell(c,X+w/2,Y+h/2,4,3,'#64b850')}
}
function placeNear(x,y,isEnt){
  const seen=new Set(),q=[[x,y]];
  while(q.length){const [a,b]=q.shift();const k=a+','+b;if(seen.has(k))continue;seen.add(k);
    if(walk(a,b)&&!entAt(a,b)&&!(isEnt&&a===P.x&&b===P.y)&&grid[b][a]!=='S')return [a,b];
    if(seen.size>900)break;for(const [d,e] of [[1,0],[-1,0],[0,1],[0,-1]])if(inB(a+d,b+e))q.push([a+d,b+e])}
  return [x,y];
}
const RFLAG={lafkenche:'free1',nagche:'free2',wenteche:'free3',pewenche:'free4',williche:'free5',puelche:'free6'};
const awake=r=>!!S.flags[RFLAG[r]];
const SONGSET={chumpall:{battle:'deepBattle',boss:'deepBoss'},ngoyman:{battle:'ngoyBattle',boss:'ngoyBoss'},puelmapu:{puel:'puel',puelG:'puelG',lof:'puelLof',lofG:'puelLofG',cave:'puelCave',battle:'puelBattle',boss:'puelBoss',ngen:'puelNgen'},williche:{lof:'wilLof',lofG:'wilLofG',cave:'wilCave',battle:'wilBattle',boss:'wilBoss',ngen:'wilNgen'},pewenche:{nag:'pew',nagG:'pewG',lof:'pewLof',lofG:'pewLofG',cave:'pewCave',battle:'pewBattle',boss:'pewBoss',ngen:'pewNgen'},nagche:{lof:'nagLof',lofG:'nagLofG',cave:'nagCave',battle:'nagBattle',boss:'nagBoss',ngen:'nagNgen'}};
const rsong=n=>{const r=M&&M.region;return (SONGSET[r]&&SONGSET[r][n])||n};
function mapSong(){const m=MAPS[CUR];if(m.ngenmap)return rsong(awake(m.region)?'ngen':'cave');const s=m.song;if(!awake(m.region)&&(s==='coast'||s==='lof'||s==='nag'||s==='pew'||s==='wil'||s==='puel'))return rsong(s+'G');return rsong(s)}
function loadMap(id,x,y,quiet){TALKER=null;
  CUR=id;M=MAPS[id];
  grid=M.rows.map(r=>r.split(''));
  for(let yy=0;yy<M.h;yy++)for(let xx=0;xx<M.w;xx++){const c=grid[yy][xx];
    if((c==='P'||c==='C'||c==='K'||c==='k'||c==='L'||c==='x')&&S.flags['t:'+id+':'+xx+','+yy])grid[yy][xx]=M.floor;}
  if(S.flags['gate:'+id])for(let yy=0;yy<M.h;yy++)for(let xx=0;xx<M.w;xx++){if(grid[yy][xx]==='G')grid[yy][xx]=M.floor;if(grid[yy][xx]==='O')grid[yy][xx]='q'}
  PZ={n:0,lit:new Set()};
  if(S.flags['pz:'+id]){for(let yy=0;yy<M.h;yy++)for(let xx=0;xx<M.w;xx++)if(grid[yy][xx]==='E')grid[yy][xx]=M.floor;if(M.pz)for(const k in M.pz.tiles)PZ.lit.add(k)}
  if(!awake(M.region))for(let yy=0;yy<M.h;yy++)for(let xx=0;xx<M.w;xx++)if(grid[yy][xx]==='A')grid[yy][xx]=M.floor;
  if(S.flags.free1)for(let yy=0;yy<M.h;yy++)for(let xx=0;xx<M.w;xx++)if(grid[yy][xx]==='6')grid[yy][xx]='~';
  if(M.region==='wenteche'?S.flags.free3:M.region==='pewenche'?S.flags.free4:S.flags.free2)for(let yy=0;yy<M.h;yy++)for(let xx=0;xx<M.w;xx++){const ch=grid[yy][xx];if(ch==='w')grid[yy][xx]='~';else if(ch==='a')grid[yy][xx]=',';else if(ch==='h')grid[yy][xx]='T';else if(ch==='8')grid[yy][xx]='"'}
  if(S.flags.wind)for(let yy=0;yy<M.h;yy++)for(let xx=0;xx<M.w;xx++)if(grid[yy][xx]==='X')grid[yy][xx]=M.floor;
  if(S.flags.snow)for(let yy=0;yy<M.h;yy++)for(let xx=0;xx<M.w;xx++)if(grid[yy][xx]==='^')grid[yy][xx]=M.floor;
  if(S.flags.bramble)for(let yy=0;yy<M.h;yy++)for(let xx=0;xx<M.w;xx++)if(grid[yy][xx]==='Ñ')grid[yy][xx]=M.floor;
  if(S.flags.lelfun)for(let yy=0;yy<M.h;yy++)for(let xx=0;xx<M.w;xx++)if(grid[yy][xx]==='D')grid[yy][xx]=M.floor;
  if(M.gates)gateTiles();S.flags['v:'+id]=1;
  buildLayers();
  ents=[];P.x=x;P.y=y;if(typeof TRAIL!=='undefined')TRAIL.length=0;
  const [px0,py0]=placeNear(x,y);P.x=px0;P.y=py0;P.fx=P.x;P.fy=P.y;P.moving=false;
  for(const e0 of M.ents||[]){
    if(e0.flag&&S.flags[e0.flag])continue;
    if(e0.req&&!S.flags[e0.req])continue;
    const e=Object.assign({},e0);
    const [ex,ey]=e.fixed||e.path?[e.x,e.y]:placeNear(e.x,e.y,true);e.x=ex;e.y=ey;e.fx=ex;e.fy=ey;e.cd=30+rnd(60);e.dir=e.dir||'down';e.pi=0;e.wait=e.pause||0;e.bt=rnd(400);e.ox=e.x;e.oy=e.y;
    ents.push(e)}
  if(false){let i=0;for(const e0 of M.ents)if(e0.herd&&e0.flag&&S.flags[e0.flag]){const sp=PENSPOT[i++];ents.push({kind:'animal',look:e0.look,x:sp[0],y:sp[1],fx:sp[0],fy:sp[1],ox:sp[0],oy:sp[1],pen:[10,2,15,3],cd:30+rnd(60),wait:0,dir:i%2?'left':'right',home:1})}}
  SCN=(M.scenes||[]).map(s=>Object.assign({},s,{pl:[0,1,2,3].map(i=>({x:s.x*T+s.w*T*(i<2?.3:.7),y:s.y*T+s.h*T*(.3+.4*(i%2)),dir:'right'}))}));
  S.map=id;fade=16;grace=40;
  if(!quiet)showBanner(M.name,G(M.g));
  playSong(mapSong());
  if(typeof playAmb==='function')playAmb(ambFor(M.bg));
  persist();
}
