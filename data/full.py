"""Copies the real season figures from the `live` branch into index.html, for people whose page cannot load them itself.
Run: git fetch origin live && python3 data/full.py"""
import json,os,re,subprocess
D=os.path.dirname(os.path.abspath(__file__));R=os.path.join(D,'..')
j=json.loads(subprocess.run(['git','-C',R,'show','origin/live:full.json'],capture_output=True,text=True,check=True).stdout)
p=os.path.join(R,'index.html');s=open(p).read()
rest=s[:s.index('/*RS*/')].lower();norm=lambda t:re.sub('[^a-z0-9]','',t.lower())
names={norm(x) for x in re.findall(r"[A-Za-z\u00c0-\u024f'\u2019. -]{4,40}(?= [BWAFS]\d\d?/)",s.replace('*','').replace('^',''))}
out={'at':j['at']};n=0
for k,v in j.items():
    if not isinstance(v,list):continue
    l=[]
    for t in v:
        q={a:x for a,x in t['p'].items() if norm(a) in names or len(a.split()[0])<3};n+=len(q)
        if q:l.append({'y':t['y'],'p':q})
    if l:out[k]=l
o='let RS='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n'
a,b='/*RS*/\n','/*END RS*/';i=s.index(a)+len(a);s=s[:i]+o+s[s.index(b):]
open(p,'w').write(s);print(n,'real season lines,',len(o)//1024,'KB')

# Fantasy: the Big Bash fixture list with start times, and what every player did in each finished match
show=lambda f:json.loads(subprocess.run(['git','-C',R,'show','origin/live:'+f],capture_output=True,text=True,check=True).stdout)
try:
    f,b=show('fan.json'),show('s_BBL.json');s=open(p).read();a,e='/*FAN*/\n','/*END FAN*/'
    F={'at':f['at'],'s':[[x['id'],x['d'],*x['a'],1 if x['po'] else 0,x['st']] for x in b['l']],'m':{k:v['p'] for k,v in f['BBL']['m'].items()}}
    assert len(F['s'])>=40 and len(F['m'])>=17,'too little'
    i=s.index(a)+len(a);s=s[:i]+'let FAN='+json.dumps(F,ensure_ascii=False,separators=(',',':'))+';\n'+s[s.index(e):];open(p,'w').write(s);print(len(F['m']),'fantasy matches')
except Exception as x:print('fantasy data left as it was:',x)
