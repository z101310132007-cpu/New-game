// PROTOTYPE - NOT FOR PRODUCTION
// Question: 擲骰分配給多個敵人＋打贏變身成對方，好不好玩？
// Date: 2026-12-01
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // --- Player ---
  player_hp:    { value: 12, min: 5, max: 40, step: 1 },   // hearts
  heal_between: { value: 2, min: 0, max: 40, step: 1 },   // HP healed after every fight
  skip_heal:    { value: 3, min: 0, max: 40, step: 1 },   // extra HP for taking no spoils
  qi_start:     { value: 2, min: 0, max: 6, step: 1 },     // 氣 at the start of a run
  qi_max:       { value: 5, min: 1, max: 9, step: 1 },     // 氣 cap
  reroll_cost:  { value: 1, min: 0, max: 3, step: 1 },     // 氣 to rethrow the dice not yet dealt out
  spare_qi:     { value: 1, min: 0, max: 3, step: 1 },     // 氣 gained per die left unused at the end of a turn
  dice_count:   { value: 5, min: 3, max: 7, step: 1 },     // dice rolled each turn

  // --- Kinds and tiers ---
  convert_cost: { value: 2, min: 0, max: 5, step: 1 },  // 氣 to turn a die into another kind (once paid, it can be turned again freely)
  triple_bonus: { value: 0, min: 0, max: 4, step: 1 },  // unused: the merge took its place

  // --- Foes ---
  hidden_chance: { value: 0.33, min: 0, max: 1, step: 0.05 }, // chance a foe's move for the turn is face down
  lie_chance:    { value: 0.3, min: 0, max: 1, step: 0.05 },  // a liar's face-up move is false this often
  keep_arts:     { value: 1, min: 0, max: 3, step: 1 },       // 奧義 carried over when taking a new form

  // --- Pace ---
  step_time: { value: 1.0, min: 0.4, max: 2.5, step: 0.1 }, // seconds each foe's exchange plays for

  // A form is a die (six faces), one 奧義 and a body. The player wears one; every foe is one.
  // Moves: ATK 攻擊 · DEF 防禦 · BRK 破防 · EVD 閃避 · CHG 蓄力 (a 重擊 next turn).
  // A face is a kind and its tier: 'ATK2' is a 二級刃. ATK 刃 · DEF 盾 · BRK 錘 · EVD 影 · WAIT 觀望.
  // Hit points are hearts. The contest rules are in calc() (index.html).
  forms: {
    sword:     { name: '劍士',   fig: 'hero',      color: '#efe6d0', hp: 7, faces: ['ATK1', 'ATK1', 'ATK2', 'DEF1', 'DEF2', 'BRK1'], art: 'after_block' },
    fist:      { name: '拳師',   fig: 'fist',      color: '#f0c860', hp: 6, faces: ['ATK1', 'ATK1', 'ATK1', 'ATK2', 'EVD1', 'EVD2'], art: 'triple' },
    grunt:     { name: '小卒',   fig: 'grunt',     color: '#a8c880', hp: 3, faces: ['ATK1', 'ATK1', 'ATK1', 'DEF1', 'WAIT1', 'WAIT1'], art: 'pair' },
    berserker: { name: '狂戰士', fig: 'berserker', color: '#e09a70', hp: 7, faces: ['ATK2', 'ATK2', 'ATK1', 'BRK2', 'BRK1', 'ATK3'], art: 'frenzy' },
    shield:    { name: '盾兵',   fig: 'shield',    color: '#a8b8d0', hp: 8, faces: ['DEF2', 'DEF2', 'DEF1', 'DEF3', 'ATK1', 'BRK2'], art: 'bulwark' },
    trickster: { name: '騙子',   fig: 'trickster', color: '#b890d8', hp: 6, faces: ['EVD2', 'EVD1', 'BRK1', 'BRK2', 'ATK2', 'ATK1'], art: 'feint', liar: true },
  },
  start_forms: ['sword', 'fist'],
  // 奧義: pays off for the dice dealt to one foe; n is its number, {n} in desc. The rules are in calc() (index.html).
  arts: {
    after_block: { name: '後發制人', n: 1, desc: '對出刃的敵人同時放盾和刃：刃再升 {n} 級' },
    triple:      { name: '三連擊',   n: 2, desc: '三顆刃放在同一個敵人：再多打 {n} 顆心' },
    pair:        { name: '夾擊',     n: 1, desc: '兩顆以上刃放在同一個敵人：再多打 {n} 顆心' },
    frenzy:      { name: '狂亂',     n: 1, desc: '這回合你有受傷：打中的每個敵人再多 {n} 顆心' },
    bulwark:     { name: '鐵壁',     n: 1, desc: '兩顆盾完全擋下刃：反擊 {n} 顆心' },
    feint:       { name: '虛實',     n: 1, desc: '同一個敵人身上有影和錘：錘再升 {n} 級' },
  },
  // The run: each fight is a list of forms.
  fights: [['grunt', 'grunt'], ['berserker', 'grunt', 'grunt'], ['shield', 'trickster', 'berserker']],
};
