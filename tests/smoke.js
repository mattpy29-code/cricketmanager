// Plays whole seasons headlessly. Run: node tests/smoke.js
const h=require('fs').readFileSync(__dirname+'/../index.html','utf8');
const ctx=new Proxy({},{get:()=>()=>({addColorStop(){}}),set:()=>true});
const els={};global.document={getElementById:i=>els[i]||(els[i]={getContext:()=>ctx})};
global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
global.performance={now:()=>0};global.requestAnimationFrame=f=>f(9000);console.warn=()=>{};
globalThis.scrollTo=globalThis.scrollTo||(()=>{});
eval(h.split('<script>')[1].split('</script>')[0]+`;rainOn=false;
const season=()=>{let gd=0;while(S.champ==null){if(++gd>30)throw Error('season never ends');if(S.fired){moveTo(S.fired.offers[0]);if(S.champ!=null)break}if(!S.pc)S.xi=best(S.me);toMatch();if(!M)throw Error('match did not start');
if(!M.in.length)begin(M,0);view='tv';play();view='ground';play();skip();skip(true);if(!M.over)throw Error('match unfinished');finish()}
['Home','Calendar','Ladder'].forEach(t=>{tab=t;draw()})};
const career=(c,mode,k)=>{S=null;setComp(c);pmode=mode=='player';own=false;MK=mode=='own'?[{...(newTeam(),MK.pop()),start:['auction','fake','none'][k%3],rep:k%2?k%8:-1,use:true}]:[];mkI=-1;squads=mode=='auction'?'auction':'real';pick=mode=='own'?100:k%8;start();
for(let z=0;z<3;z++){if(z){if(S.fired)moveTo(S.fired.offers[0]);else nextSeason()}if(S.auc)autoAuction();if(S.win)closeWin();season()}};
let n=0;for(let k=0;k<6;k++){for(const m of['real','auction','own','player'])career(0,m,k),n++;for(const m of['real','player'])career(1,m,k),n++}
console.log('passed: '+n+' careers, 3 seasons each')`);
globalThis.scrollTo=globalThis.scrollTo||(()=>{});
eval(h.split('<script>')[1].split('</script>')[0]+`;rainOn=false;
// toss: you should win about half, and be told either way
S=null;setComp(0);pick=5;squads='real';own=false;pmode=false;start();closeWin();
let won=0;for(let i=0;i<2000;i++){S.xi=best(S.me);toMatch();callToss(i%2);if(M.toss=='won')won++;else if(!els.app.innerHTML.includes('They chose to'))throw Error('lost toss not shown');M=null}
if(won<900||won>1100)throw Error('toss unfair '+won);
// a wicketkeeper named as designated fielder is enough
const wk=S.sq[S.me].filter(p=>p.t=='W'),x0=S.sq[S.me].filter(p=>p.t!='W'&&!p.os).slice(0,11);if(wk.length&&x0.length==11){S.db='';S.df='';
if(!legal(x0).includes('wicketkeeper'))throw Error('keeper rule missing');S.db=x0.find(p=>p.t=='B').n;S.df=wk[0].n;if(legal(x0).includes('wicketkeeper'))throw Error('designated keeper refused')}
// every player has usable numbers
base.flat().forEach(p=>{if(!(p.bat>0&&p.bowl>0&&p.form>=0&&p.fit==100))throw Error('bad data '+p.n)});
console.log('toss, keeper and data ok')`);
globalThis.scrollTo=globalThis.scrollTo||(()=>{});
eval(h.split('<script>')[1].split('</script>')[0]+`;rainOn=false;
// scenarios: finish, never touch the career, and stay winnable but not trivial
S=null;setComp(0);pick=5;own=false;squads='real';pmode=false;start();closeWin();const before=JSON.stringify(S);
SCN.forEach((c,i)=>{const res=[0,1,2,3].map(plan=>{let w=0;for(let k=0;k<400;k++){playScn(i);const I=M.in[M.n];
if((I.t==S.me)!=!!c.bat)throw Error('wrong side in '+c.n);if(k==0){draw();play()}
while(!M.over){M.plan=plan;M.bp=plan==3?1:0;ball(M);if(Object.values(M.in[M.n].bw).some(b=>b>24))throw Error('over limit '+c.n)}
w+=M.pass?1:0;draw();leaveScn(k%2==0)}return Math.round(w/4)});
if(Math.max(...res)<6||Math.min(...res)>95)throw Error('unbalanced '+c.n+' '+res);console.log(c.n+': win % defend/balanced/attack/'+(c.bat?'all out':'attack+yorkers')+' '+res.join('/'))});
if(JSON.stringify(S)!=before)throw Error('scenario changed the career');console.log('scenarios ok')`);

globalThis.scrollTo=globalThis.scrollTo||(()=>{});
eval(h.split('<script>')[1].split('</script>')[0]+`;rainOn=false;
// team talks keep confidence in range; ultra defend scores slower and loses fewer wickets
S=null;setComp(0);pick=2;own=false;squads='real';pmode=false;start();closeWin();cutOff=true;
for(const w of['pre','break','post'])for(const k of ROOMS[w][1]){S.xi=best(S.me);toMatch();begin(M,0);if(w!='pre')skip(true);M.room=w;draw();giveTalk(k);if(!els.app.innerHTML.includes('left more confident'))throw Error('talk result missing');S.sq[S.me].forEach(p=>{if(!((p.conf??50)>=5&&(p.conf??50)<=95))throw Error('confidence out of range')});M=null}
const run1=pl=>{let r=0,w=0;for(let i=0;i<300;i++){S.xi=best(S.me);toMatch();begin(M,0);M.plan=pl;while(!M.n&&!M.over)ball(M);r+=M.in[0].s;w+=M.in[0].w;M=null}return[r/300,w/300]};
const u=run1(-1),d=run1(0),b=run1(1);if(!(u[0]<d[0]&&d[0]<b[0]&&u[1]<d[1]&&d[1]<b[1]))throw Error('intent order wrong '+[u,d,b]);
console.log('runs/wickets ultra defend',u.map(Math.round),'defend',d.map(Math.round),'balanced',b.map(Math.round));console.log('talks and intents ok')`);

globalThis.scrollTo=globalThis.scrollTo||(()=>{});
eval(h.split('<script>')[1].split('</script>')[0]+`;rainOn=false;
// specialists do most of the bowling, nobody goes over four, older all-rounders are used sparingly
for(const c of[0,1]){S=null;setComp(c);pick=5;own=false;squads='real';pmode=false;start();if(S.win)closeWin();let sp=0,all=0,old=0,oldN=0,can=0,mk={};
for(let i=0;i<600;i++){const a=i%8,g=quick(a,(a+1+i%7)%8);g.in.forEach((I,k)=>{const F=g.in[1-k];can+=Math.min(I.b,F.xi.filter(p=>'FS'.includes(p.t)).length*24);for(const p of F.xi){const b=I.bw[p.n]||0;if(b>24)throw Error('over four overs '+p.n);all+=b;if('FS'.includes(p.t))sp+=b;if(p.t=='A'&&age(p)>33){old+=b;oldN++}if(b&&'BW'.includes(p.t))mk[p.n]=(mk[p.n]||0)+b/6}})}
console.log(c?'INTL':'BBL','specialists bowl',Math.round(100*sp/all)+'%','older all-rounders average',(old/6/oldN).toFixed(1),'overs; batters used',JSON.stringify(mk));if(sp/can<.88)throw Error('specialists underused: '+Math.round(100*sp/can)+'% of what they may bowl')}
console.log('bowling plans ok')`);

globalThis.scrollTo=globalThis.scrollTo||(()=>{});
eval(h.split('<script>')[1].split('</script>')[0]+`;rainOn=false;
// real fixtures, finals, live start, Test duty, board
for(let k=0;k<8;k++){S=null;setComp(0);pick=k;own=false;squads='real';pmode=false;liveStart=true;start();if(S.fx.filter(f=>f.r).length<LIVE.res.length)throw Error('live results missing');
const L=S.lad.reduce((a,l)=>a+l.p,0);if(L%2)throw Error('ladder uneven');['Home','Squad','Calendar','Ladder'].forEach(t=>{tab=t;draw()});
let g=0;while(S.champ==null&&g++<20){if(S.fired){moveTo(S.fired.offers[0]);if(S.champ!=null)break}S.xi=best(S.me);toMatch();if(!M)throw Error('live: no match');if(M.x.flat().some(p=>gone(p)))throw Error('unavailable player picked');begin(M,0);skip(true);finish()}
if(S.fx.filter(f=>f.po).length!=4||S.lad.some(l=>l.p!=10))throw Error('season shape wrong '+S.lad.map(l=>l.p));tab='Calendar';draw()}
liveStart=false;S=null;pick=6;start();if(!S.sq[6].find(p=>p.n=='Steve Smith').away&&duty(S.sq[6].find(p=>p.n=='Steve Smith'),matchDay(0))==1)throw Error('duty');
if(LIVE.now){S=null;pick=LIVE.now.bat;liveNow();if(M.in[M.n].s!=LIVE.now.s||LIVE.now.tgt&&M.in[0].s!=LIVE.now.tgt-1)throw Error('live match score');while(!M.over)ball(M);draw();leaveScn(false)}
S=null;setComp(0);pick=0;start();closeWin();S.bd.conf=5;S.rd=4;S.sack=true;let f0=0;for(let i=0;i<9&&!S.fired&&S.champ==null;i++){S.bd.conf=5;S.xi=best(S.me);toMatch();begin(M,0);skip(true);finish()}if(!S.fired)throw Error('never sacked');draw();moveTo(S.fired.offers[0]);if(S.fired)throw Error('still sacked');
const cs=S.sq.flat().map(p=>cf0(p));if(new Set(cs).size<15)throw Error('confidence flat');
console.log('live start, finals, duty and board ok')`);

globalThis.scrollTo=globalThis.scrollTo||(()=>{});
eval(h.split('<script>')[1].split('</script>')[0]+`;rainOn=false;
// created teams, several teams at once, word filter, potential
const must=(v,m)=>{if(!v)throw Error(m)};const r13=t=>t.replace(/[a-z]/g,c=>String.fromCharCode((c.charCodeAt(0)-84)%26+97));
for(const w of['shpx','s h p x','fuvg','avttre','Gur phagf','uvgyre'.toUpperCase(),'sh*x','qvpxurnqf'])must(bad(r13(w.toLowerCase())),'missed a bad word');
must(bad(r13('fu')+'1t')&&bad(r13('sh')+'(k'.replace('(','c')),'missed a disguised word');
for(const w of['Scunthorpe','Harshit Rana','Wankhede Stars','Pakistan Lions','Sussex','Essex Eagles','Dickson','Hancock','Perth Scorchers','Mumbai Titans','Assassins','Nazir','Fukuoka','Class of 26','Cockburn','Titans','Grapes','Analysts','Therapists'])must(!bad(w),'blocked a good name: '+w);
mkI=-1;MK=[];newTeam();MK[0].pl[0].n='Kept Name';mkP(0,'y','13');must(badTeam(MK[0]).includes('14 to 45'),'age 13 allowed');mkP(0,'y','14');must(!badTeam(MK[0]),'age 14 refused');mkP(0,'y','25');mkYears(21);must(mkAge(MK[0])==21,'average age');mkYears(31);must(mkAge(MK[0])==31,'average age up');{const lo=(mkLevel(0),mkGoal(MK[0])),hi=(mkLevel(2),mkGoal(MK[0]));must(hi<=lo,'strength does not move the board target');must(MK[0].pl[0].n=='Kept Name','edit lost');draw();must(els.app.innerHTML.includes('the board will expect a top '+hi),'goal text')}
mkI=-1;MK=[];newTeam();mkP(0,'sal','123000');S=null;setComp(0);squads='real';pmode=false;pick=100;MK[0].n='Wage XI';must(!badTeam(MK[0]),'team');mkI=-1;start();must(S.sq[S.me].find(p=>p.n==MK[0].pl[0].n).sal==123000,'custom salary lost');S=null;MK=[];newTeam();draw();must(els.app.innerHTML.includes('Create a team'),'creator missing');mkSet('n',r13('shpx')+' XI');mkDone();must(mkI==0,'bad name was saved');mkSet('n','Kings of Freo');mkSet('code','KOF');mkDone();must(mkI==-1,'good name refused: '+mkErr);
newTeam();MK[1].n='Second XI';MK[1].pl=fakes(2);mkDone();newTeam();MK[2].n='Third XI';MK[2].start='none';mkDone();must(MK.length==3,'three teams');
S=null;setComp(0);pmode=false;squads='real';multi=true;manage=[100,101,5];start();must(S.sq.length==11,'teams added: '+S.sq.length);must(S.mg.length==3,'managing '+S.mg.length);['Home','Squad','Calendar','Ladder'].forEach(t=>{tab=t;draw();must(!/undefined|NaN/.test(els.app.innerHTML),t+' shows undefined')});if(S.win)closeWin();
let g=0;const seen=new Set();S.sack=false;while(S.champ==null&&g++<60){if(!nextFx())break;S.xi=best(S.me);toMatch();if(!M)continue;seen.add(S.me);begin(M,0);skip(true);finish()}must(S.champ!=null,"multi season did not finish "+JSON.stringify({g,me:S.me,mg:S.mg,left:S.fx.filter(f=>!f.r),stage:S.fx.length,lad:S.lad.map(l=>l.p)}).slice(0,700));must(seen.size==3,'only played with '+seen.size);must(S.lad.every(l=>l.p==10),'uneven '+S.lad.map(l=>l.p));
nextSeason();if(S.win)closeWin();must(S.sq.every(q=>q.length>=11),'short squad');
S.sq.flat().forEach(p=>{must(pot(p)>=ovr(p)&&pot(p)<=96,'potential '+p.n);S.dif=0;must(!potTxt(p).includes('-'),'easy should be exact');S.dif=3;const t=potTxt(p).split('-').map(Number);must(pot(p)>=t[0]&&pot(p)<=t.at(-1),'range misses the truth '+p.n+' '+pot(p)+' '+potTxt(p));Object.values(skills(p)).forEach(o=>Object.values(o).forEach(v=>must(v>0&&v<98,'skill')))});
tab='Home';editLook(3);draw();mkC=null;editLook(S.me);draw();must(els.app.innerHTML.includes('Edit your team'),'edit screen');mkSet('n',r13('shpx'));lookDone();must(mkC,'bad name saved');mkSet('n','New Look');mkSet('c1','#112233');lookDone();must(!mkC&&CLUBS[S.me][0]=='New Look'&&CLUBS[S.me][3].c1=='#112233','edit not kept: '+mkErr);draw();
S=null;MK=[];multi=false;pick=2;squads='auction';start();draw();must(els.app.innerHTML.includes('Player list')&&!/undefined|NaN/.test(els.app.innerHTML),'auction list');{const w=S.auc.pool.slice(0,60).filter((p,i)=>i%5==0&&!p.os);w.forEach(p=>want(p.n,Math.round(wage(p)*1.6)));const n0=S.sq[2].length;runLots(60);must(S.sq[2].length>n0,'list bids signed nobody');draw();runLots(999);must(!S.auc&&S.sq[2].length>=14,'auction did not end');must(spent(2)<=S.cap*1.05,'over budget')}squads='real';
for(const c of[0,2,COMPS.length-2]){S=null;M=null;MK=[];mkI=-1;setComp(c);pick=1;squads='real';pmode=false;start();const n0=S.sq.length;newTeam();MK[0].n='Early Birds';draw();must(els.app.innerHTML.includes('add to this league'),'no in-career creator');mkDone();must(S.sq.length==n0+1&&S.mg.length==2,'team not added before the season');if(S.win)closeWin();
newTeam();MK[1].n='Late Comers';MK[1].start='none';S.xi=best(S.me);toMatch();if(!M)toMatch();begin(M,0);skip(true);finish();mkDone();must(S.pend.length==1,'team not waiting for next season');draw();must(!/undefined|NaN/.test(els.app.innerHTML),'home');let g=0;S.sack=false;while(S.champ==null&&g++<80){S.xi=best(S.me);toMatch();if(!M)continue;begin(M,0);skip(true);finish()}must(S.champ!=null,'season with a new team did not finish '+COMPS[c].n);nextSeason();if(S.win)closeWin();must(S.sq.length==n0+2&&S.lad.length==n0+2,'team did not join next season');must(S.sq.every(q=>q.length>=11),'short squad')}
for(const c of[1,3,4]){S=null;M=null;setComp(c);pick=2;start();if(S.win)closeWin();for(let k=0;k<9;k++){playScn(k);let g=0;while(!M.over&&g++<200)ball(M);must(M.over,'scenario stuck in '+COMPS[c].n);draw();leaveScn(false)}}
S=null;setComp(0);MK=[];multi=false;console.log('team creator, several teams, filter and potential ok')`);
