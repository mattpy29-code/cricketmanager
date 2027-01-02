# Cricket Immortals 27

A browser cricket management and player career game. Unofficial fan project.

## Play
Open `index.html` in a desktop browser. No install or build step. Keep `tv-assets.js` and `ui-assets.js` (menu pictures) in the same folder: without it the
game still works, but the TV camera shows simpler players and grass.
To host it: repository Settings > Pages > Deploy from a branch > `main`, root folder.

## Test
- `node tests/bugs/live.js`: joining real matches, from a saved copy of the feed (`tests/data/feed.json`).
- `node tests/bugs/real.js`: real seasons and careers started from them, from saved results (`tests/data/seasons.json`).
- `node tests/basics.js`: a second or two. Every screen, scores, saves, player models. Run it after any change.
- `node tests/smoke.js`: longer. Plays whole seasons.

## What works
- Big Bash and international T20, manager and player careers, saved in the browser
- Real squads, pre-season auction, or your own team
- Signing window and negotiations, training, fitness, injuries, job offers
- Ball-by-ball matches: powerplay, field settings, batting order, bowler choice,
  designated batter and fielder (Big Bash)
- Each competition's own rules: powerplays, the Power Surge, points, Super Overs and finals
- Tactical scenarios, difficulty levels, dressing room talks and player confidence
- Skippable pre-match scenes and a three-person commentary team (invented names)
- Ground view and a 3D TV camera (WebGL), commentary with optional voice
- **Leaving a match**: `S.mm` in a career's save holds the match under way (`mmPack`, `mmOpen`). Players are stored as [team, name].
- **Rain in short matches** (`rainSet`, `rainGo`, `rainTgt`): lost overs, moving targets and washouts. The target is the game's own sum
  on a curve close to the Duckworth-Lewis tables, not the official method. Off switch in Settings.
- **Daily challenge** (`dayOf`): picked by date from `DAYL`, a fixed list of real close chases made by `data/daily.py`. Do not run that in
  a daily refresh: a longer list changes which match falls on which day. The teams, target and result are real, the start score is not.
- **Rivalries** (`riv...`), **personalities and moods** (`PSN`, `moodDay`) and **press conferences** (`PQ`). Personalities come from the
  player's name and are made up: they say nothing about the real person, and the game says so.
- **Fantasy Big Bash** (`fScreen`, `fPts`): real players scored from real scorecards. The scores job writes `fan.json` to the `live` branch,
  the page reads it, and `python3 data/full.py` bakes a copy (`FAN`) for people whose page cannot load it. Five computer managers (`FBOT`).
- **Boxing Day at the MCG** (`bx...`), **career rival** (`rl...`, `S.pc.rl`) and the **history room** (`mu...`). The rival story and the crowds are made up.
- **Mascots and songs** (`MSA`, `MSC`, `SGT`, `SGR`, `SGS`): only old tunes out of copyright are played by the game. Newer songs are links. A
  player's own music file stays on their device.
- **Auction with friends** (`af...`): the host's browser runs it, and each friend joins with a code.
- **Umpire career** (`uc*`, whole matches `ucf*`): `M.uf` tells the match engine what the umpire decided before a ball is played.
- **Ball tracking** (`trkGeo`): one flight with gravity and a bounce, before and after the pad. Home sections are in `HSEC`.
- **Menu pictures** (`ui-assets.js`, `uiArt`): made for this game from its own 3D scenes and models. The game works without the file, with plain icons.
- **Several saves** (`VLT`, `vNew`, `vTake`): umpire, sponsor and Ultimate Team. Other careers already had their own slots.
- **Shots and contact**: `SPX`/`setSp` one-ball special shots, `ctMake` where on the bat it hit, `spFit` what each suits. **Practice with a coach** (`nc*`):
  `M.scn.nc`; `ncKeep`/`ncBack` put the innings back after every ball so a session never ends.
- **Plans for each batter** (`PLK`, `bp*`, `S.bpl`): `bpMul` changes wickets and runs when the right bowler bowls to it. The other side does the same to you, at half strength.
- **Commentary memory** (`memAdd`, `S.mem`, `S.memw`): the last four innings of players you meet in a career.
- **Grounds** (`gd*`, `M.gd`): boundary length straight and square, wind, crowd. The shaders bend the stands, rope and boards with `shp`/`wk`. Sizes are estimates.
- **Looks**: `lookOf` gives six letters: hair colour, hair, beard, complexion, extra (`LKX`), build (`BLD`). `headBits` draws the extras.
- **Weekly event** (`WKT`, `wk*`, saved in `bbm1wk`): three stages seeded by the week number, a prize card (kind `e`). Coins and cards are handed over by `wkCollect` when Ultimate Team opens.
- **Ranked** (`rk*`, `RNK`, `RKD`, saved in `bbm1rk`): points like chess. 40 made-up computer players, friends by code, and in the Claude version a shared list and table (`RKL`: `ranks`, `lobby`).
- **Bat together and ranked online** (`mt*`, `co*`, `M.scn.hd`): the host sends both elevens (`t:'mt'`). A ball hit by hand is sent as it leaves the bat (`netHit`, `nxOk`, `M.nx`), so both devices still work out the same match.
- **League with mates** (`lg*`, `AF.lg`, saved in `bbm1afl` on the host): real clubs over the auction's connections. Swaps, own matches (`lgPlay`, `t:'res'`), seasons one after another.
- **Last game** (`lgm*`, `S.lg`): what both batters and the bowler did in their last match, under the score and under the TV score bar.
- **Delete saves** (`dlList`, `menuV='del'`): one list of saved games and careers. Ultimate Team, trophies, records, rankings and the Weekly event are never in it, and `vDrop` refuses an Ultimate Team save.
- **Touch controls** (`tc*`, `#tc`, `body.tcf`, `bbm1tc`): the match fills the screen with a stick and buttons, for batting, bowling, running and fielding. `tcLive` says when; `tcMode` picks the buttons. The page comes back by itself for reviews, breaks and results.
- **Bowling by hand** (`pwr`, `BPW`, `su*`, `M.su`): a press in the run-up adds pace or rip, a delivery in the green lets it go. `suNow` scores the surprise after a run of similar balls.
- **Saved fields and traps** (`CF.sv`, `cfEye`, `cfTrap`): a batter picks a gap to aim at. Closing it after that makes a wicket more likely.
- **Kids you let go** (`ga*`, `S.got`): join a rival, train, and come into its squad. In a national competition only if `gaDual` gives them a second country. `pj*`: two kids you coach yourself.
- **Dressing room** (`fdDay`, `S.fo`, `S.rq`, `TKP`, `tkOne`): players falling out, asking for more, and how each kind takes a talk. All invented.
- **Tours** (`tr*`, `TR_`, saved in `bbm1tour`): any country in any other, two warm-ups and a series, with a crowd, strange pitches and something to do between matches.
- **Season film** (`fl*`, `FLM`, saved in `bbm1film`): up to nine of your own moments a season, played through the Highlights player with cards between.
- **Save file** (`fs*`): every `bbm` key in one packed text file, out and back in.
- **Bowling online** (`nb*`, `M.nb`, `t:'bl'`): the bowler's ball goes to the batter first, then comes back with the shot (`x.hb`). `t:'hv'` says whether a side bowls by hand.
- **Ultimate Team against a friend** (`utNet`, `t:'ut'`) and **live league matches** (`lv*`, `t:'rl'` passed on by the host).
- **The other button pictures** (`UIA.*`): 46 scenes in `data/art/cases.c`, drawn by `data/art/buttons.c` (`./a.out 560 350 34 SCENE out.bin`, then `penthouse.py`).
- **Sim** (`simWin`): one press past the signing window. Best players whose deals are up are kept, nobody new is signed.
- **Manager mode picture** (`UIA.mgr`): made by `data/art/penthouse.c` (path tracer, `gcc -O3 -march=native -ffast-math -fopenmp penthouse.c -lm`, then `./a.out 1280 720 80 1 1 f.bin`) and cleaned up by `penthouse.py 1280 720 3 out.png f.bin`. The old picture is now `UIA.lgm`.
- **Intro** (`introShow`, `intTick`, `intSnd`, `bbm1intro`): a full-screen overlay when the page opens. WebGL fire shader, 2D ball/stumps/words, music made with Web Audio after the first press. Any press skips, Escape and Skip too. Not shown for links with a `#`, under automation (`navigator.webdriver`) unless forced, or when switched off on the home screen. Reduced motion goes straight to the title. Test: `tests/bugs/intro.js`.
- **Commentator career** (`cm*`, `bbm1comm`, `M.scn.cm`): the last four overs of a generated chase; after each ball pick one of three lines against the clock. Drawn by `cmPlay`.
- **Curator career** (`cu*`, `bbm1cur`): seven days of jobs change moisture, grass, hardness, cracks and evenness; `cuX` turns them into a pitch that `cuWith` lends to the match engine for one simulated match.
- **Indoor cricket** (`in*`, ground 4 of `YGR`): runs on the backyard game with its own flight (`inFly`), rules (`inRun`, minus five a wicket) and room (`inRoom`).
- **The Pyramid** (`py*`, `S.py`, competition `XPYR`): 32 real T20 clubs in four divisions. `pyYear` swaps clubs in and out between seasons and rewrites `S.ck`.
- **Contract talks** (`ct*`, `S.win.tk`, `TKF`): a talk takes one offer, then goes through `offer()` with `TKF` set. Extras: early game (`S.prom`), captaincy, house, title bonus (`S.ttb`, paid in `ctYear`).
- **Keeping wicket** (`kp*`, kinds `kc` edge, `ks` stumping, `kt` leg side): uses the same `FC` slot and callback as fielding by hand. `kpSet` puts the score right; missed leg-side balls are byes in `I.ex`. Setting `bbm1keep`.
- **Keep at him** (`slMore`, `M.slx`), **social media** (`sm*`, `S.so`, made-up accounts) and **What if** (`wf*`, `bbm1wf`): the last career match lost keeps up to five moments packed by `mmPack`, each playable as a one-off match.
- **Trophies** (`TP`, `tpMatch`, `tpCareer`, `tpCheck`), **record book** (`RCB`, `rcMatch`, `rcCareer`) and **highlights** (`HLS`, `hlGrab`,
  `hlWith`) are kept on the device, not in a career. A highlight keeps the state of one ball and draws it again, so it is about 4 KB.
- **A word in the middle** (`slSay`, `slTheirs`): once an over. Lines belong to roles, never to a named real person.
- **Deadline day** (`dlGo`, `dlStep`, `S.win.dl`) and **complaints** (`gvDay`, `gvFix`): pay, batting position, asking to leave.
- **World rankings** (`wrDay`, `wrAll`, `S.wrk`): start from ratings, moved by every match in the career. They are this game's own sums.
- **Rankings by OVR and by stats** (`RK`, `rkList`, `rkTeams`, `rkStats`): stats come from the real scorecards in `RS` (leagues and domestic only),
  each competition measured against its own averages. Test countries use the real championship table.
- **Your stadium** (`sdDo`, `sdDay`, `sdAt`, `S.cb.sd`): `init3` builds the ground in pieces (`rw` seats, `sS` suites, `sU` top, `sR` roof, `sL` lights,
  `sT` trees) and `present` draws the ones you own at home matches.
- **Backyard cricket and nets** (`yd...`, `ntPay`): one small ball simulation, `ydStep(dt)`, drawn with the TV camera's people and grass.
- **Classic matches** (`CLS`, `clGo`): real scores, targets and teams. Ratings are estimates, and approximate batters' scores say so.
- **The Ashes 2027** (`as...`, saved as `bbm1ashes`): real dates and grounds; the county warm-up is made up.
- **Under-19 World Cup** (`u9...`, `S.u19`): once a season in a manager career. Players and results are made up.

## Data: what is real and what is estimated
- Squads: from web listings, not checked against official club lists. National squads are from February 2026.
- Ratings: estimates. `data/ratings.py` starts from a baseline guess and adjusts it using real results:
  BBL 2025-26 stats, T20I rankings (December 2026) and 2026 T20 World Cup leaders. 98 of 244 players have BBL stats.
  They are not Cricket 26's ratings; no readable official list was found.
- Ages: birth dates from Wikipedia club pages for most players, general knowledge for others. 25 are unknown and show "-".
- Starting form: from BBL 2025-26 and World Cup results where available, otherwise neutral. It then follows match results.
- Usual batting positions (T20 and long form): general knowledge for well-known players, guessed from role for the rest.
- Pre-match music is original. It is not the real national anthems.
- Salaries, salary cap, international fixture dates, new injuries: made up for the game.
- Big Bash fixtures and dates are the real 2026-27 list. `data/live.py` holds a snapshot of real results, ladder and
  injuries for the optional Live start. The page adds newer results and net run rates by itself from the score feed.
  Injuries and leading scorers are still from the snapshot. Some return dates are estimates.
- Real matches box: the page reads ESPN's free public cricket feed when it opens, every 45 seconds while a match is on,
  and on Refresh. No AI, key or account. Any live men's match with squads in the game can be taken over as either side:
  `joinLive` fetches that match's scorecard, `readDetail` reads it, `realInn` puts the real XIs, batters, bowlers and
  figures into the match. Without a scorecard it starts from the score alone and says so. Players the game has no ratings for
  get estimates and are named on screen.
- Real seasons (`REAL`, `loadSea`, `readSea`, `seaTab`, `seaBox`): `SEAID` holds ESPN's number for each league. One request with
  `?season=` returns a whole season. The table is worked out from the results, and ESPN's own points and run rate are used when they
  cover the same matches. `goReal` starts a career from a season that still has league matches to play. `takeTests` keeps
  `TCAL`, `TTAB` and `TLIVE` up to date from the World Test Championship, so they need no pasting. ESPN has no West Indies
  Breakout League. The women's Caribbean league, the South African, Pakistani, Sri Lankan and Bangladeshi leagues
  missing from `SEAID` and Minor League Cricket were not found either. The Quaid-e-Azam Trophy gets a new number every season.
  Leagues with groups or their own points show the official table (`seaOff`) and have no real-season career. International T20 and one-day leagues are made up for the game, so only their live matches are shown.
- Leading players (`stats.json` on the `live` branch) are counted by `data/scores.mjs` from each scorecard.
- The Hundred is counted in fives: ESPN's 16.4 is 84 balls.
- Use `site.web.api.espn.com`: `site.api.espn.com` refuses requests from web pages. The feed is not an official,
  documented one, so it could change. If it cannot be reached the page uses the copy that `data/scores.mjs` puts in the `live`
  branch (GitHub Action, about every 10 minutes), and shows the time of that copy.
- Test duty uses the published Australia and England squads; New Zealand and South Africa names are likely picks.
- Playing styles (such as Death-overs specialist) are general knowledge or guessed from role.
- To change ratings, edit `data/ratings.py` and run `python3 data/ratings.py`.

## Known limits
See the "Not built yet" list in `SPEC.md`.

## Working on the graphics
Everything is in `index.html`. Search for these names:
- `// ---- 3D broadcast camera`: the WebGL 2 renderer. `GLSL` and the `_FS` / `_VS` strings are the shaders
  (people, ground, stands, crowd, sky, flames, lens). `init3` builds the stadium and everything it needs.
- `tv-assets.js`: the realistic people (sculpted body, draped shirt and trousers, cap, hair), eight faces, and photographed
  grass, clay and concrete (Poly Haven, CC0). It was made by a script, so don't edit it by hand. `unpack` reads it.
- `TURF` and `GROUND_FS`: the grass, the square, the used strips, today's pitch and the creases. `BLADE_VS`: single blades near the camera.
- `AO_FS`: the soft dark where things touch.
- `buildPeople`: the older player models (body, kit, helmet, pads, gloves, bat), made in code when the TV view first opens.
  Helmets, pads, gloves and bats still come from here; the rest is only used when `tv-assets.js` is missing.
  `boneRow` bends them to fit a pose; `ik` keeps arms and legs the right length.
- `// ---- poses`: `stand`, `run`, `crouch`... The same simple points as before, so new poses are easy to add.
- `scene(t, o)` animates one ball (`t` runs 0 to 1, `o` is the result: 0, 1, 2, 4, 6 or 'W'). It lists things with
  `player`, `ball3` and `limb`, then `present` draws the lot: floodlight shadows, picture, focus, glow, colour.
- `pace`: if frames take too long the picture is drawn smaller, so slower computers stay smooth.
- `overlay`: the TV score bar and WICKET/FOUR/SIX banner.
- `paintCut`: the pre-match scenes. `paint`: the top-down ground view.
- `tv2d`: the fallback for devices without WebGL 2.

Working together: pull before you start, use a branch for bigger changes, and run
`node tests/basics.js` and `node tests/smoke.js` before you push. `tests/bugs/*.js` hold a check for every bug
fixed so far (a few seconds each): run them too, so none of them comes back. The block between `/*PLAYERS*/` and `/*END PLAYERS*/`
is generated by `data/ratings.py`, so don't edit it by hand.

## Your own teams
Create a team on the start screen: badge (shape, symbol, up to four letters), kit, stadium, board message and squad
(made-up players you can edit, no players, or the auction). Add it as an extra team or replace a club. You can manage
several teams at once. All typed names go through the word filter `bad()` in `index.html`. Both word lists are lightly
scrambled so they are not readable in the source. Add good names it blocks, or bad ones it misses, to the tests.
Leagues with an extra team use a generated fixture list, so the real fixtures and Live start need the usual eight clubs.

## Every version
Add an entry at the top of `NEWS` in `index.html` (What's new, linked from the foot of the start screen and the Options tab): the next
number, the date and what a player will notice, in plain words. The website https://cricket-manager.benpy29.workers.dev serves
`main`, so a push is live there within minutes: run the tests first.

## Refreshing the live data (optional now: results and scores come from the feed)
1. Edit `LIVE` in `data/live.py`: add finished results in fixture order (home runs, wickets, away runs, wickets, winner),
   the net run rates, leading run scorers and wicket takers, injuries, `asOf` and `date`. Set `now=None` if no match is on.
2. Only enter scores found in a source. Leave out anything that cannot be confirmed.
3. Run `python3 data/live.py`, `node tests/basics.js` and `node tests/smoke.js`, then commit `data/live.py` and `index.html`.

Injuries outside the Big Bash are in `data/injuries.json`: name (as spelled in the game), date due back, what it is, and 1 if
the date is an estimate. Remove players who are back. Run `python3 data/injuries.py` after editing. The website reads the file
itself; the copy in `index.html` is for the Claude artifact. Only list injuries found in a news report.

Player looks are in `data/looks.txt` and `data/looks_women.txt`; run `python3 data/looks.py` after editing.

## Competitions and formats
Big Bash, International T20, IPL, The Hundred, Super Smash, Bangladesh Premier League, SA20, Pakistan Super League, Major
League Cricket, West Indies Breakout League, Test Championship and one-day internationals. `COMPS` in `index.html` lists
them. Saves store the position in that list, so only add to the end.

- `data/squads.txt` holds the squads. Edit it, then run `python3 data/leagues.py` (always after `data/ratings.py`).
- Squad sources, read 26 Dec 2026: crickettimes.com (IPL 2027, SA20 2027, MLC 2026), wisden.com (The Hundred 2026),
  mykhel.com (BPL 2026, PSL 2026), nzc.nz (2026-27 domestic contracts, used for Super Smash), windiescricket.com (Breakout
  League 2025 draft, the latest full list found). Overseas flags were added by hand.
- Test squads: the latest announcements from abc.net.au, crictracker.com, ewn.co.za, thenews.pk, srilankacricket.lk and
  bssnews.net, plus regulars who were out of those squads.
- **Most league ratings are estimates.** Lesser-known players sit around 58 to 71. T20, one-day and Test ratings are
  separate. Where no figure is given for a format it is worked out from the player's role and style (`rates()`).
- **Retirements** are the game's own estimate, not news about real people. From 31 the chance rises with age and falling
  ability (`stopAge`, `quitP`): fast bowlers stop first, keepers and spinners last, nobody plays past 44. A last season is
  settled a year ahead and shown on Home. Players with no known age use a hidden guess that is never shown. Clubs run by the
  computer replace the players they lose, and new players keep the wider pool full. Your own player stops when you choose, or at 45.
- Fixture dates outside the Big Bash are made for the game. Finals follow each league's own system.
- **Rules.** `RULES` in `index.html` is the one table: powerplay, Power Surge, overseas limit, points, level matches, finals.
  The matches, the computer sides, the match screen and the "Rules" note all read it. Taken from search results read 26 Dec
  2026 (most pages could not be opened in full):
  - Big Bash 2026-27: cricket.com.au, espncricinfo.com, crictracker.com (four-over powerplay, two-over Power Surge from the
    11th over, designated players, three overseas, four-team finals). One Super Over in a league match and repeated ones in
    finals is from older conditions, not confirmed for this season.
  - International T20 and one-day matches: icc-cricket.com, espncricinfo.com, wisden.com, outlookindia.com (six-over
    powerplay; 10, 30 and 10 overs with two, four and five men out; Super Overs repeated until someone wins; who bats and bowls in them).
    Points and finals of these two leagues are made for the game.
  - IPL 2026: outlookindia.com, crictracker.com, rajasthanroyals.com, timesofsports.com. The 2027 rules were not out.
  - The Hundred: thehundred.com, skysports.com, crictracker.com, inkl.com, thequint.com (four points for a win and two for a tie,
    25-ball powerplay, Super Five in knockouts, semi-finals from 2027). The five or ten balls in a row and 20-ball limits
    are long-standing rules that no page read here repeated. Other 2027 rules were not confirmed.
  - Super Smash 2026-27: 1news.co.nz, nzc.nz, odt.co.nz (elimination final and final, no Super Over in the league). Points,
    powerplay, overseas limit and a tied final were not confirmed.
  - BPL 2025-26: thedailystar.net, thefinancialexpress.com.bd, espncricinfo.com, cricket97.com. A 2026-27 season was in doubt.
  - SA20 2025-26: espncricinfo.com, thefederal.com, supersport.com, khelnow.com, outlookindia.com (four points, bonus point at
    1.25 times the run rate, bonus points before net run rate). The 2026-27 rules were not found.
  - PSL 2026: wisden.com, propakistani.pk, dunyanews.tv, dailytimes.com.pk, espncricinfo.com. Powerplay length not confirmed.
  - Major League Cricket 2026: espncricinfo.com, wisden.com, mykhel.com, newsx.com. Powerplay length and level matches not
    confirmed. One guide implies five overseas players, others say six; the game uses six.
  - West Indies Breakout League 2025, the only edition: windiescricket.com, crictracker.com, jamaica-gleaner.com (top three go
    through). Powerplay length and level matches not confirmed.
  - Tests: icc-cricket.com, espncricinfo.com, business-standard.com, wisden.com (12, 6 and 4 points, follow-on at 200 or 150
    if the first day is lost). The shared title after a drawn or tied final is from the 2021 and 2025 finals, assumed for 2027.
  - Left out: minimum numbers of overseas or young players (BPL, PSL), SA20's 13 names at the toss, over-rate penalties.
- `node tests/formats.js` plays every competition for two seasons and prints scoring averages.
- Test squads are picked before each series. The pool is every player listed for that nation, plus locals in its own league,
  with a Test rating of 70 or more for Australia, England, India, New Zealand and South Africa, or 60 or more for the rest.
- Test cricket follows the real 2026-27 tours (`TESTS`, `PLAYED`, `TAB0`, `TAB1` and `TLIVE` in `data/live.py`), with the World
  Test Championship table ranked by points percentage and a final in June. Dates marked `~` had not been published and are
  guesses. Sources: Wikipedia (International cricket in 2026-27 and in 2027), cricinfo.com results, theopenpress.in (table),
  thesportstak.com and dainikjagranmpcg.com (live scores). Tours after the 2027 Ashes are made by `testCal()`.
- To refresh live Tests: add finished results to `PLAYED`, update `TAB1` and `TASOF`, and set `TLIVE` (empty list if none are on).

## More competitions and nations
`python3 data/leagues.py && python3 data/more.py` builds them. `data/more.txt` holds the squads and says where each list came from: ILT20 (Outlook India, Statz), CPL and European T20 Premier League (Wikipedia), Lanka Premier League (Wisden) and the ICC's lists for the 2026 men's and women's T20 World Cups. The T20 Blast, Syed Mushtaq Ali Trophy, National T20 Cup and CSA T20 Challenge use the domestic squads already in the game. Ratings for players new to the game are estimates (`data/more_ratings.txt`, `data/more_women.txt`).
`data/looks.txt` holds general descriptions (hair, beard, complexion). No faces are copied.


Real line-ups: `git fetch origin live && node data/elevens.js` copies who played and where they batted in the last five matches of every side into `RX`.

## World Cup, Super Over challenge, comparison, awards night
World Cup (`wc*`, saved in `bbm1wcup`) uses the `WC20`, `WC50` and `WINT` squads with groups drawn by the game. The Super Over challenge (`sv*`, best run in `bbm1so`) plays format `P1`, one over each, always played by hand. `cpScreen` compares two players; the head to head is a simulation from ratings and says so. `awShow` turns `S.hall[0]` into the 3D awards show. Classic matches: scores and results are from published reports; parts of the India 2016, Gujarat 2023 and Sixers and Gabba team sheets are not confirmed.

## Backyard grounds, two players, Dad
`YGR` holds the four places (yard, beach, street, schoolyard) with their boundaries, windows, bounce and words. `YD.two` is the two-player game on one device: the bowler stops the marker, then the batter hits. `YDAD` holds Dad's lines (`dad(k)`), spoken with the third commentator's voice. Scenery is in `lzG` (`sA`, `sC`, `sD`) and the ground shader reads `yd` 3, 4 and 5.

## Career story, kit designer, umpires
`STY` lists the off-field events of a player career (`stDay` after each match, `stAns` for the choice, state in `S.pc.st`). A signed deal becomes the first offer at the end of the season; `S.pc.dr` leaves you out of one match. Nights out never come up for real players or anyone under 20. Drawn kits are `art` (16 by 20 letters into `KP`), `cap` and `pad` on a team's look; `styN` puts them into the `kits` picture and adds 16 for each slot to the shirt pattern. `rvPaint` runs a review: slow motion, the ball tracking or edge detection, then the umpire. The umpires (`UMN`) are invented and each has a habit that changes how often he is wrong.

## Fielding and photo mode
`fcPick` offers a catch, a drop or a ball in the gap to the player when they bowl with Play it yourself on. The match has already worked the ball out; `fcSet` puts the score right afterwards (`fcRuns`, `fcOut`, `unW`). `fcStep` holds the rules and `fcPaint` the picture. Photo mode (`ph*`) stops the ball, draws `scene` from any camera and saves a JPEG.

## Umpire career, Legends league, Women's Ashes
Umpire career (`uc*`, saved in `bbm1ump`): `ucNext` sets up a call, `ucScene` draws what the umpire sees, and the truth is shown with `trkPaint` or a close-up. Seven levels in `UML`. Legends league (`LGT`, competitions `LEG`, `LEGO`, `LEGF`, flag `leg`): eight sides, one for each era, 14 players each, no signings, and the legends are kept out of every other career's player pool. Ratings are this game's own. Women's Ashes (`wa*`, saved in `bbm1washes`): the published 2027 dates and grounds, 4 points for the Test and 2 for the rest, with players who tire. Sources: cricket.com.au, Sky Sports, ECB.

## On a phone, form, and the open website
`touchP()` is on when you play a ball yourself on a small screen: a tall picture, swipe to bat (`swHit`), drag to aim when bowling, footwork chosen for you. Ratings follow form: `realDrift` moves a rating by up to two at the start of a career from the last two real seasons, `rateMove` swings it hard after each match from what he did (`mScore`): two good games take a 65 to about 77, stars move less up and more down, limits in `DRU` and `DRD`. `p.dr` is how far it has moved, `p.dk` what was added to each skill, and `dkEnd` takes most of it back when a new season starts. The password page on the website is off (`gateOn`), as the owner asked on 31 Dec 2026.
