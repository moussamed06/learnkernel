#!/usr/bin/env python3
"""Draws the covers: python3 tools/book/cover.py front | vol1 PAGES | vol2 PAGES. build.py calls it.
Sizes from https://kdp.amazon.com/en_US/help/topic/G201953020 (read 30 December 2026): .125 in bleed, white paper .002252 in a page."""
import html, os, sys, tempfile
from build import ROOT, OUT, TITLE, css, read
TINT = dict(blue='#2456FF', red='#FF4B26', yellow='#FFC300', green='#00A56A', pink='#FF8FCB', ink='#141414', paper='#F5F5F2')
WIN = [('yellow', 'stand.py', 'print("Tea:", 2)', 'Tea: 2'), ('pink', 'main.rs', 'println!("Cake: {}", 4);', 'Cake: 4'), ('green', 'index.html', '<h1>Open</h1>', 'Open')]
STYLE = f'''*{{box-sizing:border-box}} body{{margin:0;font-family:Archivo;color:{TINT['ink']}}}
.wrap{{position:relative;background:{TINT['blue']};color:#fff;overflow:hidden}} .front,.back,.spine{{position:absolute;top:.125in;height:10in}}
.front,.back{{width:7in;padding:.7in}} .front svg{{width:2.6in;height:auto;display:block}}
h1{{font-family:"Archivo Head";font-weight:850;font-size:53pt;line-height:.98;letter-spacing:-.02em;margin:.55in 0 .22in;border:0;padding:0}} .sub{{font-size:15.5pt;line-height:1.3;width:4.8in;margin:0}} .vol{{position:absolute;left:.7in;bottom:.42in;font-weight:700;font-size:13pt;border:0;margin:0;padding:0}}
.w{{position:absolute;width:3.7in;background:#fff;color:{TINT['ink']};border:2.5pt solid {TINT['ink']};border-radius:10pt;box-shadow:none;overflow:hidden}} .sh{{position:absolute;width:3.7in;height:1.3in;background:{TINT['ink']};border-radius:10pt}}
.w b{{display:block;padding:6pt 10pt;border-bottom:2.5pt solid {TINT['ink']};font-size:10.5pt}} .w b i{{display:inline-block;width:8pt;height:8pt;border-radius:9pt;background:{TINT['ink']};margin-right:4pt}} .w b span{{margin-left:6pt}}
.w pre{{border:0;margin:0;padding:9pt 12pt 0;font-size:13pt;background:none}} .w p{{margin:0;padding:3pt 12pt 10pt;font-size:12pt;font-weight:700}}
.spine{{background:{TINT['ink']};color:#fff}} .spine div{{position:absolute;white-space:nowrap;font-family:"Archivo Head";font-weight:850;font-size:19pt;line-height:1;transform-origin:0 0;transform:rotate(90deg);top:.5in}} .spine em{{font:700 13pt Archivo;margin-left:.35in}}
.back h2{{font-size:25pt;line-height:1.1;margin:0 0 .25in}} .back p{{font-size:12.5pt;line-height:1.45;width:5.2in;margin:0 0 11pt}} .back .code{{position:absolute;right:.375in;bottom:.375in;width:2in;height:1.2in;background:#fff}}'''

def windows():
    h = ''
    for i, (c, name, code, out) in enumerate(WIN):
        x, y = .75 + i * .85, 4.75 + i * 1.42
        h += f'<div class="sh" style="left:{x + .07}in;top:{y + .07}in"></div><div class="w" style="left:{x}in;top:{y}in;height:1.3in"><b style="background:{TINT[c]}"><i></i><i></i><i></i><span>{name}</span></b><pre>{html.escape(code)}</pre><p>{html.escape(out)}</p></div>'
    return h
def front(x, vol, sub='Nineteen languages, from your first program to a finished project'): return f'<div class="front" style="left:{x}in">{read("assets/logo/logo-on-blue.svg")}<h1>{"<br>".join(["Get to the", "Core of", "Programming"])}</h1><p class="sub">{sub}</p>{windows()}<p class="vol">{vol}</p></div>'
BACK = {'vol1': ('Start with one line. End with something that works.', ['This volume begins at zero: what a computer does, how to keep your work safe, and how to choose a first language.', 'Then ten languages, each with its own lessons, exercises and full answers: Python, JavaScript, HTML and CSS, TypeScript, SQL, Bash, PHP, R, Go and Java.', 'Every output on these pages came from running the program next to it.']),
        'vol2': ('Closer to the machine. Closer to the job.', ['Nine more languages, each from the first program: Rust, C, C++, C#, Swift, Kotlin, Dart, Assembly and GDScript.', 'Then 24 frameworks and 20 fields, with what to learn now, what can wait, and what to skip.', 'Every output in the lessons came from running the program next to it.'])}

def draw(kind, pages=0):
    import weasyprint
    if kind == 'front': w, h, inner = 7, 10, f'<div class="wrap" style="width:7in;height:10in"><div style="position:absolute;top:-.125in;left:0">{front(0, "LearnKernel")}</div></div>'
    else:
        s = pages * .002252; w, h = 14.25 + s, 10.25; vol = 'Volume 1' if kind == 'vol1' else 'Volume 2'; t, ps = BACK[kind]
        inner = f'<div class="wrap" style="width:{w}in;height:{h}in"><div class="back" style="left:.125in"><h2>{t}</h2>{"".join(f"<p>{p}</p>" for p in ps)}<p><b>Free on the web at learnkernel.site</b></p><div class="code"></div></div><div class="spine" style="left:{7.125 + s * .0}in;width:{s}in;top:0;height:{h}in"><div style="left:{s / 2 + .13}in">{TITLE}<em>{vol}</em><em>LearnKernel</em></div></div>{front(7.125 + s, vol, 'First steps, and ten languages' if kind == 'vol1' else 'Nine languages, 24 frameworks and 20 fields')}</div>'
    f = f'{tempfile.gettempdir()}/cover-front.pdf' if kind == 'front' else f'{OUT}/pdf/learnkernel-{kind}-cover.pdf'; k = css(); os.makedirs(os.path.dirname(f), exist_ok=True)
    weasyprint.HTML(string=f'<!doctype html><title>{TITLE}</title><body>{inner}').write_pdf(f, font_config=k['font_config'], stylesheets=k['stylesheets'] + [weasyprint.CSS(string=f'@page{{size:{w}in {h}in;margin:0;@top-left{{content:none}}@top-right{{content:none}}@bottom-left{{content:none}}@bottom-right{{content:none}}}}@page:right{{margin:0;@top-right{{content:none}}@bottom-right{{content:none}}}}@page:left{{margin:0;@top-left{{content:none}}@bottom-left{{content:none}}}}' + STYLE, font_config=k['font_config'])]); return f
if __name__ == '__main__': print(draw(sys.argv[1], int((sys.argv + [0])[2])))
