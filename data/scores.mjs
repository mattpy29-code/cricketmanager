// Copies the public ESPN cricket feeds to the "live" branch. The game reads ESPN itself and uses these copies if it cannot. No AI, no keys.
import {mkdirSync,writeFileSync} from 'node:fs';
mkdirSync('out',{recursive:true});
const B='https://site.api.espn.com/apis/';
const U={bbl:B+'site/v2/sports/cricket/8044/scoreboard',tables:B+'v2/sports/cricket/8044/standings',all:'https://site.web.api.espn.com/apis/v2/scoreboard/header?sport=cricket&lang=en&region=au'};
for(const[k,u]of Object.entries(U)){const r=await fetch(u);if(!r.ok)throw Error(k+' '+r.status);writeFileSync(`out/${k}.json`,JSON.stringify(await r.json()))}
