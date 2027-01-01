// Touring any country. Run: node tests/bugs/tours.js
const h=require('fs').readFileSync(__dirname+'/../../index.html','utf8');
let sd=20261226;Math.random=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const ctx=new Proxy({},{get:()=>()=>({addColorStop(){}}),set:()=>true});
const els={},store={};global.document={getElementById:i=>els[i]||(els[i]={getContext:()=>ctx})};
global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]};
global.performance={now:()=>0};global.requestAnimationFrame=f=>f(9e6);global.scrollTo=()=>{};global.innerWidth=1200;console.warn=()=>{};
let failed=0;global.test=(name,fn)=>{try{fn();console.log('ok    '+name)}catch(e){failed++;console.log('FAIL  '+name+'\n      '+e.message)}};
global.must=(v,msg)=>{if(!v)throw Error(msg)};
eval(h.split('<script>')[1].split('</script>')[0]+`
const html_=()=>els.app.innerHTML,ok_=w=>must(!/undefined|NaN/.test(html_()),w+' bad text '+(html_().match(/.{40}(undefined|NaN).{30}/)||[])[0]);cutOff=true;rainOn=false;
const fresh_=(c,p=6)=>{S=null;M=null;MK=[];liveStart=false;multi=false;setComp(c);pick=p;squads='real';pmode=amode=false;start();if(S.win)closeWin();if(S.auc)autoAuction();S.sack=false},season_=()=>{let g=0;while(S.champ==null&&!S.fired&&g++<90){if(needSel()){openSel();selAuto();selDone()}simMatch(1)}};
global.requestAnimationFrame=()=>0;
test('every pair of countries can tour, in every format, men and women',()=>{let n=0;for(const w of[0,1])for(const f of['T','OD','T20']){const T=trTeams({f,w});for(const me of T){TR_=null;trQ={me,h:T.find(x=>x!=me),f,w,len:3};trNew();must(TR_,'no tour '+me+f+w);must(TR_.sq.length>=11,me+' '+f+w+' has '+TR_.sq.length);must(TR_.xi.length==11,me+f+w+' xi '+TR_.xi.length);n++}}must(n>20,'pairs '+n);console.log('       '+n+' tours')});
test('a whole tour: choices, warm-ups, the series and the end',()=>{for(const[f,len]of[['T20',5],['OD',3],['T',3]]){TR_=null;S=null;M=null;menuV='tour';draw();ok_();trQ={me:'England',h:'India',f,w:0,len};trNew();draw();ok_();let g=0;while(!trDone()&&g++<9){const k=['nets','rest','meet','shut'][g%4],c=[TR_.cr,TR_.ac,TR_.mo].join();trDo(k);must(TR_.did,'did');trDo(k);draw();ok_();if(trBad())TR_.xi=trXI();must(!trBad(),trBad());const was=TR_.g;trGo_(0);must(!S&&!M&&TR_.g==was+1,'not back '+was);must(menuV=='tour','menu');draw();ok_();must(TR_.sq.every(n=>trSt(n).f>=30&&trSt(n).f<=100),'fitness')}must(trDone(),'never ended');const[a,b,d]=trSc();must(a+b+d==len,'series '+[a,b,d]);ok_()}});
test('the crowd and the conditions matter',()=>{TR_=null;trQ={me:'Australia',h:'India',f:'T20',w:0,len:3};trNew();TR_.cr=90;TR_.ac=10;const a=trHead({});TR_.cr=20;TR_.ac=90;must(trHead({})>a+12,'same either way')});
test('leaving a match, and deleting the tour',()=>{trGo_(1);must(M&&M.live,'no match');M.room=null;draw();ok_();const g=TR_.g;trQuit();must(!M&&TR_.g==g,'left');menuV='del';draw();ok_();must(/Australia in India/.test(html_()),'not in the list');menuV='home';draw();ok_();must(/On tour/.test(html_()),'tile')});
console.log(failed?failed+' failed':'all passed');process.exitCode=failed?1:0`);
