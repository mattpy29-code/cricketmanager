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
