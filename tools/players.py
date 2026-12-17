"""Genera le figure SVG dei giocatori (stile illustrazione piatta) e le inserisce in index.html."""
import math
import re
import sys

SKIN = '#E7B48C'
SKIN_BACK = '#C9936B'
HAIR = '#2B2118'
SHORTS = '#0F1B2D'
NAVY = '#0F1B2D'


def P(p, o):
    x, y = p
    ox, oy, s, flip = o
    return (ox + (-x if flip else x) * s, oy + y * s)


def line(pts, color, w, o):
    pts = [P(p, o) for p in pts]
    d = 'M' + ' L'.join('%.1f %.1f' % q for q in pts)
    return '<path d="%s" stroke="%s" stroke-width="%.1f" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' % (d, color, w * o[2])


def circle(c, r, fill, o, stroke=None, sw=0):
    x, y = P(c, o)
    st = ' stroke="%s" stroke-width="%.1f"' % (stroke, sw * o[2]) if stroke else ''
    return '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s"%s/>' % (x, y, r * o[2], fill, st)


def lerp(a, b, t):
    return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)


def shoe(foot, o, facing=1):
    x, y = P(foot, o)
    s = o[2]
    dirx = (-1 if o[3] else 1) * facing
    cx = x + 5 * s * dirx
    return ('<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#F4F6F1" stroke="%s" stroke-width="%.1f"/>'
            % (cx, y - 3 * s, 14 * s, 6.5 * s, NAVY, 2.2 * s))


def racket(hand, center, o, rx=17, ry=22):
    hx, hy = P(hand, o)
    cx, cy = P(center, o)
    s = o[2]
    ang = math.degrees(math.atan2(cy - hy, cx - hx)) - 90
    # manico fino al bordo dell'ovale
    dist = math.hypot(cx - hx, cy - hy)
    t = max(0.0, (dist - ry * s) / dist) if dist else 0
    ex, ey = hx + (cx - hx) * t, hy + (cy - hy) * t
    out = '<path d="M%.1f %.1f L%.1f %.1f" stroke="%s" stroke-width="%.1f" stroke-linecap="round"/>' % (hx, hy, ex, ey, NAVY, 6.5 * s)
    out += '<g transform="translate(%.1f %.1f) rotate(%.1f)">' % (cx, cy, ang)
    out += '<ellipse rx="%.1f" ry="%.1f" fill="#2A6FB8" stroke="#C8E64A" stroke-width="%.1f"/>' % (rx * s, ry * s, 3.2 * s)
    holes = [(-6, -9), (0, -9), (6, -9), (-9, -2), (-3, -2), (3, -2), (9, -2), (-6, 5), (0, 5), (6, 5), (0, 12)]
    for hxo, hyo in holes:
        out += '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#F4F6F1" opacity=".75"/>' % (hxo * s * rx / 17, hyo * s * ry / 22, 1.6 * s)
    out += '</g>'
    return out


def head(c, o, facing=1, front=False):
    x, y = P(c, o)
    s = o[2]
    r = 15 * s
    dirx = (-1 if o[3] else 1) * facing
    out = '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s"/>' % (x, y, r, SKIN)
    if front:
        out += ('<path d="M%.1f %.1f A%.1f %.1f 0 0 1 %.1f %.1f Q%.1f %.1f %.1f %.1f Z" fill="%s"/>'
                % (x - r, y - 1 * s, r, r, x + r, y - 1 * s, x, y - r * 0.55, x - r, y - 1 * s, HAIR))
        out += '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="%.1f" fill="#C8E64A"/>' % (x - r, y - r * 0.62, 2 * r, 4.2 * s, 2 * s)
    else:
        # capelli sul retro e in alto
        bx = x - dirx * r
        out += ('<path d="M%.1f %.1f A%.1f %.1f 0 0 %d %.1f %.1f Q%.1f %.1f %.1f %.1f Z" fill="%s"/>'
                % (x + dirx * r * 0.6, y - r * 0.8, r, r, 0 if dirx > 0 else 1, bx + dirx * 1 * s, y + r * 0.35,
                   x - dirx * r * 0.1, y - r * 0.1, x + dirx * r * 0.6, y - r * 0.8, HAIR))
        out += ('<path d="M%.1f %.1f L%.1f %.1f" stroke="#C8E64A" stroke-width="%.1f" stroke-linecap="round"/>'
                % (x - dirx * r * 0.95, y - r * 0.35, x + dirx * r * 0.75, y - r * 0.72, 4 * s))
        out += '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s"/>' % (x + dirx * r * 0.55, y - r * 0.05, 1.8 * s, NAVY)
    return out


def player(pose, o, shirt='#1F5C9E', front=False, facing=1):
    s = o[2]
    out = []
    ox, oy = o[0], o[1]
    out.append('<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#0F1B2D" opacity=".14"/>' % (ox, oy + 2 * s, 46 * s, 7 * s))
    back_leg, front_leg = pose['legs']
    back_arm, front_arm = pose['arms']
    neck, hip = pose['neck'], pose['hip']
    # gamba dietro
    out.append(line(back_leg, SKIN_BACK if not front else SKIN, 17, o))
    out.append(shoe(back_leg[-1], o, facing=pose.get('back_foot_dir', 1)))
    out.append(line(back_leg[:2], SHORTS, 25, o) if False else '')
    # braccio dietro
    if back_arm:
        out.append(line(back_arm, SKIN_BACK if not front else SKIN, 12.5, o))
        out.append(circle(back_arm[-1], 6, SKIN_BACK if not front else SKIN, o))
    # pantaloncini
    for leg in (back_leg, front_leg):
        out.append(line([leg[0], lerp(leg[0], leg[1], 0.55)], SHORTS, 26 if not front else 24, o))
    out.append(circle(hip, 15 if not front else 22, SHORTS, o))
    # busto
    out.append(line([neck, lerp(neck, hip, pose.get('torso_len', 0.88))], shirt, pose.get('torso_w', 36), o))
    # gamba davanti
    out.append(line([lerp(front_leg[0], front_leg[1], 0.5)] + front_leg[1:], SKIN, 17, o))
    out.append(line([front_leg[0], lerp(front_leg[0], front_leg[1], 0.55)], SHORTS, 26 if not front else 24, o))
    out.append(shoe(front_leg[-1], o, facing=pose.get('front_foot_dir', 1)))
    arm = []
    arm.append(line(front_arm, SKIN, 12.5, o))
    arm.append(line([front_arm[0], lerp(front_arm[0], front_arm[1], 0.45)], shirt, 17, o))
    arm.append(racket(pose['racket'][0], pose['racket'][1], o))
    arm.append(circle(front_arm[-1], 6.5, SKIN, o))
    if pose.get('arm_first'):
        out.extend(arm)
        out.append(head(pose['head'], o, front=front))
    else:
        out.append(head(pose['head'], o, front=front))
        out.extend(arm)
    if front and back_arm:
        out.append(line([back_arm[0], lerp(back_arm[0], back_arm[1], 0.45)], shirt, 17, o))
        out.append(circle(back_arm[-1], 6.5, SKIN, o))
    return '<g>' + ''.join(out) + '</g>'


# Pose (coordinate locali: piedi a y=0, altezza ~180, rivolto a destra)
FRONT_READY = {
    'head': (0, -166), 'neck': (0, -148), 'hip': (0, -100), 'torso_w': 40, 'torso_len': 0.7,
    'legs': [[(-10, -96), (-26, -50), (-30, 0)], [(10, -96), (26, -50), (30, 0)]],
    'arms': [[(-17, -142), (-32, -116), (-6, -100)], [(17, -142), (32, -116), (6, -100)]],
    'racket': [(0, -100), (0, -127)],
    'back_foot_dir': 0, 'front_foot_dir': 0,
}

SIDE_SMASH = {
    'head': (12, -168), 'neck': (2, -150), 'hip': (-4, -92), 'arm_first': True,
    'legs': [[(-4, -92), (-18, -48), (-30, 0)], [(-4, -92), (16, -50), (22, 0)]],
    'arms': [[(4, -142), (26, -126), (44, -140)], [(-6, -144), (-12, -192), (18, -232)]],
    'racket': [(18, -232), (34, -270)],
}

SIDE_GROUND = {
    'head': (6, -164), 'neck': (2, -146), 'hip': (-6, -88),
    'legs': [[(-6, -88), (-26, -46), (-38, 0)], [(-6, -88), (16, -48), (26, 0)]],
    'arms': [[(0, -140), (18, -124), (30, -132)], [(2, -140), (18, -110), (34, -94)]],
    'racket': [(34, -94), (64, -98)],
}

SIDE_NET_UP = {
    'head': (2, -170), 'neck': (0, -152), 'hip': (-2, -92),
    'legs': [[(-2, -92), (-16, -48), (-24, 0)], [(-2, -92), (14, -48), (20, 0)]],
    'arms': [[(-2, -146), (18, -128), (30, -140)], [(2, -146), (10, -190), (14, -228)]],
    'racket': [(14, -228), (18, -266)],
}


def fig_ready():
    o = (150, 322, 1.6, False)
    body = player(FRONT_READY, o, shirt='#1F5C9E', front=True)
    return '''<svg viewBox="0 0 470 360" role="img" aria-labelledby="r1t">
            <title id="r1t">Giocatore visto di fronte in posizione di attesa: piedi alla larghezza delle spalle, ginocchia flesse, racchetta alta davanti al petto.</title>
            <line x1="20" y1="326" x2="450" y2="326" stroke="#DCE3D5" stroke-width="3"/>
            %s
            <g stroke="#1F5C9E" stroke-width="2">
              <line x1="182" y1="112" x2="236" y2="78"/>
              <line x1="198" y1="244" x2="236" y2="226"/>
              <line x1="204" y1="318" x2="236" y2="290"/>
            </g>
            <line x1="102" y1="338" x2="198" y2="338" stroke="#E8622A" stroke-width="3"/>
            <text x="240" y="74" class="svg-label mid b">Racchetta alta,</text>
            <text x="240" y="96" class="svg-label mid">davanti al petto</text>
            <text x="240" y="230" class="svg-label mid b">Ginocchia flesse</text>
            <text x="240" y="290" class="svg-label mid b">Peso sugli avampiedi</text>
            <text x="150" y="358" class="svg-label" text-anchor="middle" style="fill:#B8430F">piedi alla larghezza delle spalle</text>
          </svg>''' % body


def fig_heights():
    o = (120, 352, 1.12, False)
    body = player(SIDE_SMASH, o, shirt='#1F5C9E')
    # centro racchetta locale (46,-268) -> y = 352-300 = 52
    rows = [(52, '#E8622A', 'Smash'), (124, '#1F5C9E', 'Bandeja · víbora'), (200, '#5E7A00', 'Volée'),
            (244, '#0F1B2D', 'Diritto · rovescio'), (284, '#7D93AB', 'Pallonetto · chiquita')]
    g = ''
    for y, c, t in rows:
        g += '<line x1="222" y1="%d" x2="330" y2="%d" stroke="%s" stroke-width="2" stroke-dasharray="5 5"/>' % (y, y, c)
        g += '<circle cx="222" cy="%d" r="9" fill="%s"/>' % (y, c)
        g += '<text x="338" y="%d" class="svg-label big b">%s</text>' % (y + 8, t)
    return '''<svg viewBox="0 0 600 380" role="img" aria-labelledby="h1t">
          <title id="h1t">Giocatore di profilo che colpisce sopra la testa; accanto, l’altezza del punto d’impatto per i diversi colpi, dal più alto al più basso: smash, bandeja e víbora, volée, diritto e rovescio, pallonetto e chiquita.</title>
          <line x1="20" y1="354" x2="580" y2="354" stroke="#DCE3D5" stroke-width="3"/>
          %s
          %s
        </svg>''' % (body, g)


def fig_traj():
    you = player(SIDE_GROUND, (110, 230, 0.52, False), shirt='#7FA70A')
    friend = player(SIDE_NET_UP, (470, 230, 0.52, True), shirt='#E8622A')
    return '''<svg viewBox="0 0 800 275" role="img" aria-labelledby="t1t">
          <title id="t1t">Vista laterale del campo. Dal fondo partono tre traiettorie: il diritto, teso, rimbalza prima del vetro; il pallonetto passa alto sopra l’avversario a rete e cade in fondo; la chiquita passa bassa sulla rete e scende ai piedi dell’avversario.</title>
          <line x1="20" y1="230" x2="780" y2="230" stroke="#5A6F8A" stroke-width="3"/>
          <rect x="34" y="122" width="8" height="108" fill="#BFE3F2"/>
          <rect x="758" y="122" width="8" height="108" fill="#BFE3F2"/>
          <line x1="38" y1="86" x2="38" y2="122" stroke="#9DB0C4" stroke-width="3" stroke-dasharray="4 5"/>
          <line x1="762" y1="86" x2="762" y2="122" stroke="#9DB0C4" stroke-width="3" stroke-dasharray="4 5"/>
          <line x1="400" y1="198" x2="400" y2="230" stroke="#F4F6F1" stroke-width="5"/>
          %s
          %s
          <path class="draw" pathLength="1" d="M146 180 Q 380 150 620 230 Q 700 196 755 180" stroke="#7FB2F0" stroke-width="5" fill="none"/>
          <path class="draw d2" pathLength="1" d="M146 184 Q 420 -110 690 230" stroke="#FF9A68" stroke-width="5" fill="none"/>
          <path class="draw d3" pathLength="1" d="M146 188 Q 330 120 500 230" stroke="#C8E64A" stroke-width="5" fill="none"/>
          <text x="110" y="264" class="svg-label light big" text-anchor="middle">Tu</text>
          <text x="470" y="264" class="svg-label light big" text-anchor="middle">Amico a rete</text>
        </svg>''' % (you, friend)


def fig_glass():
    me = player(SIDE_GROUND, (392, 230, 0.52, False), shirt='#7FA70A')
    return '''<svg viewBox="0 0 600 290" role="img" aria-labelledby="t2t">
          <title id="t2t">Uscita di parete vista di lato: la palla rimbalza a terra, sbatte sul vetro di fondo e torna verso di te; la colpisci mentre scende, all’altezza della vita, stando a 1,5–2 metri dal vetro.</title>
          <line x1="20" y1="230" x2="580" y2="230" stroke="#5A6F8A" stroke-width="3"/>
          <rect x="540" y="122" width="10" height="108" fill="#BFE3F2"/>
          <path d="M40 70 Q 300 30 470 230 Q 505 160 540 150 Q 480 130 430 182" stroke="#FFE45C" stroke-width="3" stroke-dasharray="8 8" fill="none" opacity=".7"/>
          <circle cx="470" cy="226" r="8" fill="none" stroke="#FFE45C" stroke-width="3"/>
          %s
          <circle cx="430" cy="182" r="17" fill="none" stroke="#C8E64A" stroke-width="3"/>
          <circle r="8" fill="#FFE45C" stroke="#0F1B2D" stroke-width="2" class="anim-ball">
            <animateMotion dur="3.4s" repeatCount="indefinite" path="M40 70 Q 300 30 470 230 Q 505 160 540 150 Q 480 130 430 182"/>
          </circle>
          <line x1="392" y1="250" x2="540" y2="250" stroke="#F4F6F1" stroke-width="2"/>
          <text x="466" y="278" class="svg-label light mid" text-anchor="middle">1,5–2 m</text>
          <text x="486" y="212" class="svg-label light mid" text-anchor="start">1</text>
          <text x="528" y="138" class="svg-label light mid" text-anchor="end">2</text>
          <text x="250" y="174" class="svg-label light mid">3 · colpisci qui</text>
        </svg>''' % me


def replace_svg(html, label_id, new):
    pat = re.compile(r'<svg viewBox="[^"]*" role="img" aria-labelledby="%s">.*?</svg>' % label_id, re.S)
    html2, n = pat.subn(lambda m: new, html)
    if n != 1:
        sys.exit('svg %s non trovato' % label_id)
    return html2


if __name__ == '__main__':
    path = sys.argv[1]
    html = open(path, encoding='utf-8').read()
    html = replace_svg(html, 'r1t', fig_ready())
    html = replace_svg(html, 'h1t', fig_heights())
    html = replace_svg(html, 't1t', fig_traj())
    html = replace_svg(html, 't2t', fig_glass())
    open(path, 'w', encoding='utf-8').write(html)
    print('ok')
