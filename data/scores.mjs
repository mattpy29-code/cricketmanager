// Copies the public ESPN cricket feeds to the "live" branch, and counts each league's leading players from its
// scorecards. The game reads ESPN itself, every time the page opens, and uses these copies only if it cannot (the leading
// players always come from here). No AI, no keys.
import {mkdirSync,writeFileSync} from 'node:fs';
mkdirSync('out',{recursive:true});
const B='https://site.web.api.espn.com/apis/',at=Date.now(),REPO=process.env.GITHUB_REPOSITORY||'mattpy29-code/cricketmanager';
const get=async u=>{const r=await fetch(u);if(!r.ok)throw Error(u+' '+r.status);return r.json()};
const maybe=async u=>{try{return await get(u)}catch(e){console.log('skipped',e.message);return null}};
const save=(k,j)=>writeFileSync(`out/${k}.json`,JSON.stringify({at,...j}));
const all=await get(B+'v2/scoreboard/header?sport=cricket&lang=en&region=au');
save('all',all);
save('bbl',await get(B+'site/v2/sports/cricket/8044/scoreboard'));
save('tables',await get(B+'v2/sports/cricket/8044/standings'));
// the full scorecard of each Big Bash match and men's international that is on, so it can be joined from the copy too
const ours=['8044','8048','19601','8654','8653','21275','8679','21266','21284','21282','21376','8819'];
for(const l of all.sports?.[0]?.leagues||[])for(const e of l.events||[]){
  if(e.status!='in'||!ours.includes(String(l.id))&&!['1','2','3'].includes(String(e.class?.internationalClassId)))continue;
  const j=await maybe(`${B}site/v2/sports/cricket/${l.id}/summary?event=${e.id}`);if(!j)continue;
  const {header,rosters,notes}=j,c=header.competitions[0];c.commentaries=Object.values(c.commentaries||{}).sort((a,b)=>b.sortOrder-a.sortOrder).slice(0,1);
  save('m'+e.id,{header,rosters,notes})}
// every league's season
const ID={BBL:8044,SSM:8654,SA20:21275,IPL:8048,PSL:8679,HUN:19601,MLC:21266,BPL:8653,T:19430,WBBL:21284,WPL:21282,WHUN:21376,WSSM:8819,AUSF:8043,AUSO:8626,ENG1F:8052,ENG2F:8204,ENGO:8335,INDF:8050,INDO:8890,PAKF:1561011,SAF:21185,NZF:8828,NZO:8880,WIF:8893,WIO:8813},Y=new Date().getUTCFullYear(),FIVES=['HUN','WHUN'];
const old=await maybe(`https://raw.githubusercontent.com/${REPO}/live/stats.json?${at}`)||{},stats={at};let left=120; // scorecards read in one run
const win=x=>{const w=x.findIndex(y=>String(y.winner)=='true');return w};
// fuller figures for the Stats room: the last two seasons that have been played, with dismissals, best scores and best bowling
const oldF=await maybe(`https://raw.githubusercontent.com/${REPO}/live/full.json?${at}`)||{},F={at,v:1};let leftF=450;
const NM=t=>t.replace(/ \((Men|Women)\)$| Women$/,'');
async function full(k,id,seasons){
  const out=[];for(const ev of seasons){const l=ev.filter(e=>e.competitions[0].status.type.state=='post').sort((x,y)=>Date.parse(x.date)-Date.parse(y.date));if(!l.length||out.length>1)continue;
    const first=String(l[0].id),y=new Date(l[0].date).getUTCFullYear(),T=(oldF[k]||[]).find(t=>t.first==first)||{y,first,done:[],p:{}},todo=l.filter(e=>!T.done.includes(String(e.id))).slice(0,Math.max(0,leftF));leftF-=todo.length;T.n=l.length;
    for(let i=0;i<todo.length;i+=8){const js=await Promise.all(todo.slice(i,i+8).map(e=>maybe(`${B}site/v2/sports/cricket/${id}/summary?event=${e.id}`)));
      js.forEach((j,x)=>{if(!j)return;for(const r of j.rosters||[])for(const q of r.roster||[]){let seen=0;for(const L of q.linescores||[])for(const z of L.linescores||[]){const s={};for(const c of z.statistics?.categories||[])for(const v of c.stats||[])s[v.name]=v.value;
          if(!+s.batted&&!+s.balls)continue;const n=q.athlete.displayName,t=NM(r.team.displayName),P=T.p[n]=T.p[n]||[t,0,0,0,0,0,0,0,0,0,0,0,0];if(!seen){seen=1;P[0]=t;P[1]++}
          // team, matches, runs, balls faced, outs, best score (a half added if not out), fifties, hundreds, wickets, balls bowled, runs given, best bowling
          if(+s.batted){const R=+s.runs||0,o=+s.outs?1:0;P[2]+=R;P[3]+=+s.ballsFaced||0;P[4]+=o;P[5]=Math.max(P[5],R+(o?0:.5));if(R>99)P[7]++;else if(R>49)P[6]++}
          else{const w=+s.wickets||0,c=+s.conceded||0;P[8]+=w;P[9]+=+s.balls||0;P[10]+=c;if(w>P[11]||w==P[11]&&w&&c<P[12]){P[11]=w;P[12]=c}}}}
        T.done.push(String(todo[i+x].id))})}
    out.push(T)}
  if(out.length)F[k]=out}
// the last five elevens each side really picked, in batting order, so computer teams line up like the real ones
const oldX=await maybe(`https://raw.githubusercontent.com/${REPO}/live/xi.json?${at}`)||{},X={};let leftX=260;
async function elevens(k,id,ev){
  const T=X[k]=oldX[k]||{},l=ev.filter(e=>e.competitions[0].status.type.state=='post').sort((x,y)=>Date.parse(y.date)-Date.parse(x.date)),n={},todo=[];
  for(const e of l){const t=e.competitions[0].competitors.map(c=>NM(c.team.displayName));if(!t.some(x=>(n[x]||0)<5))continue;t.forEach(x=>n[x]=(n[x]||0)+1);if(!t.every(x=>(T[x]||[]).some(m=>m[0]==String(e.id))))todo.push(e)}
  const now=todo.slice(0,Math.max(0,leftX));leftX-=now.length;
  for(let i=0;i<now.length;i+=8){const js=await Promise.all(now.slice(i,i+8).map(e=>maybe(`${B}site/v2/sports/cricket/${id}/summary?event=${e.id}`)));
    js.forEach((j,z)=>{for(const r of j?.rosters||[]){const pos=q=>{for(const L of q.linescores||[])for(const y of L.linescores||[])for(const c of y.statistics?.categories||[])for(const v of c.stats||[])if(v.name=='battingPosition'&&+v.value>0)return +v.value;return 20},
      x=(r.roster||[]).filter(q=>q.starter!==false).map((q,i)=>[pos(q),i,q.athlete.displayName]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(x.length<11)continue;
      const t=NM(r.team.displayName),e=now[i+z],M=T[t]=(T[t]||[]).filter(m=>m[0]!=String(e.id));M.push([String(e.id),Date.parse(e.date),x.map(q=>q[2]),x.filter(q=>q[0]<20).length]);M.sort((a,b)=>b[1]-a[1]);M.length=Math.min(M.length,5)}})}}
// what every player did in each Big Bash match, for the game's Fantasy mode. n: every statistic name seen, so a change in the feed can be noticed
const oldN=await maybe(`https://raw.githubusercontent.com/${REPO}/live/fan.json?${at}`)||{},N={at,v:1,n:oldN.v==1&&oldN.n||[]};
async function fan(k,id,ev){
  const l=ev.filter(e=>e.competitions[0].status.type.state=='post').sort((x,y)=>Date.parse(x.date)-Date.parse(y.date));if(!l.length)return;
  const first=String(l[0].id),T=oldN.v==1&&oldN[k]?.first==first?oldN[k]:{first,m:{}},todo=l.filter(e=>!T.m[e.id]),seen=new Set(N.n);
  for(let i=0;i<todo.length;i+=8){const js=await Promise.all(todo.slice(i,i+8).map(e=>maybe(`${B}site/v2/sports/cricket/${id}/summary?event=${e.id}`)));
    js.forEach((j,x)=>{if(!j?.rosters?.length)return;const e=todo[i+x],P={},t=j.rosters.map(r=>NM(r.team.displayName));
      j.rosters.forEach((r,ti)=>{for(const q of r.roster||[]){const o={};for(const L of q.linescores||[])for(const z of L.linescores||[])for(const c of z.statistics?.categories||[])for(const v of c.stats||[]){seen.add(v.name);if(Number.isFinite(+v.value))o[v.name]=(o[v.name]||0)+ +v.value}
        // side, runs, balls faced, out, fours, sixes, wickets, balls bowled, runs given, maidens, catches, stumpings
        if(q.starter===false&&!o.batted&&!o.balls&&!o.caught)continue;const n=k=>Math.round(o[k]||0);P[q.athlete.displayName]=[ti,n('runs'),n('ballsFaced'),n('outs')?1:0,n('fours'),n('sixes'),n('wickets'),n('balls'),n('conceded'),n('maidens'),n('caught'),n('stumped')]}});
      if(Object.keys(P).length>20)T.m[e.id]={d:Date.parse(e.date),t,p:P}})}
  N.n=[...seen].sort();N[k]=T}
for(const[k,id]of Object.entries(ID)){
  const S=y=>maybe(`${B}site/v2/sports/cricket/${id}/scoreboard?season=${y}`).then(j=>(j?.events||[]).filter(e=>e.competitions?.[0]?.competitors?.length==2));
  const open=l=>l.some(e=>e.competitions[0].status.type.state!='post');
  const[a,b,p]=k=='T'?[[],await S(2025),[]]:[await S(Y+1),await S(Y),await S(Y-1)],ev=[p,b,a].filter(open).at(0)&&[p,b,a].find(l=>open(l)&&l.some(e=>e.competitions[0].status.type.state!='pre'))||[a,b,p].find(l=>l.length&&open(l))||[a,b,p].find(l=>l.length)||[];
  if(!ev.length)continue;
  const l=ev.map(e=>{const x=e.competitions[0],s=[...x.competitors].sort((a,b)=>(b.homeAway=='home')-(a.homeAway=='home')),sum=String(x.status.summary||''),bl=o=>{const[a,b]=String(o).split('.');return +a*(FIVES.includes(k)?5:6)+ +(b||0)};
    return{id:String(e.id),d:Date.parse(e.date),a:s.map(y=>y.team.displayName.replace(/ \((Men|Women)\)$| Women$/,'')),sc:s.map(y=>y.score||''),r:s.map(y=>{const q=(y.linescores||[]).filter(l=>l.isBatting).at(-1);return y.score&&q?[+q.runs||0,+q.wickets||0,bl(q.overs||0)]:null}),st:x.status.type.state,win:win(s),sum,ds:x.description||'',po:/final|qualif|eliminat|knock|challenger|play-?off/i.test(x.description||'')}}).sort((x,y)=>x.d-y.d);
  const t=await maybe(`${B}v2/sports/cricket/${id}/standings`);
  save('s_'+k,{l,t:t&&{children:(t.children||[]).map(g=>({name:g.name,standings:{entries:(g.standings?.entries||[]).map(e=>({team:{displayName:e.team.displayName},stats:e.stats.map(s=>({name:s.name,displayValue:s.displayValue}))}))}}))}});
  try{await elevens(k,id,[...a,...b,...p])}catch(e){console.log('elevens',k,e.message)}
  if(k=='BBL')try{await fan(k,id,ev)}catch(e){console.log('fantasy',e.message)}
  if(k=='T')continue;
  await full(k,id,[a,b,p]);
  // runs, balls faced, wickets, balls bowled and runs given of every player, added match by match
  const y=new Date(l[0].d).getUTCFullYear(),T=old[k]?.y==y&&old[k].first==l[0].id?old[k]:{y,first:l[0].id,done:[],p:{}};
  for(const m of l){if(m.st!='post'||T.done.includes(m.id)||left<=0)continue;left--;
    const j=await maybe(`${B}site/v2/sports/cricket/${id}/summary?event=${m.id}`);if(!j)continue;
    for(const r of j.rosters||[])for(const q of r.roster||[])for(const L of q.linescores||[])for(const z of L.linescores||[]){const s={};for(const c of z.statistics?.categories||[])for(const v of c.stats||[])s[v.name]=v.value;
      if(!+s.batted&&!+s.balls)continue;const x=T.p[q.athlete.displayName]=T.p[q.athlete.displayName]||[r.team.displayName.replace(/ \((Men|Women)\)$| Women$/,''),0,0,0,0,0];
      if(+s.batted){x[1]+=+s.runs||0;x[2]+=+s.ballsFaced||0}else{x[3]+=+s.wickets||0;x[4]+=+s.balls||0;x[5]+=+s.conceded||0}}
    T.done.push(m.id)}
  stats[k]=T}
writeFileSync('out/stats.json',JSON.stringify(stats));
writeFileSync('out/fan.json',JSON.stringify(N));
writeFileSync('out/full.json',JSON.stringify(F));
writeFileSync('out/xi.json',JSON.stringify({at,...X}));
