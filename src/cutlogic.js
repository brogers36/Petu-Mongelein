/* ============================================================
   OPENING · thirteen pictures (Dec 24, 2026: more of the story, asked for by Brandon; the twenty lines he had already reviewed are kept word for word)
   Kallfüray's chuchu tells how it was; then the community radio, the news, a promise on a big screen, the phone, the first silence, the bus, Don Ruperto's
   commercial, the table of the directors, home, the title.
   Pictures: art/cut/<k>.png -> tools/cut_art.py -> src/cutart.js; until one exists, `old` (render.js) or CUTPIC[k] below draws a stand-in.  pan: where the window
   starts and ends on the wide picture (0 left, 1 right).
   ============================================================ */
let CUT=null;const CUTIM={};if(typeof CUTART!=='undefined')for(const k in CUTART){const im=new Image();im.src=CUTART[k];CUTIM[k]=im}
function cutLines(){return[
 {k:'kuyfi',pan:[0,1],ls:[L('Chuchu','Kuyfi mapu dungukefuy, ka che allkütukefuy.','Antes, la tierra hablaba, y la gente la escuchaba.'),
   L('Chuchu','Lewfü, mawida, lafken: kom niefuyngün ñi dungun.','El río, el bosque, el mar: todos tenían su voz.')]},
 {k:'werken',pan:[1,0],ls:[L('Chuchu','Kiñe lof mew wesa dungu mülele, werken amukefuy kake lof mew.','Si había un problema en un lof, el werken iba a los otros lofs.'),
   L('Chuchu','Fey kom pu lof trawükefuyngün, ka kellukefuyngün.','Entonces todos los lofs se juntaban, y se ayudaban.')]},
 {k:'makina',pan:[0,1],ls:[L('Chuchu','Fey wüla makina küpay: malal, kable, kamion.','Después vinieron las máquinas: cercos, cables, camiones.'),
   L('Chuchu','Kiñeke lewfü ñüküfi. Üñüm amutuy. Kiñeke che ka ñüküfi.','Algunos ríos se callaron. Los pájaros se fueron. Alguna gente también se calló.')]},
 {k:'radio',old:0,pan:[0,.6],ls:[L('Radio Lafken','Mari mari kom pu che! Tüfa Radio Lafken, lof Kallfülafken mew dungukeiñ.','¡Hola a todos! Esta es Radio Lafken, hablamos desde la comunidad Kallfülafken.')]},
 {k:'lafken',old:1,pan:[0,1],ls:[L('Radio Lafken','Fachantü ñi dungu: ka epu mari challwafe ta pepi challwamelayngün lafken ñi kürülengeel mew','La noticia de hoy: otros veinte pescadores no pudieron ir a pescar porque el mar está negro.'),
   L('Radio Lafken','Salmonera Lodomar pingelu feypirkey: «kom kümeley. Weda dungun rume ngelay». Welu pu che femngechi feypilelay.','La salmonera Lodomar dice: «todo está bien. No pasa nada». Pero la gente no dice eso.')]},
 {k:'mapu',pan:[0,1],ls:[L('Radio Lafken','Nagche mapu mew, ti empüresa forestal mawida katrürkey. Pewenche mapu mew, represa dewmangeley.','En tierra nagche, la empresa forestal cortó el bosque. En tierra pewenche, se construye una represa.'),
   L('Radio Lafken','Puel mapu mew ka, Newken mew, petrolera konpay.','Y al otro lado de la cordillera, en Neuquén, entró la petrolera.'),
   L('Radio Lafken','Welu kom püle pu che witrapürayngün. Petu mongeleiñ!','Pero por todas partes la gente se está levantando. ¡Todavía estamos vivos!')]},
 {k:'pantalla',pan:[.2,.7],ls:[L('','Temuko mew, kiñe fütra pantalla mew:','En Temuco, en una pantalla gigante:'),
   L('Alejandro Varela','Nuevo Amanecer. Agua limpia, luz limpia, bosque limpio. Un futuro tranquilo para todos.','(en castellano)'),
   L('Alejandro Varela','Sin conflictos. Sin ruido. Ustedes descansen: nosotros cuidamos la tierra.','(en castellano)'),
   L('','Fentren che ayüfi. Iney no rume ramtulay.','A mucha gente le gusta. Nadie pregunta nada.')]},
 {k:'temuko',old:2,pan:[0,.5],ls:[L('','Temuko waria mew. Kallfüray, lafkenche werken, universidad mew chillkatukey.','En la ciudad de Temuco. Kallfüray, werken lafkenche, estudia en la universidad.'),
   L('','Ñi mütrümwe dungürumey.','Suena su celular de repente.'),
   L('Chuchu','Kallfüray, küpatunge. Lafken lladkürkey. Lonko eymi mütrümnieeymew.','Kallfüray, vuelve. El mar está triste. El lonko te llama.'),
   L('Kallfüray','Amupuan, chuchu. Fachantü mu.','Iré, chuchu. Hoy mismo')]},
 {k:'mutrum',song:'ñüküf',pan:[.5,.5],ls:[L('','Fey mew kom ñüküfi: auto, üñüm, che.','En ese momento todo se calla: los autos, los pájaros, la gente.'),
   L('','Namun miñche mapu nengümüy, piuke reke.','Debajo de los pies la tierra se mueve, como un corazón.'),
   L('Kallfüray','Iney am mütrümenew?','¿Quién me llamó?')]},
 {k:'mikro',old:3,song:'epew',pan:[1,0],ls:[L('','Mikro mew, rüpü lafken püle.','En el bus, camino a la costa.'),
   L('','Mawida ngewelay: pino müten, pino müten. «PROPIEDAD PRIVADA».','Ya no hay bosque: solo pino, solo pino. «PROPIEDAD PRIVADA».'),
   L('Kallfüray','Tüfa kom taiñ mapu ngefuy.','Todo esto era tierra nuestra.')]},
 {k:'ruperto',old:4,pan:[.5,.5],ls:[L('','Mikro ñi radio mew, kiñe propaganda ta allkütungelu:','En la radio del bus, un comercial se oye:'),
   L('Don Ruperto Lodo','Kakaka! Iñche ta Don Ruperto Lodo! Salmonera Lodomar ñi ñidol: ran, ran, ran!','¡Jajaja! ¡Yo soy Don Ruperto Lodo! El dueño de Salmonera Lodomar: ¡plata, plata, plata!'),
   L('Don Ruperto Lodo','Ti Lafken? Iñche ñi lafken ürke. Mapu? Fey ta iñche ñi mapu ta ka.','¿El mar? Mi mar. ¿La tierra? Mi tierra.'),
   L('Kallfüray','Felelay. Fey ta mapu. Iney nu rume ngünemapukünukelay.','No es así. Esta es la tierra. Nadie es dueño de la tierra')]},
 {k:'nidol',pan:[0,1],ls:[L('','Welu Don Ruperto kisulelay.','Pero Don Ruperto no está solo.'),
   L('','Kiñe fitruñ ñidol, kiñe ko ñidol, kiñe plastiko ñidol, epu pañilwe ñidol...','Un jefe del humo, una jefa del agua, un jefe del plástico, dos jefes del metal...'),
   L('','Ellkawkülen trawükeyngün. Petu iney no rume kimlay.','Se juntan a escondidas. Todavía nadie lo sabe.')]},
 {k:'ruka',old:5,pan:[0,.7],ls:[L('','Lof Kallfülafken puwi. Ñi chuchu ruka mew üngümniey.','Llega al lof Kallfülafken. Su chuchu la espera en la ruka.'),
   L('Chuchu','Na küme mi küpan, Kallfüray.','Qué bueno que viniste, Kallfüray.'),
   L('Chuchu','Eymi werkenngeymi. Kewan mew wewlayaiñ: dungun mew wewaiñ.','Tú eres werken. No vamos a ganar a golpes: vamos a ganar hablando.'),
   L('Chuchu','Lof ñi rüpü inayaymi. Wüne allkütuaymi, fey wüla dunguaymi.','Vas a seguir el camino de los lofs. Primero vas a escuchar, y después vas a hablar.'),
   L('Kallfüray','Mapu ka ñüküfle kay, chuchu?','¿Y si la tierra también se calla, chuchu?'),
   L('Chuchu','Petu dunguley. Allkütunge.','Todavía está hablando. Escucha.')]},
 {k:'title',pan:[.5,.5],ls:[L('','PETU MONGELEIÑ','PETU MONGELEIÑ · Todavía estamos vivos')]}
];}
function startCut(){mode='cut';CUT={i:0,t:0,L:cutLines()};$('skip').style.display='block';playSong('epew');nextCut()}
function nextCut(){if(!CUT)return;if(CUT.i>=CUT.L.length)return endCut();CUT.t=0;const q=CUT.L[CUT.i];if(q.song){AU.name=null;playSong(q.song)}say(q.ls,()=>{if(!CUT)return;CUT.i++;nextCut()})}
function skipCut(){if(!CUT)return;dlg.style.display='none';active=null;endCut()}
function endCut(){CUT=null;$('skip').style.display='none';mode='map';loadMap('ruka',6,6,true);showBanner(M.name,G(M.g));setTimeout(()=>{if(!active)introScript()},400)}
let ECUT=null;
$('skip').addEventListener('click',()=>skipCut());
/* ---------- the pictures ---------- */
const cutMix=(c,op,k)=>{c.save();c.globalCompositeOperation=op;c.fillStyle=k;c.fillRect(0,0,LW,LH);c.restore()};
const cutBg=(c,k,p)=>{const im=PBGI[k];if(im&&im.complete&&im.naturalWidth)c.drawImage(im,-Math.round((im.naturalWidth-LW)*p),0)};
const cutRuka=(c,x,y,z)=>{const r=rukaCanvas(3,2);ell(c,x+r.cvs.width*z/2,y+r.cvs.height*z-3,r.cvs.width*z*.52,4,'rgba(0,0,0,.3)');c.drawImage(r.cvs,x,y,r.cvs.width*z,r.cvs.height*z)};
const cutMan=(c,look,d,x,y,z,f)=>{ell(c,x,y,8*z,2.2*z,'rgba(0,0,0,.32)');c.save();c.translate(x,y);c.scale(z,z);drawChar(c,look,-8,-15,d,f||0);c.restore()};
const CUTPIC={
 kuyfi(c,t,p){cutBg(c,'field',p);const o=-p*70;cutRuka(c,30+o,92,.8);cutRuka(c,150+o,84,1);cutRuka(c,238+o,96,.8);cutMan(c,'kuku','right',120+o,140,.8);cutMan(c,'child','left',138+o,143,.62,Math.floor(t/9)%4);cutMan(c,'lonko','left',232+o,146,.8);
  for(let i=0;i<7;i++){const x=(t*.45+i*41)%(LW+40)-20,y=26+(i*17)%46+Math.sin(t/20+i)*3;condor(c,Math.round(x),Math.round(y),Math.sin(t/10+i))}cutMix(c,'soft-light','rgba(255,214,130,.4)')},
 werken(c,t,p){cutBg(c,'field',p);cutMix(c,'multiply','#f0a070');const x=(t*.8)%(LW+60)-30;for(let i=0;i<3;i++)ell(c,x-14-i*8,150,3-i*.7,1.4,'rgba(230,190,140,.6)');cutMan(c,'palinA','right',x,152,1.25,Math.floor(t/6)%4);cutRuka(c,196-p*60,96,.62)},
 makina(c,t,p){cutBg(c,'yard',p);cutMix(c,'saturation','rgba(120,120,120,.6)');cutMix(c,'multiply','#a8acb8');for(let i=0;i<4;i++){const x=20+i*88-p*70;R(c,x,40,4,96,'#20222a');R(c,x-11,48,26,3,'#20222a');for(let k=0;k<3;k++){c.strokeStyle='#16181e';c.lineWidth=1;c.beginPath();c.moveTo(x-9+k*10,50);c.quadraticCurveTo(x+40+k*10,72,x+79+k*10,50);c.stroke()}}
  for(let i=0;i<9;i++){const q=t*.7+i*23,x=60+i*22+q*.5,y=70-q*.22+(i%3)*7;if(y>-8&&x<LW+10){const w=Math.sin(t/5+i)>0?-2:1;R(c,x-3,y+w,3,1,'#101018');R(c,x+1,y+w,3,1,'#101018');R(c,x,y,1,1,'#101018')}}},
 mapu(c,t){const K=['yard','represa','humedal','lecho'];K.forEach((k,i)=>{const x=(i%2)*128,y=(i>>1)*76,im=PBGI[k];c.save();c.beginPath();c.rect(x+1,y+1,126,74);c.clip();if(im&&im.complete&&im.naturalWidth)c.drawImage(im,x-20-Math.sin(t/90+i)*10,y-6,178,100);c.restore();c.strokeStyle='#0c0e16';c.lineWidth=2;c.strokeRect(x+1,y+1,126,74)});R(c,0,152,LW,LH-152,'#0c0e16')},
 pantalla(c,t){bands(c,0,150,['#0e1430','#1a2248','#2c3462','#4a4a7a','#7a5a7a']);for(let k=0;k<13;k++){const w=17+(k*13)%16,x=k*21-8,h=56+((k*53)%66),y=152-h;R(c,x,y,w,h,k%2?'#20243e':'#2a2f4e');for(let a=y+5;a<148;a+=7)for(let b=x+2;b<x+w-3;b+=5)if(h2(a,b,5)<.5)R(c,b,a,2,3,'#f0c860')}
  R(c,58,16,140,92,'#0a0c14');R(c,62,20,132,84,'#dff4ec');R(c,62,20,132,30,'#c8f0e4');R(c,62,82,132,22,'#7cc094');for(let i=0;i<5;i++)ell(c,74+i*27,83,9,6,'#5aa878');c.save();c.beginPath();c.rect(62,20,132,84);c.clip();c.translate(128,122);c.scale(3,3);drawChar(c,'t_varela',-8,-15,'down',0);c.restore();if(t%97<4)R(c,62,20+(t*7)%80,132,2,'rgba(255,255,255,.6)');
  R(c,122,108,12,44,'#0a0c14');R(c,0,150,LW,74,'#191c2c');['t_mujer','t_hombre','t_joven','t_nina','t_abuela','t_joven2','t_nino'].forEach((k,i)=>cutMan(c,k,'up',20+i*36,166+(i%2)*4,.95));OV.push(()=>txt('NUEVO AMANECER',128,29,'#0e5a4a',9,'center'))},
 mutrum(c,t){const n=OV.length;cutOld(2,40);OV.length=n;cutMix(c,'saturation','#808080');cutMix(c,'multiply','#8890a8');for(let i=0;i<4;i++){const r=((t*.9+i*32)%128);c.strokeStyle='rgba(255,226,140,'+(1-r/128)*.85+')';c.lineWidth=1.4;c.beginPath();c.ellipse(70,152,r*1.6,r*.34,0,0,7);c.stroke()}cutMan(c,'kallfuray','down',70,154,1.7);const b=Math.max(0,Math.sin(t/9))*.1;c.fillStyle='rgba(255,226,140,'+b+')';c.fillRect(0,0,LW,LH)},
 nidol(c,t){bands(c,0,LH,['#1c2448','#2c3664','#46508a']);R(c,92,8,72,62,'#1a2036');R(c,95,11,66,56,'#6a7cb8');ell(c,128,34,15,15,'#f4f6fc');const X=[26,76,128,180,230];['baron','sequia','capitan','mercurio','cardenillo'].forEach((k,i)=>{const s=enemyCanvas(k,92,Math.floor((t+i*9)/22)%2),[q,d]=mk(s.width,s.height);d.drawImage(s,0,0);d.globalCompositeOperation='source-atop';d.fillStyle='rgba(8,10,20,.9)';d.fillRect(0,0,s.width,s.height);const h=88,w=s.width*h/s.height;c.drawImage(q,X[i]-w/2,44,w,h);if((t+i*41)%150>6){R(c,X[i]-4,70,3,2,'#ffd860');R(c,X[i]+3,70,3,2,'#ffd860')}});
  R(c,0,126,LW,98,'#07080e');R(c,0,126,LW,3,'#3a3040');for(let i=0;i<5;i++){R(c,X[i]-2,116,5,10,'rgba(200,220,240,.5)');R(c,X[i]-2,120,5,6,['#6a6a70','#58a8e0','#e0d8c0','#c0ccd8','#4aa888'][i])}R(c,116,104,24,24,'#0c0e18');OV.push(()=>txt('?',128,122,'rgba(255,216,96,.85)',14,'center'))},
 title(c,t){const im=CUTIM.title||(CUTIM.title=Object.assign(new Image(),{src:TITLEBG}));if(im.complete&&im.naturalWidth){const s=Math.max(LW/im.naturalWidth,LH/im.naturalHeight)*1.04,w=im.naturalWidth*s,h=im.naturalHeight*s;c.drawImage(im,(LW-w)/2,(LH-h)*Math.max(0,1-t/260)*.5+(LH-h)/2*(1-Math.max(0,1-t/260)),w,h)}else paintLand(c,frame,false);
  const a=Math.min(1,t/70);OV.push(()=>{txt('PETU MONGELEIÑ',128,58,'rgba(20,12,30,'+a*.8+')',24,'center');txt('PETU MONGELEIÑ',127,57,'rgba(255,236,170,'+a+')',24,'center');txt('Mapu ñi mütrüm',128,76,'rgba(230,238,255,'+a+')',12,'center')})}};
let cutOld=null;   /* set in render.js: the pictures drawn there */
