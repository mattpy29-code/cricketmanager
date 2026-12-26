// First run: keep the raw feeds, to see what is in them
import {mkdirSync,writeFileSync} from 'node:fs';
mkdirSync('out',{recursive:true});
const U={bbl:'https://site.api.espn.com/apis/site/v2/sports/cricket/8044/scoreboard',bbl2:'https://site.api.espn.com/apis/site/v2/sports/cricket/1545470/scoreboard',all:'https://site.web.api.espn.com/apis/v2/scoreboard/header?sport=cricket&lang=en&region=au',tables:'https://site.api.espn.com/apis/v2/sports/cricket/8044/standings',ci:'https://hs-consumer-api.espncricinfo.com/v1/pages/matches/current?lang=en&latest=true',sum:'https://site.api.espn.com/apis/site/v2/sports/cricket/24198/scoreboard'};
const log={};
for(const[k,u]of Object.entries(U)){try{const r=await fetch(u,{headers:{Origin:'https://mattpy29-code.github.io'}}),t=await r.text();log[k]=[r.status,t.length,r.headers.get('access-control-allow-origin')];writeFileSync(`out/${k}.json`,t.slice(0,900000))}catch(e){log[k]=String(e)}}
writeFileSync('out/log.json',JSON.stringify(log,null,1));console.log(log);
