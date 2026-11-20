# Petu Mongeleiñ · Mapudungun review

Every Mapudungun line in the game was drafted for the first build (20 Nov 2026) and **none has been reviewed by Brandon yet**.
Conventions follow Kewün ñi Newen: Unificado grafemario, the same spelling rulings (see `brogers36/Kewun-ni-Newen/docs/review.md`).
Rulings carried over and used here: shop options *ngillayafiñ / ngillalayafiñ*; *Na küme mi küpan* (welcome); stative *-le-* for an action in progress (*Kamion küpaley*); 2sg→1sg imperative *-e-chi* (*kewaechi, kelluechi*); future epenthetic *y* between two *a* (*kewayafiñ*, optional per ruling); root-adjacent *-nge-* = slot 36 on nouns/adjectives (*kurüngey, fotra ngey*) and passive on verbs (*weñengey, nentungey*).

## Forms to check first (least certain)

| # | Form | Where | Intended meaning | Doubt |
|---|---|---|---|---|
| 1 | *trawüluwingün* | opening | they gathered | trawülu- + reflexive -w-; is this the usual form? |
| 2 | *ñüküfküley* | battle (stunned / trutruka) | it stays still | is ñüküfküle- natural for 'frozen in place'? |
| 3 | *X ñi papel kellueyew* | battle (boss shield) | his papers protect him | 3→3 inverse -eyew with the boss as topic |
| 4 | *Lonko eymi ngütrümeymew* | chuchu | the lonko sent for you | ngütrüm- 'call/send for' + 3→2sg -eymew |
| 5 | *Iñche müten kewaechi!* | Nawel's ability | hit only me! | 2sg→1sg imperative -e-chi per your ruling; said to an enemy |
| 6 | *Pepi leflayiñ!* | failed escape | we could not flee | pepi + negated verb |
| 7 | *Lefkelayiñ!* | can't flee a boss | we do not flee | habitual negative as a refusal |
| 8 | *Chem femaymi?* | battle menu | what will you do? | |
| 9 | *Trawün: iney kellualu?* | battle (who acts together) | who will help? | |
| 10 | *Iñche müten / Iñchiu / Kom iñchiñ* | battle | only me / we two / all of us | labels for 1sg / 1du / 1pl agreement |
| 11 | *lifngey!* | battle (liftu- finisher) | it became clean | lif + -nge- (slot 36) |
| 12 | *Kayñe nentungey: ñamüy.* | new root nentu- | the enemy is taken out: it is gone | |
| 13 | *Pifillkatuaymi, ka püdü küpayay* | chuchu | you will play the pifillka and the pudu will come | -tu- verbalizer on a noun |
| 14 | *Lafken kutranküley · Kümelelan* | chuchu | the sea is sick · I am not well | |
| 15 | *Inaltu lafken mew, salmonera ñi fotra challwa langümi* | opening | the salmonera's mud killed the fish | no -fi- with a non-topical object; OK? |
| 16 | *witrapüray* | kellu- on a fallen ally | he/she gets up | |
| 17 | *Wüñon* (menu: back to title) · *Wiñotun* (title: continue) · *Llitun* (new game) | menus | | menu labels; better options welcome |
| 18 | *Glosa: ngelay* · *Ül: müley / ngelay* | menus | gloss: none · music: on / off | |
| 19 | *Wenüy* (the neighbour NPC's label) | lof | friend | label only |
| 20 | *Kiñe trokiñ · afi* | end of chapter 1 | chapter one, ended | trokiñ for 'chapter'? |
| 21 | Ability names *Werkün, Inaltu, Lawentun, Kimeltun, Epewtun, Ngürekan* | battle | | *Inaltu* ('beside, edge') for Nawel stepping in front is the weakest |
| 22 | *Lof Kallfülafken* | lof | invented community name ('blue sea') | must not match a real lof |

## Loanwords used on purpose (contemporary register)
guardia, kamion, dron, salmonera, forestal, represa, minera, empresa, ley, papel, permiso, negocio, lazu, bodega, jaula, alambre, almasen, radio, Temuko. Signs on company property stay in Spanish (SALMONERA LODOMAR · PROPIEDAD PRIVADA). Don Ruperto Lodo speaks Mapudungun with Spanish business words.

## Battle grammar (generated forms)
`conj()` in `src/state.js` builds every clause: root + future -a- (-ya- after a) + -fi- + -ñ / -yu / -yiñ.
Roots in chapter 1: kewa- 'pelear, golpear', kellu- 'ayudar', liftu- 'limpiar', trari- 'amarrar', nentu- 'sacar'.
Generated: kewafiñ kewafiyu kewafiyiñ · kewayafiñ kewayafiyu kewayafiyiñ · kellufiñ … kelluafiñ … · liftufiñ … liftuafiñ … · trarifiñ … trariafiñ … · nentufiñ … nentuafiñ …
Distractors offered: the other two subject numbers, and the intransitive form (kewan, kewayu, kewaiñ; kellun …).
Narration of a prepared (future) blow uses 3rd person: kewafi / kewafingu / kewafingün.
Enemy turns: *X kewafi Y*; a member who falls: *Y tranay*.

## Every line (Mapudungun · Spanish gloss)
| File | Speaker | Mapudungun | Gloss |
|---|---|---|---|
| cutlogic.js |  | Fewla mew, Wallmapu mew, petu mongeleiñ. | Hoy, en el Wallmapu, todavía estamos vivos. |
| cutlogic.js |  | Lafken mew, mawida mew, pire mapu mew, mapudungun allküngekey. | En el mar, en el monte, en la cordillera, se escucha el mapudungun. |
| cutlogic.js |  | Welu fütra empresa kom püle konpay: salmonera, forestal, represa, minera. | Pero grandes empresas entraron por todas partes: salmoneras, forestales, represas, mineras. |
| cutlogic.js |  | Ko kurüngey, mawida lay, mapu weñengey. | El agua se volvió negra, el bosque murió, la tierra fue robada. |
| cutlogic.js |  | Waria mew ka, kiñeke weche che trawüluwingün. | También en la ciudad, algunos jóvenes se reunieron. |
| cutlogic.js |  | Lafkenche, wenteche, nagche, pewenche, williche, puelche: kom kiñe piwke ngeingün. | Lafkenche, wenteche, nagche, pewenche, williche, puelche: todos son un solo corazón. |
| cutlogic.js |  | Inaltu lafken mew, salmonera ñi fotra challwa langümi. | En la orilla del mar, el fango de la salmonera mató a los peces. |
| cutlogic.js |  | Kallfüray, lafkenche werken, kiñe dungu elungey: | A Kallfüray, werken lafkenche, le llegó un mensaje: |
| cutlogic.js | Chuchu | Küpange, Kallfüray. Lafken lladküy. | «Ven, Kallfüray. El mar está triste.» |
| scripts.js |  | ROOTS[r].m | Nueva raíz:  |
| scripts.js |  | Kütral mew ürkütuiñ. | Descansan junto al kütral: todos recuperan su fuerza y su newen. El camino queda guardado. |
| scripts.js |  | Chuchu mew dungunge. | (Habla con tu chuchu: acércate y presiona A.) |
| scripts.js | Chuchu | Petu mongeleiñ, '+K+'. Küme küdaw. | Todavía estamos vivos,  |
| scripts.js | Chuchu | Amunge lof mew. Lonko eymi ngütrümeymew. | Ve al lof. El lonko te mandó llamar. |
| scripts.js | Chuchu | Mari mari, '+K+'. | Hola,  |
| scripts.js | Chuchu | Kümelelan. Lafken kutranküley. | No estoy bien. El mar está enfermo. |
| scripts.js | Chuchu | Salmonera ñi fotra lafken mew tripay. Challwa layngün. | El fango de la salmonera salió al mar. Los peces murieron. |
| scripts.js | Chuchu | Fewla trawün müley lof mew. Lonko eymi ngütrümeymew. | Ahora hay un trawün en el lof. El lonko te mandó llamar. |
| scripts.js | Chuchu | Eymi werken ngeymi: amunge, dungunge. | Tú eres werken: ve, habla. |
| scripts.js | Chuchu | Tüfa pifillka yenge. Pifillkatuaymi, ka püdü küpayay. | Lleva esta pifillka. La vas a tocar y vendrá el püdü. |
| scripts.js |  | Pifillka · püdü | Recibes la pifillka. En batalla, su silbido llama a un animal compañero; el püdü cura a todos (cuesta newen ✦). |
| scripts.js | Lonko | Taiñ lafken wiñotuy. Petu mongeleiñ! | Nuestro mar volvió. ¡Todavía estamos vivos! |
| scripts.js | Lonko | (S.party.length===2?'Amumu':'Amumün')+'! Rumel ñamlayay taiñ lafken.' | ¡Vayan! Nuestro mar nunca se perderá. |
| scripts.js | Lonko | Mari mari, '+K+'. Tami chuchu eymi kintueymew. | Hola,  |
| scripts.js | Lonko | Küme mi küpan, '+K+'. | Qué bueno que viniste,  |
| scripts.js | Lonko | Tüfa Nawel. Wenteche ngey; Temuko mew küpay. | Este es Nawel. Es wenteche; vino de Temuco. |
| scripts.js | Nawel | Mari mari, lamngen. Iñche weychafe ngen. | Hola, hermana. Soy weychafe. |
| scripts.js | Nawel | Taiñ mapu mew ka kom püle konpay empresa. | En nuestras tierras también entraron empresas por todas partes. |
| scripts.js | Lonko | Don Ruperto Lodo ñi salmonera taiñ lafken weñefi. | La salmonera de Don Ruperto Lodo nos robó el mar. |
| scripts.js | Lonko | Amumu, epu weche! Petu mongeleiñ: rumel ñamlayay taiñ lafken. | ¡Vayan, jóvenes! Todavía estamos vivos: nuestro mar nunca se perderá. |
| scripts.js |  | Nawel kellualu ngey. | Nawel se une. Ahora pueden actuar juntos (trawün): si actúan dos, el verbo termina en -fiyu; si actúan tres o más, en -fiyiñ. |
| scripts.js | Nawel | Nentu- kimfimi? Fey mew nentuafiyu kayñe. | ¿Conoces nentu- («sacar»)? Con eso vamos a sacar a los enemigos. |
| scripts.js | Ngillakafe | Mari mari! Chem ngillayaymi? | ¡Hola! ¿Qué vas a comprar? |
| scripts.js | Ngillakafe | Pewkayal! | ¡Hasta luego! |
| scripts.js | Ngillakafe | Ngülliw ngelay. | No les alcanzan los ngülliw (faltan  |
| scripts.js | Ngillakafe | Chaltu may! | ¡Gracias! |
| scripts.js | Lafkenche zomo | Challwa wiñotuy! Chaltu may, '+K+'. | ¡Volvieron los peces! Gracias,  |
| scripts.js | Lafkenche zomo | Kiñe challwa rume pelan lafken mew. | No veo ni un solo pez en el mar. |
| scripts.js | Lafkenche zomo | Ko kurüngey. Kuyfi kom challwa müleyngün. | El agua se volvió negra. Antes había toda clase de peces. |
| scripts.js | Pichi weche | Palin ayükeiñ! | ¡Nos gusta el palin! |
| scripts.js | Pichi weche | Tüfa wiño yenge, lamngen. Tüfa wiño mew kayñe kewayafimi. | Lleva este wiño, hermana. Con este wiño les pegarás a los enemigos. |
| scripts.js |  | Wiño! | Reciben un wiño. En batalla: un golpe triple a un enemigo, una vez por pelea. |
| scripts.js | Pichi weche | Ayüwün! Palin ayükeiñ! | ¡Qué alegría! ¡Nos gusta el palin! |
| scripts.js | Wenüy | Radio mew allkün: kiñe forestal ka konpay Nagche mapu mew. | Escuché en la radio: una forestal también entró en tierra nagche. |
| scripts.js | Wenüy | Petu mongeleiñ, welu newentuaiñ. | Todavía estamos vivos, pero tenemos que hacer fuerza. |
| scripts.js | Pichi zomo | K+'! Eymi ka weychafe ngeymi?' | ¡ |
| scripts.js | Rayen | Chaltu may, lamngen. Iñche Rayen; pewenche ngen, lawentuchefe ngen. | Gracias, hermana. Soy Rayen; soy pewenche, soy lawentuchefe. |
| scripts.js | Rayen | Tüfa lafken mew lawen kintukefun... welu fewla fotra müten müley. | Antes buscaba lawen en esta costa... pero ahora solo hay fango. |
| scripts.js | Rayen | Fotra kewangekelay: liftungeay! | Al fango no se le pega: ¡hay que limpiarlo! |
| scripts.js |  | Rayen kellualu ngey. | Rayen se une. Su newen, Lawentun, cura a todos. |
| scripts.js | Challwafe | Lafken ka kümeley. Chaltu may! | El mar está bien otra vez. ¡Gracias! |
| scripts.js | Challwafe | Kayñe trariafimi, ka ñüküfküleay. | Si amarras al enemigo, se quedará quieto. |
| scripts.js | Challwafe | Mari mari. Kuyfi tüfa lafken mew challwatukefun. | Hola. Antes yo pescaba en este mar. |
| scripts.js | Challwafe | Tüfa lazu yenge: kayñe trariafimi. | Lleva este lazo: vas a amarrar a los enemigos. |
| scripts.js |  | Epu külon, mari ngülliw! | Adentro hay dos külon y diez ngülliw. |
| scripts.js |  | Kofke ka diweñ! | Adentro hay un kofke y un diweñ. |
| scripts.js |  | Lawen ka epu ngülliw! | Adentro hay un lawen y dos ngülliw. |
| scripts.js |  | Trutruka! | Una trutruka escondida entre las redes. En batalla, su sonido deja quietos a los enemigos (una vez por pelea). |
| scripts.js |  | Kiñe chiñe trampa mew müley. | Un chiñe está atrapado en una trampa de la empresa. |
| scripts.js |  | Chiñe kellualu ngey. | El chiñe no se va: se queda con ustedes. Con la pifillka lo pueden llamar; su olor debilita a los enemigos. |
| scripts.js |  | Ngelay. | Está vacío. |
| scripts.js | Don Ruperto Lodo | Amutuan... welu wiñoan! | Me voy... ¡pero volveré! |
| scripts.js |  | Kom pu che lof mew küpaingün. | Llega toda la gente del lof. |
| scripts.js | Lonko | Taiñ lafken wiñotuy! | ¡Nuestro mar volvió! |
| scripts.js | Nawel | Petu mongeleiñ! | ¡Todavía estamos vivos! |
| scripts.js | Rayen | Fewla liftuafiyiñ kom lafken. | Ahora vamos a limpiar todo el mar. |
| scripts.js |  | Lafken ka kümeleay. | Las jaulas se desarman y la comunidad recupera la orilla. El mar estará bien otra vez. |
| scripts.js |  | Kiñe trokiñ · afi | Fin del capítulo 1. Próximo capítulo: Nagche, la forestal (en construcción). |
| maps.js |  | Lonko mew dungunge. | Antes de salir, habla con el lonko: hay un trawün. |
| maps.js |  | Lof Kallfülafken · Petu mongeleiñ | Comunidad Kallfülafken · Todavía estamos vivos |
| maps.js |  | Wau! Wau! | El trewa mueve la cola. |
| maps.js |  | Kamion rüpü mew müley. | Un camión de la salmonera bloquea el camino. |
| maps.js |  | SALMONERA LODOMAR · PROPIEDAD PRIVADA · PROHIBIDO EL PASO | (El cartel está en castellano.) |
| maps.js | Kallfüray | Propiedad privada? Tüfa taiñ mapu. | ¿Propiedad privada? Esta es nuestra tierra. |
| maps.js | Rayen | Kelluechi, lamngen! | ¡Ayúdame, hermana! |
| maps.js | Guardia | Ey! Tüfa propiedad privada! | ¡Oye! ¡Esto es propiedad privada! |
| maps.js | Rayen | Lawen müten kintun! | ¡Solo busqué lawen! |
| maps.js | Fütra guardia | Kom eymün amutumün! | ¡Váyanse todos! |
| maps.js | Guardia | Kamion küpaley! | ¡Viene el camión! |
| maps.js |  | SALMONERA LODOMAR · CENTRO DE CULTIVO | (Otro cartel en castellano.) |
| maps.js | Kallfüray | Salmon tüfa lafken mew ngelafuy kuyfi. | Antes no había salmón en este mar. |
| maps.js | Don Ruperto Lodo | Buenas tardes. Chem ayüymün? | Buenas tardes. ¿Qué quieren? |
| maps.js | Kallfüray | Taiñ lafken ayüiñ. | Queremos nuestro mar. |
| maps.js | Don Ruperto Lodo | Ha! Tüfa lafken iñche ñi negocio. | ¡Ja! Este mar es mi negocio. |
| maps.js |  | Weupin! | Don Ruperto se esconde detrás de sus papeles: los golpes casi no le entran. Rebátanlo con weupin (un discurso) para quitarle sus excusas. |
| battle.js |  | Müley '+numW(n)+' '+nm0+'! | ¡Hay  |
| battle.js |  | Lefkelayiñ! | ¡No huimos! |
| battle.js |  | Lefiyiñ! | Huimos corriendo. |
| battle.js |  | Pepi leflayiñ! | ¡No pudimos huir! |
| battle.js |  | Kakelu ngelay. | No hay nadie más a quien ayudar. |
| battle.js |  | -fi- ngelay. | Falta -fi-: hay alguien que recibe la acción. |
| battle.js |  | Kiñe müten ngeymi: -fiñ. | Estás sola/solo: -fiñ. |
| battle.js |  | numW(n)+' ngeymün: '+(n===2?'-fiyu':'-fiyiñ')+'.' | Son  |
| battle.js |  | Chem pimi? | Los demás se miran confundidos. ¿Qué dijiste? |
| battle.js |  | Ngelay. | Ya no está. |
| battle.js |  | e.label+' nentungelay.' | No se deja sacar. |
| battle.js |  | ... |  |
| battle.js |  | e.label+' ñi permiso ñamüy!' | ¡Sus permisos se perdieron! |
| battle.js |  | Kom kayñe ñüküfküley. | Los enemigos se quedan quietos: pierden su turno (los jefes solo se debilitan). |
| battle.js |  | Püdü küpay. | El püdü llega saltando con hierbas en la boca: todos +14. |
| battle.js |  | Chiñe küpay! | El chiñe levanta la cola... ¡qué olor! Los enemigos quedan débiles. |
| battle.js |  | Pangi küpay! | El pangi salta sobre  |
| battle.js |  | e.label+' −'+d |  |
| battle.js |  | e.label+' '+(verb//'kewafi')+' '+mName(v)+' (−'+d+')'+(m.hp<=0?'. '+mName(v)+' tranay.':'.') |  |
| battle.js |  | Fotra Ruperto ñi fotra tripay. | Del fango de Fotra Ruperto sale  |
| battle.js |  | Fotra Ruperto kom kewafi! | ¡Una ola de fango negro golpea a todos! |
| battle.js | Don Ruperto Lodo | Ha... ha... Iñche ta fotra ngen! | Ja... ja... ¡Yo soy el fango! |
| battle.js |  | Don Ruperto fotra ngey! | Don Ruperto se deshace en el lodo de la salmonera... y el lodo se levanta, enorme: Fotra Ruperto. |
| battle.js |  | Wewiyiñ! | ¡Ganamos! |
| battle.js |  | +'+numW(gold)+' ngülliw · +'+xp+' kimün | Ganan  |
| battle.js |  | Doy kimün! | ¡Más conocimiento! Todos llegan a kimün  |
| battle.js |  | Wewngeiñ... | Nos vencieron... La gente del lof los encuentra y los lleva junto al kütral. |
| pause.js |  | Pepi femlan. | No se puede. |
| pause.js |  | kimün '+S.lvl+' ('+S.xp+'/'+xpNeed()+') · '+numW(S.gold)+' ngülliw | Nivel  |
| pause.js |  | -fiñ · -fiyu · -fiyiñ | yo · nosotros dos · nosotros (lo hacemos a él/ella/ellos) |
| pause.js |  | -afiñ · -afiyu · -afiyiñ  (a ka -yafiñ) | futuro: un golpe preparado para la próxima ronda |
| pause.js |  | Ngelay. | Todavía no tienen nada. |
| maplogic.js |  | 'Trariwe trokiñ: '+n+'/'+E.need | Solo un trariwe completo puede atravesarla. Tienes  |
| maplogic.js |  | Mañke | Una pluma de mañke (cóndor): corres más rápido por un rato. |
| maplogic.js |  | Milla ngülliw | Un ngülliw de oro (milla): la próxima pelea da el doble de ngülliw. |
| maplogic.js |  | Pewen | Un cono de pewen: por un rato, los wekufü se apartan de ti. |
| maplogic.js |  | Mari mari · Kiñe, epu, küla | Una pizarra con palabras en mapudungun: "hola" y "uno, dos, tres". |
| maplogic.js |  | Witral | Un witral, el telar mapuche. El tejido muestra figuras escalonadas en rojo, negro y blanco. |
| maplogic.js |  | Iyael | La olla hierve sobre el fuego. Huele a comida. |
| maplogic.js |  | Kachilla | Un campo de kachilla (trigo) dorado, listo para cosechar. |
| maplogic.js |  | Kiñe malal. | Una cerca de palos. |
| maplogic.js |  | Alambre: propiedad privada. | Un alambrado de la empresa. Antes por aquí se bajaba a la playa. |
| maplogic.js |  | Salmonera ñi bodega. | Una bodega de la salmonera. Huele a químicos. |
| maplogic.js |  | Salmon ñi jaula. | Una jaula de salmones. |
| maplogic.js |  | Paliwe. | La cancha de palin. Mejor no interrumpir el partido. |
| maplogic.js |  | Kechu mari ngülliw! | Encontraste un tesoro escondido: kechu mari (50) ngülliw. |
