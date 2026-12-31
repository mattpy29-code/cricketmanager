"""Bakes the Daily challenge's list of real matches into the page (DAYL): close T20 chases, with the real target and result.
The list is meant to stay as it is, because everyone's challenge of the day is picked from it by date. Adding to it changes which match
falls on which day, so do that rarely and never as part of a daily refresh.
Run once: git fetch origin live && python3 data/daily.py"""
import json,os,re,subprocess
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'..')
g=lambda *a:subprocess.run(['git','-C',R,*a],capture_output=True,text=True).stdout
L=[];p=os.path.join(R,'index.html');s=open(p).read();a,b='/*DAYL*/\n','/*END DAYL*/'
i=s.index(a)+len(a);old=json.loads(re.search(r'const DAYL=(\[.*\]);',s[i:s.index(b)])[1]);have={json.dumps(x[:4]) for x in old}
for k in'BBL WBBL IPL WPL PSL SA20 SSM WSSM MLC BPL'.split():
    t=g('show','origin/live:s_%s.json'%k)
    if not t:continue
    for m in sorted(json.loads(t)['l'],key=lambda m:m['d']):
        if m['st']!='post' or m['win']<0 or not all(m['r']) or re.search('DLS|D/L|Super Over|tied',m['sum']):continue
        c=[j for j in(0,1) if 'target' in m['sc'][j]]
        if len(c)!=1 or 'Rawalpindiz' in m['a']:continue   # a side that is not in the game
        c=c[0];B,A=m['r'][c],m['r'][1-c]
        if B[2]<112 or abs(A[0]-B[0])>12 or A[2]!=120 and A[1]!=10:continue
        L.append([k,m['d']//86400000,m['a'][c],m['a'][1-c],A[0]+1,B[0],B[1],B[2]])   # league, day, chasing side, other side, target, then the chase as it ended
L=old+[x for x in L if json.dumps(x[:4]) not in have]
s=s[:i]+'const DAYL='+json.dumps(L,ensure_ascii=False,separators=(',',':'))+';\n'+s[s.index(b):]
open(p,'w').write(s);print(len(L),'real chases')
