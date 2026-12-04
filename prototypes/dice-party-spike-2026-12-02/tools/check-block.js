// PROTOTYPE - NOT FOR PRODUCTION
// Scenario check for 格擋 (parry). Usage: node tools/check-block.js
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file:///home/user/New-game/prototypes/dice-party-spike-2026-12-02/index.html?manual=1&seed=3');
console.log(await p.evaluate(()=>{chosenForm='sword';reset();scene='play';state.party.push(unit('shield'));state.party.push(unit('fist'));state.idx=2;startFight();
const F=state.foes,P=state.party,out=[];
const setup=()=>{state.phase='plan';F.forEach(f=>{f.hp=f.max;f.shield=0;f.cover=-1;f.block=false;f.done=false});P.forEach(u=>{u.hp=u.max;u.shield=0;u.block=false});
 F[0].intent={m:'DMG',n:1};F[0].target=2;F[1].intent={m:'AOE',n:1};F[1].target=null;F[2].intent={m:'DMG',n:4};F[2].target=2;
 state.slots=[{m:'BLK',n:0,kind:'sword',owner:0,used:false,locked:false},{m:'SHD',n:3,t:true,kind:'shield',owner:1,used:false,locked:false},{m:'DMG',n:1,kind:'fist',owner:2,used:false,locked:false},{m:'DMG',n:4,kind:'sword',owner:0,used:false,locked:false},{m:'AOE',n:2,kind:'fist',owner:2,used:false,locked:false}];state.undo=[]};
const st=()=>P.map((u,i)=>FORMS[u.kind].name+' 血'+u.hp+' 將受'+incoming(i)+(u.shield?' 護'+u.shield:'')+(u.block?' 格擋':'')).join(' | ');
const fs=()=>F.map(f=>FORMS[f.kind].name+' 血'+f.hp+(f.block?' 格擋':'')).join(' | ');
const run=()=>{commit();let n=0;while(n++<5000&&(state.phase==='resolve'))game.step(1,false);};
setup();out.push('起始（前排砍1、後排砍4都砍拳師，中間橫掃1）: '+st());
out.push('想給拳師→'+(useDie(0,'me',2),state.slots[0].used?'用掉了(錯)':'被擋下(對)'));F[0].target=0;F[2].target=0;out.push('改成都砍劍士: '+st());useDie(0,'me',0);out.push('格擋自己: '+st());undo();out.push('復原: '+st());
useDie(0,'me',0);run();out.push('結算後: '+P.map(u=>FORMS[u.kind].name+' 血'+u.hp+'/'+u.max).join(' | '));
setup();F[1].block=true;out.push('敵方第2隻格擋: '+fs());useDie(4,'foe',1);out.push('橫掃2: '+fs());useDie(2,'foe',1);out.push('砍1先敲: '+fs());useDie(3,'foe',1);out.push('再砍4: '+fs());undo();undo();out.push('復原兩步: '+fs());
return out.join('\n');}),e);
await p.evaluate(()=>{const F=state.foes,P=state.party;state.phase='plan';F[0].block=true;P[2].block=true;P[2].shield=2;state.t+=1;drawFrame()});
await p.screenshot({path:'/home/user/New-game/prototypes/dice-party-spike-2026-12-02/evidence/block.png'});await b.close();})();
