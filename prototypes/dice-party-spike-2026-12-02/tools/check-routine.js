// PROTOTYPE - NOT FOR PRODUCTION
// Prints a few turns of foe routines and saves evidence/routine.png. Usage: node tools/check-routine.js
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file:///home/user/New-game/prototypes/dice-party-spike-2026-12-02/index.html?manual=1&seed=3');
console.log(await p.evaluate(()=>{chosenForm='sword';reset();scene='play';state.party.push(unit('shield'));state.idx=2;startFight();
const out=[];const line=()=>state.foes.map(f=>f.kind+':'+f.intent.m+f.intent.n+(f.intent.t?'T':'')+'→'+f.next.m+f.next.n+' 護'+f.shield+(f.cover>=0?' 被護':'')).join(' | ');
out.push(line());for(let n=0;n<6;n++){newTurn();out.push(line());}return out.join('\n');}),e);
await p.evaluate(()=>{state.t+=1;drawFrame()});await p.screenshot({path:'/home/user/New-game/prototypes/dice-party-spike-2026-12-02/evidence/routine.png'});await b.close();})();
