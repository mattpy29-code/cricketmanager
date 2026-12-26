"""Real-world snapshot for 'Live start'.  Edit, then run: python3 data/live.py
Sources: bbl2027.com.in (results, table, leaders), sportstralia.com.au (fixtures), bbl2027.com/squads (availability).
Results: home score/wickets, away score/wickets, winner. Teams are listed home first, as the sources print them.
"""
import json,os
T=dict(AS=0,BH=1,HH=2,MR=3,MS=4,PS=5,SS=6,ST=7)
FIX="""1212 MR PS,1215 BH SS,1216 ST AS,1217 HH BH,1218 MS AS,1219 ST SS,1220 PS HH,1221 MS BH,1222 SS MR,1223 AS ST,1224 MR HH,1226 SS BH,1226 PS MS,1227 ST MR,1228 BH AS,1229 HH MS,1230 PS ST,1231 AS MS,0101 MR SS,0101 BH HH,0102 ST PS,0103 SS AS,0104 MS MR,0104 PS BH,0105 HH ST,0106 AS MR,0107 MS SS,0108 BH PS,0109 HH AS,0110 SS PS,0110 MR BH,0111 ST MS,0112 AS HH,0113 PS MR,0114 MS HH,0115 SS ST,0116 AS PS,0116 MR MS,0117 HH SS,0117 BH ST"""
LIVE=dict(asOf='26 Dec 2026, about 5:05 pm Perth time',date='1226',
 res=[[163,6,164,6,'PS'],[169,10,225,4,'SS'],[205,8,223,3,'AS'],[157,8,158,5,'BH'],[157,5,155,5,'MS'],[163,6,163,7,'ST'],[131,4,130,10,'PS'],[149,10,152,5,'BH'],[203,8,228,9,'MR'],[135,6,133,9,'AS'],[134,4,153,8,'MR']],
 nrr=dict(AS=.553,BH=-.520,HH=-1.397,MR=.343,MS=-.264,PS=2.040,SS=.456,ST=-.653),
 runs={'Jake Fraser-McGurk':179,'Josh Philippe':176,'Shai Hope':136,'Mark Chapman':110,'Matt Short':107},
 wkts={'Haris Rauf':9,'Ben Dwarshuis':8,'Lance Morris':7,'Thomas Rogers':0,'Tom Rogers':6,'Callum Vidler':6},
 # matches still to miss (estimates unless out for the season = 99), and why
 out={'Harjas Singh':[99,'Out for season'],'Henry Thornton':[3,'Knee'],'Thomas Kelly':[1,'Concussion'],'Marcus Stoinis':[99,'Out for season'],'Campbell Kellaway':[99,'Out for season'],'Mark Steketee':[99,'Out for season'],'Finn Allen':[3,'ILT20'],'Ryan Hadley':[99,'Out for season'],'Jason Behrendorff':[99,'Out for season'],'Ollie Peake':[2,'Injured'],'Nathan Ellis':[2,'Side strain'],'Corey Rocchiccioli':[3,'Finger'],'Chris Jordan':[3,'ILT20'],'Xavier Bartlett':[5,'Knee'],'Mahli Beardman':[4,'Quad']},
 # a match in progress: fixture number, team batting, score, and tgt (the target) if it is the second innings. Set to None when nothing is on.
 now=dict(i=11,bat='BH',s=15,w=2,b=18,tgt=170))
if __name__=='__main__':
    L=dict(LIVE);L['res']=[r[:4]+[T[r[4]]] for r in L['res']];L['nrr']=[L['nrr'][k] for k in T]
    if L['now']:L['now']={**L['now'],'bat':T[L['now']['bat']]}
    fx=[[x.split()[0],T[x.split()[1]],T[x.split()[2]]] for x in FIX.split(',')]
    js='// Real BBL 2026-27 fixtures [MMDD, home, away] and the latest real-world snapshot\nconst FX='+json.dumps(fx,separators=(',',':'))+';\nconst LIVE='+json.dumps(L,ensure_ascii=False,separators=(',',':'))+';\n'
    p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','index.html');s=open(p).read()
    a,b='/*LIVE*/\n','/*END LIVE*/'
    if a not in s:s=s.replace('/*END PLAYERS*/','/*END PLAYERS*/\n/*LIVE*/\n/*END LIVE*/',1)
    i=s.index(a)+len(a);s=s[:i]+js+s[s.index(b):];open(p,'w').write(s);print('live data as of',L['asOf'],len(L['res']),'results')
