#!/usr/bin/env python3
"""Draws the covers: python3 tools/book/cover.py front | front-vol1 | vol1|vol2|vol3|short PAGES [amazon]. build.py calls it.
Sizes from https://kdp.amazon.com/en_US/help/topic/G201953020 (read 30 December 2026): .125 in bleed, white paper .002252 in a page."""
import html, os, sys, tempfile
from build import AUTHOR, ROOT, OUT, TITLE, css, read
TINT = dict(blue='#2456FF', red='#FF4B26', yellow='#FFC300', green='#00A56A', pink='#FF8FCB', ink='#141414', paper='#F5F5F2', label='#141414', ground='#F5F5F2')  # the hardcover swaps label and ground
STYLE = f'''*{{box-sizing:border-box}} body{{margin:0;font-family:Archivo;color:{TINT['ink']}}}
.wrap{{position:relative;background:{TINT['paper']};overflow:hidden}} .front,.back,.spine{{position:absolute;top:.125in;height:10in}}
.front,.back{{width:7in;padding:.7in}} .front svg{{width:2.6in;height:auto;display:block}}
h1{{font-family:"Archivo Head";font-weight:850;font-size:53pt;line-height:.98;letter-spacing:-.02em;margin:.55in 0 .22in;border:0;padding:0}} .sub{{font-size:15.5pt;line-height:1.3;width:4.8in;margin:0}} .vol{{position:absolute;left:.7in;bottom:.42in;font-weight:700;font-size:13pt;border:0;margin:0;padding:0}}
.spine div{{position:absolute;white-space:nowrap;font-family:"Archivo Head";font-weight:850;font-size:17pt;line-height:1;transform-origin:0 0;transform:rotate(90deg);top:.5in}} .spine em{{font:700 12pt Archivo;margin-left:.35in}}
.back h2{{font-size:25pt;line-height:1.1;margin:0 0 .25in}} .back p{{font-size:12.5pt;line-height:1.45;width:5.4in;margin:0 0 11pt}} .by{{font-weight:700;font-size:14pt;margin:12pt 0 0}} .qr{{position:absolute;left:.7in;top:8.52in;margin:0}} .qr svg{{width:1.05in;height:1.05in;display:block;float:none;margin:0}} .qr p{{position:absolute;left:1.25in;top:.32in;width:2.4in;height:auto;padding:0;margin:0}} .who{{position:absolute;left:.7in;top:4.85in}} .who img{{width:1.9in;height:1.9in;display:block;border:2.5pt solid {TINT['ink']};border-radius:9pt;margin:0}} .who p{{position:absolute;left:2.15in;top:.62in;width:3.6in}} .map{{position:absolute;top:0;left:0}} .map text{{font:700 13.5px Archivo;fill:{TINT['ink']}}} .who svg{{position:absolute;left:2.15in;top:.7in}} .amazon .who p{{top:.06in}} .back .code{{position:absolute;right:.375in;bottom:.375in;width:2in;height:1.2in;background:#fff}}'''

def road(pts, r=46):
    """A transit line: straight pieces with round corners, like the map on the homepage."""
    d = f'M{pts[0][0]} {pts[0][1]}'
    for (ax, ay), (bx, by), (cx, cy) in zip(pts, pts[1:], pts[2:]):
        def near(x, y): n = ((x - bx) ** 2 + (y - by) ** 2) ** .5; k = min(r, n / 2) / n; return bx + (x - bx) * k, by + (y - by) * k
        (px, py), (qx, qy) = near(ax, ay), near(cx, cy); d += f'L{px:.1f} {py:.1f}Q{bx} {by} {qx:.1f} {qy:.1f}'
    return d + f'L{pts[-1][0]} {pts[-1][1]}'
def lines(left, w, h, kind='front'):
    """The homepage's map, redrawn for a tall page. 100 units are an inch; left is where the front cover starts."""
    L, R = -left - 20, 740
    way = [('green', [(369, 1040), (369, 590), (455, 504), (R, 504)]), ('pink', [(391, 700), (391, 800), (489, 898), (R, 898)]), ('blue', [(L, 780), (212, 780), (320, 672), (450, 672), (532, 590), (R, 590)]), ('red', [(L, 802), (212, 802), (320, 694), (R, 694)]), ('yellow', [(L, 824), (212, 824), (320, 716), (450, 716), (535, 801), (R, 801)])]
    names = dict(front='Go Bash HTML JavaScript Python SQL C# GDScript Rust Swift C Assembly', vol1='Binary Internet HTML JavaScript Python SQL PHP TypeScript Networks Compilers Git Debugging', vol2='Go Java Swift Kotlin R Data C# GDScript Dart Flutter Bash Servers', vol3='Rust Unity React Next.js C++ Unreal Django Laravel PyTorch NumPy C Assembly')[kind].split()
    spot = [(520, 504, 0, -20), (620, 504, 0, -20), (562, 590, 0, 32), (638, 590, 0, 32), (510, 694, 0, -20), (610, 694, 0, -20), (562, 801, 0, 32), (638, 801, 0, 32), (530, 898, 0, 32), (630, 898, 0, 32), (369, 850, -24, 5), (369, 925, -24, 5)]
    stop = [(x, y, t, dx, dy) for (x, y, dx, dy), t in zip(spot, names)]
    g = ''.join(f'<path d="{road(p)}" fill="none" stroke="{TINT[c]}" stroke-width="22.5"/>' for c, p in way)
    g += f'<rect x="346" y="652" width="68" height="84" rx="34" fill="#fff" stroke="{TINT["ink"]}" stroke-width="9"/>'
    g += ''.join(f'<circle cx="{x}" cy="{y}" r="8.5" fill="#fff" stroke="{TINT["ink"]}" stroke-width="4.5"/><text x="{x + dx}" y="{y + dy}" font-family="Archivo" font-weight="700" font-size="14.5" text-anchor="{"end" if dx else "middle"}">{t}</text>' for x, y, t, dx, dy in stop)
    return f'<svg class="map" viewBox="{-left} {-(h - 1000) / 2} {w} {h}" style="width:{w / 100}in;height:{h / 100}in">{g}</svg>'
# Each book has its own map, its own line colour and its own number, like the lines of one city. The complete edition keeps the homepage's map.
MARK = {'vol1': ('yellow', '1'), 'vol2': ('red', '2'), 'vol3': ('green', '3'), 'short': ('pink', 'Short')}
W = 24
def way(c, pts, w=W, r=46): return f'<path d="{road(pts, r)}" fill="none" stroke="{TINT[c]}" stroke-width="{w}"/>'
def text(x, y, t, anchor='middle', size=17, turn=0, ink='label'): return f'<text x="{x:.1f}" y="{y:.1f}" font-family="Archivo" font-weight="700" font-size="{size}" style="font-size:{size}px;fill:{TINT.get(ink, ink)}" text-anchor="{anchor}"{f" transform=\"rotate({turn} {x:.1f} {y:.1f})\"" if turn else ""}>{t}</text>'
def stop(x, y, t='', dx=0, dy=-24, r=9.5):
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="#fff" stroke="{TINT["ink"]}" stroke-width="5"/>' + (text(x + dx, y + dy, t, 'start' if dx > 0 else 'end' if dx < 0 else 'middle') if t else '')
def hub(x, y, w, h): return f'<rect x="{x - w / 2}" y="{y - h / 2}" width="{w}" height="{h}" rx="{min(w, h) / 2}" fill="#fff" stroke="{TINT["ink"]}" stroke-width="9"/>'

def map1(L, R):
    """One line starts on the back. On the front it splits."""
    g = way('green', [(205, 690), (205, 640), (325, 520), (R, 520)]) + way('blue', [(205, 676), (262, 676), (332, 606), (R, 606)]) + way('red', [(205, 700), (R, 700)]) + way('pink', [(205, 724), (285, 724), (355, 794), (R, 794)])
    g += way('yellow', [(L + 117 if L < -100 else L, 802), (105, 802), (205, 702)], r=60) + hub(205, 700, 66, 104)
    g += ''.join(stop(x, 520, t) for x, t in ((410, 'SQL'), (560, 'PHP'))) + ''.join(stop(x, 606, t) for x, t in ((386, 'HTML'), (447, 'CSS'), (529, 'JavaScript'), (634, 'TypeScript')))
    g += ''.join(stop(x, 700, t) for x, t in ((405, 'Python'), (510, 'Files'), (620, 'Classes'))) + ''.join(stop(x, 794, t, dy=36) for x, t in ((400, 'Statistics'), (520, 'Markov'), (620, 'AI')))
    return g + (stop(L + 117, 802, r=14) + text(L + 103, 772, 'Start here', 'start') if L < -100 else '')
def map2(L, R):
    """A circle line. Nine languages, and the places they take you."""
    from math import cos, sin, radians; cx, cy, r = 385, 778, 164; at = lambda d: (cx + r * cos(radians(d)), cy + r * sin(radians(d))); x = cx + (r * r - 104 * 104) ** .5
    g = way('blue', [(L, cy - W), (395, cy - W), (475, cy - 104), (R, cy - 104)]) + way('green', [(L, cy), (R, cy)]) + way('yellow', [(L, cy + W), (395, cy + W), (475, cy + 104), (R, cy + 104)])
    g += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{TINT["red"]}" stroke-width="{W}"/>' + hub(cx - r, cy, 60, 104)
    for d, t, dx, dy in ((-138, 'Bash', -22, -8), (-105, 'R', 0, -26), (-72, 'Go', 0, -26), (0, 'Java', 20, -22), (72, 'C#', 0, 38), (105, 'Dart', 0, 38), (138, 'Kotlin', -22, 20)): g += stop(*at(d), t, dx, dy)
    g += stop(x, cy - 104, 'Swift', 14, -24) + stop(x, cy + 104, 'GDScript', 12, 38)
    return g + stop(652, cy - 104, 'Apps', 0, 36) + stop(652, cy, 'Servers', 0, 36) + stop(652, cy + 104, 'Games', 0, -24)
def map3(L, R):
    """Rings around the core. The line goes straight through to the machine."""
    cx, cy = 440, 802; ring = [('red', 'Fields', 292), ('yellow', 'Frameworks', 242), ('blue', 'C++', 192), ('pink', 'Rust', 142), ('green', 'C', 92)]
    g = ''.join(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{TINT[c]}" stroke-width="36"/>' + text(cx, cy - r + 6.5, t, size=19, ink='#fff' if c == 'blue' else 'ink') for c, t, r in ring)
    g += f'<path d="M{L} {cy}H{cx}" stroke="{TINT["ground"]}" stroke-width="{W + 14}"/><path d="M{L} {cy}H{cx}" stroke="{TINT["green"]}" stroke-width="{W}"/>' + ''.join(stop(cx - r, cy) for _, _, r in ring)
    return g + f'<circle cx="{cx}" cy="{cy}" r="52" fill="#fff" stroke="{TINT["ink"]}" stroke-width="9"/>' + text(cx, cy + 6, 'Assembly', size=17, ink='ink')
def mapshort(L, R):
    """The express: no bends, and it stops only where it must."""
    ys = [717 + i * W for i in range(5)]; g = ''.join(f'<path d="M{L} {y}H{R}" stroke="{TINT[c]}" stroke-width="{W + .4}"/>' for y, c in zip(ys, ('pink', 'blue', 'red', 'yellow', 'green')))
    for x, t in ((95, 'Languages'), (215, 'Computers'), (335, 'AI'), (455, 'Frameworks'), (575, 'Fields')): g += hub(x, 765, 40, 134) + text(x + 4, 678, t, 'start', 27, -45)
    return g
MAPS = {'vol1': map1, 'vol2': map2, 'vol3': map3, 'short': mapshort}
def sign(kind, x, y, k=1):
    """The line's sign: a number in its colour."""
    c, t = MARK[kind]; w = 132 if len(t) > 1 else 88; size = 27 if len(t) > 1 else 54
    return f'<g transform="translate({x} {y}) scale({k})"><rect x="{-w if len(t) > 1 else -w / 2}" y="-44" width="{w}" height="88" rx="44" fill="{TINT[c]}"/><text x="{-w / 2 if len(t) > 1 else 0}" y="{size * .36:.1f}" font-family="Archivo Head" font-weight="850" font-size="{size}" style="font-size:{size}px;fill:{TINT["ink"]}" text-anchor="middle">{t}</text></g>'
def picture(kind, left, w, h, spine=0):
    """100 units are an inch; the front cover starts at 0, the spine lies left of it."""
    g = MAPS[kind](-left - 20, 740) + (sign('short', 630, 92) if kind == 'short' else sign(kind, 586, 92)) + (sign(kind, -spine / 2, 925, .85) if spine > 90 else '')
    return f'<svg class="map" viewBox="{-left} {-(h - 1000) / 2} {w} {h}" style="width:{w / 100}in;height:{h / 100}in">{g}</svg>'
def front(x, vol, sub='Nineteen languages, from your first program to a finished project'): return f'<div class="front" style="left:{x}in">{read("assets/logo/logo-on-light.svg")}<h1>{"<br>".join(["Get to the", "Core of", "Programming"])}</h1><p class="sub">{sub}</p><p class="by">{AUTHOR}</p><p class="vol">{vol}</p></div>'
BACK = {'short': ('What you look up, on two or three pages.', ['Nineteen languages, each with the parts you type every day, one complete program and three mistakes to avoid.', 'Then computers, statistics, AI, 24 frameworks and 20 fields: what each is for, what to learn, and what to skip.', 'The full book explains why. This one sits next to the keyboard.']),
        'vol1': ('Start with one line. End with something that works.', ['This volume begins at zero: what a computer does, how to keep your work safe, and how to choose a first language.', 'Then six languages with exercises and full answers: Python, JavaScript, HTML and CSS, TypeScript, SQL and PHP.', 'It ends with chance, statistics and AI: you build a Markov chain, a neural network and a small language model yourself.', 'Every output in the lessons came from running the program beside it.']),
        'vol2': ('Something that runs. On your phone, too.', ['Nine languages, each from the first program to a finished project.', 'Bash for the terminal and R for data. Go, Java and C# for servers. Swift, Kotlin and Dart for apps. GDScript for games.', 'Every output in the lessons came from running the program beside it.']),
        'vol3': ('Closer to the machine. Closer to the job.', ['Rust, C, C++ and Assembly, each from the first program to a finished project.', 'Then 24 frameworks and 20 fields, with what to learn now, what can wait, and what to skip.', 'Every output in the lessons came from running the program beside it.'])}
SUB = {'short': 'The short version: what you look up while you work', 'vol1': 'First steps, Python, the web, SQL and AI', 'vol2': 'Tools, data, servers, apps and games', 'vol3': 'Close to the machine, frameworks and fields'}

def binary(word='LearnKernel'):
    """Each letter as its eight binary digits, top to bottom, ending in the letter itself. Bands as wide and coloured as the lines above."""
    n = len(word); step = 200 / n; row = 11.6; y = 0; g = ''
    for c, rows, ink in (('blue', 3, '#fff'), ('red', 3, TINT['ink']), ('yellow', 2, TINT['ink'])):
        g += f'<rect x="0" y="{y * row}" width="200" height="{rows * row + .3}" fill="{TINT[c]}"/>'
        g += ''.join(f'<text x="{(i + .5) * step:.2f}" y="{(r + .5) * row + 3.6:.2f}" font-family="Geist Mono" font-weight="700" font-size="10.4" fill="{ink}" style="fill:{ink}" text-anchor="middle">{ord(ch):08b}'.replace(f'{ord(ch):08b}', f'{ord(ch):08b}'[r]) + '</text>' for r in range(y, y + rows) for i, ch in enumerate(word)); y += rows
    g += ''.join(f'<text x="{(i + .5) * step:.2f}" y="112.5" font-family="Archivo Head" font-weight="850" font-size="18" style="fill:{TINT["label"]}" text-anchor="middle">{ch}</text>' for i, ch in enumerate(word))
    return f'<svg viewBox="0 0 200 120" style="width:2in;height:1.2in;display:block">{g}</svg>'

def draw(kind, pages=0, amazon=False):
    """amazon: their barcode is printed bottom right on the back, so the binary moves next to the photo."""
    import weasyprint
    name = lambda k: 'The short version' if k == 'short' else f'Volume {k[-1]}'
    if kind.startswith('front'):  # front, or front-vol1 and so on: one page, no bleed
        k = kind[6:]; w, h, inner = 7, 10, f'<div class="wrap" style="width:7in;height:10in">{picture(k, 0, 700, 1000) if k else lines(0, 700, 1000)}<div style="position:absolute;top:-.125in;left:0">{front(0, name(k) if k and k != "short" else "", *([SUB[k]] if k else []))}</div></div>'
    else:
        s = pages * .002252; w, h = 14.25 + s, 10.25; vol = name(kind); t, ps = BACK[kind]
        inner = f'<div class="wrap{" amazon" if amazon else ""}" style="width:{w}in;height:{h}in">{picture(kind, 712.5 + s * 100, w * 100, 1025, s * 100)}<div class="back" style="left:.125in"><h2>{t}</h2>{"".join(f"<p>{p}</p>" for p in ps)}<div class="who"><img src="file://{ROOT}/docs/book/img/author.jpg"><p><b>{AUTHOR}</b><br>Maker of LearnKernel</p>{binary() if amazon else ""}</div><div class="qr">{read("docs/book/img/qr.svg")}<p>Free learning paths and courses on the web<br><b>learnkernel.site</b></p></div>{"" if amazon else f"<div class=code>{binary()}</div>"}</div><div class="spine" style="left:{7.125 + s * .0}in;width:{s}in;top:0;height:{h}in"><div style="left:{s / 2 + (.13 if s > .5 else .083)}in{"" if s > .5 else ";font-size:12pt"}">{TITLE}<em>{vol}</em><em>LearnKernel</em></div></div>{front(7.125 + s, vol if kind != "short" else "", SUB[kind])}</div>'
    f = f'{tempfile.gettempdir()}/cover-{kind}.pdf' if kind.startswith('front') else f'{ROOT}/print/learnkernel-{kind}-cover-amazon.pdf' if amazon else f'{OUT}/pdf/learnkernel-{kind}-cover.pdf'; k = css(); os.makedirs(os.path.dirname(f), exist_ok=True)
    weasyprint.HTML(string=f'<!doctype html><title>{TITLE}</title><body>{inner}').write_pdf(f, font_config=k['font_config'], stylesheets=k['stylesheets'] + [weasyprint.CSS(string=f'@page{{size:{w}in {h}in;margin:0;@top-left{{content:none}}@top-right{{content:none}}@bottom-left{{content:none}}@bottom-right{{content:none}}}}@page:right{{margin:0;@top-right{{content:none}}@bottom-right{{content:none}}}}@page:left{{margin:0;@top-left{{content:none}}@bottom-left{{content:none}}}}' + STYLE, font_config=k['font_config'])]); return f
WRAP, HINGE, K = .5906, .3937, 1.1236  # inches; K makes the 7 x 10 design as tall as the board
def hard(kind, pages):
    """The hardcover: the same map at night, on Amazon's 8.25 x 11 in case. Boards 5 mm wider and 6 mm taller than the page, spine + 4.8 mm, 15 mm folded inside.
    https://kdp.amazon.com/en_US/help/topic/GDTKFJPNQCBTMRV6 and the sizes its calculator gives (read 30 December 2026)."""
    import weasyprint
    TINT.update(label=TINT['paper'], ground=TINT['ink']); bw, bh, s = 8.25 + .19685, 11 + .23622, pages * .002252 + .18898; w, h = 2 * (WRAP + bw) + s, bh + 2 * WRAP
    x0 = WRAP + bw + s + HINGE + .09; u = 100 / K; left = x0 * u; t, ps = BACK[kind]; vol = 'The short version' if kind == 'short' else f'Volume {kind[-1]}'
    g = MAPS[kind](-left + (45 if kind == 'vol1' else -20), 800) + (sign('short', 630, 92) if kind == 'short' else sign(kind, 586, 92)) + (sign(kind, -(HINGE + .09 + s / 2) * u, 925, .85) if s > .9 else '')
    pic = f'<svg class="map" viewBox="{-left} {-WRAP * u} {w * u} {h * u}" style="width:{w}in;height:{h}in">{g}</svg>'
    fr = front(0, vol if kind != 'short' else '', SUB[kind]).replace(read('assets/logo/logo-on-light.svg'), read('assets/logo/logo-on-dark.svg'))
    inner = f'<div class="wrap amazon" style="width:{w}in;height:{h}in">{pic}<div class="big" style="left:{WRAP + .09}in"><div class="back" style="left:0"><h2>{t}</h2>{"".join(f"<p>{p}</p>" for p in ps)}<div class="who"><img src="file://{ROOT}/docs/book/img/author.jpg"><p><b>{AUTHOR}</b><br>Maker of LearnKernel</p>{binary()}</div><div class="qr"><div class="tile">{read("docs/book/img/qr.svg")}</div><p>Free learning paths and courses on the web<br><b>learnkernel.site</b></p></div></div></div><div class="spine" style="left:{WRAP + bw}in;width:{s}in;top:{WRAP}in;height:{bh}in"><div style="left:{s / 2 + (.145 if s > .5 else .09)}in;font-size:{19 if s > .5 else 13}pt">{TITLE}<em>{vol}</em><em>LearnKernel</em></div></div><div class="big" style="left:{x0}in">{fr}</div></div>'
    night = f'.wrap{{background:{TINT["ink"]};color:{TINT["paper"]}}} .big{{position:absolute;top:{WRAP}in;width:7in;height:10in;transform:scale({K});transform-origin:0 0}} .big .front,.big .back{{top:0}} .who img{{border-color:{TINT["paper"]}}} .tile{{background:#fff;padding:.05in;width:1.05in;height:1.05in;border-radius:4pt}} .tile svg{{width:.95in!important;height:.95in!important}}'
    k = css(); f = f'{ROOT}/print/learnkernel-{kind}-hardcover-cover.pdf'; off = lambda *p: ''.join(f'@{x}{{content:none}}' for x in p)
    page = f'@page{{size:{w}in {h}in;margin:0;{off("top-left", "top-right", "bottom-left", "bottom-right")}}}@page:right{{margin:0;{off("top-right", "bottom-right")}}}@page:left{{margin:0;{off("top-left", "bottom-left")}}}'
    weasyprint.HTML(string=f'<!doctype html><title>{TITLE}</title><body>{inner}').write_pdf(f, font_config=k['font_config'], stylesheets=k['stylesheets'] + [weasyprint.CSS(string=page + STYLE + night, font_config=k['font_config'])]); return f
if __name__ == '__main__': print(draw(sys.argv[1], int((sys.argv + [0])[2]), 'amazon' in sys.argv))
