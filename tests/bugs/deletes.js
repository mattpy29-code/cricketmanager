// Deleting saves, and Ultimate Team stays. Run: node tests/bugs/deletes.js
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
test('games and careers can be deleted, and Ultimate Team, trophies and records stay',()=>{fresh_(0,1);save();S=null;M=null;utOpen();utStart(U.first[0]);utOn=false;const ut0=localStorage.getItem('bbm1ut');must(ut0,'no team');vNew('ut');utOn=false;must(vIdx().some(e=>e.m=='ut'),'put away');const id=vIdx().find(e=>e.m=='ut').id;vDrop(id);must(vIdx().some(e=>e.id==id),'ultimate team deleted');menuV='home';draw();ok_();must(!html_().includes("vSure='"+id),'delete button on it');utOpen();utStart(U.first[0]);utOn=false;
rkPut(rkNear()[0],1);UCS.g=3;UCS.y=2;ucSave();TPS.g.cup={d:1};tpSave();CO_B.pBob={n:'Bob',g:1};WC=null;menuV='del';draw();ok_();const n=dlList().length;must(n>=2,'list '+n);must(!dlList().some(x=>/Ultimate/.test(x[0])),'listed');const wk=JSON.stringify(WK_);dlOne(0);must(dlList().length==n-1,'one');ok_();dlAll();ok_();must(!dlList().length,'left '+JSON.stringify(dlList()));must(!slots().length&&RNK.r!=1000&&CO_B.pBob&&!UCS.g,'rest');must(vIdx().filter(e=>e.m=='ut').length==1&&localStorage.getItem('bbm1ut'),'ultimate team gone');must(JSON.stringify(WK_)==wk,'weekly');must(TPS.g.cup&&/cup/.test(localStorage.getItem('bbm1tp')),'trophies gone');must(!dlList().some(x=>x[0]=='Trophies'),'trophies listed');utOpen();must(U.cards.length>10,'cards');ok_();utOn=false;for(const v of['home','rk','um','day','cls','so','wk']){menuV=v;draw();ok_()}ucOpen();ok_()});
console.log(failed?failed+' failed':'all passed');process.exitCode=failed?1:0`);
