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
for(const[k,id]of Object.entries(ID)){
  const S=y=>maybe(`${B}site/v2/sports/cricket/${id}/scoreboard?season=${y}`).then(j=>(j?.events||[]).filter(e=>e.competitions?.[0]?.competitors?.length==2));
  const open=l=>l.some(e=>e.competitions[0].status.type.state!='post');
  const[a,b,p]=k=='T'?[[],await S(2025),[]]:[await S(Y+1),await S(Y),await S(Y-1)],ev=[p,b,a].filter(open).at(0)&&[p,b,a].find(l=>open(l)&&l.some(e=>e.competitions[0].status.type.state!='pre'))||[a,b,p].find(l=>l.length&&open(l))||[a,b,p].find(l=>l.length)||[];
  if(!ev.length)continue;
  const l=ev.map(e=>{const x=e.competitions[0],s=[...x.competitors].sort((a,b)=>(b.homeAway=='home')-(a.homeAway=='home')),sum=String(x.status.summary||''),bl=o=>{const[a,b]=String(o).split('.');return +a*(FIVES.includes(k)?5:6)+ +(b||0)};
    return{id:String(e.id),d:Date.parse(e.date),a:s.map(y=>y.team.displayName.replace(/ \((Men|Women)\)$| Women$/,'')),sc:s.map(y=>y.score||''),r:s.map(y=>{const q=(y.linescores||[]).filter(l=>l.isBatting).at(-1);return y.score&&q?[+q.runs||0,+q.wickets||0,bl(q.overs||0)]:null}),st:x.status.type.state,win:win(s),sum,ds:x.description||'',po:/final|qualif|eliminat|knock|challenger|play-?off/i.test(x.description||'')}}).sort((x,y)=>x.d-y.d);
  const t=await maybe(`${B}v2/sports/cricket/${id}/standings`);
  save('s_'+k,{l,t:t&&{children:(t.children||[]).map(g=>({name:g.name,standings:{entries:(g.standings?.entries||[]).map(e=>({team:{displayName:e.team.displayName},stats:e.stats.map(s=>({name:s.name,displayValue:s.displayValue}))}))}}))}});
  if(k=='T')continue;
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
