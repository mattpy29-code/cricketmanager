"""Extra competitions and national sides, added after everything leagues.py makes so older saves keep their place.
Run after leagues.py: python3 data/more.py. Squads: data/more.txt. A player already rated anywhere in the game keeps that rating.
Everyone else is my own estimate, in more_ratings.txt and more_women.txt."""
import json,os,re
H=os.path.dirname(os.path.abspath(__file__));P=os.path.join(H,'..','index.html')
# name, format, home, overseas in side and squad, matches, finals, month, day, gap, first year
CFG={'ILT':['International League T20','T20','UAE',9,18,10,4,11,22,2,2026],'CPL':['Caribbean Premier League','T20','West Indies',4,7,10,4,8,7,3,2027],'LPL':['Lanka Premier League','T20','Sri Lanka',4,9,8,4,7,10,3,2027],'ETPL':['European T20 Premier League','T20','Europe',7,12,10,4,8,26,2,2027]}
def main():
    s=open(P).read();i=s.index('/*LEAGUES3*/') if '/*LEAGUES3*/' in s else -1
    if i>=0:s=s[:i]+s[s.index('/*END LEAGUES3*/')+17:]
    cut=s.index('/*LEAGUES*/');end=s.index('/*END LEAGUES*/');pat=r"([^\",*^\[\]]+?)[\*^]* ([BWAFS])(\d+)/(\d+)";men,wom,fc={},{},{}
    for m in re.finditer(pat,s[:cut]):men.setdefault(m[1].strip(),(m[2],int(m[3]),int(m[4])))
    dec=lambda k:json.JSONDecoder().raw_decode(s[s.index('const '+k+'=')+len(k)+7:])[0]
    L1,L2=dec('LEAGUES'),dec('LEAGUES2')
    for l in L1+L2:
        d=wom if l.get('w') else men if l['f'] in('T20','H') else fc
        for t in l['t']:
            for m in re.finditer(pat,t[2]):d.setdefault(m[1].strip(),(m[2],int(m[3]),int(m[4])))
    rate={}
    for l in open(os.path.join(H,'more_ratings.txt')).read().split('\n')+open(os.path.join(H,'more_women.txt')).read().split('\n'):
        if ': ' not in l or l[0]=='#':continue
        k,names=l.split(': ',1);t,q=k.split();b,w=map(int,q.split('/'))
        for n in names.split(','):
            n=n.strip();T=t;B,V=b,w
            if n[-2]=='*':
                n,T=n[:-2],n[-1]
                if T=='A':B,V=max(b,w)-4,max(b,w)-4
            h=sum(map(ord,n))%5-2;rate[n]=(T,B+(h if B>45 else 0),V+(h if V>45 else 0))
    teams={};cur=None;miss={}
    for l in open(os.path.join(H,'more.txt')):
        l=l.strip()
        if not l or l[0]=='#':continue
        if l[0]=='[':cur=l[1:-1];teams[cur]=[];continue
        n,c,pl=[x.strip() for x in l.split('|')]
        if pl=='=W':
            W=[x for x in dec('WORLD') if x[0]==n][0][2];have={x.rsplit(' ',1)[0] for x in W.split(',')};x_=[]
            for k in 'Najmul Hossain Shanto,Tanzid Hasan,Parvez Hossain Emon,Litton Das,Towhid Hridoy,Jaker Ali,Shamim Hossain,Mehidy Hasan Miraz,Rishad Hossain,Mahedi Hasan,Taskin Ahmed,Mustafizur Rahman,Tanzim Hasan Sakib,Shoriful Islam,Nasum Ahmed,Hasan Mahmud,Saif Hassan,Nurul Hasan'.split(','):
                r=men.get(k);
                if r and k not in have:x_.append(f'{k} {r[0]}{r[1]}/{r[2]}')
            teams[cur].append([n,c,','.join([W]+x_)]);continue
        row=[]
        for q in pl.split(','):
            q=q.strip();o='*' if q[-1]=='*' else '';q=q.rstrip('*');q,_,role=q.partition('~')
            r=(wom if cur=='WNAT' else men).get(q) or rate.get(q) or (None if cur=='WNAT' else fc.get(q))
            if not r:miss.setdefault(cur,[]).append(q);continue
            r=(role or r[0],)+r[1:]
            row.append(f"{q.replace(' (Pak)','')}{o} {r[0]}{r[1]}/{r[2]}")
        teams[cur].append([n,c,','.join(row)])
    for k,v in miss.items():print('no rating',k,', '.join(dict.fromkeys(v)))
    for k in teams:
        for t in teams[k]:
            r=t[2].split(',');bw=sum(x.split(' ')[-1][0] in'AFS' for x in r);wk=sum(x.split(' ')[-1][0]=='W' for x in r);loc=sum('*' not in x for x in r);cap=CFG[k][3] if k in CFG else 11
            if bw<6 or not wk or loc<11-cap or len(r)<13:print('check',k,t[0],len(r),'bowl',bw,'keep',wk,'local',loc)
    # domestic T20: the counties, states and provinces already in the game, on their T20 ratings where there is one
    by={l['k']:l for l in L2};dom=[]
    def t20(ts):
        out=[]
        for n,c,pl in ts:
            row=[]
            for m in re.finditer(r"([^\",\[\]]+?) ([BWAFS])(\d+)/(\d+)",pl):
                n_=m[1].strip();r=men.get(n_.rstrip('*^')) or (m[2],int(m[3])-(2 if int(m[3])>45 else 0),int(m[4])-(2 if int(m[4])>45 else 0));row.append(f"{n_} {r[0]}{r[1]}/{r[2]}")
            out.append([n,c,','.join(row)])
        return out
    for k,name,home,src,r,fin,m,d,gap,y in[('BLAST','T20 Blast','England',['ENG1F','ENG2F'],12,4,5,22,4,2027),('SMAT','Syed Mushtaq Ali Trophy','India',['INDF'],7,4,11,26,2,2026),('NT20','National T20 Cup','Pakistan',['PAKF'],7,4,3,7,2,2027),('CSAT','CSA T20 Challenge','South Africa',['SAF'],7,4,2,10,3,2027)]:
        dom.append(dict(k=k,n=name,f='T20',home=home,dom=1,os=11,osq=99,rounds=r,fin=fin,m=m,d=d,gap=gap,y=y,t=t20(sum((by[x]['t'] for x in src),[]))))
    L=[dict(k=k,n=c[0],f=c[1],home=c[2],os=c[3],osq=c[4],rounds=c[5],fin=c[6],m=c[7],d=c[8],gap=c[9],y=c[10],t=teams[k]) for k,c in CFG.items()]+dom
    J=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
    js='/*LEAGUES3*/// More competitions and nations. Built by data/more.py from data/more.txt\nconst NAT2='+J(teams['NAT'])+',WNAT='+J(teams['WNAT'])+',LEAGUES3='+J(L)+';\n/*END LEAGUES3*/\n'
    i=s.index('/*END LEAGUES*/');s=s[:i]+js+s[i:];open(P,'w').write(s);print(len(js),'characters added',{k:len(v) for k,v in teams.items()})
if __name__=='__main__':main()
