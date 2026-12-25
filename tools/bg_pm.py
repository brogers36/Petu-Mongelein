"""Petu Mongeleiñ battle backdrops, hand-built with Kewün's method (tools/bg_paint.py, tools/bg_more.py):
heightfield shading under a low sun from the right, ordered dithering, a perspective ground with a pool of
light where the fighters stand. Reuses Kewün's coast, valley (field) and forest, and adds the places of this
game: the pine plantation, the burnt forest, the salmon farm and the forestry yard.
Painted at 400x224; the game crops the middle 256 px. Output: src/paintbg.js"""
import os, sys, json, math
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bg_paint import (W, H, Pic, P, hx, bay, YY, XX, BAYF, fbm, ridged, vnoise, shade, paint, coast, encode,
                      SKY, CLOUD, MNT, SNOW, ROCK, WOOD, SAND, FOAM, CREST, SEA, WET)
import bg_more as bm
from bg_more import (sky, clouds, range_layer, ground, rows, darken, boulder, grass_tuft, broadleaf, conifer, vignette,
                     GRASS, LEAF, DLEAF, BARK, MOSS, PEBBLE, FJROCK, DARKSEA)

PINE = P('#0a1610', '#102018', '#172c20', '#1f3a28', '#294a30', '#355c3a', '#456e44')
NEEDLE = P('#2a1a0e', '#3a2412', '#4c3018', '#5e3e20', '#72502a', '#886236', '#a07a46')
CLEAR = P('#3a2a18', '#4c3820', '#5e482a', '#725a36', '#866c44', '#9c8054')
HAZE = P('#5c6a7c', '#6e7c8c', '#84909e', '#9aa4b0', '#b0b8c0', '#c6ccd0', '#dadcd8')
SMOKE = P('#2a2626', '#3a3432', '#4c4440', '#5e5450', '#72665e', '#887a70', '#a0928a', '#b8aca2')
ASH = P('#18161a', '#242226', '#323034', '#423e40', '#54504e', '#68625e', '#7e7670', '#968e86')
CHAR = P('#060505', '#0e0c0b', '#181412', '#221c18', '#2e2620', '#3c3228')
EMBER = P('#5a1206', '#902008', '#c83a10', '#f2661c', '#ffa040', '#ffd880')
OVERC = P('#4a5662', '#56626e', '#64707a', '#727e88', '#828c94', '#949ca2', '#a8aeb2', '#bcc0c2')
MURK = P('#0c1a1a', '#122422', '#182e2a', '#1e3a34', '#26463e', '#30544a', '#3c6256')
STEEL = P('#1a1c20', '#2a2e34', '#3c4148', '#50565e', '#666d76', '#80868e', '#9ca2a8', '#bcc0c4')
FLOAT = P('#202020', '#343434', '#4a4a48', '#626260', '#7e7e7a', '#9a9a96')
YELLOW = P('#5a4410', '#806218', '#a88020', '#d0a42c', '#ecc644', '#f8de78')
CONCR = P('#3a3a38', '#4a4a46', '#5c5c56', '#6e6e68', '#82827a', '#96968e', '#aaa8a0')
MUD = P('#1e160e', '#2c2014', '#3a2c1a', '#4a3a22', '#5c4a2c', '#705c38', '#866e46')
LOGEND = P('#5a3a1c', '#7a5226', '#9a6c34', '#b88a48', '#d0a868', '#e6c88e', '#f4e0b4')
LOGBARK = P('#140e0a', '#22180e', '#322416', '#44321e', '#584228', '#6c5434')


def tilted_sky(s, hz, ramp, sun):
    sky(s, hz, ramp, sun=sun)


def pine_row(s, base_y, h, xs, seed, lit=0):
    """plantation pines: straight trunks, narrow crowns, all the same height, set out in a line"""
    for i, x in enumerate(xs):
        conifer(s, x, base_y, h + (i * 7 + seed) % 3, seed + i, PINE[max(0, lit):], BARK)


def log_end(s, cx, cy, r, seed):
    """the cut end of a log: bark ring, growth rings, a dark heart, shaded as a disc lit from the right"""
    for y in range(int(cy - r - 1), int(cy + r + 2)):
        for x in range(int(cx - r - 1), int(cx + r + 2)):
            d = math.hypot(x - cx, (y - cy) * 1.05)
            if d > r + .5: continue
            if d > r - 1.2: s.px(x, y, LOGBARK[2 if x > cx else 1]); continue
            ring = int(d * 1.4 + vnoise(np.array([x / 3.0]), np.array([y / 3.0]), seed)[0] * 1.5) % 3
            L = .55 + (x - cx) / r * .25 - (y - cy) / r * .2 - (ring == 0) * .18 - (d < r * .25) * .2
            s.px(x, y, s.ramp_at(x, y, LOGEND, L))


def log_pile(s, x0, base_y, cols, rows_, r, seed):
    rr = np.random.RandomState(seed)
    for j in range(rows_):
        for i in range(cols - j):
            cx = x0 + i * r * 2 + j * r + rr.randint(-1, 2); cy = base_y - r - j * (r * 1.75)
            log_end(s, cx, cy, r + rr.rand() * .8, seed + i * 7 + j)
    # contact shadow on the ground
    sh = (((XX - (x0 + cols * r)) / (cols * r * 1.1)) ** 2 + ((YY - base_y - 1) / 3) ** 2 <= 1) & (YY >= base_y - 1)
    darken(s, sh, .6)


def stump(s, cx, cy, w, seed, ramp=LOGEND):
    for y in range(cy - 5, cy + 1):
        for x in range(cx - w, cx + w + 1):
            s.px(x, y, LOGBARK[min(5, 1 + (x - cx + w) * 4 // (2 * w + 1))])
    for x in range(cx - w + 1, cx + w):
        s.px(x, cy - 6, ramp[4 if x < cx else 3]); s.px(x, cy - 5, ramp[3 if x < cx else 2])
    darken(s, (((XX - cx - w) / (w * 1.6)) ** 2 + ((YY - cy) / 2.2) ** 2 <= 1) & (YY >= cy - 1), .62)


def charred_trunk(s, cx, base_y, h, seed, lean=0.0, broken=True):
    """a burnt tree: a black trunk with a cracked, faintly glowing bark, snapped top, a few bare limbs"""
    r = np.random.RandomState(seed)
    tw = 2 + h // 26
    for y in range(base_y - h, base_y):
        t = (base_y - y) / h; x0 = cx + lean * (h - (base_y - y)) * .0 + lean * t * 6
        w = tw + (1 if t < .15 else 0)
        for x in range(int(x0 - w), int(x0 + w + 1)):
            L = .35 + (x - x0) / (w + .1) * .35 + (vnoise(np.array([x / 2.0]), np.array([y / 6.0]), seed)[0] - .5) * .4
            s.px(x, y, s.ramp_at(x, y, CHAR, L))
            if r.rand() < .012: s.px(x, y, EMBER[3 + r.randint(0, 2)])
    if broken:   # jagged snapped top
        for k in range(4):
            s.px(cx + k - 1 + lean * 6, base_y - h - r.randint(0, 4), CHAR[3])
    for k in range(r.randint(2, 4)):   # bare limbs
        yy = base_y - int(h * (.45 + r.rand() * .4)); side = 1 if r.rand() < .5 else -1; ln = r.randint(5, 12)
        for i in range(ln):
            s.px(cx + side * (tw + i) + lean * 4, yy - int(i * .6) - (i * i) // 30, CHAR[2 + (side > 0)])
    darken(s, (((XX - cx - h * .25) / (h * .35)) ** 2 + ((YY - base_y) / 3) ** 2 <= 1) & (YY >= base_y - 2), .6)


def smoke_column(s, cx, base_y, top_y, w, seed, ramp=SMOKE):
    r = np.random.RandomState(seed)
    for k in range(18):
        t = k / 17; y = base_y - (base_y - top_y) * t; x = cx + math.sin(t * 3 + seed) * 6 + t * 18; rad = w * (.4 + t * 1.2)
        m = (((XX - x) / (rad * 1.3)) ** 2 + ((YY - y) / rad) ** 2 <= 1)
        L = .35 + ((XX - x) / (rad * 1.3)) * .25 - ((YY - y) / rad) * .2 + (fbm(XX / 5, YY / 5, seed + k) - .5) * .4
        sel = m & (BAYF < .75 - t * .35)
        paint(s, sel, L, ramp)


def pen(s, cx, cy, rx, ry, seed):
    """a salmon cage: a ring of black floats, a walkway on top, the net sagging under the water"""
    ang = np.arctan2((YY - cy) / ry, (XX - cx) / rx); d = np.hypot((XX - cx) / rx, (YY - cy) / ry)
    inside = d < .92
    s.p[inside] = (s.p[inside] * .82).astype(np.uint8)   # darker water inside, crowded with fish
    net = inside & ((((XX - cx) // 3 + (YY - cy) // 2) % 4 == 0) & (BAYF < .4))
    s.p[net] = (s.p[net] * .6 + hx(MURK[5]) * .4).astype(np.uint8)
    ring = (d >= .9) & (d <= 1.12)
    L = .45 + np.sin(ang) * .25 - np.cos(ang) * .1
    paint(s, ring, L, FLOAT)
    rail = (d >= .97) & (d <= 1.03) & (YY < cy)
    paint(s, rail, .8 + np.sin(ang) * .1, STEEL)
    for k in range(12):   # stanchions
        a = k / 12 * math.tau; x = cx + math.cos(a) * rx; y = cy + math.sin(a) * ry
        for i in range(3): s.px(x, y - i, STEEL[5 if math.cos(a) > 0 else 3])
    # the net hood above water: a cone of netting on a pole
    for i in range(int(ry * 1.6)):
        y = cy - i; half = rx * (1 - i / (ry * 1.6)) * .8
        for x in range(int(cx - half), int(cx + half + 1), 3):
            if (x + y) % 2 == 0: s.px(x, y - 2, '#30383a')


# ---------------------------------------------------------------- the backdrops
def pinal():   # Nagche: a pine plantation, rows of radiata under a hazy sun, a clear-cut on the far hill
    s = Pic(); HZ = 82
    sky(s, HZ, SKY, sun=(300, 70, 44))
    clouds(s, [(80, 28, 26, 5, 31), (240, 18, 20, 4, 32), (350, 34, 22, 5, 33)], CLOUD, HZ)
    range_layer(s, 41, 72, 12, 100, MNT, ridge_w=4, lo=.28, gain=.85, fade=SKY[7])
    # far hills striped with plantations, a raw clear-cut patch
    xs = np.arange(W, dtype=float); top = 82 - 6 * np.sin(xs / 51 + 2) - 3 * np.sin(xs / 17); T = top[None, :]
    m = (YY >= T) & (YY < 106); z = (106 - YY) * .4 + fbm(XX / 16, YY / 6, 42) * 6
    L = shade(z, 1.0)
    stripes = ((XX + YY * 2.2) // 4) % 2 == 0
    paint(s, m & stripes, .15 + L * .55, PINE)
    paint(s, m & ~stripes, .3 + L * .55, PINE)
    cut = m & (XX > 150) & (XX < 236) & (YY > T + 2)
    paint(s, cut, .25 + L * .6 + (fbm(XX / 3, YY / 2, 43) - .5) * .5, CLEAR)
    for x in range(156, 232, 5):
        for y in range(int(top[x]) + 5, 104, 4): s.px(x + (y % 3), y, CLEAR[0])   # stumps on the clear-cut
    for x in range(W): s.px(x, int(top[x]), PINE[5])
    # needle carpet and a dirt track
    ground(s, 104, NEEDLE, base=.36, pool=.5, cy=150)
    track = (YY > 126) & (abs(XX - 200 - (YY - 126) * .1) < 6 + (YY - 126) * .45)
    paint(s, track, .45 + fbm(XX / 4, YY / 2, 44) * .3, MUD)
    for k, x in enumerate(range(120, 290, 9)):   # tyre ruts
        pass
    # receding rows of pines, regimented
    for base, h, step, sd, lit in [(110, 34, 14, 50, 0), (118, 46, 18, 60, 0), (126, 62, 24, 70, 1)]:
        xs_ = [x for x in range(-6 + (base % 7), W + 8, step) if not (176 < x < 224 and base > 112)]
        pine_row(s, base, h, xs_, sd, lit)
    rows(s, 122, lambda y, k: [s.px(x, y, NEEDLE[6]) for x in range(k % 3, W, 4 + k // 2) if math.sin(x * .9 + k) > .3])
    # foreground framing: big pine trunks at the corners, stumps, a sapling
    for cx, sd in [(70, 81), (334, 82)]:
        for y in range(0, 214):
            for x in range(cx - 8, cx + 9):
                L = .3 + (x - cx) / 9 * .4 + (fbm(x / 2.0, y / 7.0, sd) - .5) * .35
                s.px(x, y, s.ramp_at(x, y, BARK, L))
        darken(s, (((XX - cx - 14) / 22) ** 2 + ((YY - 214) / 4) ** 2 <= 1), .6)
    for cx, cy, w in [(110, 196, 5), (300, 190, 4), (262, 210, 6)]: stump(s, cx, cy, w, cx)
    vignette(s, .35)
    return s, {'hz': HZ}


def burnt():   # Nagche: Kurümawida after the fire: charred trunks, ash, smoke, embers still alive
    s = Pic(); HZ = 92
    sky(s, HZ, SMOKE[::-1][1:] if False else P('#3a2e2a', '#4a3a32', '#5c463a', '#704f40', '#865c46', '#9c6c50', '#b48060', '#c89676'), sun=(290, 62, 46), warm='#ffb070')
    # smoke banks across the sky
    for k, (cx, cy, w) in enumerate([(60, 40, 60), (180, 26, 70), (320, 48, 66), (250, 70, 50)]):
        m = (((XX - cx) / w) ** 2 + ((YY - cy) / (w * .28)) ** 2 <= 1) & (YY < HZ)
        paint(s, m & (BAYF < .55 + fbm(XX / 7, YY / 5, 95 + k) * .5), .3 + fbm(XX / 6, YY / 4, 90 + k) * .6 + (YY - cy) / w * -.4, SMOKE)
    range_layer(s, 51, 82, 12, 108, P('#2a2422', '#36302c', '#433a34', '#52463e', '#62544a'), ridge_w=4, lo=.25, gain=.8, fade='#8a6e5e')
    # far burnt hillside with bare poles and glowing patches
    r = np.random.RandomState(9)
    for _ in range(70):
        x = r.randint(0, W); y = r.randint(92, 110); h = r.randint(6, 14)
        for i in range(h): s.px(x, y - i, CHAR[1 + (i % 2)])
    for _ in range(30):
        x = r.randint(0, W); y = r.randint(96, 112); s.px(x, y, EMBER[r.randint(2, 5)])
    smoke_column(s, 120, 104, 20, 7, 3); smoke_column(s, 300, 108, 30, 6, 4)
    # ash floor with cinders, embers and a fallen log
    ground(s, 106, ASH, base=.34, pool=.5, cy=150, tex=.32)
    # mid trunks
    for cx, h, sd, ln in [(40, 70, 11, .2), (96, 84, 12, -.3), (150, 58, 13, 0), (244, 64, 14, .4), (296, 90, 15, -.2), (356, 76, 16, .1)]:
        charred_trunk(s, cx, 124, h, sd, ln)
    for _ in range(160):
        x, y = r.randint(0, W), r.randint(124, H)
        s.px(x, y, EMBER[r.randint(1, 4)] if r.rand() < .25 else ASH[7])
    for x in range(110, 210):   # fallen log, charred, with a glowing split
        y0 = 176 + int((x - 110) * .12)
        for d in range(7):
            L = .2 + (3 - abs(d - 3)) * .12 + (x % 5 == 0) * .05
            s.px(x, y0 + d, s.ramp_at(x, y0 + d, CHAR, L))
        if x % 9 < 3: s.px(x, y0 + 3, EMBER[4 if x % 9 == 1 else 3])
    darken(s, (((XX - 168) / 60) ** 2 + ((YY - 185) / 4) ** 2 <= 1) & (YY > 182), .55)
    # foreground framing trunks
    for cx, sd in [(66, 21), (336, 22)]:
        charred_trunk(s, cx, 226, 230, sd, 0, broken=False)
        for y in range(0, 226):
            for x in range(cx - 6, cx + 7):
                L = .25 + (x - cx) / 7 * .35 + (fbm(x / 2.0, y / 6.0, sd) - .5) * .4
                s.px(x, y, s.ramp_at(x, y, CHAR, L))
                if (y * 7 + x * 13) % 97 == 0: s.px(x, y, EMBER[3])
    vignette(s, .45)
    return s, {'hz': HZ}


def salmon():   # Lafkenche: the salmon farm: overcast sky, murky bay, cages and a feed barge, a concrete pier
    s = Pic(); HZ = 88
    sky(s, HZ, OVERC[::-1], sun=None)
    clouds(s, [(60, 30, 40, 8, 51), (200, 22, 50, 9, 52), (340, 36, 40, 8, 53), (130, 56, 30, 5, 54)], P('#6a747c', '#7e888e', '#949ca0', '#aab0b2', '#c0c4c4'), HZ)
    range_layer(s, 61, 80, 16, 96, P('#3a4650', '#44525c', '#506068', '#5e6e76', '#6e7e84'), ridge_w=5, lo=.25, gain=.8, fade=OVERC[5])
    # murky water with wave shading
    wm = (YY >= 90) & (YY < 116)
    z = np.sin(XX / 7 + YY * .9) * .6 + fbm(XX / 9, YY / 2.5, 55) * 2.5
    paint(s, wm, .25 + shade(z, 1.2) * .5 + (YY - 90) / 26 * .2, MURK)
    oil = wm & (fbm(XX / 12, YY / 3, 56) > .66)
    s.p[oil] = (s.p[oil] * .7 + np.array([90, 60, 120]) * .3 * (BAYF[oil] < .5)[:, None] + s.p[oil] * .0).astype(np.uint8)
    for cx, cy, rx, ry, sd in [(60, 98, 20, 3.4, 1), (140, 104, 24, 3.8, 2), (226, 99, 22, 3.4, 3), (330, 106, 26, 4, 4)]:
        pen(s, cx, cy, rx, ry, sd)
    # the feed barge: a grey hull, a cabin, a yellow silo
    bx, by = 268, 98
    hull = (XX > bx) & (XX < bx + 70) & (YY > by) & (YY < by + 8)
    paint(s, hull, .35 + (XX - bx) / 70 * .3 - (YY - by) / 8 * .2, STEEL)
    cab = (XX > bx + 8) & (XX < bx + 34) & (YY > by - 12) & (YY <= by)
    paint(s, cab, .55 + (XX - bx - 8) / 26 * .25, CONCR)
    for wx in range(bx + 11, bx + 32, 6):
        for dy in range(3): s.px(wx, by - 9 + dy, '#20282c'); s.px(wx + 1, by - 9 + dy, '#3a4a52')
    silo = (XX > bx + 40) & (XX < bx + 56) & (YY > by - 20) & (YY <= by)
    paint(s, silo, .3 + np.cos((XX - bx - 48) / 8 * 1.4) * .5, YELLOW)
    for x in range(bx + 40, bx + 57): s.px(x, by - 21 + abs(x - bx - 48) // 4, YELLOW[5 if x > bx + 48 else 3])
    # the pier: concrete slabs, bollards, a coil of rope, an oil drum
    ground(s, 116, CONCR, base=.36, pool=.5, cy=160, tex=.18)
    for y in range(116, H):   # slab joints in perspective
        k = (y - 116)
        if k % (6 + k // 6) == 0:
            for x in range(W): s.px(x, y, CONCR[1])
    for x0 in range(-40, W, 46):
        for y in range(116, H):
            x = int(200 + (x0 - 200) * (1 + (y - 116) / 40)); s.px(x, y, CONCR[1])
    for y in range(114, 118):
        for x in range(W): s.px(x, y, CONCR[5] if y == 114 else CONCR[2])   # the pier's edge
    for bxx in (110, 300):   # bollards
        for y in range(108, 118):
            for x in range(bxx - 3, bxx + 4):
                s.px(x, y, STEEL[min(7, 2 + (x - bxx + 3))])
        for x in range(bxx - 4, bxx + 5): s.px(x, 108, STEEL[6])
    for k in range(5):   # rope coil
        for a in range(40):
            t = a / 40 * math.tau; x = 316 + math.cos(t) * (10 - k * 2); y = 198 + math.sin(t) * (4 - k * .7)
            s.px(x, y, '#d8c68a' if math.cos(t) > 0 else '#9a8a58')
    drum = (abs(XX - 80) < 8) & (YY > 186) & (YY < 206)
    paint(s, drum, .35 + np.cos((XX - 80) / 8 * 1.3) * .45, P('#3a1810', '#5a2418', '#7c3222', '#9c4430', '#b85a40'))
    for y in (190, 200): [s.px(x, y, '#2a1008') for x in range(72, 89)]
    darken(s, (((XX - 92) / 16) ** 2 + ((YY - 206) / 3) ** 2 <= 1), .55)
    vignette(s, .35)
    return s, {'hz': HZ, 'sea': [90, 114]}


def yard():   # Nagche: the forestry camp: clear-cut hills, stacked logs, a corrugated shed, mud and tyre ruts
    s = Pic(); HZ = 84
    sky(s, HZ, SKY, sun=(310, 70, 44))
    clouds(s, [(70, 24, 28, 6, 61), (210, 18, 24, 5, 62), (340, 32, 26, 6, 63)], CLOUD, HZ)
    range_layer(s, 71, 74, 12, 102, MNT, ridge_w=4, lo=.28, gain=.85, fade=SKY[7])
    xs = np.arange(W, dtype=float); top = 84 - 6 * np.sin(xs / 43 + 4) - 3 * np.sin(xs / 15); T = top[None, :]
    m = (YY >= T) & (YY < 110); z = (110 - YY) * .4 + fbm(XX / 16, YY / 6, 64) * 6; L = shade(z, 1.0)
    paint(s, m, .25 + L * .6 + (fbm(XX / 3, YY / 2, 65) - .5) * .5, CLEAR)
    keep = m & (fbm(XX / 26, YY / 10, 67, 3) > .52)
    stripes = ((XX + YY * 2.2) // 4) % 2 == 0
    paint(s, keep & stripes, .15 + L * .55, PINE); paint(s, keep & ~stripes, .3 + L * .55, PINE)
    r = np.random.RandomState(66)
    for _ in range(140):
        x = r.randint(0, W); y = r.randint(int(top[min(W - 1, x)]) + 2, 110)
        if not keep[y, x]: s.px(x, y, CLEAR[0]); s.px(x + 1, y, CLEAR[4])   # stumps
    for x in range(W): s.px(x, int(top[x]), CLEAR[5])
    # mud yard with tyre ruts and sawdust
    ground(s, 108, MUD, base=.36, pool=.55, cy=152)
    # the shed: corrugated roof lit from the right, dark doorway, a yellow skidder parked
    x0, x1, yb = 238, 340, 124
    for y in range(yb - 30, yb):
        for x in range(x0, x1):
            if y < yb - 22:   # roof
                ph = (x - x0) % 4; L = .7 - (y - yb + 30) / 8 * .25 + (ph == 0) * .2 - (ph == 3) * .2
            else:
                ph = (x - x0) % 5; L = .4 + (ph == 0) * .12 - (x - x0) / (x1 - x0) * .1
            s.px(x, y, s.ramp_at(x, y, STEEL, L))
    for y in range(yb - 18, yb):
        for x in range(x0 + 34, x0 + 64): s.px(x, y, STEEL[0] if (y + x) % 7 else STEEL[1])
    for x in range(x0, x1): s.px(x, yb - 30, STEEL[7]); s.px(x, yb - 22, STEEL[1])
    darken(s, (YY >= yb) & (YY < yb + 5) & (XX > x0 - 4) & (XX < x1 + 12), .62)
    sk = (XX > 196) & (XX < 228) & (YY > yb - 14) & (YY < yb - 2)
    paint(s, sk, .4 + (XX - 196) / 32 * .4 - (YY - yb + 14) / 12 * .2, YELLOW)
    for wx in (202, 222):
        for y in range(yb - 6, yb + 1):
            for x in range(wx - 4, wx + 5):
                if math.hypot(x - wx, y - yb + 3) < 4.2: s.px(x, y, STEEL[1] if math.hypot(x - wx, y - yb + 3) > 2 else STEEL[3])
    for off in (-22, -12, 12, 22):
        for y in range(128, H):
            x = int(200 + off * (1 + (y - 128) / 34) + math.sin(y / 9) * 2)
            for d in range(1 + (y - 128) // 30): s.px(x + d, y, MUD[1])
            if y % 3 == 0: s.px(x - 1, y, MUD[5])
    for _ in range(220):
        x, y = r.randint(0, W), r.randint(128, H)
        if r.rand() < .4: s.px(x, y, LOGEND[5])
    # log piles in the foreground corners, end-on
    log_pile(s, 18, 212, 5, 3, 6, 71)
    log_pile(s, 300, 216, 6, 3, 6, 72)
    log_pile(s, 40, 132, 4, 2, 3, 73)
    vignette(s, .35)
    return s, {'hz': HZ}


# Chapter 4 (Dec 2026): the dry bed of the Biobío below the dam, and the canal on top of it
BED=bm.P('#3a2a1c','#52402c','#6e583c','#8a7050','#a68a64','#c0a67c','#d8c49a')
CONC=bm.P('#2c3036','#444a52','#5c636c','#767e88','#929aa4','#b0b6be','#ccd0d6')
WATR=bm.P('#183a68','#20508a','#2c68ac','#4488c8','#6cace0','#a4d0f0','#e0f4fc')
def damwall(s,x0,x1,y0,y1,n,openg=False):
    XX,YY=bm.XX,bm.YY;m=(XX>=x0)&(XX<x1)&(YY>=y0)&(YY<y1);bm.paint(s,m,.78-(YY-y0)/(y1-y0)*.4+bm.fbm(XX/9,YY/3,77)*.16-.08,CONC)
    for y in range(y0+6,y1,9):
        for x in range(x0,x1):s.px(x,y,CONC[2]);s.px(x,y+1,CONC[5])
    for x in range(x0,x1):s.px(x,y0,CONC[6]);s.px(x,y0+1,CONC[6]);s.px(x,y0+3,CONC[1])
    for x in range(x0+2,x1,7):
        for d in range(1,6):s.px(x,y0-d,CONC[1])
    for x in range(x0,x1):s.px(x,y0-5,'#e0b838')
    w=(x1-x0)//n
    for i in range(n):
        a=x0+i*w+w//4;b=a+w//2
        for x in range(a-1,b+1):
            for y in range(y0+9,y1):s.px(x,y,CONC[0] if x in(a-1,b) or y<y0+11 else ('#8c4630' if (y-y0)%6 else '#5e2a1c') if x>a+1 and x<b-2 else '#1c2026')
def lecho():
    s=bm.Pic();HZ=84;XX,YY,W,H=bm.XX,bm.YY,bm.W,bm.H
    bm.sky(s,HZ,bm.SKY,sun=(310,70,46));bm.clouds(s,[(80,22,26,5,51),(250,14,20,4,52)],bm.CLOUD,HZ)
    bm.range_layer(s,36,66,20,104,bm.MNT,ridge_w=4,lo=.25,gain=.9,fade=bm.SKY[7],snow=(58,4))
    damwall(s,96,308,62,112,6)
    for side in (0,1):                                                                    # dry banks closing in on both sides
        m=(YY>=92)&(YY<128)&((XX<96+(YY-92)*.6) if side==0 else (XX>306-(YY-92)*.6));bm.paint(s,m,.3+bm.fbm(XX/8,YY/4,81+side)*.5,bm.GRASS)
    bm.ground(s,110,BED,base=.42,pool=.42)
    r=np.random.RandomState(9)
    pts=[(r.randint(0,W),110+int((r.rand()**1.4)*(H-110))) for _ in range(95)]             # cracked mud: borders between cells
    PX=np.array([p[0] for p in pts]);PY=np.array([p[1] for p in pts]);SC=1+(YY-110)/50.
    D=np.stack([np.hypot((XX-a)/SC,(YY-b)/SC*2.1) for a,b in zip(PX,PY)]);D.sort(axis=0);cr=(D[1]-D[0]<1.15)&(YY>112);s.p[cr]=bm.hx(BED[0]) if isinstance(BED[0],str) else BED[0]
    ed=(D[1]-D[0]>=1.15)&(D[1]-D[0]<2.1)&(YY>112);s.p[ed]=(s.p[ed]*.6+np.array([216,196,154])*.4).astype(np.uint8)
    for cx,cy,rx,ry,sd in [(46,150,22,11,1),(352,146,20,10,2),(24,214,34,17,3),(380,212,30,16,4),(118,130,9,5,5),(286,128,10,5,6)]:bm.boulder(s,cx,cy,rx,ry,sd,CONC)
    for y in range(112,H):                                                               # the last thread of water
        x0=236+int(math.sin(y/11)*9+(y-112)*.35);w=1+(y-112)//16
        for x in range(x0,x0+w):s.px(x,y,WATR[4 if x-x0 else 6])
    bm.vignette(s,.3);return s,{'hz':HZ}
def represa():
    s=bm.Pic();HZ=80;XX,YY,W,H=bm.XX,bm.YY,bm.W,bm.H
    bm.sky(s,HZ,bm.SKY);bm.clouds(s,[(60,20,28,5,61),(200,12,20,4,62),(340,26,24,5,63)],bm.CLOUD,HZ)
    bm.range_layer(s,37,48,22,82,bm.MNT,ridge_w=4,lo=.25,gain=.9,fade=bm.SKY[7],snow=(42,4))
    m=(YY>=74)&(YY<104);bm.paint(s,m,.75-(YY-74)/30*.45+bm.fbm(XX/14,YY/1.6,64)*.22-.1,WATR)                    # the river, held back
    for x in range(0,W):s.px(x,74,WATR[6]);s.px(x,75,WATR[5])
    r=np.random.RandomState(6)
    for _ in range(90):
        x,y=r.randint(0,W),r.randint(78,102)
        for i in range(r.randint(3,9)):s.px(min(W-1,x+i),y,WATR[6])
    m=(YY>=102)&(YY<118);bm.paint(s,m,.75-(YY-102)/16*.35+bm.fbm(XX/7,YY/3,65)*.14,CONC)
    for x in range(W):s.px(x,102,CONC[6]);s.px(x,117,CONC[0]);s.px(x,103,CONC[6])
    for x in range(8,W,34):
        for y in range(84,103):s.px(x,y,CONC[1]);s.px(x+1,y,'#e0b838')
    for x in range(W):
        for y in (85,93):s.px(x,y,'#e0b838');s.px(x,y+1,'#8a6a18')
    bm.ground(s,118,CONC,base=.42,pool=.4)
    for y in range(120,H):
        for x in range(0,W):
            k=(x-200)*(40./(y-78))
            if abs(k%30)<30./(y-78)*1.1:s.px(x,y,CONC[1])
    y=122.;st=4.
    while y<H:
        for x in range(W):s.px(x,int(y),CONC[1]);s.px(x,min(H-1,int(y)+1),CONC[5])
        y+=st;st*=1.35
    def wheel(cx,cy,R):
        d=np.hypot(XX-cx,YY-cy);a=np.arctan2(YY-cy,XX-cx);ring=(abs(d-R)<4.2);sp=(d<R)&(abs(np.sin(a*3))*d<2.2);o=(abs(d-R)<5.6)|((d<R)&(abs(np.sin(a*3))*d<3.4))
        st=(abs(XX-cx)<5)&(YY>cy)&(YY<cy+R+14);bm.paint(s,st,.3+(XX-cx)/14.,CONC);s.p[o]=(20,18,24);mm=ring|sp;s.p[mm]=(196,54,40);hi=mm&(a<-1.2)&(a>-2.9);s.p[hi]=(240,124,98);s.p[d<4]=(232,184,56)
    wheel(34,112,20);wheel(368,112,20)
    for y0,w in ((150,7),(196,12)):                                                        # pipes along the floor
        for x in list(range(0,46+w*2))+list(range(W-46-w*2,W)):
            for d in range(-w,w+1):s.px(x,min(H-1,y0+d),CONC[max(0,min(6,int(5-(d+w)/(2.*w)*5)))] if abs(d)<w else CONC[0])
    bm.vignette(s,.32);return s,{'hz':HZ}

def humedal():                                                                             # Chapter 5: the wetland at Ainil, black water, the pulp mill across it
    s=bm.Pic();HZ=88;XX,YY,W,H=bm.XX,bm.YY,bm.W,bm.H
    GSKY=bm.P('#5a6468','#6a7476','#7a8484','#8a9490','#9aa29a','#aab0a4','#bcbeae','#ccccba');bm.sky(s,HZ,GSKY);bm.clouds(s,[(60,18,40,8,71),(170,30,34,7,72),(300,14,44,9,73),(370,36,26,6,74)],bm.P('#7a827e','#8c9490','#a2a8a0','#b8bcb0','#cccec0','#dcdccc'),HZ)
    m=(YY>=78+4*np.sin(XX/23))&(YY<100);bm.paint(s,m,.25+bm.fbm(XX/7,YY/4,75)*.5,bm.P('#1c2e26','#26402e','#34543a','#466a48','#5c8058'))
    for x0,w,y0 in ((210,13,30),(238,10,44),(262,15,22)):                                    # chimneys and steam
        mm=(XX>=x0)&(XX<x0+w)&(YY>=y0)&(YY<96);bm.paint(s,mm,.95-(XX-x0)/w*.7,CONC)
        for y in range(y0+4,y0+18):
            if (y-y0)%8<4:
                for x in range(x0,x0+w):s.px(x,y,'#a83c30' if x<x0+w*.6 else '#7a2a22')
        for i in range(9):
            cx=x0+w/2+i*9;cy=y0-3-i*2.2;r=5+i*1.8;d=np.hypot(XX-cx,(YY-cy)*1.5);mm=(d<r)&(YY<90);bm.paint(s,mm,.75-d/r*.4+bm.fbm(XX/4,YY/3,80+i)*.2-(YY-cy)/r*.2,bm.P('#8c8a7c','#a09e8e','#b6b4a2','#cccab8','#dedcca'))
    mm=(XX>=186)&(XX<300)&(YY>=70)&(YY<98);bm.paint(s,mm,.7-(YY-70)/28*.4-(XX%6<1)*.2,CONC)
    for x in range(192,296,13):
        for y in range(78,85):
            for q in range(6):s.px(x+q,y,'#f0c860' if y<84 else '#a88430')
    BLK=bm.P('#120f0c','#1c1712','#28211a','#362d22','#463a2c','#5a4c38','#726248');m=(YY>=98);bm.paint(s,m,.5-(YY-98)/126*.25+bm.fbm(XX/26,YY/2.6,76)*.5-.22,BLK)
    r=np.random.RandomState(8)
    for x in range(W):s.px(x,98,'#8a7c5c');s.px(x,99,'#5a4c38')
    for i in range(3):                                                                       # the mill's reflection
        for y in range(102,122):
            x=int((216,242,269)[i]+math.sin(y/3.)*2)
            if y%3:
                for q in range(8):s.px(x+q,y,'#4a4438')
    for _ in range(46):                                                                      # yellow foam
        cx,cy=r.randint(0,W),r.randint(102,126);w=3+(cy-100)//6
        for q in range(-w,w):s.px(min(W-1,max(0,cx+q)),cy,'#cfc49a');(abs(q)<w*.6 and s.px(min(W-1,max(0,cx+q)),cy-1,'#e8e0bc'))
    m=(YY>126+5*np.sin(XX/31)+2*np.sin(XX/11));bm.paint(s,m,.25+bm.fbm(XX/7,YY/4,77)*.45,bm.GRASS)               # the bank they stand on
    for x in range(W):
        y=int(126+5*math.sin(x/31)+2*math.sin(x/11));s.px(x,y,bm.GRASS[6]);s.px(x,y-1,'#1c1712')
    for x0,x1 in ((0,96),(312,W)):                                                             # reeds at both sides
        for _ in range(120):
            x=r.randint(x0,x1);b=r.randint(118,152);h=r.randint(26,58);l=r.rand()*10-5
            for d in range(h):
                k=d/h;xx=int(x+l*k*k);
                if 0<=xx<W:s.px(xx,b-d,('#3a4a24','#5a6c34','#7c8a44')[r.randint(3)] if d<h-6 else '#7a5230')
    for cx,cy,col in ((130,112,'#e04838'),(176,118,'#a8e0e8'),(286,115,'#f0c840'),(236,107,'#f4f4f0')):                 # bottles adrift
        for y in range(-3,3):
            for x in range(-8,8):s.px(cx+x,cy+y,'#14161c' if y in(-3,2) or x in(-8,7) else ('#ffffff' if y==-2 else col))
    bm.vignette(s,.35);return s,{'hz':HZ}

def laboratorio(vats=True):                                                                         # Chapter 6: the laboratory cut into the rock, vats of gold and mercury
    s=bm.Pic();HZ=112;XX,YY,W,H=bm.XX,bm.YY,bm.W,bm.H
    ROCK=bm.P('#1a1410','#2a2018','#3c2e22','#50402e','#66523c','#7e684c','#98805e');bm.paint(s,YY<118,.42+bm.fbm(XX/22,YY/13,91)*.75-.32-abs(YY-60)/60*.12,ROCK)
    r=np.random.RandomState(12)
    for _ in range(16):                                                                       # veins of gold
        x,y=r.randint(0,W),r.randint(6,100);d=r.rand()*2-1
        for i in range(r.randint(10,30)):
            x+=1;y+=d+(r.rand()-.5)*2
            if 0<=x<W and 0<=int(y)<116:s.px(x,int(y),'#f0c030');s.px(x,int(y)+1,'#9a6a10')
    for x0 in (0,130,262,388):                                                                # timber props
        for x in range(x0,min(W,x0+10)):
            for y in range(0,118):s.px(x,y,WOODY[min(4,int((x-x0)/2.2))])
    for y in range(10,20):
        for x in range(W):s.px(x,y,WOODY[min(4,(y-10)//2)])
    bm.ground(s,116,CONC,base=.36,pool=.45)
    y=120.;st=4.
    while y<H:
        for x in range(W):s.px(x,int(y),CONC[1])
        y+=st;st*=1.35
    for y in range(118,H):
        for x in range(W):
            k=(x-200)*(40./(y-78))
            if abs(k%30)<30./(y-78)*1.1:s.px(x,y,CONC[1])
    def vat(x0,w,y0,y1,ramp,lv):
        m=(XX>=x0-2)&(XX<x0+w+2)&(YY>=y0-2)&(YY<y1+2);s.p[m]=(20,22,28);m=(XX>=x0)&(XX<x0+w)&(YY>=y0)&(YY<y1);t=(XX-x0)/w
        bm.paint(s,m,.85-t*.5,bm.P('#5a7078','#7a929a','#9ab4bc','#bcd4da','#dceef2'));m2=m&(YY>=lv);bm.paint(s,m2,.85-t*.65+bm.fbm(XX/6,YY/6,92)*.16-.08,ramp)
        for x in range(x0,x0+w):s.px(x,lv,ramp[-1]);s.px(x,lv+1,ramp[-1])
        for i in range(14):
            a,b=r.randint(x0+3,x0+w-3),r.randint(lv+4,y1-3);s.px(a,b,ramp[-1]);s.px(a+1,b,ramp[-1])
        for y in range(y0,y1):s.px(x0+3,y,'#f4fcff');s.px(x0+4,y,'#f4fcff')
        for yy in (y0-6,y1-2):
            for y in range(yy,yy+7):
                for x in range(x0-4,x0+w+4):s.px(x,y,'#141418' if y in(yy,yy+6) or x in(x0-4,x0+w+3) else ('#f8dc70' if y==yy+1 else '#c89018' if y<yy+4 else '#8a5e10'))
    GOLD=bm.P('#8a5a08','#b87e10','#dca420','#f4c838','#ffe880');MERC=bm.P('#4a5462','#707c8c','#98a4b4','#c0ccd8','#f0f6fa');TOX=bm.P('#3a6a1c','#589430','#7cbc48','#a4dc68','#d8f8a0')
    if vats:vat(24,44,34,122,MERC,56);vat(84,34,48,120,TOX,70);vat(290,36,46,120,TOX,62);vat(340,42,32,122,GOLD,50)
    for (x0,x1,y) in ((68,84,62),(118,290,30),(326,340,58)) if vats else ((0,W,30),):                                    # pipes between them
        for x in range(x0,x1):
            for d in range(-4,5):s.px(x,y+d,'#141418' if abs(d)==4 else ('#f0b888' if d==-3 else '#c8804a' if d<1 else '#8a5028'))
    for x0 in (150,196,240):                                                                    # hanging lamps
        for y in range(20,40):s.px(x0,y,'#141418')
        d=np.hypot(XX-x0,(YY-46)*.8);lvl=np.floor(np.clip(1-d/54,0,1)*4+bm.BAYF);m=(lvl>0);k=(lvl[m]*.075)[:,None];s.p[m]=(s.p[m]*(1-k)+bm.hx('#ffe49a')*k).astype(np.uint8)
        for y in range(38,45):
            for x in range(x0-(y-36),x0+(y-35)):s.px(x,y,'#2e3a34' if y<44 else '#fff4c0')
    bm.vignette(s,.35);return s,{'hz':HZ}
WOODY=bm.P('#6e4c2c','#8a6238','#7a5430','#4e3420','#2c1c10')

def relave():                                                                             # Chapter 7: the green water, from the dam's backdrop
    r=represa();s=r[0];p=s.p.astype(int);R1,G1,B1=p[...,0],p[...,1],p[...,2]
    m=(B1>G1+8)&(B1>R1+30);m[:72]=False;m[118:]=False;l=(R1*.3+G1*.59+B1*.11)/255
    cols=np.array([[14,46,36],[34,102,74],[62,150,100],[108,190,128],[214,250,214]]);t=np.clip(l*1.25,0,.999)*4;i=t.astype(int);f=(t-i)[...,None];g=cols[i]*(1-f)+cols[np.minimum(i+1,4)]*f
    s.p[m]=g[m].astype(np.uint8);return r

def jardin():                                                                             # Chapter 8: Varela's garden, a valley under a dome of lamps and glass
    s=bm.field()[0];p=s.p.astype(float);yy,xx=np.mgrid[0:H,0:W];hz=84
    l=(p@[.3,.59,.11])/255;R1,G1,B1=p[...,0],p[...,1],p[...,2]
    dome=bm.P('#2c4a52','#3e646c','#588690','#7caab0','#a8d0d2','#d4eeec');t=np.clip(1-np.hypot((xx-200)/215.,(yy-30)/92.),0,1);sky=(yy<66)&(B1>=G1-6)&(l>.3)|(yy<26)
    lv=np.clip((t*6+bay(xx,yy) if callable(bay) else t*6),0,5).astype(int)
    cols=np.array([bm.hx(c) if isinstance(c,str) else c for c in dome]);p[sky]=cols[lv][sky]
    for k in range(-7,8):                                                                  # the ribs of the dome, and its rings
        for y in range(0,70):
            x=int(200+k*30*(.35+.65*math.sin(min(1.,(y+14)/84.)*math.pi/2)))
            for d in (0,1):
                if 0<=x+d<W and sky[y,x+d]:p[y,x+d]=(222,240,238) if d==0 else (52,84,92)
    for ry in (14,32,52):
        for x in range(W):
            y=int(ry+((x-200)/200.)**2*18)
            if y<70 and sky[y,x]:p[y,x]=(222,240,238);p[min(H-1,y+1),x]=(52,84,92)
    for x0 in (80,140,200,260,320):                                                        # rows of lamps
        y0=int(20+((x0-200)/200.)**2*18);d=np.hypot(xx-x0,(yy-y0)*1.3);m=d<13;p[m]=p[m]*.35+np.array([255,250,214])*.65;p[d<6]=(255,255,244)
    g=(yy>=100)&(G1>R1-4)&(G1>B1)                                                          # the lawn: mown in stripes, one even green
    st=((xx-200)*(60./np.maximum(1,yy-78))//24).astype(int)%2;gr=np.array([[58,120,62],[82,150,76]])[st];p[g]=(gr*(.6+l[...,None]*.95))[g]
    s.p[...]=np.clip(p,0,255).astype(np.uint8);return s,{'hz':hz}

def corazon():                                                                            # Chapter 9: the hall of the Heart, from the laboratory: teal light, and the great sphere behind
    s=laboratorio(False)[0];p=s.p.astype(float);yy,xx=np.mgrid[0:H,0:W];l=(p@[.3,.59,.11])/255
    cold=np.stack([l*150+8,l*205+14,l*205+22],-1);p=p*.35+cold*.65
    cx,cy=200,58;d=np.hypot(xx-cx,(yy-cy)*1.02);g=np.clip(1-d/150.,0,1)[...,None]*(yy<112)[...,None];p=p*(1-g*.35)+np.array([170,226,130])*g*.42
    R0=46;m=(d<R0)&(yy<104);t=np.clip(1-np.hypot(xx-cx+16,yy-cy+18)/62.,0,1);cols=np.array([[24,70,34],[52,112,44],[104,164,58],[176,214,96],[240,248,176]],float);q=np.clip(t*4.6+((xx+yy)%2)*.35,0,4).astype(int);p[m]=cols[q][m]
    ring=(abs(d-R0)<2.2)&(yy<104);p[ring]=(12,20,24)
    for a in (-34,-16,0,16,34):
        e=np.abs(np.abs(xx-cx-0)-abs(a)*np.sqrt(np.clip(1-((yy-cy)/R0)**2,0,1)));k=m&(e<1.1);p[k]=(196,216,216)
    for y0 in (-24,0,24):k=m&(np.abs(yy-cy-y0-5*(1-((xx-cx)/R0)**2))<1.0);p[k]=(196,216,216)
    for i,(x0,col) in enumerate(((66,(150,90,76)),(112,(84,130,80)),(288,(70,140,196)),(334,(96,160,136)))):       # the great cables, coming down from all of Wallmapu
        for y in range(0,100):
            x=int(x0+(cx-x0)*.42*(y/100.)**2)
            for k in range(-5,6):
                if 0<=x+k<W:
                    v=1.25-abs(k+2)*.16;p[y,x+k]=(14,18,22) if abs(k)==5 else np.array(col)*v
    s.p[...]=np.clip(p,0,255).astype(np.uint8);return s,{'hz':112}

def _tone(s,k,cols):                                                                      # a finished backdrop in another place's colours
    p=s.p.astype(float);l=np.clip((p@[.3,.59,.11])/255*1.15,0,.999);c=np.array([bm.hx(x) if isinstance(x,str) else x for x in cols],float);t=l*(len(c)-1);i=t.astype(int);f=(t-i)[...,None];return p*(1-k)+(c[i]*(1-f)+c[np.minimum(i+1,len(c)-1)]*f)*k
JUNK=[((58,120,200),(122,180,240)),((200,69,47),(244,138,108)),((216,168,40),(252,224,128)),((220,226,222),(255,255,255)),((63,138,76),(138,216,144)),((128,122,112),(184,178,164))]
def _box(p,x,y,w,h,a,b,o=(18,18,24)):
    x,y,w,h=int(x),int(y),int(w),int(h);p[max(0,y-1):y+h+1,max(0,x-1):x+w+1]=o;p[max(0,y):y+h,max(0,x):x+w]=a;p[max(0,y):y+max(1,h//3),max(0,x):x+w]=b
def isla():                                                                               # hidden place: the island of plastic, open sea behind
    s,o=coast();p=s.p.astype(int);r=np.random.RandomState(31);hz=o['hz'] if 'hz' in o else 100
    for x in range(-6,W,7):                                                                # heaps on the horizon side
        top=hz+14-int(16*abs(math.sin(x/46.))+6*abs(math.sin(x/17.)))
        for y in range(top,hz+22,5):
            a,b=JUNK[r.randint(0,6)];_box(p,x+r.randint(-3,4),y+r.randint(-2,3),r.randint(5,11),r.randint(4,7),a,b)
    for _ in range(520):
        y=r.randint(hz+18,H-4);q=(y-hz)/(H-hz);a,b=JUNK[r.randint(0,6)];_box(p,r.randint(0,W-8),y,2+q*6*r.rand()+1,1+q*3,a,b,(70,62,52))
    s.p[...]=np.clip(p,0,255).astype(np.uint8);return s,o
def kuyul():                                                                              # hidden place: the coal mine under the sea
    s,o=laboratorio();p=_tone(s,.9,['#050508','#14131a','#26242e','#46424e','#8a8490','#e0d8c8']);r=np.random.RandomState(33);yy,xx=np.mgrid[0:H,0:W]
    for _ in range(90):x,y=r.randint(0,W-9),r.randint(20,112);p[y:y+3,x:x+r.randint(3,8)]=(10,10,16);p[y,x:x+3]=(110,108,130)
    for x0 in (150,196,240):d=np.hypot(xx-x0,(yy-46)*.8);k=np.clip(1-d/84,0,1)[...,None]**1.5;p=p*(1-k*.45)+np.array([255,170,70])*k*.45
    for x in range(W):                                                                      # rails
        for yb in (132,150):p[yb:yb+2,x]=(150,146,156);p[yb+2,x]=(20,20,26)
        if x%16<4:p[130:156,x]=p[130:156,x]*.4+np.array([70,46,28])*.6
    s.p[...]=np.clip(p,0,255).astype(np.uint8);return s,o
def sal():                                                                                # hidden place: under the salt flat
    s,o=laboratorio();p=_tone(s,.94,['#0c2a3c','#1e5a74','#4a9ab0','#94d0dc','#d4f0f2','#ffffff']);r=np.random.RandomState(35)
    for _ in range(26):                                                                     # columns and teeth of salt
        x=r.randint(0,W);n=r.randint(12,46);up=r.rand()<.55;w=r.randint(4,10)
        for i in range(n):
            ww=max(1,int(w*(1-i/n)));y=(4+i) if up else (116-i)
            for d in range(-ww,ww+1):
                if 0<=x+d<W:p[y,x+d]=(20,60,80) if abs(d)==ww else ((255,255,255) if d<-ww*.2 else (190,226,234) if d<ww*.4 else (120,180,198))
    s.p[...]=np.clip(p,0,255).astype(np.uint8);return s,o
def archivo():                                                                            # hidden place: the cellar of the land registry
    s,o=laboratorio();p=_tone(s,.85,['#120c08','#2c2016','#54402a','#8a6c48','#c4a478','#f4e8c8']);r=np.random.RandomState(37)
    for x0 in range(-10,W,62):
        p[14:120,max(0,x0):x0+58]=(24,16,10);p[16:118,max(0,x0+2):x0+56]=(74,54,34)
        for y in range(20,112,19):
            p[y+15:y+18,max(0,x0+2):x0+56]=(132,98,60);x=x0+4
            while x<x0+52:
                w=r.randint(3,8);h=r.randint(9,15);c=[(240,230,204),(214,200,166),(150,60,44),(70,100,86),(200,170,110)][r.randint(0,5)]
                if 0<=x<W:p[y+15-h:y+15,x:x+w]=(30,22,14);p[y+15-h:y+15,x:x+w-1]=c;p[y+15-h:y+15,x]=np.minimum(255,np.array(c)+24)
                x+=w
    for _ in range(46):x,y=r.randint(4,W-14),r.randint(124,H-8);p[y+1:y+6,x+1:x+11]=p[y+1:y+6,x+1:x+11]*.5;p[y:y+5,x:x+10]=(240,232,208);p[y+2,x+1:x+8]=(150,136,110)
    s.p[...]=np.clip(p,0,255).astype(np.uint8);return s,o
def nube():                                                                               # hidden place: the archive, machines in rows and a lilac light
    s,o=laboratorio();p=_tone(s,.95,['#0a0c20','#1a2044','#343e74','#5a68a8','#98a8dc','#e8f0ff']);r=np.random.RandomState(39);yy,xx=np.mgrid[0:H,0:W]
    for x0 in range(4,W,44):
        if 150<x0<236:continue
        p[24:122,x0:x0+36]=(10,12,24);p[26:120,x0+2:x0+34]=(46,56,88);p[26:29,x0+2:x0+34]=(120,136,184)
        for y in range(34,116,8):
            p[y:y+5,x0+5:x0+31]=(18,22,42)
            for i in range(5):p[y+1:y+3,x0+8+i*4:x0+10+i*4]=[(96,224,128),(90,220,255),(224,80,60),(60,72,110)][r.randint(0,4)]
    d=np.hypot((xx-193)/70.,(yy-60)/58.);k=np.clip(1-d,0,1)[...,None];p=p*(1-k*.5)+np.array([176,190,255])*k*.5
    s.p[...]=np.clip(p,0,255).astype(np.uint8);return s,o

ALL = [('coast', coast), ('field', bm.field), ('forest', bm.forest), ('pinal', pinal), ('burnt', burnt), ('salmon', salmon), ('yard', yard), ('lecho', lecho), ('represa', represa), ('humedal', humedal), ('laboratorio', lambda: laboratorio(False)), ('relave', relave), ('jardin', jardin), ('corazon', corazon), ('isla', isla), ('kuyul', kuyul), ('sal', sal), ('archivo', archivo), ('nube', nube)]

if __name__ == '__main__':
    here = os.path.dirname(os.path.abspath(__file__))
    only = sys.argv[1:]
    out = {}
    if only:out=json.loads(open(os.path.join(here,'..','src','paintbg.js')).read().split('const PAINTBG=',1)[1].rsplit(';',1)[0])   # with names: repaint only those
    for name, fn in ALL:
        if only and name not in only:continue
        s, geo = fn(); out[name] = {'src': encode(s), 'geo': geo}
        Image.fromarray(s.p).save('/home/claude/tests/bg_%s.png' % name)
    open(os.path.join(here, '..', 'src', 'paintbg.js'), 'w').write('/* generated by tools/bg_pm.py: hand-built battle backdrops */\nconst PAINTBG=' + json.dumps(out) + ';\n')
    print({k: len(v['src']) for k, v in out.items()})
