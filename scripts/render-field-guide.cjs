/* Bake the Command Deck's data and calculated stats into the static field guide. */
"use strict";

const {readFileSync, writeFileSync} = require("node:fs");
const {join} = require("node:path");

global.window = global;
require("../preview/data.js");
require("../preview/rules.js");
const {PJ_DATA: data, PJ_RULES: rules} = global;

const entriesFor = {
  rig(key) {
    const originIndex = data.origins.findIndex(origin => origin.key === key);
    const kit = rules.loadout(rules.start(originIndex, 0, 1));
    return [["HP", kit.maxHP], ["Armor", kit.maxArmor], ["Move", `${kit.move}%`], ["Load", `${kit.load}/${kit.limit}`]];
  },
  suit(key) {
    const suit = data.origins.find(origin => origin.key === key);
    return [["Durability", suit.durability], ["Armor DR", `${suit.armorDR}%`], ["Load", suit.load]];
  },
  module(key) {
    const module = data.modules[key];
    const modifiers = [["Move", module.move_percent], ["Armor DR", module.armor_points]];
    return modifiers.filter(([, value]) => value !== 0)
      .map(([stat, value]) => `${value > 0 ? "+" + value : "−" + Math.abs(value)} ${stat}`).join(" · ");
  },
  weapon(key) {
    const weapon = data.weapons[key];
    const level = weapon.level || 1;
    const rarity = ["GREY", "BLUE", "YELLOW", "GOLD"].indexOf(weapon.rarity || "GREY");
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
    return entries;
  },
};

const htmlEscape = value => String(value).replace(/[&<>]/g, char => ({"&":"&amp;", "<":"&lt;", ">":"&gt;"})[char]);
const guidePath = join(__dirname, "..", "field-guide.html");
const guide = readFileSync(guidePath, "utf8");
const newline = guide.includes("\r\n") ? "\r\n" : "\n";
const stats = /(<(dl|dd)\b[^>]*\bdata-(rig|suit|module|weapon)="([^"]+)"[^>]*>)[\s\S]*?(<\/\2>)/g;
const rendered = guide.replace(stats, (match, opening, tag, group, key, closing, offset) => {
  const entries = entriesFor[group](key);
  if (tag === "dd") return opening + htmlEscape(entries) + closing;
  const lineStart = guide.lastIndexOf("\n", offset) + 1;
  const indent = guide.slice(lineStart, offset).match(/^ */)[0];
  const rows = entries.map(([label, value]) =>
    `${indent}  <div><dt>${htmlEscape(label)}</dt><dd>${htmlEscape(value)}</dd></div>`);
  return [opening, ...rows, indent + closing].join(newline);
});

if (rendered !== guide) {
  if (process.argv.includes("--check")) {
    throw new Error("Field guide stats are stale. Run node scripts/render-field-guide.cjs.");
  }
  writeFileSync(guidePath, rendered);
}
