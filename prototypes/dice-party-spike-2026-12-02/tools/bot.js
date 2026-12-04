// PROTOTYPE - NOT FOR PRODUCTION
// Bot: plays 48 seeded games headless and prints win/loss per game. Usage: node tools/bot.js  (QUICK=1 = screenshots only; ATK=0|1|2 = old rule sets)
const {chromium}=require('playwright');
const G='file:///home/user/New-game/prototypes/dice-party-spike-2026-12-02/index.html';
const out='/home/user/New-game/prototypes/dice-party-spike-2026-12-02/evidence';require('fs').mkdirSync(out,{recursive:true});
const bot=`(function(){const s=state;
 const threat=f=>f.hp<=0||f.done?0:f.intent.m==='DMG'||f.intent.m==='DRN'||f.intent.m==='BOLT'?f.intent.n:f.intent.m==='STB'?f.intent.n*2:f.intent.m==='AOE'?f.intent.n*alive(s.party).length:f.intent.m==='HEAL'?1:f.intent.m==='PSN'?f.intent.n*3:0;
 let g=0;while(s.rerolls>0&&s.slots.some(d=>d.m==='BLANK')&&g++<5){s.slots.forEach(d=>{if(d.m!=='BLANK')d.locked=true;});reroll();}
 if(window.SAC){const b=s.party[0];const shd=s.slots.filter(d=>d.m==='SHD').reduce((t,d)=>t+d.n,0);s.party.forEach((u,j)=>{if(j>0&&u.hp>0&&u.breaking)sacrifice(j);});if(incoming(0)-b.shield-shd>=b.hp){const ps=s.party.map((u,j)=>j).filter(j=>j>0&&s.party[j].hp>0).sort((a,c)=>s.party[c].hp-s.party[a].hp);if(ps.length)sacrifice(ps[0]);}}
 const order=s.slots.map((d,i)=>i).filter(i=>s.slots[i].m!=='BLANK'&&!s.slots[i].used).sort((a,b)=>{const r=m=>m==='AOE'||m==='PSN'?0:m==='DMG'||m==='DRN'||m==='BOLT'?1:m==='STB'?2:3;return r(s.slots[a].m)-r(s.slots[b].m);});
 for(const i of order){if(s.phase!=='plan')break;const d=s.slots[i];
  if(d.m==='STB'){const fs=s.foes.map((f,k)=>k).filter(k=>s.foes[k].hp>0);const v=k=>Math.max(0,d.n-s.foes[k].shield)*(weak(s.foes[k])?2:1);const kill=fs.filter(k=>s.foes[k].hp<=v(k)).sort((a,b)=>threat(s.foes[b])-threat(s.foes[a]));useDie(i,'foe',kill.length?kill[0]:fs.sort((a,b)=>v(b)-v(a)||threat(s.foes[b])-threat(s.foes[a]))[0]);}
  else if(d.m==='DMG'||d.m==='DRN'||d.m==='BOLT'){const fs=s.foes.map((f,k)=>k).filter(k=>s.foes[k].hp>0);const kill=fs.filter(k=>s.foes[k].hp+s.foes[k].shield<=d.n).sort((a,b)=>threat(s.foes[b])-threat(s.foes[a]));
   const k=kill.length&&threat(s.foes[kill[0]])>0?kill[0]:fs.sort((a,b)=>threat(s.foes[b])-threat(s.foes[a])||s.foes[a].hp-s.foes[b].hp)[0];const tk=s.foes.findIndex(f=>f.hp>0&&f.taunt);useDie(i,'foe',tk>=0?tk:k);}
  else if(d.m==='AOE'){useDie(i,'foe',s.foes.findIndex(f=>f.hp>0));}
  else if(d.m==='PSN'){const fs=s.foes.map((f,k)=>k).filter(k=>s.foes[k].hp>0);useDie(i,'foe',fs.sort((a,b)=>(s.foes[b].hp-s.foes[b].poison)-(s.foes[a].hp-s.foes[a].poison))[0]);}
  else if(d.m==='BLK'){useDie(i,'me',d.owner);}
  else if(d.m==='SHD'){const ms=s.party.map((u,j)=>j).filter(j=>s.party[j].hp>0);const t=ms.sort((a,b)=>(Math.max(0,incoming(b)-s.party[b].shield)+(b===0?0.5:0))-(Math.max(0,incoming(a)-s.party[a].shield)+(a===0?0.5:0)))[0];useDie(i,'me',t);}
  else if(d.m==='HEAL'||d.m==='CURE'){const ms=s.party.map((u,j)=>j).filter(j=>s.party[j].hp>0&&(s.party[j].hp<s.party[j].max||(d.m==='CURE'&&s.party[j].poison)));if(ms.length)useDie(i,'me',ms.sort((a,b)=>s.party[a].hp/s.party[a].max-s.party[b].hp/s.party[b].max)[0]);}}
 if(s.phase==='plan')commit();})()`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
for(const [form,take] of (process.env.QUICK?[]:[['villager','solo'],['grunt','solo'],['villager','party'],['grunt','party'],['villager','mixed'],['grunt','mixed']])){const res=[];
 for(const seed of [1,2,3,4,5,6,7,8]){await p.goto(G+'?manual=1'+(process.env.ATK?'&atk='+process.env.ATK:'')+'&seed='+seed);
  res.push(await p.evaluate(([bot,form,take])=>{chosenForm=form;window.STRAT=take;window.SAC=false;reset();scene='play';let n=0;
   while(!['over','results'].includes(scene)&&n<200000){
    if(state.phase==='route') chooseRoute(Math.floor(rng()*state.routes.length));
    if(state.phase==='plan') eval(bot);
    if(state.phase==='reward'){const kinds=[...new Set(state.fightKinds)].sort((a,b)=>FORMS[b].hp-FORMS[a].hp),k=kinds[0];
      if(!soulFull()){ if(STRAT==='solo'||(STRAT==='mixed'&&state.party.length>=2)) takeDie(k); else control(k); nextFight(); }
      else if(FORMS[k].hp>FORMS[state.party[0].kind].hp){swapShell(k);nextFight();} else nextFight(tune.skip_heal);}
    game.step(1,false);n++;}
   return (scene==='results'?'W':'L'+(state.idx+1))+'/'+state.party[0].hp+'t'+state.stats.turns+'p'+state.party.length+'x'+state.party[0].extra.length+(state.stats.sacrifices?' 犧'+state.stats.sacrifices:'')+(state.stats.backlash?' 噬'+state.stats.backlash:'')+(state.stats.fled?' 逃'+state.stats.fled:'')+(state.stats.psn?' 毒'+state.stats.psn:'');},[bot,form,take]));}
 console.log(form+' '+take,res.join(' '));}
await p.goto(G+'?manual=1&seed=5');await p.evaluate(()=>{game.step(30);});await p.screenshot({path:out+'/title.png'});
await p.evaluate(()=>{chosenForm='villager';reset();chooseRoute(0);scene='play';game.step(60);});await p.screenshot({path:out+'/solo-start.png'});

await p.evaluate(()=>{control('grunt');nextFight();control('berserker');state.idx=2;startFight();game.step(60);});await p.screenshot({path:out+'/party.png'});
await p.evaluate(()=>{state.foes[0].hp=0;state.foes[1].hp=0;newTurn();game.step(60);});await p.screenshot({path:out+'/last-foe.png'});
await p.evaluate(()=>{state.help=true;game.step(2);});await p.screenshot({path:out+'/help.png'});
console.log('errors',errs);await b.close();})();