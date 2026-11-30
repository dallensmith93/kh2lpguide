'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const context=vm.createContext({});
for(const file of ['ff-resonance-roadmap.js','half-life-2-roadmap.js'])vm.runInContext(fs.readFileSync(file,'utf8'),context);
const datasets=vm.runInContext('[FF_RESONANCE_EPISODES,HALF_LIFE_2_EPISODES]',context);
for(const [rows,count,game] of [[datasets[0],45,'ff-resonance'],[datasets[1],35,'half-life-2']]) {
  assert.equal(rows.length,count);
  rows.forEach((e,i)=>{
    assert.equal(e.episodeNumber,i+1);assert.equal(e.gameId,game);
    for(const key of ['suggestedTitle','arcOrAct','location','stoppingPoint'])assert.ok(typeof e[key]==='string'&&e[key].length>5,key);
    for(const key of ['storyBeats','keyEncountersOrActivities'])assert.ok(Array.isArray(e[key])&&e[key].length>=1&&e[key].every(s=>typeof s==='string'&&s.trim()),key);
    assert.ok(e.estimatedMinutes[0]>0&&e.estimatedMinutes[1]>=e.estimatedMinutes[0]);
  });
}

assert.match(datasets[1].at(-1).stoppingPoint,/credits/);
console.log('PASS: 45 Resonance episodes and 35 Half-Life 2 episodes; valid canonical data.');
