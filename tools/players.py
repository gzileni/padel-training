"""Genera le figure SVG dei giocatori (stile illustrazione piatta) e le inserisce in index.html."""
import math
import re
import sys

SKIN = '#EBB68E'
SKIN_BACK = '#CC9169'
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


def shade(hexc, f):
    hexc = hexc.lstrip('#')
    r, g, b = int(hexc[0:2], 16), int(hexc[2:4], 16), int(hexc[4:6], 16)
    return '#%02X%02X%02X' % (int(r * f), int(g * f), int(b * f))


def capsule(a, r1, b, r2, color, o, opacity=None):
    """Segmento affusolato tra due punti (coordinate locali) con raggi diversi."""
    (ax, ay), (bx, by) = P(a, o), P(b, o)
    s = o[2]
    r1, r2 = r1 * s, r2 * s
    dx, dy = bx - ax, by - ay
    L = math.hypot(dx, dy) or 1
    nx, ny = -dy / L, dx / L
    op = ' opacity="%.2f"' % opacity if opacity is not None else ''
    pts = [(ax + nx * r1, ay + ny * r1), (bx + nx * r2, by + ny * r2), (bx - nx * r2, by - ny * r2), (ax - nx * r1, ay - ny * r1)]
    out = '<polygon points="%s" fill="%s"%s/>' % (' '.join('%.1f,%.1f' % q for q in pts), color, op)
    out += '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s"%s/>' % (ax, ay, r1, color, op)
    out += '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s"%s/>' % (bx, by, r2, color, op)
    return out


def chain(pts, color, o):
    return ''.join(capsule(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], color, o) for i in range(len(pts) - 1))


def leg(lg, skin, shorts, o, dirx):
    hip, knee, foot = lg
    ankle = (foot[0], foot[1] - 9)
    calf = lerp(knee, ankle, 0.3)
    calf = (calf[0] - 1.5 * dirx, calf[1])
    out = chain([(hip, 11.5), (knee, 7.5), (calf, 8.2), (ankle, 4.4)], skin, o)
    # calzino
    out += capsule((ankle[0], ankle[1] - 3), 4.6, (ankle[0], ankle[1] + 2), 4.6, '#F4F6F1', o)
    # scarpa
    if dirx == 0:
        heel, toe = (foot[0] - 8, foot[1] - 5), (foot[0] + 8, foot[1] - 5)
        dirx = 1
    else:
        heel = (foot[0] - 7 * dirx, foot[1] - 5)
        toe = (foot[0] + 11 * dirx, foot[1] - 4.5)
    out += capsule(heel, 5.8, toe, 5.2, '#F4F6F1', o)
    out += capsule((heel[0], foot[1] - 1.6), 2.4, (toe[0] + 1.5 * dirx, foot[1] - 1.6), 2.2, NAVY, o)
    out += capsule((foot[0] - 2 * dirx, foot[1] - 7.5), 1.6, (foot[0] + 5 * dirx, foot[1] - 5.5), 1.6, '#C8E64A', o)
    # pantaloncini sulla coscia
    out += capsule(hip, 13.5, lerp(hip, knee, 0.5), 11.5, shorts, o)
    return out


def arm(ar, skin, shirt, o):
    sh, el, wr = ar
    out = chain([(sh, 6.6), (el, 5.0), (wr, 3.9)], skin, o)
    out += capsule(sh, 8.6, lerp(sh, el, 0.42), 7.4, shirt, o)
    out += circle(wr, 5.2, skin, o)
    return out


def head_side(c, o):
    s = o[2]
    dirx = -1 if o[3] else 1
    x, y = c
    out = ''
    out += circle((x, y + 10), 5.2, SKIN_BACK, o)  # collo
    out += circle((x - 3 * dirx, y - 3), 14.8, HAIR, o)  # capelli
    out += circle((x + 1.5 * dirx, y + 1.5), 13.2, SKIN, o)  # viso
    out += circle((x + 13.3 * dirx, y + 1.5), 3.0, SKIN, o)  # naso
    out += circle((x - 3.5 * dirx, y + 1.5), 3.2, SKIN_BACK, o)  # orecchio
    out += circle((x + 7.5 * dirx, y - 1.5), 1.5, NAVY, o)  # occhio
    out += capsule((x - 13 * dirx, y - 4), 2.4, (x + 11 * dirx, y - 9.5), 2.4, '#C8E64A', o)  # fascia
    return out


def head_front(c, o):
    x, y = c
    out = ''
    out += capsule((x, y + 8), 5.5, (x, y + 16), 5.5, SKIN_BACK, o)
    out += circle((x, y - 3), 15, HAIR, o)
    out += circle((x - 14, y + 2), 3.2, SKIN_BACK, o) + circle((x + 14, y + 2), 3.2, SKIN_BACK, o)
    out += '<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="%s"/>' % (P((x, y + 2), o) + (13 * o[2], 14.5 * o[2], SKIN))
    out += capsule((x - 13.5, y - 6), 2.6, (x + 13.5, y - 6), 2.6, '#C8E64A', o)
    out += circle((x - 5, y + 2), 1.5, NAVY, o) + circle((x + 5, y + 2), 1.5, NAVY, o)
    out += capsule((x - 3, y + 9), 0.9, (x + 3, y + 9), 0.9, SKIN_BACK, o)
    return out


def player(pose, o, shirt='#1F5C9E', front=False, facing=1):
    s = o[2]
    out = []
    ox, oy = o[0], o[1]
    dirx = 0 if front else 1
    out.append('<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#0F1B2D" opacity=".16"/>' % (ox, oy + 2 * s, 48 * s, 6.5 * s))
    back_leg, front_leg = pose['legs']
    back_arm, front_arm = pose['arms']
    neck, hip = pose['neck'], pose['hip']
    shirt_d = shade(shirt, 0.78)
    shorts_d = '#1B2B44'
    if front:
        out.append(leg(back_leg, SKIN, SHORTS, o, 0))
        out.append(leg(front_leg, SKIN, SHORTS, o, 0))
        out.append(capsule((back_leg[0][0], hip[1] - 4), 13, (front_leg[0][0], hip[1] - 4), 13, SHORTS, o))
        # busto: spalle larghe, vita stretta
        lsh, rsh = back_arm[0], front_arm[0]
        out.append(chain([(neck, 17), (lerp(neck, hip, 0.45), 20), (lerp(neck, hip, 0.8), 17)], shirt, o))
        out.append(capsule(lsh, 9, rsh, 9, shirt, o))
        out.append(capsule((neck[0], neck[1] + 2), 4.5, (neck[0], neck[1] + 14), 2, shirt_d, o))
        out.append(head_front(pose['head'], o))
        out.append(arm(back_arm, SKIN, shirt, o))
        out.append(arm(front_arm, SKIN, shirt, o))
        out.append(racket(pose['racket'][0], pose['racket'][1], o))
        out.append(circle(back_arm[-1], 5.4, SKIN, o) + circle(front_arm[-1], 5.4, SKIN, o))
        return '<g>' + ''.join(out) + '</g>'
    # profilo
    out.append(leg(back_leg, SKIN_BACK, shorts_d, o, 1))
    if back_arm:
        out.append(arm(back_arm, SKIN_BACK, shirt_d, o))
    waist = lerp(neck, hip, 0.9)
    chest = lerp(neck, hip, 0.32)
    chest = (chest[0] + 3, chest[1])
    out.append(chain([(neck, 13), (chest, 16.5), (waist, 14)], shirt, o))
    out.append(capsule((neck[0] - 7, neck[1] + 4), 4, (waist[0] - 8, waist[1]), 4.5, shirt_d, o))
    out.append(capsule(hip, 15, lerp(hip, front_leg[1], 0.15), 14, SHORTS, o))
    out.append(leg(front_leg, SKIN, SHORTS, o, 1))
    armg = arm(front_arm, SKIN, shirt, o) + racket(pose['racket'][0], pose['racket'][1], o) + circle(front_arm[-1], 5.4, SKIN, o)
    if pose.get('arm_first'):
        out.append(armg)
        out.append(head_side(pose['head'], o))
    else:
        out.append(head_side(pose['head'], o))
        out.append(armg)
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
    base = path.rsplit('/', 1)[0] if '/' in path else '.'
    html = open(path, encoding='utf-8').read()
    open(base + '/assets/fig/attesa.svg', 'w', encoding='utf-8').write(fig_ready())
    open(base + '/assets/fig/altezze.svg', 'w', encoding='utf-8').write(fig_heights())
    html = replace_svg(html, 't1t', fig_traj())
    html = replace_svg(html, 't2t', fig_glass())
    open(path, 'w', encoding='utf-8').write(html)
    print('ok')
