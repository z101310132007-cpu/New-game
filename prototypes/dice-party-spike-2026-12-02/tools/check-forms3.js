// PROTOTYPE - NOT FOR PRODUCTION
// Scenario check for 邪教徒 (汲取), 弩手 (重弩/裝填) and "every single-target face is one kind of blow". Usage: node tools/check-forms3.js  (saves evidence/forms3.png, figures.png, help.png)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const e=[];p.on('pageerror',x=>e.push(x.message));
const G='file:///home/user/New-game/prototypes/dice-party-spike-2026-12-02/index.html',E='/home/user/New-game/prototypes/dice-party-spike-2026-12-02/evidence/';
await p.goto(G+'?manual=1&seed=3');
console.log(await p.evaluate(()=>{chosenForm='sword';reset();scene='play';state.party.push(unit('cultist'));state.party.push(unit('crossbow'));state.idx=2;startFight();
const P=state.party,out=[];let F=state.foes;F.length=0;['shield','cultist','crossbow'].forEach(k=>{const f=unit(k);f.max=f.hp+=3;f.step=0;F.push(f)});
const D=(m,n,kind,owner,j=0)=>({m,n,kind,owner,j,used:false,locked:false});
const setup=()=>{state.phase='plan';F.forEach(f=>{f.hp=f.max;f.shield=0;f.cover=-1;f.block=false;f.poison=0;f.deadT=null;f.intent={m:'SHD',n:0};f.done=true;f.reload=false});P.forEach(u=>{u.hp=u.max;u.shield=0;u.block=false;u.poison=0;u.deadT=null;u.loadNext=[]});state.undo=[]};
const st=()=>P.map((u,i)=>FORMS[u.kind].name+' 血'+u.hp+'/'+u.max+(u.poison?' 毒'+u.poison:'')+(u.shield?' 護'+u.shield:'')+(u.block?' 格擋':'')+' 頭上-'+expected(i)).join(' | ');
const fs=()=>F.map(f=>FORMS[f.kind].name+' 血'+f.hp+'/'+f.max+(f.poison?' 毒'+f.poison:'')+(f.shield?' 護'+f.shield:'')+(f.block?' 格擋':'')).join(' | ');
const dice=()=>state.slots.map(d=>FACE[d.m].name+(d.n||'')+(d.used?'(不能用)':'')).join(',');
const run=()=>{commit();let n=0;while(n++<5000&&(state.phase==='resolve'))game.step(1,false);};
setup();P[1].hp=2;state.slots=[D('DRN',3,'cultist',1),D('DRN',2,'cultist',1)];useDie(0,'foe',1);out.push('汲取3 打敵方邪教徒(我方邪教徒 2→5): '+st().split('|')[1]+' || '+fs());
F[0].shield=5;useDie(1,'foe',0);out.push('汲取2 被護盾全擋(不回血): '+st().split('|')[1]+' || '+fs());undo();undo();out.push('復原兩步: '+st().split('|')[1]);
setup();F[2].block=true;state.slots=[D('PSN',1,'trickster',0),D('PSN',1,'trickster',0),D('PSN',1,'trickster',0),D('BOLT',5,'crossbow',2,0)];useDie(0,'foe',2);out.push('毒打有格擋的弩手(毒不是攻擊，照樣中毒、格擋還在): '+fs());F[1].cover=0;useDie(1,'foe',1);out.push('毒打被盾兵護著的邪教徒(邪教徒中毒): '+fs());F[1].shield=3;useDie(2,'foe',1);out.push('毒打有護3的邪教徒(照樣中毒、護不減): '+fs());useDie(3,'foe',2);out.push('重弩5 打有格擋的弩手(遠程也是攻擊，被擋掉): '+fs());
setup();F[1].intent={m:'PSN',n:1};F[1].target=0;F[1].done=false;F[2].intent={m:'BOLT',n:5};F[2].target=0;F[2].done=false;state.slots=[D('BLK',0,'sword',0),D('SHD',2,'grunt',0,1)];out.push('敵：毒1→劍士、重弩5→劍士: '+st().split('|')[0]);useDie(1,'me',0);out.push('護2(重弩被擋2，毒照中): '+st().split('|')[0]);useDie(0,'me',0);out.push('再格擋(重弩被擋掉，只剩毒1): '+st().split('|')[0]);run();out.push('結算: 劍士 '+P[0].hp+'/'+P[0].max+' 毒'+P[0].poison);
setup();F[1].intent={m:'DRN',n:3};F[1].target=2;F[1].done=false;F[1].hp=4;state.slots=[];out.push('敵方邪教徒(血4)汲取3→弩手: '+st().split('|')[2]);run();out.push('結算: 弩手 '+P[2].hp+'/'+P[2].max+'，敵方邪教徒 '+F[1].hp+'/'+F[1].max);
setup();state.phase='plan';state.slots=[D('BOLT',5,'crossbow',2,0),D('DMG',2,'sword',0,0)];useDie(0,'foe',0);out.push('重弩5 打盾兵: '+fs()+' 下回合裝填='+JSON.stringify(P[2].loadNext));undo();out.push('復原: 下回合裝填='+JSON.stringify(P[2].loadNext));useDie(0,'foe',0);run();out.push('下一回合的骰子: '+dice()+' 重擲剩'+state.rerolls);
useDie(state.slots.findIndex(d=>d.m==='LOAD'),'foe',0);out.push('想用裝填中的骰子→'+state.hint);const before=dice();reroll();out.push('重擲: '+before+' → '+dice());run();out.push('再下一回合: '+dice());
const seq=[];F.forEach(f=>{f.hp=f.max});F[2].step=0;F[2].reload=false;for(let n=0;n<7;n++){newTurn();seq.push(FACE[F[2].intent.m].name+(F[2].intent.n||''));}out.push('敵方弩手七回合: '+seq.join(' → '));
return out.join('\n');}),e);
await p.evaluate(()=>{state.phase='plan';const F=state.foes,P=state.party;F.forEach(f=>{f.hp=f.max;f.poison=0;f.shield=0;f.done=false;f.reload=false});P.forEach(u=>{u.hp=u.max;u.poison=0;u.shield=0;u.block=false;u.pose='idle'});
 F[0].intent={m:'DMG',n:2};F[0].target=1;F[1].intent={m:'DRN',n:3};F[1].target=0;F[1].hp-=3;F[2].intent={m:'LOAD',n:0};F[2].done=true;
 state.slots=[{m:'DMG',n:3,kind:'sword',owner:0,j:0,used:false,locked:false},{m:'DRN',n:2,kind:'cultist',owner:1,j:0,used:false,locked:false},{m:'LOAD',n:0,kind:'crossbow',owner:2,j:0,used:true,locked:false}];state.fx=[];state.rollT=-9;mouse=[-1,-1];lastTap=[-1,-1];state.t+=2;drawFrame()});
await p.screenshot({path:E+'forms3.png'});
await p.evaluate(()=>{state.help=true;drawFrame()});await p.screenshot({path:E+'help.png'});
await p.goto(G+'?manual=1&scene=figures');await p.screenshot({path:E+'figures.png'});await b.close();})();
