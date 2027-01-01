// The score stays up in the run-up. Run: node tests/bugs/runup.js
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
test('the score stays up while you run in against a friend',()=>{global.requestAnimationFrame=()=>0;NT={me:0,up:1,vOk:1,q:[],his:'Bob',rk:{r:1100},dc:{send(){}}};netMd='rk';netOpen_=true;mtStart();NT.bh=1;hands=true;if(!bwCan()){M.in[M.n].t==M.ids[0]}let seen=0;for(let i=0;i<2&&!seen;i++){if(bwCan()&&roleNow()=='bowl'){nbGo();must(!html_().includes('undefined'),'undefined on the screen');must(M.snap,'no score');seen=1}else if(!i){NT.me=1}}must(seen,'never bowled')});
console.log(failed?failed+' failed':'all passed');process.exitCode=failed?1:0`);
