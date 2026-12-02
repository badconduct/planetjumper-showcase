/* Use the same equipment and calculations as the Command Deck. */
(() => {
  "use strict";

  const data = window.PJ_DATA;
  const rules = window.PJ_RULES;

  function showStats(list, entries) {
    for (const [label, value] of entries) {
      const row = document.createElement("div");
      const term = document.createElement("dt");
      const stat = document.createElement("dd");
      term.textContent = label;
      stat.textContent = value;
      row.append(term, stat);
      list.append(row);
    }
  }

  for (const list of document.querySelectorAll("[data-rig]")) {
    const originIndex = data.origins.findIndex(origin => origin.key === list.dataset.rig);
    const kit = rules.loadout(rules.start(originIndex, 0, 1));
    showStats(list, [["HP", kit.maxHP], ["Armor", kit.maxArmor], ["Move", `${kit.move}%`],
      ["Load", `${kit.load}/${kit.limit}`]]);
  }

  for (const list of document.querySelectorAll("[data-suit]")) {
    const suit = data.origins.find(origin => origin.key === list.dataset.suit);
    showStats(list, [["Durability", suit.durability], ["Armor DR", `${suit.armorDR}%`], ["Load", suit.load]]);
  }

  for (const description of document.querySelectorAll("[data-module]")) {
    const module = data.modules[description.dataset.module];
    const modifiers = [["Move", module.move_percent], ["Armor DR", module.armor_points]];
    description.textContent = modifiers.filter(([, value]) => value !== 0)
      .map(([stat, value]) => `${value > 0 ? "+" + value : "−" + Math.abs(value)} ${stat}`).join(" · ");
  }

  for (const list of document.querySelectorAll("[data-weapon]")) {
    const weapon = data.weapons[list.dataset.weapon];
    const level = weapon.level || 1;
    const rarity = weapon.rarity === "BLUE" ? 1 : 0;
    const damage = rules.damage({level, rarity}, weapon).join("–");
    const entries = [["Load", weapon.load], [weapon.pellets ? "Damage per pellet" : "Damage", damage]];
    if (weapon.pellets) entries.push(["Pellets", weapon.pellets]);
    if (weapon.level) entries.push(["Item level", level]);
    if (weapon.range_m) entries.push(["Range", `${weapon.range_m} m`]);
    if (weapon.thermal) {
      const heat = weapon.thermal;
      entries.push(["Heat per shot", `+${heat.gain}`], ["Cooling", `${heat.cooling_per_s}/s`],
        ["Overheat", heat.cutoff], ["Ready again", heat.reset]);
    } else {
      const shellReload = weapon.reload_style === "shell";
      entries.push([shellReload ? "Tube" : "Magazine", weapon.clip],
        ["Reload", `${rules.seconds(weapon.reload_tics)} ${shellReload ? "s/shell" : "s"}`]);
    }
    showStats(list, entries);
  }
})();
