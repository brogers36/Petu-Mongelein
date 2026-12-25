/* ============================================================
   MASTER COPY (testing build only; never in the player build)
   Start at any region with the earlier ones already done,
   jump to any map, heal, skip battles.
   ============================================================ */
const MCHK=[
  {m:'Apertura · la escena inicial',es:'Los catorce cuadros de la historia, antes de empezar',lvl:1,cut:1,at:['ruka',6,6],set:[]},
  {m:'Lafkenche · inicio',es:'En la ruka, sin la escena inicial',lvl:1,at:['ruka',6,6],set:[]},
  {m:'Lafkenche · trawün',es:'Con la chuchu ya escuchada, antes del lonko',lvl:1,at:['lof',17,8],set:['chuchu']},
  {m:'Lafkenche · camino',es:'Kallfüray y Nawel en el camino de la costa',lvl:2,at:['rupu',1,7],set:['chuchu','trawun']},
  {m:'Lafkenche · Rayen',es:'Frente a los guardias que tienen a Rayen',lvl:3,at:['rupu',24,7],set:['chuchu','trawun']},
  {m:'Lafkenche · orilla',es:'Los tres en la orilla de las jaulas',lvl:4,at:['lafken',1,9],set:['chuchu','trawun','rayen','kamion1']},
  {m:'Lafkenche · jefe',es:'Frente a Don Ruperto Lodo (weupin, Ñuke Mapu)',lvl:5,at:['salmonera',21,5],set:['chuchu','trawun','rayen','kamion1','trari','trutruka']},
  {m:'Lafkenche · completa',es:'El mar recuperado',lvl:6,at:['lafken',16,10],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1']},
  {m:'Nagche · lof',es:'Llegada en bus a Kurümawida',lvl:6,at:['nlof',2,9],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1']},
  {m:'Nagche · pinar',es:'Los cuatro en el pinar',lvl:7,at:['pinal',1,8],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka']},
  {m:'Nagche · bosque quemado',es:'En el bosque quemado (pangi)',lvl:8,at:['mawida',1,7],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech']},
  {m:'Nagche · jefa',es:'Frente a Doña Taladra (weupin, Ñuke Mapu)',lvl:9,at:['forestal',21,5],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi']},
  {m:'Nagche · completa',es:'El estero recuperado',lvl:10,at:['nlof',20,10],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2']},
  {m:'Wallmapu',es:'En el mapa de Wallmapu, recién salidos del lof',lvl:2,at:['wallmapu',WORLDPTS.start[0],WORLDPTS.start[1]],set:['chuchu','trawun']},
  {m:'Pikun · Lleulleu',es:'Al norte, en el lago Lleulleu (con Nawel y Rayen)',lvl:5,at:['wallmapu',13,92],set:['chuchu','trawun','rayen','kamion1']},
  {m:'Willi · Chilwe',es:'Al sur, en Chiloé (con la costa liberada)',lvl:6,at:['wallmapu',14,176],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1']},
  {m:'Puelmapu',es:'En Ruka Choroy, al otro lado de la cordillera, con la costa liberada',lvl:6,at:['wallmapu',63,114],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1']},
  {m:'Pikunmapu · Santiago',es:'Al norte, frente a Santiago',lvl:8,at:['wallmapu',WORLDPTS.c_santiago[0],WORLDPTS.c_santiago[1]+1],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1']},
  {m:'Concepción · San Pedro',es:'En San Pedro Histórico, frente a la papay del trawün',lvl:8,at:['c_sanpedro',24,17],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1']},
  {m:'Wenteche · inicio',es:'Capítulo 3: en Kurümawida, con el mapa de Doña Taladra',lvl:10,at:['nlof',20,10],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2']},
  {m:'Wenteche · Rüpükura',es:'Capítulo 3: al llegar al lof Rüpükura',lvl:10,at:['l_rupukura',15,18],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3']},
  {m:'Wenteche · trawün',es:'Capítulo 3: ya escucharon a todos',lvl:10,at:['l_rupukura',15,18],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard']},
  {m:'Wenteche · planta',es:'Capítulo 3: con Küyen, en el cerro quemado',lvl:11,at:['c3_loma',1,6],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan']},
  {m:'Wenteche · jefe',es:'Frente al Barón del Humo',lvl:12,at:['c3_horno',19,7],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard']},
  {m:'Wenteche · trafkintu',es:'Sin humo: la papay y las semillas',lvl:13,at:['l_rupukura',15,18],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3']},
  {m:'Pewenmapu · inicio',es:'Capítulo 4: al llegar al lof Ralko',lvl:13,at:['l_ralko',MAPS.l_ralko.arrive[0],MAPS.l_ralko.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done']},
  {m:'Pewenmapu · trawün',es:'Capítulo 4: ya escucharon a todos',lvl:13,at:['l_ralko',MAPS.l_ralko.arrive[0],MAPS.l_ralko.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard']},
  {m:'Pewenmapu · lecho seco',es:'Capítulo 4: en el lecho del Biobío, al pie de la represa',lvl:13,at:['c4_lecho',22,25],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan']},
  {m:'Pewenmapu · canal',es:'Capítulo 4: las ruedas y los cuatro canales',lvl:13,at:['c4_canal',1,6],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate']},
  {m:'Pewenmapu · jefa',es:'Frente a Doña Sequía',lvl:14,at:['c4_valvula',18,7],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate']},
  {m:'Pewenmapu · la orilla',es:'El río volvió: sembrar y llevar la carta',lvl:14,at:['l_ralko',MAPS.l_ralko.arrive[0],MAPS.l_ralko.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4']},
  {m:'Willimapu · inicio',es:'Capítulo 5: en Ainil (Valdivia), antes de hablar con Ñanku',lvl:15,at:['c_ainil',MAPS.c_ainil.arrive[0],MAPS.c_ainil.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done']},
  {m:'Willimapu · trawün',es:'Capítulo 5: ya grabaron las tres voces',lvl:15,at:['l_williche',MAPS.l_williche.arrive[0],MAPS.l_williche.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard']},
  {m:'Willimapu · humedal',es:'Capítulo 5: el río negro, camino a la planta',lvl:15,at:['c5_lewfu',1,10],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan']},
  {m:'Willimapu · planta',es:'Capítulo 5: los altoparlantes y la historia en orden',lvl:15,at:['c5_planta',1,7],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan']},
  {m:'Willimapu · jefe',es:'Frente al Capitán Plástico',lvl:16,at:['c5_muelle',17,6],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate']},
  {m:'Willimapu · limpieza',es:'El río se limpia: el plástico y la grabadora',lvl:16,at:['l_williche',MAPS.l_williche.arrive[0],MAPS.l_williche.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5']},
  {m:'Puelmapu · inicio',es:'Capítulo 6: al llegar a Ruka Choroy',lvl:17,at:['l_rukachoroy',MAPS.l_rukachoroy.arrive[0],MAPS.l_rukachoroy.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done']},
  {m:'Puelmapu · trawün',es:'Capítulo 6: la familia ya viene',lvl:17,at:['l_rukachoroy',MAPS.l_rukachoroy.arrive[0],MAPS.l_rukachoroy.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard']},
  {m:'Puelmapu · mina',es:'Capítulo 6: la estepa, junto a la mina',lvl:17,at:['c6_estepa',1,9],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan']},
  {m:'Puelmapu · rieles',es:'Capítulo 6: las palancas y el carro',lvl:17,at:['c6_tunel',2,10],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan']},
  {m:'Puelmapu · jefe',es:'Frente al Dr. Mercurio',lvl:18,at:['c6_lab',18,6],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag']},
  {m:'Puelmapu · el tejido',es:'El agua limpia: lana, color y dibujo',lvl:18,at:['l_rukachoroy',MAPS.l_rukachoroy.arrive[0],MAPS.l_rukachoroy.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6']},
  {m:'Pikunmapu · río verde',es:'Capítulo 7: el río Mapocho se puso verde',lvl:18,at:['l_pudawel',MAPS.l_pudawel.arrive[0],MAPS.l_pudawel.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done']},
  {m:'Pikunmapu · trawün en la ciudad',es:'Capítulo 7: ya escucharon las tres voces',lvl:18,at:['l_pudawel',MAPS.l_pudawel.arrive[0],MAPS.l_pudawel.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard']},
  {m:'Pikunmapu · la orilla',es:'Capítulo 7: la orilla del Mapocho',lvl:19,at:['c7_ribera',1,10],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan']},
  {m:'Pikunmapu · seis máquinas',es:'Capítulo 7: limpiar el agua, en orden',lvl:19,at:['c7_planta',2,8],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan']},
  {m:'Pikunmapu · jefe',es:'Frente a Don Cardenillo',lvl:20,at:['c7_tranque',18,7],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok']},
  {m:'Pikunmapu · el barro',es:'Capítulo 7: la mina cerró, pero queda el barro',lvl:20,at:['l_pudawel',MAPS.l_pudawel.arrive[0],MAPS.l_pudawel.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7']},
  {m:'Mawida miñche · la puerta',es:'Capítulo 8: frente a la puerta blanca',lvl:20,at:['c6_lab',26,6],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7','c7done']},
  {m:'Mawida miñche · el jardín',es:'Capítulo 8: el jardín de Varela',lvl:20,at:['c8_jardin',1,14],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7','c7done','c8in']},
  {m:'Mawida miñche · Varela',es:'Capítulo 8: en el mirador, antes de la oferta',lvl:20,at:['c8_mirador',2,7],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7','c7done','c8in','c8five']},
  {m:'Mawida miñche · jefe',es:'Frente a Don Perfecto',lvl:21,at:['c8_mirador',16,7],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7','c7done','c8in','c8five','c8trato']},
  {m:'Mawida miñche · cuatro lofs',es:'Capítulo 8: llevar el papel de Varela',lvl:21,at:['l_temukuykuy',MAPS.l_temukuykuy.arrive[0],MAPS.l_temukuykuy.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7','c7done','c8in','c8five','c8trato','free8']},
  {m:'Ñuke Mapu trepey · ñüküf',es:'Capítulo 9: el último nudo, en Temukuyen',lvl:21,at:['l_temukuykuy',MAPS.l_temukuykuy.arrive[0],MAPS.l_temukuykuy.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7','c7done','c8in','c8five','c8trato','free8','c8done']},
  {m:'Ñuke Mapu trepey · nagpan',es:'Capítulo 9: la bajada',lvl:22,at:['c9_bajada',2,6],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7','c7done','c8in','c8five','c8trato','free8','c8done','c9woke']},
  {m:'Ñuke Mapu trepey · Piuke',es:'Capítulo 9: el Corazón y los cuatro lofs',lvl:22,at:['c9_corazon',3,10],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7','c7done','c8in','c8five','c8trato','free8','c8done','c9woke','c9guard']},
  {m:'Ñuke Mapu trepey · jefe',es:'Frente a Varela',lvl:22,at:['c9_corazon',14,12],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7','c7done','c8in','c8five','c8trato','free8','c8done','c9woke','c9guard','c9ready']},
  {m:'Ñuke Mapu trepey · después',es:'Después del final: todo abierto',lvl:22,at:['l_temukuykuy',MAPS.l_temukuykuy.arrive[0],MAPS.l_temukuykuy.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7','c7done','c8in','c8five','c8trato','free8','c8done','c9woke','c9guard','c9ready','c9end']},
  {m:'Ellkawkülelu · Alimapu',es:'Áreas secretas: el radialista y las cuatro pistas',lvl:14,at:['c_alimapu',MAPS.c_alimapu.arrive[0],MAPS.c_alimapu.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','sq']},
  {m:'Ellkawkülelu · Fotra wapi',es:'La isla de basura · Fütra Ñeweñ',lvl:14,at:['s_wapi',15,16],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','sq']},
  {m:'Ellkawkülelu · Kuyul rüpü',es:'La mina oscura · Kuyul Makina',lvl:14,at:['s_kuyul',12,6],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','sq']},
  {m:'Ellkawkülelu · Chadi miñche',es:'La cueva de sal · Chadi Koynawe',lvl:14,at:['s_litio',11,13],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','sq']},
  {m:'Ellkawkülelu · Papel ruka',es:'El sótano de los papeles · Fütra Papel',lvl:14,at:['s_papel',12,16],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','sq']},
  {m:'Ellkawkülelu · la contraseña',es:'Con las cuatro palabras, junto al Corazón (después del final)',lvl:23,at:['c9_corazon',31,14],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7','c7done','c8in','c8five','c8trato','free8','c8done','c9woke','c9guard','c9ready','c9end','sq','s4']},
  {m:'Ellkawkülelu · Elkan dungu',es:'El archivo de las voces',lvl:23,at:['s_voces',14,16],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7','c7done','c8in','c8five','c8trato','free8','c8done','c9woke','c9guard','c9ready','c9end','sq','s4','sopen']},
  {m:'Ellkawkülelu · Fütra Tromü',es:'Frente al jefe secreto más difícil',lvl:23,at:['s_voces',14,9],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7','c7done','c8in','c8five','c8trato','free8','c8done','c9woke','c9guard','c9ready','c9end','sq','s4','sopen','svoc']},
  {m:'Juegos · palin, cantos, fotos, nombres',es:'Todos los encargos nuevos ya aceptados, en Temukuyen',lvl:20,at:['l_temukuykuy',MAPS.l_temukuykuy.arrive[0],MAPS.l_temukuykuy.arrive[1]],set:['chuchu','trawun','rayen','kamion1','trari','trutruka','free1','llanka','kosech','pangi','free2','c3','c3heard','c3plan','c3yard','free3','c3done','c4heard','c4plan','c4gate','free4','c4done','c5heard','c5plan','c5gate','free5','c5done','c6heard','c6plan','c6rag','free6','c6done','c7heard','c7plan','c7ok','free7','c7done','games']},];
const MSET={
  sq:s=>{s.flags['q:nemul']=1},s4:s=>{for(const k of ['wapi','kuyul','litio','papel']){s.flags['sw:'+k]=s.flags['s_'+k+'b']=1}for(const g of ['wampo','lampara','chadi','titulo'])s.gear[g]=1},sopen:s=>{s.flags.s_open=1},svoc:s=>{for(let i=0;i<4;i++)s.flags['s_v:'+i]=1;s.flags.s_v4=1},
  c8done:s=>{for(const k of ['c8_r1','c8_r2','c8_r3','c8_r4','c8_done'])s.flags[k]=1;s.gear.pron=1},c9woke:s=>{for(const k of ['c9_sil','c9_w1','c9_w2','c9_w3','c9_w4','c9_woke'])s.flags[k]=1},c9guard:s=>{s.flags.c9_guard=1},c9ready:s=>{for(const k of ['ko','mawida','pelom','kullin','ready'])s.flags['c9_'+k]=1;s.flags.c9_key='a'},c9end:s=>{s.flags.free9=s.flags.c9_done=1},
  c7done:s=>{s.flags.c7_rest=s.flags.c7_b1=s.flags.c7_b2=s.flags.c7_b3=s.flags.c7_lechuga=s.flags.c7_done=1;s.c7vis=1;s.gear.challa=1},c8in:s=>{s.flags.c8_in=1},c8five:s=>{for(const k of ['A','E','P','K','R','napor','gate'])s.flags['c8_'+k]=1},c8trato:s=>{s.flags.c8_trato=1},free8:s=>{s.flags.free8=1},
  games:s=>{for(const k of ['palin','ul','foto','uy'])s.flags['q:'+k]=1},
  chuchu:s=>{s.flags.chuchu1=1;s.obj.push('pifillka');s.pets.push('pudu')},
  trawun:s=>{s.flags.trawun=1;s.party.push('nawel');s.pm.nawel={id:'nawel',hp:1,st:{}};s.obj.push('foye')},
  rayen:s=>{s.flags.rayen=1;s.party.push('rayen');s.pm.rayen={id:'rayen',hp:1,st:{}};s.pets.push('chine')},
  kamion1:s=>{s.flags.kamion1=1},
  trari:s=>{s.flags.trari=1;s.obj.push('lazu')},
  trutruka:s=>{s.obj.push('trutruka')},
  free1:s=>{s.flags.free1=1},
  llanka:s=>{s.flags.llanka=1;s.party.push('llankapan');s.pm.llankapan={id:'llankapan',hp:1,st:{}}},
  kosech:s=>{s.flags.kosech=1},
  pangi:s=>{s.flags.pangi=1;s.pets.push('pangi')},
  free2:s=>{s.flags.free2=1},
  c3:s=>{s.flags.c3=1},c3heard:s=>{s.flags.c3_lonko=s.flags.c3_work=s.flags.c3_papay=s.flags.c3_kuyen=1},
  c3plan:s=>{s.flags.c3_plan='a';s.roster=s.party.concat(['kuyen']);s.pm.kuyen={id:'kuyen',hp:1,st:{}}},c3yard:s=>{s.flags.c3_kamion=1;s.flags['gate:c3_patio']=1},free3:s=>{s.flags.free3=1},
  c3done:s=>{s.flags.c3_seed=3;s.flags.c3_done=1;s.gear.trarikuwu=1},c4heard:s=>{s.flags.c4_nana=s.flags.c4_fucha=s.flags.c4_kuku=s.flags.c4_mar=1},c4plan:s=>{s.flags.c4_plan='c'},c4done:s=>{s.flags.c4_rest=s.flags.c4_pl1=s.flags.c4_pl2=s.flags.c4_pl3=s.flags.c4_r1=s.flags.c4_r2=s.flags.c4_done=1;s.c4vis=1;s.gear.metawe=1},c5heard:s=>{s.flags.c5_nanku=s.flags.c5_cisne=s.flags.c5_obrera=s.flags.c5_mar=1;s.roster.push('nanku');s.pm.nanku={id:'nanku',hp:1,st:{}}},c5plan:s=>{s.flags.c5_plan='a'},c5gate:s=>{s.flags['gate:c5_planta']=1},free5:s=>{s.flags.free5=s.flags.c5_cap=s.flags.c5_filu=1},c5done:s=>{s.flags.c5_rest=s.flags.c5_grab=s.flags.c5_done=1;for(let i=1;i<6;i++)s.flags['c5_h'+i]=1;s.c5vis=1;s.gear.pichiradio=1},c6heard:s=>{s.flags.c6_wenu=s.flags.c6_weku=s.flags.c6_palu=s.flags.c6_chuchu=1;s.roster.push('wenuray');s.pm.wenuray={id:'wenuray',hp:1,st:{}}},c6plan:s=>{s.flags.c6_plan='c'},c6rag:s=>{s.flags.c6_kamion=1;s.flags.c6_rag=1},free6:s=>{s.flags.free6=1;s.flags.free_puel=1},c6done:s=>{s.flags.c6_rest=s.flags.c6_lana=s.flags.c6_tinte=s.flags.c6_ngumin=s.flags.c6_done=1;s.c6vis=1;s.gear.lama=1},c7heard:s=>{s.flags.c7_lonko=s.flags.c7_kuku=s.flags.c7_feria=s.flags.c7_obrero=1},c7plan:s=>{s.flags.c7_plan='c';s.flags.c7_porton=1},c7ok:s=>{s.flags.c7_ok=1;s.c7st=5},free7:s=>{s.flags.free7=1},c4gate:s=>{s.flags.c4_kamion=1},free4:s=>{s.flags.free4=1;s.flags['gate:c4_lecho']=1},
  nagpermit:s=>{s.flags.nagpermit=1}};
function mBuild(c){
  const s=newState();
  for(const k of c.set)MSET[k](s);
  s.obj=[...new Set(s.obj)];s.pets=[...new Set(s.pets)];
  s.lvl=c.lvl;s.items.kofke+=c.lvl;s.items.lawen+=1;
  s.gold=60*c.lvl;s.save={map:c.at[0],x:c.at[1],y:c.at[2]};
  return s}
function mStart(c){auInit();S=mBuild(c);S.gloss=LANG;healAll();S.sp=SPMAX;$('title').style.display='none';mode='map';AU.name=null;if(c.cut)return startCut();loadMap(c.at[0],c.at[1],c.at[2]);persist()}
function mCheckpoints(back){
  choose({m:'Maestro',es:'¿Desde dónde empiezas?'},MCHK.map((c,i)=>({m:c.m,g:c.es,v:i})).concat([{m:'◀',v:'x'}]),v=>{
    if(v===null||v==='x')return back&&back();
    mStart(MCHK[v])},true);
}
let MNOENC=false;
const _mEngage=engage;
engage=function(e){if(MNOENC&&!e.boss&&!e.mini)return;_mEngage(e)};
function mMenu(){
  const en=false;
  if(mode==='battle'){
    return choose({m:'Maestro'},[{m:en?'Win this battle':'Ganar esta pelea',v:'win'},{m:en?'Back':'Volver',v:'x'}],v=>{
      if(v==='win'&&B){B.en.forEach(e=>{e.hp=0;if(!ET[e.t].boss){e.dead=true;e.fadeT=20}});const r1=B.en.find(e=>ET[e.t].boss&&!e.dead);if(r1){r1.dead=true;r1.fadeT=20}bossStage(victory)}else battleMenu()},true);
  }
  if(mode!=='map')return;
  choose({m:'Maestro'},[
    {m:en?'Start from a region':'Empezar desde una región',v:'chk'},
    {m:en?'Go to a map':'Ir a un mapa',v:'map'},
    {m:en?'Heal fully':'Sanar todo',v:'heal'},
    {m:'+100 ngülliw',v:'gold'},
    {m:(en?'Battles: ':'Peleas: ')+(MNOENC?(en?'off':'no'):(en?'on':'sí')),g:en?'Off: only minibosses and bosses fight':'No: solo pelean minijefes y jefes',v:'enc'},
    {m:en?'Close':'Cerrar',v:'x'}],v=>{
    if(v==='chk')return mCheckpoints(mMenu);
    if(v==='map')return choose({m:'¿A qué mapa?'},Object.keys(MAPS).map(k=>({m:MAPS[k].name,g:k,v:k})).concat([{m:en?'Back':'Volver',v:'x'}]),k=>{
      if(!k||k==='x')return mMenu();const m=MAPS[k];sfx('cast');loadMap(k,Math.floor(m.w/2),Math.floor(m.h/2))},true);
    if(v==='heal'){healAll();S.sp=SPMAX;sfx('heal');persist();return mMenu()}
    if(v==='gold'){S.gold+=100;sfx('pick');persist();return mMenu()}
    if(v==='enc'){MNOENC=!MNOENC;return mMenu()}
  },true);
}
(function(){
  menu.style.zIndex='20';
  const row=document.createElement('div');row.className='row';
  const b=document.createElement('button');b.id='bMaster';b.textContent='Maestro · Elegir región';row.appendChild(b);
  $('bNew').parentNode.after(row);
  b.onclick=()=>{auInit();mCheckpoints()};
  const pb=document.createElement('button');pb.className='sm';pb.id='pX';pb.textContent='MAE';$('ab').prepend(pb);
  const open=()=>{if(!S||!M)return;if(mode==='battle'&&active&&active.kind==='menu'){menu.style.display='none';active=null;return mMenu()}if(!active)mMenu()};
  pb.onclick=open;
  addEventListener('keydown',e=>{if(e.key==='g'||e.key==='G'){e.preventDefault();open()}});
  const tag=document.createElement('div');tag.textContent='MAESTRO';tag.style.cssText='position:fixed;top:4px;left:6px;font:bold 11px monospace;color:#ffd060;background:#000a;padding:2px 6px;border-radius:3px;z-index:99;pointer-events:none';document.body.appendChild(tag);
})();
