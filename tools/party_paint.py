"""Battle sprites of the six party members, hand-built with Kewün's hero method (tools/yewen_paint.py,
Kewün's tools/hero_paint.py): every body part is a mask with its own colour ramp, shaded from a height
field lit from the upper left, banded with an ordered dither, selectively outlined, with a cool rim of
sky light down the back. Side view facing left (toward the enemies), four frames: idle, step, lunge,
step back. Designed on Kewün's 48x74 grid and painted at 0.75 of it (36x56) so a party of six fits.

  Kallfüray  Lafkenche werken      blue küpam, red trariwe, silver trapelakucha, long black hair, green eyes
  Nawel      Wenteche weychafe     green makuñ with a cream-and-red stepped band, red trarilonko
  Rayen      Pewenche lawentuchefe brown küpam, green trariwe, chestnut hair, a bundle of lawen in her hand
  Llankapan  Nagche kimeltuchefe   khaki makuñ with a green band, glasses, blue eyes
  Ñanku      Williche ngütramkafe  indigo makuñ with a gold band, gold trarilonko, a short beard
  Wenuray    Puelche ngürekafe     ochre küpam, black trariwe with white steps, a striped lama, auburn hair

Output: tools/party.json (palette + frames per member, keyed by look)."""
import json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import yewen_paint as yp
from yewen_paint import taper

K = 0.75
DW, DH = 48, 74
W, H = int(round(DW * K)), int(round(DH * K))


def hx(c): return tuple(int(c[i:i + 2], 16) for i in (1, 3, 5))


def mkramp(base, n=7, dark=.24, light=(255, 244, 226), top=.5, cool=True):
    b = np.array(hx(base) if isinstance(base, str) else base, float); out = []
    for i in range(n):
        t = i / (n - 1)
        if t <= .62:
            k = dark + (1 - dark) * (t / .62); c = b * k
            if cool: c = c + np.array([-6, -2, 10]) * (1 - t / .62)     # cool shadows
        else:
            u = (t - .62) / .38 * top; c = b + (np.array(light) - b) * u
        out.append(tuple(int(v) for v in np.clip(c, 0, 255)))
    return out


class _D:
    """an ImageDraw proxy that scales design coordinates onto the smaller canvas"""
    def __init__(s, d): s.d = d
    def _p(s, pts): return [(x * K, y * K) for (x, y) in pts]
    def _b(s, b): return [b[0] * K, b[1] * K, b[2] * K, b[3] * K]
    def polygon(s, pts, fill=1): s.d.polygon(s._p(pts), fill=fill)
    def ellipse(s, b, fill=1): s.d.ellipse(s._b(b), fill=fill)
    def rectangle(s, b, fill=1): s.d.rectangle(s._b(b), fill=fill)
    def rounded_rectangle(s, b, r, fill=1): s.d.rounded_rectangle(s._b(b), r * K, fill=fill)


class Canvas(yp.Canvas):
    def mask(s, fn):
        im = Image.new('L', (W, H), 0); fn(_D(ImageDraw.Draw(im))); return np.array(im) > 0
    def px(s, x, y, c):
        X, Y = int(round(x * K)), int(round(y * K))
        if 0 <= X < W and 0 <= Y < H:
            s.rgb[Y, X] = c if isinstance(c, tuple) else hx(c); s.a[Y, X] = True
    def rect(s, x, y, w, h, c):
        for Y in range(int(round(y * K)), max(int(round(y * K)) + 1, int(round((y + h) * K)))):
            for X in range(int(round(x * K)), max(int(round(x * K)) + 1, int(round((x + w) * K)))):
                if 0 <= X < W and 0 <= Y < H: s.rgb[Y, X] = c if isinstance(c, tuple) else hx(c); s.a[Y, X] = True
    def partd(s, x, y):
        X, Y = int(round(x * K)), int(round(y * K))
        return s.part[Y, X] if 0 <= X < W and 0 <= Y < H else ''


R = {}


def blob(c, ramp, fn, bulge=1.0, lift=0.0, name=''):
    m = c.mask(fn); c.shade(m, ramp, bulge=bulge, lift=lift, name=name); return m


def pose(fr):
    return [(0, 0, 0, 0), (-3, 2, 1, 0.25), (-6, 4, 3, 1.0), (2, -2, 0, -0.1)][fr]


def legs(c, fr, dress):
    ff, bf, lean, _ = pose(fr)
    if not dress:
        taper(c, [(27, 50), (28 + bf * .5, 60), (29 + bf, 68)], 7, 6, R['pants'], lift=-0.15, name='legB', bulge=1.0)
        taper(c, [(22, 50), (21 + ff * .5, 60), (20 + ff, 68)], 7, 6, R['pants'], lift=0.10, name='legF', bulge=1.0)
    for (x, lift, nm) in [(29 + bf, -0.1, 'bootB'), (20 + ff, 0.12, 'bootF')]:
        blob(c, R['boot'], lambda d, x=x: d.polygon([(x - 2, 66), (x + 4, 66), (x + 4, 72), (x - 6, 72), (x - 6, 70)], fill=1), bulge=0.9, lift=lift, name=nm)
        c.rect(x - 6, 72, 11, 1, R['boot'][0])


def head(c, fr, spec):
    _, _, lean, _ = pose(fr); lx = -lean
    if spec.get('long'):
        blob(c, R['hair'], lambda d: d.polygon([(24 + lx, 8), (33 + lx, 9), (35 + lx, 18), (36, 32), (37, 48), (31, 50), (29, 34), (26 + lx, 22)], fill=1), bulge=0.9, lift=0.1, name='hairB')
    blob(c, R['skin'], lambda d: d.rounded_rectangle([20 + lx, 18, 27 + lx, 27], 2, fill=1), bulge=0.9, lift=-0.1, name='neck')
    face = [(18 + lx, 8), (26 + lx, 6), (31 + lx, 10), (31 + lx, 18), (27 + lx, 23), (21 + lx, 24), (18 + lx, 21), (17 + lx, 19), (16 + lx, 17), (17 + lx, 15), (16 + lx, 13), (18 + lx, 11)]
    blob(c, R['skin'], lambda d: d.polygon(face, fill=1), bulge=1.1, lift=0.12, name='face')
    c.px(15 + lx, 14, R['skin'][4])                                               # nose tip
    c.px(17 + lx, 18, R['skin'][1]); c.px(18 + lx, 18, R['skin'][2])              # lips
    if spec.get('beard'):
        for (x, y) in [(18, 20), (19, 21), (20, 22), (21, 22), (22, 23), (23, 22), (19, 19)]: c.px(x + lx, y, R['hair'][2])
    # eye: white, the iris in the member's own colour, a dark pupil
    c.rect(19 + lx, 12, 3, 2, (250, 246, 236)); c.px(19 + lx, 12, hx(spec['iris'])); c.px(19 + lx, 13, (20, 14, 18))
    c.rect(19 + lx, 11, 4, 1, R['hair'][2])                                       # brow
    if spec.get('glasses'):
        for (x, y) in [(18, 11), (22, 11), (18, 14), (22, 14), (23, 12), (24, 12), (25, 12)]: c.px(x + lx, y, (30, 26, 30))
    c.px(25 + lx, 14, R['skin'][2]); c.px(26 + lx, 15, R['skin'][1])              # ear
    blob(c, R['hair'], lambda d: d.polygon([(17 + lx, 9), (20 + lx, 4), (27 + lx, 3), (33 + lx, 7), (33 + lx, 16), (29 + lx, 19), (28 + lx, 12), (23 + lx, 9)], fill=1), bulge=1.0, lift=0.18, name='hair')
    for x in range(22, 31, 3): c.px(x + lx, 5, R['hair'][5])                      # sheen
    if spec.get('shades'):
        c.rect(18 + lx, 11, 6, 3, (16, 14, 20)); c.px(19 + lx, 11, (120, 130, 150)); c.rect(24 + lx, 12, 3, 1, (16, 14, 20))
        c.px(17 + lx, 19, R['skin'][1]); c.px(18 + lx, 19, R['skin'][1])         # a hard set mouth
    if spec.get('cap'):   # a uniform cap: crown over the hair, a stiff visor forward
        cr = mkramp(spec['cap'], 6, dark=.3, top=.35)
        blob(c, cr, lambda d: d.polygon([(17 + lx, 9), (19 + lx, 3), (27 + lx, 1), (34 + lx, 5), (34 + lx, 10), (17 + lx, 10)], fill=1), bulge=1.0, lift=.15, name='cap')
        for x in range(12, 19): c.px(x + lx, 9 + (x < 14), cr[1]); c.px(x + lx, 10 + (x < 14), cr[0])
        if spec.get('badge'): c.px(22 + lx, 5, hx(spec['badge'])); c.px(23 + lx, 5, hx(spec['badge']))
    if spec.get('helmet'):   # a hard hat: a dome with a ridge and a brim all round
        hr = mkramp(spec['helmet'], 6, dark=.35, top=.5)
        blob(c, hr, lambda d: d.ellipse([16 + lx, 0, 35 + lx, 16], fill=1), bulge=1.2, lift=.2, name='helmet')
        for x in range(13, 37): c.px(x + lx, 9, hr[2]); c.px(x + lx, 10, hr[0])
        for y in range(1, 9): c.px(26 + lx, y, hr[5] if y < 4 else hr[3])
    if spec.get('tl'):
        for x in range(17, 33):
            y = 8 + (1 if x > 26 else 0)
            c.px(x + lx, y, R['tl'][3]); c.px(x + lx, y + 1, R['tl'][2])
            if x % 3 == 0: c.px(x + lx, y, R['tl2'][3])
        c.px(33 + lx, 9, R['tl'][2]); c.px(34 + lx, 11, R['tl'][2]); c.px(34 + lx, 12, R['tl'][1])


def arm(c, fr, sleeve):
    _, _, lean, a = pose(fr); lx = -lean
    sx, sy = 24 + lx, 29; ex, ey = sx - 3 - a * 6, sy + 9 - a * 4; hx_, hy_ = ex - 3 - a * 9, ey + 7 - a * 7
    taper(c, [(sx, sy), (ex, ey)], 6, 5, sleeve, lift=0.15, name='arm', bulge=1.0)
    taper(c, [(ex, ey), (hx_, hy_)], 5, 4, R['skin'], lift=0.2, name='fore', bulge=1.0)
    blob(c, R['skin'], lambda d: d.ellipse([hx_ - 3, hy_ - 2, hx_ + 2, hy_ + 3], fill=1), bulge=1.1, lift=0.28, name='hand')
    return hx_, hy_


def finish(c):
    rim = np.array((190, 210, 255))
    for y in range(H):
        for x in range(1, W - 2):
            if c.a[y, x] and c.a[y, x + 1] and not c.a[y, x + 2] and c.part[y, x] not in ('', 'hand'):
                c.rgb[y, x] = (c.rgb[y, x] * 0.62 + rim * 0.38).astype(np.uint8)
    img = np.zeros((H, W, 4), np.uint8); img[..., :3] = c.rgb; img[..., 3] = c.a * 255
    return img


def paint(spec, fr):
    global R
    yp.W, yp.H = W, H
    R = {'skin': mkramp(spec['skin'], top=.55), 'hair': mkramp(spec['hair'], 6, dark=.3, top=.35),
         'pants': mkramp(spec.get('pants', '#262a40'), 5, dark=.25, top=.3), 'boot': mkramp('#4a3420', 5, dark=.2, top=.3),
         'cloth': mkramp(spec['cloth'], top=.45), 'band': mkramp(spec['band'], 6, dark=.3, top=.5), 'band2': mkramp(spec.get('band2', '#e8e0c8'), 5, dark=.4, top=.4),
         'tl': mkramp(spec.get('tl', '#c82828'), 6, dark=.3, top=.5), 'tl2': mkramp(spec.get('tl2', '#f0c030'), 6, dark=.3, top=.5),
         'silver': [hx(x) for x in ('#3a3c44', '#62646e', '#8e909a', '#b8bac4', '#e0e2ea', '#ffffff')]}
    c = Canvas(); ff, bf, lean, _ = pose(fr); lx = -lean; dress = spec['dress']
    legs(c, fr, dress)
    if dress:   # küpam: wrapped from the shoulders to the ankles, long folds, a woven trariwe at the waist
        blob(c, R['cloth'], lambda d: d.polygon([(19 + lx, 25), (31 + lx, 25), (33, 40), (36 + bf, 66), (17 + ff, 66), (16 + lx, 40)], fill=1), bulge=0.8, lift=0.08, name='body')
        for x0, x1 in [(22, 21 + ff), (28, 30 + bf)]:
            for y in range(44, 66, 1):
                t = (y - 44) / 22; x = int(round(x0 + (x1 - x0) * t))
                if c.partd(x, y) == 'body': c.px(x, y, R['cloth'][1]); c.px(x - 1, y, R['cloth'][4])
        for x in range(16, 34):
            for k, col in enumerate((R['band'][4], R['band'][3], R['band'][2])):
                if c.partd(x, 42 + k) == 'body': c.px(x, 42 + k, col)
            if x % 3 == 0 and c.partd(x, 43) == 'body': c.px(x, 43, R['band2'][3])
    else:       # makuñ: a blocky poncho to the hips, a stepped band across the chest, a trimmed hem
        blob(c, R['cloth'], lambda d: d.polygon([(19 + lx, 25), (31 + lx, 25), (35, 36), (34, 52), (16, 52), (15 + lx, 36)], fill=1), bulge=0.8, lift=0.08, name='body')
        for y in range(30, 52, 4): c.px(30, y, R['cloth'][1]); c.px(29, y + 1, R['cloth'][4])
        if spec.get('jacket'):   # a work jacket or vest: zipper, pocket, straight reflective stripes
            for y in range(27, 52): c.px(19 - (y > 36), y, R['cloth'][1])
            for yb in spec.get('stripes', ()):
                for x in range(15, 35):
                    if c.partd(x, yb) == 'body': c.px(x, yb, R['band'][4]); c.px(x, yb + 1, R['band'][2])
            c.rect(23, 42, 5, 3, R['cloth'][2])
        else:
            for x in range(15, 35):
                yb = 38 + (0 if (x // 3) % 2 else 1)
                for k, col in enumerate((R['band'][3], R['band2'][3], R['band'][2])):
                    if c.partd(x, yb + k) == 'body': c.px(x, yb + k, col)
            for x in range(16, 34): c.px(x, 51, R['band'][2]); c.px(x, 50, R['band2'][2] if x % 2 else R['band'][3])
    if spec.get('lama'):   # a striped woollen shawl over the shoulders and back
        blob(c, mkramp(spec['lama'], 6, dark=.3, top=.4), lambda d: d.polygon([(18 + lx, 25), (32 + lx, 25), (36, 31), (35, 40), (27, 38), (20, 36), (16 + lx, 33), (16 + lx, 28)], fill=1), bulge=0.9, lift=0.1, name='lama')
        for y in range(27, 40, 3):
            for x in range(16, 37):
                if c.partd(x, y) == 'lama': c.px(x, y, R['band'][3] if (y // 3) % 2 else R['band2'][3])
    head(c, fr, spec)
    if spec.get('trapel'):   # trapelakucha: silver chains and a pendant on the chest
        for (x, y) in [(20 + lx, 28), (20 + lx, 30), (20 + lx, 32), (21 + lx, 34)]: c.px(x, y, R['silver'][3])
        blob(c, R['silver'], lambda d: d.polygon([(18 + lx, 35), (23 + lx, 35), (22 + lx, 40), (19 + lx, 40)], fill=1), bulge=1.0, lift=0.2, name='silver')
    hx_, hy_ = arm(c, fr, R['cloth'])
    if spec.get('herbs'):   # a bundle of lawen: green sprigs and a few yellow flowers, tied with red wool
        for k in range(6):
            ang = -math.pi / 2 - .5 + k * .2
            for i in range(7):
                c.px(hx_ - 1 + math.cos(ang) * i, hy_ - 2 + math.sin(ang) * i, hx(['#2a6a2a', '#3a8a3a', '#58a848'][(i + k) % 3]))
            c.px(hx_ - 1 + math.cos(ang) * 7, hy_ - 2 + math.sin(ang) * 7, hx('#f0d040' if k % 2 else '#78c060'))
        c.px(hx_ - 1, hy_ - 1, hx('#c82828'))
    if spec.get('kultrun'):   # a small kultrun held at the hip
        blob(c, mkramp('#8a6236', 6, dark=.3, top=.4), lambda d: d.ellipse([hx_ - 5, hy_ - 2, hx_ + 3, hy_ + 6], fill=1), bulge=1.1, lift=.2, name='kult')
        c.px(hx_ - 1, hy_ - 1, hx('#e8e0c8')); c.px(hx_ - 1, hy_ + 3, hx('#e8e0c8')); c.px(hx_ - 3, hy_ + 1, hx('#e8e0c8')); c.px(hx_ + 1, hy_ + 1, hx('#e8e0c8'))
    c.inner_lines({('cap', 'face'), ('helmet', 'face'), ('helmet', 'hair'), ('body', 'legF'), ('body', 'legB'), ('body', 'hairB'), ('face', 'hair'), ('neck', 'body'), ('arm', 'body'), ('fore', 'arm'), ('hand', 'fore'), ('silver', 'body'), ('lama', 'body'), ('neck', 'lama'), ('arm', 'lama')})
    c.outline(); return finish(c)


PARTY = {
    'kallfuray': dict(dress=True, long=True, skin='#e0a87e', hair='#1c1418', iris='#3a8a4a', cloth='#2a64c8', band='#c82828', band2='#f0ece0', tl='#c82828', trapel=True),
    'nawel':     dict(dress=False, skin='#9a5e34', hair='#1e161e', iris='#2a1810', cloth='#2e4a2a', band='#c82828', band2='#e8d8a0', tl='#c82828', tl2='#e8d8a0'),
    'rayen':     dict(dress=True, long=True, skin='#d08c5a', hair='#6a3a1e', iris='#5a3418', cloth='#7a2834', band='#2f8d4a', band2='#f0e8c8', tl='#2f8d4a', tl2='#f0d040', herbs=True),
    'llankapan': dict(dress=False, skin='#ecc49c', hair='#2a1a14', iris='#3a68b0', cloth='#6a5a3a', band='#2f8d4a', band2='#e8e0c8', tl='#2f8d4a', tl2='#e8e0c8', glasses=True),
    'nanku':     dict(dress=False, skin='#b87444', hair='#18121a', iris='#2a1810', cloth='#3a3a6a', band='#e0b040', band2='#f0ece0', tl='#e0b040', tl2='#c82828', beard=True, kultrun=True),
    'guardia':   dict(dress=False, jacket=True, stripes=(), skin='#d8a078', hair='#2a2020', iris='#2a1810', cloth='#3a4250', band='#9aa2b0', band2='#9aa2b0', pants='#22262e', cap='#1a1e26', badge='#f0c020', shades=True),
    'guardia2':  dict(dress=False, jacket=True, stripes=(40,), skin='#c89068', hair='#141014', iris='#2a1810', cloth='#20242c', band='#e83020', band2='#e83020', pants='#16181e', cap='#0a0c10', badge='#e83020', shades=True, beard=True),
    'operario':  dict(dress=False, jacket=True, stripes=(34, 44), skin='#d8a078', hair='#3a2618', iris='#2a1810', cloth='#f08020', band='#c8ccd0', band2='#c8ccd0', pants='#3a4a6a', helmet='#f0c020'),
    'wenuray':   dict(dress=True, long=True, skin='#e4a474', hair='#5a2a18', iris='#7a6a28', cloth='#c87a20', band='#202020', band2='#f0ece0', tl='#202020', tl2='#f0ece0', lama='#d8c49a'),
}

if __name__ == '__main__':
    here = os.path.dirname(os.path.abspath(__file__)); out = {}
    strips = []
    for name, spec in PARTY.items():
        frames = [paint(spec, f) for f in range(4)]
        p, f = yp.encode(frames); out[name] = {'pal': p, 'f': f}
        strips.append(np.concatenate(frames, axis=1))
    sheet = np.concatenate(strips, axis=0)
    bg = np.zeros_like(sheet); bg[..., :3] = (70, 110, 70); bg[..., 3] = 255
    a = sheet[..., 3:4] / 255.0; comp = (sheet[..., :3] * a + bg[..., :3] * (1 - a)).astype(np.uint8)
    Image.fromarray(comp).resize((comp.shape[1] * 5, comp.shape[0] * 5), Image.NEAREST).save('/home/claude/tests/party_sheet.png')
    json.dump(out, open(os.path.join(here, 'party.json'), 'w'))
    print('ok', W, H)
