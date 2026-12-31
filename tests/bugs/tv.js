// TV camera, score bar, scenes and commentary. A few seconds. Run: node tests/bugs/tv.js
const h=require('fs').readFileSync(__dirname+'/../../index.html','utf8');
let words=[];const ctx=new Proxy({},{get:(o,k)=>k=='fillText'?s=>words.push(String(s)):k=='measureText'?()=>({width:50}):()=>({addColorStop(){}}),set:()=>true});
const els={};global.document={getElementById:i=>els[i]||(els[i]={getContext:()=>ctx,addEventListener(){}})};
global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};global.performance={now:()=>0};global.requestAnimationFrame=f=>f(9e3);globalThis.scrollTo=()=>{};console.warn=()=>{};
let z=11;Math.random=()=>{z=(z+0x6D2B79F5)|0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let bad_=0;const ok=(c,n,x='')=>{if(!c)bad_++;console.log((c?'ok    ':'FAIL  ')+n+(c?'':'  '+x))},tally={},wrong=(k,x)=>{(tally[k]=tally[k]||[]).push(x)},none=(k,n)=>ok(!tally[k],n,tally[k]&&tally[k].length+' times, such as: '+tally[k][0]);
eval(h.split('<script>')[1].split('</script>')[0]+`
rainOn=false; // rain has its own tests, in rain.js

G3=null;view='tv';voice=true;
const career=(c,p=0)=>{S=null;M=null;setComp(c);pick=p;own=false;squads='real';pmode=false;start();if(S.win)closeWin()},match=first=>{S.xi=best(S.me);toMatch();if(!M)throw Error('no match');begin(M,first);M.room=null};
// ---- names and numbers
ok(sur({n:'Quinton de Kock'})=='de Kock'&&sur({n:'Rassie van der Dussen'})=='van der Dussen'&&sur({n:'Wasim Akram Jnr'})=='Akram'&&sur({n:'Travis Head'})=='Head'&&sur({n:'Mahmudullah'})=='Mahmudullah'&&sur({n:'Mujeeb Ur Rahman'})=='Rahman','surnames');
let same='';for(const c of COMPS.keys()){career(c);S.sq.forEach((q,i)=>{const n=q.map(p=>shirtNo(p));if(new Set(n).size!=n.length||n.some(x=>!(x>0&&x<99)))same=CLUBS[i][0]})}ok(!same,'no two players in a squad share a shirt number',same);
// ---- a lot of cricket, ball by ball
const paint0=paint;let shown=[];paint=(t,o)=>{shown.push([t,M.n,M.snapI&&M.snapI.bowl,M.now&&sur(M.now[2])]);paint0(t,o)};
const DIRS=[[/straight down the ground|past the bowler|dead straight|long-on/,a=>Math.cos(a)>.6],[/behind the keeper|down to third|very fine/,a=>Math.cos(a)<-.6],[/the off side|the covers|past point/,a=>Math.abs(Math.cos(a))<=.6&&Math.sin(a)>0],[/the leg side|mid-wicket|cow corner/,a=>Math.abs(Math.cos(a))<=.6&&Math.sin(a)<0]];
for(const[c,games]of[[0,6],[3,6],[10,1],[11,1]])for(let g=0;g<games;g++){career(c,g%6);match(g%2);let k=0;while(!M.over&&k++<900){if(M.ask){askT(true);continue}M.room=null;const n=M.n,I=M.in[n],p=I.bat[I.on];M.plan=Math.floor(R()*5)-1;M.bp=Math.floor(R()*4);const team=CLUBS[I.t][0],foe_=CLUBS[field(M).t][0],plan=M.plan;shown=[];words=[];play();const q=M.now[2],run=M.last[0]=='W'?q.run-1:0;
const T=M.talk.map(x=>x[1]).join(' '),at=C().n+' '+team+' '+I.s+'/'+I.w+' '+ovs(I.b)+': '+T,out=M.last[0]=='W',done=I.w>9||I.b>=F_().lim||M.over;
if(/undefined|NaN|null|\\\$\\{|  /.test(T))wrong('hole',at);
M.talk.slice(0,1).forEach(([,t])=>DIRS.forEach(([re,f])=>{if(!out&&re.test(t)&&!f(M.ang*(lhb(p)?-1:1)))wrong('dir',at+' '+M.ang)}));
if(done&&/\\d+ needed|They should do this|take something special|last ball\\.|heart can't|on this\\.|They need\\b|next pair|next ball|for either side|to lose now/.test(T))wrong('after',at);
if(new RegExp('The breakthrough! '+team).test(T)||new RegExp(foe_+' win it|do nicely for '+foe_+'|matchup '+foe_).test(T))wrong('side',at);
if(M.T&&/onight|\\bnight|lights|owerplay|at the death|eath overs|wide yorker/.test(T))wrong('test',at);
if(F_().ov==5&&/an over\\.|an over from|overs gone/.test(T))wrong('hundred',at);
if(/\\b[01] overs gone|\\b[01] balls to spare/.test(T))wrong('one',at);
if(/A hat-trick/.test(T)&&run!=2)wrong('hat',at+' run '+run);
if(/Five wickets for/.test(T)&&I.wk[q.n]!=5)wrong('five',at);
if(/Only two men out/.test(T)&&M.lastOut!=2)wrong('two',at+' '+M.lastOut);
if(/beach ball/.test(T)&&I.sc[p.n]<=I.f[p.n])wrong('ball',at);
if(M.kind==3&&/Good pace|Hurried/.test(T))wrong('pace',at);
if(shown.some(x=>x[2]!=null&&!x[2].startsWith(sur(q)+' ')))wrong('bowler',at+' bar: '+shown.find(x=>x[2]!=null)[2]+' bowling: '+q.n);
if(shown.some(x=>x[0]==1&&x[1]!=n))wrong('innings',at);
if(!M.room&&!M.over){words=[];draw();if(!words.includes(bug()))wrong('stale',at+' shows '+words.join())}}}
paint=paint0;
none('hole','no holes in the commentary');none('dir','the words send the ball the same way as the picture');none('after','nothing about the next ball or the runs needed once an innings is over');none('side','the right team is named on the last ball of an innings');
none('test','no night, powerplay or death overs talk in a Test');none('hundred','no overs in The Hundred');none('one','overs and balls are counted properly');none('hat','a hat-trick is called once');none('five','five wickets is called once');
none('two','fielders outside the circle in a powerplay');none('ball','slow scorers are not seeing it like a beach ball');none('pace','slower balls are not praised for pace');
none('bowler','the score bar names the man bowling, from the first ball of the over');none('innings','the last ball of an innings is not replayed over the next one');none('stale','the score bar is up to date when the screen is redrawn between balls');
// ---- hat-tricks do not carry over from the last match
career(0);S.sq.flat().forEach(p=>p.run=2);match(0);ok(M.x.flat().every(p=>!p.run),'a hat-trick ball does not carry over from the last match');
// ---- who is on the picture
{career(0);S.xi=best(S.me);const x=myXI(),wk=x.find(p=>p.t=='W'),alt=x.find(p=>p.t=='B'&&p!=x[0]);S.wkp=alt.n;S.db=x.filter(p=>p.t=='B'&&p!=alt)[0].n;S.df=S.sq[S.me].find(p=>!x.includes(p)&&!gone(p)).n;toMatch();begin(M,1);G3={items:[],people:[]};let l;const l0=letters;letters=v=>{l=v;throw Error('stop')};try{scene(0,0)}catch(e){if(e.message!='stop')console.log(e.stack.slice(0,300))}letters=l0;G3=null;
ok(l&&l[9].n==alt.n,'the keeper you chose keeps wicket on TV',l&&l[9].n);ok(l&&l.some(p=>p.n==S.df)&&!l.slice(0,11).some(p=>p.n==S.db)&&new Set(l).size==13,'the designated fielder is in the field, the designated batter is not')}
// ---- scenes
{career(10);match(0);const w=shots();ok(/AllStar TV/.test(w[0].say[1])&&/^Good morning/.test(w[1].say[1])&&!/evening/.test(w[0].say[1]),'a Test does not start in the evening',w[1].say[1]);
cutOff=false;const r=requestAnimationFrame;let steps=[];requestAnimationFrame=f=>steps.push(f);startCut();steps[0](100);const said=$('cap').innerHTML;setVoice();ok(els.app.innerHTML.includes(said)&&said.length>20,'the caption stays when commentary is switched during a scene',said);endCut();requestAnimationFrame=r;setVoice()}
process.exit(bad_?1:0)`);
