#!/usr/bin/env python3
"""Builds the book from docs/book (lessons) and docs/research (everything else).

  python3 tools/book/build.py html              book/*.html, the web edition
  python3 tools/book/build.py full|vol1|vol2|vol3  book/pdf/*.pdf, the print editions
  python3 tools/book/build.py short             book/pdf/learnkernel-short.pdf and book/short.html
  python3 tools/book/build.py draft python      one language as a PDF in the temp folder, with its page count
Needs: pip install weasyprint markdown-it-py pygments pypdf pillow. Pictures of HTML examples need Playwright for Node."""
import hashlib, html, json, os, re, subprocess, sys, tempfile
from markdown_it import MarkdownIt
from pygments import highlight
from pygments.formatters import HtmlFormatter
from pygments.lexers import get_lexer_by_name
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check import FENCE, opts
OUT = f'{ROOT}/print/book'; TITLE = 'Get to the Core of Programming'; DATE = '30 December 2026'; SITE = 'https://www.learnkernel.site/'
AUTHOR = 'Moussa Mohamed Sid’Ahmed'
esc = lambda s: html.escape(s, quote=False)
read = lambda p: open(f'{ROOT}/{p}', encoding='utf8').read()
slug = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower().replace('#', 'sharp').replace('+', 'p')).strip('-')
META = json.loads(subprocess.run(['node', '--input-type=module', '-e', '''
import * as L from "./tools/lib.mjs"; import T from "./tools/fields/talk.mjs"; const t = { ...T };
for (const id of L.DEEP) { const { job, rules, ask } = (await import(`./tools/fields/${id}.mjs`)).default; t[id] = { job, rules, ask }; }
console.log(JSON.stringify({ fields: L.FIELDS, langs: L.LANGS, frames: L.FRAMES, how: L.HOW, talk: t, logo: L.logo, modes: L.modes }));'''], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
LANG = {l['id']: l for l in META['langs']}
VOLS = {'vol1': ['python', 'javascript', 'html-css', 'typescript', 'sql', 'php'],
        'vol2': ['bash', 'r', 'go', 'java', 'kotlin', 'csharp', 'swift', 'dart', 'gdscript'],
        'vol3': ['rust', 'c', 'cpp', 'assembly']}
ORDER = sum(VOLS.values(), [])
HISTORY = ['history-computers', 'history-internet']
IDEAS = ['statistics', 'chance', 'markov-chains', 'ai', 'learning-from-data', 'neural-networks', 'language-models']
ABOUT = {'vol1': 'Volume 1: first steps, Python, the web, SQL and AI', 'vol2': 'Volume 2: tools, data, servers, apps and games', 'vol3': 'Volume 3: close to the machine, then frameworks and fields'}
LEX = {'asm': 'nasm', 'typescript': 'ts', 'html-css': 'html', 'sh': 'bash', 'console': 'text', 'output': 'text'}
SHOTS = {}

def code(lang, src):
    try: lx = get_lexer_by_name(LEX.get(lang, lang), stripnl=False)
    except Exception: lx = get_lexer_by_name('text')
    return highlight(src.rstrip('\n'), lx, HtmlFormatter(nowrap=True)).rstrip('\n')

def fence(tokens, i, options, env):
    info, body = tokens[i].info.strip(), tokens[i].content; lang, _, rest = info.partition(' '); o = opts(rest)
    if lang == 'output': return f'<pre class="out{" one" if body.count(chr(10)) < 13 else ""}{" wide" if max(map(len, body.split(chr(10)))) > 72 else ""}" tabindex="0" aria-label="What it shows">{esc(body.rstrip(chr(10)))}</pre>\n'
    cap = f'<p class="cap">{esc(o["file"])}</p>' if 'file' in o else ''
    tail = ''
    if 'in' in o: tail += '<p class="cap in">You type: ' + ', then '.join(f'<kbd>{esc(x) or "Enter"}</kbd>' for x in o['in'].split('|')) + '</p>'
    if o.get('args'): tail += f'<p class="cap in">Started with: <kbd>{esc(o["args"])}</kbd></p>'
    if lang in ('html', 'html-css') and 'run' in o['words']:
        k = hashlib.sha256(body.encode()).hexdigest()[:12]; SHOTS[k] = body
        tail += f'<figure class="shot"><img src="{env.get("img", "img/")}{k}.png" alt="How the browser shows this page"></figure>'
    return f'{cap}<pre class="src{" one" if body.count(chr(10)) < 19 else ""}" tabindex="0">{code(lang, body)}</pre>{tail}\n'

md = MarkdownIt('commonmark', {'html': False}).enable('table'); md.add_render_rule('fence', lambda s, t, i, o, e: fence(t, i, o, e))

def body(src, unit, up=0):
    src = re.sub(r'(?m)^† .*\n?', '', src).replace(' †', '').replace('†', '')
    """Markdown to HTML. Headings get ids inside this unit; up moves them down a level."""
    seen = {}
    def head(m):
        n = min(6, int(m[1]) + up); s = slug(html.unescape(re.sub('<[^>]+>', '', m[2]))) or 'part'; seen[s] = seen.get(s, 0) + 1
        return f'<h{n} id="{unit}--{s}{"-" + str(seen[s]) if seen[s] > 1 else ""}">{m[2]}</h{n}>'
    h = re.sub(r'<h(\d)>(.*?)</h\1>', head, md.render(src), flags=re.S)
    h = re.sub(r'href="#([^"]+)"', rf'href="#{unit}--\1"', h)
    h = re.sub(r'<ol start="(\d+)">', lambda m: f'<ol start="{m[1]}" style="counter-reset: list-item {int(m[1]) - 1}">', h)  # WeasyPrint ignores start
    h = re.sub(r'<td>(\d{4})</td>', r'<td style="white-space: nowrap">\1</td>', h)
    h = re.sub(r'<td>(Learn|Later|Skip)</td>', lambda m: f'<td><b class="v {m[1].lower()}">{m[1]}</b></td>', h)
    return re.sub(r'<table>(.*?)</table>', lambda m: f'<div class="tw" tabindex="0" role="group" aria-label="Table"><table class="c{m[1].split("</tr>")[0].count("<th")}{" one" if m[1].count("<tr") < 13 else ""}">{m[1]}</table></div>', h, flags=re.S)

def cut(s, *names):
    """Takes whole ## sections out."""
    return ''.join(p for p in re.split(r'(?m)^(?=## )', s) if not any(p.startswith(f'## {n}\n') for n in names))
def sect(s, name):
    m = re.search(rf'(?ms)^## {re.escape(name)}\n(.*?)(?=^## |\Z)', s); return m[1].strip() if m else ''
def after_title(s): return re.sub(r'\A# .*\n+', '', s)

class Unit:
    """One chapter: a page on the web, a new page in print."""
    def __init__(self, id, title, html, group, kind='', line=''): self.__dict__.update(id=id, title=title, html=html, group=group, kind=kind, line=line)

def lang_units(id):
    l = LANG[id]; r = read(f'docs/research/languages/{id}.md'); line = r.split('\n')[2]; us = []
    p = f'docs/book/languages/{id}.md'; lessons = [x for x in re.split(r'(?m)^(?=## )', _hide(read(p))) if x.startswith('## ')] if os.path.exists(f'{ROOT}/{p}') else []
    rings = ''.join(f'<li><b>{esc(m[1])}</b> {md.renderInline(m[2])}</li>' for m in re.finditer(r'(?ms)^### Ring \d: ([^\n]+)\n+Project: ([^\n]+)', r))
    us.append(Unit(id, l['name'], f'<p class="lead">{esc(line)}</p>' + body(sect(r, 'What it is'), id) + (f'<h3>What you could build on the way</h3><ol class="rings">{rings}</ol>' if rings else ''), l['name'], 'opener', line))
    for n, x in enumerate(lessons, 1):
        t, _, rest = _show(x)[3:].partition('\n'); u = f'{id}-{n:02d}'
        us.append(Unit(u, t.strip(), body(rest, u, 0), l['name'], 'answers' if t.strip() == 'Answers' else 'lesson'))
    u = f'{id}-more'; us.append(Unit(u, f'{l["name"]}: path, courses and books', body(cut(after_title(r).split('\n', 1)[1], 'What it is'), u), l['name'], 'research'))
    return us
_H = {}
def _hide(s): return FENCE.sub(lambda m: _H.setdefault(f'\x02{hashlib.md5(m[0].encode()).hexdigest()}\x03', m[0]) and f'\x02{hashlib.md5(m[0].encode()).hexdigest()}\x03', s)
def _show(s): return re.sub('\x02.*?\x03', lambda m: _H[m[0]], s)

def field_units(id, name):
    f = read(f'docs/research/fields/{id}.md'); line = f.split('\n')[2]; t = META['talk'].get(id); h = f'<p class="lead">{esc(line)}</p>'
    if t:
        T = lambda s: re.sub(r'</?(?!b>|/b>|i>|code>)[a-z][^>]*>', '', s) if '<' in s else esc(s)
        h += '<h2>What the job is like</h2>' + ''.join(f'<p>{T(p)}</p>' for p in t['job']['text'])
        h += '<h2>Using AI while you learn</h2><dl class="rules">' + ''.join(f'<dt>{T(b)}</dt><dd>{T(c)}</dd>' for _, b, c in t['rules']) + f'</dl><p class="ask"><b>Something to ask today:</b> {T(t["ask"])}</p>'
    f = re.sub(r'(?m)^Everything to learn, topic by topic:.*\n', '', '\n'.join(f.split('\n')[3:])); us = [Unit(id, name, h + body(f, id), name, 'field', line)]
    c = f'docs/research/curriculum/{id}.md'
    if os.path.exists(f'{ROOT}/{c}'): us.append(Unit(f'{id}-topics', f'{name}: everything to learn', body(after_title(read(c)), f'{id}-topics'), name, 'research'))
    return us

def one(path, id, group, kind):
    r = read(path); return Unit(id, r.split('\n')[0][2:].strip(), f'<p class="lead">{esc(r.split(chr(10))[2])}</p>' + body('\n'.join(r.split('\n')[3:]), id), group, kind, r.split('\n')[2])

def front(name):
    r = read(f'docs/book/front/{name}.md'); return Unit(name, r.split('\n')[0][2:], body(after_title(r), name), r.split('\n')[0][2:], 'front')

def parts(which='full'):
    """[(part title, one line, [units])]"""
    L = lambda ids: [(LANG[i]['name'], '', lang_units(i)) for i in ids]
    fields = [u for id, n, _ in META['fields'] for u in field_units(id, n)] + [u for id, n in (('mobile', 'Mobile'), ('embedded', 'Embedded'), ('desktop-systems', 'Desktop and systems')) for u in field_units(id, n)]
    first = [('Start here', 'How to use this book, and where to begin.', [front('start-here'), front('choose'), front('with-ai')]),
             ('How computers work', 'What happens under your program, and how to keep your work safe.', [one(f'docs/research/computer/{t["id"]}.md', t['id'], 'How computers work', 'topic') for g in META['how'] for t in g['list']]),
             ('How we got here', 'Two short histories: the computer, and the internet.', [one(f'docs/book/ideas/{i}.md', i, 'How we got here', 'idea') for i in HISTORY])]
    ideas = [('Chance, data and AI', 'Statistics, Markov chains, learning machines and language models, built from zero in Python.', [one(f'docs/book/ideas/{i}.md', i, 'Chance, data and AI', 'idea') for i in IDEAS])]
    last = [('Frameworks', 'Tools built on top of a language. Learn the language first.', [one(f'docs/research/frameworks/{f["id"]}.md', f['id'], 'Frameworks', 'framework') for g in META['frames'] for f in g['list']]),
            ('Fields', 'Twenty kinds of programming work, and everything each one asks for.', fields),
            ('How people learn to program', 'The research behind the lessons.', [one('docs/research/on-site-learning/findings.md', 'learning-research', 'How people learn', 'research'), one('docs/research/on-site-learning/sample-lesson.md', 'sample-lesson', 'How people learn', 'research')])]
    return (first if which in ('full', 'vol1') else []) + L(VOLS.get(which, ORDER)) + (ideas if which in ('full', 'vol1') else []) + (last if which in ('full', 'vol3') else [])

# ---------- links ----------
def target(href, ids):
    m = re.match(r'(?:\.\./)*(?:research/)?(?:(languages|fields|frameworks|computer|curriculum|on-site-learning)/)?([A-Za-z0-9-]+)\.md(?:#.*)?$', href)
    if not m: return None
    n = {'findings': 'learning-research', 'sample-lesson': 'sample-lesson'}.get(m[2], m[2]) + ('-topics' if m[1] == 'curriculum' else '')
    return n if n in ids else ''
def css():
    """The print styles, and the brand fonts cut into fixed weights: PDF tools handle those better than one variable font."""
    import weasyprint; from weasyprint.text.fonts import FontConfiguration; from fontTools.ttLib import TTFont; from fontTools.varLib.instancer import instantiateVariableFont
    d = f'{tempfile.gettempdir()}/lk-fonts'; os.makedirs(d, exist_ok=True); faces = ''
    for file, fam, cuts in (('archivo', 'Archivo', [(400, 100), (500, 100), (600, 100), (700, 100), (850, 112)]), ('geist-mono', 'Geist Mono', [(400, 0), (700, 0)])):
        for w, x in cuts:
            f = f'{d}/{file}-{w}.ttf'; name = 'Archivo Head' if w == 850 else fam
            if not os.path.exists(f):
                t = instantiateVariableFont(TTFont(f'{ROOT}/assets/fonts/{file}-latin.woff2'), {'wght': w, **({'wdth': x} if x else {})}); t.flavor = None
                for r in t['name'].names:
                    if r.nameID in (1, 3, 4, 6, 16): r.string = f'LK{name}{w}'.replace(' ', '')
                t.save(f'{f}.{os.getpid()}'); os.replace(f'{f}.{os.getpid()}', f)
            faces += f'@font-face {{ font-family: "{name}"; src: url(file://{f}); font-weight: {w}; }}\n'
    c = FontConfiguration(); return dict(font_config=c, stylesheets=[weasyprint.CSS(string=faces + open(f'{ROOT}/tools/book/print.css').read(), font_config=c)])

def for_print(u, ids, live):
    """Paper has no links: number them, and print the addresses at the end of the chapter."""
    refs = {}
    def a(m):
        href, text = html.unescape(m[1]), m[2]; t = target(href, ids)
        if t: return f'<a class="x" href="#{t}">{text}</a>'
        if href.startswith('#'): return f'<a class="x" href="{href}">{text}</a>'
        if t == '' or not href.startswith('http'): return text
        n = refs.setdefault(href, len(refs) + 1); return (f'<a href="{m[1]}">{text}</a>' if live else text) + f'<sup class="ref">{n}</sup>'
    h = re.sub(r'<a href="([^"]*)">(.*?)</a>', a, u.html, flags=re.S)
    if refs: h += '<section class="refs"><h3>Links in this chapter</h3><ol>' + ''.join(f'<li>{esc(re.sub(r"^https?://(www[.])?", "", r))}</li>' for r in refs) + '</ol></section>'
    return h

def shots():
    import shutil; os.makedirs(f'{OUT}/img', exist_ok=True); shutil.copy(f'{ROOT}/docs/book/img/author.jpg', f'{OUT}/img/author.jpg')
    todo = {k: v for k, v in SHOTS.items() if not os.path.exists(f'{OUT}/img/{k}.png')}
    if not todo: return
    os.makedirs(f'{OUT}/img', exist_ok=True); j = tempfile.mktemp('.json'); json.dump(todo, open(j, 'w'))
    subprocess.run(['node', '-e', '''const {chromium}=require("playwright"),fs=require("fs"),[,j,out]=process.argv;(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:560,height:40},deviceScaleFactor:2});
for(const [k,h] of Object.entries(JSON.parse(fs.readFileSync(j)))){const p=await c.newPage();await p.setContent(/^\\s*<!doctype/i.test(h)?h:"<!doctype html>"+h,{waitUntil:"load"});await p.waitForTimeout(150);const y=await p.evaluate(()=>Math.min(700,Math.max(40,Math.ceil(document.documentElement.getBoundingClientRect().height))));await p.setViewportSize({width:560,height:y});await p.screenshot({path:`${out}/${k}.png`});await p.close()}await b.close()})()''', j, f'{OUT}/img'], check=True)

def bold_index(ps):
    ix = {}
    for _, _, us in ps:
        for u in us:
            if u.kind not in ('lesson', 'front', 'idea'): continue
            def mark(m):
                t = html.unescape(re.sub('<[^>]+>', '', m[1])).strip(' .:,'); 
                if u.kind == 'idea' and re.search(r'[.,]$', re.sub('<[^>]+>', '', m[1]).strip()): return m[0]
                if not 2 < len(t) < 28 or len(t.split()) > 3 or not t[0].isalpha(): return m[0]
                k = t[0].lower() + t[1:] if not t[1:2].isupper() else t; ix.setdefault(k, {}); i = f'ix-{u.id}-{slug(t)}'
                if u.group in ix[k]: return m[0]
                ix[k][u.group] = i; return f'<strong id="{i}">{m[1]}</strong>'
            u.html = re.sub(r'<strong>(.*?)</strong>', mark, u.html)
    return ix

HARD = '''@page{size:8.25in 11in;margin:.64in .62in .66in .9in} @page:right{margin:.64in .62in .66in .9in} @page:left{margin:.64in .9in .66in .62in}
.plate{page:bare;padding-top:3.1in;text-align:center} .plate .logo svg{width:2.4in;height:auto} .plate p{font-size:15pt;margin:.7in 0 0} .plate .rule{border-bottom:1.5pt solid;width:4.4in;margin:.55in auto 0} .plate .small{font-size:10.5pt;margin-top:.45in}
body{font-size:9.4pt;line-height:1.41} .ch p,.ch li{max-width:6.35in} p{margin-bottom:6pt} h1{font-size:23pt;margin-bottom:11pt} h2{margin-top:16pt} h3{margin-top:12pt} .lead{font-size:12.5pt;margin-bottom:9pt}
pre{font-size:7.5pt;line-height:1.4;margin:6pt 0 7pt;padding:6pt 8pt} table{line-height:1.3;margin-bottom:8pt} th,td{padding-top:2.8pt;padding-bottom:2.8pt} .refs{margin-top:11pt} .refs ol{columns:3;font-size:6.6pt;line-height:1.25} .refs h3{margin-top:5pt} .toc ol ol{columns:2;column-gap:18pt} .index ul{columns:3}
.title{break-before:right} .ticks h2{font-size:11pt;margin:9pt 0 3pt} .ticks p{margin:0;line-height:2;font-size:8.6pt} .ticks span{white-space:nowrap;margin-right:7pt} .ticks i{display:inline-block;width:8pt;height:8pt;border:1pt solid;border-radius:2pt;margin-right:3pt;vertical-align:-1.5pt}'''
PLATE = lambda: f'<section class="plate"><div class="logo">{read("assets/logo/logo-on-light.svg")}</div><p>This book belongs to</p><div class="rule"></div><p class="small">I wrote my first program on</p><div class="rule"></div></section>'
def ticks(ps):
    """One box for each lesson. Only the hardcover has it."""
    row = lambda t, us: f'<h2>{esc(t)}</h2><p>' + ' '.join(f'<span><i></i>{esc(u.title)}</span>' for u in us) + '</p>'
    return '<section class="ch ticks" id="progress"><p class="run">Progress</p><h1>What I have done</h1><p>Tick a box when the program ran on your own computer, or when you could explain the page to somebody else.</p>' + ''.join(row(t, [u for u in us if u.kind not in ('opener', 'answers', 'research')]) for t, _, us in ps) + '</section>'

def pdf(which, only=None):
    hard = which.startswith('hard-'); which = which.removeprefix('hard-')
    import weasyprint
    if only: ps = [(LANG[only]['name'], '', lang_units(only))]
    else: ps = parts(which)
    ids = {u.id for _, _, us in ps for u in us}; ix = bold_index(ps); live = which in ('full', 'draft')
    vol = ABOUT.get(which, 'The complete edition')
    h = [f'<section class="title"><div class="logo">{read("assets/logo/logo-on-light.svg")}</div><h1>{TITLE}</h1><p class="sub">Nineteen languages, from your first program to a finished project</p><p class="by">{AUTHOR}</p><p class="vol">{vol}</p></section>',
         f'<section class="legal"><img class="me" src="file://{ROOT}/docs/book/img/author.jpg" alt=""><p><b>{AUTHOR}</b><br>Maker of LearnKernel</p><p><b>{TITLE}</b><br>{vol}</p><div class="qr">{read("docs/book/img/qr.svg")}<p>The website is free:<br><b>learnkernel.site</b></p></div><p>Links, prices, rankings and versions were last checked on the date shown in each chapter, between 29 and 30 December 2026. They change. Check the page itself before you pay for anything.</p><p>Every program marked with an output was run before printing. The lessons were written with the help of AI and checked by running the code.</p><p>Names and logos of languages, tools and courses belong to their owners. LearnKernel is not connected to them.</p><p>The ones and zeros on the back cover are real. Read each column from top to bottom: eight digits make the letter under them.</p><p>Type: Archivo and Geist Mono, SIL Open Font License.</p><p>Built {DATE}.</p></section>'] if not only else []
    toc = ''
    for t, line, us in ps:
        lang = us[0].kind == 'opener'; toc += f'<li class="p"><a href="#{us[0].id if lang else "part-" + slug(t)}">{esc(t)}</a><ol>' + ''.join(f'<li><a href="#{u.id}">{esc(u.title)}</a></li>' for u in us if u.kind != 'opener') + '</ol></li>'
    if not only: h.append(f'<section class="toc"><h1>Contents</h1><ol>{toc}</ol></section><div class="start"></div>')
    for t, line, us in ps:
        if us[0].kind != 'opener': h.append(f'<section class="part" id="part-{slug(t)}"><h1>{esc(t)}</h1><p>{esc(line)}</p></section>')
        n = 0
        for u in us:
            n += u.kind == 'lesson'; num = f'<p class="num">{esc(u.group)} {n}</p>' if u.kind == 'lesson' else ''
            h.append(f'<section class="ch {u.kind}" id="{u.id}"><p class="run">{esc(u.group if u.group != u.title else TITLE)}</p>{num}<h1>{esc(u.title)}</h1>{for_print(u, ids, live)}</section>')
    if ix and not only: h.append('<section class="ch index" id="index"><p class="run">Index</p><h1>Index</h1><p>Where each word is explained.</p><ul>' + ''.join(f'<li>{esc(k)} ' + ', '.join(f'<a href="#{i}">{esc(g)}</a>' for g, i in v.items()) + '</li>' for k, v in sorted(ix.items(), key=lambda x: x[0].lower())) + '</ul></section>')
    if hard: h.insert(0, PLATE()); h.append(ticks(ps))
    shots(); doc = f'<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>{TITLE}</title><meta name="author" content="{AUTHOR}"></head><body class="{which}">{"".join(h)}</body></html>'
    if not live:  # paper is black and white, so the pictures are too
        from PIL import Image
        g = f'{tempfile.gettempdir()}/lk-grey'; os.makedirs(g, exist_ok=True)
        def grey(m): f = f'{g}/{os.path.basename(m[1])}'; Image.open(os.path.join(OUT, m[1].removeprefix("file://"))).convert('L').save(f, quality=93); return f'src="file://{f}"'
        doc = re.sub(r'src="([^"]+[.](?:png|jpg))"', grey, doc)
    k = css()
    if hard: k['stylesheets'].append(weasyprint.CSS(string=HARD, font_config=k['font_config']))
    r = weasyprint.HTML(string=doc, base_url=f'{OUT}/').render(**k)
    n = len(r.pages); where = {p: i for i, pg in reversed(list(enumerate(r.pages, 1))) for p in pg.anchors}
    f = f'{tempfile.gettempdir()}/book-{only}.pdf' if only else f'{OUT}/pdf/learnkernel-{which}{"-hardcover" * hard}.pdf'; os.makedirs(os.path.dirname(f), exist_ok=True)
    r.write_pdf(f, **({} if live else {'metadata': r.metadata}))
    if which == 'full':
        from pypdf import PdfReader, PdfWriter; import cover
        w = PdfWriter(clone_from=f); w.insert_page(PdfReader(cover.draw('front')).pages[0], 0); w.page_labels  # the cover has no number
        w.set_page_label(0, 0, prefix='Cover'); w.set_page_label(1, len(w.pages) - 1, style='/D', start=1); w.write(f)
    if hard: import cover; assert n <= 550, f'{n} pages: Amazon prints hardcovers up to 550'; cover.hard(which, n + n % 2)
    elif which in VOLS: import cover; cover.draw(which, n); cover.draw(which, n, True)
    if not live:  # printers don't want links or bookmarks in the file
        from pypdf import PdfWriter
        w = PdfWriter(clone_from=f); w.remove_links()
        for k in ('/Outlines', '/PageMode'): w._root_object.pop(k, None)
        w.write(f)
    size = {}; order = [(us[0].id if us[0].kind == 'opener' else 'part-' + slug(t), t) for t, _, us in ps]
    for (a, t), b in zip(order, order[1:] + [('index', '')]): size[t] = where.get(b[0], n + 1) - where[a]
    print(f'{f}: {n} pages, {os.path.getsize(f) / 1e6:.1f} MB'); print('  ' + ', '.join(f'{t} {s}' for t, s in size.items()))
    if only:
        m = where.get(f'{only}-more', n + 1); print(f'  lessons and answers: {m - 1} pages. Path, courses and books: {n - m + 1} pages')
    else: json.dump(size, open(f'{tempfile.gettempdir()}/pages-{which}.json', 'w'))

# ---------- the web edition ----------
def shell(file, title, desc, main, prev=None, nxt=None, side='', color='#141414', depth='../'):
    link = lambda u, c, t: f'<a class="{c}" href="{u.id}.html"><small>{t}</small>{esc(u.title if u.kind != "lesson" else u.group + ": " + u.title)}</a>' if u else '<span></span>'
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)} | The LearnKernel book</title>
<meta name="description" content="{html.escape(desc)}">
<meta name="theme-color" content="{color}">
<link rel="canonical" href="{SITE}book/{file if file != "index.html" else ""}">
<link rel="icon" href="../favicon.ico?v=2" sizes="32x32">
<link rel="icon" href="../assets/logo/icon.svg?v=2" type="image/svg+xml">
<script src="../assets/js/theme.js"></script>
<link rel="preload" href="../assets/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../assets/css/tokens.css">
<link rel="stylesheet" href="../assets/css/book.css">
</head>
<body>
<!-- Made by tools/book/build.py. Change that file or docs/book, not this one. -->
<a class="skip" href="#main">Skip to content</a>
<header><nav aria-label="Main"><a class="logo" href="../index.html">{META['logo']}</a><a href="index.html">Contents</a>{META['modes']}</nav></header>
<div class="cols">{f'<aside>{side}</aside><script>if (innerWidth < 1000) document.querySelector("aside details").open = false;</script>' if side else ''}
<main id="main">
{main}
{f'<nav class="pn" aria-label="Previous and next chapter">{link(prev, "prev", "Before")}{link(nxt, "next", "Next")}</nav>' if prev or nxt else ''}
</main></div>
<footer><p><a href="../index.html">LearnKernel</a> is free. <a href="index.html#download">Download the book as a PDF</a>.</p></footer>
</body>
</html>
'''
def web():
    ps = parts(); flat = [u for _, _, us in ps for u in us]; ids = {u.id for u in flat}; os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT):
        if f.endswith('.html') and f != 'short.html': os.remove(f'{OUT}/{f}')
    def links(h):
        def a(m):
            t = target(html.unescape(m[1]), ids)
            return f'<a href="{t}.html">{m[2]}</a>' if t else m[2] if t == '' else m[0]
        return re.sub(r'<a href="([^"]*)">(.*?)</a>', a, h, flags=re.S)
    for t, _, us in ps:
        for u in us:
            i = flat.index(u); lst = us if us[0].kind == 'opener' else [x for x in us if x.group == u.group] if u.group != t else us
            side = f'<details open><summary>{esc(u.group)}: chapters</summary><ol>' + ''.join(f'<li><a href="{x.id}.html"{" aria-current=page" if x is u else ""}>{esc(x.title if x.kind != "opener" else "About " + x.title)}</a></li>' for x in lst) + '</ol></details>'
            mark = ''.join(f'<img src="../assets/lang/{n}.svg" alt="" width="44" height="44">' for n in (['html', 'css'] if u.id == 'html-css' else [u.id])) if u.kind in ('opener', 'framework') else ''
            desc = u.line or f'{u.title}. A free chapter on {u.group} for beginners, with examples you can run.'
            m = f'<article class="{u.kind}">' + (f'<p class="num">{esc(u.group)}</p>' if u.group != u.title else '') + (f'<i class="mark">{mark}</i>' if mark else '') + f'<h1>{esc(u.title)}</h1>{links(u.html)}</article>'
            open(f'{OUT}/{u.id}.html', 'w').write(shell(f'{u.id}.html', u.title if u.group in u.title else f'{u.title}, {u.group}', desc, m, flat[i - 1] if i else None, flat[i + 1] if i + 1 < len(flat) else None, side))
    size = lambda f: (f'{b / 1e6:.0f} MB' if (b := os.path.getsize(f'{OUT}/pdf/{f}')) > 1e6 else f'{b / 1e3:.0f} KB') if os.path.exists(f'{OUT}/pdf/{f}') else ''
    pages = lambda w: sum(1 for _ in __import__('pypdf').PdfReader(f'{OUT}/pdf/learnkernel-{w}.pdf').pages) if os.path.exists(f'{OUT}/pdf/learnkernel-{w}.pdf') else 0
    dl = ''.join(f'<li><a class="btn" href="pdf/learnkernel-{w}.pdf">{n}</a><span>{pages(w):,} pages, PDF, {size(f"learnkernel-{w}.pdf")}. {d}</span></li>' for w, n, d in (('full', 'The whole book', 'Links work.'), ('short', 'The short version', 'Two or three pages for each language, one or two for everything else.'), ('vol1', 'Print, volume 1', 'Black and white, 7 × 10 inches.'), ('vol2', 'Print, volume 2', 'Black and white, 7 × 10 inches.'), ('vol3', 'Print, volume 3', 'Black and white, 7 × 10 inches.')))
    toc = ''.join(f'<section class="tp"><h2><a href="{us[0].id}.html">{esc(t)}</a></h2>' + (f'<p>{esc(us[0].line or line)}</p>' if us[0].kind == 'opener' else f'<p>{esc(line)}</p>') + '<ol>' + ''.join(f'<li><a href="{u.id}.html">{esc(u.title)}</a></li>' for u in us if u.kind != 'opener') + '</ol></section>' for t, line, us in ps)
    open(f'{OUT}/index.html', 'w').write(shell('index.html', TITLE, 'A free book for beginners: 19 programming languages from the first program to a finished project, statistics and AI from zero, 24 frameworks and 20 fields.', f'<article class="home hero"><p class="num">The LearnKernel book</p><h1>{TITLE}</h1><script src="../assets/js/decode.js"></script><p class="lead">Nineteen languages, from your first program to a finished project. How AI works, built from zero. Free to read here, download or print.</p><p class="me"><img src="img/author.jpg" alt="{AUTHOR}" width="72" height="72"><span>By <b>{AUTHOR}</b></span></p><p><a class="btn" href="start-here.html">Start reading</a> <a class="btn plain" href="short.html">Read the short version</a></p><h2 id="download">Download</h2><ul class="dl">{dl}</ul><h2>Contents</h2><div class="tps">{toc}</div></article>'))
    shots(); print(f'{OUT}: {len(flat) + 1} web pages')

# ---------- the short edition ----------
def short():
    import weasyprint
    U = []
    for id in ORDER:
        p = f'docs/book/short/{id}.md'
        if os.path.exists(f'{ROOT}/{p}'): r = read(p); U.append(Unit(f's-{id}', LANG[id]['name'], f'<p class="lead">{esc(read(f"docs/research/languages/{id}.md").split(chr(10))[2])}</p>' + body(after_title(r), f's-{id}'), 'Languages', 's2'))
    def brief(path, id, name, group):
        r = read(path); h = f'<p class="lead">{esc(r.split(chr(10))[2])}</p>'; w = sect(r, 'What it is'); h += body(w, f's-{id}') if w else ''
        if group == 'Fields':
            t = META['talk'].get(id); h += f'<p>{esc(re.sub("<[^>]+>", "", t["job"]["text"][0]))}</p>' if t else ''
            rows = re.findall(r'(?m)^\| (Ring [0-3]) \| ([^|]+) \| ([^|]+)', r); h += body('### The path\n\n| Ring | Goal | Build this |\n|---|---|---|\n' + ''.join(f'| {a} | {b} | {c} |\n' for a, b, c in rows), f's-{id}')
            v = [[c.strip() for c in l.strip('|\n ').split('|')] for l in sect(r, 'Stack').split('\n') if re.search(r'\| (Learn|Later|Skip) \|', l)]
            h += body('### Learn, later or skip\n\n| Tool | Verdict | Why |\n|---|---|---|\n' + ''.join(f'| {c[0]} | {c[1]} | {c[-1]} |\n' for c in v), f's-{id}')
        else:
            rs = re.findall(r'(?ms)^### (Ring \d: [^\n]+)\n+Project: ([^\n]+)\n(.*?)(?=^##|\Z)', r)
            h += body('### The path\n\n| Step | Learn | Build this |\n|---|---|---|\n' + ''.join(f'| {a.split(": ")[1]} | {", ".join(re.findall(r"(?m)^[|] (?:.)([^]]+)[]][(][^)]+[)] [|] Learn", c))} | {b} |\n' for a, b, c in rs), f's-{id}')
        ai = re.findall(r'(?m)^- (.+?) \(\[source\]', sect(r, 'What AI gets wrong')); h += ('<h3>What AI gets wrong</h3><ul>' + ''.join(f'<li>{md.renderInline(x)}</li>' for x in ai) + '</ul>') if ai else ''
        return Unit(f's-{id}', name, h, group, 's1')
    U += [brief(f'docs/research/computer/{t["id"]}.md', t['id'], t['name'], 'How computers work') for g in META['how'] for t in g['list']]
    U += [brief(f'docs/research/frameworks/{f["id"]}.md', f['id'], f['name'], 'Frameworks') for g in META['frames'] for f in g['list']]
    U += [brief(f'docs/research/fields/{id}.md', id, n, 'Fields') for id, n in [(a, b) for a, b, _ in META['fields']] + [('mobile', 'Mobile'), ('embedded', 'Embedded'), ('desktop-systems', 'Desktop and systems')]]
    k = next(i for i, u in enumerate(U) if u.group == 'Frameworks')
    U[k:k] = [Unit(f's-{i}', (r := read(f'docs/book/short/{i}.md')).split('\n')[0][2:], body(after_title(r), f's-{i}'), 'History, chance and AI', 's1') for i in ('history-computers', 'statistics', 'language-models')]
    groups = list(dict.fromkeys(u.group for u in U)); T = 'The Short Version'; ids = set()
    toc = ''.join(f'<li class="p"><b>{g}</b><ol>' + ''.join(f'<li><a href="#{u.id}">{esc(u.title)}</a></li>' for u in U if u.group == g) + '</ol></li>' for g in groups)
    intro = 'The book, cut down to what you look up. Each language gets the parts you type every day. Everything else gets its purpose, its path and what to skip. The full book explains why.'
    h = f'<section class="title"><div class="logo">{read("assets/logo/logo-on-light.svg")}</div><h1>{TITLE}</h1><p class="sub">{T}</p><p class="by">{AUTHOR}</p><p class="vol">{intro}</p></section><section class="toc"><h1>Contents</h1><ol>{toc}</ol></section><div class="start"></div>'
    h += ''.join(f'<section class="ch {u.kind}" id="{u.id}"><p class="run">{esc(u.group)}</p><h1>{esc(u.title)}</h1>{re.sub(r"<a [^>]*>(.*?)</a>", r"\1", u.html)}</section>' for u in U)
    shots(); r = weasyprint.HTML(string=f'<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>{TITLE}: {T}</title></head><body class="short">{h}</body></html>', base_url=f'{OUT}/').render(**css())
    os.makedirs(f'{OUT}/pdf', exist_ok=True); f = f'{OUT}/pdf/learnkernel-short.pdf'; r.write_pdf(f)
    from pypdf import PdfReader, PdfWriter; import cover
    os.makedirs(f'{ROOT}/print', exist_ok=True); w = PdfWriter(clone_from=f); w.remove_links(); w.write(f'{ROOT}/print/learnkernel-short-interior.pdf')  # Amazon wants the inside without a cover
    w = PdfWriter(clone_from=f); w.insert_page(PdfReader(cover.draw('front-short')).pages[0], 0); w.set_page_label(0, 0, prefix='Cover'); w.set_page_label(1, len(w.pages) - 1, style='/D', start=1); w.write(f)
    cover.draw('short', len(r.pages)); cover.draw('short', len(r.pages), True)
    web = f'<article class="home"><p class="num">The LearnKernel book</p><h1>{T}</h1><p class="lead">{intro}</p><nav class="tps" aria-label="Contents">' + ''.join(f'<section class="tp"><h2>{g}</h2><ol>' + ''.join(f'<li><a href="#{u.id}">{esc(u.title)}</a></li>' for u in U if u.group == g) + '</ol></section>' for g in groups) + '</nav></article>' + ''.join(f'<article class="{u.kind}" id="{u.id}"><p class="num">{u.group}</p><h1>{esc(u.title)}</h1>{re.sub(r"<a [^>]*>(.*?)</a>", r"\1", u.html)}<p><a href="{u.id[2:]}.html">Read the full chapter</a></p></article>' for u in U)
    open(f'{OUT}/short.html', 'w').write(shell('short.html', 'The short version', intro, web)); print(f'short: {len(r.pages)} pages')

if __name__ == '__main__':
    a = sys.argv[1:] or ['html']
    if a[0] == 'draft':
        for x in a[1:]: pdf('draft', x)
    elif a[0] == 'html': web()
    elif a[0] == 'short': short()
    else: pdf(a[0])
