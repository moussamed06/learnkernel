import json,sys
i=sys.argv[1];a=json.load(open(f'out/{i}.a.json'));b=json.load(open(f'out/{i}.b.json'))
p=''
for t in a['topics']:
    if t['part']!=p:p=t['part'];print('#',p)
    print(' ',t['topic'][:42],'|',t['url'].replace('https://','').replace('www.','')[:95])
for m in a['missing']:print('M',m['ring'],m['verdict'],m['part'],'|',m['why'],'|',m['topics'],'|',m['url'][:80])
for k in('libs','repos','free','paid','books','videos','history','ai','sources'):
    for x in b[k]:print(k[:2],x.get('repo')or x.get('name')or x.get('id')or x.get('year')or x.get('claim'),'|',x.get('why')or x.get('what')or x.get('url'),'|',x.get('price')or x.get('free')or'',('<<'+x['evidence'][:100]) if x.get('evidence') else '')
