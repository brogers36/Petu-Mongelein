/* ============================================================
   MONGELECHI RUKA · THE LIVING TOWER (Dec 25, 2026)
   Brandon: "the final battle needs to be much more epic. It needs to be a tower climb but through a corporate skyscraper, but that's alive".
   When the party decides who holds the key, Varela runs up into his tower and wakes it.  For thirty years it has drunk water, wind, light and
   words, and now it is alive: a mouth for a lobby, lungs for air conditioning, eyes for cameras, a head for a board room.  It is a machine full
   of stolen life; never a ngen, a wekufü or a person.  Each floor is a living organ with its own rule, each organ is a boss fought where it
   stands, on that same floor, and between them the party climbs the outside while the tower shakes itself and somebody shouts which side is safe.
     t_wun     Wün, the mouth     teeth that open and close; five workers asleep, woken by what their surnames mean     boss twun
     t_ponon   Ponon, the lungs   the tower breathes: hide when it blows, run when it draws in; four stolen winds       boss tponon
     t_nge     Nge, the eyes      do not be seen; three eyes that ask for a number and get a name, a place, a family     boss tnge
     t_longko  Longko, the roof   Varela; then the head, and he after it, with no pause                                 bosses tlongko, varela
                    fought in the eye of the storm, over the clouds
   At the end it does not fall on anybody: it sits down and becomes a hill.
   Flags: t_rise, t_w0..4 / t_wun, t_c1, t_v0..3 / t_ponon, t_c2, t_e0..2 / t_nge, t_c3; free9 as before.
   Every line of Mapudungun is a draft for review (docs/review_all.xlsx, tab 29).  Art: Brandon's, art/tower/sheets, cut by tools/tower_art.py.
   ============================================================ */
Object.assign(ET,{
 twun:{name:'Fütra Wün',hp:1000,atk:39,xp:260,gold:[120,120],boss:1,bs:98,machine:1,shield:2,wall:1},
 tponon:{name:'Fütra Ponon',hp:1080,atk:39,xp:280,gold:[120,120],boss:1,bs:98,machine:1,shield:2,wall:1},
 tnge:{name:'Fütra Nge',hp:1150,atk:41,xp:300,gold:[120,120],boss:1,bs:98,machine:1,shield:2,wall:1},
 tlongko:{name:'Fütra Longko',hp:1300,atk:41,xp:350,gold:[200,200],boss:1,bs:98,machine:1,shield:3,wall:1}});
const TSP='(por los altoparlantes, en castellano)';

/* ============================================================ the tower itself ============================================================ */
const tImg=u=>{const i=new Image();i.src=u;return i},tSet=o=>{const r={};for(const k in o)r[k]=tImg(o[k]);return r},TIM=tImg(TOWERART.strip),TGLW=tImg(TOWERART.glow),TO=tSet(TOWERART.obj),TGX=tSet(TOWERART.gr),TSC=tSet(TOWERART.sc);
const tOk=i=>i&&i.complete&&i.naturalWidth;
function tObj(c,k,x,y,s){const i=TO[k];if(!tOk(i))return;const w=i.naturalWidth/2*(s||1),h=i.naturalHeight/2*(s||1);c.drawImage(i,Math.round((x-w/2)*2)/2,y-h,w,h)}
const TH=2420,TORG={tlongko:282,tnge:1158,tponon:1838,twun:2406},TFL={tlongko:'free9',tnge:'t_nge',tponon:'t_ponon',twun:'t_wun'};     /* where each organ stands (its lower edge) */
function tHalf(y){const h=TOWERART.half,q=Math.max(0,Math.min(h.length-1.001,y/20)),i=Math.floor(q);return y<272?72:h[i]+(h[i+1]-h[i])*(q-i)}
const tSway=(y,a)=>Math.sin(y/95+frame/46)*1.7*a+Math.sin(y/37-frame/29)*.5*a;
/* the sky at a height: 0 = the foot of the mountains, 1 = the roof; dawn 0..1 */
const TPX=-Math.round((400-LW)/2);
function tSky(c,alt,dawn,storm){const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t)),rgb=a=>'rgb('+a.join()+')',y0=Math.round(alt*176*2)/2;
 const g=c.createLinearGradient(0,y0-190,0,y0+2);g.addColorStop(0,rgb(mix([7,9,30],[84,128,190],dawn)));g.addColorStop(1,rgb(mix([36,36,68],[152,165,188],dawn)));c.fillStyle=g;c.fillRect(0,0,LW,LH);
 if(tOk(TSC.plate)&&dawn<1)c.drawImage(TSC.plate,TPX,y0,400,225);if(tOk(TSC.day)&&dawn>0){c.globalAlpha=dawn;c.drawImage(TSC.day,TPX,y0,400,225);c.globalAlpha=1}
 const st=alt*(1-dawn);for(let k=0;k<70*st;k++)if((frame+k*23)%140<122)R(c,(k*67+11)%LW,(k*41)%Math.max(20,y0+40),1,1,k%6?'#c8d4ff':'#ffffff');
 if(dawn>.1&&alt>.3){ell(c,40,96,34,34,'rgba(255,240,190,'+.16*dawn+')');ell(c,40,96,13,13,'#fff6d8')}else if(alt>.3&&dawn<=.1){ell(c,226,30,11,11,'#dfe6f4');ell(c,231,27,10,10,'#10143a')}
 if(alt>.32){const a=Math.min(1,(alt-.32)*3),yc=150+alt*42;for(let k=0;k<22;k++){const x=((k*47+frame*(.08+(k%3)*.05))%(LW+90))-45,y=yc+(k%4)*9+Math.sin(k)*4;ell(c,x,y,30+(k%3)*9,8+(k%2)*4,'rgba('+mix(k%4<2?[196,204,232]:[150,162,206],[255,244,226],dawn).join()+','+.32*a+')')}}
 if(storm){const f=(frame%230);if(f<5||(f>9&&f<13)){c.fillStyle='rgba(220,232,255,.34)';c.fillRect(0,0,LW,LH);let x=30+((frame/230|0)*71)%200,y=0;c.strokeStyle='#ffffff';c.lineWidth=1.6;c.beginPath();c.moveTo(x,y);while(y<130){y+=11;x+=(h2(y,frame/230|0,501)-.5)*24;c.lineTo(x,y)}c.stroke()}}}
/* bushes, copihue and creepers on what has already let go; they are always in the same place */
function tGreen(c,top,cx,y0,y1,s,gr){const a=Math.max(y0,top-14),b=Math.min(y1,top+LH+14);for(let y=Math.ceil(a/7)*7;y<b;y+=7)for(let k=0;k<4;k++){const r=h2(y,k,511);if(r>.62*gr)continue;const u=h2(y,k,512)*2-1,e=Math.sign(u)*Math.pow(Math.abs(u),.6),x=cx+e*(tHalf(y)+3)+tSway(y,1),Y=y-top,n=Math.floor(h2(y,k,514)*3);
   if(k===0){const l=8+h2(y,k,515)*18;for(let q=0;q<l;q+=3)ell(c,x+Math.sin(q*.6+y)*1.6,Y+q,1.7,1.4,q%2?'#3f6a2a':'#5d8a38')}
   tObj(c,'leaf'+n,x,Y+6);if(r<.13)for(let q=0;q<3;q++){const X=x-5+q*4.6,Z=Y+1+h2(y,q,516)*4;ell(c,X,Z,1.7,2.3,'#4a0d12');ell(c,X-.2,Z-.3,1.2,1.7,'#c22a30')}}}
/* the body, in thin slices so that it breathes and sways; o: skip (an organ drawn by somebody else), pose {organ: frame}, s scale, green [y0,y1,growth] */
function tBody(c,top,cx,o){o=o||{};const s=o.s||1,sl=s<.5?20:8;if(!tOk(TIM))return;const y0=Math.max(224,Math.floor(top/sl)*sl);
 for(let y=y0;y<Math.min(TH,top+LH/s+sl);y+=sl){const w=95*(1+.012*Math.sin(y/150-frame/34)),h=Math.min(sl,TH-y);c.drawImage(TIM,0,y*2,380,h*2,cx+(tSway(y,1)-w)*s,(y-top)*s,w*2*s,h*s+(s<1?.4:0))}
 if(!o.dead){if(tOk(TGLW)){c.save();c.globalCompositeOperation='lighter';for(let y=y0;y<Math.min(TH,top+LH+sl);y+=4){let p=0;for(let k=0;k<3;k++){const d=((y+frame*1.7+k*97)%291)-145;p=Math.max(p,Math.exp(-d*d/420))}if(p<.06)continue;const w=95*(1+.012*Math.sin(Math.floor(y/sl)*sl/150-frame/34));c.globalAlpha=p*.85;c.drawImage(TGLW,0,y,190,4,cx+tSway(Math.floor(y/sl)*sl,1)-w,y-top,w*2,4)}c.restore()}      /* light runs up the pipes */
  for(let i=0;i<TOWERART.win.length;i++){const [x,y,w,h]=TOWERART.win[i];if(y<top-20||y>top+LH||h2(i,(frame+i*37)>>6,521)>.3)continue;R(c,cx-95+x+tSway(y,1),y-top,w,h,'rgba(8,18,30,.82)')}}     /* and the windows blink */
 for(const t in TORG){if(o.skip===t)continue;const b=TORG[t],Y=(b-top)*s;if(Y<-10||Y>LH+190*s)continue;const done=S.flags[TFL[t]]||o.dead,X=cx+tSway(b,1)*s;
   if(t==='tlongko'){const hf=done&&!(o.pose&&o.pose[t]===3)?4:o.pose&&o.pose[t]!==undefined?o.pose[t]:Math.floor(frame/40+b)%5?0:1,hi=TO['head'+hf];if(tOk(hi)){const w=hi.naturalWidth/2*s,h=hi.naturalHeight/2*s;c.drawImage(hi,X-(TOWERART.headx[hf]+hi.naturalWidth/4)*s,Y-h,w,h)}continue}
   const ei=done&&!(o.pose&&o.pose[t]===3)&&endIm(t);
   if(ei){const d=ENDART[t],z=s/2;c.drawImage(ei,2*d.w,2*d.h,d.w,d.h,Math.round((X-d.w*z/2)*2)/2,Y-d.h*z+1,d.w*z,d.h*z);continue}
   const fr=o.pose&&o.pose[t]!==undefined?o.pose[t]:Math.floor(frame/40+b)%5?0:1,cv=enemyCanvas(t,98,fr);if(cv)c.drawImage(cv,Math.round((X-cv.width*s/2)*2)/2,Y-cv.height*s,cv.width*s,cv.height*s)}
 if(o.green)tGreen(c,top,cx,o.green[0],o.green[1],s,o.green[2]);
 else for(const [f,a,b] of [['t_ponon',1700,2240],['t_nge',1030,1640]])if(S.flags[f])tGreen(c,top,cx,a,b,s,.16)}

/* ============================================================ films: the tower wakes, the tower sits down ============================================================ */
/* beats: {t: frames, draw(c,q,f), say: lines, song, fx} ; the picture goes on moving while somebody speaks */
function tFilm(beats,done,song){let i=0,f=0,wait=0;const go=()=>{i++;f=0;wait=0;if(i>=beats.length)return endGame(done);const b=beats[i];if(b.fx)b.fx()};
 playGame({song,a(){f+=30},quit(){f+=9999},tick(){const b=beats[i];if(!b)return;this.t++;f++;if(f>=b.t&&!wait){wait=1;if(b.say)say(b.say,go);else go()}},
  draw(c){const b=beats[Math.min(i,beats.length-1)];b.draw(c,Math.min(1,f/b.t),f);if(this.t<20&&i===0)R(c,0,0,LW,LH,'rgba(0,0,0,'+(1-this.t/20)+')');R(c,0,0,LW,12,'#000');R(c,0,LH-12,LW,12,'#000')}});if(beats[0].fx)beats[0].fx()}
const tEase=q=>q*q*(3-2*q);
/* Brandon's two story pictures: the tower breaking out of the mountain, and the hill it becomes */
function tScene(c,k,z,a,dy){const i=TSC[k];if(!tOk(i)||a<=0)return;c.globalAlpha=Math.min(1,a===undefined?1:a);const w=400*z,h=225*z;c.drawImage(i,128-w/2,9-(h-225)*.6+(dy||0),w,h);c.globalAlpha=1}
function tDust(c,n,y){for(let k=0;k<n;k++){const a=((frame*1.1+k*13)%64)/64;ell(c,128+(k-n/2)*(150/n)+Math.sin(k*3)*6,y+6-a*26,6+a*11,4+a*7,'rgba('+(k%2?'176,164,160':'130,120,124')+','+.5*(1-a)+')')}}
function tNight(c,q){const e=tEase(Math.min(1,q/.86)),z=1+.05*q,f=Math.max(0,(q-.84)/.16);c.save();if(q<.9)c.translate(frame%2?1.5:-1.5,frame%3?0:1);R(c,0,0,LW,LH,'#242444');tScene(c,'plate',z);c.save();c.beginPath();c.rect(0,0,LW,199);c.clip();tScene(c,'tower',z,1,(1-e)*196);c.restore();tScene(c,'night',z,f);if(f<1)tDust(c,34,195);c.restore()}
function tHill(c,q){const d=Math.min(1,q/.3),s=tEase(Math.max(0,Math.min(1,(q-.16)/.6))),h=Math.max(0,Math.min(1,(q-.5)/.4));c.save();if(q>.14&&q<.8)c.translate(frame%4<2?.8:-.8,0);tScene(c,'night',1.05);if(d>0){R(c,0,0,LW,LH,'rgba(36,36,68,'+d+')');tScene(c,'plate',1.05,d);R(c,0,0,LW,LH,'rgba(255,196,140,'+.22*d+')');c.save();c.beginPath();c.rect(0,0,LW,199);c.clip();tScene(c,'tower',1.05,1,s*128);c.restore()}tScene(c,'hill',1.05,h);if(q>.12&&q<.9)tDust(c,Math.round(30*Math.min(1,(.9-q)*5)),196);c.restore();
 if(h>.6)for(let k=0;k<9;k++){const x=((frame*.5+k*31)%(LW+40))-20,y=34+(k%4)*13+Math.sin(frame/20+k)*4,w=Math.floor(frame/7+k)%2?2:-1;R(c,x,y,2,1,'#28303c');R(c,x-3,y-w,3,1,'#28303c');R(c,x+2,y-w,3,1,'#28303c')}}
function tClose(c,top,o,alt,dawn,sh){c.save();if(sh)c.translate(frame%2?1.5:-1.5,0);tSky(c,alt,dawn,!dawn);tBody(c,top,128,o);if(top+LH>TH-6){R(c,0,TH-top-6,LW,LH,dawn?'#3a6a34':'#1c222c');R(c,0,TH-top-6,LW,2,dawn?'#7ab850':'#4a5668')}c.restore()}
const tRoar=()=>{sfx('hurt');noiseBurst(.9,.7,420);tone('sawtooth',74,38,1.1,.5)};
function tRise(){const f=S.flags,V='Alejandro Varela';
 tFilm([
  {t:300,fx:()=>{sfx('drag');noiseBurst(1.6,.5,300)},draw:(c,q)=>tNight(c,q),say:[L('','Mawida trafoy! Wingkul mew kiñe fütra ruka tripay!','¡Se abre la cordillera! ¡Del cerro sale un edificio enorme!'),L(V,'Sesenta pisos. Treinta años bebiendo agua, viento, luz y palabras. ¿Creían que era solo un edificio?',TSP)]},
  {t:330,fx:()=>tone('sawtooth',52,60,2.4,.4),draw:(c,q,F)=>tClose(c,2196-1990*tEase(q)-110,{pose:{twun:F%50<25?0:2,tponon:F%64<32?0:1,tnge:F%90<8?1:0,tlongko:1}},tEase(q),0,0),say:F4([L('Rayen','Neyüley! Ruka neyüley!','¡Respira! ¡El edificio respira!'),L('Küyen','Kom weñeel ponwi mongeley. Ngen no tüfa: makina müten, kom kakelu ñi mongen mew.','Todo lo robado vive adentro. Esto no es un ngen: es solo una máquina, llena de la vida de los demás.')])},
  {t:50,draw:c=>tClose(c,88,{pose:{tlongko:1}},1,0,0)},{t:80,fx:()=>{sfx('cast')},draw:c=>tClose(c,88,{pose:{tlongko:0}},1,0,0)},
  {t:80,fx:tRoar,draw:c=>tClose(c,88,{pose:{tlongko:2}},1,0,1),say:[L('Mongelechi ruka','BIENVENIDOS. SU VIDA ES IMPORTANTE PARA NOSOTROS.',TSP)].concat(F4([L('Nawel','Rume fütra! Chumngechi pürayaiñ?','Es altísima. ¿Cómo vamos a subir?'),L('Kallfüray','Ñochikechi. Kiñe trokiñ, ka kiñe trokiñ. Wente mew müley Varela.','De a poco. Un piso, y otro piso. Varela está arriba.')]),[L('Kuku','Iñchiñ Piuke kuydayaiñ. Eymün püramün!','Nosotros cuidamos el Corazón. ¡Ustedes suban!')])}],
  ()=>{f.t_rise=1;persist();tEnter('t_wun')},'torre')}

/* ============================================================ the climbers: twelve pictures each, from the sheets of Kuyfi Mapu (tools/climb_art.py)
   0-3 up · 4-7 sideways to the left · 8 holding on · 9 looking back · 10 struck · 11 slipping ============================================================ */
const TCI={};for(const k in CLIMBART)TCI[k]=tImg(CLIMBART[k].s);
function tClimber(c,id,x,y,o){const a=CLIMBART[id],i=TCI[id];if(!a||!tOk(i))return drawChar(c,MEMBERS[id].look,Math.round(x-9),Math.round(y-16),'up',o.mv?Math.floor(frame/7)%4:0);
 const s=Math.floor(o.st/7)%4,f=o.fall?11:o.hit?10:o.brace?8:o.d==='left'||o.d==='right'?4+s:o.d==='down'?3-s:o.d==='up'?s:(frame+o.i*70)%260>205?9:8,w=a.w/2,h=a.h/2,X=Math.round(x*2)/2,Y=Math.round((y+(f===8&&!o.brace?Math.sin(frame/24+o.i)*.6:0))*2)/2,flip=o.d==='right'&&!o.fall&&!o.hit;
 c.save();if(flip){c.translate(X,0);c.scale(-1,1);c.translate(-X,0)}c.globalAlpha=.3;ell(c,X+3,Y-13,11,14,'#0a0c18');c.globalAlpha=1;c.drawImage(i,f*a.w,0,a.w,a.h,X-w/2,Y-h,w,h);c.restore()}

/* ============================================================ the climb ============================================================ */
const TCL=[null,{y0:2212,y1:1856,ev:170,k:['shake','side'],alt:[.10,.34]},{y0:1640,y1:1172,ev:150,k:['side','shake','side'],alt:[.38,.62],eyes:5},{y0:1010,y1:334,ev:132,k:['side','shake','side','side'],alt:[.66,1],eyes:9,storm:1,mid:1}];
const TSH={'-1':['Wele püle!','¡A la izquierda!'],1:['Man püle!','¡A la derecha!'],0:['Rangiñ püle!','¡Al medio!'],g:['Nüfinge! Nengümükilnge!','¡Agárrate! ¡No te muevas!']};
function tClimb(n,done){const K=TCL[n],led=TOWERART.led.filter(y=>y<K.y0+8&&y>K.y1-8).sort((a,b)=>b-a),X0=y=>tHalf(y)-13;
 const eyes=[];for(let i=0;i<(K.eyes||0);i++)eyes.push([(h2(i,n,541)*2-1)*46,K.y0-46-(K.y0-K.y1-90)*(i+.5)/K.eyes]);
 const g={song:'pura'+n,x:0,y:K.y0,grip:100,ev:null,cd:150,en:0,last:K.y0,falls:0,inv:0,slip:0,leap:0,tr:[],win:0,help:1,
  fall(){g.falls++;g.y=g.last;g.x*=.5;g.grip=100;g.inv=70;g.ev=null;g.cd=120;g.tr.length=0;sfx('bad');fade=0;B2shake&&sfx('hurt')},
  hit(d,q){if(g.inv>0)return;g.slip=Math.round(d/3);g.grip-=q;g.inv=60;sfx('hurt')},
  a(){if(g.win||g.leap||g.grip<14||g.slip)return;const d=heldDir()||'up';g.leap=12;g.ld=d;g.grip-=15;sfx('move')},
  quit(){endGame(()=>done(false))},
  tick(){g.t++;if(g.win){g.y-=.6;if(--g.win===0)endGame(()=>done(true));return}
   g.x1=g.x;g.y1=g.y;if(g.inv>0)g.inv--;const e=g.ev,shk=e&&e.k==='shake'&&e.t>=70;let dx=0,dy=0;const ease=g.falls>2?.55:1;
   if(g.slip>0){g.slip--;g.y=Math.min(K.y0,g.y+3)}
   else{const v=g.leap?2.3:.44;if(g.leap){g.leap--;const q=DV[g.ld];dx=q[0]*v;dy=q[1]*v}else{dx=((held.right?1:0)-(held.left?1:0))*1.05;dy=((held.down?1:0)-(held.up?1:0))*v}
     if(shk&&(dx||dy)){g.hit(66,34)}else{g.x+=dx;g.y+=dy}}
   g.y=Math.min(K.y0,g.y);const lim=X0(g.y);g.x=Math.max(-lim,Math.min(lim,g.x));const on=led.find(l=>Math.abs(g.y-l)<5)||(g.y>K.y0-6?K.y0:0);
   if(on){g.grip=Math.min(100,g.grip+(dx||dy?.5:1.5));if(on<g.last)g.last=on,sfx('ok')}else g.grip-=(shk?.42:dx||dy?.31:.10)*ease;
   if(g.grip<=0)return g.fall();
   if(!g.tr.length||Math.hypot(g.tr[g.tr.length-1][0]-g.x,g.tr[g.tr.length-1][1]-g.y)>2){g.tr.push([g.x,g.y]);if(g.tr.length>70)g.tr.shift()}
   for(let i=0;i<eyes.length;i++)if((frame+i*61)%220<110&&(frame+i*61)%220>16&&Math.hypot(eyes[i][0]-g.x,eyes[i][1]-g.y+8)<17)g.hit(36,22);
   if(g.y<=K.y1){g.win=50;sfx('lvl');return}
   if(e){e.t++;if(e.k==='shake'){if(e.t===70)tRoar();if(e.t>132)g.ev=null}
     else{const Y=(e.t-e.w)/42;if(e.t===e.w){sfx('drag');noiseBurst(.4,.5,900)}if(Y>=0&&Y<=1){const yy=g.cam+(LH+60)*Y-20;if(Math.abs(yy-g.y)<30&&!tSafe(e.s,g.x))g.hit(72,34)}if(e.t>e.w+46)g.ev=null}if(!g.ev)g.cd=K.ev*(.7+Math.random()*.5)|0}
   else if(--g.cd<=0){const k=K.k[g.en++%K.k.length];g.ev=k==='shake'?{k,t:0}:{k,t:0,w:86-n*6,s:K.mid&&Math.random()<.34?0:Math.random()<.5?-1:1};sfx('trut')}},
  draw(c){const e=g.ev,shk=e&&e.k==='shake'&&e.t>=70,cam=g.cam=Math.max(K.y1-150,Math.min(TH-LH+4,g.y-134)),q=(K.y0-g.y)/(K.y0-K.y1),alt=K.alt[0]+(K.alt[1]-K.alt[0])*Math.max(0,q);c.save();if(shk)c.translate(frame%2?2:-2,frame%3?1:-1);else if(e&&e.k==='shake'&&e.t>30)c.translate(frame%4<2?.5:-.5,0);
   tSky(c,alt,0,K.storm);tBody(c,cam,128,{});
   eyes.forEach(([x,y],i)=>{const Y=y-cam;if(Y<-14||Y>LH+14)return;const t=(frame+i*61)%220,o=t<110?Math.min(1,t/16):t<120?1-(t-110)/10:0,X=128+x+tSway(y,1);tObj(c,o>.45?'eye1':'eye0',X,Y+14.5)});
   const al=S.party,P0=(i)=>{const k=g.tr.length-1-i*13;return g.tr[Math.max(0,k)]||[g.x,g.y]};
   c.strokeStyle='#2a1608';c.lineWidth=2;c.beginPath();c.moveTo(128+g.x+tSway(g.y,1),g.y-cam-10);for(let i=1;i<al.length;i++){const p=P0(i);c.lineTo(128+p[0]+tSway(p[1],1),p[1]-cam-10+i)}c.stroke();c.strokeStyle='#e0b468';c.lineWidth=1;c.stroke();
   for(let i=al.length-1;i>=0;i--){const p=i?P0(i):[g.x,g.y],mv=held.up||held.down||held.left||held.right||g.slip;if(i===0&&g.inv%6>3)continue;const st=(g.st||0)+i*9,dd=g.win?'up':g.leap?g.ld:held.left?'left':held.right?'right':held.up?'up':held.down?'down':null;tClimber(c,al[i],128+p[0]+tSway(p[1],1),p[1]-cam+3+(i===0&&g.slip?rnd(2):0),{i,st,mv,d:mv||g.win||g.leap?dd:null,fall:g.slip>0&&g.inv<44||g.inv>60&&!g.slip,hit:i===0&&g.slip>0,brace:shk||e&&e.k==='shake'&&e.t>40})}
   if(e&&e.k==='side'){const Y=(e.t-e.w)/42;if(e.t>e.w-34&&Y<0)for(const z of tZones(e.s)){c.fillStyle='rgba(10,10,20,'+(.12+.12*Math.sin(frame/3))+')';c.fillRect(z-41,0,82,LH)}                 /* the shadow comes late: the shout comes first */
     if(Y>=0)for(const z of tZones(e.s)){const hk=Math.abs((LH+60)*Y-20-(g.y-cam))<46?'hand1':'hand0',hi=TO[hk],hh=tOk(hi)?hi.naturalHeight/2:140,y0=(LH+60)*Y-98;R(c,z-14,0,28,Math.max(0,y0+2),'#0a0c14');R(c,z-12.5,0,25,Math.max(0,y0+2),'#d09430');for(let k=y0-12;k>-14;k-=14){c.fillStyle='#181e2c';c.beginPath();c.moveTo(z-9,k+9);c.lineTo(z+9,k);c.lineTo(z+9,k+6);c.lineTo(z-9,k+15);c.fill()}tObj(c,hk,z,y0+hh)}
     if(Y>=0)for(let k=0;k<12;k++)for(const z of tZones(e.s))tObj(c,'paper'+k%6,z-40+(k*23)%80,((k*37+e.t*5)%(LH+40))-10)}
   if(K.storm)for(let k=0;k<44;k++){const x=(k*53+frame*3)%(LW+30)-15,y=(k*37+frame*7)%LH;R(c,x,y,1,6,'rgba(190,214,255,.42)')}
   c.restore();
   const T3=e?(e.k==='shake'?TSH.g:TSH[e.s]):null;if(T3&&(e.k==='shake'?e.t<128:e.t<e.w+30)){const p=1+Math.max(0,1-e.t/10)*.4;R(c,46,14,164,glossOn()?34:24,'rgba(8,10,28,.74)');gTxt(T3[0],LW/2,31,frame%16<8?'#ffe860':'#ffffff',Math.round(17*p));if(glossOn())gTxt(T3[1],LW/2,43,'#c8d4f0',10)}
   gBar(c,14,LH-16,84,g.grip/100,g.grip>50?'#60d060':g.grip>25?'#f0c040':'#f05030');gTxt('newen',14,LH-20,'#e8ecff',9,'left');
   const tx=LW-13;R(c,tx-3,28,7,152,'#0a0c14');R(c,tx-2,29,5,150,'#38445a');for(const t in TORG)R(c,tx-3,29+150*TORG[t]/TH-4,7,4,S.flags[TFL[t]]?'#52a23a':'#dc3830');const py=29+150*g.y/TH;R(c,tx-6,py-2,13,4,'#0a0c14');R(c,tx-5,py-1,11,2,'#ffe860');gTxt(String(Math.max(1,Math.round(60*(1-(g.y-280)/(TH-280))))),tx,24,'#ffffff',10);
   if(g.win)gTxt('Püruaiñ!',LW/2,110,'#ffe890',26)}};
 {const ot=g.tick;g.tick=function(){const x=g.x,y=g.y;ot.call(g);g.st=(g.st||0)+Math.min(3,Math.hypot(g.x-x,g.y-y)*2.2)}}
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
const tGateCells=(k,x0,y)=>{for(let x=x0-2;x<x0+7;x++)for(const q of [y,y+1])TV[k][x+','+q]={gate:1}};
{let g=sGrid(25,24,',');for(const y of [17,11,5])for(let x=1;x<24;x++)if(x<9||x>15)g[y][x]='#';[[5,20],[4,14],[20,14],[4,8],[20,8]].forEach(([x,y],i)=>{g[y][x]=g[y][x+1]='V';TV.t_wun[x+','+y]={w:i,p:'desk'};TV.t_wun[(x+1)+','+y]={w:i}});tGateCells('t_wun',10,2);for(let x=0;x<g[0].length;x++)g[1][x]='#';for(let x=8;x<17;x++)g[2][x]=g[3][x]='V';g[21][20]='V';TV.t_wun['20,21']={lift:1};g[3][21]='C';
 sMap('t_wun',{name:'Wün',g:{es:'La boca: el vestíbulo de la torre viva'},lv:[22,4],bg:'torre',song:'torre',region:'corazon9',rows:g.map(r=>r.join('')),arrive:[12,21],chests:{'21,3':'t_ch1'}});
 g=sGrid(25,22,',');for(const [x,y] of [[6,17],[12,17],[18,17],[3,14],[9,14],[15,14],[21,14],[6,11],[12,11],[18,11],[3,8],[9,8],[15,8],[21,8],[7,5],[17,5]]){g[y][x]='V';TV.t_ponon[x+','+y]={p:'pillar'}}[[3,16],[21,11],[4,5],[20,5]].forEach(([x,y],i)=>{g[y][x]='V';TV.t_ponon[x+','+y]={v:i,p:'valve'}});tGateCells('t_ponon',10,2);for(let x=0;x<g[0].length;x++)g[1][x]='#';for(let x=8;x<17;x++)g[2][x]=g[3][x]='V';g[19][20]='V';TV.t_ponon['20,19']={lift:1};g[19][3]='C';
 sMap('t_ponon',{name:'Ponon',g:{es:'Los pulmones: el aire de la torre es viento robado'},lv:[22,4],bg:'torre',song:'torre',region:'corazon9',rows:g.map(r=>r.join('')),arrive:[12,20],chests:{'3,19':'t_ch2'}});
 g=sGrid(27,22,',');for(const [x,y] of [[8,17],[14,16],[20,17],[5,13],[11,14],[17,13],[23,14],[8,10],[13,11],[19,10],[5,7],[11,8],[16,7],[22,8],[9,5],[18,5]]){g[y][x]='V';TV.t_nge[x+','+y]={p:'part'}}[[3,11],[24,11],[4,4]].forEach(([x,y],i)=>{g[y][x]='V';TV.t_nge[x+','+y]={e:i,p:'post'}});tGateCells('t_nge',11,2);for(let x=0;x<g[0].length;x++)g[1][x]='#';for(let x=9;x<18;x++)g[2][x]=g[3][x]='V';g[19][22]='V';TV.t_nge['22,19']={lift:1};g[4][24]='C';
 sMap('t_nge',{name:'Nge',g:{es:'Los ojos: el piso de las cámaras'},lv:[22,4],bg:'torre',song:'torre',region:'corazon9',rows:g.map(r=>r.join('')),arrive:[13,20],chests:{'24,4':'t_ch3'}});
 g=sGrid(21,16,',','~');for(let y=0;y<16;y++)for(let x=0;x<21;x++)if(Math.hypot((x-10)/9.4,(y-8)/6.9)>1)g[y][x]='~';TV.t_longko['16,12']={lift:1};g[12][16]='V';
 sMap('t_longko',{name:'Longko',g:{es:'La cabeza: el techo de la torre, arriba de las nubes'},lv:[22,4],bg:'torre',song:'torre',region:'corazon9',rows:g.map(r=>r.join('')),arrive:[10,13]})}
for(const k of ['t_wun','t_ponon','t_nge']){const m=MAPS[k],up=o=>{const r={};for(const q in o){const [x,y]=q.split(',').map(Number);r[x+','+(y+3)]=o[q]}return r};m.rows=Array(3).fill('#'.repeat(m.w)).concat(m.rows);m.h+=3;MAPROWS[k]=m.rows;m.pad=40;m.arrive=[m.arrive[0],m.arrive[1]+3];m.chests=up(m.chests);TV[k]=up(TV[k])}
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
 const id=k.slice(2),fx=TGX['f_'+id],wx=TGX['w_'+id],ready=tOk(fx)&&tOk(TGX.carpet)&&(k==='t_longko'||tOk(wx));if(!ready)return cv;
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(at(x,y)!=='~'&&at(x,y)!=='#'){c.drawImage(fx,x%8*32,y%8*32,32,32,x*32,y*32,32,32);if(k==='t_wun'&&Math.abs(x-12)<2)c.drawImage(TGX.carpet,(x-11)*32,y%4*32,32,32,x*32,y*32,32,32)}
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(at(x,y)==='#'){const X=x*32,Y=y*32,face=y<m.h-1&&at(x,y+1)!=='#';if(!face){D(X,Y,32,32,'#0e1016');for(let i=0;i<5;i++)D(X+h2(x*5+i,y,557)*28,Y+h2(x,y*5+i,558)*28,4,2,'#1c1e28');if(h2(x,y,559)<.4){c.strokeStyle='#0c1c20';c.lineWidth=7;c.beginPath();c.moveTo(X,Y+h2(x,y,560)*32);c.quadraticCurveTo(X+16,Y+16,X+32,Y+h2(x+1,y,560)*32);c.stroke();c.strokeStyle='#4a7a78';c.lineWidth=4;c.stroke();c.strokeStyle='#82aca4';c.lineWidth=1;c.stroke()}}}
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(at(x,y)==='#'&&y<m.h-1&&at(x,y+1)!=='#'){const tall=at(x,y-1)==='#'&&y>1,hh=tall?66:40;c.drawImage(wx,x%3*32,tall?0:10,32,tall?72:62,x*32,y*32+32-hh,32,hh);if(!tall)D(x*32,y*32+33-hh,32,3,'#e8dccb');D(x*32,y*32+31-hh,32,2,'#0a0c14');D(x*32,y*32+30,32,3,'#0a0c14')}
 for(let y=1;y<m.h;y++)for(let x=0;x<m.w;x++)if(at(x,y)!=='#'&&at(x,y-1)==='#'){const g=c.createLinearGradient(0,y*32,0,y*32+16);g.addColorStop(0,'rgba(0,0,10,.42)');g.addColorStop(1,'rgba(0,0,10,0)');c.fillStyle=g;c.fillRect(x*32,y*32,32,16)}
 if(k==='t_longko'){c.save();c.globalCompositeOperation='source-atop';const cx=10.5*32,cy=8*32;for(const [r,col,w] of [[128,'#e0b448',9],[112,'#f4f8f4',3]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(cx,cy,r,r*.72,0,0,7);c.stroke()}D(cx-44,cy-42,16,84,'#f4f8f4');D(cx+28,cy-42,16,84,'#f4f8f4');D(cx-30,cy-8,60,16,'#e8e6da');c.restore();
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(at(x,y)!=='~'){if(at(x,y+1)==='~'){D(x*32,y*32+26,32,20,'#0a0c14');D(x*32,y*32+26,32,8,'#e8eae0');D(x*32,y*32+34,32,10,'#66707c');D(x*32+13,y*32+26,6,18,'#96a0a6')}if(at(x,y-1)==='~'){D(x*32,y*32,32,3,'#0a0c14');D(x*32,y*32+3,32,4,'#e8eae0')}if(at(x-1,y)==='~')D(x*32,y*32,4,32,'#e8eae0');if(at(x+1,y)==='~')D(x*32+28,y*32,4,32,'#66707c')}}
 return TGR[k]=cv}
const THERE={t_wun:['twun',200],t_ponon:['tponon',200],t_nge:['tnge',216]};                 /* each floor's organ: who, and where its middle is; it stands on y=112 */
function tOrgan(c,cx,cy){const o=THERE[CUR];if(!o||mode==='battle'&&B&&B.mt>=1)return;const [t,x]=o,X=x-cx,Y=112-cy;ell(c,X,Y-1,66,7,'rgba(0,0,10,.4)');
 if((S.flags[TFL[t]]||S.flags.free9)&&mode!=='battle'){const ei=endIm(t),d=ENDART[t];if(ei){c.drawImage(ei,2*d.w,2*d.h,d.w,d.h,X-d.w/4,Y-d.h/2+1,d.w/2,d.h/2);return}}
 const cv=enemyCanvas(t,98,Math.floor(frame/34)%6===5?1:0);if(cv)c.drawImage(cv,Math.round((X-cv.width/2)*2)/2,Y-cv.height+1)}
function tFloor(c,cx,cy){const k=CUR,f=S.flags,free=f.free9;R(c,0,0,LW,LH,'#0a0d16');if(k==='t_longko')tSky(c,1,free?1:0,!free);
 const g=tGround(k),ox=-cx,oy=VY-cy;c.drawImage(g,ox,oy,g.width/2,g.height/2);if(k!=='t_longko')for(let y=16;y<=Math.max(0,oy)+16;y+=16)c.drawImage(g,0,(y/16%2)*32,g.width,32,ox,oy-y,g.width/2,16);
 const beat=Math.max(0,Math.sin(frame/17))*Math.max(0,Math.sin(frame/17-.6));if(k!=='t_longko'&&!free){c.fillStyle='rgba(255,60,50,'+(.10*beat)+')';c.fillRect(0,0,LW,LH)}
 if(k==='t_wun')for(const y of TROW)for(let x=9;x<16;x++){const q=free?0:tTooth(x,y),X=x*T+ox,Y=y*T+oy;R(c,X,Y,T,T,'#4a0c14');R(c,X,Y,T,2,'#9c2830');const h=2+q*7;for(const [u,v,s] of [[0,0,1],[0,T,-1]]){c.fillStyle='#0a0c14';c.beginPath();c.moveTo(X+.5,Y+v);c.lineTo(X+15.5,Y+v);c.lineTo(X+11,Y+v+s*(h+1));c.lineTo(X+5,Y+v+s*(h+1));c.fill();c.fillStyle=q===1?'#ffffff':'#dce4e4';c.beginPath();c.moveTo(X+1.5,Y+v);c.lineTo(X+14.5,Y+v);c.lineTo(X+10.4,Y+v+s*h);c.lineTo(X+5.6,Y+v+s*h);c.fill()}}
 if(k==='t_ponon'){const a=tAir();if(a)for(let i=0;i<34;i++){const v=a===1?5:a===-1?-3.4:-.8,x=(i*47)%LW,y=(((i*31+frame*v)%(LH+30))+LH+30)%(LH+30)-15,l=a===1?16:9;R(c,x,y,1,l,'rgba(214,240,248,'+(a===.3?.25:.55)+')');R(c,x+1,y+2,1,l-5,'rgba(255,255,255,.3)')}}
 if(k==='t_nge'&&!f.t_nge&&!free&&mode!=='battle')for(let i=0;i<TBEAM.length;i++){const q=tBeamOn(i),[x0,y,d]=TBEAM[i],[a,b]=tLane(i),X=x0*T+ox+8,Y=y*T+oy+8;if(q===1){for(const [h,al] of [[8,.16],[5.5,.22],[2.5,.35]]){c.fillStyle='rgba(255,70,50,'+(al+.05*Math.sin(frame/4))+')';c.fillRect((a+(d>0?1:0))*T+ox,Y-h,(b-a-(d>0?1:0)+(d>0?0:0))*T,h*2)}}
   ell(c,X,Y,8.5,8.5,'#0a0c14');ell(c,X,Y,7.4,7.4,'#70849a');ell(c,X,Y,6.4,6.4*Math.max(.1,q),q?'#f4f4ec':'#1a222e');if(q)ell(c,X+d*2.4,Y,3.4,3.4*q,'#dc3830'),ell(c,X+d*3,Y,1.6,1.8*q,'#0a0c14')}
 tOrgan(c,cx,cy);
 if(free&&k!=='t_longko'){c.fillStyle='rgba(70,160,60,.12)';c.fillRect(0,0,LW,LH)}
 if(free){const m=M;for(let i=0;i<m.w*m.h*.9;i++){const x=h2(i,1,561)*m.w*T,y=h2(i,2,561)*m.h*T,X=x+ox,Y=y+oy;if(X<0||X>LW||Y<0||Y>LH||grid[y/T|0][x/T|0]==='~')continue;ell(c,X,Y,3.4,2.4,'#1c3a14');ell(c,X,Y,2.6,1.7,['#3a7a30','#5a9a40','#7ab850'][i%3]);if(i%7===0)ell(c,X,Y-1.6,1.4,1.4,'#f8d83a')}}}
for(const k in TV)GROUNDFX[k]=tFloor;
const TPC={};function tPic(k){const i=TO[k];if(TPC[k])return TPC[k];if(!tOk(i))return hiC(2,2,()=>{});const w=Math.ceil(i.naturalWidth/2),h=Math.ceil(i.naturalHeight/2);return TPC[k]=hiC(w,h,c=>c.drawImage(i,0,h*2-i.naturalHeight))}
{const old=buildLayers;buildLayers=function(){old.apply(this,arguments);if(!M||!PROPS||!TV[CUR])return;PROPS.length=0;const f=S.flags,add=(x,y,k)=>{const cv=tPic(k);PROPS.push({y:y+.9,cvs:cv,dx:Math.round(x*T-cv.width/2),dy:(y+1)*T-cv.height,tall:70,wide:70})};
  for(const q in TV[CUR]){const [x,y]=q.split(',').map(Number),o=TV[CUR][q];if(o.lift)add(x+.5,y,'lift');if(!o.p)continue;if(o.p==='desk')add(x+1,y,'desk'+(f['t_w'+o.w]?1:0));else if(o.p==='valve')add(x+.5,y,'valve'+(f['t_v'+o.v]?1:0));else if(o.p==='post')add(x+.5,y,'post'+(f['t_e'+o.e]?1:0));else add(x+.5,y,o.p)}}}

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
/* the storm is painted while they walk on the roof, a bank at a time, so that the last battle starts at once */
{const old=loadMap;loadMap=function(...a){const r=old.apply(this,a);if(CUR==='t_longko'&&!S.flags.free9)for(let i=0;i<6;i++)setTimeout(()=>{if(CUR!=='t_longko')return;const [c]=[document.createElement('canvas').getContext('2d')];tBank(c,i%3,0,0,i<3?0:1)},250+i*260);return r}}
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
/* The organs are fought where they stand (Brandon, Dec 24): the same floor, the same camera, sliding a little until the organ is in its place.
   The head and Varela have a place of their own: the eye of the storm, over the clouds, on a piece of the broken roof. */
const tInPlace=()=>B&&B.o.tower&&B.o.tower!=='tlongko'&&!!THERE[CUR];
function tHere(c){const o=THERE[CUR];if(!B.b0){B.b0=[CAM.x,CAM.y];B.mt=0;B.p0={};S.party.forEach((id,i)=>{const p=i?TRAIL[Math.max(0,TRAIL.length-1-i*9)]||{x:P.fx,y:P.fy}:{x:P.fx,y:P.fy};B.p0[id]={x:p.x*T+8-CAM.x,y:p.y*T+15-CAM.y}})}
 B.mt=Math.min(1,B.mt+1/44);const q=tEase(B.mt);B.cam=[Math.round((B.b0[0]+(o[1]-112-B.b0[0])*q)*2)/2,Math.round((B.b0[1]+(-40-B.b0[1])*q)*2)/2];const sn=SNAP;SNAP=true;try{renderMap()}finally{SNAP=sn}}
const tPuff={};
/* a bank of cloud, painted once: balls of vapour lit from the upper left, five tones, dithered, and it repeats sideways */
function tCloud(k,w,h,seed,pal,r0,r1,edge){if(tPuff[k])return tPuff[k];const Z=new Float32Array(w*h).fill(-1e9),V=new Float32Array(w*h),n=Math.round(w*h/(r0*r1)*2.4);
 for(let i=0;i<n;i++){const u=h2(i,seed,601),t=h2(i,seed,602),r=r0+(r1-r0)*(.35+.65*t)*(.5+.5*h2(i,seed,603)),X=u*w,Y=edge+r+Math.pow(t,1.2)*(h-edge)+Math.sin(u*6.283*2+seed)*edge*.35+Math.sin(u*6.283*5+seed*2)*edge*.18,z0=t*60;
  for(let y=Math.max(0,Math.floor(Y-r));y<Math.min(h,Y+r);y++)for(let q=Math.floor(X-r);q<X+r;q++){const dx=(q-X)/r,dy=(y-Y)/r,d=dx*dx+dy*dy;if(d>1)continue;const nz=Math.sqrt(1-d),o=y*w+((q%w)+w)%w,z=z0+nz*r*.5;if(z>Z[o]){Z[o]=z;V[o]=-.52*dx-.68*dy+.36*nz+(h2(i,seed,604)-.5)*.16-t*.12}}}
 const N=(x,y,g)=>{const X=x/g,Y=y/g,i=Math.floor(X),j=Math.floor(Y),f=X-i,e=Y-j,u=f*f*(3-2*f),v=e*e*(3-2*e),W=Math.max(1,Math.round(w/g)),H=(q,r)=>h2((q%W+W)%W,r,seed+Math.round(g));return (H(i,j)*(1-u)+H(i+1,j)*u)*(1-v)+(H(i,j+1)*(1-u)+H(i+1,j+1)*u)*v};
 for(let it=0;it<2;it++){const U=V.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++){const o=y*w+x;if(Z[o]<-1e8)continue;let t=0,n2=0;for(const [dx,dy] of [[0,0],[-3,0],[3,0],[0,-3],[0,3],[-2,-2],[2,2],[2,-2],[-2,2]]){const Y=y+dy;if(Y<0||Y>=h)continue;const q=Y*w+((x+dx)%w+w)%w;if(Z[q]>-1e8){t+=U[q];n2++}}V[o]=t/n2}}              /* the balls melt into each other */
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)V[y*w+x]=V[y*w+x]*.92+(N(x,y,40)-.5)*.5+(N(x,y,10)-.5)*.3;
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d'),I=c.createImageData(w,h),P5=pal.map(a=>[parseInt(a.slice(1,3),16),parseInt(a.slice(3,5),16),parseInt(a.slice(5,7),16)]),BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const o=y*w+x;if(Z[o]<-1e8)continue;const v=(V[o]+.55)/1.45*(P5.length-1)+(BY[(y&3)*4+(x&3)]/16-.5)*.38,p=P5[Math.max(0,Math.min(P5.length-1,Math.round(v)))];I.data[o*4]=p[0];I.data[o*4+1]=p[1];I.data[o*4+2]=p[2];I.data[o*4+3]=255}
 c.putImageData(I,0,0);return tPuff[k]=cv}
const TNP=[['#10132c','#191d3c','#262b4e','#373e64','#4e587e'],['#161a34','#23284a','#343b60','#4a547c','#6c7a9e'],['#1c213e','#2c3254','#424b70','#606e92','#92a2c0']],TDP=[['#5a4468','#86587a','#b8747e','#e09a80','#f8c890'],['#6a4c70','#a06880','#d08a84','#f0b48c','#ffe0ac'],['#8a6684','#c08c94','#e8b49c','#fcd8b0','#fff4d4']];
function tBank(c,l,y,sp,a,flip){const w=[640,720,800][l],h=[210,190,170][l],e=[26,30,34][l];for(const [q,P5] of [['n',TNP],['d',TDP]]){const al=q==='n'?1:a;if(al<=.01||q==='n'&&a>=1)continue;const cv=tCloud(q+l,w,h,31+l*7,P5[l],[10,13,16][l],[44,56,70][l],e),x=-(((frame*sp)%(w/2))+w/2)%(w/2);c.save();c.globalAlpha=al;if(flip){c.translate(0,y);c.scale(1,-1);c.translate(0,-y)}for(let k=0;k<3;k++){const X=x+k*w/2;if(X<LW)c.drawImage(cv,X,y,w/2,h/2)}c.restore()}}
/* the piece of roof that is left: broken all around, with the painted H, light coming up through the cracks */
let TSL=null;
function tSlab(){if(TSL)return TSL;const fx=TGX.f_longko;if(!tOk(fx))return null;const W=640,H=250,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d'),pt=[];for(let i=0;i<44;i++){const a=i/44*6.2832,r=1+(h2(i,3,611)-.5)*.16;pt.push([W/2+Math.cos(a)*300*r,88+Math.sin(a)*78*r])}
 const path=(dy,k)=>{c.beginPath();pt.forEach(([x,y],i)=>{const X=W/2+(x-W/2)*k,Y=y+dy;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath()};
 for(let d=64;d>=0;d-=2){const k=1-Math.pow(d/64,1.6)*.42;path(d,k);c.fillStyle=d>58?'#0a0c14':['#23222a','#2e2c32','#3a373a','#4a4644'][Math.min(3,Math.floor((64-d)/16))];c.fill()}
 for(let i=0;i<26;i++){const x=70+h2(i,1,612)*500,l=8+h2(i,2,612)*26,y=150+Math.sqrt(Math.max(0,1-Math.pow((x-320)/300,2)))*34;c.strokeStyle='#1a1210';c.lineWidth=4;c.beginPath();c.moveTo(x,y-10);c.quadraticCurveTo(x+3,y+l*.5,x+(h2(i,3,612)-.5)*18,y+l);c.stroke();c.strokeStyle=i%3?'#8a5a3a':'#4a8a88';c.lineWidth=2;c.stroke()}
 path(4,1);c.fillStyle='#0a0c14';c.fill();path(2,1);c.fillStyle='#8a8678';c.fill();c.save();path(-1,.99);c.clip();for(let i=0;i<5;i++)for(let j=0;j<3;j++)c.drawImage(fx,i*150-40,j*64,150,64);
 const g=c.createRadialGradient(W/2,60,40,W/2,88,310);g.addColorStop(0,'rgba(255,255,240,.12)');g.addColorStop(1,'rgba(10,12,40,.4)');c.fillStyle=g;c.fillRect(0,0,W,H);
 for(const [r,w,col] of [[210,9,'#d8a838'],[182,3,'#f0eee0']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(W/2,88,r,r*.27,0,0,7);c.stroke()}c.fillStyle='#e8e6da';c.fillRect(272,64,15,48);c.fillRect(353,64,15,48);c.fillRect(285,83,70,10);
 for(let i=0;i<9;i++){let a=i/9*6.283+h2(i,5,613),x=W/2+Math.cos(a)*300,y=88+Math.sin(a)*78;c.beginPath();c.moveTo(x,y);for(let k=0;k<5+i%3;k++){a+=(h2(i,k,614)-.5)*1.1;x-=Math.cos(a)*22;y-=Math.sin(a)*8;c.lineTo(x,y)}c.strokeStyle='#14121a';c.lineWidth=5;c.stroke();c.strokeStyle='#58d8d0';c.lineWidth=1.5;c.stroke()}c.restore();return TSL=cv}
function tEye(c){const roof=B.tk==='roof',e=B.en[0],hp=e&&e.max?Math.max(0,e.hp)/e.max:1,want=roof?(e&&e.t==='varela'?.42+.5*(1-hp):.4):.34*(1-hp);
 if(B.dw===undefined){B.dw=0;B.sx=258;B.et=0}B.et++;B.dw+=(want-B.dw)*.02;B.sx+=((roof?128:258)-B.sx)*.03;const a=Math.max(0,Math.min(1,(B.dw-.12)/.7)),mix=(p,q)=>'rgb('+p.map((v,i)=>Math.round(v+(q[i]-v)*a)).join()+')';
 const g=c.createLinearGradient(0,0,0,150);g.addColorStop(0,mix([8,10,34],[70,96,160]));g.addColorStop(.55,mix([30,40,88],[226,150,140]));g.addColorStop(1,mix([70,96,150],[255,226,164]));c.fillStyle=g;c.fillRect(0,0,LW,LH);
 const ex=112,ey=66;for(const [r,al] of [[92,.10],[64,.14],[40,.2],[22,.3]])ell(c,ex,ey,r,r*.72,a>.5?'rgba(255,240,190,'+al*(a-.2)*1.3+')':'rgba(150,200,255,'+al*(1-a)+')');            /* the eye: a hole full of light, first the moon, then the sun */
 for(let k=0;k<46*(1-a);k++)if((frame+k*23)%140<122)R(c,(k*67+11)%LW,20+(k*41)%96,1,1,k%5?'#c8d4ff':'#fff');if(a>.05)ell(c,ex,ey+58-58*a,15,15,'rgba(255,250,222,'+Math.min(1,a*1.6)+')');if(a<.6){c.globalAlpha=1-a/.6;ell(c,ex+92,38,9,9,'#e6ecf8');ell(c,ex+96,35.5,8.4,8.4,mix([20,26,62],[120,120,170]));c.globalAlpha=1}
 tBank(c,0,44,-.35,a,1);tBank(c,1,24,-.9,a,1);tBank(c,0,82,.35,a);                                                     /* the wall of the storm turns around, over and under */
 const lt=B.et%190;if(a<.75&&(lt<5||lt>9&&lt<13)){c.fillStyle='rgba(214,228,255,'+.3*(1-a)+')';c.fillRect(0,0,LW,LH);const s0=Math.floor(B.et/190);let x=20+h2(s0,1,621)*210,y=26;for(const [w,col] of [[4,'rgba(130,170,255,.5)'],[1.5,'#ffffff']]){let X=x,Y=y;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(X,Y);for(let k=0;k<9;k++){Y+=9;X+=(h2(k,s0,622)-.5)*22;c.lineTo(X,Y)}c.stroke()}}
 const JK=['desk0','part','paper0','leaf1','desk1','paper3','valve0','paper5','post0','leaf2','paper1','pillar'];                                             /* what the tower had swallowed goes around with the wind */
 for(let k=0;k<JK.length;k++){const u=(frame/(260+k%3*50)+k/JK.length)%1,an=u*6.283,z=Math.sin(an),X=ex+Math.cos(an)*(136+k%4*14),Y=72+z*26+(k*17)%34-16,s=(.34+.2*z)*(JK[k][1]==='a'&&JK[k][0]==='p'&&JK[k][2]==='p'?1:.8);const i=TO[JK[k]];if(!tOk(i)||z<-.75)continue;c.save();c.translate(X,Y);c.rotate(frame/60*(k%2?1:-1)+k);c.globalAlpha=.55+.35*z;const w=i.naturalWidth/2*s,h=i.naturalHeight/2*s;c.drawImage(i,-w/2,-h/2,w,h);c.restore()}
 tBank(c,1,108,.8,a);
 const sl=tSlab(),by=Math.sin(frame/44)*1.6;if(sl){c.save();c.translate(0,Math.round(by*2)/2);if(roof||B.sx<250)c.drawImage(sl,B.sx-160,103,320,125);else c.drawImage(sl,B.sx-118,108,320,125);c.restore()}
 if(a<.8)for(let i=0;i<34;i++)R(c,(i*53+frame*4)%LW,(i*37+frame*8)%178,1,6,'rgba(190,214,255,'+.34*(1-a)+')')}
/* in front of the head: the sea of clouds it rises from */
function towerBattleFX(c){if(B.o.tower!=='tlongko')return;const a=Math.max(0,Math.min(1,((B.dw||0)-.12)/.7)),d=B.tk==='roof'?Math.min(60,(B.fd=(B.fd||0)+1)):0;tBank(c,2,130+d,1.5,a)}
function towerBattleBG(c){tInPlace()?tHere(c):tEye(c)}
/* somebody is in its mouth, or caught in its gaze */
{const old=nextActor;nextActor=function(){const h=B&&B.hold;if(h){const e=B.en.find(e=>e.t===h.by);if(!e||e.dead||e.hp<=0||e.shield<h.sh||!S.pm[h.id]||S.pm[h.id].hp<=0){B.hold=null}else if(B.queue)B.queue=B.queue.filter(x=>x!==h.id)}return old.apply(this,arguments)}}
{const old=ppos;ppos=function(id){const p=old.apply(this,arguments);if(B&&B.hold&&B.hold.id===id&&B.hold.by==='twun'){return {x:104,y:128}}if(tInPlace()){p.y+=13;if(B.mt<1&&B.p0&&B.p0[id]){const q=tEase(B.mt),o=B.p0[id];return {x:Math.round(o.x+(p.x-o.x)*q),y:Math.round(o.y+(p.y-o.y)*q)}}}else if(B&&B.o.tower)p.y+=9;return p}}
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
/* their endings are Brandon's nine-frame pictures (src/ends.js plays them) */
const TEND={
 twun:[['Fütra Wün nülay, ka nürüfwelay.','La boca se abre, y ya no se cierra.'],['Kopiwe püray foro mew. Kom che tripay!','El copihue sube por los dientes. ¡Salen todos!']],
 tponon:[['Fütra Ponon ñochi pimuy. Kom kürüf tripay.','Los pulmones soplan despacio. Sale todo el viento.'],['Küna ka foki tremi foro püle. Üñüm dañetuy fey mew.','Crecen pastos y enredaderas por las costillas. Los pájaros hacen nido ahí.']],
 tnge:[['Fütra Nge kiñe külleñu nieyey... ka nürüfi.','Al ojo grande se le cae una lágrima... y se cierra.'],['Kiñe kongkong fey mew dañetuy, ñi pichike kongkong engu.','Un búho hace nido ahí, con sus crías.']]};
setTimeout(()=>{for(const k in TEND){ENDKEY[k]=k;END9[k]=TEND[k]}ENDKEY.tlongko='tlongko';ENDKEY.varela='varela';END9.varela=C9END},0);
const TLONG=[['Fütra Longko ñüküfi. Kom ventana chongi.','La cabeza se calla. Se apagan todas las ventanas.'],['Welu wente mew kiñe wentru petu witraley.','Pero arriba todavía hay un hombre de pie.']];
/* the head falls silent, the view climbs over it, and Varela is waiting: no pause, no victory yet */
{const old=bossStage;bossStage=function(cb){const fb=B.en.find(e=>e.t==='tlongko'&&e.dead&&!e.taken);if(!fb)return old.apply(this,arguments);
  fb.taken=1;fb.dead=false;fb.hp=0;fb.e9=1;B.hold=null;B.shake=14;tRoar();const hold=ms=>{const a=active;if(!a)return;const f=a.a.bind(a),g=a.b.bind(a);a.a=()=>{};a.b=()=>{};setTimeout(()=>{a.a=f;a.b=g},ms)};
  say(TLONG.map(([m,es],i)=>Object.assign(L('',m,es),{fx:()=>{sfx(i?'lvl':'cast');hold(2400)}})),()=>{fb.dead=true;fb.fadeT=0;B.en=[fb];B.tk='roof';playSong('varela9');
   say([Object.assign(L('Kuku','Pu lamngen! Iñchiñ ka pürayiñ! Kom lof tüfa mew müley!','¡Lamngen! ¡Nosotros también subimos! ¡Todos los lofs están aquí!'),{fx:()=>{for(const id of S.party){const m=S.pm[id];m.hp=Math.max(m.hp,Math.round(maxHP(id)*.8))}S.sp=Math.min(SPMAX,(S.sp||0)+2);sfx('heal');B.flash=8}}),L('Alejandro Varela','Entonces lo haré yo mismo. Como siempre.','(en castellano)')],()=>{
     const v=mkEnemy('varela');B.en=[v];relabel();B.argI=0;B.turn=0;B.shHint=0;B.c9h=0;B.intro=24;sfx('enc');B.shake=10;newRound()})})}}
{const old=startBattle;startBattle=function(p,o){const r=old.apply(this,arguments);if(o&&o.tower)playSong(o.tower==='tlongko'?'longko':'organo');return r}}

/* ============================================================ it sits down ============================================================ */
function tSit(){const f=S.flags;loadMap('t_longko',10,12,true);
 tFilm([
  {t:70,fx:()=>{tone('sawtooth',60,36,1.6,.3)},draw:c=>tClose(c,60,{dead:1,pose:{tlongko:3}},1,.55,1),say:[L('','Mongelechi ruka llangküy? No... Anüy.','¿Se cae la torre viva? No... Se sienta.')]},
  {t:560,fx:()=>{sfx('heal')},draw:(c,q)=>tClose(c,60+(TH-LH+10-60)*tEase(q),{dead:1,pose:{tlongko:1},green:[0,TH,.35+.65*q]},1-tEase(q)*.94,.55+.45*q,0),say:[L('','Kom ventana mew mawida choyüy. Pu küdawfe tripay, ñi reñma üngümeyew.','De cada ventana brota monte. Los trabajadores salen: los esperan sus familias.')]},
  {t:520,fx:()=>{AU.name=null;playSong('epew');sfx('lvl')},draw:(c,q)=>tHill(c,q),say:[L('','Antü tripay. Mongelechi ruka wingkul ngetuy.','Sale el sol. La torre viva se vuelve cerro.')].concat(F4([L('Nawel','Ka kiñe wingkul Wallmapu mew.','Un cerro más en Wallmapu.')]))}],
  ()=>postBoss9({}),'intro')}

const TPOR=tImg(TOWERART.por);let TPV=null;function tPort(){if(TPV)return TPV;if(!tOk(TPOR))return null;const cv=document.createElement('canvas');cv.width=132;cv.height=120;cv.getContext('2d').drawImage(TPOR,0,0);return TPV=cv}

/* ============================================================ music (Brandon, Dec 24: "more intense for both the climb progression and the battles")
   Sixteen steps to a bar, sixteenth notes.  The three climbs are one piece that grows: each is faster, a step higher and thicker than the last.
   The organs get a grinding Phrygian riff; the head a gallop in six; Varela a fast lament that opens into a major key at the end.
   The bells stay out, and the pifilka only answers from far away. ============================================================ */
{const NN=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],up=(t,n)=>n?t.replace(/([A-G]#?)(\d)/g,(m,a,o)=>{const v=NN.indexOf(a)+n+12*o;return NN[v%12]+Math.floor(v/12)}):t,bar=(...a)=>a.join(' | '),rep=(q,n)=>Array(n).fill(q).join(' '),
 ov=(r,n)=>up(r,n),each=(R,f)=>R.map(f).join(' | ');
 /* right hands of the guitar */
 const G16=r=>`${r} ${r} ${r} ${r} ${r} ${r} ${r} ${r} ${r} ${r} ${r} ${r} ${r} ${r} ${r} ${r}`,GAL=r=>rep(`${r} - ${r} ${r}`,4),SYN=r=>`${r} ${r} ${r} ${r} ${r} ${r} ${r} ${r} ${r} ${r} ${r} ${r} ${ov(r,1)} - ${r} -`,HOLD=r=>`${r} - - . ${r} - - . ${r} - . ${r} - - ${r} -`,LONG=r=>`${r} - - - - - - - - - - - - - - -`;
 const pow=(R,f,v)=>[{w:'sawtooth',v,dist:2,t:each(R,f)},{w:'sawtooth',v:v*.8,dist:2,t:up(each(R,f),7)}];
 const SK='s . . . . . . .',D={
  rock:bar('k . k . s . . k k . k . s . . .','k . k . s . . k . k k . s . k s'),
  dbl:bar('k k k k s k k k k k k k s k k k','k k k k s k k k k k k k s s s s'),
  blast:bar('k s k s k s k s k s k s k s k s','k s k s k s k s k k s k s s s s'),
  hat:'h . h . h . h . h . h . h . h h',kul:bar('K . . . u . K . . . K . u . u .','K . . . u . K . K . u . K u K u'),kul2:bar('K . u . K . u . K . u . K u K u','K . u K . u K . K u K u K u K u')};
 const PR=['E2','E2','C3','D3','E2','G2','A2','B2'],TRU=bar('. '.repeat(15)+'.','B3 - - - E4 - - - - - - - - - - -','. '.repeat(15)+'.','B3 - E4 - - - B3 - E4 - - - - - - -');
 const LEAD=bar('E5 - - - G5 - - - B5 - - - - - A5 G5','F#5 - - - G5 - F#5 - E5 - - - B4 - - -','C5 - - - E5 - - - G5 - - - - - F#5 E5','D5 - - - F#5 - - - A5 - - - F#5 - A5 -','B5 - - - - - A5 - B5 - - - E6 - - -','D6 - - - B5 - - - G5 - - - A5 - B5 -','C6 - - - B5 - A5 - E5 - - - A5 - C6 -','B5 - - - - - - - D#6 - - - F#6 - - -');
 const ARP=each([['E','G','B'],['E','G','B'],['C','E','G'],['D','F#','A'],['E','G','B'],['G','B','D'],['A','C','E'],['B','D#','F#']],([a,b,c])=>{const o=x=>['C','C#','D','D#'].includes(x)?5:4;return rep(`${a}${o(a)} ${b}${o(b)} ${c}${o(c)} ${b}${o(b)}`,4)});
 const pura=(bpm,n,o)=>mkSong({bpm,loop:1,ch:[
   {w:'sawtooth',v:.07,dist:2,chug:1,t:up(each(PR,o.r),n)},...pow(PR.map(r=>up(r,n)),o.p,.035),
   {w:'triangle',v:.42,t:up(each(PR,r=>rep(`${r} . ${r} .`,4)),n)},
   ...(o.lead?[{w:'square',v:.062,t:up(LEAD,n)},{w:'sawtooth',v:.024,t:up(LEAD,n)}]:[]),...(o.harm?[{w:'square',v:.034,t:up(LEAD,n-5)}]:[]),...(o.arp?[{w:'square',v:.022,t:up(ARP,n)}]:[]),
   {inst:'trutruka',w:'sawtooth',v:o.lead?.05:.075,t:up(TRU,n)},{w:'triangle',v:.16,t:up(each(['E4','E4','C4','D4','E4','G4','A4','B4'],LONG),n)},
   {d:1,v:.55,t:o.d},{d:1,v:.30,t:D.hat},{d:1,v:.46,t:o.k}]});
 SONGS.torre=mkSong({bpm:250,loop:1,ch:[{w:'sawtooth',v:.045,dist:2,chug:1,t:each(PR,r=>`${r} . ${r} . ${r} . ${r} ${r} ${r} . ${r} . ${r} . ${r} ${r}`)},{w:'triangle',v:.44,t:each(PR,r=>`${r} - - . ${r} - - . ${r} - - . ${r} - ${r} -`)},{w:'square',v:.026,t:ARP},
   {w:'sawtooth',v:.034,t:each(['E4','G4','E4','F#4','B4','G4','C5','D#5'],LONG)},{inst:'trutruka',w:'sawtooth',v:.055,t:TRU},{d:1,v:.46,t:D.kul},{d:1,v:.4,t:bar('k . . . . . k . k . . . . . . .','k . . . . . k . k . k . s . s .')},{d:1,v:.22,t:D.hat}]});
 SONGS.pura1=pura(272,0,{r:GAL,p:LONG,d:D.rock,k:D.kul});
 SONGS.pura2=pura(296,2,{r:SYN,p:HOLD,lead:1,d:D.rock,k:D.kul2});
 SONGS.pura3=pura(326,4,{r:G16,p:HOLD,lead:1,harm:1,arp:1,d:D.dbl,k:D.kul2});
 /* the organs */
 {const R=['E2','E2','F2','E2','E2','G2','F2','A#2'],rf=r=>`${r} ${r} . ${r} ${r} . ${r} ${r} ${r} ${r} . ${r} ${ov(r,1)} - ${r} -`,L1=bar('E5 - F5 - G#5 - - - - - F5 - E5 - - -','G#5 - A5 - B5 - - - A5 - G#5 - F5 - - -','F5 - A5 - C6 - - - - - B5 - A5 - - -','B5 - - - G#5 - - - E5 - - - . . . .','E6 - - - D6 - C6 - B5 - - - A5 - G#5 -','B5 - - - G5 - - - D6 - - - B5 - - -','C6 - - - A5 - - - F5 - A5 - C6 - F6 -','E6 - D6 - C6 - A#5 - G#5 - A#5 - D6 - F6 -');
  SONGS.organo=mkSong({bpm:308,loop:1,ch:[{w:'sawtooth',v:.08,dist:2,chug:1,t:each(R,rf)},...pow(R,r=>`${r} - - . . . ${r} - ${r} - . . ${ov(r,1)} - ${r} -`,.04),{w:'triangle',v:.42,t:each(R,rf)},{w:'square',v:.07,t:L1},{w:'sawtooth',v:.022,t:up(L1,-12)},
   {inst:'trutruka',w:'sawtooth',v:.075,t:bar('E4 - - - - - - - B3 - - - E4 - - -','. '.repeat(15)+'.','. '.repeat(15)+'.','B3 - E4 - B3 - E4 - - - - - - - - -')},{d:1,v:.6,t:bar(D.dbl,D.dbl,D.dbl,D.blast)},{d:1,v:.52,t:D.kul2},{d:1,v:.26,t:D.hat}]})}
 /* the head: a gallop in six, twelve steps to a bar */
 {const R=['E2','E2','F2','E2','C3','D3','A2','B2'],six=r=>rep(r,12),L2=bar('E5 - - G5 - - B5 - - E6 - -','D6 - C6 - B5 - G5 - - - - -','F5 - - A5 - - C6 - - F6 - -','E6 - D6 - B5 - G#5 - - - - -','G5 - - C6 - - E6 - - D6 C6 B5','A5 - - D6 - - F#6 - - E6 D6 A5','C6 - - B5 - - A5 - - E6 - -','D#6 - - - - - F#6 - D#6 B5 - -');
  SONGS.longko=mkSong({bpm:252,loop:1,ch:[{w:'sawtooth',v:.085,dist:2,chug:1,t:each(R,six)},...pow(R,r=>`${r} - - ${r} - - ${r} - - ${r} - -`,.042),{w:'triangle',v:.42,t:each(R,six)},{w:'square',v:.07,t:L2},{w:'square',v:.034,t:up(L2,-12)},{w:'sawtooth',v:.03,t:each(['E4','G4','F4','E4','G4','F#4','A4','D#4'],r=>`${r} - - - - - - - - - - -`)},
   {inst:'trutruka',w:'sawtooth',v:.08,t:bar('E4 - - - - - B3 - - - - -','E4 - - B3 - - E4 - - - - -','. '.repeat(11)+'.','E4 - B3 - E4 - B3 - E4 - B3 -')},{d:1,v:.6,t:bar('k k k s k k k k k s k k','k k k s k k k k k s k s','k k k s k k k k k s k k','k s k s k s s s s s s s')},{d:1,v:.58,t:bar('K . u K . u K . u K . u','K . u K . u K u K u K u')},{d:1,v:.24,t:'h . h h . h h . h h . h'}]})}
 /* Varela */
 {const R=['D3','D3','A#2','C3','G2','A2','A#2','A2','D3','C3','A#2','F2','G2','C3','A2','A2'],L3=bar('D5 - - - F5 - - - A5 - - - - - G5 F5','E5 - - - F5 - E5 - D5 - - - A4 - - -','D5 - - - F5 - - - A#5 - - - A5 - G5 -','G5 - - - E5 - - - C5 - - - E5 - G5 -','A#5 - - - A5 - G5 - D5 - - - G5 - A#5 -','A5 - - - - - G5 - E5 - - - C#5 - E5 -','D6 - - - A#5 - - - F5 - - - A#5 - D6 -','C#6 - - - - - - - E6 - - - A5 - - -',
   'F6 - - - E6 - D6 - A5 - - - D6 - F6 -','E6 - - - C6 - - - G5 - - - C6 - E6 -','D6 - - - A#5 - - - F6 - - - D6 - - -','C6 - - - A5 - - - F5 - A5 - C6 - F6 -','D6 - - - G5 - A5 - A#5 - - - D6 - - -','E6 - - - D6 - C6 - G6 - - - E6 - - -','A5 - C#6 - E6 - A6 - - - - - G6 - F6 -','E6 - - - C#6 - - - A5 - C#6 - E6 - G6 -');
  SONGS.varela9=mkSong({bpm:336,loop:1,ch:[{w:'sawtooth',v:.08,dist:2,chug:1,t:each(R,(r,i)=>i<8?G16(r):GAL(r))},...pow(R,HOLD,.042),{w:'triangle',v:.42,t:each(R,r=>rep(`${r} . ${r} .`,4))},{w:'square',v:.075,t:L3},{w:'sawtooth',v:.026,t:L3},{w:'square',v:.032,t:up(L3,-12)},
   {inst:'trutruka',w:'sawtooth',v:.07,t:bar('D4 - - - - - - - A3 - - - D4 - - -','. '.repeat(15)+'.','A3 - D4 - A3 - D4 - - - - - - - - -','. '.repeat(15)+'.')},{d:1,v:.6,t:bar(D.dbl,D.dbl,D.dbl,D.blast)},{d:1,v:.54,t:D.kul2},{d:1,v:.24,t:D.hat}]})}}
