// Screens in a real browser: things that did nothing, lost the keyboard, or broke on odd names and choices.
// Needs Playwright with Chromium; without it the browser checks are skipped. Run: node tests/bugs/ui.js
let pw;try{pw=require('playwright')}catch(e){console.log('skipped: Playwright is not installed');process.exit(0)}
let failed=0;const must=(v,m)=>{if(!v)throw Error(m)};
(async()=>{const b=await pw.chromium.launch(),url='file://'+require('path').resolve(__dirname,'../../index.html');
const test=async(name,fn,size=[1366,768])=>{const c=await b.newContext({viewport:{width:size[0],height:size[1]}}),p=await c.newPage(),errs=[];p.setDefaultTimeout(4000);p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\.g|tv-assets/,r=>r.abort());
await p.addInitScript(()=>{let x=12345;Math.random=()=>(x=(x*1664525+1013904223)%4294967296)/4294967296});
try{await p.goto(url);await fn(p);must(!errs.length,'page error: '+errs[0]);console.log('ok    '+name)}catch(e){failed++;console.log('FAIL  '+name+'\n      '+String(e.message).split('\n')[0])}await c.close()};
// a new career in competition c, past the signing window
const go=(p,c=0,o='')=>p.evaluate(`{S=null;M=null;MK=[];setComp(${c});pick=2;pmode=amode=false;multi=false;squads='real';cutOff=true;${o};start();if(S.win&&!window.keepWin)closeWin();scrollTo(0,0)}`);
const btn=(p,t)=>p.locator('button',{hasText:t}).first();
const text=p=>p.evaluate(()=>document.body.innerText);

await test('a player with an apostrophe in his name can be picked, signed and released',async p=>{const c=await p.evaluate(()=>COMPS.findIndex(c=>c.n=='Super Smash'));
await p.evaluate(c=>{setComp(c);window.t_=base.findIndex(q=>q.some(p=>p.n.includes("'")));window.n_=base[t_].find(p=>p.n.includes("'")).n},c);await go(p,c,'pick=window.t_');
await p.evaluate(()=>{tab='Squad';draw()});const was=await p.evaluate(()=>S.xi.includes(n_)),row=p.locator('tr',{hasText:await p.evaluate(()=>n_)});await row.locator('button').first().click();must(await p.evaluate(()=>S.xi.includes(n_))!=was,'the In/Out button did nothing');
await go(p,c,'pick=window.t_;window.keepWin=1');await p.evaluate(()=>{S.cap=1e9;tab='Signings';draw()});await row.locator('button',{hasText:'Talk'}).click();must(await p.evaluate(()=>S.win.pick==n_),'Talk did nothing');
const d=await p.evaluate(()=>S.win.days);await row.locator('button',{hasText:'Offer'}).click();must(await p.evaluate(()=>S.win.days)<d,'the offer was not made');await row.locator('button',{hasText:'Release'}).click();must(await p.evaluate(()=>!S.sq[S.me].some(p=>p.n==n_)),'Release did nothing')});

await test('a batter edited into a bowler with a low bowling rating still opens',async p=>{await go(p);await p.evaluate(()=>{const q=S.sq[S.me].find(p=>p.t=='B');window.n_=q.n;tab='Squad';draw();showP(n_);cardE=true;card()});await p.selectOption('#er','F');await p.fill('#ew','5');await btn(p,'Save ratings').click();must(!/undefined/.test(await text(p)),'shows "undefined"');await p.keyboard.press('Escape');must(!await p.locator('#pl').count(),'card did not close');await p.evaluate(()=>showP(n_));must(await p.locator('#pl').count(),'card did not open again')});

await test('player career: the name goes through the word filter and has a sensible length',async p=>{const w=await p.evaluate(()=>BAD1[0]);await btn(p,'Player career').click();const i=p.locator('label',{hasText:'Name'}).locator('input');await i.fill(w+' Smith');await btn(p,'Start career').click();must(await p.evaluate(()=>!S),'a blocked name was accepted');must(/not allowed/.test(await text(p)),'no message');
await i.fill('W'.repeat(200));await btn(p,'Start career').click();must(await p.evaluate(()=>S&&you().n.length<=30),'name is too long')});

await test('the team you start with is the team that looks chosen',async p=>{await p.evaluate(()=>{newTeam();MK[0].n='Kings of Freo';mkDone()});must(await p.evaluate(()=>pick==100),'own team not chosen');await btn(p,'Player career').click();await btn(p,'Take over a real player').click();
must(await p.locator('.teams .on').count()==1,'no team is highlighted');const n=await p.evaluate(()=>preal);await btn(p,'Start career').click();must(await p.evaluate(()=>you().n)==n,'started as someone else than '+n);
await p.evaluate(()=>{S=null;pmode=false;preal='';pick=100;draw()});await btn(p,'In the league').click();must(await p.locator('.teams .on').count()==1,'no team is highlighted once your own is left out')});

await test('keyboard: the button you pressed keeps the focus when the screen redraws',async p=>{await go(p);await p.evaluate(()=>{tab='Squad';draw()});const f=()=>p.evaluate(()=>document.activeElement.textContent);const d=p.locator('button',{hasText:'▼'}).nth(2);await d.focus();await p.keyboard.press('Enter');must(await f()=='▼','focus lost after moving a batter');
await p.evaluate(()=>{toMatch();callToss(0);go(M.pick??0);M.room=null;draw()});await btn(p,'Bowl ball').focus();await p.keyboard.press('Enter');await p.waitForFunction(()=>!busy);must(await f()=='Bowl ball','focus lost after a ball: '+await f());
await p.keyboard.press('Tab');must(await f()=='Sim over','Tab goes to '+await f())});

await test('keyboard: closing the player card goes back to the player you opened',async p=>{await go(p);await p.evaluate(()=>{tab='Squad';draw()});const x=p.locator('.pn').nth(3),n=await x.textContent();await x.focus();await p.keyboard.press('Enter');must(await p.locator('#pl').count(),'no card');for(let i=0;i<30;i++){await p.keyboard.press('Tab')}must(await p.evaluate(()=>!!document.activeElement.closest('#pl')),'Tab leaves the open card');await p.keyboard.press('Escape');must(await p.evaluate(()=>document.activeElement.textContent)==n,'focus lost')});

await test('typing a price or an age and then pressing a button does not lose the press',async p=>{await go(p,0,"squads='auction'");await btn(p,'Add').click();await p.locator('input[aria-label="Top price"]').first().fill('345000');await btn(p,'One at a time').click();must(await p.evaluate(()=>S.auc.one===true),'the press was lost');must(await p.evaluate(()=>Object.values(S.auc.want)[0]==345000),'the price was lost');
await p.evaluate(()=>{S=null;newTeam()});await p.fill('#mka','30');await btn(p,'Save team').click();must(await p.evaluate(()=>mkI==-1),'Save team did nothing');must(await p.evaluate(()=>mkAge(MK[0])==30),'age not kept')});

await test('phone: a player card opens at the top',async p=>{await go(p);await p.evaluate(()=>{tab='Squad';draw();showP(S.sq[S.me][0].n)});must(await p.evaluate(()=>document.getElementById('pl').scrollTop==0),'it opens scrolled down')},[390,844]);

await test('phone: a new screen starts at the top',async p=>{await p.evaluate(()=>scrollTo(0,99999));await btn(p,'Start career').click();must(await p.evaluate(()=>scrollY==0),'the first screen opens scrolled down');await p.evaluate(()=>{closeWin();tab='Home';draw()});await btn(p,'Scenarios').click();const l=p.locator('button',{hasText:'Play scenario'}).last();await l.click();must(await p.evaluate(()=>scrollY==0),'the match opens scrolled down')},[390,844]);

await test('phone: nothing sticks out of the side of the match, auction, squad and team screens',async p=>{const wide=async w=>{const x=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);must(x<2,w+' is '+x+' px too wide')};await wide('start');for(const c of[0,2,await p.evaluate(()=>COMPS.length-2)]){await go(p,c);for(const t of['Home','Squad','Calendar','Ladder']){await p.evaluate(t=>{tab=t;draw()},t);await wide(t)}await p.evaluate(()=>{if(needSel()){openSel();selAuto();selDone()}S.xi=best(S.me);toMatch();begin(M,1);M.room=null;M.card=true;draw()});if(await p.evaluate(()=>M.in[M.n].t==S.me))await p.evaluate(()=>{const I=M.in[M.n];I.s=5;S.me=M.ids.find(i=>i!=I.t);draw()});await wide('match')}await go(p,0,"squads='auction'");await wide('auction');await p.evaluate(()=>{S=null;newTeam()});await wide('team creator')},[390,844]);

await test('the caption stays when commentary is switched during a scene',async p=>{await go(p,0,'cutOff=false');await p.evaluate(()=>{G3=null;music=()=>{};toMatch();callToss(0);go(0);M.room=null;startCut()});await p.waitForFunction(()=>/:/.test(document.getElementById('cap').textContent));await btn(p,'Commentary').click();await p.waitForTimeout(120);must(/:/.test(await p.locator('#cap').textContent()),'caption is gone')});

await test('editing ratings in a match, then reloading, does not count the runs twice',async p=>{await go(p);const sum=()=>p.evaluate(()=>S.sq.flat().reduce((a,p)=>a+p.r,0)),r0=await sum();await p.evaluate(()=>{toMatch();begin(M,0);M.room=null;skip();showP(M.in[0].bat[0].n);cardE=true;card();saveP()});await p.reload();must(await sum()==r0,'runs from the unfinished match were kept')});

await test('several teams: the calendar never says the season is over while matches are left',async p=>{await go(p,0,'multi=true;manage=[0,1,2,3]');await p.evaluate(()=>{const m=managed().map(i=>{switchTo(i);return[matchDay(S.rd),i]}).sort((a,b)=>b[0]-a[0]);switchTo(m[0][1]);S.date=m[0][0];switchTo(m.at(-1)[1]);tab='Calendar';draw()});const t=await text(p);must(!/SEASON FINISHED/i.test(t),'says the season is finished');must(await btn(p,'Play match').count(),'no way to play')});

await test('a team that replaced a club from a bigger league is still described',async p=>{await p.evaluate(()=>{newTeam();MK[0].rep=9;mkI=-1;setComp(0);draw()});must(!/replaces (Left|In the)/i.test((await text(p)).replace(/\s+/g,' ')),'says "replaces" and no name')});
await test('phone: the longest team name fits on every screen, and its badge sits in the corner of a calendar day',async p=>{await p.evaluate(()=>{newTeam();MK[0].n=MK[0].st='W'.repeat(24);MK[0].code='WWWW';mkDone();pick=100;cutOff=true});const wide=async w=>{const x=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);must(x<2,w+' is '+x+' px too wide')};await wide('start');await p.evaluate(()=>{start();closeWin()});for(const t of['Home','Squad','Calendar','Ladder']){await p.evaluate(t=>{tab=t;draw()},t);await wide(t)}
await p.evaluate(()=>{switchTo(0);tab='Calendar';calM=mine_().find(f=>f.h==8||f.a==8).d;draw()});must(await p.evaluate(()=>{const s=document.querySelector('.day.fx svg');return getComputedStyle(s).position=='absolute'}),'the badge covers the day');await p.evaluate(()=>{switchTo(8);toMatch();begin(M,0);M.room=null;draw()});await wide('match')},[390,844]);

await test('a save that cannot be read leads to the menu, not a blank page',async p=>{await go(p);await p.evaluate(()=>{const k=localStorage.getItem('bbm1last'),x=JSON.parse(localStorage.getItem(k));delete x.sq;localStorage.setItem(k,JSON.stringify(x))});await p.reload();must(/NEW CAREER/i.test(await text(p)),'blank page');await btn(p,'Continue').click();must(/could not be opened/.test(await text(p)),'Continue says nothing');await btn(p,'Start career').click();must(await p.evaluate(()=>!!S),'cannot start again')});
await b.close();console.log(failed?failed+' failed':'all passed');process.exit(failed?1:0)})();
