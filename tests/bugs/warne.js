// The Shane Warne card. Run: node tests/bugs/warne.js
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
for(const W of UTGONE)test('the '+W+' card: nobody new can get it, and whoever has it keeps it',()=>{localStorage.removeItem('bbm1ut');U=null;utOpen();utStart(U.first[0]);for(let i=0;i<6000;i++)must(utPick(7).n!=W,'pick');U.coins=1e9;for(let i=0;i<300;i++)utBuy('l');must(!U.cards.some(c=>c.n==W),'pack');for(let i=0;i<400;i++){utShop();must(!U.mk.some(c=>c.n==W),'shop')}for(const k of['b','f','s','x','l']){utMk_=k;utQ='';must(!utFind().some(c=>c.n==W),'market '+k);utQ=W.toLowerCase();must(!utFind().some(c=>c.n==W),'search')}utQ='';utMk_='l';must(utFind().length>20,'other legends');utMk_='b';U.mk[0]={n:W,k:'l',v:100};const n=U.cards.length;utMk(0);must(U.cards.length==n,'old shop offer');utSave();U=null;utOpen();must(!U.mk.some(c=>c&&c.n==W),'old offer still shown');const c=utGive(W,'l');U.sq=[c.i,...U.sq.slice(0,10)];utSave();U=null;utOpen();must(U.cards.some(x=>x.n==W&&x.k=='l')&&U.sq.includes(c.i),'owner lost it');utPack=null;utTab='Players';draw();ok_('cards');must(html_().includes(W.split(' ')[1]),'not shown');utDup();utTab='Play';utOn=false;localStorage.removeItem('bbm1ut');U=null});
console.log(failed?failed+' failed':'all passed');process.exitCode=failed?1:0`);
