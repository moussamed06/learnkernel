#!/usr/bin/env python3
"""Usage: python3 -I check.py FILE.json   Checks every link, repo, video and quote. Prints only problems, then a count.
Writes FILE.checked.json with stars, dates, video titles. Results are cached and shared, so running it again is cheap."""
import sys,json,re,os,html,time,random,hashlib,subprocess,concurrent.futures as cf
H=os.path.dirname(os.path.abspath(__file__)); C=H+'/cache/'
def raw(u,ua='Mozilla/5.0 (X11; Linux x86_64) Chrome/140'):
    p=C+hashlib.sha1((ua[:5]+u).encode()).hexdigest()
    if os.path.exists(p):
        s,_,b=open(p,encoding='utf8').read().partition('\n'); return s,b
    for n in range(4):
        r=subprocess.run(['curl','-sSL','-m','25','--max-filesize','15000000','--compressed','--proto','=http,https','-A',ua,'-w','\n%{http_code}','--',u],capture_output=True).stdout
        b,_,s=r.decode('utf8','ignore').rpartition('\n')
        if s not in('429','000','500','502','503','504'): break
        time.sleep(2**n+random.random()*2)
    if s in('200','404','410','403'):
        t=p+f'.{os.getpid()}'; open(t,'w',encoding='utf8').write(s+'\n'+b); os.replace(t,p)
    return s,b
def text(b): return re.sub(r'\s+',' ',html.unescape(re.sub(r'<(script|style)\b[\s\S]*?</\1>|<[^>]+>',' ',b)))
def repo(n):
    s,b=raw('https://repos.ecosyste.ms/api/v1/hosts/GitHub/repositories/'+n.replace('/','%2F'),'curl/8')
    try: j=json.loads(b); return dict(repo=j['full_name'],stars=j['stargazers_count'],pushed=(j['pushed_at'] or '')[:10],archived=j['archived'])
    except Exception: return None
def video(i):
    s,b=raw(f'https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v={i}')
    try: j=json.loads(b); return dict(title=j['title'],channel=j['author_name'])
    except Exception: return s
def link(u,ev=None):
    if not re.match(r'https?://[^\s]+$',u or ''): return 'BAD not a web address'
    m=re.match(r'https://github\.com/([\w.-]+/[\w.-]+)/?$',u)
    if m: return 'ok' if repo(m[1]) else 'DEAD repo'
    if u.startswith('https://github.com/'): return 'BLOCKED github sub-page, use another address'
    m=re.match(r'https://www\.youtube\.com/watch\?v=([\w-]{11})',u)
    if m: return 'ok' if isinstance(video(m[1]),dict) else 'DEAD video'
    s,b=raw(u)
    if s in('404','410'): return 'DEAD '+s
    if s!='200': return 'BLOCKED '+s
    if ev is not None:
        t=text(b)
        if not ev.strip(): return 'NOQUOTE evidence is empty'
        n=lambda x:re.sub(r'\W+',' ',x).lower().strip()
        if n(ev) not in n(t) and n(ev) not in n(b): return 'NOQUOTE the page does not contain: '+ev[:80]
    return 'ok'
def main(f):
    d=json.load(open(f,encoding='utf8')); jobs=[]
    for k in('topics','free','books','sources'):
        for x in d.get(k,[]): jobs.append((k,x,lambda x=x:link(x.get('url'))))
    for k in('missing','history','ai'):
        for x in d.get(k,[]): jobs.append((k,x,lambda x=x:link(x.get('url'),x.get('evidence',''))))
    for x in d.get('paid',[]):
        jobs.append(('paid',x,lambda x=x:link(x.get('url')))); jobs.append(('paid price',x,lambda x=x:link(x.get('price_url'),x.get('price_evidence',''))))
    def rp(x):
        r=repo(x['repo'])
        if not r: return 'DEAD repo'
        x.update(r); return 'ARCHIVED' if r['archived'] else 'ok'
    def vd(x):
        r=video(x['id'])
        if not isinstance(r,dict): return 'DEAD video '+r
        x.update(r); return 'ok'
    for k in('libs','repos'):
        for x in d.get(k,[]): jobs.append((k,x,lambda x=x:rp(x)))
    for x in d.get('videos',[]): jobs.append(('videos',x,lambda x=x:vd(x)))
    def go(j):
        try: return j[2]()
        except Exception as e: return 'ERROR '+repr(e)[:80]
    bad=0
    with cf.ThreadPoolExecutor(12) as p:
        for (k,x,_),r in zip(jobs,p.map(go,jobs)):
            x.setdefault('check',{})[k]=r
            if r!='ok': bad+=1; print(f"{k}: {r} | {x.get('topic') or x.get('name') or x.get('what') or x.get('claim') or x.get('repo') or x.get('id')} | {x.get('url','')}")
    I=H+'/in/'+str(d.get('id'))+'.topics.json'
    if os.path.exists(I) and d.get('topics') is not None:
        want={(a,b) for a,b in json.load(open(I))}; got={(x.get('part'),x.get('topic')) for x in d['topics']}
        L=sorted(want-got); print('topics without a link:',len(L),L[:25]); 
        if got-want: print('topics not on the list (fix the spelling):',sorted(map(str,got-want))[:10])
    json.dump(d,open(f.removesuffix('.json')+'.checked.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
    print(f'{len(jobs)} checks, {bad} problems |',{k:len(v) for k,v in d.items() if isinstance(v,list)})
if __name__=='__main__': main(sys.argv[1])
