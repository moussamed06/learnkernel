#!/usr/bin/env python3
"""Draws the covers: python3 tools/book/cover.py front | vol1|vol2|vol3 PAGES [amazon]. build.py calls it.
Sizes from https://kdp.amazon.com/en_US/help/topic/G201953020 (read 30 December 2026): .125 in bleed, white paper .002252 in a page."""
import html, os, sys, tempfile
from build import AUTHOR, ROOT, OUT, TITLE, css, read
TINT = dict(blue='#2456FF', red='#FF4B26', yellow='#FFC300', green='#00A56A', pink='#FF8FCB', ink='#141414', paper='#F5F5F2')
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
def front(x, vol, sub='Nineteen languages, from your first program to a finished project'): return f'<div class="front" style="left:{x}in">{read("assets/logo/logo-on-light.svg")}<h1>{"<br>".join(["Get to the", "Core of", "Programming"])}</h1><p class="sub">{sub}</p><p class="by">{AUTHOR}</p><p class="vol">{vol}</p></div>'
BACK = {'vol1': ('Start with one line. End with something that works.', ['This volume begins at zero: what a computer does, how to keep your work safe, and how to choose a first language.', 'Then six languages with exercises and full answers: Python, JavaScript, HTML and CSS, TypeScript, SQL and PHP.', 'It ends with chance, statistics and AI: you build a Markov chain, a neural network and a small language model yourself.', 'Every output in the lessons came from running the program beside it.']),
        'vol2': ('Something that runs. On your phone, too.', ['Nine languages, each from the first program to a finished project.', 'Bash for the terminal and R for data. Go, Java and C# for servers. Swift, Kotlin and Dart for apps. GDScript for games.', 'Every output in the lessons came from running the program beside it.']),
        'vol3': ('Closer to the machine. Closer to the job.', ['Rust, C, C++ and Assembly, each from the first program to a finished project.', 'Then 24 frameworks and 20 fields, with what to learn now, what can wait, and what to skip.', 'Every output in the lessons came from running the program beside it.'])}
SUB = {'vol1': 'First steps, Python, the web, SQL and AI', 'vol2': 'Tools, data, servers, apps and games', 'vol3': 'Close to the machine, frameworks and fields'}

def binary(word='LearnKernel'):
    """Each letter as its eight binary digits, top to bottom, ending in the letter itself. Bands as wide and coloured as the lines above."""
    n = len(word); step = 200 / n; row = 11.6; y = 0; g = ''
    for c, rows, ink in (('blue', 3, '#fff'), ('red', 3, TINT['ink']), ('yellow', 2, TINT['ink'])):
        g += f'<rect x="0" y="{y * row}" width="200" height="{rows * row + .3}" fill="{TINT[c]}"/>'
        g += ''.join(f'<text x="{(i + .5) * step:.2f}" y="{(r + .5) * row + 3.6:.2f}" font-family="Geist Mono" font-weight="700" font-size="10.4" fill="{ink}" style="fill:{ink}" text-anchor="middle">{ord(ch):08b}'.replace(f'{ord(ch):08b}', f'{ord(ch):08b}'[r]) + '</text>' for r in range(y, y + rows) for i, ch in enumerate(word)); y += rows
    g += ''.join(f'<text x="{(i + .5) * step:.2f}" y="112.5" font-family="Archivo Head" font-weight="850" font-size="18" fill="{TINT["ink"]}" text-anchor="middle">{ch}</text>' for i, ch in enumerate(word))
    return f'<svg viewBox="0 0 200 120" style="width:2in;height:1.2in;display:block">{g}</svg>'

def draw(kind, pages=0, amazon=False):
    """amazon: their barcode is printed bottom right on the back, so the binary moves next to the photo."""
    import weasyprint
    if kind == 'front': w, h, inner = 7, 10, f'<div class="wrap" style="width:7in;height:10in">{lines(0, 700, 1000)}<div style="position:absolute;top:-.125in;left:0">{front(0, "")}</div></div>'
    else:
        s = pages * .002252; w, h = 14.25 + s, 10.25; vol = f'Volume {kind[-1]}'; t, ps = BACK[kind]
        inner = f'<div class="wrap{" amazon" if amazon else ""}" style="width:{w}in;height:{h}in">{lines(712.5 + s * 100, w * 100, 1025, kind)}<div class="back" style="left:.125in"><h2>{t}</h2>{"".join(f"<p>{p}</p>" for p in ps)}<div class="who"><img src="file://{ROOT}/docs/book/img/author.jpg"><p><b>{AUTHOR}</b><br>Maker of LearnKernel</p>{binary() if amazon else ""}</div><div class="qr">{read("docs/book/img/qr.svg")}<p>Read it free on the web<br><b>learnkernel.site</b></p></div>{"" if amazon else f"<div class=code>{binary()}</div>"}</div><div class="spine" style="left:{7.125 + s * .0}in;width:{s}in;top:0;height:{h}in"><div style="left:{s / 2 + .13}in">{TITLE}<em>{vol}</em><em>LearnKernel</em></div></div>{front(7.125 + s, vol, SUB[kind])}</div>'
    f = f'{tempfile.gettempdir()}/cover-front.pdf' if kind == 'front' else f'{ROOT}/print/learnkernel-{kind}-cover-amazon.pdf' if amazon else f'{OUT}/pdf/learnkernel-{kind}-cover.pdf'; k = css(); os.makedirs(os.path.dirname(f), exist_ok=True)
    weasyprint.HTML(string=f'<!doctype html><title>{TITLE}</title><body>{inner}').write_pdf(f, font_config=k['font_config'], stylesheets=k['stylesheets'] + [weasyprint.CSS(string=f'@page{{size:{w}in {h}in;margin:0;@top-left{{content:none}}@top-right{{content:none}}@bottom-left{{content:none}}@bottom-right{{content:none}}}}@page:right{{margin:0;@top-right{{content:none}}@bottom-right{{content:none}}}}@page:left{{margin:0;@top-left{{content:none}}@bottom-left{{content:none}}}}' + STYLE, font_config=k['font_config'])]); return f
if __name__ == '__main__': print(draw(sys.argv[1], int((sys.argv + [0])[2]), 'amazon' in sys.argv))
