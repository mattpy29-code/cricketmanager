// Playing a match: rules, sums, figures and what is shown. A few seconds, seeded. Run: node tests/bugs/match.js
const h=require('fs').readFileSync(__dirname+'/../../index.html','utf8');
let sd=20261226;Math.random=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const ctx=new Proxy({},{get:()=>()=>({addColorStop(){}}),set:()=>true});
const els={},store={};global.document={getElementById:i=>els[i]||(els[i]={getContext:()=>ctx})};
global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]};
global.performance={now:()=>0};global.requestAnimationFrame=f=>f(9e6);global.scrollTo=()=>{};console.warn=()=>{};
let failed=0;global.test=(name,fn)=>{try{fn();console.log('ok    '+name)}catch(e){failed++;console.log('FAIL  '+name+'\n      '+e.message)}};
global.must=(v,msg)=>{if(!v)throw Error(msg)};
eval(h.split('<script>')[1].split('</script>')[0]+`
const at_=f=>COMPS.findIndex(c=>c.f==f),TEST_=at_('T'),HUN=at_('H'),ODI_=at_('OD');cutOff=true;
const fresh_=(c=0,p=5)=>{S=null;M=null;liveStart=false;setComp(c);pick=p;squads='real';own=false;pmode=amode=false;start();if(S.win)closeWin();S.sack=false};
const live_=(first=0)=>{if(needSel()){openSel();selAuto();selDone()}S.xi=best(S.me);toMatch();must(M,'match did not start');begin(M,first);M.room=null};
// R is a const taken from Math.random, so a ball is forced by asking until it comes and putting everything back in between
const clone=(m,I)=>JSON.stringify([I.s,I.w,I.b,I.on,I.off,I.next,I.bw,I.f,I.sc,I.wk,I.rc,I.how||{},m.bt,m.balls,m.n,I.ex||0,I.ro||0]);
const force=(m,want)=>{const I=m.in[m.n],q=bowler(m),last=I.last,p=I.bat[I.on],k=[p.r,q.w,q.run,p.conf,q.conf];for(let z=0;z<9000;z++){const s=clone(m,I),n=m.in.length;if(ball(m)===want)return want;must(m.in.length==n&&!m.over,'cannot take that ball back');
[I.s,I.w,I.b,I.on,I.off,I.next,I.bw,I.f,I.sc,I.wk,I.rc,I.how,m.bt,m.balls,m.n,I.ex,I.ro]=JSON.parse(s);I.cur=q;I.last=last;[p.r,q.w,q.run,p.conf,q.conf]=k}throw Error('never happened')};
const tot=o=>Object.values(o).reduce((a,b)=>a+b,0);

test('every format: runs, wickets, balls and margins add up',()=>{for(const c of[0,1,HUN,ODI_,TEST_]){fresh_(c,1);for(let k=0;k<(c==TEST_?25:12);k++){const m=quick(k%CLUBS.length,(k+3)%CLUBS.length);S.sq.flat().forEach(p=>p.fit=100);
m.in.forEach((I,i)=>{must(tot(I.sc)+(I.ex||0)==I.s&&tot(I.rc)==I.s,'runs');must(tot(I.wk)+(I.ro||0)==I.w&&Object.keys(I.how||{}).length==I.w,'wickets');must(tot(I.bw)==I.b&&tot(I.f)==I.b,'balls');must(I.w<=10&&I.b<=F_().lim,'length');must(Object.values(I.bw).every(b=>b<=F_().max),'bowler limit')});
if(m.T){const s=t=>sumT(m,t),[a,b]=m.ids;if(m.win!=null){must(s(m.win)>s(otherT(m,m.win)),'winner behind');if(/runs? /.test(m.res))must(m.res.includes(' '+Math.abs(s(a)-s(b))+' run'),'margin '+m.res)}}
else{const[A,B]=m.in;must(A.w==10||A.b==F_().lim,'first innings stopped early');must(B.s>A.s||B.w==10||B.b==F_().lim,'chase stopped early');must(B.s<=A.s+6,'chase went on')}}}});

test('the last man out is the one shown as out',()=>{fresh_(1,0);let seen=0;for(let k=0;k<400&&seen<6;k++){const m=quick(k%8,(k+1)%8);for(const I of m.in)if(I.w==10){M=m;const t=cardInn(I);M=null;const no=I.bat.filter(p=>!I.how[p.n]);must(no.length==1,'not one left');const row=t.split('<tr>').find(r=>r.includes('not out'));must(row&&row.includes(no[0].n),no[0].n+' was not out, card says '+(row||'nobody').replace(/<[^>]+>/g,' ').trim());must((t.match(/not out/g)||[]).length==1,'not outs');if(I.b%6==0)seen++}}must(seen,'never got a last wicket at the end of an over')});

test('a live Test card adds up to the real total',()=>{S=null;M=null;setComp(TEST_);pick=0;liveStart=true;start();S.sack=false;pre();must(M&&M.in[0].s,'no live Test');const t=cards(),r=+(t.match(/Extras<\\/td><td><\\/td><td>(\\d+)/)||[])[1]||0;must(tot(M.in[0].sc)+r==M.in[0].s,'batters '+tot(M.in[0].sc)+' + extras '+r+' is not '+M.in[0].s);liveStart=false});

test('declaring the third innings while behind loses by an innings, not a draw',()=>{fresh_(TEST_,0);live_(1);const m=M;m.auto=false;m.in[0].s=500;endInn(m,true);m.in[1].s=100;endInn(m,true);if(m.ask)askT(true);must(m.n==2&&m.in[2].t==S.me,'not following on');M.room=null;m.in[2].s=50;m.in[2].b=60;declare();must(m.over,'not over');must(m.win!=null&&m.win!=S.me,'result: '+m.res);must(m.res.includes('an innings and 350 runs'),m.res)});

test('an innings that ends at or just before stumps takes nothing off the next day',()=>{for(const b of[540,534,1080,300]){fresh_(TEST_,0);const m=quick(0,1);begin(m,0);m.over=false;m.tot=2700;m.bt=b;m.in[0].s=300;endInn(m,true);const want=b==300?312:Math.ceil(b/540)*540;must(m.bt==want,'ended at ball '+b+', next innings starts at '+m.bt);must(/Stumps on day/.test(m.com)==(b==534),'at '+b+': '+m.com)}});

test('a tied Test is worth 6 points each and is not a draw',()=>{fresh_(TEST_,0);live_(0);const m=M,[a,b]=m.ids;m.in[0].s=300;endInn(m,true);m.in[1].s=200;endInn(m,true);if(m.ask)askT(false);M.room=null;m.in[2].s=100;endInn(m,true);M.room=null;m.in[3].s=199+1;must(m.chase==201,'target '+m.chase);m.in[3].w=10;endInn(m);must(/tied/i.test(m.res),m.res);const p0=[a,b].map(t=>[S.lad[t].pts,S.lad[t].dr||0]);record(m,false);[a,b].forEach((t,i)=>{must(S.lad[t].pts-p0[i][0]==6,'points '+(S.lad[t].pts-p0[i][0]));must((S.lad[t].dr||0)==p0[i][1],'counted as a draw')});must(m.res.includes(CLUBS[a][0])&&m.res.includes(CLUBS[b][0]),'no team names: '+m.res)});

test('The Hundred: ends change after ten balls, not five',()=>{fresh_(HUN,1);live_(0);const I=M.in[0],p=I.bat[I.on];for(let i=1;i<=10;i++){force(M,0);must((I.bat[I.on]==p)==(i<10),'after '+i+' dots the wrong batter faces')}});

test('a hat-trick cannot carry over from another match',()=>{fresh_(1,0);const m=quick(0,1),q=m.x[0].find(p=>p.t=='F');q.run=2;const n=newMatch(0,1,m.x[0],m.x[1]);must(!q.run,'still on a hat-trick')});

test('commentary is about the innings the ball was bowled in',()=>{fresh_(1,0);live_(0);const I=M.in[0];I.w=9;I.b=100;I.on=9;I.off=10;I.next=11;I.s=140;const real=commentate;let got=null;commentate=(o,p,q,J,hat)=>{got=[target(M),field(M).t];real(o,p,q,J,hat)};while(M.n==0&&!M.over){got=null;play();}commentate=real;must(got,'no commentary');must(got[0]==0,'talks of a chase of '+got[0]+' in the first innings');must(got[1]!=I.t,'names the batting side as the bowlers')});

test('a bowler who has five wickets is not given "five" again for the sixth',()=>{fresh_(1,0);live_(0);const I=M.in[0],q=bowler(M),p=I.bat[0];for(const w of[5,6]){I.wk[q.n]=w;commentate('W',p,q,I,false);must(M.talk.some(x=>x[1].startsWith('Five wickets'))==(w==5),w+' wickets: '+M.talk.map(x=>x[1]))}});

test('choosing bowlers badly: the bowler is always shown, never the designated batter, nobody over the limit',()=>{for(const c of[0,1]){fresh_(c,3);for(let k=0;k<25;k++){S.sq[S.me].forEach(p=>{p.fit=100;p.inj=0;p.away=false});{const q=S.sq[S.me],b=q.filter(p=>'AFS'.includes(p.t)&&!p.os).slice(0,k%2?5:6);S.db='';S.xi=[...new Set([...b,...q.filter(p=>p.t=='W').slice(0,1),...q.filter(p=>p.t=='B'&&!p.os),...q.filter(p=>!p.os),...q])].slice(0,11).map(p=>p.n)}if(!c)S.db=myXI().find(p=>p.t=='B').n;toMatch();must(M&&M.x[0].length==11,'no match: '+legal(myXI()));begin(M,1);M.room=null;const I=M.in[0];
while(M.n==0&&!M.over){if(I.b%6==0){const l=elig(M).sort((a,b)=>(I.bw[b.n]||0)-(I.bw[a.n]||0)||a.bowl-b.bowl);if(l[0])pickBowl(l[0].n);else draw();const t=els.app.innerHTML,q=bowler(M);must(t.includes('value="'+q.n+'" selected'),q.n+' bowls but is not in the list');must(!field(M).db||q.n!=field(M).db,'designated batter bowls')}ball(M)}must(Object.values(I.bw).every(b=>b<=24),'over the limit');M=null}}});

test('a Test batter who never got to bat does not lose form for it',()=>{fresh_(TEST_,0);const m=newMatch(0,1,auto(0),auto(1));begin(m,0);const p=m.in[0].bat[5];p.form=70;p.conf=50;m.win=null;m.over=true;after(m);must(p.form==70&&p.conf>=50,'form '+p.form+' confidence '+p.conf)});

test('the keeper rule needs a designated batter who is playing',()=>{fresh_(0,0);const q=S.sq[S.me];q.forEach(p=>{p.inj=0;p.away=false});let wk=q.filter(p=>p.t=='W');must(wk.length,'no keeper');const x=[...q.filter(p=>p.t!='W'&&!p.os&&'AFS'.includes(p.t)).slice(0,6),...q.filter(p=>p.t=='B'&&!p.os)].slice(0,11);if(x.length<11)x.push(...q.filter(p=>!x.includes(p)&&p.t!='W').slice(0,11-x.length));const out=q.find(p=>!x.includes(p)&&p.t=='B')||{n:'Gone Away'};S.df=wk[0].n;S.db=x.find(p=>p.t=='B').n;must(!legal(x).includes('keeper'),'refused a good side');S.db=out.n;must(legal(x).includes('keeper'),'no keeper anywhere, but the side is accepted')});

test('a side is never sent out short',()=>{fresh_(1,0);const q=S.sq[S.me],bo=q.filter(p=>'AFS'.includes(p.t));bo.slice(4).forEach(p=>q.splice(q.indexOf(p),1));while(q.length<14)q.push({...q[0],n:'Extra Man '+q.length});S.xi=q.slice(0,9).map(p=>p.n);toMatch();if(M){must(M.x[0].length==11,'started with '+M.x[0].length);begin(M,0);skip(true);must(M.over,'unfinished')}M=null});
test('simulating after a ball played by hand does not repeat that ball',()=>{for(const f of[m=>m.hb={w:1,r:1,bad:true,line:0,k:'wd'},m=>m.pk={k:'wd',bp:0,loose:false},m=>m.hs={a:2,pl:[9,0,0,0]}])for(const go of['skip()','skip(true)']){fresh_(1,0);live_(0);f(M);const real=ball;let n=0;ball=m=>{if(++n>2000)throw Error('never ends');return real(m)};try{eval(go)}finally{ball=real}must(!M.hs&&!M.hb&&!M.pk,'the hand-played ball is still there')}M=null});

test('every bowler can concede runs in a match you play',()=>{for(const c of[0,1,HUN,ODI_]){fresh_(c,0);const p=S.sq[0].find(p=>p.t=='B');S.sq.flat().forEach(q=>must(Number.isFinite(skE(p,q)),q.n+' only bowls dot balls'))}});
`);
console.log(failed?failed+' failed':'all passed');process.exit(failed?1:0);
