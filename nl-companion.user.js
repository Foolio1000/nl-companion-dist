// ==UserScript==
// @name         Nexus Legacy Companion
// @namespace    https://github.com/foolio1000/nl-companion
// @version      1.0.1
// @description  Badges that show what needs you in Nexus Legacy.
// @include      /^https:\/\/s\d+\.nexuslegacy\.space\//
// @run-at       document-start
// @grant        none
// @noframes
// @updateURL    https://raw.githubusercontent.com/Foolio1000/nl-companion-dist/main/nl-companion.user.js
// @downloadURL  https://raw.githubusercontent.com/Foolio1000/nl-companion-dist/main/nl-companion.user.js
// ==/UserScript==
"use strict";
const NLC_VERSION = "1.0.1";
"use strict";
(() => {
  // src/data/store.ts
  var CACHE_GUARD_MS = 3e4;
  var sureAt = (e) => e.fresh ? e.sentAt : e.sentAt - CACHE_GUARD_MS;
  var Store = class {
    entries = /* @__PURE__ */ new Map();
    wrote = /* @__PURE__ */ new Map();
    listeners = /* @__PURE__ */ new Set();
    get(key2) {
      return this.entries.get(key2);
    }
    data(key2) {
      return this.entries.get(key2)?.data;
    }
    /** Every entry whose key starts with a prefix, such as "stock:". */
    all(prefix) {
      const out = [];
      for (const [k, e] of this.entries) if (k.startsWith(prefix)) out.push([k, e]);
      return out;
    }
    /** Returns true when the copy was kept. */
    put(key2, entry) {
      const held = this.entries.get(key2);
      const wroteAt = this.wrote.get(key2);
      if (wroteAt !== void 0 && sureAt(entry) < wroteAt) return false;
      if (held && !isNewer(entry, held)) return false;
      this.entries.set(key2, entry);
      for (const fn of this.listeners) fn(key2);
      return true;
    }
    /** The player changed something this data depends on: older and cached copies are now out of date. */
    markWritten(key2, at) {
      this.wrote.set(key2, Math.max(at, this.wrote.get(key2) ?? 0));
    }
    /** Applies what the player just did to the copy we hold, before the game confirms it with a new one. */
    patch(key2, fn) {
      const e = this.entries.get(key2);
      if (!e) return;
      this.entries.set(key2, { ...e, data: fn(e.data) });
      for (const l of this.listeners) l(key2);
    }
    onChange(fn) {
      this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    }
    /** The computer's clock was put back: drops what claims to be from a time still to come. */
    clockBack(now) {
      for (const [k, e] of this.entries) if (e.sentAt > now) this.entries.delete(k);
      for (const [k, t] of this.wrote) if (t > now) this.wrote.set(k, now);
    }
    clear() {
      this.entries.clear();
      this.wrote.clear();
    }
    dump() {
      return [...this.entries];
    }
    /** When the player last changed each thing, for changes a cached reply could still miss. */
    writes(now) {
      return [...this.wrote].filter(([, t]) => t > now - CACHE_GUARD_MS);
    }
    /** Puts back what dump() and writes() gave, after a page reload. The game may have loaded some of it again already. */
    restore(rows, wrote = []) {
      const acted = new Map(this.wrote);
      for (const [k, t] of wrote) {
        this.wrote.set(k, Math.max(t, this.wrote.get(k) ?? 0));
        const e = this.entries.get(k);
        if (e && sureAt(e) < t) this.entries.delete(k);
      }
      for (const [k, e] of rows) {
        if (sureAt(e) < (acted.get(k) ?? -Infinity)) continue;
        const now = this.entries.get(k);
        if (!now || !isNewer(now, e)) this.entries.set(k, e);
      }
    }
  };
  function isNewer(next, held) {
    if (next.serverAt !== void 0 && held.serverAt !== void 0) {
      if (next.serverAt !== held.serverAt) return next.serverAt > held.serverAt;
      if (next.revision !== void 0 && held.revision !== void 0) return next.revision >= held.revision;
      return next.sentAt >= held.sentAt;
    }
    if (next.sentAt < held.sentAt) return false;
    if (held.fresh && !next.fresh && next.sentAt - held.sentAt < CACHE_GUARD_MS) return false;
    return true;
  }

  // src/data/table.ts
  var SAFETY_MS = 30 * 6e4;
  var MOON_SAFETY_MS = 2 * 36e5;
  var key = (kind, id) => `${kind}:${id}`;
  var pack = (r) => [r.kind === "moon" ? 1 : 0, r.id, r.name, r.produced, r.used, r.damaged, Object.entries(r.power).map(([k, p]) => [k, ...p]), (r.lab ? 1 : 0) + (r.yard ? 2 : 0), r.readAt, r.energyAt, r.queue, r.landsAt ?? 0, r.old === "all" ? 2 : r.old ? 1 : 0, r.oldAt ?? 0];
  function unpack(raw) {
    if (!Array.isArray(raw)) return null;
    const [kind, id, name, produced, used, damaged2, power, flags, readAt, energyAt, queue2, landsAt, old, oldAt] = raw;
    if (![id, produced, used, readAt, energyAt].every((x) => typeof x === "number") || !Array.isArray(power) || !Array.isArray(queue2)) return null;
    return {
      kind: kind ? "moon" : "planet",
      id,
      name: String(name ?? ""),
      produced,
      used,
      damaged: typeof damaged2 === "number" ? damaged2 : null,
      power: Object.fromEntries(power.filter(Array.isArray).map(([k, ...p]) => [String(k), p])),
      lab: !!(flags & 1),
      yard: !!(flags & 2),
      readAt,
      energyAt,
      queue: queue2.map(String),
      ...landsAt ? { landsAt } : {},
      ...old ? { old: old === 2 ? "all" : "energy", oldAt: Number(oldAt) || 0 } : {}
    };
  }
  function join(a, b) {
    const full = b.readAt > a.readAt || b.readAt === a.readAt && (b.oldAt ?? 0) > (a.oldAt ?? 0) ? b : a;
    const energy = b.energyAt > a.energyAt ? b : a;
    const out = { ...full, produced: energy.produced, used: energy.used, energyAt: energy.energyAt };
    delete out.old;
    delete out.oldAt;
    for (const x of [a, b]) if (x.old && x.oldAt > (x.old === "all" ? out.readAt : out.energyAt)) {
      out.old = out.old === "all" ? "all" : x.old;
      out.oldAt = Math.max(out.oldAt ?? 0, x.oldAt);
    }
    return out;
  }
  var named = (l) => l.filter((q) => q.key).map((q) => `${q.key}>${q.target}`);
  var PlanetTable = class {
    rows = /* @__PURE__ */ new Map();
    problem = null;
    name = null;
    lastSave = "";
    d;
    constructor(d) {
      this.d = d;
    }
    load(who) {
      this.name = `planets:${who}`;
      this.rows.clear();
      this.take(this.d.saved.read(this.name));
      for (const kind of ["place:", "energy:"]) for (const [k] of this.d.store.all(kind)) this.onData(k);
      this.d.changed();
    }
    /** The player signed out. */
    unload() {
      this.name = null;
      this.rows.clear();
    }
    /** Another tab saved the table. If it marked a row as out of date and this is the tab that reads, read it. */
    otherTab(name) {
      if (name !== this.name) return;
      this.take(this.d.saved.read(name));
      this.check();
      this.d.changed();
    }
    /** The computer's clock was ahead and has been put right: a time still to come says nothing about how new a row is. */
    inTime(row2) {
      const latest2 = this.d.now() + 6e4;
      if (row2.readAt > latest2) row2.readAt = 0;
      if (row2.energyAt > latest2) row2.energyAt = 0;
      if (row2.oldAt !== void 0 && row2.oldAt > latest2) row2.oldAt = this.d.now();
    }
    clockBack() {
      for (const r of this.rows.values()) this.inTime(r);
      this.save();
    }
    /** Joins the saved rows with ours, so two tabs can't undo each other. Places the player no longer has are left out. */
    take(raw) {
      const rows = raw?.rows;
      if (!Array.isArray(rows)) return;
      const known = new Set(this.places().map((p) => key(p.kind, p.id)));
      for (const packed of rows) {
        const row2 = unpack(packed);
        if (!row2) continue;
        this.inTime(row2);
        const k = key(row2.kind, row2.id);
        const mine = this.rows.get(k);
        if (mine) this.rows.set(k, join(mine, row2));
        else if (!known.size || known.has(k)) this.rows.set(k, row2);
      }
    }
    save() {
      if (!this.name) return;
      this.take(this.d.saved.read(this.name));
      const all = [...this.rows.values()].map(pack);
      const text = JSON.stringify(all);
      if (text === this.lastSave) return;
      this.lastSave = text;
      let r = this.d.saved.write(this.name, { v: 1, rows: all });
      this.problem = r === "saved" ? null : r;
      for (let n = Math.floor(all.length * 0.8); r === "too-big" && n > 0; n = Math.floor(n * 0.8)) r = this.d.saved.write(this.name, { v: 1, rows: [...all].sort((x, y) => Number(x[0]) - Number(y[0])).slice(0, n) });
    }
    /** The store has a new copy of something. */
    onData(k) {
      const what = k.split(":")[0];
      if (what === "place" || what === "energy") {
        const e = this.d.store.get(k);
        if (e) this.fill(e.data, e.sentAt, sureAt(e));
      } else if (k === "activity") this.compare();
      else if (k === "incoming") this.incoming();
    }
    /** `sure` is the moment the copy is certain to be true for, which decides if it settles a change. */
    fill(p, at, sure) {
      const k = key(p.kind, p.id);
      const held = this.rows.get(k);
      const full = p.damaged !== void 0 && p.power !== void 0;
      if (!full && !held) return;
      const places = this.places();
      if (!held && places.length && !places.some((x) => key(x.kind, x.id) === k)) return;
      if (held?.old && sure < held.oldAt) return;
      const row2 = held ? { ...held } : { kind: p.kind, id: p.id, name: "", produced: 0, used: 0, damaged: null, power: {}, lab: false, yard: false, readAt: 0, energyAt: 0, queue: this.queueNow(p.kind, p.id) };
      if (p.name) row2.name = p.name;
      if (at >= row2.energyAt) {
        row2.produced = p.produced;
        row2.used = p.used;
        row2.energyAt = at;
      }
      if (full && at >= row2.readAt) {
        row2.damaged = p.damaged;
        row2.power = p.power;
        row2.lab = !!p.lab;
        row2.yard = !!p.yard;
        row2.readAt = at;
        if (row2.landsAt !== void 0 && this.d.serverNow() > row2.landsAt) delete row2.landsAt;
      }
      if (row2.old && (full || row2.old === "energy")) {
        delete row2.old;
        delete row2.oldAt;
      }
      this.rows.set(k, row2);
      this.save();
      this.d.changed();
    }
    places() {
      return (this.d.store.data("activity") ?? []).flatMap((p) => [
        { kind: "planet", id: p.id, name: p.name, queue: named(p.build.items) },
        ...p.moons.map((m) => ({ kind: "moon", id: m.id, name: m.name, queue: named(m.build.items) }))
      ]);
    }
    queueNow(kind, id) {
      return this.places().find((p) => p.kind === kind && p.id === id)?.queue ?? [];
    }
    /** Something that left a building queue was finished or cancelled, so that planet's energy changed. */
    compare() {
      const now = this.places();
      if (!now.length) return;
      const have = new Set(now.map((p) => key(p.kind, p.id)));
      for (const k of this.rows.keys()) if (!have.has(k)) this.rows.delete(k);
      for (const p of now) {
        const row2 = this.rows.get(key(p.kind, p.id));
        if (!row2) {
          this.onData(`place:${p.kind}:${p.id}`);
          continue;
        }
        if (p.name) row2.name = p.name;
        const gone = row2.queue.filter((q) => !p.queue.includes(q)).map((q) => q.split(">")[0]);
        if (gone.length) this.mark(row2, gone.some((k) => row2.power[k] || k === "research_lab" || k.includes("shipyard")) ? "all" : "energy", this.d.now());
        row2.queue = p.queue;
      }
      this.save();
      this.check();
    }
    incoming() {
      for (const f of this.d.store.data("incoming") ?? []) {
        const row2 = this.rows.get(key(f.kind || "planet", f.id));
        if (row2 && f.at > this.d.serverNow()) row2.landsAt = Math.max(row2.landsAt ?? 0, f.at);
      }
      this.save();
    }
    mark(row2, what, at) {
      if ((what === "all" ? row2.readAt : row2.energyAt) > at + CACHE_GUARD_MS) return;
      row2.old = row2.old === "all" ? "all" : what;
      row2.oldAt = Math.max(row2.oldAt ?? 0, at);
    }
    /** Marks rows as out of date since `at`: all of them, or one. */
    markOld(what, at, kind, id) {
      for (const r of this.rows.values()) if (kind === void 0 || r.kind === kind && r.id === id) this.mark(r, what, at);
      this.save();
      this.check();
    }
    /** Asks for the rows that need it. Sends nothing itself: the reader does, within its limits. */
    check() {
      if (!this.name || !this.d.needed() || !this.d.mayRead()) return;
      const now = this.d.now();
      let landed = false;
      for (const p of this.places()) {
        const row2 = this.rows.get(key(p.kind, p.id));
        const full = `place:${p.kind}:${p.id}`;
        const path = `${p.kind}s/${p.id}`;
        if (!row2) {
          this.d.want(full, path, "table", 1);
          continue;
        }
        if (row2.landsAt !== void 0 && this.d.serverNow() > row2.landsAt + 5e3) {
          delete row2.landsAt;
          this.mark(row2, "all", now);
          landed = true;
        }
        if (row2.old === "all") this.d.want(full, path, "table", row2.oldAt);
        else if (row2.old === "energy") {
          if (p.kind === "planet") this.d.want(`energy:planet:${p.id}`, `${path}/resource-snapshot?verifyProduction=1`, "table", row2.oldAt);
          else this.d.want(full, path, "table", row2.oldAt);
        } else if (now - row2.readAt > (p.kind === "moon" ? MOON_SAFETY_MS : SAFETY_MS)) this.d.want(full, path, "check", row2.readAt + 1);
      }
      if (landed) this.save();
    }
    /** The energy building with this id, if it is one. */
    energyBuilding(kind, id, building) {
      for (const [k, p] of Object.entries(this.rows.get(key(kind, id))?.power ?? {})) if (p[2] === building) return { key: k, level: p[0] };
      return void 0;
    }
    /** The player just queued a repair here. The row is marked out of date next, and the full read that follows confirms it. */
    repairQueued(kind, id) {
      const r = this.rows.get(key(kind, id));
      if (r?.damaged) r.damaged--;
    }
    list(kind) {
      return [...this.rows.values()].filter((r) => r.kind === kind);
    }
    stop() {
      this.name = null;
    }
  };
  function shortfall(row2, queue2) {
    const gap = Math.round(row2.used - row2.produced);
    if (gap <= 0) return 0;
    let coming = 0;
    const best = {};
    for (const q of queue2) if (q.op !== "demolish" && q.op !== "repair") best[q.key] = Math.max(best[q.key] ?? 0, q.target);
    for (const [k, target] of Object.entries(best)) {
      const p = row2.power[k];
      if (p && target > p[0]) coming += (target - p[0]) * p[1];
    }
    return coming >= gap ? 0 : gap;
  }

  // src/badges/rules.ts
  var MINING_SHIPS = [["miner", "Mining Vessel"], ["gas_collector", "Gas Collector"], ["ice_drill", "Ice Drill"], ["excavator", "Excavator"]];
  var MAINTAINED = /* @__PURE__ */ new Set(["miner", "ice_drill"]);
  var RES_NAME = { ore: "Ore", silicates: "Silicates", hydrogen: "Hydrogen", alloys: "Alloys", cryoIce: "Cryo Ice", quantumDust: "Quantum Dust", plasmaCore: "Plasma Core", bioExtract: "Bio Extract", darkMatter: "Dark Matter", antimatter: "Antimatter" };
  var HOUR = 36e5;
  var DONE = /* @__PURE__ */ new Set(["completed", "cancelled", "failed", "destroyed", "lost", "returned"]);
  var OUTPOSTS_TAB = ".mining-tabs .mining-tab:nth-of-type(2)";
  var fleet = (tab2) => ({ path: `/fleet?tab=${tab2}` });
  var free = (q) => q.items.length === 0 && q.used === 0;
  var colonies = (c) => c.store.data("activity") ?? [];
  var moons = (c) => colonies(c).flatMap((p) => p.moons);
  var missions = (c) => c.store.data("missions")?.missions.filter((m) => !DONE.has(m.status));
  var ahead = (c, t) => t == null || t > c.now;
  var row = (c, kind, id) => c.rows[kind].find((r) => r.id === id);
  var many = (n, one2, more = `${one2}s`) => `${n} ${n === 1 ? one2 : more}`;
  function fullOf(s, now) {
    const hours = Math.max(0, now - s.asOf) / HOUR;
    return Object.keys(s.cap).filter((r) => {
      const cap = s.cap[r];
      return cap > 0 && (s.amount[r] ?? 0) + (s.rate[r] ?? 0) * hours >= cap - 0.5;
    });
  }
  function storage(c, kind, go2) {
    const names = /* @__PURE__ */ new Map();
    if (kind === "planet") for (const p of colonies(c)) names.set(p.id, p.name);
    if (kind === "moon") for (const m of moons(c)) names.set(m.id, m.name);
    if (kind === "outpost") for (const o of c.store.data("outposts") ?? []) names.set(o.id, o.name);
    return c.store.all(`stock:${kind}:`).flatMap(([, e]) => {
      const name = names.get(e.data.id);
      const full = name === void 0 ? [] : fullOf(e.data, c.now);
      return full.length ? [{ id: `${kind}${e.data.id}`, text: `Storage full: ${name}, ${full.map((r) => RES_NAME[r]).join(", ")}`, go: go2(e.data.id) }] : [];
    });
  }
  function damaged(c, maintenance) {
    return (c.store.data("ships") ?? []).flatMap((l) => {
      if (l.kind !== "planet" && l.kind !== "moon") return [];
      const n = l.ships.filter((s) => MAINTAINED.has(s.key) === maintenance).reduce((a, s) => a + s.damaged, 0);
      if (!n) return [];
      return [{ id: `${l.kind}${l.id}`, text: `${maintenance ? "Ship maintenance" : "Ship repairs"}: ${l.name}, ${many(n, "ship")}`, go: l.kind === "planet" ? { path: "/shipyard", planet: l.id } : moon(l.id, "fleet") }];
    });
  }
  var moon = (id, view) => ({ path: `/moons/${id}`, ...view ? { press: [`nav.moon-workspace-tabs button[aria-controls="moon-view-${view}"]`] } : {} });
  var outpost = (c, id) => {
    const at = (c.store.data("outposts") ?? []).findIndex((o) => o.id === id);
    return { path: "/mining", press: [OUTPOSTS_TAB, ...at >= 0 ? [`.outpost-selector-row .outpost-selector-btn:nth-of-type(${at + 1})`] : []] };
  };
  var REPORT_LINES = [
    ["battle", "reports", "Battle reports", "battleReports"],
    ["mining", "reports", "Mining reports with losses", "miningReports"],
    ["mine", "reports", "Minefield reports"],
    ["fieldScan", "reports", "Field scan reports"],
    ["swarmScout", "reports", "Swarm scout reports"],
    ["spy", "espionage", "Spy reports"],
    ["cyber", "espionage", "Cyber reports"],
    ["survey", "surveys", "Survey reports with losses", "surveyReports"],
    ["pirate", "pirates", "Pirate reports with losses", "pirateReports"]
  ];
  function reports(c) {
    const u = c.store.data("unread");
    if (!u) return [];
    return REPORT_LINES.flatMap(([kind, tab2, label, list2]) => {
      let ids;
      if (list2) {
        const held = c.store.data(list2);
        ids = u[kind] > 0 && held ? held.filter((r) => r.alert).map((r) => r.id) : [];
      } else ids = Array.from({ length: u[kind] }, (_, i) => i);
      return ids.map((i) => ({ id: `${kind}${i}`, text: label, group: label, go: fleet(tab2) }));
    });
  }
  var OUTPOST_MAX = 5;
  var OUTPOST_BUILDINGS = {
    extractor: { name: "Extractor", grow: 1.5, max: [5, 8] },
    shield: { name: "Shield", grow: 2, max: [3, 5] },
    turret: { name: "Turret", grow: 1.8, max: [3, 5] },
    dock: { name: "Dock", grow: 2, max: [2, 3] },
    storage: { name: "Storage", grow: 1.3, max: [5, 8] }
  };
  function upgrades(o, advanced) {
    const out = [];
    if (o.level > 0 && o.level < OUTPOST_MAX && o.ore >= 2e3 * o.level && o.silicates >= 1e3 * o.level) out.push(`level ${o.level + 1}`);
    for (const [key2, level] of Object.entries(o.buildings)) {
      const b = OUTPOST_BUILDINGS[key2] ?? OUTPOST_BUILDINGS[key2.split("_").find((p) => OUTPOST_BUILDINGS[p]) ?? ""];
      if (!b || level >= b.max[advanced ? 1 : 0]) continue;
      const f = b.grow ** level;
      if (o.ore >= Math.floor(2e3 * f) && o.silicates >= Math.floor(1e3 * f)) out.push(`${b.name} ${level + 1}`);
    }
    return out;
  }
  var BADGES = [
    {
      id: "station-attack",
      label: "Station attack",
      menu: "station",
      rank: 0,
      needs: ["alarms"],
      causes: (c) => (c.store.data("alarms") ?? []).filter((a) => ahead(c, a.at)).map((a) => ({ id: `${a.id}`, text: `Station attack: ${a.name || "your station"}`, until: a.at, go: { path: "/alliance/station-operations" } }))
    },
    { id: "storage", label: "Storage full", menu: "overview", rank: 1, needs: ["activity", "empire"], causes: (c) => storage(c, "planet", (id) => ({ path: "/overview", planet: id })) },
    {
      id: "build-idle",
      label: "Build idle",
      menu: "buildings",
      rank: 2,
      needs: ["activity"],
      causes: (c) => colonies(c).filter((p) => free(p.build)).map((p) => ({ id: `${p.id}`, text: `Build idle: ${p.name}`, go: { path: "/buildings", planet: p.id } }))
    },
    {
      id: "repairs",
      label: "Building repairs",
      menu: "buildings",
      rank: 3,
      needs: ["activity", "table"],
      causes: (c) => c.rows.planet.filter((r) => (r.damaged ?? 0) > 0).map((r) => ({ id: `${r.id}`, text: `Building repairs: ${r.name}, ${many(r.damaged, "building")}`, go: { path: "/overview", planet: r.id } }))
    },
    {
      id: "energy",
      label: "Negative energy",
      menu: "buildings",
      rank: 3,
      needs: ["activity", "table"],
      causes: (c) => colonies(c).flatMap((p) => {
        const r = row(c, "planet", p.id);
        const n = r ? shortfall(r, p.build.items) : 0;
        return n ? [{ id: `${p.id}`, text: `Negative energy: ${p.name}, ${n} short`, go: { path: "/buildings", planet: p.id } }] : [];
      })
    },
    {
      id: "research-idle",
      label: "Research idle",
      menu: "research",
      rank: 2,
      needs: ["activity", "table"],
      causes: (c) => colonies(c).filter((p) => p.researchEnds === null && row(c, "planet", p.id)?.lab).map((p) => ({ id: `${p.id}`, text: `Research idle: ${p.name}`, go: { path: "/research", planet: p.id } }))
    },
    {
      id: "artifacts",
      label: "Fewer than 3 active artifacts",
      menu: "research",
      rank: 5,
      needs: ["artifacts"],
      causes: (c) => {
        const a = c.store.data("artifacts");
        return a && a.active < 3 ? [{ id: "active", text: `Artifacts: ${a.active} of 3 active`, go: { path: "/research?branch=artifacts" } }] : [];
      }
    },
    {
      id: "study",
      label: "Artifact ready to study",
      menu: "research",
      rank: 5,
      needs: ["artifacts", "research"],
      causes: (c) => {
        const a = c.store.data("artifacts");
        const slots = c.store.data("research")?.study;
        if (!a || slots === void 0) return [];
        const n = Math.min(a.unknown, Math.max(0, slots - a.studying.length));
        return Array.from({ length: n }, (_, i) => ({ id: `${i}`, text: "Artifacts ready to study", group: "Artifacts ready to study", go: { path: "/research?branch=artifacts" } }));
      }
    },
    {
      id: "trader",
      label: "Trader summon ready",
      menu: "research",
      rank: 5,
      needs: ["trader"],
      causes: (c) => {
        const t = c.store.data("trader");
        return t && (t.next === null || t.next <= c.now) ? [{ id: "summon", text: "Trader: summon ready", go: { path: "/research?branch=recycling" } }] : [];
      }
    },
    {
      id: "yard-idle",
      label: "Shipyard idle",
      menu: "shipyard",
      rank: 2,
      needs: ["activity", "table"],
      causes: (c) => colonies(c).filter((p) => free(p.yard) && row(c, "planet", p.id)?.yard).map((p) => ({ id: `${p.id}`, text: `Shipyard idle: ${p.name}`, go: { path: "/shipyard", planet: p.id } }))
    },
    { id: "ship-repairs", label: "Ship repairs", menu: "shipyard", rank: 3, needs: ["ships"], causes: (c) => damaged(c, false) },
    { id: "ship-maintenance", label: "Ship maintenance", menu: "shipyard", rank: 3, needs: ["ships"], causes: (c) => damaged(c, true) },
    { id: "reports", label: "Unread reports, without routine ones", menu: "fleet", tab: (c) => c.go.path.split("tab=")[1] ?? "reports", rank: 6, needs: ["unread", "battleReports", "surveyReports", "pirateReports", "miningReports"], causes: reports },
    {
      id: "wormhole",
      label: "Wormhole run waiting",
      menu: "fleet",
      tab: "wormholes",
      rank: 1,
      needs: ["wormholeRuns"],
      causes: (c) => (c.store.data("wormholeRuns") ?? []).filter((r) => r.waiting).map((r) => ({ id: `${r.id}`, text: "Wormhole: run waiting for you", group: "Wormhole runs waiting for you", go: fleet("wormholes") }))
    },
    {
      id: "contracts",
      label: "Contracts to claim",
      menu: "fleet",
      tab: "pirates",
      rank: 5,
      needs: ["contracts"],
      causes: (c) => (c.store.data("contracts") ?? []).filter((b) => ahead(c, b.until)).map((b) => ({ id: `${b.id}`, text: "Contracts to claim", group: "Contracts to claim", until: b.until, go: fleet("pirates") }))
    },
    {
      id: "genesis",
      label: "Genesis bases",
      menu: "fleet",
      tab: "genesis",
      rank: 5,
      needs: ["bases"],
      causes: (c) => (c.store.data("bases")?.open ?? []).filter((b) => ahead(c, b.until)).map((b) => ({ id: `${b.id}`, text: `Genesis base: ${b.place || "found"}`, until: b.until, go: fleet("genesis") }))
    },
    {
      id: "genesis-reports",
      label: "New Genesis reports",
      menu: "fleet",
      tab: "genesis",
      rank: 6,
      needs: ["bases"],
      causes: (c) => c.genesisSeen === void 0 ? [] : (c.store.data("bases")?.reports ?? []).filter((t) => t > c.genesisSeen).map((t, i) => ({ id: `${t}-${i}`, text: "New Genesis reports", group: "New Genesis reports", go: fleet("genesis") }))
    },
    {
      id: "genesis-core",
      label: "Genesis Core signal or decision",
      menu: "fleet",
      tab: "genesis",
      rank: 1,
      needs: ["core"],
      causes: (c) => {
        const x = c.store.data("core");
        const out = [];
        if (x?.decision && ahead(c, x.decision.until)) out.push({ id: `d${x.decision.id}`, text: "Genesis Core: decision needed", until: x.decision.until, go: fleet("genesis") });
        if (x?.signal && ahead(c, x.signal.until)) out.push({ id: `s${x.signal.id}`, text: "Genesis Core: signal found", until: x.signal.until, go: fleet("genesis") });
        return out;
      }
    },
    {
      id: "xeno",
      label: "Xeno reports unread",
      menu: "fleet",
      tab: "xeno",
      rank: 6,
      needs: ["xeno"],
      causes: (c) => (c.store.data("xeno")?.unread ?? []).map((id) => ({ id: `${id}`, text: "Xeno reports", group: "Xeno reports", go: fleet("xeno") }))
    },
    {
      id: "dig",
      label: "Dig site ready",
      menu: "fleet",
      tab: "xeno",
      rank: 5,
      needs: ["xeno"],
      causes: (c) => {
        const s = c.store.data("xeno")?.site;
        return s && ahead(c, s.ends) ? [{ id: "site", text: `Dig site ready${s.place ? `: ${s.place}` : ""}`, until: s.ends, go: fleet("xeno") }] : [];
      }
    },
    {
      id: "expedition-slot",
      label: "Expedition slot open",
      menu: "fleet",
      tab: "expeditions",
      rank: 5,
      needs: ["missions"],
      causes: (c) => {
        const m = missions(c);
        const n = m ? Math.max(0, 2 - m.filter((x) => x.type === "expedition").length) : 0;
        return Array.from({ length: n }, (_, i) => ({ id: `${i}`, text: "Expedition slots open", group: "Expedition slots open", go: fleet("expeditions") }));
      }
    },
    {
      id: "patrol-slot",
      label: "Patrol slot open",
      menu: "fleet",
      tab: "patrol",
      rank: 5,
      needs: ["patrol"],
      causes: (c) => {
        const p = c.store.data("patrol");
        return Array.from({ length: p ? Math.max(0, p.total - p.used) : 0 }, (_, i) => ({ id: `${i}`, text: "Patrol slots open", group: "Patrol slots open", go: fleet("patrol") }));
      }
    },
    {
      id: "routes",
      label: "Route paused",
      menu: "fleet",
      rank: 5,
      needs: ["routes"],
      causes: (c) => (c.store.data("routes") ?? []).map((r) => ({ id: `${r.id}`, text: `Route paused: ${r.from} to ${r.to}`, go: { path: "/logistics" } }))
    },
    {
      id: "camps",
      label: "Pirate camps to attack",
      menu: "fleet",
      tab: "pirates",
      tabOnly: true,
      rank: 7,
      needs: ["camps", "missions"],
      causes: (c) => {
        const m = missions(c);
        return m ? (c.store.data("camps") ?? []).filter((x) => !m.some((y) => y.camp === x.id)).map((x) => ({ id: `${x.id}`, text: "Pirate camps to attack", group: "Pirate camps to attack", go: fleet("pirates") })) : [];
      }
    },
    {
      id: "wormholes",
      label: "Wormholes to explore",
      menu: "fleet",
      tab: "wormholes",
      tabOnly: true,
      rank: 7,
      needs: ["wormholes", "missions", "wormholeRuns"],
      causes: (c) => {
        const m = missions(c);
        const runs = c.store.data("wormholeRuns");
        return m && runs ? (c.store.data("wormholes") ?? []).filter((w) => ahead(c, w.ends) && !m.some((x) => x.wormhole === w.id) && !runs.some((r) => r.wormhole === w.id)).map((w) => ({ id: `${w.id}`, text: "Wormholes to explore", group: "Wormholes to explore", until: w.ends, go: fleet("wormholes") })) : [];
      }
    },
    {
      id: "surveys",
      label: "Anomalies and freight",
      menu: "fleet",
      tab: "surveys",
      tabOnly: true,
      rank: 7,
      needs: ["surveyWork", "missions"],
      causes: (c) => {
        const m = missions(c);
        if (!m) return [];
        return (c.store.data("surveyWork") ?? []).filter((s) => !m.some((x) => x.report === s.id)).flatMap((s) => [
          ...s.open !== void 0 && s.open > c.now ? [{ id: `a${s.id}`, text: "Anomalies to investigate", group: "Anomalies to investigate", until: s.open, go: fleet("surveys") }] : [],
          ...s.freight !== void 0 && s.freight > c.now ? [{ id: `f${s.id}`, text: "Freight to collect", group: "Freight to collect", until: s.freight, go: fleet("surveys") }] : []
        ]);
      }
    },
    {
      id: "debris",
      label: "Debris to collect",
      menu: "fleet",
      tab: "debris",
      tabOnly: true,
      grey: true,
      rank: 8,
      needs: ["debris", "missions"],
      causes: (c) => {
        const m = missions(c);
        return m ? (c.store.data("debris") ?? []).filter((d) => ahead(c, d.ends) && !m.some((x) => x.debris === d.id)).map((d) => ({ id: `${d.id}`, text: "Debris to collect", group: "Debris to collect", until: d.ends, go: fleet("debris") })) : [];
      }
    },
    {
      id: "moon-build",
      label: "Build idle on moons",
      menu: "moons",
      rank: 2,
      needs: ["activity"],
      causes: (c) => moons(c).filter((m) => free(m.build)).map((m) => ({ id: `${m.id}`, text: `Build idle: ${m.name}`, go: moon(m.id, "buildings") }))
    },
    {
      id: "moon-yard",
      label: "Moon Dockyard idle",
      menu: "moons",
      rank: 2,
      needs: ["activity", "table"],
      causes: (c) => moons(c).filter((m) => free(m.yard) && row(c, "moon", m.id)?.yard).map((m) => ({ id: `${m.id}`, text: `Moon Dockyard idle: ${m.name}`, go: moon(m.id, "fleet") }))
    },
    { id: "moon-storage", label: "Storage full on moons", menu: "moons", rank: 1, needs: ["activity", "empire"], causes: (c) => storage(c, "moon", (id) => moon(id)) },
    {
      id: "moon-energy",
      label: "Negative energy on moons",
      menu: "moons",
      rank: 3,
      needs: ["activity", "table"],
      causes: (c) => moons(c).flatMap((m) => {
        const r = row(c, "moon", m.id);
        const n = r ? shortfall(r, m.build.items) : 0;
        return n ? [{ id: `${m.id}`, text: `Negative energy: ${m.name}, ${n} short`, go: moon(m.id, "buildings") }] : [];
      })
    },
    {
      id: "relocate",
      label: "Outpost to relocate",
      menu: "outposts",
      rank: 4,
      needs: ["outposts"],
      causes: (c) => (c.store.data("outposts") ?? []).filter((o) => !o.moving && (o.drifting || o.remaining === null || o.remaining <= 0)).map((o) => ({ id: `${o.id}`, text: `Relocate: ${o.name}`, go: outpost(c, o.id) }))
    },
    {
      id: "outpost-upgrade",
      label: "Outpost upgrade ready",
      menu: "outposts",
      rank: 5,
      needs: ["outposts", "research"],
      causes: (c) => {
        const r = c.store.data("research");
        return r ? (c.store.data("outposts") ?? []).filter((o) => !o.busy && !o.moving).flatMap((o) => {
          const u = upgrades(o, r.outposts);
          return u.length ? [{ id: `${o.id}`, text: `Upgrade ready: ${o.name}, ${u.join(", ")}`, go: outpost(c, o.id) }] : [];
        }) : [];
      }
    },
    { id: "outpost-storage", label: "Outpost storage full", menu: "outposts", rank: 1, needs: ["outposts", "empire"], causes: (c) => storage(c, "outpost", (id) => outpost(c, id)) },
    {
      id: "perks",
      label: "Unspent perks",
      menu: "leader",
      rank: 5,
      needs: ["leader"],
      causes: (c) => Array.from({ length: c.store.data("leader")?.perks ?? 0 }, (_, i) => ({ id: `${i}`, text: "Perks to spend", group: "Perks to spend", go: { path: "/leadership", press: ["nav.leadership-tabs button:nth-of-type(2)"] } }))
    },
    {
      id: "crew",
      label: "Open crew slot",
      menu: "leader",
      rank: 5,
      needs: ["leader"],
      causes: (c) => {
        const l = c.store.data("leader");
        return Array.from({ length: l ? Math.max(0, l.slots - l.filled) : 0 }, (_, i) => ({ id: `${i}`, text: "Crew slots open", group: "Crew slots open", go: { path: "/leadership?tab=crew" } }));
      }
    },
    {
      id: "leader-idle",
      label: "Leader idle",
      menu: "leader",
      rank: 5,
      needs: ["leader"],
      causes: (c) => {
        const l = c.store.data("leader");
        return l?.idle && !l.capped ? [{ id: "idle", text: "Leader idle", go: fleet("missions") }] : [];
      }
    },
    {
      id: "messages",
      label: "Unread messages",
      menu: "messages",
      rank: 5,
      needs: ["msgCount", "msgSystem", "msgTalks"],
      causes: (c) => {
        const n = c.store.data("msgCount");
        if (!n) return [];
        const system = c.store.data("msgSystem") ?? [];
        const talks = (c.store.data("msgTalks") ?? []).flatMap((t) => Array.from({ length: t.unread }, (_, i) => ({ key: `${t.id}-${i}`, name: t.name })));
        const players = { path: "/messages", press: [".messages-tabs button.msg-tab:nth-of-type(1)"] };
        const notes = { path: "/messages", press: [".messages-tabs button.msg-tab:nth-of-type(2)"] };
        return [
          ...Array.from({ length: n.player }, (_, i) => {
            const t = talks[i]?.name ? `Player message: ${talks[i].name}` : "Player messages";
            return { id: `p${talks[i]?.key ?? i}`, text: t, group: t, go: players };
          }),
          ...Array.from({ length: n.system }, (_, i) => {
            const t = system[i]?.subject || "System messages";
            return { id: `s${system[i]?.id ?? i}`, text: t, group: t, go: notes };
          })
        ];
      }
    },
    {
      id: "idle-mining",
      label: "Idle mining ships",
      menu: "mining",
      rank: 5,
      needs: ["ships"],
      causes: (c) => {
        const places = c.store.data("ships");
        if (!places) return [];
        return MINING_SHIPS.flatMap(([key2, name]) => {
          const over = c.idle[key2];
          if (over === void 0) return [];
          const at = places.map((p) => ({ name: p.name, n: p.ships.filter((s) => s.key === key2).reduce((a, s) => a + s.qty, 0) })).filter((p) => p.n > 0).sort((a, b) => b.n - a.n);
          const n = at.reduce((a, p) => a + p.n, 0);
          return n > over ? [{ id: key2, text: `${n} idle: ${name}, ${at.slice(0, 3).map((p) => p.name).join(", ")}${at.length > 3 ? ` and ${at.length - 3} more` : ""}`, go: { path: "/mining" } }] : [];
        });
      }
    }
  ];

  // src/badges/board.ts
  var isOn = (b, s) => b.id === "idle-mining" ? Object.keys(s.idle).length > 0 : !s.off.includes(b.id);
  function needsOf(s, badges = BADGES) {
    return new Set(badges.filter((b) => isOn(b, s)).flatMap((b) => b.needs));
  }
  var urgent = (a, b) => a.badge.rank - b.badge.rank || (a.cause.until ?? Infinity) - (b.cause.until ?? Infinity) || 0;
  function workOut(ctx, s, badges = BADGES) {
    const board = { menu: /* @__PURE__ */ new Map(), tab: /* @__PURE__ */ new Map(), broken: /* @__PURE__ */ new Set(), sources: /* @__PURE__ */ new Set() };
    const add = (m, k, x) => {
      const l = m.get(k);
      if (l) l.push(x);
      else m.set(k, [x]);
    };
    for (const badge of badges) {
      if (!isOn(badge, s)) continue;
      let causes;
      try {
        causes = badge.causes(ctx);
      } catch (e) {
        board.broken.add(badge.id);
        console.warn("[Nexus Legacy Companion]", badge.id, e);
        continue;
      }
      if (causes.length) for (const n of badge.needs) board.sources.add(n);
      for (const cause of causes) {
        const x = { badge, cause };
        if (!badge.tabOnly) add(board.menu, badge.menu, x);
        const tab2 = typeof badge.tab === "function" ? badge.tab(cause) : badge.tab;
        if (tab2) add(board.tab, tab2, x);
      }
    }
    for (const l of [...board.menu.values(), ...board.tab.values()]) l.sort((a, b) => urgent(a, b) || 0);
    return board;
  }
  function linesOf(shown) {
    const lines = [];
    const seen = /* @__PURE__ */ new Map();
    for (const { badge, cause } of shown) {
      const k = cause.group ? `${badge.id}|${cause.group}` : void 0;
      const have = k ? seen.get(k) : void 0;
      if (have) {
        have.count++;
        continue;
      }
      const l = { text: cause.group ?? cause.text, go: cause.go, count: 1, ...cause.until != null ? { until: cause.until } : {} };
      if (k) seen.set(k, l);
      lines.push(l);
    }
    return lines;
  }

  // src/net/listener.ts
  function apiPath(url, base) {
    try {
      const u = new URL(url, base);
      if (u.origin !== new URL(base).origin || !u.pathname.startsWith("/api/")) return null;
      return { path: u.pathname.slice(5).replace(/\/$/, ""), query: u.search.slice(1) };
    } catch {
      return null;
    }
  }
  function parse(body) {
    if (typeof body !== "string") return body && typeof body === "object" ? body : void 0;
    try {
      return JSON.parse(body);
    } catch {
      return void 0;
    }
  }
  function readFrame(data) {
    if (typeof data !== "string" || !data.startsWith("42")) return null;
    const at = data.indexOf("[");
    if (at < 0) return null;
    const v = parse(data.slice(at));
    return Array.isArray(v) && typeof v[0] === "string" ? [v[0], v[1]] : null;
  }
  function listen(win2, hooks) {
    let on = true;
    const safely = (fn) => {
      if (!on) return;
      try {
        fn();
      } catch (e) {
        console.warn("[Nexus Legacy Companion]", e);
      }
    };
    const finish = (c, sentAt, doneAt, ok, body, sentBody) => {
      if (c.method === "GET") {
        if (!ok) hooks.onFailed(c.path);
        else hooks.later(() => safely(() => {
          const json = parse(body());
          if (json === void 0) hooks.onFailed(c.path);
          else hooks.onReply({ path: c.path, query: c.query, sentAt, fresh: c.fresh, json });
        }));
      } else if (ok) {
        hooks.later(() => safely(() => hooks.onWrite({ method: c.method, path: c.path, doneAt, body: parse(sentBody), reply: () => parse(body()) })));
      }
    };
    const X = win2.XMLHttpRequest.prototype;
    const { open, send, setRequestHeader } = X;
    const calls = /* @__PURE__ */ new WeakMap();
    const ourOpen = function(method, url, ...rest) {
      safely(() => {
        const path = apiPath(String(url), win2.location.href);
        const m = String(method).toUpperCase();
        if (path !== null && (m !== "GET" || hooks.wants(path.path))) calls.set(this, { method: m, ...path, fresh: false });
        else calls.delete(this);
      });
      return open.call(this, method, url, ...rest);
    };
    const ourHeader = function(name, value) {
      safely(() => {
        const c = calls.get(this);
        if (c && String(name).toLowerCase() === "x-bypass-read-cache") c.fresh = String(value) === "1";
      });
      return setRequestHeader.call(this, name, value);
    };
    const ourSend = function(body) {
      const c = calls.get(this);
      if (c) {
        safely(() => {
          const sentAt = hooks.now();
          if (c.method === "GET") hooks.onSent(c.path, sentAt);
          let doneAt = 0;
          const answered = () => {
            if (!doneAt && this.readyState >= 2) doneAt = hooks.now();
          };
          this.addEventListener("readystatechange", answered);
          this.addEventListener("loadend", () => safely(() => {
            this.removeEventListener("readystatechange", answered);
            if (calls.get(this) !== c) {
              if (c.method === "GET") hooks.onFailed(c.path);
              return;
            }
            const type = this.responseType;
            const readable = type === "" || type === "text" || type === "json";
            finish(c, sentAt, doneAt || hooks.now(), this.status >= 200 && this.status < 300 && readable, () => type === "json" ? this.response : this.responseText, body);
          }), { once: true });
        });
      }
      return send.call(this, body);
    };
    X.open = ourOpen;
    X.setRequestHeader = ourHeader;
    X.send = ourSend;
    const gameFetch = win2.fetch;
    const ourFetch = function(input, init) {
      const req = typeof input === "object" && "url" in input ? input : null;
      let copy = null;
      safely(() => {
        if (req && !init?.body && req.method !== "GET" && !req.bodyUsed && apiPath(req.url, win2.location.href)) copy = req.clone();
      });
      const p = gameFetch.call(win2, input, init);
      safely(() => {
        const at = apiPath(req ? req.url : String(input), win2.location.href);
        const method = (init?.method ?? req?.method ?? "GET").toUpperCase();
        if (at === null || method === "GET" && !hooks.wants(at.path)) return;
        const { path } = at;
        const headers = new Headers(init?.headers ?? req?.headers);
        const c = { method, ...at, fresh: headers.get("x-bypass-read-cache") === "1" };
        const sentAt = hooks.now();
        if (method === "GET") hooks.onSent(path, sentAt);
        p.then(async (res) => {
          const doneAt = hooks.now();
          const sent = init?.body ?? await copy?.text();
          const text = res.ok ? await res.clone().text() : "";
          safely(() => finish(c, sentAt, doneAt, res.ok, () => text, sent));
        }).catch(() => safely(() => {
          if (method === "GET") hooks.onFailed(path);
        }));
      });
      return p;
    };
    win2.fetch = ourFetch;
    const GameSocket = win2.WebSocket;
    const OurSocket = new Proxy(GameSocket, {
      construct(target, args, newTarget) {
        const ws = Reflect.construct(target, args, newTarget === OurSocket ? target : newTarget);
        safely(() => {
          ws.addEventListener("message", (e) => safely(() => {
            const f = readFrame(e.data);
            if (f) hooks.later(() => safely(() => hooks.onEvent(f[0], f[1])));
            else if (typeof e.data === "string" && /^40(\W|$)/.test(e.data)) hooks.onEvent("connect", void 0);
          }));
          ws.addEventListener("close", () => safely(() => hooks.onEvent("disconnect", void 0)));
        });
        return ws;
      }
    });
    win2.WebSocket = OurSocket;
    return () => {
      on = false;
      if (X.open === ourOpen) X.open = open;
      if (X.send === ourSend) X.send = send;
      if (X.setRequestHeader === ourHeader) X.setRequestHeader = setRequestHeader;
      if (win2.fetch === ourFetch) win2.fetch = gameFetch;
      if (win2.WebSocket === OurSocket) win2.WebSocket = GameSocket;
    };
  }

  // src/net/reader.ts
  var LIMITS = {
    /** Wait after the page opens, so the game's own requests go first. */
    startDelay: 4e3,
    /** Time between two of our reads. */
    spacing: 1e3,
    /** Time between two planet table reads. */
    tableSpacing: 6e3,
    /** The same address is read at most once in this time. */
    sameAddress: 6e4,
    /** The same address, when the reason is a passing event and not something the player did. */
    sameAddressEvent: 10 * 6e4,
    perHour: 40,
    /** How many of those the planet table may use, so a large empire can't keep other badges waiting. */
    tablePerHour: 25,
    /** Past its first few reads, the table must leave this many of the hour's reads free for everything else. */
    tableLeaves: 10,
    tableAlways: 10,
    /** How many are kept back for the player's own actions. */
    keptForActions: 4,
    /** Wait for the game to read it by itself after an event or a player's action. */
    letGameGoFirst: 2500,
    backoffMin: 3e4,
    backoffMax: 10 * 6e4,
    /** The wait after an address has failed three times. It doubles up to the second number. */
    failWait: 10 * 6e4,
    failWaitMax: 60 * 6e4,
    /** Give up on an answer after this long. */
    timeout: 2e4
  };
  var HOUR2 = 36e5;
  var PRIORITY = { action: 0, start: 1, time: 2, event: 3, back: 4, table: 5, check: 6 };
  var forTable = (r) => PRIORITY[r] >= PRIORITY.table;
  function readLogOf(raw) {
    const r = raw;
    const p = r?.pause;
    return {
      reads: Array.isArray(r?.reads) ? r.reads.filter((x) => Array.isArray(x) && typeof x[0] === "number" && typeof x[1] === "string") : [],
      pause: p && typeof p.until === "number" && typeof p.count === "number" && typeof p.at === "number" ? { until: p.until, count: p.count, at: p.at } : { until: 0, count: 0, at: 0 }
    };
  }
  var Reader = class {
    queue = /* @__PURE__ */ new Map();
    /** The one being sent now. */
    flying = null;
    log = readLogOf(void 0);
    /** Addresses that failed: how often in a row, and when they may be tried again. */
    fails = /* @__PURE__ */ new Map();
    timer = null;
    order = 0;
    refusedHere = /* @__PURE__ */ new Map();
    /** When this tab last read each address. Another tab's read doesn't bring the data here. */
    mine = /* @__PURE__ */ new Map();
    stopped = false;
    /** Goes up when the player changes, so an answer meant for the last one is dropped. */
    visit = 0;
    d;
    constructor(d) {
      this.d = d;
    }
    want(w) {
      if (this.stopped || this.refused(w.key)) return;
      const have = this.d.copyFrom(w.key);
      if (have !== void 0 && have >= w.after) return;
      const wait = w.reason === "start" || forTable(w.reason) ? 0 : LIMITS.letGameGoFirst;
      const q = this.queue.get(w.key);
      if (q && q.after >= w.after && PRIORITY[q.reason] <= PRIORITY[w.reason]) return;
      const next = { ...w, notBefore: this.d.now() + wait, order: q?.order ?? this.order++ };
      if (q) {
        next.after = Math.max(q.after, w.after);
        if (PRIORITY[q.reason] < PRIORITY[w.reason]) next.reason = q.reason;
        if (q.after >= w.after) next.notBefore = Math.min(q.notBefore, next.notBefore);
      }
      this.queue.set(w.key, next);
      this.plan();
    }
    /** Call when the tab is shown again, or when a badge is switched on. */
    wake() {
      this.plan();
    }
    /** The connection is back: what failed while it was gone may be tried again. */
    reconnected() {
      this.fails.clear();
      this.plan();
    }
    stop() {
      this.stopped = true;
      this.queue.clear();
      this.d.clearTimer(this.timer);
    }
    forget() {
      this.visit++;
      this.queue.clear();
      this.refusedHere.clear();
      this.fails.clear();
      this.mine.clear();
    }
    /** The game refused this address twice, so 1.0 doesn't ask again on this visit. */
    refused(key2) {
      return (this.refusedHere.get(key2) ?? 0) >= 2;
    }
    /** Reads still to be done, the one on its way included. */
    waiting() {
      return [...this.queue.values(), ...this.flying ? [this.flying] : []].map(({ key: key2, path, reason, after }) => ({ key: key2, path, reason, after }));
    }
    /** Joins what the other tabs saved with what this one knows, which also covers a full storage. */
    refresh(now) {
      const other = readLogOf(this.d.loadLog());
      const all = new Map([...this.log.reads, ...other.reads].map((r) => [`${r[0]} ${r[1]}`, r]));
      const fair = (p) => p.at <= now + 6e4 && p.until <= now + LIMITS.backoffMax + 6e4 ? p : { until: 0, count: 0, at: 0 };
      const [theirs, ours] = [fair(other.pause), fair(this.log.pause)];
      this.log = {
        reads: [...all.values()].filter(([t]) => t > now - HOUR2 && t <= now + 6e4).sort((a, b) => a[0] - b[0]),
        pause: theirs.at > ours.at ? theirs : ours
      };
    }
    readyAt(q) {
      let at = Math.max(
        q.notBefore,
        this.log.pause.until,
        this.fails.get(q.key)?.until ?? 0,
        this.hourReady(q.reason),
        q.reason === "event" ? (this.mine.get(q.key) ?? -Infinity) + LIMITS.sameAddressEvent : 0
      );
      for (const [t, key2, table] of this.log.reads) at = Math.max(at, t + (key2 === q.key ? LIMITS.sameAddress : table && forTable(q.reason) ? LIMITS.tableSpacing : LIMITS.spacing));
      return at;
    }
    /** When the hour has room for a read with this reason. */
    hourReady(reason) {
      const room = (times, most) => times.length < most ? 0 : times[times.length - most] + HOUR2;
      const all = this.log.reads.map((r) => r[0]);
      if (reason === "action") return room(all, LIMITS.perHour);
      const open = room(all, LIMITS.perHour - LIMITS.keptForActions);
      if (!forTable(reason)) return open;
      const table = this.log.reads.filter((r) => r[2]).map((r) => r[0]);
      const more = Math.max(room(all, LIMITS.perHour - LIMITS.tableLeaves), room(table, LIMITS.tablePerHour));
      return Math.max(open, Math.min(more, room(table, LIMITS.tableAlways)));
    }
    plan() {
      this.d.clearTimer(this.timer);
      this.timer = null;
      if (this.stopped || this.flying || !this.queue.size || !this.d.visible()) return;
      const now = this.d.now();
      this.refresh(now);
      let at = Infinity;
      for (const q of this.queue.values()) at = Math.min(at, this.readyAt(q));
      this.timer = this.d.setTimer(() => void this.pump(), Math.max(0, at - now));
    }
    async pump() {
      this.timer = null;
      if (this.stopped || this.flying || !this.d.visible()) return;
      const now = this.d.now();
      this.refresh(now);
      for (const [k, q2] of this.queue) {
        const have = this.d.copyFrom(k);
        if (have !== void 0 && have >= q2.after || !this.d.stillNeeded(k)) this.queue.delete(k);
        else if (q2.notBefore <= now && this.d.gameIsReading(k)) q2.notBefore = now + 1e3;
      }
      const ready = [...this.queue.values()].filter((q2) => this.readyAt(q2) <= now).sort((a, b) => PRIORITY[a.reason] - PRIORITY[b.reason] || a.order - b.order);
      const q = ready[0];
      if (!q) return this.plan();
      this.queue.delete(q.key);
      this.flying = q;
      this.mine.set(q.key, now);
      this.log.reads.push([now, q.key, forTable(q.reason) ? 1 : 0]);
      this.d.saveLog(this.log);
      const visit = this.visit;
      let status = 0;
      try {
        status = await this.d.send(q.path, q.reason !== "start" || q.after > 1);
      } catch {
        status = 0;
      }
      this.flying = null;
      if (this.stopped) return;
      if (visit === this.visit) this.done(q, status);
      else this.plan();
    }
    done(q, status) {
      const now = this.d.now();
      this.refresh(now);
      const { pause } = this.log;
      let again = false;
      if (status === 429 || status === 403) {
        if (status === 403) this.refusedHere.set(q.key, (this.refusedHere.get(q.key) ?? 0) + 1);
        this.log.pause = { until: now + Math.min(LIMITS.backoffMin * 2 ** pause.count, LIMITS.backoffMax), count: pause.count + 1, at: now };
        this.d.saveLog(this.log);
        again = !this.refused(q.key);
      } else {
        const ok = status >= 200 && status < 300;
        if (ok) {
          this.refusedHere.delete(q.key);
          if (pause.count) {
            this.log.pause = { until: 0, count: 0, at: now };
            this.d.saveLog(this.log);
          }
        }
        const have = this.d.copyFrom(q.key);
        if (ok && have !== void 0 && have >= q.after) this.fails.delete(q.key);
        else {
          const n = (this.fails.get(q.key)?.n ?? 0) + 1;
          this.fails.set(q.key, { n, until: n < 3 ? 0 : now + Math.min(LIMITS.failWait * 2 ** (n - 3), LIMITS.failWaitMax) });
          again = true;
        }
      }
      if (again && !this.queue.has(q.key)) this.queue.set(q.key, q);
      this.plan();
    }
  };

  // src/data/events.ts
  var E = {
    building_complete: { soon: ["activity"] },
    moon_building_complete: { soon: ["activity"] },
    outpost_building_complete: { soon: ["outposts"] },
    shipyard_complete: { soon: ["activity"], slow: ["ships"] },
    moon_shipyard_complete: { soon: ["activity"], slow: ["ships"] },
    research_complete: { soon: ["activity"], slow: ["research"], energy: true },
    production_rates_updated: { slow: ["empire"], energy: true },
    timers_accelerated: { soon: ["activity", "missions"] },
    new_message: { soon: ["msgCount"] },
    station_capture_digest: { soon: ["msgCount"] },
    wormhole_encounter_resolved: { soon: ["wormholeRuns"] },
    wormhole_run_completed: { soon: ["wormholeRuns", "unread", "missions"] },
    survey_complete: { soon: ["unread", "missions"] },
    investigation_complete: { soon: ["unread", "missions"] },
    expedition_complete: { soon: ["unread", "missions"] },
    patrol_complete: { soon: ["missions", "patrol"] },
    garrison_arrived: { soon: ["missions"], slow: ["ships"] },
    mining_pirate_raid: { soon: ["unread", "missions"] },
    artifact_activated: { soon: ["artifacts"], energy: true },
    artifact_expired: { soon: ["artifacts"], energy: true },
    artifact_study_complete: { soon: ["artifacts"] },
    xeno_survey_complete: { soon: ["xeno"] },
    station_capture_alarm: { soon: ["alarms"] },
    station_captured: { soon: ["alarms"] },
    outpost_defense_arrived: { soon: ["outposts"] },
    merchant_contract_progress: { slow: ["contracts"] }
  };
  function effectOf(name, payload) {
    if (name !== "fleet_update") return E[name];
    const soon = ["missions"];
    const slow = ["ships", "empire"];
    const type = String(payload?.type ?? "");
    const event = String(payload?.event ?? "");
    if (event === "reports_created" || event === "arrived" || event === "returned") soon.push("unread");
    if (type.startsWith("wormhole")) soon.push("wormholeRuns");
    if (type.startsWith("xeno")) soon.push("xeno");
    if (type.startsWith("rogue")) soon.push("bases");
    if (type.startsWith("genesis_core")) soon.push("core");
    if (type.includes("patrol")) soon.push("patrol");
    if (type.includes("pirates") || event === "pirate_assault_complete") soon.push("contracts");
    return { soon, slow };
  }

  // src/data/types.ts
  var RES = ["ore", "silicates", "hydrogen", "alloys", "cryoIce", "quantumDust", "plasmaCore", "bioExtract", "darkMatter", "antimatter"];
  var RARE = /* @__PURE__ */ new Set(["cryoIce", "quantumDust", "plasmaCore", "bioExtract", "darkMatter", "antimatter"]);

  // src/data/routes.ts
  var num = (v) => typeof v === "number" && Number.isFinite(v) ? v : Number(v) || 0;
  var time = (v) => {
    if (typeof v !== "string" && typeof v !== "number") return void 0;
    const t = typeof v === "number" ? v : Date.parse(v);
    return Number.isFinite(t) ? t : void 0;
  };
  var list = (v) => Array.isArray(v) ? v : [];
  var camel = (k) => k.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
  var one = (name, data, serverAt) => [{ key: name, data, ...serverAt !== void 0 ? { serverAt } : {} }];
  function queue(single, many2, used) {
    const rows = list(many2).length ? list(many2) : single ? [single] : [];
    return {
      items: rows.map((r) => ({ key: String(r?.key ?? ""), target: num(r?.targetLevel), ends: time(r?.endsAt) ?? null, op: String(r?.operation ?? "") })),
      used: num(used?.used)
    };
  }
  function colony(p) {
    return {
      id: num(p.planetId),
      name: String(p.planetName ?? ""),
      build: queue(p.buildingQueue, p.buildingQueues, p.buildQueue),
      yard: queue(p.shipyardQueue, p.shipyardQueues, null),
      ..."research" in p ? { researchEnds: p.research ? time(p.research.endsAt) ?? Number.MAX_SAFE_INTEGER : null } : {},
      moons: list(p.moons).map((m) => ({
        id: num(m.id),
        name: String(m.name ?? ""),
        build: queue(m.buildingQueue, m.buildingQueues, m.buildQueue),
        yard: queue(m.shipyardQueue, m.shipyardQueues, null)
      }))
    };
  }
  function snapshotPieces(json) {
    const out = [];
    for (const s of [json?.resourceSnapshot, ...list(json?.resourceSnapshots)]) {
      const kind = s?.locationType;
      if (!s || !s.resources || !s.storage || kind !== "planet" && kind !== "moon" && kind !== "outpost") continue;
      const serverAt = time(s.serverNow);
      const asOf = time(s.resourcesUpdatedAt) ?? serverAt;
      if (asOf === void 0) continue;
      const mult = s.productionMultiplier == null ? 1 : Math.max(0, num(s.productionMultiplier));
      const stock = { kind, id: num(s.locationId), asOf, amount: {}, rate: {}, cap: {} };
      for (const r of RES) {
        if (s.resources[r] == null) continue;
        stock.amount[r] = num(s.resources[r]);
        stock.rate[r] = num(s.productionRates?.[r]) * mult;
        const cap = s.storage[r] ?? (RARE.has(r) ? s.storage.rare : void 0);
        if (cap != null) stock.cap[r] = num(cap);
      }
      out.push({ key: `stock:${kind}:${stock.id}`, data: stock, ...serverAt !== void 0 ? { serverAt } : {}, ...s.revision != null ? { revision: num(s.revision) } : {} });
    }
    return out;
  }
  function energyPiece(json) {
    const s = json?.resourceSnapshot;
    if (!s?.energy || s.locationType !== "planet" && s.locationType !== "moon") return [];
    const serverAt = time(s.serverNow);
    const d = { kind: s.locationType, id: num(s.locationId), produced: num(s.energy.produced), used: num(s.energy.consumed) };
    return [{ key: `energy:${d.kind}:${d.id}`, data: d, ...serverAt !== void 0 ? { serverAt } : {} }];
  }
  function placePieces(json, kind, id) {
    const p = json?.[kind] ?? json;
    const list_ = p?.buildings ?? json?.buildings;
    if (!p || !Array.isArray(list_)) return [];
    const e = json?.resourceSnapshot?.energy;
    if (!e && p.energyProduced == null) return [];
    const power = {};
    let damaged2 = 0;
    let lab = false;
    let yard = false;
    for (const b of list_) {
      const def = b.definition ?? b;
      if (num(b.level) > 0) {
        const k = String(def.key ?? b.key ?? b.buildingKey);
        if (k === "research_lab") lab = true;
        if (/shipyard/.test(k)) yard = true;
      }
      const per = num(def.energyPerLevel ?? b.energyPerLevel);
      if (per > 0) power[String(def.key ?? b.key ?? b.buildingKey)] = [num(b.level), per, num(b.id)];
      const repairing = ["pending", "in_progress", "paused"].includes(String(b.repairQueueStatus)) || b.queueKind === "repair" || !!b.defenseRepair;
      if (num(b.damagePercent) > 0 && !repairing && !b.isUpgrading) damaged2++;
    }
    const d = { kind, id, name: String(p.name ?? ""), produced: num(e?.produced ?? p.energyProduced), used: num(e?.consumed ?? p.energyConsumed), damaged: damaged2, power, lab, yard };
    const serverAt = time(json?.resourceSnapshot?.serverNow);
    return [{ key: `place:${kind}:${id}`, data: d, ...serverAt !== void 0 ? { serverAt } : {} }];
  }
  function empireStock(kind, row2, asOf) {
    const mult = row2.productionMultiplier == null ? 1 : Math.max(0, num(row2.productionMultiplier));
    const stock = { kind, id: num(row2.id), name: String(row2.name ?? ""), asOf, amount: {}, rate: {}, cap: {} };
    for (const r of RES) {
      if (row2[r] == null) continue;
      stock.amount[r] = num(row2[r]);
      stock.rate[r] = num(row2[`${r}Rate`]) * mult;
      const cap = RARE.has(r) ? row2.rareResourceStorage ?? row2.rareStorage : row2[`${r}Storage`] ?? row2.storage ?? row2.basicStorage;
      if (cap != null) stock.cap[r] = num(cap);
    }
    return { key: `stock:${kind}:${stock.id}`, data: stock, serverAt: asOf };
  }
  function anyLoss(v) {
    if (Array.isArray(v)) return v.some((r) => r && typeof r === "object" ? num(r.lost ?? r.destroyed ?? r.quantity ?? 1) > 0 : !!r);
    if (v && typeof v === "object") return Object.entries(v).some(([k, x]) => !k.startsWith("_") && num(x) > 0);
    return false;
  }
  var reports2 = (alert, when = () => true) => (json, name) => one(name, list(json?.reports).filter((r) => !r.isRead && when(r)).map((r) => ({ id: num(r.id), alert: alert(r) })));
  var surveyReports = reports2((r) => anyLoss(r.shipsLost));
  var pirateReports = reports2((r) => r.outcome != null && r.outcome !== "attacker_won" || anyLoss(r.attackerLosses) || anyLoss(r.shipsLost) || anyLoss(r.cargoLost) || anyLoss(r.cargoStolen));
  var miningReports = reports2((r) => r.reportType !== "delivery" && (r.combatOutcome != null && r.combatOutcome !== "defender_won" || anyLoss(r.shipsLost) || anyLoss(r.cargoStolen)));
  var battleReports = reports2((r) => !(r.defenderId == null && r.planetId == null && r.moonId == null));
  function leaderPart(j) {
    const v = j?.vessel;
    return {
      ...v && typeof v === "object" ? {
        perks: num(v.unspentTalentPoints),
        slots: 1 + Math.floor(num(v.level)),
        idle: v.status === "ready" && !v.assignedMissionId && !v.travelEndsAt && !v.recoveryEndsAt
      } : {},
      ...Array.isArray(j?.modules) ? { filled: j.modules.filter((m) => /^crew_[1-9]\d*$/.test(String(m.slot)) && m.equipped).length } : {}
    };
  }
  var ROUTES = [
    { name: "me", path: /^auth\/me$/, read: "auth/me", pick: (j) => {
      const u = j?.user ?? j;
      return u?.id == null ? [] : one("me", { id: num(u.id), commandCenter: u.commandCenterActive !== false });
    } },
    {
      name: "activity",
      path: /^planets\/activity-summary$/,
      read: "planets/activity-summary",
      pick: (j) => Array.isArray(j?.planets) ? one("activity", j.planets.map(colony)) : []
    },
    {
      name: "empire",
      path: /^command-center\/empire-resources$/,
      read: "command-center/empire-resources",
      pick: (j) => {
        const at = time(j?.serverNow);
        if (at === void 0) return [];
        return [
          ...one("empire", true, at),
          ...list(j.planets).map((r) => empireStock("planet", r, at)),
          ...list(j.moons).map((r) => empireStock("moon", r, at)),
          ...list(j.outposts).map((r) => empireStock("outpost", r, at))
        ];
      }
    },
    {
      name: "ships",
      path: /^command-center\/fleet-overview$/,
      read: "command-center/fleet-overview",
      pick: (j) => Array.isArray(j?.locations) ? one("ships", j.locations.map((l) => ({
        kind: String(l.type),
        id: num(l.id),
        name: String(l.name ?? ""),
        ships: list(l.ships).map((s) => ({ key: String(s.shipKey), def: num(s.shipDefId), name: String(s.shipName ?? s.shipKey), qty: num(s.quantity), damaged: num(s.damagedQuantity) }))
      })), time(j.generatedAt)) : []
    },
    {
      name: "missions",
      path: /^fleet\/missions$/,
      read: "fleet/missions",
      pick: (j) => {
        if (!Array.isArray(j?.missions)) return [];
        const data = {
          maxSlots: num(j.maxFleetSlots),
          missions: j.missions.map((m) => {
            const p = m.raidParams ?? {};
            const out = {
              id: num(m.id),
              type: String(m.missionType),
              status: String(m.status),
              route: m.logisticsRouteId != null,
              ships: list(m.fleetComposition).map((s) => ({ key: String(s.shipKey ?? ""), qty: num(s.quantity) }))
            };
            if (p.campId != null) out.camp = num(p.campId);
            if (p.reportId != null) out.report = num(p.reportId);
            if (p.debrisId != null) out.debris = num(p.debrisId);
            if (p.wormholeId != null) out.wormhole = num(p.wormholeId);
            const a = time(m.arrivesAt);
            if (a !== void 0) out.arrivesAt = a;
            const r = time(m.returnArrivesAt);
            if (r !== void 0) out.returnsAt = r;
            return out;
          })
        };
        return one("missions", data);
      }
    },
    {
      name: "outposts",
      path: /^outposts$/,
      read: "outposts",
      pick: (j) => Array.isArray(j?.outposts) ? [...one("outposts", j.outposts.map((o) => ({
        id: num(o.id),
        name: String(o.name ?? ""),
        level: num(o.level),
        busy: !!o.isConstructing || o.constructionType != null,
        moving: !!o.isRelocating,
        drifting: !!o.isDrifting,
        remaining: o.asteroidField ? num(o.asteroidField.remainingResources) : null,
        ore: num(o.ore),
        silicates: num(o.silicates),
        buildings: Object.fromEntries(list(o.buildings).map((b) => [String(b.buildingKey), num(b.level)]))
      }))), ...snapshotPieces(j)] : []
    },
    { name: "planet", path: /^planets\/(\d+)$/, pick: (j, m) => [...snapshotPieces(j), ...energyPiece(j), ...placePieces(j, "planet", num(m[1]))] },
    { name: "planetSmall", path: /^planets\/(\d+)\/(?:resource-snapshot|fleet)$/, pick: (j) => [...snapshotPieces(j), ...energyPiece(j)] },
    { name: "moon", path: /^moons\/(\d+)$/, pick: (j, m) => [...snapshotPieces(j), ...energyPiece(j), ...placePieces(j, "moon", num(m[1]))] },
    { name: "moonSmall", path: /^moons\/(\d+)\/fleet$/, pick: (j) => snapshotPieces(j) },
    {
      name: "incoming",
      path: /^fleet\/incoming$/,
      pick: (j) => Array.isArray(j?.incoming) ? one("incoming", j.incoming.flatMap((f) => {
        const at = time(f.arrivesAt);
        const kind = String(f.targetType ?? (f.targetPlanetId != null ? "planet" : f.targetMoonId != null ? "moon" : ""));
        const id = num(f.targetPlanetId ?? f.targetMoonId ?? f.targetId);
        return at !== void 0 && id ? [{ kind, id, at }] : [];
      })) : []
    },
    { name: "msgCount", path: /^messages\/unread-count$/, read: "messages/unread-count", pick: (j) => j?.count == null ? [] : one("msgCount", { total: num(j.count), system: num(j.systemCount), player: num(j.playerCount ?? num(j.count) - num(j.systemCount)) }) },
    { name: "msgSystem", path: /^messages\/system$/, read: "messages/system?page=1", pick: (j) => Array.isArray(j?.notifications) ? one("msgSystem", j.notifications.filter((n) => !n.isRead).map((n) => ({ id: num(n.id), subject: String(n.subject ?? "") }))) : [] },
    { name: "msgTalks", path: /^messages\/conversations$/, read: "messages/conversations", pick: (j) => Array.isArray(j?.conversations) ? one("msgTalks", j.conversations.filter((c) => num(c.unreadCount) > 0).map((c) => ({ id: num(c.id), name: String(c.otherUsername ?? ""), unread: num(c.unreadCount) }))) : [] },
    {
      name: "unread",
      path: /^fleet\/report-unread-summary$/,
      read: "fleet/report-unread-summary",
      pick: (j) => {
        const c = j?.counts;
        if (!c) return [];
        const u = { battle: num(c.battle), spy: num(c.spy), fieldScan: num(c.fieldScan), cyber: num(c.cyber), pirate: num(c.pirate), mining: num(c.mining), mine: num(c.mine), expedition: num(c.expedition), survey: num(c.survey), wormhole: num(c.wormhole), swarmScout: num(c.swarmScout) };
        return one("unread", u);
      }
    },
    {
      name: "surveyReports",
      path: /^fleet\/survey-reports$/,
      read: "fleet/survey-reports",
      pick: (j) => Array.isArray(j?.reports) ? [...surveyReports(j, "surveyReports"), ...one("surveyWork", j.reports.flatMap((r) => {
        const open = !r.investigated && r.eventType !== "nothing" ? time(r.anomalyExpiresAt) : void 0;
        const freight = anyLoss(r.uncollectedLoot) ? time(r.salvageExpiresAt) : void 0;
        return open !== void 0 || freight !== void 0 ? [{ id: num(r.id), place: String(r.systemName ?? ""), ...open !== void 0 ? { open } : {}, ...freight !== void 0 ? { freight } : {} }] : [];
      }))] : []
    },
    { name: "pirateReports", path: /^fleet\/pirate-reports$/, read: "fleet/pirate-reports", pick: (j) => Array.isArray(j?.reports) ? pirateReports(j, "pirateReports") : [] },
    { name: "miningReports", path: /^fleet\/mining-reports$/, read: "fleet/mining-reports", pick: (j) => Array.isArray(j?.reports) ? miningReports(j, "miningReports") : [] },
    { name: "battleReports", path: /^fleet\/reports$/, read: "fleet/reports", pick: (j) => Array.isArray(j?.reports) ? battleReports(j, "battleReports") : [] },
    {
      name: "wormholeRuns",
      path: /^fleet\/wormhole-runs$/,
      read: "fleet/wormhole-runs",
      pick: (j) => Array.isArray(j?.runs) ? one("wormholeRuns", j.runs.map((r) => ({
        id: num(r.id),
        wormhole: num(r.wormholeId),
        waiting: r.questKey ? /^encounter_[1-4]_choice$/.test(String(r.questState?.phase ?? "")) : r.status === "inside" && num(r.currentEncounter) < num(r.totalEncounters) && !r.nextEncounterAt
      }))) : []
    },
    { name: "wormholes", path: /^fleet\/wormholes$/, pick: (j) => Array.isArray(j?.wormholes) ? one("wormholes", j.wormholes.filter((w) => !w.isCollapsed).map((w) => ({ id: num(w.id), ends: time(w.expiresAt) ?? null }))) : [] },
    { name: "camps", path: /^fleet\/pirate-camps$/, pick: (j) => Array.isArray(j?.camps) ? one("camps", j.camps.filter((c) => !c.destroyedAt).map((c) => ({ id: num(c.id), name: String(c.name ?? "") }))) : [] },
    { name: "debris", path: /^fleet\/system-debris$/, pick: (j) => Array.isArray(j?.debris) ? one("debris", j.debris.map((d) => ({ id: num(d.id), place: String(d.systemName ?? ""), ends: time(d.expiresAt) ?? null }))) : [] },
    { name: "contracts", path: /^fleet\/bounties$/, read: "fleet/bounties", pick: (j) => Array.isArray(j?.bounties) ? one("contracts", j.bounties.filter((b) => b.completedAt && !b.claimedAt).map((b) => ({ id: num(b.id), kind: String(b.bountyType ?? ""), until: time(b.claimUntil ?? b.expiresAt) ?? null }))) : [] },
    { name: "patrol", path: /^fleet\/patrol\/capacity$/, read: "fleet/patrol/capacity", pick: (j) => j?.total == null ? [] : one("patrol", { total: num(j.total), used: num(j.used) }) },
    {
      name: "artifacts",
      path: /^artifacts$/,
      read: "artifacts",
      pick: (j) => {
        if (!Array.isArray(j)) return [];
        const n = (s) => j.filter((a) => a.status === s).length;
        return one("artifacts", { active: n("active") + n("activating"), studying: j.filter((a) => a.status === "studying").map((a) => time(a.studyEndsAt) ?? null), unknown: n("unidentified") });
      }
    },
    { name: "trader", path: /^artifacts\/trader$/, read: "artifacts/trader", pick: (j) => j?.serverNow == null ? [] : one("trader", { next: time(j.nextSummonAt) ?? null }, time(j.serverNow)) },
    {
      name: "research",
      path: /^research$/,
      read: "research",
      pick: (j) => {
        if (!Array.isArray(j?.research)) return [];
        const level = (k) => num(j.research.find((r) => r.key === k)?.level);
        return one("research", { study: level("artifact_analysis"), outposts: level("advanced_outposts") > 0 });
      }
    },
    {
      name: "xeno",
      path: /^xeno$/,
      read: "xeno",
      pick: (j) => {
        if (!j || !Array.isArray(j.reports)) return [];
        const site = j.chain?.site;
        return one("xeno", {
          unread: j.reports.filter((r) => !r.isRead).map((r) => num(r.id)),
          site: site && !j.liveDig ? { place: String(site.moonName ?? ""), ends: time(j.chain.expiresAt) ?? null } : null
        });
      }
    },
    {
      name: "core",
      path: /^genesis-core$/,
      read: "genesis-core",
      pick: (j) => {
        if (typeof j !== "object" || !j || !("signal" in j)) return [];
        const s = j.run ? null : j.signal;
        const r = j.run;
        return one("core", {
          signal: s ? { id: num(s.id), until: time(s.latestArrivalAt ?? s.expiresAt) ?? null } : null,
          decision: r && r.windowEndsAt && !r.strikeAt ? { id: num(r.id), until: time(r.windowEndsAt) ?? null } : null
        });
      }
    },
    {
      name: "bases",
      path: /^rogue-bases$/,
      read: "rogue-bases",
      pick: (j) => Array.isArray(j?.bases) ? one("bases", {
        open: j.bases.filter((b) => !b.attack && b.status !== "engaged").map((b) => ({ id: num(b.id), place: String(b.sectorName ?? ""), until: time(b.deadlineAt) ?? null })),
        reports: [...list(j.reports), ...list(j.scoutReports)].map((r) => time(r.createdAt) ?? 0).sort((a, b) => b - a).slice(0, 60)
      }) : []
    },
    { name: "routes", path: /^logistics\/routes$/, read: "logistics/routes", pick: (j) => Array.isArray(j?.routes) ? one("routes", j.routes.filter((r) => !r.isActive).map((r) => ({ id: num(r.id), from: String(r.sourcePlanetName ?? r.sourceMoonName ?? r.sourceOutpostName ?? r.sourceStationName ?? "?"), to: String(r.destinationPlanetName ?? r.destinationMoonName ?? r.destinationOutpostName ?? "?"), res: camel(String(r.resourceType ?? "")) }))) : [] },
    {
      name: "leader",
      path: /^leadership$/,
      read: "leadership",
      pick: (j) => {
        if (typeof j !== "object" || !j || !("vessel" in j)) return [];
        if (!j.vessel || j.enabled === false || j.unlocked === false) return one("leader", null);
        return one("leader", { filled: 0, ...leaderPart(j), capped: j.levelCap != null && num(j.vessel.level) >= num(j.levelCap) });
      }
    },
    { name: "alarms", path: /^station-operations\/capture-alarms$/, read: "station-operations/capture-alarms", pick: (j) => Array.isArray(j?.alarms) ? one("alarms", j.alarms.filter((a) => a.alarm).map((a) => ({ id: num(a.stationId), name: String(a.stationName ?? ""), at: time(a.alarm.resolvesAt) ?? null }))) : [] }
  ];
  function matchRoute(path) {
    for (const route of ROUTES) {
      const m = path.match(route.path);
      if (m) return { route, m };
    }
    return null;
  }
  var routeByName = (name) => ROUTES.find((r) => r.name === name);

  // src/data/writes.ts
  var unnamed = { key: "", target: 0, ends: null, op: "" };
  function busy(c, place, id, which, building) {
    const b = building === void 0 ? void 0 : c.energyBuilding(place, id, building);
    const queued = b ? { ...unnamed, key: b.key, target: num(c.body?.targetLevel) || b.level + 1 } : unnamed;
    c.store.patch("activity", (list2) => list2.map((p) => {
      if (place === "planet" && p.id === id) return { ...p, [which]: { items: [...p[which].items, queued], used: p[which].used + 1 } };
      if (place === "moon" && p.moons.some((m) => m.id === id)) return { ...p, moons: p.moons.map((m) => m.id === id ? { ...m, [which]: { items: [...m[which].items, queued], used: m[which].used + 1 } } : m) };
      return p;
    }));
  }
  function repaired(c, kind, id) {
    c.store.patch("ships", (list2) => list2.map((l) => l.kind === kind && l.id === id ? { ...l, ships: l.ships.map((s) => ({ ...s, damaged: 0 })) } : l));
    c.again("ships");
  }
  var REPORT_KIND = {
    reports: { count: "battle", list: "battleReports" },
    "survey-reports": { count: "survey", list: "surveyReports" },
    "pirate-reports": { count: "pirate", list: "pirateReports" },
    "mining-reports": { count: "mining", list: "miningReports" },
    "spy-reports": { count: "spy" },
    "field-scan-reports": { count: "fieldScan" },
    "cyber-reports": { count: "cyber" },
    "mine-reports": { count: "mine" },
    "expedition-reports": { count: "expedition" },
    "wormhole-runs": { count: "wormhole" },
    "swarm-scout-reports": { count: "swarmScout" }
  };
  var without = (id) => (rows) => rows.filter((r) => r.id !== id);
  function readReport(c, kind, id) {
    const k = REPORT_KIND[kind];
    if (!k) return;
    c.store.patch("unread", (u) => ({ ...u, [k.count]: Math.max(0, u[k.count] - 1) }));
    c.store.markWritten("unread", c.at);
    if (k.list) {
      c.store.patch(k.list, without(id));
      c.store.markWritten(k.list, c.at);
    }
  }
  function outpost2(c, id, change) {
    c.store.patch("outposts", (l) => l.map((o) => o.id === id ? { ...o, ...change } : o));
  }
  function launch(c, type) {
    const b = c.body ?? {};
    c.store.patch("missions", (s) => {
      const m = { id: -c.at, type, status: "outbound", route: false, ships: [] };
      if (b.campId != null) m.camp = num(b.campId);
      if (b.reportId != null) m.report = num(b.reportId);
      if (b.debrisId != null) m.debris = num(b.debrisId);
      if (b.wormholeId != null) m.wormhole = num(b.wormholeId);
      return { ...s, missions: [...s.missions, m] };
    });
    c.store.patch("ships", (list2) => list2.map((l) => l.kind === "planet" && l.id === num(b.sourcePlanetId) ? { ...l, ships: l.ships.map((s) => ({ ...s, qty: Math.max(0, s.qty - sentOf(b.ships, s.def, s.key)) })) } : l));
    if (b.attachLeader) c.store.patch("leader", (l) => l && { ...l, idle: false });
    c.again("missions");
    c.againIfShowing("ships", "empire");
    if (b.attachLeader) c.again("leader");
  }
  function sentOf(ships, def, key2) {
    if (Array.isArray(ships)) return ships.filter((s) => s?.shipDefId != null ? num(s.shipDefId) === def : s?.shipKey === key2).reduce((a, s) => a + num(s.quantity), 0);
    return ships && typeof ships === "object" ? num(ships[def] ?? ships[key2]) : 0;
  }
  var WRITES = [
    { path: /^buildings\/planets\/(\d+)\/buildings\/(\d+)\/upgrade$/, does: (c, m) => {
      busy(c, "planet", num(m[1]), "build", num(m[2]));
      c.again("activity");
    } },
    { path: /^buildings\/planets\/(\d+)\/buildings\/\d+\/(?:cancel|demolish)$/, does: (c) => c.again("activity") },
    { path: /^buildings\/planets\/(\d+)\/buildings\/\d+\/repair$/, does: (c, m) => {
      c.repairQueued("planet", num(m[1]));
      c.readPlace("planet", num(m[1]), "all");
      c.again("activity");
    } },
    { path: /^buildings\/planets\/(\d+)\/buildings\/\d+\/(?:power|workers)(?:\/|$)/, does: (c, m) => c.readPlace("planet", num(m[1]), "energy") },
    { path: /^moons\/(\d+)\/buildings\/(\d+)\/upgrade$/, does: (c, m) => {
      busy(c, "moon", num(m[1]), "build", num(m[2]));
      c.again("activity");
    } },
    { path: /^moons\/(\d+)\/buildings\/\d+\/(?:cancel|demolish)$/, does: (c) => c.again("activity") },
    { path: /^moons\/(\d+)\/buildings\/\d+\/power$/, does: (c, m) => c.readPlace("moon", num(m[1]), "energy") },
    {
      path: /^research\/\d+\/start$/,
      does: (c) => {
        const id = num(c.body?.planetId);
        c.store.patch("activity", (l) => l.map((p) => p.id === id ? { ...p, researchEnds: Number.MAX_SAFE_INTEGER } : p));
        c.again("activity");
      }
    },
    { path: /^research\/\d+\/cancel$/, does: (c) => c.again("activity") },
    { path: /^(planet|moon)s\/(\d+)\/shipyard\/build$/, does: (c, m) => {
      busy(c, m[1], num(m[2]), "yard");
      c.again("activity");
    } },
    { path: /^(?:planet|moon)s\/\d+\/shipyard\/(?:cancel|claim)\/\d+$/, does: (c) => {
      c.again("activity");
      c.againIfShowing("ships");
    } },
    { path: /^(planet|moon|outpost)s\/(\d+)\/(?:shipyard\/repair|maintenance-repair|field-repair)$/, does: (c, m) => {
      repaired(c, m[1], num(m[2]));
      c.again("activity");
    } },
    { path: /^fleet\/bounties\/(\d+)\/claim$/, does: (c, m) => {
      c.store.patch("contracts", without(num(m[1])));
      c.again("contracts");
    } },
    { path: /^fleet\/bounties\/\d+\/reroll$/, does: (c) => c.again("contracts") },
    { path: /^fleet\/reports\/read-all$/, does: (c) => {
      c.store.patch("unread", (u) => Object.fromEntries(Object.keys(u).map((k) => [k, 0])));
      c.store.markWritten("unread", c.at);
      for (const k of Object.values(REPORT_KIND)) if (k.list) {
        c.store.patch(k.list, () => []);
        c.store.markWritten(k.list, c.at);
      }
    } },
    { path: /^fleet\/([a-z-]+)\/(\d+)\/read$/, does: (c, m) => readReport(c, m[1], num(m[2])) },
    { path: /^fleet\/wormhole-runs\/(\d+)\/(?:continue|retreat|quest-choice)$/, does: (c, m) => {
      c.store.patch("wormholeRuns", (l) => l.map((r) => r.id === num(m[1]) ? { ...r, waiting: false } : r));
      c.again("wormholeRuns");
    } },
    { path: /^fleet\/missions\/\d+\/(?:recall|partial-recall)$/, does: (c) => c.again("missions") },
    { path: /^fleet\/(system-debris\/(\d+)\/hide)$/, does: (c, m) => {
      c.store.patch("debris", without(num(m[2])));
      c.store.markWritten("debris", c.at);
    } },
    { path: /^fleet\/system-debris\/hide-list$/, does: (c) => {
      const ids = new Set((Array.isArray(c.body?.ids) ? c.body.ids : []).map(num));
      c.store.patch("debris", (l) => l.filter((d) => !ids.has(d.id)));
      c.store.markWritten("debris", c.at);
    } },
    { path: /^fleet\/patrol$/, does: (c) => {
      launch(c, "patrol");
      c.store.patch("patrol", (p) => ({ ...p, used: p.used + (c.body?.targetPlanetId != null ? 1 : 2) }));
      c.again("patrol");
    } },
    { path: /^fleet\/wormhole-run$/, does: (c) => {
      launch(c, "wormhole");
      c.again("wormholeRuns");
    } },
    { path: /^fleet\/report-deletions$/, does: (c) => {
      const kind = Object.entries(REPORT_KIND).find(([, k]) => k.count === String(c.body?.reportType).replace(/_(\w)/g, (_, x) => x.toUpperCase()))?.[0];
      const list2 = kind && REPORT_KIND[kind].list;
      if (list2 && c.store.data(list2)?.some((r) => r.id === num(c.body.reportId))) readReport(c, kind, num(c.body.reportId));
      c.again("unread");
    } },
    // Deleting reports that were read, and saving one, change nothing 1.0 shows.
    { path: /^fleet\/(?:report-deletions\/read|report-saves|evacuation-rules)/, does: () => void 0 },
    { path: /^fleet\/([a-z-]+)$/, does: (c, m) => launch(c, m[1].replace(/-/g, "_")) },
    { path: /^artifacts\/trader\/summon$/, does: (c) => {
      c.store.patch("trader", () => ({ next: c.serverNow + 36e5 }));
      c.again("trader");
    } },
    { path: /^artifacts\/\d+\/study$/, does: (c) => {
      c.store.patch("artifacts", (a) => ({ ...a, unknown: Math.max(0, a.unknown - 1), studying: [...a.studying, null] }));
      c.again("artifacts");
    } },
    { path: /^artifacts\/\d+\/activate$/, does: (c) => {
      c.store.patch("artifacts", (a) => ({ ...a, active: a.active + 1 }));
      c.again("artifacts");
    } },
    { path: /^artifacts\//, does: (c) => c.again("artifacts") },
    { path: /^xeno\/reports\/read$/, does: (c) => {
      c.store.patch("xeno", (x) => ({ ...x, unread: [] }));
      c.again("xeno");
    } },
    { path: /^xeno\/(?:dig|chain\/abandon)$/, does: (c) => {
      c.store.patch("xeno", (x) => ({ ...x, site: null }));
      c.again("xeno", "missions");
    } },
    { path: /^genesis-core\/signals\/\d+\/dispatch$/, does: (c) => {
      c.store.patch("core", (x) => ({ ...x, signal: null }));
      c.again("core", "missions");
    } },
    { path: /^genesis-core\/runs\/\d+\//, does: (c) => {
      c.store.patch("core", (x) => ({ ...x, decision: null }));
      c.again("core");
    } },
    { path: /^rogue-bases\/(\d+)\/(?:attack|abandon)$/, does: (c, m) => {
      c.store.patch("bases", (b) => ({ ...b, open: without(num(m[1]))(b.open) }));
      c.again("bases", "missions");
    } },
    { path: /^logistics\/routes\/(\d+)$/, does: (c, m) => {
      if (c.method === "DELETE" || c.body?.isActive === true) c.store.patch("routes", without(num(m[1])));
      c.again("routes");
    } },
    { path: /^logistics\/routes\//, does: (c) => c.again("routes") },
    { path: /^leadership\//, does: (c) => {
      const now = leaderPart(c.reply);
      c.store.patch("leader", (l) => l && { ...l, ...now });
      c.again("leader");
    } },
    { path: /^outposts\/(\d+)\/relocate$/, does: (c, m) => {
      outpost2(c, num(m[1]), { moving: true });
      c.again("outposts");
    } },
    { path: /^outposts\/(\d+)\/(?:upgrade|buildings\/[\w-]+)$/, does: (c, m) => {
      outpost2(c, num(m[1]), { busy: true });
      c.again("outposts");
    } },
    { path: /^outposts\//, does: (c) => {
      c.again("outposts");
      c.againIfShowing("empire");
    } },
    { path: /^messages\/system\/read$/, does: (c) => {
      c.store.patch("msgCount", (n) => ({ ...n, total: Math.max(0, n.total - n.system), system: 0 }));
      c.store.patch("msgSystem", () => []);
      c.store.markWritten("msgCount", c.at);
      c.store.markWritten("msgSystem", c.at);
    } },
    { path: /^messages\/system\/(\d+)(?:\/read)?$/, does: (c, m) => {
      const id = num(m[1]);
      const list2 = c.store.data("msgSystem");
      if (list2 && !list2.some((x) => x.id === id) && c.method === "DELETE") return;
      c.store.patch("msgSystem", without(id));
      c.store.patch("msgCount", (n) => ({ ...n, total: Math.max(0, n.total - 1), system: Math.max(0, n.system - 1) }));
      c.store.markWritten("msgCount", c.at);
      c.store.markWritten("msgSystem", c.at);
    } },
    { path: /^messages\/conversations\/(\d+)(?:\/read)?$/, does: (c, m) => {
      const id = num(m[1]);
      const n = c.store.data("msgTalks")?.find((t) => t.id === id)?.unread ?? 0;
      c.store.patch("msgTalks", without(id));
      c.store.patch("msgCount", (x) => ({ ...x, total: Math.max(0, x.total - n), player: Math.max(0, x.player - n) }));
      c.store.markWritten("msgTalks", c.at);
      if (n) c.store.markWritten("msgCount", c.at);
      else c.again("msgCount");
    } }
  ];
  function applyWrite(path, c) {
    for (const r of WRITES) {
      const m = path.match(r.path);
      if (m) {
        r.does(c, m);
        return true;
      }
    }
    return false;
  }

  // src/data/hub.ts
  var OLD_MS = 10 * 6e4;
  var LONG_GAP_MS = 5 * 6e4;
  var TICK_MS = 5e3;
  var ANSWER_MS = 3e3;
  var NOT_AT_START = /* @__PURE__ */ new Set(["alarms"]);
  var SIGN_IN = /^auth\/(?:login|login-from-lobby|register|logout|logout-all|verify-totp)(?:\/|$)/;
  var LISTS = [["battle", "battleReports"], ["survey", "surveyReports"], ["pirate", "pirateReports"], ["mining", "miningReports"]];
  var Hub = class {
    store = new Store();
    reader;
    table;
    player = null;
    commandCenter = true;
    /** Server time minus this computer's time. */
    offset = 0;
    reading = /* @__PURE__ */ new Map();
    d;
    stopListening;
    timers = [];
    started = false;
    stopped = false;
    lastTick;
    lostAt = null;
    hiddenAt = null;
    releaseLock = null;
    asking = false;
    /** Replies to requests sent before this belong to another player. */
    since = 0;
    /** Unread counts when last seen, and when each last went up. */
    counted = {};
    grew = /* @__PURE__ */ new Map();
    realFetch;
    readsName;
    tabs = null;
    constructor(d) {
      this.d = d;
      this.readsName = `reads:${d.win.location.hostname}`;
      const { win: win2 } = d;
      this.realFetch = win2.fetch;
      this.lastTick = Date.now();
      this.table = new PlanetTable({
        store: this.store,
        saved: d.saved,
        now: () => Date.now(),
        serverNow: () => this.serverNow(),
        want: (key2, path, reason, after) => this.reader.want({ key: key2, path, reason, after }),
        needed: () => d.needs().has("table"),
        mayRead: () => this.started && this.releaseLock !== null,
        changed: () => d.changed()
      });
      this.reader = new Reader({
        now: () => Date.now(),
        setTimer: (fn, ms) => win2.setTimeout(fn, ms),
        clearTimer: (id) => win2.clearTimeout(id),
        visible: () => win2.document.visibilityState === "visible",
        send: (path, fresh) => this.send(path, fresh),
        copyFrom: (key2) => {
          if (key2 === "me") return this.player === null ? void 0 : Infinity;
          const e = this.store.get(key2);
          return e && sureAt(e);
        },
        gameIsReading: (key2) => {
          const t = this.reading.get(key2);
          return t !== void 0 && Date.now() - t < LIMITS.timeout;
        },
        stillNeeded: (key2) => /^(place|energy):/.test(key2) ? d.needs().has("table") && this.releaseLock !== null : key2 === "me" || d.needs().has(key2),
        loadLog: () => d.saved.read(this.readsName),
        saveLog: (l) => {
          if (!d.blocked()) d.saved.write(this.readsName, l);
        }
      });
      this.store.onChange((k) => {
        this.table.onData(k);
        if (k === "unread" || LISTS.some(([, l]) => l === k)) this.checkLists();
        d.changed();
      });
      this.stopListening = listen(win2, {
        // Listening sends nothing, so it goes on while a badge or a module is off. Some lists come only from the game's own pages.
        wants: (path) => matchRoute(path) !== null,
        onSent: (path, at) => {
          for (const k of this.keysOf(path)) this.reading.set(k, at);
        },
        onFailed: (path) => {
          for (const k of this.keysOf(path)) this.reading.delete(k);
        },
        onReply: (r) => this.reply(r),
        onWrite: (w) => this.write(w),
        onEvent: (name, payload) => this.event(name, payload),
        later: (fn) => {
          win2.setTimeout(fn, 0);
        },
        now: () => Date.now()
      });
      win2.document.addEventListener("visibilitychange", this.onVisible);
      win2.addEventListener("pagehide", this.onLeave);
      this.restore();
      if (win2.BroadcastChannel) {
        this.tabs = new win2.BroadcastChannel("nlc1");
        this.tabs.addEventListener("message", this.onTab);
      }
      this.takeLock();
      this.timers.push(setInterval(() => this.tick(), TICK_MS));
    }
    serverNow() {
      return Date.now() + this.offset;
    }
    /** Starts the first reads. Called once the page has had time to load its own data. */
    start() {
      this.started = true;
      if (this.player === null) this.want("me", "start", 1);
      this.askTodo();
      this.needsChanged();
    }
    /** Reads the last page was still waiting for when it was reloaded. */
    askTodo() {
      for (const q of this.todo.splice(0)) this.want(q.key, q.reason, q.after);
    }
    todo = [];
    /**
     * Settings changed: read what is newly needed, and nothing that isn't.
     * Data nobody needed for a while is used again only if nothing happened to it in that time.
     */
    needsChanged() {
      if (this.stopped) return;
      const now = Date.now();
      const needs = this.d.needs();
      for (const q of this.reader.waiting()) if (!needs.has(q.key)) this.miss(q.key, q.after);
      if (!this.started) return;
      const again = [...needs].filter((n) => !this.needed.has(n));
      this.needed = new Set(needs);
      if (again.length) this.askTabs();
      for (const n of again) {
        const e = this.store.get(n);
        const missed = this.missed.get(n);
        this.missed.delete(n);
        if (e) this.want(n, "back", Math.max(missed ?? 0, now - OLD_MS));
        else if (missed !== void 0) this.want(n, "start", missed);
      }
      this.askForMissing("start");
      this.checkLists();
      this.table.check();
      this.reader.wake();
    }
    needed = /* @__PURE__ */ new Set();
    /** When something last happened to data that nobody needed then. */
    missed = /* @__PURE__ */ new Map();
    miss(name, at) {
      this.missed.set(name, Math.max(at, this.missed.get(name) ?? 0));
    }
    stop() {
      this.stopped = true;
      this.stopListening();
      this.reader.stop();
      this.table.stop();
      this.tabs?.close();
      for (const t of this.timers) clearInterval(t);
      this.releaseLock?.();
      this.d.win.document.removeEventListener("visibilitychange", this.onVisible);
      this.d.win.removeEventListener("pagehide", this.onLeave);
    }
    /** True when this data can't be had, so its badges stay off and the settings menu says why. */
    unavailable(name) {
      return !this.commandCenter && (name === "empire" || name === "ships") || this.reader.refused(name);
    }
    keysOf(path) {
      const hit = matchRoute(path);
      if (!hit) return [];
      const n = hit.route.name;
      if (n === "planet") return [`place:planet:${hit.m[1]}`];
      if (n === "planetSmall") return [`energy:planet:${hit.m[1]}`];
      if (n === "moon") return [`place:moon:${hit.m[1]}`];
      return [n];
    }
    keep(pieces, e) {
      for (const p of pieces) {
        const entry = { data: p.data, sentAt: e.sentAt, fresh: e.fresh, ...p.serverAt !== void 0 ? { serverAt: p.serverAt } : {}, ...p.revision !== void 0 ? { revision: p.revision } : {} };
        this.store.put(p.key, entry);
      }
    }
    reply(r) {
      if (this.stopped || this.d.blocked()) return;
      for (const k of this.keysOf(r.path)) this.reading.delete(k);
      const hit = matchRoute(r.path);
      if (!hit || !firstPage(r.query)) return;
      if (r.sentAt < this.since) return;
      const json = r.json;
      const said = Date.parse(json?.serverNow ?? json?.resourceSnapshot?.serverNow ?? "");
      if (Number.isFinite(said) && r.fresh) this.offset = said - (r.sentAt + Date.now()) / 2;
      const pieces = hit.route.pick(json, hit.m);
      if (hit.route.name === "me") return this.signedIn(pieces[0]?.data);
      if (hit.route.name === "activity" && this.player !== null) {
        const had = this.store.data("activity");
        const got = pieces[0]?.data;
        if (had?.length && got?.length && !got.some((p) => had.some((q) => q.id === p.id))) this.signedOut(r.sentAt);
      }
      this.keep(pieces, r);
    }
    /** Forgets the player and their data. The next auth/me reply says who is signed in now. */
    signedOut(at, ask = true) {
      this.since = at;
      this.player = null;
      this.kept = null;
      this.counted = {};
      this.grew.clear();
      this.missed.clear();
      this.store.clear();
      this.reader.forget();
      this.table.unload();
      if (this.started && ask) this.want("me", "action", at);
      this.d.changed();
    }
    signedIn(me) {
      if (!me) return;
      this.commandCenter = me.commandCenter;
      if (this.player === me.id) return;
      if (this.player !== null) this.signedOut(this.since);
      this.player = me.id;
      const who = `${this.d.win.location.hostname}:${me.id}`;
      this.table.load(who);
      this.d.onPlayer(who);
      if (!this.kept) {
        this.askTabs();
      }
      this.useKept();
      if (this.started) {
        this.askForMissing("start");
        this.table.check();
      }
    }
    path(name) {
      if ((name === "empire" || name === "ships") && !this.commandCenter) return void 0;
      return routeByName(name)?.read;
    }
    want(name, reason, after) {
      const path = this.path(name);
      if (!path || this.player === null && name !== "me") return;
      if (name !== "me" && !this.d.needs().has(name)) return this.miss(name, after);
      this.reader.want({ key: name, path, reason, after });
    }
    askForMissing(reason) {
      if (this.player === null) return;
      const lists = /* @__PURE__ */ new Set([...LISTS.map(([, l]) => l), "msgSystem", "msgTalks"]);
      for (const n of this.d.needs()) if (!this.store.get(n) && !NOT_AT_START.has(n) && !lists.has(n)) this.want(n, reason, 1);
      this.checkLists();
    }
    /** The routine kinds of report are only read when there are more unread ones than we hold. */
    checkLists() {
      const u = this.store.get("unread");
      if (!this.started) return;
      if (u) for (const [count2, list2] of LISTS) this.checkList(list2, u.data[count2], u.sentAt);
      const m = this.store.get("msgCount");
      if (!m) return;
      this.checkList("msgSystem", m.data.system, m.sentAt);
      this.checkList("msgTalks", m.data.player, m.sentAt);
    }
    /** A list holds one page, so with many unread it is always short. Only a count that went up is a reason to read it again. */
    checkList(list2, n, at) {
      const before = this.counted[list2];
      this.counted[list2] = n;
      if (before === void 0 || n > before) this.grew.set(list2, at);
      const l = this.store.get(list2);
      if (n <= 0) return;
      if (!l) this.want(list2, "start", 1);
      else if (l.data.length < n && l.sentAt < this.grew.get(list2)) this.want(list2, "event", this.grew.get(list2));
    }
    write(w) {
      if (this.stopped || this.d.blocked()) return;
      if (SIGN_IN.test(w.path)) return this.signedOut(w.doneAt, !w.path.includes("logout"));
      const mark = (k) => {
        this.store.markWritten(k, w.doneAt);
        if (k === "empire") for (const [s] of this.store.all("stock:")) this.store.markWritten(s, w.doneAt);
      };
      applyWrite(w.path, {
        store: this.store,
        at: w.doneAt,
        serverNow: this.serverNow(),
        body: w.body,
        reply: w.reply(),
        method: w.method,
        again: (...keys) => {
          for (const k of keys) {
            mark(k);
            this.want(k, "action", w.doneAt);
          }
        },
        againIfShowing: (...keys) => {
          for (const k of keys) {
            const now = this.d.showing(k);
            mark(k);
            this.want(k, now ? "action" : "event", w.doneAt);
          }
        },
        energyBuilding: (kind, id, building) => this.table.energyBuilding(kind, id, building),
        repairQueued: (kind, id) => this.table.repairQueued(kind, id),
        readPlace: (kind, id, what) => {
          this.store.markWritten(`place:${kind}:${id}`, w.doneAt);
          this.store.markWritten(`energy:${kind}:${id}`, w.doneAt);
          this.table.markOld(what, w.doneAt, kind, id);
          if (!this.d.needs().has("table")) return;
          const small = what === "energy" && kind === "planet";
          this.reader.want({ key: `${small ? "energy" : "place"}:${kind}:${id}`, path: small ? `planets/${id}/resource-snapshot?verifyProduction=1` : `${kind}s/${id}`, reason: "action", after: w.doneAt });
        }
      });
      this.keep(snapshotPieces(w.reply()), { sentAt: w.doneAt, fresh: true });
      this.d.changed();
    }
    event(name, payload) {
      if (this.stopped || this.d.blocked()) return;
      this.d.onEvent?.(name, payload);
      const now = Date.now();
      if (name === "disconnect") {
        this.lostAt ??= now;
        return;
      }
      if (name === "connect") {
        if (this.lostAt !== null) this.reader.reconnected();
        if (this.lostAt !== null) this.back(now - this.lostAt, now);
        this.lostAt = null;
        return;
      }
      const e = effectOf(name, payload);
      if (!e) return;
      for (const n of e.soon ?? []) this.want(n, "time", now);
      for (const n of e.slow ?? []) this.want(n, "event", now);
      if (e.energy) this.table.markOld("energy", now);
    }
    /** The connection was lost, or the computer slept. */
    back(gap, now) {
      if (gap > LONG_GAP_MS) {
        this.table.markOld("all", now - LONG_GAP_MS);
        this.readOld(now - LONG_GAP_MS);
      } else this.want("activity", "back", now);
    }
    readOld(before) {
      const needs = this.d.needs();
      for (const r of ROUTES) if (!needs.has(r.name) && this.store.get(r.name)) this.miss(r.name, before);
      for (const n of needs) {
        const e = this.store.get(n);
        if (e && sureAt(e) < before) this.want(n, "back", before);
      }
      this.askForMissing("start");
    }
    onVisible = () => {
      const now = Date.now();
      if (this.d.win.document.visibilityState !== "visible") {
        this.hiddenAt = now;
        this.releaseLock?.();
        return;
      }
      this.takeLock();
      this.lastTick = now;
      if (this.started && this.hiddenAt !== null) {
        this.readOld(now - OLD_MS);
        this.tick();
        this.table.check();
        if (this.reader.waiting().length) this.askTabs();
      }
      this.hiddenAt = null;
      this.reader.wake();
      this.d.changed();
    };
    /** The local clock. It sends nothing: it notices when a known time has passed. */
    tick() {
      if (this.stopped) return;
      const now = Date.now();
      const gap = now - this.lastTick;
      if (gap < -6e4) this.clockBack(now, gap);
      this.lastTick = now;
      if (this.d.win.document.visibilityState !== "visible") return;
      if (gap > LONG_GAP_MS) this.back(gap, now);
      if (!this.started) return;
      for (const [name, times] of this.finishTimes()) {
        const e = this.store.get(name);
        if (!e) continue;
        const passed = times.map((t) => t - this.offset).filter((t) => t > sureAt(e) && t + 2e3 < now);
        if (!passed.length) continue;
        const last = Math.max(...passed);
        this.want(name, "time", last);
        if (name === "missions") for (const n of ["ships", "empire"]) this.want(n, "event", last);
      }
      this.table.check();
      this.d.changed();
    }
    /** The computer's clock was put back. Everything timed by the old clock would look newest until the time catches up. */
    clockBack(now, gap) {
      this.offset -= gap;
      this.store.clockBack(now);
      this.table.clockBack();
      this.reader.forget();
      this.grew.clear();
      this.missed.clear();
      this.counted = {};
      if (this.lostAt !== null) this.lostAt = now;
      if (this.started) this.askForMissing("start");
    }
    finishTimes() {
      const real = (l) => l.filter((t) => typeof t === "number" && t < Number.MAX_SAFE_INTEGER);
      const a = this.store.data("activity") ?? [];
      const ends = (c) => [...c.build.items, ...c.yard.items].map((i) => i.ends);
      const m = this.store.data("missions")?.missions ?? [];
      return [
        ["activity", real(a.flatMap((p) => [p.researchEnds, ...ends(p), ...p.moons.flatMap(ends)]))],
        ["missions", real(m.filter((x) => x.id > 0).flatMap((x) => [x.arrivesAt, x.returnsAt]))],
        ["artifacts", real(this.store.data("artifacts")?.studying ?? [])]
      ];
    }
    /** Only one tab in view reads for the planet table. */
    takeLock() {
      const locks = this.d.win.navigator.locks;
      if (this.releaseLock || this.asking || this.stopped || this.d.win.document.visibilityState !== "visible") return;
      if (!locks) {
        this.releaseLock = () => {
          this.releaseLock = null;
        };
        return;
      }
      this.asking = true;
      const cancel = new AbortController();
      const leave = () => {
        if (this.d.win.document.visibilityState !== "visible") cancel.abort();
      };
      this.d.win.document.addEventListener("visibilitychange", leave);
      locks.request("nlc1:planet-table", { signal: cancel.signal }, () => new Promise((done) => {
        this.asking = false;
        if (this.stopped || this.d.win.document.visibilityState !== "visible") return done();
        this.releaseLock = () => {
          this.releaseLock = null;
          done();
        };
        if (this.started) this.table.check();
      })).catch(() => void 0).finally(() => {
        this.asking = false;
        this.d.win.document.removeEventListener("visibilitychange", leave);
      });
    }
    async send(path, fresh) {
      const sentAt = Date.now();
      const res = await this.realFetch.call(this.d.win, `/api/${path}`, {
        credentials: "same-origin",
        headers: { Accept: "application/json", ...fresh ? { "x-bypass-read-cache": "1" } : {} },
        signal: AbortSignal.timeout(LIMITS.timeout)
      });
      if (res.ok) {
        const [p, query = ""] = path.split("?");
        this.reply({ path: p, query, sentAt, fresh, json: await res.json() });
      }
      return res.status;
    }
    /** What another page of the same player can go on with. The planet table has its own saved item. */
    handOver() {
      if (this.player === null || this.stopped) return null;
      const needs = this.d.needs();
      return {
        v: 1,
        player: this.player,
        host: this.d.win.location.hostname,
        offset: this.offset,
        rows: this.store.dump().filter(([k]) => !/^(place|energy|incoming)/.test(k) && needs.has(k.startsWith("stock:") ? "empire" : k)),
        wrote: this.store.writes(Date.now()),
        todo: this.reader.waiting().filter((q) => q.after > 1 && !/^(place|energy):|^me$/.test(q.key))
      };
    }
    onLeave = () => {
      const h = this.handOver();
      if (h) this.d.saved.keepForReload(h);
    };
    /** After a reload of the same tab, data under 10 minutes old is used again instead of being read again. */
    restore() {
      const h = this.readHandOver(this.d.saved.takeReload());
      if (!h) return;
      this.offset = h.offset;
      this.kept = h;
    }
    readHandOver(raw) {
      const r = raw;
      if (!r || r.v !== 1 || typeof r.player !== "number" || r.host !== this.d.win.location.hostname || !Array.isArray(r.rows)) return null;
      const now = Date.now();
      return {
        v: 1,
        player: r.player,
        host: r.host,
        offset: typeof r.offset === "number" ? r.offset : 0,
        rows: r.rows.filter((x) => Array.isArray(x) && typeof x[1]?.sentAt === "number" && x[1].sentAt > now - OLD_MS && x[1].sentAt <= now + 6e4),
        wrote: Array.isArray(r.wrote) ? r.wrote.filter((x) => Array.isArray(x) && x[1] <= now + 6e4) : [],
        todo: Array.isArray(r.todo) ? r.todo : []
      };
    }
    kept = null;
    /** Every open tab may answer for a moment. The newest copy of each thing wins. */
    askTabs() {
      if (this.player === null) return;
      this.askedAt = Date.now();
      this.tabs?.postMessage({ ask: this.player });
    }
    askedAt = 0;
    /** A tab that lacks something asks the open ones for what they know, so it doesn't read it all again. It is a message inside the browser, not a request. */
    onTab = (e) => {
      if (this.stopped || this.player === null || this.d.blocked()) return;
      if (e.data?.ask === this.player) {
        const h2 = this.handOver();
        if (h2?.rows.length) this.tabs?.postMessage({ give: h2 });
        return;
      }
      const h = this.readHandOver(e.data?.give);
      if (!h || h.player !== this.player || Math.abs(Date.now() - this.askedAt) > ANSWER_MS) return;
      this.kept = h;
      this.useKept();
      this.checkLists();
      this.d.changed();
    };
    /** Uses the data kept across a reload, once we know it is the same player. */
    useKept() {
      const k = this.kept;
      this.kept = null;
      if (k?.player === this.player) {
        this.store.restore(k.rows, k.wrote);
        for (const q of k.todo) this.todo.push(q);
        if (this.started) this.askTodo();
      }
      this.table.onData("activity");
    }
  };
  function firstPage(query) {
    const q = new URLSearchParams(query);
    return ["cursor", "before", "beforeId", "after"].every((k) => !q.get(k)) && Number(q.get("page") ?? 1) <= 1 && Number(q.get("offset") ?? 0) <= 0;
  }

  // src/settings.ts
  var strings = (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  function readSettings(raw) {
    const r = raw && typeof raw === "object" ? raw : {};
    const idle = {};
    if (r.idle && typeof r.idle === "object") {
      for (const [k, n] of Object.entries(r.idle)) if (typeof n === "number" && n >= 0 && Number.isFinite(n)) idle[k] = Math.floor(n);
    }
    return { v: 1, modulesOff: strings(r.modulesOff), off: strings(r.off), game: strings(r.game), idle, ...typeof r.genesisSeen === "number" ? { genesisSeen: r.genesisSeen } : {} };
  }
  var Settings = class {
    data = readSettings(void 0);
    /** Set when the last save failed. The change still counts for this visit. */
    problem = null;
    saved;
    name = null;
    /** Changes made before we know who is playing. They count for the player who then turns out to be signed in. */
    early = [];
    listeners = /* @__PURE__ */ new Set();
    constructor(saved) {
      this.saved = saved;
    }
    load(who) {
      this.name = `settings:${who}`;
      this.data = readSettings(this.saved.read(this.name));
      this.problem = null;
      const early = this.early.splice(0);
      if (early.length) return this.change((d) => {
        for (const fn of early) fn(d);
      });
      this.tell();
    }
    change(fn) {
      fn(this.data);
      if (!this.name) this.early.push(fn);
      if (this.name) {
        const r = this.saved.write(this.name, this.data);
        this.problem = r === "saved" ? null : r;
      }
      this.tell();
    }
    /** Another tab saved something. True when it changed something the settings menu shows. */
    reloadIf(name) {
      if (this.name !== name) return false;
      const seen = () => JSON.stringify({ ...this.data, genesisSeen: 0 });
      const before = seen();
      this.load(name.slice("settings:".length));
      return seen() !== before;
    }
    /** A module that is off shows nothing and needs no data. Its other settings are kept. */
    isModuleOn(id) {
      return !this.data.modulesOff.includes(id);
    }
    isOn(badge) {
      return !this.data.off.includes(badge);
    }
    onChange(fn) {
      this.listeners.add(fn);
    }
    tell() {
      for (const fn of this.listeners) fn();
    }
  };

  // src/storage.ts
  var LIMIT = 2e4;
  var RELOAD_LIMIT = 1e5;
  var SCRIPT_LIMIT = 1e6;
  var SPARE = 5e5;
  var PREFIX = "nlc1:";
  var SCRIPT = `${PREFIX}update-script`;
  var SWITCHED = `${PREFIX}switched`;
  function browserStorage(win2) {
    return {
      read(name) {
        try {
          const raw = win2.localStorage.getItem(PREFIX + name);
          return raw === null ? void 0 : JSON.parse(raw);
        } catch {
          return void 0;
        }
      },
      write(name, value) {
        const raw = JSON.stringify(value);
        if (raw.length > LIMIT) return "too-big";
        const save = () => {
          try {
            win2.localStorage.setItem(PREFIX + name, raw);
            return true;
          } catch {
            return false;
          }
        };
        if (save()) return "saved";
        try {
          if (win2.localStorage.getItem(SCRIPT) === null) return "full";
          win2.localStorage.removeItem(SCRIPT);
        } catch {
          return "full";
        }
        return save() ? "saved" : "full";
      },
      onOtherTab(fn) {
        const h = (e) => {
          if (e.key?.startsWith(PREFIX)) fn(e.key.slice(PREFIX.length));
        };
        win2.addEventListener("storage", h);
        return () => win2.removeEventListener("storage", h);
      },
      takeReload() {
        try {
          const raw = win2.sessionStorage.getItem(PREFIX + "reload");
          if (raw === null) return void 0;
          win2.sessionStorage.removeItem(PREFIX + "reload");
          return JSON.parse(raw);
        } catch {
          return void 0;
        }
      },
      keepForReload(value) {
        try {
          const raw = JSON.stringify(value);
          if (raw.length <= RELOAD_LIMIT) win2.sessionStorage.setItem(PREFIX + "reload", raw);
        } catch {
        }
      },
      script() {
        try {
          return win2.localStorage.getItem(SCRIPT);
        } catch {
          return null;
        }
      },
      keepScript(code) {
        if (code.length > SCRIPT_LIMIT) return "too-big";
        const room = `${PREFIX}room`;
        try {
          win2.localStorage.setItem(room, " ".repeat(code.length + SPARE));
          win2.localStorage.removeItem(room);
          win2.localStorage.setItem(SCRIPT, code);
          return "saved";
        } catch {
          return "full";
        }
      },
      dropScript() {
        try {
          win2.localStorage.removeItem(SCRIPT);
        } catch {
        }
      },
      switched() {
        try {
          return win2.sessionStorage.getItem(SWITCHED);
        } catch {
          return null;
        }
      },
      setSwitched(version) {
        try {
          win2.sessionStorage.setItem(SWITCHED, version);
          return true;
        } catch {
          return false;
        }
      }
    };
  }

  // src/ui/gameBadges.ts
  var tab = (key2, cls) => `button.fleet-tab[data-fleet-tab="${key2}"] .unread-badge.${cls}`;
  var GAME_BADGES = [
    { id: "nav-fleet", where: "Left menu", label: "Fleet", selector: 'a.sidebar-link[data-hint="nav:fleet"] .sidebar-badge:not(.nlc-b)' },
    { id: "nav-messages", where: "Left menu", label: "Messages", selector: 'a.sidebar-link[data-hint="nav:messages"] .sidebar-badge:not(.nlc-b)' },
    { id: "fleet-total", where: "Fleet page", label: "Total unread", selector: ".fleet-stat-chip.danger:has(+ .fleet-clear-unread-btn)" },
    { id: "tab-reports", where: "Fleet tabs", label: "Reports", selector: tab("reports", "battle") },
    { id: "tab-spy", where: "Fleet tabs", label: "Espionage", selector: tab("espionage", "spy") },
    { id: "tab-survey", where: "Fleet tabs", label: "Surveys", selector: tab("surveys", "survey") },
    { id: "tab-pirate", where: "Fleet tabs", label: "Pirates", selector: `${tab("pirates", "pirate")}:not(.pirate-dot)` },
    { id: "tab-pirate-dot", where: "Fleet tabs", label: "Pirates, dot", selector: tab("pirates", "pirate-dot") },
    { id: "tab-expedition", where: "Fleet tabs", label: "Expeditions", selector: tab("expeditions", "expedition") },
    { id: "tab-wormhole", where: "Fleet tabs", label: "Wormhole runs", selector: tab("wormholes", "wormhole") },
    { id: "tab-wormhole-new", where: "Fleet tabs", label: "New wormholes", selector: tab("wormholes", "wormhole-detected") },
    { id: "tab-genesis", where: "Fleet tabs", label: "Genesis", selector: tab("genesis", "genesis") },
    { id: "tab-xeno", where: "Fleet tabs", label: "Xeno", selector: tab("xeno", "xeno") },
    { id: "tab-debris", where: "Fleet tabs", label: "Debris", selector: tab("debris", "debris") },
    { id: "msg-system", where: "Messages", label: "System", selector: ".msg-tab-badge" },
    { id: "msg-mentor", where: "Messages", label: "Mentor requests", selector: ".msg-tab-badge-mentor" },
    { id: "msg-talk", where: "Messages", label: "Each conversation", selector: ".conv-badge" },
    { id: "ally-chat", where: "Alliance tabs", label: "Chat", selector: ".alliance-tab-badge.chat" },
    { id: "ally-diplomacy", where: "Alliance tabs", label: "Diplomacy", selector: ".alliance-tab-badge.diplomacy" },
    { id: "ally-assaults", where: "Alliance tabs", label: "Operations", selector: ".alliance-tab-badge.assaults" },
    { id: "chat", where: "Chat", label: "Closed chat button", selector: ".chat-badge" },
    { id: "chat-launcher", where: "Chat", label: "Chat button, unread", selector: ".game-chat-launcher .game-chat-unread" },
    { id: "chat-channel", where: "Chat", label: "Each channel", selector: ".chat-channel-badge" },
    { id: "invasion", where: "Top bar", label: "Invasion event", selector: ".swarm-topbar-badge" }
  ];
  var hideCss = (shown) => GAME_BADGES.filter((b) => !shown.includes(b.id)).map((b) => `${b.selector}{display:none!important}`).join("\n");
  var AREAS = 'aside.sidebar,nav,header,[class*="tabs"],[class*="topbar"],[class*="chat"]';
  function unknownBadges(doc2) {
    const out = /* @__PURE__ */ new Set();
    for (const e of doc2.querySelectorAll('[class*="badge"],[class*="unread"]')) {
      if (e.childElementCount || !/^\d{1,5}\+?$/.test(e.textContent?.trim() ?? "")) continue;
      if (e.classList.contains("nlc-b") || !e.closest("a,button") || !e.closest(AREAS)) continue;
      if (GAME_BADGES.some((b) => e.matches(b.selector))) continue;
      out.add(e.className.split(/\s+/).filter(Boolean).join(" "));
    }
    return [...out];
  }

  // src/ui/go.ts
  var latest = 0;
  function push(win2, path) {
    const s = win2.history.state;
    win2.history.pushState({ usr: null, key: `nlc${Date.now().toString(36)}`, idx: (s?.idx ?? 0) + 1 }, "", path);
    win2.dispatchEvent(new PopStateEvent("popstate", { state: win2.history.state }));
  }
  async function until(win2, run, fn, ms = 4e3) {
    const end = Date.now() + ms;
    while (Date.now() < end && run === latest) {
      const v = fn();
      if (v) return v;
      await new Promise((r) => win2.setTimeout(r, 60));
    }
    return null;
  }
  async function go(win2, to) {
    const run = ++latest;
    if (to.planet !== void 0) {
      push(win2, `/planets/${to.planet}`);
      const moved = await until(win2, run, () => win2.location.pathname === "/overview");
      if (run !== latest || !moved) return;
      if (to.path === "/overview") return;
    }
    if (win2.location.pathname + win2.location.search !== to.path) push(win2, to.path);
    for (const selector of to.press ?? []) {
      const b = await until(win2, run, () => win2.document.querySelector(selector));
      if (!b || run !== latest) return;
      if (!b.disabled) b.click();
    }
  }

  // src/ui/style.ts
  var TOKENS = `
:root{
--nlc-panel:var(--vault-surface-solid,#081020);--nlc-raised:#0c182c;--nlc-edge:var(--vault-edge,rgba(120,200,255,.3));--nlc-soft:rgba(120,200,255,.12);
--nlc-hover:rgba(60,110,170,.28);--nlc-shade:rgba(5,6,11,.82);--nlc-accent:var(--vault-accent,#7ed4ff);--nlc-ink:var(--vault-text,#f1f6ff);--nlc-ink2:#d9e6f7;--nlc-dim:#c0cce0;
--nlc-warn:#fbbf24;--nlc-field:#050a14;--nlc-knob:#8fa3bd;--nlc-on:#2c79ad;
--nlc-grey-edge:rgba(192,204,224,.35);--nlc-grey-fill:rgba(192,204,224,.14);
--nlc-head:Orbitron,Rajdhani,sans-serif;--nlc-label:Rajdhani,"Exo 2",sans-serif;--nlc-body:Inter,system-ui,sans-serif;
--nlc-s1:13px;--nlc-s2:14px;--nlc-s3:16px;--nlc-s4:22px;--nlc-radius:8px;--nlc-z:5200}`;
  var CSS = `${TOKENS}
.nlc-b{cursor:pointer}
.nlc-b.nlc-grey{border-color:var(--nlc-grey-edge);background:var(--nlc-grey-fill);color:var(--nlc-dim)}
.fleet-tab .nlc-b{margin-left:4px}
.nlc-b:focus-visible,.nlc-pop button:focus-visible,.nlc-set button:focus-visible,.nlc-set input:focus-visible,.nlc-set summary:focus-visible{outline:2px solid var(--nlc-accent);outline-offset:2px}
.nlc-pop{position:fixed;z-index:var(--nlc-z);box-sizing:border-box;width:max-content;min-width:220px;max-width:min(420px,calc(100vw - 16px));max-height:min(440px,calc(100vh - 16px));overflow-y:auto;padding:6px;background:var(--nlc-panel);border:1px solid var(--nlc-edge);border-radius:var(--nlc-radius);box-shadow:0 12px 32px var(--nlc-shade)}
.nlc-pop button{display:flex;align-items:baseline;justify-content:space-between;gap:16px;width:100%;min-height:34px;padding:7px 10px;border:0;border-radius:6px;background:none;color:var(--nlc-ink2);font:500 var(--nlc-s2)/1.35 var(--nlc-body);text-align:left;cursor:pointer}
.nlc-pop button:hover,.nlc-pop button:focus{background:var(--nlc-hover);color:var(--nlc-ink)}
.nlc-pop em{flex:none;font-style:normal;color:var(--nlc-dim);font-size:var(--nlc-s1);font-variant-numeric:tabular-nums}
.nlc-shade{position:fixed;inset:0;z-index:var(--nlc-z);display:flex;align-items:center;justify-content:center;padding:16px;background:var(--nlc-shade)}
.nlc-set{box-sizing:border-box;width:min(1080px,100%);max-height:100%;overflow-y:auto;padding:22px;background:var(--nlc-panel);border:1px solid var(--nlc-edge);border-radius:var(--nlc-radius);color:var(--nlc-ink2);font:400 var(--nlc-s3)/1.5 var(--nlc-body);text-align:left}
.nlc-set:focus{outline:none}
.nlc-set header{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:6px}
.nlc-set h2{margin:0;font:700 var(--nlc-s4)/1.2 var(--nlc-head);color:var(--nlc-ink)}
.nlc-mod{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:18px 0 2px}
.nlc-mod .nlc-btn{margin-left:auto}
.nlc-card{margin:14px 0;border:1px solid var(--nlc-edge);border-radius:var(--nlc-radius);overflow:hidden}
.nlc-bar{display:flex;align-items:center;gap:14px;padding:12px 16px;background:var(--nlc-raised);border-bottom:1px solid var(--nlc-edge)}
.nlc-bar small{display:block;font-size:var(--nlc-s2);color:var(--nlc-dim)}
.nlc-in{padding:14px 16px 16px}
.nlc-set h3{margin:0;font:700 var(--nlc-s4)/1.2 var(--nlc-label);color:var(--nlc-ink)}
.nlc-set h4{margin:14px 0 4px;font:700 var(--nlc-s3)/1.3 var(--nlc-label);color:var(--nlc-accent)}
.nlc-set h5{margin:16px 0 2px;font:600 var(--nlc-s2)/1.4 var(--nlc-label);color:var(--nlc-dim)}
.nlc-set p{margin:0 0 10px;font-size:var(--nlc-s2);color:var(--nlc-dim);max-width:68ch}
.nlc-set p.nlc-warn{color:var(--nlc-warn)}
.nlc-set [hidden]{display:none!important}
.nlc-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}
.nlc-row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:40px;border-top:1px solid var(--nlc-soft)}
.nlc-row>span:first-child{min-width:0}
.nlc-row small{display:block;font-size:var(--nlc-s1);color:var(--nlc-dim)}
.nlc-set .nlc-sw{position:relative;flex:none;width:42px;height:24px;padding:0;border:1px solid var(--nlc-edge);border-radius:12px;background:var(--nlc-field);cursor:pointer}
.nlc-set .nlc-sw::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:var(--nlc-knob)}
.nlc-set .nlc-sw[aria-checked=true]{border-color:var(--nlc-accent);background:var(--nlc-on)}
.nlc-set .nlc-sw[aria-checked=true]::after{left:21px;background:var(--nlc-ink)}
.nlc-set input.nlc-num{flex:none;box-sizing:border-box;width:84px;height:32px;padding:0 8px;border:1px solid var(--nlc-edge);border-radius:4px;background:var(--nlc-field);color:var(--nlc-ink);font:500 var(--nlc-s3) var(--nlc-body)}
.nlc-set .nlc-btn{min-height:34px;padding:0 14px;border:1px solid var(--nlc-edge);border-radius:6px;background:var(--nlc-raised);color:var(--nlc-ink);font:600 var(--nlc-s3) var(--nlc-label);cursor:pointer}
.nlc-note{position:fixed;right:16px;bottom:16px;z-index:var(--nlc-z);display:flex;gap:14px;align-items:center;max-width:min(440px,calc(100vw - 32px));padding:12px 14px;background:var(--nlc-panel);border:1px solid var(--nlc-edge);border-radius:var(--nlc-radius);color:var(--nlc-ink2);font:400 var(--nlc-s2)/1.45 var(--nlc-body)}
.nlc-note button{flex:none;min-height:32px;padding:0 12px;border:1px solid var(--nlc-edge);border-radius:6px;background:var(--nlc-raised);color:var(--nlc-ink);font:600 var(--nlc-s2) var(--nlc-label);cursor:pointer}
.nlc-set .nlc-guide p{font-size:var(--nlc-s3);color:var(--nlc-ink2)}
.nlc-set .nlc-guide p.nlc-off{color:var(--nlc-accent)}
.nlc-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 32px}
.nlc-two>:last-child:nth-child(odd){grid-column:1/-1}
.nlc-guide ul{margin:0;padding-left:20px;max-width:68ch;list-style:disc}
.nlc-guide li{margin:0 0 6px}
.nlc-guide details{margin-top:18px;border-top:1px solid var(--nlc-soft)}
.nlc-guide summary{padding:10px 0;font:700 var(--nlc-s3)/1.3 var(--nlc-label);color:var(--nlc-accent);cursor:pointer}
.nlc-list{columns:2;column-gap:32px}
.nlc-list section{break-inside:avoid}
.nlc-set .nlc-list h5{margin:0;padding-top:12px}
.nlc-list dl{margin:0}
.nlc-list dt{padding-top:6px;border-top:1px solid var(--nlc-soft);color:var(--nlc-ink);font-size:var(--nlc-s2);font-weight:500}
.nlc-list dd{margin:0 0 8px;font-size:var(--nlc-s2);color:var(--nlc-dim)}
@media(max-width:820px){.nlc-cols,.nlc-two{grid-template-columns:minmax(0,1fr);gap:8px}.nlc-list{columns:1}}
`;
  var BAR_CSS = `${TOKENS.replace(":root", ".nlc-update")}
.nlc-update{position:fixed;top:0;left:0;right:0;z-index:var(--nlc-z);display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center;justify-content:center;padding:6px 12px;background:var(--nlc-panel);border-bottom:1px solid var(--nlc-edge);color:var(--nlc-ink2);font:400 var(--nlc-s2)/1.45 var(--nlc-body)}
.nlc-update a,.nlc-update button{min-height:28px;padding:0 4px;border:0;background:none;color:var(--nlc-accent);font:600 var(--nlc-s2)/28px var(--nlc-label);text-decoration:underline;cursor:pointer}
.nlc-update a:focus-visible,.nlc-update button:focus-visible{outline:2px solid var(--nlc-accent);outline-offset:2px}
`;
  var waiting = /* @__PURE__ */ new Map();
  function addStyle(doc2, id, css) {
    const root = doc2.head ?? doc2.documentElement;
    if (!root) {
      if (!waiting.size) {
        const o = new MutationObserver(() => {
          if (!doc2.documentElement) return;
          o.disconnect();
          const all = [...waiting];
          waiting.clear();
          for (const [i, c] of all) addStyle(doc2, i, c);
        });
        o.observe(doc2, { childList: true });
      }
      waiting.set(id, css);
      return;
    }
    let s = doc2.getElementById(id);
    if (!s) {
      s = doc2.createElement("style");
      s.id = id;
      root.append(s);
    }
    if (s.textContent !== css) s.textContent = css;
  }
  function el(doc2, tag, cls = "", text) {
    const e = doc2.createElement(tag);
    if (cls) e.className = cls;
    if (text !== void 0) e.textContent = text;
    return e;
  }

  // src/ui/menu.ts
  var LINK = (key2) => `aside.sidebar a.sidebar-link[data-hint="nav:${key2}"]`;
  var NAMES = { station: "Station Operations" };
  var MenuBadges = class {
    doc;
    open;
    now;
    board = null;
    extras = [];
    pop = null;
    closing = null;
    shownBy = /* @__PURE__ */ new WeakMap();
    constructor(doc2, open, now) {
      this.doc = doc2;
      this.open = open;
      this.now = now;
      doc2.addEventListener("keydown", this.onKey);
    }
    draw(board, extras) {
      this.board = board;
      this.extras = extras;
      this.place();
    }
    /** Puts every badge where it belongs. Touches only what differs, so it is cheap to call again when the game redraws. */
    place() {
      if (!this.board) return;
      this.placeLinks();
      const at = /* @__PURE__ */ new Map();
      for (const [menu, shown] of this.board.menu) {
        const host = this.host(menu);
        if (host) at.set(host, [...at.get(host) ?? [], ...shown]);
      }
      for (const [tab2, shown] of this.board.tab) {
        const host = this.doc.querySelector(`button.fleet-tab[data-fleet-tab="${tab2}"]`);
        if (host) at.set(host, shown);
      }
      for (const b of this.doc.querySelectorAll(".nlc-b")) if (!b.parentElement || !at.has(b.parentElement)) {
        if (this.pop?.owner === b) this.close();
        b.remove();
      }
      for (const [host, shown] of at) this.badge(host, shown);
    }
    host(menu) {
      if (menu === "station") return this.doc.querySelector(LINK("stationOperations")) ?? this.doc.querySelector(LINK("alliance"));
      return this.doc.querySelector(LINK(menu)) ?? this.doc.querySelector(`a.nlc-link[data-nlc="${menu}"]`);
    }
    badge(host, shown) {
      let b = host.querySelector(":scope > .nlc-b");
      if (!b) {
        b = el(this.doc, "span", "sidebar-badge amber nlc-b");
        b.setAttribute("role", "button");
        b.tabIndex = 0;
        const mine = b;
        b.addEventListener("mouseenter", () => this.show(mine));
        b.addEventListener("mouseleave", () => this.closeSoon());
        b.addEventListener("click", (e) => {
          this.press(mine, e);
        });
        b.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") this.press(mine, e);
          else if (e.key === "ArrowDown") {
            e.preventDefault();
            this.show(mine);
            this.pop?.box.querySelector("button")?.focus();
          }
        });
      }
      const n = String(shown.length);
      if (b.textContent !== n) b.textContent = n;
      const grey = shown.every((s) => s.badge.grey);
      if (b.classList.contains("nlc-grey") !== grey) b.classList.toggle("nlc-grey", grey);
      const label = host.querySelector(".sidebar-link-label")?.textContent ?? NAMES[shown[0].badge.menu] ?? host.textContent?.replace(/\d+$/, "").trim() ?? "";
      const say = `${label}: ${n} to look at`;
      if (b.getAttribute("aria-label") !== say) b.setAttribute("aria-label", say);
      const before = this.shownBy.get(b);
      this.shownBy.set(b, { shown, like: host.matches(LINK("messages")) ? host : null });
      if (b.parentElement !== host) host.append(b);
      if (this.pop?.owner === b && !same(before?.shown, shown)) this.show(b);
    }
    press(b, e) {
      const s = this.shownBy.get(b);
      if (!s || s.like && e.type === "click") {
        this.close();
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      this.close();
      if (s.like) s.like.click();
      else if (s.shown[0]) this.open(linesOf(s.shown)[0].go);
    }
    show(owner) {
      const s = this.shownBy.get(owner);
      if (!s) return;
      if (this.closing) {
        clearTimeout(this.closing);
        this.closing = null;
      }
      this.pop?.box.remove();
      const box = el(this.doc, "div", "nlc-pop");
      box.setAttribute("role", "menu");
      for (const l of linesOf(s.shown)) box.append(this.line(l));
      box.addEventListener("mouseenter", () => {
        if (this.closing) {
          clearTimeout(this.closing);
          this.closing = null;
        }
      });
      box.addEventListener("mouseleave", () => this.closeSoon());
      this.doc.body.append(box);
      const at = owner.getBoundingClientRect();
      const size = box.getBoundingClientRect();
      const w = this.doc.documentElement.clientWidth;
      const h = this.doc.documentElement.clientHeight;
      const beside = at.right + 8 + size.width <= w - 8;
      box.style.left = `${Math.max(8, beside ? at.right + 8 : Math.min(at.left, w - size.width - 8))}px`;
      box.style.top = `${Math.max(8, Math.min(beside ? at.top : at.bottom + 6, h - size.height - 8))}px`;
      this.pop = { box, owner };
    }
    line(l) {
      const b = el(this.doc, "button");
      b.type = "button";
      b.setAttribute("role", "menuitem");
      b.append(el(this.doc, "span", "", l.text));
      const left = l.until != null ? timeLeft(l.until - this.now()) : "";
      const extra = [l.count > 1 ? String(l.count) : "", left].filter(Boolean).join(" · ");
      if (extra) b.append(el(this.doc, "em", "", extra));
      b.addEventListener("click", () => {
        this.close();
        this.open(l.go);
      });
      return b;
    }
    closeSoon() {
      if (this.closing) clearTimeout(this.closing);
      this.closing = setTimeout(() => this.close(), 250);
    }
    close() {
      if (this.closing) clearTimeout(this.closing);
      this.closing = null;
      this.pop?.box.remove();
      this.pop = null;
    }
    onKey = (e) => {
      if (!this.pop) return;
      if (e.key === "Escape") {
        this.pop.owner.focus();
        this.close();
        return;
      }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const all = [...this.pop.box.querySelectorAll("button")];
      const i = all.indexOf(this.doc.activeElement);
      if (i < 0) return;
      e.preventDefault();
      all[(i + (e.key === "ArrowDown" ? 1 : all.length - 1)) % all.length].focus();
    };
    placeLinks() {
      const wanted = new Set(this.extras.map((x) => x.menu));
      for (const a of this.doc.querySelectorAll("a.nlc-link")) if (!wanted.has(a.dataset.nlc)) a.remove();
      const section = this.doc.querySelector(LINK("mining"))?.closest(".sidebar-section");
      if (!section) return;
      for (const x of this.extras) {
        let a = section.querySelector(`a.nlc-link[data-nlc="${x.menu}"]`);
        if (!a) {
          a = el(this.doc, "a", "sidebar-link nlc-link");
          a.dataset.nlc = x.menu;
          const icon = el(this.doc, "span", "sidebar-link-icon sidebar-link-art");
          icon.style.backgroundImage = `url(${x.icon})`;
          icon.setAttribute("aria-hidden", "true");
          a.append(icon, el(this.doc, "span", "sidebar-link-label", x.label));
          a.addEventListener("click", (e) => {
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
            e.preventDefault();
            const now = this.extras.find((y) => y.menu === x.menu);
            if (now) this.open(now.go);
          });
          section.append(a);
        }
        if (a.getAttribute("href") !== x.go.path) a.setAttribute("href", x.go.path);
        const here = x.here.test(this.doc.location.pathname);
        if (a.classList.contains("active") !== here) a.classList.toggle("active", here);
      }
    }
    remove() {
      this.close();
      this.doc.removeEventListener("keydown", this.onKey);
      for (const e of this.doc.querySelectorAll(".nlc-b,.nlc-link")) e.remove();
      this.board = null;
    }
  };
  var same = (a, b) => !!a && a.length === b.length && a.every((x, i) => x.badge.id === b[i].badge.id && x.cause.id === b[i].cause.id && x.cause.text === b[i].cause.text);
  function timeLeft(ms) {
    if (ms <= 0) return "";
    const m = Math.max(1, Math.round(ms / 6e4));
    if (m < 60) return `${m}m left`;
    const h = Math.floor(m / 60);
    return h < 48 ? `${h}h ${m % 60}m left` : `${Math.floor(h / 24)}d ${h % 24}h left`;
  }

  // src/guide/text.ts
  var GUIDE = {
    badges: {
      what: "Badges are the numbers on the left menu and the Fleet tabs. Each one counts things waiting for you, such as an empty build queue or full storage.",
      toSettings: "Badge settings",
      toGuide: "How badges work",
      parts: [
        {
          title: "How to use them",
          points: [
            "Hover over a badge to see what it counted. Click a line to go there.",
            "Click the badge itself to go to the first thing on its list. The Messages badge opens Messages.",
            "Choose which badges show in Companion settings, or turn the whole module off there.",
            "For a badge on idle mining ships, enter a number in settings. It shows when more than that many are idle."
          ]
        },
        {
          title: "What they change",
          points: [
            "The game’s own count badges are hidden. You can turn any of them back on in settings.",
            "Some Fleet tab badges count things you could do, such as pirate camps to attack. The Fleet number in the menu leaves those out.",
            "Moons, Outposts and Leader get links in the left menu once you have them, as long as one of their badges is on.",
            "Badges only read from the game. They never build, send or buy anything."
          ]
        },
        {
          title: "Good to know",
          points: [
            "With about 20 planets and moons or more, some badges can take an hour or longer to appear the first time.",
            "Without Command Center, a few badges don’t work. Settings shows which."
          ]
        }
      ]
    }
  };
  var BADGE_HELP = {
    "station-attack": "A station attack alarm is running.",
    storage: "At least one resource on the planet has reached its storage limit.",
    "build-idle": "The planet’s build queue is empty.",
    repairs: "A building is damaged and isn’t being repaired or upgraded.",
    energy: "The planet uses more energy than it makes, and nothing in the build queue covers the gap.",
    "research-idle": "The planet has a research lab that isn’t researching anything.",
    artifacts: "You have room to activate another artifact.",
    study: "You have an unidentified artifact and a free study slot.",
    trader: "You can summon the trader.",
    "yard-idle": "The planet has a shipyard with an empty queue.",
    "ship-repairs": "Ships on a planet or moon are damaged. Mining Vessels and Ice Drills count under maintenance instead.",
    "ship-maintenance": "Mining Vessels or Ice Drills on a planet or moon are damaged.",
    reports: "Routine reports are left out, such as a mining, survey or pirate trip that went well. Expedition and wormhole reports aren’t counted.",
    wormhole: "A wormhole run needs your decision.",
    contracts: "A finished contract is ready to claim.",
    genesis: "A Genesis base is open and no attack on it is under way.",
    "genesis-reports": "A report has arrived since you last opened the Genesis tab.",
    "genesis-core": "A Core signal was found, or a Core run needs your decision.",
    xeno: "You have unread Xeno reports.",
    dig: "A dig site is open and you haven’t started digging.",
    "expedition-slot": "You have fewer than two expeditions running.",
    "patrol-slot": "You can send another patrol.",
    routes: "A logistics route is switched off.",
    camps: "None of your fleets is on a mission to the camp.",
    wormholes: "The wormhole is open and you have no fleet or run there.",
    surveys: "A survey found something and none of your fleets is on a mission to it.",
    debris: "None of your fleets is on a mission to the debris. This badge is grey.",
    "idle-mining": "More ships of one type are idle than the number you set. No number means no badge.",
    "moon-build": "The moon’s build queue is empty.",
    "moon-yard": "The moon has a dockyard with an empty queue.",
    "moon-storage": "At least one resource on the moon has reached its storage limit.",
    "moon-energy": "The moon uses more energy than it makes, and nothing in the build queue covers the gap.",
    relocate: "The outpost is drifting, or its asteroid field has run out.",
    "outpost-upgrade": "The outpost holds enough ore and silicates for an upgrade.",
    "outpost-storage": "At least one resource at the outpost has reached its storage limit.",
    perks: "You have perk points to spend.",
    crew: "Your leader’s vessel has an empty crew slot.",
    "leader-idle": "Your leader is ready, has no mission and is below the level cap.",
    messages: "You have unread messages from players or the game."
  };

  // src/modules.ts
  var MODULES = [
    { id: "badges", name: "Badges" }
  ];

  // src/ui/dialog.ts
  var nameOf = (e) => e.getAttribute("aria-label") ?? e.textContent;
  var Dialog = class {
    doc;
    title;
    shade = null;
    back = null;
    constructor(doc2, title) {
      this.doc = doc2;
      this.title = title;
    }
    /** Opens the window and lets the caller fill it. Does nothing when it is already open. */
    open(fill) {
      if (this.shade?.isConnected) return;
      this.back = this.doc.activeElement;
      const shade = el(this.doc, "div", "nlc-shade");
      const box = el(this.doc, "div", "nlc-set");
      box.tabIndex = -1;
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.setAttribute("aria-label", this.title);
      const head = el(this.doc, "header");
      const shut = el(this.doc, "button", "nlc-btn", "Close");
      shut.type = "button";
      shut.addEventListener("click", () => this.close());
      head.append(el(this.doc, "h2", "", this.title), shut);
      box.append(head);
      shade.append(box);
      shade.addEventListener("mousedown", (e) => {
        if (e.target === shade) this.close();
      });
      shade.addEventListener("keydown", (e) => {
        e.stopPropagation();
        if (e.key === "Escape") this.close();
        if (e.key !== "Tab") return;
        const all = [...box.querySelectorAll("button,input,summary")].filter((x) => x.getClientRects().length);
        const first = all[0];
        const last = all[all.length - 1];
        const now = this.doc.activeElement;
        const outside = !all.includes(now);
        if (e.shiftKey && (now === first || outside)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (now === last || outside)) {
          e.preventDefault();
          first.focus();
        }
      });
      this.doc.body.append(shade);
      this.shade = shade;
      fill(box);
      shut.focus({ preventScroll: true });
    }
    /** Fills an open window again, below its title. Keeps the scroll place, and the focus on the same control. */
    refresh(fill) {
      const box = this.shade?.isConnected ? this.shade.querySelector(".nlc-set") : null;
      if (!box) return;
      const top = box.scrollTop;
      const was = box.contains(this.doc.activeElement) ? this.doc.activeElement : null;
      while (box.childElementCount > 1) box.lastElementChild.remove();
      fill(box);
      box.scrollTop = top;
      if (was?.isConnected) return;
      const all = [...box.querySelectorAll("button,input,summary")];
      const same2 = was && all.find((x) => x.tagName === was.tagName && nameOf(x) === nameOf(was) && x.getClientRects().length);
      (same2 || all[0])?.focus({ preventScroll: true });
      if (same2 instanceof HTMLInputElement) {
        const v = same2.value;
        same2.value = "";
        same2.value = v;
      }
    }
    close() {
      if (!this.shade) return;
      this.shade.remove();
      this.shade = null;
      if (this.back instanceof HTMLElement) this.back.focus();
    }
  };

  // src/ui/panel.ts
  var MENUS = [["station", "Station Operations"], ["overview", "Overview"], ["buildings", "Buildings"], ["research", "Research"], ["shipyard", "Shipyard"], ["fleet", "Fleet"], ["moons", "Moons"], ["outposts", "Outposts"], ["leader", "Leader"], ["messages", "Messages"]];
  var Panel = class {
    doc;
    d;
    dialog;
    constructor(doc2, d) {
      this.doc = doc2;
      this.d = d;
      this.dialog = new Dialog(doc2, "Companion settings");
    }
    open(at) {
      this.dialog.open((box) => {
        this.fill(box);
        if (at) box.querySelector(`[data-module="${at}"]`)?.scrollIntoView();
      });
    }
    /** Another tab changed the settings while this menu is open. */
    refresh() {
      this.dialog.refresh((box) => this.fill(box));
    }
    fill(box) {
      const { settings } = this.d;
      const warn = el(this.doc, "p", "nlc-warn");
      warn.setAttribute("role", "status");
      const tell = () => {
        warn.textContent = settings.problem || this.d.tableProblem() === "full" ? "Your browser’s storage for this site is full, so changes last only until you close or reload this page." : this.d.tableProblem() ? "You have more planets and moons than 1.0 can save, so it reads some of them again after a reload." : "";
        warn.hidden = !warn.textContent;
      };
      tell();
      box.append(warn);
      for (const m of MODULES) box.append(this.module(m.id, m.name, this.sections[m.id](tell), tell));
      box.append(el(this.doc, "p", "", `Version ${this.d.version}. Settings are saved for each player and server.`));
    }
    /** What each module lets the player choose. */
    sections = { badges: (tell) => this.badges(tell) };
    /**
     * One card per module. Its bar holds only the switch, the name and what the switch does, so nothing else can look switched.
     * The guide button and the settings sit below the bar. The settings show only while the module is on.
     */
    module(id, name, body, tell) {
      const { settings } = this.d;
      const s = el(this.doc, "section", "nlc-card");
      s.dataset.module = id;
      const how = el(this.doc, "button", "nlc-btn", GUIDE[id].toGuide);
      how.type = "button";
      how.addEventListener("click", () => {
        this.dialog.close();
        this.d.openGuide(id);
      });
      const bar = el(this.doc, "div", "nlc-bar");
      const says = el(this.doc, "div");
      const state = el(this.doc, "small");
      says.append(el(this.doc, "h3", "", name), state);
      const show = (on) => {
        body.hidden = !on;
        state.textContent = on ? "Module is on" : "Module is off. Your choices are kept for when you turn it on again.";
      };
      bar.append(this.toggle(`${name} module`, settings.isModuleOn(id), (on) => {
        settings.change((d) => {
          d.modulesOff = on ? d.modulesOff.filter((x) => x !== id) : [.../* @__PURE__ */ new Set([...d.modulesOff, id])];
        });
        show(on);
        tell();
      }), says);
      show(settings.isModuleOn(id));
      const inside = el(this.doc, "div", "nlc-in");
      inside.append(how, body);
      s.append(bar, inside);
      return s;
    }
    badges(tell) {
      const { settings } = this.d;
      const cols = el(this.doc, "div", "nlc-cols");
      const ours = el(this.doc, "div");
      ours.append(el(this.doc, "h4", "", "Our badges"));
      for (const [menu, name] of MENUS) {
        const list2 = BADGES.filter((b) => b.menu === menu);
        ours.append(el(this.doc, "h5", "", name));
        for (const b of list2) {
          ours.append(this.row(b.label, b.tabOnly ? "On its Fleet tab only" : this.d.trouble(b.id), this.toggle(b.label, settings.isOn(b.id), (on) => {
            settings.change((s) => {
              s.off = on ? s.off.filter((x) => x !== b.id) : [.../* @__PURE__ */ new Set([...s.off, b.id])];
            });
            tell();
          })));
        }
      }
      const mid = el(this.doc, "div");
      mid.append(el(this.doc, "h4", "", "Idle mining ships"), el(this.doc, "p", "", `Shows a badge on Mining when more than this many are idle. Leave a box empty for no badge.${this.d.trouble("idle-mining") ? ` ${this.d.trouble("idle-mining")}` : ""}`));
      for (const [key2, name] of MINING_SHIPS) {
        const i = el(this.doc, "input", "nlc-num");
        i.type = "number";
        i.min = "0";
        i.step = "1";
        i.inputMode = "numeric";
        i.setAttribute("aria-label", `${name}: badge when more than this many are idle`);
        i.value = settings.data.idle[key2] === void 0 ? "" : String(settings.data.idle[key2]);
        i.addEventListener("input", () => {
          const n = i.value.trim() === "" ? void 0 : Math.floor(Number(i.value));
          if (n !== void 0 && (!Number.isFinite(n) || n < 0)) return;
          settings.change((s) => {
            if (n === void 0) delete s.idle[key2];
            else s.idle[key2] = n;
          });
          tell();
        });
        mid.append(this.row(name, "", i));
      }
      const game = el(this.doc, "div");
      game.append(el(this.doc, "h4", "", "The game’s own badges"), el(this.doc, "p", "", "Hidden until you turn one on. New ones the game adds always show."));
      let where = "";
      for (const b of GAME_BADGES) {
        if (b.where !== where) game.append(el(this.doc, "h5", "", where = b.where));
        game.append(this.row(b.label, "", this.toggle(`${b.where}, ${b.label}`, settings.data.game.includes(b.id), (on) => {
          settings.change((s) => {
            s.game = on ? [.../* @__PURE__ */ new Set([...s.game, b.id])] : s.game.filter((x) => x !== b.id);
          });
          tell();
        })));
      }
      const fresh = this.d.unknown();
      if (fresh.length) game.append(el(this.doc, "p", "", `New game badges found on this page, not on our list yet: ${fresh.join(", ")}`));
      cols.append(ours, mid, game);
      return cols;
    }
    row(name, note, control) {
      const r = el(this.doc, "div", "nlc-row");
      const t = el(this.doc, "span", "", name);
      if (note) t.append(el(this.doc, "small", "", note));
      r.append(t, control);
      return r;
    }
    toggle(name, on, change) {
      const b = el(this.doc, "button", "nlc-sw");
      b.type = "button";
      b.setAttribute("role", "switch");
      b.setAttribute("aria-label", name);
      b.setAttribute("aria-checked", String(on));
      b.addEventListener("click", () => {
        const next = b.getAttribute("aria-checked") !== "true";
        b.setAttribute("aria-checked", String(next));
        change(next);
      });
      return b;
    }
  };

  // src/ui/guide.ts
  var Guide = class {
    doc;
    d;
    dialog;
    listOpen = false;
    constructor(doc2, d) {
      this.doc = doc2;
      this.d = d;
      this.dialog = new Dialog(doc2, "Companion guide");
    }
    open(at) {
      this.dialog.open((box) => {
        this.listOpen = false;
        this.fill(box);
        if (at) box.querySelector(`[data-module="${at}"]`)?.scrollIntoView();
      });
    }
    /** A module was turned on or off in another tab. A list the player opened stays open. */
    refresh() {
      this.dialog.refresh((box) => this.fill(box));
    }
    fill(box) {
      for (const m of MODULES) box.append(this.section(m.id, m.name));
    }
    section(id, name) {
      const entry = GUIDE[id];
      const s = el(this.doc, "section", "nlc-guide");
      s.dataset.module = id;
      const bar = el(this.doc, "div", "nlc-mod");
      const to = el(this.doc, "button", "nlc-btn", entry.toSettings);
      to.type = "button";
      to.addEventListener("click", () => {
        this.dialog.close();
        this.d.openSettings(id);
      });
      bar.append(el(this.doc, "h3", "", name), to);
      s.append(bar);
      if (!this.d.isOn(id)) s.append(el(this.doc, "p", "nlc-off", "Off. Turn it on in Companion settings."));
      s.append(el(this.doc, "p", "", entry.what));
      const parts = el(this.doc, "div", "nlc-two");
      for (const { title, points } of entry.parts) {
        const part = el(this.doc, "div");
        const list2 = el(this.doc, "ul");
        list2.append(...points.map((t) => el(this.doc, "li", "", t)));
        part.append(el(this.doc, "h4", "", title), list2);
        parts.append(part);
      }
      s.append(parts);
      if (id === "badges") s.append(this.meanings());
      return s;
    }
    meanings() {
      const all = el(this.doc, "details");
      all.open = this.listOpen;
      all.addEventListener("toggle", () => {
        if (all.isConnected) this.listOpen = all.open;
      });
      const list2 = el(this.doc, "div", "nlc-list");
      for (const [name, badges] of badgeGroups()) {
        const g = el(this.doc, "section");
        const dl = el(this.doc, "dl");
        for (const b of badges) dl.append(el(this.doc, "dt", "", b.label), el(this.doc, "dd", "", BADGE_HELP[b.id] ?? ""));
        g.append(el(this.doc, "h5", "", name), dl);
        list2.append(g);
      }
      all.append(el(this.doc, "summary", "", "What each badge means"), list2);
      return all;
    }
  };
  function badgeGroups() {
    const out = [];
    for (const [menu, name] of MENUS) {
      out.push([name, BADGES.filter((b) => b.menu === menu && !b.tabOnly)]);
      if (menu === "fleet") out.push(["Fleet tabs only", BADGES.filter((b) => b.tabOnly)], ["Mining", BADGES.filter((b) => b.menu === "mining")]);
    }
    return out;
  }

  // src/update/record.ts
  var TRIES = 2;
  var NAME = "update";
  var count = (c) => c && typeof c.version === "string" && typeof c.n === "number" ? { version: c.version, n: c.n } : null;
  function readRecord(saved) {
    const r = saved.read(NAME) ?? {};
    return {
      at: typeof r.at === "number" && Number.isFinite(r.at) ? r.at : 0,
      fails: count(r.fails),
      misses: count(r.misses),
      starts: Array.isArray(r.starts) ? r.starts.filter((s) => s && typeof s.id === "string" && typeof s.version === "string" && typeof s.at === "number").slice(-20) : [],
      closed: typeof r.closed === "string" ? r.closed : ""
    };
  }
  function changeRecord(saved, fn) {
    const r = readRecord(saved);
    fn(r);
    return saved.write(NAME, r) === "saved";
  }
  var countOf = (c, version) => c?.version === version ? c.n : 0;
  var isBad = (r, version) => countOf(r.fails, version) >= TRIES;

  // src/update/versions.ts
  var MAX_SCRIPT = 1e6;
  var SHAPE = /^\d{1,5}\.\d{1,5}\.\d{1,5}$/;
  function newer(a, b) {
    const x = a.split(".").map(Number);
    const y = b.split(".").map(Number);
    for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return (x[i] ?? 0) > (y[i] ?? 0);
    return false;
  }
  function versionOf(code) {
    const head = code.slice(0, 2e3);
    if (!head.startsWith("// ==UserScript==") || !/^\/\/ @name +Nexus Legacy Companion$/m.test(head)) return null;
    const v = head.match(/^\/\/ @version +(\S+)$/m)?.[1];
    return v && SHAPE.test(v) ? v : null;
  }
  function readRelease(raw) {
    const r = raw;
    if (!r || typeof r !== "object") return null;
    if (typeof r.version !== "string" || !SHAPE.test(r.version)) return null;
    if (typeof r.sha256 !== "string" || !/^[0-9a-f]{64}$/.test(r.sha256)) return null;
    if (typeof r.size !== "number" || !(r.size > 0)) return null;
    return { version: r.version, sha256: r.sha256, size: r.size };
  }
  async function sha256(bytes) {
    return [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  // src/update/launch.ts
  var SETTLED_MS = 5e3;
  var SETTLED_AT_MOST_MS = 2e4;
  var STUCK_MS = 45e3;
  function launch2(win2, saved, installed, run, update) {
    if (win2.top !== win2 || win2.__nlc1) return;
    if (win2.__nlcSaved) return run();
    const running = update();
    const found = usable(saved, installed);
    if (!found) return run();
    const { version, code } = found;
    const id = Math.random().toString(36).slice(2);
    const doc2 = win2.document;
    if (!changeRecord(saved, (r) => {
      r.starts.push({ id, version, at: Date.now() });
    })) return run();
    const settled = () => {
      win2.removeEventListener("pagehide", settled);
      doc2.removeEventListener("visibilitychange", hidden);
      changeRecord(saved, (r) => {
        r.starts = r.starts.filter((s) => s.id !== id);
      });
    };
    const hidden = () => {
      if (doc2.visibilityState === "hidden") settled();
    };
    try {
      running(version);
      win2.__nlcSaved = version;
      new win2.Function(code)();
    } catch (e) {
      settled();
      running(installed);
      console.warn("[Nexus Legacy Companion]", e);
      if (e instanceof win2.EvalError) {
        saved.dropScript();
        return run();
      }
      const noted = failed(saved, version, 1);
      if (!win2.__nlc1) return run();
      if (noted) win2.location.reload();
      return;
    }
    win2.addEventListener("pagehide", settled);
    doc2.addEventListener("visibilitychange", hidden);
    let done = false;
    const started = () => {
      if (done) return;
      done = true;
      settled();
      if (countOf(readRecord(saved).fails, version)) changeRecord(saved, (r) => {
        r.fails = null;
      });
    };
    win2.setTimeout(started, SETTLED_AT_MOST_MS);
    const wait = () => win2.setTimeout(started, SETTLED_MS);
    if (doc2.readyState === "complete") wait();
    else win2.addEventListener("load", wait, { once: true });
  }
  function usable(saved, installed) {
    const code = saved.script();
    if (code === null) return null;
    const version = versionOf(code);
    if (version === null || !newer(version, installed)) {
      saved.dropScript();
      return null;
    }
    const now = Date.now();
    const stuck = readRecord(saved).starts.filter((s) => now - s.at > STUCK_MS || s.at > now);
    if (stuck.length) {
      const ids = new Set(stuck.map((s) => s.id));
      changeRecord(saved, (r) => {
        r.starts = r.starts.filter((s) => !ids.has(s.id));
      });
      const here = stuck.filter((s) => s.version === version && s.at <= now).length;
      if (here) failed(saved, version, here);
    }
    if (!isBad(readRecord(saved), version)) return { version, code };
    saved.dropScript();
    return null;
  }
  function failed(saved, version, times) {
    const noted = changeRecord(saved, (r) => {
      r.fails = { version, n: countOf(r.fails, version) + times };
    });
    if (isBad(readRecord(saved), version)) saved.dropScript();
    return noted;
  }

  // src/ui/updateBar.ts
  var UpdateBar = class {
    doc;
    d;
    bar = null;
    constructor(doc2, d) {
      this.doc = doc2;
      this.d = d;
    }
    show(version, have, kind) {
      const name = `${kind} ${version}`;
      if (this.bar?.isConnected && this.bar.dataset.for === name) return;
      this.remove();
      if (!this.doc.body) return;
      addStyle(this.doc, "nlc-update-style", BAR_CSS);
      const bar = el(this.doc, "div", "nlc-update");
      bar.dataset.for = name;
      bar.setAttribute("role", "status");
      bar.append(el(this.doc, "span", "", kind === "install" ? `Companion ${version} is out. You have ${have}.` : `Companion ${version} is ready.`));
      if (kind === "install") bar.append(this.link("Update now", this.d.install(version)));
      else bar.append(this.button("Reload now", () => this.d.reload()));
      bar.append(this.link("Release notes", this.d.notes));
      bar.append(this.button("Later", () => {
        this.d.close(version);
        this.remove();
      }));
      this.doc.body.append(bar);
      this.bar = bar;
    }
    remove() {
      this.bar?.remove();
      this.bar = null;
    }
    link(text, to) {
      const a = el(this.doc, "a", "", text);
      a.href = to;
      a.target = "_blank";
      a.rel = "noopener";
      return a;
    }
    button(text, fn) {
      const b = el(this.doc, "button", "", text);
      b.type = "button";
      b.addEventListener("click", fn);
      return b;
    }
  };

  // src/update/busy.ts
  var BOXES = '[role="dialog"],[role="alertdialog"],dialog[open],[class*="modal"],[class*="dialog"],[class*="overlay"],[class*="backdrop"],[class*="shade"]';
  var BOX_NAME = /(^|-)(modal|dialog|overlay|backdrop|shade)$/;
  var NOT_BOXES = /* @__PURE__ */ new Set(["planet-theme-overlay", "sidebar-backdrop"]);
  function dialogOpen(doc2) {
    for (const e of doc2.querySelectorAll(BOXES)) {
      const names = [...e.classList];
      if (names.some((n) => NOT_BOXES.has(n))) continue;
      if (!e.matches('[role="dialog"],[role="alertdialog"],dialog') && !names.some((n) => BOX_NAME.test(n))) continue;
      const s = doc2.defaultView.getComputedStyle(e);
      if (e.getClientRects().length && s.visibility !== "hidden" && s.opacity !== "0") return true;
    }
    return false;
  }
  var FIELDS = 'textarea,[contenteditable=""],[contenteditable="true"],input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=hidden])';
  var textOf = (e) => "value" in e ? String(e.value) : e.textContent ?? "";
  var ACTS = ["pointerdown", "keydown", "wheel", "touchstart"];
  var Activity = class {
    last;
    doc;
    before = /* @__PURE__ */ new WeakMap();
    now;
    constructor(doc2, now) {
      this.doc = doc2;
      this.now = now;
      this.last = now();
      for (const t of ACTS) doc2.addEventListener(t, this.onAct, { capture: true, passive: true });
    }
    onAct = (e) => {
      this.last = this.now();
      if (e.type !== "pointerdown" && e.type !== "keydown") return;
      for (const f of this.doc.querySelectorAll(FIELDS)) if (!this.before.has(f)) this.before.set(f, textOf(f));
    };
    unsaved() {
      for (const f of this.doc.querySelectorAll(FIELDS)) {
        const was = this.before.get(f);
        const text = textOf(f);
        if (was !== void 0 && text !== was && text.trim() !== "" && f.getClientRects().length) return true;
      }
      return false;
    }
    busy() {
      return this.unsaved() || dialogOpen(this.doc);
    }
  };

  // src/update/updater.ts
  var MIN = 6e4;
  var TIMES = {
    /** After the page starts. */
    first: 3e3,
    /** Between checks, over all tabs of this server. */
    every: 10 * MIN,
    /** The least time between checks when a page loads or comes back into view. */
    least: MIN,
    look: 15e3,
    untouched: 5 * MIN,
    hidden: MIN,
    /** How long a saved version waits for a quiet moment before the bar offers a reload. */
    offer: 60 * MIN,
    timeout: 3e4,
    /** Our own clock standing still for longer than this means the device slept or the page was put aside. */
    asleep: 2 * MIN
  };
  var MISSES = { offer: 2, stop: 5 };
  var Updater = class {
    d;
    ask;
    act;
    bar;
    ready = null;
    hiddenSince;
    checking = false;
    /** The version on this page. */
    version;
    looked = Date.now();
    /** Tabs don't all reload in the same moment. */
    stagger = Math.random() * 45e3;
    constructor(d) {
      this.d = d;
      this.version = d.version;
      const { win: win2 } = d;
      this.ask = win2.fetch.bind(win2);
      this.act = new Activity(win2.document, () => Date.now());
      this.hiddenSince = this.isHidden() ? Date.now() : null;
      this.bar = new UpdateBar(win2.document, {
        install: (v) => `${d.base}versions/nl-companion-${v}.user.js`,
        notes: d.notes,
        reload: () => win2.location.reload(),
        close: (v) => {
          changeRecord(d.saved, (r) => {
            r.closed = v;
          });
        }
      });
      win2.document.addEventListener("visibilitychange", () => {
        this.hiddenSince = this.isHidden() ? Date.now() : null;
        if (!this.isHidden()) this.back();
      });
      win2.addEventListener("pageshow", () => {
        if (!this.isHidden()) this.act.last = Date.now();
      });
      d.saved.onOtherTab((name) => {
        if (name === "update-script") this.noticeSaved();
      });
      win2.setTimeout(() => void this.check(TIMES.least), TIMES.first);
      win2.setInterval(() => this.look(), TIMES.look);
    }
    running(version) {
      this.version = version;
    }
    /** The player is here again. Nothing may reload in front of them. */
    back() {
      this.act.last = Date.now();
      void this.check(TIMES.least);
    }
    isHidden() {
      return this.d.win.document.visibilityState === "hidden";
    }
    look() {
      const now = Date.now();
      if (now - this.looked > TIMES.asleep || now < this.looked) this.act.last = now;
      this.looked = now;
      if (this.d.blocked()) {
        this.d.saved.dropScript();
        this.ready = null;
        return this.bar.remove();
      }
      void this.check(TIMES.every);
      this.maybeSwitch();
    }
    /** Another tab may have saved a newer version already. */
    noticeSaved() {
      const code = this.d.saved.script();
      const v = code === null ? null : versionOf(code);
      if (v === null || !newer(v, this.version) || isBad(readRecord(this.d.saved), v)) return false;
      if (this.ready?.version !== v) {
        this.ready = { version: v, since: Date.now() };
        this.bar.remove();
      }
      return true;
    }
    /** One tab at a time, so open tabs don't all download the same thing. */
    async check(gap) {
      const { locks } = this.d.win.navigator;
      if (!locks) return this.checkNow(gap);
      await locks.request("nlc1:update", { ifAvailable: true }, async (l) => {
        if (l) await this.checkNow(gap);
      });
    }
    async checkNow(gap) {
      const { saved } = this.d;
      const ago = Date.now() - readRecord(saved).at;
      if (this.checking || this.d.blocked() || ago >= 0 && ago < gap) return;
      this.checking = true;
      try {
        changeRecord(saved, (r) => {
          r.at = Date.now();
        });
        const rel = readRelease(await this.get(`version.json?t=${Date.now()}`, (res) => res.json()));
        if (!rel || !newer(rel.version, this.version)) return;
        if (isBad(readRecord(saved), rel.version)) return;
        if (this.noticeSaved() && !newer(rel.version, this.ready.version)) return;
        await this.take(rel);
      } catch {
      } finally {
        this.checking = false;
      }
    }
    async take(rel) {
      if (rel.size > MAX_SCRIPT || !this.mayRunSaved()) return this.offer(rel.version);
      const missed = countOf(readRecord(this.d.saved).misses, rel.version);
      if (missed >= MISSES.offer) this.offer(rel.version);
      if (missed >= MISSES.stop) return;
      let code;
      try {
        const bytes = await this.get(`versions/nl-companion-${rel.version}.user.js`, (res) => res.arrayBuffer());
        if (bytes.byteLength !== rel.size || await sha256(bytes) !== rel.sha256) throw new Error("checksum");
        code = new TextDecoder().decode(bytes);
        if (versionOf(code) !== rel.version) throw new Error("version");
      } catch {
        changeRecord(this.d.saved, (r) => {
          r.misses = { version: rel.version, n: missed + 1 };
        });
        if (missed + 1 >= MISSES.offer) this.offer(rel.version);
        return;
      }
      if (this.d.saved.keepScript(code) !== "saved") return this.offer(rel.version);
      this.noticeSaved();
    }
    mayRunSaved() {
      try {
        new this.d.win.Function("");
        return true;
      } catch {
        return false;
      }
    }
    /** Reads a whole file. The time limit covers the download too. */
    async get(file, read) {
      const { win: win2, base } = this.d;
      const stop = new win2.AbortController();
      const timer = win2.setTimeout(() => stop.abort(), TIMES.timeout);
      try {
        const res = await this.ask(base + file, { cache: "no-store", credentials: "omit", signal: stop.signal });
        if (!res.ok) throw new Error(String(res.status));
        return await read(res);
      } finally {
        win2.clearTimeout(timer);
      }
    }
    offer(version) {
      if (readRecord(this.d.saved).closed !== version) this.bar.show(version, this.version, "install");
    }
    maybeSwitch() {
      const r = this.ready;
      if (!r) return;
      const now = Date.now();
      const { saved, win: win2 } = this.d;
      const away = this.hiddenSince !== null && now - this.hiddenSince >= TIMES.hidden + this.stagger;
      const quiet = now - this.act.last >= TIMES.untouched + this.stagger;
      if ((away || quiet) && win2.navigator.onLine && saved.switched() !== r.version && !this.act.busy()) {
        if (!this.noticeSaved()) {
          this.ready = null;
          return;
        }
        if (saved.setSwitched(r.version)) return win2.location.reload();
      }
      if (now - r.since >= TIMES.offer && readRecord(saved).closed !== r.version) this.bar.show(r.version, this.version, "reload");
    }
  };

  // src/main.ts
  var win = window;
  var doc = document;
  function boot(saved) {
    win.__nlc1 = NLC_VERSION;
    if (win.__nl2) return void whenBody(sayOff);
    const settings = new Settings(saved);
    const needsNow = () => settings.isModuleOn("badges") ? needsOf(settings.data) : /* @__PURE__ */ new Set();
    const hideNow = () => settings.isModuleOn("badges") ? hideCss(settings.data.game) : "";
    let needs = needsNow();
    let board = null;
    let drawTimer = null;
    let off = false;
    const hub = new Hub({
      win,
      saved,
      needs: () => needs,
      showing: (key2) => !!board?.sources.has(key2),
      changed: () => soon(),
      blocked: () => {
        if (win.__nl2) turnOff();
        return off;
      },
      onPlayer: (who) => {
        settings.load(who);
        panel.refresh();
        guide.refresh();
      }
    });
    const menu = new MenuBadges(doc, (to) => void go(win, to), () => hub.serverNow());
    const panel = new Panel(doc, {
      settings,
      version: NLC_VERSION,
      trouble: (id) => {
        const b = BADGES.find((x) => x.id === id);
        if (b?.needs.some((n) => hub.unavailable(n))) return hub.commandCenter ? "The game refused the data for this one" : "Needs Command Center";
        return board?.broken.has(id) ? "Stopped working. The others are not affected" : "";
      },
      tableProblem: () => hub.table.problem,
      unknown: () => unknownBadges(doc),
      openGuide: (id) => guide.open(id)
    });
    const guide = new Guide(doc, { isOn: (id) => settings.isModuleOn(id), openSettings: (id) => panel.open(id) });
    function soon() {
      if (drawTimer === null && !off) drawTimer = win.setTimeout(draw, 60);
    }
    function draw() {
      drawTimer = null;
      if (off) return;
      if (win.__nl2) return turnOff();
      if (hub.player !== null) noteGenesis();
      if (hub.player === null || !settings.isModuleOn("badges")) {
        if (board) menu.draw({ menu: /* @__PURE__ */ new Map(), tab: /* @__PURE__ */ new Map(), broken: /* @__PURE__ */ new Set(), sources: /* @__PURE__ */ new Set() }, []);
        board = null;
        return;
      }
      const ctx = { store: hub.store, rows: { planet: hub.table.list("planet"), moon: hub.table.list("moon") }, now: hub.serverNow(), idle: settings.data.idle, genesisSeen: settings.data.genesisSeen };
      board = workOut(ctx, settings.data);
      menu.draw(board, extras());
    }
    function noteGenesis() {
      const newest = hub.store.data("bases")?.reports[0];
      const seen = settings.data.genesisSeen;
      if (newest === void 0) {
        if (seen === void 0 && hub.store.get("bases")) settings.change((s) => {
          s.genesisSeen = 0;
        });
        return;
      }
      const onTab = !!doc.querySelector('button.fleet-tab[data-fleet-tab="genesis"][aria-pressed="true"]') && doc.visibilityState === "visible";
      if (seen === void 0 || onTab && newest > seen) settings.change((s) => {
        s.genesisSeen = newest;
      });
    }
    function extras() {
      const moon2 = (hub.store.data("activity") ?? []).flatMap((p) => p.moons)[0];
      const out = [];
      if (moon2) out.push({ menu: "moons", label: "Moons", icon: "/images/moons/barren.webp", go: { path: `/moons/${moon2.id}` }, here: /^\/moons\// });
      if (hub.store.data("outposts")?.length) out.push({ menu: "outposts", label: "Outposts", icon: "/images/sections/outposts.webp", go: { path: "/mining", press: [OUTPOSTS_TAB] }, here: /^$/ });
      if (hub.store.data("leader")) out.push({ menu: "leader", label: "Leader", icon: "/images/ui-icons/flagship.webp", go: { path: "/leadership" }, here: /^\/leadership/ });
      return out;
    }
    function placeButtons() {
      const foot = doc.querySelector("aside.sidebar .sidebar-footer");
      if (!foot || foot.querySelector(".nlc-open")) return;
      foot.prepend(
        footButton("nlc-guide-open", "Companion guide", "/images/nav/guide.webp", () => guide.open()),
        footButton("nlc-open", "Companion settings", "/images/nav/commandCenter.webp", () => panel.open())
      );
    }
    function footButton(cls, label, art, open) {
      const b = el(doc, "button", `sidebar-link ${cls}`);
      b.type = "button";
      const icon = el(doc, "span", "sidebar-link-icon sidebar-link-art");
      icon.style.backgroundImage = `url(${art})`;
      icon.setAttribute("aria-hidden", "true");
      b.append(icon, el(doc, "span", "sidebar-link-label", label));
      b.addEventListener("click", open);
      return b;
    }
    settings.onChange(() => {
      if (off) return;
      needs = needsNow();
      addStyle(doc, "nlc-hide", hideNow());
      hub.needsChanged();
      soon();
    });
    saved.onOtherTab((name) => {
      if (settings.reloadIf(name)) {
        panel.refresh();
        guide.refresh();
      }
      hub.table.otherTab(name);
    });
    addStyle(doc, "nlc-style", CSS);
    addStyle(doc, "nlc-hide", hideNow());
    let placeTimer = null;
    const watch = new MutationObserver(() => {
      if (placeTimer !== null || off) return;
      placeTimer = win.setTimeout(() => {
        placeTimer = null;
        if (off) return;
        if (win.__nl2) return turnOff();
        placeButtons();
        menu.place();
      }, 120);
    });
    whenBody(() => {
      if (!off) {
        watch.observe(doc.body, { childList: true, subtree: true });
        placeButtons();
      }
    });
    function turnOff() {
      if (off) return;
      off = true;
      watch.disconnect();
      hub.stop();
      menu.remove();
      for (const e of doc.querySelectorAll(".nlc-open,.nlc-guide-open,.nlc-shade,#nlc-hide")) e.remove();
      sayOff();
    }
    const begin = () => win.setTimeout(() => {
      if (win.__nl2) return turnOff();
      if (!off) hub.start();
    }, LIMITS.startDelay);
    if (doc.readyState === "complete") begin();
    else win.addEventListener("load", begin, { once: true });
  }
  function whenBody(fn) {
    if (doc.body) fn();
    else doc.addEventListener("DOMContentLoaded", fn, { once: true });
  }
  function sayOff() {
    addStyle(doc, "nlc-style", CSS);
    if (doc.querySelector(".nlc-note")) return;
    const note = el(doc, "div", "nlc-note");
    note.setAttribute("role", "status");
    note.append(el(doc, "span", "", "Nexus Legacy Companion 1.0 is off because 0.5 is running. To use 1.0, turn 0.5 off in Tampermonkey and reload."));
    const ok = el(doc, "button", "", "OK");
    ok.type = "button";
    ok.addEventListener("click", () => note.remove());
    note.append(ok);
    doc.body.append(note);
  }
  function startUpdater(saved) {
    try {
      const u = new Updater({
        win,
        saved,
        version: NLC_VERSION,
        blocked: () => !!win.__nl2,
        base: `https://raw.githubusercontent.com/${"Foolio1000/nl-companion-dist"}/main/`,
        notes: `https://github.com/${"Foolio1000/nl-companion-dist"}/blob/main/CHANGELOG.md`
      });
      return (version) => u.running(version);
    } catch (e) {
      console.warn("[Nexus Legacy Companion]", e);
      return () => void 0;
    }
  }
  var storage2 = browserStorage(win);
  launch2(win, storage2, NLC_VERSION, () => boot(storage2), () => startUpdater(storage2));
})();
