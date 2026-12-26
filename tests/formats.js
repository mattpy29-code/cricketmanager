// Plays every competition and format: scoring averages, two seasons as manager and as player, line-up screen. Run: node tests/formats.js
const h=require('fs').readFileSync(__dirname+'/../index.html','utf8');
const ctx=new Proxy({},{get:()=>()=>({addColorStop(){}}),set:()=>true});const els={},store={};global.document={getElementById:i=>els[i]||(els[i]={getContext:()=>ctx})};
global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]};global.performance={now:()=>0};global.requestAnimationFrame=f=>f(9000);global.scrollTo=()=>{};console.warn=()=>{};
eval(h.split('<script>')[1].split('</script>')[0]+`
const must=(v,m)=>{if(!v)throw Error(m)};cutOff=true;
for(let c=0;c<COMPS.length;c++){S=null;M=null;setComp(c);pick=1;squads='real';pmode=false;start();if(S.win)closeWin();
const t={n:0,s:0,w:0,o:0,b:0};const T=COMPS[c].f=='T';let dr=0,inn=0,days=0,res={},hi=0;const N=T?60:80,byt={};
for(let k=0;k<N;k++){const a=k%CLUBS.length,b=(k*3+1+a)%CLUBS.length;if(a==b)continue;const m=quick(a,b);S.sq.flat().forEach(p=>p.fit=100);t.n++;const I=m.in[0];t.s+=I.s;t.w+=I.w;t.b+=I.b;m.in.forEach(I=>hi=Math.max(hi,I.s));if(T){if(m.win==null)dr++;days+=m.bt/540;m.in.forEach((I,i)=>{byt[i]=byt[i]||[0,0,0];byt[i][0]++;byt[i][1]+=I.s;byt[i][2]+=I.w});const r=(m.res.match(/innings|wicket|runs|drawn|tied/)||[])[0];res[r]=(res[r]||0)+1}}
console.log(COMPS[c].n,CLUBS.length,'first inns',(t.s/t.n).toFixed(0)+'/'+(t.w/t.n).toFixed(1),(t.b/t.n).toFixed(0)+'b','high',hi,T?JSON.stringify(res)+' days '+(days/t.n).toFixed(1)+' '+JSON.stringify(Object.values(byt).map(x=>[x[0],Math.round(x[1]/x[0]),(x[2]/x[0]).toFixed(1)])):'')}
for(let c=0;c<COMPS.length;c++){for(const pm of[false,true]){S=null;M=null;setComp(c);pick=2;pmode=pm;pname='Al';squads='real';start();for(const t of['Home','Squad','Calendar','Ladder',...(S.win?['Signings']:[])]){tab=t;draw();must(!/undefined|NaN|object Object/.test(els.app.innerHTML),COMPS[c].n+' '+t+' '+(els.app.innerHTML.match(/.{60}(undefined|NaN|object Object).{40}/)||[])[0])}if(S.win)closeWin();
for(let y=0;y<2;y++){let g=0;S.sack=false;while(S.champ==null&&g++<60){pre();if(!pm){must(tab=='Line-up','no line-up');must(/Pick your side/.test(els.app.innerHTML)&&!/undefined|NaN/.test(els.app.innerHTML),'line-up '+COMPS[c].n)}S.xi=pm?pickXI():best(S.me);toMatch();must(M,'no match '+COMPS[c].n+' '+legal(myXI()));begin(M,g%2);
if(g<3){for(let i=0;i<40;i++){if(M.room)M.room=null;if(M.ask)askT(true);play()}must(!/undefined|NaN/.test(els.app.innerHTML),'play '+(els.app.innerHTML.match(/.{60}(undefined|NaN).{40}/)||[])[0]);M.card=true;draw();must(!/undefined|NaN/.test(els.app.innerHTML),'card')}
let z=0;while(M.T&&g%3==1&&!M.over&&z++<60){if(M.room)M.room=null;if(M.ask)askT(false);else simT([180,540,0][z%3]);draw()}
skip(true);must(M.over,'not over');if(M.T){must(M.res,'no result');must(M.in.length<=4)}M.room=null;draw();finish()}must(S.champ!=null,'no champion '+COMPS[c].n);const pl=S.lad.map(l=>l.p);must(new Set(pl).size==1,'uneven '+pl);nextSeason();if(S.win)closeWin()}save();const j=store[KEY];openCareer(KEY);must(S,'reload')}}
console.log('all competitions, manager and player, two seasons ok');
for(const n of['Jasprit Bumrah','Tim David','Marnus Labuschagne','Finn Allen','Steve Smith','Adam Zampa','Nathan Lyon','Rinku Singh','Joe Root','Rohit Sharma','Mitchell Santner','Tristan Stubbs','Varun Chakaravarthy']){setComp(0);S=null;const D=db(),p=mk([...BBL,...INTL,...WORLD]).flat().find(p=>p.n==n);console.log(n,ballType(p),JSON.stringify(rates3(p)))}
`);
