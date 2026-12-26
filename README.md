# Cricket Manager

A browser cricket management and player career game. Unofficial fan project.

## Play
Open `index.html` in a desktop browser. No install or build step.
To host it: repository Settings > Pages > Deploy from a branch > `main`, root folder.

## Test
`node tests/smoke.js`

## What works
- Big Bash and international T20, manager and player careers, saved in the browser
- Real squads, pre-season auction, or your own team
- Signing window and negotiations, training, fitness, injuries, job offers
- Ball-by-ball matches: powerplay, field settings, batting order, bowler choice,
  designated batter and fielder (Big Bash)
- Ground view and a 3D TV camera (WebGL), commentary with optional voice

## Data: what is real and what is estimated
- Player names and squads: taken from web listings, not checked against official club lists.
  National squads are from February 2026 T20 World Cup listings.
- Ratings, roles, salaries, salary cap, injuries and results: estimated or simulated.

## Known limits
See the "Not built yet" list in `SPEC.md`.
