# Petu Mongeleiñ

*Petu Mongeleiñ* ("we are still alive") is a retro RPG played entirely in Mapudungun, for advanced and native speakers. A Spanish gloss can be switched on from the title screen or the menu for heritage semi-speakers.

It is set today. A party of young Mapuche from different territories (Lafkenche, Nagche, Wenteche, Pewenche, Williche and Puelche, including Puelmapu on the Argentine side) faces fictional companies run by Captain Planet-style villains: a salmonera, a forestal, a land-grabbing developer, a dam, a fracking firm. They stop the pollution, block land seizures and recover their lands. Every company and villain in the game is fictional.

The engine is forked from [Kewün ñi Newen](https://github.com/brogers36/Kewun-ni-Newen), which stays as it is.

## Status

| Chapter | State |
|---|---|
| 1 · Lafkenche: the salmonera | Playable: 5 maps, three party members, Don Ruperto Lodo (weupin + second form) and the recovery of the shore |
| 2 · Nagche: the forestal | Playable: bus from the coast, Lof Kurümawida, the pine plantation (harvester mini-boss), the burned native forest (pangi joins), Forestal Pinorama and Doña Taladra Serrucho; the stream returns |
| 3–7 · Wenteche, Pewenche, Williche, Puelche, Pikunche | Playable |
| 8 · Under the Andes: Varela's garden | Playable (`src/ch8.js`); drafts awaiting language review |
| 9 · Ñuke Mapu wakes | Playable to the credits (`src/ch9.js`; the finale is a climb up the living tower, `src/tower.js`, Brandon's art, `art/tower/sheets`, cut by `tools/tower_art.py`); drafts awaiting language review; Varela's suit is a stand-in (`tools/ch9_standin.py`) |

Eighteen enemies drawn from four sides (`art/foes360/`, `tools/foes360.py`) are placed by `src/foes18.js`.

Five hidden places, their puzzles and secret bosses (Fütra Ñeweñ, Kuyul Makina, Chadi Koynawe, Fütra Papel, Fütra Tromü) are in `src/secrets.js`; the places use Brandon's art (`art/areas/`, `tools/area_art.py`), and so do the bosses.

Small games and their quests (palin, songs for the radio, photographs, place names, awar kuden) are in `src/games.js`.

## Play

Open `www/index.html` in a browser (or the GitHub Pages address). Progress is saved in the browser.

Controls: arrows / WASD to move; Z, Space or Enter for A; X, Escape or Backspace for B; M for the menu; N to mute. On a phone: tap to talk or advance, hold and drag to walk, long-press for the menu, two-finger tap to go back. The phone app runs in landscape.

## How encounters work

Nobody fights. Each enemy carries contamination; the party cleanses it with words of power (newen dungu) that the lonko gives them according to their role, and balance returns. A cleansed person goes back to their own people, a machine falls silent, sludge returns to the earth. When a boss is cleansed, Ñuke Mapu takes him and whatever minions are still with him: they turn into toxic waste (rusty barrels in glowing ooze), roots wrap the barrels and drag them into the earth, and a clean knoll of grass and flowers grows where they stood.

Turn menu: `Liftunge! · <role word> · Trawün · Weupin (bosses) · <ability> · Chemkün · Lef · ?`

- **Liftunge!** cleanses any enemy. The **role word** works twice as well on its kind: *Wiñotunge!* (werken) sends people home, and a weakened person leaves at once; *Ñüküfkülenge!* (weychafe) stops machines for a turn; *Mongenge!* (lawentuchefe) brings sludge back to life. Later members: *Kimnge!*, *Allkütunge!*, *Trawünge!*.
- **Trawün**: everyone who has not acted yet speaks together and cleanses all enemies at once.
- **Weupin** (bosses): answer the villain's claim; a good argument strips one of the paper sheets floating over him, and while he has papers, words barely reach him.
- **Role ability** (Werkün, Inaltu, Lawentun…) paid with shared newen (✦), which every word and good argument recharges.
- **Chemkün**: food and remedies, the trutruka (stops everyone), the foye branch (cleanses all), the lazu (binds one), and the pifillka, which calls an animal companion that appears on screen: püdü heals, chiñe weakens, pangi roars, ñamku brings down drones.
- **?** explains all of this in Mapudungun.

## Puzzles, items and secret bosses

Each region has three puzzles (a konew riddle from a child or teacher, a stone-and-plate gate that opens a hidden nook, and a third: in Lafkenche a second riddle, in Nagche a word-order puzzle and the kuku's three stumps), extra consumables (charki, mudai for newen, merkeñ to double a member's next word) and two new objects (wada, kaskawilla). Each region also hides a secret boss, triggered by stepping on one tile inside a hint in the landscape (a ring of rocks on the beach; a ring of burnt trees in the forest): Plastiko Filu, a serpent of bottles and bags, gives the kaskawilla; Trufken Fücha, a giant of ash, is how the ñamku joins.

## Repository layout

Same as Kewün ñi Newen: `src/*.js` are concatenated by `build.py` into `www/index.html`.

```
src/state.js     party roster, words of power, enemies, items, objects, companions
src/battle.js    turns, words, trawün, weupin, abilities, objects, companions, Ñuke Mapu
src/maps.js      chapter maps (tile grids come from tools/maps.py → src/maprows.js)
src/scripts.js   dialogue, shop, chests, recruitment, the boss aftermath
src/cutlogic.js  opening scene
src/master.js    testing tools (master copy only)
docs/review_all.xlsx  every Mapudungun line by stage (tools/review_xlsx.py; tools/apply_review.py applies corrections)
```

## Building

```
python3 tools/maps.py       # only if the maps changed
python3 build.py            # www/index.html (player version)
python3 build.py --master   # master/index.html (testing copy, not committed)
```

The master copy has a «Maestro · Elegir región» button that starts at any checkpoint of chapters 1 and 2, and G (or MAE on the phone) opens the master menu: jump to a map, heal, add ngülliw, switch ordinary battles off, win the current battle.

## Phone app

Pushing to `main` rebuilds the Android APK with Capacitor and publishes it to the rolling release:
`https://github.com/brogers36/Petu-Mongelein/releases/download/android/PetuMongelein.apk`.
The page checks `version.txt` on launch, so installed copies (PWA and APK) pick up new builds automatically. The APK has its own app id (`io.github.brogers36.petumongelein`) and its own signing key, so it installs beside Kewün ñi Newen rather than over it.

© 2026 Brandon M. A. Rogers · Todos los derechos reservados. Prohibido usar este sitio para entrenar inteligencia artificial.

## Sources for in-game text

- The forest saying on the poster by the school in Lof Kurümawida ("Trantungele ti kiñelewechi aliwen...") follows the Mapudungun version shared by @frases.mapuzungun, respelled in the game's grafemario (Unificado).
