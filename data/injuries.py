"""Copies data/injuries.json into index.html, for people who cannot load the file itself. Run: python3 data/injuries.py"""
import json,os,re
D=os.path.dirname(os.path.abspath(__file__));J=json.load(open(os.path.join(D,'injuries.json')))
for n,x in J['list'].items():assert len(x)==3 and re.fullmatch(r'\d{4}-\d\d-\d\d',x[0]) and x[2] in(0,1),(n,x)
p=os.path.join(D,'..','index.html');s=open(p).read();a,b='/*RINJ*/\n','/*END RINJ*/'
i=s.index(a)+len(a);s=s[:i]+'let RINJ='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n'+s[s.index(b):]
open(p,'w').write(s);print(len(J['list']),'real injuries as of',J['asOf'])
