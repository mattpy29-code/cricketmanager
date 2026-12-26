// Copies the public ESPN cricket feeds to the "live" branch. The game reads ESPN itself, every time the page opens, and
// only uses these copies if it cannot. No AI, no keys.
import {mkdirSync,writeFileSync} from 'node:fs';
mkdirSync('out',{recursive:true});
const B='https://site.api.espn.com/apis/',at=Date.now();
const get=async u=>{const r=await fetch(u);if(!r.ok)throw Error(u+' '+r.status);return r.json()};
const save=(k,j)=>writeFileSync(`out/${k}.json`,JSON.stringify({at,...j}));
const all=await get('https://site.web.api.espn.com/apis/v2/scoreboard/header?sport=cricket&lang=en&region=au');
save('all',all);
save('bbl',await get(B+'site/v2/sports/cricket/8044/scoreboard'));
save('tables',await get(B+'v2/sports/cricket/8044/standings'));
// the full scorecard of each Big Bash match and men's international that is on, so it can be joined from the copy too
for(const l of all.sports?.[0]?.leagues||[])for(const e of l.events||[]){
  if(e.status!='in'||l.id!='8044'&&!['1','2','3'].includes(String(e.class?.internationalClassId)))continue;
  try{const {header,rosters,notes}=await get(`${B}site/v2/sports/cricket/${l.id}/summary?event=${e.id}`);
    const c=header.competitions[0];c.commentaries=Object.values(c.commentaries||{}).sort((a,b)=>b.sortOrder-a.sortOrder).slice(0,1);
    save('m'+e.id,{header,rosters,notes})}catch(x){console.log('no scorecard',e.name,x.message)}}
