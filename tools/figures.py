"""Figure illustrate dell'impugnatura e delle traiettorie. Uso: python3 tools/figures.py index.html"""
import math
import re
import sys

sys.path.insert(0, __file__.rsplit('/', 1)[0])
from players import player, capsule, SIDE_GROUND, SIDE_NET_UP, SKIN, SKIN_BACK, NAVY  # noqa: E402

O1 = (0, 0, 1, False)


def cap(a, r1, b, r2, color, opacity=None):
    return capsule(a, r1, b, r2, color, O1, opacity)


# ---------------------------------------------------------------- racchetta

def racket_face(cx, cy, s=1.0, rot=0, face='#2A6FB8', frame='#C8E64A', strap=True):
    """Racchetta da padel vista di piatto, centro dell'ovale in (cx, cy)."""
    w, h = 96 * s, 118 * s
    out = '<g transform="translate(%.1f %.1f) rotate(%.1f)">' % (cx, cy, rot)
    cid = 'rf%d' % (abs(hash((cx, cy, s, rot))) % 100000)
    out += '<defs><clipPath id="%s"><ellipse cx="0" cy="0" rx="%.1f" ry="%.1f"/></clipPath></defs>' % (cid, w / 2 - 7 * s, h / 2 - 7 * s)
    # cuore (gola) e manico
    out += '<path d="M%.1f %.1f L0 %.1f L%.1f %.1f" fill="none" stroke="#1C2A40" stroke-width="%.1f" stroke-linejoin="round"/>' % (
        -20 * s, h / 2 - 8 * s, h / 2 + 30 * s, 20 * s, h / 2 - 8 * s, 9 * s)
    out += '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="#1C2A40"/>' % (-9 * s, h / 2 + 26 * s, 18 * s, 62 * s, 5 * s)
    for k in range(6):
        yy = h / 2 + 32 * s + k * 9.5 * s
        out += '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="#F4F6F1" stroke-opacity=".14" stroke-width="%.1f"/>' % (-9 * s, yy + 6 * s, 9 * s, yy, 2 * s)
    out += '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="%s"/>' % (-11 * s, h / 2 + 86 * s, 22 * s, 9 * s, 4 * s, frame)
    if strap:
        out += '<path d="M0 %.1f q %.1f %.1f %.1f %.1f" fill="none" stroke="#1C2A40" stroke-width="%.1f" stroke-linecap="round"/>' % (
            h / 2 + 95 * s, -22 * s, 18 * s, 4 * s, 40 * s, 3.5 * s)
    # piatto e telaio
    out += '<ellipse cx="0" cy="0" rx="%.1f" ry="%.1f" fill="%s" stroke="#1C2A40" stroke-width="%.1f"/>' % (w / 2, h / 2, face, 9 * s)
    out += '<ellipse cx="0" cy="0" rx="%.1f" ry="%.1f" fill="none" stroke="%s" stroke-width="%.1f"/>' % (w / 2, h / 2, frame, 3.2 * s)
    out += '<g clip-path="url(#%s)">' % cid
    # riflesso
    out += '<path d="M%.1f %.1f Q 0 %.1f %.1f %.1f" fill="none" stroke="#FFFFFF" stroke-opacity=".18" stroke-width="%.1f"/>' % (
        -w / 2, -h / 6, -h / 2.2, w / 2, -h / 3, 14 * s)
    step = 11 * s
    rows = int(h / step) + 2
    cols = int(w / step) + 2
    for r in range(-rows // 2, rows // 2 + 1):
        for c in range(-cols // 2, cols // 2 + 1):
            x = c * step + (step / 2 if r % 2 else 0)
            y = r * step * 0.9
            if (x / (w / 2 - 14 * s)) ** 2 + (y / (h / 2 - 14 * s)) ** 2 < 1:
                out += '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#0F1B2D" fill-opacity=".55"/>' % (x, y, 2.4 * s)
    out += '</g></g>'
    return out


def racket_edge(cx, top, bottom, s=1.0):
    """Racchetta vista di taglio: si vede solo il bordo."""
    out = '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="#1C2A40"/>' % (cx - 9 * s, top, 18 * s, bottom - top, 9 * s)
    out += '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="#C8E64A"/>' % (cx - 3 * s, top + 6 * s, 6 * s, bottom - top - 12 * s, 3 * s)
    return out


# ---------------------------------------------------------------- mano sul manico

def grip_hand():
    hx = 180  # asse del manico
    out = '''<svg viewBox="0 0 400 440" role="img" aria-labelledby="g1t">
              <title id="g1t">Illustrazione di una mano destra in impugnatura continentale: la racchetta è di taglio, l’indice è leggermente staccato come sul grilletto e la V tra pollice e indice sta sullo spigolo superiore del manico.</title>
              <defs>
                <linearGradient id="gHandle" x1="0" x2="1"><stop offset="0" stop-color="#16243A"/><stop offset=".5" stop-color="#2B3E5C"/><stop offset="1" stop-color="#16243A"/></linearGradient>
                <linearGradient id="gSkin" x1="0" x2="1"><stop offset="0" stop-color="#F1C29C"/><stop offset="1" stop-color="#D9A07A"/></linearGradient>
              </defs>
              <rect x="0" y="0" width="400" height="440" rx="14" fill="#EEF3F8"/>'''
    # racchetta di taglio sopra il manico
    out += racket_edge(hx, 10, 150, 1.25)
    out += '<path d="M%d 140 L%d 178 L%d 178 L%d 140" fill="#1C2A40"/>' % (hx - 11, hx - 20, hx + 20, hx + 11)
    # manico con overgrip
    out += '<rect x="%d" y="160" width="44" height="250" rx="10" fill="url(#gHandle)"/>' % (hx - 22)
    for k in range(13):
        y = 168 + k * 19
        out += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="#FFFFFF" stroke-opacity=".12" stroke-width="3"/>' % (hx - 22, y + 10, hx + 22, y)
    out += '<rect x="%d" y="404" width="56" height="16" rx="6" fill="#C8E64A"/>' % (hx - 28)
    # laccio
    out += '<path d="M%d 420 C %d 446 %d 440 %d 410" fill="none" stroke="#1C2A40" stroke-width="5" stroke-linecap="round"/>' % (hx, hx + 40, hx + 90, hx + 120)
    # avambraccio e polso
    out += cap((330, 450), 42, (238, 352), 33, '#D39B74')
    # palmo dietro il manico
    out += '<path d="M%d 214 C %d 200 %d 210 %d 250 C %d 300 %d 352 %d 372 C %d 390 %d 380 %d 360 Z" fill="url(#gSkin)"/>' % (
        hx + 14, hx + 40, hx + 74, hx + 82, hx + 88, hx + 82, hx + 56, hx + 30, hx + 14, hx + 10)
    # dita medio, anulare, mignolo: avvolgono il manico
    fingers = [(270, 15), (302, 14), (332, 12.5)]
    for y, r in fingers:
        out += cap((hx + 46, y - 4), r, (hx - 18, y + 4), r - 1.5, '#E3AB83')
        out += cap((hx - 18, y + 4), r - 1.5, (hx - 26, y + 14), r - 3, '#D79E77')
        out += '<path d="M%d %d q 6 %d 0 %d" stroke="#B9805B" stroke-width="2" fill="none" opacity=".6"/>' % (hx + 6, y - r + 4, r, 2 * r - 8)
    # indice: staccato, più in alto, a grilletto
    out += cap((hx + 52, 232), 14, (hx - 6, 214), 12, '#EBB68E')
    out += cap((hx - 6, 214), 12, (hx - 22, 226), 10, '#DDA47D')
    out += '<ellipse cx="%d" cy="226" rx="5" ry="6" fill="#F6D7C2"/>' % (hx - 24)
    out += '<path d="M%d 204 q 6 10 0 20" stroke="#B9805B" stroke-width="2" fill="none" opacity=".6"/>' % (hx + 14)
    # pollice: passa davanti al manico verso il basso
    out += cap((hx + 70, 214), 19, (hx + 12, 248), 13, '#EFBD96')
    out += cap((hx + 12, 248), 13, (hx - 6, 262), 11, '#E7B089')
    out += '<ellipse cx="%d" cy="262" rx="7" ry="8" fill="#F6D7C2" transform="rotate(-30 %d 262)"/>' % (hx - 7, hx - 7)
    # nocca dell'indice
    out += '<circle cx="%d" cy="226" r="7" fill="#F6D7C2" opacity=".8"/>' % (hx + 50)
    # la V tra pollice e indice
    out += '<path d="M%d 200 L%d 216 L%d 202" fill="none" stroke="#1F5C9E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' % (hx + 36, hx + 62, hx + 86)
    # etichette
    out += '<line x1="%d" y1="190" x2="300" y2="120" stroke="#1F5C9E" stroke-width="2"/>' % (hx + 62)
    out += '<text x="232" y="96" class="svg-label mid b">La V tra pollice</text><text x="232" y="116" class="svg-label mid b">e indice in alto</text>'
    out += '<line x1="%d" y1="220" x2="80" y2="150" stroke="#5E7A00" stroke-width="2"/>' % (hx - 26)
    out += '<text x="20" y="128" class="svg-label mid b">Indice staccato,</text><text x="20" y="148" class="svg-label mid">come un grilletto</text>'
    out += '<text x="20" y="40" class="svg-label mid b">Racchetta</text><text x="20" y="60" class="svg-label mid">di taglio</text>'
    out += '<line x1="104" y1="56" x2="%d" y2="70" stroke="#0F1B2D" stroke-width="2"/>' % (hx - 14)
    out += '<text x="248" y="392" class="svg-label mid b">Laccio</text><text x="248" y="412" class="svg-label mid">sempre al polso</text>'
    out += '</svg>'
    return out


# ---------------------------------------------------------------- martello o padella

def grip_compare():
    out = '''<svg viewBox="0 0 400 440" role="img" aria-labelledby="g2t">
              <title id="g2t">Confronto: a sinistra, con l’impugnatura a martello, guardando la racchetta a braccio teso vedi il bordo; a destra, con l’impugnatura a padella, vedi il piatto. La seconda è da evitare.</title>
              <rect x="0" y="0" width="400" height="440" rx="14" fill="#EEF3F8"/>
              <rect x="200" y="0" width="200" height="440" rx="14" fill="#FBEDE6"/>
              <rect x="200" y="0" width="14" height="440" fill="#FBEDE6"/>'''
    out += racket_edge(100, 70, 250, 1.3)
    out += '<rect x="89" y="250" width="22" height="92" rx="6" fill="#1C2A40"/><rect x="85" y="338" width="30" height="12" rx="5" fill="#C8E64A"/>'
    out += cap((100, 300), 17, (100, 330), 15, '#E3AB83')
    out += racket_face(300, 160, 1.15)
    out += '<line x1="246" y1="74" x2="354" y2="300" stroke="#E8622A" stroke-width="7" stroke-linecap="round"/>'
    out += '<circle cx="100" cy="392" r="18" fill="#5E7A00"/><path d="M91 392 l6 7 l12 -14" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    out += '<circle cx="300" cy="392" r="18" fill="#E8622A"/><path d="M292 384 l16 16 M308 384 l-16 16" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'
    out += '<text x="100" y="40" class="svg-label mid b" text-anchor="middle">Martello</text>'
    out += '<text x="300" y="40" class="svg-label mid b" text-anchor="middle">Padella</text>'
    out += '<text x="100" y="430" class="svg-label b" text-anchor="middle">Vedi il bordo: giusto</text>'
    out += '<text x="300" y="430" class="svg-label b" text-anchor="middle">Vedi il piatto: no</text>'
    out += '</svg>'
    return out


# ---------------------------------------------------------------- scena laterale comune

GROUND = 320
M = 44  # pixel per metro


def scene_defs(prefix):
    return '''<defs>
      <linearGradient id="%(p)sSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1A2B"/><stop offset="1" stop-color="#1B2D46"/></linearGradient>
      <linearGradient id="%(p)sGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#CFEFFF" stop-opacity=".55"/><stop offset=".5" stop-color="#9FD3F0" stop-opacity=".25"/><stop offset="1" stop-color="#CFEFFF" stop-opacity=".5"/></linearGradient>
      <linearGradient id="%(p)sFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E78C4"/><stop offset="1" stop-color="#1F5C9E"/></linearGradient>
      <pattern id="%(p)sMesh" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 0 L10 10 M10 0 L0 10" stroke="#9DB0C4" stroke-width="1" opacity=".55"/></pattern>
      <pattern id="%(p)sNet" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0 H6 M0 0 V6" stroke="#F4F6F1" stroke-width="1" opacity=".55"/></pattern>
      <radialGradient id="%(p)sBall" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#FFF6A8"/><stop offset="1" stop-color="#E5D21F"/></radialGradient>
    </defs>''' % {'p': prefix}


def wall(x, p, side='left'):
    w = 10
    gx = x - w if side == 'right' else x
    top = GROUND - 3 * M
    mesh_top = GROUND - 4 * M
    out = '<rect x="%d" y="%d" width="%d" height="%d" fill="url(#%sMesh)"/>' % (gx, mesh_top, w, top - mesh_top, p)
    out += '<rect x="%d" y="%d" width="%d" height="%d" fill="url(#%sGlass)" stroke="#CFEFFF" stroke-opacity=".7"/>' % (gx, top, w, GROUND - top, p)
    out += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="2"/>' % (gx + 3, top + 10, gx + 3, top + 50)
    return out


def height_ruler(x):
    out = ''
    for m in (1, 2, 3, 4):
        y = GROUND - m * M
        out += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="#5A6F8A" stroke-width="1" stroke-dasharray="3 6"/>' % (x, y, x + 2000, y)
        out += '<text x="%d" y="%d" class="svg-label light small" text-anchor="end">%d m</text>' % (x - 4, y + 4, m)
    return out


def ball(path, dur, cls, p, delay=0):
    shadow = re.sub(r'(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)', lambda m: '%s %d' % (m.group(1), GROUND), path)
    return ('<g class="%s">' % cls +
            '<ellipse rx="7" ry="2.5" fill="#000" opacity=".35"><animateMotion dur="%.1fs" begin="%.1fs" repeatCount="indefinite" path="%s"/></ellipse>' % (dur, delay, shadow) +
            '<circle r="7.5" fill="url(#%sBall)" stroke="#0F1B2D" stroke-width="1.5"><animateMotion dur="%.1fs" begin="%.1fs" repeatCount="indefinite" path="%s"/></circle>' % (p, dur, delay, path) +
            '</g>')


# ---------------------------------------------------------------- traiettorie

def traj_scene():
    p = 'tj'
    x0, x1 = 60, 940
    net = 500
    out = '''<svg viewBox="0 50 1000 330" role="img" aria-labelledby="t1t" id="traj-svg" data-show="all">
          <title id="t1t">Vista laterale del campo con misure. Dal fondo partono tre traiettorie: il diritto, teso, passa circa 20 cm sopra la rete e rimbalza a metà campo; il pallonetto sale oltre i 4 metri, supera l’avversario a rete e cade vicino al vetro di fondo; la chiquita passa a pochi centimetri dalla rete e scende ai piedi dell’avversario.</title>'''
    out += scene_defs(p)
    out += '<rect x="0" y="0" width="1000" height="380" fill="url(#%sSky)"/>' % p
    out += height_ruler(50)
    out += '<rect x="%d" y="%d" width="%d" height="14" fill="url(#%sFloor)"/>' % (x0, GROUND, x1 - x0, p)
    for sx in (net - 6.95 * M, net + 6.95 * M):
        out += '<rect x="%.0f" y="%d" width="4" height="14" fill="#F4F6F1"/>' % (sx - 2, GROUND)
    out += wall(x0, p) + wall(x1, p, 'right')
    # rete
    nh = 0.88 * M
    out += '<rect x="%d" y="%.0f" width="8" height="%.0f" fill="url(#%sNet)"/>' % (net - 4, GROUND - nh, nh, p)
    out += '<rect x="%d" y="%.0f" width="8" height="3" fill="#F4F6F1"/>' % (net - 4, GROUND - nh)
    out += '<rect x="%d" y="%.0f" width="4" height="%.0f" fill="#9DB0C4"/>' % (net - 2, GROUND - 0.92 * M, 0.92 * M)
    # metri sotto il campo
    for m in range(0, 21, 5):
        x = x0 + m * M
        out += '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="#9DB0C4"/>' % (x, GROUND + 14, x, GROUND + 22)
        out += '<text x="%d" y="%d" class="svg-label light small" text-anchor="middle">%d m</text>' % (x, GROUND + 38, m)
    # giocatori
    out += player(SIDE_GROUND, (150, GROUND, 0.46, False), shirt='#7FA70A')
    out += player(SIDE_NET_UP, (560, GROUND, 0.46, True), shirt='#E8622A')
    shots = [
        ('drive', '#7FB2F0', 'M178 276 Q 400 222 720 320', 'Q 850 268 934 248', [(720, 320)]),
        ('lob', '#FF9A68', 'M178 278 Q 520 -90 862 320', 'Q 905 262 934 246', [(862, 320)]),
        ('chiq', '#C8E64A', 'M178 280 Q 340 160 575 320', '', [(575, 320)]),
    ]
    for i, (k, col, main, after, bounces) in enumerate(shots):
        full = main + (' ' + after if after else '')
        out += '<g class="tr tr-%s">' % k
        out += '<path d="%s" stroke="%s" stroke-width="10" stroke-opacity=".18" fill="none" stroke-linecap="round"/>' % (full, col)
        out += '<path class="draw" pathLength="1" d="%s" stroke="%s" stroke-width="4" fill="none" stroke-linecap="round"/>' % (full, col)
        for bx, by in bounces:
            out += '<ellipse cx="%d" cy="%d" rx="12" ry="4" fill="none" stroke="%s" stroke-width="3"/>' % (bx, by, col)
        out += ball(full, 3.0 if k != 'lob' else 3.6, 'tb', p, delay=i * 0.4)
        out += '</g>'
    out += '<text x="150" y="226" class="svg-label light mid b" text-anchor="middle">Tu</text>'
    out += '<text x="586" y="214" class="svg-label light mid b" text-anchor="start">Amico a rete</text>'
    out += '</svg>'
    return out


# ---------------------------------------------------------------- uscita di parete

def glass_scene():
    p = 'gl'
    g = 640
    out = '''<svg viewBox="0 40 700 340" role="img" aria-labelledby="t2t">
          <title id="t2t">Uscita di parete vista di lato, con misure. 1: la palla rimbalza a terra a circa 2,5 metri dal vetro. 2: sbatte sul vetro di fondo a circa 2 metri di altezza. 3: torna verso di te e la colpisci mentre scende, all’altezza della vita, girato di profilo verso il vetro e a 1,5–2 metri da esso.</title>'''
    out += scene_defs(p)
    out += '<rect x="0" y="0" width="700" height="400" fill="url(#%sSky)"/>' % p
    out += height_ruler(40)
    out += '<rect x="0" y="%d" width="%d" height="14" fill="url(#%sFloor)"/>' % (GROUND, g, p)
    out += '<rect x="%d" y="%d" width="4" height="14" fill="#F4F6F1"/>' % (g - int(3.05 * M), GROUND)
    out += wall(g + 10, p, 'right')
    # posizione iniziale (fantasma) e spostamento
    out = out.replace('</defs>', '<marker id="glArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#F4F6F1"/></marker></defs>', 1)
    out += player(SIDE_GROUND, (556, GROUND, 0.46, False), shirt='#7FA70A')
    path = 'M10 96 Q 350 10 520 320 Q 588 232 632 222 Q 608 222 590 276'
    out += '<path d="%s" stroke="#FFE45C" stroke-width="10" stroke-opacity=".15" fill="none"/>' % path
    out += '<path d="%s" stroke="#FFE45C" stroke-width="3" stroke-dasharray="8 7" fill="none"/>' % path
    out += ball(path, 3.6, 'gb', p)
    marks = [(520, 320, '1', 494, 300), (632, 222, '2', 610, 196), (590, 276, '3', 618, 290)]
    for x, y, n, lx, ly in marks:
        out += '<circle cx="%d" cy="%d" r="11" fill="none" stroke="#C8E64A" stroke-width="3"/>' % (x, y)
        out += '<circle cx="%d" cy="%d" r="13" fill="#C8E64A"/><text x="%d" y="%d" class="svg-label b" text-anchor="middle">%s</text>' % (lx, ly, lx, ly + 5, n)
    # misure
    out += '<line x1="556" y1="%d" x2="%d" y2="%d" stroke="#F4F6F1" stroke-width="2"/>' % (GROUND + 30, g, GROUND + 30)
    out += '<line x1="556" y1="%d" x2="556" y2="%d" stroke="#F4F6F1" stroke-width="2"/><line x1="%d" y1="%d" x2="%d" y2="%d" stroke="#F4F6F1" stroke-width="2"/>' % (
        GROUND + 24, GROUND + 36, g, GROUND + 24, g, GROUND + 36)
    out += '<text x="598" y="%d" class="svg-label light mid" text-anchor="middle">1,5–2 m</text>' % (GROUND + 56)
    out += '</svg>'
    return out


def replace_svg(html, label_id, new):
    pat = re.compile(r'<svg viewBox="[^"]*" role="img" aria-labelledby="%s"[^>]*>.*?</svg>' % label_id, re.S)
    html2, n = pat.subn(lambda m: new, html)
    if n != 1:
        sys.exit('svg %s non trovato' % label_id)
    return html2


if __name__ == '__main__':
    path = sys.argv[1]
    base = path.rsplit('/', 1)[0] if '/' in path else '.'
    html = open(path, encoding='utf-8').read()
    html = replace_svg(html, 'g1t', grip_hand())
    html = replace_svg(html, 'g2t', grip_compare())
    html = replace_svg(html, 't1t', traj_scene())
    open(base + '/assets/fig/uscita-parete.svg', 'w', encoding='utf-8').write(glass_scene())
    open(path, 'w', encoding='utf-8').write(html)
    print('ok')
