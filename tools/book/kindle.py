#!/usr/bin/env python3
"""Builds the Kindle edition: EPUB 3 files that reflow, and their cover pictures. They go to print/, which is not published.

  python3 tools/book/kindle.py vol1|vol2|vol3|short …

Amazon's rules this follows (kdp.amazon.com/help, checked 30 December 2026):
  a linked contents page at the front and a two-level menu · no page numbers · tables with few columns and little text
  no forced text colour, font or size · no links to ebook shops other than Amazon · cover 1,600 × 2,560, light covers get a thin grey edge
Needs: what build.py needs, and lxml."""
import datetime, html, io, os, re, subprocess, sys, tempfile, uuid, zipfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lxml.html
from lxml import etree
import build as b, cover
from build import AUTHOR, DATE, LANG, OUT, ROOT, TITLE, esc, slug
SHOPS = r'(^|\.)(oreilly\.com|manning\.com|leanpub\.com|nostarch\.com|packtpub\.com|pragprog\.com|books\.apple\.com|gumroad\.com|kobo\.com|play\.google\.com|ebooks\.com)$'
CSS = '''h1, h2, h3, h4, h5 { text-align: left; font-weight: bold; line-height: 1.2; page-break-after: avoid; }
h1 { font-size: 1.7em; margin: 1em 0 .6em; } h2 { font-size: 1.35em; margin: 1.5em 0 .5em; } h3 { font-size: 1.2em; margin: 1.4em 0 .4em; } h4, h5 { font-size: 1.05em; margin: 1.2em 0 .3em; }
p { margin: 0 0 .7em; text-align: left; } li { margin: 0 0 .35em; } ul, ol { margin: 0 0 .8em; padding-left: 6%; }
.lead { font-size: 1.15em; margin-bottom: 1em; } .num { font-weight: bold; margin: 1em 0 0; } .num + h1 { margin-top: .1em; }
pre, code, kbd { font-family: monospace; } code, kbd { font-size: .92em; } kbd { font-weight: bold; }
pre { font-size: .8em; line-height: 1.35; margin: .3em 0 .9em; padding: .6em 2%; border: 1px solid #808080; text-align: left; }
pre.out { border-style: dashed; } pre code { font-size: 1em; } pre b { font-weight: bold; } pre i { font-style: italic; }
.cap { font-size: .9em; font-weight: bold; margin: .6em 0 .1em; page-break-after: avoid; } .cap.in { font-weight: normal; }
table { border-collapse: collapse; margin: .4em 0 1em; width: 100%; font-size: .9em; } th, td { border-bottom: 1px solid #808080; padding: .3em .7em .3em 0; text-align: left; vertical-align: top; } th { font-weight: bold; }
.row { margin: 0 0 .8em; padding: 0 0 .5em; border-bottom: 1px solid #808080; } .row p { margin: 0 0 .15em; } .row .t { font-weight: bold; }
figure { margin: .4em 0 1em; } img { max-width: 98%; } pre, code, kbd, td, a { word-wrap: break-word; } .shot img { border: 1px solid #808080; }
dt { font-weight: bold; margin-top: .6em; } dd { margin: 0 0 .5em; } .title { text-align: center; } .title h1 { text-align: center; font-size: 2em; margin-top: 2em; } .title p { text-align: center; }
nav ol { list-style-type: none; padding-left: 0; } nav ol ol { padding-left: 6%; } .part { margin-top: 30%; } .me { width: 40%; }
@media not amzn-kf8 { pre { white-space: pre-wrap; overflow-wrap: anywhere; } td code { overflow-wrap: anywhere; } }
'''

def stack(t):
    """A table with four or more columns doesn't fit a phone. Each row becomes a small block: first cell, then the others with their heading."""
    rows = t.findall('.//tr'); heads = [c.text_content().strip() for c in rows[0]]; box = lxml.html.Element('div')
    for r in rows[1:]:
        d = etree.SubElement(box, 'div'); d.set('class', 'row')
        for i, c in enumerate(r):
            if not c.text_content().strip(): continue
            c.tag = 'p'; c.attrib.clear(); d.append(c)
            if i: k = lxml.html.Element('span'); k.text = f'{heads[i]}: '; k.tail = c.text; c.text = None; c.insert(0, k)
            else: c.set('class', 't')
    return box

def page(u, h, ids, here, lost):
    """One chapter as clean XHTML."""
    root = lxml.html.fragment_fromstring(h, create_parent='section')
    for e in root.xpath('//pre//span'):  # colours vanish on e-ink: keep bold words and italic comments
        c = (e.get('class') or '').split() or ['']; e.attrib.clear()
        if c[0] in ('k', 'kd', 'kr', 'kn', 'nt'): e.tag = 'b'
        elif c[0] in ('c', 'c1', 'cm', 'ch'): e.tag = 'i'
        else: e.drop_tag()
    for e in root.iter('pre'): e.set('class', e.get('class', '').split()[0])
    for e in list(root.iter('div')):
        if e.get('class') == 'tw': e.drop_tag()
    for t in list(root.iter('table')):
        n = len(t.findall('.//tr')[0])
        if n >= 4 and u.kind not in ('lesson', 'answers', 'idea', 'front'): new = stack(t); new.tail = t.tail; t.getparent().replace(t, new)
        else: t.attrib.clear()
    anchors = set(root.xpath('//@id'))
    for a in list(root.iter('a')):
        href = a.get('href', ''); to = b.target(href, ids); host = re.sub(r'^https?://|[/?#].*', '', href)
        if to: a.set('href', f'{to}.xhtml')
        elif href.startswith('#') and href[1:] in anchors: pass
        elif re.match('https?://', href) and not re.search(SHOPS, host):
            if a.text_content().strip().lower() == 'source': a.text = 'source: ' + host.removeprefix('www.')  # Amazon asks for links that say where they go
            a.set('href', href.replace(' ', '%20'))
        else:
            if href.startswith('http'): lost.append(href)
            a.drop_tag()
    for e in root.iter():
        for k in ('style', 'tabindex', 'role', 'aria-label'): e.attrib.pop(k, None)
        if e.tag in ('td', 'th', 'b', 'p', 'ol', 'dl', 'span') and e.get('class') not in ('t', 'lead', 'cap', 'cap in'): e.attrib.pop('class', None)
    pics = set()
    for i in root.iter('img'): pics.add(os.path.basename(i.get('src'))); i.set('src', 'img/' + os.path.basename(i.get('src')))
    return etree.tostring(root, encoding='unicode', method='xml'), pics

def wrap(title, inner, kind=''):
    t = f'<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="en-GB" xml:lang="en-GB"><head><title>{esc(title)}</title><link rel="stylesheet" type="text/css" href="book.css"/></head><body{kind}>{inner}</body></html>'
    etree.fromstring(t.encode()); return t

def short_parts():
    """The short edition, read back from its web page."""
    s = open(f'{OUT}/short.html', encoding='utf8').read(); us = [b.Unit(i, html.unescape(t), h, html.unescape(g), 'short') for i, g, t, h in re.findall(r'<article class="[^"]*" id="([^"]+)"><p class="num">(.*?)</p><h1>(.*?)</h1>(.*?)<p><a href="[^"]*">Read the full chapter</a></p></article>', s, re.S)]
    return [(g, '', [u for u in us if u.group == g]) for g in dict.fromkeys(u.group for u in us)]

def jacket(which):
    """The front cover, made taller to 1 : 1.6 with more of the same paper."""
    import weasyprint
    from PIL import Image, ImageOps
    n = '' if which == 'short' else cover.name(which) if hasattr(cover, 'name') else f'Volume {which[-1]}'; c = b.css()
    body = f'<div class="wrap" style="width:7in;height:11.2in">{cover.picture(which, 0, 700, 1120)}<div style="position:absolute;top:.475in;left:0">{cover.front(0, n, cover.SUB[which])}</div></div>'
    off = ''.join(f'@{y}-{x}{{content:none}}' for y in ('top', 'bottom') for x in ('left', 'center', 'right'))  # no running heads
    f = f'{tempfile.gettempdir()}/kindle-{which}'; weasyprint.HTML(string=f'<body>{body}</body>').write_pdf(f + '.pdf', font_config=c['font_config'], stylesheets=[*c['stylesheets'], weasyprint.CSS(string=''.join(f'@page{p}{{size:7in 11.2in;margin:0;{off}}}' for p in ('', ':right', ':left')) + cover.STYLE, font_config=c['font_config'])])
    subprocess.run(['pdftoppm', '-singlefile', '-png', '-scale-to-x', '1592', '-scale-to-y', '2552', f + '.pdf', f], check=True)
    out = f'{ROOT}/print/learnkernel-{which}-kindle-cover.jpg'; ImageOps.expand(Image.open(f + '.png').convert('RGB'), 4, '#808080').save(out, quality=93, dpi=(300, 300)); return out

def build(which):
    ps = short_parts() if which == 'short' else b.parts(which); ids = {u.id for _, _, us in ps for u in us}; lost = []; pics = {'author.jpg'}; files = []; menu = []
    name = 'The Short Version' if which == 'short' else f'Volume {which[-1]}'; full = f'{TITLE}: {name}' if which == 'short' else f'{TITLE}, {name}'; sub = cover.SUB[which].replace('The short version: what', 'What')
    files.append(('title', full, f'<section class="title" epub:type="titlepage"><h1>{TITLE}</h1><p><b>{name}</b></p><p>{esc(sub)}</p><p>{AUTHOR}</p></section>'))
    files.append(('about', 'About this book', f'<section><h1>About this book</h1><p><img class="me" src="img/author.jpg" alt="{AUTHOR}"/></p><p><b>{AUTHOR}</b><br/>Maker of LearnKernel</p><p>The website is free: <a href="{b.SITE}">learnkernel.site</a></p><p>Links, prices, rankings and versions were last checked on 29 and 30 December 2026. They change. Check the page itself before you pay for anything.</p><p>Every output in the lessons came from running the program beside it. The lessons were written with the help of AI and checked by running the code.</p><p>Names of languages, tools and courses belong to their owners. LearnKernel is not connected to them.</p><p>Long lines of code continue on the next line on a small screen. Turn the device sideways, or choose a smaller letter, and they fit better.</p><p>Built {DATE}.</p></section>'))
    for t, line, us in ps:
        if us[0].kind == 'opener': first = us[0].id
        else: first = 'part-' + slug(t); files.append((first, t, f'<section class="part"><h1>{esc(t)}</h1>{f"<p>{esc(line)}</p>" if line else ""}</section>'))
        kids = []; n = 0
        for u in us:
            h = u.html; n += u.kind == 'lesson'
            if u.id == 'start-here':  # two sentences that are only true on paper
                h, k = re.subn(r'<p>A small number after a name.*?</p>\n?', '', h, flags=re.S); assert k == 1
                h, k = re.subn('What is on a page', 'What the boxes mean', h); assert k == 1
                if which == 'vol1': h, k = re.subn(r'You can read about it in <a[^>]*>How people learn</a>, near the end of the book\.', 'You can read about it in How people learn, on the website and in Volume 3.', h); assert k == 1
            x, p = page(u, h, ids, u.id, lost); pics |= p; num = f'<p class="num">{esc(u.group)} {n}</p>' if u.kind == 'lesson' else ''
            files.append((u.id, u.title, f'{num}<h1>{esc(u.title)}</h1>{x}'))
            if u.id != first: kids.append((u.id, u.title))
        menu.append((first, t, kids))
    li = lambda i, t, k=(): f'<li><a href="{i}.xhtml">{esc(t)}</a>' + (f'<ol>{"".join(li(*x) for x in k)}</ol>' if k else '') + '</li>'
    nav = wrap('Contents', f'<nav epub:type="toc" id="toc"><h1>Contents</h1><ol>{li("about", "About this book")}{"".join(li(*m) for m in menu)}</ol></nav><nav epub:type="landmarks" hidden="hidden"><ol><li><a epub:type="toc" href="nav.xhtml">Contents</a></li><li><a epub:type="bodymatter" href="{menu[0][0]}.xhtml">Start</a></li></ol></nav>')
    uid = f'urn:uuid:{uuid.uuid5(uuid.NAMESPACE_URL, b.SITE + "book/kindle/" + which)}'; k = [0]
    def pt(i, t, kids=()): k[0] += 1; return f'<navPoint id="n{k[0]}" playOrder="{k[0]}"><navLabel><text>{esc(t)}</text></navLabel><content src="{i}.xhtml"/>{"".join(pt(*x) for x in kids)}</navPoint>'
    ncx = f'<?xml version="1.0" encoding="utf-8"?><ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1" xml:lang="en-GB"><head><meta name="dtb:uid" content="{uid}"/><meta name="dtb:depth" content="2"/><meta name="dtb:totalPageCount" content="0"/><meta name="dtb:maxPageNumber" content="0"/></head><docTitle><text>{esc(full)}</text></docTitle><navMap>{pt("about", "About this book")}{"".join(pt(*m) for m in menu)}</navMap></ncx>'
    jpg = jacket(which); man = ''.join(f'<item id="x-{i}" href="{i}.xhtml" media-type="application/xhtml+xml"/>' for i, _, _ in files) + ''.join(f'<item id="i-{p.split(".")[0]}" href="img/{p}" media-type="image/{"jpeg" if p.endswith("jpg") else "png"}"/>' for p in sorted(pics))
    spine = [i for i, _, _ in files]; spine.insert(1, None)
    series = '' if which == 'short' else f'<meta property="belongs-to-collection" id="series">{TITLE}</meta><meta refines="#series" property="collection-type">series</meta><meta refines="#series" property="group-position">{which[-1]}</meta>'
    opf = f'''<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid" xml:lang="en-GB"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">{uid}</dc:identifier><dc:title>{esc(full)}</dc:title><dc:creator>{AUTHOR}</dc:creator><dc:language>en-GB</dc:language><dc:description>{esc(sub)}</dc:description><meta property="dcterms:modified">{datetime.datetime.now(datetime.UTC):%Y-%m-%dT%H:%M:%SZ}</meta>{series}<meta name="cover" content="cover"/></metadata><manifest><item id="cover" href="img/cover.jpg" media-type="image/jpeg" properties="cover-image"/><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/><item id="css" href="book.css" media-type="text/css"/>{man}</manifest><spine toc="ncx">{"".join(f'<itemref idref="{"nav" if i is None else "x-" + i}"/>' for i in spine)}</spine><guide><reference type="toc" title="Contents" href="nav.xhtml"/></guide></package>'''
    b.shots(); out = f'{ROOT}/print/learnkernel-{which}-kindle.epub'; os.makedirs(os.path.dirname(out), exist_ok=True)
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        z.writestr('mimetype', 'application/epub+zip', zipfile.ZIP_STORED)
        z.writestr('META-INF/container.xml', '<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/book.opf" media-type="application/oebps-package+xml"/></rootfiles></container>')
        for n, d in (('book.opf', opf), ('nav.xhtml', nav), ('toc.ncx', ncx), ('book.css', CSS)): z.writestr(f'OEBPS/{n}', d)
        for i, t, x in files: z.writestr(f'OEBPS/{i}.xhtml', wrap(t, x))
        for p in sorted(pics): z.write(f'{OUT}/img/{p}', f'OEBPS/img/{p}')
        z.write(jpg, 'OEBPS/img/cover.jpg')
    print(f'{os.path.basename(out)}: {len(files) + 1} pages, {len(pics)} pictures, {os.path.getsize(out) / 1e6:.2f} MB, {len(set(lost))} shop or dead links kept as text')

if __name__ == '__main__':
    for w in sys.argv[1:] or ['vol1', 'vol2', 'vol3', 'short']: build(w)
