"""Puts the player looks into index.html. Edit looks.txt (men) or looks_women.txt, then run: python3 data/looks.py
Each line is a default look, then names; a name can carry its own look after a slash. The last entry for a name counts."""
import os,re
D=os.path.dirname(os.path.abspath(__file__))
def read(f):
    out={}
    for l in open(os.path.join(D,f)):
        l=l.strip()
        if not l or l[0]=='#':continue
        base,names=l.split(':',1)
        for x in names.split(','):
            n,_,k=x.strip().partition('/');k=k or base
            assert re.fullmatch('[kdngby][nfmquzx][0-3][0-5]',k),(f,n,k);out[n]=k
    return out
def js(m):
    g={}
    for n,k in m.items():g.setdefault(k,[]).append(n)
    return ';'.join(k+':'+','.join(v) for k,v in g.items())
men,women=read('looks.txt'),read('looks_women.txt')
p=os.path.join(D,'..','index.html');s=open(p).read()
i=s.index('const LOOKS={}');j=s.index('\n',i)
new='const LOOKS={},LOOKW={};[['+repr(js(men)).replace("'",'"',1)[:-1]+'",LOOKS],["'+js(women)+'",LOOKW]].forEach(([t,o])=>t.split(";").forEach(g=>{const[k,n]=g.split(":");n.split(",").forEach(x=>o[x]=k)}));'
assert '"' not in js(men)+js(women)
new='const LOOKS={},LOOKW={};[["'+js(men)+'",LOOKS],["'+js(women)+'",LOOKW]].forEach(([t,o])=>t.split(";").forEach(g=>{const[k,n]=g.split(":");n.split(",").forEach(x=>o[x]=k)}));'
open(p,'w').write(s[:i]+new+s[j:]);print(len(men),'men and',len(women),'women have a look')
