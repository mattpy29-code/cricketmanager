// Last game figures under the score. Run: node tests/bugs/lastgame.js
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
const go_=()=>{let g=0;nextFx();S.sq[S.me].forEach(p=>{p.inj=0;p.away=false});S.xi=best(S.me);toMatch();if(!M){S.xi=best(S.me);toMatch()}must(M,'no match');M.live=true;if(!M.in.length)begin(M,0);return M};
const play_=()=>{let k=0;while(!M.over&&k++<4000){M.room=null;if(M.ask)followOn(M,true);ball(M)}M.room=null};
for(const c of[0,COMPS.findIndex(c=>c.f=='T')])test('last game under the score, '+COMPS[c].n,()=>{fresh_(c,1);go_();draw();ok_();must(!/Last game/.test(html_()),'shown before anyone has played');play_();const m=M,I=(m.main||m.in)[0],p=I.bat[0],b=Object.keys(I.bw).find(n=>I.bw[n]);finish();if(S.win)closeWin();must(S.lg[p.n][0][0][0]==(I.sc[p.n]||0)&&S.lg[p.n][0][0][1]==(I.f[p.n]||0),'runs');const all=(m.main||m.in).reduce((a,I)=>a+(I.wk[b]||0),0);must(S.lg[b][1]==all,'wickets');must(Object.keys(S.lg).length>=22,'players');go_();for(let i=0;i<12;i++){M.room=null;ball(M)}M.room=null;draw();ok_();must(/Last game/.test(html_()),'not shown');const J=M.in[M.n];must(html_().includes(lgmOf(J.bat[J.on])),'batter');must(scoreNow().x.lg.length>1,'tv');must(!/undefined|NaN/.test(JSON.stringify(scoreNow())),'rubbish');console.log('       '+lgmNow().map(x=>x[0].n+' '+x[1]).join(', '))});
console.log(failed?failed+' failed':'all passed');process.exitCode=failed?1:0`);
