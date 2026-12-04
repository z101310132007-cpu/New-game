// PROTOTYPE - NOT FOR PRODUCTION
// Random comparison of the number shown over each party member's head (expected) against what the turn really costs. Usage: node tools/check-forecast.js  (bad should be 0)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file:///home/user/New-game/prototypes/dice-party-spike-2026-12-02/index.html?manual=1&seed=5');
console.log(await p.evaluate(()=>{let S=12345;const R=()=>{S=(S*1103515245+12345)%2147483648;return S/2147483648};const ri=n=>Math.floor(R()*n);const pick=a=>a[ri(a.length)];
const out={total:0,bad:0,cat:{}},ex=[];
for(let t=0;t<1500;t++){chosenForm=pick(['villager','grunt','thief','sword']);reset();scene='play';
 const np=ri(3);for(let q=0;q<np;q++)state.party.push(unit(pick(['shield','grunt','sword','trickster'])));refreshBody();state.party[0].hp=state.party[0].max;
 state.idx=2;state.nextKinds=[pick(['assassin','cultist','crossbow','sword']),pick(['assassin','cultist','knight','grunt']),pick(['assassin','shield','fist'])];startFight();
 const P=state.party,F=state.foes;state.phase='plan';
 P.forEach(u=>{u.hp=R()<0.5?u.max:1+ri(u.max);u.shield=pick([0,0,1,2,3]);u.block=R()<0.25;u.poison=pick([0,0,0,1,2]);});
 const foePsn=R()<0.2;
 F.forEach((f,k)=>{f.poison=foePsn?pick([0,1]):0;f.hp=f.max;const m=pick(['DMG','STB','STB','DRN','BOLT','AOE','PSN','SHD','LOAD','BLK']);f.intent={m,n:1+ri(4)};f.done=['SHD','LOAD','BLK'].includes(m);f.target=(blade(m)||m==='PSN')?ri(P.length):null;if(m==='BLK')f.block=true;});
 // maybe our taunt
 state.slots=[];let tauntInfo='';
 if(P.length>1&&R()<0.4){const o=1+ri(P.length-1),k=ri(P.length);state.slots=[{m:'SHD',n:1+ri(3),t:true,kind:'shield',owner:o,j:0,used:false,locked:false}];useDie(0,'me',k);tauntInfo='taunt p'+o+'->p'+k;}
 const desc=JSON.stringify({P:P.map(u=>[u.kind,u.hp,u.max,u.shield,u.block?'B':'',u.poison]),F:F.map(f=>[f.kind,f.intent.m+f.intent.n,f.done?'done':'',f.target,f.poison]),tauntInfo});
 const fc=P.map((u,i)=>expected(i)),hp0=P.map(u=>u.hp),max0=P[0].max;
 commit();let n=0;while(n++<5000&&state.phase==='resolve')game.step(1,false);
 const bl=state.stats.backlash>0, puppetDied=P.some((u,i)=>i>0&&hp0[i]>0&&u.hp<=0), win=state.phase==='end'&&!alive(F).length;
 if(P[0].hp<=0){out.bodyDead=(out.bodyDead||0)+1;continue;}P.forEach((u,i)=>{out.total++;const lost=hp0[i]-u.hp,exp=Math.min(fc[i],hp0[i]);if(lost!==exp){let c=i===0&&bl&&lost-exp===state.stats.backlash*tune.backlash?'backlash':(win&&foePsn?'foes-died-to-poison':'other');if(i===0&&puppetDied&&!bl)c='puppetdied';if(c==='other'&&i===0&&puppetDied)c='puppetdied+';out.cat[c]=(out.cat[c]||0)+1;out.bad++;if(c!=='backlash'&&ex.length<12)ex.push(c+' p'+i+' fc'+fc[i]+' lost'+lost+' max0 '+max0+'->'+P[0].max+' '+desc);}});
}
return JSON.stringify(out)+'\n'+ex.join('\n');}),e);await b.close();})();
