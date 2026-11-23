"""Battle and boss music rebuilt on a Mapuche cadence (writes the 15 battle songs in src/audio.js).

The kultrun leads: compound time, each bar two groups of three (12 steps), the trote of the purrun,
a long stroke and a short one (TUM . . . tum .), with the kaskawilla shaken on every step. Each track
opens with the kultrun alone, the trutruka calls on the harmonics of the root, and then the rest come
in; the loop returns to the end of that opening, so the drum-and-horn call is heard once.
Melodies are pentatonic and move by short motifs that rise in the call and fall to the root in the
answer, with the cadence held long; the pifilka shrills in pairs on the strong strokes.
Boss tracks keep the distorted guitars, now galloping in six (power chords on the kultrun strokes,
palm-muted chugs between) with the kick doubling the kultrun."""
import random, re, os

NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
def nm(semi, octv): return NOTES[semi % 12] + str(octv + semi // 12)
PENTA = [0, 3, 5, 7, 10]
BAR = 12

def J(cells): return ' '.join(cells)

def song(name, bpm, root, seed, boss=False, final=False):
    r = random.Random(seed)
    intro, A, B, C = 2, 4, 4, (4 if boss else 0)
    nb = intro + A + B + C
    # chord roots per bar (scale degrees in semitones): the music circles the root, as the ül does
    prog = [0, 0] + [0, 0, 10, 7] + [5, 3, 10, 0] + ([0, 1, 0, 7] if boss else [])
    if final: prog = [0, 0] + [0, 1, 0, 6] + [0, 3, 1, 0] + [0, 1, 6, 0]
    kul, kask, tru, pif, lead, bass, gtr, gtr5, kick = ([] for _ in range(9))
    for b in range(nb):
        d = prog[b]; sec = 'I' if b < intro else 'A' if b < intro + A else 'B' if b < intro + A + B else 'C'
        # kultrun: steady two-stroke pulse in the opening, the long-short trote after, a run of strokes to close a phrase
        if sec == 'I': k = ['K', '.', '.', 'u', '.', '.', 'K', '.', '.', 'u', '.', '.']
        else: k = ['K', '.', '.', '.', 'u', '.', 'K', '.', '.', '.', 'u', '.']
        if sec != 'I' and b % 4 == 3: k = ['K', '.', 'u', 'K', '.', 'u', 'K', 'u', 'K', 'u', 'K', 'u']
        if sec == 'C': k = ['K', '.', 'u', 'K', '.', 'u', 'K', '.', 'u', 'K', 'u', 'u']
        kul += k + ['|']
        kask += ['X' if k[i] == 'K' else 'x' for i in range(BAR)] + ['|']
        # trutruka: long calls on the harmonics of the root (fundamental, fifth, octave), in the opening and at each section head
        if b in (0, 1) or (b - intro) % 4 == 0 and b >= intro:
            hs = [nm(root, 3), nm(root + 7, 3), nm(root + 12, 3), nm(root + 7, 3)] if b != 1 else [nm(root + 7, 3), nm(root + 12, 3), nm(root + 16, 3), nm(root + 12, 3)]
            if b >= intro: hs = [nm(root + 12, 3), nm(root + 7, 3)]
            cells = []
            for h in hs:
                n = BAR // len(hs); cells += [h] + ['-'] * (n - 1)
            tru += cells + ['|']
        else: tru += ['.'] + ['-'] * (BAR - 1) + ['|']
        # pifilka: shrill pairs on the strong strokes, from the second section on
        p = ['.'] * BAR
        if sec in ('B', 'C') or (sec == 'A' and b % 2 == 1):
            hi, lo = nm(root + 24, 4), nm(root + 22, 4)
            for i in (0, 6):
                if r.random() < .8: p[i] = hi; p[i + 1] = lo
        pif += p + ['|']
        # lead (the ül): motifs from the pentatonic, rising in the first half of a phrase, falling to the root in the second
        cells = ['.'] * BAR
        if sec != 'I':
            ph = (b - intro) % 2
            if ph == 0:
                motif = [r.choice(PENTA[:3]), r.choice(PENTA[1:4]), r.choice(PENTA[2:]), r.choice(PENTA[2:])]
                pos = [0, 3, 4, 6]
            else:
                start = r.choice(PENTA[2:]); motif = [start, PENTA[PENTA.index(start) - 1], PENTA[1], 0]
                pos = [0, 2, 4, 6]
            octv = 5
            for pp, m in zip(pos, motif):
                cells[pp] = nm(root + m + (12 if (boss and sec == 'C' and m < 5) else 0), octv)
            for i in range(BAR):
                if cells[i] == '.' and i > 0 and cells[i - 1] != '.': cells[i] = '-'
            if ph == 1: cells[7:] = ['-'] * 5            # the cadence is held
            elif r.random() < .5: cells[9] = nm(root + r.choice(PENTA), octv); cells[10] = '-'; cells[11] = '-'
            else:
                for i in range(7, BAR): cells[i] = '-'
        lead += cells + ['|']
        # bass: the root on the kultrun strokes
        bb = ['.'] * BAR
        if sec != 'I' or b == 1:
            for i in range(BAR):
                if k[i] == 'K': bb[i] = nm(root + d, 2)
                elif k[i] == 'u': bb[i] = nm(root + d + (7 if i % 2 else 0), 2)
            for i in range(BAR):
                if bb[i] == '.' and i > 0 and bb[i - 1] != '.' and not boss: bb[i] = '-'
        bass += bb + ['|']
        if boss:
            g = ['.'] * BAR; g5 = ['.'] * BAR; kk = ['.'] * BAR
            if sec != 'I':
                rt = nm(root + d, 2)
                pat = ['P', 'c', 'c', 'c', 'P', 'c', 'P', 'c', 'c', 'c', 'P', 'c'] if sec != 'C' else ['P', 'c', 'P', 'P', 'c', 'P', 'P', 'c', 'P', 'P', 'c', 'P']
                for i, t in enumerate(pat):
                    if t == 'P': g[i] = rt; g5[i] = nm(root + d + 7, 2); kk[i] = 'k'
                    else: g[i] = rt; kk[i] = 'k' if i % 3 == 0 else '.'
                    if t == 'P' and i + 1 < BAR and pat[i + 1] == 'c' and sec == 'A' and b % 2 == 0:
                        g[i + 1] = '-'; g5[i + 1] = '-'
                if b % 4 == 3: g[10] = nm(root + d + 1, 2); g[11] = nm(root + d + 6, 2)   # the flat second and flat fifth, to turn the phrase
            gtr += g + ['|']; gtr5 += g5 + ['|']; kick += kk + ['|']
    ch = []
    if boss:
        ch.append("  {w:'sawtooth',v:.085,dist:1,chug:1,t:'%s'}" % J(gtr))
        ch.append("  {w:'sawtooth',v:.065,dist:1,chug:1,t:'%s'}" % J(gtr5))
    ch.append("  {w:'square',v:%s,t:'%s'}" % ('.07' if boss else '.13', J(lead)))
    ch.append("  {w:'triangle',v:%s,t:'%s'}" % ('.5' if boss else '.42', J(bass)))
    ch.append("  {inst:'trutruka',w:'sawtooth',v:.11,t:'%s'}" % J(tru))
    ch.append("  {inst:'pifilka',w:'square',v:.045,t:'%s'}" % J(pif))
    ch.append("  {d:1,v:.58,t:'%s'}" % J(kul))
    ch.append("  {d:1,v:.95,t:'%s'}" % J(kask))
    if boss: ch.append("  {d:1,v:.5,t:'%s'}" % J(kick))
    return " %s:mkSong({bpm:%d,loop:1,loopFrom:%d,ch:[\n%s]})," % (name, bpm, intro * BAR,',\n'.join(ch))

SPECS = [('battle', 200, 4, 11), ('nagBattle', 204, 9, 12), ('pewBattle', 202, 2, 13), ('wilBattle', 198, 7, 14),
         ('puelBattle', 206, 11, 15), ('deepBattle', 196, 0, 16), ('ngoyBattle', 212, 6, 17)]
BOSS = [('boss', 222, 4, 21), ('nagBoss', 218, 9, 22), ('pewBoss', 226, 2, 23), ('wilBoss', 216, 7, 24),
        ('puelBoss', 224, 11, 25), ('deepBoss', 214, 0, 26), ('ngoyBoss', 230, 6, 27), ('ngoyFinal', 234, 4, 28)]

if __name__ == '__main__':
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'audio.js')
    s = open(path, encoding='utf-8').read()
    for n, bpm, rt, sd in SPECS + BOSS:
        new = song(n, bpm, rt, sd, boss=n.endswith('Boss') or n in ('boss', 'ngoyFinal'), final=(n == 'ngoyFinal'))
        m = re.search(r"^ %s:mkSong\(\{.*?\]\}\),$" % n, s, flags=re.M | re.S)
        assert m, n
        s = s[:m.start()] + new + s[m.end():]
    open(path, 'w', encoding='utf-8').write(s)
    print('ok', len(SPECS + BOSS))
