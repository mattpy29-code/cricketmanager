// Quick checks of the obvious things: every screen draws, scores add up, saves load, the TV models are sound.
// Takes a few seconds. Run: node tests/basics.js   (tests/smoke.js is the long one that plays whole seasons)
const h=require('fs').readFileSync(__dirname+'/../index.html','utf8');
const ctx=new Proxy({},{get:()=>()=>({addColorStop(){}}),set:()=>true});
const els={},store={};global.document={getElementById:i=>els[i]||(els[i]={getContext:()=>ctx})};
global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]};
global.performance={now:()=>0};global.requestAnimationFrame=f=>f(9000);console.warn=()=>{};
let failed=0;global.test=(name,fn)=>{try{fn();console.log('ok    '+name)}catch(e){failed++;console.log('FAIL  '+name+'\n      '+e.message)}};
global.must=(v,msg)=>{if(!v)throw Error(msg)};
eval(h.split('<script>')[1].split('</script>')[0]+`;rainOn=false;
const clean_=(where)=>{const t=String(els.app.innerHTML);must(t.length>50,where+' is empty');for(const bad of['undefined','NaN','[object Object]'])must(!t.includes(bad),where+' shows "'+bad+'"')};
const fresh_=(c=0,p=5)=>{S=null;M=null;setComp(c);pick=p;squads='real';own=false;pmode=false;start();if(S.win)closeWin();cutOff=true};
const live_=()=>{S.xi=best(S.me);toMatch();must(M,'match did not start');if(!M.in.length)begin(M,0);M.room=null};

test('start screen draws',()=>{S=null;M=null;draw();clean_('start screen')});
for(const c of[0,1])test((c?'international':'Big Bash')+': every tab draws',()=>{fresh_(c,1);draw();const tabs=[...new Set([...els.app.innerHTML.matchAll(/tab='([^']+)'/g)].map(m=>m[1]))];must(tabs.length>2,'only found tabs '+tabs);for(const t of tabs){tab=t;draw();clean_(t)}tab='Home'});
test('teams: 8 each, full squads, no player listed twice',()=>{for(const c of[0,1]){setComp(c);must(CLUBS.length==8,'not 8 teams');base.forEach((q,i)=>{must(q.length>=11,CLUBS[i][0]+' has only '+q.length);must(q.some(p=>p.t=='W'),CLUBS[i][0]+' has no keeper')});const n=base.flat().map(p=>p.n);must(new Set(n).size==n.length,'listed twice: '+n.filter((x,i)=>n.indexOf(x)!=i))}});
test('every player has a sensible rating and an entry in INFO',()=>{const all=[...mk(BBL),...mk(INTL),...mk(WORLD)].flat();all.forEach(p=>{must(p.n&&INFO[p.n],'no INFO for '+p.n);must('BWAFS'.includes(p.t),p.n+' has role '+p.t);must(ovr(p)>=50&&ovr(p)<=95,p.n+' is rated '+ovr(p))})});
test('world players can be signed, and nobody twice',()=>{fresh_();const w=world();must(w.length>150,'only '+w.length);const n=[...w,...S.sq.flat()].map(p=>p.n);must(new Set(n).size==n.length,'listed twice');must(w.find(p=>p.n=='Rashid Khan').os,'overseas players must count as overseas');must(!w.find(p=>p.n=='Pat Cummins').os,'Australians are locals')});
test('a picked side is legal',()=>{fresh_();S.xi=best(S.me);must(legal(myXI())===''||!legal(myXI()),String(legal(myXI())))});
test('scores add up over 40 matches',()=>{fresh_();for(let i=0;i<40;i++){const m=quick(i%8,(i+3)%8);must(m.in.length==2,'no second innings');m.in.forEach(I=>{must(I.w<=10&&I.b<=120,'innings too long: '+I.w+' wkts '+I.b+' balls');must(Number.isFinite(I.s)&&I.s>=0,'bad score '+I.s);const bw=Object.values(I.bw).reduce((a,b)=>a+b,0);must(bw==I.b,'bowlers bowled '+bw+' balls of '+I.b);must(Math.max(...Object.values(I.bw))<=24,'a bowler went over four overs')});const[A,B]=m.in;must(B.s>A.s||B.w==10||B.b==120,'chase stopped early')}});
test('a match can be watched to the end in both views',()=>{fresh_();live_();for(const v of['ground','tv']){view=v;play();clean_('match '+v)}view='ground';skip(true);must(M.over,'match not over');draw();clean_('result');M=null});
test('a save loads back the same',()=>{fresh_(0,3);save();const t=store[KEY];must(t,'nothing saved');must(JSON.stringify(JSON.parse(t))==JSON.stringify(S),'save differs from the game')});

// ---- TV camera models (the shaders themselves need a real browser) ----
const kits_=buildPeople(2.3);
test('player models are sound and not too heavy',()=>{for(const k in kits_){const{v,i}=kits_[k];must(v.every(Number.isFinite),k+' has broken points');must(i.every(x=>x<v.length/11),k+' has a stray index');must(i.length/3>2000&&i.length/3<40000,k+' has '+i.length/3+' triangles');for(let q=0;q<v.length;q+=11)must(v[q+6]<16&&v[q+7]<16&&v[q+8]>=0&&v[q+8]<=1,k+' has a bad bone')}});
const poses_={stand:stand(),ready:ready(),crouch:crouch(),cheer:cheer(1),carry:carry(run(1)),...Object.fromEntries([0,1,2,3,4,5,6].map(p=>['run'+p,run(p)]))};
test('no pose breaks a player or puts a foot under the ground',()=>{const out=new Float32Array(52*4),{v}=kits_.bat;for(const n in poses_){boneRow(out,0,0,0,.7,{pose:poses_[n],bat:[.1,-.8,.6],shirt:[1,1,1],pants:[1,1,1],trim:[1,1,1],skin:[1,1,1]});must(out.every(Number.isFinite),n+' gives broken bones');
let lo=9,hi=-9;for(let q=0;q<v.length;q+=11){if(v[q+9]==10)continue;let y=0;for(const[b,w]of[[v[q+6],1-v[q+8]],[v[q+7],v[q+8]]]){const r=(b*3+1)*4;y+=w*(out[r]*v[q]+out[r+1]*v[q+1]+out[r+2]*v[q+2]+out[r+3])}lo=Math.min(lo,y);hi=Math.max(hi,y)}
must(lo>-.13,n+': lowest point '+lo.toFixed(2)+' m');must(hi>1&&hi<2.4,n+': highest point '+hi.toFixed(2)+' m')}});
test('arms and legs never stretch',()=>{for(const d of[[1,0,0],[0,0,1],[0,1,0],[.6,0,.8]]){const[e,w]=ik([0,0,0],d,d,.285,.255);must(Math.abs(Math.hypot(...e)-.285)<1e-6&&Math.abs(Math.hypot(...sub(w,e))-.255)<1e-3,'a limb pointed straight at its hint changed length')}for(let k=0;k<300;k++){const r=()=>Math.random()*3-1.5,a=[r(),r(),r()],to=[r(),r(),r()];if(Math.hypot(...sub(to,a))<.04)continue;const[e,w]=ik(a,to,[r(),r(),r()],.285,.255);must(Math.abs(Math.hypot(...sub(e,a))-.285)<1e-6&&Math.abs(Math.hypot(...sub(w,e))-.255)<1e-3,'limb changed length')}});
test('the camera sees the middle of the pitch in the middle of the picture',()=>{const p=project(view3([0,10.5,74],[0,.9,1.4],9.6),[0,.9,1.4]);must(Math.abs(p[0]-400)<1&&Math.abs(p[1]-210)<1,'at '+p)});

// ---- tv-assets.js: the sculpted people, faces and photographed surfaces ----
const T_=new Function(require('fs').readFileSync(__dirname+'/../tv-assets.js','utf8')+';return TVA')();
test('tv-assets.js is whole',()=>{for(const k of['body','hands','shirt','legs','cap','hair'])for(const l of[0,1]){const s=T_[k+l];must(s,k+l+' is missing');const{v,i}=unpack(s),n=v.length/16;must(v.every(Number.isFinite),k+l+' has broken points');must(i.length>300&&i.every(x=>x<n),k+l+' has a stray index');
for(let q=1;q<v.length;q+=16)must(v[q]>-.1&&v[q]<1.95,k+l+' has a point at '+v[q]+' m')}for(const j of['S','E','W','H'])must(T_.J[j]&&T_.J[j].every(Number.isFinite),'no joint '+j);for(const k of['faces','scan'])must(T_.img[k].startsWith('data:image/'),'no picture '+k)});
test('index.html loads tv-assets.js before the game',()=>{const a=h.indexOf('src="tv-assets.js"');must(a>0&&a<h.indexOf('<script>'),'script tag missing or too late')});
`);
console.log(failed?failed+' failed':'all passed');process.exit(failed?1:0);
