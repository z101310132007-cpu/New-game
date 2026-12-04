// PROTOTYPE - NOT FOR PRODUCTION
// Question: 逐格對決＋猜敵人藏起來的 ? 好不好玩？
// Date: 2026-11-29
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // --- Player ---
  player_hp:      { value: 56, min: 10, max: 99, step: 1 },  // hit points
  qi_start:       { value: 2, min: 0, max: 6, step: 1 },   // 氣 at the start of a run
  qi_max:         { value: 5, min: 1, max: 9, step: 1 },   // 氣 cap
  qi_turn:        { value: 1, min: 0, max: 3, step: 1 },   // 氣 gained at the end of each turn
  rest_gain:      { value: 1, min: 0, max: 3, step: 1 },   // extra 氣 per beat left empty (調息)
  reroll_cost:    { value: 1, min: 0, max: 3, step: 1 },   // 氣 to rethrow the dice not on the timeline
  heal_between:   { value: 20, min: 0,  max: 40, step: 1 },  // HP healed between fights

  // --- Dice: six faces each, by move id (see MOVES in index.html) ---
  classes: { // a class is one die (six faces, five of them rolled each turn) and one trait
    sword: { name: '劍士', die: '劍', color: '#efe6d0', faces: ['ATK', 'ATK', 'DEF', 'DEF', 'BRK', 'CHG'], arts: ['after_block', 'iai'], trait: '看破：每場一次，翻開敵人的一個「?」' },
    fist: { name: '拳師', die: '拳', color: '#f0c860', faces: ['ATK', 'ATK', 'RUSH', 'EVD', 'EVD', 'BRK'], arts: ['triple', 'after_dodge'], trait: '' },
  },
  // 奧義: a pattern across beats that pays off; n is its number, {n} in desc. The rules are in artBonus (index.html).
  arts: {
    after_block: { name: '後發制人', n: 2, desc: '防禦擋下攻擊後，下一拍的攻擊傷害 ×{n}' },
    iai: { name: '居合', n: 0, desc: '蓄力斬的前一拍是防禦時，蓄力不會被打斷' },
    triple: { name: '三連擊', n: 8, desc: '連續三拍都打中，第三拍傷害 +{n}' },
    after_dodge: { name: '見切', n: 6, desc: '閃避躲開攻擊後，下一拍的攻擊傷害 +{n}' },
    frenzy: { name: '狂亂', n: 4, desc: '挨打之後，下一拍的攻擊傷害 +{n}' },
    bulwark: { name: '鐵壁', n: 4, desc: '連續兩拍防禦，第二拍擋下攻擊時反擊 +{n}' },
    feint: { name: '虛實', n: 6, desc: '閃避之後接破防，破防傷害 +{n}' },
  },
  enemy_arts: { berserker: 'frenzy', shield: 'bulwark', trickster: 'feint' }, // each enemy's own; learnable after a win
  art_slots: { value: 4, min: 1, max: 6, step: 1 },      // 奧義 the player can hold
  triple_bonus: { value: 2, min: 0, max: 8, step: 1 },   // damage added to a move three dice agree on
  enemy_die_color: { berserker: '#e09a70', shield: '#a8b8d0', trickster: '#b890d8', grunt: '#a8c880' }, // a die taken from an enemy
  enemy_dice: {
    berserker: ['ATK', 'ATK', 'ATK', 'BRK', 'CLEAVE', 'RUSH'],
    shield: ['DEF', 'DEF', 'BRK', 'ATK', 'BASH', 'SECRET'], // SECRET: one of enemy_secrets, new each run
    trickster: ['ATK', 'DEF', 'BRK', 'BRK', 'PLOY', 'RAID'],
    grunt: ['ATK', 'ATK', 'BRK', 'WAIT', 'WAIT', 'WAIT'], // the second foe of a two-foe fight: idle half the time
  },
  enemy_secrets: { shield: ['WALL', 'SLAM', 'LURE'] }, // candidates for a SECRET face

  // --- Damage ---
  atk_dmg:     { value: 6,  min: 1, max: 20, step: 1 }, // 攻擊 hitting anything but 防禦
  heavy_dmg:   { value: 12, min: 1, max: 20, step: 1 }, // enemy 重擊 (the end of 蓄力重劈 or 盾衝)
  chg_dmg:     { value: 14, min: 1, max: 30, step: 1 }, // player 蓄力斬 when it lands
  chg_chip:    { value: 6,  min: 0, max: 15, step: 1 }, // 蓄力斬 into 防禦: gets this through
  heavy_chip:  { value: 3,  min: 0, max: 10, step: 1 }, // 重擊 into 防禦: still gets this through, no counter
  counter_dmg: { value: 5,  min: 0, max: 10, step: 1 }, // 防禦 vs 攻擊: the defender counters for this
  brk_dmg:     { value: 10, min: 1, max: 25, step: 1 }, // 破防 vs 防禦
  brk_chip:    { value: 3,  min: 0, max: 10, step: 1 }, // 破防 vs 調息 (an open target)

  // --- Enemies ---
  hp_berserker: { value: 46, min: 10, max: 99, step: 1 },
  hp_shield:    { value: 38, min: 10, max: 99, step: 1 },
  hp_trickster: { value: 46, min: 10, max: 99, step: 1 },
  hp_grunt:     { value: 12, min: 5, max: 60, step: 1 },
  lie_chance:   { value: 0.3, min: 0, max: 1, step: 0.05 }, // 騙子: chance its one shown move is a lie

  // --- Pace ---
  beat_time: { value: 1.1, min: 0.4, max: 2.5, step: 0.1 }, // seconds per beat when moves play out
};
