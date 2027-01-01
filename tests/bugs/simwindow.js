// Simming the signing window. Run: node tests/bugs/simwindow.js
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
test('sim: closes it, keeps a legal squad under the cap, and says what happened',()=>{let sg=0;for(const c of[0,COMPS.findIndex(c=>c.k=='WBBL'),COMPS.findIndex(c=>c.k=='CPL')])for(let z=0;z<5;z++){fresh_(c,z);season_();S.fired=null;nextSeason();if(S.auc||!S.win)continue;tab='Signings';draw();must(html_().includes('>Sim</button>'),'no button');must(!html_().includes('Close window and confirm'),'old button');const was=new Set(S.sq[S.me].map(p=>p.n));simWin();must(!S.win,'still open');must(S.sq[S.me].length>=14&&S.sq[S.me].length<=Math.max(20,C().sz),'squad '+S.sq[S.me].length);must(!legal(S.xi.map(n=>S.sq[S.me].find(p=>p.n==n)).filter(Boolean)),'XI');must(payroll()<=capNow()*1.06,'over the cap '+payroll()/capNow());must(new Set(S.sq.flat().map(p=>p.n)).size==S.sq.flat().length,'same player twice');must(S.sq.every(q=>q.length>12),'short');ok_('home');must(!S.hist.some(t=>/accepted$/.test(t)&&t.startsWith('Season '+S.season)&&!was.has(t.split(': ')[1].split(',')[0])),'signed somebody');sg++;simMatch(1)}console.log('       '+sg+' windows');must(sg>5,'windows')});
console.log(failed?failed+' failed':'all passed');process.exitCode=failed?1:0`);
