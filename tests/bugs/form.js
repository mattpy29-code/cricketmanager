// Ratings that follow form. Run: node tests/bugs/form.js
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
test('real form moves ratings by no more than two at the start, says so, and keeps the floor for the big five nations',()=>{for(const c of[0,2,COMPS.findIndex(c=>c.f=='T'&&c.nat),COMPS.findIndex(c=>c.k=='WBBL')]){fresh_(c,1);const L=S.sq.flat().filter(p=>p.dr);console.log('      '+COMPS[c].n+': '+L.length+' of '+S.sq.flat().length+' moved. '+L.sort((a,b)=>ovr(b)-ovr(a)).slice(0,14).map(p=>p.n+' '+ovr(p)+' ('+(p.dr>0?'+':'')+p.dr+')').join(', '));must(L.every(p=>Math.abs(p.dr)<=14),'too far');must(L.length<S.sq.flat().length*.7,'everybody');must(!S.sq.flat().some(p=>n75().has(p.n)&&p.dr<0&&ovr(p)<78),'floor');tab='Squad';draw();ok_('squad');if(S.sq[1].some(p=>p.dr))must(/class="frm"/.test(html_()),'no arrow')}});
test('a poor run is limited, and quiet matches bring him back',()=>{fresh_(0,1);const p=S.sq.flat().find(p=>p.t=='B'&&!p.dr&&ovr(p)>70&&!n75().has(p.n)),v=p.bat,I=(r,f,o)=>rateMove({in:[{t:0,xi:[p],sc:{[p.n]:r},f:{[p.n]:f},how:o?{[p.n]:{k:'b'}}:{},wk:{}}]});I(60,35);must(p.dr>0&&p.bat==v+p.dr,'a big score did nothing');for(let i=0;i<60;i++)I(2,6,1);must(p.dr<0&&p.dr>=-12,'bad run '+p.dr);for(let i=0;i<120;i++)I(0,0);must(!p.dr&&p.bat==v,'did not settle '+p.dr)});
console.log(failed?failed+' failed':'all passed');process.exitCode=failed?1:0`);
