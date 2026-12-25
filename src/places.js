/* ============================================================
   LOF KA WARIA · the communities and the cities of Wallmapu
   There is no central lof.  As in the old organization of the Mapuche, each lof is its own community under its
   own longko (or ñaña longko), and the lofs of a land share a fütal mapu: Lafkenmapu (the coast), Lelfünmapu (the
   central valley, Nagche and Wenteche), Inapiremapu (the foothills), Pewenmapu (the Andes), Willimapu (the
   south), Puelmapu (east of the Andes) and Pikunmapu (the north, up to the Aconcagua).  The lofs lie scattered over the map and the players can walk into
   any of them; the cities (waria) mix Mapuche and wingka, and their micros link the cities already visited.
   Each place's map is drawn here from its key (the same every time); WORLDPTS (tools/wallmapu.py) says where its
   entrance is.  Every line of Mapudungun is a draft for review (docs/review_all.xlsx, tab 13); the wingka in the
   cities speak Spanish, Chilean or Argentine.
   ============================================================ */
const PLACEDEF={
 /* ---------- Lafkenmapu */
 l_lleulleu:{kind:'lof',name:'Lof Lleulleu',es:'Comunidad del lago Lleulleu · Lafkenmapu',water:1,trees:'lafken',paliwe:1,
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Lleulleu.','Hola, jóvenes. Esta es la comunidad del lago Lleulleu.'),
    L('Longko','Lleulleu lafken petu liftuley. Iñchiñ adkintukeiñ taiñ lafken.','El lago Lleulleu todavía está limpio. Nosotros cuidamos nuestro lago.')]},
  folk:[{look:'childf',fem:1,konew:'lleu1',bub:'Konew!'},
    {look:'fisherw',fem:1,who:'Challwafe',lines:[L('Challwafe','Lleulleu lafken mew challwakeiñ. Salmonera tüfa mew konlay.','En el lago Lleulleu pescamos. La salmonera no ha entrado aquí.')]}]},
 l_pilmaiken:{kind:'lof',name:'Lof Pilmaiken',es:'Comunidad Pilmaiken · Lafkenmapu',water:1,trees:'lafken',
  lonko:{look:'nanaN',fem:1,who:'Ñaña longko',lines:[L('Ñaña longko','Mari mari, pu weche. Tüfa Lof Pilmaiken.','Hola, jóvenes. Esta es la comunidad Pilmaiken.'),
    L('Ñaña longko','Iñchiñ lafkenche ngeiñ. Lafken mew mongekeiñ.','Somos lafkenche. Vivimos del mar.')]},
  folk:[{look:'fisher',who:'Challwafe',lines:[L('Challwafe','Wüle lafken mew amuan wampo mew.','Mañana voy al mar en mi bote.')]},
    {look:'kuku',fem:1,who:'Kuku',lines:[L('Kuku','Mari mari! Chumleimi?','¡Hola! ¿Cómo estás?')]}]},
 l_wapi:{kind:'lof',name:'Lof Wapiko',es:'Comunidad Wapiko, junto al lago · Lafkenmapu',water:1,trees:'lafken',paliwe:1,
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Wapiko.','Hola, jóvenes. Esta es la comunidad Wapiko.'),
    L('Longko','Kuyfi tüfa mew mülekefuiñ; fewla ka tüfa mew müleiñ.','Antes vivíamos aquí; ahora también estamos aquí.')]},
  folk:[{look:'child',who:'Pichi wentru',lines:[L('Pichi wentru','Ayükefiñ palin!','¡Me gusta el palin!')]},
    {look:'elder',who:'Fücha',lines:[L('Fücha','Ñi chaw kuyfi dungu nütramkakefuy.','Mi padre contaba historias antiguas.')]}]},
 /* ---------- Lelfünmapu: Nagche and Wenteche */
 l_temukuykuy:{kind:'lof',name:'Lof Temukuyen',es:'Comunidad Temukuyen · Lelfünmapu (nagche)',trees:'koyam',paliwe:1,
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Temukuyen, Nagche mapu ñi piwke.','Hola, jóvenes. Esto es Temukuyen, el corazón de la tierra nagche.')]},
  folk:[{look:'elder',who:'Nagche fücha',konew:'tem1',bub:'Konew!'},
    {look:'kuku',fem:1,who:'Ngürekafe',loom:1,lines:[L('Ngürekafe','Ngürekafe ngen. Tüfa ñi witral.','Soy tejedora. Este es mi telar.')]}]},
 l_maniwe:{kind:'lof',name:'Lof Mañiwe',es:'Comunidad Mañiwe · Lelfünmapu (nagche)',trees:'pino',
  lonko:{look:'nanaN',fem:1,who:'Ñaña longko',lines:[L('Ñaña longko','Mari mari, pu weche. Tüfa Lof Mañiwe.','Hola, jóvenes. Esta es la comunidad Mañiwe.'),
    L('Ñaña longko','Pino konpay taiñ mapu mew; ko ngewelay.','Los pinos entraron a nuestra tierra; ya no hay agua.')]},
  folk:[{look:'elder',who:'Fücha',lines:[L('Fücha','Kuyfi tüfa mew fentren aliwen mülefuy.','Antes aquí había muchos árboles nativos.')]},
    {look:'childf',fem:1,who:'Pichi domo',lines:[L('Pichi domo','Mari mari! Chumleimi?','¡Hola! ¿Cómo estás?')]}]},
 l_rupukura:{kind:'lof',name:'Lof Rüpükura',es:'Comunidad Rüpükura, cerca de Temuco · Lelfünmapu (wenteche)',trees:'koyam',paliwe:1,garden:1,hook:'wenteche',
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Rüpükura. Iñchiñ wenteche ngeiñ.','Hola, jóvenes. Esta es la comunidad Rüpükura. Somos wenteche.'),
    L('Longko','Kachilla ka poñü ngankeiñ.','Sembramos trigo y papas.')]},
  folk:[{look:'vecino',who:'Wentru',lines:[L('Wentru','Temuko püle amukeiñ ngillakayam.','Vamos a Temuco a vender (y comprar).')]},
    {look:'kuku',fem:1,who:'Kuku',lines:[L('Kuku','Tüfa mew kom mapudungukeiñ.','Aquí todos hablamos mapudungun.')]}]},
 /* ---------- Inapiremapu: the foothills */
 l_folilko:{kind:'lof',name:'Lof Folilko',es:'Comunidad Folilko, al pie de la cordillera · Inapiremapu',trees:'mawida',
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Folilko.','Hola, jóvenes. Esta es la comunidad Folilko.'),
    L('Longko','Tüfa mew ko ka mawida müley.','Aquí hay agua y bosque.')]},
  folk:[{look:'kuku',fem:1,who:'Lawentuchefe',lines:[L('Lawentuchefe','Mawida mew lawen kintukeiñ.','En el monte buscamos remedios.')]},
    {look:'child',who:'Pichi wentru',lines:[L('Pichi wentru','Ayükefiñ palin!','¡Me gusta el palin!')]}]},
 /* ---------- Pewenmapu */
 l_ralko:{kind:'lof',name:'Lof Ralko',es:'Ralko, en el Alto Biobío · Pewenmapu',trees:'pewen',hook:'pewenche',
  lonko:{look:'nanaN',fem:1,who:'Pewenche ñaña',talk:()=>ralkoTalk()},
  folk:[{look:'elder',who:'Fücha',lines:[L('Fücha','Ngülliw mew mongekeiñ.','Vivimos del piñón.')]}]},
 l_pewenko:{kind:'lof',name:'Lof Pewenko',es:'Comunidad Pewenko, entre los pewenes · Pewenmapu',trees:'pewen',
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Pewenko. Iñchiñ pewenche ngeiñ.','Hola, jóvenes. Esta es la comunidad Pewenko. Somos pewenche.'),
    L('Longko','Ngülliw mew mongekeiñ.','Vivimos del piñón.')]},
  folk:[{look:'kuku',fem:1,who:'Kuku',lines:[L('Kuku','Kuyfi tüfa mew fentren aliwen mülefuy.','Antes aquí había muchos árboles nativos.')]},
    {look:'childf',fem:1,who:'Pichi domo',lines:[L('Pichi domo','Mari mari! Chumleimi?','¡Hola! ¿Cómo estás?')]}]},
 /* ---------- Willimapu */
 l_williche:{kind:'lof',name:'Lof Wente Williche',es:'Comunidad williche de la costa (San Juan de la Costa) · Willimapu',water:1,trees:'mawida',hook:'williche',
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Iñchiñ williche ngeiñ; willi mapu mew mülekeiñ.','Hola, jóvenes. Somos williche; vivimos en la tierra del sur.'),
    L('Longko','Petu trawülayiñ. Kiñe antü eymün mew dunguaiñ.','Todavía no hacemos nuestro trawün. Un día vamos a hablar con ustedes.'),
    L('','(Williche mapu ñi nütram · dewmangeay)','(La historia de la tierra williche: en construcción.)')]},
  folk:[{look:'fisher',who:'Challwafe',lines:[L('Challwafe','Wüle lafken mew amuan wampo mew.','Mañana voy al mar en mi bote.')]},
    {look:'kuku',fem:1,who:'Ngürekafe',loom:1,lines:[L('Ngürekafe','Ngürekafe ngen. Tüfa ñi witral.','Soy tejedora. Este es mi telar.')]}]},
 l_rawe:{kind:'lof',name:'Lof Rawe',es:'Comunidad Rawe, junto al lago Ranco · Willimapu',water:1,trees:'mawida',paliwe:1,
  lonko:{look:'nanaN',fem:1,who:'Ñaña longko',lines:[L('Ñaña longko','Mari mari, pu weche. Tüfa Lof Rawe.','Hola, jóvenes. Esta es la comunidad Rawe.'),
    L('Ñaña longko','Tüfa lafken mew challwakeiñ.','En este lago pescamos.')]},
  folk:[{look:'elder',who:'Fücha',lines:[L('Fücha','Ñi chaw kuyfi dungu nütramkakefuy.','Mi padre contaba historias antiguas.')]},
    {look:'child',who:'Pichi wentru',lines:[L('Pichi wentru','Ayükefiñ palin!','¡Me gusta el palin!')]}]},
 l_puyewe:{kind:'lof',name:'Lof Puyewe',es:'Comunidad Puyewe, al pie del volcán · Willimapu',trees:'mawida',
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Puyewe.','Hola, jóvenes. Esta es la comunidad Puyewe.'),
    L('Longko','Mawida mew lawen kintukeiñ.','En el monte buscamos remedios.')]},
  folk:[{look:'kuku',fem:1,who:'Kuku',lines:[L('Kuku','Tüfa mew kom mapudungukeiñ.','Aquí todos hablamos mapudungun.')]}]},
 l_chilwe:{kind:'lof',name:'Lof Chilwe',es:'Comunidad williche de Chiloé · Willimapu',water:1,trees:'mawida',
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Chilwe mew wampo mew amukeiñ.','Hola, jóvenes. En Chiloé andamos en bote.')]},
  folk:[{look:'kuku',fem:1,who:'Williche kuku',konew:'chil1',bub:'Konew!'},
    {look:'fisherw',fem:1,who:'Challwafe',lines:[L('Challwafe','Wüle lafken mew amuan wampo mew.','Mañana voy al mar en mi bote.')]}]},
 /* ---------- Puelmapu */
 l_rukachoroy:{kind:'lof',name:'Lof Ruka Choroy',es:'Comunidad Ruka Choroy · Puelmapu',trees:'pewen',hook:'puelche',
  lonko:{look:'teacher',fem:1,who:'Werken',lines:[L('Werken','Mari mari, pu weche. Tüfa Ruka Choroy, Puel mapu.','Hola, jóvenes. Esto es Ruka Choroy, en Puelmapu.'),
    L('Werken','Puel mapu mew ka müley weda dungu: Vaca Muerta pingey.','En Puelmapu también hay daño: le dicen Vaca Muerta.'),
    L('Werken','Petu trawülayiñ. Kiñe antü eymün mew dunguaiñ.','Todavía no hacemos nuestro trawün. Un día vamos a hablar con ustedes.'),
    L('','(Puel mapu ñi nütram · dewmangeay)','(La historia de Puelmapu: en construcción.)')]},
  folk:[{look:'elder',who:'Fücha',lines:[L('Fücha','Ufisa ka kawellu nieiñ.','Tenemos ovejas y caballos.')]}]},
 l_pichileufu:{kind:'lof',name:'Lof Pichi Lewfü',es:'Comunidad Pichi Lewfü, junto al río · Puelmapu',trees:'chacay',steppe:1,
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Pichi Lewfü.','Hola, jóvenes. Esta es la comunidad Pichi Lewfü.'),
    L('Longko','Ufisa ka kawellu nieiñ.','Tenemos ovejas y caballos.')]},
  folk:[{look:'kuku',fem:1,who:'Ngürekafe',loom:1,lines:[L('Ngürekafe','Ngürekafe ngen. Tüfa ñi witral.','Soy tejedora. Este es mi telar.')]},
    {look:'child',who:'Pichi wentru',lines:[L('Pichi wentru','Mari mari! Chumleimi?','¡Hola! ¿Cómo estás?')]}]},
 l_laninpewen:{kind:'lof',name:'Lof Lanin Pewen',es:'Comunidad al pie del Lanín · Puelmapu',trees:'pewen',
  lonko:{look:'nanaN',fem:1,who:'Ñaña longko',lines:[L('Ñaña longko','Mari mari, pu weche. Tüfa Lof Lanin Pewen.','Hola, jóvenes. Esta es la comunidad Lanín Pewen.'),
    L('Ñaña longko','Lanin mew mülekey pu ngen. Yamüwün mew rupamün.','En el Lanín viven los ngen. Pasen con respeto.')]},
  folk:[{look:'elder',who:'Fücha',lines:[L('Fücha','Ngülliw mew mongekeiñ.','Vivimos del piñón.')]}]},
 l_limay:{kind:'lof',name:'Lof Limay',es:'Comunidad junto al río Limay · Puelmapu',trees:'chacay',steppe:1,water:1,
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa lewfü Limay pingey.','Hola, jóvenes. Este río se llama Limay.'),
    L('Longko','Ufisa ka kawellu nieiñ.','Tenemos ovejas y caballos.')]},
  folk:[{look:'kuku',fem:1,who:'Kuku',lines:[L('Kuku','Tüfa mew kom mapudungukeiñ.','Aquí todos hablamos mapudungun.')]}]},
 /* ---------- Pikunmapu, the north (added Dec 2026; invented names, drafts for review) */
 l_pikunko:{kind:'lof',name:'Lof Pikunko',es:'Comunidad Pikunko, en el valle del Maule · Pikunmapu',trees:'koyam',garden:1,
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Pikunko.','Hola, jóvenes. Esta es la comunidad Pikunko.'),
    L('Longko','Taiñ lewfü kutranküley.','Nuestro río está enfermo: los fundos le echan pesticidas.')]},
  folk:[{look:'kuku',fem:1,who:'Kuku',lines:[L('Kuku','Kuyfi tüfa Pikunche ñi mapu ngefuy.','Antes esta fue tierra de los pikunche.')]}]},
 l_pudawel:{kind:'lof',name:'Ruka Pudawel',es:'Una ruka mapuche en Pudahuel, Santiago · Pikunmapu',trees:'koyam',
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Ruka Pudawel.','Hola, jóvenes. Esta es la ruka de Pudahuel.'),
    L('Longko','Santiago mew fentren mapuche mülekeiñ.','En Santiago vivimos muchos mapuche.')]},
  folk:[{look:'child',who:'Pichi wentru',lines:[L('Pichi wentru','Iñche Santiago mew llegün.','Yo nací en Santiago.')]},
    {look:'kuku',fem:1,who:'Kuku',lines:[L('Kuku','Kuyfi Temuko püle mülefun.','Antes yo vivía por Temuco.')]}]},
 l_malalwe:{kind:'lof',name:'Lof Malalwe',es:'Comunidad Malalwe, cerca de Malargüe · Puelmapu',trees:'chacay',steppe:1,
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Malalwe.','Hola, jóvenes. Esta es la comunidad Malalwe.'),
    L('Longko','Ufisa ka kapüra nieiñ.','Tenemos ovejas y cabras.')]},
  folk:[{look:'kuku',fem:1,who:'Kuku',lines:[L('Kuku','Petrolera tüfa mew ka konpay.','La petrolera también llegó aquí.')]}]},
 /* ---------- the cities */
 /* ---------- Dec 2026: new lofs (invented names) */
 l_lafkenmawida:{kind:'lof',name:'Lof Lafkenmawida',es:'Comunidad Lafkenmawida, entre el mar y el monte · Lafkenmapu',water:1,trees:'lafken',paliwe:1,
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Lafkenmawida.','Hola, jóvenes. Esta es la comunidad Lafkenmawida.'),
    L('Longko','Tüfa mew lafken ka mawida müley. Epu mew mongekeiñ.','Aquí hay mar y monte. Vivimos de los dos.')]},
  folk:[{look:'kuku',fem:1,who:'Papay Wentelao',lines:[L('Papay Wentelao','Mari mari, pu weche. Ñi ñawe Lienkura kom nemül kintukey.','Hola, jóvenes. Mi hija Lienkura anda buscando todas las palabras.'),
      L('Papay Wentelao','Kuyfi kewün rume ayüfi. Pu fücha che mew ramtukakey.','Le encanta la lengua antigua. Siempre les pregunta a los mayores.')]},
    {look:'fisher',who:'Challwafe',lines:[L('Challwafe','Kollof entukeiñ lafken mew, ka mawida mew foye.','Sacamos cochayuyo del mar, y canelo del monte.')]},
    {look:'child',who:'Pichi wentru',lines:[L('Pichi wentru','Lienkura ñi chillka mew fentren nemül müley!','¡En el cuaderno de Lienkura hay muchísimas palabras!')]}]},
 l_kallfukura:{kind:'lof',name:'Lof Kallfükura',es:'Comunidad Kallfükura, junto al camino del valle · Lelfünmapu (nagche)',trees:'koyam',garden:1,
  lonko:{look:'nanaN',fem:1,who:'Ñaña longko',lines:[L('Ñaña longko','Mari mari, pu weche. Tüfa Lof Kallfükura.','Hola, jóvenes. Esta es la comunidad Kallfükura.'),
    L('Ñaña longko','Iñchiñ nagche ngeiñ. Kamion fentren rupakey taiñ rüpü mew.','Somos nagche. Pasan muchos camiones por nuestro camino.')]},
  folk:[{look:'elder',who:'Fücha',lines:[L('Fücha','Kuyfi kawellu mew Angol püle amukefuiñ.','Antes íbamos a caballo hasta Angol.')]},
    {look:'childf',fem:1,who:'Pichi domo',lines:[L('Pichi domo','Palin ayükefiñ! Welu wüño ngelay.','¡Me gusta el palin! Pero no tenemos wüño.')]}]},
 l_pailawe:{kind:'lof',name:'Lof Pailawe',es:'Comunidad Pailawe, al noreste de Temuco · Lelfünmapu (wenteche)',trees:'koyam',paliwe:1,garden:1,
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Pailawe. Iñchiñ wenteche ngeiñ.','Hola, jóvenes. Esta es la comunidad Pailawe. Somos wenteche.'),
    L('Longko','Ayelen taiñ paliwe mew müley. Pichikeche ñi palin dewmaley.','Ayelen está en nuestra cancha de palin. Está organizando un palin de niños.')]},
  folk:[{look:'kuku',fem:1,who:'Kuku',lines:[L('Kuku','Ayelen ayüwün nieyey kom antü.','Ayelen anda alegre todos los días.')]},
    {look:'child',who:'Pichi wentru',lines:[L('Pichi wentru','Palikayan! Palikayan!','¡Voy a jugar palin! ¡Voy a jugar palin!')]}]},
 l_kuyfiko:{kind:'lof',name:'Lof Kuyfiko',es:'Comunidad Kuyfiko, al pie de la cordillera, entre pewenes · Pewenmapu',trees:'pewen',water:1,
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Kuyfiko.','Hola, jóvenes. Esta es la comunidad Kuyfiko.'),
    L('Longko','Kiñe pichi domo akuy, kimlafiyiñ. Pewen mew anükey, ka ülkantukey.','Llegó una joven que no conocemos. Se sienta junto a los pewenes y canta.')]},
  folk:[{look:'elder',who:'Fücha',lines:[L('Fücha','Feyti domo kuyfi ül ülkantukey. Iñche ñi kuku feyti ül ülkantukefuy.','Esa joven canta una canción antigua. Mi abuela cantaba esa canción.')]},
    {look:'childf',fem:1,who:'Pichi domo',lines:[L('Pichi domo','Ramtufiñ: «Chew tuwimi?» Feypi: «Kuyfi mew».','Le pregunté: «¿De dónde eres?» Dijo: «De antes».')]}]},
 c_temuko:{kind:'city',name:'Temuko',es:'Temuco',cl:1,trees:'koyam',
  wingka:[L('Vecina','Oigan, ¿ustedes hablan mapudungun? Mi abuela lo hablaba; yo nunca aprendí.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari, lamngen! Temuko mew ka mapudungukeiñ.','¡Hola, hermano! En Temuco también hablamos mapudungun.')]},
 c_kanete:{kind:'city',name:'Kañete',es:'Cañete',cl:1,trees:'lafken',
  wingka:[L('Vecino','Por aquí cerca fue lo de Lautaro y Valdivia; eso nos enseñaron en el colegio.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Kañete mew ka mapudungukeiñ.','¡Hola! En Cañete también hablamos mapudungun.')]},
 c_ainil:{kind:'city',name:'Ainil',es:'Valdivia',cl:1,trees:'mawida',water:1,
  wingka:[L('Vecina','En Valdivia llueve todo el año, ¿ah? Ya se van a acostumbrar.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Ainil mew ka mapudungukeiñ.','¡Hola! En Valdivia también hablamos mapudungun.')]},
 c_chawrakawin:{kind:'city',name:'Chawra Kawin',es:'Osorno',cl:1,trees:'mawida',
  wingka:[L('Vecino','Mi abuelo era williche, pero en mi casa nunca se habló mapudungun.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Chawra Kawin mew ka mapudungukeiñ.','¡Hola! En Osorno también hablamos mapudungun.')]},
 c_melipulli:{kind:'city',name:'Melipulli',es:'Puerto Montt',cl:1,trees:'mawida',water:1,
  wingka:[L('Vecino','Aquí todo es salmón: trabajo hay, pero el mar está enfermo.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Melipulli mew ka mapudungukeiñ.','¡Hola! En Puerto Montt también hablamos mapudungun.')]},
 c_kastro:{kind:'city',name:'Kastro',es:'Castro, en Chiloé',cl:1,trees:'mawida',water:1,
  wingka:[L('Vecina','¿Vieron los palafitos? Mi familia vive aquí hace generaciones.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Chilwe mew ka mapudungukeiñ.','¡Hola! En Chiloé también hablamos mapudungun.')]},
 c_neuken:{kind:'city',name:'Neuken',es:'Neuquén',ar:1,trees:'chacay',steppe:1,
  wingka:[L('Vecino','Che, ¿vienen de Chile? Acá también hay muchas comunidades mapuche, ¿eh?','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Neuken mew ka mapudungukeiñ.','¡Hola! En Neuquén también hablamos mapudungun.')]},
 c_junin:{kind:'city',name:'Junín',es:'Junín de los Andes',ar:1,trees:'pewen',steppe:1,
  wingka:[L('Vecina','Acá en Junín somos todos mezclados: mapuche, criollos, gringos...','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Tüfa mew ka mapudungukeiñ.','¡Hola! Aquí también hablamos mapudungun.')]},
 c_bariloche:{kind:'city',name:'Furiloche',es:'Bariloche',ar:1,trees:'mawida',water:1,
  wingka:[L('Vecino','Esto se llena de turistas; a los mapuche de acá no los sacan en las postales.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Furiloche mew ka mapudungukeiñ.','¡Hola! En Bariloche también hablamos mapudungun.')]},
 c_penko:{kind:'city',name:'Penko',es:'Penco, junto a la bahía',cl:1,trees:'lafken',water:1,
  wingka:[L('Vecino','Concepción nació aquí, en Penco. Después se la llevaron para el otro lado, pero el mar bonito quedó acá.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Penko mew ka mapudungukeiñ.','¡Hola! En Penco también hablamos mapudungun.')]},
 c_talka:{kind:'city',name:'Talka',es:'Talca',cl:1,trees:'koyam',
  wingka:[L('Vecina','Aquí todo es fruta pa\' afuera; uno trabaja de temporero y vuelve con las manos verdes del químico.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Talka mew ka mapudungukeiñ.','¡Hola! En Talca también hablamos mapudungun.')]},
 c_santiago:{kind:'city',name:'Santiago',es:'Santiago de Chile',cl:1,trees:'koyam',
  wingka:[L('Vecino','Dicen que Santiago no es Chile; pero aquí vive medio país... y un montón de mapuche.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari, lamngen! Santiago mew fentren mapuche mülekeiñ.','¡Hola, hermano! En Santiago vivimos muchos mapuche.')]},
 c_kilota:{kind:'city',name:'Kilota',es:'Quillota, en el valle del Aconcagua',cl:1,trees:'koyam',
  wingka:[L('Vecina','Antes el río pasaba lleno; ahora el agua nos llega en camión aljibe.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Tüfa mew ka mapudungukeiñ.','¡Hola! Aquí también hablamos mapudungun.')]},
 c_mendoza:{kind:'city',name:'Mendoza',es:'Mendoza',ar:1,trees:'chacay',steppe:1,
  wingka:[L('Vecino','Acá todo es vino y acequias, che; sin el agua de la cordillera esto es puro desierto.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Mendoza mew ka mapudungukeiñ.','¡Hola! En Mendoza también hablamos mapudungun.')]},
 /* ---------- Dec 2026: new towns, by their Mapudungun names */
 c_angol:{kind:'city',name:'Angol',es:'Angol, al pie de Nahuelbuta',cl:1,trees:'koyam',
  wingka:[L('Feriante','¡Lleve papas, mijo! Las traen de las comunidades, son las mejores.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Angol mew ka mapuche müleiñ. Fentren kamion rupakey, pino yekey.','¡Hola! En Angol también hay mapuche. Pasan muchos camiones cargados de pino.')]},
 c_pukon:{kind:'city',name:'Pukon',es:'Pucón, a orillas del Mallolafken (lago Villarrica)',cl:1,trees:'pewen',water:1,
  wingka:[L('Turista','Che, ¿el volcán siempre echa humo así? ¡Qué lindo esto!','(en castellano, con acento argentino)')],
  mapu:[L('Lamngen','Mari mari! Rukapillan ñi pünon mew müleiñ. Pu turista kimlay taiñ nütram.','¡Hola! Vivimos a los pies del Rukapillan. Los turistas no conocen nuestra historia.')]},
 c_pangipulli:{kind:'city',name:'Pangipulli',es:'Panguipulli, junto al lago',cl:1,trees:'mawida',water:1,
  wingka:[L('Vecino','La represa que querían hacer acá... la paramos entre todos.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Tüfa mew fentren lafken müley: kom petu liftuley.','¡Hola! Aquí hay muchos lagos: todos siguen limpios.')]},
 /* ---------- Dec 2026, second round: lofs (invented names; every line a draft for review) */
 l_mankekura:{kind:'lof',name:'Lof Mañkekura',es:'Comunidad Mañkekura, en la cordillera de Ñuble · Pewenmapu',trees:'pewen',
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Mañkekura. Iñchiñ pewenche ngeiñ.','Hola, jóvenes. Esta es la comunidad Mañkekura. Somos pewenche.'),
    L('Longko','Wenu kura mew mañke anükey. Fey mew femngechi pingey tüfa mapu.','El cóndor se posa en la roca de arriba. Por eso esta tierra se llama así.')]},
  folk:[{look:'childf',fem:1,konew:'man1',bub:'Konew!'},
    {look:'elder',who:'Fücha',lines:[L('Fücha','Walüng mew kulliñ yekefiyiñ wente mawida.','En verano llevamos los animales a lo alto de la montaña.')]}]},
 l_lafkenkura:{kind:'lof',name:'Lof Lafkenkura',es:'Comunidad Lafkenkura, cerca del mar · Lafkenmapu',water:1,trees:'lafken',paliwe:1,
  lonko:{look:'nanaN',fem:1,who:'Ñaña longko',lines:[L('Ñaña longko','Mari mari, pu weche. Tüfa Lof Lafkenkura.','Hola, jóvenes. Esta es la comunidad Lafkenkura.'),
    L('Ñaña longko','Lafken ñi dungu allküfiyiñ kom pun.','Toda la noche escuchamos la voz del mar.')]},
  folk:[{look:'fisherw',fem:1,who:'Challwafe',lines:[L('Challwafe','Kürüf trepele, lafken mew konlayaiñ.','Si se despierta el viento, no entraremos al mar.')]},
    {look:'child',who:'Pichi wentru',lines:[L('Pichi wentru','Kiñe antü tañi laku iñchiw challwayayu.','Un día voy a pescar con mi abuelo.')]}]},
 l_foyemawida:{kind:'lof',name:'Lof Foyemawida',es:'Comunidad Foyemawida, entre canelos · Lelfünmapu (nagche)',trees:'koyam',garden:1,
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Foyemawida.','Hola, jóvenes. Esta es la comunidad Foyemawida.'),
    L('Longko','Foye petu mongeley tüfa mew. Katrükelafiyiñ.','El canelo todavía vive aquí. No lo cortamos.')]},
  folk:[{look:'kuku',fem:1,who:'Lawentuchefe',lines:[L('Lawentuchefe','Fill lawen müley: wüne ramtungekey, feymew nüngekey.','Hay toda clase de remedios: primero se pide permiso, después se toman.')]},
    {look:'childf',fem:1,who:'Pichi domo',lines:[L('Pichi domo','Tañi chuchu kom aliwen ñi üy kimi.','Mi abuela sabe los nombres de todos los árboles.')]}]},
 l_kulonko:{kind:'lof',name:'Lof Külonko',es:'Comunidad Külonko, al sur de Temuco · Lelfünmapu (wenteche)',trees:'koyam',paliwe:1,garden:1,
  lonko:{look:'nanaN',fem:1,who:'Ñaña longko',lines:[L('Ñaña longko','Mari mari, pu weche. Tüfa Lof Külonko. Külon ka ko müley: fey mew femngechi pingey.','Hola, jóvenes. Esta es la comunidad Külonko. Hay maqui y hay agua: por eso se llama así.')]},
  folk:[{look:'elder',who:'Fücha',konew:'kul1',bub:'Konew!'},
    {look:'kuku',fem:1,who:'Ngürekafe',loom:1,lines:[L('Ngürekafe','Tüfachi witral mew kiñe makuñ dewmalen tañi fotüm ñi mafün mew.','En este telar estoy haciendo un makuñ para el matrimonio de mi hijo.')]}]},
 l_wenulewfu:{kind:'lof',name:'Lof Wenulewfü',es:'Comunidad Wenulewfü, al sur de Puerto Montt · Willimapu',water:1,trees:'mawida',
  lonko:{look:'lonko',who:'Longko',lines:[L('Longko','Mari mari, pu weche. Tüfa Lof Wenulewfü. Iñchiñ williche ngeiñ.','Hola, jóvenes. Esta es la comunidad Wenulewfü. Somos williche.'),
    L('Longko','Pun mew wenu lelinge: fey tati Wenu Lewfü.','De noche mira el cielo: ese es el Wenu Lewfü (la Vía Láctea).')]},
  folk:[{look:'fisher',who:'Wampufe',lines:[L('Wampufe','Tüfa mew rüpü afi. Doy willi püle wampo mew müten amungekey.','Aquí se acaba el camino. Más al sur solo se va en bote.')]},
    {look:'childf',fem:1,konew:'wen1',bub:'Konew!'}]},
 l_rayenlelfun:{kind:'lof',name:'Lof Rayenlelfün',es:'Comunidad Rayenlelfün, en la estepa · Puelmapu',trees:'chacay',steppe:1,
  lonko:{look:'nanaN',fem:1,who:'Ñaña longko',lines:[L('Ñaña longko','Mari mari, pu weche. Tüfa Lof Rayenlelfün. Iñchiñ puelche ngeiñ.','Hola, jóvenes. Esta es la comunidad Rayenlelfün. Somos puelche.'),
    L('Ñaña longko','Pewü mew kom lelfün rayenkey.','En primavera toda la pampa florece.')]},
  folk:[{look:'vecino',who:'Ufisa kamañ',lines:[L('Ufisa kamañ','Alü kürüfkey tüfa mew. Ufisa kimi chew ñi ellkawam.','Aquí hay mucho viento. Las ovejas saben dónde esconderse.')]},
    {look:'child',who:'Pichi wentru',lines:[L('Pichi wentru','Tañi kawellu «Kürüf» pingey: rume lefkey!','Mi caballo se llama «Kürüf»: ¡corre muchísimo!')]}]},
 /* ---------- Dec 2026, second round: cities */
 c_alimapu:{kind:'city',name:'Alimapu',es:'Valparaíso, sobre el puerto',cl:1,trees:'lafken',water:1,
  wingka:[L('Porteña','Aquí todo es subida, mijita. El que se cansa, se compra un ascensor.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Tüfachi waria kuyfi «Alimapu» pingekefuy: lüfchi mapu.','¡Hola! A esta ciudad antes la llamaban «Alimapu»: tierra quemada.')]},
 c_rankawa:{kind:'city',name:'Rankawa',es:'Rancagua',cl:1,trees:'koyam',
  wingka:[L('Minero','Yo bajo del cerro con cobre hasta en las orejas. Pero el agua de aquí yo no la tomo.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Rankawa mew pichin ngeiñ, welu petu mapudungukeiñ.','¡Hola! En Rancagua somos pocos, pero todavía hablamos mapudungun.')]},
 c_chillan:{kind:'city',name:'Chillan',es:'Chillán',cl:1,trees:'koyam',
  wingka:[L('Feriante','¡Longanizas, causeo, mote! ¡Pase al mercado, que aquí nadie se va con hambre!','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Feria mew ka mapuche ngillakakey. Konpamün!','¡Hola! En la feria también venden y compran los mapuche. ¡Entren!')]},
 c_arawko:{kind:'city',name:'Arawko',es:'Arauco, en la costa',cl:1,trees:'lafken',water:1,
  wingka:[L('Vecina','Cuando corre viento de la planta, hay que entrar la ropa. El olor no se va ni con cloro.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Tüfa Lafkenmapu ñi wechun: willi püle doy lof müley.','¡Hola! Este es el extremo de Lafkenmapu: hacia el sur hay más comunidades.')]},
 c_karawe:{kind:'city',name:'Karawe',es:'Carahue, junto al río Imperial',cl:1,trees:'mawida',water:1,
  wingka:[L('Vecino','¿Vieron las locomóviles a vapor en la costanera? Mi bisabuelo manejaba una.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Karawe: kuyfi waria mülefuy tüfa mew, fey mew femngechi pingey.','¡Hola! Karawe: aquí hubo una ciudad antigua, por eso se llama así.')]},
 c_lonkoche:{kind:'city',name:'Lonkoche',es:'Loncoche',cl:1,trees:'mawida',
  wingka:[L('Vecina','Aquí paran todos a comer sopaipillas. ¿Quieren? Son de zapallo de verdad.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Chew püle amuleimün? Willi püle mawünay.','¡Hola! ¿Hacia dónde van? Hacia el sur va a llover.')]},
 c_sapala:{kind:'city',name:'Sapala',es:'Zapala',ar:1,trees:'chacay',steppe:1,
  wingka:[L('Vecino','Acá el viento te peina gratis, che. ¿Un mate? Dale, siéntense.','(en castellano)')],
  mapu:[L('Lamngen','Mari mari! Sapala mew kom Puelmapu ñi pu lof trawükey feria mew.','¡Hola! En Zapala se juntan en la feria comunidades de todo Puelmapu.')]}};


/* ---------- making a place's map ---------- */
function prng(s){let h=2166136261>>>0;for(const ch of s)h=Math.imul(h^ch.charCodeAt(0),16777619);
  return ()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return (h>>>0)/4294967296}}
function placeExit(key){
  const [x,y]=WORLDPTS[key],rows=MAPROWS.wallmapu,ok=c=>c&&',."=b'.includes(c);
  for(const [dx,dy] of [[0,1],[1,0],[-1,0],[0,-1]]){const c=rows[y+dy]&&rows[y+dy][x+dx];if(ok(c))return [x+dx,y+dy]}
  return [x,y+1]}
function reachable(g,sx,sy){const W=g[0].length,H=g.length,seen=new Set([sx+','+sy]),q=[[sx,sy]],out=[];
  while(q.length){const [x,y]=q.shift();out.push([x,y]);
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy,k=X+','+Y;if(X<1||Y<1||X>=W-1||Y>=H-1||seen.has(k))continue;
      if(WALK.has(g[Y][X])){seen.add(k);q.push([X,Y])}}}
  return out}
function genPlace(key){
  const d=PLACEDEF[key],r=prng(key),city=d.kind==='city',W=city?32:30,H=city?22:20;
  const g=Array.from({length:H},()=>Array(W).fill(','));
  const free=(x,y)=>x>0&&y>0&&x<W-1&&y<H-1&&g[y][x]===',';
  const blockFree=(x,y,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!free(x+i,y+j))return false;return true};
  const fill=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)g[y+j][x+i]=c};
  for(let x=0;x<W;x++){g[0][x]='T';g[1][x]='T';g[H-1][x]='T'}for(let y=0;y<H;y++){g[y][0]='T';g[y][W-1]='T'}
  let top=2;
  if(d.water){for(let y=2;y<4;y++)for(let x=1;x<W-1;x++)g[y][x]='~';for(let x=1;x<W-1;x++)g[4][x]='.';top=5}
  const ex=W>>1;
  const mid=city?14:10;
  for(let y=mid;y<H;y++)g[y][ex]='=';
  for(let x=2;x<W-2;x++)g[mid][x]='=';
  const nearFree=(x,y,R=3)=>{for(let rr=0;rr<=R;rr++)for(let j=-rr;j<=rr;j++)for(let i=-rr;i<=rr;i++){const X=x+i,Y=y+j;if(free(X,Y)&&g[Y][X-1]!=='='&&g[Y][X+1]!=='=')return [X,Y]}return null};
  const fronts=[];
  if(!city){
    /* the rukas: scattered, each family's own, none in the middle */
    const slots=[[3,top+1],[9,top+1],[18,top+1],[24,top+1],[3,mid+2],[9,mid+3],[19,mid+2],[24,mid+3]];
    for(let i=slots.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[slots[i],slots[j]]=[slots[j],slots[i]]}
    const n=4+Math.floor(r()*2);
    for(const [x,y] of slots){if(fronts.length>=n)break;if(y+2>=H-1)continue;if(blockFree(x,y,3,2)&&free(x+1,y+2)){fill(x,y,3,2,'R');fronts.push([x+1,y+2])}}
    const put=(c,f)=>{if(!f)return;const p=nearFree(f[0]+1,f[1]+1);if(p)g[p[1]][p[0]]=c};
    put('F',fronts[0]);put('U',fronts[1]||fronts[0]);
    if(d.paliwe&&blockFree(W-10,mid+2,7,3))fill(W-10,mid+2,7,3,'Y');
    if(d.garden&&blockFree(2,mid+2,4,2))fill(2,mid+2,4,2,'W');
  }else{
    /* the city: two streets across, three along, houses on the blocks, the plaza, the feria, the micro stop */
    const s1=top+5;for(let x=1;x<W-1;x++)g[s1][x]='=';
    for(const sx of [8,24])for(let y=top;y<H-1;y++)g[y][sx]='=';
    for(let y=top;y<mid;y++)g[y][ex]='=';
    /* houses side by side along every block, a gap between them; the plaza and the feria stay open */
    const plaza=(x,y)=>x>=9&&x<=15&&y>s1&&y<mid,feria=(x,y)=>x>=17&&x<=23&&y>mid&&y<mid+4;
    for(const [bx0,bx1] of [[2,7],[9,15],[17,23],[25,30]])for(const by of [top,s1+1,mid+1,mid+4]){
      let x=bx0;while(x+2<=bx1){const ww=2+Math.floor(r()*2);if(x+ww-1>bx1)break;
        if(by+1<H-1&&!plaza(x,by)&&!feria(x,by)&&!plaza(x+ww-1,by+1)&&!feria(x+ww-1,by+1)&&blockFree(x,by,ww,2))fill(x,by,ww,2,'$');x+=ww+1}}
    for(const [x,y] of [[10,s1+1],[14,s1+1],[10,s1+4],[14,s1+4]])if(free(x,y))g[y][x]='T';      /* the plaza */
    for(const [x,y] of [[18,mid+2],[19,mid+2],[21,mid+2]])if(free(x,y))g[y][x]=(x===19?'M':'U');   /* the feria */
  }
  const tp=city?.02:d.trees==='pewen'?.09:d.steppe?.03:.06;
  for(let y=top;y<H-1;y++)for(let x=1;x<W-1;x++){
    if(g[y][x]!==','||Math.abs(x-ex)<=1)continue;
    const near=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>'=R$FUYWMVZ'.includes(g[y+b][x+a]));
    if(!near&&r()<tp)g[y][x]='T';else if(d.steppe&&!near&&r()<.08)g[y][x]='"'}
  g[H-1][ex]='=';
  const sx=ex+1,sy=H-2;if(g[sy][sx]==='=')g[sy][sx-2]='I';else g[sy][sx]='I';
  const signAt=g[sy][sx]==='I'?sx+','+sy:(sx-2)+','+sy;
  /* the people: placed only where the player can walk to them */
  const R=reachable(g,ex,H-2).filter(([x,y])=>y<H-3&&g[y][x]!=='='&&Math.abs(x-ex)>1);
  const taken=new Set(),pick=pref=>{let best=null;
    if(pref){let bd=1e9;for(const [x,y] of R){const k=x+','+y;if(taken.has(k))continue;const dd=Math.abs(x-pref[0])+Math.abs(y-pref[1]);if(dd<bd){bd=dd;best=[x,y]}}}
    else{const left=R.filter(([x,y])=>!taken.has(x+','+y));best=left[Math.floor(r()*left.length)]}
    if(best)taken.add(best[0]+','+best[1]);return best};
  const ents=[],npc=(o,at)=>{if(at)ents.push(Object.assign({kind:'npc',x:at[0],y:at[1],dir:'down',fixed:1},o))};
  const sayAll=ls=>()=>say(ls);
  if(!city){
    const lk=d.lonko;
    npc({id:key+'_lonko',look:lk.look,fem:lk.fem,talk:lk.talk||sayAll(lk.lines),bub:['Mari mari!']},pick(fronts[0]?[fronts[0][0]+1,fronts[0][1]]:null));
    d.folk.forEach((f,i)=>{const pref=f.loom?null:fronts[i+1]?[fronts[i+1][0],fronts[i+1][1]+1]:null;const at=pick(pref);
      if(f.loom&&at){const p=nearFree(at[0]+1,at[1]);if(p&&!taken.has(p[0]+','+p[1]))g[p[1]][p[0]]='Z'}
      npc({id:key+'_f'+i,look:f.look,fem:f.fem,fixed:f.look.startsWith('child')?0:1,talk:f.konew?()=>konew(f.konew):sayAll(f.lines),bub:f.bub?[f.bub]:null},at)});
  }else{
    npc({id:key+'_seller',look:'seller',fem:1,talk:()=>citySeller(key),bub:['Merkeñ!']},pick([20,mid+3]));
    npc({id:key+'_chofer',look:'vecino',talk:()=>micro(key),bub:[d.ar?'¡Suban!':'¡Súbanse!']},pick([26,mid-1]));
    npc({id:key+'_wingka',look:'teacher',fem:1,fixed:0,talk:sayAll(d.wingka)},pick(null));
    npc({id:key+'_mapu',look:'child',fixed:0,talk:sayAll(d.mapu),bub:['Mari mari!']},pick(null));
  }
  const [wx,wy]=placeExit(key);
  const m={name:d.name,g:{es:d.es},floor:',',bg:d.water?'coast':'field',song:city?'epew':'lof',trees:d.trees,region:'place',place:key,
    rows:g.map(r=>r.join('')),w:W,h:H,signs:{[signAt]:[L('',d.name,d.es)]},ents,edges:{down:{to:'wallmapu',x:wx,y:wy}},arrive:[ex,H-2]};
  if(city)m.bus=[26,mid];
  return m}
for(const key in PLACEDEF){if(!WORLDPTS[key])continue;MAPS[key]=genPlace(key);
  const [ax,ay]=MAPS[key].arrive;MAPS.wallmapu.enter[WP(key)]={to:key,x:ax,y:ay,dir:'up'};
  if(WORLDPTS[key+'_sign'])MAPS.wallmapu.signs[WP(key+'_sign')]=[L('',PLACEDEF[key].name,PLACEDEF[key].es)]}
/* the people who used to stand on the roads now live in their lofs */
MAPS.wallmapu.ents=MAPS.wallmapu.ents.filter(e=>!['wenteche','pewenche','williche','puelche','ralko','lleukid','lleufisher','temelder','chilelder'].includes(e.id));

/* ---------- the cities: the feria and the micro ---------- */
function citySeller(key){
  say([L('Ngillakafe','Mari mari! Merkeñ, mültrün ka kofke nien.','¡Hola! Tengo merkén, catuto y pan.')],()=>shop())}
function micro(key){
  const d=PLACEDEF[key],ar=!!d.ar,opts=Object.keys(PLACEDEF).filter(k=>k!==key&&PLACEDEF[k].kind==='city'&&S.flags['v:'+k]);
  if(!opts.length)return say([ar?L('Chofer','Todavía no conocen otras ciudades, che. Primero vayan caminando.','(en castellano)')
                               :L('Chofer','Todavía no conocen otras ciudades po. Primero vayan a pata.','(en castellano)')]);
  choose({m:ar?'¿Para dónde van?':'¿Pa\' dónde van?',es:'(el micro lleva a las ciudades que ya conocen)'},
    opts.map(k=>({m:PLACEDEF[k].name,g:gl(PLACEDEF[k].es),v:k})).concat([{m:'◀',g:gl('Ahora no'),v:'x'}]),v=>{
      if(!v||v==='x')return;const b=MAPS[v].bus;sfx('door');AU.name=null;loadMap(v,b[0],b[1]+1);P.dir='down';showBanner(MAPS[v].name,MAPS[v].g.es)},true,true)}

/* ---------- pictures: houses in the cities; on the world map, the cities' blocks and no arch at a lof's door ---------- */
const HCACHE={};
function houseCanvas(bw,bh,seed){
  const k=bw+'x'+bh+'_'+seed;if(HCACHE[k])return HCACHE[k];
  const WALLS=['#e8dcc0','#c4d6e0','#d8bc88','#b4ceac','#e2b0a0','#a8b4c8','#e6e2d6'],ROOFS=['#8a2e24','#5a6470','#6e3c28','#3e4c5c','#7a6a5a'];
  const wall=WALLS[seed%WALLS.length],roof=ROOFS[(seed>>3)%ROOFS.length],w=bw*16,wh=bh*16-4,rh=11,[cv,c]=mk(w+4,wh+rh);
  const dk=(hx,f)=>{const n=parseInt(hx.slice(1),16),r=(n>>16)*f|0,g=((n>>8)&255)*f|0,b=(n&255)*f|0;return 'rgb('+r+','+g+','+b+')'};
  R(c,2,rh,w,wh,wall);for(let y=rh+2;y<rh+wh;y+=3)R(c,2,y,w,1,dk(wall,.9));                     /* wooden siding */
  R(c,2,rh,w,1,dk(wall,.7));R(c,2,rh+wh-1,w,1,dk(wall,.6));
  for(let i=0;i<rh;i++){const inset=Math.round((rh-i)*.55);R(c,inset,i,w+4-inset*2,1,i===rh-1?dk(roof,.6):(i%3?roof:dk(roof,.82)))}
  for(let x=4;x<w;x+=3)R(c,x,2,1,rh-3,dk(roof,.88));                                            /* corrugated zinc */
  const dx=2+Math.floor(w/2)-3;R(c,dx,rh+wh-11,6,11,'#5a3a20');R(c,dx+4,rh+wh-6,1,1,'#d8c070');
  for(const wx of [6,w-8].filter(v=>Math.abs(v-dx)>6)){R(c,wx,rh+4,6,6,'#2a3848');R(c,wx+1,rh+5,4,4,'#7aa0c0');R(c,wx+3,rh+5,1,4,'#2a3848')}
  R(c,1,rh,1,wh,'#2a2018');R(c,w+2,rh,1,wh,'#2a2018');
  return HCACHE[k]=cv}
function cityTile(x,y){const k='ct'+((x*7+y*13)%5);if(HCACHE[k])return HCACHE[k];const s=(x*7+y*13)%5,h=houseCanvas(1,1,s*11+3);return HCACHE[k]=h}
const PLACE_AT={};for(const key in PLACEDEF)if(WORLDPTS[key])PLACE_AT[WP(key)]=key;
{const old=worldProp;worldProp=function(ch,x,y){
  if(ch==='$'){const cv=cityTile(x,y);return {y:y+.9,cvs:cv,dx:x*T+8-(cv.width>>1),dy:y*T+16-cv.height,sh:[x*T+8,y*T+15,8,2]}}
  if(ch==='e'&&PLACE_AT[x+','+y])return null;
  return old(ch,x,y)}}
function houseProp(x,y){
  let bw=0,bh=0;while(x+bw<M.w&&grid[y][x+bw]==='$')bw++;while(y+bh<M.h&&grid[y+bh][x]==='$')bh++;
  const cv=houseCanvas(bw,bh,Math.floor(h2(x,y,17)*97));
  return {y:y+bh-.1,cvs:cv,dx:x*T-2,dy:y*T+bh*16-cv.height,sh:[x*T+bw*8,y*T+bh*16-1,bw*8+2,3]}}
