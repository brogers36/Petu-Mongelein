/* ============================================================
   RENDER (everything drawn at 256x224 into LO, then blitted at 2x; text drawn crisp on top)
   ============================================================ */
let TRAIL=[];let OV=[];let SNAP=false;const CAM={x:0,y:0};
/* the battle takes place on the overworld itself: a snapshot of the map around the party, without people or HUD */
function mapSnap(){if(!M)return null;const ov=OV;OV=[];SNAP=true;try{renderMap()}catch(e){console.error(e)}SNAP=false;OV=ov;const [cv,c]=mk(LW,LH);c.drawImage(lx.canvas,0,0);return cv}
/* the battle's own landscape, built from the overworld's materials: the map's palette, its grass or ash or sand, its trees, its sea */
const WBG={};
function worldBG(){
  if(!M)return null;const key=CUR+'|'+(M.trees||'')+'|'+(S.flags.free2?'f':'')+(awake(M.region)?'a':'');if(WBG[key])return WBG[key];
  const [cv,c]=mk(LW,LH),ash=M.floor==='a',sand=M.floor==='.',coast=M.bg==='coast',dark=M.bg==='forest'&&!awake(M.region),HZ=84;
  const rgb=a=>'rgb('+Math.round(a[0])+','+Math.round(a[1])+','+Math.round(a[2])+')';
  // sky
  {const top=ash?[88,84,80]:dark?[70,96,120]:[96,160,228],bot=ash?[150,142,128]:dark?[150,170,190]:[190,222,248];
    for(let y=0;y<HZ;y++){c.fillStyle=rgb(lerp3(top,bot,y/HZ));c.fillRect(0,y,LW,1)}
    for(let k=0;k<5;k++){const x=(k*67+19)%LW,y=10+(k*23)%34,w=22+(k%3)*10;const cc=ash?'rgba(120,112,104,.8)':'rgba(255,255,255,.9)';ell(c,x,y,w,5,cc);ell(c,x-w*.3,y-3,w*.5,4,cc);ell(c,x+w*.25,y-2,w*.45,3.5,cc)}}
  // distant hills in the map's own dark green, then a dense line of the map's trees on the horizon
  {const h0=ash?[70,64,58]:lerp3(PL.G0,[40,60,90],.35),h1=ash?[96,90,80]:lerp3(PL.G1,[60,80,110],.35);
    for(let x=0;x<LW;x++){const y1=HZ-18-Math.round(Math.sin(x/37)*6+Math.sin(x/13)*2),y2=HZ-9-Math.round(Math.sin(x/23+2)*4);c.fillStyle=rgb(h0);c.fillRect(x,y1,1,HZ-y1);c.fillStyle=rgb(h1);c.fillRect(x,y2,1,HZ-y2)}
    const style=ash?'quemado':(M.trees||'koyam');
    for(let k=0;k<20;k++){const tr=treeCanvas(k%3,style),sc=.5+(k%2)*.08,w=Math.round(tr.width*sc),h=Math.round(tr.height*sc),x=Math.round(-10+k*14+h2(k,1,3)*6),y=HZ-h+2+(k%2);c.drawImage(tr,x,y,w,h)}}
  // the ground: the same pixels the overworld is made of
  {const im=c.createImageData(LW,LH-HZ),d=im.data;
    for(let y=0;y<LH-HZ;y++)for(let x=0;x<LW;x++){const gx=x+37,gy=y+HZ+91;let col;
      if(ash){const n=h2(gx,gy,21);col=n<.12?[36,32,26]:n>.9?[110,102,90]:[74,68,56];if(h2(gx>>2,gy>>2,23)<.05)col=[58,52,44]}
      else if(sand){const n=h2(gx,gy,1);col=n<.03?PL.S1:n>.992?PL.S3:(gy%4===0&&(gx+((gy>>2)%3)*5)%14<3&&h2(gx>>4,gy>>2,5)<.5)?PL.S1:PL.S2}
      else col=ctGrass(gx,gy);
      if(y<3)col=lerp3(col,ash?[30,28,24]:PL.G0,.6-y*.2);
      const i=(y*LW+x)*4;d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];d[i+3]=255}
    c.putImageData(im,0,HZ)}
  if(coast){ // a strip of the sea behind the beach
    for(let y=HZ-6;y<HZ+4;y++){const t=(y-HZ+6)/10;c.fillStyle=rgb(lerp3(PL.W3||[40,90,160],PL.WF||[120,180,220],t*.6));c.fillRect(0,y,LW,1)}
    for(let k=0;k<30;k++){const x=(k*41+7)%LW,y=HZ-5+(k%9);c.fillStyle='rgba(255,255,255,.55)';c.fillRect(x,y,3+(k%3),1)}
    for(let y=HZ+4;y<HZ+10;y++){c.fillStyle=rgb(lerp3(PL.S1,PL.S2,(y-HZ-4)/6));c.fillRect(0,y,LW,1)}}
  // nearer props from the map: a couple of its trees at the edges, stones, tufts
  {const style=ash?'quemado':(M.trees||'koyam');for(const [x,y,v,sc] of [[-6,HZ-6,0,.9],[232,HZ-2,1,.85],[20,HZ+2,2,.7],[205,HZ+6,0,.6]]){const tr=treeCanvas(v,style),w=Math.round(tr.width*sc),h=Math.round(tr.height*sc);ell(c,x+w/2,y+h,w/2.6,2,'rgba(0,10,20,.25)');c.drawImage(tr,x,y,w,h)}
    for(const [x,y,v] of [[36,HZ+22,0],[150,HZ+14,1],[88,HZ+6,2]]){const r=rockCanvas(v);ell(c,x+8,y+12,8,2,'rgba(0,10,20,.25)');c.drawImage(r,x,y)}}
  if(dark){c.fillStyle='rgba(10,30,20,.28)';c.fillRect(0,0,LW,LH)}
  return WBG[key]=cv}
function bands(c,y0,y1,cols){const n=cols.length,h=(y1-y0)/n;
  for(let i=0;i<n;i++){const ya=Math.round(y0+i*h),yb=Math.round(y0+(i+1)*h);R(c,0,ya,LW,yb-ya,cols[i]);
    if(i<n-1){c.fillStyle=cols[i+1];for(let x=0;x<LW;x+=2)c.fillRect(x+((yb>>0)%2),yb-2,1,1);c.fillStyle=cols[i];for(let x=1;x<LW;x+=2)c.fillRect(x,yb,1,1)}}}
function ridge(c,y0,amp,seed,fill,rim){const pts=[];for(let x=0;x<=LW;x+=2)pts.push([x,Math.round(y0-amp*(.55+.3*Math.sin(x*.022+seed)+.2*Math.sin(x*.062+seed*2)+.12*Math.sin(x*.166+seed*3)))]);
  c.fillStyle=fill;c.beginPath();c.moveTo(0,LH);for(const [x,y] of pts)c.lineTo(x,y);c.lineTo(LW,LH);c.closePath();c.fill();if(rim)for(const [x,y] of pts)R(c,x,y,2,1,rim)}
function araucaria(c,x,y,h,col){R(c,x,y-h,1,h,col);for(let k=0;k<4;k++){const w=Math.round(h*.4*(1-k*.15)),yy=y-h+k*3;R(c,x-w,yy+1,w*2+1,1,col);R(c,x-w,yy+2,1,1,col);R(c,x+w,yy+2,1,1,col)}}
function condor(c,x,y,fl){c.fillStyle='#16101a';const f=fl>0?-1:1;R(c,x-1,y,3,1,'#16101a');for(let i=1;i<7;i++)R(c,x-1-i,y+(i>3?f:0),1,1,'#16101a');for(let i=1;i<7;i++)R(c,x+1+i,y+(i>3?f:0),1,1,'#16101a');R(c,x,y,1,1,'#f0f0f0')}
function paintLand(c,t,dim){
  bands(c,0,140,dim?['#3a3a4a','#46465a','#55556a','#646478','#727286','#808094']:['#18204a','#283078','#4048a0','#7a58a0','#c06c98','#f09078','#ffc890']);
  if(!dim){for(let k=0;k<26;k++)if((t+k*7)%50<40)R(c,(k*97)%LW,(k*53)%40,1,1,'#fff');ell(c,196,128,13,13,'#ffd8a0');ell(c,196,128,10,10,'#fff0c0')}
  ridge(c,98,46,1.3,dim?'#5a5a6c':'#5058a0',dim?'#7a7a8c':'#8a96cc');
  c.fillStyle=dim?'#6a6a7c':'#6870b8';c.beginPath();c.moveTo(116,136);c.lineTo(165,48);c.lineTo(176,48);c.lineTo(226,136);c.closePath();c.fill();
  c.fillStyle=dim?'#4a4a5c':'#4a5294';c.beginPath();c.moveTo(170,48);c.lineTo(176,48);c.lineTo(226,136);c.lineTo(185,136);c.closePath();c.fill();
  c.fillStyle=dim?'#a8a8b4':'#f4f8ff';c.beginPath();c.moveTo(163,52);c.lineTo(178,52);c.lineTo(184,62);c.lineTo(179,59);c.lineTo(175,64);c.lineTo(171,59);c.lineTo(167,63);c.lineTo(164,58);c.lineTo(158,62);c.closePath();c.fill();
  for(let k=0;k<5;k++){const p=((t*.3+k*36)%180)/180;ell(c,171+p*16+Math.sin(p*5+k)*3,46-p*30,3+p*7,2+p*5,dim?'#9a9aa8':'#d8d8e4')}
  ridge(c,128,16,4.2,dim?'#3e4840':'#2c5a34',dim?'#56605a':'#4a8a4a');
  for(let i=0;i<13;i++)araucaria(c,10+i*20+(i%2)*5,134+(i%3)*2,14+(i*7)%7,dim?'#2a302c':'#163a1e');
  ridge(c,138,8,7.1,dim?'#363e3a':'#1f4628');
  bands(c,138,168,dim?['#56667e','#4a5a72','#3e4e66']:['#4a8ad4','#3a70c0','#2858a8','#1e4a96']);
  for(let k=0;k<26;k++){const x=(k*53+Math.floor(t*.3))%LW,y=140+(k*17)%26;R(c,x,y,4+(k%3)*3,1,dim?'#8a9ab0':'#a8d0f8')}
  for(let x=0;x<LW;x++){const y=Math.round(167+Math.sin(x*.04+t/50)*2.5+Math.sin(x*.14));R(c,x,y,1,LH-y,dim?'#8a846e':'#ecd498');R(c,x,y,1,1,dim?'#c8c8c8':'#ffffff');if((x+y)%7===0)R(c,x,y+6+(x%20),1,1,dim?'#6e6a5a':'#d0b070')}
  if(!dim)for(let i=0;i<3;i++){const bx=Math.round((t*.25+i*85)%(LW+40)-20),by=Math.round(30+i*11+Math.sin(t/25+i)*3);condor(c,bx,by,Math.sin(t/12+i))}
}
let VIGNC=null;
function cutFx(c,dark){
  if(!VIGNC){VIGNC=document.createElement('canvas');VIGNC.width=LW;VIGNC.height=LH;const v=VIGNC.getContext('2d');
    const id=v.createImageData(LW,LH),d=id.data;
    for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){const i=(y*LW+x)*4;
      const dx=(x-128)/128,dy=(y-104)/112,q=dx*dx+dy*dy*.8;
      let a=q>.5?Math.min(120,(q-.5)*170):0;
      const n=h2(x,y,77);if(n<.05)a+=10;else if(n>.96)a-=8;
      d[i]=0;d[i+1]=0;d[i+2]=8;d[i+3]=Math.max(0,a)}
    v.putImageData(id,0,0)}
  c.globalAlpha=dark?1:.8;c.drawImage(VIGNC,0,0);c.globalAlpha=1;
}
function renderEndCut(){
  if(!ECUT)return;const t=++ECUT.t,i=ECUT.i,c=lx;
  if(i===0){paintLand(c,frame,true);
    const a=Math.min(1,t/200);
    c.fillStyle='rgba(190,190,205,'+Math.max(0,.3-a*.3)+')';c.fillRect(0,0,LW,LH);
    for(let k=0;k<14;k++){const x=(k*47+Math.sin(k*3)*20)%LW,y=LH-((t*.8+k*37)%(LH+40));R(c,x,y,1,9,'rgba(230,236,248,'+(.5-y/LH*.3)+')');R(c,x,y+7,1,2,'#ffffff')}
    const gr=c.createLinearGradient(0,0,0,LH);gr.addColorStop(0,'rgba(255,214,130,'+(a*.18)+')');gr.addColorStop(1,'rgba(255,170,90,'+(a*.06)+')');c.fillStyle=gr;c.fillRect(0,0,LW,LH)}
  else if(i===1){paintLand(c,frame,false);
    const names=[undefined,'mawida','pewen','kuruf','lelfun'];
    for(let k=0;k<5;k++){const x=28+k*50,bob=Math.sin(frame/22+k)*3;drawNgen(c,x,160+bob,1.6,frame+k*7,names[k])}
    for(let k=0;k<10;k++){const a2=((frame*.5+k*29)%160)/160;ell(c,20+(k*53)%(LW-30),150-a2*120,1.5,1.5,'rgba(255,240,180,'+(1-a2)+')')}
    for(let k=0;k<3;k++){const bx=((frame*.3+k*90)%(LW+40))-20,by=30+k*12,w2=Math.sin(frame/6+k)>0?2:3;R(c,bx-w2,by,w2,1,'#2a2030');R(c,bx+1,by,w2,1,'#2a2030')}}
  else if(i===2){bands(c,0,170,['#1a1030','#241a44','#2e2254','#3a2c64','#463672']);
    for(let k=0;k<40;k++)if((frame+k*11)%60<50)R(c,(k*97)%LW,(k*37)%90,1,1,'#fff');
    ell(c,210,32,11,11,'#f8f4e0');
    for(let k=0;k<16;k++){const bw=13+(k*13)%15,bx=k*17-5,bh=50+((k*53)%70),by=180-bh;R(c,bx,by,bw,bh+50,k%2?'#241e3e':'#2e2850');R(c,bx+bw-2,by,2,bh+50,'#1a1430');
      for(let wy=by+4;wy<175;wy+=6)for(let wx=bx+2;wx<bx+bw-3;wx+=4)if(h2(wx,wy,3)<.6)R(c,wx,wy,2,3,h2(wx,wy,4)<.5?'#ffe080':'#f0b860')}
    R(c,0,180,LW,44,'#2a2444');
    for(let k=0;k<7;k++){const a2=((frame/90+k*.14)%1);const sx2=20+k*34+Math.sin(a2*4+k)*6;OV.push(()=>txt(['mari mari','chaltu','küpange','newen','kümey','pewkayal','mapu'][k],sx2,20+a2*150,'rgba(255,240,190,'+(1-a2)*.9+')',12,'center'))}}
  else{paintLand(c,frame,false);
    const gr2=c.createLinearGradient(0,0,0,LH);gr2.addColorStop(0,'rgba(255,170,90,.18)');gr2.addColorStop(1,'rgba(90,40,70,.2)');c.fillStyle=gr2;c.fillRect(0,0,LW,LH);
    const rk=rukaCanvas(3,2);ell(c,195,175,40,5,'rgba(0,0,0,.3)');c.drawImage(rk.cvs,150,120,rk.cvs.width*1.7,rk.cvs.height*1.7);
    {const hs=ctCharSprite2x(heroLook(),'down',0);c.drawImage(hs,84,96,54,96)}
    {const ks=ctCharSprite2x('kuku','down',0);c.drawImage(ks,130,100,50,90)}
    for(let k=0;k<9;k++){const a2=((frame+k*18)%130)/130;ell(c,40+(k*31)%180,190-a2*90,1.5,1.5,'rgba(255,230,150,'+(1-a2)*.8+')')}
    const gl=.5+.3*Math.sin(frame/18);for(const [rr,al] of [[26,.10],[18,.16],[10,.22]])ell(c,110,170,rr,rr*.4,'rgba(255,226,130,'+(al*gl)+')')}
  cutFx(c,false);
}
function renderCut(){
  if(ECUT)return renderEndCut();
  if(!CUT)return;const q=CUT.L[CUT.i],t=++CUT.t,c=lx;if(!q)return;
  const n=q.ls.length,T2=n>1?Math.min(1,(CUT.ln+Math.min(1,(t-CUT.lt)/520)*.7)/(n-1)):Math.min(1,t/900);CUT.g+=(T2-CUT.g)*.022;                    // the camera follows the text
  const g=CUT.g,p=q.pan[0]+(q.pan[1]-q.pan[0])*g,im=q.k!=='title'&&CUTIM[q.k];
  if(im&&im.complete&&im.naturalWidth){const w=im.naturalWidth*LH/im.naturalHeight,ox=(w-LW)*p,oy=Math.round((q.tilt||0)*Math.min(1,g*2)*2)/2+(q.k==='mikro'?(Math.floor(t/7)%9===0?.5:0):0);
    c.drawImage(im,-ox,-oy,w,LH);if(oy>0)c.drawImage(im,ox*im.naturalWidth/w,im.naturalHeight-3,LW*im.naturalWidth/w,2,0,LH-oy,LW,oy+1);if(CUTFX[q.k])CUTFX[q.k](c,t,u=>u*w-ox,v=>v*LH-oy)}
  else if(q.old!==undefined)cutOld(q.old,t);else{R(c,0,0,LW,LH,'#0c0e16');CUTPIC[q.k](c,t,p)}
  if(t<24){c.fillStyle='rgba(6,6,14,'+(1-t/24)+')';c.fillRect(0,0,LW,LH)}
}
cutOld=function(i,t){const c=lx;
  const sea=(y0,y1,cols,dark)=>{bands(c,y0,y1,cols);for(let k=0;k<40;k++){const x=(k*61+frame*.4)%LW,y=y0+((k*23)%(y1-y0));R(c,x,y,6+(k%3)*3,1,dark?'rgba(120,150,200,.25)':'rgba(230,240,255,.35)')}};
  const cages=(y,dark)=>{for(let k=0;k<4;k++){const x=30+k*60+Math.sin(frame/40+k)*2;ell(c,x,y,22,7,dark?'#1a1612':'#2a2016');ell(c,x,y-1,20,5.5,dark?'#2a2018':'#4a3a26');for(let q=0;q<10;q++){const a2=q/10*6.283;R(c,Math.round(x+Math.cos(a2)*20),Math.round(y-1+Math.sin(a2)*5.5),1,1,'#c8c8c0')}}};
  if(i===0){ // night; the lof above the sea; a ruka with an antenna and radio waves
    bands(c,0,110,['#04061a','#070a24','#0a0e2e','#0e1238']);for(let k=0;k<60;k++)if((frame+k*11)%70<60)R(c,(k*97)%LW,(k*37)%95,1,1,k%5?'#dde':'#fff');
    ell(c,214,28,9,9,'#f4f0d8');ell(c,218,25,8,8,'#070a24');
    sea(110,150,['#0a1a3a','#081634','#06122c','#040e24'],true);cages(128,true);
    bands(c,150,LH,['#101a14','#0c160f','#08120b','#060d08']);
    const rk=rukaCanvas(3,2);c.drawImage(rk.cvs,40,100,rk.cvs.width*1.4,rk.cvs.height*1.4);
    R(c,64,78,2,30,'#5a5a66');R(c,54,80,22,1,'#5a5a66');R(c,58,86,14,1,'#5a5a66');
    for(let k=0;k<4;k++){const r=((t*1.2+k*22)%90);c.strokeStyle='rgba(255,230,150,'+(1-r/90)*.8+')';c.lineWidth=1;c.beginPath();c.arc(65,78,r,-2.6,-.5);c.stroke()}
    R(c,52,150,10,6,'rgba(255,220,120,'+(.6+.3*Math.sin(frame/9))+')');
    for(let k=0;k<3;k++){const x=150+k*34;ell(c,x,172,6,2,'rgba(0,0,0,.4)');const sp=ctCharSprite2x(['fisher','fisherw','vecino'][k],'left',0);c.drawImage(sp,x-9,142,18,32)}}
  else if(i===1){ // dawn over the bay: black water, cages, dead fish on the sand
    bands(c,0,100,['#2a1a3a','#5a2a4a','#9a4a4a','#d08050','#f0b070']);ell(c,60,96,14,14,'#ffe8a0');
    sea(100,160,['#2a2a30','#1e2026','#161a22','#10141c'],true);
    for(let k=0;k<18;k++){const x=(k*41+frame*.2)%LW,y=104+(k*13)%52;ell(c,x,y,5+(k%3)*2,1.5,'rgba(20,14,10,.6)')}
    cages(126,true);
    bands(c,160,LH,['#d8c8a0','#ccbc94','#c0b088','#b4a47c']);
    for(let k=0;k<9;k++){const x=14+k*27,y=168+(k*7)%40;ell(c,x,y,5,2,'#8a9aa0');ell(c,x-4,y,1.5,1.5,'#d0d8dc');R(c,x+4,y-2,2,4,'#8a9aa0')}
    for(let k=0;k<12;k++){const fy=(frame*.6+k*41)%(LH+20)-10,fx2=(k*53)%LW;if(fy>60)R(c,fx2,fy,1,4,'rgba(60,70,60,.4)')}
    {const sp=ctCharSprite2x('fisherw','down',0);ell(c,200,206,8,2.5,'rgba(0,0,0,.3)');c.drawImage(sp,186,160,27,48)}}
  else if(i===2){ // Temuco, daytime: buildings, a bus, Kallfüray with her phone
    bands(c,0,120,['#8ab8e0','#9cc4e4','#aed0ea','#c0dcf0']);
    for(let k=0;k<14;k++){const bw=16+(k*13)%18,bx=k*19-6,bh=40+((k*53)%80),by=150-bh;R(c,bx,by,bw,bh,k%2?'#8a8898':'#a0a0b0');R(c,bx+bw-2,by,2,bh,'#6a6878');
      for(let wy=by+4;wy<148;wy+=6)for(let wx=bx+2;wx<bx+bw-3;wx+=4)R(c,wx,wy,2,3,h2(wx,wy,3)<.5?'#50586a':'#c8d8ec')}
    R(c,0,150,LW,74,'#4a4a50');R(c,0,150,LW,3,'#9a9aa0');for(let k=0;k<12;k++)R(c,k*24+((frame/2)%24),188,12,2,'#d8d8b0');
    {const bx=((frame*.9)%(LW+80))-60;R(c,bx,152,54,26,'#d8b030');R(c,bx+3,155,48,10,'#9ad0f0');R(c,bx,176,54,3,'#2a2a2a');ell(c,bx+10,180,4,4,'#101010');ell(c,bx+44,180,4,4,'#101010');OV.push(()=>txt('TEMUKO',bx+27,172,'#3a2a10',7,'center'))}
    const sp=ctCharSprite2x('kallfuray','down',0);ell(c,70,214,12,3,'rgba(0,0,0,.3)');c.drawImage(sp,43,118,54,96);
    R(c,92,160,14,22,'#202024');R(c,94,162,10,18,'#e8f4ff');const bz=Math.sin(frame/3)*1.2;R(c,95,165+bz,8,3,'#60c060');R(c,95,170+bz,8,3,'#60c060');
    for(let k=0;k<3;k++)if(t>k*20){c.strokeStyle='rgba(80,200,80,'+(.8-k*.25)+')';c.beginPath();c.arc(99,158,5+k*4,-2.4,-.7);c.stroke()}
    OV.push(()=>txt('Chuchu',99,152,'#ffffff',8,'center'))}
  else if(i===3){ // the bus window: rows of pine, a PROPIEDAD PRIVADA sign, hills
    bands(c,0,90,['#b8d0e8','#c8dcee','#d8e8f4']);bands(c,90,130,['#4a6a4a','#3e5c3e']);
    for(let k=0;k<30;k++){const x=((k*18-frame*1.6)%(LW+30)+LW+30)%(LW+30)-15,hh=40+(k%3)*6;R(c,x+3,130-hh,2,hh,'#3a2a18');for(let q=0;q<4;q++){const w=4+q*3;R(c,x+4-w/2,130-hh+8+q*8,w,6,q%2?'#2a5a2a':'#1e4a22')}}
    for(let k=0;k<16;k++){const x=((k*18-frame*1.6)%(LW+30)+LW+30)%(LW+30)-15;R(c,x+3,130,2,22,'#4a3a2a')}
    R(c,0,130,LW,22,'#6a5a3a');for(let k=0;k<20;k++){const x=((k*24-frame*1.6)%(LW+30)+LW+30)%(LW+30)-15;R(c,x,140,8,1,'#8a7a5a')}
    {const x=((120-frame*1.6)%(LW+120)+LW+120)%(LW+120)-60;R(c,x+14,100,2,32,'#5a5a5a');R(c,x,96,30,16,'#f0f0e8');R(c,x,96,30,2,'#c02020');OV.push(()=>{txt('PROPIEDAD',x+15,104,'#202020',6,'center');txt('PRIVADA',x+15,110,'#c02020',6,'center')})}
    R(c,0,152,LW,72,'#2a2a30');R(c,0,152,LW,4,'#1a1a20');R(c,0,218,LW,6,'#1a1a20');
    for(let k=0;k<5;k++){R(c,10+k*52,160,40,52,'#5a4a3a');R(c,10+k*52,160,40,6,'#7a6a5a')}
    {const sp=ctCharSprite2x('kallfuray','right',0);c.drawImage(sp,108,150,36,64)}
    R(c,0,0,LW,LH,'rgba(120,150,180,'+(.06+.03*Math.sin(frame/7))+')')}
  else if(i===4){ // the commercial: a flashy ad screen with Don Ruperto grinning over the cages
    const fl=frame%40<20;bands(c,0,LH,fl?['#f8d040','#f0b020','#e89010']:['#f0c030','#e8a010','#e08000']);
    for(let k=0;k<16;k++){const a2=k/16*6.283,r1=60,r2=200;c.fillStyle='rgba(255,255,200,'+(k%2?.18:.08)+')';c.beginPath();c.moveTo(128,112);c.lineTo(128+Math.cos(a2+frame/60)*r2,112+Math.sin(a2+frame/60)*r2);c.lineTo(128+Math.cos(a2+frame/60+.2)*r2,112+Math.sin(a2+frame/60+.2)*r2);c.closePath();c.fill()}
    sea(140,190,['#3a4a6a','#2e3e5e','#223252','#1a2846'],true);cages(165,false);
    const rp=enemyCanvas('ruperto',96,Math.floor(frame/14)%2);c.drawImage(rp,80,30);
    for(let k=0;k<10;k++){const y=((frame*1.5+k*37)%(LH+20))-10,x=(k*71)%LW;ell(c,x,y,3,4,'#e8c030');ell(c,x-.5,y-.5,1.5,2,'#fff0a0')}
    OV.push(()=>{txt('SALMONERA LODOMAR',128,22,fl?'#ffffff':'#3a2000',12,'center');txt('$ $ $',128,206,'#3a2000',12,'center')});
    R(c,0,0,LW,LH,'rgba(0,0,0,'+(.04+.04*Math.sin(frame/2))+')')}
  else{ // home: the ruka above the sea, the chuchu waiting at the door, evening
    paintLand(c,frame,false);
    const gr2=c.createLinearGradient(0,0,0,LH);gr2.addColorStop(0,'rgba(255,170,90,.18)');gr2.addColorStop(1,'rgba(90,40,70,.2)');c.fillStyle=gr2;c.fillRect(0,0,LW,LH);
    const rk=rukaCanvas(3,2);ell(c,195,175,40,5,'rgba(0,0,0,.3)');c.drawImage(rk.cvs,150,120,rk.cvs.width*1.7,rk.cvs.height*1.7);
    for(let k=0;k<6;k++){const a=((frame+k*22)%140)/140;ell(c,150+(rk.smoke[0]+rk.ox)*1.7+Math.sin(a*6+k)*3,120+(rk.smoke[1]+rk.oy)*1.7-a*45,2+a*6,2+a*5,'rgba(210,210,220,'+(.5-a*.45)+')')}
    ell(c,150,186,12,3,'rgba(0,0,0,.3)');{const ks=ctCharSprite2x('kuku','left',0);c.drawImage(ks,123,90,54,96)}
    const wx=Math.min(84,t*.6);ell(c,wx+27,210,12,3,'rgba(0,0,0,.3)');{const hs=ctCharSprite2x('kallfuray','right',wx<84?Math.floor(frame/6)%4:0);c.drawImage(hs,wx,114,54,96)}
    }
  cutFx(c,i===0||i===1);
}
/* ---------- map ---------- */
const DYN=new Set(['@','^','Ñ','D','F','C','K','S','I','X','v','P','m','g','p','k','L','G','B','O','q','Q','N','J','H','E','A','j']);
const BOB=new Set(['P','m','g','p','k']);
function bubble(x,y,text){OV.push(()=>{ctx.font='bold 13px ui-monospace,Menlo,Consolas,monospace';const w=ctx.measureText(text).width+12,bx=Math.round(x*2-w/2),by=Math.round(y*2-26);
  ctx.fillStyle='#181018';ctx.fillRect(bx-2,by-2,w+4,24);ctx.fillStyle='#fffaf0';ctx.fillRect(bx,by,w,20);ctx.fillStyle='#181018';ctx.fillRect(x*2-3,by+20,6,4);ctx.fillStyle='#fffaf0';ctx.fillRect(x*2-1,by+20,2,2);
  ctx.fillStyle='#2a1a3a';ctx.textAlign='center';ctx.fillText(text,x*2,by+15);ctx.textAlign='left'})}
function renderMap(){
  const c=lx;R(c,0,0,LW,LH,'#000');
  const mw=M.w*T,mh=M.h*T;
  let cx=Math.round(P.fx*T+8-LW/2),cy=Math.round(P.fy*T+8-VH/2);
  cx=mw<=LW?-Math.floor((LW-mw)/2):Math.max(0,Math.min(mw-LW,cx));cy=mh<=VH?-Math.floor((VH-mh)/2):Math.max(-(M.pad||0),Math.min(mh-VH,M.pad?cy-Math.round(48*Math.max(0,Math.min(1,(13-P.fy)/6))):cy));if(M.pad&&mode==='battle'&&B&&B.cam)[cx,cy]=B.cam;
  CAM.x=cx;CAM.y=cy;
  const wf=Math.floor(frame/18)%3,f4=Math.floor(frame/8)%4;
  c.drawImage(LAYERS[wf],-cx,VY-cy);if(HDK>1)hdGroundOverlay(c,wf,cx,cy);
  const x0=Math.max(0,Math.floor(cx/T)-1),y0=Math.max(0,Math.floor(cy/T)-1),x1=Math.min(M.w-1,Math.ceil((cx+LW)/T)),y1=Math.min(M.h-1,Math.ceil((cy+VH)/T)+1);
  const glows=[];
  // pulsing markers on real map exits, so openings read through the scenery
  if(!SNAP){const pulse=.45+.3*Math.sin(frame/14);c.fillStyle='rgba(255,236,140,'+pulse+')';
   const tri=(tx2,ty2,d)=>{const X=tx2*T-cx+8,Y=ty2*T-cy+VY+8;c.save();c.translate(X,Y);
     c.rotate(d==='left'?Math.PI:d==='up'?-Math.PI/2:d==='down'?Math.PI/2:0);
     const o2=5+Math.sin(frame/9)*1.5;c.beginPath();c.moveTo(o2+3,0);c.lineTo(o2-2,-4);c.lineTo(o2-2,4);c.closePath();c.fill();c.restore()};
   if(M.edges)for(const d in M.edges){
     if(d==='left'||d==='right'){const x2=d==='left'?0:M.w-1;for(let y2=0;y2<M.h;y2++)if(WALK.has(grid[y2][x2]))tri(x2,y2,d)}
     else{const y2=d==='up'?0:M.h-1;for(let x2=0;x2<M.w;x2++)if(WALK.has(grid[y2][x2]))tri(x2,y2,d)}}}
  for(const s0 of sbtsOf(M))for(const k of s0.t){const [tx,ty]=k.split(',');const X=tx*T-cx,Y=ty*T-cy+VY;
    if(X>-T&&X<LW&&Y>VY-T&&Y<VY+VH)c.drawImage(sbtCanvas(Math.floor(frame/14)%2),X,Y)}
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const ch=grid[y][x];if(!DYN.has(ch))continue;
    const X=x*T-cx,Y=y*T-cy+VY,anim=ch==='F'||ch==='X'||ch==='v'||ch==='A';
    if(M.world&&(ch==='C'||ch==='I')){const s=wSpr(ch==='C'?'chest':'sign');ell(c,X+8,Y+15,6,2,'rgba(0,0,0,.28)');drawProp(c,s,X+8-(s.width>>1),Y+16-s.height);continue}
    if((ch==='N'||ch==='J')&&M.pz){const kk=x+','+y,t=M.pz.tiles[kk];if(t){const lit=PZ.lit.has(kk);ell(c,X+8,Y+15,6,2,'rgba(0,0,0,.28)');
      c.drawImage(dynCanvas(ch,ch==='N'?(lit?1:0):t.col+'|'+(lit?1:0)),X,Y);if(lit)glows.push([X+8,Y+6]);
      if(Math.abs(x-P.x)+Math.abs(y-P.y)<7)OV.push(()=>txt(t.lab,X+8,Y-2,ch==='J'?t.col:'#e0f4ff',12,'center'));continue}}
    if(ch==='A'){drawWarpRing(c,X+8,Y+9);continue}
    if(ch==='@'){drawPortal(c,X+8,Y+9);continue}
    if(BOB.has(ch)){const b=Math.round(Math.sin(frame/10+x)*1.5);ell(c,X+8,Y+14,4,1.5,'rgba(0,0,0,.25)');c.drawImage(dynCanvas(ch,0),X,Y-3+b);if(frame%40<6)R(c,X+13,Y+1+b,1,1,'#ffffff')}
    else{if('CIK'.includes(ch))ell(c,X+8,Y+15,7,2,'rgba(0,0,0,.28)');drawProp(c,dynCanvas(ch,anim?f4:0),X,Y)}
    if(ch==='F')glows.push([X+8,Y+8])}
  const list=[];
  for(const p of PROPS){const sx=p.dx-cx,sy=p.dy-cy+VY;if(M.pad&&mode==='battle'&&p.y<10&&sx>120)continue;if(sx>LW+40||sy>LH+40||sx<-80-(p.wide||0)||sy<-80-(p.tall||0))continue;
    list.push({y:p.y,d:()=>{if(!p.sh);else if(CT){ell(c,p.sh[0]-cx+4,p.sh[1]-cy+VY+1,p.sh[2]*1.7,p.sh[3]*2.4,'rgba(0,10,20,.2)');ell(c,p.sh[0]-cx+2,p.sh[1]-cy+VY,p.sh[2]*1.1,p.sh[3]*1.4,'rgba(0,10,20,.22)')}else ell(c,p.sh[0]-cx+1,p.sh[1]-cy+VY,p.sh[2],p.sh[3],'rgba(0,0,0,.28)');
      if(p.loom)c.drawImage(loomCanvas((frame/50)%15),sx,sy);
      else if(p.door){c.drawImage(doorwayCanvas(frame%44<6?1:0),sx,sy);ell(c,sx+5,sy+13,7,3,'rgba(255,200,110,'+(.10+.05*Math.sin(frame/9))+')')}
      else if(p.pot){c.drawImage(potCanvas(f4),sx,sy);for(let k=0;k<4;k++){const a=((frame+k*18)%72)/72;R(c,sx+6+Math.round(Math.sin(a*6+k)*2),sy+2-a*12,2,2,'rgba(240,240,240,'+(.7-a*.7)+')')}}
      else drawProp(c,p.cvs,sx,sy);
      if(p.smoke)for(let k=0;k<4;k++){const a=((frame+k*40)%160)/160;ell(c,sx+20+Math.sin(a*5+k)*3+a*8,sy+6-a*22,2+a*4,1.5+a*3,'rgba(220,220,224,'+(.55-a*.5)+')')}
      if(p.board)OV.push(()=>{ctx.font='bold 11px ui-monospace,monospace';ctx.fillStyle='#f0f0e0';ctx.textAlign='center';ctx.fillText('Mari mari',(sx+12)*2,(sy+7)*2);ctx.fillText('kiñe epu küla',(sx+12)*2,(sy+12)*2+1);ctx.textAlign='left'})}})}
  for(const sc of SCN)if(sc.type==='palin'){
    sc.pl.forEach((p,i)=>list.push({y:p.y/T+.4,d:()=>{const sx=Math.round(p.x-8-cx),sy=Math.round(p.y-8-cy+VY);drawChar(c,i<2?'palinA':'palinB',sx,sy,p.dir,p.mv?Math.floor(frame/7+i)%4:0);
      const d=p.dir==='left'?-1:1,near=Math.hypot(p.x-sc.bx,p.y-sc.by)<22,sw=near?Math.sin(frame/5+i*1.7):Math.sin(frame/40+i)*.3;
      const hx=sx+8+d*(CT?2:2),hy=sy+(CT?6:9),tx=sx+8+d*((CT?15:10)+Math.round(sw*(CT?4:3))),ty=sy+16-Math.round(Math.max(0,-sw)*(CT?3:2));drawWino(c,hx,hy,tx,ty,d)}}));
    list.push({y:sc.by/T+.45,d:()=>{const bx=Math.round(sc.bx-cx),by=Math.round(sc.by-cy+VY);ell(c,bx,by+3,2,1,'rgba(0,0,0,.3)');ell(c,bx,by,2,2,'#3a2a1a');R(c,bx-1,by-1,1,1,'#8a6a4a')}});
    if((frame%300)<90){const p=sc.pl[Math.floor(frame/300)%4];bubble(p.x-cx,p.y-cy+VY-14,['Palin!','Kümey!','Pali!','Ya!'][Math.floor(frame/300)%4])}
  }
  if(!SNAP)for(const e of ents)list.push({y:e.fy+.5,d:()=>{const sx=Math.round(e.fx*T-cx),sy=Math.round(e.fy*T-cy+VY);
    if(e.kind==='npc'){
      if(e.look==='ngen')drawNgen(c,sx+8,sy+15,1,frame);
      else if(e.look==='ngen2')drawNgen(c,sx+8,sy+15,1,frame,'mawida');
      else if(e.look==='ngen3')drawNgen(c,sx+8,sy+15,1,frame,'pewen');
      else if(e.look==='ngen4')drawNgen(c,sx+8,sy+15,1,frame,'kuruf');
      else if(e.look==='ngen5')drawNgen(c,sx+8,sy+15,1,frame,'lelfun');
      else if(e.look==='dog'){ell(c,sx+8,sy+14,6,2,'rgba(0,0,0,.3)');{const dg=dogSprite(e.mv?Math.floor(frame/6)%2:0,e.dir);c.drawImage(dg,sx+8-(dg.width>>1),sy+15-dg.height)}}
      else if(e.look==='pet:pangi'||e.look==='pet:pudu'||e.look==='pet:chine'){const sp=enemyCanvas(e.look.slice(4),48,Math.floor(frame/10)%2);ell(c,sx+8,sy+15,8,2.5,'rgba(0,0,0,.3)');c.drawImage(sp,sx+8-(sp.width>>1),sy+16-sp.height)}
      else{let fr=e.mv?Math.floor(frame/7)%4:0;if(e.act==='weave'||e.act==='teach')fr=Math.floor(frame/24)%2?1:0;
        drawChar(c,e.look,sx,sy,e.dir||'down',fr,e.seated);
        if(e.act==='wood'){R(c,sx+(e.dir==='left'?9:1),sy-6,6,3,'#7a4a22');R(c,sx+(e.dir==='left'?9:1),sy-6,6,1,'#a87040')}}
      if(e.bub&&(frame+e.bt)%600<400&&Math.abs(e.x-P.x)+Math.abs(e.y-P.y)<9)bubble(sx+8,sy-(e.seated?2:8),e.bub[Math.floor((frame+e.bt)/600)%e.bub.length])}
    else if(e.kind==='animal'){const ac=animalCanvas(e.look,e.mv?Math.floor(frame/8)%2:0,e.dir==='right'?'right':'left');ell(c,sx+8,sy+15,ac.width*.36,2,'rgba(0,0,0,.3)');c.drawImage(ac,sx+8-(ac.width>>1),sy+17-ac.height)}
    else{const t=e.party[0],sz=e.boss?30:e.mini?22:16,cvs=enemyCanvas(t,sz,Math.floor(frame/10)%2);
      const fly=ET[t].fly?6+Math.round(Math.sin(frame/8)*1.5):0;
      ell(c,sx+8,sy+14,sz/3,2,'rgba(0,0,0,.3)');
      if(S.pw.pewen>0&&frame%10<5)c.globalAlpha=.55;
      if(!drawFoe360(c,e,sx,sy))drawFoeMap(c,cvs,t,Math.floor(frame/10)%2,Math.round(sx+8-cvs.width/2),Math.round(sy+16-cvs.height-fly+2));c.globalAlpha=1;
      if(e.party.length>1)OV.push(()=>txt('×'+e.party.length,sx+13,sy+3,'#ffffff',12))}}});
  // Chrono Trigger-style followers: the party walks in a line behind the leader
  if(!SNAP){const last=TRAIL[TRAIL.length-1];if(!last||Math.abs(last.x-P.fx)+Math.abs(last.y-P.fy)>.01){TRAIL.push({x:P.fx,y:P.fy,dir:P.dir});if(TRAIL.length>80)TRAIL.shift()}
   for(let i=S.party.length-1;i>=1;i--){const k=TRAIL.length-1-i*9;const p=TRAIL[Math.max(0,k)]||{x:P.fx,y:P.fy,dir:P.dir};
     if(k<0&&TRAIL.length<2)continue;const id=S.party[i];
     list.push({y:p.y+.49,d:()=>drawChar(c,MEMBERS[id].look,Math.round(p.x*T-cx),Math.round(p.y*T-cy+VY),p.dir,P.moving?Math.floor(frame/6+i)%4:0)})}}
  if(!SNAP)list.push({y:P.fy+.5,d:()=>drawChar(c,heroLook(),Math.round(P.fx*T-cx),Math.round(P.fy*T-cy+VY),P.dir,P.moving?Math.floor(frame/6)%4:0)});
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  // enemies behind a tree canopy stay faintly visible
  if(!SNAP)for(const e of ents){if(e.kind!=='enemy'||!e.party)continue;
    const bx=e.x,by=e.y+1;
    if(by<M.h&&grid[by][bx]==='T'){
      const t=e.party[0],sz=e.boss?30:e.mini?22:16,cvs=enemyCanvas(t,sz,Math.floor(frame/10)%2);
      const sx=Math.round(e.fx*T-cx),sy=Math.round(e.fy*T-cy+VY);
      const fly=ET[t].fly?6+Math.round(Math.sin(frame/8)*1.5):0;
      c.globalAlpha=.5;if(!drawFoe360(c,e,sx,sy))drawFoeMap(c,cvs,t,Math.floor(frame/10)%2,Math.round(sx+8-cvs.width/2),Math.round(sy+16-cvs.height-fly+2));c.globalAlpha=1;
    }}
  for(const [rx,ry] of RUKAS)for(let k=0;k<5;k++){const ph=((frame+k*28)%140)/140;ell(c,rx-cx+Math.sin(ph*6+k)*3*ph,ry-cy+VY-ph*28,2+ph*5,(2+ph*5)*.8,'rgba(225,225,235,'+(.4*(1-ph))+')')}
  for(let k=0;k<26;k++){const wx=Math.floor(h2(k,frame>>3,91)*LW),wy=Math.floor(h2(k,frame>>3,92)*LH),mx=Math.floor((wx+cx)/T),my=Math.floor((wy-VY+cy)/T);
    if(inB(mx,my)&&grid[my][mx]==='~'&&WD[my][mx]>1){const a=(frame%8)<4;R(c,wx,wy,1,1,M.lava?'#fff0a0':'#f4faff');if(a){R(c,wx-1,wy,1,1,'rgba(220,240,255,.7)');R(c,wx+1,wy,1,1,'rgba(220,240,255,.7)')}}}
  for(const [gx,gy] of glows)for(const [r,a] of [[24,.05],[16,.07],[10,.08]])ell(c,gx,gy,r,r*.8,'rgba(255,170,80,'+a+')');
  if(M.bg==='crater'){c.fillStyle=awake(M.region)?'rgba(255,200,120,.05)':'rgba(120,20,0,.18)';c.fillRect(0,VY,LW,VH)}
  if(M.region==='williche'&&!awake('williche')&&!M.dungeon){for(let k=0;k<9;k++){const fx=((k*61+frame*(.15+(k%3)*.08))%(LW+120))-60,fy=VY+((k*47)%LH);ell(c,fx,fy,46+(k%3)*14,14+(k%2)*6,'rgba(220,228,236,.16)')}c.fillStyle='rgba(200,210,220,.10)';c.fillRect(0,VY,LW,VH)}
  smokeHaze(c,cx,cy);
  if(M.bg==='fjord'){c.fillStyle=awake(M.region)?'rgba(255,240,200,.05)':'rgba(10,20,44,.38)';c.fillRect(0,VY,LW,VH)}
  if(M.under){c.fillStyle='rgba(20,90,120,.18)';c.fillRect(0,VY,LW,VH);
    for(let k=0;k<10;k++){const bx=(k*53+Math.floor(Math.sin(k*7)*9))%LW,by=VY+VH-((frame*.8+k*47)%(VH+20));c.strokeStyle='rgba(190,240,250,.35)';c.beginPath();c.arc(bx+Math.sin((frame+k*30)/22)*3,by,1+(k%2),0,6.283);c.stroke()}
    for(let k=0;k<3;k++){const sx2=40+k*80+Math.sin(frame/90+k)*10;c.fillStyle='rgba(180,240,255,.05)';c.beginPath();c.moveTo(sx2,VY);c.lineTo(sx2+26,VY);c.lineTo(sx2+60,VY+VH);c.lineTo(sx2+20,VY+VH);c.closePath();c.fill()}}
  if(M.fog){c.fillStyle=S.flags.won?'rgba(255,244,210,.06)':'rgba(148,158,174,.16)';c.fillRect(0,VY,LW,VH);
    if(!S.flags.won)for(let k=0;k<5;k++){const wx=((k*83+frame)%(LW+80))-40,wy=24+k*((VH-30)/5);c.fillStyle='rgba(190,198,210,.08)';c.beginPath();c.ellipse(wx,VY+wy,46,8,0,0,6.283);c.fill()}}
  if(M.bg==='cave'||M.bg==='cave2'||M.bg==='cave3'||M.bg==='cave4'){const px=Math.round(P.fx*T-cx+8),py=Math.round(P.fy*T-cy+VY+8);for(let y=VY;y<LH;y+=2)for(let x=0;x<LW;x+=2){const d=Math.hypot(x-px,y-py);if(d>70){const a=Math.min(.7,(d-70)/140);if(a>.05){c.fillStyle='rgba(0,0,0,'+a.toFixed(2)+')';c.fillRect(x,y,2,2)}}}}
  if(CUR==='rupu'){for(let k=0;k<7;k++){const fx=-cx+Math.round(Math.sin(frame/60+k)*6)+6,fy=k*30+((frame/3+k*17)%30)-cy+VY;for(const [rr,al] of [[26,.18],[16,.22],[9,.25]])ell(c,fx,fy,rr,rr*.7,'rgba(200,200,212,'+al+')')}}
  if(M.bg==='forest'){c.fillStyle=awake(M.region)?'rgba(255,240,160,.06)':'rgba(10,30,20,.3)';c.fillRect(0,VY,LW,VH)}
  if(M.bg==='lagoon'){c.fillStyle=S.flags.ngen?'rgba(120,200,255,.08)':'rgba(60,30,90,.22)';c.fillRect(0,VY,LW,VH)}
  if(CT)ctLight(c,glows);
  if(!SNAP){atmos(c);dayTint(c);nightLights(c);drawHUD(c)}
}
// palin wiño: a long wooden stick held at the hip, its curved head sweeping the ground
function drawWino(c,hx,hy,tx,ty,d){
  const n=Math.max(Math.abs(tx-hx),Math.abs(ty-hy)),pts=[];for(let k=0;k<=n;k++)pts.push([Math.round(hx+(tx-hx)*k/n),Math.round(hy+(ty-hy)*k/n)]);
  const big=CT,hook=big?[[1,0],[2,0],[3,0],[4,-1],[4,-2]]:[[1,0],[2,0],[3,-1]];for(const [a,b] of hook)pts.push([tx+d*a,ty+b]);
  for(const [x,y] of pts)R(c,x-1,y-1,big?4:3,big?4:3,'#2a1608');
  for(const [x,y] of pts)R(c,x,y,big?2:1,big?2:1,'#9a6430');
  for(const [x,y] of pts)R(c,x,y,1,1,'#d09a58');
  R(c,hx-1,hy-1,big?4:3,big?4:3,'#f0c8a0');R(c,hx-1,hy+(big?2:1),big?4:3,1,'#b07850');
}
let GLOWS=[],CLOUDSH=null;
function ctLight(c,glows){GLOWS=glows;
  const dark=M.dungeon||M.bg==='forest'||M.trees==='mawida'||M.bg==='crater'||M.bg==='fjord';
  c.save();
  const g=dLin(0,VY,0,LH);g.addColorStop(0,dark?'rgba(10,20,50,.18)':'rgba(255,236,190,.10)');g.addColorStop(1,dark?'rgba(0,0,20,.28)':'rgba(40,30,80,.10)');g.fill(c,0,VY,LW,VH);
  const v=dRad(LW/2,LH/2,LH*.35,LW/2,LH/2,LH*.85);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,dark?'rgba(0,0,16,.55)':'rgba(0,0,20,.32)');v.fill(c,0,VY,LW,VH);
  c.globalCompositeOperation='lighter';
  for(const [gx,gy] of glows){const fl=Math.floor(frame/10+gx)%3,rg=dRad(56,56,2,56,56,46+fl*2);rg.addColorStop(0,'rgba(255,190,90,.45)');rg.addColorStop(.4,'rgba(255,140,50,.16)');rg.addColorStop(1,'rgba(255,120,40,0)');c.save();c.translate(Math.round(gx-56),Math.round(gy-56));rg.fill(c,0,0,112,112);c.restore()}
  c.restore()}
function ctWin(c,x,y,w,h){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#5a6a9e');g.addColorStop(.5,'#2a3468');g.addColorStop(1,'#141a3c');
  R(c,x-1,y-1,w+2,h+2,'#000');c.fillStyle=g;c.fillRect(x,y,w,h);R(c,x,y,w,1,'#e8ecf8');R(c,x,y,1,h,'#e8ecf8');R(c,x+w-1,y,1,h,'#7a7e94');R(c,x,y+h-1,w,1,'#7a7e94');
  R(c,x+1,y+1,w-2,1,'#9aa2c8');for(let yy=y+2;yy<y+h-1;yy+=2)for(let xx=x+2+((yy>>1)%2);xx<x+w-1;xx+=4)R(c,xx,yy,1,1,'rgba(255,255,255,.05)')}
function drawHUD(c){
  // party strip: one small bar per member, ngülliw and kimün
  const n=S.party.length;R(c,3,3,6+n*44,22,'rgba(10,8,20,.72)');
  S.party.forEach((id,i)=>{const x=6+i*44,m=S.pm[id],mx=maxHP(id);
    c.drawImage(ctCharSprite(MEMBERS[id].look,'down',0),0,1,18,16,x,5,12,11);
    R(c,x+14,9,28,4,'#181018');R(c,x+15,10,26,2,'#4a1a1f');R(c,x+15,10,Math.max(0,Math.round(26*m.hp/mx)),2,m.hp/mx>.3?'#60d060':'#f07028');
    OV.push(()=>txt(MEMBERS[id].name,x+14,7,m.hp>0?'#ffffff':'#a08080',9))});
  {const sp=S.sp||0;for(let k=0;k<SPMAX;k++)R(c,6+k*5,18,4,4,k<sp?'#f8d848':'#3a3448')}
  ell(c,LW-58,10,2.5,4,'#c88a18');ell(c,LW-58.5,9.5,1.8,3.2,'#f0c040');
  OV.push(()=>{txt(String(S.gold).padStart(3,'0'),LW-34,14,'#ffffff',12,'center');txt('kimün '+S.lvl,LW-6,26,'#bfe3d0',10,'right')});
}
/* ---------- battle ---------- */
const BG={},FG={};
const NK=n=>Math.max(n,Math.round(n*LW/256));
function lavify(cvs){const c=cvs.getContext('2d'),d=c.getImageData(0,0,cvs.width,cvs.height),a=d.data;
  for(let i=0;i<a.length;i+=4){const r=a[i],g=a[i+1],b=a[i+2],l=(r+g+b)/3;if(b>r+20&&b>g){a[i]=Math.min(255,l*1.9+40);a[i+1]=Math.round(l*.9);a[i+2]=Math.round(l*.3)}else{a[i]=Math.round(r*.7+l*.15);a[i+1]=Math.round(g*.45);a[i+2]=Math.round(b*.45)}}c.putImageData(d,0,0);return cvs}
function fogify(cvs){const c=cvs.getContext('2d'),d=c.getImageData(0,0,cvs.width,cvs.height),a=d.data;
  for(let i=0;i<a.length;i+=4){const r=a[i],g=a[i+1],b=a[i+2],l=(r+g+b)/3;if(r>g+6&&r>b){a[i]=Math.round(l*.7);a[i+1]=Math.round(l*.95+6);a[i+2]=Math.round(l*1.15+12)}}c.putImageData(d,0,0);return cvs}
function dustify(cvs){const c=cvs.getContext('2d'),d=c.getImageData(0,0,cvs.width,cvs.height),a=d.data;
  for(let i=0;i<a.length;i+=4){const r=a[i],g=a[i+1],b=a[i+2],l=(r+g+b)/3;a[i]=Math.min(255,Math.round(l*1.15+30));a[i+1]=Math.round(l*.95+16);a[i+2]=Math.round(l*.55)}c.putImageData(d,0,0);return cvs}
function deepBG(){const [cvs,c]=mk(LW,LH);
  bands(c,0,LH,['#06303e','#07394a','#084256','#0a4c62','#0c566e','#0e607a','#0f6a86','#117492']);
  for(let k=0;k<NK(4);k++){const x=30+k*62;c.fillStyle='rgba(180,240,255,.06)';c.beginPath();c.moveTo(x,0);c.lineTo(x+22,0);c.lineTo(x+70,LH);c.lineTo(x+28,LH);c.closePath();c.fill()}
  for(let k=0;k<NK(9);k++){const kx=8+k*30+(k%3)*5,kh=60+((k*31)%70);
    for(let i=0;i<kh;i+=3){const sw=Math.sin(i*.2+k)*4;R(c,kx+sw,LH-i,3,3,k%2?'#0a4a3a':'#0e5a46');if(i%9===0)R(c,kx+sw+3,LH-i,2,2,'#1a7a5e')}}
  R(c,0,LH-18,LW,18,'#0a3240');for(let x=0;x<LW;x+=3)if(h2(x,1,9)<.4)R(c,x,LH-16+(x%5),2,2,'#154a5c');
  for(const [px,py] of [[50,LH-14],[130,LH-10],[210,LH-16]]){ell(c,px,py,7,3,'#083040');ell(c,px-2,py-2,3,2,'#ff8a9a');ell(c,px+3,py-1,2,2,'#ffd84a')}
  for(let k=0;k<26;k++){const x=(k*37)%LW,y=(k*53)%(LH-30);R(c,x,y,1,1,'rgba(190,240,250,.4)')}
  return cvs}
function pampaBG(){const [cvs,c]=mk(LW,LH);
  bands(c,0,88,['#4a86d8','#5a94de','#6ea4e4','#86b6ea','#a2c8f0','#c2dcf4']);
  for(const [x,y,sc] of [[36,18,1.2],[120,10,.8],[205,24,1],[168,34,.7]]){ell(c,x,y+3,17*sc,5*sc,'#c8dcf0');ell(c,x,y,15*sc,5*sc,'#ffffff');ell(c,x-6*sc,y-3*sc,7*sc,5*sc,'#ffffff');ell(c,x+6*sc,y-2*sc,6*sc,4*sc,'#ffffff')}
  for(let k=0;k<NK(30);k++){const px=k*9,hg=4+Math.round(Math.sin(k*1.7)*2+((k*13)%5));for(let i=0;i<hg;i++){const w=Math.max(2,10-i*2);R(c,px-w/2,88-i,w,1,i>hg-3?'#e8f0f8':'#7e94bc')}}
  R(c,0,88,LW,2,'#5a7aa8');
  for(let x=0;x<LW;x++){const y=Math.round(92+Math.sin(x*.03)*2);R(c,x,y,1,LH-y,'#c0a444');R(c,x,y,1,1,'#e8d478')}
  for(let y=96;y<LH;y+=2)for(let x=(y%7);x<LW;x+=5)if(h2(x,y,61)<.5)R(c,x,y,1,2,h2(x,y,62)<.5?'#d8bc58':'#a8883a');
  for(let k=0;k<NK(7);k++){const px=12+k*38+(k%3)*7,ph=6+(k*5)%7;for(let i=0;i<ph;i++)R(c,px+Math.round(Math.sin(i*.9+k)*1.5),118-i-k*2,1,2,'#8a6a2a');R(c,px-2,118-ph-k*2,5,2,'#6a8a3a');R(c,px-1,119-ph-k*2,3,1,'#8aa84e')}
  for(const [lx,ly] of [[52,150],[196,166]]){ell(c,lx,ly-10,5,7,'#b09a6a');ell(c,lx,ly-15,2.5,3,'#c8b283');R(c,lx-1,ly-21,2,6,'#b09a6a');ell(c,lx,ly-22,2,1.6,'#8a7448');R(c,lx-3,ly-4,2,5,'#9a845a');R(c,lx+2,ly-4,2,5,'#9a845a')}
  birds(c,[[70,30],[84,26],[96,33]]);
  return cvs}
function wariaBG(){const [cvs,c]=mk(LW,LH);
  // smoggy Santiago sky, cooler and clearer overhead
  bands(c,0,92,['#7ea6d0','#92b4d8','#a6c2de','#b8cee2','#c8d6e2','#d6dcdc','#e0dccc']);
  for(const [x,y,sc] of [[44,16,1],[150,10,.8],[214,26,.9],[300,14,1.1],[372,22,.8]]){ell(c,x,y+3,17*sc,5*sc,'#c4d4e4');ell(c,x,y,15*sc,5*sc,'#eef4fa');ell(c,x-6*sc,y-3*sc,7*sc,5*sc,'#f6f9fc');ell(c,x+6*sc,y-2*sc,6*sc,4*sc,'#f6f9fc')}
  // the cordillera: two ranges, snow caps with a lit left flank
  ridge(c,66,30,5.1,'#a3a2b4');ridge(c,72,20,2.3,'#8f8ea4');
  for(let x=0;x<LW;x+=1){const y=Math.round(66-30*(.55+.3*Math.sin(x*.022+5.1)+.2*Math.sin(x*.062+10.2)+.12*Math.sin(x*.166+15.3)));
    const yl=Math.round(66-30*(.55+.3*Math.sin((x-1)*.022+5.1)+.2*Math.sin((x-1)*.062+10.2)+.12*Math.sin((x-1)*.166+15.3)));
    if(y>50)continue;const lit=y<yl,sn=Math.round((50-y)*.45)+2;R(c,x,y,1,sn,lit?'#f6f8fc':'#ccd0de');if((x+y)&1)R(c,x,y+sn,1,1,lit?'#dfe2ec':'#b4b8c8')}
  // haze band between the range and the city
  for(let y=70;y<86;y++){c.fillStyle='rgba(222,220,206,'+(.05+(y-70)*.012).toFixed(3)+')';c.fillRect(0,y,LW,1)}
  // a block with depth: lit front, shaded right side, roof edge, dithered facade
  const block=(x,y,w,base,col,dep,far)=>{
    const sideW=far?2:5,front=col,side=shadeHex(col,.68),roof=shadeHex(col,1.18);
    for(let yy=y;yy<base;yy++)for(let xx=x;xx<x+w;xx++){const t=(yy-y)/(base-y);let k=1+(.5-(xx-x)/w)*.10-Math.max(0,t-.5)*.22;
      if(h2(xx,yy,31)<.06)k-=.05;if(((xx+yy)&1)&&t>.75)k-=.03;R(c,xx,yy,1,1,shadeHex(front,k))}
    R(c,x+w,y+2,sideW,base-y-2,side);for(let yy=y+2;yy<base;yy+=2)R(c,x+w+((yy>>1)&1),yy,1,1,shadeHex(side,.9));
    R(c,x,y,w,2,roof);R(c,x+w,y+1,sideW,1,shadeHex(roof,.8));R(c,x,y+2,w,1,shadeHex(front,.78));
    if(far){for(let yy=y+4;yy<base-2;yy+=5)for(let xx=x+2;xx<x+w-2;xx+=4)R(c,xx,yy,2,2,shadeHex(front,.72));return}
    for(let yy=y+5;yy<base-5;yy+=8)for(let xx=x+3;xx<x+w-5;xx+=7){
      const lit=h2(xx,yy,5)<.18;R(c,xx-1,yy-1,6,7,shadeHex(front,.55));
      R(c,xx,yy,4,5,lit?'#f4d474':'#8fb0c8');R(c,xx,yy,4,1,lit?'#fff2b8':'#d8eaf6');R(c,xx+2,yy+2,2,3,lit?'#d8a840':'#5e7e96');R(c,xx,yy+4,1,1,'#3a4a58');
      R(c,xx-1,yy+6,6,1,shadeHex(front,1.12));
      if(((xx>>3)+(yy>>3))%3===0){R(c,xx-2,yy+7,8,1,'#2e2c2e');for(let k=0;k<4;k++)R(c,xx-2+k*2,yy+7,1,2,'#2e2c2e')}}
    if(h2(x,y,6)<.55){const tx=x+w-10;R(c,tx,y-6,7,6,'#38424c');R(c,tx,y-6,7,1,'#5e6a76');R(c,tx,y-6,2,6,'#4c5864');R(c,tx+1,y-7,5,1,'#4c5864')}
    if(h2(x,y,7)<.5){const ax=x+4;R(c,ax,y-9,1,9,'#26262c');R(c,ax-3,y-8,7,1,'#26262c');R(c,ax-2,y-6,5,1,'#26262c')}};
  // far row (hazy, cool)
  const FARC=['#b4b6c4','#c0b4c0','#aeb8c6','#c4c0b4','#b4c4bc','#c8c2b6','#c2b0ac','#b6b2c8','#c6b8a8'],NEARC=['#b9b5b1','#c89ba2','#93b2c9','#d7c47e','#9fc3a3','#e4d7b6','#c57d63','#a8a0c8','#d9b48c'];
  for(let x=-4,i=0;x<LW;i++){const w=16+Math.floor(h2(i,3,41)*16);block(x,68+Math.floor(h2(i,4,41)*10),w,98,FARC[i%FARC.length],0,1);x+=w+2+Math.floor(h2(i,5,41)*4)}
  for(let y=66;y<98;y++){c.fillStyle='rgba(214,214,206,.10)';c.fillRect(0,y,LW,1)}
  // near row
  for(let x=0,i=0;x<LW;i++){const w=22+Math.floor(h2(i,6,43)*12);block(x,50+Math.floor(h2(i,7,43)*16),w,98,NEARC[i%NEARC.length],0,0);x+=w+6+Math.floor(h2(i,8,43)*6)}
  // the concrete wall with murals, lit top, stains, then the sidewalk and the cancha
  for(let y=96;y<106;y++)for(let x=0;x<LW;x++){let k=1-(y-96)*.02;if(h2(x,y,33)<.07)k-=.06;if(h2(x>>2,y>>1,34)<.05)k-=.08;R(c,x,y,1,1,shadeHex('#8e8e98',k))}
  R(c,0,96,LW,1,'#c2c2cc');R(c,0,105,LW,1,'#4a4a56');
  const wc=['#3870b8','#38a058','#e0a030','#c84848'];
  for(let k=0;k<Math.floor((LW-60)/36);k++){const mx=58+k*36;if(mx>LW*.45&&mx<LW*.45+30)continue;for(let y=98;y<104;y++)for(let x=mx;x<mx+24;x++)R(c,x,y,1,1,shadeHex(wc[k%4],1+(.5-(x-mx)/24)*.2-(y-98)*.03));
    R(c,mx+2,99,7,2,'#f3e9c8');R(c,mx+12,100,8,1,shadeHex(wc[k%4],.6))}
  R(c,18,97,12,8,'#e8dcbc');R(c,20,99,8,1,'#c84848');R(c,20,101,8,1,'#3870b8');R(c,200,98,18,6,'#2e2c2e');R(c,202,99,14,1,'#f0e040');R(c,204,101,9,1,'#e03c8c');
  for(let x=0;x<LW;x++){const y0=106;let k=1;if((x&15)===0)k=.86;R(c,x,y0,1,1,'#dadade');for(let y=y0+1;y<112;y++)R(c,x,y,1,1,shadeHex('#b4b4ba',k-(y-y0)*.015+((x+y)&1?.01:-.01)))}
  R(c,0,111,LW,1,'#76767e');R(c,0,112,LW,1,'#5a4c3a');
  R(c,0,113,LW,LH-113,'#b89868');
  for(let y=114;y<LH;y+=2)for(let x=(y%7);x<LW;x+=5)if(h2(x,y,71)<.5)R(c,x,y,1,2,h2(x,y,72)<.5?'#c8a878':'#9a7c50');
  for(let x=0;x<LW;x+=6)R(c,x,150,4,1,'#ece4d0');
  // lamppost with a rounded, lit pole, and a goal frame
  for(const lx of [Math.round(LW*.58),LW-24]){R(c,lx,76,3,37,'#3a3c44');R(c,lx,76,1,37,'#6a6c76');R(c,lx+2,76,1,37,'#24262c');R(c,lx-3,71,9,5,'#4a4c56');R(c,lx-3,71,9,1,'#6a6c76');R(c,lx-2,73,7,2,'#ffe9a0');ell(c,lx+1,112,5,1.5,'rgba(0,0,0,.25)')}
  for(const gx of [6,30]){R(c,gx,118,2,22,'#e8e8e8');R(c,gx+1,118,1,22,'#a8a8b0')}R(c,6,117,26,2,'#e8e8e8');R(c,6,118,26,1,'#b0b0b8');
  for(let y=120;y<140;y+=3)for(let x=8;x<30;x+=3)R(c,x,y,1,1,'#d0d0d4');ell(c,19,141,14,2,'rgba(0,0,0,.18)');
  birds(c,[[150,24],[164,20]]);
  return cvs}
function shadeHex(hex,k){const [r,g,b]=hex[0]==='#'?hexRGB(hex):hex.match(/\d+/g).map(Number);const f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return'rgb('+f(r)+','+f(g)+','+f(b)+')'}
function mossify(cvs){const c=cvs.getContext('2d'),d=c.getImageData(0,0,cvs.width,cvs.height),a=d.data;
  for(let i=0;i<a.length;i+=4){const r=a[i],g=a[i+1],b=a[i+2];if(r>g+6&&r>b){a[i]=Math.round(g*.85);a[i+1]=Math.round(r*.92+4);a[i+2]=Math.round(b*.8+r*.18)}}c.putImageData(d,0,0);return cvs}
function lushBG(cvs,area){
  const CF={
    field:{bands:[[99,107],[123,LH]],base:['#48a048','#68c058','#307c34','#58a848','#80c868','#48983c'],lite:'#64bc54',dark:'#2c7230',tuft:'#78d064',fl:['#f0e07a','#e8788a','#f8f8f8'],dap:1},
    waria:{bands:[[113,LH]],base:['#b89868','#c8a878','#9a7c50'],lite:'#d0b080',dark:'#8a6c44',tuft:null,fl:null,peb:['#8a8a90','#e8e0d0','#6a6a70'],dap:.4},
    coast:{bands:[[121,LH]],base:['#ecd498','#d8bc80','#d0b070'],lite:'#f6e2ac',dark:'#c6a868',tuft:null,fl:null,peb:['#b89868','#f8ecd0','#9a8458'],dap:.6},
    forest:{bands:[[126,LH]],base:['#2a4a24','#3a6a30','#1c3418'],lite:'#3e7232',dark:'#17301a',tuft:'#548c40',fl:['#d85858','#f0f0e0'],dap:1.3},
    mount:{bands:[[101,LH]],base:['#e6edf6','#c4d0e2','#ffffff'],lite:'#ffffff',dark:'#c2cfdf',tuft:null,fl:null,peb:['#9aa8bc','#7a8aa0'],dap:.5},
    rainforest:{bands:[[102,LH]],base:['#2a5a3a','#3a7a4e','#1c4428'],lite:'#3f8752',dark:'#1a3c24',tuft:'#55a05e',fl:['#e8b040'],dap:.9},
    pampa:{bands:[[96,LH]],base:['#c0a444','#d8bc58','#a8883a','#e8d478','#8a6a2a'],lite:'#e4cc64',dark:'#9a7c32',tuft:'#f0dc80',fl:['#e87a4a'],dap:.8}};
  const cf=CF[area];if(!cf)return;
  const c=cvs.getContext('2d');
  const id=c.getImageData(0,0,LW,LH),d=id.data;
  const bs=cf.base.map(hx=>[parseInt(hx.slice(1,3),16),parseInt(hx.slice(3,5),16),parseInt(hx.slice(5,7),16)]);
  const li=[parseInt(cf.lite.slice(1,3),16),parseInt(cf.lite.slice(3,5),16),parseInt(cf.lite.slice(5,7),16)];
  const dk=[parseInt(cf.dark.slice(1,3),16),parseInt(cf.dark.slice(3,5),16),parseInt(cf.dark.slice(5,7),16)];
  const isBase=q=>{for(const b of bs){if(Math.abs(d[q]-b[0])+Math.abs(d[q+1]-b[1])+Math.abs(d[q+2]-b[2])<54)return 1}return 0};
  // organic light/dark patches, horizontally stretched like sun-dappled meadow
  for(const [y0,y1] of cf.bands)for(let y=y0;y<y1;y++)for(let x=0;x<LW;x++){
    const q=(y*LW+x)*4;if(!isBase(q))continue;
    const v=Math.sin(x*.043+y*.15+Math.sin(y*.33)*1.5)+Math.sin(x*.013+y*.052)*1.35+(h2(x,y,31)-.5)*.9;
    if(v>1.28){d[q]=li[0];d[q+1]=li[1];d[q+2]=li[2]}
    else if(v<-1.38){d[q]=dk[0];d[q+1]=dk[1];d[q+2]=dk[2]}}
  c.putImageData(id,0,0);
  // light shafts / dapple streaks on the ground
  for(let k=0;k<6;k++){const x=20+((k*89)%(LW-40)),y=cf.bands[cf.bands.length-1][0]+10+((k*37)%(LH-cf.bands[cf.bands.length-1][0]-24));
    ell(c,x,y,26+(k%3)*14,4+(k%2)*2,'rgba(255,250,215,'+(.05*cf.dap).toFixed(3)+')');
    ell(c,x,y,17+(k%3)*9,3,'rgba(255,250,215,'+(.05*cf.dap).toFixed(3)+')')}
  for(let k=0;k<4;k++){const x=50+((k*113)%(LW-60)),y=cf.bands[cf.bands.length-1][0]+16+((k*53)%(LH-cf.bands[cf.bands.length-1][0]-30));
    ell(c,x,y,24,5,'rgba(8,24,10,'+(.08*cf.dap).toFixed(3)+')')}
  // tufts, flowers, pebbles (only on matching ground)
  const id2=c.getImageData(0,0,LW,LH),d2=id2.data;
  const ok=(x,y)=>{if(x<4||x>LW-5||y<cf.bands[0][0]||y>LH-4)return 0;const q=(y*LW+x)*4;
    for(const b of bs){if(Math.abs(d2[q]-b[0])+Math.abs(d2[q+1]-b[1])+Math.abs(d2[q+2]-b[2])<80)return 1}
    return Math.abs(d2[q]-li[0])+Math.abs(d2[q+1]-li[1])+Math.abs(d2[q+2]-dk[2])<120?1:0};
  if(cf.tuft)for(let k=0;k<NK(26);k++){const x=6+((k*97)%(LW-12)),y=cf.bands[cf.bands.length-1][0]+4+((k*61)%(LH-cf.bands[cf.bands.length-1][0]-10));
    if(!ok(x,y))continue;
    for(let i=0;i<4;i++){const off=i-1.5,hgt=3+((k+i)%3);
      for(let j=0;j<hgt;j++){const t=j/hgt;R(c,x+Math.round(off*1.6)+Math.round(off*t*t*1.6),y-j,1,1,j===hgt-1?cf.tuft:(i%2?cf.dark:cf.base[0]))}}}
  if(cf.fl)for(let k=0;k<NK(10);k++){const x=10+((k*131)%(LW-20)),y=cf.bands[cf.bands.length-1][0]+8+((k*83)%(LH-cf.bands[cf.bands.length-1][0]-14));
    if(!ok(x,y))continue;const col=cf.fl[k%cf.fl.length];
    R(c,x,y-3,1,3,'#3a6a30');R(c,x-1,y-4,3,1,col);R(c,x,y-5,1,1,col);R(c,x,y-4,1,1,'#f8e860')}
  if(cf.peb)for(let k=0;k<NK(14);k++){const x=8+((k*109)%(LW-16)),y=cf.bands[0][0]+6+((k*71)%(LH-cf.bands[0][0]-12));
    if(!ok(x,y))continue;const col=cf.peb[k%cf.peb.length];
    R(c,x,y,2,1,col);R(c,x,y-1,1,1,col)}
}
function polishBG(cvs,area){
  const c=cvs.getContext('2d'),hor=({field:96,coast:118,mount:98,crater:98,forest:122,cave:122,rainforest:100,fjord:100,pampa:92,deep:150,waria:106}[area])||106;
  const id=c.getImageData(0,0,LW,LH),d=id.data;
  // de-band the sky: checker-blend rows whose colour step is small
  for(let y=1;y<hor-1;y++)for(let x=0;x<LW;x++){
    if(!((x+y)&1))continue;
    const i=(y*LW+x)*4,j=((y+1)*LW+x)*4,df=Math.abs(d[i]-d[j])+Math.abs(d[i+1]-d[j+1])+Math.abs(d[i+2]-d[j+2]);
    if(df>5&&df<56){d[i]=d[j];d[i+1]=d[j+1];d[i+2]=d[j+2]}
  }
  // ground grain, denser toward the bottom
  for(let y=hor;y<LH;y++){const t=(y-hor)/(LH-hor);
    for(let x=0;x<LW;x++){const n=h2(x,y,99);let f=0;
      if(n<.05+t*.06)f=.87;else if(n>.975-t*.015)f=1.12;
      if(f){const i=(y*LW+x)*4;d[i]=Math.min(255,d[i]*f);d[i+1]=Math.min(255,d[i+1]*f);d[i+2]=Math.min(255,d[i+2]*f)}
    }}
  // vignette
  for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){const dx=(x-128)/128,dy=(y-100)/112,q=dx*dx*.9+dy*dy*.55;
    if(q>.55){const f=1-Math.min(.24,(q-.55)*.38),i=(y*LW+x)*4;d[i]*=f;d[i+1]*=f;d[i+2]*=f}}
  c.putImageData(id,0,0);
  // soft stage light where the fight happens
  for(const [r,a] of [[1.5,.028],[1.15,.028],[.8,.028],[.5,.028]])ell(c,120,168,118*r,54*r,'rgba(255,250,225,'+a+')');
}
function birds(c,list){for(const [x,y] of list){R(c,x-2,y,2,1,'#24304a');R(c,x+1,y,2,1,'#24304a');R(c,x,y-1,1,1,'#24304a')}}
function greyify(cvs){const c=cvs.getContext('2d'),d=c.getImageData(0,0,cvs.width,cvs.height),a=d.data;
  for(let i=0;i<a.length;i+=4){const r0=a[i],g0=a[i+1],b0=a[i+2],l=(r0+g0+b0)/3;
    a[i]=Math.round(r0*.3+l*.62+14);a[i+1]=Math.round(g0*.3+l*.66+16);a[i+2]=Math.round(b0*.3+l*.74+22)}
  c.putImageData(d,0,0);
  c.fillStyle='rgba(150,160,175,.14)';c.fillRect(0,0,cvs.width,cvs.height);
  return cvs}
/* hand-painted backdrops (src/paintbg.js): load once, crop the middle to the current screen width */
const PBGI={};if(typeof PAINTBG!=='undefined')for(const k in PAINTBG){const im=new Image();im.src=PAINTBG[k].src;PBGI[k]=im}
const paintedBG=a=>!!(PBGI[a]&&PBGI[a].complete&&PBGI[a].naturalWidth);
function buildBG(area){
  if(paintedBG(area)){const [cv,c]=mk(LW,LH),im=PBGI[area];c.drawImage(im,Math.round((LW-im.naturalWidth)/2),0);return cv}
  if(area.startsWith&&area.startsWith('fog:'))return greyify(buildBG(area.slice(4)));
  if(area==='cave2'||area==='cave3'||area==='cave4'||area==='cave5')return buildBGraw(area);
  const cvs=buildBGraw(area);lushBG(cvs,area);polishBG(cvs,area);return cvs;
}
function buildBGraw(area){
  if(area==='cave2')return mossify(buildBG('cave'));
  if(area==='cave3')return lavify(buildBG('cave'));
  if(area==='cave4')return fogify(buildBG('cave'));
  if(area==='cave5')return dustify(buildBG('cave'));
  if(area==='pampa')return pampaBG();
  if(area==='waria')return wariaBG();
  if(area==='deep')return deepBG();
  if(area==='rainforest'||area==='fjord'){const [cvs,c]=mk(LW,LH),fj=area==='fjord';
    bands(c,0,100,fj?['#141c26','#1a2430','#222e3a','#2a3846','#344452','#3e505e']:['#5a6a78','#66788a','#728696','#8094a2','#8ea0ac','#9aaab4']);
    ridge(c,86,22,4.2,fj?'#1a2430':'#4a5e60');ridge(c,94,14,1.7,fj?'#121a22':'#2e4a3e','#4a5e60');
    if(fj){R(c,0,100,LW,LH-100,'#0e1620');for(let y=102;y<LH;y+=3)for(let x=(y%7);x<LW;x+=17)R(c,x,y,6,1,'#1e2c3a');ell(c,LW-56,30,10,10,'#c8d0d8');ell(c,LW-59,28,3,2,'#a8b0b8')}
    else{R(c,0,100,LW,LH-100,'#2a5a3a');for(let y=102;y<LH;y+=3)for(let x=(y%5);x<LW;x+=9)if(h2(x,y,8)<.4)R(c,x,y,2,1,h2(x,y,9)<.5?'#3a7a4e':'#1c4428');
      for(let k=0;k<5;k++){const tr=treeCanvas(k%3,'lawal');c.drawImage(tr,k<3?-4+k*16:LW-22-(k-3)*18,58)}
      for(const [px,py] of [[60,150],[190,160],[120,196]]){grassClump(c,px,py,9,['#2a6a3a','#3a8a4a','#64b86e'],1.5)}}
    for(let k=0;k<6;k++)ell(c,(k*53)%LW,90+(k%3)*6,40,7,fj?'rgba(160,170,180,.18)':'rgba(220,226,232,.25)');
    return cvs}
  if(area==='mount'||area==='crater'){const [cvs,c]=mk(LW,LH),cr=area==='crater';
    bands(c,0,96,cr?['#1a0606','#2a0a08','#3a100a','#4a160c','#5a1e10','#6a2814']:['#4a78c0','#5a88cc','#6c98d6','#86acdf','#a2c0e8','#c0d6f0']);
    if(!cr){for(const [x,y,s] of [[50,20,1],[170,14,.9]]){ell(c,x,y+3,17*s,5*s,'#c8dcf0');ell(c,x,y,15*s,5*s,'#ffffff');ell(c,x-6*s,y-3*s,7*s,5*s,'#ffffff')}}
    for(let i=0;i<50;i++){const w=Math.round(6+i*2.2);R(c,140-w/2,40+i,w,1,i<10?(cr?'#5a2a24':'#f8fbff'):i<13?(cr?'#4a2420':'#c8d4e8'):(cr?'#2a1414':'#6a7a98'));if(i>=10&&i%3===0&&!cr)R(c,140-w/2,40+i,Math.round(w/3),1,'#8494b0')}
    ell(c,140,38,6,3,cr?'#f86018':'#9a9aa8');
    ridge(c,86,16,1.4,cr?'#2a1010':'#7a90b8');ridge(c,92,10,3.7,cr?'#1a0a08':'#5a7a9a',cr?'#2a1010':'#7a90b8');
    if(!cr)for(let k=0;k<NK(9);k++){const px=10+k*29+(k%3)*5,ph=7+(k*5)%6;for(let i=0;i<ph;i++){const w=Math.max(1,Math.round((ph-i)*.8));R(c,px-(w>>1),96-i,w,1,'#46688c')}R(c,px,96-ph-1,1,2,'#46688c')}
    R(c,0,98,LW,LH-98,cr?'#2a1410':'#e6edf6');for(let x=0;x<LW;x++){const y=Math.round(98+Math.sin(x*.04)*3);R(c,x,y,1,3,cr?'#3a1a14':'#ffffff')}
    for(let y=104;y<LH;y+=3)for(let x=(y%6);x<LW;x+=13)if(h2(x,y,5)<.35)R(c,x,y,2,1,cr?'#4a2018':'#c4d0e2');
    if(cr){for(let y=150;y<LH;y+=2)for(let x=0;x<LW;x++)if(Math.sin(x*.05+y*.2)>.9)R(c,x,y,1,1,'#f86018')}
    else for(let k=0;k<4;k++){const tr=treeCanvas(k%3,'pewen');c.drawImage(tr,k<2?-2+k*22:LW-26-(k-2)*24,62+(k%2)*6)}
    return cvs}
  const [cvs,c]=mk(LW,LH);
  if(area==='coast'){bands(c,0,96,['#2858b8','#3a70d0','#5a90e0','#80b0ec','#a8ccf4','#c8e0f8']);
    ell(c,214,26,9,9,'#fffbe8');for(const [x,y,s] of [[46,26,1],[140,16,1.3],[234,44,.8]]){ell(c,x,y+3,17*s,5*s,'#c8dcf0');ell(c,x,y,15*s,5*s,'#ffffff');ell(c,x-6*s,y-3*s,7*s,5*s,'#ffffff');ell(c,x+6*s,y-2*s,6*s,4*s,'#ffffff')}
    ridge(c,88,22,2.2,'#7d98c8');ridge(c,92,16,5.1,'#5c7aac','#7d98c8');
    bands(c,90,118,['#4a86d4','#3a74c4','#2e62b0','#2452a0']);
    for(let x=0;x<LW;x++){const y=Math.round(116+Math.sin(x*.06)*1.5);R(c,x,y,1,LH-y,'#ecd498');if(h2(x,0,3)<.3)R(c,x,y+3+Math.floor(h2(x,1,3)*80),1,1,'#d0b070')}
    for(let y=120;y<LH;y+=3)for(let x=(y%6);x<LW;x+=17)if(h2(x,y,5)<.3)R(c,x,y,2,1,'#d8bc80');
    for(let k=0;k<5;k++){const r=rockCanvas(k%2);c.drawImage(r,k<3?2+k*14:LW-18-(k-3)*16,186+(k%3)*9)}
    birds(c,[[150,52],[166,47],[184,55],[60,60]])}
  else if(area==='field'){bands(c,0,92,['#3a78d0','#4a88d8','#5c98e0','#78acea','#98c4f0','#b8d8f4']);
    for(const [x,y,s] of [[40,22,1.1],[150,14,.9],[226,34,1]]){ell(c,x,y+3,17*s,5*s,'#c8dcf0');ell(c,x,y,15*s,5*s,'#ffffff');ell(c,x-6*s,y-3*s,7*s,5*s,'#ffffff');ell(c,x+6*s,y-2*s,6*s,4*s,'#ffffff')}
    for(let i=0;i<36;i++){const w=Math.round(4+i*1.6);R(c,186-w/2,48+i,w,1,i<9?'#f4f8ff':i<12?'#c8d4e8':'#7a8cb0');if(i>=9&&i%3===0)R(c,186-w/2,48+i,Math.round(w/3),1,'#94a6c6')}
    ridge(c,82,14,2.4,'#6a8cb8');ridge(c,88,10,4.6,'#4a7aa0','#6a8cb8');
    for(let x=0;x<LW;x++){const y=Math.round(96+Math.sin(x*.03)*4+Math.sin(x*.11)*1.5);R(c,x,y,1,LH-y,'#58a848');R(c,x,y,1,1,'#80c868')}
    for(let x=0;x<LW;x++){const y=Math.round(108+Math.sin(x*.02+2)*3);R(c,x,y,1,14,x>70&&x<190?'#d8b040':'#48983c');if(x>70&&x<190&&h2(x,1,7)<.5)R(c,x,y,1,2,'#f0d060')}
    R(c,0,122,LW,LH-122,'#48a048');for(let y=124;y<LH;y+=3)for(let x=(y%6);x<LW;x+=11)if(h2(x,y,5)<.35)R(c,x,y,1,2,h2(x,y,6)<.5?'#68c058':'#307c34');
    for(let x=6;x<LW;x+=22){R(c,x,112,2,12,'#5a3818');R(c,x+1,112,1,12,'#8a5a30')}R(c,0,115,LW,1,'#8a5a30');R(c,0,119,LW,1,'#8a5a30');
    for(let k=0;k<4;k++){const tr=treeCanvas(k%2,'koyam');c.drawImage(tr,k<2?-4+k*20:LW-28-(k-2)*22,64+(k%2)*6)}
    birds(c,[[70,36],[82,32],[92,38]])}
  else if(area==='forest'){bands(c,0,LH,['#0a1a10','#10241a','#163020','#1c3a24','#22442a']);
    for(let k=0;k<NK(9);k++){const px=k*31-6+(k%2)*6,w=10+(k*7)%8;R(c,px,0,w,140,'#2a1e14');R(c,px,0,3,140,'#3e2e20');R(c,px+w-2,0,2,140,'#160e08');for(let y=8;y<140;y+=13)R(c,px+3,y+(k%3),w-5,1,'#22180e')}
    for(let k=0;k<26;k++){const x=(k*41)%LW,y=(k*17)%40;
      ell(c,x,y+2,22,14,'#132e18');ell(c,x,y,21,13,k%2?'#1c4424':'#24522c');
      ell(c,x-7,y-5,11,6,k%2?'#275a2c':'#2f6636');ell(c,x-10,y-8,5.5,3,'#38763e');
      for(let i2=0;i2<8;i2++){const lx2=x-18+((i2*67+k*13)%36),ly2=y-10+((i2*41+k*7)%20);R(c,lx2,ly2,1,1,(i2+k)%2?'#3f8040':'#152e18')}}
    c.fillStyle='rgba(255,250,200,.07)';for(const [x0,x1] of [[70,110],[150,175]]){c.beginPath();c.moveTo(x0,0);c.lineTo(x1,0);c.lineTo(x1+40,140);c.lineTo(x0+20,140);c.closePath();c.fill()}
    R(c,0,125,LW,LH-125,'#2a4a24');for(let y=126;y<LH;y+=3)for(let x=(y%5);x<LW;x+=9)if(h2(x,y,8)<.4)R(c,x,y,2,1,h2(x,y,9)<.5?'#3a6a30':'#1c3418');
    for(const [px,py] of [[30,140],[226,150],[120,200]]){ell(c,px,py,14,4,'#1a2a14');grassClump(c,px,py+2,8,['#2a5424','#3e7a34','#6ab052'],1.6)}
    for(const [px,py] of [[50,175],[205,185]]){R(c,px,py-6,2,6,'#e8e0d0');ell(c,px+1,py-7,4,2,'#c83030');R(c,px-1,py-8,1,1,'#f8f8f8');R(c,px+2,py-7,1,1,'#f8f8f8')}}
  else if(area==='cave'){bands(c,0,LH,['#0a0605','#120c08','#1a120c','#221812','#2a1e16']);
    for(let k=0;k<NK(5);k++){const px=k*60-10;R(c,px,30,22,110,'#2a2018');R(c,px,30,4,110,'#3a2c22');R(c,px+18,30,4,110,'#140e0a')}
    for(let k=0;k<NK(18);k++){const sx=k*15+2,len=15+(k*17)%30;for(let i=0;i<len;i++){const w=Math.max(1,Math.round(8*(1-i/len)));R(c,sx+4-w/2,i,w,1,i%3?'#4a3a2c':'#5a4636')}}
    c.fillStyle='rgba(255,236,190,.10)';c.beginPath();c.moveTo(110,0);c.lineTo(150,0);c.lineTo(190,140);c.lineTo(80,140);c.closePath();c.fill();
    R(c,0,125,LW,LH-125,'#3a2c20');for(let y=125;y<LH;y+=4)for(let x=((y>>2)%2)*8;x<LW;x+=16)R(c,x,y,15,1,'#2e2218');for(let y=125;y<LH;y+=4)R(c,0,y,LW,1,'#463428');
    for(const [px,py,rx] of [[60,150,20],[200,160,28],[130,190,15]]){ell(c,px,py,rx,4,'#1c2a34');ell(c,px,py-1,rx-2,3,'#2c4458');R(c,px-rx/2,py-2,rx/2,1,'#7ab0d0')}
    for(const [px,py] of [[20,125],[235,120],[45,100],[220,90]]){ell(c,px,py,10,8,'rgba(90,230,200,.15)');for(let k=0;k<3;k++){R(c,px-4+k*3,py-6+k,2,8-k,k%2?'#7af0d8':'#3ab8a8')}}}
  else{bands(c,0,110,['#0c0820','#160e32','#22144a','#341c5c','#4c2868','#6a3474','#7a3c78']);
    for(let k=0;k<40;k++)R(c,(k*61)%LW,(k*23)%70,1,1,'#ffffff');ell(c,LW-56,40,15,15,'#f4f0d8');ell(c,LW-60,36,3,2,'#dcd6b8');ell(c,LW-51,45,2,2,'#dcd6b8');
    ridge(c,95,30,3.1,'#22184a');ridge(c,103,17,6.3,'#160f34');
    for(let k=0;k<50;k++){const rx=(k*29)%LW,h=6+(k*7)%10;R(c,rx,107-h,1,h,'#100a26')}
    bands(c,106,LH,['#24366a','#1c2c5c','#142450','#0e1c40','#0a1430','#08102c'])}
  return cvs;
}
function grassClump(c,x,y,h,cols,lean){
  const nb=h>13?6:4;
  ell(c,x,y,nb+1.5,2,cols[0]);
  for(let i=0;i<nb;i++){
    const off=i-(nb-1)/2;
    const bh=Math.max(3,Math.round(h*(0.55+0.45*(1-Math.abs(off)/(nb/2))))+((i*7)%3)-1);
    const col=i%2?cols[1]:cols[0];
    for(let j=0;j<bh;j++){const t=j/bh,dx=Math.round(off*lean*t*t*3);
      R(c,x+Math.round(off*2)+dx,y-j,1,1,j>bh-3?cols[2]:col)}
  }
}
function fgEdge(c,cols,lean){
  for(const sd of [0,1])for(let k=0;k<4;k++){
    const bx=sd?LW-8-k*13:8+k*13,hg=16-k*3+((k*7)%3);
    grassClump(c,bx,LH-1,hg,cols,sd?-lean:lean)}
}
function buildFG(area){
  if(area.startsWith&&area.startsWith('fog:'))return greyify(buildFG(area.slice(4)));
  if(area==='cave2')return mossify(buildFG('cave'));
  if(area==='cave3'||area==='crater')return lavify(buildFG('cave'));
  if(area==='cave4')return fogify(buildFG('cave'));
  if(area==='rainforest'||area==='fjord'){const [cvs,c]=mk(LW,LH);fgEdge(c,area==='fjord'?['#14242a','#22343a','#3a545c']:['#143c22','#2a7a40','#52a860'],1.4);return cvs}
  if(area==='deep'){const [cvs,c]=mk(LW,LH);for(const sd of [0,1])for(let k=0;k<8;k++){const bx=sd?LW-6-k*6:6+k*6,hg=16+((k*13)%18);for(let i=0;i<hg;i+=2){const sw=Math.sin(i*.25+k)*3;R(c,bx+sw,LH-i,3,2,k%2?'#0a4a3a':'#12604c');R(c,bx+sw,LH-i,1,2,k%2?'#1a6a52':'#2a8a6a');if(i>hg-4)R(c,bx+sw,LH-i,2,1,'#3aa87a')}}return cvs}
  if(area==='pampa'){const [cvs,c]=mk(LW,LH);fgEdge(c,['#8a6e2c','#c8a844','#eeda84'],1.6);return cvs}
  if(area==='mount'){const [cvs,c]=mk(LW,LH);for(const sd of [0,1])for(let k=0;k<12;k++){const bx=sd?LW-4-k*5:4+k*5,hg=8+((k*13)%10);for(let i=0;i<hg;i++)R(c,bx+(sd?-1:1)*Math.floor(i/5),LH-i,3,1,k%2?'#ffffff':'#d8e2f0')}return cvs}
  const [cvs,c]=mk(LW,LH);
  if(area==='coast'){fgEdge(c,['#1e5a24','#3e9444','#74c45c'],1.3)}
  else if(area==='field'){fgEdge(c,['#1e5a24','#2f7a34','#6cc258'],1.3);for(const sd of [0,1])grassClump(c,sd?LW-34:34,LH-1,9,['#8a6e2c','#c8a040','#ecd880'],sd?-1.5:1.5)}
  else if(area==='forest'){fgEdge(c,['#123618','#1c4a20','#3f8040'],1.5)}
  else if(area==='cave'){for(const [bx,w,hg] of [[0,36,56],[30,20,30],[LW-36,36,60],[LW-56,22,34]])for(let i=0;i<hg;i++){const ww=Math.round(w*(1-i/hg));R(c,bx+(w-ww)/2,LH-i,ww,1,i%3?'#3a2c22':'#4a3a2c')}}
  else{for(let k=0;k<30;k++){const sd=k<15,bx=sd?k*4:LW-(k-15)*4,hg=20+((k*17)%30);R(c,bx,LH-hg,1,hg,k%3?'#0e1a12':'#162a1a');ell(c,bx,LH-hg,1,3,'#3a2a1a')}}
  return cvs;
}
function nightSky(c){
  {const d=dayPhase();if(d.dark>.1&&M&&OUTBG[M.bg]){const k=d.dark/.34;for(let i=0;i<34;i++){const x=(i*73+11)%LW,y=(i*37)%64+2,tw=(Math.sin(frame/20+i*1.9)+1)/2;
    c.fillStyle='rgba(255,255,240,'+((.35+.6*tw)*k).toFixed(3)+')';c.fillRect(x,y,1,1);if(i%7===0&&tw>.7){c.fillRect(x-1,y,3,1);c.fillRect(x,y-1,1,3)}}}}
}
function animBG(area){const c=lx;nightSky(c);
  if(typeof area==='string'&&area.startsWith('fog:')){   // the burnt forest: ash drifting up through the grey
    for(let k=0;k<30;k++){const x=((k*53+Math.sin(frame/40+k)*10)%LW+LW)%LW,y=LH-((frame*.3*(1+(k%3)*.4)+k*29)%(LH+10));c.fillStyle=k%5?'rgba(200,204,214,.55)':'rgba(255,150,70,.7)';c.fillRect(Math.round(x),Math.round(y),1,1)}
    return}
  if(area==='coast'){for(let k=0;k<3;k++){const x=((frame*.08*(k+1)+k*110)%(LW+80))-40,y=20+k*14;ell(c,x,y+2,14,4,'#c8dcf0');ell(c,x,y,12,4,'#ffffff');ell(c,x-5,y-2,6,4,'#ffffff');ell(c,x+5,y-1,5,3,'#ffffff')}
    for(let k=0;k<24;k++){const x=(k*47+Math.floor(frame*.35))%LW,y=92+(k*13)%22;if((frame+k*9)%40<28)R(c,x,y,4+(k%4)*2,1,'#d8ecff')}
    for(let x=0;x<LW;x+=2){const y=Math.round(115+Math.sin(x*.1+frame/18)*1.5);R(c,x,y,2,1,'#ffffff')}
    for(let i=0;i<2;i++){const bx=Math.round((frame*.3+i*130)%(LW+30)-15),by=Math.round(35+i*15+Math.sin(frame/20+i)*3),f=Math.sin(frame/6+i)>0?1:0;R(c,bx-1,by,3,1,'#f8f8f8');R(c,bx-4,by-f,3,1,'#f8f8f8');R(c,bx+2,by-f,3,1,'#f8f8f8')}}
  else if(area==='field'){for(let k=0;k<3;k++){const x=((frame*.06*(k+1)+k*100)%(LW+80))-40,y=18+k*12;ell(c,x,y+2,14,4,'#c8dcf0');ell(c,x,y,12,4,'#ffffff');ell(c,x-5,y-2,6,4,'#ffffff')}
    for(let x=72;x<190;x+=3){const y=Math.round(108+Math.sin(x*.02+2)*3);if(Math.sin(x*.2+frame/14)>.6)R(c,x,y,1,2,'#fff0a0')}
    const bx=Math.round((frame*.4)%(LW+30)-15),by=Math.round(40+Math.sin(frame/25)*4),f=Math.sin(frame/5)>0?1:0;R(c,bx-1,by,3,1,'#202020');R(c,bx-4,by-f,3,1,'#202020');R(c,bx+2,by-f,3,1,'#202020')}
  else if(area==='forest'){for(let k=0;k<14;k++){const x=Math.round(10+k*18+Math.sin(frame/35+k)*8),y=Math.round(60+Math.sin(frame/27+k*2)*30+(k%4)*16);if((frame+k*11)%50<36){R(c,x,y,1,1,awake('nagche')?'#f8f0a0':'#a0e8ff');ell(c,x,y,2,2,'rgba(200,255,160,.2)')}}
    for(let k=0;k<4;k++){const lx2=(k*67+Math.floor(frame*.2))%LW,ly2=Math.floor((k*43+frame*.35)%130);R(c,lx2,ly2,2,1,'#6aa040')}}
  else if(area==='mount'||area==='crater'){for(let k=0;k<5;k++){const ph=((frame*.4+k*30)%120)/120;ell(c,140+Math.sin(ph*6+k)*4*ph,36-ph*30,3+ph*6,(3+ph*6)*.7,area==='crater'?'rgba(80,40,30,'+(.5*(1-ph))+')':'rgba(200,200,210,'+(.5*(1-ph))+')')}
    if(area==='mount')for(let k=0;k<30;k++){const x=(k*37+Math.floor(frame*.3))%LW,y=Math.floor((k*53+frame*.6)%LH);R(c,x,y,1,1,'#ffffff')}
    else for(let k=0;k<20;k++){const x=(k*41+Math.floor(Math.sin(frame/30+k)*6))%LW,y=LH-Math.floor((k*29+frame*.5)%140);R(c,x,y,1,1,'#ffb040')}}
  else if(area==='deep'){for(let k=0;k<16;k++){const x=(k*41+Math.floor(frame*.4))%LW,y=LH-((frame*1.2+k*43)%(LH+20));c.strokeStyle='rgba(190,240,250,.4)';c.beginPath();c.arc(x+Math.sin((frame+k*20)/18)*3,y,1+(k%2),0,6.283);c.stroke()}}
  else if(area==='pampa'){for(let k=0;k<26;k++){const x=(k*37+Math.floor(frame*1.4))%LW,y=Math.floor(30+((k*53+Math.floor(frame*.7))%130)+Math.sin(frame/9+k)*4);R(c,x,y,2,1,k%3?'rgba(248,228,140,.55)':'rgba(255,250,220,.7)')}}
  else if(area==='rainforest'||area==='fjord'){for(let k=0;k<40;k++){const x=(k*29+Math.floor(frame*.6))%LW,y=Math.floor((k*47+frame*3)%LH);R(c,x,y,1,3,area==='fjord'?'rgba(180,200,220,.5)':'rgba(200,220,240,.6)')}
    for(let k=0;k<4;k++){const x=((frame*.2+k*80)%(LW+100))-50;ell(c,x,110+k*8,50,8,'rgba(220,226,232,.12)')}}
  else if(area==='cave'||area==='cave2'||area==='cave3'||area==='cave4'){for(let k=0;k<18;k++){const x=95+((k*37+Math.floor(frame*.15))%90)+Math.round(Math.sin(frame/40+k)*5),y=Math.floor((k*29+frame*.2)%140);if((frame+k)%30<22)R(c,x,y,1,1,'#ffeec8')}
    const dy=Math.floor(frame*1.5)%130;R(c,62,dy,1,3,'#9ad0f0');R(c,201,(dy+65)%130,1,3,'#9ad0f0')}
  else{for(let k=0;k<40;k++)if((frame+k*13)%50<38)R(c,(k*61)%LW,(k*23)%70,1,1,'#ffffff');
    for(let i=0;i<10;i++){const w=30-i*2;R(c,200-w/2+Math.round(Math.sin(frame/15+i)*4),112+i*7,w,1,i%2?'#f4e8c0':'#d8c8a0')}
    for(let k=0;k<10;k++){const x=Math.round(20+k*24+Math.sin(frame/30+k)*10),y=Math.round(130+Math.sin(frame/22+k*2)*15+(k%3)*10);if((frame+k*7)%40<30){R(c,x,y,1,1,'#e8ffb0');ell(c,x,y,2,2,'rgba(200,255,140,.25)')}}}
}
function drawWarpRing(c,cx,cy){
  const t=frame/14,pu=.8+.2*Math.sin(frame/9);
  for(const [r,al] of [[30,.12],[22,.15],[14,.2]])ell(c,cx,cy+3,r*pu+4,(r*pu+4)*.42,'rgba(110,205,255,'+al+')');
  const bw=12+Math.round(Math.sin(frame/7)*3);
  for(let i=0;i<5;i++){const w=bw-i*2;if(w<=0)continue;R(c,cx-(w>>1),cy-84+i*5,w,84-i*5,'rgba('+(160+i*22)+','+(222+i*8)+',255,'+(0.07+i*.025)+')')}
  R(c,cx-1,cy-84,3,84,'rgba(245,252,255,.3)');
  c.save();c.translate(cx,cy+3);
  for(const [rx,ry,lw,col,dash,sp] of [[24,10,3,'rgba(120,215,255,.85)',[10,7],1],[18,7.6,2,'rgba(220,245,255,.9)',[6,5],-1.5],[11,4.6,2,'rgba(255,255,255,.95)',[3,4],2.2]]){
    c.strokeStyle=col;c.lineWidth=lw;c.setLineDash(dash);c.lineDashOffset=frame*sp*.6;
    c.beginPath();c.ellipse(0,0,rx*pu,ry*pu,0,0,6.283);c.stroke()}
  c.setLineDash([]);c.restore();
  ell(c,cx,cy+3,5.5,2.6,'rgba(235,250,255,.95)');ell(c,cx,cy+3,3,1.4,'#ffffff');
  for(let k=0;k<14;k++){const ph=((frame*1.1+k*41)%120)/120,an=k*1.7+t*.5;
    const px2=cx+Math.cos(an)*(16-ph*7),py2=cy+2-ph*62;
    R(c,px2,py2,k%3?1:2,k%3?2:3,'rgba('+(190+k*4)+',238,255,'+((1-ph)*.9)+')')}
  for(let k=0;k<4;k++){const an=t*1.6+k*1.571,px2=cx+Math.cos(an)*21*pu,py2=cy+3+Math.sin(an)*8.6*pu;
    ell(c,px2,py2,3,3,'rgba(150,225,255,.45)');R(c,px2-1,py2-1,3,3,'rgba(220,245,255,.8)');R(c,px2,py2,1,1,'#ffffff')}
}
function renderBattle(){
  const c=lx;R(c,0,0,LW,LH,'#000');
  const sh=B.shake>0?(B.shake--%2?2:-2):0;
  c.save();c.translate(sh,0);
  if(B.o.tower)towerBattleBG(c);else{const pa=B.area,painted=!!PBGI[pa];
    if(!BG[pa]||BG[pa].width!==LW){const bg=buildBG(pa);if(!painted||paintedBG(pa))BG[pa]=bg;else c.drawImage(bg,0,0)}
    if(BG[pa])c.drawImage(BG[pa],0,0);if(painted&&paintedBG(pa)){nightSky(c);animPainted(c,pa)}else animBG(pa)}
  if(B.intro>0)B.intro--;
  const al=B.en.filter(e=>!e.dead||e.fadeT>0),n=al.length,base=148;
  if(B.atb){al.sort((a,b)=>(a.ay||148)-(b.ay||148));atbUnder(c)}
  al.forEach((e,i)=>{const base=B.atb&&e.ay!==undefined?Math.round(e.ay):148,Tt=ET[e.t],sz=Tt.bs,cvs=enemyCanvas(e.t,sz,foeFrame(e,Math.floor(frame/12)%2));
    const bossI=al.findIndex(x=>ET[x.t].boss),others=al.filter(x=>!ET[x.t].boss),oi=others.indexOf(e);
    const cx=B.atb&&e.ax!==undefined?Math.round(e.ax):bossI<0?Math.round(150*(i+1)/(n+1)):ET[e.t].boss?112:oi?Math.round(22+oi*34):28;let y=base-cvs.height+4+(Tt.wall?0:Math.round(Math.sin(frame/16+i)));if(y<4)y=4+Math.round(Math.sin(frame/16+i));
    if(Tt.fly&&e.gr<=0)y-=26+Math.round(Math.sin(frame/9+i)*3);
    if(B.intro>0&&!Tt.wall)y+=Math.round(B.intro*1.5);
    e.px=cx;e.py=y+cvs.height/3;
    if(B.ent)return;if(B.mt<1)return;                                   // the organ is still part of the map (src/tower.js)
    if(duoHides(e))return;   // drawn together (src/cashduo.js)
    if(e.sink>250&&B.en.some(x=>x.e9))return;
    if(Tt.wall);else if(!ET[e.t].fly){ell(c,cx,base,sz/2.1,4,'rgba(16,26,12,.36)');ell(c,cx,base,sz/2.8,2.6,'rgba(0,0,14,.32)')}else{ell(c,cx,base+1,sz/3,2.4,'rgba(0,0,14,.22)')}
    if(end9(c,e,cx,base))return;                        // the endings in Brandon's art (src/ends.js)
    if(e.wild){drawWildEnd(c,e,cvs,cx,base);return}         // Don Perfecto's ending (src/ch8.js)
    if(e.verdin){drawVerdin(c,e,cvs,cx,base,y);return}     // Don Cardenillo's ending (src/ch7.js)
    if(e.bloom){drawBloom(c,e,cvs,cx,base,y);return}       // Dr. Mercurio's ending (src/ch6.js)
    if(e.reef){drawReef(c,e,cvs,cx,base,y);return}         // Capitán Plástico's ending (src/ch5.js)
    if(e.spring){drawSpring(c,e,cvs,cx,base,y);return}   // Doña Sequía's ending (src/ch4.js)
    if(e.tree){ // she takes root: bark climbs the figure, a trunk and branches grow out of her, flowers and animals gather
      const st=e.tree++,w=cvs.width,h=cvs.height,bark=Math.min(1,st/70),grow=st<50?0:Math.min(1,(st-50)/120),bloom=st<150?0:Math.min(1,(st-150)/120);
      const ramp=CTLEAF[(M&&M.trees&&CTLEAF[M.trees])?M.trees:'mawida'],hs=(a,b)=>h2(a*7+cx,b*13+base,1);
      // roots spreading from her feet
      for(let k=0;k<7;k++){const rl=Math.min(30,st*.6)*(.6+(k%3)*.2),a=Math.PI+(k+.5)*Math.PI/7;
        c.strokeStyle=k%2?'#4a3018':'#2e1c0c';c.lineWidth=k%3?2:3;c.beginPath();c.moveTo(cx,base);c.quadraticCurveTo(cx+Math.cos(a)*rl*.6,base+2+Math.sin(a*2)*3,cx+Math.cos(a)*rl,base+3+(k%2)*2);c.stroke()}
      // the figure, bark creeping up from the ground
      {const na=enemyCanvas(e.t,sz,Math.floor(frame/12)%2,1),[tcv,tg]=mk(w,h);tg.drawImage(na,Math.round((w-na.width)/2),h-na.height);tg.globalCompositeOperation='source-atop';
        const bh=Math.round(h*bark);tg.fillStyle='rgba(74,46,22,.92)';tg.fillRect(0,h-bh,w,bh);
        for(let k=0;k<Math.round(bh/3);k++){tg.fillStyle=k%2?'rgba(42,26,12,.8)':'rgba(120,80,44,.5)';tg.fillRect((k*13)%w,h-bh+k*3,2+(k%3),2)}
        c.globalAlpha=1-grow*.9;c.drawImage(tcv,cx-Math.floor(w/2),y);c.globalAlpha=1}
      // trunk growing out of her, branches, then the crown
      if(grow>0){const tw=Math.round(10+14*grow),th=Math.round(h*.72*grow),ty=base-th;
        R(c,cx-tw/2,ty,tw,th,'#4a2e16');R(c,cx-tw/2,ty,3,th,'#6a4422');R(c,cx+tw/2-3,ty,3,th,'#2a1a0c');
        for(let k=0;k<Math.round(th/6);k++)R(c,cx-tw/2+2+((k*7)%(tw-4)),ty+k*6,1,3,k%2?'#2a1a0c':'#8a5a30');
        c.strokeStyle='#4a2e16';c.lineWidth=4;
        for(const [dx,dy] of [[-1,-.55],[1,-.5],[-.6,-.95],[.7,-.9]]){const bl=Math.round(34*Math.max(0,grow-.35)/.65);if(bl<2)continue;
          c.beginPath();c.moveTo(cx,ty+8);c.quadraticCurveTo(cx+dx*bl*.5,ty+8+dy*bl*.5-6,cx+dx*bl,ty+8+dy*bl);c.stroke()}
        const cr=Math.max(0,grow-.5)/.5;if(cr>0){const rr=Math.round(38*cr);
          for(let k=0;k<5;k++){const ox=[0,-22,22,-11,12][k]*cr,oy=[-8,4,4,-18,-16][k]*cr;ell(c,cx+ox,ty+2+oy,rr*[.9,.6,.6,.55,.55][k],rr*[.6,.42,.42,.4,.4][k],ramp[1+(k%2)])}
          for(let k=0;k<4;k++){const ox=[-8,10,0,-16][k]*cr,oy=[-10,-12,-22,0][k]*cr;ell(c,cx+ox,ty+oy,rr*.42,rr*.3,ramp[3+(k%2)])}
          for(let k=0;k<Math.round(40*cr);k++){const a=k*2.4,rx=cx+Math.cos(a)*rr*.75*hs(k,1),ry=ty-2+Math.sin(a)*rr*.5*hs(k,2);R(c,Math.round(rx),Math.round(ry),2,1,ramp[4+(k%2)])}
          // birds settling on the branches
          if(bloom>0){for(let k=0;k<4;k++){const tgt=[[cx-26,ty-6],[cx+24,ty-4],[cx-12,ty-26],[cx+14,ty-22]][k],t=Math.min(1,Math.max(0,(bloom-k*.15)/.5));if(t<=0)continue;
              const sx=Math.round(-20+(tgt[0]+20)*t),sy=Math.round(-10+(tgt[1]+10)*t+Math.sin(t*9)*6*(1-t)),fl=t<1?Math.floor(frame/4)%2:0,bc=['#e8e8f0','#c03030','#404048','#f0c040'][k];
              R(c,sx,sy,4,2,bc);R(c,sx+4,sy,1,1,'#f0a020');R(c,sx-2-fl,sy-1-fl,3,1,bc);R(c,sx+3,sy-1,2,1,bc);R(c,sx+2,sy-1,1,1,'#181018')}}}}
      // flowers around her, animals arriving
      if(bloom>0){for(let k=0;k<Math.round(14*bloom);k++){const fx2=Math.round(cx-50+hs(k,6)*100),fy=Math.round(base+2+hs(k,7)*8),col=['#ff6a90','#ffd040','#f8f8f0','#c080ff','#ff9a50'][k%5];
          R(c,fx2,fy-5,1,6,ramp[2]);R(c,fx2-1,fy-8,3,3,col);R(c,fx2,fy-9,1,1,col);R(c,fx2,fy-5,1,1,col);R(c,fx2-2,fy-7,1,1,col);R(c,fx2+2,fy-7,1,1,col);R(c,fx2,fy-7,1,1,'#fff8c0')}
        const an=[['pudu',-1,-56,0],['chine',1,26,.25],['pudu',-1,-82,.5]];
        for(const [t,dir,ox,d0] of an){const t2=Math.min(1,Math.max(0,(bloom-d0)/.5));if(t2<=0)continue;const sp=enemyCanvas(t,40,t2<1?Math.floor(frame/8)%2:0),ax=Math.round(dir<0?-50+(cx+ox+50)*t2:LW+(cx+ox-LW)*t2);
          ell(c,ax+sp.width/2,base+2,sp.width/2.6,3,'rgba(0,0,0,.3)');c.drawImage(sp,ax,base-sp.height+2)}}
      return}
    if(e.sink){ // Ñuke Mapu: the enemy turns into toxic waste, then roots wrap it and drag it into the earth
      const st=e.sink++,w=cvs.width,h=cvs.height,T1=60,T2=100,T3=240;if(st>T3+10&&B.en.some(x=>x.e9))return;
      const melt=Math.min(1,st/T1);                       // 0..1 turning into waste
      const pull=st<T2?0:Math.min(1,(st-T2)/(T3-T2));      // 0..1 dragged down
      const sinkY=Math.round(pull*pull*(h+10));
      ell(c,cx,base+2,sz/2.2+pull*8,4+pull*3,'#1a1008');ell(c,cx,base+1,sz/2.4+pull*6,3+pull*2,'#2e1c0e');
      c.save();c.beginPath();c.rect(cx-w,0,w*2,base+2);c.clip();
      const jit=melt<1?Math.round(Math.sin(frame*1.7)*2*(1-melt)):0;
      if(melt<1){ // the figure sags and goes green
        const sq=1-melt*.45,dh=Math.round(h*sq);c.globalAlpha=1-melt*.6;c.drawImage(cvs,cx-Math.floor(w/2)+jit,y+(h-dh),w,dh);c.globalAlpha=1}
      // the waste: a rusty barrel tipped in a puddle of glowing ooze, bubbling
      const bw=Math.min(44,Math.round(w*.55)),bh=Math.min(50,Math.round(h*.5)),ty=base+sinkY,pw=Math.round(bw*(1+melt)),bx=cx-bw/2,by=ty-Math.round(bh*melt);
      if(melt>.15){
        ell(c,cx,ty-2,pw/1.6,5+melt*3,'#1c2a10');ell(c,cx,ty-3,pw/1.8,4+melt*2,'#3a6a14');ell(c,cx-pw*.2,ty-4,pw/4,2,'#8ad030');
        R(c,bx,by,bw,Math.round(bh*melt),'#7a4a2a');R(c,bx+2,by,bw-4,Math.round(bh*melt),'#9a5a2a');R(c,bx+bw-6,by,4,Math.round(bh*melt),'#6a3a1a');   // body with rust
        for(const q of [.08,.5,.9]){const yy=by+Math.round(bh*melt*q);R(c,bx,yy,bw,2,'#4a4a50');R(c,bx,yy,bw,1,'#8a8a90')}                   // steel hoops
        ell(c,cx,by,bw/2,3,'#5a5a60');ell(c,cx,by,bw/2-2,2,'#3a3a40');                                                                       // open top
        if(melt>.5){const sy=by+Math.round(bh*melt*.62);ell(c,cx,sy,bw*.22,bw*.2,'#f0d020');c.fillStyle='#101010';                               // radiation sign
          for(let k=0;k<3;k++){const a2=-Math.PI/2+k*2.094;c.beginPath();c.moveTo(cx,sy);c.arc(cx,sy,bw*.2,a2-.5,a2+.5);c.closePath();c.fill()}
          ell(c,cx,sy,bw*.06,bw*.06,'#f0d020');ell(c,cx,sy,bw*.03,bw*.03,'#101010')}
        for(let k=0;k<5;k++){const a2=(frame/12+k*1.3)%3,ox=bx-4+((k*37)%(bw+8)),oy=ty-4-a2*7;if(a2<2.6){ell(c,ox,oy,2+k%2,2,'#a0e040');R(c,ox,oy-1,1,1,'#e0ff80')}}   // bubbles
        for(let k=0;k<3;k++){const dx=bx+3+k*(bw-6)/2,dl=3+((st+k*9)%10);R(c,dx,by-1,2,dl,'#8ad030');R(c,dx,by-1+dl,2,1,'#c8ff60')}             // ooze spilling over the rim
        if(melt>.6){const gl=c.createRadialGradient(cx,ty-bh*.4,2,cx,ty-bh*.4,bw*1.4);gl.addColorStop(0,'rgba(140,255,60,'+(.16+.08*Math.sin(frame/5))+')');gl.addColorStop(1,'rgba(140,255,60,0)');c.fillStyle=gl;c.fillRect(cx-bw*2,ty-bh-bw*2,bw*4,bh+bw*3)}}
      c.restore();
      if(st>=T2){ // roots
        const nR=Math.max(5,Math.round(bw/5)),rs=st-T2;
        for(let k=0;k<nR;k++){const rx=cx-bw/2+2+k*(bw-4)/(nR-1),hh=Math.min(bh+10,rs*1.2+k*4),sw=Math.sin(frame/9+k)*2;
          c.strokeStyle=k%2?'#3a6a2a':'#2a4e1e';c.lineWidth=k%3?2:3;c.beginPath();c.moveTo(rx,base+2);c.quadraticCurveTo(rx+sw*3+(k%2?-6:6),base-hh/2+sinkY/2,cx+(rx-cx)*.5,base-hh+sinkY);c.stroke()}
        if(frame%5===0&&pull<.95)spark(cx+rnd(bw)-bw/2,base,'#9ad070',2)}
      return}
    if(e.dead){e.fadeT--;c.globalAlpha=Math.max(0,e.fadeT/20)}
    if(e.hit>0&&e.hit--%4<2)c.globalAlpha=.25;
    let ly=0,ls=1;if(e.lunge>0){e.lunge--;ly=Math.round(Math.sin(e.lunge/16*Math.PI)*10);}
    c.drawImage(cvs,cx-Math.floor(cvs.width/2),y+ly);c.globalAlpha=1;
    if(e.sl>0){c.fillStyle='rgba(40,40,120,.25)';c.fillRect(cx-sz/2,y,sz,cvs.height)}
    if(!e.dead&&(e.stag||(e.hp<=0&&typeof quizPend==='function'&&quizPend(e)))){
      // staggered, waiting for the ngen's question: pulse red/orange
      const ph=Math.floor(frame/7)%2,[tcv,tg]=mk(cvs.width,cvs.height);
      tg.drawImage(cvs,0,0);tg.globalCompositeOperation='source-atop';
      tg.fillStyle=ph?'rgba(255,150,40,.55)':'rgba(255,55,25,.55)';tg.fillRect(0,0,cvs.width,cvs.height);
      c.drawImage(tcv,cx-Math.floor(cvs.width/2),y+ly);
    }
    if(e.dead)return;
    if(e.seals&&e.seals.length){for(let k=0;k<e.seals.length;k++){const hw=Math.max(28,Math.min(60,sz*.7))/2+5,sd=cx+hw+e.seals.length*13>LW?-1:1,px=Math.round(sd>0?cx+hw+k*13:cx-hw-11-k*13),py=Math.max(13,y-7)-9+Math.sin(frame/14+k)*1.5;   /* papers beside the bar, clear of the name */
        R(c,px,py,11,13,'#f8f4e0');R(c,px,py,11,1,'#d8d0b0');for(let q=0;q<4;q++)R(c,px+2,py+3+q*2,7-(q%2)*2,1,'#8a8070');R(c,px+7,py+9,3,3,'#c02020')}}
    if(false){const cyS=y+cvs.height/2;
      for(let k=0;k<e.seals.length;k++){
        c.save();c.strokeStyle=['rgba(255,240,170,.85)','rgba(190,230,255,.65)','rgba(255,200,230,.5)'][k%3];c.lineWidth=1.5;
        c.setLineDash([6,8]);c.lineDashOffset=(frame*(k%2?1.4:-1.1))%14;
        c.beginPath();c.ellipse(cx,cyS,sz*.60+k*6,sz*.33+k*4,0,0,6.283);c.stroke();c.restore()}
      for(let k=0;k<6;k++){const a2=frame/16+k*1.047;R(c,Math.round(cx+Math.cos(a2)*(sz*.60)),Math.round(cyS+Math.sin(a2)*(sz*.33)),2,2,k%2?'#fff6c0':'#ffe060')}}
    if(e.sl>0)OV.push(()=>txt('z'+(frame%40<20?'Z':''),cx+sz/2-3,y+6,'#e0f0ff',16));
    {const bw=Math.max(28,Math.min(60,sz*.7)),bx=Math.round(cx-bw/2),by=Math.max(13,y-7);
      R(c,bx-1,by-1,bw+2,4,'#181018');R(c,bx,by,bw,2,'#4a1a1f');R(c,bx,by,Math.max(0,Math.round(bw*e.hp/e.max)),2,'#f07028');R(c,bx,by,Math.max(0,Math.round(bw*e.hp/e.max)),1,'#ffb070');
      OV.push(()=>txt(e.label,cx,by-4,'#ffffff',9,'center'))}
    if(B.atb)atbBar(c,e,cx,y,sz);
    const tg=B.cursor==='all'||B.cursor===B.en.indexOf(e)||(B.mark&&B.mark.includes(e));
    if(tg&&frame%20<15){const ay=y-8+Math.round(Math.sin(frame/5)*2);for(let k=0;k<5;k++){R(c,cx-5+k,ay+k,11-k*2,1,'#ffe040');R(c,cx-6+k,ay+k,1,1,'#181018');R(c,cx+5-k,ay+k,1,1,'#181018')}R(c,cx-6,ay-1,13,1,'#181018')}
  });
  drawDuo(c);if(B.o.tower)towerBattleFX(c);
  if(!B.o.tower&&!paintedBG(B.area)){if(!FG[B.area])FG[B.area]=buildFG(B.area);c.drawImage(FG[B.area],0,0)}
  c.restore();
  for(const p of B.parts){p.t--;p.x+=p.vx;p.y+=p.vy;p.vy+=.06;R(c,p.x,p.y,p.t>15?2:1,p.t>15?2:1,p.col)}B.parts=B.parts.filter(p=>p.t>0);
  if(B.pet&&summonArt(B.pet.t))drawSummon(c,B.pet);
  else if(B.pet){const pt=B.pet;pt.tt++;if(pt.x>150)pt.x-=3;const sp=enemyCanvas(pt.t,48,Math.floor(frame/8)%2),bob=Math.round(Math.abs(Math.sin(frame/7))*(pt.t==='pudu'?4:2));
    ell(c,pt.x+sp.width/2,pt.y+sp.height,sp.width/2.4,3,'rgba(0,0,0,.3)');c.drawImage(sp,pt.x,pt.y-bob-(pt.t==='namku'?30+Math.round(Math.sin(frame/13)*6):0));
    if(pt.tt>260){pt.x+=4;if(pt.x>LW+40)B.pet=null}}
  // party panel (right column)
  // the party stands in a column on the right, facing the enemies (drawn after the pet so it is in front)
  S.party.slice().sort((a,b2)=>ppos(a).y-ppos(b2).y).forEach((id,i)=>{const m=S.pm[id],p=ppos(id),cur=B.pcur===id,inq=B.queue&&B.queue.includes(id);
    let x=p.x,y=p.y;if(cur){x-=10+Math.round(Math.abs(Math.sin(frame/9))*2)}
    if(B.intro>0)x+=Math.round(B.intro*1.5);
    let fr=cur?[0,1,0,3][Math.floor(frame/10)%4]:0;if(m.lunge>0){m.lunge--;fr=2;x-=Math.min(6,m.lunge)}
    const pose=partyPose(id,m,cur),sp=pose||ctCharSpriteMid(MEMBERS[id].look,'left',fr);
    ell(c,x,y+1,12,3.2,'rgba(16,26,12,.38)');ell(c,x,y+1,8,2.2,'rgba(0,0,14,.3)');
    if(m.hp<=0&&pose){c.globalAlpha=.85;c.drawImage(sp,x-Math.floor(sp.width/2),y-sp.height+3);c.globalAlpha=1}
    else if(m.hp<=0){c.save();c.translate(x+2,y-4);c.rotate(Math.PI/2);c.globalAlpha=.8;c.drawImage(sp,-sp.width/2,-sp.height/2+6);c.restore();c.globalAlpha=1}
    else{if(m.hitT>0){m.hitT--;if(m.hitT%4<2)c.globalAlpha=.3;x+=m.hitT%2?2:-2}c.drawImage(sp,x-Math.floor(sp.width/2),y-sp.height+3);c.globalAlpha=1}
    if(cur&&frame%20<15){const ay=y-sp.height-8+Math.round(Math.sin(frame/5)*2);for(let k=0;k<5;k++){R(c,x-5+k,ay+k,11-k*2,1,'#ffe040');R(c,x-6+k,ay+k,1,1,'#181018');R(c,x+5-k,ay+k,1,1,'#181018')}R(c,x-6,ay-1,13,1,'#181018')}
    if(B.guard===id)OV.push(()=>txt('⛨',x-16,y-10,'#a0e0ff',10));
    if(B.spice&&B.spice[id])OV.push(()=>txt('✶',x-14,y-18,'#ff8040',9));
    void inq});
  dayTint(c,178);
  // status strip across the bottom: enemies on the left, the party on the right
  {const sy=178,sh=44,panel=(x,w)=>{R(c,x-1,sy-1,w+2,sh+2,'#000');R(c,x,sy,w,sh,'#e8e8f8');R(c,x+1,sy+1,w-2,sh-2,'#7880d0');R(c,x+2,sy+2,w-4,sh-4,'#18186a');
      const g=c.createLinearGradient(0,sy,0,sy+sh);g.addColorStop(0,'rgba(120,130,255,.25)');g.addColorStop(1,'rgba(0,0,40,.25)');c.fillStyle=g;c.fillRect(x+2,sy+2,w-4,sh-4)};
    panel(3,118);panel(126,127);
    const live=B.en.filter(e=>!e.dead||e.fadeT>0).slice(0,4);
    live.forEach((e,i)=>{const y=sy+9+i*8,lab=e.label.length>13?e.label.slice(0,12)+'.':e.label;OV.push(()=>txt(lab,7,y,'#ffffff',7));
      R(c,84,y-4,34,3,'#181018');R(c,85,y-3,32,1,'#4a1a1f');R(c,85,y-3,Math.max(0,Math.round(32*e.hp/e.max)),1,'#f07028')});
    const spy=sy+sh-7;for(let k=0;k<SPMAX;k++)R(c,8+k*8,spy,6,3,k<(S.sp||0)?'#f8d848':'#3a3448');
    OV.push(()=>txt('newen',8+SPMAX*8+3,spy+3,'#f8d848',6));
    if(B.buff>0)OV.push(()=>txt('↑'+B.buff,117,spy+3,'#ffe27a',7,'right'));
    if(B.charge)OV.push(()=>txt('...',104,spy+3,'#a0e0ff',7,'right'));
    const rh=Math.min(9,Math.floor((sh-6)/Math.max(1,S.party.length))),fs=rh>=9?8:7;
    S.party.forEach((id,i)=>{const m=S.pm[id],mx=maxHP(id),y=sy+8+i*rh,cur=B.pcur===id,inq=B.queue&&B.queue.includes(id),col=m.hp<=0?'#a07070':cur?'#ffe27a':inq?'#ffffff':'#a8a8c8';
      if(cur&&frame%30<22)R(c,128,y-6,123,rh,'#3a44a8');
      OV.push(()=>{txt((cur?'>':' ')+MEMBERS[id].name,129,y,col,fs);txt(Math.max(0,m.hp)+'/',204,y,col,fs,'right');txt(String(mx),222,y,col,fs,'right')});
      R(c,226,y-4,22,3,'#181018');R(c,227,y-3,20,1,'#4a1a1f');R(c,227,y-3,Math.max(0,Math.round(20*m.hp/mx)),1,m.hp/mx>.3?'#60d060':'#f07028');if(B.atb)atbGauge(c,id,y)})}
  {const sk=Math.max(0,...B.en.map(e=>e.sink||0));
   if(sk>170&&!B.en.some(e=>e.e9)){const f=Math.min(1,(sk-170)/70),sinkers=B.en.filter(e=>e.sink),cx0=Math.round(sinkers.reduce((a,e)=>a+(e.px||84),0)/Math.max(1,sinkers.length));
     // colours come from the ground the battle is drawn on, so the mound belongs to whatever map this is
     if(!B.kc){try{const d=c.getImageData(cx0,base+6,1,1).data;B.kc=[d[0],d[1],d[2]]}catch(e){B.kc=[90,150,70]}}
     const [r0,g0,b0]=B.kc,sh=(k,a)=>'rgba('+Math.round(r0*k)+','+Math.round(g0*k)+','+Math.round(b0*k)+','+(a===undefined?1:a)+')';
     const gm=[r0*.45+92*.55,g0*.45+160*.55,b0*.45+64*.55],gr=(k)=>'rgb('+Math.round(Math.min(255,gm[0]*k))+','+Math.round(Math.min(255,gm[1]*k))+','+Math.round(Math.min(255,gm[2]*k))+')';  // grass tinted by the ground it grows on
     const W=Math.round(54+30*f),H=Math.round(15*f)+2,hs=(x,y)=>h2(x*7+cx0,y*13+base,1);
     // soft dark ring of turned earth, fading out
     ell(c,cx0,base+3,W*1.08,7,sh(.6,.35*f));ell(c,cx0,base+2,W,5,sh(.75,.3*f));
     // the mound: several overlapping humps in close shades, so it reads as a swell of the same ground
     const humps=[[0,0,1,1],[-.42,.25,.55,.7],[.4,.3,.5,.6],[-.1,-.1,.7,.8],[.2,-.05,.45,.55]];
     for(const [ox,oy,rw,rh] of humps)ell(c,cx0+ox*W,base-H*.5+oy*H*.5,W*rw,H*rh+3,gr(.86));
     for(const [ox,oy,rw,rh] of humps)ell(c,cx0+ox*W,base-H*.62+oy*H*.5,W*rw*.9,H*rh*.8+2,gr(.95));
     for(const [ox,oy,rw,rh] of humps.slice(0,4))ell(c,cx0+ox*W-W*.08,base-H*.78+oy*H*.5,W*rw*.6,H*rh*.45+1,gr(1.03));
     // wide dithered band on both sides of the edge: mound speckles outside, ground speckles inside, finest at the rim
     for(let k=0;k<Math.round(220*f);k++){const a=k*.618*6.283,rr=.82+hs(k,1)*.36,px=Math.round(cx0+Math.cos(a)*W*rr),py=Math.round(base-H*.5+Math.sin(a)*(H*.5+3)*rr);
       const inside=rr<1;R(c,px,py,1,1,inside?(k%3?sh(1):gr(.86)):(k%3?gr(.9):sh(1)))}
     for(let k=0;k<Math.round(60*f);k++)R(c,Math.round(cx0+(hs(k,10)-.5)*W*1.6),Math.round(base-H*.2-hs(k,11)*H*.7),1,1,k%2?gr(1.08):gr(.8));   // grain on the slope
     // a few small trees on the mound, standing at the back and sides so they do not hide the party
     if(f>.5){const tf=Math.min(1,(f-.5)*2);for(let k=0;k<3;k++){const tr=treeCanvas(k%3,M.trees||'koyam'),tx=Math.round(cx0+[-.62,.55,-.1][k]*W),ty=Math.round(base-H*[.55,.5,.8][k]),sc=[.8,.72,.66][k],th=Math.round(tr.height*tf),dw=Math.round(tr.width*sc),dh=Math.round(th*sc);
       if(th>2){ell(c,tx+1,ty+1,dw/3,2,sh(.7,.35));c.drawImage(tr,0,tr.height-th,tr.width,th,tx-(dw>>1),ty-dh,dw,dh)}}}
     // grass blades along the ridge and the foot
     for(let k=0;k<Math.round(30*f);k++){const t=hs(k,3),gx=Math.round(cx0-W*.95+t*W*1.9),ridge=base-H*.5-Math.sqrt(Math.max(0,1-Math.pow((gx-cx0)/W,2)))*(H*.5+3),gy=Math.round(hs(k,4)<.5?ridge:base-1-hs(k,5)*H*.4);
       R(c,gx,gy-3-(k%2),1,3+(k%2),k%3?gr(1.12):gr(.74));if(k%4===0)R(c,gx+1,gy-2,1,2,gr(1.12))}
     // bigger flowers: a stem with two leaves, a five-petal head and a bright centre
     for(let k=0;k<Math.round(11*f);k++){const t=hs(k,6),fx2=Math.round(cx0-W*.85+t*W*1.7),fy=Math.round(base-H*.35-Math.sqrt(Math.max(0,1-Math.pow((fx2-cx0)/(W*.95),2)))*H*.5*hs(k,7)),col=['#ff6a90','#ffd040','#f8f8f0','#c080ff','#ff9a50','#ffe890','#ff4a60'][k%7],ctr=k%3?'#fff2a0':'#8a4020';
       R(c,fx2,fy-5,1,6,gr(.7));R(c,fx2-2,fy-2,2,1,gr(1.1));R(c,fx2+1,fy-3,2,1,gr(1.1));
       R(c,fx2-1,fy-8,3,3,col);R(c,fx2,fy-9,1,1,col);R(c,fx2,fy-5,1,1,col);R(c,fx2-2,fy-7,1,1,col);R(c,fx2+2,fy-7,1,1,col);R(c,fx2,fy-7,1,1,ctr)}
     for(let k=0;k<3;k++){const sx=Math.round(cx0+(hs(k,8)-.5)*W*1.4),sy=Math.round(base-hs(k,9)*H*.3);R(c,sx,sy,3,2,sh(.8));R(c,sx,sy,2,1,sh(1.1))}}}
  if(B.ofx)drawObjFx(c,B.ofx);   // object effects go over the party and the enemies
  B.pops=B.pops.filter(p=>p.t>0);for(const p of B.pops){p.t--;const pp=p;OV.push(()=>txt(pp.txt,pp.x,pp.y-(50-pp.t)*.45,pp.col,20,'center'))}
  if(B.flash>0){c.fillStyle='rgba(255,255,255,'+(B.flash/16)+')';c.fillRect(0,0,LW,LH);B.flash--}
  if(B.red>0){c.fillStyle='rgba(255,0,0,'+(B.red/30)+')';c.fillRect(0,0,LW,LH);B.red--}
}
/* fixed 60 Hz timestep: game speed is the same at any frame rate.
   A slow phone catches up (up to 4 updates per paint, so it gets choppy,
   not slow); a 120 Hz screen paints twice per update instead of running
   the game at double speed. */
let _lt=0,_acc=0;
function loop(ts){requestAnimationFrame(loop);try{loopBody(ts)}catch(e){console.error(e)}}
function loopBody(ts){
  const now=ts||performance.now();
  if(!_lt)_lt=now;
  _acc+=Math.min(100,now-_lt);_lt=now;
  let steps=0;
  while(_acc>=1000/60&&steps<4){_acc-=1000/60;steps++;
    frame++;
    if(mode==='map'&&M)updateMap();
    else if(mode==='battle'&&B&&B.atb)atbTick();
    else if(mode==='game'&&GM&&!active)GM.tick();
  }
  if(!steps)return;
  OV=[];
  setHD(((mode==='map'&&M)||(mode==='battle'&&B)||(mode==='game'&&GM))&&HD_ON()?2:1);
  if(mode==='map'&&M)renderMap();
  else if(mode==='battle'&&B)renderBattle();
  else if(mode==='cut')renderCut();
  else if(mode==='game'&&GM)GM.draw(lx);
  else if(mode==='title')paintLand(lx,frame,false);
  if(fade>0&&mode==='map'){lx.fillStyle='rgba(0,0,0,'+(fade/16)+')';lx.fillRect(0,0,LW,LH);fade=Math.max(0,fade-steps)}
  present();
  for(const f of OV)f();
}
/* ---------- atmosphere pass (overworld): light shafts, weather by region, and a gentle colour grade ---------- */
function atmos(c){
  const indoor=M.interior||M.dungeon||/^cave/.test(M.bg)||M.under,urban=false;
  const gloom=M.floor==='a'&&!S.flags.free2;
  const ox=CAM.x,oy=CAM.y,W=LW,H=VH;
  c.save();
  // 0a. cloud shadows drifting over the land (dithered, so they stay pixel art), and glints on open water
  if(!indoor&&!gloom&&OUTBG[M.bg]){
    if(!CLOUDSH){const [cv,g]=mk(320,240),id=g.createImageData(320,240),d=id.data,BL=[[60,50,46,22],[90,70,30,16],[210,150,56,26],[250,170,34,18],[170,40,28,12],[30,190,40,18],[290,90,24,11]];
      for(let y=0;y<240;y++)for(let x=0;x<320;x++){let n=0;for(const [bx,by,rx,ry] of BL){for(const ox2 of [-320,0,320])for(const oy2 of [-240,0,240]){const u=(x-bx-ox2)/rx,v=(y-by-oy2)/ry,q=1-(u*u+v*v);if(q>n)n=q}}
        n+=(Math.sin(x/7+y/5)+Math.sin(x/11-y/9))*.06;const th=BAYER16[(y&3)*4+(x&3)];
        if(n>.08+th*.3){const o=(y*320+x)*4;d[o]=8;d[o+1]=18;d[o+2]=36;d[o+3]=n>.45?54:38}}
      g.putImageData(id,0,0);CLOUDSH=cv}
    const sx=-(((ox*.9+frame*.12)%320)+320)%320,sy=-(((oy*.9+frame*.05)%240)+240)%240;
    for(const dx of [0,320])for(const dy of [0,240])c.drawImage(CLOUDSH,Math.round(sx+dx),Math.round(sy+dy));
    if(GT){const t0=Math.floor(ox/T),t1=Math.ceil((ox+W)/T),u0=Math.floor(oy/T),u1=Math.ceil((oy+H)/T);
      for(let ty=u0;ty<=u1;ty++)for(let tx=t0;tx<=t1;tx++){if(!GT[ty]||GT[ty][tx]!=='~')continue;
        for(let k=0;k<2;k++){const h=((tx*73+ty*151+k*37)%97)/97,ph=(frame*.6+h*200)%160;if(ph>16)continue;
          const gx=tx*T+((h*13+k*5)|0)%14+1-ox,gy=ty*T+((h*7+k*9)|0)%14+1-oy+VY,a=ph<8?ph/8:(16-ph)/8;
          c.fillStyle='rgba(255,255,255,'+(a*.85).toFixed(2)+')';c.fillRect(gx|0,gy|0,ph%4<2?2:3,1);if(a>.6)c.fillRect((gx|0)+1,(gy|0)-1,1,1)}}}}
  // 1. sun shafts through open sky (they drift slowly; none indoors or in the fog)
  if(!indoor&&!gloom&&!urban&&M.bg!=='fjord'&&dayPhase().dark<.08){
    c.globalCompositeOperation='lighter';
    for(let k=0;k<4;k++){const bx=((k*97-ox*.3+frame*.05)%(W+140)+W+140)%(W+140)-70,w=18+(k%3)*10,al=.035+.02*Math.sin(frame/70+k*2);
      const g=dLin(0,VY,0,VY+H);g.addColorStop(0,'rgba(255,240,190,'+(Math.round(al*1.6*40)/40)+')');g.addColorStop(1,'rgba(255,240,190,0)');
      c.save();c.beginPath();c.moveTo(Math.round(bx),VY);c.lineTo(Math.round(bx+w),VY);c.lineTo(Math.round(bx+w-60),VY+H);c.lineTo(Math.round(bx-60-w*.4),VY+H);c.closePath();c.clip();g.fill(c,0,VY,W,H);c.restore()}
    c.globalCompositeOperation='source-over'}
  // 2. weather and drifting life
  const P=(n,fn)=>{for(let k=0;k<n;k++)fn(k,((k*9301+49297)%233280)/233280)};
  const wrapX=x=>((x%W)+W)%W,wrapY=y=>((y%H)+H)%H;
  if(indoor){ // dust motes turning in the still air
    P(M.interior?10:14,(k,r)=>{const x=wrapX(r*W*3+Math.sin(frame/80+k)*10-ox*.5),y=VY+wrapY(k*37+Math.sin(frame/60+k*2)*8-frame*.06*(1+r)-oy*.5);
      c.fillStyle='rgba(255,240,210,'+(.18+.18*Math.sin(frame/25+k))+')';c.fillRect(Math.round(x),Math.round(y),1,1)})}
  else if(urban){ // smog high up, scraps of paper skittering on the wind
    const g=dLin(0,VY,0,VY+H*.6);g.addColorStop(0,'rgba(150,130,120,.22)');g.addColorStop(1,'rgba(150,130,120,0)');g.fill(c,0,VY,W,H*.6);
    P(5,(k,r)=>{const x=wrapX(r*W*4+frame*(.5+r)-ox),y=VY+wrapY(k*53+Math.sin(frame/12+k)*6-oy*.8);c.fillStyle=k%2?'#e8e4da':'#c8c2b4';c.fillRect(Math.round(x),Math.round(y),2,1);if((frame+k*7)%20<10)c.fillRect(Math.round(x)+1,Math.round(y)-1,1,1)})}
  else if(gloom){ // ash of the forgetting, drifting up
    P(22,(k,r)=>{const x=wrapX(r*W*5+Math.sin(frame/40+k)*12-ox),y=VY+wrapY(H-((frame*.25*(1+r))+k*29)-oy);c.fillStyle='rgba(200,204,214,'+(.25+.2*r)+')';c.fillRect(Math.round(x),Math.round(y),1,1)})}
  else if(M.bg==='mount'){ // light snow in the high country
    P(34,(k,r)=>{const x=wrapX(r*W*7+Math.sin(frame/50+k)*14-ox),y=VY+wrapY(frame*(.35+r*.4)+k*31-oy);c.fillStyle='rgba(90,110,150,.45)';c.fillRect(Math.round(x)+1,Math.round(y)+1,1,1);c.fillStyle=r>.6?'#ffffff':'rgba(240,246,255,.85)';c.fillRect(Math.round(x),Math.round(y),r>.8?2:1,r>.8?2:1)})}
  else if(M.bg==='rainforest'||M.bg==='fjord'){ // drizzle and the odd falling leaf
    c.fillStyle='rgba(200,220,240,.28)';P(30,(k,r)=>{const x=wrapX(r*W*9-frame*.6-ox),y=VY+wrapY(frame*3+k*47-oy);c.fillRect(Math.round(x),Math.round(y),1,3)});
    P(4,(k,r)=>{const t=frame*.4+k*60,x=wrapX(r*W*3+Math.sin(t/20)*14-ox),y=VY+wrapY(t-oy);c.fillStyle=k%2?'#c88a30':'#6aa040';c.fillRect(Math.round(x),Math.round(y),2,1)})}
  else if(M.bg==='pampa'){ // wind-blown dust and grass seed
    P(26,(k,r)=>{const x=wrapX(frame*(1+r*1.4)+r*W*6-ox),y=VY+wrapY(k*23+Math.sin(frame/9+k)*3-oy*.9);c.fillStyle=k%3?'rgba(240,220,150,.5)':'rgba(255,250,224,.65)';c.fillRect(Math.round(x),Math.round(y),2,1)})}
  else{ // fields and coast: pollen, and a couple of butterflies
    P(16,(k,r)=>{const x=wrapX(r*W*5+Math.sin(frame/45+k)*16+frame*.12-ox),y=VY+wrapY(k*41+Math.sin(frame/33+k*2)*10-oy);if((frame+k*13)%60<46){c.fillStyle=M.bg==='coast'?'rgba(240,250,255,.7)':'rgba(255,248,180,.75)';c.fillRect(Math.round(x),Math.round(y),1,1)}});
    if(M.bg==='field')P(2,(k,r)=>{const t=frame*.5+k*200,x=wrapX(r*W*2+t*.6+Math.sin(t/13)*20-ox),y=VY+wrapY(40+k*70+Math.sin(t/7)*8-oy),f=Math.floor(frame/4+k)%2;c.fillStyle=k?'#f0d040':'#f4f4ff';
      c.fillRect(Math.round(x)-1-f,Math.round(y),1+f,1);c.fillRect(Math.round(x)+1,Math.round(y),1+f,1);c.fillStyle='#302010';c.fillRect(Math.round(x),Math.round(y),1,1)})}
  // 3. colour grade: a soft-light pass that deepens shadows and warms highlights, tuned per place
  c.globalCompositeOperation='soft-light';
  const tint=gloom?'rgba(96,104,128,.55)':indoor?'rgba(140,118,96,.35)':urban?'rgba(128,122,130,.4)':M.bg==='mount'?'rgba(112,124,150,.35)':M.bg==='pampa'?'rgba(156,128,96,.38)':'rgba(146,132,104,.32)';
  const g2=dLin(0,VY,0,VY+H);g2.addColorStop(0,tint);g2.addColorStop(1,'rgba(60,50,90,.35)');g2.fill(c,0,VY,W,H);
  c.restore();
}
/* at night the fires glow farther, and fireflies come out over the grass */
function nightLights(c){
  if(!M||!OUTBG[M.bg])return;const d=dayPhase();if(d.dark<.05)return;const k=d.dark/.34;
  c.save();c.globalCompositeOperation='lighter';
  for(const [gx,gy] of GLOWS){const fl=1+Math.sin(frame/5+gx)*.08,rg=c.createRadialGradient(gx,gy,2,gx,gy,70*fl);
    rg.addColorStop(0,'rgba(255,180,90,'+(.5*k).toFixed(3)+')');rg.addColorStop(.45,'rgba(255,130,50,'+(.18*k).toFixed(3)+')');rg.addColorStop(1,'rgba(255,110,40,0)');c.fillStyle=rg;c.fillRect(gx-80,gy-80,160,160)}
  if(M.floor!=='a'&&!M.pave)for(let i=0;i<14;i++){const r=((i*9301+49297)%233280)/233280,t=frame/90+i*1.7,
      x=((r*LW*5+Math.sin(t)*24-CAM.x*.6)%LW+LW)%LW,y=((i*47+Math.cos(t*1.3)*14-CAM.y*.6)%LH+LH)%LH,on=(Math.sin(frame/18+i*2.3)+1)/2;
    if(on<.35)continue;c.fillStyle='rgba(210,255,120,'+(on*.9*k).toFixed(3)+')';c.fillRect(Math.round(x),Math.round(y),1,1);
    c.fillStyle='rgba(180,255,90,'+(on*.25*k).toFixed(3)+')';c.fillRect(Math.round(x)-1,Math.round(y),3,1);c.fillRect(Math.round(x),Math.round(y)-1,1,3)}
  c.restore()}
/* light animation on top of a painted backdrop, in the painting's own colours */
function animPainted(c,a){const G2=PAINTBG[a].geo||{},ox=Math.round((LW-400)/2),F=frame;
  const motes=(n,col,y0,y1,vx,vy,blink)=>{for(let k=0;k<n;k++){const x=(((k*73+F*vx*(1+(k%3)*.3))%(LW+20))+LW+20)%(LW+20)-10,y=y0+((((k*37+F*vy*(1+(k%4)*.2))%(y1-y0))+(y1-y0))%(y1-y0));if(!blink||(F+k*13)%blink<blink*.7)R(c,Math.round(x),Math.round(y),1,1,col)}};
  if(a==='coast'){const sx=G2.sun[0]+ox;
    for(let k=0;k<22;k++){const y=G2.hz+3+((k*7)%(G2.sh-G2.hz-8)),sp=6+(y-G2.hz)*1.4,x=Math.round(sx+Math.sin(k*2.3+F/40)*sp);if((F+k*11)%34<14){R(c,x,y,2+(k%3),1,k%2?'#fff4d8':'#e6f6ff')}}
    for(let k=0;k<30;k++){const x=((k*53+Math.floor(F*.35))%LW),y=G2.hz+6+((k*29)%(G2.sh-G2.hz-10));if((F+k*9)%60<10)R(c,x,y,3,1,'#a8daf0')}
    for(let x=0;x<LW;x+=2){const y=G2.sh-1+Math.round(Math.sin((x-ox)/9+F/24)*1.4);R(c,x,y,2,1,(x>>1)%3?'#eef9ff':'#c8e4f0')}
    for(let i=0;i<2;i++){const bx=Math.round((F*.25+i*170)%(LW+30)-15),by=Math.round(30+i*14+Math.sin(F/20+i)*3),f=Math.sin(F/6+i)>0?1:0;R(c,bx-1,by,3,1,'#f4f4f8');R(c,bx-4,by-f,3,1,'#f4f4f8');R(c,bx+2,by-f,3,1,'#f4f4f8')}}
  else if(a==='pinal'){motes(14,'#fff0b0',40,190,.08,-.05,50);motes(8,'#8a6a3a',0,200,.25,.5,0)}
  else if(a==='burnt'){motes(34,'#c8c4c8',30,224,.12,-.3,0);motes(16,'#ff8030',60,224,.1,-.45,30);motes(6,'#ffd070',80,224,.08,-.6,20);
    for(let k=0;k<5;k++){const x=((k*71+Math.floor(F*.15))%(LW+60))-30;for(let d=0;d<4;d++)R(c,Math.round(x+d*7+Math.sin(F/30+k+d)*3),60+k*9-d*3,6,1,'rgba(90,80,76,.35)')}}
  else if(a==='salmon'){const s0=(G2.sea||[90,156]);for(let k=0;k<28;k++){const x=((k*53+Math.floor(F*.3))%LW),y=s0[0]+4+((k*29)%(s0[1]-s0[0]-8));if((F+k*9)%70<9)R(c,x,y,3,1,'#6a9a8a')}
    for(let k=0;k<3;k++){const bx=Math.round((F*.22+k*120)%(LW+30)-15),by=Math.round(26+k*12+Math.sin(F/20+k)*3),f=Math.sin(F/6+k)>0?1:0;R(c,bx-1,by,3,1,'#e8e8ec');R(c,bx-4,by-f,3,1,'#e8e8ec');R(c,bx+2,by-f,3,1,'#e8e8ec')}
    if(F%120<60)R(c,ox+316,80,1,1,'#ff4030')}
  else if(a==='yard'){motes(20,'#e8c890',100,224,.35,-.04,0);motes(10,'#d8b070',120,224,.6,-.02,0)}
  else if(a==='field'){motes(18,'#fff4b0',90,200,.15,-.08,60);
    for(let i=0;i<2;i++){const bx=Math.round((F*.3+i*190)%(LW+30)-15),by=Math.round(36+i*16+Math.sin(F/22+i)*3),f=Math.sin(F/6+i)>0?1:0;R(c,bx-1,by,3,1,'#24304a');R(c,bx-4,by-f,3,1,'#24304a');R(c,bx+2,by-f,3,1,'#24304a')}}
  else if(a==='forest'){motes(16,'#fff6b8',30,170,.06,-.05,50);motes(6,'#7aa848',0,200,.2,.45,0)}
  else if(a==='mount'){motes(40,'#ffffff',0,224,.25,.6,0);motes(14,'#d8e4f4',0,224,.15,.4,0)}
  else if(a==='crater'||a==='cave3'){motes(26,'#ffb040',0,200,.1,-.5,40);motes(10,'#ff7020',0,200,.15,-.35,30);
    if(a==='crater')for(let k=0;k<26;k++){const x=((k*61+Math.floor(F*.4))%LW),y=104+((k*5)%14);if((F+k*7)%40<14)R(c,x,y,3,1,'#ffe08a')}}
  else if(a==='rainforest'||a==='fjord'){for(let k=0;k<46;k++){const x=((k*29-Math.floor(F*.7))%LW+LW)%LW,y=Math.floor((k*47+F*3.2)%LH);R(c,x,y,1,3,a==='fjord'?'rgba(170,190,210,.55)':'rgba(200,220,236,.55)')}
    for(let k=0;k<3;k++){const x=((F*.18+k*140)%(LW+120))-60;for(let d=0;d<4;d++)R(c,Math.round(x+d*9),96+k*6+(d%2),40-d*8,1,'rgba(200,210,220,.18)')}}
  else if(a==='pampa'){motes(30,'#f4e2a0',100,210,1.3,.05,0);motes(10,'#fff8dc',100,210,1.8,.02,0)}
  else if(a==='lagoon'){const mx=(G2.moon?G2.moon[0]:280)+ox;for(let k=0;k<20;k++){const y=94+((k*3)%28),x=Math.round(mx+Math.sin(k*1.7+F/30)*(2+(y-92)/3));if((F+k*9)%30<12)R(c,x,y,2,1,'#e0e8ff')}
    for(let k=0;k<30;k++)if((F+k*17)%90<8)R(c,(k*97)%LW,(k*31)%70,1,1,'#ffffff');motes(10,'#d8ff9a',100,200,.08,-.04,40)}
  else if(a==='deep'){for(let k=0;k<20;k++){const x=(k*41+Math.round(Math.sin((F+k*20)/18)*3))%LW,y=LH-((F*1.1+k*43)%(LH+20));c.fillStyle='rgba(200,240,250,.5)';c.fillRect(x,Math.round(y),1+(k%2),1+(k%2))}
    motes(12,'#9ad8e0',0,120,.1,.05,60)}
  else if(/^cave/.test(a)){motes(14,a==='cave4'?'#9ae0d0':'#e8d0a0',20,200,.05,-.04,50);
    for(const tx of [70,330]){const x=tx+ox,fl=(F>>2)%3;R(c,x-1,56-fl,4,2,'#ffb04a');R(c,x,54-fl,2,2,'#ffe08a')}
    const dy=Math.floor(F*1.4)%110;R(c,140+ox,dy,1,3,'#9ad0f0');R(c,262+ox,(dy+55)%110,1,3,'#9ad0f0')}
  else if(a==='waria'){for(let k=0;k<26;k++){const x=((k*37+Math.floor(F*.5))%LW),y=Math.floor((k*53+F*2.6)%LH);R(c,x,y,1,2,'rgba(190,200,220,.4)')}
    const hx2=((F*2)%(LW+80))-40;R(c,Math.round(hx2),152,4,2,'#fff4c0');R(c,Math.round(hx2)+18,152,4,2,'#fff4c0');R(c,Math.round(LW-hx2*.8),158,4,2,'#ff4030')}
}
