// Joining real matches: read a saved copy of the real score feed, take over each match as each side, play it out.
// node tests/bugs/live.js [path to index.html]
const fs=require('fs'),path=require('path');const ctx=new Proxy({},{get:(o,k)=>k=='measureText'?()=>({width:50}):()=>({addColorStop(){}}),set:()=>true}),els={},store={};
global.document={getElementById:i=>els[i]||(els[i]={getContext:()=>ctx,addEventListener(){}})};global.scrollTo=()=>{};global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]};global.performance={now:()=>0};global.requestAnimationFrame=f=>f(9000);console.warn=()=>{};
const J=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/feed.json')));let T=0;const ok=(c,m)=>{if(!c)throw Error(m);T++},eq=(a,b,m)=>ok(JSON.stringify(a)==JSON.stringify(b),`${m}: ${JSON.stringify(a)}, expected ${JSON.stringify(b)}`);
eval(fs.readFileSync(process.argv[2]||path.join(__dirname,'../../index.html'),'utf8').split('<script>')[1].split('</script>')[0]+`
const tidy=w=>{const t=els.app.innerHTML;ok(!/undefined|NaN/.test(t),w+': '+(t.match(/.{0,50}(undefined|NaN).{0,40}/)||[])[0])};
const play_=()=>{let g=0;while(!M.over&&g++<6e3){if(M.ask)askT(true);M.room=null;ball(M)}ok(M.over,'match never ended');draw();tidy('result');ok(/The real match/.test(lvOver()),'real score shown at the end')};
// score lines
eq(readScore('74/2 (8.2/20 ov, target 180)'),{inn:[{s:74,w:2,dec:false,b:null}],b:50,lim:120,tgt:180},'chase');eq(readScore('179/9').inn[0].w,9,'nine down');eq(readScore('134/4 (14.3/16 ov, target 131)').lim,96,'shortened');
eq(readScore('402 & 120/4d (30 ov)').inn.map(x=>[x.s,x.w,x.dec]),[[402,10,false],[120,4,true]],'two innings');eq(readScore('').inn,[],'not started');
FEED.list=takeAll(J.all);FEED.at=Date.now();FEED.fail=false;
ok(!FEED.list.some(m=>/Women/.test(m.a.join())),'women\\'s sides are not in the game');eq(FEED.list[0].id,'1545510','Big Bash first');eq(FEED.list[0].comp,0,'Big Bash');
S=null;draw();const box=feedBox();ok(/Last updated at \\d/.test(box)&&/Refresh/.test(box),'refresh and time shown');ok(/joinLive\\('1545510',0\\)/.test(box)&&/joinLive\\('1545510',1\\)/.test(box),'both sides offered');tidy('start screen');
FEED.fail=true;ok(/Could not reach/.test(feedBox()),'says so when there is no connection');FEED.fail=false;
// every match, both sides, from the score alone and from the full scorecard
for(const m0 of FEED.list.filter(m=>m.comp>=0))for(const d of[null,J.d[m0.id]])for(const side of[0,1]){if(d===undefined)continue;const m=d?readDetail(m0,d):m0,n=m0.a.join(' v ')+(d?' card':'');lvStart(m.st=='post'?{...m,inn:[]}:m,side);tidy(n);const I=M.in[M.n];eq(S.me,m.ti[side],n+' side');
for(const X of M.in){const F=M.T?M.sd.find(q=>q.t!=X.t):M.in.find(q=>q!=X);ok(X.bat.length==11&&new Set(X.bat).size==11,n+' eleven batters');ok(X.on!=X.off&&X.bat[X.on]&&X.bat[X.off],n+' two at the crease');ok(Object.values(X.bw).reduce((a,b)=>a+b,0)<=X.b,n+' balls')}play_();leaveScn(false);ok(!S&&!comp,n+' leaves cleanly')}
// the real scorecard of the Big Bash match
{const m=readDetail(FEED.list[0],J.d['1545510']);lvStart(m,0);const[A,B]=M.in,g=(I,n)=>I.sc[n];eq([g(A,'Finn Allen'),g(A,'Sam Harper'),g(B,'Mitchell Marsh')??g(B,'Mitch Marsh')],[52,34,46],'real scores');eq([A.wk['Lance Morris'],A.bw['Lance Morris'],A.rc['Lance Morris']],[4,24,42],'real figures');eq([A.db,A.df,B.db,B.df],['Finn Allen','Macalister Wright','Aneurin Donald','Joel Curtis'],'designated players');
ok(['Jhye Richardson','Lance Morris'].includes(B.bat[B.on].n)&&['Jhye Richardson','Lance Morris'].includes(B.bat[B.off].n),'real pair in');eq(B.cur?.n,'Craig Overton','real bowler');eq([A.s,A.w,B.w,B.t],[179,9,8,5],'score');leaveScn(false)}
// a man retired hurt can come back, nobody is batting twice
{const d=JSON.parse(JSON.stringify(J.d['1525672'])),p=d.rosters.flatMap(t=>t.roster).find(p=>p.athlete.displayName=='Marques Ackerman').linescores[0].linescores[0].statistics;p.categories[0].stats.find(s=>s.name=='outs').value=0;delete p.batting;d.header.competitions[0].competitors[0].score='183/5 (60.5 ov)';const m=readDetail(FEED.list.find(m=>m.id=='1525672'),d);lvStart(m,0);const I=M.in[0];eq(I.w,5,'five out');eq(I.bat[10].n,'Marques Ackerman','back at the end');eq(I.sc['Marques Ackerman'],25,'keeps his runs');play_();leaveScn(false)}
// an unknown player gets an estimate, and it says so
{const d=JSON.parse(JSON.stringify(J.d['1545510']));lvStart(readDetail(FEED.list[0],d),1);ok(/no ratings for/.test(M.scn.d),'estimates are named');leaveScn(false)}
// a tie goes to a Super Over, and the league's own powerplay is used
{lvStart({...FEED.list[0],inn:[]},0);ok(inPP(M.in[0]),'powerplay on');M.in[0].b=24;ok(!inPP(M.in[0]),'four overs in the Big Bash');M.in[0].b=0;leaveScn(false);
lvStart(FEED.list[0],0);const B=M.in[1];ok(!surgeOk(M,{...B,b:66,sg:-99}),'no second surge');B.s=179;B.b=120;closeM(M);ok(M.main,'level scores start a Super Over');play_();ok(/Super Over/.test(lvOver()),'result names it');leaveScn(false)}
// your career is untouched
S=null;pick=2;start();closeWin();const was=JSON.stringify(S);lvStart(FEED.list[1],0);ok(M.scn.lv,'joined');play_();leaveScn(false);eq(JSON.stringify(S),was,'career');M=null;S=null;
// washed-out match: a point each, the Live start moves on
{const n=LIVE.res.length,f=FX[n],T_=i=>({name:BBL[i][0]}),e={date:'2026-'+f[0].slice(0,2)+'-'+f[0].slice(2)+'T08:00Z',competitions:[{status:{type:{state:'post'},summary:'No result'},competitors:[{homeAway:'home',team:T_(f[1])},{homeAway:'away',team:T_(f[2])}]}]};takeFeed({events:[e]});eq(LIVE.res.length,n+1,'no result counted');liveStart=true;pick=0;start();const pts=S.lad.reduce((a,l)=>a+l.pts,0);eq(pts,S.lad.reduce((a,l)=>a+l.p,0),'points');['Home','Calendar','Ladder'].forEach(t=>{tab=t;draw();tidy(t)})}
console.log('live matches OK,',T,'checks')`);
