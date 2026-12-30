#!/usr/bin/env python3
"""Runs every example in the book and writes its real output under it.

  python3 tools/book/check.py python            run, compare, report
  python3 tools/book/check.py python --write    run, and write the outputs into the file

A code block runs when its first line says so:
  ```python run              run it, print what it shows
  ```python run fail         it must fail; the error message is shown
  ```python run in="Sara|3"  typed input, | means Enter
  ```python run args="a b"   command-line arguments
  ```text file=menu.txt      a file that later blocks in the same chapter can open
  ```sql setup               runs before every later sql block in the chapter, without output
Blocks without "run" are parts of a program, or commands for the reader. They are counted.
LK_TOOLS points at the folder with the compilers that are not on the PATH (default /opt/lk)."""
import fcntl, hashlib, json, os, re, shutil, subprocess, sys, tempfile, time
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LK = os.environ.get('LK_TOOLS', '/opt/lk')
CACHE = os.environ.get('LK_CACHE', os.path.join(tempfile.gettempdir(), 'lk-book-cache'))
WIDTH = 72
KT = ':'.join(f'{LK}/kotlin/{j}' for j in sorted(os.listdir(f'{LK}/kotlin')) if j.endswith('.jar') and '1.8.0' not in j) if os.path.isdir(f'{LK}/kotlin') else ''
JV = f'{LK}/jdk/bin/java -XX:TieredStopAtLevel=1 -Xshare:auto'
# language: (file name, commands). The last command is the program itself; the ones before it build.
RUN = {
  'python': ('main.py', ['python3 main.py']),
  'javascript': ('main.mjs', ['node main.mjs']),
  'typescript': ('main.mts', ['tsc --noEmit --strict --target es2024 --module nodenext --skipLibCheck --types node --typeRoots '+LK+'/ts/node_modules/@types main.mts', 'node main.mts']),
  'rust': ('main.rs', ['rustc --edition 2024 -A dead_code -o main main.rs', './main']),
  'go': ('main.go', ['go build -o main main.go', './main']),
  'java': ('Main.java', [f'{LK}/jdk/bin/javac Main.java', f'{JV} Main']),
  'kotlin': ('main.kt', [f'{JV} -Xmx700m -cp {KT} org.jetbrains.kotlin.cli.jvm.K2JVMCompiler -nowarn -no-stdlib -no-reflect -cp {KT} -d out main.kt', f'{JV} -cp out:{KT} MainKt']),
  'c': ('main.c', ['gcc -std=c17 -Wall -Wextra -o main main.c -lm', './main']),
  'cpp': ('main.cpp', ['g++ -std=c++20 -Wall -Wextra -o main main.cpp', './main']),
  'csharp': ('main.cs', ['dotnet run main.cs --']),
  'php': ('main.php', ['php main.php']),
  'r': ('main.R', ['Rscript --vanilla main.R']),
  'swift': ('main.swift', [f'{LK}/swift/usr/bin/swiftc -swift-version 6 -o main main.swift', './main']),
  'dart': ('main.dart', [f'{LK}/dart-sdk/bin/dart main.dart']),
  'bash': ('main.sh', ['bash main.sh']),
  'sql': ('main.sql', ['sqlite3 -bail -header -column shop.db < main.sql']),
  'asm': ('main.asm', ['nasm -felf64 main.asm', 'ld -o main main.o', './main']),
  'gdscript': ('main.gd', [f'{LK}/godot/godot --headless --no-header --path . -s play.gd --quit-after 200']),
}
ENV = {k: v for k, v in os.environ.items() if k not in ('JAVA_TOOL_OPTIONS', '_JAVA_OPTIONS')}
ENV.update(NO_COLOR='1', NODE_NO_WARNINGS='1', DOTNET_CLI_TELEMETRY_OPTOUT='1', DOTNET_NOLOGO='1', DOTNET_CLI_UI_LANGUAGE='en', LC_ALL='C.UTF-8', PYTHONDONTWRITEBYTECODE='1', RUST_BACKTRACE='0')
FENCE = re.compile(r"^(?P<ind> *)```(\S+)([^\n]*)\n(.*?)^(?P=ind)```[ ]*$", re.M | re.S)

class Slot:
    """At most four programs at a time on this machine, over all running checks."""
    def __enter__(self):
        os.makedirs(CACHE, exist_ok=True)
        while True:
            for i in range(4):
                self.f = open(f'{CACHE}/slot{i}', 'w')
                try: fcntl.flock(self.f, fcntl.LOCK_EX | fcntl.LOCK_NB); return self
                except BlockingIOError: self.f.close()
            time.sleep(.05)
    def __exit__(self, *a): self.f.close()

def opts(s):
    o = {m[1]: m[3] if m[3] is not None else m[2] for m in re.finditer(r'(\w+)=("([^"]*)"|\S+)', s)}
    o['words'] = re.sub(r'\w+=("[^"]*"|\S+)', '', s).split()
    return o

def execute(lang, code, o, files, setup):
    """Returns (ok, output, seconds)."""
    name, cmds = RUN[lang]
    if lang == 'sql' and setup: code = '.output /dev/null\n' + setup + '\n.output stdout\n' + code
    key = hashlib.sha256(json.dumps([lang, code, o.get('in'), o.get('args'), files, cmds]).encode()).hexdigest()
    hit = f'{CACHE}/{key}.json'
    if os.path.exists(hit): return json.load(open(hit))
    d = tempfile.mkdtemp(prefix='lk'); t = time.time(); out = ''; ok = True
    try:
        for n, body in files.items():
            os.makedirs(os.path.dirname(os.path.join(d, n)) or d, exist_ok=True); open(os.path.join(d, n), 'w').write(body)
        open(os.path.join(d, name), 'w').write(code)
        if lang == 'gdscript':  # a script for a Node needs a scene to live in
            open(f'{d}/project.godot', 'w').write('config_version=5\n[debug]\nsettings/stdout/print_fps=false\n')
            open(f'{d}/play.gd', 'w').write('extends SceneTree\nfunc _initialize():\n\tvar s = load("res://main.gd")\n\tif s == null or not s.can_instantiate():\n\t\tquit(1)\n\t\treturn\n\troot.add_child(s.new())\n')
        with Slot():
            for i, c in enumerate(cmds):
                last = i == len(cmds) - 1
                if last and o.get('args'): c += ' ' + o['args']
                try:
                    r = subprocess.run(['bash', '-c', c], cwd=d, env={**ENV, 'HOME': ENV.get('HOME', '/root')}, input=(o.get('in', '').replace('|', '\n') + '\n') if last and 'in' in o else ('' if lang != 'sql' else None), capture_output=True, text=True, errors='replace', timeout=20 if last and lang not in ('csharp', 'gdscript') else 90)
                except subprocess.TimeoutExpired: ok, out = False, 'TIMEOUT'; break
                if last: out = r.stdout + r.stderr
                if r.returncode: ok = False; out = r.stdout + r.stderr; break
                if not last and r.stderr.strip() and lang in ('c', 'cpp', 'rust'): out = r.stderr; ok = False; break  # a warning counts as a mistake
        out = out.replace(os.path.realpath(d) + '/', '').replace(d + '/', '').replace(d, '')
        if lang == 'kotlin': out = re.sub(r'^WARNING: .*\n?', '', out, flags=re.M)
        if lang == 'gdscript': out = re.sub(r'^ERROR: Failed to load script.*\n?|^\s+(?:at: (?:load|GDScript::reload) \((?!res://main).*|GDScript backtrace.*|\[\d+\] .*play\.gd.*)\n?', '', out, flags=re.M)
        out = '\n'.join(l.rstrip() for l in out.replace('\r', '').split('\n')).strip('\n')
        res = [ok, out, round(time.time() - t, 1)]
        if out != 'TIMEOUT': json.dump(res, open(hit, 'w'))
        return res
    finally: shutil.rmtree(d, ignore_errors=True)

# The humanizer scan: https://github.com/blader/humanizer (MIT). A match is a place to look, not a verdict.
TELLS = {'dash': r'—|\s–\s', 'not just X but Y': r"\bnot (?:just|only|merely|simply)\b|\bisn[’']t just\b|\bmore than just\b", 'closer': r"\bThat[’']s (?:it|all|the (?:whole|real|magic|beauty|power))\b|\band that[’']s (?:it|all)\b|\bUltimately\b|\bIn (?:short|summary|conclusion)\b|let that sink",
  'run-up': r"\bLet[’']s (?:dive|explore|take a look|look at|break)|\bHere[’']s (?:the thing|what|why|how)|\bHonestly\b|\b(?:The|Here is the) (?:trick|secret|catch|key|magic) is\b|\bIt[’']s worth noting|\bNote that\b", 'deep saying': r"at its core|the heart of|under the hood|what really matters|second nature",
  'AI word': r"\b(?:additionally|crucial|delv\w+|enduring|intricate|landscape|pivotal|robust|showcas\w+|tapestry|testament|underscor\w+|seamless\w*|leverag\w+|empower\w*|elevat\w+|unlock\w*|harness\w*|vibrant|foster\w*|journey|powerful|elegant\w*|effortless\w*|simply|furthermore|moreover)\b",
  'sales': r"breathtaking|groundbreaking|game.chang\w+|cutting.edge|world.class|\bblazing", 'chat': r"Great question|I hope this helps|let me know if|Congratulations|Happy coding", '-ing tail': r", (?:highlighting|underscoring|reflecting|showcasing|ensuring|making it)\b",
  'clipped run': r"(?:(?:^|(?<=[.!?] ))(?:[\w’',]+ ?){1,3}[.!?] ){3,}"}

def prose(md):
    md = FENCE.sub('', md); md = re.sub(r'`[^`\n]*`', 'x', md); md = re.sub(r'\]\([^)]*\)', ']', md)
    return re.sub(r'“[^”]*”|"[^"\n]*"', 'q', md)

def check(path, write=False):
    md = open(path, encoding='utf8').read(); jobs = []; bad = []; files = {}; setup = ''; loose = 0; last_h = ''
    heads = [(m.start(), m[0]) for m in re.finditer(r'^## .*$', FENCE.sub(lambda m: ' ' * len(m[0]), md), re.M)]
    for m in FENCE.finditer(md):
        h = next((t for p, t in reversed(heads) if p < m.start()), '')
        if h != last_h: files, setup, last_h = {}, '', h
        ind, lang, o, code = m[1], m[2], opts(m[3]), re.sub(rf'(?m)^{m[1]}', '', m[4]); line = md.count('\n', 0, m.start()) + 1
        for i, l in enumerate(code.split('\n')):
            if len(l) > WIDTH and lang != "output": bad.append(f'{line + 1 + i}: line of {len(l)} characters, the page fits {WIDTH}')
        if lang == 'output': continue
        if 'file' in o: files = {**files, o['file']: code}; continue
        if 'setup' in o['words']: setup += code; continue
        if 'run' in o['words'] and lang in RUN: jobs.append((m, line, lang, code, o, files, setup))
        else: loose += 1
    with ThreadPoolExecutor(4) as ex: res = list(ex.map(lambda j: execute(j[2], j[3], j[4], j[5], j[6]), jobs))
    new, pos, ran = [], 0, 0
    for (m, line, lang, code, o, _, _), (ok, out, sec) in zip(jobs, res):
        want = 'fail' not in o['words']; ran += 1
        if ok != want: bad.append(f'{line}: {"should run but failed" if want else "should fail but ran"}:\n      ' + out[:900].replace('\n', '\n      '))
        ind = m[1]; nxt = re.compile(rf'\n*{ind}```output\n(.*?)^{ind}```[ ]*$', re.M | re.S).match(md, m.end())
        for l in out.split('\n'):
            if len(l) > WIDTH and ok and want: bad.append(f'{line}: its output has a line of {len(l)} characters, the page fits {WIDTH}'); break
        if write and ok == want:
            new.append(md[pos:m.end()] + ('\n\n' + re.sub(r'(?m)^(?=.)', ind, f'```output\n{out}\n```') if out else '')); pos = nxt.end() if nxt else m.end()
        elif ok == want and (re.sub(rf'(?m)^{ind}', '', nxt[1]).strip('\n') if nxt else '') != out: bad.append(f'{line}: the printed output is not what the program shows (use --write)')
    if write: open(path, 'w', encoding='utf8').write(''.join(new) + md[pos:])
    p = prose(md); tells = [f'{p.count(chr(10), 0, m.start()) + 1}~ {k}: “{p[max(0, m.start() - 25):m.end() + 30].strip()}”'.replace('\n', ' ') for k, r in TELLS.items() for m in re.finditer(r, p, re.I if k not in ('clipped run', 'run-up') else 0)]
    return dict(ran=ran, loose=loose, words=len(re.sub(r'^```.*$', '', md, flags=re.M).split()), chapters=len(heads), bad=bad, tells=tells)

if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if not x.startswith('--')]; fail = 0
    import glob
    for f in ([p for x in a for p in glob.glob(f'{ROOT}/docs/book/*/{x}.md')] if a else sorted(glob.glob(f'{ROOT}/docs/book/*/*.md'))):
        r = check(f, '--write' in sys.argv); fail += len(r['bad'])
        print(f"{os.path.relpath(f, ROOT)}: {r['words']} words, {r['chapters']} chapters, {r['ran']} programs run, {r['loose']} blocks not run, {len(r['bad'])} problems, {len(r['tells'])} style matches")
        for b in r['bad']: print('  FIX', b)
        for t in r['tells'][:40]: print('  look', t)
    sys.exit(bool(fail))
