"""Real-world snapshot for 'Live start'.  Edit, then run: python3 data/live.py
Sources: bbl2027.com.in (results, table, leaders), sportstralia.com.au (fixtures), bbl2027.com/squads (availability).
Results: home score/wickets, away score/wickets, winner. Teams are listed home first, as the sources print them.
"""
import json,os
T=dict(AS=0,BH=1,HH=2,MR=3,MS=4,PS=5,SS=6,ST=7)
FIX="""1212 MR PS,1215 BH SS,1216 ST AS,1217 HH BH,1218 MS AS,1219 ST SS,1220 PS HH,1221 MS BH,1222 SS MR,1223 AS ST,1224 MR HH,1226 SS BH,1226 PS MS,1227 ST MR,1228 BH AS,1229 HH MS,1230 PS ST,1231 AS MS,0101 MR SS,0101 BH HH,0102 ST PS,0103 SS AS,0104 MS MR,0104 PS BH,0105 HH ST,0106 AS MR,0107 MS SS,0108 BH PS,0109 HH AS,0110 SS PS,0110 MR BH,0111 ST MS,0112 AS HH,0113 PS MR,0114 MS HH,0115 SS ST,0116 AS PS,0116 MR MS,0117 HH SS,0117 BH ST"""
LIVE=dict(asOf='1 Jan 2027, about 11:07 pm Perth time',date='0101',
 res=[[163,6,164,6,'PS'],[169,10,225,4,'SS'],[205,8,223,3,'AS'],[157,8,158,5,'BH'],[157,5,155,5,'MS'],[163,6,163,7,'ST'],[131,4,130,10,'PS'],[149,10,152,5,'BH'],[203,8,228,9,'MR'],[135,6,133,9,'AS'],[134,4,153,8,'MR'],[169,7,142,6,'SS'],[148,8,179,9,'MS'],[176,7,141,10,'ST'],[198,8,195,6,'BH'],[142,10,204,4,'MS'],[112,10,195,7,'ST'],[167,5,103,10,'AS'],[163,9,164,5,'SS'],[159,2,155,7,'BH']],
 # net run rates after match 20, from the ESPN table copied to the live branch (tables.json)
 nrr=dict(AS=.946,BH=-.258,HH=-1.755,MR=-.179,MS=.190,PS=-.575,SS=.557,ST=.865),
 runs={'Jake Fraser-McGurk':241,'Josh Philippe':226,'Mark Chapman':212,'Hugh Weibgen':177,'David Warner':161,'Bevon Jacobs':160,'Shai Hope':148,'Ben Stokes':143,'Liam Scott':143,'Tim Robinson':138,'Matt Gilkes':137},
 wkts={'Haris Rauf':14,'Lance Morris':13,'Callum Vidler':10,'Jack Edwards':10,'Ben Dwarshuis':9,'Spencer Johnson':9,'Daniel Sams':8,'Thomas Rogers':0,'Tom Rogers':7,'Trent Boult':7,'Lockie Ferguson':7,'Peter Siddle':7,'Tom Andrews':6,'Matt Hennig':6,'Jamie Overton':6,'Craig Overton':6},
 # matches still to miss (estimates unless out for the season = 99), and why
 out={'Harjas Singh':[99,'Out for season'],'Henry Thornton':[2,'Knee'],'Thomas Kelly':[1,'Concussion'],'Marcus Stoinis':[99,'Out for season'],'Campbell Kellaway':[99,'Out for season'],'Mark Steketee':[99,'Out for season'],'Ryan Hadley':[99,'Out for season'],'Jason Behrendorff':[99,'Out for season'],'Ollie Peake':[1,'Ankle'],'Sam Harper':[4,'Quad'],'Corey Rocchiccioli':[99,'Finger'],'Jafer Chohan':[5,'Facial fracture'],'Chris Lynn':[1,'Shoulder'],'Matt Kuhnemann':[1,'Hamstring'],'Matt Renshaw':[1,'Hamstring'],'Caleb Jewell':[1,'Shoulder'],'Mitch Owen':[99,'Ankle'],'Riley Meredith':[99,'Back muscle'],'Nikhil Chaudhary':[5,'Knee'],'Will Salzmann':[1,'Hamstring'],'Tom Whitney':[1,'Quad'],'Brody Couch':[99,'Out for season'],'Sam Fanning':[1,'Hamstring']},
 # a match in progress: fixture number, team batting, score, and tgt (the target) if it is the second innings. Set to None when nothing is on.
 now=None)
# Test cricket: order of nations as in TEST in leagues.py. PLAYED and TABLE hold what has really happened.
N=dict(AUS=0,ENG=1,IND=2,NZ=3,PAK=4,SA=5,SL=6,WI=7,BAN=8)
# date, home, away; ~ marks a date that has not been found, so it is a guess
TESTS="""20261009 SA AUS,20261018 SA AUS,20261027 SA AUS,20261028 BAN WI,20261105 BAN WI,20261109 PAK SL,20261117 PAK SL,20261115 SA BAN,20261123 SA BAN,20261119 NZ IND,20261127 NZ IND,20261209 AUS NZ,20261217 AUS NZ,20261226 AUS NZ,20270104 AUS NZ,20261217 SA ENG,20261226 SA ENG,20270103 SA ENG,20270121 IND AUS,20270129 IND AUS,20270211 IND AUS,20270219 IND AUS,20270227 IND AUS,20270204 NZ SL,20270212 NZ SL,20270220 BAN ENG ~,20270228 BAN ENG ~,20270305 PAK NZ ~,20270313 PAK NZ ~,20270305 SL SA ~,20270313 SL SA ~,20270311 AUS ENG,20270528 ENG BAN"""
# result of each match above, in order: winner (D for a draw) and how
PLAYED=[('AUS','won the first Test'),('SA','won by an innings and 31 runs'),('SA','won by 176 runs'),('WI','won by 8 wickets'),('D',''),('D',''),('PAK','won by 8 wickets'),('SA','won the first Test'),('SA','won by an innings and 219 runs'),('D',''),('D',''),('D',''),('NZ','won by 77 runs'),None,None,('ENG','won by 218 runs')]
# championship table: played, won, lost, drawn, points. First as it stood before October 2026, then on 23 December 2026
TAB0=dict(AUS=(10,8,2,0,96),ENG=(16,7,8,1,74),IND=(11,5,4,2,68),NZ=(6,4,1,1,52),PAK=(9,2,7,0,5),SA=(4,3,1,0,36),SL=(6,1,2,3,24),WI=(12,2,8,2,30),BAN=(6,3,2,1,40))
TAB1=dict(AUS=(15,9,5,1,112),ENG=(17,8,8,1,86),IND=(13,5,4,4,76),NZ=(10,5,1,4,76),PAK=(11,3,7,1,16),SA=(10,7,3,0,84),SL=(8,1,3,4,13),WI=(14,3,8,3,46),BAN=(10,3,5,2,44))
# Tests going on now. m: match number in TESTS. gone: balls of the five days used, counting time lost to rain. bat: name, runs, balls; * not out
TLIVE=[dict(m=13,bat='AUS',s=81,w=3,b=174,gone=540,t='stumps on day 1',
  xi={'AUS':'Travis Head,Jake Weatherald,Jack Clayton,Steve Smith,Cameron Green,Josh Inglis,Alex Carey,Pat Cummins,Scott Boland,Todd Murphy,Josh Hazlewood','NZ':'Tom Latham,Devon Conway,Henry Nicholls,Rachin Ravindra,Daryl Mitchell,Tom Blundell,Glenn Phillips,Nathan Smith,Matt Henry,Kyle Jamieson,Michael Rae'},
  cards=[['Travis Head',48,0,'Kyle Jamieson'],['Jake Weatherald',4,0,'Kyle Jamieson'],['Jack Clayton',1,0,'Matt Henry'],['Steve Smith',14,67,'*'],['Cameron Green',4,0,'*']],
  bowl=[['Matt Henry',54,1],['Kyle Jamieson',54,2],['Michael Rae',36,0],['Nathan Smith',30,0]]),
 # Bavuma was 24 and Rickelton 1 at lunch (72/4); how the runs since then were shared is an estimate, as are balls bowled after lunch
 dict(m=16,bat='SA',s=128,w=4,b=271,gone=271,t='after lunch on day 1',
  xi={'SA':'Aiden Markram,Marques Ackerman,David Bedingham,Temba Bavuma,Tony de Zorzi,Ryan Rickelton,Wiaan Mulder,Marco Jansen,Kagiso Rabada,Anrich Nortje,Dane Paterson','ENG':'Emilio Gay,Ben Duckett,Jamie Smith,Joe Root,Harry Brook,Dan Lawrence,Jordan Cox,Gus Atkinson,Ollie Robinson,Jofra Archer,Sonny Baker'},
  cards=[['Aiden Markram',0,4,'Ollie Robinson'],['Marques Ackerman',25,28,'Jofra Archer'],['David Bedingham',6,11,'Ollie Robinson'],['Temba Bavuma',52,120,'*'],['Tony de Zorzi',14,33,'Gus Atkinson'],['Ryan Rickelton',29,75,'*']],
  bowl=[['Ollie Robinson',78,2],['Gus Atkinson',73,1],['Jofra Archer',72,1],['Sonny Baker',48,0]])]
TASOF='26 Dec 2026, about 8:20 pm Perth time'
if __name__=='__main__':
    L=dict(LIVE);L['res']=[r[:4]+[T[r[4]]] for r in L['res']];L['nrr']=[L['nrr'][k] for k in T]
    if L['now']:L['now']={**L['now'],'bat':T[L['now']['bat']]}
    fx=[[x.split()[0],T[x.split()[1]],T[x.split()[2]]] for x in FIX.split(',')]
    js='// Real BBL 2026-27 fixtures [MMDD, home, away] and the latest real-world snapshot\nconst FX='+json.dumps(fx,separators=(',',':'))+';\nconst LIVE='+json.dumps(L,ensure_ascii=False,separators=(',',':'))+';\n'
    cal=[]
    for i,x in enumerate(TESTS.split(',')):
        y=x.split();r=PLAYED[i] if i<len(PLAYED) else None;cal.append([y[0],N[y[1]],N[y[2]],(None if not r else -1 if r[0]=='D' else N[r[0]]),r[1] if r else '',1 if len(y)>3 else 0])
    tl=[{**t,'bat':N[t['bat']],'xi':{N[k]:v.split(',') for k,v in t['xi'].items()}} for t in TLIVE]
    js+='// Real Test tours [date, home, away, winner, how, date is a guess], the championship table, and Tests in progress\nconst TCAL='+json.dumps(cal,separators=(',',':'))+';\nconst TTAB='+json.dumps([[t[k] for k in N] for t in(TAB0,TAB1)],separators=(',',':'))+';\nconst TLIVE='+json.dumps(dict(asOf=TASOF,m=tl),ensure_ascii=False,separators=(',',':'))+';\n'
    p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','index.html');s=open(p).read()
    a,b='/*LIVE*/\n','/*END LIVE*/'
    if a not in s:s=s.replace('/*END PLAYERS*/','/*END PLAYERS*/\n/*LIVE*/\n/*END LIVE*/',1)
    i=s.index(a)+len(a);s=s[:i]+js+s[s.index(b):];open(p,'w').write(s);print('live data as of',L['asOf'],len(L['res']),'results')
