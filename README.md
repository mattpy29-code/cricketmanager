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
- Squads: from web listings, not checked against official club lists. National squads are from February 2026.
- Ratings: estimates. `data/ratings.py` starts from a baseline guess and adjusts it using real results:
  BBL 2025-26 stats, T20I rankings (December 2026) and 2026 T20 World Cup leaders. 98 of 244 players have BBL stats.
  They are not Cricket 26's ratings; no readable official list was found.
- Ages: birth dates from Wikipedia club pages for most players, general knowledge for others. 25 are unknown and show "-".
- Starting form: from BBL 2025-26 and World Cup results where available, otherwise neutral. It then follows match results.
- Salaries, salary cap, fixture dates, injuries: made up for the game.
- To change ratings, edit `data/ratings.py` and run `python3 data/ratings.py`.

## Known limits
See the "Not built yet" list in `SPEC.md`.
