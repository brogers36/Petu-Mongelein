/* ============================================================
   MONGELECHI RUKA · THE LIVING TOWER (Dec 25, 2026)
   Brandon: "the final battle needs to be much more epic. It needs to be a tower climb but through a corporate skyscraper, but that's alive".
   When the party decides who holds the key, Varela runs up into his tower and wakes it.  For thirty years it has drunk water, wind, light and
   words, and now it is alive: a mouth for a lobby, lungs for air conditioning, eyes for cameras, a head for a board room.  It is a machine full
   of stolen life; never a ngen, a wekufü or a person.  Each floor is a living organ with its own rule, each organ is a boss fought from a
   hanging platform, and between them the party climbs the outside while the tower shakes itself and somebody shouts which side is safe.
     t_wun     Wün, the mouth     teeth that open and close; five workers asleep, woken by what their surnames mean     boss twun
     t_ponon   Ponon, the lungs   the tower breathes: hide when it blows, run when it draws in; four stolen winds       boss tponon
     t_nge     Nge, the eyes      do not be seen; three eyes that ask for a number and get a name, a place, a family     boss tnge
     t_longko  Longko, the roof   Varela; then the head, and he after it, with no pause                                 bosses tlongko, varela
   At the end it does not fall on anybody: it sits down and becomes a hill.
   Flags: t_rise, t_w0..4 / t_wun, t_c1, t_v0..3 / t_ponon, t_c2, t_e0..2 / t_nge, t_c3; free9 as before.
   Every line of Mapudungun is a draft for review (docs/review_all.xlsx, tab 29).  Art: tools/tower_art.py.
   ============================================================ */
Object.assign(ET,{
 twun:{name:'Fütra Wün',hp:1000,atk:39,xp:260,gold:[120,120],boss:1,bs:98,machine:1,shield:2,suitend:1,wall:1},
 tponon:{name:'Fütra Ponon',hp:1080,atk:39,xp:280,gold:[120,120],boss:1,bs:98,machine:1,shield:2,suitend:1,wall:1},
 tnge:{name:'Fütra Nge',hp:1150,atk:41,xp:300,gold:[120,120],boss:1,bs:98,machine:1,shield:2,suitend:1,wall:1},
 tlongko:{name:'Fütra Longko',hp:1300,atk:41,xp:350,gold:[200,200],boss:1,bs:98,machine:1,shield:3,suitend:1,wall:1}});
const TSP='(por los altoparlantes, en castellano)';

/* ============================================================ the tower itself ============================================================ */
const TIM=new Image();TIM.src=TOWERART.strip;const TO={};for(const k in TOWERART.obj){const i=new Image();i.src=TOWERART.obj[k];TO[k]=i}
const tOk=i=>i&&i.complete&&i.naturalWidth;
function tObj(c,k,x,y,s){const i=TO[k];if(!tOk(i))return;const w=i.naturalWidth/2*(s||1),h=i.naturalHeight/2*(s||1);c.drawImage(i,Math.round((x-w/2)*2)/2,y-h,w,h)}
const TH=2420,TORG={tlongko:282,tnge:1158,tponon:1838,twun:2406},TFL={tlongko:'free9',tnge:'t_nge',tponon:'t_ponon',twun:'t_wun'};     /* where each organ stands (its lower edge) */
const TK=[[0,48],[60,60],[210,75],[320,66],[450,73],[950,75],[1060,86],[1180,76],[1625,79],[1740,91],[1850,80],[2175,82],[2280,93],[2420,95]];
function tHalf(y){for(let i=1;i<TK.length;i++)if(y<=TK[i][0]){const a=TK[i-1],b=TK[i],t=(y-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*Math.max(0,t)}return 95}
const tVein=(i,y)=>[-.42,.40,.02][i]*tHalf(y)+[20,23,30][i]*Math.sin(y/105+[0,2,4][i])+6*Math.sin(y/30.5+[0,2,4][i]);
const tSway=(y,a)=>Math.sin(y/95+frame/46)*1.7*a+Math.sin(y/37-frame/29)*.5*a;
/* the sky at a height: 0 = the foot of the mountains, 1 = the roof; dawn 0..1 */
function tSky(c,alt,dawn,storm){const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t)),rgb=a=>'rgb('+a.join()+')';
 const N=[[[38,30,64],[112,62,92],[196,110,92]],[[16,22,58],[52,58,112],[120,96,136]],[[6,8,30],[16,24,66],[44,52,104]]],q=Math.min(1.999,alt*2),i=Math.floor(q),t=q-i,D=[[92,150,214],[246,196,150],[255,232,176]];
 const S3=[0,1,2].map(k=>mix(mix(N[i][k],N[i+1][k],t),D[k],dawn));const g=c.createLinearGradient(0,0,0,LH*.8);g.addColorStop(0,rgb(S3[0]));g.addColorStop(.6,rgb(S3[1]));g.addColorStop(1,rgb(S3[2]));c.fillStyle=g;c.fillRect(0,0,LW,LH);
 const st=(.25+alt*.75)*(1-dawn);for(let k=0;k<70*st;k++)if((frame+k*23)%140<122)R(c,(k*67+11)%LW,(k*41)%150,1,1,k%6?'#c8d4ff':'#ffffff');
 if(dawn>.1){const y=140-dawn*46;for(const [r,a] of [[46,.10],[32,.16],[21,.3]])ell(c,40,y,r,r,'rgba(255,240,190,'+a*dawn+')');ell(c,40,y,13,13,'#fff6d8')}else if(alt>.3){ell(c,226,30,11,11,'#dfe6f4');ell(c,231,27,10,10,rgb(S3[0]))}
 const hz=128+alt*86;                                                                                     /* the mountains sink as you rise */
 for(const [k,am,sp,col] of [[0,26,.021,[70,64,112]],[1,20,.034,[44,46,82]],[2,15,.05,[24,34,48]]]){const y0=hz+k*20-alt*k*8;if(y0-am>LH)continue;const ry=x=>y0-am*(.5+.5*Math.sin(x*sp+k*2.2))-am*.3*Math.sin(x*sp*2.7+k)-(k===0?Math.max(0,34-Math.abs(x-182)*1.1):0);c.fillStyle=rgb(mix(col,[[150,150,190],[104,130,130],[70,120,70]][k],dawn*.8));c.beginPath();c.moveTo(0,LH);for(let x=0;x<=LW;x+=2)c.lineTo(x,ry(x));c.lineTo(LW,LH);c.fill();
   if(k===0){c.fillStyle='rgb('+mix([188,196,226],[250,250,255],dawn).join()+')';c.beginPath();c.moveTo(182,ry(182));for(let x=183;x<=193;x++)c.lineTo(x,ry(x));c.lineTo(188,ry(188)+5);c.lineTo(185,ry(185)+11);c.lineTo(181,ry(181)+6);c.lineTo(177,ry(177)+10);c.lineTo(171,ry(171));for(let x=172;x<182;x++)c.lineTo(x,ry(x));c.fill()}}
 if(alt>.32){const a=Math.min(1,(alt-.32)*3),y0=150+alt*42;for(let k=0;k<22;k++){const x=((k*47+frame*(.08+(k%3)*.05))%(LW+90))-45,y=y0+(k%4)*9+Math.sin(k)*4;ell(c,x,y,30+(k%3)*9,8+(k%2)*4,'rgba('+mix(k%4<2?[196,204,232]:[150,162,206],[255,244,226],dawn).join()+','+.32*a+')')}}
 if(storm){const f=(frame%230);if(f<5||(f>9&&f<13)){c.fillStyle='rgba(220,232,255,.34)';c.fillRect(0,0,LW,LH);let x=30+((frame/230|0)*71)%200,y=0;c.strokeStyle='#ffffff';c.lineWidth=1.6;c.beginPath();c.moveTo(x,y);while(y<130){y+=11;x+=(h2(y,frame/230|0,501)-.5)*24;c.lineTo(x,y)}c.stroke()}}}
/* leaves, flowers and creepers on what has already let go; they are always in the same place */
function tGreen(c,top,cx,y0,y1,s,gr){const h=LH/s,a=Math.max(y0,top),b=Math.min(y1,top+h),st=s<.5?14:6;for(let y=Math.ceil(a/st)*st;y<b;y+=st)for(let k=0;k<(s<.5?5:6);k++){const r=h2(y,k,511);if(r>.86*gr)continue;const hw=tHalf(y)+5,x=cx+((h2(y,k,512)*2-1)*hw+tSway(y,1))*s,Y=(y-top)*s,q=(s<.5?9:4.4)*(.7+h2(y,k,513)*.6)*Math.max(s,.16)*(s<.5?1.9:1);
   ell(c,x,Y,q+.8,q*.74+.8,'#14260e');ell(c,x,Y,q,q*.74,['#2f6a28','#4a8a36','#6aa848'][Math.floor(h2(y,k,514)*3)]);if(s>=.5&&r<.10)for(const [u,v] of [[-1.6,0],[1.6,0],[0,-1.6],[0,1.6]])ell(c,x+u,Y+v,1.3,1.3,['#e84a5a','#f8d83a','#f4f0ff'][k%3]);else if(s>=.5&&r<.24)ell(c,x-1,Y-1,q*.45,q*.3,'#a8d870')}}
/* the body, in thin slices so that it breathes and sways; o: skip (an organ drawn by somebody else), pose {organ: frame}, s scale, green [y0,y1,growth] */
function tBody(c,top,cx,o){o=o||{};const s=o.s||1,sl=s<.5?20:8;if(!tOk(TIM))return;const y0=Math.max(256,Math.floor(top/sl)*sl);
 for(let y=y0;y<Math.min(TH,top+LH/s+sl);y+=sl){const w=95*(1+.012*Math.sin(y/150-frame/34)),h=Math.min(sl,TH-y);c.drawImage(TIM,0,y*2,380,h*2,cx+(tSway(y,1)-w)*s,(y-top)*s,w*2*s,h*s+(s<1?.4:0))}
 if(s>=.5&&!o.dead){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<3;i++)for(let k=0;k<3;k++){const sp=1.5+i*.3,y=top+LH-((frame*sp+k*96+i*40)%288);if(y<280||y>TH)continue;const x=cx+tVein(i,y)+tSway(y,1);ell(c,x,y-top,7,12,'rgba(60,220,190,.20)');ell(c,x,y-top,3.4,7,'rgba(160,255,230,.42)')}c.restore();
  for(let k=0;k<9;k++){const y=Math.floor((top+h2(k,frame>>5,521)*LH)/13)*13+4,x=cx+(h2(k,frame>>5,522)*2-1)*tHalf(y)*.86;if(y>290&&y<TH-20)R(c,x,y-top,7,6,k%3?'rgba(255,226,130,.75)':'rgba(130,255,230,.7)')}}     /* windows that blink */
 for(const t in TORG){if(o.skip===t)continue;const b=TORG[t],Y=(b-top)*s;if(Y<-10||Y>LH+150*s)continue;const done=S.flags[TFL[t]]||o.dead,fr=o.pose&&o.pose[t]!==undefined?o.pose[t]:done?1:Math.floor(frame/40+b)%5?0:1,cv=enemyCanvas(t,98,fr);
   if(cv)c.drawImage(cv,Math.round((cx+tSway(b,1)*s-cv.width*s/2)*2)/2,Y-cv.height*s,cv.width*s,cv.height*s);if(done&&!o.green)tGreen(c,top,cx,b-130,b,s,.6)}
 if(o.green)tGreen(c,top,cx,o.green[0],o.green[1],s,o.green[2]);
 else for(const [f,a,b] of [['t_ponon',1700,2240],['t_nge',1030,1640]])if(S.flags[f])tGreen(c,top,cx,a,b,s,.16)}

/* ============================================================ films: the tower wakes, the tower sits down ============================================================ */
/* beats: {t: frames, draw(c,q,f), say: lines, song, fx} ; the picture goes on moving while somebody speaks */
function tFilm(beats,done,song){let i=0,f=0,wait=0;const go=()=>{i++;f=0;wait=0;if(i>=beats.length)return endGame(done);const b=beats[i];if(b.fx)b.fx()};
 playGame({song,a(){f+=30},quit(){f+=9999},tick(){const b=beats[i];if(!b)return;this.t++;f++;if(f>=b.t&&!wait){wait=1;if(b.say)say(b.say,go);else go()}},
  draw(c){const b=beats[Math.min(i,beats.length-1)];b.draw(c,Math.min(1,f/b.t),f);if(this.t<20&&i===0)R(c,0,0,LW,LH,'rgba(0,0,0,'+(1-this.t/20)+')');R(c,0,0,LW,12,'#000');R(c,0,LH-12,LW,12,'#000')}});if(beats[0].fx)beats[0].fx()}
const tEase=q=>q*q*(3-2*q);
function tWide(c,rise,dawn,green,dead,hill){hill=hill||0;const s=.074,hT=TH*s,sh=rise<1&&rise>0?(frame%2?1:-1):0;c.save();c.translate(sh,0);tSky(c,.12,dawn,!dawn);
 const top=22+(1-rise)*hT;tBody(c,-top/s,128,{s,dead,green:green?[0+TH*(1-green),TH,1]:null});if(green>=1)tGreen(c,-top/s,128,0,300,s,1);
 c.fillStyle=dawn?'#3a6a34':'#141c26';c.beginPath();c.moveTo(0,LH);const gy=x=>182-(16+88*hill)*Math.exp(-Math.pow((x-128)/(52+6*hill),2))-7*Math.sin(x*.05)-3*Math.sin(x*.13)-hill*5*Math.sin(x*.21)*Math.exp(-Math.pow((x-128)/60,2));for(let x=0;x<=LW;x+=2)c.lineTo(x,gy(x));c.lineTo(LW,LH);c.fill();
 if(hill>0){for(let k=0;k<230*hill;k++){const x=128+(h2(k,1,533)*2-1)*92,y0=gy(x),y=y0+h2(k,2,533)*(188-y0);ell(c,x,y,5.4,4,'#17330f');ell(c,x,y-.6,4.6,3.2,['#2f6a28','#4a8a36','#5f9c40'][k%3]);if(k%9===0)ell(c,x-1,y-1.4,1.3,1.1,['#e84a5a','#f8d83a','#f4f0ff'][k%3])}
  if(hill>.7)for(let k=0;k<5;k++){const x=[96,113,146,160,128][k],y=gy(x)+[26,14,18,34,8][k];R(c,x-1,y-1,8,7,'#14261a');R(c,x,y,6,5,k%2?'#ffe08a':'#8ad0d8')}}     /* a few windows still look out of the hill: now they are nests */
 for(let k=0;k<46;k++){const x=(k*37)%LW,y=184+h2(k,1,531)*30;c.fillStyle=dawn?['#224a20','#2c5c28','#1c401c'][k%3]:['#0a1218','#0e1820','#080e14'][k%3];c.beginPath();c.moveTo(x-5,y+7);c.lineTo(x,y-10);c.lineTo(x+5,y+7);c.fill()}
 if(rise<1)for(let k=0;k<22;k++){const a=((frame*1.4+k*13)%60)/60;ell(c,128+(k-11)*6+Math.sin(k)*5,174-a*22,5+a*9,4+a*6,'rgba(150,140,140,'+.5*(1-a)+')')}
 if(dawn>.5)for(let k=0;k<9;k++){const x=((frame*.5+k*31)%(LW+40))-20,y=40+(k%4)*13+Math.sin(frame/20+k)*4,w=Math.floor(frame/7+k)%2?2:-1;R(c,x,y,2,1,'#28303c');R(c,x-3,y-w,3,1,'#28303c');R(c,x+2,y-w,3,1,'#28303c')}c.restore()}
function tClose(c,top,o,alt,dawn,sh){c.save();if(sh)c.translate(frame%2?1.5:-1.5,0);tSky(c,alt,dawn,!dawn);tBody(c,top,128,o);if(top+LH>TH-6){R(c,0,TH-top-6,LW,LH,dawn?'#3a6a34':'#1c222c');R(c,0,TH-top-6,LW,2,dawn?'#7ab850':'#4a5668')}c.restore()}
const tRoar=()=>{sfx('hurt');noiseBurst(.9,.7,420);tone('sawtooth',74,38,1.1,.5)};
function tRise(){const f=S.flags,V='Alejandro Varela';
 tFilm([
  {t:210,fx:()=>{sfx('drag');noiseBurst(1.6,.5,300)},draw:(c,q)=>tWide(c,.02+.98*tEase(q),0,0),say:[L('','Mawida trafoy! Wingkul mew kiñe fütra ruka tripay!','¡Se abre la cordillera! ¡Del cerro sale un edificio enorme!'),L(V,'Sesenta pisos. Treinta años bebiendo agua, viento, luz y palabras. ¿Creían que era solo un edificio?',TSP)]},
  {t:330,fx:()=>tone('sawtooth',52,60,2.4,.4),draw:(c,q,F)=>tClose(c,2196-1990*tEase(q)-110,{pose:{twun:F%50<25?0:2,tponon:F%64<32?0:1,tnge:F%90<8?1:0,tlongko:1}},tEase(q),0,0),say:F4([L('Rayen','Neyüley! Ruka neyüley!','¡Respira! ¡El edificio respira!'),L('Küyen','Kom weñeel ponwi mongeley. Ngen no tüfa: makina müten, kom kakelu ñi mongen mew.','Todo lo robado vive adentro. Esto no es un ngen: es solo una máquina, llena de la vida de los demás.')])},
  {t:50,draw:c=>tClose(c,88,{pose:{tlongko:1}},1,0,0)},{t:80,fx:()=>{sfx('cast')},draw:c=>tClose(c,88,{pose:{tlongko:0}},1,0,0)},
  {t:80,fx:tRoar,draw:c=>tClose(c,88,{pose:{tlongko:2}},1,0,1),say:[L('Mongelechi ruka','BIENVENIDOS. SU VIDA ES IMPORTANTE PARA NOSOTROS.',TSP)].concat(F4([L('Nawel','Rume fütra! Chumngechi pürayaiñ?','Es altísima. ¿Cómo vamos a subir?'),L('Kallfüray','Ñochikechi. Kiñe trokiñ, ka kiñe trokiñ. Wente mew müley Varela.','De a poco. Un piso, y otro piso. Varela está arriba.')]),[L('Kuku','Iñchiñ Piuke kuydayaiñ. Eymün püramün!','Nosotros cuidamos el Corazón. ¡Ustedes suban!')])}],
  ()=>{f.t_rise=1;persist();tEnter('t_wun')},'torre')}

/* ============================================================ the climb ============================================================ */
const THANDP={};function tHand(){return THANDP.h||(THANDP.h=hiC(92,74,(c,w,h)=>{const O='#0a0c14',f=(x0,y0,x1,y1,x2,y2,W)=>{for(const [col,l] of [[O,W+4],['#4a5a6c',W],['#8a9cac',W*.5]]){c.strokeStyle=col;c.lineWidth=l;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineTo(x2,y2);c.stroke()}for(const [x,y] of [[x0,y0],[x1,y1]]){ell(c,x,y,W*.62+2,W*.62+2,O);ell(c,x,y,W*.62,W*.62,'#e0b448');ell(c,x-2,y-2,W*.25,W*.25,'#fff0b0')}};
  for(let i=0;i<4;i++)f(44+i*32,62,26+i*40,104,34+i*36,142,17);f(38,46,6,74,18,104,15);ell(c,92,44,62,36,O);ell(c,92,42,59,33,'#4a5a6c');ell(c,86,35,46,22,'#8a9cac');ell(c,80,29,26,10,'#d0dce4');R(c,76,0,34,26,O);R(c,79,0,28,24,'#b8842c');for(let i=0;i<4;i++)R(c,79+i*8,0,4,24,'#181e2c')}))}
const TCL=[null,{y0:2212,y1:1856,ev:170,k:['shake','side'],alt:[.10,.34]},{y0:1640,y1:1172,ev:150,k:['side','shake','side'],alt:[.38,.62],eyes:5},{y0:1010,y1:300,ev:132,k:['side','shake','side','side'],alt:[.66,1],eyes:9,storm:1,mid:1}];
const TSH={'-1':['Wele püle!','¡A la izquierda!'],1:['Man püle!','¡A la derecha!'],0:['Rangiñ püle!','¡Al medio!'],g:['Nüfinge! Nengümükilnge!','¡Agárrate! ¡No te muevas!']};
function tClimb(n,done){const K=TCL[n],led=TOWERART.led.filter(y=>y<K.y0+8&&y>K.y1-8).sort((a,b)=>b-a),X0=y=>tHalf(y)-13;
 const eyes=[];for(let i=0;i<(K.eyes||0);i++)eyes.push([(h2(i,n,541)*2-1)*46,K.y0-46-(K.y0-K.y1-90)*(i+.5)/K.eyes]);
 const g={song:'torre',x:0,y:K.y0,grip:100,ev:null,cd:150,en:0,last:K.y0,falls:0,inv:0,slip:0,leap:0,tr:[],win:0,help:1,
  fall(){g.falls++;g.y=g.last;g.x*=.5;g.grip=100;g.inv=70;g.ev=null;g.cd=120;g.tr.length=0;sfx('bad');fade=0;B2shake&&sfx('hurt')},
  hit(d,q){if(g.inv>0)return;g.slip=Math.round(d/3);g.grip-=q;g.inv=60;sfx('hurt')},
  a(){if(g.win||g.leap||g.grip<14||g.slip)return;const d=heldDir()||'up';g.leap=12;g.ld=d;g.grip-=15;sfx('move')},
  quit(){endGame(()=>done(false))},
  tick(){g.t++;if(g.win){g.y-=.6;if(--g.win===0)endGame(()=>done(true));return}
   if(g.inv>0)g.inv--;const e=g.ev,shk=e&&e.k==='shake'&&e.t>=70;let dx=0,dy=0;const ease=g.falls>2?.55:1;
   if(g.slip>0){g.slip--;g.y=Math.min(K.y0,g.y+3)}
   else{const v=g.leap?2.3:.44;if(g.leap){g.leap--;const q=DV[g.ld];dx=q[0]*v;dy=q[1]*v}else{dx=((held.right?1:0)-(held.left?1:0))*1.05;dy=((held.down?1:0)-(held.up?1:0))*v}
     if(shk&&(dx||dy)){g.hit(66,34)}else{g.x+=dx;g.y+=dy}}
   g.y=Math.min(K.y0,g.y);const lim=X0(g.y);g.x=Math.max(-lim,Math.min(lim,g.x));const on=led.find(l=>Math.abs(g.y-l)<5)||(g.y>K.y0-6?K.y0:0);
   if(on){g.grip=Math.min(100,g.grip+(dx||dy?.5:1.5));if(on<g.last)g.last=on,sfx('ok')}else g.grip-=(shk?.42:dx||dy?.36:.10)*ease;
   if(g.grip<=0)return g.fall();
   if(!g.tr.length||Math.hypot(g.tr[g.tr.length-1][0]-g.x,g.tr[g.tr.length-1][1]-g.y)>2){g.tr.push([g.x,g.y]);if(g.tr.length>70)g.tr.shift()}
   for(let i=0;i<eyes.length;i++)if((frame+i*61)%220<110&&(frame+i*61)%220>16&&Math.hypot(eyes[i][0]-g.x,eyes[i][1]-g.y+8)<17)g.hit(36,22);
   if(g.y<=K.y1){g.win=50;sfx('lvl');return}
   if(e){e.t++;if(e.k==='shake'){if(e.t===70)tRoar();if(e.t>132)g.ev=null}
     else{const Y=(e.t-e.w)/42;if(e.t===e.w){sfx('drag');noiseBurst(.4,.5,900)}if(Y>=0&&Y<=1){const yy=g.cam+(LH+60)*Y-20;if(Math.abs(yy-g.y)<30&&!tSafe(e.s,g.x))g.hit(72,34)}if(e.t>e.w+46)g.ev=null}if(!g.ev)g.cd=K.ev*(.7+Math.random()*.5)|0}
   else if(--g.cd<=0){const k=K.k[g.en++%K.k.length];g.ev=k==='shake'?{k,t:0}:{k,t:0,w:86-n*6,s:K.mid&&Math.random()<.34?0:Math.random()<.5?-1:1};sfx('trut')}},
  draw(c){const e=g.ev,shk=e&&e.k==='shake'&&e.t>=70,cam=g.cam=Math.max(K.y1-150,Math.min(TH-LH+4,g.y-134)),q=(K.y0-g.y)/(K.y0-K.y1),alt=K.alt[0]+(K.alt[1]-K.alt[0])*Math.max(0,q);c.save();if(shk)c.translate(frame%2?2:-2,frame%3?1:-1);else if(e&&e.k==='shake'&&e.t>30)c.translate(frame%4<2?.5:-.5,0);
   tSky(c,alt,0,K.storm);tBody(c,cam,128,{});
   eyes.forEach(([x,y],i)=>{const Y=y-cam;if(Y<-14||Y>LH+14)return;const t=(frame+i*61)%220,o=t<110?Math.min(1,t/16):t<120?1-(t-110)/10:0,X=128+x+tSway(y,1);ell(c,X,Y,12,11,'#0a0c14');ell(c,X,Y,10.5,9.5,'#4a5a6c');ell(c,X,Y,8.6,8,'#1a222e');if(o>0){ell(c,X,Y,8.6,8*o,'#f4f4ec');const a=Math.atan2(g.y-8-y,g.x-x);ell(c,X+Math.cos(a)*3,Y+Math.sin(a)*3*o,4.6,4.6*o,'#dc3830');ell(c,X+Math.cos(a)*3.6,Y+Math.sin(a)*3.6*o,2,2.2*o,'#0a0c14')}else R(c,X-8,Y,16,1,'#8a9cac')});
   const al=S.party,P0=(i)=>{const k=g.tr.length-1-i*13;return g.tr[Math.max(0,k)]||[g.x,g.y]};
   c.strokeStyle='#2a1608';c.lineWidth=2;c.beginPath();c.moveTo(128+g.x+tSway(g.y,1),g.y-cam-10);for(let i=1;i<al.length;i++){const p=P0(i);c.lineTo(128+p[0]+tSway(p[1],1),p[1]-cam-10+i)}c.stroke();c.strokeStyle='#e0b468';c.lineWidth=1;c.stroke();
   for(let i=al.length-1;i>=0;i--){const p=i?P0(i):[g.x,g.y],mv=held.up||held.down||held.left||held.right||g.slip;if(i===0&&g.inv%6>3)continue;drawChar(c,MEMBERS[al[i]].look,Math.round(128+p[0]+tSway(p[1],1)-9),Math.round(p[1]-cam-16+(i===0&&g.slip?rnd(2):0)),'up',mv?Math.floor(frame/7+i)%4:0)}
   if(e&&e.k==='side'){const Y=(e.t-e.w)/42,h=tHand();if(e.t>e.w-34&&Y<0)for(const z of tZones(e.s)){c.fillStyle='rgba(10,10,20,'+(.12+.12*Math.sin(frame/3))+')';c.fillRect(z-41,0,82,LH)}                 /* the shadow comes late: the shout comes first */
     if(Y>=0)for(const z of tZones(e.s)){const y=-70+(LH+110)*Y;R(c,z-7,0,14,Math.max(0,y),'#0a0c14');R(c,z-5,0,10,Math.max(0,y),'#b8842c');for(let k=0;k<y;k+=12)R(c,z-5,k,10,5,'#181e2c');drawProp(c,h,z-46,y-4)}
     for(let k=0;k<14;k++){if(Y<0)break;for(const z of tZones(e.s)){const px=z-40+(k*23)%80,py=((k*37+e.t*5)%(LH+40))-20;R(c,px-1,py-1,8,10,'#14161c');R(c,px,py,6,8,'#f8f4e0');R(c,px+1,py+2,4,1,'#8a8070');R(c,px+1,py+4,3,1,'#8a8070')}}}
   if(K.storm)for(let k=0;k<44;k++){const x=(k*53+frame*3)%(LW+30)-15,y=(k*37+frame*7)%LH;R(c,x,y,1,6,'rgba(190,214,255,.42)')}
   c.restore();
   const T3=e?(e.k==='shake'?TSH.g:TSH[e.s]):null;if(T3&&(e.k==='shake'?e.t<128:e.t<e.w+30)){const p=1+Math.max(0,1-e.t/10)*.4;R(c,46,14,164,glossOn()?34:24,'rgba(8,10,28,.74)');gTxt(T3[0],LW/2,31,frame%16<8?'#ffe860':'#ffffff',Math.round(17*p));if(glossOn())gTxt(T3[1],LW/2,43,'#c8d4f0',10)}
   gBar(c,14,LH-16,84,g.grip/100,g.grip>50?'#60d060':g.grip>25?'#f0c040':'#f05030');gTxt('newen',14,LH-20,'#e8ecff',9,'left');
   const tx=LW-13;R(c,tx-3,28,7,152,'#0a0c14');R(c,tx-2,29,5,150,'#38445a');for(const t in TORG)R(c,tx-3,29+150*TORG[t]/TH-4,7,4,S.flags[TFL[t]]?'#52a23a':'#dc3830');const py=29+150*g.y/TH;R(c,tx-6,py-2,13,4,'#0a0c14');R(c,tx-5,py-1,11,2,'#ffe860');gTxt(String(Math.max(1,Math.round(60*(1-(g.y-280)/(TH-280))))),tx,24,'#ffffff',10);
   if(g.win)gTxt('Püruaiñ!',LW/2,110,'#ffe890',26)}};
 const go=()=>playGame(g);g.cam=K.y0-134;
 if(S.flags['t_h'+n])return go();S.flags['t_h'+n]=1;
 say(n===1?F4([L('Rayen','Ponwitu rüpü ngelay. Wekun püle pürayaiñ.','Por adentro no hay camino. Subiremos por afuera.'),L('Llankapan','Iñche wente mew lelian. Wirarümoli, allkütumün!','Yo miraré hacia arriba. Si grito, ¡escuchen!')]).concat([L('','Pürange. Balkon mew kansatunge.','Suban con las flechas (o arrastrando el dedo). Aferrarse cansa: descansen en los balcones. A: un salto. Escuchen los gritos: dicen qué lado es seguro, o que se queden quietos.')]):n===2?F4([L('Nawel','Ventana mew nge müley! Leliekeiñmew!','¡Hay ojos en las ventanas! ¡Nos miran!')]).concat([L('','Nülale nge, rumekilmün.','Cuando un ojo esté abierto, no pasen por encima.')]):F4([L('Küyen','Afpun trokiñ. Kürüf, mawün, tralka... kom küpaley.','El último tramo. Viento, lluvia, truenos... viene todo.'),L('Kallfüray','Kom mür. Iney no rume llangkülayay.','Todos juntos. Nadie se va a caer.')]),go)}
const tZones=s=>s===-1?[172]:s===1?[84]:[66,190],tSafe=(s,x)=>s===-1?x<4:s===1?x>-4:Math.abs(x)<24;

/* ============================================================ the floors ============================================================ */
const TV={t_wun:{},t_ponon:{},t_nge:{},t_longko:{}};
const TNAME=[['Curiñanco','Kurü ñamku','aguilucho negro',[['Kallfü ñamku','aguilucho azul'],['Kurü mañke','cóndor negro']]],['Nahuelpán','Nawel, pangi','tigre y puma',[['Ngürü, pangi','zorro y puma'],['Nawel, filu','tigre y culebra']]],['Millaleo','Milla lewfü','río de oro',[['Lien lewfü','río de plata'],['Milla lafken','lago de oro']]],
 ['Antilef','Lefchi antü','sol que corre',[['Antü lewfü','río del sol'],['Lefchi küyen','luna que corre']]],['Huenumán','Wenu mañke','cóndor del cielo',[['Wenu ñamku','aguilucho del cielo'],['Wingkul mañke','cóndor del cerro']]]];
const TWIND=[['Mawün yeken iñche.','Yo traigo la lluvia.','pikun'],['Wütre yeken, welu wenu lifi.','Traigo el frío, pero el cielo queda limpio.','willi'],['Are küpalken, ka angkümken mapu.','Traigo calor, y seco la tierra.','puel'],['Chadi reke nümün.','Huelo a sal.','lafken']],TWN={pikun:'el viento del norte',willi:'el viento del sur',puel:'el viento del este, de Puelmapu',lafken:'el viento del mar'};
const TEYE=[{q:['¿NÚMERO DE USUARIO?',TSP],o:[['Número nielan. Kallfüray pingen.','No tengo número. Me llamo Kallfüray.',1],['Kayu, meli, epu.','Seis, cuatro, dos.'],['Iney no rume.','Nadie.']],r:['Üy... Kallfüray... üy...','Un nombre... Kallfüray... un nombre...']},
 {q:['¿EMPRESA?',TSP],o:[['Lafken mapu mew tuwün. Fey tañi tuwün.','Vengo de la tierra del mar. Ese es mi tuwün.',1],['Empresa kintuken.','Ando buscando una empresa.'],['Kimlan.','No sé.']],r:['Mapu... Iñche ka mapu nieafun?','Una tierra... ¿Yo también podría tener una?']},
 {q:['¿QUIÉN ES SU JEFE?',TSP],o:[['Longko nielan. Reñma nien: fey tañi küpan.','No tengo jefe. Tengo familia: ese es mi küpan.',1],['Varela.','Varela.'],['Iñche müten.','Yo sola.']],r:['Reñma... Umawtuan. Küme umawtuan.','Una familia... Voy a dormir. Voy a dormir bien.']}];
const tRow17=x=>frame%170,TROW=[20,14,8],tTooth=(x,y)=>{const t=y===20?frame%170:y===14?(frame+(x%2)*85)%170:(frame+x*24)%170;return t<74?1:t>150?(t-150)/20*.35:t<86?(86-t)/12:0};                         /* 1 = shut */
const tShut=(x,y)=>CUR==='t_wun'&&TROW.includes(y)&&x>8&&x<16&&tTooth(x,y)===1;
const tGateCells=(k,x0,y)=>{for(let x=x0;x<x0+5;x++)TV[k][x+','+y]={gate:1}};
{let g=sGrid(25,24,',');for(const y of [17,11,5])for(let x=1;x<24;x++)if(x<9||x>15)g[y][x]='#';[[5,20],[4,14],[20,14],[4,8],[20,8]].forEach(([x,y],i)=>{g[y][x]=g[y][x+1]='V';TV.t_wun[x+','+y]={w:i,p:'desk'};TV.t_wun[(x+1)+','+y]={w:i}});tGateCells('t_wun',10,2);for(let x=10;x<15;x++)g[2][x]='V';g[21][20]='V';TV.t_wun['20,21']={lift:1};g[3][21]='C';
 sMap('t_wun',{name:'Wün',g:{es:'La boca: el vestíbulo de la torre viva'},lv:[22,4],bg:'torre',song:'torre',region:'corazon9',rows:g.map(r=>r.join('')),arrive:[12,21],chests:{'21,3':'t_ch1'}});
 g=sGrid(25,22,',');for(const [x,y] of [[6,17],[12,17],[18,17],[3,14],[9,14],[15,14],[21,14],[6,11],[12,11],[18,11],[3,8],[9,8],[15,8],[21,8],[7,5],[17,5]]){g[y][x]='V';TV.t_ponon[x+','+y]={p:'pillar'}}[[3,16],[21,11],[4,5],[20,5]].forEach(([x,y],i)=>{g[y][x]='V';TV.t_ponon[x+','+y]={v:i,p:'valve'}});tGateCells('t_ponon',10,2);for(let x=10;x<15;x++)g[2][x]='V';g[19][20]='V';TV.t_ponon['20,19']={lift:1};g[19][3]='C';
 sMap('t_ponon',{name:'Ponon',g:{es:'Los pulmones: el aire de la torre es viento robado'},lv:[22,4],bg:'torre',song:'torre',region:'corazon9',rows:g.map(r=>r.join('')),arrive:[12,20],chests:{'3,19':'t_ch2'}});
 g=sGrid(27,22,',');for(const [x,y] of [[8,17],[14,16],[20,17],[5,13],[11,14],[17,13],[23,14],[8,10],[13,11],[19,10],[5,7],[11,8],[16,7],[22,8],[9,5],[18,5]]){g[y][x]='V';TV.t_nge[x+','+y]={p:'part'}}[[3,11],[24,11],[4,4]].forEach(([x,y],i)=>{g[y][x]='V';TV.t_nge[x+','+y]={e:i,p:'post'}});tGateCells('t_nge',11,2);for(let x=11;x<16;x++)g[2][x]='V';g[19][22]='V';TV.t_nge['22,19']={lift:1};g[4][24]='C';
 sMap('t_nge',{name:'Nge',g:{es:'Los ojos: el piso de las cámaras'},lv:[22,4],bg:'torre',song:'torre',region:'corazon9',rows:g.map(r=>r.join('')),arrive:[13,20],chests:{'24,4':'t_ch3'}});
 g=sGrid(21,16,',','~');for(let y=0;y<16;y++)for(let x=0;x<21;x++)if(Math.hypot((x-10)/9.4,(y-8)/6.9)>1)g[y][x]='~';TV.t_longko['16,12']={lift:1};g[12][16]='V';
 sMap('t_longko',{name:'Longko',g:{es:'La cabeza: el techo de la torre, arriba de las nubes'},lv:[22,4],bg:'torre',song:'torre',region:'corazon9',rows:g.map(r=>r.join('')),arrive:[10,13]})}
for(const k of ['t_wun','t_ponon','t_nge']){const m=MAPS[k],up=o=>{const r={};for(const q in o){const [x,y]=q.split(',').map(Number);r[x+','+(y+3)]=o[q]}return r};m.rows=Array(3).fill('#'.repeat(m.w)).concat(m.rows);m.h+=3;MAPROWS[k]=m.rows;m.arrive=[m.arrive[0],m.arrive[1]+3];m.chests=up(m.chests);TV[k]=up(TV[k])}
/* lanes of light: from a wall, along a row, until something stops them */
const TBEAM=[[0,20,1],[26,18,-1],[0,15,1],[26,12,-1],[0,11,1],[26,9,-1]],tBeamOn=i=>{const t=(frame+i*74)%230;return t<118?1:t>206?(t-206)/24*.4:0};
function tLane(i){const [x0,y,d]=TBEAM[i];let x=x0+d;while(x>0&&x<26&&grid[y]&&grid[y][x]!=='V'&&grid[y][x]!=='#')x+=d;return [Math.min(x0,x),Math.max(x0,x)]}
/* breathing: 0..69 calm, 70..99 it swells, 100..189 it blows down, 190..229 calm, 230..299 it draws up */
const tAir=()=>{const t=frame%300;return S.flags.t_ponon||S.flags.free9?0:t>=100&&t<190?1:t>=230?-1:t>=70&&t<100?.3:0},tShelter=()=>{for(let k=1;k<4;k++){const o=TV.t_ponon[P.x+','+(P.y-k)];if(o&&(o.p||o.v!==undefined))return true}return false};
function tTele(x,y,m){P.x=P.ox=P.fx=x;P.y=P.oy=P.fy=y;P.moving=false;TRAIL=[];fade=16;for(const d in held)held[d]=0;if(m&&!S.flags[m[0]]){S.flags[m[0]]=1;say(m[1])}}
{const old=walk;walk=function(x,y){return old(x,y)&&!tShut(x,y)}}
{const old=updateMap;updateMap=function(){
  if(CUR.startsWith('t_')&&!active&&mode==='map'){
    if(CUR==='t_wun'&&!P.moving&&tShut(P.x,P.y)){sfx('hurt');tTele(12,P.y+2,['t_m1',[L('','Ptu!','¡Ptu! La torre los escupe. (Pasen cuando los dientes estén abiertos.)')]])}
    if(CUR==='t_ponon'&&!P.moving){const a=tAir();if(a===1&&!tShelter()&&P.y<22){P.dir='up';const d=P.dir;tryMove('down');P.dir=d;P.spd=.2;if(frame%300<110)sfx('drag')}else if(a===-1&&held.up)S.pw.speed=Math.max(S.pw.speed,3)}
    if(CUR==='t_nge'&&!S.flags.t_nge&&!S.flags.free9)for(let i=0;i<TBEAM.length;i++)if(tBeamOn(i)===1&&P.y===TBEAM[i][1]){const [a,b]=tLane(i);if(P.x>a&&P.x<b){sfx('bad');tone('square',880,440,.3,.4);tTele(13,23,['t_m3',[L('Mongelechi ruka','PERSONA NO REGISTRADA. ACOMPÁÑELA A LA SALIDA.',TSP),L('','Pengelayaiñ: panel furi mew ellkawaiñ.','(Que no los vean: escóndanse detrás de los paneles y crucen cuando se cierre el ojo.)')]]);break}}}
  return old.apply(this,arguments)}}
/* the ground of the four floors, painted once at twice the size */
const TGR={};
function tGround(k){if(TGR[k])return TGR[k];const m=MAPS[k],[cv,c]=mk(m.w*32,m.h*32),rw=m.rows,at=(x,y)=>y<0||x<0||y>=m.h||x>=m.w?'#':rw[y][x],D=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const F={t_wun:['#c4ccce','#d6dcda','#aeb8be'],t_ponon:['#56646e','#62727c','#46525c'],t_nge:['#1e2a40','#24324c','#18222f'],t_longko:['#a8b4ba','#b8c4c8','#8e9aa4']}[k],mid=k==='t_nge'?13:12;
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const X=x*32,Y=y*32,ch=at(x,y);if(ch==='~')continue;
  if(ch!=='#'){D(X,Y,32,32,F[(x+y)%2]);D(X,Y,32,1,F[2]);D(X,Y,1,32,F[2]);D(X+1,Y+1,30,1,'rgba(255,255,255,.16)');for(let i=0;i<7;i++)D(X+h2(x*9+i,y,551)*30,Y+h2(x,y*9+i,552)*30,2,1,'rgba(0,0,0,.10)');
   if(k==='t_ponon')for(let i=0;i<4;i++)for(let j=0;j<4;j++){D(X+4+i*8,Y+5+j*8,5,2,'#2c363e');D(X+4+i*8,Y+7+j*8,5,1,'#8a9aa4')}
   if(k==='t_nge'&&h2(x,y,553)<.3){D(X,Y+14,32,5,'#0a1018');D(X,Y+15,32,2,h2(x,y,554)<.5?'#148478':'#38445a')}
   if(k!=='t_longko'&&k!=='t_nge'&&Math.abs(x-mid)<2){D(X,Y,32,32,(x+y)%2?'#a8242c':'#b02a30');if(x===mid-1)D(X+3,Y,3,32,'#e0b448');if(x===mid+1)D(X+26,Y,3,32,'#e0b448');for(let i=0;i<8;i++)D(X+h2(x*7+i,y,555)*30,Y+h2(x,y*7+i,556)*30,2,2,'rgba(60,0,8,.28)')}}
  else{const face=y<m.h-1&&at(x,y+1)!=='#';D(X,Y,32,32,'#0e121c');
   if(!face){for(let i=0;i<5;i++)D(X+h2(x*5+i,y,557)*28,Y+h2(x,y*5+i,558)*28,4,2,'#1c2434');if(h2(x,y,559)<.45){c.strokeStyle='#06302e';c.lineWidth=6;c.beginPath();c.moveTo(X,Y+h2(x,y,560)*32);c.quadraticCurveTo(X+16,Y+16,X+32,Y+h2(x+1,y,560)*32);c.stroke();c.strokeStyle='#148478';c.lineWidth=3;c.stroke()}}
   else{const G=k==='t_nge'?['#18222f','#2e3a4a','#4a5a6c']:['#6a1620','#9c2830','#c84a46'];D(X,Y,32,32,G[1]);for(let i=0;i<4;i++){D(X+i*8,Y+3,6,27,G[2]);D(X+i*8+6,Y+3,2,27,G[0]);D(X+i*8+1,Y+4,2,22,'rgba(255,255,255,.18)')}D(X,Y,32,5,'#e8eae0');D(X,Y+4,32,2,'#66707c');D(X,Y+28,32,4,'#3c4450');
    if(x%3===0){D(X+9,Y-2,14,34,'#0a0c14');D(X+11,Y-2,10,33,'#c4cac8');D(X+12,Y-2,3,33,'#fffdf2');D(X+19,Y-2,2,33,'#66707c');D(X+8,Y+24,16,7,'#0a0c14');D(X+9,Y+25,14,5,'#e8eae0')}}}}
 for(let y=1;y<m.h;y++)for(let x=0;x<m.w;x++)if(at(x,y)!=='#'&&at(x,y-1)==='#'){const g=c.createLinearGradient(0,y*32,0,y*32+16);g.addColorStop(0,'rgba(0,0,10,.42)');g.addColorStop(1,'rgba(0,0,10,0)');c.fillStyle=g;c.fillRect(x*32,y*32,32,16)}
 if(k==='t_longko'){c.save();c.globalCompositeOperation='source-atop';const cx=10.5*32,cy=8*32;for(const [r,col,w] of [[128,'#e0b448',9],[112,'#f4f8f4',3]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(cx,cy,r,r*.72,0,0,7);c.stroke()}D(cx-44,cy-42,16,84,'#f4f8f4');D(cx+28,cy-42,16,84,'#f4f8f4');D(cx-30,cy-8,60,16,'#f4f8f4');c.restore();
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(at(x,y)!=='~'){if(at(x,y+1)==='~'){D(x*32,y*32+26,32,20,'#0a0c14');D(x*32,y*32+26,32,8,'#e8eae0');D(x*32,y*32+34,32,10,'#66707c');D(x*32+13,y*32+26,6,18,'#96a0a6')}if(at(x,y-1)==='~'){D(x*32,y*32,32,3,'#0a0c14');D(x*32,y*32+3,32,4,'#e8eae0')}if(at(x-1,y)==='~')D(x*32,y*32,4,32,'#e8eae0');if(at(x+1,y)==='~')D(x*32+28,y*32,4,32,'#66707c')}}
 return TGR[k]=cv}
function tFloor(c,cx,cy){const k=CUR,f=S.flags,free=f.free9;R(c,0,0,LW,LH,'#0a0d16');if(k==='t_longko')tSky(c,1,free?1:0,!free);
 const g=tGround(k),ox=-cx,oy=VY-cy;c.drawImage(g,ox,oy,g.width/2,g.height/2);
 const beat=Math.max(0,Math.sin(frame/17))*Math.max(0,Math.sin(frame/17-.6));if(k!=='t_longko'&&!free){c.fillStyle='rgba(255,60,50,'+(.10*beat)+')';c.fillRect(0,0,LW,LH)}
 if(k==='t_wun')for(const y of TROW)for(let x=9;x<16;x++){const q=free?0:tTooth(x,y),X=x*T+ox,Y=y*T+oy;R(c,X,Y,T,T,'#4a0c14');R(c,X,Y,T,2,'#9c2830');const h=2+q*7;for(const [u,v,s] of [[0,0,1],[0,T,-1]]){c.fillStyle='#0a0c14';c.beginPath();c.moveTo(X+.5,Y+v);c.lineTo(X+15.5,Y+v);c.lineTo(X+11,Y+v+s*(h+1));c.lineTo(X+5,Y+v+s*(h+1));c.fill();c.fillStyle=q===1?'#ffffff':'#dce4e4';c.beginPath();c.moveTo(X+1.5,Y+v);c.lineTo(X+14.5,Y+v);c.lineTo(X+10.4,Y+v+s*h);c.lineTo(X+5.6,Y+v+s*h);c.fill()}}
 if(k==='t_ponon'){const a=tAir();if(a)for(let i=0;i<34;i++){const v=a===1?5:a===-1?-3.4:-.8,x=(i*47)%LW,y=(((i*31+frame*v)%(LH+30))+LH+30)%(LH+30)-15,l=a===1?16:9;R(c,x,y,1,l,'rgba(214,240,248,'+(a===.3?.25:.55)+')');R(c,x+1,y+2,1,l-5,'rgba(255,255,255,.3)')}}
 if(k==='t_nge'&&!f.t_nge&&!free)for(let i=0;i<TBEAM.length;i++){const q=tBeamOn(i),[x0,y,d]=TBEAM[i],[a,b]=tLane(i),X=x0*T+ox+8,Y=y*T+oy+8;if(q===1){for(const [h,al] of [[8,.16],[5.5,.22],[2.5,.35]]){c.fillStyle='rgba(255,70,50,'+(al+.05*Math.sin(frame/4))+')';c.fillRect((a+(d>0?1:0))*T+ox,Y-h,(b-a-(d>0?1:0)+(d>0?0:0))*T,h*2)}}
   ell(c,X,Y,8.5,8.5,'#0a0c14');ell(c,X,Y,7.4,7.4,'#70849a');ell(c,X,Y,6.4,6.4*Math.max(.1,q),q?'#f4f4ec':'#1a222e');if(q)ell(c,X+d*2.4,Y,3.4,3.4*q,'#dc3830'),ell(c,X+d*3,Y,1.6,1.8*q,'#0a0c14')}
 if(free&&k!=='t_longko'){c.fillStyle='rgba(70,160,60,.12)';c.fillRect(0,0,LW,LH)}
 if(free){const m=M;for(let i=0;i<m.w*m.h*.9;i++){const x=h2(i,1,561)*m.w*T,y=h2(i,2,561)*m.h*T,X=x+ox,Y=y+oy;if(X<0||X>LW||Y<0||Y>LH||grid[y/T|0][x/T|0]==='~')continue;ell(c,X,Y,3.4,2.4,'#1c3a14');ell(c,X,Y,2.6,1.7,['#3a7a30','#5a9a40','#7ab850'][i%3]);if(i%7===0)ell(c,X,Y-1.6,1.4,1.4,'#f8d83a')}}}
for(const k in TV)GROUNDFX[k]=tFloor;
const TPC={};function tPic(k){const i=TO[k];if(TPC[k])return TPC[k];if(!tOk(i))return hiC(2,2,()=>{});const w=Math.ceil(i.naturalWidth/2),h=Math.ceil(i.naturalHeight/2);return TPC[k]=hiC(w,h,c=>c.drawImage(i,0,h*2-i.naturalHeight))}
{const old=buildLayers;buildLayers=function(){old.apply(this,arguments);if(!M||!PROPS||!TV[CUR])return;PROPS.length=0;const f=S.flags,add=(x,y,k)=>{const cv=tPic(k);PROPS.push({y:y+.9,cvs:cv,dx:Math.round(x*T-cv.width/2),dy:(y+1)*T-cv.height,tall:70,wide:70})};
  for(const q in TV[CUR]){const [x,y]=q.split(',').map(Number),o=TV[CUR][q];if(o.lift)add(x+.5,y,'lift');if(!o.p)continue;if(o.p==='desk')add(x+1,y,'desk'+(f['t_w'+o.w]?1:0));else if(o.p==='valve')add(x+.5,y,'valve'+(f['t_v'+o.v]?1:0));else if(o.p==='post')add(x+.5,y,'post'+(f['t_e'+o.e]?1:0));else add(x+.5,y,o.p)}
  const G3={t_wun:[12.5,'gate0'],t_ponon:[12.5,'gate1'],t_nge:[13.5,'gate2']}[CUR];if(G3)add(G3[0],5,G3[1])}}

/* who waits on each floor: heals, and is where you come back to */
const TALLY={t_wun:{look:'kuku',fem:1,who:'Kuku',x:14,y:24,ls:['Kansaymün? Pichi mate müley.','¿Se cansaron? Hay un matecito.'],h:['Umawküleyngün. Kisu ñi üy ngoymayngün. Feypinge chem piley.','Están dormidos. Olvidaron su propio nombre. Díganles qué quiere decir.']},
 t_ponon:{look:'t_peni',who:'Werken',x:14,y:23,ls:['Kürüf mew pürapan. Anümuwmün.','Subí con el viento. Siéntense un rato.'],h:['Pimule ruka, ellkawmün. Neyüle, lefmün!','Cuando la torre sople, escóndanse detrás de un pilar. Cuando tome aire, ¡corran!']},
 t_nge:{look:'t_profe',fem:1,who:'Kimeltufe',x:15,y:23,ls:['Kofke küpalün. Imün.','Traje pan. Coman.'],h:['Nge mew número ramtukey. Eymün üy nieymün, tuwün, küpan.','Esos ojos preguntan números. Ustedes tienen nombre, tuwün y küpan.']},
 t_longko:{look:'lonko',who:'Lonko',x:12,y:13,ls:['Tüfa mew kom Wallmapu pengey. Neyümün.','Desde aquí se ve todo Wallmapu. Respiren.'],h:['Varela kisuley. Fütra wenu mew, iney no rume allkülaeyew.','Varela está solo. Tan arriba, nadie lo escucha, y él no escucha a nadie.']}};
function tRest(){healAll();S.sp=SPMAX;S.save={map:CUR,x:MAPS[CUR].arrive[0],y:MAPS[CUR].arrive[1]};persist()}
function tEnter(k){sfx('door');const a=MAPS[k].arrive;loadMap(k,a[0],a[1]);tRest()}
{const old=loadMap;loadMap=function(...a){const r=old.apply(this,a),A=TALLY[CUR];if(!A)return r;const f=S.flags;ents=ents.filter(e=>e.kind!=='enemy');
  if(!f.free9){c3add('t_ally',{look:A.look,fem:A.fem,talk:()=>say([L(A.who,A.ls[0],A.ls[1]),Object.assign(L(A.who,A.h[0],A.h[1]+' (Todos descansan. Si pierden, vuelven aquí.)'),{fx:()=>{tRest();sfx('heal')}})]),bub:['!']},A.x,A.y);
   if(CUR==='t_longko')c3add('t_var',{look:'t_varela',dir:'down',talk:()=>tVarela(),bub:['...']},10,5)}
  if(CUR==='t_wun')TNAME.forEach((n,i)=>{if(f['t_w'+i]){const [x,y]=[[4,22],[4,16],[20,16],[4,10],[20,10]][i];if(!f.t_wun)c3add('t_wk'+i,{look:['vecino','t_lamngen','t_peni','nanaN','vecino'][i],talk:()=>say([L(n[0],n[1]+' pingen iñche. Fewla kimtun.','Me llamo '+n[2]+'. Ahora me acordé.')])},x,y)}});
  if(CUR==='t_nge'&&!f.t_h_n){f.t_h_n=1}
  return r}}
{const old=mapSong;mapSong=function(){if(CUR.startsWith('t_')&&TV[CUR])return S.flags.free9?'epew':'torre';return old.apply(this,arguments)}}
{const old=interact;interact=function(){const T2=TV[CUR];if(T2){const [dx,dy]=DV[P.dir],k=(P.x+dx)+','+(P.y+dy),o=T2[k];if(o&&!entAt(P.x+dx,P.y+dy)){sfx('ok');return tTouch(o)}}return old.apply(this,arguments)}}
const tN=(p,n)=>{let q=0;for(let i=0;i<n;i++)if(S.flags[p+i])q++;return q};
function tAsk(who,m,es,o,ok,bad){choose({m,es},o.map(([a,b,v])=>({m:a,g:gl(b),v:v?1:0})).sort((a,b)=>h2(a.m.length,m.length,571)-h2(b.m.length,m.length,571)),v=>{if(v===null)return;if(!v){sfx('bad');return say([bad])}ok()},true,true)}
function tTouch(o){const f=S.flags;
 if(o.lift)return tLift();if(o.gate)return tGate();
 if(o.w!==undefined){const n=TNAME[o.w];if(f['t_w'+o.w])return say([L('','Kiñe koyam ñi pichi aliwen.','Un arbolito en un macetero. Ya no hay cables.')]);
  return say([L('','«'+n[0]+'». Umawküley, welu küdawküley.','En la credencial dice «'+n[0]+'». Está dormido, con los ojos abiertos, y sigue escribiendo.')],()=>tAsk(n[0],n[0]+': chem piley tüfachi üy?','¿Qué quiere decir este apellido?',[[n[1]+'.',n[2],1]].concat(n[3].map(q=>[q[0]+'.',q[1]])),()=>{f['t_w'+o.w]=1;sfx('lvl');persist();const c=tN('t_w',5);
   say([L(n[0],n[1]+'... Feley! Tañi laku femngechi pingefuy!',n[2][0].toUpperCase()+n[2].slice(1)+'... ¡Sí! ¡Así se llamaba mi abuelo!'),L('','Trepey! ('+c+'/5)','¡Despertó! ('+c+' de 5)')].concat(c===5?[L('Mongelechi ruka','¿POR QUÉ NADIE ESTÁ TRABAJANDO?',TSP)]:[]),()=>loadMap(CUR,P.x,P.y,true))},L(n[0],'...','(Sigue escribiendo. No era eso.)')))}
 if(o.v!==undefined){const w=TWIND[o.v];if(f['t_v'+o.v])return say([L('',w[2][0].toUpperCase()+w[2].slice(1)+' kürüf amutuy.','Por aquí ya salió '+TWN[w[2]]+'.')]);
  return say([L('Kürüf',w[0],w[1])],()=>tAsk('Kürüf','Iney am eymi, kürüf?','¿Quién eres, viento?',TWIND.map(q=>[q[2][0].toUpperCase()+q[2].slice(1)+' kürüf.',TWN[q[2]],q===w]),()=>{f['t_v'+o.v]=1;sfx('lvl');buildLayers();persist();const c=tN('t_v',4);
   say([L('Kürüf','Feley! Amutuan!','¡Ese soy! ¡Me voy a mi casa!'),L('','('+c+'/4)','Se abre la válvula y el viento sale por la ventana. ('+c+' de 4)')])},L('Kürüf','Iñche no...','Ese no soy yo...')))}
 if(o.e!==undefined){const q=TEYE[o.e];if(f['t_e'+o.e])return say([L('','Umawküley.','Está dormido.')]);
  return say([L('Nge',q.q[0],q.q[1])],()=>tAsk('Nge',q.q[0],q.q[1],q.o,()=>{f['t_e'+o.e]=1;sfx('heal');buildLayers();persist();const c=tN('t_e',3);say([L('Nge',q.r[0],q.r[1]),L('','Nge nürüfi. ('+c+'/3)','El ojo se cierra. ('+c+' de 3)')])},L('Nge','RESPUESTA NO VÁLIDA.',TSP)))}
 if(o.p)return say([o.p==='pillar'?L('','Foro reke. Piuke trekawküley ponwi.','Parece hueso. Adentro late algo.'):L('','Ellkawün mew küme.','Bueno para esconderse.')])}
function tLift(){const f=S.flags,o=[['Mapu ñi piuke','abajo: el Corazón','c9_corazon'],['Wün','la boca','t_wun']];if(f.t_c1)o.push(['Ponon','los pulmones','t_ponon']);if(f.t_c2)o.push(['Nge','los ojos','t_nge']);if(f.t_c3)o.push(['Longko','el techo','t_longko']);
 choose({m:'Chew amuaiñ?',es:'¿A dónde vamos? (el ascensor los traga)'},o.filter(q=>q[2]!==CUR).map(q=>({m:q[0],g:gl(q[1]),v:q[2]})),v=>{if(!v)return;if(v==='c9_corazon'){sfx('door');return loadMap(v,15,12)}tEnter(v)},true,true)}
/* the great doors */
const TBT={t_wun:{t:'twun',n:1,fl:'t_wun',ok:()=>tN('t_w',5)===5,no:()=>[L('Mongelechi ruka','TODOS NUESTROS EJECUTIVOS ESTÁN OCUPADOS. ESPERE EN LÍNEA.',TSP),L('','Pu küdawfe petu umawküley. ('+tN('t_w',5)+'/5)','Todavía hay gente dormida. ('+tN('t_w',5)+' de 5)')],
  pre:()=>[L('','Wülngiñ nülay... Fütra wün ngey!','La puerta se abre... ¡Es una boca!'),L('Fütra Wün','BIENVENIDOS. PASEN, PASEN. MÁS ADENTRO.',TSP)].concat(F4([L('Nawel','Ilekelayaeiñmew!','¡No nos vas a comer!')]))},
 t_ponon:{t:'tponon',n:2,fl:'t_ponon',ok:()=>tN('t_v',4)===4,no:()=>[L('','Kürüf nürüfi wülngiñ. ('+tN('t_v',4)+'/4)','El viento encerrado no deja abrir la puerta. ('+tN('t_v',4)+' de 4 válvulas)')],
  pre:()=>[L('','Ponon ngümüy... ka pofi.','Los pulmones se hinchan... y se hinchan más.'),L('Fütra Ponon','AIRE ACONDICIONADO. EL MEJOR AIRE. TODO EL AIRE.',TSP)].concat(F4([L('Rayen','Kürüf iney no rume ñi kürüf ngelay!','¡El viento no es de nadie!')]))},
 t_nge:{t:'tnge',n:3,fl:'t_nge',ok:()=>tN('t_e',3)===3,no:()=>[L('','Fütra nge leliley. Petu pichike nge trepeley. ('+tN('t_e',3)+'/3)','El ojo grande vigila. Todavía hay ojos chicos despiertos. ('+tN('t_e',3)+' de 3)')],
  pre:()=>[L('Fütra Nge','LOS VI NACER. LOS VI DORMIR. LOS VI EN TODAS PARTES.',TSP)].concat(F4([L('Küyen','Leliken no pekan. Pekelaeymew no kimün.','Mirar no es ver. Y vernos no es conocernos.')]))}};
const TARR=[null,['l1','t_ponon'],['l2','t_nge'],['l3','t_longko']];
function tGate(){const b=TBT[CUR],f=S.flags;if(!b)return;if(f.free9)return say([L('','Ruka umawküley. Üñüm ponwi mew.','La torre duerme. Adentro hay pájaros.')]);
 if(f[b.fl])return tUp(b.n);if(!b.ok())return say(b.no());
 say(b.pre(),()=>startBattle([b.t],{boss:1,tower:b.t,lv:[22,4],after:()=>{f[b.fl]=1;healAll();persist();loadMap(CUR,MAPS[CUR].arrive[0],7,true);say(TWON[b.n-1].map(q=>L(q[2]||'',q[0],q[1])),()=>tUp(b.n))}}))}
const TWON=[[['Pu küdawfe tripay, namuntu.','Los trabajadores salen caminando.'],['Fewla wekun püle!','¡Ahora, por afuera!']],[['Meli kürüf wiñoy. Ruka trutruka reke dunguy.','Vuelven los cuatro vientos. La torre suena como una trutruka.'],['Petu fentren müley. Püramün!','Todavía falta. ¡Suban!']],[['Kom nge nürüfi. Ruka trawmangey.','Se cierran todos los ojos. La torre queda ciega.'],['Longko müten mülewey. Wente mew!','Queda solo la cabeza. ¡Hacia arriba!']]];
function tUp(n){tClimb(n,ok=>{if(!ok)return say([L('','Ka wiñotuiñ.','Volvemos adentro, por ahora. (La puerta los deja salir otra vez.)')]);S.flags['t_c'+n]=1;persist();tEnter(TARR[n][1]);
 say(n===3?F4([L('Nawel','Leli! Lafken! Puelmapu! Kom pengey!','¡Miren! ¡El mar! ¡Puelmapu! ¡Se ve todo!'),L('Rayen','Tañi ruka ka pengey... pichi pelom reke.','Hasta mi casa se ve... como una lucecita.')]):[L('','Akuiñ! Ventana mew koniyiñ.','¡Llegamos! Entramos por una ventana.')])})}

/* ============================================================ Varela, and the head ============================================================ */
function tVarela(){const V='Alejandro Varela';say([
  L(V,'Suban, suban. Desde aquí se entiende todo. Miren qué chico se ve el problema.','(en castellano)')].concat(F4([L('Kallfüray','Fütra wenu mew che pengekelay.','Desde tan arriba no se ve a la gente.')]),[
  L(V,'Treinta años. Treinta años me costó. No se la voy a entregar a gente que ni siquiera la quiere encendida.','(en castellano)')],F4([L('Küyen','Chonglayay. Ka mollfüñ niey fewla, fey müten.','No se va a apagar. Ahora lleva otra sangre, nada más.')]),[
  L(V,'Sin mí, se mueren de sed. ¡Yo soy el que cuida!','(en castellano)')],F4([L('Kallfüray','Allkütulaymi. Fewla femngechi pin: allkütunge.','Usted no escuchó. Ahora se lo digo así: escuche.')]),[
  Object.assign(L('Mongelechi ruka','SEÑOR VARELA. DETECTO UNA AMENAZA. INICIO PROTOCOLO: TODO.',TSP),{fx:()=>{tRoar();fade=16}})]),
  ()=>startBattle(['tlongko'],{boss:1,tower:'tlongko',lv:[22,4],after:()=>tSit()}))}
MAPS.c9_corazon.ents=MAPS.c9_corazon.ents.filter(e=>!(e.party&&e.party[0]==='varela'));
{const old=c9Console;c9Console=function(){const f=S.flags;if(f.c9_ready&&!f.free9){if(!f.t_rise)return tRise();return say([L('','Mongelechi ruka! Ascensor nülaley.','La torre viva. El ascensor está abierto.')],tLift)}
  if(f.free9)return say([L('','Piuke ñochi trekay. Mollfüñ reke, ko reke.','El Corazón late despacio. Como la sangre, como el agua.')],()=>choose({m:'Wente püle amuaiñ?',es:'¿Subimos a la torre, que ahora es un cerro?'},[{m:'May.',g:gl('Sí'),v:1},{m:'No.',g:gl('No'),v:0}],v=>{if(v){f.t_c1=f.t_c2=f.t_c3=1;tLift()}},true,true));
  return old.apply(this,arguments)}}
{const old=openChest2;openChest2=function(x,y,what){const T9={t_ch1:()=>{S.items.lawen+=5;S.items.mudai+=3;return L('','Kechu lawen ka küla mudai!','Cinco lawen y tres mudai.')},t_ch2:()=>{S.items.merken+=5;S.items.kofke+=5;return L('','Kechu merkeñ ka kechu kofke!','Cinco merkeñ y cinco panes.')},t_ch3:()=>{S.items.lawen+=5;S.items.charki+=5;return L('','Kechu lawen ka kechu charki!','Cinco lawen y cinco charki.')}};
  if(T9[what]){sfx('lvl');return say([T9[what]()])}return old(x,y,what)}}

/* ============================================================ the battles ============================================================ */
const TCAM={twun:2406-152,tponon:1838-152,tnge:1158-152,tlongko:282-152,roof:-112},TALT={twun:.06,tponon:.36,tnge:.64,tlongko:.94,roof:1};
function towerBattleBG(c){const k=B.tk||B.o.tower,tt=TCAM[k];if(B.tc===undefined){B.tc=tt+190;B.ta=TALT[k]}B.tc+=(tt-B.tc)*(k==='roof'?.018:.045);B.ta+=(TALT[k]-B.ta)*.02;const y=B.tc,e=B.en[0];
 tSky(c,B.ta,0,k==='tlongko'||k==='roof');tBody(c,y,112,{skip:k==='roof'?null:k,pose:k==='roof'?{tlongko:1}:null,green:null});if(k==='roof')tGreen(c,y,112,0,282,1,.7);
 if(y+LH>TH-8){R(c,0,TH-y-8,LW,LH,'#1c222c');R(c,0,TH-y-8,LW,2,'#4a5668')}
 if(k!=='roof'){const b=Math.sin(frame/38)*1.4;c.save();c.translate(0,b);for(const x of [174,250]){R(c,x,0,3,112,'#0a0c14');R(c,x+1,0,1,112,'#a0b4c4')}                                     /* the hanging platform of the window cleaners */
   for(let i=0;i<9;i++)R(c,172+i*10,90,2,20,'#4a5a6c');R(c,166,88,LW,4,'#0a0c14');R(c,166,89,LW,2,'#a0b4c4');R(c,162,108,LW,58,'#0a0c14');R(c,164,110,LW,46,'#4e5c68');for(let i=0;i<10;i++)for(let j=0;j<5;j++){R(c,168+i*10,113+j*9,7,4,'#2c363e');R(c,168+i*10,117+j*9,7,1,'#7a8a96')}R(c,164,156,LW,9,'#e0b448');for(let i=0;i<8;i++){c.fillStyle='#181e2c';c.beginPath();c.moveTo(170+i*13,156);c.lineTo(176+i*13,156);c.lineTo(171+i*13,165);c.lineTo(165+i*13,165);c.fill()}R(c,162,165,LW,3,'#0a0c14');c.restore()}
 else{const q=Math.max(0,Math.min(1,1-(y-tt)/200)),Y=(1-q)*120;c.save();c.translate(0,Y);ell(c,128,150,150,40,'#0a0c14');ell(c,128,147,148,38,'#66707c');ell(c,128,143,146,36,'#a8b4ba');for(const [r,w,col] of [[112,4,'#e0b448'],[98,1.6,'#f4f8f4']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(120,143,r,r*.26,0,0,7);c.stroke()}R(c,100,132,7,22,'#dce4e4');R(c,132,132,7,22,'#dce4e4');R(c,106,140,27,5,'#dce4e4');c.restore()}
 if(k==='tlongko'||k==='roof')for(let i=0;i<30;i++)R(c,(i*53+frame*3)%LW,(i*37+frame*7)%178,1,5,'rgba(190,214,255,.32)')}
/* somebody is in its mouth, or caught in its gaze */
{const old=nextActor;nextActor=function(){const h=B&&B.hold;if(h){const e=B.en.find(e=>e.t===h.by);if(!e||e.dead||e.hp<=0||e.shield<h.sh||!S.pm[h.id]||S.pm[h.id].hp<=0){B.hold=null}else if(B.queue)B.queue=B.queue.filter(x=>x!==h.id)}return old.apply(this,arguments)}}
{const old=ppos;ppos=function(id){const p=old.apply(this,arguments);if(B&&B.hold&&B.hold.id===id&&B.hold.by==='twun'){return {x:104,y:128}}return p}}
const tHold=(e,ls,m,es)=>{const al=S.party.filter(x=>S.pm[x].hp>0);if(al.length<2||B.hold)return false;const id=al[rnd(al.length)];ls.push(Object.assign(L('',m(mName(id)),es(mName(id))),{fx:()=>{B.hold={id,by:e.t,t:2,sh:e.shield};e.lunge=16;B.shake=12;sfx('hurt')}}));return true};
const tFree=(e,ls,m,es,dmg)=>{const h=B.hold;if(!h||--h.t>0)return;const id=h.id;ls.push(Object.assign(L('',m(mName(id)),es(mName(id))),{fx:()=>{B.hold=null;if(dmg){const p=S.pm[id];p.hp=Math.max(1,p.hp-dmg);p.hitT=16}sfx('door')}}))};
Object.assign(SBA,{
 twun(e,T,ls){tFree(e,ls,n=>'Ptu! '+n+' tripatuy.',n=>'¡Ptu! La boca escupe a '+n+'.',8);if(B.turn%3===1&&tHold(e,ls,n=>'Fütra Wün '+n+' lümüfi!',n=>'¡La boca se traga a '+n+'! (Un buen weupin la hace abrirse.)'))return true;
  if(B.turn%4===2)return sbAll(e,T,.85,'Fütra Wün mew fentren papel tripay!','¡De la boca sale un ventarrón de contratos!',ls)},
 tponon(e,T,ls){const t=B.turn%4;if(t===1){const n=Math.min(2,S.sp||0);S.sp-=n;B.air=1;return sbHeal(e,16,'Fütra Ponon kom kürüf neyüy...','Los pulmones toman todo el aire'+(n?' (y '+n+' de newen)':'')+'. ¡Va a soplar!',ls,'#d8f0f4')}
  if(t===2)return sbAll(e,T,1.2,'Fütra Ponon pimuy!','¡Los pulmones soplan! Todos se aferran al andamio.',ls)},
 tnge(e,T,ls){tFree(e,ls,n=>n+' ka nengümi.',n=>n+' se mueve otra vez.');if(B.turn%3===1&&tHold(e,ls,n=>'Fütra Nge '+n+' lelifi. Nengümüwelay!',n=>'El ojo mira fijo a '+n+': no se puede mover. (Un buen weupin lo hace parpadear.)'))return true;
  if(B.turn%4===3)return sbAll(e,T,.95,'Fütra Nge ñi kelü pelom kom lüpümi!','¡La luz roja del ojo los quema a todos!',ls)},
 tlongko(e,T,ls){tFree(e,ls,n=>n+' ka nengümi.',n=>n+' se mueve otra vez.');const t=B.turn%5;
  if(t===1){B.c9h=B.c9h||0;const h=C9HELP[B.c9h++%4];ls.push(Object.assign(L('',h[0],h[1]),{fx:()=>h[2](e)}))}
  if(t===2)return sbAll(e,T,1.05,'Fütra Longko wirarüy! Kom ruka nengümi!','¡La cabeza grita! ¡Tiembla el edificio entero!',ls);
  if(t===3&&tHold(e,ls,n=>'Fütra Longko '+n+' lelifi. Nengümüwelay!',n=>'La cabeza mira fijo a '+n+': no se puede mover.'))return true;
  if(t===4)return sbHeal(e,22,'Fütra Longko ka kiñe trokiñ iy.','La cabeza se come otro piso (recupera 22).',ls,'#90f8d8')}});
Object.assign(BOSSARG,{
 twun:[{m:'SU OPINIÓN ES IMPORTANTE PARA NOSOTROS.',es:TSP,o:[{m:'Dungu müten elukeeymew; allkütukelaymi.',es:'Tú solo hablas; no escuchas.',ok:1},{m:'Chaltu may!',es:'¡Gracias!',re:'GRACIAS POR SU PREFERENCIA.',reEs:TSP},{m:'Tañi opinion nielan.',es:'No tengo opinión.',re:'OPINIÓN REGISTRADA.',reEs:TSP}]},
  {m:'SOMOS UNA GRAN FAMILIA.',es:TSP,o:[{m:'Reñma ilekelay ñi pu che.',es:'Una familia no se come a su gente.',ok:1},{m:'Iñche ka reñma nien.',es:'Yo también tengo familia.',re:'TRÁIGALA. HAY ESPACIO.',reEs:TSP},{m:'Fütra reñma!',es:'¡Qué familia más grande!',re:'Y SEGUIMOS CRECIENDO.',reEs:TSP}]}],
 tponon:[{m:'ESTE AIRE ESTÁ FILTRADO. EL DE AFUERA ES PELIGROSO.',es:TSP,o:[{m:'Wekun kürüf kom che ngey. Tüfa weñeel.',es:'El viento de afuera es de todos. Este es robado.',ok:1},{m:'Llükan.',es:'Tengo miedo.',re:'RESPIRE CON NOSOTROS.',reEs:TSP},{m:'Wütren.',es:'Tengo frío.',re:'VEINTIÚN GRADOS. SIEMPRE.',reEs:TSP}]},
  {m:'SIN NOSOTROS, NADIE RESPIRA.',es:TSP,o:[{m:'Kuyfi neyükefuiñ, eymi ngenolu.',es:'Respirábamos desde antes, cuando tú no existías.',ok:1},{m:'Feley.',es:'Así es.',re:'EXCELENTE. INHALE.',reEs:TSP},{m:'Neyülayaiñ!',es:'¡No respiraremos!',re:'ESPERAMOS.',reEs:TSP}]}],
 tnge:[{m:'LO SÉ TODO DE USTEDES. TENGO SUS DATOS.',es:TSP,o:[{m:'Tañi üy nieymi, welu iney ngen kimlaymi.',es:'Tienes mi nombre, pero no sabes quién soy.',ok:1},{m:'Ellkawan.',es:'Me voy a esconder.',re:'LA VEO.',reEs:TSP},{m:'Chem müley fey mew?',es:'¿Qué hay ahí?',re:'TÉRMINOS Y CONDICIONES. CUATROCIENTAS PÁGINAS.',reEs:TSP}]},
  {m:'EL QUE NADA HACE, NADA TEME.',es:TSP,o:[{m:'Eymi kay? Iney leliaeymew?',es:'¿Y tú? ¿Quién te mira a ti?',ok:1},{m:'Chem no rume femlan.',es:'Yo no hice nada.',re:'ESO DICEN TODOS.',reEs:TSP},{m:'Umawnge!',es:'¡Duérmete!',re:'NUNCA DUERMO.',reEs:TSP}]}],
 tlongko:[{m:'CRECER. CRECER. CRECER.',es:TSP,o:[{m:'Aliwen ka tremkey, welu kimi chumül tuwael.',es:'El árbol también crece, pero sabe cuándo parar.',ok:1},{m:'Chew puwaymi?',es:'¿Hasta dónde vas a llegar?',re:'MÁS ARRIBA.',reEs:TSP},{m:'Iñche ka tremay!',es:'¡Yo también voy a crecer!',re:'CONTRATADA.',reEs:TSP}]},
  {m:'YO SOY EL FUTURO.',es:TSP,o:[{m:'Wüle ñi pu che mew müley, ruka mew no.',es:'El mañana está en los que vienen, no en un edificio.',ok:1},{m:'Futuro kimlan.',es:'No conozco el futuro.',re:'SE LO VENDEMOS.',reEs:TSP},{m:'Fücha ruka ngeymi.',es:'Eres un edificio viejo.',re:'REMODELADO.',reEs:TSP}]},
  {m:'NADIE PUEDE VIVIR SIN MÍ.',es:TSP,o:[{m:'Eymi iñchiñ mew mongeleymi. Iñchiñ eymi mew no.',es:'Tú vives de nosotros. Nosotros no vivimos de ti.',ok:1},{m:'Feley ka...',es:'Puede ser...',re:'FIRME AQUÍ.',reEs:TSP},{m:'Layaymi!',es:'¡Te vas a morir!',re:'IMPOSIBLE. TENGO SEGURO.',reEs:TSP}]}]});
const tW=e=>{e.wild=1};Object.assign(WEND,{
 twun:{on:tW,l:[['Fütra Wün nülay, ka nürüfwelay.','La boca se abre, y ya no se cierra.'],['Kopiwe püray foro mew. Kom che tripay!','El copihue sube por los dientes. ¡Salen todos!']]},
 tponon:{on:tW,l:[['Fütra Ponon ñochi pimuy. Kom kürüf tripay.','Los pulmones soplan despacio. Sale todo el viento.'],['Küna ka foki tremi foro püle.','Crecen pastos y enredaderas por las costillas.']]},
 tnge:{on:tW,l:[['Fütra Nge kiñe külleñu nieyey... ka nürüfi.','Al ojo grande se le cae una lágrima... y se cierra.'],['Üñüm dañetuy fey mew.','Los pájaros hacen nido ahí.']]}});
const TLONG=[['Fütra Longko ñüküfi. Kom ventana chongi.','La cabeza se calla. Se apagan todas las ventanas.'],['Welu wente mew kiñe wentru petu witraley.','Pero arriba todavía hay un hombre de pie.']];
/* the head falls silent, the view climbs over it, and Varela is waiting: no pause, no victory yet */
{const old=bossStage;bossStage=function(cb){const fb=B.en.find(e=>e.t==='tlongko'&&e.dead&&!e.taken);if(!fb)return old.apply(this,arguments);
  fb.taken=1;fb.dead=false;fb.hp=0;fb.wild=1;B.hold=null;B.shake=14;tRoar();
  say(TLONG.map(([m,es],i)=>Object.assign(L('',m,es),{fx:()=>{sfx(i?'lvl':'cast')}})),()=>{fb.dead=true;fb.fadeT=0;B.en=[fb];B.tk='roof';playSong('longko');
   say([Object.assign(L('Kuku','Pu lamngen! Iñchiñ ka pürayiñ! Kom lof tüfa mew müley!','¡Lamngen! ¡Nosotros también subimos! ¡Todos los lofs están aquí!'),{fx:()=>{for(const id of S.party){const m=S.pm[id];m.hp=Math.max(m.hp,Math.round(maxHP(id)*.8))}S.sp=Math.min(SPMAX,(S.sp||0)+2);sfx('heal');B.flash=8}}),L('Alejandro Varela','Entonces lo haré yo mismo. Como siempre.','(en castellano)')],()=>{
     const v=mkEnemy('varela');B.en=[v];relabel();B.argI=0;B.turn=0;B.shHint=0;B.c9h=0;B.intro=24;sfx('enc');B.shake=10;newRound()})})}}
{const old=startBattle;startBattle=function(p,o){const r=old.apply(this,arguments);if(o&&o.tower)playSong('longko');return r}}

/* ============================================================ it sits down ============================================================ */
function tSit(){const f=S.flags;loadMap('t_longko',10,12,true);
 tFilm([
  {t:70,fx:()=>{tone('sawtooth',60,36,1.6,.3)},draw:c=>tClose(c,60,{dead:1,pose:{tlongko:3}},1,.05,1),say:[L('','Mongelechi ruka llangküy? No... Anüy.','¿Se cae la torre viva? No... Se sienta.')]},
  {t:560,fx:()=>{sfx('heal')},draw:(c,q)=>tClose(c,60+(TH-LH+10-60)*tEase(q),{dead:1,pose:{tlongko:1},green:[0,TH,.35+.65*q]},1-tEase(q)*.94,.15+.85*q,0),say:[L('','Kom ventana mew mawida choyüy. Pu küdawfe tripay, ñi reñma üngümeyew.','De cada ventana brota monte. Los trabajadores salen: los esperan sus familias.')]},
  {t:420,fx:()=>{AU.name=null;playSong('epew');sfx('lvl')},draw:(c,q)=>{const h=Math.max(0,q-.28)/.72;tWide(c,1-.62*tEase(h),1,Math.min(1,.25+2.4*q),1,tEase(h))},say:[L('','Antü tripay. Mongelechi ruka wingkul ngetuy.','Sale el sol. La torre viva se vuelve cerro.')].concat(F4([L('Nawel','Ka kiñe wingkul Wallmapu mew.','Un cerro más en Wallmapu.')]))}],
  ()=>postBoss9({}),'intro')}

/* ============================================================ music: the climb, and the head ============================================================ */
{const bar=(...a)=>a.join(' | '),ch=n=>Array(12).fill(n).join(' ');
SONGS.torre=mkSong({bpm:126,loop:1,ch:[
 {w:'triangle',v:.5,t:bar('E2 - E3 - E2 - E3 -','E2 - E3 - E2 - B2 -','C2 - C3 - C2 - C3 -','D2 - D3 - D2 - D#3 -','E2 - E3 - E2 - E3 -','G2 - G3 - G2 - G3 -','A2 - A3 - A2 - A3 -','B2 - B3 - B2 - B3 -')},
 {w:'square',v:.045,t:bar('E4 G4 B4 G4 E4 G4 B4 G4','E4 G4 B4 G4 E4 G4 B4 E5','E4 G4 C5 G4 E4 G4 C5 G4','F#4 A4 D5 A4 F#4 A4 D#5 A4','G4 B4 E5 B4 G4 B4 E5 B4','G4 B4 D5 B4 G4 B4 D5 G5','A4 C5 E5 C5 A4 C5 E5 A5','B4 D#5 F#5 D#5 B4 D#5 F#5 B5')},
 {w:'sawtooth',v:.05,t:bar('E4 - - - - - - -','G4 - - - F#4 - - -','E4 - - - C4 - - -','D4 - - - D#4 - - -','B4 - - - - - A4 -','G4 - - - B4 - - -','C5 - - - B4 - A4 -','B4 - - - - - - -')},
 {inst:'trutruka',w:'sawtooth',v:.055,t:bar('. . . . . . . .','. . . . . . . .','. . . . . . . .','B3 - E4 - - - - -','. . . . . . . .','. . . . . . . .','. . . . . . . .','B3 - E4 - B3 - E4 -')},
 {d:1,v:.42,t:bar('K . . . k . . .','K . . k k . . .','K . . . k . . .','K . k . k . k .')}]});
SONGS.longko=mkSong({bpm:218,loop:1,ch:[
 {w:'sawtooth',v:.08,dist:1,chug:1,t:bar(ch('E2'),ch('E2'),ch('F2'),ch('E2'),ch('C2'),ch('D2'),ch('A2'),'B2 B2 B2 B2 B2 B2 B2 B2 C3 C3 D#3 D#3')},
 {w:'square',v:.075,t:bar('E5 - - G5 - - B5 - - G5 - -','E5 - F5 - E5 - B4 - - - - -','F5 - - A5 - - C6 - - A5 - -','G5 - F5 - E5 - B4 - - - - -','E5 - - G5 - - C6 - - B5 - -','A5 - - F#5 - - D5 - - F#5 - -','E5 - - A5 - - C6 - B5 A5 - -','B5 - - - - - D#5 - F#5 B5 - -')},
 {w:'triangle',v:.36,t:bar('E4 - - - - - - - - - - -','B3 - - - - - - - - - - -','C4 - - - - - F4 - - - - -','E4 - - - - - B3 - - - - -','G4 - - - - - - - - - - -','F#4 - - - - - - - - - - -','A4 - - - - - E4 - - - - -','D#4 - - - - - F#4 - - - - -')},
 {inst:'trutruka',w:'sawtooth',v:.075,t:bar('E4 - - - - - B3 - - - - -','E4 - - - - - B3 - - - - -','. . . . . . . . . . . .','E4 - - - - - B3 - - - - -','. . . . . . . . . . . .','. . . . . . . . . . . .','E4 - - - - - B3 - - - - -','E4 - B3 - E4 - B3 - E4 - B3 -')},
 {inst:'pifilka',w:'square',v:.04,t:bar('. . . . . . . . . . . .','. . . . . . E6 D6 . . . .','. . . . . . . . . . . .','E6 D6 . . . . E6 D6 . . . .','. . . . . . . . . . . .','E6 D6 . . . . E6 D6 . . . .','. . . . . . . . . . . .','E6 D6 . . . . E6 D6 . . . .')},
 {d:1,v:.62,t:bar('K . . u . . K . . u . .','K . . u . . K . u K . u','K . . u . . K . . u . .','K . u K . u K u K u K u')},
 {d:1,v:.5,t:bar('k . k k . k k . k k . k','k . k k . k k . k k . k','k . k k . k k . k k . k','k k k k k k k k k k k k')}]})}
