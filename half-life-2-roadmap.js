'use strict';
const HALF_LIFE_2_EPISODES = [
  {
    "episodeNumber": 1,
    "gameId": "half-life-2",
    "suggestedTitle": "Welcome to City 17",
    "arcOrAct": "Point Insertion",
    "location": "Train station and plaza",
    "storyBeats": [
      "Follow the station inspection, meet Barney and reach the city streets.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "Reach the apartment block entrance.",
    "estimatedMinutes": [
      15,
      30
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 2,
    "gameId": "half-life-2",
    "suggestedTitle": "Rooftop Escape",
    "arcOrAct": "Point Insertion",
    "location": "Apartments and rooftops",
    "storyBeats": [
      "Follow the apartment escape and meet Alyx after the rooftop pursuit.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "After Alyx rescues Gordon, before following her to the lab.",
    "estimatedMinutes": [
      15,
      30
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 3,
    "gameId": "half-life-2",
    "suggestedTitle": "The Teleport Goes Wrong",
    "arcOrAct": "A Red Letter Day",
    "location": "Kleiner laboratory",
    "storyBeats": [
      "Meet Kleiner, put on the HEV suit and watch the teleport experiment; escape to the railway.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "After Barney supplies the crowbar and the railway escape begins.",
    "estimatedMinutes": [
      15,
      30
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 4,
    "gameId": "half-life-2",
    "suggestedTitle": "Along the Tracks",
    "arcOrAct": "Route Kanal",
    "location": "Railway and canal entrance",
    "storyBeats": [
      "Evade the trains and Civil Protection; follow the resistance route into the canals.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "Safe cover after reaching the canal route.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 5,
    "gameId": "half-life-2",
    "suggestedTitle": "Canal Resistance",
    "arcOrAct": "Route Kanal",
    "location": "Canals and drainage tunnels",
    "storyBeats": [
      "Push through canal checkpoints and manhack encounters; solve the drainage route.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "After the water-level puzzle, on safe ground.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 6,
    "gameId": "half-life-2",
    "suggestedTitle": "The Airboat",
    "arcOrAct": "Route Kanal",
    "location": "Final canals and resistance outpost",
    "storyBeats": [
      "Continue past the shelling and headcrab danger to the resistance airboat outpost.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "After receiving the airboat, before driving onward.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 7,
    "gameId": "half-life-2",
    "suggestedTitle": "Toxic Waterways",
    "arcOrAct": "Water Hazard",
    "location": "Industrial waterways",
    "storyBeats": [
      "Drive the airboat through toxic canals; dismount for required gates and switches.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "A safe bank beyond the opening gate puzzles.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 8,
    "gameId": "half-life-2",
    "suggestedTitle": "Through the Floodgates",
    "arcOrAct": "Water Hazard",
    "location": "Canal facilities",
    "storyBeats": [
      "Open the required route and evade the pursuing helicopter through the industrial canals.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "At a safe bank after the next major gate opens.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 9,
    "gameId": "half-life-2",
    "suggestedTitle": "Armed and Ready",
    "arcOrAct": "Water Hazard",
    "location": "Resistance outpost and waterways",
    "storyBeats": [
      "Reach the resistance weapon upgrade and use the mounted gun against pursuing forces.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "Safe ground after the upgraded airboat combat section.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 10,
    "gameId": "half-life-2",
    "suggestedTitle": "Helicopter Showdown",
    "arcOrAct": "Water Hazard",
    "location": "Dam and helicopter arena",
    "storyBeats": [
      "Defeat the attack helicopter, open the dam route and continue to Black Mesa East.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "At the Black Mesa East arrival, before entering the lab.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 11,
    "gameId": "half-life-2",
    "suggestedTitle": "The Gravity Gun",
    "arcOrAct": "Black Mesa East",
    "location": "Eli laboratory and scrapyard",
    "storyBeats": [
      "Meet Eli and Mossman, learn the gravity gun with Alyx and Dog, and escape the attack.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "Inside the Ravenholm access tunnel after the attack.",
    "estimatedMinutes": [
      15,
      30
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 12,
    "gameId": "half-life-2",
    "suggestedTitle": "A Town of Traps",
    "arcOrAct": "We Dont Go to Ravenholm...",
    "location": "Ravenholm streets",
    "storyBeats": [
      "Use the gravity gun and environmental traps to cross the opening zombie streets.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "Safe room after the opening street and trap encounters.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 13,
    "gameId": "half-life-2",
    "suggestedTitle": "Father Grigori",
    "arcOrAct": "We Dont Go to Ravenholm...",
    "location": "Ravenholm rooftops",
    "storyBeats": [
      "Follow Grigori through the rooftops and keep the shotgun introduction.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "Safe rooftop before the final approach to the church route.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 14,
    "gameId": "half-life-2",
    "suggestedTitle": "Out of Ravenholm",
    "arcOrAct": "We Dont Go to Ravenholm...",
    "location": "Church, cemetery and mines",
    "storyBeats": [
      "Survive the lift defense, follow Grigori through the cemetery and escape the mines.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "At Shorepoint after the railway exit and resistance meeting.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 15,
    "gameId": "half-life-2",
    "suggestedTitle": "Coastal Highway",
    "arcOrAct": "Highway 17",
    "location": "Shorepoint and coastal road",
    "storyBeats": [
      "Take the buggy, use the crane route and help the resistance against the gunship.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "After the first coastal gunship battle, before the next road leg.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 16,
    "gameId": "half-life-2",
    "suggestedTitle": "Roadblocks",
    "arcOrAct": "Highway 17",
    "location": "Coastal settlements",
    "storyBeats": [
      "Drive onward, clear required Combine roadblocks and continue toward the bridge.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "Safe approach to the railway bridge.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 17,
    "gameId": "half-life-2",
    "suggestedTitle": "Under the Bridge",
    "arcOrAct": "Highway 17",
    "location": "Railway bridge",
    "storyBeats": [
      "Traverse the bridge underside, shut down the force field and return to the buggy.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "Back at the buggy after disabling the bridge field.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 18,
    "gameId": "half-life-2",
    "suggestedTitle": "Beyond the Bridge",
    "arcOrAct": "Highway 17",
    "location": "Bridge road and tunnels",
    "storyBeats": [
      "Cross the railway route and continue through the hazardous tunnel and coast road.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "At the transition into Sandtraps.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 19,
    "gameId": "half-life-2",
    "suggestedTitle": "Lighthouse Defense",
    "arcOrAct": "Sandtraps",
    "location": "Coastal outposts and lighthouse",
    "storyBeats": [
      "Drive to the lighthouse outpost, repel the Combine assault and bring down the gunship.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "After the lighthouse defense, before the cliffside sand route.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 20,
    "gameId": "half-life-2",
    "suggestedTitle": "Dont Touch the Sand",
    "arcOrAct": "Sandtraps",
    "location": "Antlion beaches",
    "storyBeats": [
      "Cross the sand using solid surfaces and props, defeat the Antlion Guard and learn bugbait.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "After the Vortigaunt explains how to command antlions.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 21,
    "gameId": "half-life-2",
    "suggestedTitle": "Assault on the Prison",
    "arcOrAct": "Sandtraps",
    "location": "Nova Prospekt perimeter",
    "storyBeats": [
      "Use antlions to overrun the perimeter, disable thumpers and defeat the gunships.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "Inside Nova Prospekt at the chapter transition.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 22,
    "gameId": "half-life-2",
    "suggestedTitle": "Prison Break-In",
    "arcOrAct": "Nova Prospekt",
    "location": "Old prison blocks",
    "storyBeats": [
      "Advance through the prison using antlions, flank turrets and clear the required routes.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "Safe room after the opening prison cellblocks.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 23,
    "gameId": "half-life-2",
    "suggestedTitle": "Deep in the Prison",
    "arcOrAct": "Nova Prospekt",
    "location": "Laundry and prison corridors",
    "storyBeats": [
      "Continue the prison assault and handle the Antlion Guard encounter.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "At the meeting with Alyx that begins Entanglement.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 24,
    "gameId": "half-life-2",
    "suggestedTitle": "Searching for Eli",
    "arcOrAct": "Entanglement",
    "location": "Combine prison control",
    "storyBeats": [
      "Follow Alyx through the control rooms and uncover the prison revelations.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "After the first turret defense and the next safe reunion with Alyx.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 25,
    "gameId": "half-life-2",
    "suggestedTitle": "Turret Stand",
    "arcOrAct": "Entanglement",
    "location": "Prison defense rooms",
    "storyBeats": [
      "Place turrets carefully and survive the major Combine defense waves; keep Alyxs dialogue.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "After the large turret defense, before the teleport-lab approach.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 26,
    "gameId": "half-life-2",
    "suggestedTitle": "A Week Later",
    "arcOrAct": "Entanglement",
    "location": "Teleport lab and Kleiner laboratory",
    "storyBeats": [
      "Reach the teleport chamber, defend the lab and watch the escape and return scenes.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "After the return to Kleiners lab and the explanation of elapsed time.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 27,
    "gameId": "half-life-2",
    "suggestedTitle": "The Uprising",
    "arcOrAct": "Anticitizen One",
    "location": "City 17 streets",
    "storyBeats": [
      "Follow Dog into the uprising and lead resistance squads through the opening street battles.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "Safe interior after the opening resistance street push.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 28,
    "gameId": "half-life-2",
    "suggestedTitle": "Street by Street",
    "arcOrAct": "Anticitizen One",
    "location": "City blocks and underground route",
    "storyBeats": [
      "Move squads through Combine defenses and cross the required underground passages.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "Safe room before the final generator approach with Alyx.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 29,
    "gameId": "half-life-2",
    "suggestedTitle": "Generator Escape",
    "arcOrAct": "Anticitizen One",
    "location": "Generator plaza and tunnels",
    "storyBeats": [
      "Defend Alyx while she disables the generator, then continue the escape after separation.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "At the transition to Follow Freeman! after the underground escape.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 30,
    "gameId": "half-life-2",
    "suggestedTitle": "Sniper Alley",
    "arcOrAct": "Follow Freeman!",
    "location": "City streets and hospital",
    "storyBeats": [
      "Use grenades against snipers, help Barney and move through the hospital fighting.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "Safe cover before the Overwatch Nexus assault.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 31,
    "gameId": "half-life-2",
    "suggestedTitle": "Overwatch Nexus",
    "arcOrAct": "Follow Freeman!",
    "location": "Nexus building",
    "storyBeats": [
      "Disable the suppression device and required generators while supporting the squad.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "Outside the Nexus after its systems are disabled.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 32,
    "gameId": "half-life-2",
    "suggestedTitle": "Strider War",
    "arcOrAct": "Follow Freeman!",
    "location": "Nexus courtyard and city ruins",
    "storyBeats": [
      "Use rocket ammunition and cover to defeat the courtyard and street Striders.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "At the Citadel wall after rejoining Barney and Dog.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 33,
    "gameId": "half-life-2",
    "suggestedTitle": "Into the Citadel",
    "arcOrAct": "Our Benefactors",
    "location": "Citadel transport and processing",
    "storyBeats": [
      "Enter through Dogs breach, ride the pod and discover the upgraded gravity gun.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "After the weapon confiscation and first upgraded gravity-gun encounter.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 34,
    "gameId": "half-life-2",
    "suggestedTitle": "The Citadel Ascent",
    "arcOrAct": "Our Benefactors",
    "location": "Citadel core",
    "storyBeats": [
      "Use the upgraded gravity gun to pass soldiers, energy-ball mechanisms and the lift battles.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "At the final pod ride toward Breens office, before Dark Energy.",
    "estimatedMinutes": [
      20,
      35
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  },
  {
    "episodeNumber": 35,
    "gameId": "half-life-2",
    "suggestedTitle": "Breens Last Escape",
    "arcOrAct": "Dark Energy",
    "location": "Breen office and reactor",
    "storyBeats": [
      "Keep the confrontation, follow Alyx, stop Breen at the reactor and watch the ending and full credits.",
      "Keep story dialogue and required encounters. Skip optional achievement and cache hunting.",
      "Make a manual save at the listed stop; if enemies are active, clear the encounter first."
    ],
    "keyEncountersOrActivities": [
      "Use cover, conserve ammunition and check health before advancing.",
      "Keep puzzle solutions and first successful encounters in the edit."
    ],
    "stoppingPoint": "After the ending and complete credits; the base-game story is finished.",
    "estimatedMinutes": [
      15,
      30
    ],
    "runtimeNote": "Editorial story-run budget; not a measured duration. No 100% checklist. Keep dialogue; puzzles, deaths and exploration can extend the session. Stops inside chapters are manual-save/edit boundaries."
  }
];
