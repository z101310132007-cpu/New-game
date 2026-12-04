// PROTOTYPE - NOT FOR PRODUCTION
// 狂戰士: each rage_every hit points down, its 砍 and 橫掃 hit 1 harder — as a foe (intent grows the moment we hurt it) and as ours (die grows, undo restores).
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + __dirname + '/../index.html?manual=1&seed=5');
  const out = await p.evaluate(() => { chosenForm = 'villager'; reset(); scene = 'play'; state.nextKinds = ['berserker', 'villager']; startFight(); const L = [];
    const f = state.foes[0]; f.intent = { m: 'DMG', n: 4, b: 4 }; f.target = 0; f.shield = 0; enrage(); L.push('敵方狂戰士滿血 砍' + f.intent.n);
    state.slots[0] = { m: 'DMG', n: 3, b: 3, kind: 'villager', owner: 0, j: 0, used: false, locked: false }; useDie(0, 'foe', 0); L.push('被砍3後 血' + f.hp + '/' + f.max + ' 砍' + f.intent.n + ' 我方將受' + forecast(0));
    undo(); L.push('復原後 血' + f.hp + ' 砍' + f.intent.n);
    const u = state.party[0]; u.kind = 'berserker'; u.max = 7; u.hp = 7; rollSlots(); state.slots[0] = { m: 'AOE', n: 2, b: 2, kind: 'berserker', owner: 0, j: 0, used: false, locked: false }; enrage(); L.push('我方狂戰士滿血 橫掃' + state.slots[0].n);
    u.hp = 1; enrage(); L.push('剩1血 橫掃' + state.slots[0].n); state.slots[1] = { m: 'SHD', n: 2, b: 2, kind: 'berserker', owner: 0, j: 1, used: false, locked: false }; enrage(); L.push('護不變 護' + state.slots[1].n);
    const hp0 = state.foes.map(f => f.hp); useDie(0, 'foe', 0); L.push('橫掃實際扣 ' + state.foes.map((f, i) => hp0[i] - f.hp));
    return L.join('\n'); });
  console.log(out, errs); await b.close();
})();
