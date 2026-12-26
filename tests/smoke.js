// Plays whole seasons headlessly. Run: node tests/smoke.js
const h=require('fs').readFileSync(__dirname+'/../index.html','utf8');
const ctx=new Proxy({},{get:()=>()=>({addColorStop(){}}),set:()=>true});
const els={};global.document={getElementById:i=>els[i]||(els[i]={getContext:()=>ctx})};
global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
global.performance={now:()=>0};global.requestAnimationFrame=f=>f(9000);console.warn=()=>{};
eval(h.split('<script>')[1].split('</script>')[0]+`
const season=()=>{while(S.champ==null){if(!S.pc)S.xi=best(S.me);toMatch();if(!M)throw Error('match did not start');
if(!M.in.length)begin(M,0);view='tv';play();view='ground';play();skip();skip(true);if(!M.over)throw Error('match unfinished');finish()}
['Home','Calendar','Ladder'].forEach(t=>{tab=t;draw()})};
const career=(c,mode,k)=>{S=null;setComp(c);pmode=mode=='player';own=mode=='own';squads=mode=='auction'?'auction':'real';pick=k%8;start();
for(let z=0;z<3;z++){if(z)nextSeason();if(S.auc)autoAuction();if(S.win)closeWin();season()}};
let n=0;for(let k=0;k<6;k++){for(const m of['real','auction','own','player'])career(0,m,k),n++;for(const m of['real','player'])career(1,m,k),n++}
console.log('passed: '+n+' careers, 3 seasons each')`);
eval(h.split('<script>')[1].split('</script>')[0]+`
// toss: you should win about half, and be told either way
S=null;setComp(0);pick=5;squads='real';own=false;pmode=false;start();closeWin();
let won=0;for(let i=0;i<2000;i++){S.xi=best(S.me);toMatch();callToss(i%2);if(M.toss=='won')won++;else if(!els.app.innerHTML.includes('They chose to'))throw Error('lost toss not shown');M=null}
if(won<900||won>1100)throw Error('toss unfair '+won);
// a wicketkeeper named as designated fielder is enough
const wk=S.sq[S.me].filter(p=>p.t=='W'),x0=S.sq[S.me].filter(p=>p.t!='W'&&!p.os).slice(0,11);if(wk.length&&x0.length==11){S.db='';S.df='';
if(!legal(x0).includes('wicketkeeper'))throw Error('keeper rule missing');S.db=x0.find(p=>p.t=='B').n;S.df=wk[0].n;if(legal(x0).includes('wicketkeeper'))throw Error('designated keeper refused')}
// every player has usable numbers
base.flat().forEach(p=>{if(!(p.bat>0&&p.bowl>0&&p.form>=0&&p.fit==100))throw Error('bad data '+p.n)});
console.log('toss, keeper and data ok')`);
