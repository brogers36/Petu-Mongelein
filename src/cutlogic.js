/* ============================================================
   INTRO CUTSCENE · six scenes (render.js draws one picture per scene)
   Not a narrator: a community radio broadcast, then Kallfüray's phone.
   0 night, radio   1 the bay at dawn   2 the city, the phone
   3 the bus through the plantations   4 Don Ruperto's commercial   5 home
   ============================================================ */
let CUT=null;
function cutLines(){return[
  [L('Radio Lafken','Mari mari kom pu che! Tüfa Radio Lafken, lof Kallfülafken mew dungukeiñ.','¡Hola a todos! Esta es Radio Lafken, hablamos desde la comunidad Kallfülafken.'),
   L('Radio Lafken','Fachantü ñi dungu: ka epu mari challwafe ta pepi challwamelayngün lafken ñi kürülengeel mew','La noticia de hoy: otros veinte pescadores no pudieron ir a pescar porque el mar está negro.'),
   L('Radio Lafken','Salmonera Lodomar pingelu feypirkey: «kom kümeley. Weda dungun rume ngelay». Welu pu che femngechi feypilelay.','La salmonera Lodomar dice: «todo está bien. No pasa nada». Pero la gente no dice eso.')],
  [L('Radio Lafken','Nagche mapu mew, ti empüresa forestal mawida katrürkey. Pewenche mapu mew, represa dewmangeley.','En tierra nagche, la empresa forestal cortó el bosque. En tierra pewenche, se construye una represa.'),
   L('Radio Lafken','Puel mapu mew ka, Newken mew, petrolera konpay.','Y al otro lado de la cordillera, en Neuquén, entró la petrolera.'),
   L('Radio Lafken','Welu kom püle pu che witrapürayngün. Petu mongeleiñ!','Pero por todas partes la gente se está levantando. ¡Todavía estamos vivos!')],
  [L('','Temuko waria mew. Kallfüray, lafkenche werken, universidad mew chillkatukey.','En la ciudad de Temuco. Kallfüray, werken lafkenche, estudia en la universidad.'),
   L('','Ñi mütrümwe dungürumey.','Suena su celular de repente.'),
   L('Chuchu','Kallfüray, küpatunge. Lafken lladkürkey. Lonko eymi mütrümnieeymew.','Kallfüray, vuelve. El mar está triste. El lonko te llama.'),
   L('Kallfüray','Amupuan, chuchu. Fachantü mu.','Iré, chuchu. Hoy mismo')],
  [L('','Mikro mew, rüpü lafken püle.','En el bus, camino a la costa.'),
   L('','Mawida ngewelay: pino müten, pino müten. «PROPIEDAD PRIVADA».','Ya no hay bosque: solo pino, solo pino. «PROPIEDAD PRIVADA».'),
   L('Kallfüray','Tüfa kom taiñ mapu ngefuy.','Todo esto era tierra nuestra.')],
  [L('','Mikro ñi radio mew, kiñe propaganda ta allkütungelu:','En la radio del bus, un comercial se oye:'),
   L('Don Ruperto Lodo','Kakaka! Iñche ta Don Ruperto Lodo! Salmonera Lodomar ñi ñidol: ran, ran, ran!','¡Jajaja! ¡Yo soy Don Ruperto Lodo! El dueño de Salmonera Lodomar: ¡plata, plata, plata!'),
   L('Don Ruperto Lodo','Ti Lafken? Iñche ñi lafken ürke. Mapu? Fey ta iñche ñi mapu ta ka.','¿El mar? Mi mar. ¿La tierra? Mi tierra.'),
   L('Kallfüray','Felelay. Fey ta mapu. Iney nu rume ngünemapukünukelay.','No es así. Esta es la tierra. Nadie es dueño de la tierra')],
  [L('','Lof Kallfülafken puwi. Ñi chuchu ruka mew üngümniey.','Llega al lof Kallfülafken. Su chuchu la espera en la ruka.'),
   L('Chuchu','Na küme mi küpan, Kallfüray.','Qué bueno que viniste, Kallfüray.'),
   L('','PETU MONGELEIÑ','PETU MONGELEIÑ · Todavía estamos vivos')]
];}
function startCut(){mode='cut';CUT={i:0,t:0,L:cutLines()};$('skip').style.display='block';playSong('epew');nextCut()}
function nextCut(){if(!CUT)return;if(CUT.i>=CUT.L.length)return endCut();CUT.t=0;const ls=CUT.L[CUT.i];say(ls,()=>{if(!CUT)return;CUT.i++;nextCut()})}
function skipCut(){if(!CUT)return;dlg.style.display='none';active=null;endCut()}
function endCut(){CUT=null;$('skip').style.display='none';mode='map';loadMap('ruka',6,6,true);showBanner(M.name,G(M.g));setTimeout(()=>{if(!active)introScript()},400)}
let ECUT=null;
$('skip').addEventListener('click',()=>skipCut());
