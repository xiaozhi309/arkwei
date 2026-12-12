// 克莱门莎三技能，空白木桩。装备参数按游戏 ID 索引。
export const DPS_MODEL_EQUIPMENT_BY_GAME_ID = new Map(Object.entries({
  "chess_item_6_03_e_a": {
    "id": "isomorph",
    "advanced": false
  },
  "chess_item_6_12_e_a": {
    "advanced": true,
    "attack": 0.5,
    "trueScale": 0.3,
    "id": "pegasus"
  },
  "chess_item_6_08_e_a": {
    "advanced": true,
    "kineticSpeed": 2,
    "kineticCap": 60,
    "boltProb": 0.3,
    "boltCooldown": 0.5,
    "boltScale": 1,
    "critProb": 0.3,
    "critScale": 1.3,
    "id": "kinetic"
  },
  "chess_item_3_02_e_a": {
    "scope": 1.3,
    "scopeRadius": 3,
    "id": "scope",
    "pact": "preciShip",
    "advanced": false
  },
  "chess_item_3_02_e_b": {
    "advanced": true,
    "scope": 1.5,
    "scopeRadius": 3,
    "id": "scope-plus",
    "pact": "preciShip"
  },
  "chess_item_5_10_e_a": {
    "burstScale": 1.3,
    "id": "bottled-reaction",
    "advanced": false
  },
  "chess_item_5_10_e_b": {
    "advanced": true,
    "burstScale": 1.5,
    "id": "bottled-reaction-plus"
  },
  "chess_item_3_03_e_a": {
    "knife": 0.05,
    "knifeCap": 10,
    "id": "yan-knife",
    "pact": "yanShip",
    "advanced": false
  },
  "chess_item_3_03_e_b": {
    "advanced": true,
    "knife": 0.08,
    "knifeCap": 10,
    "id": "yan-knife-plus",
    "pact": "yanShip"
  },
  "chess_item_2_04_e_a": {
    "spRate": 0.15,
    "id": "tea",
    "pact": "sargonShip",
    "advanced": false
  },
  "chess_item_2_04_e_b": {
    "advanced": true,
    "spRate": 0.25,
    "id": "tea-plus",
    "pact": "sargonShip"
  },
  "chess_item_1_01_e_a": {
    "attack": 0.15,
    "id": "hammer",
    "pact": "victoriaShip",
    "advanced": false
  },
  "chess_item_1_01_e_b": {
    "advanced": true,
    "attack": 0.25,
    "id": "hammer-plus",
    "pact": "victoriaShip"
  },
  "chess_item_4_05_e_a": {
    "attack": 0.3,
    "burnRatio": 0.1,
    "id": "hammer-burning",
    "pact": "victoriaShip",
    "hammer": "burning",
    "advanced": false
  },
  "chess_item_4_05_e_b": {
    "advanced": true,
    "attack": 0.5,
    "burnRatio": 0.1,
    "id": "hammer-burning-plus",
    "pact": "victoriaShip",
    "hammer": "burning"
  },
  "chess_item_3_08_e_a": {
    "attack": 0.25,
    "id": "hammer-sturdy",
    "pact": "victoriaShip",
    "hammer": "sturdy",
    "advanced": false
  },
  "chess_item_3_08_e_b": {
    "advanced": true,
    "attack": 0.45,
    "id": "hammer-sturdy-plus",
    "pact": "victoriaShip",
    "hammer": "sturdy"
  },
  "chess_item_3_09_e_a": {
    "attack": 0.25,
    "hammerSpeed": 30,
    "id": "hammer-speed",
    "pact": "victoriaShip",
    "hammer": "speed",
    "advanced": false
  },
  "chess_item_3_09_e_b": {
    "advanced": true,
    "attack": 0.45,
    "hammerSpeed": 30,
    "id": "hammer-speed-plus",
    "pact": "victoriaShip",
    "hammer": "speed"
  },
  "chess_item_2_03_e_a": {
    "attack": 0.2,
    "id": "hammer-tremor",
    "pact": "victoriaShip",
    "hammer": "tremor",
    "advanced": false
  },
  "chess_item_2_03_e_b": {
    "advanced": true,
    "attack": 0.35,
    "id": "hammer-tremor-plus",
    "pact": "victoriaShip",
    "hammer": "tremor"
  },
  "chess_item_5_07_e_a": {
    "attack": 0.3,
    "shockPen": 0.3,
    "id": "hammer-shock",
    "pact": "victoriaShip",
    "hammer": "shock",
    "advanced": false
  },
  "chess_item_5_07_e_b": {
    "advanced": true,
    "attack": 0.5,
    "shockPen": 0.3,
    "id": "hammer-shock-plus",
    "pact": "victoriaShip",
    "hammer": "shock"
  },
  "chess_item_6_11_e_a": {
    "ultimateAtk": 0.2,
    "burnRatio": 0.1,
    "hammerSpeed": 30,
    "shockPen": 0.3,
    "id": "hammer-ultimate",
    "pact": "victoriaShip",
    "advanced": false
  },
  "chess_item_4_10_e_a": {
    "id": "ice",
    "pact": "kjeragShip",
    "advanced": false
  },
  "chess_item_4_10_e_b": {
    "advanced": true,
    "id": "ice-plus",
    "pact": "kjeragShip"
  },
  "chess_item_3_06_e_a": {
    "attack": 0.4,
    "speed": -10,
    "id": "aegir-blade",
    "pact": "egirShip",
    "advanced": false
  },
  "chess_item_3_06_e_b": {
    "advanced": true,
    "attack": 0.6,
    "speed": -10,
    "id": "aegir-blade-plus",
    "pact": "egirShip"
  },
  "chess_item_3_01_e_a": {
    "speed": 15,
    "id": "suit",
    "pact": "siracusaShip",
    "advanced": false
  },
  "chess_item_3_01_e_b": {
    "advanced": true,
    "speed": 25,
    "id": "suit-plus",
    "pact": "siracusaShip"
  },
  "chess_item_4_04_e_a": {
    "flag": 1.35,
    "decay": 0.04,
    "flagStart": 15,
    "flagStep": 0.5,
    "id": "flag",
    "pact": "kazimierzShip",
    "advanced": false
  },
  "chess_item_4_04_e_b": {
    "advanced": true,
    "flag": 1.6,
    "decay": 0.07,
    "flagStart": 15,
    "flagStep": 0.5,
    "id": "flag-plus",
    "pact": "kazimierzShip"
  },
  "chess_item_3_12_e_a": {
    "respirator": 0.2,
    "stackCap": 2,
    "id": "respirator",
    "pact": "ursusShip",
    "advanced": false
  },
  "chess_item_3_12_e_b": {
    "advanced": true,
    "respirator": 0.3,
    "stackCap": 3,
    "id": "respirator-plus",
    "pact": "ursusShip"
  },
  "chess_item_3_14_e_a": {
    "boneHits": 1,
    "boneScale": 0.25,
    "id": "bone",
    "pact": "iberiaShip",
    "advanced": false
  },
  "chess_item_3_14_e_b": {
    "advanced": true,
    "boneHits": 2,
    "boneScale": 0.25,
    "id": "bone-plus",
    "pact": "iberiaShip"
  },
  "chess_item_4_09_e_a": {
    "knockoutSp": 2,
    "id": "drum",
    "pact": "lethaniaShip",
    "advanced": false
  },
  "chess_item_4_09_e_b": {
    "advanced": true,
    "knockoutSp": 4,
    "id": "drum-plus",
    "pact": "lethaniaShip"
  },
  "chess_item_3_04_e_a": {
    "allySp": 3,
    "id": "ration",
    "pact": "swiftShip",
    "advanced": false
  },
  "chess_item_3_04_e_b": {
    "advanced": true,
    "allySp": 6,
    "id": "ration-plus",
    "pact": "swiftShip"
  },
  "chess_item_2_10_e_a": {
    "turbo": 2,
    "turboCap": 20,
    "id": "turbo",
    "pact": "skillfulShip",
    "advanced": false
  },
  "chess_item_2_10_e_b": {
    "advanced": true,
    "turbo": 3,
    "turboCap": 20,
    "id": "turbo-plus",
    "pact": "skillfulShip"
  },
  "chess_item_1_02_e_a": {
    "id": "stead-shield",
    "pact": "steadShip",
    "advanced": false
  },
  "chess_item_1_02_e_b": {
    "advanced": true,
    "id": "stead-shield-plus",
    "pact": "steadShip"
  },
  "chess_item_3_10_e_a": {
    "id": "grenade",
    "pact": "raidShip",
    "advanced": false
  },
  "chess_item_3_10_e_b": {
    "advanced": true,
    "id": "grenade-plus",
    "pact": "raidShip"
  },
  "chess_item_2_01_e_a": {
    "id": "launcher",
    "pact": "indomShip",
    "advanced": false
  },
  "chess_item_2_01_e_b": {
    "advanced": true,
    "id": "launcher-plus",
    "pact": "indomShip"
  },
  "chess_item_2_09_e_a": {
    "id": "aid-kit",
    "pact": "docShip",
    "advanced": false
  },
  "chess_item_2_09_e_b": {
    "advanced": true,
    "id": "aid-kit-plus",
    "pact": "docShip"
  },
  "chess_item_3_07_e_a": {
    "id": "arcane-circle",
    "pact": "arcaneShip",
    "advanced": false
  },
  "chess_item_3_07_e_b": {
    "advanced": true,
    "id": "arcane-circle-plus",
    "pact": "arcaneShip"
  }
}));
// 20 帧/秒，按攻速 20 至 600 索引的出手间隔实测表（帧）。
const intervals = [120,114,109,106,100,96,92,89,86,83,80,79,75,73,71,69,67,65,63,62,60,59,57,56,55,55,52,51,50,49,48,47,46,45,46,44,43,42,43,41,40,41,39,38,38,37,38,36,35,35,34,34,35,33,34,32,32,31,31,32,30,30,29,29,29,28,28,28,27,27,27,28,26,26,26,25,25,25,26,24,24,24,24,23,23,23,23,24,22,22,22,22,23,21,21,21,21,21,22,20,20,20,20,20,21,19,19,19,19,19,20,18,18,18,18,18,18,18,19,17,17,17,17,17,17,17,18,16,16,16,16,16,16,16,16,17,17,15,15,15,15,15,15,15,15,15,16,16,14,14,14,14,14,14,14,14,14,14,15,15,15,13,13,13,13,13,13,13,13,13,13,13,14,14,14,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4];
const byId = new Map([...DPS_MODEL_EQUIPMENT_BY_GAME_ID.values()].map(g => [g.id,g]));

export function calculateDps({stage, potential, growth, pacts, loadout, cold, options:o}) {
  const gear = loadout.slice(0,2).map(id => byId.get(id)).filter(Boolean);
  const sum = key => gear.reduce((s,g) => s + (g[key] || 0),0);
  const count = id => gear.filter(g => g.id === id).length;
  const active = id => pacts[id]?.enabled;
  const layers = id => active(id) ? Math.min(999,pacts[id].layers) : 0;
  const joined = id => active(id) && count("isomorph") && gear.some(g => g.pact === id);
  const hammers = new Set(gear.map(g => g.hammer).filter(Boolean));
  for (const key of Object.keys(o)) {
    if (key.startsWith("other") && o[key]) hammers.add(key.slice(5).toLowerCase());
  }
  const base = (stage ? 867 : 763) + (potential >= 4 ? 35 : 0);
  const panel = Math.round(base * (100 + growth) / 100);
  let bonus = o.atkPct / 100;
  if (joined("victoriaShip") && pacts.victoriaShip.count >= 6) bonus += .4 * (gear.length + sum("advanced"));
  if (stage && active("suntShip")) bonus += .3;
  bonus += sum("attack") + sum("knife") + sum("respirator") + sum("ultimateAtk") * hammers.size;
  const atk = panel * (1 + bonus) + (o.flatAtk + (active("egirShip") ? o.swallowedAtk : 0));
  const speed = 100 + o.speed + sum("speed") + gear.reduce((s,g) => s +
    (g.hammer === "speed" || (g.ultimateAtk && hammers.has("speed")) ? g.hammerSpeed : 0),0)
    + ((o.nearSkillful || joined("skillfulShip")) && active("skillfulShip") ? 10 + layers("skillfulShip") : 0)
    + (layers("raidShip") >= 50 ? 50 : 0);
  const crossbows = count("kinetic");
  const speedAt = t => Math.min(600,Math.max(20,speed + 2 * crossbows * Math.min(hits,60)
    + gear.reduce((s,g) => s + (g.turbo ? g.turbo * Math.min(g.turboCap,Math.floor(t/20)) : 0),0)));
  const delay = t => intervals[Math.round(speedAt(t))-20];
  const coldFactor = joined("kjeragShip") ? (cold === "none" ? 1.25 : 1.35 + .01 * layers("kjeragShip")) : 1;
  const victoria = joined("victoriaShip") ? 1.25 + .008 * layers("victoriaShip") : 1;
  const crit = 1 + (potential >= 3 ? .5 : .35) / 4;
  const physical = crit * 1.09 ** crossbows;
  const extra = sum("trueScale") + gear.reduce((s,g) => s + (g.boneHits ? g.boneHits*g.boneScale : 0),0);
  const recovery = Math.round(160 / (1 + .01 * Math.floor(layers("egirShip") / (stage ? 10 : 20))));
  let hits = 0, breaks = 0, damage = 0, water = 0, ready = 0, last = -70;
  const impact = new Uint8Array(700);
  let bolts = [];
  function power(t) {
    let value = atk * victoria * coldFactor;
    for (const g of gear) {
      if (g.scope && g.scopeRadius < 3.5) value *= g.scope;
      if (g.burstScale && t < ready) value *= g.burstScale;
      if (g.flag) value *= Math.max(1,g.flag-g.decay*Math.max(0,Math.floor((t/20-g.flagStart)/g.flagStep)));
    }
    return value;
  }
  // 先处理当帧落弹，再处理普攻。侵蚀恢复期间不累积新损伤。
  let next = delay(0);
  for (let t=1;t<=700;t++) {
    if (impact[t]) damage += power(t) * ((stage ? 2.7 : 2.5)*physical + (stage ? 2 : 1.8)*1.09**crossbows + 2*extra);
    if (t !== next) continue;
    next += delay(t);
    const hit = power(t) * (stage ? 2 : 1.8) * physical;
    damage += hit;
    if (t >= ready) water += hit * .2;
    if (water >= 2000) {
      water = 0;
      breaks++;
      ready = t + recovery;
      damage += 5000;
      if (t-last >= 70) {
        last = t;
        for (let frame=t+20;frame<=t+60;frame+=20) impact[frame]++;
      }
    }
    damage += extra * power(t);
    if (crossbows && hits >= 60) {
      bolts = bolts.filter(b => t-b.t < 10);
      const chance = .3 * Math.max(0,1-bolts.reduce((s,b)=>s+b.chance,0));
      damage += chance * crossbows * power(t) * (physical + extra);
      bolts.push({t,chance});
    }
    hits++;
  }
  return {attackPanel:atk,effectiveSpeed:Math.max(20,Math.min(600,speed)),breaks,damage,seconds:35,dps:damage/35};
}
