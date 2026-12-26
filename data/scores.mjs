// First run: keep the raw feeds, to see what is in them
import {mkdirSync,writeFileSync} from 'node:fs';
mkdirSync('out',{recursive:true});
const B='https://site.api.espn.com/apis/site/v2/sports/cricket/';const U={season:B+'8044/scoreboard?dates=20261212-20270126&limit=100',day:B+'8044/scoreboard?dates=20261224',sum:B+'8044/summary?event=1545509',test:B+'24198/scoreboard',tsum:B+'24198/summary?event=1525672'};
const log={};
for(const[k,u]of Object.entries(U)){try{const r=await fetch(u,{headers:{Origin:'https://mattpy29-code.github.io'}}),t=await r.text();log[k]=[r.status,t.length,r.headers.get('access-control-allow-origin')];writeFileSync(`out/${k}.json`,t.slice(0,900000))}catch(e){log[k]=String(e)}}
writeFileSync('out/log.json',JSON.stringify(log,null,1));console.log(log);
