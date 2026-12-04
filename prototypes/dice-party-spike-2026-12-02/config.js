// PROTOTYPE - NOT FOR PRODUCTION
// Question: 先照 Slice & Dice 式的隊伍戰鬥做基準，加上「打倒後換殼或控制」，好不好玩？
// Date: 2026-12-02
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 0, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address); 0 = a new seed each run
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // --- Party ---
  body_bonus:   { value: 3, min: 0, max: 10, step: 1 }, // the 骰魔 itself: hit points on top of its shell's
  soul_slots:   { value: 4, min: 2, max: 6, step: 1 },  // 魂格: the body's own die, each puppet and each taken die take one
  solo_hp:      { value: 1, min: 0, max: 10, step: 1 }, // 孤魂 (no puppets): extra hit points for the 骰魔
  solo_rerolls: { value: 1, min: 0, max: 3, step: 1 },  // 孤魂: extra free rethrows each turn
  rage_every:   { value: 3, min: 1, max: 6, step: 1 },  // 狂戰士: each this many hit points it is down, its 砍 and 橫掃 hit 1 harder
  backlash:     { value: 2, min: 0, max: 6, step: 1 },  // hit points the 骰魔 loses when a foe breaks one of its puppets
  foe_attack_only: { value: 3, min: 0, max: 3, step: 1 }, // 0 = foes guard allies, mend and flee; 1 = foes only ever strike; 2 = foes strike, or shield an ally about to strike (no mending, no fleeing)
  return_hp:    { value: 0.5, min: 0, max: 1, step: 0.1 }, // a foe that fled comes back with at least this share of its max hp
  body_aim:     { value: 0.4, min: 0, max: 1, step: 0.05 }, // chance a foe's single-target blow picks the 骰魔 while puppets stand
  poison_decay: { value: 0, min: 0, max: 1, step: 1 }, // 1 = poison loses a layer each time it bites (毒 2 bites 2 then 1); 0 = it stays until the fight ends
  rerolls:      { value: 2, min: 0, max: 4, step: 1 },  // free rethrows of the dice not locked, before any die is used
  full_heal:    { value: 1, min: 0, max: 1, step: 1 },  // 1 = after each fight the standing are mended to full and a broken puppet comes back (heal_between / skip_heal unused); 0 = the old trickle
  revive_hp:    { value: 0.5, min: 0.1, max: 1, step: 0.1 }, // with full_heal: the share of its max a broken puppet comes back with
  heal_between: { value: 2, min: 0, max: 20, step: 1 }, // hit points every survivor gets back after a fight
  skip_heal:    { value: 3, min: 0, max: 20, step: 1 }, // extra for taking no spoils

  // --- Pace ---
  step_time: { value: 0.8, min: 0.3, max: 2, step: 0.1 }, // seconds each foe's action plays for

  // A shell is one die (six faces), some hit points and a body. The same die whoever rolls it:
  // the 骰魔, a puppet it controls, or a foe. Faces: DMG n hits one on the other side, AOE n hits
  // everyone on the other side, SHD n shields one on its own side this turn, HEAL n heals one on
  // its own side, BLANK does nothing.
  forms: {
    sword:     { name: '劍士',   fig: 'hero',      color: '#efe6d0', hp: 6, faces: ['DMG2', 'DMG2', 'DMG3', 'SHD2', 'BLK', 'BLANK'] }, // BLK = 格擋: the first single blow on the one who threw it does nothing (self only)
    fist:      { name: '拳師',   fig: 'fist',      color: '#f0c860', hp: 6, faces: ['DMG2', 'DMG3', 'AOE1', 'AOE2', 'HEAL2', 'BLANK'] },
    grunt:     { name: '小卒',   fig: 'grunt',     color: '#a8c880', hp: 4, faces: ['DMG1', 'DMG1', 'DMG2', 'SHD1', 'SHD2', 'BLANK'] },
    berserker: { name: '狂戰士', fig: 'berserker', color: '#e09a70', hp: 7, rage: true, faces: ['DMG4', 'DMG3', 'DMG2', 'AOE2', 'BLANK', 'BLANK'] },
    shield:    { name: '盾兵',   fig: 'shield',    color: '#a8b8d0', hp: 9, faces: ['SHD3T', 'SHD2T', 'SHD2', 'DMG2', 'DMG1', 'BLANK'] }, // T = 挑釁: this shield also draws every single-target blow onto whoever holds it, this turn
    trickster: { name: '騙子',   fig: 'trickster', color: '#b890d8', hp: 5, faces: ['DMG2', 'AOE1', 'HEAL2', 'PSN1', 'DMG3', 'BLANK'] }, // PSN n = 毒: n more layers on one foe (not a blow: no parry, cover or shield stops it); each layer costs a hit point at the end of every turn, shields or not, until the fight ends
    villager:  { name: '村民',   fig: 'villager',  color: '#c8b888', hp: 4, tier: 1, faces: ['DMG1', 'DMG1', 'DMG2', 'SHD1', 'DMG1', 'BLANK'] }, // one blank, not two: with only two dice a turn of nothing was the dull part of the first fight
    thief:     { name: '小偷',   fig: 'thief',     color: '#a89878', hp: 3, tier: 1, faces: ['DMG2', 'DMG2', 'DMG1', 'SHD1', 'DMG1', 'BLANK'] },
    knight:    { name: '騎士',   fig: 'knight',    color: '#f0e0b0', hp: 10, tier: 3, faces: ['DMG4', 'DMG3', 'AOE2', 'SHD3', 'BLK', 'BLANK'] }, // leads the hunt that comes once the 骰魔 has a name
    assassin:  { name: '刺客',   fig: 'assassin',  color: '#7a8a9a', hp: 5, faces: ['STB2', 'STB2', 'DMG2', 'DMG1', 'SHD1', 'BLANK'] }, // STB n = 趁虛: a blow; on someone below full hit points or poisoned, what gets past the shield is doubled
    cultist:   { name: '邪教徒', fig: 'cultist',   color: '#b85a6a', hp: 6, faces: ['DRN2', 'DRN3', 'DMG2', 'AOE1', 'SHD1', 'BLANK'] }, // DRN n = 汲取: a blow whose thrower mends by what it took
    crossbow:  { name: '弩手',   fig: 'crossbow',  color: '#b89a5a', hp: 4, faces: ['BOLT5', 'BOLT4', 'DMG1', 'DMG1', 'SHD1', 'BLANK'] }, // BOLT n = 重弩: a heavy blow, then that die loads for a turn
    monk:      { name: '僧侶',   fig: 'monk',      color: '#f0d8a0', hp: 6, faces: ['CURE2', 'HEAL3', 'HEAL2', 'DMG2', 'DMG1', 'BLANK'] }, // CURE n = 祈福: mends n and clears poison
  },
  // foe_attack_only 3 (套路): a foe does not throw its die; it walks the six faces in this order, turn after turn (indices into faces).
  routine: { sword: [0, 4, 1, 3, 2], fist: [0, 2, 4, 1, 3], grunt: [0, 2, 3, 1, 2], berserker: [2, 1, 3, 0], shield: [1, 3, 4, 0, 3], trickster: [0, 2, 1, 4, 3], assassin: [3, 0, 4, 2, 1], monk: [3, 0, 4, 1, 3], cultist: [0, 2, 4, 1, 3], crossbow: [0, 2, 1, 4], villager: [0, 2, 3, 1], thief: [0, 3, 1, 2], knight: [1, 4, 2, 3, 0] }, // a routine may repeat or leave out faces: one that guards never guards twice running
  start_forms: ['villager', 'grunt', 'thief'], // the 骰魔's first shell, picked on the title screen: it starts at the bottom
  start_dice: ['grunt'],          // dice the 骰魔 starts with besides its shell's own (each takes a soul slot)
  start_puppets: [],              // puppets it starts the run with: none, the 骰魔 begins alone
  // The run: each fight is a list of shells. 'rival' is the starting shell the player did not pick.
  foe_hp_bonus: [1, 2, 2, 3], // extra hit points for every foe, by fight
  foe_hp_bonus_atk: [1, 2, 2, 3], // the same, when foe_attack_only is on (foes that never idle hit harder, so they get less)
  foe_hp_bonus_routine: [0, 0, 0, 1], // the same, in routine mode (foes rest on their blank faces, so they get more)
  // The run: one stage per fight. Each stage lists places; two are shown and the player picks where to hunt. People get tougher stage by stage
  // (bottom rung, then trained fighters); the last stage has a single entry, the hunt that comes for the 骰魔 once it has a name. 'a|b' = one of them, by the seed.
  routes: [
    [{ name: '村莊', foes: ['villager', 'villager'] }, { name: '哨站', foes: ['grunt', 'grunt'] }, { name: '暗巷', foes: ['thief', 'villager'] }],
    [{ name: '關卡', foes: ['grunt', 'sword'] }, { name: '獵場', foes: ['thief', 'crossbow'] }, { name: '賭場', foes: ['trickster', 'grunt'] }, { name: '道場', foes: ['fist', 'villager'] }],
    [{ name: '兵營', foes: ['shield', 'crossbow', 'sword'] }, { name: '神殿', foes: ['monk', 'shield', 'sword'] }, { name: '黑市', foes: ['trickster', 'assassin', 'thief'] }, { name: '祭壇', foes: ['cultist', 'cultist', 'berserker'] }, { name: '競技場', foes: ['berserker', 'fist', 'sword'] }],
    [{ name: '討伐隊', foes: ['knight', 'shield|crossbow', 'monk|sword'] }],
  ],
};
