# Wayfinder - Let's Play Recording Journal

A detailed, full-cutscene plan for **43 Kingdom Hearts II Final Mix episodes followed by two Kingdom Hearts 358/2 Days HD movie watches**. Exactly 45 parts, with flexible episode lengths.

The series selector now includes **Final Fantasy Resonance (45 parts)** and **Half-Life 2 (35 parts)** in place of FF9 and Spider-Man. Replacement games have their own progress keys; old game storage remains on the device and is not applied to the new routes. Export existing progress before updating if you need an archive of the retired guides.

Resonance is a provisional main-story recording plan across eight chapters. Its 45 editorial segments target 30-45 minutes; exact boundaries depend on the active objective and available saves. Sources: [official overview](https://www.square-enix.com/asia/newsportal/en/topics/FFRS/post02.html) and [chapter route](https://ffresonanceguide.com/walkthrough/). These are production budgets, not measured walkthrough times.

Half-Life 2 covers the base game from Point Insertion through Dark Energy and full credits, in exactly 35 episodes. This is **not a 100% run**: optional achievements and caches are excluded, as are Lost Coast and the episodic sequels. Budget 15-35 edited minutes per episode, with extra recording time for puzzles and retries. Mid-chapter stops are manual-save/edit boundaries. [Chapter reference](https://valvearchive.com/Games/Half-Life%202/Documents/Half-Life%202%20Prima%20Official%20eGuide.pdf).

From **KH2 episode 11 through 43**, estimates assume level 99, a complete inventory and strong weapons. No leveling or gear farming is budgeted. Full scenes, puzzles, travel and timed mechanics remain; postgame retries can exceed estimates. Level 99 does not grant story, Form or Summon unlocks. Episodes 1-10 and the Days movie timings are unchanged.

The new data files are `ff-resonance-roadmap.js` and `half-life-2-roadmap.js`. Deep links use `#ff-resonance/episode-1`, `#half-life-2/episode-35`, or KH's existing `#episode-5`. Downloads export the selected roadmap. Library backups contain the three active games. Older library backups restore KH and initialize replacement games without importing retired-game checks.

Open `index.html`, or run `npm start` and visit **http://localhost:4173**. No build step or npm dependencies. Python is needed for the optional server. Google Fonts is optional; system fonts work offline. The twilight illustration and heart crest are local SVG artwork.

## The revised route

- **1-4:** provisional descriptions of existing recordings; keep actual footage boundaries.
- **5-30:** world stories, ordinary cups, and the complete KH2FM ending and credits.
- **31:** all five Absent Silhouettes.
- **32:** Sephiroth and the Fenrir story sequence.
- **33:** the three preliminary Paradox cups.
- **34:** all 50 Hades Paradox rounds in five ten-round acts.
- **35:** full Cavern of Remembrance and the Garden shortcut.
- **36-42:** all thirteen Data rematches across seven episodes.
- **43:** Lingering Will and the end of the playable boss campaign.
- **44:** Days HD movie opening through the final Day 193 scene, *The Girl with the Sketch Book*.
- **45:** resume at Day 194~, *Axel Learns the Truth*, through Day 359 and full credits.

Watch every scene, including text bridges and the opening flash-forward. Listed scenes are checkpoints, not a skip list. Video and recording ranges are **planning estimates**, not measured cutscene durations. Boss learning and grinding can take additional sessions. Follow chapter boundaries rather than cutting scenes to fit a timer.

## Features

Each episode includes a starting location, preparation checklist, numbered route, cutscene checkpoints, boss tactics or viewing notes, commentary prompts, key pickups, an exact stop, time estimates, and production notes. Search includes these details. Filter story, optional bosses, Days, or recorded episodes.

Recording status and all 21 optional challenge victories are independent. Local storage saves progress; JSON export/import provides backups. There is no account or automatic device sync. Export before changing browsers, file paths, or server origins.

### Existing progress

Version-1 notes and statuses move with their subjects when loading this revision or importing an old backup. Combined chapters inherit only the status reached by both old parts. Old Part 45's Lingering Will notes move to Part 43, never to the movie. Expanded checklists start unchecked because their instructions changed. Original sanitized progress remains in `legacyProgress` in exports, and the old local-storage key is retained during startup migration.

## Files and checks

- `episodes.js`: original route retained for migration and stable optional boss IDs.
- `route-details.js`: revised plan, detailed instructions, and time estimates.
- `progress.js`: validation and migration.
- `guide-view.js`: episode template.
- `app.js`: navigation, persistence, and backups.
- `styles.css`, `kingdom.css`, `assets/`: responsive Kingdom Hearts-inspired presentation.

Run `npm run check` for JavaScript syntax. With the server running and Python Playwright installed, run `python smoke_test.py`. Checks cover route completeness, movie continuity, boss scheduling, migration, persistence, backups, and responsive widths. Screenshots go to ignored `.checks/`.

`npm run check` also validates the 80-record replacement-roadmap data contract. Run `python library_smoke_test.py` for game isolation, all-game backup round trips, old KH imports, dataset downloads, deep links, navigation bounds, and responsive checks for all three games.

Chapter reference: [Days HD theater order](https://www.khwiki.com/Theater_Mode/Kingdom_Hearts_358/2_Days). Additional references are linked inside the guide.
