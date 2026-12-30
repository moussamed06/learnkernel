import json,re,os
R='/home/user/learnkernel/docs/research/'; D=os.path.dirname(os.path.abspath(__file__)); RM='/tmp/claude-0/s/712389914895/scratchpad/rm/'
src={'ai-engineering':'ai-engineer','games':'game-developer','cybersecurity':'cyber-security','red-teaming':'ai-red-teaming','vibe-coding':'claude-code','data-structures':'datastructures-and-algorithms','software-architecture':'Software_Architect_Roadmap'}
ids='frontend backend full-stack games data machine-learning ai-engineering ai-agents prompt-engineering vibe-coding python-science cybersecurity red-teaming devops software-architecture data-structures blockchain'.split()
def split(s):
    o=[];d=0;c=''
    for ch in s:
        d+=(ch=='(')-(ch==')')
        if ch==';' and d==0: o.append(c.strip()); c=''
        else: c+=ch
    return [x for x in o+[c.strip()] if x]
tot=0
for i in ids:
    p=R+f'curriculum/{i}.md'; T=[]
    if os.path.exists(p):
        for l in open(p):
            m=[x.strip() for x in l.strip().split('|')]
            if len(m)>5 and m[2] in('Learn','Later','Skip'): T+=[(m[1],t) for t in split(m[4])]
        json.dump(T,open(D+f'/in/{i}.topics.json','w'),ensure_ascii=False,indent=0)
    rm=RM+src.get(i,i)+'.txt'; tot+=len(T)
    print(i,len(T),'topics', rm if os.path.exists(rm) else 'NO ROADMAP TEXT')
print(tot)
