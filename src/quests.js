/* ============================================================
   DUNGU · side quests, secrets, caves and treasure (all outside the main story, all in any order)
   - fetch: someone lost or needs something; it is in a chest somewhere (a hidden pocket, another lof) or
     someone else must give it
   - deliver: carry a message (werkün) from one longko to another
   - escort: walk someone to another place; they follow the party across maps
   - caves: four small puzzle caves (stones onto plates, keys and doors) with a piece of gear inside
   - hidden pockets: a false tree on the world map ('*') and a chest behind it
   The quest log is in the pause menu (Dungu).  Every line of Mapudungun is a draft for review (tab 14).
   ============================================================ */
Object.assign(GEAR,{
  trariwe:{m:'trariwe',es:'faja tejida: +6 de vida máxima para todos',p:0,nobuy:1},
  trapelakucha:{m:'trapelakucha',es:'adorno de plata: defensa +1 para todos',p:0,nobuy:1},
  wuno:{m:'wüño',es:'palo de palin: las palabras de poder limpian más (+1)',p:0,nobuy:1}});
{const old=mStats;mStats=function(id){const s=old(id);if(S.gear.trariwe)s.max+=6;if(S.gear.trapelakucha)s.def+=1;if(S.gear.wuno)s.atk+=1;return s}}
WALK.add('*');

/* ---------- the quests ---------- */
const QUESTS={
 makun:{t:'fetch',title:L('','Ñamüy ñi makuñ','El makuñ perdido'),giver:'l_pilmaiken',look:'kuku',fem:1,who:'Kuku',chest:'hid1',
  ask:[L('Kuku','Ñamüy ñi makuñ! Wüle trawüaiñ ñi familia iñchiñ.','¡Se perdió mi makuñ! Mañana nos reunimos con mi familia.'),
       L('Kuku','Lleulleu inaltu, aliwen mew ellkangey, pingey. Kintuaimi?','Dicen que lo escondieron entre los árboles, junto al Lleulleu. ¿Lo buscarás?')],
  wait:[L('Kuku','Lleulleu inaltu, aliwen mew.','Junto al Lleulleu, entre los árboles.')],
  found:L('','Kiñe makuñ! Kuku ñi makuñ am?','¡Un makuñ! ¿Será el de la kuku?'),
  done:[L('Kuku','Ñi makuñ! Chaltu may, pu weche.','¡Mi makuñ! Gracias, jóvenes.')],gift:()=>{S.gold+=40;S.items.kofke+=2;return L('','Meli mari ngülliw ka epu kofke.','Cuarenta ngülliw y dos kofke.')}},
 fun:{t:'collect',title:L('','Kuku ñi tukukan','El huerto de la kuku'),giver:'l_rupukura',look:'kuku',fem:1,who:'Kuku',
  ask:[L('Kuku','Ñi tukukan mew kom angküy. Fün duamün: awar, kachilla ka poñü.','En mi huerto todo se secó. Necesito semillas: haba, trigo y papa.'),
       L('Kuku','Kake lof mew müley. Wapiko, Folilko ka Rawe mew ramtukaimün.','Las hay en otras comunidades. Pregunten en Wapiko, Folilko y Rawe.')],
  wait:[L('Kuku','Awar, kachilla ka poñü ñi fün. Wapiko, Folilko ka Rawe mew.','Semillas de haba, trigo y papa. En Wapiko, Folilko y Rawe.')],
  parts:{awar:{place:'l_wapi',who:'Ngankafe',look:'elder',give:L('Ngankafe','Kuku ñi tukukan mew? Tüfa awar ñi fün.','¿Para el huerto de la kuku? Aquí hay semillas de haba.'),gl:'semillas de haba'},
         kachilla:{place:'l_folilko',who:'Ngankafe',look:'vecino',give:L('Ngankafe','Kuku ñi tukukan mew? Tüfa kachilla ñi fün.','¿Para el huerto de la kuku? Aquí hay semillas de trigo.'),gl:'semillas de trigo'},
         pone:{place:'l_rawe',who:'Ngankafe',look:'kuku',fem:1,give:L('Ngankafe','Kuku ñi tukukan mew? Tüfa poñü ñi fün.','¿Para el huerto de la kuku? Aquí hay semillas de papa.'),gl:'semillas de papa'}},
  done:[L('Kuku','Kom fün küpaltuimün! Kiñe antü ñi tukukan ka choyüay.','¡Trajeron todas las semillas! Un día mi huerto va a brotar de nuevo.')],gift:()=>{S.items.lawen+=3;S.items.mudai+=2;return L('','Küla lawen ka epu mudai.','Tres lawen y dos mudai.')}},
 remo:{t:'fetch',title:L('','Wampo ñi remo','El remo del bote'),giver:'c_kanete',look:'fisher',who:'Challwafe',chest:'hid2',
  ask:[L('Challwafe','Ñi remo ñamüy. Lafken inaltu, Kangkan lewfü willi püle, kiñe che ellkafi.','Se perdió mi remo. Alguien lo escondió junto al mar, al sur del río Imperial.'),
       L('Challwafe','Küpaltuaimi?','¿Me lo traerás?')],
  wait:[L('Challwafe','Lafken inaltu, Kangkan willi püle.','Junto al mar, al sur del Imperial.')],
  found:L('','Kiñe remo! Challwafe ñi remo am?','¡Un remo! ¿Será el del pescador?'),
  done:[L('Challwafe','Ñi remo! Wüle ka lafken mew amuan.','¡Mi remo! Mañana vuelvo al mar.')],gift:()=>{S.items.charki+=2;S.gold+=30;return L('','Epu charki ka küla mari ngülliw.','Dos charki y treinta ngülliw.')}},
 ngulliw:{t:'bring',title:L('','Pukem mew ngülliw','Piñones para el invierno'),giver:'l_ralko',look:'kuku',fem:1,who:'Kuku',need:{ngulliw:5},
  ask:[L('Kuku','Pukem küpay. Kechu ngülliw duamün; tañi kuwü wedaley.','Llega el invierno. Necesito cinco piñones; mis manos ya no pueden.')],
  wait:[L('Kuku','Kechu ngülliw duamün.','Necesito cinco piñones.')],
  done:[L('Kuku','Kechu ngülliw! Chaltu may.','¡Cinco piñones! Gracias.')],gift:()=>{S.items.lawen+=2;S.items.charki+=2;return L('','Epu lawen ka epu charki.','Dos lawen y dos charki.')}},
 llika:{t:'fetch',title:L('','Challwafe ñi llika','La red de la pescadora'),giver:'c_kastro',look:'fisherw',fem:1,who:'Challwafe',inPlace:'l_chilwe',
  ask:[L('Challwafe','Ñi llika Chilwe lof mew mülewey. Küpaltuaimi?','Mi red quedó en la comunidad de Chilwe. ¿Me la traes?')],
  wait:[L('Challwafe','Chilwe lof mew müley ñi llika.','Mi red está en la comunidad de Chilwe.')],
  found:L('','Kiñe llika! Kastro mew challwafe ñi llika.','¡Una red! Es la de la pescadora de Kastro.'),
  done:[L('Challwafe','Ñi llika! Chaltu may, lamngen.','¡Mi red! Gracias, hermano.')],gift:()=>{S.gold+=50;S.items.kofke+=2;return L('','Kechu mari ngülliw ka epu kofke.','Cincuenta ngülliw y dos kofke.')}},
 werkun1:{t:'deliver',title:L('','Werkün: Lleulleu ka Temukuyen','Mensaje: de Lleulleu a Temukuyen'),giver:'l_lleulleu',look:'vecino',who:'Werken',to:'l_temukuykuy',
  ask:[L('Werken','Longko kiñe dungu werküy Temukuyen longko mew. Yeaimün?','El longko manda un mensaje al longko de Temukuyen. ¿Lo llevan ustedes?')],
  wait:[L('Werken','Temukuyen longko mew yeaimün tüfa dungu.','Lleven este mensaje al longko de Temukuyen.')],
  arrive:[L('Longko','Lleulleu longko ñi dungu? Kümey. Kiñe trawün mew dunguaiñ.','¿Un mensaje del longko de Lleulleu? Bien. Hablaremos en un trawün.')],
  gift:()=>{S.items.ngulliw+=3;S.gold+=20;return L('','Küla ngülliw ka epu mari ngülliw.','Tres piñones y veinte ngülliw.')}},
 werkun2:{t:'deliver',title:L('','Werkün: Rawe ka Wente Williche','Mensaje: de Rawe a Wente Williche'),giver:'l_rawe',look:'vecino',who:'Werken',to:'l_williche',
  ask:[L('Werken','Ñaña longko kiñe dungu werküy Wente Williche longko mew. Yeaimün?','La ñaña longko manda un mensaje al longko de Wente Williche. ¿Lo llevan?')],
  wait:[L('Werken','Wente Williche longko mew yeaimün tüfa dungu.','Lleven este mensaje al longko de Wente Williche.')],
  arrive:[L('Longko','Rawe ñaña longko ñi dungu? Kümey. Chaltu may.','¿Un mensaje de la ñaña longko de Rawe? Bien. Gracias.')],
  gift:()=>{S.items.mudai+=2;S.gold+=20;return L('','Epu mudai ka epu mari ngülliw.','Dos mudai y veinte ngülliw.')}},
 reencuentro:{t:'deliver',title:L('','Kiñe familia, epu mapu','Una familia, dos tierras'),giver:'l_rukachoroy',look:'kuku',fem:1,who:'Kuku',to:'l_pewenko',
  ask:[L('Kuku','Ñi lamngen Gulu mapu mew müley, Pewenko lof mew. Kuyfi may tañi penofiel.','Mi hermana vive en Gulumapu, en la comunidad Pewenko. Hace mucho que no la veo.'),
       L('Kuku','Tüfa ñi wirin yeaimün ñi lamngen mew?','¿Le llevan esta carta mía a mi hermana?')],
  wait:[L('Kuku','Pewenko lof mew müley ñi lamngen.','Mi hermana está en la comunidad Pewenko.')],
  arrive:[L('Longko','Puel mapu mew ñi lamngen ñi wirin? Ayüwüy ñi piwke!','¿Una carta de mi hermana de Puelmapu? ¡Se alegra mi corazón!')],
  gift:()=>{S.items.lawen+=2;S.gold+=40;return L('','Epu lawen ka meli mari ngülliw.','Dos lawen y cuarenta ngülliw.')}},
 radio:{t:'deliver',title:L('','Radio mew dungu','La grabación para la radio'),giver:'c_chawrakawin',look:'teacher',fem:1,who:'Radio mew',to:'c_kastro',toNpc:'mapu',
  ask:[L('Radio mew','Mapudungun mew kiñe ngütram wirintukufiñ. Kastro mew radio mew yeaimün?','Grabé un relato en mapudungun. ¿Lo llevan a la radio de Castro?')],
  wait:[L('Radio mew','Kastro mew yeaimün.','Llévenlo a Castro.')],
  arrive:[L('Lamngen','Mapudungun mew ngütram! Radio mew allkütuaiñ.','¡Un relato en mapudungun! Lo escucharemos en la radio.')],
  gift:()=>{S.gold+=60;return L('','Kayu mari ngülliw.','Sesenta ngülliw.')}},
 esc_kuku:{t:'escort',title:L('','Kuku Temuko püle amuy','La kuku va a Temuco'),giver:'l_wapi',look:'kuku',fem:1,who:'Kuku',to:'c_temuko',
  ask:[L('Kuku','Ñi ñawe Temuko mew müley. Kisu küpa amulan. Amuaiñ?','Mi hija vive en Temuco. Quiero ir con alguien. ¿Vamos?')],
  walk:[L('Kuku','Kümey, amuaiñ.','Bien, vamos.')],
  done:[L('Kuku','Temuko mew akuiñ! Chaltu may, pu weche.','¡Llegamos a Temuco! Gracias, jóvenes.')],gift:()=>{S.items.kofke+=3;S.gold+=30;return L('','Küla kofke ka küla mari ngülliw.','Tres kofke y treinta ngülliw.')}},
 esc_pichi:{t:'escort',title:L('','Ñamküley kiñe pichi wentru','Un niño perdido'),giver:'c_melipulli',look:'child',who:'Pichi wentru',to:'l_puyewe',
  ask:[L('Pichi wentru','Ñamün... Ñi chaw ñi lof Puyewe pingey. Iñchiw amuayu?','Me perdí... La comunidad de mi papá se llama Puyewe. ¿Vas conmigo?')],
  walk:[L('Pichi wentru','Amuaiñ!','¡Vamos!')],
  done:[L('Longko','Ñi fotüm! Chaltu may, pu weche.','¡Mi hijo! Gracias, jóvenes.')],gift:()=>{S.items.mudai+=2;S.items.lawen+=1;S.gold+=30;return L('','Epu mudai, kiñe lawen ka küla mari ngülliw.','Dos mudai, un lawen y treinta ngülliw.')}},
 esc_ngure:{t:'escort',title:L('','Ngürekafe Junín püle','La tejedora va a Junín'),giver:'l_pichileufu',look:'kuku',fem:1,who:'Ngürekafe',to:'c_junin',
  ask:[L('Ngürekafe','Ñi makuñ Junín mew fendean. Eymün iñchiñ amuaiñ?','Voy a vender mis ponchos en Junín. ¿Vienen conmigo?')],
  walk:[L('Ngürekafe','Kümey, amuaiñ.','Bien, vamos.')],
  done:[L('Ngürekafe','Junín mew akuiñ. Tüfa eymün mew.','Llegamos a Junín. Esto es para ustedes.')],gift:()=>{S.gear.trariwe?S.gold+=80:S.gear.trariwe=1;return L('','Kiñe trariwe!','Una faja tejida (trariwe): más vida para todos. (Si ya la tenían, ochenta ngülliw.)')}},
 /* ---------- Dec 2026: the three heroes from Kewün Newen and Kuyfi Mapu join through these (recruit:1) */
 r_lienkura:{t:'collect',recruit:'lienkura',title:L('','Lienkura ñi chillka','El cuaderno de Lienkura'),giver:'l_lafkenmawida',look:'lienkura',fem:1,who:'Lienkura',
  ask:[L('Lienkura','Mari mari! Iñche Lienkura. Kom lafkenche nemül wirintukuken ñi chillka mew.','¡Hola! Soy Lienkura. Anoto en mi cuaderno todas las palabras lafkenche.'),
       L('Lienkura','Küla nemül petu duamniefiñ. Pu fücha che Lleulleu, Pilmaiken ka Wapiko mew kimniey.','Me faltan tres palabras. Las saben los mayores de Lleulleu, Pilmaiken y Wapiko.'),
       L('Lienkura','Ramtukaimün? Feymew eymün iñchiñ amuaiñ.','¿Les preguntan? Después voy con ustedes.')],
  wait:[L('Lienkura','Lleulleu, Pilmaiken ka Wapiko mew pu fücha che ramtukaimün.','Pregunten a los mayores de Lleulleu, Pilmaiken y Wapiko.')],
  parts:{kollof:{place:'l_lleulleu',who:'Fücha',look:'elder',give:L('Fücha','Lienkura ñi chillka mew? «Kollof»: lafken mew entukeiñ, kofke reke ikeiñ.','¿Para el cuaderno de Lienkura? «Kollof»: lo sacamos del mar y lo comemos como pan.'),gl:'la palabra «kollof» (cochayuyo)'},
         wampu:{place:'l_pilmaiken',who:'Fücha',look:'elder',give:L('Fücha','«Wampo»: kuyfi aliwen mew dewmakefuiñ, lafken mew amukefuiñ.','«Wampo»: antes lo hacíamos de un árbol y salíamos al mar en él.'),gl:'la palabra «wampo» (canoa)'},
         lafkenche:{place:'l_wapi',who:'Kuku',look:'kuku',fem:1,give:L('Kuku','«Ngenko»: ko ñi ngen. Yamfinge ko, feyti ngenko adkintukey.','«Ngenko»: el dueño del agua. Respeta el agua: él la cuida.'),gl:'la palabra «ngenko»'}},
  done:[L('Lienkura','Kom nemül nieiñ! Chaltu may.','¡Ya tenemos todas las palabras! Gracias.'),
        L('Lienkura','Fillke nemül mew müley newen. Fewla eymün iñchiñ amuaiñ.','En cada palabra hay poder. Ahora voy con ustedes.')],
  gift:()=>{joinParty('lienkura');sfx('lvl');return L('','Lienkura kellualu ngey.','Lienkura se une. Su newen, «Kewün newen», golpea a todos los enemigos con palabras; su palabra es «Choyün».')}},
 r_liwen:{t:'escort',recruit:'liwen',title:L('','Liwen ñi rüpü','El camino de Liwen'),giver:'l_kuyfiko',look:'liwen',fem:1,who:'Liwen',to:'l_pewenko',
  ask:[L('Liwen','Mari mari. Iñche Liwen.','Hola. Soy Liwen.'),
       L('Liwen','Kom chem kake rume ngey. Tüfa mapu kimlafiñ; pewen müten kimfiñ.','Todo es tan distinto. No reconozco esta tierra; solo reconozco los pewenes.'),
       L('Liwen','Pewenko mew, pewen ñi lof mew, yeamun?','¿Me llevan a Pewenko, la comunidad de los pewenes?')],
  walk:[L('Liwen','Amuaiñ. Ülkantuan rüpü mew.','Vamos. Voy cantando en el camino.')],
  done:[L('Liwen','Feyti ül... Kimfiñ tüfa ül. Iñche ñi chuchu ülkantukefuy.','Esa canción... Conozco esa canción. Mi abuela la cantaba.'),
        L('Liwen','Chem antü am fewla? Kimlan. Welu kümey: eymün iñchiñ amuaiñ.','¿Qué día será hoy? No sé. Pero está bien: voy con ustedes.')],
  gift:()=>{joinParty('liwen');sfx('lvl');return L('','Liwen kellualu ngey.','Liwen se une. Su newen, «Ülkantun», protege a todos con su canto; su palabra es «Ürkütun».')}},
 r_ayelen:{t:'collect',recruit:'ayelen',title:L('','Pichikeche ñi palin','El palin de los niños'),giver:'l_pailawe',look:'ayelen',fem:1,who:'Ayelen',
  ask:[L('Ayelen','Mari mari! Iñche Ayelen. Pichikeche ñi palin dewmaleiñ.','¡Hola! Soy Ayelen. Estamos organizando un palin de niños.'),
       L('Ayelen','Welu wüño ka pali ngelay, ka kake lof ñi pichikeche duamnieiñ.','Pero no hay wüño ni pali, y necesitamos a los niños de otra comunidad.'),
       L('Ayelen','Rüpükura mew wüño, Temukuyen mew pali müley. Kallfükura ñi pichikeche ka mütrümaimün?','En Rüpükura hay wüño, en Temukuyen hay una pali. ¿Y invitan a los niños de Kallfükura?')],
  wait:[L('Ayelen','Rüpükura mew wüño, Temukuyen mew pali, ka Kallfükura ñi pichikeche.','Wüño en Rüpükura, la pali en Temukuyen, y los niños de Kallfükura.')],
  parts:{wuno:{place:'l_rupukura',who:'Fücha',look:'elder',give:L('Fücha','Palin mew? Tüfa wüño yemün.','¿Para el palin? Lleven estos wüño.'),gl:'unos wüño'},
         pali:{place:'l_temukuykuy',who:'Kuku',look:'kuku',fem:1,give:L('Kuku','Tüfa kiñe pali. Ñi chaw dewmafi kuyfi.','Aquí tienen una pali. La hizo mi padre hace tiempo.'),gl:'una pali'},
         kona:{place:'l_kallfukura',who:'Pichi wentru',look:'child',give:L('Pichi wentru','Palin?! May, amuaiñ!','¿¡Palin!? ¡Sí, vamos!'),gl:'a los niños de Kallfükura'}},
  done:[L('Ayelen','Kom nieiñ! Fewla palikayiñ!','¡Tenemos todo! ¡Ahora a jugar palin!'),
        L('','Pichikeche palikey, ka ayüwküleingün.','Los niños juegan palin y están felices.'),
        L('Ayelen','Eymün iñchiñ amuaiñ. Ayüwün mew kelluwayiñ.','Voy con ustedes. Les ayudaré con alegría.')],
  gift:()=>{joinParty('ayelen');sfx('lvl');return L('','Ayelen kellualu ngey.','Ayelen se une. Su newen, «Ayekan», cura y fortalece a todos; su palabra es «Ayüwün».')}},
 /* ---------- Dec 2026: side quests in the new places */
 werkun3:{t:'deliver',title:L('','Werkün: Angol ka Kallfükura','Mensaje: de Angol a Kallfükura'),giver:'c_angol',look:'teacher',fem:1,who:'Radio mapuche',to:'l_kallfukura',
  ask:[L('Radio mapuche','Radio mew kiñe trawün wirintukuiñ. Kallfükura ñaña longko kimay. Yeaimün tüfa dungu?','En la radio anunciamos un trawün. La ñaña longko de Kallfükura debe saberlo. ¿Le llevan el mensaje?')],
  wait:[L('Radio mapuche','Kallfükura ñaña longko mew yeaimün tüfa dungu.','Lleven este mensaje a la ñaña longko de Kallfükura.')],
  arrive:[L('Ñaña longko','Trawün Angol mew? Kümey, kom amuaiñ.','¿Un trawün en Angol? Bien, iremos todos.')],
  gift:()=>{S.items.kofke+=2;S.gold+=40;return L('','Epu kofke ka meli mari ngülliw.','Dos kofke y cuarenta ngülliw.')}},
 ngurewe:{t:'fetch',title:L('','Ñamüy ñi ngürewe','La herramienta de tejer'),giver:'c_pukon',look:'kuku',fem:1,who:'Ngürekafe',inPlace:'l_kuyfiko',
  ask:[L('Ngürekafe','Pukon mew ñi ngürekan fendeken. Welu ñi ngürewe Kuyfiko mew mülewey. Küpaltuaimi?','En Pucón vendo mis tejidos. Pero dejé mi ngürewe en Kuyfiko. ¿Me lo traes?')],
  wait:[L('Ngürekafe','Kuyfiko mew müley ñi ngürewe.','Mi ngürewe está en Kuyfiko.')],
  found:L('','Kiñe ngürewe! Pukon mew ngürekafe ñi ngürewe.','¡Un ngürewe! Es el de la tejedora de Pucón.'),
  done:[L('Ngürekafe','Ñi ngürewe! Fewla ka ngürekayan.','¡Mi ngürewe! Ahora puedo volver a tejer.')],gift:()=>{S.gold+=60;S.items.lawen+=1;return L('','Kayu mari ngülliw ka kiñe lawen.','Sesenta ngülliw y un lawen.')}},
 merken:{t:'bring',title:L('','Trawün mew iyael','Comida para el trawün'),giver:'c_pangipulli',look:'seller',who:'Kocinera',need:{merken:2},
  ask:[L('Kocinera','Trawün mew iyael dewmayan, welu merkeñ ngelay. Epu merkeñ küpaltuaimün?','Voy a cocinar para el trawün, pero no tengo merkén. ¿Me traen dos merkén?')],
  wait:[L('Kocinera','Epu merkeñ duamniefiñ.','Necesito dos merkén.')],
  done:[L('Kocinera','Merkeñ! Fewla kom ñi iyael kümeay.','¡Merkén! Ahora toda la comida va a quedar rica.')],gift:()=>{S.items.charki+=3;S.items.mudai+=1;return L('','Küla charki ka kiñe mudai.','Tres charki y un mudai.')}},
 esc_feria:{t:'escort',title:L('','Kuku Angol feria mew','La kuku va a la feria de Angol'),giver:'l_kallfukura',look:'kuku',fem:1,who:'Kuku',to:'c_angol',
  ask:[L('Kuku','Ñi poñü Angol feria mew fendean. Kisu küpa amulan. Amuaiñ?','Voy a vender mis papas en la feria de Angol. Quiero ir con alguien. ¿Vamos?')],
  walk:[L('Kuku','Kümey, amuaiñ.','Bien, vamos.')],
  done:[L('Kuku','Angol mew akuiñ! Chaltu may, pu weche.','¡Llegamos a Angol! Gracias, jóvenes.')],gift:()=>{S.items.kofke+=2;S.items.ngulliw+=2;S.gold+=30;return L('','Epu kofke, epu ngülliw ka küla mari ngülliw.','Dos kofke, dos piñones y treinta ngülliw.')}},
 esc_wirin:{t:'escort',title:L('','Mapu ñi üy','Los nombres de la tierra'),giver:'c_ainil',look:'teacher',fem:1,who:'Chillkatufe',to:'l_rawe',
  ask:[L('Chillkatufe','Mapu ñi üy wirikan. Rawe lof mew fücha che ramtuan. Eymün iñchiñ amuaiñ?','Escribo los nombres de los lugares. Quiero preguntar a los mayores de Rawe. ¿Vienen conmigo?')],
  walk:[L('Chillkatufe','Amuaiñ!','¡Vamos!')],
  done:[L('Chillkatufe','Rawe mew akuiñ. Fücha che mew ramtuan. Chaltu may!','Llegamos a Rawe. Voy a preguntar a los mayores. ¡Gracias!')],gift:()=>{S.items.ngulliw+=4;S.gold+=30;return L('','Meli ngülliw ka küla mari ngülliw.','Cuatro piñones y treinta ngülliw.')}}};
const qs=id=>S.flags['q:'+id]||0;
const qset=(id,v)=>{S.flags['q:'+id]=v;persist()};

/* ---------- quest givers and seed givers added to their places ---------- */
function addToPlace(key,o){
  const m=MAPS[key];if(!m)return;
  const g=m.rows.map(r=>[...r]),R=reachable(g,m.arrive[0],m.arrive[1]),used=new Set(m.ents.map(e=>e.x+','+e.y));
  const ok=R.filter(([x,y])=>y<m.h-3&&g[y][x]===','&&!used.has(x+','+y)&&Math.abs(x-m.arrive[0])>1&&[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>WALK.has(g[y+b][x+a])).length>=3);
  const r=prng(key+(o.id||o.chest)),at=ok[Math.floor(r()*ok.length)];if(!at)return;
  if(o.chest){g[at[1]][at[0]]='C';m.rows=g.map(rw=>rw.join(''));(m.chests=m.chests||{})[at[0]+','+at[1]]=o.chest;return}
  m.ents.push(Object.assign({kind:'npc',x:at[0],y:at[1],dir:'down',fixed:1},o))}
for(const id in QUESTS){const q=QUESTS[id];
  addToPlace(q.giver,{id:'q_'+id,look:q.look,fem:q.fem,talk:()=>questTalk(id),bub:['!']});
  if(q.inPlace)addToPlace(q.inPlace,{chest:'q:'+id});
  if(q.parts)for(const p in q.parts){const P2=q.parts[p];addToPlace(P2.place,{id:'q_'+id+'_'+p,look:P2.look,fem:P2.fem,talk:()=>partTalk(id,p)})}}
/* the quest items and treasure hidden behind a false tree on the world map */
const HIDDEN={hid1:'q:makun',hid2:'q:remo',hid3:'w_hid3',hid4:'w_hid4',hid5:'w_hid5',hid6:'w_hid6',hid7:'w_hid7',hid8:'w_hid8'};
for(const h in HIDDEN)if(WORLDPTS[h+'_chest'])MAPS.wallmapu.chests[WP(h+'_chest')]=HIDDEN[h];

function questTalk(id){
  const q=QUESTS[id],st=qs(id);
  if(st===2)return say([L(q.who,'Chaltu may, pu weche!','¡Gracias, jóvenes!')]);
  if(st===0){if(S.esc&&q.t==='escort')return say([L(q.who,'Kiñe che yeniefimün. Wüle amuaiñ.','Ya van acompañando a alguien. Iremos otro día.')]);
    return say(q.ask,()=>choose({m:'Kelluaimi?',es:'¿Ayudas?'},[{m:'May, kelluan.',g:gl('Sí, ayudo'),v:1},{m:'Fewla no.',g:gl('Ahora no'),v:0}],v=>{
      if(!v)return;qset(id,1);sfx('ok');
      if(q.t==='escort'){S.esc={id,look:q.look,fem:q.fem,to:q.to};ents=ents.filter(e=>e.id!=='q_'+id);spawnFollower();return say(q.walk)}
      say([L('','('+q.title.m+')','Nuevo encargo: '+q.title.es+'. Está en el menú, en Dungu.')])},true,true))}
  /* active */
  if(q.t==='fetch'&&S.flags['qi:'+id])return finish(id);
  if(q.t==='bring'){const k=Object.keys(q.need)[0];if((S.items[k]||0)>=q.need[k]){S.items[k]-=q.need[k];return finish(id)}}
  if(q.t==='collect'&&Object.keys(q.parts).every(p=>S.flags['qp:'+id+':'+p]))return finish(id);
  say(q.wait)}
function finish(id){const q=QUESTS[id];qset(id,2);sfx('lvl');const g=q.gift();persist();say((q.done||q.arrive).concat([g]))}
function partTalk(id,p){const q=QUESTS[id],P2=q.parts[p];
  if(qs(id)!==1)return say([L(P2.who,'Mari mari! Chumleimi?','¡Hola! ¿Cómo estás?')]);
  if(S.flags['qp:'+id+':'+p])return say([L(P2.who,q.who+' mew yeaimün.','Llévenselo a '+(q.who==='Kuku'?'la kuku':q.who)+'.')]);
  S.flags['qp:'+id+':'+p]=1;persist();sfx('pick');say([P2.give,L('','('+P2.gl+')','Tienen '+P2.gl+'.')])}
/* deliveries: the longko (or the city's Mapuche resident) who receives the message */
for(const id in QUESTS){const q=QUESTS[id];if(q.t!=='deliver')continue;const m=MAPS[q.to];if(!m)continue;
  const e=m.ents.find(e=>e.id===q.to+'_'+(q.toNpc||'lonko'));if(!e)continue;const old=e.talk;
  e.talk=()=>{if(qs(id)===1)return finish(id);old()}}
/* the chests: quest items, the hidden treasure, the caves' gear */
{const old=openChest2;openChest2=function(x,y,what){
  if(typeof what==='string'&&what.startsWith('q:')){const id=what.slice(2),q=QUESTS[id];S.flags['qi:'+id]=1;sfx('lvl');
    return say([q.found||L('','Kiñe chem müley.','Hay algo aquí.'),L('','('+q.title.m+')',qs(id)===1?'Llévenselo a quien lo busca.':'Alguien debe estar buscándolo.')])}
  const T2={w_hid3:()=>{S.gold+=70;S.items.lawen+=1;return L('','Regle mari ngülliw ka kiñe lawen!','Setenta ngülliw y un lawen.')},
    w_hid4:()=>{S.items.mudai+=3;S.items.ngulliw+=4;return L('','Küla mudai ka meli ngülliw!','Tres mudai y cuatro piñones.')},
    w_hid5:()=>{S.items.charki+=3;S.gold+=50;return L('','Küla charki ka kechu mari ngülliw!','Tres charki y cincuenta ngülliw.')},
    w_hid6:()=>{S.items.merken+=3;S.gold+=60;return L('','Küla merkeñ ka kayu mari ngülliw!','Tres merkeñ y sesenta ngülliw.')},
    w_hid7:()=>{S.items.kofke+=3;S.gold+=80;return L('','Küla kofke ka pura mari ngülliw!','Tres kofke y ochenta ngülliw.')},
    w_hid8:()=>{S.items.lawen+=2;S.items.charki+=2;S.gold+=90;return L('','Epu lawen, epu charki ka aylla mari ngülliw!','Dos lawen, dos charki y noventa ngülliw.')},
    g_trapelakucha:()=>{S.gear.trapelakucha=1;return L('','Kiñe trapelakucha!','Un trapelakucha de plata: defensa +1 para todos.')},
    g_wuno:()=>{S.gear.wuno=1;return L('','Kiñe wüño!','Un wüño, palo de palin antiguo: las palabras de poder limpian más.')},
    g_trariwe:()=>{if(S.gear.trariwe){S.gold+=80;return L('','Pura mari ngülliw!','Ochenta ngülliw.')}S.gear.trariwe=1;return L('','Kiñe trariwe!','Una faja tejida (trariwe): +6 de vida máxima para todos.')},
    g_limay:()=>{S.gold+=150;S.items.lawen+=2;S.items.mudai+=2;return L('','Kiñe pataka kechu mari ngülliw, epu lawen ka epu mudai!','Ciento cincuenta ngülliw, dos lawen y dos mudai.')}};
  if(T2[what]){sfx('lvl');return say([T2[what]()])}
  return old(x,y,what)}}

/* ---------- escort: whoever walks with the party follows one step behind, across maps ---------- */
function spawnFollower(){
  if(!S.esc||!M)return;ents=ents.filter(e=>e.id!=='esc');
  const q=QUESTS[S.esc.id];let at=null;
  for(const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1]]){const x=P.x+dx,y=P.y+dy;if(x>=0&&y>=0&&x<M.w&&y<M.h&&walk(x,y)&&!entAt(x,y)){at=[x,y];break}}
  if(!at)at=[P.x,P.y];
  ents.push({id:'esc',kind:'npc',look:S.esc.look,fem:S.esc.fem,x:at[0],y:at[1],dir:P.dir,fixed:1,talk:()=>{
    say([L(q.who,PLACEDEF[S.esc.to].name+' püle amuleiñ.','Vamos hacia '+PLACEDEF[S.esc.to].es+'.')],()=>choose({m:'Amuleaiñ?',es:'¿Seguimos?'},
      [{m:'May, amuleaiñ.',g:gl('Sí, seguimos'),v:1},{m:'Wüle amuaiñ.',g:gl('Otro día (vuelve a su casa)'),v:0}],v=>{
        if(v===0){const id=S.esc.id;S.esc=null;qset(id,0);ents=ents.filter(e=>e.id!=='esc');say([L(q.who,'Kümey. Wüle amuaiñ.','Bueno. Iremos otro día.')])}},true,true))}})}
{const old=loadMap;loadMap=function(...a){const r=old.apply(this,a);
  /* who still has something to ask (!), who waits for a message, who has left with the party */
  for(const id in QUESTS){const q=QUESTS[id],st=qs(id),g=ents.find(e=>e.id==='q_'+id);
    if(g){if((q.t==='escort'&&st>=1)||(q.recruit&&st===2))ents=ents.filter(e=>e!==g);else g.bub=st?null:['!']}
    if(q.t==='deliver'&&CUR===q.to){const t=ents.find(e=>e.id===q.to+'_'+(q.toNpc||'lonko'));if(t&&st===1)t.bub=['!']}}
  if(S.esc){if(CUR===S.esc.to){const id=S.esc.id;S.esc=null;finish(id)}else spawnFollower()}return r}}
{const old=onStep;onStep=function(){const e=S.esc&&ents.find(e=>e.id==='esc');
  if(e&&!(e.x===P.x&&e.y===P.y)){e.dir=P.ox>e.x?'right':P.ox<e.x?'left':P.oy>e.y?'down':'up';e.x=P.ox;e.y=P.oy;e.mv=true;e.wait=8}
  return old.apply(this,arguments)}}
{const old=tryMove;tryMove=function(d){const [dx,dy]=DV[d],e=S.esc&&entAt(P.x+dx,P.y+dy);
  if(e&&e.id==='esc'){e.x=P.x;e.y=P.y}                       /* step past the one you walk with: swap places */
  return old.apply(this,arguments)}}

/* ---------- the quest log, in the pause menu ---------- */
function questLog(){
  const act=Object.keys(QUESTS).filter(id=>qs(id)===1),done=Object.keys(QUESTS).filter(id=>qs(id)===2);
  if(!act.length&&!done.length)return say([L('','Petu dungu ngelay.','Todavía no tienen encargos. Busquen a quien tenga «!» sobre la cabeza.')]);
  choose({m:'Dungu',es:'Encargos: '+act.length+' en curso, '+done.length+' cumplidos'},
    act.map(id=>({m:QUESTS[id].title.m,g:gl(QUESTS[id].title.es+' · '+PLACEDEF[QUESTS[id].giver].name),v:id}))
    .concat(done.map(id=>({m:'✓ '+QUESTS[id].title.m,g:gl(QUESTS[id].title.es+' (cumplido)'),v:'x',dis:true})))
    .concat([{m:'◀',v:'x'}]),v=>{if(!v||v==='x')return;say(QUESTS[v].wait||QUESTS[v].walk)},true)}

/* ---------- the caves ---------- */
const CAVES={
 cave_nahuel:{name:'Lolo Nawelfüta',es:'Una cueva en Nahuelbuta: dos piedras, dos losas',gear:'g_wuno',rows:[
  '################',
  '#......C.......#',
  '#..............#',
  '######GGGG######',
  '#..............#',
  '#..B.......B...#',
  '#..............#',
  '#...O.....O....#',
  '#..............#',
  '#######..#######']},
 cave_puyewe:{name:'Lolo Puyewe',es:'Un túnel de lava bajo el volcán: llaves y puertas',gear:'g_trapelakucha',rows:[
  '################',
  '#..k.#....#..C.#',
  '#....L....#....#',
  '#....#....L....#',
  '######....######',
  '#..............#',
  '#..k...........#',
  '#..............#',
  '#######..#######']},
 cave_chilwe:{name:'Lolo Chilwe',es:'Una cueva junto al mar de Chiloé',gear:'g_trariwe',rows:[
  '################',
  '#.....C........#',
  '#..............#',
  '#######GG#######',
  '#..............#',
  '#.B.....~~.....#',
  '#.......~~..B..#',
  '#..O.........O.#',
  '#..............#',
  '#######..#######']},
 cave_limay:{name:'Lolo Limay',es:'Una cueva en el cañón del Limay',gear:'g_limay',rows:[
  '################',
  '#.C..#...#..k..#',
  '#....L...G.....#',
  '######...#######',
  '#..............#',
  '#..B....O......#',
  '#..............#',
  '#######..#######']}};
for(const key in CAVES){if(!WORLDPTS[key])continue;const c=CAVES[key],rows=c.rows,H2=rows.length,W2=rows[0].length;
  const chests={};rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='C')chests[x+','+y]=c.gear}));
  const [wx,wy]=placeExit(key);
  MAPS[key]={name:c.name,g:{es:c.es},floor:'.',bg:'cave',song:'cave',region:'cave',rows,w:W2,h:H2,chests,ents:[],edges:{down:{to:'wallmapu',x:wx,y:wy}},arrive:[7,H2-2]};
  MAPS.wallmapu.enter[WP(key)]={to:key,x:7,y:H2-2,dir:'up'};PLACE_AT[WP(key)]=key}
/* the cave mouth and the false tree, on the world map */
function caveMouth(){if(HCACHE.cave)return HCACHE.cave;const [cv,c]=mk(24,16);
  ell(c,12,10,11,7,'#2a2620');ell(c,12,11,9,6,'#0a0806');ell(c,12,13,7,3,'#000');R(c,3,14,18,2,'rgba(0,0,0,.25)');return HCACHE.cave=cv}
{const old=worldProp;worldProp=function(ch,x,y){
  if(ch==='e'&&CAVES[PLACE_AT[x+','+y]]){const cv=caveMouth();return {y:y-.2,cvs:cv,dx:x*T-4,dy:y*T-6,sh:null}}
  if(ch==='*')return old('T',x,y);
  return old(ch,x,y)}}
/* ---------- scenery never hides a puzzle ----------
   A tree, roof or peak drawn in front of a puzzle (blocks, plates, grates, keys, locks, stones, chests) or of the
   floor around it is see-through where it covers them.  On the world map the same goes for chests, gates and
   entrances, except the chests of the hidden pockets, which are meant to be found. */
{const PZ='BOGLkKHCQqE';
 const oldBL=buildLayers;buildLayers=function(){oldBL.apply(this,arguments);if(!M||!PROPS)return;
  const keep=new Set();
  if(M.world){const hidden=new Set(Object.keys(HIDDEN).map(h=>WORLDPTS[h+'_chest']&&WP(h+'_chest')).filter(Boolean));
    for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const c=grid[y][x];if((c==='C'||c==='d'||c==='e')&&!hidden.has(x+','+y))keep.add(x+','+y)}}
  else for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){const c=grid[y][x];if(!(PZ.includes(c)||(M.chests&&M.chests[x+','+y])))continue;
    for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const X=x+a,Y=y+b;if(X<0||Y<0||X>=M.w||Y>=M.h)continue;const cc=grid[Y][X];if(PZ.includes(cc)||WALK.has(cc))keep.add(X+','+Y)}}
  if(!keep.size)return;
  const pts=[...keep].map(k=>k.split(',').map(Number));
  for(const p of PROPS){if(!p.cvs||!p.cvs.width)continue;let mask=null;
    /* the 2x drawing, when there is one, so the see-through copy looks like its neighbours */
    const lk=p.cvs._lk,im=lk&&!/^tree_pewen/.test(lk)&&typeof kyLandIm==='function'?kyLandIm(lk):null,hi=im||HDP.get(p.cvs)||null,cv0=p.cvs,dx0=p.dx,dy0=p.dy;
    if(im){const w=im.naturalWidth>>1,h=im.naturalHeight>>1,ox=p.dx+p.cvs.width/2,oy=p.dy+p.cvs.height,[lo,l]=mk(w,h);l.imageSmoothingEnabled=true;l.drawImage(im,0,0,w,h);p.cvs=lo;p.dx=Math.round(ox-w/2);p.dy=oy-h}
    for(const [x,y] of pts){if(p.y<=y+.95)continue;
      const L=Math.max(p.dx,x*T),R2=Math.min(p.dx+p.cvs.width,x*T+16),Tp=Math.max(p.dy,y*T),Bt=Math.min(p.dy+p.cvs.height,y*T+16);if(R2<=L||Bt<=Tp)continue;
      if(!mask)mask=mk(p.cvs.width,p.cvs.height);mask[1].fillStyle='#000';mask[1].fillRect(L-p.dx,Tp-p.dy,R2-L,Bt-Tp)}
    if(!mask){p.cvs=cv0;p.dx=dx0;p.dy=dy0;continue}
    const [cv,c]=mk(p.cvs.width,p.cvs.height);c.drawImage(p.cvs,0,0);c.globalCompositeOperation='destination-out';c.globalAlpha=.62;c.drawImage(mask[0],0,0);p.cvs=cv;
    if(hi){const W2=cv.width*2,H2=cv.height*2,[h2c,hc]=mk(W2,H2);hc.drawImage(hi,0,0,W2,H2);hc.globalCompositeOperation='destination-out';hc.globalAlpha=.62;hc.drawImage(mask[0],0,0,W2,H2);HDP.set(cv,h2c)}}}}
