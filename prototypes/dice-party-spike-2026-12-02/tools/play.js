// PROTOTYPE - NOT FOR PRODUCTION
// Turn-by-turn play harness. Usage: node play.js <form: villager|grunt|thief> <seed> <actions.json> [--all]
// actions.json is a JSON array; the whole game is replayed from the start each call (seeded, so identical),
// and the state after the LAST action is printed (--all prints after every action).
// Actions: ["lock",slot] toggle lock · ["reroll"] · ["use",slot,"foe"|"me",index] · ["sac",partyIndex] · ["undo"] · ["end"]
// Choosing where to go: ["go",0] or ["go",1]
// Reward screen: ["swap",kind] · ["ctrl",kind] or ["ctrl",kind,["p",partyIndex]|["x",extraIndex]] · ["take",kind,(same release)] · ["skip"]
const {chromium}=require('playwright');const fs=require('fs');
const [form,seed,file]=process.argv.slice(2),all=process.argv.includes('--all');
const acts=JSON.parse(fs.readFileSync(file,'utf8'));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/New-game/prototypes/dice-party-spike-2026-12-02/index.html?manual=1'+(process.env.ATK?'&atk='+process.env.ATK:'')+'&seed='+seed);
const out=await p.evaluate(([form,acts,all])=>{chosenForm=form;reset();scene='play';const log=[];
 const fname=f=>FACE[f.m].name+(f.n||'')+(f.t?'·挑釁':'');
 const settle=()=>{let n=0;while(n++<5000&&scene==='play'&&(state.phase==='resolve'||state.phase==='end'))game.step(1,false);};
 const show=()=>{if(scene!=='play')return '=== '+(scene==='results'?'勝利':'敗北')+' === '+state.gained+' | '+JSON.stringify(state.stats);
  if(state.phase==='route'){return '=== '+(state.routes.length===1?'你太有名了，討伐隊找上門（躲不掉）':'接下來去哪裡找人？（名聲 '+state.idx+'/'+(CONFIG.routes.length-1)+'）')+' ===\n'+state.routes.map((r,i)=>'['+i+'] '+r.name+'：'+r.foes.map(k=>FORMS[k].name+'(血'+(FORMS[k].hp+(CONFIG.foe_hp_bonus_routine[state.idx]||0))+' 骰面:'+FORMS[k].faces.map(fname).join(',')+')').join(' ＋ ')).join('\n')+'\n隊伍：'+state.party.map((u,i)=>'p'+i+':'+(u.body?'骰魔·':'傀儡·')+FORMS[u.kind].name+' '+u.hp+'/'+u.max).join(' | ')+' 拿來的骰子：['+state.party[0].extra.join(',')+']';}
  if(state.phase==='reward'){return '=== 戰利品（第'+(state.idx+1)+'場打贏）=== 可選：'+[...new Set(state.fightKinds)].map(k=>k+'('+FORMS[k].name+' 血'+FORMS[k].hp+' 骰面:'+FORMS[k].faces.map(fname).join(',')+')').join(' ; ')+
   '\n魂格 '+soulUsed()+'/'+tune.soul_slots+' 隊伍：'+state.party.map((u,i)=>'p'+i+':'+(u.body?'骰魔·':'傀儡·')+FORMS[u.kind].name+' '+u.hp+'/'+u.max).join(' | ')+' 拿來的骰子：['+state.party[0].extra.map((k,j)=>'x'+j+':'+k).join(',')+']';}
  const L=['--- '+state.place+'（第'+(state.idx+1)+'/'+CONFIG.fights.length+'場）第'+state.turn+'回合 · 重擲剩'+state.rerolls+(solo()?' · 孤魂':'')+' ---'];
  state.party.forEach((u,i)=>{if(u.gone)return;const inc=incoming(i);L.push('我方 p'+i+' '+(u.body?'骰魔·':'傀儡·')+FORMS[u.kind].name+' 血'+u.hp+'/'+u.max+(u.shield?' 護'+u.shield:'')+(u.block?' [格擋]':'')+(u.poison?' 毒'+u.poison:'')+(u.hp<=0?' [倒下]':expected(i)?' ← 將受'+expected(i):''));});
  state.foes.forEach((f,k)=>{L.push('敵人 f'+k+' '+FORMS[f.kind].name+' 血'+f.hp+'/'+f.max+(f.shield?' 護'+f.shield:'')+(f.block?' [格擋]':'')+(f.poison?' 毒'+f.poison:'')+(f.hp<=0?' [倒下]':' 意圖:'+fname(f.intent)+(blade(f.intent.m)||f.intent.m==='PSN'?'→p'+f.target:f.intent.m==='AOE'?'→全隊':f.intent.m==='HEAL'||f.intent.m==='CURE'?'→治療f'+f.target:f.intent.m==='SHD'?'(已護f'+f.target+')':'')+(f.cover>=0&&state.foes[f.cover].hp>0?' [紅色驚嘆號]':'')));});
  L.push('骰子：'+state.slots.map((d,i)=>'s'+i+'['+(state.party[d.owner].body?(d.j>0?'骰魔取自'+d.kind:'骰魔'):'p'+d.owner)+'] '+fname(d)+(d.m==='LOAD'?'(這回合不能用)':d.used?'(用過)':'')+(d.locked?'(鎖)':'')).join(' | '));
  return L.join('\n');};
 log.push(show());
 for(const a of acts){const [t,x,y,z]=a;let note='';const before=state.hint;state.hint='';
  if(scene!=='play'){log.push('(遊戲已結束，忽略 '+JSON.stringify(a)+')');continue;}
  if(state.phase==='route'){if(t==='go')chooseRoute(x);else note='要先選去哪裡：["go",0] 或 ["go",1]';}
  else if(state.phase==='reward'){const rel=r=>r?[r[0],r[1]]:undefined;const bad=r=>r&&!((r[0]==='p'&&r[1]>0&&r[1]<state.party.length)||(r[0]==='x'&&r[1]>=0&&r[1]<state.party[0].extra.length));if((t==='ctrl'||t==='take')&&bad(y)){note='沒有這一格可以放掉';log.push('> '+JSON.stringify(a)+'  ✗ '+note+'\n'+show());continue;}
   if(t==='swap'){swapShell(x);nextFight();}else if(t==='ctrl'){if(soulFull()&&!y)note='魂格滿了，要指定放掉哪一格';else{control(x,rel(y));nextFight();}}
   else if(t==='take'){if(soulFull()&&!y)note='魂格滿了，要指定放掉哪一格';else{takeDie(x,rel(y));nextFight();}}else if(t==='skip')nextFight(tune.skip_heal);else note='戰利品畫面不能做這個';}
  else if(t==='lock')toggleLock(x);else if(t==='reroll')reroll();else if(t==='use')useDie(x,y,z);else if(t==='sac')sacrifice(x);else if(t==='undo')undo();else if(t==='end')commit();else note='不認得的動作';
  if(state.hint)note=state.hint; settle();
  log.push('> '+JSON.stringify(a)+(note?'  ✗ '+note:'')+'\n'+show());}
 return all?log.join('\n\n'):log[log.length-1];},[form,acts,all]);
if(process.env.SHOT){await p.evaluate(()=>{for(let i=0;i<120;i++)game.step(1,i===119);});await p.screenshot({path:process.env.SHOT});} // SHOT=<file.png>: also save what the player would see
console.log(out);if(errs.length)console.log('ERRORS',errs);await b.close();})();
