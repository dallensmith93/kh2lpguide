'use strict';
function adaptRoadmap(rows) {
  return rows.map((e,i) => ({...e, id:e.episodeNumber, title:e.suggestedTitle,
    world:e.location, objectives:e.storyBeats, encounters:e.keyEncountersOrActivities.join(' '),
    stop:e.stoppingPoint, kind:'story', prep:[], cutscenes:[], commentary:[], pickups:'',
    start:i ? rows[i-1].stoppingPoint : e.gameId==='ff-resonance' ? 'Start a new Final Fantasy Resonance game; record from the opening.' : 'Start a new Half-Life 2 base game at Point Insertion; record the opening.',
    timing:{editedMin:e.estimatedMinutes[0], editedMax:e.estimatedMinutes[1],
      recordingMin:e.estimatedMinutes[0]+5,
      recordingMax:e.estimatedMinutes[1]+20}
  }));
}
const GAMES = {
  kh2fm:{name:'Kingdom Hearts II Final Mix', short:'KH2FM', subtitle:'FINAL MIX + 358/2 DAYS',
    episodes:KH_EPISODES, checklist:KH_BOSSES, initial:5},
  'ff-resonance':{name:'Final Fantasy Resonance',short:'FF RESONANCE',subtitle:'CRYSTALS / A NEW JOURNEY',
    episodes:adaptRoadmap(FF_RESONANCE_EPISODES),raw:FF_RESONANCE_EPISODES,initial:1,target:'30-45 MIN TARGET',
    description:'A 45-part main-story recording plan with full dialogue and room for each story sequence.',
    scope:'45 editorial parts across eight chapters. Main story through the ending and credits.',
    pacing:'Provisional episode boundaries and time budgets. Follow the current quest objective and save availability; keep complete scenes when a segment runs long.',
    checklist:[6,12,18,23,29,35,40,45].map((episode,i)=>({id:`chapter-${i+1}`,name:`Chapter ${i+1} story captured`,group:'Story milestones',episode})),
    sources:[['Official game overview','https://www.square-enix.com/asia/newsportal/en/topics/FFRS/post02.html'],['Chapter route reference','https://ffresonanceguide.com/walkthrough/']],
    essentials:[['Story recording','Keep main dialogue and required encounters. Optional grinding and collection sweeps are not built into the episode budgets.'],['Flexible stops','These are production segments, not guaranteed save points. Save at the next safe opportunity and note your current objective.'],['Before the finale','Keep a separate save, review both active and reserve characters, and restock recovery. Keep the complete ending and credits.']]},
  'half-life-2':{name:'Half-Life 2',short:'HALF-LIFE 2',subtitle:'CITY 17 / THE RESISTANCE',
    episodes:adaptRoadmap(HALF_LIFE_2_EPISODES),raw:HALF_LIFE_2_EPISODES,initial:1,target:'15-35 MIN ESTIMATES',
    description:'A 35-episode story journey from City 17 to the Citadel. This is not a 100% run.',
    scope:'Exactly 35 episodes covering the Half-Life 2 base-game story and full credits.',
    pacing:'Keep dialogue, puzzles and successful encounters. Optional caches, achievements, Lost Coast, Episode One and Episode Two are outside this route. Manual-save boundaries can move to the next safe spot.',
    checklist:[['canals','Reach Black Mesa East',10],['ravenholm','Escape Ravenholm',14],['prison','Reach Nova Prospekt',21],['teleport','Escape the prison',26],['citadel','Reach the Citadel',32],['ending','Ending and credits captured',35]].map(([id,name,episode])=>({id,name,group:'Story milestones',episode})),
    sources:[['Half-Life 2 chapter walkthrough','https://valvearchive.com/Games/Half-Life%202/Documents/Half-Life%202%20Prima%20Official%20eGuide.pdf']],
    essentials:[['Story scope','Finish the base game. No achievement sweep, Lambda-cache checklist, collectible hunt or 100% requirement.'],['Save at each boundary','Make a manual save after the encounter is clear. These episode boundaries are editing stops within chapters; keep a separate save before major battles.'],['Recording habits','Let character dialogue finish. Show puzzle solutions and successful combat; trim repeated deaths and idle travel if desired. Runtime estimates depend on difficulty and familiarity.']]}

};
function hashRoute() {
  const match=location.hash.match(/^#(?:(kh2fm|ff-resonance|half-life-2)\/)?episode-(\d+)$/);
  if(!match)return null;
  const gameId=match[1]||'kh2fm', id=Number(match[2]);
  return id>=1&&id<=GAMES[gameId].episodes.length?{gameId,id}:null;
}
let activeGame='kh2fm';
try {const remembered=localStorage.getItem('wayfinder-active-game');if(Object.hasOwn(GAMES,remembered))activeGame=remembered;} catch {}
if(hashRoute())activeGame=hashRoute().gameId;
let EPISODES=GAMES[activeGame].episodes;
let BOSSES=GAMES[activeGame].checklist;
const gameStorageKey=id=>id==='kh2fm'?'wayfinder-kh2fm-v2':`wayfinder-${id}-v2`;
