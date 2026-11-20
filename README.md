# Petu Mongeleiñ

*Petu Mongeleiñ* ("we are still alive") is a retro RPG played entirely in Mapudungun, for advanced and native speakers. A Spanish gloss can be switched on from the title screen or the menu for heritage semi-speakers.

It is set today. A party of young Mapuche from different territories (Lafkenche, Nagche, Wenteche, Pewenche, Williche and Puelche, including Puelmapu on the Argentine side) faces fictional companies run by Captain Planet-style villains: a salmonera, a forestal, a land-grabbing developer, a dam, a fracking firm. They stop the pollution, block land seizures and recover their lands. Every company and villain in the game is fictional.

The engine is forked from [Kewün ñi Newen](https://github.com/brogers36/Kewun-ni-Newen), which stays as it is.

## Status

| Chapter | State |
|---|---|
| 1 · Lafkenche: the salmonera | Playable: 5 maps, three party members, Don Ruperto Lodo (weupin + second form) and the recovery of the shore |
| 2 · Nagche: the forestal | Not built yet |
| 3–6 · Wenteche, Pewenche, Williche, Puelche | Not built yet |

## Play

Open `www/index.html` in a browser (or the GitHub Pages address). Progress is saved in the browser.

Controls: arrows / WASD to move; Z, Space or Enter for A; X, Escape or Backspace for B; M for the menu; N to mute. On a phone: tap to talk or advance, hold and drag to walk, long-press for the menu, two-finger tap to go back. The phone app runs in landscape.

## How battles work

Classic turn-based: every standing member gets a turn each round, and the Mapudungun is in what the characters say, not in grammar tests.

- **Kewan**: attack one enemy (or all, more weakly). The game picks the verb and narrates it with the right agreement: *kewafiñ* for a blow, *liftufiñ* when the target is sludge, *nentufiñ* when a weakened enemy is pulled out of the land for good.
- **Trawün**: everyone who has not acted yet attacks together (*kewafiyu*, *kewafiyiñ*); stronger, at the cost of their turns.
- **Weupin** (bosses only): answer the villain's claim. A good argument strips one of the paper sheets floating over him; while he has papers, blows barely land.
- **Role ability** (Werkün, Inaltu, Lawentun…), paid with shared newen (✦), which attacks and good arguments recharge.
- **Chemkün**: food and remedies, the trutruka, wiño and lazu, and the pifillka that calls an animal companion.
- **Lef**: flee (not from bosses). **?** explains all of this in Mapudungun.

The gloss toggle (title screen or menu) adds Spanish under every line.

## Repository layout

Same as Kewün ñi Newen: `src/*.js` are concatenated by `build.py` into `www/index.html`.

```
src/state.js     party roster, verb roots and the clause generator conj(), enemies, items, objects, companions
src/battle.js    party turns, trawün, weupin, abilities, objects, companions, bosses
src/maps.js      chapter maps (tile grids come from tools/maps.py → src/maprows.js)
src/scripts.js   dialogue, shop, chests, recruitment, the boss aftermath
src/cutlogic.js  opening scene
src/master.js    testing tools (master copy only)
docs/review.md   every Mapudungun line, with the forms to check first
```

## Building

```
python3 tools/maps.py       # only if the maps changed
python3 build.py            # www/index.html (player version)
python3 build.py --master   # master/index.html (testing copy, not committed)
```

The master copy has a «Maestro · Elegir región» button that starts at any checkpoint of chapter 1, and G (or MAE on the phone) opens the master menu: jump to a map, heal, add ngülliw, switch ordinary battles off, win the current battle.

## Phone app

Pushing to `main` rebuilds the Android APK with Capacitor and publishes it to the rolling release:
`https://github.com/brogers36/Petu-Mongelein/releases/download/android/PetuMongelein.apk`.
The page checks `version.txt` on launch, so installed copies (PWA and APK) pick up new builds automatically. The APK has its own app id (`io.github.brogers36.petumongelein`) and its own signing key, so it installs beside Kewün ñi Newen rather than over it.

© 2026 Brandon M. A. Rogers · Todos los derechos reservados. Prohibido usar este sitio para entrenar inteligencia artificial.
