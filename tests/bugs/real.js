// Real seasons: tables worked out from saved real results, careers that pick a real season up part way, Tests that update.
// node tests/bugs/real.js [path to index.html]
const fs=require('fs'),path=require('path');const ctx=new Proxy({},{get:(o,k)=>k=='measureText'?()=>({width:50}):()=>({addColorStop(){}}),set:()=>true}),els={},store={};
global.document={getElementById:i=>els[i]||(els[i]={getContext:()=>ctx,addEventListener(){}})};global.scrollTo=()=>{};global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]};global.performance={now:()=>0};global.requestAnimationFrame=f=>f(9000);console.warn=()=>{};
const Q=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/seasons.json'))),J=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/feed.json')));let N=0;const ok=(c,m)=>{if(!c)throw Error(m);N++},eq=(a,b,m)=>ok(JSON.stringify(a)==JSON.stringify(b),`${m}: ${JSON.stringify(a)}, expected ${JSON.stringify(b)}`),copy=x=>JSON.parse(JSON.stringify(x));
eval(fs.readFileSync(process.argv[2]||path.join(__dirname,'../../index.html'),'utf8').split('<script>')[1].split('</script>')[0]+`
const at_=k=>COMPS.findIndex((_,i)=>seaKey(i)==k),fine=w=>{const t=els.app.innerHTML;ok(!/undefined|NaN/.test(t),w+': '+(t.match(/.{0,50}(undefined|NaN).{0,40}/)||[])[0])};
const put_=(k,l,t)=>{REAL[k]={l,tab:k=='T'?null:seaTab(at_(k),l,t),at:Date.now()}};
// every team in every saved season is one of the game's
for(const k of['SSM','SA20','HUN','T','IPL']){const l=readSea(at_(k),Q[k]);ok(l.length>30,k+' season read');eq([...new Set(l.flatMap(m=>m.a.filter((n,i)=>m.i[i]<0)))].filter(n=>!/TB[AC]/.test(n)),[],k+' teams known')}
// The Hundred: worked out alone, the table agrees with the official one
{const l=readSea(at_('HUN'),Q.HUN),a=seaTab(at_('HUN'),l,null),b=seaTab(at_('HUN'),l,Q.HUNt);eq(a.map(t=>[t.i,t.pts]),b.map(t=>[t.i,t.pts]),'Hundred points');ok(a.every((t,i)=>Math.abs(t.nrr-b[i].nrr)<.02),'Hundred run rates');eq(l.find(m=>m.ds=='1st Match').r[0][2],84,'16.4 is 84 balls in The Hundred');eq(readScore('144/3 (16.4/20 ov, target 144)',5).lim,100,'100 balls')}
// ties, Super Overs and washouts
{const l=readSea(at_('IPL'),Q.IPL),t=seaTab(at_('IPL'),l,null);eq(l.find(m=>/Super Over/.test(m.sum)).win,1,'Super Over winner');eq(t.reduce((a,x)=>a+x.p,0),140,'IPL matches');eq(t.reduce((a,x)=>a+x.pts,0),140,'IPL points');ok(l.filter(m=>m.po).length==4,'finals kept out of the table')}
// a finished season is shown but cannot be started; an unplayed one gives its real fixtures
setComp(at_('IPL'));put_('IPL',readSea(comp,Q.IPL));ok(!seaOK(comp),'finished');ok(/Royal Challengers Bengaluru won the final/.test(seaBox()),'champions named');S=null;draw();fine('start screen');
const season=(k,l,played)=>{S=null;M=null;MK=[];squads='real';pmode=amode=false;multi=false;setComp(at_(k));put_(k,l);ok(seaOK(comp),k+' can be started');liveStart=true;pick=1;draw();fine(k);start();if(S.win)closeWin();const lg=l.filter(m=>!m.po);eq(S.fx.length,lg.length,k+' fixtures');eq(S.fx.map(f=>[f.h,f.a]),lg.map(m=>m.i),k+' real pairings');
if(played){eq(S.lad.reduce((a,x)=>a+x.p,0)>=2*played,true,k+' results in');for(const t of REAL[k].tab){const x=S.lad[t.i];ok(x.p>=t.p&&x.pts>=t.pts,k+' table');if(x.p==t.p)ok(Math.abs(nrr(x)*F_().ov/6-t.nrr)<.01,k+' run rate')}}
['Home','Calendar','Ladder','Squad'].forEach(t=>{tab=t;draw();fine(k+' '+t)});save();const j=JSON.parse(store[KEY]);eq(j.fx.length,S.fx.length,'saved');S.sack=false;let g=0;while(S.champ==null&&g++<40){if(!nextFx()){roll();continue}S.xi=best(S.me);toMatch();begin(M,0);skip(true);finish();if(S.fired)break}ok(S.champ!=null||S.fired,k+' season ends');const last=Math.max(...S.fx.map(f=>f.d));if(!S.fired){nextSeason();ok(Math.min(...S.fx.map(f=>f.d))>last,k+' next season comes later')}liveStart=false;S=null;M=null};
season('SA20',readSea(at_('SA20'),Q.SA20),0);
{const l=readSea(at_('SSM'),Q.SSM);l.slice(14).forEach(m=>Object.assign(m,{st:'pre',win:-1,sum:'',sc:['',''],r:[null,null]}));season('SSM',l,14)}
// women's and domestic leagues: teams known, the official points kept, no career where the real points work differently
for(const k of['AUSO','PAKF','WBBL']){const l=readSea(at_(k),Q[k]);eq([...new Set(l.flatMap(m=>m.a.filter((n,i)=>m.i[i]<0)))].filter(n=>!/TB[AC]/.test(n)),[],k+' teams known')}
{const c=at_('AUSO'),l=readSea(c,Q.AUSO),t=seaTab(c,l,Q.AUSOt);ok(t.odd,'own points');ok(!seaOff(c,Q.AUSOt),'one group');const g=seaOff(at_('INDO'),Q.INDOt);eq(g.length,5,'five groups');ok(g[0].l.some(x=>x.i<0)&&g[0].l.some(x=>x.i>=0),'teams outside the game are listed too');
for(const k of['AUSO','PAKF','INDO','WBBL']){setComp(at_(k));const l=readSea(comp,Q[k]);REAL[k]={l,tab:seaTab(comp,l,Q[k+'t']),off:seaOff(comp,Q[k+'t']),at:Date.now()};S=null;draw();fine(k);ok(!seaOK(comp),k+' has no career start')}ok(/<h3>Group/.test(els.app.innerHTML)==false,'no groups in the Big Bash');
for(const k of['PAKF','INDO']){const m=REAL[k].l.find(m=>m.st=='post'&&m.i[0]>=0&&m.i[1]>=0);setComp(at_(k));const v=seaFind(m.id);eq(v.T,k=='PAKF','length');lvStart(v,0);let g=0;while(!M.over&&g++<9e3){if(M.ask)askT(true);M.room=null;ball(M)}ok(M.over,k+' match ends');leaveScn(false)}
const e=(a,b)=>({id:'1',status:'pre',date:'2026-12-28T00:00Z',class:{eventType:'T20',internationalClassId:'0'},competitors:[a,b].map((n,i)=>({id:String(i),displayName:n,homeAway:i?'away':'home',score:''}))});
eq(COMPS[readMatch({id:8819,name:"New Zealand Cricket Women's Twenty20"},e('Otago Women','Canterbury Women')).comp].k,'WSSM','women in their own league');eq(COMPS[readMatch({id:8654,name:'New Zealand Domestic Twenty20'},e('Otago','Canterbury')).comp].k,'SSM','men in theirs');ok(!readMatch({id:99,name:'Women in India'},e('India Women','Australia Women')),'no internationals for women')}
// leading players
STAT.SSM={y:2025,p:{'Tim Robinson':['Wellington',222,150,0,0,0],'A Bowler':['Otago',3,5,14,200,240]}};setComp(at_('SSM'));put_('SSM',readSea(comp,Q.SSM));ok(/Most runs:<\\/b> Tim Robinson 222/.test(seaBox())&&/A Bowler 14/.test(seaBox()),'leading players');delete STAT.SSM;
// any match of a season can be opened
{const m=REAL.SSM.l.find(m=>m.win>=0),v=seaFind(m.id);eq(v.ti,m.i,'found');lvStart(v,1);let g=0;while(!M.over&&g++<900){M.room=null;ball(M)}ok(/The real match/.test(lvOver()),'result');leaveScn(false)}
// What's new
const ver=n=>n[0].split('.').reduce((a,x)=>a*1000+ +x,0);
ok(NEWS.every((n,i)=>!i||ver(n)<ver(NEWS[i-1]))&&NEWS.every(n=>n[2].length),'newest first');S=null;newsOpen=true;draw();ok(els.app.innerHTML.includes(NEWS[0][2][0]),'log shown');newsOpen=false;draw();ok(els.app.innerHTML.includes("What's new"),'link shown');
// Tests: results, table and a match in progress come from the feed, and a career can pick that match up
// the saved feed is from 26 December 2026: start from an empty table on that day, whatever index.html holds now
Date.now=()=>Date.UTC(2026,11,26,14);TTAB[1]=TTAB[1].map(()=>[0,0,0,0,0]);TCAL.forEach(q=>{q[3]=null;q[4]=''});TLIVE.m=[];
(async()=>{const c=at_('T');setComp(c);const l=readSea(c,Q.T),real=getJ;getJ=async(u,k)=>{const id=/event=(\\d+)/.exec(u||'')?.[1];return id&&J.d[id]?copy(J.d[id]):null};await takeTests(c,l,Q.Tt);getJ=real;put_('T',l);
eq(TTAB[1][0][4],112,'Australia points');ok(TCAL.filter(q=>q[3]!=null).length>=14,'results in');ok(TCAL.every((q,k)=>q[3]==null||q[3]==-1||q[3]==q[1]||q[3]==q[2]),'winners played');eq(TLIVE.m.length,2,'two Tests on');eq([TLIVE.m[0].s,TLIVE.m[0].w].join('/'),'81/3','score');S=null;draw();fine('Test start');
for(const side of[0,3]){pick=side;liveStart=true;start();S.sack=false;const f=nextFx();ok(liveOf(f),'next match is the live one');toMatch();ok(M&&M.in[0].s==81&&M.in[0].w==3,'career Test starts from the real score');eq(M.in[0].sc['Travis Head'],48,'real card');draw();fine('Test');let g=0;while(!M.over&&g++<9e3){if(M.ask)askT(true);M.room=null;ball(M)}ok(M.over,'Test ends');ok(!S.sq.flat().some(p=>p.real),'nothing left on the players');M=null;S=null}
console.log('real seasons OK,',N,'checks')})().catch(e=>{console.log(e);process.exit(1)})`);
