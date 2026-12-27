"""Bakes the last finished real matches into the page (RECENT), so Game Changer has something to show when the scores
cannot be reached. Reads the copies the scores workflow keeps on the `live` branch. Run: git fetch origin live && python3 data/recent.py"""
import json,os,re,subprocess,time,html
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'..')
g=lambda *a:subprocess.run(['git','-C',R,*a],capture_output=True,text=True).stdout
def main():
    L=[];at=0
    for f in g('ls-tree','--name-only','origin/live').split():
        if not f.startswith('s_'):continue
        k=f[2:-5];d=json.loads(g('show','origin/live:'+f));at=max(at,d['at']);n=0
        for m in sorted(d['l'],key=lambda m:-m['d']):
            if m['st']!='post' or not m['r'][0] or not m['r'][1] or re.search('no result|abandon|cancel',m['sum'],re.I):continue
            L.append([k,m['id'],m['d'],m['a'],m['r'],[html.unescape(x) for x in m['sc']],m['win'],html.unescape(m['sum']).replace('&',' and '),html.unescape(m['ds'])]);n+=1
            if n>=(12 if m['d']>(time.time()-60*86400)*1000 else 5):break
    L.sort(key=lambda m:-m[2]);t=time.gmtime(at/1000)
    o='const RECENT='+json.dumps({'at':time.strftime('%-d %b %Y',t),'l':L},ensure_ascii=False,separators=(',',':'))+';'
    p=os.path.join(R,'index.html');s=open(p).read();a,b='/*RECENT*/','/*END RECENT*/'
    if a not in s:i=s.index('/*LIVE*/');s=s[:i]+a+b+'\n'+s[i:]
    i,j=s.index(a),s.index(b);s=s[:i]+a+o+s[j:];open(p,'w').write(s);print(len(L),'matches,',len(o),'characters')
if __name__=='__main__':main()
