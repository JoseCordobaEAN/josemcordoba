"""Builds the handwriting used on the site, in the style of Jose's signature.

Every letter is a pen line through a few points. The script gives those lines the width of a pen
and writes:
  src/assets/fonts/jose-hand.woff2     the font for short notes, in English and Spanish
  src/assets/logos/signature.svg       the full signature
  src/components/signatureStrokes.ts   the same signature as separate strokes, so it can be written

Run: pip install fonttools brotli && python3 design/handwriting.py
"""
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLANT = 0.42

# Points as (x, y), baseline at 0 and small letters 100 high. One list per pen stroke.
BOWL = [(72, 86), (48, 100), (20, 78), (6, 36), (20, 3), (44, 10), (64, 46), (76, 96)]
LETTERS = {
    'a': (102, [BOWL, [(76, 96), (70, 42), (75, 8), (90, 3), (112, 26)]]),
    'b': (86, [[(24, 235), (14, 130), (8, 40), (20, 4), (46, 6), (70, 42), (66, 82), (44, 94), (20, 66)]]),
    'c': (76, [[(68, 80), (50, 100), (22, 80), (7, 40), (18, 6), (44, 1), (86, 28)]]),
    'd': (106, [[(72, 86), (48, 100), (20, 78), (6, 36), (20, 3), (44, 10), (66, 56), (84, 150), (92, 235)],
                [(92, 235), (80, 120), (73, 40), (79, 6), (94, 3), (116, 26)]]),
    'e': (80, [[(8, 40), (40, 50), (64, 76), (50, 100), (24, 84), (7, 40), (20, 5), (48, 1), (90, 28)]]),
    'f': (60, [[(76, 212), (58, 234), (40, 190), (30, 100), (24, 0), (16, -82), (-4, -104)], [(2, 90), (68, 100)]]),
    'g': (102, [BOWL, [(76, 96), (72, 20), (62, -70), (34, -106), (8, -84), (34, -38), (80, -2), (112, 26)]]),
    'h': (96, [[(24, 235), (14, 120), (6, 0)], [(8, 26), (28, 76), (54, 98), (68, 78), (64, 32), (72, 4), (106, 26)]]),
    'i': (46, [[(14, 95), (8, 40), (14, 6), (28, 3), (54, 26)], [(20, 138), (22, 142)]]),
    'j': (46, [[(22, 95), (18, 0), (6, -78), (-22, -104), (-42, -78)], [(28, 138), (30, 142)]]),
    'k': (88, [[(24, 235), (14, 120), (6, 0)], [(72, 94), (42, 62), (11, 46)], [(24, 52), (46, 32), (64, 5), (96, 24)]]),
    'l': (48, [[(24, 235), (13, 120), (8, 32), (16, 4), (32, 3), (56, 26)]]),
    'm': (132, [[(12, 95), (4, 0)], [(6, 26), (24, 76), (44, 97), (55, 76), (50, 0)],
                [(52, 26), (70, 76), (92, 97), (104, 76), (100, 30), (108, 4), (142, 26)]]),
    'n': (92, [[(12, 95), (4, 0)], [(6, 26), (26, 76), (50, 97), (63, 76), (60, 30), (68, 4), (102, 26)]]),
    'o': (84, [[(50, 100), (20, 80), (6, 38), (22, 2), (50, 8), (70, 48), (66, 84), (46, 100), (48, 82), (92, 86)]]),
    'p': (86, [[(16, 98), (6, 0), (-4, -108)], [(8, 40), (28, 82), (54, 98), (74, 70), (60, 20), (34, 1), (8, 16)]]),
    'q': (98, [BOWL, [(76, 96), (70, 0), (62, -108)], [(62, -108), (76, -70), (100, -52)]]),
    'r': (62, [[(14, 95), (6, 0)], [(8, 30), (24, 76), (46, 99), (66, 90)]]),
    's': (66, [[(64, 86), (46, 101), (26, 86), (34, 60), (54, 36), (46, 7), (22, 0), (2, 14)]]),
    't': (58, [[(32, 178), (21, 90), (14, 26), (24, 3), (42, 4), (68, 26)], [(-6, 104), (62, 114)]]),
    'u': (96, [[(12, 95), (5, 40), (14, 5), (34, 4), (56, 38), (70, 95)], [(70, 95), (65, 36), (73, 4), (106, 26)]]),
    'v': (76, [[(8, 95), (16, 44), (26, 2)], [(26, 2), (50, 44), (66, 95), (88, 88)]]),
    'w': (112, [[(10, 95), (8, 40), (20, 3), (42, 34), (54, 86)], [(54, 86), (53, 36), (66, 3), (90, 42), (100, 95), (122, 88)]]),
    'x': (78, [[(6, 88), (24, 88), (44, 20), (60, 2), (88, 24)], [(72, 96), (38, 50), (2, 2)]]),
    'y': (84, [[(12, 95), (6, 46), (16, 10), (38, 12), (68, 96)], [(68, 96), (60, 0), (44, -80), (16, -106), (-8, -78)]]),
    'z': (78, [[(8, 86), (36, 98), (68, 94)], [(68, 94), (38, 46), (4, 3)], [(4, 3), (40, 10), (86, 8)]]),
    '0': (106, [[(58, 190), (22, 158), (8, 80), (28, 6), (64, 14), (90, 100), (80, 172), (54, 190)]]),
    '1': (62, [[(8, 146), (44, 190)], [(44, 190), (34, 90), (28, 0)]]),
    '2': (100, [[(14, 148), (40, 188), (76, 172), (72, 120), (36, 56), (4, 4)], [(4, 4), (44, 12), (94, 4)]]),
    '3': (92, [[(16, 170), (50, 190), (74, 158), (50, 112), (30, 104)], [(30, 104), (68, 92), (76, 44), (42, 2), (4, 22)]]),
    '4': (98, [[(44, 190), (22, 120), (8, 68)], [(8, 68), (50, 64), (94, 72)], [(76, 130), (66, 60), (60, 0)]]),
    '5': (94, [[(34, 186), (22, 110)], [(22, 110), (60, 112), (78, 70), (52, 8), (4, 14)], [(34, 186), (88, 190)]]),
    '6': (94, [[(74, 188), (32, 130), (8, 60), (20, 6), (54, 6), (76, 50), (54, 90), (16, 58)]]),
    '7': (90, [[(10, 184), (48, 180), (92, 188)], [(92, 188), (54, 90), (30, 0)]]),
    '8': (94, [[(78, 166), (48, 190), (22, 160), (44, 110), (74, 60), (46, 2), (10, 34), (40, 96), (80, 146), (78, 166)]]),
    '9': (94, [[(80, 160), (48, 190), (16, 140), (36, 98), (66, 120), (82, 170)], [(82, 170), (72, 90), (56, 0)]]),
    'M': (208, [[(-14, 14), (0, 2), (18, 80), (42, 235), (56, 264), (66, 235), (73, 110), (78, 16)],
                [(78, 16), (106, 120), (146, 238), (164, 264), (172, 235), (166, 110), (170, 14), (186, 0), (214, 26)]]),
    '.': (34, [[(8, 3), (11, 6)]]),
    ',': (34, [[(14, 8), (12, -10), (0, -30)]]),
    '!': (44, [[(22, 200), (16, 60)], [(10, 3), (13, 6)]]),
    '?': (84, [[(12, 160), (40, 196), (72, 170), (46, 112), (34, 60)], [(26, 3), (29, 6)]]),
    '-': (76, [[(8, 58), (62, 64)]]),
    '+': (96, [[(8, 74), (82, 80)], [(48, 118), (40, 34)]]),
    '’': (30, [[(16, 230), (6, 186)]]),
}
ACUTE = [(0, 134), (22, 172)]
for plain, accented, at in [('a', 'á', 42), ('e', 'é', 36), ('i', 'í', 14), ('o', 'ó', 38), ('u', 'ú', 36)]:
    width, strokes = LETTERS[plain]
    LETTERS[accented] = (width, strokes[:1 if plain == 'i' else None] + [[(x + at, y) for x, y in ACUTE]])
TILDE = [(14, 134), (30, 150), (48, 138), (66, 152)]
LETTERS['ñ'] = (92, LETTERS['n'][1] + [TILDE])
LETTERS["'"] = LETTERS['’']

# Capitals are about 260 high, like the M, and start with the same open sweep as the signature.
LETTERS |= {
    'A': (150, [[(-14, 14), (0, 2), (36, 84), (84, 200), (114, 262)], [(114, 262), (118, 130), (116, 16), (130, 0), (158, 26)],
                [(22, 84), (74, 96), (142, 102)]]),
    'B': (128, [[(36, 246), (24, 120), (14, 0)], [(-6, 200), (34, 248), (88, 260), (118, 224), (92, 162), (40, 136)],
                [(40, 136), (98, 132), (118, 76), (88, 14), (38, -2), (-2, 22)]]),
    'D': (152, [[(36, 244), (24, 120), (14, 2)], [(-8, 200), (34, 248), (96, 254), (142, 190), (130, 86), (78, 16), (14, 2), (-14, 20)]]),
    'E': (108, [[(114, 220), (96, 256), (52, 250), (30, 204), (46, 152), (80, 138)], [(80, 138), (28, 122), (4, 68), (22, 12), (62, 0), (116, 34)]]),
    'F': (96, [[(-10, 204), (28, 244), (84, 240), (142, 260)], [(78, 242), (64, 120), (46, 22), (20, -2), (-8, 14)], [(26, 124), (68, 128), (110, 140)]]),
    'G': (132, [[(128, 208), (118, 252), (80, 256), (34, 196), (8, 104), (20, 22), (56, 0), (96, 50), (114, 118)],
                [(114, 118), (104, 30), (88, -60), (52, -104), (14, -82), (42, -34), (96, 0), (142, 26)]]),
    'H': (150, [[(-8, 204), (22, 246), (36, 214), (24, 100), (12, 0)], [(130, 262), (116, 130), (112, 20), (126, 0), (158, 26)], [(0, 112), (66, 124), (134, 134)]]),
    # With a stroke at both ends, because "AI" must never look like "AJ".
    'I': (76, [[(4, 242), (40, 250), (78, 254)], [(42, 250), (32, 120), (26, 2)], [(-12, 0), (24, 2), (62, 8)]]),
    'K': (142, [[(-8, 204), (22, 246), (36, 214), (24, 100), (12, 0)], [(126, 254), (82, 178), (24, 116)], [(42, 132), (78, 68), (106, 8), (122, 0), (150, 26)]]),
    'L': (118, [[(84, 208), (88, 252), (60, 260), (42, 200), (34, 100), (22, 20), (-2, -2), (-12, 16), (14, 22), (58, 2), (94, 2), (126, 30)]]),
    'N': (150, [[(-14, 14), (0, 2), (18, 80), (42, 235), (56, 264), (68, 235), (82, 110), (96, 6)], [(96, 6), (110, 110), (126, 214), (148, 260), (172, 246)]]),
    'O': (142, [[(92, 258), (42, 226), (8, 130), (16, 30), (56, -2), (108, 48), (134, 150), (116, 232), (80, 252), (70, 218), (104, 202), (156, 224)]]),
    'P': (112, [[(36, 246), (24, 120), (10, 0)], [(-6, 200), (34, 248), (92, 258), (124, 214), (100, 146), (52, 114), (20, 122)]]),
    'Q': (146, [[(92, 258), (42, 226), (8, 130), (16, 30), (56, -2), (108, 48), (134, 150), (120, 234), (84, 256)], [(52, 54), (86, 12), (124, -18), (160, -2)]]),
    'R': (136, [[(36, 246), (24, 120), (10, 0)], [(-6, 200), (34, 248), (92, 258), (122, 214), (96, 148), (36, 120)], [(36, 120), (70, 70), (98, 10), (114, 0), (144, 26)]]),
    'S': (108, [[(120, 208), (110, 252), (72, 258), (42, 214), (60, 158), (88, 106), (80, 34), (38, -2), (0, 12), (-8, 44)]]),
    'T': (96, [[(-14, 204), (24, 242), (84, 238), (154, 260)], [(82, 240), (70, 120), (54, 22), (28, -2), (0, 14)]]),
    'U': (152, [[(-10, 206), (18, 248), (32, 214), (18, 110), (20, 20), (54, 2), (98, 70), (124, 180), (134, 254)], [(134, 254), (120, 110), (118, 18), (132, 0), (160, 26)]]),
    'V': (116, [[(-10, 206), (18, 250), (34, 210), (38, 90), (42, 0)], [(42, 0), (78, 100), (112, 216), (138, 258), (162, 244)]]),
    'W': (184, [[(-10, 206), (18, 250), (32, 210), (30, 90), (34, 0)], [(34, 0), (70, 90), (100, 190)], [(100, 190), (98, 90), (104, 0)],
                [(104, 0), (144, 110), (176, 218), (202, 258), (226, 244)]]),
    'X': (136, [[(-10, 206), (20, 250), (46, 220), (72, 110), (98, 12), (116, 0), (144, 26)], [(138, 256), (76, 138), (2, 0)]]),
    'Y': (124, [[(-10, 206), (16, 250), (32, 214), (26, 142), (48, 116), (92, 160), (122, 250)],
                [(122, 250), (102, 100), (76, -40), (42, -104), (8, -84), (32, -34), (86, 0), (132, 26)]]),
    'Z': (124, [[(-6, 208), (30, 248), (78, 242), (128, 256)], [(128, 256), (66, 128), (0, 4)], [(0, 4), (40, 16), (88, 0), (132, 26)]]),
}
for plain, accented, at in [('A', 'Á', 112), ('E', 'É', 64), ('I', 'Í', 48), ('O', 'Ó', 76), ('U', 'Ú', 68)]:
    width, strokes = LETTERS[plain]
    LETTERS[accented] = (width, strokes + [[(x + at, y + 146) for x, y in ACUTE]])
LETTERS['Ñ'] = (150, LETTERS['N'][1] + [[(x + 62, y + 150) for x, y in TILDE]])
LETTERS['Ü'] = (152, LETTERS['U'][1] + [[(x, 288), (x + 2, 292)] for x in (54, 96)])
LETTERS['ü'] = (96, LETTERS['u'][1] + [[(x, 138), (x + 2, 142)] for x in (22, 58)])

# Marks. The Spanish ones are the usual ones turned around, hanging a little below the line.
for plain, turned in ['?¿', '!¡']:
    width, strokes = LETTERS[plain]
    LETTERS[turned] = (width, [[(width - x, 104 - y) for x, y in stroke] for stroke in strokes])
OPEN_QUOTE = [(20, 230), (7, 210), (12, 186)]
LETTERS |= {
    ':': (34, [[(8, 3), (11, 6)], [(8, 78), (11, 81)]]),
    ';': (34, [[(14, 8), (12, -10), (0, -30)], [(10, 78), (13, 81)]]),
    '…': (108, [[(x, 3), (x + 3, 6)] for x in (8, 44, 80)]),
    '–': (118, [[(8, 58), (58, 62), (104, 64)]]),
    '—': (186, [[(8, 58), (90, 62), (172, 66)]]),
    '‘': (30, [OPEN_QUOTE]),
    '“': (58, [OPEN_QUOTE, [(x + 28, y) for x, y in OPEN_QUOTE]]),
    '”': (58, [[(16, 230), (6, 186)], [(44, 230), (34, 186)]]),
    '«': (92, [[(40, 92), (8, 54), (36, 14)], [(78, 92), (46, 54), (74, 14)]]),
    '»': (92, [[(10, 92), (40, 54), (6, 14)], [(48, 92), (78, 54), (44, 14)]]),
    '(': (56, [[(50, 250), (14, 170), (6, 60), (30, -40)]]),
    ')': (56, [[(16, 250), (40, 170), (34, 60), (-4, -40)]]),
    '/': (62, [[(44, 250), (6, -30)]]),
    '&': (134, [[(128, 6), (98, 22), (52, 112), (38, 170), (60, 198), (84, 172), (58, 112), (14, 62), (14, 12), (52, -2), (98, 40), (118, 94)]]),
    '@': (170, [[(104, 126), (80, 138), (54, 104), (56, 62), (78, 56), (102, 96), (110, 132)],
                [(110, 132), (102, 78), (118, 56), (146, 84), (154, 140), (122, 194), (68, 198), (16, 138), (8, 56), (44, -8), (112, 0)]]),
    '#': (120, [[(46, 190), (32, 0)], [(90, 190), (76, 0)], [(6, 124), (118, 134)], [(0, 60), (110, 70)]]),
    '%': (134, [[(38, 190), (14, 166), (16, 122), (38, 116), (52, 156), (36, 190)], [(112, 194), (12, -2)],
                [(102, 74), (78, 50), (80, 6), (102, 0), (116, 40), (100, 74)]]),
    '=': (96, [[(8, 92), (82, 98)], [(4, 50), (78, 56)]]),
    '*': (70, [[(34, 214), (28, 146)], [(4, 196), (58, 164)], [(6, 164), (56, 198)]]),
    '€': (108, [[(104, 156), (82, 190), (44, 172), (16, 96), (28, 10), (62, 0), (98, 28)], [(-6, 112), (72, 120)], [(-10, 74), (64, 82)]]),
    '$': (98, [[(90, 158), (70, 188), (36, 178), (32, 138), (62, 102), (72, 48), (44, 4), (6, 18)], [(58, 222), (38, -32)]]),
}
LETTERS['"'] = LETTERS['”']
LETTERS |= {
    '<': (84, [[(70, 104), (8, 60), (62, 16)]]),
    '>': (84, [[(10, 104), (70, 62), (4, 16)]]),
    '→': (146, [[(6, 54), (60, 64), (130, 62)], [(94, 98), (132, 62), (86, 28)]]),
    '←': (146, [[(134, 66), (70, 58), (10, 60)], [(50, 98), (8, 60), (42, 26)]]),
    '↔': (170, [[(10, 60), (80, 64), (156, 62)], [(48, 96), (8, 60), (42, 28)], [(122, 96), (158, 62), (112, 28)]]),
    '⇒': (150, [[(6, 78), (60, 84), (112, 82)], [(0, 42), (54, 46), (110, 44)], [(92, 112), (136, 64), (82, 14)]]),
}
# Typed as on a keyboard, shown as one arrow.
ARROWS = {'->': '→', '<-': '←', '<->': '↔', '=>': '⇒'}


def moved(strokes, by):
    return [[(x + by, y) for x, y in stroke] for stroke in strokes]


# Pairs that the pen writes in one go. The browser swaps them in by itself.
F, T, H = LETTERS['f'][1][0], LETTERS['t'][1][0], LETTERS['h'][1]
LIGATURES = {
    'ff': (118, [F, *moved([F], 56), [(2, 90), (60, 98), (124, 104)]]),
    'fi': (108, [F, [(2, 90), (48, 98), (74, 94), (68, 40), (74, 6), (88, 3), (116, 26)], [(80, 138), (82, 142)]]),
    'fl': (110, [[(86, 235), (60, 238), (40, 190), (30, 100), (24, 0), (16, -82), (-4, -104)], *moved(LETTERS['l'][1], 62), [(2, 90), (62, 100)]]),
    'tt': (112, [T, *moved([T], 52), [(-6, 104), (54, 112), (118, 118)]]),
    'll': (98, [[(24, 235), (13, 120), (8, 32), (16, 4), (32, 6), (50, 60), (64, 150), (74, 222)], [(74, 222), (63, 120), (58, 32), (66, 4), (82, 3), (106, 26)]]),
    'ss': (126, [LETTERS['s'][1][0], [(120, 80), (104, 92), (88, 78), (96, 54), (112, 32), (104, 6), (80, -2), (60, 12)]]),
    'ee': (156, [[(8, 40), (40, 50), (64, 76), (50, 100), (24, 84), (7, 40), (20, 5), (48, 1), (82, 30), (116, 46), (138, 70), (126, 92), (102, 78), (86, 38), (98, 4), (126, 1), (166, 28)]]),
    'oo': (166, [[(50, 100), (20, 80), (6, 38), (22, 2), (50, 8), (70, 48), (66, 84), (46, 100), (48, 82), (88, 82), (130, 96)],
                 [(130, 96), (102, 76), (90, 36), (106, 2), (134, 8), (152, 46), (148, 80), (130, 96), (132, 78), (174, 84)]]),
    'th': (152, [T, *moved(H, 56), [(-6, 104), (40, 112), (94, 124)]]),
    'qu': (192, [BOWL, [(76, 96), (70, 0), (62, -108)], [(62, -108), (78, -50), (96, 30), (108, 95)], *moved(LETTERS['u'][1], 96)]),
    'rr': (122, [[(14, 95), (6, 0)], [(8, 30), (24, 76), (44, 98), (58, 86), (74, 95)], [(74, 95), (66, 0)], [(68, 30), (84, 72), (106, 95), (126, 86)]]),
}

# The two capitals of the signature, as Bézier curves over the original signature. There y grows downwards.
J = [(440, 257), (415, 262), (396, 258), (396, 240), (396, 205), (455, 165), (498, 165), (516, 165), (513, 185),
     (505, 205), (490, 245), (468, 290), (440, 322), (420, 345), (400, 353), (382, 352), (365, 351), (356, 343),
     (357, 333), (360, 310), (410, 302), (455, 300)]
C = [(747, 230), (757, 215), (764, 203), (760, 195), (754, 184), (725, 191), (700, 203), (650, 228), (592, 265),
     (592, 288), (592, 300), (605, 303), (625, 303), (655, 304), (680, 299), (705, 293)]
SWASH = [(500, 298), (560, 301), (625, 303), (655, 304), (680, 299), (705, 293)]


def through(points, steps=14):
    """A smooth line through the points (centripetal Catmull-Rom, so it does not overshoot)."""
    if len(points) == 2:
        (ax, ay), (bx, by) = points
        return [(ax + (bx - ax) * i / steps, ay + (by - ay) * i / steps) for i in range(steps + 1)]
    first = tuple(2 * a - b for a, b in zip(points[0], points[1]))
    last = tuple(2 * a - b for a, b in zip(points[-1], points[-2]))
    p = [first, *points, last]
    line = []
    for i in range(1, len(p) - 2):
        a, b, c, d = p[i - 1 : i + 3]
        t0 = 0
        t1 = t0 + math.dist(a, b) ** 0.5
        t2 = t1 + math.dist(b, c) ** 0.5
        t3 = t2 + math.dist(c, d) ** 0.5

        def mix(u, v, s, e, t):
            return tuple((e - t) / (e - s) * m + (t - s) / (e - s) * n for m, n in zip(u, v))

        for k in range(steps):
            t = t1 + (t2 - t1) * k / steps
            q1, q2, q3 = mix(a, b, t0, t1, t), mix(b, c, t1, t2, t), mix(c, d, t2, t3, t)
            line.append(mix(mix(q1, q2, t0, t2, t), mix(q2, q3, t1, t3, t), t1, t2, t))
    return [*line, points[-1]]


def bezier(points, steps=60):
    line = []
    for i in range(0, len(points) - 1, 3):
        a, b, c, d = points[i : i + 4]
        for k in range(steps):
            t = k / steps
            u = 1 - t
            line.append(tuple(u**3 * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t**3 * d[j] for j in (0, 1)))
    return [*line, points[-1]]


def even(line, step):
    """The same line with points at equal distances."""
    total = sum(math.dist(a, b) for a, b in zip(line, line[1:]))
    count = max(3, round(total / step))
    result, walked, target = [line[0]], 0, total / count
    for a, b in zip(line, line[1:]):
        length = math.dist(a, b)
        while length and walked + length >= target - 1e-9 and len(result) < count:
            f = (target - walked) / length
            result.append((a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f))
            target += total / count
        walked += length
    return [*result, line[-1]]


def pen(line, width, contrast=0.4, thin=0.45, taper=22):
    """The outline of a pen line: thicker on the way down, thinner at both ends."""
    p = even(line, width * 1.2)
    n = len(p)
    total = math.dist(p[0], p[1]) * (n - 1)
    sides = [[], []]
    raw = []
    for i in range(n):
        a, b = p[max(0, i - 1)], p[min(n - 1, i + 1)]
        h = math.dist(a, b) or 1
        raw.append(((b[0] - a[0]) / h, (b[1] - a[1]) / h))
    for i, (dx, dy) in enumerate(raw):
        near = raw[max(0, i - 3) : i + 4]
        w = width * (1 - contrast / 2 + contrast * sum(abs(v[1]) for v in near) / len(near))
        end = min(i, n - 1 - i) * total / (n - 1)
        # Dots and other very short strokes keep their full width.
        if total > width * 2:
            w *= thin + (1 - thin) * min(1, end / taper)
        for side, sign in zip(sides, (1, -1)):
            side.append((p[i][0] - dy * w / 2 * sign, p[i][1] + dx * w / 2 * sign))
    if total <= width * 2:
        x, y = p[n // 2]
        return [(x + math.cos(k * math.pi / 5) * width * 0.75, y + math.sin(k * math.pi / 5) * width * 0.75) for k in range(10)]
    return sides[0] + sides[1][::-1]


def curves(outline):
    """Smooth curves around a closed outline: (control, control, end) for each point."""
    n = len(outline)
    result = []
    for i in range(n):
        a, b, c, d = outline[i - 1], outline[i], outline[(i + 1) % n], outline[(i + 2) % n]
        result.append(((b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6), (c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6), c))
    return result


def svg_path(outline):
    number = lambda p: f'{p[0]:.1f} {p[1]:.1f}'
    return f'M{number(outline[0])}C' + ' '.join(number(p) for c in curves(outline) for p in c) + 'Z'


def slanted(strokes):
    return [[(x + y * SLANT, y) for x, y in through(stroke)] for stroke in strokes]


def glyphs():
    """Every letter as (width, lines), slanted, still 100 high."""
    result = {letter: (width, slanted(strokes)) for letter, (width, strokes) in (LETTERS | LIGATURES).items()}
    k = 2.1
    for letter, curve, left, width in [('J', J, 372, 240), ('C', C, 592, 236)]:
        result[letter] = (width, [[((x - left) * k, (300 - y) * k) for x, y in bezier(curve)]])
    return result


def signature():
    """The full name, as in the original, with pen lines in writing order. y grows downwards."""
    lines = [bezier(J + SWASH)]
    k = 0.31

    def word(text, x, baseline):
        for letter in text:
            width, strokes = LETTERS[letter]
            for line in slanted(strokes):
                lines.append([(x + px * k, baseline - py * k) for px, py in line])
            x += width * k

    word('ose', 488, 290)
    lines.append(bezier(C))
    word('órdoba', 704, 290)
    return lines


def write_signature():
    lines = signature()
    outlines = [pen(line, 5.4 if len(line) > 200 else 3.5, 0.5, 0.4, 30 if len(line) > 200 else 6) for line in lines]
    xs = [p[0] for o in outlines for p in o]
    ys = [p[1] for o in outlines for p in o]
    left, top = min(xs) - 4, min(ys) - 4
    width, height = math.ceil(max(xs) - left + 4), math.ceil(max(ys) - top + 4)
    move = lambda points: [(x - left, y - top) for x, y in points]
    shapes = [svg_path(move(o)) for o in outlines]
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" fill="currentColor"><title>Jose Córdoba</title><path d="{"".join(shapes)}"/></svg>\n'
    (ROOT / 'src/assets/logos/signature.svg').write_text(svg)
    strokes = []
    for line, shape in zip(lines, shapes):
        middle = move(even(line, 9 if len(line) > 200 else 4))
        length = sum(math.dist(a, b) for a, b in zip(middle, middle[1:]))
        track = 'M' + ' '.join(f'{x:.1f} {y:.1f}' for x, y in middle)
        strokes.append(f"  {{ shape: '{shape}', track: '{track}', length: {math.ceil(length)} }},")
    (ROOT / 'src/components/signatureStrokes.ts').write_text(
        '// Made by design/handwriting.py. Do not edit by hand.\n'
        f"export const viewBox = '0 0 {width} {height}'\n\n"
        '// `shape` is the ink, `track` the way of the pen through it.\n'
        'export const strokes = [\n' + '\n'.join(strokes) + '\n]\n')


def kerning(outlines, advances):
    """Space between a capital and the letter after it, so every pair looks equally close.

    Compares the shapes at each height, because a slanted capital hangs over the next letter. Small
    letters after J, M and C keep the spacing of the signature.
    """
    # At least the distance between two points of an outline, so no height is skipped.
    band = 40

    def edges(letter):
        left, right = {}, {}
        for x, y in outlines[letter]:
            level = round(y / band)
            left[level] = min(x, left.get(level, x))
            right[level] = max(x, right.get(level, x))
        return left, right

    single = [letter for letter in outlines if len(letter) == 1 and letter.isalpha()]
    capitals = [letter for letter in single if letter.isupper()]
    small = [letter for letter in single if letter.islower()]
    shapes = {letter: edges(letter) for letter in capitals + small}
    pairs = {}
    for capital in capitals:
        right = shapes[capital][1]
        for letter in capitals + (small if capital not in 'JMC' else []):
            wanted, most = (60, 420) if letter in capitals else (44, 100)
            left = shapes[letter][0]
            gaps = [left[level] + advances[capital] - right[near] for level in left for near in (level - 1, level, level + 1) if near in right]
            if not gaps:
                continue
            move = round(max(-100, min(most, wanted - min(gaps))) / 5) * 5
            if abs(move) >= 10:
                pairs[capital, letter] = move
    # The open sweep of most capitals reaches back into the space before them.
    pairs |= {(' ', capital): 40 for capital in capitals if capital not in 'JMC'}
    return pairs


def features(names, pairs):
    """The OpenType rules for ligatures and kerning."""
    names = names | {' ': 'space'}
    joined = '\n'.join(f'  sub {" ".join(names[c] for c in pair)} by {names[ARROWS.get(pair, pair)]};' for pair in [*LIGATURES, *ARROWS])
    spaced = '\n'.join(f'  pos {names[a]} {names[b]} {move};' for (a, b), move in pairs.items())
    return f'languagesystem DFLT dflt;\nlanguagesystem latn dflt;\n' \
           f'feature liga {{\n{joined}\n}} liga;\nfeature kern {{\n{spaced}\n}} kern;\n'


def write_font():
    from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
    from fontTools.fontBuilder import FontBuilder
    from fontTools.pens.t2CharStringPen import T2CharStringPen

    scale = 2.7
    made = glyphs()
    names = {letter: '_'.join(f'uni{ord(c):04X}' for c in letter) for letter in made}
    order = ['.notdef', 'space', *names.values()]
    charstrings, metrics, inked = {}, {}, {}
    for name, width in [('.notdef', 300), ('space', 62 * scale)]:
        charstrings[name] = T2CharStringPen(round(width), None).getCharString()
        metrics[name] = (round(width), 0)
    for letter, (width, lines) in made.items():
        advance = round((width + 7) * scale)
        p = T2CharStringPen(advance, None)
        left = 0
        inked[letter] = []
        for line in lines:
            outline = [(x * scale, y * scale) for x, y in pen(line, 12, 0.35, 0.55, 14)]
            left = min(left, *(x for x, _ in outline))
            inked[letter] += outline
            p.moveTo(outline[0])
            for c in curves(outline):
                p.curveTo(*c)
            p.closePath()
        charstrings[names[letter]] = p.getCharString()
        metrics[names[letter]] = (advance, round(left))
    fb = FontBuilder(1000, isTTF=False)
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap({32: 'space', 160: 'space', **{ord(letter): name for letter, name in names.items() if len(letter) == 1}})
    fb.setupCFF('JoseHand', {'FullName': 'Jose Hand'}, charstrings, {})
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=760, descent=-320)
    fb.setupNameTable({'familyName': 'Jose Hand', 'styleName': 'Regular'})
    fb.setupOS2(sTypoAscender=760, sTypoDescender=-320, usWinAscent=800, usWinDescent=340, sxHeight=270)
    fb.setupPost()
    pairs = kerning(inked, {letter: metrics[names[letter]][0] for letter in made})
    addOpenTypeFeaturesFromString(fb.font, features(names, pairs))
    fb.font.flavor = 'woff2'
    target = ROOT / 'src/assets/fonts/jose-hand.woff2'
    target.parent.mkdir(exist_ok=True)
    fb.save(target)
    check(target)



def check(target):
    """Stops if the finished font misses a character or a ligature that the site may need."""
    from fontTools.ttLib import TTFont

    font = TTFont(target)
    small = 'abcdefghijklmnopqrstuvwxyzáéíóúüñ'
    needed = small + small.upper() + '0123456789 !¡?¿.,:;…\'"‘’“”«»()-–—/&@#%+=*€$<>→←↔⇒'
    missing = [c for c in needed if ord(c) not in font.getBestCmap()]
    joined = {tuple([first, *rest.Component]) for lookup in font['GSUB'].table.LookupList.Lookup
              for table in lookup.SubTable for first, all in table.ligatures.items() for rest in all}
    missing += [pair for pair in [*LIGATURES, *ARROWS] if tuple(f'uni{ord(c):04X}' for c in pair) not in joined]
    if missing:
        raise SystemExit(f'Missing in the font: {" ".join(missing)}')
    print(f'{len(font.getBestCmap())} characters, {len(joined)} ligatures, {target.stat().st_size / 1024:.1f} KB')


if __name__ == '__main__':
    write_signature()
    write_font()
