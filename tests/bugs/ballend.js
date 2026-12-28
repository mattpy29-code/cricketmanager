// What the TV picture does once a ball is over: the ball goes back to the bowler and the picture settles.
// Plain Node, a few seconds: the pictures are worked out but not drawn. Run: node tests/bugs/ballend.js
const h=require('fs').readFileSync(__dirname+'/../../index.html','utf8');
const ctx=new Proxy({},{get:(o,k)=>k=='measureText'?()=>({width:50}):()=>({addColorStop(){}}),set:()=>true}),els={},keys=[];
global.document={getElementById:i=>els[i]||(els[i]={getContext:()=>ctx,addEventListener(){}}),addEventListener:(k,f)=>k=='keydown'&&keys.push(f)};
global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};let NOW=1000,Q=[];global.performance={now:()=>NOW};global.requestAnimationFrame=f=>Q.push(f);globalThis.scrollTo=()=>{};console.warn=()=>{};
let z=11;Math.random=()=>{z=(z+0x6D2B79F5)|0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let failed=0;const test=(n,f)=>{try{f();console.log('ok    '+n)}catch(e){failed++;console.log('FAIL  '+n+'\n      '+e.message)}},must=(v,m)=>{if(!v)throw Error(m)};
eval(h.split('<script>')[1].split('</script>')[0]+`
// reviews have their own pictures and are tested in rules.js
umpire_=()=>{M.rv=null;M.rvR=''};
const up={up(){}};let shot=null,shots_=0,sizes=[];
const fake=()=>({items:[],people:[],fires:[],names:up,led:up,big:up,c:{},size(k){sizes.push(k)},gl:{}});
present=o=>{shots_++;shot={o,P:G3.people.splice(0),L:G3.items.splice(0)};return[]};
const fresh_=(c=0,first=0)=>{G3=fake();view='tv';cutOff=true;hands=false;HZ=null;TL=null;busy=false;HLM=false;Q=[];S=null;M=null;setComp(c);pick=2;own=false;squads='real';pmode=false;start();if(S.win)closeWin();S.xi=best(S.me);toMatch();begin(M,first);M.room=null;M.plan=1};
const tick=ms=>{NOW+=ms;const l=Q;Q=[];l.forEach(f=>f(NOW))};
const live_=()=>{let k=0;while(busy&&k++<900)tick(40);must(!busy,'busy never ends')};
const settle_=()=>{let k=0;while(TL&&k++<900)tick(40);must(!TL,'the walk back never ends')};
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const kindOf=()=>{const o=M.last[0];return o=='W'?(M.how?.k||'?')+(M.how?.rl?' rope':''):M.ex||(M.drop?'drop':M.sv&&o==2?'saved ':'')+o};
const near=(P,b)=>Math.min(...P.map(p=>dist(palm(p),b)));
const flat=p=>[Math.sin(p[2]),Math.cos(p[2]),p[3].pose.hip,...p[3].pose.chest,...p[3].pose.hand.flat(),...p[3].pose.elbow.flat(),...p[3].pose.knee.flat(),...p[3].pose.foot.flat()];
const same=(a,b,why)=>{must(dist(a.o.eye,b.o.eye)<1e-6&&dist(a.o.at,b.o.at)<1e-6&&a.o.fov==b.o.fov,why+': camera');must(a.P.length==b.P.length,why+': people');a.P.forEach((p,i)=>{const q=b.P[i];must(Math.hypot(p[0]-q[0],p[1]-q[1])<.01&&p[3].cell===q[3].cell&&flat(p).every((v,j)=>Math.abs(v-flat(q)[j])<1e-6),why+': person '+i)})};
const tally={};
// plays n balls and looks at every moment of what follows each
function walk(n,after){for(let i=0;i<n;i++){if(M.over||M.n&&M.in[1].b>200)fresh_(i%2?0:3,i%2);if(M.ask)askT(true);M.room=null;M.rv=null;replays=i%3==0;play();live_();if(!TL){if(!M.room&&!M.ask)throw Error('nothing follows '+M.com);continue}after(TL,kindOf());TL=null;Q=[]}}
let kinds={};
test('every ball ends in the bowler\\'s hand, along a path without jumps, and nobody teleports',()=>{fresh_();walk(1500,(T,k)=>{kinds[k]=(kinds[k]||0)+1;const end=T.la+T.lb;let was=null;must(end<4.4,'too long: '+end+' for '+k);
for(let s=0;s<=end+.02;s+=.02){const F=tlAt(T,s);if(!F.ball){must(T.six&&F.a,'no ball at '+s+' in '+k)}
else{must(F.ball.every(Number.isFinite)&&F.ball[1]>-.05,'ball at '+F.ball+' in '+k);if(F.hand!=null)must(near(F.P,F.ball)<1.0,'held by nobody at '+s+' in '+k)}
F.P.forEach(p=>must([p[0],p[1],p[2],...p[3].pose.hand.flat(),...p[3].pose.foot.flat(),...p[3].pose.chest].every(Number.isFinite),'bad pose in '+k));
if(was&&was.a==F.a){if(F.ball&&was.ball)must(dist(F.ball,was.ball)<1.05,'the ball jumps '+dist(F.ball,was.ball).toFixed(2)+' m at '+s.toFixed(2)+' in '+k+' of '+T.la.toFixed(2)+' g '+T.g+' rc '+T.rc);F.P.forEach((p,i)=>{const q=was.P[i],d=Math.hypot(p[0]-q[0],p[1]-q[1]);must(d<.2,'person '+p[3].cell+' moves '+d.toFixed(2)+' m in a fiftieth at '+s.toFixed(2)+' in '+k)})}was=F}
const F=tlAt(T,end),bw=F.P.find(p=>p[3].cell==10);must(F.hand==10&&dist(palm(bw),F.ball)<.01,'the bowler does not have it after '+k);
if(T.la){const a=tlAt(T,0);a.P.forEach((p,i)=>{const q=T.a.P[i];must(Math.hypot(p[0]-q[0],p[1]-q[1])<.02,'person '+p[3].cell+' jumps as the ball ends, '+k)});if(a.ball)must(dist(a.ball,T.a.bp)<.35,'the ball jumps as the ball ends, '+k+' '+dist(a.ball,T.a.bp))}});
for(const k of['0','1','2','4','6','c','b','lbw','wd','saved 2','c rope'])must(kinds[k],'never saw '+k+' in '+JSON.stringify(kinds))});
test('the ball itself has no jumps on its way from the bat to whoever has it at the end',()=>{fresh_();let bad={};for(let i=0;i<500;i++){if(M.over)fresh_(0,i%2);if(M.ask)askT(true);M.room=null;M.rv=null;const n=M.n;play();const o=M.last[0],n1=M.n;let was=null;for(let t=.31;t<=1;t+=.0025){const b=scene(t,o,null,true).bp;if(was&&dist(b,was)>(M.sv?3:2.2))bad[kindOf()+' '+t.toFixed(3)]=dist(b,was).toFixed(1);was=b}live_();TL=null;Q=[]}must(!Object.keys(bad).length,JSON.stringify(bad).slice(0,300))});
test('the last moving picture and the one that stays up are the same',()=>{fresh_();for(let i=0;i<60;i++){if(M.over)fresh_(i%2,0);if(M.ask)askT(true);M.room=null;M.rv=null;play();live_();if(!TL)continue;TL.at=TL.la+TL.lb-1e-9;tlDraw();const a=shot;tlEnd();same(a,shot,kindOf());must(shot.o.blur<=.2||shot.o.fov==12,'the resting picture is not sharp');must(!TL,'still going')}});
test('it is drawn at full size, however slow the machine',()=>{fresh_();PACE.i=3;play();live_();settle_();must(sizes.at(-1)==1,'drawn at '+sizes.at(-1));play();tick(40);must(sizes.at(-1)==.5,'play is not back at the quick size');PACE.i=0;G3.k=1;live_();TL=null});
test('the result is in and the buttons work before the walk back starts',()=>{fresh_();for(let i=0;i<40;i++){M.rv=null;const b=M.in[0].b;play();live_();must(!busy&&TL,'not free');must(!M.snapI&&!els.app.innerHTML.includes('<button class="on" disabled onclick="play()">'),'the next ball has to wait');settle_()}});
const key=k=>{const e={key:k,target:{tagName:'BODY'},preventDefault(){}};keys.forEach(f=>f(e))};
test('the next ball, a click and Space all end it at once',()=>{fresh_();M.rv=null;play();live_();const n=M.balls.length;must(TL,'no walk back');M.rv=null;M.room=null;play();must(!TL&&busy,'the next ball did not start');live_();M.rv=null;M.balls;press();must(!TL&&!busy,'a click did not end it');play();live_();M.rv=null;key(' ');must(!TL&&busy,'Space did not start the next ball');live_();TL=null;Q=[]});
test('a click ends a replay and a celebration too, and nothing is left waiting',()=>{fresh_();replays=true;let seen={};for(let i=0;i<600&&!(seen.r&&seen.c);i++){if(M.over)fresh_(0,i%2);if(M.ask)askT(true);M.room=null;M.rv=null;play();let k=0;while(busy&&k++<900){tick(40);const w=M.rep?'r':M.cele?'c':'';if(w&&!(w=='r'&&M.mile&&!seen.c)){seen[w]=1;press();tick(40);must(!busy&&!TL,'still going after a click on '+w)}}TL=null;Q=[]}must(seen.r&&seen.c,JSON.stringify(seen))});
test('sims and other changes to the match end it',()=>{fresh_();M.rv=null;play();live_();must(TL,'none');skip();must(!TL,'Sim over left it running');M.room=null;if(!M.over){M.rv=null;play();live_();if(TL){view='ground';draw();must(!TL,'a change of view left it running');view='tv'}}});
test('highlights do not wait for it',()=>{fresh_();const st=setTimeout;let later_=[];globalThis.setTimeout=(f)=>{later_.push(f);return 0};try{startHi('inn');let k=0;while(HLM&&k++<4000){must(!TL,'a walk back in the highlights');if(Q.length)tick(200);else if(later_.length)later_.shift()();else break}must(!HLM&&!busy,'highlights never end')}finally{globalThis.setTimeout=st}});
test('the match is the same with and without it',()=>{const go=full=>{z=4242;fresh_();z=99;for(let i=0;i<90&&!M.over;i++){M.room=null;M.rv=null;play();live_();if(full)settle_();else{TL=null;Q=[]}}return JSON.stringify([M.in.map(I=>[I.s,I.w,I.b,I.sc,I.wk,I.rc]),M.balls,M.com])};must(go(true)==go(false),'they differ')});
test('running between the wickets yourself: the throw, run outs and the walk back',()=>{let n=0,outs=0;fresh_();for(let i=0;i<400&&(n<25||!outs);i++){hands=true;autoRun=false;if(M.over||M.in[M.n].t!=S.me)fresh_(0,0),hands=true;if(M.in[M.n].t!=S.me)fresh_(0,1),hands=true;M.room=null;M.rv=null;play();let k=0,was=null,done0;while(busy&&k++<900){tick(16);if(HZ&&HZ.at==null&&HZ.t>=.435)press();if(M.rn&&!M.rn.done&&i%4&&M.rn.at.length<i%4)runNow();if(M.rn)n+=!was,was=1}
if(M.last[0]=='W'&&M.how?.k=='ro')outs++;if(TL&&was){const T=TL;for(let s=0,w=null;s<T.la+T.lb;s+=.02){const F=tlAt(T,s);if(w&&w.a==F.a&&F.ball&&w.ball)must(dist(F.ball,w.ball)<1.05,'the ball jumps after '+kindOf()+' at '+s);w=F}must(tlAt(T,9).hand==10,'not back with the bowler')}TL=null;Q=[]}hands=false;must(n>=25,'only '+n+' runs');must(outs,'no run outs')});
test('the ground view sends it back to the bowler too',()=>{fresh_();view='ground';M.rv=null;play();live_();must(TL,'nothing follows');settle_();must(!busy,'busy')});
test('the end of a match and of an innings settle as well',()=>{fresh_();M.auto=false;let ends=0;for(let g=0;g<3;g++){fresh_(0,g%2);let k=0;while(!M.over&&k++<400){M.room=null;M.rv=null;const n=M.n;play();live_();if(M.n!=n||M.over){ends++}settle_()}must(M.over,'unfinished');draw()}must(ends>=6,'ends '+ends)});
console.log(JSON.stringify(kinds));process.exit(failed?1:0)`);
