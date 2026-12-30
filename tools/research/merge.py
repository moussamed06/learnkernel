import json,re,sys,os
from urllib.parse import urlparse
R='/home/user/learnkernel/'; D='/tmp/claude-0/s/712389914895/scratchpad/deep/out/'
host=lambda u:re.sub(r'^(www|en)\.','',urlparse(u).netloc)
k=lambda n:str(n) if n<1000 else f'{n/1000:.0f}k' if n>=9950 else f'{n/1000:.1f}k'
nd=lambda s:re.sub(r'\s+',' ',s.replace('|','/')).strip().rstrip('.')
def sec(md,name,body):
    a=re.search(rf'^## {re.escape(name)}\n',md,re.M); assert a,name
    b=md.find('\n## ',a.end()); b=len(md) if b<0 else b+1
    return md[:a.end()]+'\n'+body.strip()+'\n\n'+md[b:]
for id in sys.argv[1:]:
    a=json.load(open(D+id+'.a.checked.json')); b=json.load(open(D+id+'.b.checked.json'))
    bad=[(x.get('name') or x.get('topic') or x.get('repo') or x.get('id'),v) for d in(a,b) for l in d.values() if isinstance(l,list) for x in l for v in x['check'].values() if v!='ok']
    print(id,'not ok:',bad)
    for d in(a,b):
        for l in d.values():
            if isinstance(l,list):
                for x in l:
                    for q in('url','price_url'):
                        if q in x: x[q]=x[q].replace('(','%28').replace(')','%29')
    # curriculum: every topic becomes a link
    p=R+f'docs/research/curriculum/{id}.md'; md=open(p).read(); U={(x['part'],x['topic']):x['url'] for x in a['topics']}; used=set()
    old=json.load(open(D+'../in/'+id+'.topics.json')); parts={}
    for q,t in old: parts.setdefault(q,[]).append(t)
    fp=R+f'tools/fields/{id}.mjs'; own=open(fp).read() if os.path.exists(fp) else ''; m=re.search(r'\n  extra: \{(.*?)\},',own); ring={}
    if m:
        ring={x.strip().strip("'"):n for x,n in re.findall(r"('[^']+'|\w+): (\d)",m[1])}
        open(R+f'tools/fields/{id}.mjs','w').write(own.replace(m[0],''))
    out=[];miss=False
    for l in md.split('\n'):
        if l.startswith('## '): miss=l.startswith('## What the roadmap misses')
        c=[x.strip() for x in l.strip().split('|')]
        if len(c)>5 and c[2] in('Learn','Later','Skip'):
            new=[]
            for t in parts[c[1]]:
                if (c[1],t) in U:
                    used.add((c[1],t)); n,s,rest=t.partition('. Checkpoint'); new.append(f'[{n}]({U[(c[1],t)]})'+(s+rest))
                else: new.append(t)
            c[4]='; '.join(new)
            if miss and not(len(c)>7 and c[6]): c=c[:-1]+[ring[c[1]],'']
            l='| '+' | '.join(c[1:-1])+' |'
        elif miss and l.startswith('| Part'): l='| Part | Verdict | Why | Topics | Source | Ring |'
        elif miss and l.startswith('| ---'): l='| --- | --- | --- | --- | --- | --- |'
        elif miss and not l.strip() and out and out[-1].startswith('| ') and '---' not in out[-1]:
            for x in a['missing']: out.append(f"| {nd(x['part'])} | {x['verdict']} | {nd(x['why'])} | {x['topics']} | [{host(x['url'])}]({x['url']}) | {x['ring']} |")
        out.append(l)
    assert used==set(U),set(U)-used
    open(p,'w').write('\n'.join(out))
    # field page
    p=R+f'docs/research/fields/{id}.md'; md=open(p).read()
    rt=lambda L:'| Repository | Why | Stars | Last push |\n| --- | --- | --- | --- |\n'+'\n'.join(f"| [{x['repo']}](https://github.com/{x['repo']}) | {nd(x['why'])} | {k(x['stars'])} | {x['pushed']} |" for x in L)
    li=lambda L,f=lambda x:'':'\n'.join(f"- [{x['name']}]({x['url']}){' †' if x.get('blocked') else ''}. {nd(x['why'])}{f(x)}" for x in L)
    esc=lambda s:s.replace('[','(').replace(']',')')
    md=sec(md,'Libraries and tools',rt(b['libs'])); md=sec(md,'Repositories to learn from',rt(b['repos'])); md=sec(md,'Free courses',li(b['free']))
    md=sec(md,'Paid courses','| Course | Why | Price | Price source |\n| --- | --- | --- | --- |\n'+'\n'.join(f"| [{x['name']}]({x['url']}) | {nd(x['why'])} | {nd(x['price'])} | [{host(x['price_url'])}]({x['price_url']}) |" for x in b['paid']))
    if '\n## Books\n' not in md: md=md.replace('\n## YouTube\n','\n## Books\n\n\n## YouTube\n')
    md=sec(md,'Books',li(b['books'],lambda x:'. Free to read' if x['free'] else '. Paid'))
    md=sec(md,'YouTube','\n'.join(f"- [{esc(x['title'])}](https://www.youtube.com/watch?v={x['id']}), {x['channel'].rstrip('.')}. {nd(x['why'])}" for x in b['videos']))
    md=sec(md,'History','| Year | What happened | Source |\n| --- | --- | --- |\n'+'\n'.join(f"| {x['year']} | {nd(x['what'])} | [{host(x['url'])}]({x['url']}) |" for x in b['history']))
    i=md.index('What the numbers say:'); j=md.index('Our view:',i)
    md=md[:i]+'What the numbers say:\n\n'+'\n'.join(f"- {nd(x['claim'])} ([source]({x['url']}))." for x in b['ai'])+'\n\n'+md[j:]
    md=sec(md,'Official sources',li(b['sources']))
    open(p,'w').write(md)
