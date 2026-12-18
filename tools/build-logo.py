"""Builds the Campus Keys logo files into assets/brand.
Usage: python3 tools/build-logo.py <fonts-dir> <out-dir>
fonts-dir holds unb.ttf (Unbounded 700) and dm.ttf (DM Sans 500)."""
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
F, OUT = sys.argv[1].rstrip('/') + '/', sys.argv[2]
PAPER, INK, ORANGE = '#f5f3ee', '#16181d', '#ff6a2b'

def text_path(font, s, size, x, y, track=0.0):
    t = TTFont(F + font); gs = t.getGlyphSet(); cmap = t.getBestCmap()
    upm = t['head'].unitsPerEm; hm = t['hmtx']; sc = size / upm; d = []; cx = x
    for ch in s:
        g = cmap.get(ord(ch))
        if g is None: continue
        pen = SVGPathPen(gs); gs[g].draw(TransformPen(pen, (sc, 0, 0, -sc, cx, y)))
        if pen.getCommands(): d.append(pen.getCommands())
        cx += hm[g][0] * sc + track * size
    return ' '.join(d), cx - x - track * size

def mark(x, y, s, body, hole):
    """A key on a 100-unit grid: its bow is a little house (roof and walls) with
    a round window, its blade runs down with two teeth. Drawn upright."""
    def P(pts): return 'M' + ' L'.join(f'{x + px * s:.2f} {y + py * s:.2f}' for px, py in pts) + 'Z'
    house = [(50, 4), (84, 32), (84, 60), (16, 60), (16, 32)]
    blade = [(41, 58), (59, 58), (59, 96), (41, 96), (41, 90), (30, 90), (30, 80), (41, 80), (41, 74), (33, 74), (33, 66), (41, 66)]
    r = 10 * s
    return (f'<path d="{P(house)} {P(blade)}" fill="{body}"/>'
            f'<circle cx="{x + 50 * s:.2f}" cy="{y + 38 * s:.2f}" r="{r:.2f}" fill="{hole}"/>')

def svg(w, h, body, title='Campus Keys'):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" '
            f'width="{w:.0f}" height="{h:.0f}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n')
def write(n, s): open(f'{OUT}/{n}', 'w').write(s)

word, ww = text_path('unb.ttf', 'campus keys', 40, 92, 58)
tag, tw = text_path('dm.ttf', 'ROOMS NEAR UB · BUEA', 12, 94, 84, track=0.16)
W = 92 + max(ww, tw) + 6
for n, ink, key, hole in (('logo.svg', INK, ORANGE, PAPER), ('logo-light.svg', PAPER, ORANGE, INK)):
    write(n, svg(W, 100, mark(0, 2, 0.94, key, hole) + f'<path d="{word}" fill="{ink}"/><path d="{tag}" fill="{ink}"/>'))
n1, nw = text_path('unb.ttf', 'campus keys', 40, 88, 66)
write('logo-nav.svg', svg(88 + nw + 4, 100, mark(0, 2, 0.94, ORANGE, PAPER) + f'<path d="{n1}" fill="{INK}"/>'))
write('mark.svg', svg(100, 100, mark(0, 0, 1, ORANGE, PAPER)))
write('favicon.svg', svg(100, 100, f'<rect width="100" height="100" rx="22" fill="{INK}"/>' + mark(14, 10, 0.8, ORANGE, INK)))
