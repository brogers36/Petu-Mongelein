/* ============================================================
   INTRO CUTSCENE (five scenes; render.js draws one picture per scene)
   ============================================================ */
let CUT=null;
function cutLines(){return[
  [L('','Fewla mew, Wallmapu mew, petu mongeleiñ.','Hoy, en el Wallmapu, todavía estamos vivos.'),
   L('','Lafken mew, mawida mew, pire mapu mew, mapudungun allküngekey.','En el mar, en el monte, en la cordillera, se escucha el mapudungun.')],
  [L('','Welu fütra empresa kom püle konpay: salmonera, forestal, represa, minera.','Pero grandes empresas entraron por todas partes: salmoneras, forestales, represas, mineras.'),
   L('','Ko kurüngey, mawida lay, mapu weñengey.','El agua se volvió negra, el bosque murió, la tierra fue robada.')],
  [L('','Waria mew ka, kiñeke weche che trawüluwingün.','También en la ciudad, algunos jóvenes se reunieron.'),
   L('','Lafkenche, wenteche, nagche, pewenche, williche, puelche: kom kiñe piwke ngeingün.','Lafkenche, wenteche, nagche, pewenche, williche, puelche: todos son un solo corazón.')],
  [L('','Inaltu lafken mew, salmonera ñi fotra challwa langümi.','En la orilla del mar, el fango de la salmonera mató a los peces.')],
  [L('','Kallfüray, lafkenche werken, kiñe dungu elungey:','A Kallfüray, werken lafkenche, le llegó un mensaje:'),
   L('Chuchu','Küpange, Kallfüray. Lafken lladküy.','«Ven, Kallfüray. El mar está triste.»')]
];}
function startCut(){mode='cut';CUT={i:0,t:0,L:cutLines()};$('skip').style.display='block';playSong('epew');nextCut()}
function nextCut(){if(!CUT)return;if(CUT.i>=CUT.L.length)return endCut();CUT.t=0;const ls=CUT.L[CUT.i];say(ls,()=>{if(!CUT)return;CUT.i++;nextCut()})}
function skipCut(){if(!CUT)return;dlg.style.display='none';active=null;endCut()}
function endCut(){CUT=null;$('skip').style.display='none';mode='map';loadMap('ruka',6,6,true);showBanner(M.name,G(M.g));setTimeout(()=>{if(!active)introScript()},400)}
let ECUT=null;
$('skip').addEventListener('click',()=>skipCut());
