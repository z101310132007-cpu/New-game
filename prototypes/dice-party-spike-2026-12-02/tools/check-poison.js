// PROTOTYPE - NOT FOR PRODUCTION
// Scenario check for 毒 (poison). Usage: node tools/check-poison.js  (saves evidence/poison.png)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file:///home/user/New-game/prototypes/dice-party-spike-2026-12-02/index.html?manual=1&seed=3');
console.log(await p.evaluate(()=>{chosenForm='sword';reset();scene='play';state.party.push(unit('shield'));state.party.push(unit('trickster'));state.idx=2;startFight();
const F=state.foes,P=state.party,out=[];
const setup=()=>{state.phase='plan';F.forEach(f=>{f.hp=f.max;f.shield=0;f.cover=-1;f.block=false;f.done=false;f.poison=0;f.deadT=null});P.forEach(u=>{u.hp=u.max;u.shield=0;u.block=false;u.poison=0;u.deadT=null});
 F[0].intent={m:'DMG',n:1};F[0].target=0;F[1].intent={m:'SHD',n:2};F[1].done=true;F[2].intent={m:'PSN',n:1};F[2].target=2;
 state.slots=[{m:'PSN',n:1,kind:'trickster',owner:2,used:false,locked:false},{m:'SHD',n:3,kind:'shield',owner:1,used:false,locked:false},{m:'BLK',n:0,kind:'sword',owner:0,used:false,locked:false},{m:'PSN',n:1,kind:'trickster',owner:0,used:false,locked:false}];state.undo=[]};
const st=()=>P.map((u,i)=>FORMS[u.kind].name+' 血'+u.hp+(u.poison?' 毒'+u.poison:'')+(u.shield?' 護'+u.shield:'')+(u.block?' 格擋':'')+' 頭上-'+expected(i)).join(' | ');
const fs=()=>F.map(f=>FORMS[f.kind].name+' 血'+f.hp+'/'+f.max+(f.poison?' 毒'+f.poison:'')+(f.shield?' 護'+f.shield:'')).join(' | ');
const run=()=>{commit();let n=0;while(n++<5000&&(state.phase==='resolve'))game.step(1,false);};
setup();out.push('起始（敵方騙子要毒我方騙子 p2）: '+st());
useDie(0,'me',0);out.push('毒給自己人→'+(state.slots[0].used?'用掉了(錯)':'被擋下(對) '+state.hint));
useDie(0,'foe',0);useDie(3,'foe',0);out.push('兩顆毒都給敵人 f0: '+fs());undo();out.push('復原一步: '+fs());useDie(3,'foe',0);
useDie(1,'me',2);useDie(2,'me',2);out.push('盾兵護 p2（不是驚嘆號）＋想格擋 p2: '+st()+' / '+(state.hint||''));
useDie(2,'me',0);run();out.push('結束回合後: '+st()+' || '+fs());
out.push('第二回合（毒還在）: '+st());
setup();F.forEach(f=>{f.hp=1;f.poison=1;f.intent={m:'SHD',n:5};f.done=true});P[0].poison=99;run();out.push('毒死最後的敵人（護盾擋不住）→ phase='+state.phase+'，敵人血 '+F.map(f=>f.hp).join(',')+'，骰魔血 '+P[0].hp+'（先算敵人、打贏就不算我方，對）');
state.phase='plan';setup();F[0].intent={m:'BLK',n:0};F[0].done=true;F[2].intent={m:'DMG',n:1};F[2].target=0;F[1].intent={m:'SHD',n:2};F[1].done=true;P[2].hp=1;P[2].poison=1;P[2].shield=5;const b0=P[0].hp;run();out.push('傀儡被毒倒（護盾擋不住）: 騙子血'+P[2].hp+'，骰魔 '+b0+'→'+P[0].hp+'（反噬 '+tune.backlash+'，加上砍 1）');
nextFight();out.push('下一場開始，毒清掉: '+P.map(u=>u.poison).join(','));
return out.join('\n');}),e);
await p.evaluate(()=>{chosenForm='sword';reset();scene='play';const P=state.party;P.push(unit('shield'));P.push(unit('trickster'));state.idx=2;startFight();const F=state.foes;
 F.length=0;['shield','trickster','berserker'].forEach(k=>{const f=unit(k);f.max=f.hp+=3;f.cover=-1;F.push(f)});state.phase='plan';state.fx=[];
 F[0].poison=2;F[0].hp-=2;F[0].intent={m:'SHD',n:2};F[0].target=0;F[0].shield=2;F[0].done=true;F[1].intent={m:'PSN',n:1};F[1].target=2;F[2].intent={m:'DMG',n:3};F[2].target=0;P[2].poison=1;P[2].hp=4;
 state.slots=[{m:'PSN',n:1,kind:'trickster',owner:2,used:false,locked:false},{m:'SHD',n:2,kind:'shield',owner:1,used:false,locked:false},{m:'DMG',n:2,kind:'sword',owner:0,used:false,locked:false},{m:'BLANK',n:0,kind:'grunt',owner:0,used:false,locked:false}];
 state.rollT=-9;mouse=[foeX(1),300];state.t+=1;drawFrame()});
await p.screenshot({path:'/home/user/New-game/prototypes/dice-party-spike-2026-12-02/evidence/poison.png'});await b.close();})();
