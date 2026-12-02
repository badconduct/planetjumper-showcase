(() => {
  "use strict";
  const d = window.PJ_DATA, r = window.PJ_RULES;
  const deck = document.querySelector("#deck"), viewport = document.querySelector(".viewport");
  const key = "planetjumper-live-deck-v1";
  const tabs = [["home","Home"],["systems","Star Systems"],["loadout","Loadout"],["missions","Missions"],
    ["service","Service Bay"],["market","Market"],["options","Options"]];
  const slots = [["suit","Armor"],["helmet","Helmet"],["boots","Boots"],[0,"Wpn 1"],[1,"Wpn 2"],
    [2,"Wpn 3"],[3,"Wpn 4"],["module","Module"],["ability","Ability"]];
  const optionNames = ["Sound volume","Music volume","Mouse sensitivity","Brightness"];
  const colors = {GRAVBORN:"#dca365",VAMPIRES:"#d17a81",CYBORGS:"#8bd2a0",DAYBREAK:"#a7caff"};
  const outcomes = {complete:"Contract complete", extracted:"Extracted", aborted:"Aborted", lost:"Mercenary down"};
  let page = "title", campaign, active = 0, slotMode, confirmation, originIndex = 2, gender = 0;
  let selectedStar = 0, chartActive = false, jobIndex = 0, gearIndex = 0, marketIndex = 0;
  let choice = null, purchase = 0, notice = "", gameSaves = [null,null,null,null];
  const parents = {options:"title",service:"home",loadout:"home"};
  let settings = [8,8,5,0];
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.slots?.length === 4) gameSaves = saved.slots;
    if (saved?.settings?.length === 4) settings = saved.settings;
  } catch {}

  const esc = value => String(value).replace(/[&<>"']/g, ch =>
    ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ch]);
  const art = name => `art/${name.toLowerCase()}.png`;
  const pic = (name, alt = "", cls = "") => `<img src="${art(name)}" alt="${esc(alt)}" class="${cls}">`;
  const world = () => d.worlds[campaign.world];
  const faction = () => r.origin(campaign);
  const currentHome = () => campaign?.pending ? "debrief" : campaign?.prepared != null ? "launch" : "home";
  const fmt = n => `${n} cr`;

  function store() {
    if (campaign) gameSaves[active] = campaign;
    try { localStorage.setItem(key, JSON.stringify({slots:gameSaves,settings})); }
    catch { notice = "Browser storage is unavailable"; }
  }

  function row(label, action, value = "", detail = "", options = {}) {
    const {active = false, disabled = false, kind = "", browse = "", id} = options;
    return `<button type="button" class="row ${active ? "active" : ""} ${kind}" data-action="${action}" data-value="${value}"
      ${id ? `id="${id}"` : ""} ${browse ? `data-browse="${browse}"` : ""} ${disabled ? "disabled" : ""}>
      <span class="item-name" title="${esc(label)}">${esc(label)}</span>${detail ? `<span class="detail">${esc(detail)}</span>` : ""}</button>`;
  }
  const link = (label, next) => row(label,"goto",next,"",{kind:"action"});
  const backButton = () => row("Back","back");
  const stats = values => `<dl class="stats">${values.map(([label,value,cls=""]) =>
    `<div><dt>${esc(label)}</dt><dd class="${cls}">${esc(value)}</dd></div>`).join("")}</dl>`;
  const frame = (title, body, cls = "") => `<section class="page ${cls}">${title ? `<h2>${esc(title)}</h2>` : ""}${body}</section>`;
  const panels = (a,b,cls="") => `<div class="panels ${cls}">${a}${b}</div>`;
  const panel = (body,cls="") => `<section class="panel ${cls}">${body}</section>`;

  function header() {
    const current = page === "launch" || page === "debrief" || page === "salvage" ? "home" : page;
    return `<div class="slot-header"><h1>${faction().name}</h1><span>Slot ${active+1} &nbsp; / &nbsp; ${fmt(campaign.credits)}</span></div>
      <nav class="tabs" aria-label="Campaign screens">${tabs.map(([id,label],i) =>
        `<button type="button" id="tab-${id}" data-action="tab" data-value="${id}" class="${current === id ? "active" : ""}"
          ${current === id ? 'aria-current="page"' : ""}>${pic(faction().tabs[i])}
          ${id === "home" && campaign.prepared !== null ? "Launch" : label}</button>`).join("")}</nav>`;
  }

  function title() {
    return `${pic("pjtitle-station","","title-station")}${pic("pjtitle-mark","PlanetJumper","title-mark")}
      <div class="title-list list">${row("New Game","slots","new")}${row("Load","slots","load","",{disabled:!gameSaves.some(Boolean)})}
      ${row("Multiplayer","noop","","",{disabled:true})}${link("Options","options")}${row("Quit","quit")}</div>`;
  }

  function saveSlots() {
    const creating = slotMode === "new";
    return frame(creating ? "New Game" : "Load Campaign",panel(`
      <p class="accent">${creating ? "Choose a slot to start or replace a campaign" : "Choose a saved campaign"}</p>
      <div class="list">${gameSaves.map((saved,i) =>
        row(`Slot ${i+1}`,"slot",i,saved ? `${r.origin(saved).name} / ${d.worlds[saved.world].name}` : "Empty",
          {disabled:!creating && !saved})).join("")}${backButton()}</div>`,"stack"),"setup");
  }

  function confirmSlot() {
    const remove = confirmation === "delete";
    return frame(`${remove ? "Delete" : "Replace"} Slot ${active+1}?`,panel(`
      <p class="warn">This permanently removes the browser campaign in this slot.</p>
      <p>${esc(d.worlds[gameSaves[active].world].name)}</p>
      <div class="list short">${row("Cancel","back")}${row(remove ? "Delete campaign" : "Replace campaign","confirm")}</div>`,"stack"),"setup");
  }

  function origins() {
    const o = d.origins[originIndex], ability = d.abilities.find(a => a.origin === o.key && a.world === null);
    return frame("Choose your origin",panels(panel(`
      <p class="accent">Slot ${active+1}</p>
      <div class="picker">${d.origins.map((o,i) => row(o.name,"start",i,"",{active:i === originIndex,browse:"origin",id:`origin-${i}`})).join("")}</div>
      <div class="gender" aria-label="Character appearance">
        ${[0,1].map((i) => `<button type="button" data-action="gender" data-value="${i}" aria-pressed="${gender === i}" class="${gender === i ? "active" : ""}">${i ? "Female" : "Male"}</button>`).join("")}
      </div>
      <p>${esc(o.starter)}</p><p class="accent">Ability: ${ability.name}</p>
      <p>HP ${o.hp} &nbsp; Armor ${o.durability} &nbsp; Speed ${o.move}% &nbsp; Load ${o.limit}</p>`,"stack scroll"),
      panel(`${pic(o.portrait+(gender ? "F" : ""),o.name,"portrait")}<p class="accent">${o.focus}</p>`,"stack")),"setup");
  }

  function home() {
    const kit = r.loadout(campaign), w = world(), open = campaign.boards[campaign.world].length - r.clearCount(campaign,campaign.world);
    const warning = r.warning(campaign);
    return frame("Command Deck",panels(panel(`<p class="accent">Current port</p><h2>${esc(w.name)}</h2>
      <p>${esc(w.star)} / Star Lv ${w.level}</p>
      <p>Merc Lv ${r.rank(campaign)} / ${r.planets(campaign)} planets cleared</p>
      <p class="accent">${open} / ${campaign.boards[campaign.world].length} contracts open</p>
      ${stats([["HP",`${kit.hp}/${kit.maxHP}`],["Armor",`${kit.armor}/${kit.maxArmor}`],["Bullets",kit.bullets],["Shells",kit.shells]])}
      <p class="${warning ? "warn" : "accent"}">${warning || (open ? "Ready for a contract" : "Local board cleared")}</p>`,"stack"),
      panel(`<div class="list">${link("View missions","missions")}${link("Open Loadout","loadout")}${link("Service Bay","service")}
      ${link("Star Systems","systems")}</div>`)));
  }

  function systems() {
    const w = d.worlds[selectedStar], here = selectedStar === campaign.world, available = world().links.includes(selectedStar);
    const reward = r.module(d.firsts[selectedStar]);
    return frame("Star Systems",`<div class="system-panels">
      <div class="chart ${chartActive ? "active" : ""}" style="--chart:url('${art(faction().chart)}')">
      <canvas id="chart" width="374" height="306" aria-hidden="true"></canvas>
      ${d.worlds.map((s,i) => `<button class="star ${chartActive && selectedStar === i ? "active" : ""}" style="left:${187+s.xy[0]}px;top:${148+s.xy[1]}px"
        type="button" id="star-${i}" tabindex="-1" data-action="star" data-value="${i}" title="${esc(s.name)}" aria-label="${esc(s.name)}"></button>`).join("")}</div>
      ${panel(`<h2>${esc(w.name)}</h2><p>${esc(w.star)}</p>
        <p style="color:${colors[w.sector] || "var(--quiet)"}">${d.origins.find(o => o.key === w.sector)?.name || "Neutral space"}</p>
        ${stats([["Star Lv / Merc Lv",`${w.level} / ${r.rank(campaign)}`],["Contracts cleared",`${r.clearCount(campaign,selectedStar)} / ${campaign.boards[selectedStar].length}`]])}
        <p class="accent">+${d.hpPerClear} max HP / ${r.cleared(campaign,selectedStar) ? "Earned" : "Clear reward"}</p>
        ${reward ? `<p>${reward.name}</p>` : ""}
        <p class="${available ? "accent" : here ? "quiet" : "warn"}">${here ? "Current location" : available ? "Jump available" : "No direct route"}</p>
        ${chartActive ? row("Jump","jump","","",{disabled:!available,kind:"action"}) : row("Focus map","map-focus","","",{kind:"action"})}
        <div class="circle-legend">${d.origins.map(o => `<span><i style="background:${colors[o.key]}"></i>${o.name}</span>`).join("")}</div>`,"system-info stack")}</div>`,"systems");
  }

  function drawChart() {
    const canvas = document.querySelector("#chart");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const position = i => [187+d.worlds[i].xy[0],148+d.worlds[i].xy[1]];
    d.worlds.forEach((w,i) => {
      for (const j of w.links.filter(j => j > i)) {
        ctx.beginPath();
        ctx.moveTo(...position(i)); ctx.lineTo(...position(j));
        ctx.strokeStyle = i === campaign.world || j === campaign.world ? "#85cfd3" : "#537387";
        ctx.stroke();
      }
    });
    d.worlds.forEach((w,i) => {
      const [x,y] = position(i);
      ctx.fillStyle = i === campaign.world ? "#ffc67b" : r.cleared(campaign,i) ? "#9be2e7" : colors[w.sector] || "#e2e8e4";
      const size = i === campaign.world ? 7 : world().links.includes(i) ? 5 : 3;
      ctx.fillRect(x-(size>>1),y-(size>>1),size,size);
    });
  }

  function missionDetails(job, selected) {
    const reward = r.module(d.firsts[campaign.world]);
    const salvage = job.mode === 1 && !campaign.recoveredCinder ? "Guard's weapon crate" :
      job.mode >= 0 && job.mode < 2 ? "Contract gear if offered" : job.salvage_terms;
    return `<div class="contact">${pic("pjct1","Ivo Rook")}<div><p class="accent">Ivo Rook</p><p>Station security</p></div></div>
      <h2>${esc(job.site)}</h2><p>${esc(job.objective)}</p>
      ${stats([["Pay / Level",`${fmt(job.pay)} / ${world().level}`],["Site",job.environment],["Enemy",job.enemy],["Salvage",salvage]])}
      ${reward && !campaign.modules.includes(reward.id) ? `<p class="accent">Board reward &nbsp; ${reward.name}</p>` : ""}
      ${row(selected ? "Completed" : "Prepare contract","prepare",jobIndex,"",{disabled:selected,kind:"action"})}`;
  }

  function missions() {
    const board = campaign.boards[campaign.world];
    const job = r.contract(campaign,jobIndex);
    return frame("Missions",panels(panel(`<div class="list">${board.map((done,i) =>
      row(r.contract(campaign,i).site,"job",i,done ? "Complete" : "Open",{active:i === jobIndex,browse:"job",kind:done ? "completed" : "",id:`job-${i}`})).join("")}
      ${backButton()}</div>`,"scroll"),panel(missionDetails(job,board[jobIndex]),"stack scroll mission-brief"),"split"));
  }

  function launch() {
    const job = r.contract(campaign,campaign.prepared), kit = r.loadout(campaign), warning = r.warning(campaign);
    return frame("Launch",panel(`<h2>${esc(job.site)}</h2><p class="accent">${esc(job.objective)}</p>
      ${stats([["HP",`${kit.hp}/${kit.maxHP}`],["Armor",campaign.suit ? `${faction().suit} ${kit.armor}/${kit.maxArmor}` : "No armor fitted"],
        ["Bullets / Shells",`${kit.bullets} / ${kit.shells}`],["Load / Weapons",`${kit.load}/${kit.limit} · ${kit.weapons}/4`]])}
      <p class="${warning ? "warn" : "accent"}">${warning || "Ready to deploy"}</p>
      <div class="list short">${campaign.pending ? link("Review weapon","salvage") :
        row("Deploy","deploy","","",{disabled:Boolean(r.blocker(campaign)),kind:"action"})}
      ${link("Open Loadout","loadout")}${link("Service Bay","service")}${backButton()}</div>`,"stack scroll"));
  }

  const optionsForGear = (slot) => Number.isInteger(slot) ? [0,...campaign.inventory.map((_,i) => i+1)] :
    slot === "suit" ? [0,1] : slot === "module" ? [0,...campaign.modules] : slot === "ability" ?
      d.abilities.filter(a => !a.origin || a.origin === faction().key).map(a => a.id) :
      [0,faction().wearables[slot === "helmet" ? 0 : 1]];
  const valueForGear = slot => Number.isInteger(slot) ? campaign.slots[slot] : Number(campaign[slot]);
  const slotName = slot => slots.find(([id]) => id === slot)[1];
  const learned = ability => ability.world === null || r.cleared(campaign,d.worlds.findIndex(w => w.name === ability.world));
  function gear(slot,id) {
    const o = faction(), suffix = campaign.gender ? "F" : "";
    if (!id) return {name:slot === "module" ? "No module" : "Empty",load:0};
    if (Number.isInteger(slot)) {
      const gun = r.weapon(campaign,id), spec = d.weapons[gun.id];
      return {...spec, gun};
    }
    if (slot === "suit") return {name:o.suit,load:o.load,art:o.paperdoll.field+suffix,wear:true};
    if (slot === "ability") return {...d.abilities.find(a => a.id === id),load:0};
    if (slot === "module") return {...r.module(id),load:0};
    const item = r.wearable(id);
    return {...item,name:o[slot],art:item.layers[o.key]+suffix,wear:true};
  }

  function gunDetails(spec, gun) {
    const ammo = r.kind(gun || {id:spec.id});
    const impact = gun ? r.damage(gun,spec) : spec.damage;
    return [
      ...(gun ? [["DUR",`${gun.condition}/${spec.durability}`]] : [["Max DUR",spec.durability]]),
      ["Damage",impact.join("–")+(spec.pellets ? ` × ${spec.pellets}` : "")],
      ...(spec.range_m ? [["Max range",`${spec.range_m} m`]] : []),
      ...(ammo === "heat" ? [["Heat",`+${spec.thermal.gain} / shot`],["Cooling",`${spec.thermal.cooling_per_s} / s`]] :
        [...(gun ? [["Ammo",`${gun.loaded} / ${r.reserve(campaign,ammo)} ${ammo}`]] : []),
          [ammo === "shells" ? "Tube" : "Clip",spec.clip],["Reload",`${r.seconds(spec.reload_tics)} ${ammo === "shells" ? "s/shell" : "s"}`]]),
      ...(gun ? [["Item Lv",`${gun.level} / ${gun.rarity ? "Blue" : "Grey"}`,gun.rarity ? "blue" : ""]] :
        [[ "Spread",`${(spec.cone/10).toFixed(1)}°`],["Load",spec.load]])
    ];
  }

  function gearCard(slot, card, fitted, worn, after) {
    let details = [];
    if (card.gun) details = gunDetails(card,card.gun);
    else if (slot === "suit" && fitted.suit) details = [["DUR",`${after.armor}/${after.maxArmor}`],["Armor DR",`${after.dr}%`],["Load",card.load]];
    else if (slot === "ability") {
      details = [[card.origin ? "Origin exclusive" : "Shared",learned(card) ? "Learned" : `Clear ${card.world}`]];
    } else if (slot === "module" && card.id) details = [["Move",`${card.move_percent}%`],["Armor DR",`${card.armor_points}%`]];
    else if (card.load) details = [["Load",card.load]];
    const delta = [["Load","load",""],["Move","move","%"],["Armor DR","dr","%"],["Armor DUR","maxArmor",""]]
      .filter(([,k]) => worn[k] !== after[k]);
    return `${card.art ? `<div class="item-tile">${pic(card.art+(card.wear ? "-thumb" : ""))}</div>` : ""}
      <h2 class="${card.gun?.rarity ? "blue" : ""}">${esc(card.name)}</h2>${stats(details)}
      ${card.effect ? card.effect.map(effect => `<p>${esc(effect)}</p>`).join("") : ""}
      ${delta.length ? `<div class="fit-changes"><p class="accent">Worn &gt; After fit</p>${stats(delta.map(([label,k,unit]) =>
        [label,`${worn[k]}${unit} → ${after[k]}${unit}`,k === "load" ? after.load > after.limit ? "warn" : "" : after[k]>worn[k]?"good":"warn"]))}</div>` : ""}`;
  }

  function loadout() {
    const o = faction(), [slot] = slots[gearIndex], chosen = choice?.kind === "gear" ? choice.value : valueForGear(slot);
    const fitted = structuredClone(campaign), worn = r.loadout(campaign);
    r.fit(fitted,slot,chosen);
    const after = r.loadout(fitted), card = gear(slot,chosen), suffix = campaign.gender ? "F" : "";
    const preview = choice?.kind === "gear" && worn.load <= worn.limit && after.load > after.limit ? "Over Load limit" : "";
    const layers = [o.paperdoll.base, fitted.suit && o.paperdoll.field,
      r.wearable(fitted.boots)?.layers[o.key], r.wearable(fitted.helmet)?.layers[o.key]].filter(Boolean);
    return frame("",`<div class="loadout-grid">
      ${panel(`<p class="accent">${choice && ["suit","helmet","boots"].includes(slot) && chosen !== valueForGear(slot) ? "Fitting preview" : "Equipped"}</p>
      <div class="doll">${layers.map(part => pic(part+suffix)).join("")}</div>
      ${stats([["HP",`${worn.hp}/${worn.maxHP}`],["Armor DUR",`${worn.armor}/${worn.maxArmor}`],...(worn.dr ? [["Armor DR",`${worn.dr}%`]] : []),["Move",`${worn.move}%`]])}`)}
      ${panel(`<div class="kit-count"><span class="accent">Load ${worn.load}/${worn.limit}</span><span>Weapons ${worn.weapons}/4</span></div>
        <div class="pips" aria-hidden="true">${Array.from({length:worn.limit},(_,i) => `<span class="${i<worn.load ? "filled" : ""}"></span>`).join("")}</div>
        ${choice?.kind === "gear" ? `<p class="accent">Choose ${slotName(slot)}</p><div class="list">
          ${optionsForGear(slot).map(id => { const g = gear(slot,id); return row(g.name,"fit",id,g.load ? String(g.load) : "",
            {active:id === chosen,browse:"fit",id:`fit-${id}`}); }).join("")}</div>` : `<div class="list slot-list">
          ${slots.map(([id,label],i) => { const g = gear(id,valueForGear(id)); return `<button type="button" class="row ${i===gearIndex?"active":""}"
            id="gear-${i}" data-action="gear" data-browse="gear" data-value="${i}"><span>${label}</span>
            <span class="item-name" title="${esc(g.name)}">${esc(g.name)}</span><span>${g.load || ""}</span></button>`; }).join("")}</div>`}
        ${preview ? `<p class="warn">${preview}</p>` : ""}`,"scroll")}
      ${panel(gearCard(slot,card,fitted,worn,after),"scroll")}
    </div>`,"fitting");
  }

  function market() {
    const stock = r.stock(campaign);
    const spec = purchase ? d.weapons[r.weapon(campaign,purchase).id] : d.weapons[stock[marketIndex]];
    if (!spec) return frame("Market",panel("<p>You own every sidearm this market carries.</p>"));
    return frame("Market",panels(panel(`<p class="accent">Standard sidearms</p>
      <div class="list">${stock.map((id,i) => row(d.weapons[id].name,"offer",i,fmt(d.weapons[id].price),
        {active:!purchase && i === marketIndex,browse:"market",id:`offer-${i}`})).join("")}</div>`,"stack"),
      panel(`<div class="item-tile">${pic(spec.art)}</div><h2>${spec.name}</h2>${stats(gunDetails(spec))}
      ${purchase ? row("Preview fit","purchased","","",{kind:"action",id:"preview-purchase"}) : row("Buy","buy",stock[marketIndex],fmt(spec.price),
        {disabled:spec.price>campaign.credits,kind:"action"})}`,"stack scroll"),"split"));
  }

  function service() {
    const actions = r.services(campaign), quote = r.serviceTotal(campaign);
    if (choice?.kind === "repair") {
      const s = actions.find(s => s.key === choice.key);
      const values = s.replace ? [s.units] : [...new Set([Math.min(5,s.units),Math.min(10,s.units),s.units])].filter(Boolean);
      return frame("Service Bay",panel(`<h2>${esc(s.title)}</h2><div class="list short">${values.map(n => {
        const price=s.quote(n);
        return row(s.replace ? "Replace gear" : n === s.units ? "Repair all" : `Repair ${n} DUR`,
          "repair-units",n,fmt(price),{disabled:price>campaign.credits});
      }).join("")}${backButton()}</div>`,"stack"));
    }
    return frame("Service Bay",panel(`<p class="quiet">Package covers worn gear and carried ammo</p>
      <div class="list service-list">${row("Repair & resupply","service","package",fmt(quote),{disabled:!quote || !campaign.hp || quote>campaign.credits,kind:"action"})}
      ${actions.map(s => `<button type="button" class="row" data-action="service" data-value="${s.key}"
        ${!s.units || (!s.quote && s.price>campaign.credits) ? "disabled" : ""}><span class="item-name">${esc(s.title)}</span>
        <span class="detail">${esc(s.condition)}</span><span class="price">${fmt(s.price)}</span></button>`).join("")}
      ${backButton()}</div>`,"stack scroll"));
  }

  function field() {
    const job = r.contract(campaign,campaign.prepared);
    return frame("Simulated sortie",panel(`<h2>${esc(job.site)}</h2><p>${esc(job.objective)}</p>
      <p class="accent">Choose an outcome to see the debrief and recovery flow.</p>
      <div class="list">${row("Complete contract","finish","complete",fmt(job.pay),{kind:"action"})}
      ${row("Extract from pad","finish","extracted")}${row("Abort off-pad","finish","aborted")}
      ${row("Mercenary down","finish","lost")}${backButton()}</div>`,"preview-result stack"));
  }

  function debrief() {
    const result = campaign.result;
    return frame("Debrief",panel(`<h2>${outcomes[result.outcome]}</h2><p>${esc(result.name)}</p>
      ${stats([["Pay",fmt(result.pay)],["Repair & resupply",fmt(r.serviceTotal(campaign))],["HP",`${campaign.hp}/${r.maxHP(campaign)}`]])}
      ${result.bonus ? `<p class="accent">World cleared · Rank ${r.rank(campaign)} · +${result.bonus} max HP</p>` : ""}
      ${result.drops.map(id => `<p class="accent">Recovered ${r.module(id).name}</p>`).join("")}
      ${campaign.pending ? '<p class="blue">Recovered Cinder Vesper</p>' : ""}
      <div class="list short">${row(campaign.pending ? "Review weapon" : campaign.prepared !== null ? "Return to Launch" :
        r.cleared(campaign,campaign.world) ? "Star Systems" : "Next contract","continue","","",{kind:"action"})}
      ${link("Service Bay","service")}
      ${row("Inspect salvage","inspect","","",{disabled:!campaign.pending && !result.drops.length})}</div>`,"stack scroll"));
  }

  function salvage() {
    const spec = d.weapons["cinder-vesper"];
    return frame("Recovered Cinder Vesper",panel(`<div class="item-tile">${pic(spec.art)}</div>
      <h2 class="blue">Cinder Vesper</h2>${stats(gunDetails(spec,{...spec,id:"cinder-vesper",level:spec.level,rarity:1,condition:spec.durability,loaded:0}))}
      <div class="list short">${row("Keep","salvage",1)}${row("Scrap","salvage",0,fmt(spec.scrap_credits))}${backButton()}</div>`,"stack scroll"));
  }

  function options() {
    const option = choice?.kind === "setting" ? choice.index : -1;
    const maximum = [15,15,9,4];
    const body = option >= 0 ? `<p class="accent">${optionNames[option]}</p><div class="list short">
      ${Array.from({length:maximum[option]+1},(_,i) => row(String(i),"set",i,"",{active:settings[option]===i})).join("")}${backButton()}</div>` :
      `<div class="list short">${optionNames.map((name,i) => row(name,"setting",i,`${settings[i]} / ${maximum[i]}`)).join("")}
      ${backButton()}${row("Quit","quit")}</div>`;
    return frame("Options",panel(body,"stack scroll"),campaign ? "" : "setup");
  }

  const pages = {title,slots:saveSlots,confirm:confirmSlot,origin:origins,home,systems,missions,launch,
    loadout,market,service,field,debrief,salvage,options};

  function footer() {
    const hint = page === "origin" ? "Up / Down: origin   Left / Right: appearance   Enter: begin" :
      page === "systems" ? chartActive ? "Arrows: select star   Enter: jump" : "Enter: focus map   Left / Right: tabs" :
      page === "slots" && slotMode === "load" ? "Up / Down: choose   Enter: load   Delete: remove" :
      choice?.kind === "gear" ? "Up / Down: preview   Enter: equip" :
      purchase && page === "market" ? "Enter: preview fit   Up / Down: browse" :
      campaign ? "Up / Down: browse   Enter: select   Left / Right: tabs" : "Up / Down: choose   Enter: select";
    return `<div class="footer"><span role="status">${esc(notice || hint)}</span><span>Esc: ${page === "title" ? "quit" : choice || chartActive ? "cancel" : "back"}</span></div>`;
  }

  function render(focus) {
    const compact = ["title","origin","slots","confirm","field"].includes(page);
    const theme = campaign && !compact ? faction() : null;
    deck.dataset.origin = theme?.key || "neutral";
    deck.style.setProperty("--backdrop",`url('${art(page==="title" ? "pjtitle-bg" : theme?.backdrop || "pjtitle-bg")}')`);
    deck.innerHTML = (theme ? header() : "") + pages[page]() + footer();
    drawChart();
    if (!focus) focus = page === "origin" ? `origin-${originIndex}` : page === "loadout" ? `gear-${gearIndex}` : "";
    const first = (focus && document.getElementById(focus)) ||
      deck.querySelector(".page [data-action]:not(:disabled),.title-list [data-action]:not(:disabled)");
    first?.focus({preventScroll:true});
  }

  function go(next, from = page) {
    if (Object.hasOwn(parents,next) && next !== from) parents[next] = from;
    page = next; choice = null; chartActive = false; purchase = 0; notice = "";
    if (page === "systems") selectedStar = campaign.world;
    if (page === "missions") jobIndex = Math.max(0,campaign.boards[campaign.world].findIndex(done => !done));
    if (page === "market") marketIndex = 0;
    render();
  }

  function back() {
    if (choice) { choice = null; notice = ""; render(); return; }
    if (chartActive) { chartActive = false; notice = ""; render(); return; }
    if (page === "title") { quit(); return; }
    if (page === "field") { go("launch"); return; }
    if (page === "launch") { campaign.prepared = null; store(); go("missions"); return; }
    const next = (Object.hasOwn(parents,page) ? parents[page] : ({slots:"title",confirm:"slots",origin:"slots",
      home:"title",salvage:"debrief",debrief:campaign?.pending?"title":currentHome()})[page]) || currentHome();
    if (next === "title") campaign = null;
    go(next, parents[next]);
  }

  function quit() {
    if (!campaign) location.href = "../";
    else { store(); campaign = null; go("title"); }
  }

  function openTab(tab) {
    go(tab === "home" ? currentHome() : tab,tab === "options" ? page : currentHome());
  }

  function openFit(index, value) {
    gearIndex = index;
    choice = {kind:"gear",value:value ?? valueForGear(slots[index][0])};
    render(`fit-${choice.value}`);
  }
  function buy(id) {
    purchase = r.buy(campaign,id);
    if (!purchase) { notice = "Purchase unavailable"; render(); return; }
    const count = r.stock(campaign).length;
    marketIndex = Math.min(marketIndex,Math.max(0,count-1));
    store(); render("preview-purchase");
  }

  function action(button) {
    const op = button.dataset.action, value = button.dataset.value, id = Number(value);
    notice = "";
    switch (op) {
      case "goto": go(value); return;
      case "tab": openTab(value); return;
      case "back": back(); return;
      case "quit": quit(); return;
      case "slots": slotMode = value; go("slots"); return;
      case "slot":
        active = id;
        if (slotMode === "load") { campaign = gameSaves[id]; go(campaign.result ? "debrief" : currentHome()); }
        else if (gameSaves[id]) { confirmation = "replace"; go("confirm"); }
        else { originIndex = 2; gender = 0; go("origin"); }
        return;
      case "confirm":
        if (confirmation === "delete") { gameSaves[active] = null; store(); go("slots"); }
        else { originIndex = 2; gender = 0; go("origin"); }
        return;
      case "gender": gender = id; render(`origin-${originIndex}`); return;
      case "start": campaign = r.start(id,gender,Math.floor(Date.now()%32749));store();go("home");return;
      case "map-focus": chartActive = true; render(`star-${selectedStar}`); return;
      case "star":
        if (chartActive && selectedStar === id && world().links.includes(id)) jump();
        else { chartActive = true; selectedStar = id; render(`star-${selectedStar}`); }
        return;
      case "jump": jump(); return;
      case "job": jobIndex = id; if (!campaign.boards[campaign.world][id]) prepare(id); return;
      case "prepare": prepare(id); return;
      case "gear": openFit(id); return;
      case "fit": {
        const slot = slots[gearIndex][0], trial = structuredClone(campaign);
        r.fit(trial,slot,id);
        const fitted = r.loadout(trial);
        notice = fitted.load > fitted.limit ? "Over Load limit" :
          slot === "ability" && !learned(gear(slot,id)) ? `Clear ${gear(slot,id).world} to learn` :
          slot === "module" && id && (!trial.suit || !trial.armor) ? "Fit intact armor before installing a module" :
          slot === "suit" && id && !trial.armor ? "Broken. Visit Service Bay." : "";
        if (notice) { choice.value = id; render(`fit-${id}`); return; }
        campaign = trial; choice = null; store(); render(`gear-${gearIndex}`); return;
      }
      case "offer": if (id === marketIndex) buy(r.stock(campaign)[id]); return;
      case "buy": buy(value); return;
      case "purchased": {
        const wanted = purchase;
        go("loadout"); openFit(3,wanted); return;
      }
      case "service": {
        const service = r.services(campaign).find(s => s.key === value);
        if (service?.quote && service.units) { choice = {kind:"repair",key:value}; render(); }
        else applyService(value);
        return;
      }
      case "repair-units": applyService(choice.key,id); return;
      case "deploy": if (!r.blocker(campaign)) go("field"); return;
      case "finish": if (r.resolution(campaign,value)) { store(); go("debrief"); } return;
      case "continue":
        go(campaign.pending ? "salvage" : campaign.prepared !== null ? "launch" :
          r.cleared(campaign,campaign.world) ? "systems" : "missions");return;
      case "inspect":
        if (campaign.pending) go("salvage");
        else { go("loadout"); openFit(7,campaign.result.drops.at(-1)); }
        return;
      case "salvage": r.salvage(campaign,Boolean(id)); store(); go("debrief"); return;
      case "setting": choice = {kind:"setting",index:id}; render();return;
      case "set": settings[choice.index] = id; choice = null; store();render();return;
    }
  }

  function prepare(id) {
    campaign.prepared = id; store(); go("launch");
  }
  function jump() {
    if (!world().links.includes(selectedStar)) return;
    if (campaign.pending) { go("debrief"); return; }
    campaign.world = selectedStar; campaign.prepared = null; campaign.result = null;
    jobIndex = 0; chartActive = false; store(); render();
  }
  function applyService(key,units) {
    notice = r.service(campaign,key,units) ? "Service complete" : "Service unavailable";
    choice = null; store(); render();
  }

  const browseState = {
    origin: id => { const change = originIndex !== id; originIndex = id; return change; },
    job: id => { const change = jobIndex !== id; jobIndex = id; return change; },
    gear: id => { const change = gearIndex !== id; gearIndex = id; return change; },
    fit: id => { if (choice?.kind !== "gear") return false; const change = choice.value !== id; choice.value = id; return change; },
    market: id => { const change = marketIndex !== id || purchase; marketIndex = id; purchase = 0; return change; }
  };
  function browse(button) {
    const type = button.dataset.browse;
    if (type && browseState[type](Number(button.dataset.value))) {
      render(button.id);
      return true;
    }
    return false;
  }
  deck.addEventListener("click",event => {
    const button = event.target.closest("button[data-action]");
    if (button && !button.disabled && !browse(button)) action(button);
  });
  deck.addEventListener("mousedown",event => {
    if (event.target.closest("[data-browse]")) event.preventDefault();
  });
  deck.addEventListener("focusin",event => { if (event.target.dataset.browse) browse(event.target); });

  function moveStar(x,y) {
    const [sx,sy] = d.worlds[selectedStar].xy;
    const candidates = d.worlds.map((w,i) => {
      const dx=w.xy[0]-sx, dy=w.xy[1]-sy, toward=dx*x+dy*y;
      return [i,toward>0 ? (dx*dx+dy*dy)/toward+Math.abs(dx*y-dy*x)*2 : Infinity];
    }).sort((a,b) => a[1]-b[1]);
    if (Number.isFinite(candidates[0][1])) {
      selectedStar = candidates[0][0];render(`star-${selectedStar}`);
    }
  }

  document.addEventListener("keydown",event => {
    const key = event.key, button = document.activeElement;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (key === "Escape") { event.preventDefault();back();return; }
    if (key === "Delete" && page === "slots" && slotMode === "load" && button.dataset.action === "slot") {
      event.preventDefault();active=Number(button.dataset.value);confirmation="delete";go("confirm");return;
    }
    const direction = {ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[key];
    if (key === "Enter" && page === "systems" && chartActive && button.classList.contains("star")) {
      event.preventDefault();jump();return;
    }
    if (key === "Enter" && page === "systems" && !chartActive && !button.closest(".tabs")) {
      event.preventDefault();chartActive=true;render(`star-${selectedStar}`);return;
    }
    if (!direction) return;
    event.preventDefault();
    const [x,y] = direction;
    if (chartActive) { moveStar(x,y);return; }
    if (page === "origin" && x) { gender=1-gender;render(`origin-${originIndex}`);return; }
    if (x && !choice && campaign && !["confirm","field","salvage"].includes(page)) {
      const current = tabs.findIndex(([id]) => id === (page === "launch" ? "home" : page));
      const next = tabs[(Math.max(0,current)+x+tabs.length)%tabs.length][0];
      openTab(next);return;
    }
    if (!y) return;
    const buttons = [...deck.querySelectorAll(".page button:not(:disabled), .title-list button:not(:disabled)")].filter(b => b.tabIndex !== -1);
    if (!buttons.length) return;
    const next = (buttons.indexOf(button)+y+buttons.length)%buttons.length;
    buttons[next].focus({preventScroll:true});
    if (buttons[next].isConnected) buttons[next].scrollIntoView({block:"nearest",inline:"nearest"});
  });

  new ResizeObserver(() => { deck.style.transform = `scale(${viewport.clientWidth/640})`; }).observe(viewport);
  render();
})();
