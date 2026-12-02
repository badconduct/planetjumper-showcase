/* Browser preview of the campaign rules used by the native command deck. */
(() => {
  "use strict";
  const d = window.PJ_DATA;
  const {balance, economy} = d;
  const clip = id => d.weapons[id].clip || 0;
  const makeWeapon = (id, loaded = clip(id)) =>
    ({id, loaded, condition: d.weapons[id].durability, wear: 0, level: d.weapons[id].level || 1,
      rarity: d.weapons[id].rarity === "BLUE" ? 1 : 0});
  const origin = c => d.origins[c.origin];
  const module = id => Object.values(d.modules).find(m => m.id === id);
  const wearable = id => d.wearables.find(w => w.id === id);
  const weapon = (c, id) => c.inventory[id - 1];
  const equipped = c => c.slots.filter(Boolean).map(id => weapon(c, id));
  const clearCount = (c, i) => c.boards[i].filter(Boolean).length;
  const cleared = (c, i) => clearCount(c, i) === c.boards[i].length;
  const planets = c => c.boards.filter((_, i) => cleared(c, i)).length;
  const rank = c => Math.min(50, 1 + planets(c));
  const maxHP = c => origin(c).hp + planets(c) * d.hpPerClear + (rank(c) - 1) * d.rankGains.HEALTH;
  const threat = level => 1000 + balance.hp_gear_per_thousand_per_level * (level - 1);
  const scale = (base, factor) => Math.floor((base * factor + 500) / 1000);
  const armorMax = c => scale(origin(c).durability, threat(c.armorLevel)) + (rank(c) - 1) * d.rankGains.ARMOR;
  const damage = (g, spec) => spec.damage.map(base => scale(base, scale(threat(g.level),
    1000 + balance.rarity_per_thousand_per_tier * g.rarity)));
  const kind = gun => gun.id === "laser-pistol" ? "heat" : gun.id === "shotgun" ? "shells" : "bullets";
  const seconds = ticks => (ticks / 35).toFixed(2);

  function start(id, gender, seed) {
    const o = d.origins[id];
    return {
      origin: id, gender, seed, world: 0, credits: economy.starting_credits, hp: o.hp,
      suit: true, armor: o.durability, armorLevel: 1, helmet: o.wearables[0], boots: o.wearables[1],
      bullets: d.reserve.bullets, shells: 0, slots: [1, 0, 0, 0], inventory: [makeWeapon(o.starterWeapon)],
      ability: d.abilities.find(a => a.origin === o.key && a.world === null).id, module: 0,
      modules: [], pending: false, recoveredCinder: false, prepared: null, result: null,
      boards: d.worlds.map((_, i) => Array(i === 0 ? 3 : Math.min(7, 3 + Math.floor(i / 12))).fill(false))
    };
  }

  function roll(c, slot) {
    const mixed = (c.seed + (c.world + 1) * 997 + (slot + 1) * 1013) % 32749;
    return (mixed * mixed + 1871 * mixed + 2197) % 32749;
  }

  function contract(c, slot) {
    const world = d.worlds[c.world], chance = roll(c, slot) % 10;
    const family = c.world === 0 ? slot : chance < 2 ? 0 : chance < 6 ? 1 : 2;
    let spec = d.contracts[family];
    if (family === 1) {
      const enemy = {GRAVBORN: "Gravborn", CYBORGS: "Cyborgs"}[world.sector] || "Daybreak League";
      spec = {...spec, enemy};
    }
    const mode = world.name === "Cinder" ? (slot < 2 ? slot : family === 1 ? 2 : -1) : -1;
    if (mode >= 0) spec = {...spec, ...d.cinder[mode]};
    return {...spec, family: mode >= 0 && mode < 2 ? mode + 3 : family, mode,
      pay: spec.payout_credits + balance.credits_per_level * (world.level - 1)};
  }

  function loadout(c) {
    const o = origin(c), guns = equipped(c), bits = [wearable(c.helmet), wearable(c.boots)].filter(Boolean);
    const specs = guns.map(g => d.weapons[g.id]).concat(bits);
    const load = specs.reduce((sum, item) => sum + item.load, c.suit ? o.load : 0);
    const bullets = guns.some(g => kind(g) === "bullets") ? c.bullets : 0;
    const shells = guns.some(g => kind(g) === "shells") ? c.shells : 0;
    const host = c.suit && c.armor > 0 ? module(c.module) : null;
    const grams = specs.reduce((sum, item) => sum + item.grams, c.suit ? o.grams : 0) +
      bullets * d.ammoGrams.bullets + shells * d.ammoGrams.shells + (c.suit ? (module(c.module)?.grams || 0) : 0);
    const reference = o.grams + d.weapons[o.starterWeapon].grams + d.reserve.bullets * d.ammoGrams.bullets
      + o.wearables.reduce((sum, id) => sum + wearable(id).grams, 0);
    const offset = Math.sign(grams - reference) * Math.floor((Math.abs(grams - reference) * 15 + 5000) / 10000);
    return {load, limit: o.limit, weapons: guns.length, bullets, shells, hp: c.hp, maxHP: maxHP(c),
      armor: c.suit ? c.armor : 0, maxArmor: c.suit ? armorMax(c) : 0,
      dr: c.suit && c.armor ? o.armorDR + (host?.armor_points || 0) : 0,
      move: Math.round(o.move * Math.max(50, Math.min(110, 100 - offset)) / 100) + (host?.move_percent || 0)};
  }

  function fit(c, slot, id) {
    if (Number.isInteger(slot)) {
      if (id && !weapon(c, id)) return;
      const previous = c.slots.indexOf(id);
      if (id && previous !== -1) c.slots[previous] = 0;
      c.slots[slot] = id;
    } else if (slot === "suit") c.suit = Boolean(id);
    else if (slot === "module") c.module = id;
    else if (slot === "ability") c.ability = id;
    else c[slot] = id;
  }

  function blocker(c) {
    const kit = loadout(c);
    if (c.pending) return "Review recovered weapon";
    if (!c.hp) return "Clinic treatment needed";
    if (kit.load > kit.limit) return "Loadout exceeds its limits";
    if (c.suit && !c.armor) return "Suit broken";
    if (equipped(c).some(g => !g.condition)) return "Weapon broken";
    return "";
  }

  function warning(c) {
    const kit = loadout(c), guns = equipped(c);
    return blocker(c) ||
      ((guns.some(g => kind(g) === "bullets") && kit.bullets <= d.reserve.bullets / 4) ||
      (guns.some(g => kind(g) === "shells") && kit.shells <= d.reserve.shells / 4) ? "Ammo low" : "") ||
      (kit.armor && kit.armor <= kit.maxArmor / 2 ? "Armor worn" : "") ||
      (kit.hp <= kit.maxHP / 2 ? "Health low" : "");
  }

  const reserve = (c, ammo) => Math.max(0, c[ammo] -
    c.inventory.reduce((sum, g) => sum + (kind(g) === ammo ? g.loaded : 0), 0));

  function cost(units, rate, level, armor = false) {
    const reference = d.contracts[2].payout_credits;
    const adjusted = Math.floor(rate * 1000 * (reference + balance.credits_per_level * (level - 1)) / reference);
    const price = armor ? Math.floor(adjusted * 1000 / threat(level)) : adjusted;
    return !units ? 0 : Math.max(1, Math.floor((units * price + 50000) / 100000));
  }

  function services(c) {
    const kit = loadout(c), guns = equipped(c), e = economy;
    const hp = Math.min(kit.maxHP - c.hp, Math.floor(c.credits / e.health_point_credits));
    const services = [
      {key:"clinic", title:"Clinic treatment", condition:`HP ${kit.hp}/${kit.maxHP}`,
        units: !hp && !c.hp ? 1 : hp, price:hp * e.health_point_credits, apply: n => { c.hp += n; }},
    ];
    for (const [ammo, rate] of [["bullets",e.bullet_credits],["shells",e.shell_credits]]) {
      if (ammo === "shells" && !c.inventory.some(g => kind(g) === ammo)) continue;
      const units = d.reserve[ammo] - c[ammo], level = guns.find(g => kind(g) === ammo)?.level || 1;
      services.push({key:ammo, title:`Restock ${ammo}`, condition:`${c[ammo]}/${d.reserve[ammo]}`, units,
        package: ammo === "bullets" || guns.some(g => kind(g) === ammo), price:cost(units * 100,rate,level),
        apply:n => {
          c[ammo] += n;
          for (const g of guns.filter(g => kind(g) === ammo)) {
            g.loaded += Math.min(clip(g.id) - g.loaded, reserve(c, ammo));
          }
        }});
    }
    const maximum = armorMax(c);
    services.push({key:"armor", title:origin(c).suit, condition:c.armor ? `${c.armor}/${maximum} · ${c.suit ? "Worn" : "Stowed"}` : "Broken",
      units:maximum-c.armor, package:c.suit && c.armor > 0, replace:!c.armor,
      quote:n => c.armor ? cost(n * 100,e.armor_point_credits,c.armorLevel,true) : e.suit_replacement_credits,
      apply:n => { c.armor += n; }});
    c.inventory.forEach((gun, index) => {
      const spec = d.weapons[gun.id], missing = (spec.durability - gun.condition) * 100 + gun.wear;
      services.push({key:`gun${index}`, title:spec.name, condition:gun.condition ? `${gun.condition}/${spec.durability}` : "Broken",
        units:Math.ceil(missing / 100), package:gun.condition > 0 && guns.includes(gun), replace:!gun.condition,
        quote:n => gun.condition ? cost(Math.min(n * 100, missing),e.ballistic_point_credits,gun.level) : spec.price,
        apply:n => { gun.condition = Math.min(spec.durability, gun.condition + n); if (gun.condition === spec.durability) gun.wear = 0; }});
    });
    return services.map(s => ({...s, price:s.price ?? s.quote(s.units)}));
  }

  const serviceTotal = c => services(c).filter(s => s.package).reduce((sum, s) => sum + s.price, 0);
  function service(c, key, units) {
    const list = services(c);
    if (key === "package") {
      const price = serviceTotal(c);
      if (!price || !c.hp || price > c.credits) return false;
      list.filter(s => s.package && s.units).forEach(s => s.apply(s.units));
      c.credits -= price;
      return true;
    }
    const action = list.find(s => s.key === key);
    if (!action?.units) return false;
    const amount = action.replace ? action.units : Math.min(units ?? action.units, action.units);
    const price = action.quote ? action.quote(amount) : action.price;
    if (amount <= 0 || price > c.credits) return false;
    action.apply(amount);
    c.credits -= price;
    return true;
  }

  const stock = c => d.market.filter(id => (id !== "laser-pistol" || d.worlds[c.world].name === "Cinder")
    && !c.inventory.some(g => g.id === id));
  function buy(c, id) {
    if (!stock(c).includes(id)) return 0;
    const spec = d.weapons[id];
    if (spec.price > c.credits) return 0;
    const loaded = kind({id}) === "heat" ? 0 : Math.min(clip(id), reserve(c,"bullets"));
    c.inventory.push(makeWeapon(id, loaded));
    c.credits -= spec.price;
    return c.inventory.length;
  }

  function grant(c, id, drops) {
    if (!id || c.modules.includes(id)) return;
    c.modules.push(id);
    drops.push(id);
  }

  function resolution(c, outcome) {
    const slot = c.prepared;
    if (slot === null || c.boards[c.world][slot]) return false;
    const job = contract(c, slot), guns = equipped(c), drops = [];
    const spent = {complete:24, extracted:8, lost:18, aborted:4}[outcome];
    // The web preview applies sample wear and ammo usage to demonstrate the deck loop.
    const gun = guns.find(g => kind(g) !== "heat") || guns[0];
    if (gun) {
      const ammo = kind(gun);
      if (ammo !== "heat") {
        const available = reserve(c, ammo) + gun.loaded;
        c[ammo] -= Math.min(spent, available);
        gun.loaded = available >= spent ? (available-spent) % Math.max(clip(gun.id),1) : 0;
      }
      const wear = gun.wear + spent * (gun.id === "shotgun" ? 45 : 20);
      gun.condition = Math.max(0, gun.condition - Math.floor(wear / 100));
      gun.wear = wear % 100;
    }
    if (c.suit) c.armor = Math.max(0, c.armor - (outcome === "complete" ? 12 : 6));
    c.hp = outcome === "lost" ? 0 : Math.max(1,c.hp - (outcome === "complete" ? 4 : 0));
    if (job.mode === 1 && !c.recoveredCinder && ["complete", "extracted"].includes(outcome)) c.pending = true;
    let bonus = 0;
    if (outcome === "complete") {
      const beforeHP = maxHP(c), beforeArmor = armorMax(c);
      c.credits += job.pay;
      c.boards[c.world][slot] = true;
      if (job.family === 1) grant(c,1,drops);
      const pool = Object.entries(d.pools[c.world] || {}).filter(([id]) => !c.modules.includes(Number(id)));
      const total = pool.reduce((sum, [,weight]) => sum + weight, 0);
      if (total) {
        let chance = roll(c,slot) % total;
        for (const [id,weight] of pool) {
          if (chance < weight) { grant(c,Number(id),drops); break; }
          chance -= weight;
        }
      }
      if (cleared(c,c.world)) {
        bonus = maxHP(c) - beforeHP;
        c.hp += bonus;
        if (c.suit) c.armorLevel = Math.max(c.armorLevel,rank(c));
        if (c.armor) c.armor += armorMax(c) - beforeArmor;
        guns.filter(g => !g.rarity).forEach(g => { g.level = Math.max(g.level,rank(c)); });
        grant(c,d.firsts[c.world],drops);
      }
    }
    if (outcome === "complete" || outcome === "lost") c.prepared = null;
    c.result = {outcome, name:job.site, pay:outcome === "complete" ? job.pay : 0, drops, bonus};
    return true;
  }

  function salvage(c, keep) {
    if (!c.pending) return;
    if (keep) c.inventory.push(makeWeapon("cinder-vesper",Math.min(clip("cinder-vesper"),reserve(c,"bullets"))));
    else c.credits += d.weapons["cinder-vesper"].scrap_credits;
    c.pending = false;
    c.recoveredCinder = true;
  }

  window.PJ_RULES = {origin,module,wearable,weapon,equipped,clearCount,cleared,planets,rank,maxHP,armorMax,
    damage,kind,seconds,start,contract,loadout,fit,blocker,warning,reserve,services,serviceTotal,service,stock,buy,resolution,salvage};
})();
