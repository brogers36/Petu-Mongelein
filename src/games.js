/* ============================================================
   GAMES AND SIDE QUESTS (Dec 24, 2026; story bible: the Great Palin Tournament, the Traveling Musician and Community Radio,
   Forest Photography, the Lost Place Names).  Also awar kuden, the bean game, to play with the elders.
   A small game runs in mode 'game' (GM: tick, draw, a, quit); arrows move, A acts, B leaves.  On a phone: drag to move, tap to act,
   two fingers to leave (while running, a second finger acts).  Nothing here is a rite: palin is played as a visit between lofs, songs are given with permission, and one is not.
   Awar kuden, as played here: eight beans, one side dark.  All eight the same = 2, four and four = 1, and you throw again; anything else
   passes the turn.  (It is counted to twenty with sticks, kow; here to six.)
   Every line of Mapudungun is a draft for review (docs/review_all.xlsx, tab 25).
   ============================================================ */
let GM=null;
function playGame(g){for(const d in held)held[d]=0;GM=g;mode='game';active=null;g.t=0;banner.style.display='none';if(g.song!==undefined)playSong(g.song)}
function endGame(cb){const g=GM;GM=null;mode='map';for(const d in held)held[d]=0;if(g&&g.song!==undefined){AU.name=null;playSong(mapSong())}cb&&cb()}
function gameHelp(l,cb){say(l,cb)}
const gTxt=(s,x,y,col,z,al)=>OV.push(()=>txt(s,x,y,col||'#fff8e0',z||13,al||'center'));
function gBar(c,x,y,w,q,col){R(c,x-1,y-1,w+2,6,'#14161c');R(c,x,y,w,4,'#3a4450');R(c,x,y,Math.round(w*Math.max(0,Math.min(1,q))),4,col);R(c,x,y,Math.round(w*Math.max(0,Math.min(1,q))),1,'rgba(255,255,255,.5)')}

/* ---------- posts: something to use on a map, with its own picture ---------- */
const GPOST={};
function addPost(key,id,o){const m=MAPS[key];if(!m)return;const g=m.rows.map(r=>[...r]),RR=reachable(g,m.arrive[0],m.arrive[1]),used=new Set(m.ents.map(e=>e.x+','+e.y));
  const ok=RR.filter(([x,y])=>y>1&&y<m.h-3&&x>1&&x<m.w-2&&g[y][x]===m.floor&&!used.has(x+','+y)&&Math.abs(x-m.arrive[0])>1&&[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1]].every(([a,b])=>WALK.has(g[y+b][x+a])&&!used.has((x+a)+','+(y+b))));
  const at=ok[Math.floor(prng(key+id)()*ok.length)];if(!at)return;g[at[1]][at[0]]='V';m.rows=g.map(r=>r.join(''));(GPOST[key]=GPOST[key]||{})[at[0]+','+at[1]]=Object.assign({id},o)}
const GPIC={};
function hidePic(){if(GPIC.h)return GPIC.h;return GPIC.h=hiC(26,24,(c,w,h)=>{ell(c,26,45,24,4,'rgba(0,0,0,.28)');for(let i=0;i<9;i++){const x=6+i*5;c.strokeStyle='#1c120a';c.lineWidth=6;c.beginPath();c.moveTo(x,45);c.lineTo(26+(x-26)*.25,8);c.stroke();c.strokeStyle=i%2?'#8a6236':'#6e4a28';c.lineWidth=3;c.stroke()}
  for(let i=0;i<34;i++){const y=14+h2(i,1,271)*26,x=26+(h2(i,2,271)-.5)*(y*.95);ell(c,x,y,4.5,3,'#14240e');ell(c,x,y,3.4,2,['#3a6a2c','#568a3c','#74a850'][i%3])}R(c,20,26,12,8,'#14161c');R(c,22,28,8,3,'#3a4450')})}
function postPic(done){const k='p'+(done?1:0);if(GPIC[k])return GPIC[k];return GPIC[k]=hiC(26,28,(c,w,h)=>{ell(c,26,53,14,3,'rgba(0,0,0,.28)');for(const x of [14,34]){R(c,x,24,6,30,'#1c120a');R(c,x+1,25,3,28,done?'#8a5e34':'#8a929c')}
  R(c,2,4,48,26,'#14161c');R(c,4,6,44,22,done?'#a87444':'#e8ecec');R(c,4,6,44,2,done?'#d0a068':'#ffffff');if(done){for(let i=0;i<4;i++)R(c,8,11+i*4,36-(i%2)*8,2,'#4a2c14');R(c,4,26,44,2,'#6a4424')}else{R(c,4,6,44,6,'#2a7a6a');for(let i=0;i<3;i++)R(c,9,16+i*4,30-(i%2)*10,1,'#4a5662')}})}
{const old=buildLayers;buildLayers=function(){old.apply(this,arguments);const ps=M&&GPOST[CUR];if(!ps||!PROPS)return;
  for(const k in ps){const [x,y]=k.split(',').map(Number),p=ps[k];for(let i=PROPS.length-1;i>=0;i--)if(PROPS[i].board&&Math.abs(PROPS[i].dx-x*T)<24&&Math.abs(PROPS[i].dy-y*T)<40)PROPS.splice(i,1);
    PROPS.push({y:y+.9,cvs:p.pic(),dx:x*T+8-(p.pic().width>>1),dy:y*T+16-p.pic().height})}}}
{const old=interact;interact=function(){const [dx,dy]=DV[P.dir],ps=GPOST[CUR],p=ps&&ps[(P.x+dx)+','+(P.y+dy)];if(p&&!entAt(P.x+dx,P.y+dy)){sfx('ok');return p.go()}return old.apply(this,arguments)}}
/* a quest whose steps are kept here: ready() closes it at the giver, wait() says what is left */
function addQuest(id,q){q.t='game';Object.defineProperty(q,'wait',{get:q.left});QUESTS[id]=q;addToPlace(q.giver,{id:'q_'+id,look:q.look,fem:q.fem,talk:()=>questTalk(id),bub:['!']})}
const gFlag=k=>!!S.flags['g:'+k],gSet=k=>{S.flags['g:'+k]=1;persist()};
Object.assign(GEAR,{pali:{m:'pali',es:'la bola del gran palin: +5 de vida para todos',p:0,nobuy:1},trompe:{m:'trompe',es:'el trompe de la radio: las palabras de poder limpian más (+1)',p:0,nobuy:1}});
{const old=mStats;mStats=function(id){const s=old(id);if(S.gear.pali)s.max+=5;if(S.gear.trompe)s.atk+=1;return s}}

/* ============================================================ 1 · PALIN ============================================================ */
const PF={x0:20,x1:236,y0:66,y1:200};
function paliwePic(){if(GPIC.f)return GPIC.f;return GPIC.f=hiC(LW,LH,(c,w,h)=>{const G=['#4a7a34','#568a3c','#629846','#6ea650'];R(c,0,0,w,h,G[1]);
  for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){const v=fbmG(x/46,y/46),k=v+(BAYER16[((y>>1)&3)*4+((x>>1)&3)]-.5)*.24;R(c,x,y,2,2,G[Math.max(0,Math.min(3,Math.floor(k*4)))])}
  const X0=PF.x0*2,X1=PF.x1*2,Y0=PF.y0*2,Y1=PF.y1*2,D=['#8a7048','#9a7e52','#a88c5c','#b89c6a'];
  for(let y=Y0;y<Y1;y+=2)for(let x=X0;x<X1;x+=2){const q=Math.min(1,Math.min(x-X0,X1-x)/50+.55)*(1-Math.abs((y-(Y0+Y1)/2)/(Y1-Y0))*.8),v=fbmG(x/30+9,y/22),th=BAYER16[((y>>1)&3)*4+((x>>1)&3)];if(v*.7+q*.55>.62+th*.22)R(c,x,y,2,2,D[Math.max(0,Math.min(3,Math.floor((v*.8+th*.25)*4)))])}
  for(let x=X0-8;x<X1+8;x+=7)for(const y of [Y0-6,Y1+2]){R(c,x,y,6,4,'#2a3a1a');R(c,x+1,y,4,2,x%3?'#7a9a4a':'#5a7a34')}                             /* the long sides: a shallow furrow with branches */
  for(const x of [X0-3,X1-1]){R(c,x,Y0-6,4,Y1-Y0+12,'#e8dcc0');R(c,x+3,Y0-6,1,Y1-Y0+12,'#8a7a58')}
  for(const x of [X0-3,X1-1])for(const y of [Y0-26,Y1-6]){R(c,x-1,y,6,30,'#1c120a');R(c,x,y+1,3,28,'#8a5e34');for(let i=0;i<8;i++)ell(c,x+2+(h2(i,x,281)-.5)*18,y-2+(h2(i,y,281)-.5)*14,5,4,i%2?'#3a6a2c':'#5a8a3c')}
  ell(c,(X0+X1)/2,(Y0+Y1)/2,9,5,'#4a3a20');ell(c,(X0+X1)/2,(Y0+Y1)/2+1,7,3.4,'#2e2412')})}
function fbmG(x,y){const n=(a,b)=>{const i=Math.floor(a),j=Math.floor(b),u=a-i,v=b-j,s=q=>q*q*(3-2*q),A=h2(i,j,291),B1=h2(i+1,j,291),C=h2(i,j+1,291),D=h2(i+1,j+1,291);return (A+(B1-A)*s(u))*(1-s(v))+(C+(D-C)*s(u))*s(v)};return n(x,y)*.6+n(x*2.1+5,y*2.1)*.27+n(x*4.3,y*4.3+3)*.13}
const HOME=[[.30,.5],[.52,.22],[.52,.78],[.74,.5]];
function palinGame(o){const W=PF.x1-PF.x0,H=PF.y1-PF.y0,cx=PF.x0+W/2,cy=PF.y0+H/2,mine=rost().slice(0,4).map(id=>MEMBERS[id].look);while(mine.length<4)mine.push('palinA');
  const mk1=(look,i,s)=>({look,s,i,x:0,y:0,dir:s>0?'right':'left',mv:0,cd:0,sw:0}),me=mine.map((l,i)=>mk1(l,i,1)),op=[0,1,2,3].map(i=>mk1(o.looks[i%o.looks.length],i,-1));
  const g={song:'nag',o,sc:[0,0],ball:{x:cx,y:cy,vx:0,vy:0},ctl:0,ph:'wait',pt:90,msg:'Palin!',crowd:['lonko','kuku','childf','t_lamngen','child','t_peni','nanaN','vecino'],
   reset(){me.concat(op).forEach(p=>{const [a,b]=HOME[p.i];p.x=p.s>0?PF.x0+W*(a-.06):PF.x1-W*(a-.06);p.y=PF.y0+H*b;p.dir=p.s>0?'right':'left';p.cd=20;p.mv=0});me[3].x=cx-26;op[3].x=cx+26;g.ball={x:cx,y:cy,vx:0,vy:0};g.ctl=3},
   hit(p,dx,dy,v){const l=Math.hypot(dx,dy)||1;g.ball.vx=dx/l*v;g.ball.vy=dy/l*v;p.cd=p.s>0?16:o.cd;p.sw=12;tone('triangle',310,120,.07,.5);noiseBurst(.04,.35,1800)},
   a(){if(g.ph!=='play')return;const p=me[g.ctl],b=g.ball;p.sw=12;if(p.cd>0||Math.hypot(p.x-b.x,p.y-b.y)>16){sfx('move');return}
     const vy=held.up?-.75:held.down?.75:0;g.hit(p,held.left?-.6:1,vy,1.95)},
   tick(){g.t++;if(g.ph==='wait'){if(--g.pt<=0){if(g.over){const w=g.sc[0]>g.sc[1];return endGame(()=>o.done(w,g.sc))}g.ph='play';g.msg=''}return}
     const b=g.ball,D=p=>Math.hypot(p.x-b.x,p.y-b.y);let n=0;me.forEach((p,i)=>{if(D(p)<D(me[n]))n=i});if(n!==g.ctl&&D(me[g.ctl])>D(me[n])+12&&me[g.ctl].sw<=0)g.ctl=n;
     for(const team of [me,op]){const s=team===me?1:-1;const od=team.map((p,i)=>[D(p),i]).sort((a,b)=>a[0]-b[0]),ch=od[0][1],c2=s<0?od[1][1]:-1;
       team.forEach((p,i)=>{if(p.cd>0)p.cd--;if(p.sw>0)p.sw--;let tx,ty,v;
         if(team===me&&i===g.ctl){const dx=(held.right?1:0)-(held.left?1:0),dy=(held.down?1:0)-(held.up?1:0),l=Math.hypot(dx,dy)||1;p.x+=dx/l*1.12;p.y+=dy/l*1.12;p.mv=dx||dy?1:0;if(dx)p.dir=dx>0?'right':'left';
           if(p.mv&&D(p)<9&&p.cd<=0&&Math.hypot(b.vx,b.vy)<2){b.vx=dx/l*1.2;b.vy=dy/l*1.2;p.cd=9}}
         else{if(i===ch||i===c2){tx=i===ch?b.x-s*7:b.x-s*26;ty=b.y+b.vy*8;v=s>0?.82:o.sp}else{const hx=s>0?PF.x0+W*HOME[i][0]:PF.x1-W*HOME[i][0];tx=hx+(b.x-cx)*.55;ty=PF.y0+H*HOME[i][1]+(b.y-cy)*(i?.3:.85);v=s>0?.7:o.sp*.85}
           const dx=tx-p.x,dy=ty-p.y,l=Math.hypot(dx,dy);if(l>2){p.x+=dx/l*Math.min(v,l);p.y+=dy/l*Math.min(v,l);p.mv=1;if(Math.abs(dx)>1)p.dir=dx>0?'right':'left'}else p.mv=0;
           if(D(p)<11&&p.cd<=0&&!(team===me&&i===g.ctl)){const er=(Math.random()-.5)*(s>0?1.5:o.er);p.dir=s>0?'right':'left';g.hit(p,s,er,s>0?1.75:o.v*.78)}}
         p.x=Math.max(PF.x0+3,Math.min(PF.x1-3,p.x));p.y=Math.max(PF.y0+4,Math.min(PF.y1-2,p.y))})}
     const all=me.concat(op);for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){const p=all[i],q=all[j],dx=p.x-q.x,dy=p.y-q.y,l=Math.hypot(dx,dy);if(l<11&&l>.01){const k=(11-l)/2;p.x+=dx/l*k;p.y+=dy/l*k;q.x-=dx/l*k;q.y-=dy/l*k}}   /* they make room, nobody knocks anybody over */
     b.x+=b.vx;b.y+=b.vy;b.vx*=.97;b.vy*=.97;if(b.y<PF.y0+2||b.y>PF.y1-2){b.y=Math.max(PF.y0+2,Math.min(PF.y1-2,b.y));b.vy*=-.75}
     g.pl=(g.pl||0)+1;if(g.pl>5400&&g.sc[0]!==g.sc[1]&&!g.over)return g.fin();
     const w=b.x>PF.x1?0:b.x<PF.x0?1:-1;if(w>=0){g.sc[w]++;sfx(w?'bad':'lvl');g.ph='wait';g.pt=110;g.msg=w?o.team+' ñi raya':'Iñchiñ taiñ raya!';if(g.sc[w]>=o.to)g.fin();else g.reset();if(w===0)g.cheer=100}if(g.cheer>0)g.cheer--},
   peek:()=>({x:me[g.ctl].x,y:me[g.ctl].y,bx:g.ball.x,by:g.ball.y}),
   fin(){g.over=1;g.ph='wait';g.pt=130;g.msg=g.sc[0]>g.sc[1]?'Wewiyiñ!':'Wewngeiñ...';if(g.sc[0]>g.sc[1])sfx('lvl')},
   quit(){endGame(()=>o.done(null,g.sc))},
   draw(c){drawProp(c,paliwePic(),0,0);R(c,0,0,LW,14,'rgba(14,20,34,.72)');
     g.crowd.forEach((l,i)=>drawChar(c,l,Math.round(24+i*26),40-(g.cheer>0?Math.abs(Math.round(Math.sin(frame/5+i)*3)):0),'down',0));
     const b=g.ball,ls=me.concat(op).map(p=>({y:p.y,d:()=>{const sx=Math.round(p.x-8),sy=Math.round(p.y-14),d=p.dir==='left'?-1:1,sw=p.sw>0?Math.sin((12-p.sw)/12*Math.PI)*1.2:Math.sin(frame/40+p.i)*.25;
         if(p===me[g.ctl]&&!g.over){ell(c,p.x,p.y+1,9,3.6,'rgba(255,232,120,.55)')}
         drawChar(c,p.look,sx,sy,p.dir,p.mv?Math.floor(frame/6+p.i)%4:0);R(c,sx+5,sy+1,8,2,p.s>0?'#e04a38':'#3a78d8');                                  /* a band on the arm height tells the sides apart */
         drawWino(c,sx+8+d*2,sy+6,sx+8+d*Math.round(12+sw*3),sy+15-Math.round(Math.abs(sw)*3),d)}}));
     ls.push({y:b.y,d:()=>{const x=Math.round(b.x),y=Math.round(b.y);ell(c,x,y+2,3,1.3,'rgba(0,0,0,.35)');ell(c,x,y,2.8,2.6,'#1c120a');ell(c,x,y,2.1,1.9,'#8a5a30');R(c,x-1,y-1,1,1,'#e8c088')}});ls.sort((p,q)=>p.y-q.y).forEach(o=>o.d());
     if(!g.over){const p=me[g.ctl],y=Math.round(p.y-38+Math.sin(frame/8)*1.5);R(c,Math.round(p.x)-3,y,7,2,'#14161c');R(c,Math.round(p.x)-2,y,5,1,'#ffe060');R(c,Math.round(p.x)-1,y+1,3,2,'#ffe060');R(c,Math.round(p.x),y+3,1,1,'#ffe060')}
     gTxt('Iñchiñ '+numW(g.sc[0]).replace(/^0$/,'0'),10,10,'#ff9a80',12,'left');gTxt(numW(g.sc[1]).replace(/^0$/,'0')+' '+o.team,LW-10,10,'#90c0ff',12,'right');gTxt(numW(o.to)+' raya',LW/2,10,'#f0e8c8',11);
     if(g.msg&&g.ph==='wait'){R(c,LW/2-74,112,148,24,'rgba(14,20,34,.82)');gTxt(g.msg,LW/2,128,'#ffe890',18)}
     if(g.t<420&&g.ph==='play'&&glossOn())gTxt('Flechas: correr · A: golpear la pali',LW/2,LH-6,'#ffffff',11)}};
  g.reset();return g}
const PALIN={l_lleulleu:{n:'Lleulleu',sp:.72,v:2.1,er:2.2,cd:52},l_wapi:{n:'Wapiko',sp:.78,v:2.2,er:1.9,cd:46},l_rupukura:{n:'Rüpükura',sp:.84,v:2.3,er:1.7,cd:40},l_rawe:{n:'Rawe',sp:.86,v:2.45,er:1.5,cd:34},l_temukuykuy:{n:'Temukuyen',sp:.9,v:2.6,er:1.3,cd:30}};
const palinWon=()=>Object.keys(PALIN).filter(k=>k!=='l_temukuykuy'&&gFlag('palin:'+k)).length;
function palinPlay(k,after){const p=PALIN[k];gameHelp([L('','(Flechas para correr, A para golpear la pali. Lleven la pali hasta la raya del otro lado.)','(En el teléfono: arrastren un dedo para correr y toquen con otro para golpear. Gana quien junte dos rayas; en la final, tres. B, o dos dedos, para dejarlo.)')],()=>
  playGame(palinGame({team:p.n,looks:['palinB','t_peni','palinB','t_joven'],sp:p.sp,v:p.v,er:p.er,cd:p.cd,to:k==='l_temukuykuy'?3:2,done:w=>{
    if(w===null)return say([L('Palife','Wüle ka palikantuaiñ.','Otro día seguimos jugando.')]);
    if(!w)return say([L('Palife','Iñchiñ wewiyiñ! Welu küme palife ngeimün. Küpamün, mudai müley.','¡Ganamos nosotros! Pero ustedes juegan bien. Vengan, hay mudai.'),L('','(Pueden volver a jugar cuando quieran.)','(Pueden volver a jugar cuando quieran.)')]);
    after()}})))}
function palife(k){const f=S.flags,n=PALIN[k].n;
  if(qs('palin')!==1&&!gFlag('palin:'+k))return say([L('Palife','Palikantumekeiñ. Temukuyen mew fütra palin müleay, pingekey.','Estamos entrenando. Dicen que habrá un gran palin en Temukuyen.')]);
  const won=gFlag('palin:'+k);
  say([won?L('Palife','Kon! Ka palikantuaiñ?','¡Kon! ¿Jugamos otra vez?'):L('Palife',n+' lof ñi palife iñchiñ. Eymün iñchiñ taiñ kon ngeaimün.','Somos los palife de '+n+'. Ustedes van a ser nuestros kon.')],()=>choose({m:'Palikantuaiñ?',es:'¿Jugamos al palin?'},[{m:'May, palikantuaiñ!',g:gl('¡Sí, juguemos!'),v:1},{m:'Petu no.',g:gl('Todavía no'),v:0}],v=>{if(!v)return;
    palinPlay(k,()=>{if(won)return say([L('Palife','Ka wewiimün! Fütra mudai putuaiñ.','¡Ganaron otra vez! Vamos a tomar un gran mudai.')]);
      gSet('palin:'+k);S.items.mudai+=2;S.items.kofke+=1;sfx('lvl');say([L('Palife','Küme palin! Fewla kon ngeiñ: eymün küpalmün, iñchiñ iyael eluwayiñ.','¡Buen palin! Ahora somos kon: ustedes vinieron, nosotros les damos de comer.'),L('Palife','Ka tripantu iñchiñ amuaiñ eymün tamün lof mew.','Otro año iremos nosotros a su lof.'),L('','Epu mudai ka kiñe kofke! ('+palinWon()+'/4)','Dos mudai y un pan. Ya jugaron con '+palinWon()+' de 4 lofs.')])})},true,true))}
for(const k of ['l_lleulleu','l_wapi','l_rupukura','l_rawe'])addToPlace(k,{id:'g_palife',look:'palinB',talk:()=>palife(k)});
addQuest('palin',{title:L('','Fütra palin','El gran torneo de palin'),giver:'l_temukuykuy',look:'palinA',who:'Nielpalin',
  ask:[L('Nielpalin','Mari mari! Fütra palin küpa dewmaiñ Temukuyen mew.','¡Mari mari! Queremos hacer un gran palin aquí en Temukuyen.'),L('Nielpalin','Palin ngelay kon ngenole. Meli lof mew kon kintumün: Lleulleu, Wapiko, Rüpükura, Rawe.','No hay palin sin kon, sin alguien al frente. Busquen kon en cuatro lofs: Lleulleu, Wapiko, Rüpükura y Rawe.')],
  left:()=>palinWon()<4?[L('Nielpalin','Petu: '+Object.keys(PALIN).filter(k=>k!=='l_temukuykuy'&&!gFlag('palin:'+k)).map(k=>PALIN[k].n).join(', ')+'.','Falta jugar en: '+Object.keys(PALIN).filter(k=>k!=='l_temukuykuy'&&!gFlag('palin:'+k)).map(k=>PALIN[k].n).join(', ')+'. (Busquen a los palife de azul.)')]:[L('Nielpalin','Kom lof dewma akuy!','¡Ya llegaron todos los lofs!')],
  ready:()=>gFlag('palin:final'),done:[L('Nielpalin','Wewiimün, welu kom ayekaiñ. Fey palin ngey.','Ganaron, pero nos reímos todos. Eso es el palin.'),L('Nielpalin','Kechu lof, kiñe iyael. Tüfachi pali tamün.','Cinco lofs, una sola comida. Esta pali es de ustedes.')],
  gift:()=>{S.gear.pali=1;S.gold+=150;S.items.mudai+=3;return L('','Pali, pataka kechu mari ngülliw ka küla mudai!','La pali del torneo: +5 de vida para todos. Y ciento cincuenta ngülliw y tres mudai.')}});
{const old=questTalk;questTalk=function(id){const q=QUESTS[id];if(q.t==='game'&&qs(id)===1){if(q.ready())return finish(id);if(q.act&&q.act())return}return old.apply(this,arguments)}}
QUESTS.palin.act=()=>{if(palinWon()<4)return false;say([L('Nielpalin','Kom lof dewma akuy! Fewla iñchiñ iñchiñ mew: Temukuyen ka eymün.','¡Ya llegaron todos los lofs! Ahora nos toca a nosotros: Temukuyen y ustedes.')],()=>choose({m:'Fütra palin llituaiñ?',es:'¿Empezamos la final?'},[{m:'May!',g:gl('¡Sí!'),v:1},{m:'Petu no.',g:gl('Todavía no'),v:0}],v=>{if(v)palinPlay('l_temukuykuy',()=>{gSet('palin:final');finish('palin')})},true,true));return true};

/* ============================================================ 2 · SONGS FOR THE RADIO ============================================================ */
const NT={d:293.7,f:349.2,g:392,a:440,c:523.3,D:587.3,F:698.5};
const pluck=f=>{tone('sawtooth',f,f,.16,.28);tone('square',f*3,f*2.4,.1,.1);tone('sine',f/2,f/2,.2,.3)};
function gVoice(v,f){if(!AU.c||AU.muted)return;const t=AU.c.currentTime+.005;if(v==='trut')trutVoice(f/2,t,.34,.5,AU.sfx,.4);else if(v==='pifi')pifiVoice(f*2,t,.24,.42,AU.sfx,.4);else pluck(f)}
/* our own little tunes: beat (in half beats) and note */
const SONGS3={
 l_pewenko:{n:'Pewen ñi ül',es:'El canto del pewen',v:'pifi',bpm:92,who:'Kuku',look:'kuku',fem:1,s:'d..f|g.g.|a.g.|f...|d..f|g.a.|c.a.|g...|a.a.|g.f.|g..f|d...|d.f.|g.a.|g.f.|d...',
  ls:[['Pewen, pewen, fücha pewen,','Pewen, pewen, viejo pewen,'],['tami ngülliw nagpe.','que caiga tu piñón.'],['Pichin yean, pichin elan,','Un poco llevo, un poco dejo,'],['choroy ka ipe.','que coma también el choroy.']]},
 l_chilwe:{n:'Wampo ñi ül',es:'El canto del wampo',v:'plk',bpm:104,who:'Challwafe',look:'t_pescador',s:'a.gf|g.a.|D.c.|a...|a.gf|g.f.|d.f.|g...|c.c.|a.g.|a.c.|D...|c.a.|g.f.|g.a.|d...',
  ls:[['Amulepe, amulepe,','Que vaya, que vaya,'],['pichi wampo lafken mew.','el wampo chiquito en el mar.'],['Kürüf küpay, kürüf amuy,','El viento viene, el viento va,'],['iñche ruka mew wiñoan.','yo a la casa volveré.']]},
 l_puyewe:{n:'Deqüñ ñi ül',es:'El canto del volcán',v:'trut',bpm:80,who:'Trutrukatufe',look:'t_peni',s:'d.d.|g.g.|a..g|f...|d.f.|a.a.|g.fg|d...|c.c.|a.g.|f.g.|a...|g.g.|f.d.|f.g.|d...',
  ls:[['Umagtunge, fütra deqüñ,','Duerme, gran volcán,'],['petu wün ngelay.','todavía no amanece.'],['Trepeaimi mawün mew,','Despertarás con la lluvia,'],['ñochi, ñochi.','despacito, despacito.']]}};
function songNotes(s){const o=[];s.s.replace(/\|/g,'').split('').forEach((ch,i)=>{if(ch!=='.')o.push({b:i+4,f:NT[ch]})});return o}
const SPX=62,SPY=132;
function rhythmGame(o){const s=o.song,ns=songNotes(s),fb=60*60/s.bpm/2,last=ns[ns.length-1].b*fb;let good=0,miss=0,combo=0;
  const g={song:null,fx:[],a(){const n=ns.find(n=>!n.h&&Math.abs(n.b*fb-g.t)<=15);if(!n){combo=0;noiseBurst(.03,.15,900);g.fx.push({t:20,m:'...',c:'#b8c0cc'});return}
      const d=Math.abs(n.b*fb-g.t);n.h=1;good+=d<=7?1:.8;combo++;gVoice(s.v,n.f);g.fx.push({t:26,m:d<=7?'Kümey!':'May',c:d<=7?'#ffe060':'#a0f0b0'});g.pl=12},
   tick(){g.t++;if(g.pl>0)g.pl--;for(const n of ns)if(!n.h&&g.t-n.b*fb>15){n.h=2;miss++;combo=0}
     if(Math.floor(g.t/(fb*2))!==Math.floor((g.t-1)/(fb*2)))noiseBurst(.025,.12,5200);
     for(const f of g.fx)f.t--;g.fx=g.fx.filter(f=>f.t>0);if(g.t>last+70)endGame(()=>o.done(good/ns.length))},
   quit(){endGame(()=>o.done(null))},
   draw(c){const im=PBGI[o.bg];if(im&&im.complete&&im.naturalWidth)c.drawImage(im,Math.round((LW-400)/2),0);R(c,0,0,LW,LH,'rgba(12,14,34,.42)');
     for(let i=0;i<30;i++)if((frame+i*13)%60<48)R(c,(i*53)%LW,(i*29)%60,1,1,'#ffffff');
     const bob=g.pl>0?1:0;drawChar(c,s.look,150,178-bob,'left',g.pl>0?1:0);drawChar(c,'nanku',92,180,'right',0);drawChar(c,MEMBERS[S.party[0]].look,66,186,'right',0);drawFireG(c,122,196);
     R(c,14,SPY-15,LW-28,30,'#14161c');R(c,16,SPY-13,LW-32,26,'#2a1c18');for(let i=0;i<LW-32;i+=8)R(c,16+i,SPY-13,4,1,i%16?'#a83028':'#e8dcc0');for(let i=0;i<LW-32;i+=8)R(c,16+i,SPY+12,4,1,i%16?'#e8dcc0':'#a83028');
     ell(c,SPX,SPY,11,11,'#14161c');ell(c,SPX,SPY,10,10,g.pl>0?'#ffe890':'#e8dcc0');ell(c,SPX,SPY,7.5,7.5,'#3a2420');
     for(const n of ns){const x=SPX+(n.b*fb-g.t)*1.35;if(x<18||x>LW-18||n.h===1)continue;const y=SPY-(Math.log2(n.f/392))*9;ell(c,x,y,6,6,'#14161c');ell(c,x,y,5,5,n.h===2?'#6a6a72':'#e8a030');if(n.h!==2){ell(c,x-1,y-1,2.6,2.4,'#ffe0a0')}}
     const v=s.ls[Math.max(0,Math.min(3,Math.floor((g.t/fb-4)/16)))];gTxt(v[0],LW/2,34,'#fff4d0',16);if(glossOn())gTxt(v[1],LW/2,48,'#c8d0e8',12);gTxt(s.n,LW/2,14,'#ffd880',12);
     for(const f of g.fx)gTxt(f.m,SPX,SPY-18-(26-f.t)*.5,f.c,14);gBar(c,LW/2-50,LH-14,100,good/ns.length,good/ns.length>=.6?'#70d080':'#e8a040');R(c,LW/2+10,LH-16,1,8,'#ffffff');
     if(g.t<fb*5)gTxt('A',SPX,SPY+4,'#ffffff',15)}};return g}
function drawFireG(c,x,y){const f=Math.floor(frame/7)%3;ell(c,x,y+2,12,4,'rgba(255,170,60,.25)');for(const [dx,h,col] of [[-3,9,'#c83a10'],[2,12,'#f2661c'],[0,8,'#ffc040'],[0,4,'#fff0a0']])ell(c,x+dx+((f+dx)%2),y-h/2,3.4,h/2+f%2,col);R(c,x-9,y+1,18,3,'#1c120a');R(c,x-8,y+1,16,1,'#8a5e34')}
const songsN=()=>Object.keys(SONGS3).filter(k=>gFlag('ul:'+k)).length;
function singer(k){const s=SONGS3[k],W=s.who;
  if(qs('ul')!==1&&!gFlag('ul:'+k))return say([L(W,'Pun mew ülkantukeiñ, kütral inaltu.','De noche cantamos, junto al fuego.')]);
  const had=gFlag('ul:'+k);
  const perm=had?[L(W,'Ka kiñechi ülkantuaiñ?','¿Cantamos otra vez?')]:({l_pewenko:[L(W,'Radio mew küpa allkülngeay tañi ül? Tañi chaw ñi ül ngey.','¿Quieren que mi canto se oiga en la radio? Era el canto de mi padre.'),L(W,'May, welu tañi üy ka feypimün, ka chew küpan.','Sí, pero digan también mi nombre, y de dónde vengo.')],
    l_chilwe:[L(W,'Tüfachi ül küdaw mew ülkantungekey. Remakeiñ fey mew.','Este canto se canta en el trabajo. Con él remamos.'),L(W,'Yemün. Welu fendelayaimün.','Llévenlo. Pero no lo vendan.')],
    l_puyewe:[L(W,'Trutruka mew dungukefiñ deqüñ. Wüne petu ramtuan.','Con la trutruka le hablo al volcán. Primero voy a preguntar.'),L('','Trutrukatufe allkütuy ñochi.','El músico escucha un rato largo, en silencio.'),L(W,'May. Welu pukem mew wüla allkülngeay.','Sí. Pero que suene solo en invierno.')]})[k];
  say(perm,()=>choose({m:'Ülkantuaiñ?',es:'¿Tocamos juntos?'},[{m:'May.',g:gl('Sí. (A cuando la nota llegue al círculo)'),v:1},{m:'Petu no.',g:gl('Todavía no'),v:0}],v=>{if(!v)return;
    playGame(rhythmGame({song:s,bg:{l_pewenko:'forest',l_chilwe:'coast',l_puyewe:'field'}[k],done:q=>{if(q===null)return say([L(W,'Wüle ka ülkantuaiñ.','Otro día seguimos cantando.')]);
      if(q<.6)return say([L(W,'Pichin müten falta! Allkütunge wüne, feymew trawawnge.','¡Falta poquito! Escucha primero, y después toca.'),L('','('+Math.round(q*100)+' %)','('+Math.round(q*100)+' %: hace falta 60.)')]);
      if(had)return say([L(W,'Doy küme ülkantuimün!','¡Cantaron todavía mejor!')]);
      gSet('ul:'+k);S.items.lawen+=1;sfx('lvl');say([L(W,'Fey! Fewla eymün ka kimnieimün.','¡Eso! Ahora ustedes también lo saben.'),L('','«'+s.n+'»! ('+songsN()+'/3)','Aprendieron «'+s.es+'». Van '+songsN()+' de 3. Y un lawen.')])}}))},true,true))}
for(const k in SONGS3){const s=SONGS3[k];addToPlace(k,{id:'g_ul',look:s.look,fem:s.fem,talk:()=>singer(k)})}
/* the song that is not for the radio */
addToPlace('l_laninpewen',{id:'g_ulno',look:'nanaN',fem:1,talk:()=>{const K='Papay';
  if(qs('ul')!==1&&!gFlag('ulno'))return say([L(K,'Mari mari, pu weche.','Mari mari, jóvenes.')]);
  if(gFlag('ulno'))return say([L(K,'Küme allkütuimün. Fey ka kiñe wülün ngey.','Supieron escuchar. Eso también es un regalo.')]);
  say([L(K,'Kiñe ül nien. Welu tüfachi ül lof ñi ül müten: radio mew tripalayay.','Tengo un canto. Pero ese canto es solo del lof: no va a salir en la radio.')],()=>choose({m:'Chem piafiyiñ?',es:'¿Qué le respondemos?'},[{m:'Pichin müten, papay. Iney no rume kimlayay.',g:gl('Un poquito no más, papay. Nadie lo va a saber.'),v:0},{m:'Feley, papay. Ramtuwelayaiñ.',g:gl('Está bien, papay. No volveremos a preguntar.'),v:1}],v=>{
    if(!v)return say([L(K,'No pin. Iñche ka kimafuiñ.','Dije que no. Yo sí lo sabría.')]);
    gSet('ulno');sfx('lvl');say([L(K,'Chaltu may. Kom ül grabangelay, kom dungu pingelay.','Gracias. No todo canto se graba, no toda cosa se cuenta.')].concat(F4([L('Ñanku','Radio mew ñüküfaiñ kiñe pichin, tüfachi ül ñi duam.','En la radio vamos a guardar un poco de silencio, por ese canto.')])))},true,true))}});
addQuest('ul',{title:L('','Miyawchi ülkantufe','El músico viajero'),giver:'c_temuko',look:'t_joven2',fem:1,who:'Radialista',
  ask:[L('Radialista','Waria mew kiñe pichi radio nien. Mapudungun müten dungukey pun mew.','Tengo una radio chiquita en la ciudad. De noche habla solamente en mapudungun.'),L('Radialista','Welu ül ngelay. Küla ül kintuafimün? Pewenko, Chilwe, Puyewe.','Pero no tiene cantos. ¿Pueden buscar tres? En Pewenko, en Chilwe y en Puyewe.'),L('Radialista','Wüne ramtumün. Ka Lanin Pewen mew kiñe papay müley: fey ka dungumün.','Primero pregunten. Y en Lanin Pewen hay una papay: hablen también con ella.')],
  left:()=>{const l=Object.keys(SONGS3).filter(k=>!gFlag('ul:'+k)).map(k=>PLACEDEF[k].name.replace('Lof ',''));if(!gFlag('ulno'))l.push('Lanin Pewen');return [L('Radialista','Petu: '+l.join(', ')+'.','Falta: '+l.join(', ')+'.')]},
  ready:()=>songsN()===3&&gFlag('ulno'),done:[L('Radialista','Küla ül, ka kiñe ñüküf. Rume kümey.','Tres cantos y un silencio. Está muy bien.'),L('','«Mari mari kom pu che! Tüfa radio Petu Mongeleiñ...»','«¡Mari mari a todos! Esta es la radio Petu Mongeleiñ...»'),L('Radialista','Kiñe kuku llamay: «Tañi ñuke ñi ül allkün», pi. Ngümay.','Llamó una abuela: «Oí el canto de mi madre», dijo. Lloró.')],
  gift:()=>{S.gear.trompe=1;S.gold+=120;return L('','Trompe ka pataka epu mari ngülliw!','Un trompe: las palabras de poder limpian más. Y ciento veinte ngülliw.')}});

/* ============================================================ 3 · PHOTOGRAPHS ============================================================ */
const FOTO={w_pewenentu:{a:'pangi',m:'pangi',es:'puma',bg:'forest',y:134},w_trayenko:{a:'pudu',m:'püdü',es:'pudú',bg:'forest',y:138},w_mallin:{a:'luan',m:'luan',es:'guanaco',bg:'humedal',y:128},w_chadi:{a:'choike',m:'choike',es:'ñandú',bg:'pampa',y:130},w_areko:{a:'chine',m:'chiñe',es:'chingue',bg:'field',y:138},w_welen:{a:'namku',m:'ñamku',es:'aguilucho',bg:'field',y:62}};
const fotoN=()=>Object.keys(FOTO).filter(k=>gFlag('foto:'+k)).length;
function fotoSprite(a,f){return a==='luan'?luanPic(f%2):a==='choike'?choikePic(f%2):enemyCanvas(a,48,f%2)}
function photoGame(o){const d=FOTO[o.k];let ax=40+Math.random()*176,tx=ax,st=90,mv=0,dir=1,al=0,gone=0,flash=0;const v={x:LW/2,y:100,s:0};
  const g={song:'epew',peek:()=>({x:v.x,y:v.y,ax,ay:d.y-12,mv}),a(){if(gone||flash)return;flash=26;tone('square',1400,900,.04,.25);noiseBurst(.05,.35,3000);const by=d.y-12,dx=Math.abs(v.x-ax),dy=Math.abs(v.y-by);
      g.res=dx<13&&dy<15?(mv?'mv':'ok'):'out';al+=22},
   tick(){g.t++;const dx=(held.right?1:0)-(held.left?1:0),dy=(held.down?1:0)-(held.up?1:0);if(flash){if(--flash===0){if(g.res==='ok')return endGame(()=>o.done('ok'));g.msg=g.res==='mv'?'Nengümüy! Ka kiñechi.':'Pengelay.';g.mt=70}return}
     v.s=dx||dy?Math.min(2.1,v.s+.05):Math.max(0,v.s-.2);v.x=Math.max(30,Math.min(LW-30,v.x+dx*v.s));v.y=Math.max(34,Math.min(LH-44,v.y+dy*v.s));
     const near=Math.hypot(v.x-ax,(v.y-d.y+12))<72;if(near&&v.s>1.05)al+=(v.s-.8)*3;else al=Math.max(0,al-.2);
     if(al>=100&&!gone){gone=1;dir=ax>LW/2?1:-1;sfx('bad');g.msg='Lefi!';g.mt=80}
     if(gone){ax+=dir*3.4;if(ax<-40||ax>LW+40)return endGame(()=>o.done('gone'));return}
     if(--st<=0){if(mv){mv=0;st=80+Math.random()*90}else{mv=1;tx=36+Math.random()*(LW-72);dir=tx>ax?1:-1;st=400}}
     if(mv){ax+=dir*(d.a==='namku'?.75:.55);if((tx-ax)*dir<=0){mv=0;st=80+Math.random()*90}}if(g.mt>0)g.mt--;if(g.t>60*75)return endGame(()=>o.done('time'))},
   quit(){endGame(()=>o.done(null))},
   draw(c){R(c,0,0,LW,LH,'#8ab8d8');const im=PBGI[d.bg]||PBGI.field;if(im&&im.complete&&im.naturalWidth)c.drawImage(im,Math.round((LW-400)/2),0);
     const sp=fotoSprite(d.a,mv||gone?Math.floor(frame/8):Math.floor(frame/40)),bob=d.a==='namku'?Math.round(Math.sin(frame/22)*4):0,flip=dir>0;if(d.a!=='namku')ell(c,ax,d.y+1,sp.width*.36,3,'rgba(0,0,0,.28)');
     c.save();c.translate(Math.round(ax),d.y-sp.height+3+bob);if(flip)c.scale(-1,1);drawProp(c,sp,-(sp.width>>1),0);c.restore();
     for(let i=0;i<24;i++){const x=(i*37)%LW,l=16+(i*7%18);R(c,x,LH-l,2,l,i%2?'#1c3414':'#2c4c1e');R(c,x+2,LH-l+4,1,l,'#48702c')}
     const X=Math.round(v.x),Y=Math.round(v.y);c.fillStyle='rgba(8,10,18,.38)';c.fillRect(0,0,LW,Y-24);c.fillRect(0,Y+24,LW,LH-Y-24);c.fillRect(0,Y-24,X-32,48);c.fillRect(X+32,Y-24,LW-X-32,48);
     for(const [a,b,e,f] of [[-32,-24,1,1],[31,-24,-1,1],[-32,23,1,-1],[31,23,-1,-1]]){R(c,X+a+(e<0?-9:0),Y+b,10,1,'#fff');R(c,X+a,Y+b+(f<0?-7:0),1,8,'#fff')}R(c,X-2,Y,5,1,'rgba(255,255,255,.8)');R(c,X,Y-2,1,5,'rgba(255,255,255,.8)');
     R(c,0,0,LW,16,'rgba(14,20,34,.72)');gTxt(d.m,8,11,'#ffe890',13,'left');gTxt('ñochi',LW-74,11,'#d8e0f0',11,'right');gBar(c,LW-68,6,58,al/100,al>65?'#e05040':al>35?'#e8b040':'#70c080');
     if(g.mt>0&&g.msg){gTxt(g.msg,LW/2,34,'#ffffff',15)}if(g.t<330&&glossOn())gTxt('Acércate despacio, espera a que se quede quieto, y A',LW/2,LH-6,'#ffffff',11);if(flash>18)R(c,0,0,LW,LH,'rgba(255,255,255,'+((flash-18)/9).toFixed(2)+')')}};return g}
function fotoPost(k){const d=FOTO[k];
  if(qs('foto')!==1&&!gFlag('foto:'+k))return say([L('','Row mew dewmangey tüfachi pichi ruka. Tüfa mew kulliñ pengekey, ñüküfküleimi.','Un refugio de ramas. Desde aquí se ven los animales, si uno se queda callado.')]);
  say([L('',gFlag('foto:'+k)?'«'+d.m+'» dewma müley album mew.':'Ñüküf... Kiñe kulliñ müley üyew.',gFlag('foto:'+k)?'El '+d.es+' ya está en el álbum.':'Silencio... Allá hay un animal.')],()=>choose({m:'Foto nentuaiñ?',es:'¿Sacamos una foto?'},[{m:'May, ñochikechi.',g:gl('Sí, despacito'),v:1},{m:'Petu no.',g:gl('Todavía no'),v:0}],v=>{if(!v)return;
    playGame(photoGame({k,done:r=>{if(r===null)return;if(r==='gone')return say([L('','Kulliñ lefi. Doy ñochi amuaiñ.','El animal se fue. Hay que ir más despacio.')]);if(r==='time')return say([L('','Antü konay. Wüle ka küpaiñ.','Se va la luz. Volvamos otro día.')]);
      const n=gFlag('foto:'+k);gSet('foto:'+k);sfx('lvl');say([L('','Kümey! «'+d.m+'». Kulliñ llükalay, kimlay rume.','¡Muy bien! «'+d.es+'». El animal no se asustó: ni se dio cuenta.')].concat(n?[]:[L('','('+fotoN()+'/6)','Van '+fotoN()+' de 6 fotos.')]))}}))},true,true))}
for(const k in FOTO)addPost(k,'foto',{pic:hidePic,go:()=>fotoPost(k)});
addQuest('foto',{title:L('','Kulliñ ñi foto','Un álbum de animales'),giver:'l_maniwe',look:'t_nina',fem:1,who:'Pichi domo',
  ask:[L('Pichi domo','Chillkatuwe mew kiñe album dewmaiñ: kom kulliñ, mapudungun mew.','En la escuela hacemos un álbum: todos los animales, en mapudungun.'),L('Pichi domo','Welu iñche lefiyüm, kulliñ ka lefi. Eymün teléfono nieimün: foto nentuafimün?','Pero cuando yo corro, los animales también corren. Ustedes tienen teléfono: ¿me sacan las fotos?'),
    L('','Luan, choike, püdü, chiñe, pangi ka ñamku.','Guanaco, ñandú, pudú, chingue, puma y aguilucho. (Busquen los refugios de ramas en los lugares sin pueblo de Wallmapu.)')],
  left:()=>{const l=Object.keys(FOTO).filter(k=>!gFlag('foto:'+k));return [L('Pichi domo','Petu: '+l.map(k=>FOTO[k].m).join(', ')+'.','Falta: '+l.map(k=>FOTO[k].es+' ('+WILDS[k].name+')').join(', ')+'.')]},
  ready:()=>fotoN()===6,done:[L('Pichi domo','Pangi! Rüf pangi! Llükaimün?','¡Un puma! ¡Un puma de verdad! ¿Les dio miedo?'),L('Pichi domo','Taiñ album mew kiñe wirin tukuan: «Tüfachi kulliñ iney no rume ñi kulliñ ngelay.»','En el álbum voy a escribir: «Estos animales no son de nadie.»')],
  gift:()=>{S.items.kofke+=4;S.items.ngulliw+=4;S.items.lawen+=2;S.gold+=100;return L('','Meli kofke, meli ngülliw, epu lawen ka pataka ngülliw!','Cuatro panes, cuatro piñones, dos lawen y cien ngülliw.')}});

/* ============================================================ 4 · THE LOST PLACE NAMES ============================================================ */
const UYE={
 w_tren:{old:'LOTE 3',n:'Koyamentu',nes:'lugar de robles',c:['Kuyfi tüfa mew fentren koyam mülefuy, tren petu küpanolu.','Antes de que llegara el tren, aquí había muchísimos robles.'],o:['Pewenentu','Koyamentu','Kulantu']},
 w_kollof:{old:'LOTE 7',n:'Lamekura',nes:'piedra de los lobos marinos',c:['Tüfachi kura mew lame umawtukefuy, kom pukem.','En esta piedra dormían los lobos marinos, todo el invierno.'],o:['Lamekura','Luankura','Lamelewfü']},
 w_chadi:{old:'LOTE 12',n:'Ligmapu',nes:'tierra blanca',c:['Kamapule pengekefuy, pire reke, welu pire no: chadi.','Se veía desde lejos, como nieve, pero no era nieve: era sal.'],o:['Kurümapu','Kelümapu','Ligmapu']},
 w_mallin:{old:'LOTE 21',n:'Luanko',nes:'agua del guanaco',c:['Wün mew kom luan tüfa mew pütokopakefuy.','Al amanecer, todos los guanacos venían a beber aquí.'],o:['Luanko','Trewako','Luanwingkul']},
 w_areko:{old:'LOTE 9',n:'Fitruñko',nes:'agua que echa humo',c:['Pukem mew ko mew kiñe tromü reke tripakefuy.','En invierno, del agua salía como una nube.'],o:['Fürekünko','Fitruñko','Fitruñmamüll']}};
const uyN=()=>Object.keys(UYE).filter(k=>gFlag('uy:'+k)).length;
function uyPost(k){const u=UYE[k];
  if(gFlag('uy:'+k))return say([L('',u.n,'«'+u.nes+'». Alguien ya le dejó flores al letrero.')]);
  if(qs('uy')!==1)return say([L('',u.old+' · NUEVO AMANECER','(Un letrero de la empresa, en castellano.) Debajo se nota que había otro nombre.')]);
  say([L('',u.old+' · NUEVO AMANECER','(Un letrero de la empresa, en castellano.)'),L('Kimche','«'+u.c[0]+'»','(Recuerdan lo que contó el kimche:) «'+u.c[1]+'»')],()=>choose({m:'Chem pingefuy tüfachi mapu?',es:'¿Cómo se llamaba este lugar?'},u.o.map(n=>({m:n,v:n})),v=>{if(!v)return;
    if(v!==u.n){sfx('bad');return say([L('','Ka lelinge, ka duamtunge kimche ñi nütram.','Mira de nuevo, y acuérdate de lo que contó el kimche.')])}
    gSet('uy:'+k);sfx('lvl');buildLayers();S.gold+=30;say([L('',u.n+'!','¡'+u.n+'! «'+u.nes+'».'),L('','Mapu ñi üy wiñotuy. ('+uyN()+'/5)','El lugar recuperó su nombre. Van '+uyN()+' de 5. Y treinta ngülliw.')])},true,true))}
for(const k in UYE)addPost(k,'uy',{pic:()=>postPic(S&&gFlag('uy:'+k)),go:()=>uyPost(k)});
addQuest('uy',{title:L('','Mapu ñi üy','Los nombres perdidos'),giver:'l_folilko',look:'elder',who:'Kimche',
  ask:[L('Kimche','Empresa küpalu, mapu ñi üy ñamümi: «Lote 3», «Lote 7»...','Cuando llegó la empresa, borró los nombres de la tierra: «Lote 3», «Lote 7»...'),L('Kimche','Iñche petu duamtunien. Allkütumün ñochi.','Yo todavía me acuerdo. Escuchen despacio.')].concat(Object.keys(UYE).map(k=>L('Kimche',UYE[k].c[0],UYE[k].c[1]))).concat([L('Kimche','Mapu ñi üy pi chem mülen. Leliafimün mapu: fey feypiaeymünmew.','El nombre de un lugar dice lo que hay en él. Miren la tierra: ella misma les va a decir.')]),
  left:()=>[L('Kimche','Petu '+numW(5-uyN())+' üy ñamküley.','Faltan '+(5-uyN())+' nombres. Busquen los letreros de la empresa: '+Object.keys(UYE).filter(k=>!gFlag('uy:'+k)).map(k=>UYE[k].old).join(', ')+' (en los lugares sin pueblo de Wallmapu).')],
  ready:()=>uyN()===5,done:[L('Kimche','Koyamentu, Lamekura, Ligmapu, Luanko, Fitruñko...','«Lugar de robles», «piedra de lobos», «tierra blanca», «agua del guanaco», «agua que echa humo»...'),L('Kimche','Allküimün? Mapu ka llowdunguy.','¿Oyeron? La tierra también contestó.')].concat([L('Kimche','Tüfachi üy pichikeche kimeltuafimün. Fey mew ñamwelayay.','Enséñenles estos nombres a los niños. Así no se perderán otra vez.')]),
  gift:()=>{S.gold+=160;S.items.lawen+=3;S.items.merken+=3;return L('','Pataka kayu mari ngülliw, küla lawen ka küla merkeñ!','Ciento sesenta ngülliw, tres lawen y tres merkeñ.')}});

/* ============================================================ 5 · AWAR KUDEN ============================================================ */
function awarGame(o){const to=6,s=[0,0];let who=0,ph='aim',pt=0,bs=[],gain=0,shake=0;
  const roll=()=>{const n=Array.from({length:8},()=>Math.random()<.5?1:0);bs=n.map((k,i)=>({k,x:92+(i%4)*24+(Math.random()-.5)*9,y:122+Math.floor(i/4)*20+(Math.random()-.5)*7,r:Math.random()*3.1}));const b=n.reduce((a,q)=>a+q,0);gain=b===0||b===8?2:b===4?1:0};
  const cast=()=>{ph='roll';pt=28;shake=10;for(let i=0;i<8;i++)noiseBurst(.02,.25,1400+i*220,.02+i*.03);roll()};
  const g={a(){if(ph==='aim'&&who===0)cast()},quit(){endGame(()=>o.done(null))},
   tick(){g.t++;if(shake>0)shake--;if(ph==='aim'&&who===1&&++pt>32){cast()}else if(ph==='roll'&&--pt<=0){ph='show';pt=46;s[who]=Math.min(to,s[who]+gain);sfx(gain?(gain===2?'lvl':'ok'):'move')}
     else if(ph==='show'&&--pt<=0){if(s[who]>=to)return endGame(()=>o.done(who===0));if(!gain)who=1-who;ph='aim';pt=0}},
   draw(c){const im=PBGI.field;if(im&&im.complete)c.drawImage(im,Math.round((LW-400)/2),0);R(c,0,0,LW,LH,'rgba(20,14,10,.35)');
     drawChar(c,o.look,120,62,'down',who===1&&ph==='aim'?Math.floor(frame/12)%2:0);
     ell(c,128,140,86,46,'rgba(0,0,0,.35)');R(c,58,98,140,80,'#14100c');R(c,60,100,136,76,'#8a2a24');for(let i=0;i<4;i++){R(c,60,104+i*19,136,3,i%2?'#e8dcc0':'#1c1a20')}R(c,72,112,112,52,'#6a4a30');for(let y=112;y<164;y+=2)for(let x=72;x<184;x+=2)if(h2(x,y,301)<.3)R(c,x,y,2,1,'#7c5a3c');
     if(ph!=='aim')for(const b of bs){const j=ph==='roll'?Math.sin(frame*1.3+b.x)*7:0,x=b.x+j,y=b.y-(ph==='roll'?Math.abs(Math.sin(frame/4+b.y))*16:0);ell(c,x,b.y+4,6,2,'rgba(0,0,0,.3)');ell(c,x,y,7,5,'#14100c');const dk=ph==='roll'?Math.floor(frame/3+b.x)%2:b.k;ell(c,x,y,6,4,dk?'#2c2622':'#ecd8a8');ell(c,x-1,y-1,3,1.6,dk?'#4c443c':'#fff6d8');R(c,x+4,y-1,1,3,dk?'#8a7a60':'#a88850')}
     for(const p of [0,1])for(let i=0;i<to;i++){const x=p?LW-22:12,y=196-i*10;R(c,x,y,11,3,'#14100c');R(c,x+1,y+1,9,1,i<s[p]?'#ffd860':'#4a4038')}
     gTxt('Eymün',18,LH-8,'#ffb090',11);gTxt(o.who,LW-18,LH-8,'#a0d0ff',11);
     gTxt(ph==='show'?(gain===2?'Kom trür! +epu':gain===1?'Meli ka meli! +kiñe':'Ngelay'):who===0&&ph==='aim'?'Eymün: A':'',LW/2,26,'#fff0b0',17);if(ph==='show'&&glossOn())gTxt(gain===2?'Todas iguales: dos puntos, y tira otra vez':gain===1?'Cuatro y cuatro: un punto, y tira otra vez':'Nada: le toca al otro',LW/2,40,'#e0e4f0',11);
     if(ph==='aim'&&who===0&&frame%40<28)ell(c,128,138,10,7,'rgba(255,240,170,.35)')}};return g}
const AWAR={l_malalwe:{who:'Laku',look:'elder'},l_kallfukura:{who:'Kuku',look:'kuku',fem:1},l_lafkenkura:{who:'Chuchu',look:'nanaN',fem:1}};
function awar(k){const a=AWAR[k],W=a.who,won=gFlag('awar:'+k);say([L(W,won?'Awar kudeaiñ ka?':'Awar kuden kimnieimün? Pura awar, epu ad: kurü ka lig.',won?'¿Jugamos otra vez a las habas?':'¿Conocen el awar kuden? Ocho habas, dos lados: uno negro y uno blanco.')].concat(won?[]:[L(W,'Kom trürle, epu. Meli kurü ka meli lig, kiñe. Femnole, iñche tañi turno.','Si caen todas iguales, dos puntos. Cuatro y cuatro, uno. Si no, me toca a mí.')]),
  ()=>choose({m:'Kudeaiñ?',es:'¿Jugamos?'},[{m:'May!',g:gl('¡Sí! (A para tirar las habas)'),v:1},{m:'Petu no.',g:gl('Todavía no'),v:0}],v=>{if(!v)return;playGame(awarGame({who:W,look:a.look,done:w=>{if(w===null)return;
    if(!w)return say([L(W,'Jajaja! Füchalen, welu petu wewken!','¡Jajaja! Ya tengo muchos años, ¡pero todavía gano!')]);
    if(won)return say([L(W,'Wewiimün! Awar iaiñ fewla.','¡Ganaron! Ahora nos comemos las habas.')]);gSet('awar:'+k);S.items.lawen+=1;S.items.kofke+=2;S.gold+=40;sfx('lvl');say([L(W,'Wewiimün! Küme kuwü nieimün.','¡Ganaron! Tienen buena mano.'),L('','Epu kofke, kiñe lawen ka meli mari ngülliw!','Dos panes, un lawen y cuarenta ngülliw.')])}}))},true,true))}
for(const k in AWAR)addToPlace(k,{id:'g_awar',look:AWAR[k].look,fem:AWAR[k].fem,talk:()=>awar(k),bub:['Awar!']});
/* who has something to play: a bubble while the quest is open */
{const old=loadMap;loadMap=function(...a){const r=old.apply(this,a);for(const e of ents){if(e.id==='g_palife')e.bub=qs('palin')===1&&!gFlag('palin:'+CUR)?['Palin!']:null;if(e.id==='g_ul')e.bub=qs('ul')===1&&!gFlag('ul:'+CUR)?['♪']:null;if(e.id==='g_ulno')e.bub=qs('ul')===1&&!gFlag('ulno')?['♪']:null}return r}}
