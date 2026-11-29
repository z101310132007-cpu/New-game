// PROTOTYPE - NOT FOR PRODUCTION
// Question: 逐格對決＋猜敵人藏起來的 ? 好不好玩？
// Date: 2026-11-29
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // --- Player ---
  player_hp:      { value: 40, min: 10, max: 99, step: 1 },  // hit points
  stamina_max:    { value: 5,  min: 3,  max: 9,  step: 1 },  // stamina cap
  stamina_regen:  { value: 3,  min: 1,  max: 6,  step: 1 },  // stamina gained at the end of each turn
  rest_gain:      { value: 2,  min: 0,  max: 4,  step: 1 },  // extra stamina next turn per 調息 played
  heal_between:   { value: 15, min: 0,  max: 40, step: 1 },  // HP healed between fights

  // --- Action costs (stamina) ---
  cost_atk:  { value: 2, min: 0, max: 4, step: 1 },
  cost_def:  { value: 1, min: 0, max: 4, step: 1 },
  cost_brk:  { value: 2, min: 0, max: 4, step: 1 },

  // --- Damage ---
  atk_dmg:     { value: 6,  min: 1, max: 20, step: 1 }, // 攻擊 hitting anything but 防禦
  heavy_dmg:   { value: 10, min: 1, max: 20, step: 1 }, // enemy 重擊 (a heavy 攻擊)
  heavy_chip:  { value: 3,  min: 0, max: 10, step: 1 }, // 重擊 into 防禦: still gets this through, no counter
  counter_dmg: { value: 4,  min: 0, max: 10, step: 1 }, // 防禦 vs 攻擊: the defender counters for this
  brk_dmg:     { value: 12, min: 1, max: 25, step: 1 }, // 破防 vs 防禦
  brk_chip:    { value: 3,  min: 0, max: 10, step: 1 }, // 破防 vs 調息 (an open target)

  // --- Enemies ---
  hp_berserker: { value: 34, min: 10, max: 99, step: 1 },
  hp_shield:    { value: 42, min: 10, max: 99, step: 1 },
  hp_trickster: { value: 32, min: 10, max: 99, step: 1 },
  lie_chance:   { value: 0.3, min: 0, max: 1, step: 0.05 }, // 騙子: chance its one shown move is a lie

  // --- Pace ---
  beat_time: { value: 1.1, min: 0.4, max: 2.5, step: 0.1 }, // seconds per beat when moves play out
};
