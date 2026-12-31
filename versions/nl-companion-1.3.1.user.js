// ==UserScript==
// @name         Nexus Legacy Companion
// @namespace    https://github.com/foolio1000/nl-companion
// @version      1.3.1
// @description  Badges, planet tables, Ally Help and fleet templates for Nexus Legacy.
// @homepageURL  https://github.com/Foolio1000/nl-companion-dist
// @supportURL   https://github.com/Foolio1000/nl-companion-dist/issues
// @include      /^https:\/\/s\d+\.nexuslegacy\.space\//
// @run-at       document-start
// @grant        none
// @noframes
// @updateURL    https://raw.githubusercontent.com/Foolio1000/nl-companion-dist/main/nl-companion.user.js
// @downloadURL  https://raw.githubusercontent.com/Foolio1000/nl-companion-dist/main/nl-companion.user.js
// ==/UserScript==
"use strict";
const NLC_VERSION = "1.3.1";
"use strict";
(() => {
  // src/ui/calmIcons.ts
  /*!
   * Line icons from Lucide 1.96.0, https://lucide.dev
   *
   * ISC License
   *
   * Copyright (c) 2026 Lucide Icons and Contributors
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   * ---
   *
   * The following Lucide icons are derived from the Feather project:
   *
   * crosshair, log-out, moon
   *
   * The MIT License (MIT) (for the icons listed above)
   *
   * Copyright (c) 2013-present Cole Bemis
   *
   * Permission is hereby granted, free of charge, to any person obtaining a copy
   * of this software and associated documentation files (the "Software"), to deal
   * in the Software without restriction, including without limitation the rights
   * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
   * copies of the Software, and to permit persons to whom the Software is
   * furnished to do so, subject to the following conditions:
   *
   * The above copyright notice and this permission notice shall be included in all
   * copies or substantial portions of the Software.
   *
   * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
   * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
   * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
   * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
   * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
   * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
   * SOFTWARE.
   */
  var DRAWN = {
    "book-open": "<path d='M12 5v16'/><path d='M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z'/>",
    "building-2": "<path d='M10 12h4'/><path d='M10 8h4'/><path d='M14 21v-3a2 2 0 0 0-4 0v3'/><path d='M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2'/><path d='M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16'/>",
    calculator: "<rect width='16' height='20' x='4' y='2' rx='2'/><line x1='8' x2='16' y1='6' y2='6'/><line x1='16' x2='16' y1='14' y2='18'/><path d='M16 10h.01'/><path d='M12 10h.01'/><path d='M8 10h.01'/><path d='M12 14h.01'/><path d='M8 14h.01'/><path d='M12 18h.01'/><path d='M8 18h.01'/>",
    crosshair: "<circle cx='12' cy='12' r='10'/><line x1='22' x2='18' y1='12' y2='12'/><line x1='6' x2='2' y1='12' y2='12'/><line x1='12' x2='12' y1='6' y2='2'/><line x1='12' x2='12' y1='22' y2='18'/>",
    crown: "<path d='M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z'/><path d='M5 21h14'/>",
    "door-open": "<path d='M10 21H2'/><path d='M10 3H7a2 2 0 0 0-2 2v16'/><path d='M14 12h.01'/><path d='M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z'/><path d='M22 21h-3'/>",
    "flask-conical": "<path d='M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2'/><path d='M6.453 15h11.094'/><path d='M8.5 2h7'/>",
    globe: "<circle cx='12' cy='12' r='10'/><path d='M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20'/><path d='M2 12h20'/>",
    handshake: "<path d='m11 17 2 2a1 1 0 1 0 3-3'/><path d='m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4'/><path d='m21 3 1 11h-2'/><path d='M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3'/><path d='M3 4h8'/>",
    "heart-handshake": "<path d='M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762'/>",
    "layout-dashboard": "<rect width='7' height='9' x='3' y='3' rx='1'/><rect width='7' height='5' x='14' y='3' rx='1'/><rect width='7' height='9' x='14' y='12' rx='1'/><rect width='7' height='5' x='3' y='16' rx='1'/>",
    "log-out": "<path d='m16 17 5-5-5-5'/><path d='M21 12H9'/><path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'/>",
    mail: "<path d='m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'/><rect x='2' y='4' width='20' height='16' rx='2'/>",
    moon: "<path d='M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401'/>",
    orbit: "<path d='M20.341 6.484A10 10 0 0 1 10.266 21.85'/><path d='M3.659 17.516A10 10 0 0 1 13.74 2.152'/><circle cx='12' cy='12' r='3'/><circle cx='19' cy='5' r='2'/><circle cx='5' cy='19' r='2'/>",
    outpost: "<path d='M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16'/><circle cx='12' cy='12' r='2.5'/>",
    pickaxe: "<path d='m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999'/><path d='M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024'/><path d='M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069'/><path d='M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z'/>",
    rocket: "<path d='M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5'/><path d='M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09'/><path d='M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z'/><path d='M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05'/>",
    route: "<path d='M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15'/><circle cx='18' cy='19' r='3'/><circle cx='6' cy='5' r='3'/>",
    shield: "<path d='M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z'/>",
    store: "<path d='M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5'/><path d='M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244'/><path d='M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05'/>",
    swords: "<path d='m13 19 6-6'/><path d='M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5'/><path d='m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586'/><path d='m16 16 4 4'/><path d='m19 21 2-2'/><path d='m5 14 4 4'/><path d='m5 21-2-2'/><path d='M7.5 16.5 4 20'/>",
    trophy: "<path d='M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2'/><path d='M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2'/><path d='M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3'/><path d='M4 22h16'/><path d='M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z'/><path d='M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3'/>"
  };
  var MENU = [
    ["nav/overview", "layout-dashboard"],
    ["nav/buildings", "building-2"],
    ["nav/research", "flask-conical"],
    ["nav/shipyard", "rocket"],
    ["nav/logistics", "route"],
    ["nav/market", "store"],
    ["nav/fleet", "swords"],
    ["nav/mining", "pickaxe"],
    ["moons/barren", "moon"],
    ["sections/outposts", "outpost"],
    ["ui-icons/flagship", "crown"],
    ["nav/galaxy", "globe"],
    ["ui-icons/m-ally-help", "heart-handshake"],
    ["nav/alliance", "shield"],
    ["nav/stationOperations", "shield"],
    ["nav/diplomacy", "handshake"],
    ["nav/rankings", "trophy"],
    ["nav/messages", "mail"],
    ["nav/riftProject", "orbit"],
    ["nav/guide", "book-open"],
    ["nav/commandCenter", "layout-dashboard"],
    ["nav/battleSimulator", "calculator"],
    ["nav/warGames", "crosshair"],
    ["nav/lobby", "door-open"],
    ["nav/logout", "log-out"]
  ];
  var drawn = (name) => `url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>${DRAWN[name]}</svg>`.replace(/[<>#]/g, encodeURIComponent)}")`;
  var FLASK = drawn("flask-conical");
  var has = (picture) => `[style*="/${picture}."]`;
  var link = (picture) => `.sidebar-link-icon${has(picture)}`;
  var CALM_ICONS = [
    `:root{${[...new Set(MENU.map(([, name]) => name))].map((name) => `--nlc-i-${name}:${drawn(name)}`).join(";")}}`,
    ...MENU.map(([picture, name]) => `${link(picture)}{--nlc-i:var(--nlc-i-${name})}`),
    `${MENU.map(([picture]) => link(picture)).join(",")}{color:inherit!important;background:currentColor!important;-webkit-mask:var(--nlc-i) center/19px no-repeat!important;mask:var(--nlc-i) center/19px no-repeat!important;box-shadow:none!important;filter:none!important;transform:none!important;border-radius:0!important}`
  ].join("\n");

  // src/ui/calmStyle.ts
  var none = (list5) => `${list5.trim().split(/\s*\n\s*/).join(",")}{display:none!important}`;
  var MENU_COLOR = `.sidebar-link:not(.logout-btn,.sidebar-notice-link,.sidebar-poll-link,.active) .sidebar-link-icon{color:#5cc4f5!important}
.sidebar-link.sidebar-link-premium .sidebar-link-icon{color:#facc15!important}`;
  var F = ".fleet-page--command";
  var RECORD = ":is(.expedition-mission-card,.expedition-report-card)";
  var PICTURES = none(`
${F} .command-mission-art
.fleet-page .report-card>:is(.rep-icon-tile,.rep-battle-avatars)
${F} ${RECORD}>.command-record-art
${F} .command-event-art
${F} .wormhole-run-header>.fleet-activity-art
${F} .command-pirate-art
${F} .pirate-camp-card::before
.salvage-event-art
:is(.genesis-report,.genesis-intro,.xeno-report,.xeno-intro)>img
:is(.genesis-base-art,.genesis-core-art,.genesis-core-panel)>img
:is(.genesis-base-art,.genesis-core-art)::after
.system-item:not(:has(.system-avatar)) .system-illustration`);
  var EMPTY = `${F} :is(.command-debris-art,.command-mine-art,.command-wormhole-art){visibility:hidden!important;width:0!important;height:0!important;min-height:0!important;margin:0!important;border:0!important}`;
  var ROWS = `${F} .mission-card{grid-template-columns:0 minmax(0,1fr) auto!important;column-gap:4px!important}
@container fleet-layout (max-width:900px){${F} .mission-card{grid-template-columns:minmax(0,1fr) auto!important;column-gap:8px!important}${F} .mission-header{padding-left:0!important}}
.fleet-page .report-card{grid-template-columns:minmax(0,1fr) auto!important}
${F} .surveys-tab .report-card{grid-template-columns:minmax(0,1fr)!important}
.fleet-page .report-card>.rep-card-actions{grid-column:auto!important}
${F} ${RECORD}:has(>.command-record-art){min-height:0!important;padding-left:10px!important}
${F} .expedition-report-card:has(>.command-record-art)>.expedition-report-header{min-height:0!important;padding-left:0!important}
${F} .pirate-camp-card{padding-left:12px!important}
:is(.genesis-report,.genesis-intro,.genesis-base-card,.genesis-core-signal,.genesis-core-run,.genesis-core-panel,.xeno-report){grid-template-columns:minmax(0,1fr)!important}
.xeno-intro{grid-template-columns:minmax(0,1fr) auto!important}
:is(.genesis-base-art,.genesis-core-art){min-height:0!important;aspect-ratio:auto!important;background:none!important}
:is(.genesis-base-art>.genesis-status,.genesis-core-art>.genesis-core-badge){position:static!important;margin:10px 0 0 14px}.genesis-base-art>.genesis-status{display:inline-block}
.system-item:not(:has(.system-avatar)){grid-template-columns:minmax(0,1fr)!important;padding-left:16px!important}
.system-item:has(.system-avatar){--scene:none!important}
${F} .debris-tab :is(.command-debris-mission,.command-debris-field),${F} .wormhole-card{padding-left:0!important}
${F} .debris-tab .command-debris-mission{grid-template-columns:0 minmax(0,1fr) auto!important}
${F} .debris-tab .command-debris-field{grid-template-columns:0 minmax(0,1fr) 140px 154px 34px!important}
${F} .wormhole-card{grid-template-columns:0 minmax(160px,1fr) 90px minmax(140px,.75fr) minmax(115px,.55fr) auto!important}
${F} .wormhole-card[data-nlc-pve]{grid-template-columns:0 minmax(130px,1fr) 80px minmax(120px,.75fr) minmax(100px,.55fr) auto auto!important}
${F} .command-mine-list.owned{grid-template-columns:0 minmax(0,1fr) minmax(0,max-content)!important}
${F} :not(.owned)>.command-mine-row{grid-template-columns:0 minmax(0,1fr) auto!important}
@media(max-width:900px){${F} .command-mine-row{grid-template-columns:0 minmax(0,1fr) auto!important}}
@media(max-width:1200px){${F} .wormhole-card,${F} .wormhole-card[data-nlc-pve]{grid-template-columns:0 minmax(0,1fr) minmax(125px,.6fr) auto!important}}
@media(max-width:760px){.xeno-intro{grid-template-columns:minmax(0,1fr)!important}}
@media(max-width:600px){.fleet-page .report-card{grid-template-columns:minmax(0,1fr)!important}${F} .command-wormhole-art{display:none!important}${F} .wormhole-card,${F} .wormhole-card[data-nlc-pve]{grid-template-columns:minmax(0,1fr) auto!important;padding-left:8px!important}${F} :is(.wormhole-info,.wormhole-card>.nlc-pv-row){grid-column:1/-1!important}${F} .wormhole-header{grid-column:1!important}${F} .wormhole-card .wormhole-btn{grid-column:2!important}${F} .command-mine-row{grid-template-columns:0 minmax(0,1fr)!important}}
@container fleet-layout (max-width:900px){${F} .debris-tab .command-debris-mission{grid-template-columns:0 minmax(0,1fr)!important}${F} .debris-tab .command-debris-field{grid-template-columns:0 minmax(0,1fr) auto!important;column-gap:0!important;padding-left:10px!important}}`;
  var PLACES = `.progression-main-art,.progression-complete-art,${F} :is(.command-mode-card,.command-destination-card)>.fleet-activity-art,${F} .patrol-v2-preset-icon:has(>.fleet-activity-art),.ov-construction-queue-item>.entity-image{display:none!important}
.progression-complete{grid-template-columns:minmax(0,1fr)!important;grid-template-areas:none!important;padding-left:16px!important}
.progression-main,.progression-main.variant-pinned{grid-template-columns:minmax(0,1fr)!important;grid-template-areas:"body" "actions"!important;grid-template-rows:auto!important;padding-left:16px!important}
${F} :is(.command-mode-card,.command-destination-card):has(>.fleet-activity-art){padding-left:12px!important}
.ov-construction-queue-item{grid-template-columns:auto minmax(0,1fr) auto!important}
@media(max-width:640px){.ov-construction-queue-item{grid-template-columns:auto minmax(0,1fr)!important}.ov-construction-queue-status{grid-column:2!important}}
@media(min-width:961px){.topbar-command-core-art{display:none!important}.topbar-command-core{padding-left:16px!important}}
@media(min-width:961px) and (max-width:1480px){.topbar-command-core{padding-left:8px!important}}`;
  var BUTTONS = `
  add-rule-btn alliance-council-btn alliance-hero-btn alliance-public-back alliance-public-message ally-help-ask-btn artifact-bulk-transfer-open artifact-discard-btn back-btn
  bld-tab blocked-unblock-btn btn-xs btn-alliance-primary btn-alliance-small btn-invite spy-report-simulate outpost-rename-save
  build-btn cancel-build-btn cc-fleet-recall cc-fleet-refresh cc-hero-cta cc-infra-entry collect-salvage-btn colonize-btn colony-system-back
  combat-command-plan combat-engagement-report combat-sim-edit-fleets construction-supply-button construction-supply-trigger damage-repair-btn deactivate-btn demolish-btn dispatch-btn
  dockyard-build-btn entity-btn entity-hero-back entity-tab exchange-submit field-action-btn fleet-empty-cta foreign-fleet-defend-btn
  foreign-refuel-btn garrison-refuel-btn genesis-btn genesis-link gift-btn guild-open guild-visit-primary investigate-btn kick-btn
  leadership-dispatch-option-action leadership-quest-action linked-btn logi-bulk-btn logi-create-btn logi-route-gates map-action-btn mark-read-btn market-btn-danger-small
  market-btn-primary market-btn-small market-cosmetic-confirm-buy mentor-btn mining-repair-btn moon-discovery-scan moon-dispatch-btn moon-fleet-scrap-btn moon-fleet-tab
  moon-garrison-repair-btn moon-panel-submit moon-sensor-reports-clear ov-asteroid-mine-btn planet-card-relocation planet-relocation-store player-profile-back player-profile-btn profile-btn
  queue-cancel-btn rankings-tab ready-ships-btn report-back-btn res-branch-tab research-btn research-detail-cancel-btn research-detail-start-btn
  rp-primary rp-secondary scout-btn so-back so-danger moon-xeno-survey-btn spy-tab staged-combat-panel__retreat station-btn
  station-mini-btn store-category-tab survey-btn transfer-btn xeno-btn xeno-link pk-rules-button chat-find-mentor
  alliance-public-apply logi-empty-cta compact-combat-toggle research-plan-btn carrier-assignment-save combat-sim-run legal-back lobby-store-back
  connection-status-btn step-hint-hide system-delete-read ps-order-toolbar-btn colony-panorama-expand profile-genesis-copy music-mini-btn
  fleet-supply-toggle shard-open shard-trader-toggle chat-delete-confirm-btn chat-delete-cancel-btn chat-msg-delete chat-msg-report game-menu-btn
  upgrade-btn sy-repair-chip repair-building-btn-main fleet-supply-collapsed bread-item rmp-primary attack-alarm-offer pk-gathering-message-link`.trim().split(/\s+/).map((c) => `.${c}`).join(",");
  var INSIDE = `
  leadership-tabs leadership-branch-chips leadership-respec-panel dead-space-shield-controls quest-journal-navigation diplomacy-card-actions pact-proposal
  territory-storage-access-toolbar territory-management-status combat-auto-retreat command-mine-actions qol-tools guild-toolbar cc-fleet-error-state
  market-hub-card-header market-cosmetic-actions market-artifact-toggle-row market-artifact-payment-modes shard-checkout
  so-observation-tools so-actions game-chat-sections chat-channel-tabs chat-translation-preview-actions global-chat-report
  so-layout-toggle station-tabs station-report-share territory-capital-candidate territory-management-actions alliance-council-vote-actions
  player-profile-panel-title pk-mobile-tabs`.trim().split(/\s+/).map((c) => `.${c}`).join(",");
  var PLACED = '.fleet-clear-unread-btn:not(.read-reports-delete),.btn-tiny:not(.btn-repair),.pk-text-button:not(.pk-all-rewards),.recall-btn:not([style*="4px 8px"]),.mining-page-header .btn-small,.leadership-callsign-trigger,.so-heading button:not([aria-label]),.field-card button:not([class]),.swarm-outline:not(.small),.swarm-donate:not(.small),.artifact-bulk-selection-header .spy-max-btn,.research-timer .cancel-btn,.outpost-form .btn-small,.btn-repair[title$="from outpost resources"],.defense-repair-top-up>span:first-child,:is(.moon-overview-summary,.combat-sim-defense-toggle)>span,:is(.fleet-templates-section,.mining-modal) button[style*=flex]:not([class],[aria-label]),.game-content [role=tab],:is(.market-book-advanced,.report-participants)>summary';
  var TITLES = `:is(.section-label,.alliance-council-heading,.alliance-vulnerability-title,.combat-command-section-title,.cc-fleet-detail-label,.leadership-reward-heading,.flight-speed-label,.market-hub-section-title,.market-hub-storage-heading,.market-section-header,.fill-panel-header,.blocked-panel-title,.outpost-retirement-card-title,.moon-repair-ship-queue-title,.moon-scrap-header,.moon-panel-header,.moon-dispatch-header,.genesis-section-header,.defense-section-label,.score-card-heading,.repair-dialog-header,.survey-salvage-title,.pk-section-title,.alliance-pending-heading,.game-menu-setting-label,.spy-section h5,:is(.spy-modal-header,.colonize-modal-header) h3),:is(.territory-management-section-heading,.combat-engagements-panel__header)>div,:is(.alliance-announcement-header,.carrier-assignment-header)>span,:is(.inventory-mark-heading,.guild-visit-heading)>strong`;
  var WORDS = `${none(`
.section-icon
:is(.foreign-fleet-type,.moon-dispatch-type-btn,.dispatch-type-btn,.hostile-option-heading) .mission-type-icon
.progression-ship-glyph
.game-content :is(h1,h2,h3,h4) .ui-icon:not([style*="/lgWarning."])
.game-content :is(h1,h2,h3,h4)>:is(svg:first-child:not([class*=triangle-alert],[class*=chevron],.info-icon),img[src^="/images/nav/"])
.cc-category-icon-pill
.logi-section-title svg
.logi-hub-card [style*="/lgHub."]
.station-operations-link .ui-icon
.nlc-tab-icon
.mission-type-badge :is(.ui-icon,[style*="/icons/"])
:is(.fleet-tab,.alliance-tab,.quest-journal-tabs button,.logi-mode-pill,.logi-filter-chip,.market-tabs button,.cc-tab,.category-tab,.branch-tab,.rankings-tabs button) :is(.ui-icon,.finder-game-icon,[style*="/icons/"],svg)`)}
@media(min-width:769px){.ov-mission-type-chip .mission-type-icon,.progression-btn .ui-icon:not(.progression-btn-round-icon),:is(${BUTTONS},${PLACED},:is(${INSIDE}) button)>:is(.ui-icon,svg:not([class*=spin],[class*=external-link],[class*=arrow-right],[class*=chevron-right])):first-child,:is(${TITLES})>:is(.ui-icon:not([style*="/lgWarning."]),svg:not([class*=spin],[class*=triangle-alert],[class*=chevron])):first-child,.mining-idle a>img:first-child,.territory-management-section-heading>div>svg:first-child,:is(.spy-modal-header,.colonize-modal-header) h3>.mission-type-icon,.staged-combat-panel__header>.ui-icon,:is(.profile-tabs button,.mining-tab,.msg-tab,.message-inbox,.message-compose)>img:first-child{display:none!important}.cc-infra-entry{grid-template-columns:minmax(0,1fr) auto!important}.staged-combat-panel__header{grid-template-columns:minmax(0,1fr) 20px!important}}
.dead-space-shield-description{margin-left:0!important}`;
  var CALM_CSS = [CALM_ICONS, MENU_COLOR, PICTURES, EMPTY, ROWS, PLACES, WORDS].join("\n");

  // src/ui/style.ts
  var TOKENS = `
:root{
--nlc-panel:var(--vault-surface-solid,#081020);--nlc-raised:#0c182c;--nlc-edge:var(--vault-edge,rgba(120,200,255,.3));--nlc-soft:rgba(120,200,255,.12);
--nlc-hover:rgba(60,110,170,.28);--nlc-shade:rgba(5,6,11,.82);--nlc-accent:var(--vault-accent,#7ed4ff);--nlc-ink:var(--vault-text,#f1f6ff);--nlc-ink2:#d9e6f7;--nlc-dim:#c0cce0;
--nlc-warn:#fbbf24;--nlc-field:#050a14;--nlc-knob:#8fa3bd;--nlc-on:#2c79ad;
--nlc-grey-edge:rgba(192,204,224,.35);--nlc-grey-fill:rgba(192,204,224,.14);
--nlc-head:Orbitron,Rajdhani,sans-serif;--nlc-label:Rajdhani,"Exo 2",sans-serif;--nlc-body:Inter,system-ui,sans-serif;
--nlc-s1:13px;--nlc-s2:14px;--nlc-s3:16px;--nlc-s4:22px;--nlc-radius:8px;--nlc-z:5200}`;
  var CSS2 = `${TOKENS}
.nlc-b{cursor:pointer}
.nlc-b.nlc-grey,.nlc-tag{border-color:var(--nlc-grey-edge);background:var(--nlc-grey-fill);color:var(--nlc-dim)}
.fleet-tab .nlc-b{margin-left:4px}
.nlc-shape{width:28px;height:28px;margin:-4px 0;background:var(--nlc-accent);-webkit-mask:var(--nlc-shape) center/24px no-repeat;mask:var(--nlc-shape) center/24px no-repeat}
.nlc-corner:focus-visible,.nlc-b:focus-visible,.nlc-pop button:focus-visible,.nlc-set button:focus-visible,.nlc-set a:focus-visible,.nlc-new :focus-visible,.nlc-set input:focus-visible,.nlc-set select:focus-visible,.nlc-set summary:focus-visible{outline:2px solid var(--nlc-accent);outline-offset:2px}
.nlc-pop{position:fixed;z-index:var(--nlc-z);box-sizing:border-box;width:max-content;min-width:220px;max-width:min(420px,calc(100vw - 16px));max-height:calc(100vh - 16px);overflow-y:auto;padding:6px;background:var(--nlc-panel);border:1px solid var(--nlc-edge);border-radius:var(--nlc-radius);box-shadow:0 12px 32px var(--nlc-shade)}
.nlc-pop button{display:flex;align-items:baseline;justify-content:space-between;gap:16px;width:100%;min-height:34px;padding:7px 10px;border:0;border-radius:6px;background:none;color:var(--nlc-ink2);font:500 var(--nlc-s2)/1.35 var(--nlc-body);text-align:left;cursor:pointer}
.nlc-pop button:hover,.nlc-pop button:focus{background:var(--nlc-hover);color:var(--nlc-ink)}
.nlc-pop em{flex:none;font-style:normal;color:var(--nlc-dim);font-size:var(--nlc-s1);font-variant-numeric:tabular-nums}
.qol-idle-trigger[data-nlc-off]{display:none!important}
.qol-idle .nlc-idle-b{grid-row:1}
.planet-switcher-dropdown:is([data-nlc-two],[data-nlc-lab]) .ps-item>.qol-idle{grid-template-columns:repeat(3,var(--idle-size))}
.planet-switcher-dropdown[data-nlc-two][data-nlc-lab] .ps-item>.qol-idle{grid-template-columns:repeat(4,var(--idle-size))}
.planet-switcher-dropdown .qol-idle .nlc-idle-b:is([data-yard=O],[data-idle=research]){grid-column:3}
.planet-switcher-dropdown[data-nlc-two] .qol-idle .nlc-idle-b[data-idle=research]{grid-column:4}
.planet-switcher-dropdown:is([data-nlc-two],[data-nlc-lab]) .ps-gate:last-child{margin-right:100px}.planet-switcher-dropdown[data-nlc-two][data-nlc-lab] .ps-gate:last-child{margin-right:132px}
@media(pointer:coarse){.planet-switcher-dropdown:is([data-nlc-two],[data-nlc-lab]) .ps-gate:last-child{margin-right:130px}.planet-switcher-dropdown[data-nlc-two][data-nlc-lab] .ps-gate:last-child{margin-right:172px}}
/* Four icons at full size leave no room for the name on a phone. */
@media(max-width:540px){.planet-switcher-dropdown[data-nlc-two][data-nlc-lab] .ps-item>.qol-idle{--idle-size:30px}.planet-switcher-dropdown[data-nlc-two][data-nlc-lab] .ps-gate:last-child{margin-right:140px}}
.nlc-idle-b[data-yard]>.nlc-idle-i{transform:translate(-3px,-4px)}
.nlc-idle-b[data-yard]::before{content:attr(data-yard);position:absolute;right:3px;bottom:2px;font:700 10px/1 var(--nlc-body)}
.nlc-idle-i{width:17px;height:17px;background:currentColor;-webkit-mask:var(--nlc-idle) center/contain no-repeat;mask:var(--nlc-idle) center/contain no-repeat}
.nlc-idle-b{--nlc-idle:url(/images/ui-icons/shipyard.webp)}.nlc-idle-b[data-idle=building]{--nlc-idle:url(/images/ui-icons/upgrade.webp)}.nlc-idle-b[data-idle=research]{--nlc-idle:${FLASK}}
/* The same icons on the right of a page's header. The colours are the planet list's. */
.nlc-idles{position:relative;z-index:1;display:flex;flex:none;gap:6px;margin-left:auto;justify-self:end;align-self:center}
.nlc-idles .nlc-idle-b{position:relative;display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;margin:0;padding:0;border:1px solid #ffc86238;border-radius:6px;background:linear-gradient(#ffc86214 0 0),var(--nlc-panel);color:#ffd58a;cursor:pointer}
.nlc-idles .nlc-idle-b:hover{border-color:currentColor;background:linear-gradient(#ffc86230 0 0),var(--nlc-panel)}
.nlc-idles .nlc-idle-b:focus-visible{outline:2px solid var(--nlc-accent);outline-offset:2px}
.nlc-idles .nlc-idle-i{width:19px;height:19px}
.nlc-idles .is-muted{border-color:transparent;background:rgba(8,16,32,.75);color:#7893ab}.nlc-idles .is-muted:hover{background:linear-gradient(#7ed4ff14 0 0),var(--nlc-panel)}
.nlc-idles .is-muted::after{content:"";position:absolute;width:24px;height:1.5px;background:currentColor;box-shadow:0 0 0 1.5px var(--nlc-panel);transform:rotate(-45deg);pointer-events:none}
.ov-hero:has(>.nlc-idles){grid-template-columns:auto minmax(0,1fr) auto}
@media(max-width:480px){.sy-hero:has(>.nlc-idles){grid-template-columns:minmax(0,1fr)}:is(.bld-hero,.res-hero)>.nlc-idles{align-self:flex-end}}
@media(max-width:760px),(pointer:coarse){.nlc-idles .nlc-idle-b{width:38px;height:38px}}
.nlc-new{position:fixed;top:0;left:0;right:0;z-index:899;box-sizing:border-box;display:flex;flex-wrap:wrap;gap:0 16px;align-items:center;justify-content:center;min-height:34px;padding:2px 48px;padding-top:calc(2px + env(safe-area-inset-top,0px));background:var(--nlc-panel);border-bottom:1px solid var(--nlc-edge);color:var(--nlc-ink2);font:400 var(--nlc-s2)/1.4 var(--nlc-body)}
.nlc-new a,.nlc-new button{border:0;background:none;color:var(--nlc-accent);font:600 var(--nlc-s2)/28px var(--nlc-label);text-decoration:underline;cursor:pointer}.nlc-new a:hover,.nlc-new button:hover{color:var(--nlc-ink)}
.nlc-new button{position:absolute;right:8px;bottom:2px;width:30px;padding:0;font-size:20px;text-decoration:none}
body:has(>.nlc-update)>.nlc-new{display:none}
.nlc-shade{position:fixed;inset:0;z-index:var(--nlc-z);display:flex;align-items:center;justify-content:center;padding:16px;background:var(--nlc-shade)}
.nlc-set{box-sizing:border-box;width:min(1080px,100%);max-height:100%;overflow-y:auto;padding:22px;background:var(--nlc-panel);border:1px solid var(--nlc-edge);border-radius:var(--nlc-radius);color:var(--nlc-ink2);font:400 var(--nlc-s3)/1.5 var(--nlc-body);text-align:left}
.nlc-set:focus{outline:none}
.nlc-set header{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:6px}
.nlc-set h2{margin:0;font:700 var(--nlc-s4)/1.2 var(--nlc-head);color:var(--nlc-ink)}.nlc-set h2 small{font:400 var(--nlc-s2)/1.2 var(--nlc-body);color:var(--nlc-dim);white-space:nowrap}
.nlc-outs{display:flex;flex-wrap:wrap;gap:8px;margin-right:auto}.nlc-set a.nlc-btn{display:inline-flex;align-items:center;text-decoration:none}
@media(max-width:700px){.nlc-set header:has(.nlc-outs){flex-wrap:wrap}.nlc-set header:has(.nlc-outs) h2{flex:1}.nlc-outs{order:3;width:100%}}
.nlc-mod{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:18px 0 2px}
.nlc-mod .nlc-btn{margin-left:auto}
.nlc-all{display:flex;align-items:center;gap:14px;margin:12px 0 18px;padding:0 0 16px;border-bottom:1px solid var(--nlc-edge)}
.nlc-all small{display:block;font-size:var(--nlc-s2);color:var(--nlc-dim)}
.nlc-card{margin:14px 0;border:1px solid var(--nlc-edge);border-radius:var(--nlc-radius);overflow:hidden}
.nlc-bar{position:relative;display:flex;align-items:center;gap:14px;padding:12px 16px;background:var(--nlc-raised);border-bottom:1px solid var(--nlc-edge)}
.nlc-bar small{display:block;font-size:var(--nlc-s2);color:var(--nlc-dim)}
.nlc-bar:has(+[hidden]){border-bottom:0}.nlc-bar .nlc-sw{z-index:1}
.nlc-set .nlc-fold{padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.nlc-fold::before{content:"";position:absolute;inset:0}.nlc-bar:has(.nlc-fold:hover){background:rgba(148,163,184,.16)}
.nlc-set .nlc-fold:focus-visible{outline:none}.nlc-fold:focus-visible::before{outline:2px solid var(--nlc-accent);outline-offset:-2px;border-radius:var(--nlc-radius)}
.nlc-bar>div{padding-right:26px}.nlc-fold::after{content:"";position:absolute;right:20px;top:50%;width:9px;height:9px;margin-top:-7px;border:solid var(--nlc-dim);border-width:0 2px 2px 0;transform:rotate(45deg)}
.nlc-fold[aria-expanded=false]::after{margin-top:-5px;transform:rotate(-45deg)}
.nlc-in{padding:14px 16px 16px}
.nlc-in>.nlc-btn+div>.nlc-row:first-child{margin-top:12px}
.nlc-set h3{margin:0;font:700 var(--nlc-s4)/1.2 var(--nlc-label);color:var(--nlc-ink)}
.nlc-set h4{margin:14px 0 4px;font:700 var(--nlc-s3)/1.3 var(--nlc-label);color:var(--nlc-accent)}
.nlc-set h5{margin:16px 0 2px;font:600 var(--nlc-s2)/1.4 var(--nlc-label);color:var(--nlc-dim)}
.nlc-set p{margin:0 0 10px;font-size:var(--nlc-s2);color:var(--nlc-dim);max-width:68ch}
.nlc-all .nlc-copy{margin-top:8px}
.nlc-set p.nlc-warn{color:var(--nlc-warn)}
.nlc-set [hidden]{display:none!important}
.nlc-part{border-top:1px solid var(--nlc-edge)}.nlc-in>.nlc-btn+div>.nlc-part:first-child{margin-top:14px}.nlc-part .nlc-part:first-of-type{border-top:0}
.nlc-set .nlc-part>:is(h4,h5){position:relative;margin:0;padding:10px 34px 10px 0}.nlc-set .nlc-part>h5{font-size:var(--nlc-s3);color:var(--nlc-ink)}.nlc-part>:is(h4,h5):hover{background:rgba(148,163,184,.1);box-shadow:-8px 0 rgba(148,163,184,.1)}
.nlc-part>div{padding-bottom:12px}.nlc-part .nlc-part{padding-left:16px}
.nlc-row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:40px;border-top:1px solid var(--nlc-soft)}
.nlc-row>span:first-child{min-width:0}
.nlc-row small{display:block;font-size:var(--nlc-s1);color:var(--nlc-dim)}
.nlc-set .nlc-sw{position:relative;flex:none;width:42px;height:24px;padding:0;border:1px solid var(--nlc-edge);border-radius:12px;background:var(--nlc-field);cursor:pointer}
.nlc-set .nlc-sw::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:var(--nlc-knob)}
.nlc-set .nlc-sw[aria-checked=true]{border-color:var(--nlc-accent);background:var(--nlc-on)}
.nlc-set .nlc-sw[aria-checked=true]::after{left:21px;background:var(--nlc-ink)}
.nlc-set input.nlc-num{flex:none;box-sizing:border-box;width:84px;height:32px;padding:0 8px;border:1px solid var(--nlc-edge);border-radius:4px;background:var(--nlc-field);color:var(--nlc-ink);font:500 var(--nlc-s3) var(--nlc-body)}
.nlc-set .nlc-btn{--c:56,189,248;--t:#7fd3ff;--a:0;--h:.12;min-height:30px;padding:0 14px;border:1px solid rgba(var(--c),.55);border-radius:6px;background:rgba(var(--c),var(--a));color:var(--t);font:600 var(--nlc-s3) var(--nlc-label);cursor:pointer}
.nlc-set .nlc-btn.bad{--c:248,90,90;--t:#ff8585;--a:.17;--h:.28}.nlc-set .nlc-btn:hover{background:rgba(var(--c),var(--h));color:#fff}
.nlc-corner{position:fixed;right:16px;bottom:96px;z-index:calc(var(--nlc-z) - 1);min-height:40px;padding:0 14px;border:1px solid rgba(56,189,248,.55);border-radius:6px;background:var(--nlc-panel);color:#7fd3ff;font:600 var(--nlc-s3) var(--nlc-label);cursor:pointer}
.nlc-note{position:fixed;right:16px;bottom:16px;z-index:var(--nlc-z);display:flex;gap:14px;align-items:center;max-width:min(440px,calc(100vw - 32px));padding:12px 14px;background:var(--nlc-panel);border:1px solid var(--nlc-edge);border-radius:var(--nlc-radius);color:var(--nlc-ink2);font:400 var(--nlc-s2)/1.45 var(--nlc-body)}
.nlc-say{position:fixed;left:50%;bottom:calc(24px + var(--safe-area-bottom,env(safe-area-inset-bottom,0px)));z-index:calc(var(--nlc-z) + 1);transform:translateX(-50%);box-sizing:border-box;width:max-content;max-width:min(560px,calc(100vw - 32px));padding:11px 18px;border:1px solid #2fbf6b;border-radius:8px;background:#07281a;color:#9af0b9;font:600 15px/1.45 "Exo 2",sans-serif;box-shadow:0 8px 24px rgba(5,6,11,.8);pointer-events:none;animation:nlc-say .16s ease-out}
.nlc-say[hidden]{display:none}.nlc-say.bad{border-color:#c9505a;background:#3a1620;color:#ffc2c6}
@keyframes nlc-say{from{opacity:0;transform:translate(-50%,8px)}}@media(prefers-reduced-motion:reduce){.nlc-say{animation:none}}
.nlc-note.nlc-warned{border-color:var(--nlc-warn);flex-wrap:wrap}
.nlc-note button{flex:none;min-height:32px;padding:0 12px;border:1px solid rgba(56,189,248,.55);border-radius:6px;background:none;color:#7fd3ff;font:600 var(--nlc-s2) var(--nlc-label);cursor:pointer}
.nlc-set .nlc-guide p{font-size:var(--nlc-s3);color:var(--nlc-ink2)}
.nlc-set p.nlc-off,.nlc-set .nlc-guide p.nlc-off{color:var(--nlc-accent)}
.nlc-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 32px}
.nlc-two>:last-child:nth-child(odd){grid-column:1/-1}
.nlc-guide ul{margin:0;padding-left:20px;max-width:68ch;list-style:disc}
.nlc-guide li{margin:0 0 6px}
.nlc-guide details{margin-top:18px;border-top:1px solid var(--nlc-soft)}
.nlc-guide summary{padding:10px 0;font:700 var(--nlc-s3)/1.3 var(--nlc-label);color:var(--nlc-accent);cursor:pointer}
.nlc-list{columns:2;column-gap:32px}
.nlc-list section,.nlc-list>.nlc-row{break-inside:avoid}
.nlc-set .nlc-list h5{margin:0;padding-top:12px}
.nlc-set .nlc-pick{flex:none;width:160px;height:32px;padding:0 6px;border:1px solid var(--nlc-edge);border-radius:4px;background:var(--nlc-field);color:var(--nlc-ink);font:500 var(--nlc-s2) var(--nlc-body)}
.nlc-list dl{margin:0}
.nlc-list dt{padding-top:6px;border-top:1px solid var(--nlc-soft);color:var(--nlc-ink);font-size:var(--nlc-s2);font-weight:500}
.nlc-list dd{margin:0 0 8px;font-size:var(--nlc-s2);color:var(--nlc-dim)}
@media(max-width:400px){.nlc-part .nlc-part{padding-left:8px}.nlc-row:has(.nlc-pick){flex-wrap:wrap;gap:2px 12px;padding:6px 0}}@media(max-width:820px){.nlc-two{grid-template-columns:minmax(0,1fr);gap:8px}.nlc-list{columns:1}}
`;
  var BAR_CSS = `${TOKENS.replace(":root", ".nlc-update")}
.nlc-update{position:fixed;top:0;left:0;right:0;z-index:var(--nlc-z);display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center;justify-content:center;padding:6px 12px;background:var(--nlc-panel);border-bottom:1px solid var(--nlc-edge);color:var(--nlc-ink2);font:400 var(--nlc-s2)/1.45 var(--nlc-body)}
.nlc-update a,.nlc-update button{min-height:28px;padding:0 4px;border:0;background:none;color:var(--nlc-accent);font:600 var(--nlc-s2)/28px var(--nlc-label);text-decoration:underline;cursor:pointer}
.nlc-update a:focus-visible,.nlc-update button:focus-visible{outline:2px solid var(--nlc-accent);outline-offset:2px}
`;
  var waiting = /* @__PURE__ */ new Map();
  function addStyle(doc2, id2, css) {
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
      waiting.set(id2, css);
      return;
    }
    let s = doc2.getElementById(id2);
    if (!s) {
      s = doc2.createElement("style");
      s.id = id2;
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

  // src/general/calm.ts
  var STYLE = "nlc-calm-style";
  var LAST = "calm";
  var Calm = class {
    doc;
    saved;
    settings;
    constructor(doc2, saved2, settings) {
      this.doc = doc2;
      this.saved = saved2;
      this.settings = settings;
    }
    /** `on` says whether the General module is on. */
    apply(on) {
      const last = this.saved.read(LAST) === true;
      const calm = on && (!!this.settings.data.calm || !this.settings.known && last);
      if (this.settings.known && calm !== last) this.saved.write(LAST, calm);
      if (calm) addStyle(this.doc, STYLE, CALM_CSS);
      else this.stop();
    }
    /** Off the page. The player's choice is kept. */
    stop() {
      this.doc.getElementById(STYLE)?.remove();
    }
  };

  // src/data/slots.ts
  var FREE = /* @__PURE__ */ new Set(["patrol", "leadership_move"]);
  var OUT = /* @__PURE__ */ new Set(["outbound", "returning", "in_combat", "raiding", "mining", "exploring", "surveying", "stationed", "collecting", "inside_wormhole"]);
  var takesSlot = (m) => !m.route && !FREE.has(m.type) && OUT.has(m.status);
  var STRAIGHT_BACK = /* @__PURE__ */ new Set(["ally_help", "deliver", "investigate", "rogue_base_attack"]);
  var STAYS = /* @__PURE__ */ new Set(["surveying", "collecting"]);
  function freeAt(m) {
    if (m.status === "returning") return m.returnsAt;
    if (m.arrivesAt === void 0) return void 0;
    if (m.status === "outbound" && m.type === "relocate_outpost") return m.arrivesAt;
    if (m.leftAt === void 0) return void 0;
    const flight = m.arrivesAt - m.leftAt;
    if (m.status === "outbound") return STRAIGHT_BACK.has(m.type) ? m.arrivesAt + flight : void 0;
    return STAYS.has(m.status) && m.homeAt !== void 0 ? m.homeAt + flight : void 0;
  }
  var holding = (s, now) => s.missions.filter((m) => takesSlot(m) && !((freeAt(m) ?? Infinity) <= now));
  var usedSlots = (s, now) => holding(s, now).length;
  function nextSlotAt(s, now) {
    const out2 = holding(s, now);
    const over = out2.length - s.maxSlots;
    if (over < 0) return null;
    if (out2.some((m) => freeAt(m) === void 0 && (m.status === "returning" || m.status === "outbound" && STRAIGHT_BACK.has(m.type)))) return null;
    const times2 = out2.flatMap((m) => freeAt(m) ?? []).sort((a, b) => a - b);
    return times2[over] ?? null;
  }
  function slotsNow(known2, game, now) {
    const s = known2 ?? (game && { maxSlots: game.max, missions: game.list.map((m) => ({ id: Number(m.id), type: String(m.missionType), status: String(m.status), route: !!m.logisticsRouteId, ships: [] })) });
    return s && s.maxSlots > 0 ? { used: usedSlots(s, now), total: s.maxSlots } : null;
  }

  // src/tables/format.ts
  var RES_NAMES = { ore: "Ore", silicates: "Silicates", hydrogen: "Hydrogen", alloys: "Alloys", cryoIce: "Cryo-Ice", quantumDust: "Quantum Dust", plasmaCore: "Plasma Core", bioExtract: "Bio-Extract", darkMatter: "Dark Matter", antimatter: "Antimatter" };
  var inText = (r) => ["ore", "silicates", "hydrogen", "alloys"].includes(r) ? RES_NAMES[r].toLowerCase() : RES_NAMES[r];
  var full = (n) => Math.round(n).toLocaleString("en-US").replace("-", "−");
  var few = (n) => n < 9.95 ? String(+n.toFixed(1)) : full(n);
  function short(n) {
    if (n >= 999500) return `${(n / 1e6).toFixed(n >= 9995e4 ? 0 : n >= 9995e3 ? 1 : 2)}M`;
    if (n >= 9999.5) return `${+(n / 1e3).toFixed(n >= 99950 ? 0 : 1)}K`;
    return full(n);
  }
  var tiny = (n) => n >= 1e3 ? `${+(n / 1e3).toFixed(n >= 9950 ? 0 : 1)}K` : full(n);
  var UNITS = [[86400, "d"], [3600, "h"], [60, "m"], [1, "s"]];
  function span(seconds) {
    const s = Math.max(0, Math.round(seconds));
    const i = UNITS.findIndex(([n2]) => s >= n2);
    if (i < 0) return "0s";
    const [n, u] = UNITS[i];
    const next = UNITS[i + 1];
    const rest = next ? Math.floor(s % n / next[0]) : 0;
    return `${Math.floor(s / n)}${u}${rest ? ` ${rest}${next[1]}` : ""}`;
  }
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function when(t, now) {
    const d = new Date(t);
    const two = (n) => String(n).padStart(2, "0");
    const clock = `${two(d.getUTCHours())}:${two(d.getUTCMinutes())}`;
    return t - now < 6 * 864e5 ? `${DAYS[d.getUTCDay()]} ${clock}` : `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${clock}`;
  }
  var until = (t, now) => Math.floor(t / 864e5) === Math.floor(now / 864e5) ? when(t, now).slice(-5) : when(t, now);
  var SPELLED = { "œ": "oe", "æ": "ae", "ø": "o", "ß": "ss" };
  var plain = (s) => s.toLowerCase().normalize("NFD").replace(/\p{Mn}|[œæøß]|[_-]+/gu, (c) => SPELLED[c] ?? (/^[_-]/.test(c) ? " " : ""));
  var words = (key2) => key2.replace(/_/g, " ").trim().replace(/\b\w/g, (c) => c.toUpperCase());
  var and = (l) => l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} and ${l[l.length - 1]}`;

  // src/ui/sheet.ts
  var STILL_MS = 400;
  function h(doc2, tag, cls, a, ...kids) {
    const e = doc2.createElement(tag);
    if (cls) e.className = cls;
    if (tag === "button") e.setAttribute("type", "button");
    for (const [k2, v] of Object.entries(a)) {
      if (typeof v === "function") e.addEventListener(k2, v);
      else if (v === true) e.setAttribute(k2, "");
      else if (v !== false && v !== void 0) e.setAttribute(k2, String(v));
    }
    for (const k2 of kids) if (k2 || k2 === "") e.append(k2);
    return e;
  }
  var Sheet = class {
    root;
    doc;
    now;
    parts = /* @__PURE__ */ new Map();
    tip;
    away = null;
    say;
    sayTimer = null;
    /** What was where, and when that last changed. A click right after may have been aimed at another button. */
    layout = "";
    moved = 0;
    /** The start button pressed last. While `working`, it says so. */
    pressed = "";
    working = false;
    constructor(doc2, now, parts) {
      this.doc = doc2;
      this.now = now;
      this.root = h(doc2, "div", "nlc-t", {});
      for (const [name, tag, cls] of parts) {
        const at3 = h(doc2, tag, cls, {});
        this.parts.set(name, { at: at3, was: "" });
        this.root.append(at3);
      }
      this.say = h(doc2, "div", "t-say", { role: "status", hidden: true });
      this.root.append(this.say);
      this.tip = h(doc2, "div", "nlc-t-tip", { hidden: true, role: "tooltip" });
      this.root.addEventListener("pointerover", this.over);
      this.root.addEventListener("focusin", this.focused);
      this.root.addEventListener("pointerleave", () => this.hideSoon());
      this.tip.addEventListener("pointerenter", () => this.stay());
      this.tip.addEventListener("pointerleave", () => this.hideSoon());
      this.root.addEventListener("keydown", (e) => {
        if (e.target instanceof HTMLInputElement) e.stopPropagation();
      });
      this.root.addEventListener("keydown", (e) => {
        if (e.repeat && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);
      doc2.addEventListener("scroll", this.hideTip, true);
    }
    remove() {
      this.doc.removeEventListener("scroll", this.hideTip, true);
      const win2 = this.doc.defaultView;
      if (this.away !== null) win2?.clearTimeout(this.away);
      if (this.sayTimer !== null) win2?.clearTimeout(this.sayTimer);
      this.tip.remove();
      this.root.remove();
    }
    /** A short message at the foot of the page. Refusals stay longer. */
    tell(text, bad = false) {
      const win2 = this.doc.defaultView;
      if (this.sayTimer !== null) win2.clearTimeout(this.sayTimer);
      this.say.textContent = text;
      this.say.classList.toggle("bad", bad);
      this.say.hidden = false;
      this.sayTimer = win2.setTimeout(() => {
        this.say.hidden = true;
      }, bad ? 9e3 : 4e3);
    }
    /** True while the player has a list open, which drawing again would close. */
    get inUse() {
      return this.doc.activeElement instanceof HTMLSelectElement && this.root.contains(this.doc.activeElement);
    }
    at(name) {
      return this.parts.get(name).at;
    }
    /** Says what is where now, so a click that comes right after something moved doesn't count. */
    placed(layout) {
      if (layout !== this.layout) {
        this.layout = layout;
        this.moved = Date.now();
      }
    }
    /** True while the player points at the table or is in it with the keyboard. Rows must then stay where they are. */
    get inHand() {
      const table = this.at("table");
      return table.matches(":hover") || !!table.querySelector(":focus-visible");
    }
    /** Builds a part again only when what it shows has changed. Keeps the focus and what is being typed. */
    part(name, from, build) {
      const p = this.parts.get(name);
      const now = JSON.stringify(from);
      if (now === p.was) return;
      p.was = now;
      const old = p.at.contains(this.doc.activeElement) ? this.doc.activeElement : null;
      const key2 = old?.dataset.k;
      const caret = old instanceof HTMLInputElement && old.selectionStart !== null ? [old.selectionStart, old.selectionEnd] : null;
      const kids = build().filter((k2) => !!k2);
      p.at.replaceChildren(...kids, ...p.at.querySelectorAll(":scope>[data-nlc-keep]"));
      if (!this.tip.hidden) this.hideTip();
      if (!key2) return;
      const again = p.at.querySelector(`[data-k="${CSS.escape(key2)}"]`);
      again?.focus({ preventScroll: true });
      if (caret && again instanceof HTMLInputElement) again.setSelectionRange(caret[0], caret[1]);
    }
    /** The clocks and bars. Runs once a second and changes only text and widths. */
    tick() {
      const now = this.now();
      for (const e of this.root.querySelectorAll("[data-ends]")) {
        const left = Math.round((Number(e.dataset.ends) - now) / 1e3);
        const text = left > 0 ? span(left) : e.dataset.done ?? "Finishing";
        if (e.textContent !== text) e.textContent = text;
      }
      for (const e of this.root.querySelectorAll("[data-from]")) {
        const from = Number(e.dataset.from);
        e.style.width = `${Math.min(100, Math.max(0, (now - from) / (Number(e.dataset.to) - from) * 100)).toFixed(1)}%`;
      }
    }
    img(src, alt) {
      const i = h(this.doc, "img", "", { src, alt, loading: "lazy", decoding: "async" });
      i.addEventListener("error", () => {
        i.style.visibility = "hidden";
      }, { once: true });
      return i;
    }
    /** A button that can't be used now still takes the focus and shows why on hover. */
    button(cls, k2, text, click, off2 = false) {
      const start = k2.startsWith("go:") && !cls;
      return h(this.doc, "button", `go${cls ? ` ${cls}` : ""}`, { "data-k": k2, "aria-disabled": off2 ? "true" : void 0, "data-tip": typeof off2 === "string" && off2 ? off2 : void 0, click: (e) => {
        const { detail } = e;
        if (off2 || detail > 1 || detail === 1 && Date.now() < this.moved + STILL_MS) return;
        this.pressed = start ? k2 : "";
        click();
      } }, start && off2 && this.working && k2 === this.pressed ? "Starting…" : text);
    }
    /** The name of a planet, which opens it. Not a button: one that doesn't fit would be left out whole, and text is cut where the room ends. */
    planet(k2, name, open2) {
      return h(this.doc, "a", "to pl", {
        role: "link",
        tabindex: 0,
        "data-k": k2,
        "data-tip": name.length > 12 ? name : void 0,
        click: (e) => {
          const { detail } = e;
          if (detail > 1 || detail === 1 && Date.now() < this.moved + STILL_MS) return;
          open2();
        },
        keydown: (e) => {
          if (e.key === "Enter") open2();
        }
      }, name);
    }
    /* The hover text. */
    over = (e) => {
      const t = e.target.closest?.("[data-tip]");
      if (t) this.show(t);
      else this.hideSoon();
    };
    focused = (e) => {
      const t = e.target;
      if (t.matches("[data-tip]:focus-visible")) this.show(t);
    };
    stay() {
      if (this.away !== null) this.doc.defaultView.clearTimeout(this.away);
      this.away = null;
    }
    hideSoon() {
      if (this.tip.hidden || this.away !== null) return;
      this.away = this.doc.defaultView.setTimeout(this.hideTip, this.tip.classList.contains("link") ? 300 : 0);
    }
    hideTip = () => {
      this.stay();
      this.tip.hidden = true;
    };
    /** Something to add to the hover text of one element. */
    tipMore(_t) {
      return [];
    }
    show(t) {
      this.stay();
      const { tip, doc: doc2 } = this;
      tip.classList.toggle("link", !!t.dataset.link);
      tip.textContent = t.dataset.tip;
      for (const k2 of this.tipMore(t)) if (k2) tip.append(k2);
      if (!tip.isConnected) doc2.body.append(tip);
      tip.hidden = false;
      const r = t.getBoundingClientRect();
      const wide = doc2.defaultView.innerWidth;
      tip.style.left = `${Math.max(8, Math.min(wide - tip.offsetWidth - 8, r.right - tip.offsetWidth))}px`;
      tip.style.top = `${r.top - tip.offsetHeight - 6 < 4 ? r.bottom + 6 : r.top - tip.offsetHeight - 6}px`;
    }
  };

  // src/ui/tableStyle.ts
  var TABLE_CSS = `
@keyframes nlc-late{from{visibility:hidden}to{visibility:visible}}
[data-nlc-t=table]>:not(.nlc-t,.ark-panel,.eternal-rules-panel){display:none!important}
.nlc-t,.nlc-t-tip,.nlc-ask{--f:'Exo 2',sans-serif;--panel:var(--nlc-panel);--raised:var(--nlc-raised);--edge:var(--nlc-edge);--soft:var(--nlc-soft);--accent:var(--nlc-accent);--ink:var(--nlc-ink);--ink2:var(--nlc-ink2);--dim:var(--nlc-dim);--low:#93a4bd;--warn:var(--nlc-warn);--short:#ff7373;--good:#4ade80;--hover:rgba(60,110,170,.2)}
.nlc-t{display:grid;gap:12px;margin-bottom:16px;color:var(--ink2);font:15px/1.45 var(--f);text-align:left}
.nlc-t *,.nlc-t-tip,.nlc-ask *{box-sizing:border-box}.nlc-t>*,.nlc-t div,.nlc-t section{min-width:0}
.nlc-t [hidden]{display:none!important}
.nlc-t button,.nlc-ask button{margin:0;font:600 15px var(--f);letter-spacing:normal;text-transform:none;color:var(--ink2);cursor:pointer}
.nlc-t :focus-visible,.nlc-ask :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.nlc-t .t-seg button{min-height:30px;padding:0 11px;border:1px solid transparent;border-radius:6px;background:none;font-size:15px;font-weight:500;color:var(--ink2)}
.nlc-t .t-seg button:hover{background:var(--hover);color:var(--ink)}
.nlc-t .t-seg,.nlc-t .ticks{display:inline-flex;flex-wrap:wrap;gap:2px;align-items:center;padding:3px;border:1px solid rgba(120,200,255,.14);border-radius:9px;background:rgba(8,16,32,.7)}
.nlc-t .t-seg button[aria-pressed=true]{border-color:rgba(126,212,255,.55);background:rgba(56,189,248,.18);color:#a9e1ff}
.nlc-t .ticks{gap:0}.nlc-t .tick{display:inline-flex;align-items:center;gap:8px;min-height:30px;margin:0;padding:0 9px;font:500 15px var(--f);color:var(--ink2);cursor:pointer}.nlc-t .tick+.tick{border-left:1px solid rgba(120,200,255,.14)}
.nlc-t .tick:hover{color:var(--ink)}.nlc-t .tick input{color-scheme:dark;width:18px;height:18px;margin:0;accent-color:#38bdf8}
.nlc-t .t-more{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;width:100%}
.nlc-t .t-panel{background:var(--panel);border:1px solid rgba(120,200,255,.1);border-radius:10px}
.nlc-t .t-head{position:relative;overflow:hidden;display:flex;flex-wrap:wrap;gap:4px 28px;align-items:center;min-height:68px;padding:12px 20px}
.nlc-t .t-art{position:absolute;inset:0;background:center 46%/cover;opacity:.55}
.nlc-t .t-head::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#081020 12%,rgba(8,16,32,.72) 60%,rgba(8,16,32,.25))}
.nlc-t .t-head h1,.nlc-t .t-facts{position:relative;z-index:1}
.nlc-t h1{margin:0;font:600 22px/1.2 Orbitron,sans-serif;color:var(--ink)}
.nlc-t .t-facts{display:flex;flex-wrap:wrap;gap:2px 20px;font:500 16px var(--f);color:var(--dim)}
.nlc-t .t-facts b{color:var(--ink);font-weight:600}.nlc-t .t-facts b.w,.nlc-t .t-facts .up{color:var(--warn)}.nlc-t .t-facts .up{font-weight:600}
.nlc-t .t-queue{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.nlc-t .q{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;gap:4px 14px;align-items:center;padding:9px 12px;border-radius:10px;font-variant-numeric:tabular-nums;background:linear-gradient(rgba(56,189,248,.06) 0 0),var(--panel);border:1px solid rgba(120,200,255,.22)}
.nlc-t .q>img{width:40px;height:40px;border-radius:7px;object-fit:cover}
.nlc-t .q strong{font-size:16px;font-weight:600;color:var(--ink)}.nlc-t .q strong span{font-weight:500;color:var(--dim);margin-left:7px}
.nlc-t .q p{margin:0;font-size:13.5px;color:var(--dim)}.nlc-t .q .t{text-align:right;font-size:15px;color:var(--ink);font-weight:600}.nlc-t .q .t small{display:block;font-size:13px;font-weight:400;color:var(--dim)}
.nlc-t .q.now{padding:10px 14px;background:linear-gradient(rgba(240,169,27,.07) 0 0),var(--panel);border-color:rgba(240,169,27,.5)}
.nlc-t .q.now.wide{grid-column:1/-1}.nlc-t .q.now>img{width:48px;height:48px;grid-row:1/3}
.nlc-t .q.now strong{font-size:17px}.nlc-t .q.now .t{font-size:17px;color:#ffd166}
.nlc-t .t-bar{grid-column:2/-1;height:4px;border-radius:2px;background:rgba(255,209,102,.18);overflow:hidden}.nlc-t .t-bar i{display:block;height:100%;background:#f0a91b}
.nlc-t .q.hurt{grid-column:1/-1;background:linear-gradient(rgba(248,90,90,.09) 0 0),var(--panel);border-color:rgba(248,90,90,.5)}.nlc-t .q.hurt .act{flex-wrap:wrap;justify-content:flex-end}
.nlc-t .q input,.nlc-ask .give input{width:76px;height:26px;margin:0;padding:0 8px;text-align:right;font:500 14px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px}.nlc-t .q.hurt strong span{color:var(--short)}.nlc-t .q .rare{display:inline-flex;align-items:center;gap:3px;margin-right:10px}.nlc-t .q .rare img{width:20px;height:20px}
.nlc-t .yard{display:flex;flex-direction:column;gap:8px}.nlc-t .yard h2{margin:0;font:700 15px var(--f);color:var(--accent)}
.nlc-t .t-queue>.rest{grid-column:1/-1;justify-self:center;width:auto;padding:0 14px}.nlc-t .q .act{display:flex;gap:8px;align-items:center}.nlc-t .q .act .go{width:auto;padding:0 12px}
.nlc-t .t-tools{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;padding:6px 8px}
.nlc-t .t-gap{flex:1}
.nlc-t input[type=search]{height:36px;width:190px;max-width:100%;margin:0;padding:0 12px;font:500 16px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--soft);border-radius:8px}
.nlc-t input::placeholder{color:var(--low)}
.nlc-t .t-scroll{overflow-x:auto}
.nlc-t table{width:100%;min-width:1120px;border-collapse:collapse;border-spacing:0;table-layout:fixed;font-variant-numeric:tabular-nums}
.nlc-t th,.nlc-t td{padding:0 6px;border:0;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle;background:none;text-transform:none;letter-spacing:normal}
.nlc-t .tight :is(th,td){padding:0 5px}
.nlc-t td{font-size:14px;color:var(--ink2)}
.nlc-t th.l,.nlc-t td.l{text-align:left}.nlc-t th:first-child,.nlc-t td:first-child{padding-left:16px}.nlc-t th:last-child,.nlc-t td:last-child{padding-right:12px}
.nlc-t thead th{overflow:visible;height:36px;border-bottom:1px solid rgba(120,200,255,.16)}
.nlc-t thead tr th:first-child{border-top-left-radius:9px}.nlc-t thead tr th:last-child{border-top-right-radius:9px}
.nlc-t thead button{display:inline-flex;align-items:center;gap:5px;height:34px;padding:0;border:0;background:none;color:#a3b4cc;font-size:13.5px;font-weight:500}
.nlc-t thead button:hover,.nlc-t thead [aria-sort] button{color:var(--accent)}
.nlc-t thead img{width:24px;height:24px}
.nlc-t .group td{--band:30px;height:calc(var(--band) + 12px);padding:12px 12px 0 16px;text-align:left;background:linear-gradient(90deg,#5cc4f5 0 3px,rgba(56,189,248,.19) 3px,rgba(56,189,248,.07)) 0 100%/100% var(--band) no-repeat}
.nlc-t tbody .group:first-child td{height:var(--band);padding-top:0}
.nlc-t .group button:not(.go),.nlc-t .group div{display:flex;align-items:center;gap:8px;width:100%;height:var(--band);padding:0;border:0;background:none;font:600 13px var(--f);letter-spacing:.07em;text-transform:uppercase;color:var(--accent)}
.nlc-t .group span{color:#a3b4cc;font-weight:500;letter-spacing:0}
.nlc-t .group .go.all{justify-content:center;width:auto;height:24px;min-height:0;padding:0 12px;letter-spacing:normal;text-transform:none;white-space:nowrap}
.nlc-t .group button:not(.go):hover{color:#b8e6ff}.nlc-t .row{cursor:pointer}
.nlc-t .row td{height:37px;border-top:1px solid rgba(120,200,255,.08)}.nlc-t .group+.row td{border-top:0}
.nlc-t .row:hover td{background:var(--hover)}
.nlc-t .row.open td{background:rgba(60,110,170,.14)}
.nlc-t .name button{display:block;width:100%;height:35px;padding:0;border:0;background:none;font:600 15px var(--f);color:var(--ink);text-align:left;overflow:hidden;text-overflow:ellipsis}
.nlc-t .dim{color:var(--low)}.nlc-t .short{color:var(--short)}.nlc-t .good{color:var(--good)}
.nlc-t .lv{color:var(--dim)}.nlc-t .lv b{color:#5cc4f5;font-weight:500}
.nlc-t td .rare{display:inline-flex;vertical-align:middle;align-items:center;gap:3px;margin-left:7px}.nlc-t td .rare:first-child{margin-left:0}.nlc-t td .rare img{width:22px;height:22px}
.nlc-t .go,.nlc-ask .go{--c:56,189,248;--t:#b8e6ff;--a:.3;--h:.42;width:100%;height:26px;min-height:0;padding:0 4px;border:1px solid rgba(var(--c),.55);border-radius:6px;background:rgba(var(--c),var(--a));color:var(--t);font-weight:600;font-size:13.5px}
.nlc-t .row td>.go{display:block;width:auto;min-width:min(108px,100%);max-width:100%;margin-left:auto}
.nlc-t .go:hover,.nlc-ask .go:hover{background:rgba(var(--c),var(--h));color:#fff}
.nlc-t .t-head .go{background:linear-gradient(rgba(var(--c),var(--a)) 0 0),var(--panel)}.nlc-t .t-head .go:hover{background:linear-gradient(rgba(var(--c),var(--h)) 0 0),var(--panel)}
.nlc-t .go.q2,.nlc-ask .go.q2{--t:#7fd3ff;--a:0;--h:.14}
.nlc-t .go.bad,.nlc-ask .go.bad{--c:248,90,90;--t:#ff8585;--a:.17;--h:.28}
.nlc-t .go.need{--c:240,169,27;--t:#ffc84a;--a:.17;--h:.28}
:is(.nlc-t,.nlc-ask) .go[aria-disabled=true],:is(.nlc-t,.nlc-ask) .go[aria-disabled=true]:hover,.nlc-ask .go:disabled{border-color:rgba(148,163,184,.2);background:none;color:#8294ae;cursor:default}
.nlc-t .best{display:inline-block;padding:1px 7px;margin:0 -7px;border-radius:9px;background:rgba(74,222,128,.18);color:#6ff0a0}.nlc-t .fx .best{margin:0}
.nlc-t .frag{display:flex;align-items:center;gap:8px;margin:0;font:500 14px var(--f);color:#b9c6d8}.nlc-t .frag select{width:auto;height:26px;font:500 14px var(--f);color:inherit;background:#050812;border:1px solid var(--soft);border-radius:6px;padding:0 6px}
.nlc-t .why{display:block;font:500 14px/17px var(--f);color:var(--low);white-space:normal;text-align:right}.nlc-t .why .to{white-space:normal;text-align:right;vertical-align:bottom}.nlc-t td.rares{padding-top:3px;padding-bottom:3px;white-space:normal}
.nlc-t .buy{display:grid;grid-template-columns:50px 42px minmax(0,1fr);gap:4px}.nlc-t .buy .go{padding:0 1px}
.nlc-t .buy input{width:100%;height:26px;margin:0;padding:0 6px;text-align:right;font:500 14px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px}
.nlc-t .more td{padding:2px 16px 14px!important;text-align:left;white-space:normal;background:rgba(60,110,170,.14)}
.nlc-t .more div{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center;justify-content:space-between}.nlc-t .more p{margin:0;max-width:92ch;font-size:14px;color:var(--dim)}
.nlc-t .more .facts{flex:1 1 560px;display:grid;gap:4px;justify-content:stretch}.nlc-t .more .facts b{color:var(--ink2);font-weight:600}.nlc-t .more .facts .hot{color:var(--warn)}
.nlc-t .to{padding:0;border:0;background:none;color:var(--accent);font:inherit;text-decoration:underline;text-underline-offset:3px}.nlc-t .to:hover{color:var(--ink)}.nlc-t .to.no{color:var(--short)}.nlc-t .why .to{color:inherit}
.nlc-t .pl{color:inherit;cursor:pointer;text-decoration-color:rgba(126,212,255,.45)}.nlc-t .pl:hover,.nlc-t .why .pl:hover{color:var(--accent);text-decoration-color:currentColor}
.nlc-t .more nav{display:flex;flex-wrap:wrap;gap:8px}.nlc-t .more nav button{width:auto;padding:0 12px}
.nlc-t .none{padding:12px 16px!important;text-align:left!important;color:var(--low);white-space:normal!important}
.nlc-t .t-say{position:fixed;left:50%;bottom:24px;z-index:var(--nlc-z);transform:translateX(-50%);max-width:min(560px,calc(100vw - 32px));padding:11px 16px;border:1px solid var(--edge);border-radius:8px;background:#0f2238;color:var(--ink);box-shadow:0 8px 24px rgba(5,6,11,.8)}
.nlc-t .t-say.bad{border-color:#c9505a;background:#3a1620}
.nlc-t-tip{position:fixed;z-index:calc(var(--nlc-z) + 1);max-width:300px;padding:7px 11px;border:1px solid var(--edge);border-radius:7px;background:#0f2238;color:var(--ink);font:400 14px/1.45 var(--f);box-shadow:0 8px 24px rgba(5,6,11,.8);pointer-events:none}
.nlc-t-tip.link{pointer-events:auto}.nlc-t-tip b{display:block;color:var(--short)}
.nlc-t-tip button{padding:0;border:0;background:none;color:var(--accent);font:600 14px var(--f);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.nlc-set.nlc-small{width:min(460px,100%)}
.nlc-ask{font:400 15px/1.45 var(--f)}.nlc-ask p{margin:0 0 12px}.nlc-ask p:last-of-type{margin-bottom:0}
.nlc-ask input{margin-left:6px}.nlc-ask .short{color:var(--short)}.nlc-ask .short:empty{display:none}.nlc-ask .gives{max-height:min(320px,45vh);margin:10px 0;overflow-y:auto}.nlc-ask .give{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:38px;padding-right:4px}.nlc-ask .back{display:flex;flex-wrap:wrap;gap:6px 16px;margin:12px 0;color:var(--ink);font-weight:600}.nlc-ask .back span{display:inline-flex;align-items:center;gap:5px}.nlc-ask .back img{width:22px;height:22px}
.nlc-ask footer{display:flex;justify-content:flex-end;gap:10px;margin-top:16px}.nlc-ask footer .go{width:auto;height:32px;padding:0 16px}
.nlc-ask .from{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;min-height:40px;margin-top:8px;padding:6px 14px;border:1px solid rgba(56,189,248,.55);border-radius:7px;background:none;color:var(--ink);text-align:left}.nlc-ask .from:hover{background:rgba(56,189,248,.12)}.nlc-ask .from small{color:var(--dim);font-size:13.5px;font-weight:500}
.nlc-set .nlc-vals+.nlc-btn{margin-top:12px}.nlc-set .nlc-vals{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 32px}
.nlc-set .nlc-vals img{width:26px;height:26px;margin-right:8px;vertical-align:middle}
/* Resources on their way. Purple, so it can't be taken for a queue. */
.nlc-t .t-in{overflow-x:auto;border:1px solid #8b6fd6;border-radius:10px;background:linear-gradient(rgba(139,111,214,.09) 0 0),var(--panel)}.nlc-t .t-in table{min-width:0;table-layout:auto}
.nlc-t .t-in td{height:34px;padding:0 10px;border-top:1px solid rgba(139,111,214,.2);font-size:14.5px}.nlc-t .t-in tr:first-child td{border-top:0}
.nlc-t .t-in td:first-child{width:104px;padding-left:16px;font-weight:600;color:#cbb8ff}.nlc-t .t-in td:nth-child(2){width:210px}.nlc-t .t-in td:last-child{width:110px;padding-right:16px;color:var(--ink)}
.nlc-t .t-in .r{display:inline-flex;vertical-align:middle;align-items:center;gap:5px}.nlc-t .t-in .r img{width:20px;height:20px}
.nlc-t .t-in .sum td{border-top-color:#8b6fd6;font-weight:600;color:var(--ink)}.nlc-t .t-in .over td{font-weight:600;color:var(--short)}
[data-nlc-covered]{display:none!important}
@media(max-width:1000px){.nlc-t .t-queue{grid-template-columns:minmax(0,1fr)}}
@media(max-width:760px){.nlc-t .q,.nlc-t .q.now{grid-template-columns:auto minmax(0,1fr) auto}.nlc-t .q .act{grid-column:1/-1}.nlc-t .t-bar{grid-column:1/-1}.nlc-t .q.now>img{grid-row:auto}.nlc-set .nlc-vals{grid-template-columns:minmax(0,1fr)}
.nlc-t .name,.nlc-t thead th:first-child{position:sticky;left:0;background:var(--panel)!important;z-index:1}.nlc-t .t-seg button,.nlc-t .tick{min-height:44px}.nlc-t .row .name button,.nlc-t .go{min-height:36px}.nlc-t .row td>.go{width:100%;min-width:0}.nlc-t .group td{--band:36px}.nlc-t .group .go.all{min-height:32px}.nlc-t :is(.buy,.q) input{height:36px}.nlc-t .row td{height:44px}.nlc-t .row.open .name{background:linear-gradient(rgba(60,110,170,.14) 0 0),var(--panel)!important}}
`;
  var PAGES_CSS = `
.buildings-page:not([data-nlc-t])>*,.research-page:not([data-nlc-t])>*,.shipyard-page:not([data-nlc-t])>*{animation:nlc-late .45s step-end}
[data-nlc-t=cards]>:is(.bld-hero,.bld-queue-panel,.res-hero,.res-active-banner,.sy-hero,.shipyard-queue-section){display:none!important}
[data-nlc-t=table]:has(>:is(.ark-panel,.eternal-rules-panel)){display:flex;flex-direction:column}[data-nlc-t=table]>:is(.ark-panel,.eternal-rules-panel){order:-1;margin-bottom:12px}
[data-nlc-t=tab]>:is(.res-hero,.res-active-banner,.res-branch-tabs){display:none!important}
`;
  var HELP_CSS = `
[data-nlc-help] .alliance-page:not([data-nlc-t])>*{animation:nlc-late .45s step-end}
.nlc-help table{min-width:820px}
.nlc-help th:nth-child(1){width:27%}.nlc-help th:nth-child(2){width:21%}.nlc-help th:nth-child(3),.nlc-help th:nth-child(4){width:11%}.nlc-help th:nth-child(5){width:16%}.nlc-help th:nth-child(6){width:10%}.nlc-help th:nth-child(7){width:14%}
.nlc-help .group div>button:first-child{width:auto}.nlc-help .row{cursor:default}
.nlc-help .job strong{font-size:15px;font-weight:600;color:var(--ink)}.nlc-help .job small{display:none}
.nlc-help .sub{margin-left:7px;color:var(--low)}
.nlc-help .link{height:auto;padding:0;border:0;background:none;color:var(--accent);font-size:16px;text-decoration:underline;text-underline-offset:3px}
.nlc-help .frag{font-size:15px;color:var(--dim)}.nlc-help .frag select{height:36px;font-size:15px;color:var(--ink)}
.nlc-offer{box-sizing:border-box;position:fixed;right:20px;bottom:20px;z-index:calc(var(--nlc-z) - 1);width:min(390px,calc(100vw - 40px));padding:16px 18px;background:var(--raised);border:1px solid var(--accent);border-radius:10px;box-shadow:0 10px 34px rgba(5,6,11,.9);color:var(--dim)}
.nlc-offer h2{margin:0 0 4px;font:700 17px/1.3 var(--f);color:var(--ink)}.nlc-offer nav{display:flex;gap:10px}.nlc-offer nav .go{width:auto;height:30px;padding:0 16px}.nlc-offer p:last-of-type{margin-bottom:12px}
@media(max-width:760px){.nlc-help table{min-width:0}.nlc-help th:nth-child(1){width:40%}.nlc-help th:nth-child(5){width:25%}.nlc-help th:nth-child(7){width:35%}
.nlc-help :is(th,.row td):is(:nth-child(2),:nth-child(3),:nth-child(4),:nth-child(6)){display:none}
.nlc-help .row td{height:52px}.nlc-help .row td:nth-child(5){white-space:normal;line-height:1.25}.nlc-help td .sub{display:block;margin:0;font-size:12px}
.nlc-help .job small{display:block;overflow:hidden;text-overflow:ellipsis;color:var(--low);font-size:12.5px;line-height:1.2}.nlc-help .row .go{padding:0 4px;font-size:13px}.nlc-help th:first-child,.nlc-help td:first-child{padding-left:10px}
.nlc-help input[type=search]{flex:1}.nlc-help .t-gap{display:none}}
`;
  var TEMPLATES_CSS = `
.nlc-unsaved-modal{position:fixed;left:0;bottom:0;width:1px;height:1px;pointer-events:none}
[data-nlc-tpl-tabs]~:not(.nlc-t){display:none!important}
[data-nlc-tpl-row=rest]>:not(:first-child),[data-nlc-tpl-row=all]{display:none!important}
.nlc-tab-icon{flex:none;width:16px;height:16px;background:currentColor;-webkit-mask:var(--nlc-saved) center/contain no-repeat;mask:var(--nlc-saved) center/contain no-repeat;--nlc-saved:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linejoin='round'%3E%3Cpath d='M6 3h12v18l-6-4.5L6 21z'/%3E%3C/svg%3E")}
.nlc-t .f{height:34px;width:100%;margin:0;padding:0 10px;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px}
.nlc-t .st{display:grid;grid-template-columns:30px minmax(0,1fr) 30px;border:1px solid var(--edge);border-radius:6px;overflow:hidden;background:#050a14}
.nlc-t .st button{height:30px;padding:0;border:0;background:none;color:#7fd3ff}.nlc-t .st button:hover{background:rgba(56,189,248,.12);color:var(--ink)}.nlc-t .st :focus-visible{outline-offset:-2px}
.nlc-t .st input{width:100%;height:30px;margin:0;padding:0 2px;border:0;background:none;color:var(--ink);text-align:center;font:600 15px var(--f)}
.nlc-tp{margin:0 0 14px}
.nlc-tp .tp{display:grid;gap:8px;padding:10px 12px;border:1px solid rgba(120,200,255,.3);border-radius:8px;background:linear-gradient(rgba(56,189,248,.07) 0 0),var(--panel)}
.nlc-tp .r{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.nlc-tp .r>span{margin-right:2px;font-weight:600;color:#cfeaff}.nlc-tp i{font-style:normal}
.nlc-tp .t-seg{max-width:100%}.nlc-tp .chip{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nlc-tp .go{width:auto;max-width:100%;padding:0 12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nlc-tp .f{width:200px;height:26px}.nlc-tp .amb{color:var(--warn);font-weight:600}
.nlc-t-tip{white-space:pre-line}
.nlc-tpl{margin-top:12px}.nlc-tpl .t-head nav{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:8px;margin-left:auto}.nlc-tpl .t-head .go{width:auto;height:30px;padding:0 14px}
.nlc-tpl table{min-width:760px}.nlc-tpl th:nth-child(1),.nlc-tpl th:nth-child(2){width:23%}.nlc-tpl th:nth-child(4){width:9%}
.nlc-tpl .fresh{padding:4px 16px 14px}
.nlc-tpl .ed,.nlc-tpl .more .ed{display:grid;grid-template-columns:minmax(240px,300px) minmax(0,1fr);gap:14px 32px;align-items:start;justify-content:stretch;padding-top:10px}
.nlc-tpl .ed>div{display:grid;gap:8px;justify-content:stretch;align-items:stretch}.nlc-tpl .ed label{display:grid;gap:3px;color:var(--dim);font-size:14px}.nlc-tpl .ed p{margin:0;font-size:14px;color:var(--dim)}.nlc-tpl .ed p.short{color:var(--short)}
.nlc-tpl .ed .sh{display:grid;grid-template-columns:minmax(0,1fr) 134px 34px;gap:8px;align-items:center;max-width:430px;color:var(--ink);font-size:15px}.nlc-tpl .ed .sh.per{grid-template-columns:minmax(0,1fr) 134px 150px 34px;max-width:560px}
.nlc-tpl .x{height:30px;padding:0;border:1px solid rgba(248,90,90,.55);border-radius:6px;background:rgba(248,90,90,.17);color:#ff8585}.nlc-tpl .x:hover{background:rgba(248,90,90,.28);color:#fff}
.nlc-tpl .ed footer{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px}.nlc-tpl .ed footer .go{width:auto;padding:0 14px}
.nlc-tpl .ed .kind{justify-self:start}
.nlc-tpl .ed .car{display:block;max-width:560px;padding:8px 12px;border:1px solid var(--soft);border-radius:6px;background:var(--nlc-raised)}.nlc-tpl .car p{display:flex;justify-content:space-between;max-width:none!important}
.nlc-tpl .car .line{display:grid;grid-template-columns:minmax(0,1fr) 134px;gap:10px;align-items:center;padding:5px 0;font-weight:600}.nlc-tpl .car small{display:block;color:var(--low);font-weight:500}
.nlc-bring h3{margin:14px 0 4px;font:700 15px var(--f);color:var(--accent)}.nlc-bring label{display:flex;align-items:center;gap:10px;min-height:40px;border-top:1px solid var(--soft);color:var(--ink);cursor:pointer}
.nlc-bring label input{flex:none;width:18px;height:18px;margin:0}.nlc-bring label span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nlc-bring label small{margin-left:auto;color:var(--low);font-size:14px;white-space:nowrap}.nlc-bring label :is(select,small){flex:none}
.nlc-bring label select{width:180px;height:30px;margin-left:auto;padding:0 6px;font:500 14px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px}.nlc-bring p.bad{margin:12px 0 0;color:var(--short)}
@media(max-width:760px){.nlc-tp .f{height:36px}.nlc-tpl .ed,.nlc-tpl .more .ed{grid-template-columns:minmax(0,1fr)}.nlc-tpl .t-head nav{margin-left:0}.nlc-tpl .ed .sh.per{grid-template-columns:minmax(0,1fr) 120px 34px}.nlc-tpl .sh.per select{grid-row:2;grid-column:1/3}.nlc-tpl table{min-width:640px}.nlc-tpl .more td{position:sticky;left:0}.nlc-tpl .ed{max-width:calc(100vw - 72px)}}
`;
  var PVE_CSS = `
.nlc-pv{display:flex;flex-wrap:wrap;gap:10px 28px;align-items:center;padding:12px 16px;border:1px solid rgba(120,200,255,.3);border-radius:10px;background:linear-gradient(rgba(56,189,248,.07) 0 0),var(--panel)}
.nlc-pv .sum{flex:1 1 220px}.nlc-pv h2{margin:0;font:600 20px/1.2 Orbitron,sans-serif;letter-spacing:normal;text-transform:none;color:var(--ink)}.nlc-pv .sum p{margin:3px 0 0;width:fit-content;color:var(--dim)}
.nlc-pv .av{display:flex;flex-wrap:wrap;gap:8px 24px}.nlc-pv .av>div{display:grid;gap:4px;font-size:14px;color:var(--dim)}.nlc-pv .av b{font-size:19px;color:var(--ink);font-variant-numeric:tabular-nums}.nlc-pv .av .full b{color:var(--warn)}.nlc-pv .av:empty{display:none}
.nlc-pv .pips{display:flex;gap:4px}.nlc-pv .pips i{width:22px;height:7px;border:1px solid #5f8fb8;border-radius:2px;background:#0b1a2b}.nlc-pv .pips .on{border-color:#7ed4ff;background:#7ed4ff}.nlc-pv .pips .next{border-color:#7ed4ff;background:repeating-linear-gradient(45deg,#7ed4ff 0 3px,transparent 3px 6px)}
.nlc-pv .pick{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin-left:auto}.nlc-pv label{display:grid;gap:3px;margin:0;font:500 13.5px var(--f);letter-spacing:normal;text-transform:none;color:var(--dim)}
:is(.nlc-pv,.nlc-pv-row) select{box-sizing:border-box;width:190px;height:34px;margin:0;padding:0 6px;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px;cursor:pointer}.nlc-pv select:disabled,.nlc-pv-row select:disabled{color:var(--low);cursor:default;opacity:1}
.nlc-pv .pick .go{width:auto;min-width:104px;height:34px;padding:0 20px;font-size:15px}
.nlc-pv .lead{display:grid;gap:3px;font:500 13.5px var(--f);color:var(--dim)}.nlc-pv .lead button{display:inline-flex;align-items:center;gap:8px;box-sizing:border-box;max-width:190px;height:34px;margin:0;padding:0 11px;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px;cursor:pointer}
.nlc-pv .lead button span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nlc-pv .lead i{display:grid;place-items:center;flex:none;box-sizing:border-box;width:18px;height:18px;border:2px solid #7f93af;border-radius:4px;font:700 13px/1 var(--f);color:#050a14}
.nlc-pv .lead [aria-checked=true]{border-color:#7ed4ff}.nlc-pv .lead [aria-checked=true] i{border-color:#7ed4ff;background:#7ed4ff}.nlc-pv .lead [aria-checked=true] i::before{content:"✓"}.nlc-pv .lead [aria-disabled]{color:var(--low);border-color:var(--soft);cursor:default}.nlc-pv .lead [aria-disabled] i{opacity:.5}
.nlc-pv .note{flex-basis:100%;color:var(--warn);font-weight:500}
.nlc-pv .host{flex-basis:100%}.nlc-pv .nlc-tp{margin:0}.nlc-pv .nlc-tp .tp{padding:0;border:0;background:none}
.nlc-pv-row{margin:0}.nlc-pv-row .pick{display:flex;flex-wrap:wrap;gap:8px}.nlc-pv-row select{width:176px;height:32px;font-size:14px}
[data-nlc-pve] .pirate-camp-info>.nlc-pv-row{margin-left:auto}
.genesis-base-actions>.nlc-pv-row{flex:0 1 auto}
.wormhole-card[data-nlc-pve]{grid-template-columns:56px minmax(130px,1fr) 80px minmax(120px,.75fr) minmax(100px,.55fr) auto auto!important}
@media(max-width:1200px){.wormhole-card[data-nlc-pve]{grid-template-columns:56px minmax(0,1fr) minmax(125px,.6fr) auto!important}.wormhole-card>.nlc-pv-row{grid-column:2/-1}}
@media(max-width:760px){.nlc-pv{padding:10px 12px}.nlc-pv .pick{width:100%;margin:0}.nlc-pv label{flex:1 1 130px}.nlc-pv select{width:100%;height:44px}.nlc-pv .lead{flex:1 1 130px}.nlc-pv .lead button{width:100%;max-width:none;height:44px}.nlc-pv .pick .go{flex:1 1 100%;height:44px}
.wormhole-card[data-nlc-pve]{grid-template-columns:44px minmax(0,1fr) auto!important}
.nlc-pv-row,.pirate-camp-info>.nlc-pv-row,.genesis-base-actions>.nlc-pv-row{flex:1 1 100%;margin:0}.nlc-pv-row select{flex:1 1 150px;width:0;height:40px}}
/* The survey table. */
.nlc-sv{max-width:620px;gap:10px;margin:14px 0 0}.nlc-t.nlc-sv .tab-section-title{margin:0;padding:2px 10px;border-left-color:#7ed4ff;font-size:.95rem;line-height:1.5}
.nlc-sv .top{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center;color:var(--dim)}.nlc-sv label{display:inline-flex;align-items:center;gap:10px;min-width:0}.nlc-sv .probes b{color:var(--ink);font-variant-numeric:tabular-nums}.nlc-sv .zero b{color:var(--short)}
.nlc-sv select{width:auto;max-width:220px;height:34px;margin:0;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px;padding:0 8px}
.nlc-sv table{min-width:0}.nlc-sv thead th{color:#a3b4cc;font:500 13.5px var(--f)}.nlc-sv th:nth-child(2){width:28%}.nlc-sv th:nth-child(3){width:140px}.nlc-sv .row{cursor:default}.nlc-sv .row td{height:38px;font-size:14.5px}.nlc-sv .pl{font-weight:600;color:var(--accent);text-decoration:none}.nlc-sv .pl:hover{text-decoration:underline}.nlc-sv .none .go{width:auto;margin-left:10px;padding:0 12px}
@media(max-width:700px){.nlc-sv select{height:44px}.nlc-sv .row td{height:48px}.nlc-sv th:nth-child(3){width:124px}}
/* The Relocate window. */
.nlc-set:has(>.nlc-rl){width:min(860px,100%)}.nlc-rl{margin:8px 0 0}
.nlc-rl .top{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center;justify-content:space-between;color:var(--dim)}.nlc-rl label{display:inline-flex;align-items:center;gap:10px}.nlc-rl .top b{color:var(--ink);font-variant-numeric:tabular-nums}
.nlc-rl select{width:auto;height:34px;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px;padding:0 8px}
.nlc-shade:has(.nlc-rl){align-items:flex-start;padding-top:min(9vh,90px)}
.nlc-rl table{min-width:0}.nlc-rl thead th{color:#a3b4cc;font:500 13.5px var(--f)}.nlc-rl td{font-size:14.5px}.nlc-rl .row{cursor:default}.nlc-rl td.name{font-weight:600;color:var(--ink)}.nlc-rl .name small{display:none;color:var(--dim);font:500 12.5px/1.3 var(--f)}
.nlc-rl th:nth-child(1){width:24%}.nlc-rl th:nth-child(2),.nlc-rl th:nth-child(3){width:11%}.nlc-rl th:nth-child(4){width:14%}.nlc-rl th:nth-child(5){width:13%}.nlc-rl th:nth-child(6){width:11%}
/* Every row is as high as the next, whatever the game says in it, so nothing moves under a click. */
.nlc-rl .rich{--g:0%;display:inline-block;min-width:54px;padding:2px 6px;margin:0 -8px 0 0;border-radius:99px;background:color-mix(in srgb,#4ce666 var(--g),#7f9888);color:#06121f;font-size:13px;font-weight:700;line-height:17px;text-align:center}.nlc-rl td:has(>.rich){overflow:visible}.nlc-rl small .rich{min-width:0;margin:0 3px;padding:0 4px;font-size:12px;line-height:15px}
.nlc-rl .row td{height:40px}.nlc-rl .says{white-space:normal}.nlc-rl .says span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;padding-left:14px;text-align:left;font-size:13px;line-height:1.25}
.nlc-rl .id td{height:46px;border-top-color:var(--edge)}.nlc-rl .id label{font-weight:600;color:var(--ink)}.nlc-rl .id input{width:104px;height:34px;margin:0;padding:0 8px;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px}.nlc-rl .sub{margin-left:12px;color:var(--dim)}
.nlc-rl .line{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;min-height:28px;color:var(--warn)}.nlc-rl .line .go{width:auto;padding:0 12px}
@media(max-width:700px){.nlc-rl table,.nlc-rl thead,.nlc-rl tbody{display:block}.nlc-rl tr{display:grid;grid-template-columns:minmax(0,1fr) 62px 56px 84px}.nlc-rl :is(th,td){display:block;padding:0 4px!important}.nlc-rl :is(tr,.row) .w{display:none}.nlc-rl th:nth-child(n){width:auto}
.nlc-rl :is(.name,thead th:first-child){position:static}.nlc-rl thead th{height:28px;font-size:12.5px;line-height:28px}.nlc-rl .row td{display:flex;align-items:center;justify-content:flex-end;height:74px;font-size:13.5px}.nlc-rl .row td.l{display:block;padding-top:7px!important}.nlc-rl .name>span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;white-space:normal;line-height:1.2}.nlc-rl .name small{display:block;white-space:normal}
.nlc-rl .says{grid-column:span 2}.nlc-rl .row td>.go{font-size:13px;padding:0 2px}.nlc-rl .none{grid-column:1/-1}
.nlc-rl .id td.l,.nlc-rl .id td{height:98px}.nlc-rl .id label{display:grid;gap:2px}.nlc-rl .id input{width:104px;max-width:100%}.nlc-rl .sub{display:block;margin:3px 0 0;white-space:normal;font-size:12.5px;line-height:1.2}}
/* The mining table and its window. */
.nlc-mn{max-width:1000px;margin:14px 0 20px}.nlc-t.nlc-mn .tab-section-title{margin:0;padding:2px 10px;border-left-color:#7ed4ff;font-size:.95rem;line-height:1.5}
.nlc-mn .bar{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center}.nlc-mn label{display:inline-flex;align-items:center;gap:8px;margin:0;font:500 15px var(--f);letter-spacing:normal;text-transform:none;color:var(--dim)}
.nlc-mn select,.nlc-mn input,.nlc-mw input{box-sizing:border-box;width:auto;max-width:220px;height:34px;margin:0;padding:0 8px;font:500 15px var(--f);color:var(--ink);background:#050a14;border:1px solid var(--edge);border-radius:6px}.nlc-mn input{width:60px;text-align:right}
.nlc-mn .kinds,.nlc-mn .g{display:flex;flex-wrap:wrap;gap:8px}.nlc-mn .ships{display:flex;flex-wrap:wrap;gap:10px 26px}.nlc-mn .ships p{margin:0 0 4px;font-size:13.5px;color:var(--dim)}
.nlc-mn .kind{display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 12px 0 8px;border:1px solid rgba(56,189,248,.4);border-radius:6px;background:#0a1322}.nlc-mn .kind img{width:22px;height:22px}
.nlc-mn .tile{display:flex;align-items:center;gap:9px;min-width:150px;padding:5px 12px 5px 5px;border:1px solid transparent;border-radius:6px;background:var(--panel);text-align:left;font:500 13.5px/1.3 var(--f);color:var(--dim)}.nlc-mn .tile img{width:40px;height:40px;border-radius:4px;object-fit:cover}.nlc-mn button.tile{border-color:rgba(56,189,248,.4)}
.nlc-mn .tile b{display:block;font-size:16px;line-height:1.25;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums}.nlc-mn .tile.zero b{color:var(--short)}
.nlc-mn :is(.kind,button.tile):hover{background:var(--hover)}.nlc-mn :is(.kind,button.tile)[aria-pressed=true]{border-color:#7ed4ff;background:#14324c;color:#fff}
.nlc-mn :is(.kind,button.tile)[aria-disabled]{border-color:rgba(148,163,184,.25);background:none;cursor:default}.nlc-mn .kind[aria-disabled],.nlc-mn .tile.gray,.nlc-mn .tile.gray b{color:#8294ae}.nlc-mn .kind[aria-disabled] img,.nlc-mn .tile.gray img{filter:grayscale(1);opacity:.45}
.nlc-mn table{min-width:0}.nlc-mn thead th{color:#a3b4cc;font:500 13.5px var(--f)}.nlc-mn .row{cursor:default}.nlc-mn .row td{height:38px;font-size:14.5px}.nlc-mn .pl{font-weight:600;color:var(--accent);text-decoration:none}.nlc-mn .pl:hover{text-decoration:underline}.nlc-mn .none{text-align:left}.nlc-mn .none .go{width:auto;margin-left:10px;padding:0 12px}
/* The names of the mining ships take turns up there. The room is for the longest, so nothing moves. */
.nlc-mn th.zone{width:112px}.nlc-mn th.far{width:74px}.nlc-mn th.ri{width:76px}.nlc-mn th.left{width:124px}.nlc-mn th.n{width:calc(var(--wide)*.95 + 14px)}.nlc-mn th.eff{width:80px}.nlc-mn th.esc{width:66px}.nlc-mn th.do{width:118px}
.nlc-mn .left small{display:inline-block;width:42px;font-size:13px;color:var(--dim)}.nlc-mn td.few,.nlc-mw .few{color:var(--warn)}.nlc-mn td.ri{overflow:visible}
:is(.nlc-mn,.nlc-mw) .rich{--g:0%;display:inline-block;min-width:54px;padding:2px 6px;border-radius:99px;background:color-mix(in srgb,#4ce666 var(--g),#7f9888);color:#06121f;font-size:13px;font-weight:700;line-height:17px;text-align:center}
@media(max-width:1000px){.nlc-mn :is(.zone,.esc){display:none}}
@media(max-width:700px){.nlc-mn table{min-width:340px}.nlc-mn select{max-width:100%;min-width:0}.nlc-mn select,.nlc-mn .bar input{height:44px}.nlc-mn .tile{min-width:0;flex:1 1 140px}.nlc-mn :is(.ri,.eff){display:none}.nlc-mn .row td{height:48px}.nlc-mn :is(th,td){padding:0 4px}.nlc-mn :is(th,td):first-child{padding-left:10px}.nlc-mn :is(th,td):last-child{padding-right:6px}.nlc-mn td.belt{white-space:normal;line-height:1.2}.nlc-mn th.far{width:52px}.nlc-mn th.left{width:60px}.nlc-mn .left small{display:block;width:auto}.nlc-mn th.n{width:66px;white-space:normal;line-height:1.2}.nlc-mn th.do{width:74px}.nlc-mn .row td>.go{min-width:0;width:100%;height:34px}}
.nlc-set:has(>.nlc-mw){width:min(580px,100%)}.nlc-shade:has(.nlc-mw){align-items:flex-start;padding-top:min(9vh,90px)}.nlc-mw{gap:10px;margin:4px 0 0}
.nlc-mw .about{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center;color:var(--dim)}.nlc-mw .about img{width:20px;height:20px;margin-right:5px;vertical-align:-4px}
.nlc-mw table{min-width:0}.nlc-mw td{height:46px;border-top:1px solid rgba(120,200,255,.1);font-size:14.5px}.nlc-mw td.l{font-weight:600;color:var(--ink);padding-left:0}.nlc-mw td img{width:36px;height:36px;margin-right:10px;border-radius:4px;vertical-align:middle}.nlc-mw .here{width:110px;color:var(--dim)}.nlc-mw .num{width:104px;overflow:visible}.nlc-mw .num input{width:92px;text-align:right}.nlc-mw .mx{width:72px;padding-right:0}.nlc-mw .mx:empty{padding:0}
.nlc-mw .lead{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center}.nlc-mw .lead button{display:inline-flex;align-items:center;gap:9px;min-height:32px;padding:0;border:0;background:none;font:500 15px var(--f);color:var(--ink)}.nlc-mw .lead i{display:grid;place-items:center;box-sizing:border-box;width:18px;height:18px;border:2px solid #7ed4ff;border-radius:4px;font:700 13px/1 var(--f);color:#050a14}.nlc-mw .lead [aria-checked=true] i{background:#7ed4ff}.nlc-mw .lead [aria-checked=true] i::before{content:"✓"}.nlc-mw .lead [aria-disabled]{color:var(--low);cursor:default}.nlc-mw .lead [aria-disabled] i{border-color:#7f93af;opacity:.5}.nlc-mw .lead .no{color:var(--dim)}
.nlc-mw dl{display:grid;grid-template-columns:auto 1fr;gap:4px 18px;margin:0;padding-top:10px;border-top:1px solid rgba(120,200,255,.16)}.nlc-mw dt{color:var(--dim);font-weight:400}.nlc-mw dd{margin:0;text-align:right;color:var(--ink);font-variant-numeric:tabular-nums}.nlc-mw dd.few{color:var(--warn)}.nlc-mw dd.short{color:var(--short)}
.nlc-set .nlc-mw p{max-width:none;margin:0;padding:8px 12px;border:1px solid rgba(251,191,36,.4);border-radius:6px;background:#2a1f06;font-size:14.5px;color:#fcd34d}.nlc-mw .foot{display:flex;justify-content:flex-end}.nlc-mw .foot .go{width:auto;min-width:140px;height:36px;font-size:15px}
@media(max-width:700px){.nlc-mw .here{display:none}.nlc-mw td.l{white-space:normal;line-height:1.2}.nlc-mw .num{width:88px}.nlc-mw .num input{width:76px}.nlc-mw .mx{width:58px}.nlc-mw td img{width:28px;height:28px;margin-right:6px}.nlc-mw .num input{height:40px}.nlc-mw .foot .go{width:100%;height:44px}}
`;
  var LOAD_CSS = `
.nlc-load{display:grid;gap:4px;margin:0 0 10px;padding:9px 12px;border:1px solid var(--nlc-edge);border-left:3px solid var(--nlc-warn);border-radius:7px;background:var(--nlc-panel);color:var(--nlc-ink2);font:400 14px/1.45 'Exo 2',sans-serif;text-align:left}
.nlc-load b{color:var(--nlc-warn);font-weight:700}.nlc-load div{display:flex;flex-wrap:wrap;gap:4px 14px;color:var(--nlc-ink);font-weight:600}
.nlc-all{--c:56,189,248;margin-left:auto;height:26px;padding:0 12px;border:1px solid rgba(var(--c),.55);border-radius:6px;background:none;color:#7fd3ff;font:600 13.5px 'Exo 2',sans-serif;letter-spacing:normal;text-transform:none;white-space:nowrap;cursor:pointer}
.nlc-all:hover{background:rgba(var(--c),.14);color:#fff}.nlc-all[aria-disabled=true],.nlc-all[aria-disabled=true]:hover{border-color:rgba(148,163,184,.2);background:none;color:#8294ae;cursor:default}@media(max-width:760px){.nlc-all{height:36px}}
.nlc-load div span{display:inline-flex;align-items:center;gap:5px}.nlc-load img{width:20px;height:20px}
`;
  var TODO_CSS = `
.nlc-todo{position:fixed;top:50%;right:0;z-index:890;width:min(320px,calc(100vw - 48px));transform:translate(100%,-50%);transition:transform .2s ease;pointer-events:none}
.nlc-todo.open{transform:translate(0,-50%)}.nlc-todo>*{pointer-events:auto}.nlc-todo [hidden]{display:none!important}
.nlc-todo .nlc-todo-tab{position:absolute;right:100%;top:50%;transform:translateY(-50%);width:32px;padding:14px 0;border:1px solid var(--accent);border-right:0;border-radius:8px 0 0 8px;background:var(--panel);color:var(--accent);font:700 13px/1 var(--nlc-label);letter-spacing:.08em}
.nlc-todo .nlc-todo-tab:hover{background:var(--raised)}
.nlc-todo-tab span{display:block;margin:auto;writing-mode:vertical-rl;transform:rotate(180deg)}
.nlc-todo-pane{display:flex;flex-direction:column;min-height:130px;max-height:min(70vh,calc(100vh - 2*var(--top,0px) - 16px));visibility:hidden;transition:visibility .2s;background:var(--panel);border:1px solid var(--edge);border-right:0;border-radius:10px 0 0 10px;box-shadow:-10px 8px 30px rgba(5,6,11,.7)}
.nlc-todo.open .nlc-todo-pane{visibility:visible;transition:none}
.nlc-todo header{flex:none;display:flex;justify-content:space-between;align-items:center;padding:4px 4px 0 14px;font:700 16px var(--nlc-label);letter-spacing:.08em;color:var(--accent)}
.nlc-todo header button{width:36px;height:36px;padding:0;border:0;background:none;color:#7fd3ff;font-size:20px}.nlc-todo header button:hover{color:var(--ink)}
.nlc-todo form{flex:none;display:flex;gap:8px;margin:0;padding:4px 14px 12px}.nlc-todo form .go{flex:none;width:auto;height:36px;padding:0 13px}
.nlc-todo input{width:100%;min-width:0;height:36px;margin:0;padding:0 10px;border:1px solid var(--edge);border-radius:7px;background:#050a14;color:var(--ink);font:500 15px var(--f)}.nlc-todo input::placeholder{color:var(--low)}
.nlc-todo .nlc-todo-say{flex:none;margin:0;padding:0 14px 12px;font-size:14px;color:var(--warn)}
.nlc-todo ul{margin:0;padding:0;list-style:none;overflow-y:auto;overscroll-behavior:contain}
.nlc-todo li{display:grid;grid-template-columns:44px minmax(0,1fr);align-items:start;padding-right:12px;border-top:1px solid var(--soft)}.nlc-todo li:hover{background:var(--hover)}
.nlc-todo li.none{display:block;padding:10px 14px;background:none;font-size:14px;color:var(--dim)}
.nlc-todo .tick{display:grid;place-items:center;width:44px;height:40px;padding:0;border:0;background:none}
.nlc-todo .tick i{width:20px;height:20px;border:2px solid #7f93af;border-radius:5px}.nlc-todo .tick:hover i{border-color:var(--good);background:rgba(74,222,128,.25)}
.nlc-todo .text{min-height:40px;padding:9px 0;border:0;background:none;color:var(--ink);font-weight:500;line-height:1.4;text-align:left;white-space:normal;overflow-wrap:anywhere}
.nlc-todo li input{height:32px;margin:4px 0}.nlc-todo :is(.text,.tick):focus-visible{outline-offset:-2px}
@media(prefers-reduced-motion:reduce){.nlc-todo,.nlc-todo-pane{transition:none}}
`;
  var SLOTS_CSS = `
.nlc-slots{flex:none;display:inline-flex;align-items:center;gap:6px;box-sizing:border-box;height:40px;padding:0 10px;border:1px solid var(--vault-edge-soft,var(--nlc-soft));border-radius:6px;background:rgba(60,110,170,.1);color:var(--nlc-ink);font:700 15px/1 var(--nlc-label);font-variant-numeric:tabular-nums;white-space:nowrap;cursor:default}
.nlc-slots img{width:20px;height:20px}
.nlc-slots span{font-weight:600;color:var(--nlc-ink)}
.nlc-slots span[hidden]{display:none}
.nlc-slots i{display:inline-block;width:.6em;text-align:center;font-style:normal}
.nlc-slots.full{border-color:rgba(251,191,36,.5);color:var(--nlc-warn)}
@media(max-width:480px){.nlc-slots{flex-direction:column;justify-content:center;gap:3px;padding:0 6px;font-size:13px}.nlc-slots img{display:none}.nlc-slots span{font-size:12px}}
`;

  // src/general/slots.ts
  var STYLE2 = "nlc-slots-style";
  var BAR = ".topbar .topbar-left";
  function countdown(ms) {
    const s = Math.max(0, Math.ceil(ms / 1e3));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }
  var Slots = class {
    win;
    doc;
    /** The fleets as they are known now, or undefined when nobody is signed in or they aren't here yet. */
    fleets;
    on = false;
    root = null;
    count;
    wait;
    /** The game's time. */
    now;
    freeAt = null;
    timer = null;
    constructor(win2, fleets, now) {
      this.win = win2;
      this.doc = win2.document;
      this.now = now;
      this.fleets = fleets;
    }
    /** The count is on the page, so nothing else has to show it. */
    get shown() {
      return !!this.root?.isConnected;
    }
    apply(on) {
      this.on = on;
      this.check();
    }
    stop() {
      this.apply(false);
    }
    /** Puts the count in the bar and brings it up to date. Touches only what differs. */
    check() {
      const s = this.on ? this.fleets() : void 0;
      const bar = s?.maxSlots ? this.doc.querySelector(BAR) : null;
      if (!s || !bar) return this.remove();
      if (!this.root) this.build();
      if (bar.lastElementChild !== this.root) bar.append(this.root);
      this.freeAt = nextSlotAt(s, this.now());
      this.tick();
      const used = usedSlots(s, this.now());
      const text = `${used}/${s.maxSlots}`;
      if (this.count.textContent === text) return;
      this.count.textContent = text;
      this.root.classList.toggle("full", used >= s.maxSlots);
      const says = `Fleet slots: ${used} of ${s.maxSlots} in use`;
      this.root.title = says;
      this.root.setAttribute("aria-label", says);
    }
    /** Writes the time left, and comes back when the next second is over. At the end the fleet is home, so the count changes. */
    tick() {
      if (this.timer !== null) this.win.clearTimeout(this.timer);
      this.timer = null;
      const left = this.freeAt === null ? null : this.freeAt - this.now();
      if (left !== null && left <= 0) return this.check();
      const text = left === null ? "" : countdown(left);
      if (this.wait.textContent !== text) {
        const places2 = [...this.wait.childNodes];
        if (places2.length === text.length) places2.forEach((e, i) => {
          const t = e.firstChild ?? e;
          if (t.data !== text[i]) t.data = text[i];
        });
        else this.wait.replaceChildren(...[...text].map((c) => c === ":" ? c : h(this.doc, "i", "", {}, c)));
        this.wait.hidden = !text;
      }
      if (left !== null) this.timer = this.win.setTimeout(() => this.tick(), (left - 1) % 1e3 + 1);
    }
    build() {
      addStyle(this.doc, STYLE2, SLOTS_CSS);
      this.count = h(this.doc, "b", "", {});
      this.wait = h(this.doc, "span", "", {});
      this.wait.hidden = true;
      this.root = h(this.doc, "div", "nlc-slots", { role: "img" }, h(this.doc, "img", "", { src: "/images/ui-icons/fleets.webp", alt: "" }), this.count, this.wait);
    }
    remove() {
      if (this.timer !== null) this.win.clearTimeout(this.timer);
      this.timer = null;
      if (!this.root) return;
      this.root.remove();
      this.root = null;
      this.doc.getElementById(STYLE2)?.remove();
    }
  };

  // src/general/list.ts
  var TEXT_MAX = 255;
  var UNDO_MS = 864e5;
  var clean = (text) => text.replace(/\s+/g, " ").trim().slice(0, TEXT_MAX);
  function readKept(raw2) {
    const list5 = [];
    for (const r of Array.isArray(raw2?.list) ? raw2.list : []) {
      const text = typeof r?.text === "string" ? clean(r.text) : "";
      if (!text || !Number.isInteger(r.id) || r.id < 1 || list5.some((t) => t.id === r.id)) continue;
      list5.push({ id: r.id, text, ...Number.isFinite(r.done) ? { done: r.done } : {} });
    }
    return { list: list5, next: Math.max(Number.isInteger(raw2?.next) ? raw2.next : 1, 1, ...list5.map((t) => t.id + 1)) };
  }
  function lastDone(k2, now) {
    return k2.list.filter((t) => t.done !== void 0 && now - t.done < UNDO_MS).sort((a, b) => b.done - a.done)[0];
  }
  var TaskList = class {
    kept = readKept(null);
    /** The panel in this tab. What is saved is how the player last left it in any tab, for the next page load. */
    open = false;
    saved;
    now;
    name = null;
    constructor(saved2, now) {
      this.saved = saved2;
      this.now = now;
    }
    /** `who` is the server and the player. */
    load(who) {
      this.name = `tasks:${who}`;
      const raw2 = this.saved.read(this.name);
      this.kept = readKept(raw2);
      this.open = raw2?.open === true;
    }
    /** Another tab saved something. True when it was this. */
    reloadIf(name) {
      if (name !== this.name) return false;
      this.kept = readKept(this.saved.read(this.name));
      return true;
    }
    get todo() {
      return this.kept.list.filter((t) => t.done === void 0);
    }
    get canUndo() {
      return lastDone(this.kept, this.now()) !== void 0;
    }
    /** Changes what is saved now, which another tab may have added to. When it can't be saved, everything stays as it was. */
    change(fn) {
      if (!this.name) return "full";
      const next = readKept(this.saved.read(this.name));
      fn(next);
      next.list = next.list.filter((t) => t.done === void 0 || this.now() - t.done < UNDO_MS);
      let r;
      while ((r = this.saved.write(this.name, { v: 1, open: this.open, ...next })) === "too-big") {
        const old = next.list.filter((t) => t.done !== void 0).sort((a, b) => a.done - b.done)[0];
        if (!old) break;
        next.list = next.list.filter((t) => t !== old);
      }
      if (r === "saved") this.kept = next;
      return r;
    }
    add(text) {
      const t = clean(text);
      return t ? this.change((k2) => {
        k2.list.unshift({ id: k2.next++, text: t });
      }) : "saved";
    }
    edit(id2, text) {
      const t = clean(text);
      return t ? this.change((k2) => {
        const x = k2.list.find((y) => y.id === id2);
        if (x) x.text = t;
      }) : "saved";
    }
    tick(id2) {
      return this.change((k2) => {
        const x = k2.list.find((y) => y.id === id2);
        if (x && x.done === void 0) x.done = Math.max(this.now(), ...k2.list.map((y) => (y.done ?? 0) + 1));
      });
    }
    undo() {
      return this.change((k2) => {
        const x = lastDone(k2, this.now());
        if (x) delete x.done;
      });
    }
    setOpen(open2) {
      if (this.open === open2) return;
      this.open = open2;
      this.change(() => void 0);
    }
  };

  // src/general/todo.ts
  var STYLE3 = "nlc-todo-style";
  var SCROLLS = ".game-content";
  var Todo = class {
    d;
    doc;
    list;
    on = false;
    known = false;
    /** Another tab changed the list while a task was being edited here. */
    stale = false;
    /** The rows whose text is being changed, by task. More than one only when some couldn't be saved yet. */
    editing = /* @__PURE__ */ new Map();
    root = null;
    tab;
    rows;
    box;
    back;
    say;
    constructor(d) {
      this.d = d;
      this.doc = d.win.document;
      this.list = new TaskList(d.saved, () => Date.now());
    }
    /** The player is known, or another player signed in. */
    load(who) {
      this.remove();
      this.known = true;
      this.list.load(who);
      this.check();
    }
    otherTab(name) {
      const was = JSON.stringify(this.list.todo);
      if (!this.list.reloadIf(name) || !this.root) return;
      this.back.hidden = !this.list.canUndo;
      if (JSON.stringify(this.list.todo) === was) return;
      if (this.typing()) this.stale = true;
      else this.draw();
    }
    apply(on) {
      this.on = on;
      this.check();
    }
    stop() {
      this.on = false;
      this.remove();
    }
    /** Puts the tab on the page when it belongs there and isn't. */
    check() {
      if (!this.on || !this.known || !this.d.signedIn()) return this.remove();
      if (!this.root) this.build();
      if (!this.root.isConnected) this.doc.body.append(this.root);
      const e = this.doc.querySelector(SCROLLS);
      const bar = `${e ? e.offsetWidth - e.clientWidth : 0}px`;
      if (this.root.style.right !== bar) this.root.style.right = bar;
      const top = `${e ? Math.max(0, Math.round(e.getBoundingClientRect().top)) : 0}px`;
      if (this.root.style.getPropertyValue("--top") !== top) this.root.style.setProperty("--top", top);
    }
    remove() {
      if (!this.root) return;
      this.doc.removeEventListener("pointerdown", this.outside, true);
      this.root.remove();
      this.root = null;
      this.editing.clear();
      this.stale = false;
      this.doc.getElementById(STYLE3)?.remove();
    }
    build() {
      const { doc: doc2 } = this;
      addStyle(doc2, STYLE3, TODO_CSS);
      this.tab = h(doc2, "button", "nlc-todo-tab", { "aria-expanded": "false", click: () => this.show(!this.list.open) }, h(doc2, "span", "", {}, "TO DO"));
      this.box = h(doc2, "input", "", { type: "text", maxlength: TEXT_MAX, placeholder: "Add a task", "aria-label": "Add a task", autocomplete: "off" });
      this.back = h(doc2, "button", "go q2", { title: "Bring back the last task you ticked", click: () => {
        this.did(this.list.undo());
        if (this.back.hidden) this.box.focus();
      } }, "Undo");
      this.rows = h(doc2, "ul", "", {});
      this.say = h(doc2, "p", "nlc-todo-say", { role: "status", hidden: true });
      const add2 = h(doc2, "button", "go", {}, "Add");
      add2.type = "submit";
      const form = h(doc2, "form", "", { submit: (e) => {
        e.preventDefault();
        this.add();
      } }, this.box, add2, this.back);
      this.root = h(
        doc2,
        "section",
        "nlc-ask nlc-todo",
        { "aria-label": "To do", keydown: (e) => this.key(e) },
        this.tab,
        h(doc2, "div", "nlc-todo-pane", {}, h(doc2, "header", "", {}, "TO DO", h(doc2, "button", "", { "aria-label": "Close", click: () => this.shut() }, "×")), form, this.say, this.rows)
      );
      doc2.addEventListener("pointerdown", this.outside, true);
      this.draw();
      this.place();
    }
    place() {
      this.root.classList.toggle("open", this.list.open);
      this.tab.setAttribute("aria-expanded", String(this.list.open));
    }
    show(open2) {
      this.list.setOpen(open2);
      if (open2) this.draw();
      this.place();
      if (open2) this.box.focus({ preventScroll: true });
    }
    /** Closed from inside: the focus goes to the tab, not to a panel nobody can see. */
    shut() {
      this.show(false);
      this.tab.focus({ preventScroll: true });
    }
    outside = (e) => {
      if (this.list.open && !this.root?.contains(e.target)) this.show(false);
    };
    key(e) {
      if (!this.list.open) return;
      e.stopPropagation();
      if (e.repeat && e.key === "Enter") e.preventDefault();
      if (e.key === "Escape" && !e.isComposing) this.shut();
    }
    add() {
      if (this.did(this.list.add(this.box.value))) this.box.value = "";
      this.rows.scrollTop = 0;
      this.box.focus({ preventScroll: true });
    }
    /** Shows the list as it is now, or why the change wasn't saved. */
    did(r) {
      if (r === "saved") this.settle();
      else this.tell(r);
      this.draw();
      return r === "saved";
    }
    /** A task's text is being changed right now. */
    typing() {
      return [...this.editing.values()].some((e) => e.field === this.doc.activeElement);
    }
    /** Something was saved or given up, so there may be room now for the changes that couldn't be saved. The message stays while one still can't. */
    settle() {
      let r = "saved";
      for (const e of [...this.editing.values()]) if (e.field !== this.doc.activeElement) {
        const x = e.end();
        if (x !== "saved") r = x;
      }
      this.tell(r);
    }
    tell(r) {
      this.say.textContent = r === "too-big" ? "Not saved: the list is full. Tick something off first." : r === "full" ? "Not saved: your browser’s storage for this site is full." : "";
      this.say.hidden = r === "saved";
    }
    draw() {
      if (!this.root) return;
      this.stale = false;
      this.back.hidden = !this.list.canUndo;
      const top = this.rows.scrollTop;
      const now = this.doc.activeElement;
      const had = now && this.rows.contains(now) ? { id: now.closest("li")?.dataset.id, cls: now.className } : null;
      const { todo } = this.list;
      for (const id2 of this.editing.keys()) if (!todo.some((t) => t.id === id2)) this.editing.delete(id2);
      const all = todo.map((t) => this.editing.get(t.id)?.li ?? this.row(t));
      this.rows.replaceChildren(...all.length ? all : [h(this.doc, "li", "none", {}, "Nothing to do.")]);
      this.rows.scrollTop = top;
      if (had) (this.rows.querySelector(`li[data-id="${had.id}"] ${had.cls ? `.${had.cls}` : "input"}`) ?? this.box).focus({ preventScroll: true });
    }
    row(t) {
      const { doc: doc2 } = this;
      const text = h(doc2, "button", "text", { title: "Click to change", click: () => this.edit(t, li, text) }, t.text);
      const box = h(doc2, "button", "tick", {
        role: "checkbox",
        "aria-checked": "false",
        "aria-label": `Done: ${t.text}`,
        click: (e) => {
          if (e.detail > 1) return;
          const at3 = [...this.rows.children].indexOf(li);
          if (!this.did(this.list.tick(t.id))) return;
          const rest = this.rows.querySelectorAll(".tick");
          (rest[Math.min(at3, rest.length - 1)] ?? this.box).focus({ preventScroll: true });
        }
      }, h(doc2, "i", "", {}));
      const li = h(doc2, "li", "", { "data-id": t.id }, box, text);
      return li;
    }
    edit(t, li, text) {
      const { doc: doc2 } = this;
      let over = false;
      const end = (keep, focus) => {
        if (over) return "saved";
        if (keep && i.value.trim() && i.value !== t.text) {
          const r = this.list.edit(t.id, i.value);
          if (r !== "saved") return r;
          t.text = this.list.kept.list.find((x) => x.id === t.id)?.text ?? t.text;
          text.textContent = t.text;
          i.previousElementSibling?.setAttribute("aria-label", `Done: ${t.text}`);
        }
        over = true;
        if (this.editing.get(t.id)?.li === li) this.editing.delete(t.id);
        i.replaceWith(text);
        if (focus) text.focus({ preventScroll: true });
        if (this.stale) this.d.win.setTimeout(() => {
          if (this.stale && !this.typing()) this.draw();
        }, 300);
        return "saved";
      };
      const done = (keep, focus) => {
        if (over) return;
        const r = end(keep, focus);
        if (r === "saved") this.settle();
        else this.tell(r);
      };
      const i = h(doc2, "input", "", {
        type: "text",
        maxlength: TEXT_MAX,
        "aria-label": "Change task",
        autocomplete: "off",
        blur: () => done(true, false),
        keydown: (e) => {
          const k2 = e;
          if (k2.isComposing) return;
          if (k2.key === "Enter") {
            k2.preventDefault();
            done(true, true);
          }
          if (k2.key === "Escape") {
            k2.stopPropagation();
            done(false, true);
          }
        }
      });
      i.value = t.text;
      this.editing.set(t.id, { li, field: i, end: () => end(true, false) });
      text.replaceWith(i);
      i.focus({ preventScroll: true });
      i.select();
    }
  };

  // src/net/sender.ts
  var ACTIONS = [
    /^buildings\/planets\/\d+\/buildings\/\d+\/(?:upgrade|cancel|demolish|repair)$/,
    /^research\/\d+\/(?:start|cancel)$/,
    /^planets\/\d+\/shipyard\/(?:build|repair|scrap|cancel\/\d+|claim\/\d+)$/,
    /^planets\/\d+\/maintenance-repair$/,
    /^outposts\/\d+\/relocate$/,
    /^fleet\/survey$/,
    /^fleet\/mine$/,
    /^ally-help\/requests(?:\/\d+\/send)?$/,
    /^command-center\/research-plan$/,
    /^command-center\/research-plan\/\d+$/
  ];
  var DELETES = /^command-center\/research-plan\/\d+$/;
  var NOT_SENT = "NOT_SENT";
  var OPEN = "OPEN";
  var no = (message, status = 0, code = "", data = null) => ({ ok: false, status, code, message, data });
  var kept = (message) => no(message, 0, NOT_SENT);
  var Sender = class {
    win;
    game;
    /** Asked with the address, just before it is sent. */
    allowed;
    busy = false;
    /** Where the game's own button is, for when ours can't be used. */
    instead;
    constructor(win2, game, allowed2, instead = "Switch to Cards and use the game’s own button.") {
      this.instead = instead;
      this.win = win2;
      this.game = game;
      this.allowed = allowed2;
    }
    /** `late` gets the answer when the answer comes after the player was told there was none. */
    async send(path, body, late) {
      if (!this.clicked) return kept("Nothing was sent. Please click again.");
      if (this.busy || this.asking) return kept("The last action is still on its way.");
      return this.one(path, body, late);
    }
    /** The browser itself says whether the player just clicked or pressed a key. */
    get clicked() {
      return this.win.navigator.userActivation?.isActive !== false;
    }
    /**
     * The one exception to "one click is one request": Ask for all. It asks for help once for each job, a second apart,
     * and stops at the first refusal, or when `still` says the player has moved on. Nothing else may be sent this way.
     */
    async askAll(bodies, still) {
      if (!this.clicked) return kept("Nothing was sent. Please click again.");
      let last = kept("The last action is still on its way.");
      if (this.busy || this.asking) return last;
      this.asking = true;
      try {
        for (const [i, body] of bodies.entries()) {
          if (i) await new Promise((done) => {
            this.win.setTimeout(done, BETWEEN_MS);
          });
          if (i && !still()) return last;
          last = await this.one("ally-help/requests", body);
          if (!last.ok) return last;
        }
        return last;
      } finally {
        this.asking = false;
      }
    }
    asking = false;
    /** The game asks the player something before it answers, so the answer may take longer. */
    wait() {
      this.longer?.();
    }
    longer = null;
    async one(path, body, late) {
      if (!ACTIONS.some((a) => a.test(path))) return kept("The Companion may not send this.");
      const client = this.game.sends;
      if (!client) return kept(`Nothing was sent. The Companion can’t reach this part of the game. ${this.instead}`);
      if (!this.allowed(path)) return kept("The Companion is off.");
      this.busy = true;
      let timer;
      try {
        const answer = viaGame(client, path, body, this.instead);
        return await Promise.race([answer, new Promise((done) => {
          const limit = (ms) => {
            this.win.clearTimeout(timer);
            timer = this.win.setTimeout(() => {
              done(no(LOST, 0, OPEN));
              if (late) void answer.then(late);
            }, ms);
          };
          this.longer = () => limit(ASKED_MS);
          limit(NO_ANSWER_MS);
        })]);
      } finally {
        this.longer = null;
        if (timer !== void 0) this.win.clearTimeout(timer);
        this.busy = false;
      }
    }
  };
  var NO_ANSWER_MS = 3e4;
  var ASKED_MS = 12e4;
  var asksFirst = (body) => /^(?:HUMAN_CHALLENGE|SUDO_REQUIRED|WRONG_TOKEN_KIND)/.test(String(body?.code ?? ""));
  var BETWEEN_MS = 1e3;
  var FAULT = "The game had a fault. Check whether it went through before you try again.";
  var LOST = "No answer from the game. Check whether it went through before you try again.";
  async function viaGame(client, path, body, instead) {
    try {
      return { ok: true, data: (await (DELETES.test(path) ? client.delete(`/${path}`) : client.post(`/${path}`, body))).data };
    } catch (e) {
      const r = e?.response;
      return r ? refusal(Number(r.status) || 0, r.data, instead) : no(LOST);
    }
  }
  function refusal(status, data, instead) {
    const code = String(data?.code ?? "");
    if (/HUMAN_CHALLENGE|SUDO/.test(code)) return no(`The game wants to check that it’s you. ${instead}`, status, code, data);
    const said2 = data?.message ?? data?.error;
    return no(typeof said2 === "string" && said2 && said2.length < 200 ? said2 : `The game refused this (${status}).`, status, code, data);
  }

  // src/launch/note.ts
  var PAUSE_MS = 500;
  var LIST_PAUSE_MS = 600;
  var GOOD_MS = 4e3;
  var BAD_MS = 9e3;
  var SFX = "nexus:sfx";
  var SOUND = "fleet-launch";
  var LaunchNote = class {
    win;
    at = null;
    hide = null;
    rest = null;
    late = null;
    current = null;
    /** The game played its launch sound itself since the click. */
    heard = false;
    watchers = [];
    stopped = false;
    constructor(win2) {
      this.win = win2;
      win2.addEventListener(SFX, this.onSound);
    }
    /** True from a click until the game has answered, and for half a second at least. Every launch button is off meanwhile. */
    get resting() {
      return this.current !== null || this.rest !== null;
    }
    /** Called when `resting` ends, for drawing the buttons again. */
    onRested(fn) {
      this.watchers.push(fn);
    }
    /** Called right before a launch goes out. null: another one is under way, so this one must not. */
    start(pause = PAUSE_MS) {
      if (this.stopped || this.resting) return null;
      this.close();
      this.heard = false;
      const waits2 = (s) => this.current === s;
      const shot = {
        get open() {
          return waits2(shot);
        },
        ok: (text) => {
          this.tell(text, false);
          this.sound();
          this.end(shot);
        },
        no: (reason) => {
          this.tell(reason, true);
          this.end(shot);
        },
        wait: () => {
          if (this.current === shot) this.limit(shot, ASKED_MS + 1e3);
        }
      };
      this.current = shot;
      this.rest = this.win.setTimeout(() => {
        this.rest = null;
        this.rested();
      }, pause);
      this.limit(shot, NO_ANSWER_MS + 1e3);
      return shot;
    }
    stop() {
      this.stopped = true;
      this.win.removeEventListener(SFX, this.onSound);
      for (const t of [this.hide, this.rest, this.late]) if (t !== null) this.win.clearTimeout(t);
      this.hide = this.rest = this.late = null;
      this.current = null;
      this.watchers = [];
      this.at?.remove();
      this.at = null;
    }
    limit(shot, ms) {
      if (this.late !== null) this.win.clearTimeout(this.late);
      this.late = this.win.setTimeout(() => shot.no(LOST), ms);
    }
    end(shot) {
      if (this.current !== shot) return;
      if (this.late !== null) this.win.clearTimeout(this.late);
      this.late = null;
      this.current = null;
      this.rested();
    }
    rested() {
      if (!this.resting) for (const fn of this.watchers) fn();
    }
    onSound = (e) => {
      if (e.detail?.name === SOUND) this.heard = true;
    };
    /** The game's own launch sound. For some fleets, such as surveys, its own client has played it by now. */
    sound() {
      if (!this.stopped && !this.heard) this.win.dispatchEvent(new this.win.CustomEvent(SFX, { detail: { name: SOUND } }));
    }
    close() {
      if (this.hide !== null) this.win.clearTimeout(this.hide);
      this.hide = null;
      if (this.at) this.at.hidden = true;
    }
    tell(text, bad) {
      if (this.stopped) return;
      this.close();
      const doc2 = this.win.document;
      if (!this.at?.isConnected) {
        this.at = el(doc2, "div", "nlc-say");
        this.at.setAttribute("role", "status");
        doc2.body.append(this.at);
      }
      this.at.textContent = text;
      this.at.classList.toggle("bad", bad);
      this.at.hidden = false;
      this.hide = this.win.setTimeout(() => this.close(), bad ? BAD_MS : GOOD_MS);
    }
  };

  // src/data/types.ts
  var RES = ["ore", "silicates", "hydrogen", "alloys", "cryoIce", "quantumDust", "plasmaCore", "bioExtract", "darkMatter", "antimatter"];
  var RARE = /* @__PURE__ */ new Set(["cryoIce", "quantumDust", "plasmaCore", "bioExtract", "darkMatter", "antimatter"]);

  // src/badges/messageWords.ts
  var EXACT = {
    votes: "451716y5ywt1t93jvx42lxciyw4omyz0l3ukld0zlge322lkbpqqdrhh3b6nmpx2jsp39yy7lg931gyp6k9sful7m9vb3icukd1i6yeuj6xgkh0i87hwsxf34c4k5",
    fields: "yl1cvsagdq3t0dxiia0skcn7eqqw1y4ei4tcr035sqbygvodb6q8zz7ry9nadxfm0qoijdipvbtv036fb1ha1ayw4zu8acsxs8gve9kvq5oethtknd76cro6kviad",
    reward: "784kklrtfpnr5q65ruadttfgetmnsn8osz2iqgnwbvirozor4a93p3n96g05qlt1ilh9hhqhoaxmxywnfnyq4vowwep9ygrxy47pqwex677zq4akuw1rq1g6zjab2",
    alliance: "juijzclmvrthnxyzpeazzogow08ydsu49kzbikhgdcmu2my0evcrzk9lm7m75qx1su0b9qlcbxqhmihvk4zdb2m6v2jz0w4za0263d3qmy6ejvaps47amywblpc604arwje5ifcj0eqckgbxtoiradbm6nx44ix3t7zo1ky83vjauv0b3e2d3s6ym7xi0k7vhy762ozmn0planha1k3s4mfwrgbrr6v8i6soj8w0b0v7gnav",
    expired: "jv9v3wxl0zu2tpswla5de6a0b43fcqagk14lnjxyoh5n0srpw6jhu3l4oq7kzgrzw3n7f60dnsy2g663d7qla4108r4bf7afyup2jfaoxe1btfl46tzeeg8cybcvo",
    identified: "we29goxulyc6i7k37992p2i9fm4qi1a1siap30sqk4zmkvs3tgr0cotgv6up2kmw6occk1y4exj8guni8jqr3lzg4phx5qzu6qszqurd0wjmn9ps053ova0jrnypp",
    recovered: "miv5n0bwwdfzw3937yg1x14v77nd0cgcubyv6v7i7ysizmi32eziofll93wtc5dzulx9rxutggyplgtbfln1yorc2glgd7q9pcauznh0a7no1gb7wb7bhho4p21u3",
    gift: "zthyv8i55jqy1uvjgwxa1tn5o1ljfhhlr80ww0rkccqa6ulyzl86cy6eh03u3as4s0891aq196hsuyu9sucpohglwhbgqyd8h5se9sujqi62lp5ns7kc0uj8",
    depleted: "l472jece3jl4lp4dpgck41210k2robuh9uvyf83kx45fndbxkredyxgul34jvqxhyurhwvi5ha4maccto94fsu878ifcf77ixvn12bfvsjnl6iavrc69rw30",
    hacked: "80dmzia1tcr9x21ixng7al0wzgpqmo9ygveudwl6w7gz7niurg1u1vu2womd7hwf5mwsbxo62sfyfhjyloid7hwvtehnk5nv20bv1c39a9zx72xi7xm28og46et975rxghm7v2jfk8v3qu9g92qvo9gx02emcia8hm6ezbkxaz56ltinc2kjej265yx8k3x6zuw3gs8atgu12axen0u5jddf372lsfblxdqyu5b9n142hacuzfazxjjdsjmn2pfbtte1z3w0kbz6rrbxfs9a3vlok88wdvvhpybbvtxdwkfhwt6m1vb4e0x6ne0jn69add615e8ijg4ifwhnl59kbf7ubnn3l4l5h1doayjubz2nvqozjxxs19uoiyy481y5vwqydz8vqvdg7l6amjai848flrbwxs5k9k9ee7sf3g1pagb9hqz3uiyjpnnjd9qs5b1epxc4spq6k3jvtdz0r3sd60goybu7irm6nr8rt8",
    hacks: "fsrfn6rmkwgu9dnhmdh4sp7zqnc8yg1wolwul978wqvssa4s0dv2trm1h47r7jt84lfmcgwvg0uuxg9m3es77xdj6aaj925ifuojde2b06qcngwbt7f0b6vi3yl8w8ivmw568ddbz4cjgiqyi6v5wvj7dtnl3wx1srj2av5exmogogrqnlhw1zsyblvtro2yrneyvr61615opwsqnxx46bhucu78axnrze01ugqvy0mu17m3mmu492sr97w0lsex5murquumkmf8i7oyz6ayf4d7slyp41z31usf7jl0qcfen73hvqakq93qu4ic6v8yuag1fqvak7wyy3daujeev5a8749lgg51mx8fj5qbrol9f1es9fhky24pq6yirltsq6b53b1yt8wqgtevuofnmu8jeichoo3bqsjd76ftcr6qkc296zq2slrrm348fe7phthczb4tnbdtn406iybrqjnyap059u8hgn7pnke047arh8l69az2knhrovqbfop0m2675s3ficzmbuqxvgf1kptpxignkk4xpsnxjser97zy1i9j69ma49c5pftmyy6bnptjlm7nbavs74oi53k1pts8aksw778h4th7cd5gf4rua4fxqfxzz21dfpp",
    pacts: "aic8bh5c106r0lzhi7snv7spymhafgauyrtpzjivl767o1igich1i05eawkyv5bsky5q7veevk5ry9xe1q5342lto4w75dk4ninyf81gbz7vyc62f4erdxvn9z8ga15q1cqu015qslfsiqsd359e6c5dm9a94tjcu91ueki2lckkjpa",
    eruption: "zn3og0lbqqbupoq6fvv321gqhrb2cfd463j6gus0ygcu3shw8xfvbxqs01u0eznkynw2lx3g0anbmt7f87hee1yumpmpx4egic4cj86qwrg09po1bcyfl6tk4au9r",
    spied: "kd5o5i8xxh9794aiq9t0amwb3tmc3tyg3b6zmdgtiy1a58e3qzgmze9v7526h31rsi2nbaj42t7i9e2a3vf424bzdkev819okviq9jdu3yt42r37il8k6wqv5o88bm0qxkj9r034sxgbp4t4y5mx2xlqtivtx7h8mxmpmvvc7yqkmczagepbavfc3xfidx7wjxvcyzmquazqzgih4q2lb8wj7gq41bvdxwy11dut9bn4t12pek53uya3uj9khqiodqzouqzhzku46k6ej45re0lnjz7h7fny0vqsyfl2bolz90t8m1xie4f7xp02xr6vhz7y70jhwdoysor1wdhucz540m6p6kjzkldww1t6kepnrwdct3vhf6mddxlxn7a9aak9d8897w51kf3ezyha70xy4zy5eezs4oi7rkb50ubb2xc9745tcvy3h8252icwjwv4ds6kqcxsejc4v7or6v923i03kxbolsn0v7qece479koq38md5fx8p1fxqbe34ysjrxx3svek1gp6yubwh3a9a6m26559dc9w837l1nmal2ymi2ecetezbjysh9ihbvjwsvkvu7ywkowf6685r05edod916lqzt4iwp19kuyoxigzdoknrrzzxmf01wkdmbqxegdq52enfbmzkpv5b588e6bbqz1u58n3ulime4lxp1yany5dw9uk306ds9i2xhijgb486jgm5nqxkk8n2ojkzalt9l1m1p9kretgonq3q15otgjduxsut3y863mxcmh4m81ddbhafj6ya15jpoa0o72niy4az6u6ipjjxhdo5wt5rpvagitwslpileapv4mp9t1vtvnwcr7jik93ylnthzr5mrs0bmqfq3l1os0mk8n05vxikqz49i315qjy9f17tcxgb5vzmxc77anmmcaece8tyzuptogioxqlfo3xike6j1mml6r1kjucf2yhxim2q9bltsuog5tm8i9rb41cmocoo9r1tr32vprtf6aepngj83",
    spies: "rzg90xrm85u8h6tvk2uebl3q9ug75anzlswjxsdjc0fgvvn6ym3pv62vzxs1y8p2nnbeqy27ihldwv2f98g5erpj1102hb2fgmfvwru6pl0nd69h1jei6zdgv6n0817ostcdsicvodza3cnb7r9vwkk1843zdgfiv1yc784s1fcvzi5hqzbxh6crd1qv34akja6m9rv0h1p689qf9n3f5zpmydgy4sw3w57n0jwlvl5l2o4poyytafny0r735y81ga9mb6e2zu402n7ilrgsdaj6c2wfq5ui54xdvwcpdtqizs7b5vro1j5kpu3cbzk04q8xcyupf6euxqqdyf95k0bsp8cqeettdnabh3v3oqgggq8teahe736z3gklt0qnp2kt97mx5eea9eb0tp5b7yic6gu29fz5i070105clhdoj4rwzx5fry6s3q8mqtd3tpnvd7x3hvc8w63wrfxvlzdpfiqk0zg5h7h5savqjwfz9va7f1dna6xzke4ekwrmpyixrawm6cn72u108mcqii58dv9cstudoxwxxy64ootl3igrjr9r425y5p80q34rt6tg9buureyv9cfi259inz5zy0nr6c7a2dag9nz8wlm979ahn",
    beacon: "fe0wvjoq53a5b774hnej68coe9ov73hh6d4qz8z13ublm1l3ubhfal4ysak0u8i5qdx6paoru6c5nx8ihwz5p4ncqsf7ena0hf8bwj5rspw92qbigkl1e32jd65ufsc8q2",
    shipment: "25nru7qhz6ejbyi4xg86jjzdp9cwsr4dxgga0701970fr6vrjl2q8f3d271cozkveezzq35hdp59429rcqjcp016p1hfgumeemawfcuiwah7r9ynznxsh6t19vxrl2btfh",
    trade: "c6lgba36pdc6flwdv27gcm54p7qyklrugd5a0gvauq5ft18jvk52dit5009gcywgw9639zwvvh5j4mov6d7lyqktuedv684kzmuyikcse4if88sw6qo2n5si5iahrsf6bq",
    officer: "d0kq3t734076tvezd4kifjc516iwalbcam394pk1mm7y0abeykzbordqw2sthui7rckojlcoa1m9mzo5zxmchzmblwxrebeahiw4onrbz6oit7ui5366u04gmv1ek56kp50fs0gy2c21xso0byploer86kvhs58pdi57r0chnaj4chkilmpzw5xgazbzoz779v9z863ynww2wiv5cpzvodvy57fj47tlme8vc50g5ys227upb2l1ucwjlq",
    garrison: "ewets32sk5ypxagcq28gzzawj59nd4brerwqeqhtjo8k3yt7q2mcvlgbp4lxpnpcx929r91kslrwe6g6kiiq9l59vsrys76cewqp31hw8m7wycigpfcunm0870r8ighfjmsf1l9hbpaxq7rsb6ai348e5pw8vdxux7672of6zt33h667yiapj5pl11ibyvckvv3lopvkw2pdne0ax0gfq0o1nn5plhdgwv27v93ccnt505fie2j6qb1sxzdgpreo7ih3v4ngijte0ndbc2s0uah4lnzdmxpdmr17j4lqdzgp4erndh4jxvomfv9ggrkufetbqfmccwja8xo0r08fuaags93fr1l5u4fb2pn8kgiag",
    market: "mbcpmawdrex3yg025kyhafx20rkxkmbrjfxtvqf7uvmusyalw89tji0mybpldt6er7rv4yigub87s6axplab25qkg9vpsrrf77wf885au7lgyhlc4uuxguye",
    mined: "zu83zdpa03yua2mpe7pv1x8mh6g1f12mr5j1vhm98gdvzeehtzt7xywyalmtq2du14vx456plo4p703flhv2papze67bky74h42hufw2wq5huaejp3rzcke49h5bd9wx1awkgz90pllj4bxrq4zi0omha9wscbylmmlqvc5gqw9i02nlbwcwowb9ua5a41n3avy83vllju7nsx5cnoab89zh38ijz4p264p7xl3k4tp4s4rlorzakpwy2rgsiffsa7p6os5tzlihhbkmrtnjemfczcazlipmi88w3u4l1u2g7a8a53z2zfk8vh60nek33jxiygxndxpwv37q1sec1uqinmjckk9e8ky",
    mines: "qyuqdi2ycx5luvf3heny007jyovrkxu9c9c3s53zpcpmds0cwrizgfkae8z0e4nyo5vrl5w4aeg5bct649iy3lmdojv8dj3cyzrgu0jzmnvg7n856hsja0opvv70mmqdpq433ra5edwow730v7oaxqjjw2hucjtzk7rqqqtmrjeixviea6u3leupxkyxh3swjugb67ntv91lpd9indaot6ze45vr9gshf7rkxamrkdj5ny64oslmd4akjvn5oel6p9os0iyl0rs2qmob61e5yxznn0qpk4yjps8dz36hc8jyfqnlhepm4q9lzywvyh2ucfkdt2t5olqdared25gsafkcxrd9l0s8yaigh3jaglg3nyt7ww47gqaojbgteqh4809du5mduxnjbhjgnve6xorpeiiqa3ympown8i6ztieqwgin8rap183wz8yp1b3mys33d35b4j47fcktx76t3u",
    mineScan: "3v98w58vkml1dce0a0hunuooyv5ns1e32wf4nrwv620i1zbb6kwqjfyipqhhjps0ym2d9arhd8lwy72tacn0c5yb9zfmav6l4zq7c1a1nyl02g4l7tz6z0de9rpr0plir4onn7ohbma07vqa6zuywt1xphen0ori3cdskgea0hqgxbgv6y0b9vdf7ol8n3dt75r9wvq501g9a4maicds1z4ko9am6mog85e4r32lazdwq5eaymgjksg6k28up2ow5kp4wdmrarjf33juz9kvydl93ghtel32fqawyqai94joflpllitfwtrmq2238zioo1u08y97el3n1n14n9sgqooys6uk3lds7a1u1edtjqt4viv8cvtpdctcdx1u8z3o9mxglv4e0zjjfzh6ag20yfbyjvlsb29pyqs9j3lz2njmvdmn598rgjc1sbiggk733xsph7ysubv7p9ojr3ifcmqene8j04m5pjkbbphioapsjaij7wja51jvsqwgty6gwwa",
    aborted: "adnm2dpn21gcm3w8fkp3tqty6is3a1lsbkmet4stjnto76tpp7twj73r53u92tr5cfay7vvaoykuwoajqkbtltkhjhl9kausv9891ozcnt3ha9b1lim2e4xu8ho21",
    building: "kkxmjwgpor2d0xtmtye9x2iwj6zf2bzb68jwowot1t99adqwaj7hh049k2xm9biga85s3d9x3172jkm5eosr2nt5lacm0mq3x5rzk7wopxtq51qaippvmkli1c4fn",
    operational: "zp7nqy0ylsgpooatm4nhee2n21axmufwvilmxx706xaq9wmzv2szcf4ymnmgqsiz48dtjdzofc9758petdnvhtzhp2itzfac1sct2c8m1h20k93ezhao9qo01tqtz",
    adrift: "ryhjfo87zp03j0h014r01nz5zj83mjcdg9gxncbyvq3oueg6agebm164ddte5a0hsll21dmovkfzro4dfaj4rmd098p11qlvs905lrmts627x8dhnymudwk8",
    rift: "2lfv5agyq0xparphce901l2q8fd8ytmzqw00w8iiv1gv3xqlwco29d71pb9nuoxibrtpneqf32nr66wgjviytfab2vjs8g5gtrjmynl09xshtjl9474f9h8a5vsg590ni0lkx5rx6wdu49oj8khjbhf7ri8x7jswupxs1we8qe4hm2thrncuf1c4zz1r9x3m8hgu4icuhro0m1y29htxa34fmyuj9gucv60pbxztq09pzapkc0sr6gvq9vdcps00tde8ppjx7ocmcnwpcob5ne04of08trw5qr4zr8hi2vdprgh3g3w8rl9u2iuclj73ot1u4l93g8o7avrmqmhpcmmhq3wr4pqjg4e7wzq9l50ll7lk7r8mvm944ppz37z272bnixfs98770i0hvf0bnyvciolxh3s828zzhmeeek7bn7xxyewlg3cqws11eqdtq1xgvzehf0prl1a73e0334kq0chgi0o5ggo5qqjs4dirm8e8vtc812x4wmdppya9jbzoqux2tsiutdkwcuekzevq63jsx7cqz6tmzavbw4o70n7aob7grthyupp4klcrpp31mvsnbqirf3nepk8798cd6wv2dnvtaa5kke3915hev9cyd4yhuy1mlg2ewxtpe0w7hdzymymw970o8954uccytdi1ibwg5zyeawp1yh4e4fkskc04bsmnn1je9g4po0ifgamlspkbjfi9nopl0j0ue3reulc5rvk63xtt059nsq",
    personal: "dxndb29e7izo3ocku8intmvczhl2v1w9jchatp88ism966yv2e1278sf2oltiirfsv2i55rbqibncbxxyruhl7fhkmvri6s49spurcqzovltbwmuzxm41ikdhmy0enkuvalsh74smcw8vuzu551zssaw2jrsscfh38ut9h1eiaztd5uobj3v2lyd2timsretg4figt1r8tz02y43euj6sfkd998uwmbf1e1vydmc4526937snrl1rxydoq4g1sk81jjkk7t0jgsa9bvyxcsy1ftbursailf8nav4yabuprhadhtwes7tb26y6lahulhmwlk1ybxhbr8wfxkzqjlooib0einve2kj67sosjv20vty1076r7sld03epgas1rhr284ekjn3jcpa35v1ksswr8uxtxp8si5zj4h1hhoi7a3z4ij2m02bwqdz1fdavx2v2a8jcb5x9f01lg6ln5drdtgbxq3hcluzhj8k3rdurcr3l8mfardui2z5794vxrwrkz51g2y6d6g4zfsclhi70437gdq4nvxxutn76nog129dm7vmg2vxu51aa7z4tat1jngbb8nowf7slmyibiuezd1d6buer1fgahxrvcwobfrxrbqqxhs9jyxt9knmctfgn7zouw7zop4av8zmw7rg9omxju2ur19cg4aa471vve7i4v5aebpjx6ip5ct9l5j9jhkdx2hbofi7sln7wpje0c0moca13q4a624mnc42e1fb4956fj957yceafkavpnj9h3big06fcj260tzxfysuerr85lsc7zjsvzwghigde72asd3tgas5tjmizijfxuzr2iwdpq87u9czohhxzl54hxe7yfu2j3us860ysaib2fou4b0v2749",
    commandCenter: "n2n7ypah0y5863289k00vvcxkbacotj1ye8jtftnoml8ya3je4g0lfwypknbzvq1xv1q78dm8zszjpjt16key4251vifj0vobrcqckc9rniaqvoh2n8zr5zg6kz9u",
    wormhole: "mplzect7sj9bifqkdexp2laz1qjr46v27iggkc7su40g2l4go3d0pabhyz81zehd2b78g2yspv4jijsbb9ty4qo17vprag8jydahlfmxhdqfvru9cgc8nba0cq0afpd0al49grstpslpmsvu02u0ygsivehqtjwrlmdf0ucbf4o49aasusf8oj5as2sw8kt2bqn8ilahd09bxv215dush3r4g56046k1j73p3wszzjuio818hs0g0gwalmsp5xw6a83p1qszjppiiixahyp9grde4z7nub6jq96n9ohvsfa9ihpgt7qy83wt13e4wzg08htixorddydbva3j9km6151we1cn4gxb7rj84cdnp2gjks5q8ou1q8kl9tw2",
    xeno: "4xu1u3aqmz4wif8lbmstyr9uplg65lbgc3ezhixebtdzjhzlu3963kvve7uhi423t1wa4b80arxsfi6mtqob9qbhyajnju40vvy4d6pdlpj8submgtjlb3ehv8ox30cbema9ighrd4m3cckw49jfocqglb0ymgkk2l57knpks4gto2xqcmqnnsw1chl0ewrpd3p",
    archaeologist: "pk2dzknuoilikyfvbpv4569egabbujm03nk9gs05xt4cix4ej9b4p4cwk73lfy88tdbpod668jbn4bs47xp8kekzymrqdiw6bmh3hv5whjhwl1gp1ep",
    dig: "23ro2frr4abpo9z1opfvwdu0d2w6rsc9q4ssvno0r8dumksh9gd75y2vcqbgf6cuoc0w65y21eeb9lcahrfad8p8mh61duix2wv4xmyj0q0fzlf888yp6658s70xtgxlbj4w6t4rpqk5aqfmxajb5a1wr6ocfi69lkilvghkvwy43rkr6t9nrz85gv23rxt8uhj1av89gvp12r3yapztjgwmnjsbjng0od87367qdfsfoz2tldk4fk73e14b2izwfzineidn6jvifs18nw1blxuflxali4hpw4s468s6k9s1j057dnrfkpg2s6g7wfaeyl6pe4cazphsoi7f4vzhgbww7y2w4kqyxyaommjpsfy5yuum37lscllr3cj3lfcxjys6ms380io92k5mvs3p3gan5kelu3292aquc48d4kud5c02876pf2mdgillkty52fzax9p7smvenzov9pk5nfzc64rra77ltrsdma4a3vtayo5lejqni0q20ljo7on7hf0",
    base: "xiu52k0yhvrfqhe8aohkwwb7kngdfi8x6tidgd4oionrzhcbz7m9qu6wk67mzwqf7jcjevt4y9onz5sd2cctg3jaytnqyn2m9oqm666frgou39w1c0dsodxz",
    baseResult: "ff2hinff94dr1wxayei18729v64qz33g2egei5q9j5xecbyovc0ghn3xg38xvnpe4ep51cg2mxlmfv5aqv1nlws2ygghfiaowonzcgskg5hfq12g54l1bkd8mwiw8uuvw9dl5mtdi0bvhd6mvudcaf3y2bdx2vd340d8xmsm4m6dvf6sh1s5bi2c3z8jcaisfokwdzguw6osh6s5a824xrjousaegkz8ervdsezkegt9338lqydlccyxddk5wkyyr7o4hzztgcdzhtq5yfyuw3uezh71kf5p28sz39pugupdzwc315m8eojykxqxclnmfmau6yjekk1h179zk3algudkt1ahq167sxn386lp1bcav74ad48n2vgcp27p",
    core: "1m89hit0c1c5ebf0fv7lerqe2iaq91cg1m1cb0bu4vxho5xucawx24lygk4g52yvinr7n3sbr44qqffkatbm6lgebeoucm4s5jzxeyvoksl03vsrybxvjhv5bae21zo3wt",
    coreResult: "7xsqgnj3q5slb48hl1c44deq2a66o5rrbmgeexr616ax6hp2bagblp6j63jog0rkhb9b1uutoko45ron4nycuvmk02hkocr3f0lx8me2s0xskboka7yblgh3iyz0e9aq3bdononxy6a4yjjavs82k14op206z5ggkiss9yw721p6cz68oozyu269jprjg7aq2b83hw3ran323l6xaox9zcd5omexdyx55ivf4vqxv83flakwmvn8d5u410jjfzjabjdanc984sd5sf52fz2jwt7rj1osvzpnoez7kno9s04kahlcnl3xi95b274gdav1a1o189mratd5q2h7dvqtqkgtbko1te7jsraqf4do5rabkthv2i4llo514i7nvh22xbuey0ejx02qa9t11j3ft0uicxvaq4d0urzo4oo6ishk0o11bm8nsxznlbjk2qy6n3oh3dbeqcet8tr8p75ezbmn9vxq91usuj7c1vbmcr3kh613bl29mkq6pdayq26eoqrthrpdgof1733js49pkraal1ira4p6dhxx7cmgvhao9mezf8wgd0k4z0x3b88oh7k5pgbp1t9698euqzo2h3m15b84seeyujwxy0g86cqsj2jm08oi1ncrsb2sh98d2jqvcyuo38p3o1hn7z2o1icldgwd7r04dlvysap9edpr1onptxah5mjbz9i33cj9fhc14rb6ews7d9cli3vj35jp0cts34msm9qwt3sb8pqpav7buap9kk71bdhdyut5nmul60lm0fv7kgwudbk7iptqfgb96bgrhtk7128w3cx9q1gg8uk8xtth2b6o87nvw0zzsj3v4iyuxe3n0tanw7z71fbxlkxjpg79yqu155nikdgcclxd9vm624wfubmbotup2ynnm",
    discord: "qihm3q7ybz5f6s8irzq9oili2s3o41a4ir2og14qupyympe5jk2o2ddp2v5c5bomi6ouaie68uylzvl00fgg143pfxz47ib2e3k245epfskre6advg68efsna9m1qlt1nxur1ivdi3521oq62fu4ebv317oyaepyi7q7glo9s7z8z7m71vf21c7kr2brh7hziywotklmftamivvhvbfyslk2nn7ja3i1drex1pllw31bjmi65jmym0obmh",
    captures: "fph2477ne3631zabley8zhpn8ecp7a854vjqhoed0ctburez38nz15is6qqfp91h9",
    capture: "fobxvj9wvr1gurzve9jn0tq98wlcvp8tm0bhek5pu3zept6tnadilke0b7wo29yci3il3iih715zrfcmi5f4oadnk1fbo1vg7to5kbty5go32axyj7j0livpzqcktz37uc2vlkdc5ssu9inb881wyxdjup6o6ppi1k3ub8emnohzj3omdt5eprurl",
    captureOff: "3ydv9ee2kg771i87nhl0tamzjiqcml1fr8doef89psn3cxi4w3agcszspsxutvlcgb85zfhtwscy9abebo1az5y4evdyk7zpovrnvyby27lr0w2wbq2vv9fm",
    stationFleet: "jkv7j36ssm3lotpp6lqpmyeuj7bjcodev3b8l9hxr86jtp91rnlxdkwqssbjbjddk8lbwggua7e3hfkn7kn6nkzzy4q2nnl2k36t65vdp0fsn6w0tm8eroi876ziq",
    pirateKing: "je6fru66nbu67k9t3i0aid7gn08awsvqqs9km9n8c0ryin2rfcexhf2sn445tiw5e0cfk08fvmbksn3dzv739asywbr29p30h4k1f3k4coqynr0oi2z07c2h24bpyjbnhiqf51pxvcpgp6c2824volorvlkl05webrcn88tac6a38hvsr15ra088xb73yob3exwi5zzaulqogbpc189bjhnubp9wzzo0n7m9fsnytpjm8n2zubqxn95i9cxz2e34v4dcj1vd46v5zndn48cioq2if5rixsqs6978ok5etoto0dvpg24dw79djk75cgxfzdde7xj7njfu9g8851ec23110l1qh25q97wtlpnzf0acwpz3ip9uv3jr9zz002biej44vzdkdsoxbdnfkmrxh22s6v0j5y1dqidpsesi2gty4tops5ak3z1r5lvyg2hgm8zncmyaoehbedhlarffi5uuf8fmmqach9mv5078wp6w5bb4h27h1780v1ke2nvh4d0o6ixyylabrlfrp5sey5s1ngujnj2y313e91zzo4uqawgn5lqs3eqvra39tdu54aolrm4ms681r3e95zzsdc9x0ru4msr244as0pwuz717dgq6bn2e2qkmp7vgsc3b1jw1547qtj3k10vkrhtfdxyiyksnuc9vsxj04g7jxex53xw8ie8jqqnd5zlty32uzw2lzicj4d0ffdr8ct8h07hzuihic3n3f9y6k67yytmhvy3nxunvjqnou3g0hj0pol4ko0gqoj388l5t2dm0l52eurd6756rigjjgyfizcx9mr6hftam8q5t97crbzp6ko3hwjq9cpbmxi5amao3u66xk9im7twytocvlvmnuqp40od501u9fbu5qb2zrxib7ngptkdovqnzdvq8ayg8eqh9brg5kt1qgvwj42ad3c29ms3t6kjs1fmwvijv8cehnnntqrq9d2bc1ablhtklq4snnxhx2yz5d4t1va96aumeyry7tij7rinzp0hraho4qobui34stkq7x4rf5u1omf3b0cixp5r31ydnlsatjqtwp8e21ufyqfu9g8fgnhuoiswp4qmunprzp950g345kzkryi7djgw8yxp4nhbezum94q01kfn1gqxuyx0ok9ybfecpy0u1lziuqy56hg9wfd3kstammpxukfzur9qoy0gbdkic47zk66tgd5prsuh0mxhyd6nfkazdrt5ja0xniamiy9n19xl17b8tkwqszwh6225m2pxnlvcdn68g6liddv1nlpcnu6lsbkw93xnhp32fq9puqx9lnmgvo25g1rwyr2kh3cnwpdl2icy4zrqhmdrs8jyruvp8x20hkl80fqlbpxbh9ae4w5kvwl3lh0o61jg40z0r74kym7e0imsq8dlf7xcybt9nv0rpet7m2aim6xrnil966z5l4w9ld8xren23u7j5zgec0ft52otd1gw5ck3ruqm0ha2lrzkc35a4r4be8v1z0okaax9lj5xv22f5em2esibkbmllcp1btoze3yvifpys237sf8gj2j07i6kd1nbsgq92n65embgnqpbaknqjhzf1sp2irh70cf0pi7vvocsm5t9zzur3j3rzz2btdlm0535gkdpuusm6738rt8kx864jv4eggxy9qwhppg5e76tgtwghmfr2c6u0f1v8e2cdyqlx1u7482e9nx5v3u418k81j33so0agin1sak8v34kcpvbpgt7u8g3g5wsjxbi76i4j87j4r754p92qfv9etq3dxebd9wjpqsfhtz85fovn0wwzarfw1gbk0y3umdr1mx17zo18iuce6t3x14ut4swjwmag5lzc1g5svgv2udgnndumhp4470mwtwfgr5rwnyx74a9zn8la0cwoifox6yhu14ubx49ub0wr7uf34oerqtrrqnfxa4u1ws43dahnv9dn8dac5g6t5f7hc5b2pp6lxmik2yjcx3oa02a3if16syflafsk8tjmf1fcffeisvlhc7dc8krjehg32viusuf11k7rsiz24l08l8rwzx264lffpnp73ezpm4lwjolzfofac3iprbipbg654szqa3w2gd9zncqnchkg9irf8rnqfuqjtb1amsyy8tonov5ict9yibz2dm36xkzltqfbzdmhvqb0iar1gq99okaghtrfdygvd6a9j8ktm57p6mv2g5fkk8gpr2cjemg74dmgb6wscomc9ofb64jxgulnjjuywopui9qzp5suyuqhgg0svy9ux9o51yw5k8ofg1n4sfktsmx8b2nzqf70xz193ui6xg1ygs2x51xh36inw8tka3vkkjv3wym0hf53mee2gtu4adld6531eci7xxzeyjn30kd2flmq9im5jqte96kfeqac8m15ui5w9ih41xv3l0aqiwhd60ig0dexz1wkkcpmiahjzmsg9jn00yfdszr4e7rf8olikk3kc2dcnqk6e6pntg",
    capital: "tlnq4fbmwo4hrh1s1ninvlmsyqtv9guoci7s2igpqyaclmc2i275ihyr4gr3ijmnau9evfy1jqtrh1ozdtvin4a8m1pkocmno09ogh8f77xjn5ajq38m5g9a5zykereoujhv1flcbmqtpdwu6dh946gattk8qigt204c4r1epbf1egu7zb9g197gjyitbk7o2qk1egi64wz4hfl1ubin4e1uav06reu03efbgumz9flzdjeana1n5dsffswfv34hw7kxc4p8hif86mztkq975zv8iilstlyh0p2gjb8shgcxa80wgcj2l712k57099c0ptdxkdzg15icuhjtgvzc1zlb88terju4ysib6bf3l3p4iaiek39rh2e30n2byp465fohvt9k1cvhdvx6g4ulzylkrrfg99puzc5l76vnk1yslglienx9nljw0g13nrk01l8yxf3zk2c72wd2metzxgjobpq0iip34g2lok5i5ur55i9dq0zyinapnlwmsuhhwvv4nou50c4t6og0givpelcbtvvothqbi4rqw1fggev7xhge2vspy1gyig926y24nrczn8i4r4ptou5s8zri5ojg82ji7b12ek8fo4as1v4yd8halr7gyp4vrht",
    anchors: "779fs3vllek3ni5bppynaz23q7nl3cr7e2vg705vokjhkb88udya6133umvucjmyexlp8jcob4vcht8e5o3czfc9wvx6noss271nbyuj2qh89kwn21gjeu4xo1ifa",
    ranks: "wpj4e06ggcz3uih10m4x8gnfj2b8akhihjjvggl03yxa8shp7flxzy3701qanbzdcawvfreh1vfsid7tmnasvwt7xd2ddadh31ref8g2sahx9rg8g0kjl98f6uns58xv8mcszi57pn451pwb21lziomir1vxlwowg95dpc7lj9avolt2h45fo76lzwie24be1ccw7fvz04jwziq7fk08xil6s36vop5l069j2s6y7e8",
    mentors: "h5jsvx926dg2krfqbfsjvahpzn4gcmd65atm6zv1aoedqbmyx9ptm8tlbkku7ez7ynpdmja4yauyvtuwte4ctu448g5gjn8qvngg5s790ln8fk2kdsaa6qsbomvty",
    truce: "1qzyshvp8zmy5q5o3wzi102qxzoneeepv8kidmqp0c2h6on4lzpssgkctk3j9zhil9vcpspnw8duyqhr9jqnt9x0u0zn3qej1jfo40mconswno5ng2duclpi4ltnd3k9xhvranf5fa7ca69hrfdyea9yys7nn84msk63ujj70unr2uy6a8jzjy6ytkbbov6y099864yfso4os15upvgahnf7kw0j2gm5loqo656q96qezpj4y1wegjwf0i"
  };
  var PATTERNS = {
    invites: "Запрошення в альянс: [*] *\nЗаявка в альянс: [*] *\nЗаявка в альянс схвалена: [*] *\n联盟邀请：[*] *\n联盟申请：[*] *\n联盟申请通过：[*] *\nİttifak Daveti: [*] *\nİttifak Başvurusu: [*] *\nİttifak Başvurusu Kabul Edildi: [*] *\nAllians-inbjudan: [*] *\nAllians-ansökan: [*] *\nAllians-ansökan accepterad: [*] *\nPoziv u savez: [*] *\nPrijava za savez: [*] *\nPrijava za savez prihvaćena: [*] *\nPovabilo v zavezništvo: [*] *\nPrijava v zavezništvo: [*] *\nPrijava v zavezništvo sprejeta: [*] *\nPozvánka do aliancie: [*] *\nŽiadosť o vstup do aliancie: [*] *\nŽiadosť o vstup prijatá: [*] *\nInvitație în alianță: [*] *\nCerere în alianță: [*] *\nCerere în alianță acceptată: [*] *\nПриглашение в альянс: [*] *\nЗаявка в альянс одобрена: [*] *\nConvite de Aliança: [*] *\nCandidatura de Aliança: [*] *\nCandidatura de Aliança Aceite: [*] *\nCandidatura de Aliança Aceita: [*] *\nZaproszenie do sojuszu: [*] *\nWniosek do sojuszu: [*] *\nWniosek do sojuszu zaakceptowany: [*] *\nAllianseinnbydelse: [*] *\nAlliansesøknad: [*] *\nAlliansesøknad godtatt: [*] *\nInvito di alleanza: [*] *\nCandidatura di alleanza: [*] *\nCandidatura di alleanza accettata: [*] *\nAlliantie-uitnodiging: [*] *\nAlliantieaanvraag: [*] *\nAlliantieaanvraag geaccepteerd: [*] *\nSzövetségi meghívó: [*] *\nSzövetségi jelentkezés: [*] *\nSzövetségi jelentkezés elfogadva: [*] *\nPrijava u savez: [*] *\nPrijava u savez prihvaćena: [*] *\nInvitation d'alliance : [*] *\nCandidature d'alliance : [*] *\nCandidature d'alliance acceptée : [*] *\nLiittokutsu: [*] *\nLiittohakemus: [*] *\nLiittohakemus hyväksytty: [*] *\nInvitación de alianza: [*] *\nSolicitud de alianza: [*] *\nSolicitud de alianza aceptada: [*] *\nAlliance Invite: [*] *\nAlliance Application: [*] *\nAlliance Application Accepted: [*] *\nAllianz-Einladung: [*] *\nAllianz-Bewerbung: [*] *\nAllianz-Bewerbung angenommen: [*] *\nΠρόσκληση συμμαχίας: [*] *\nΑίτηση συμμαχίας: [*] *\nΑίτηση συμμαχίας έγινε δεκτή: [*] *\nAlliance-invitation: [*] *\nAlliance-ansøgning: [*] *\nAlliance-ansøgning accepteret: [*] *\nPozvánka do aliance: [*] *\nŽádost o vstup do aliance: [*] *\nŽádost o vstup přijata: [*] *\nПокана за алианс: [*] *\nКандидатура за алианс: [*] *\nКандидатура за алианс приета: [*] *",
    alliance: "Набір призупинено: [*] *\n招募已暂停：[*] *\nÜye alımı duraklatıldı: [*] *\nRekryteringen pausad: [*] *\nRegrutovanje pauzirano: [*] *\nVpis začasno ustavljen: [*] *\nNábor pozastavený: [*] *\nRecrutare în pauză: [*] *\nНабор приостановлен: [*] *\nRecrutamento em pausa: [*] *\nRecrutamento pausado: [*] *\nRekrutacja wstrzymana: [*] *\nRekruttering satt på pause: [*] *\nReclutamento in pausa: [*] *\nRekrutering gepauzeerd: [*] *\nToborzás szüneteltetve: [*] *\nRegrutiranje pauzirano: [*] *\nRecrutement en pause : [*] *\nRekrytointi keskeytetty: [*] *\nReclutamiento en pausa: [*] *\nRecruiting paused: [*] *\nRekrutierung pausiert: [*] *\nΗ στρατολόγηση ανεστάλη: [*] *\nRekruttering sat på pause: [*] *\nNábor pozastaven: [*] *\nНаборът е спрян: [*] *",
    arc: "[*] Оголошено проект Arc\n[*] Проект Arc запущено\n[*] Проект Arc скасовано\n[*] Проект Arc завершено\n[*] Оновлення Arc\nПроєкт стоїть: *\n[*] Arc 项目已宣布\n[*] Arc 项目已启动\n[*] Arc 项目已取消\n[*] Arc 项目已完成\n[*] Arc 更新\n研究项目已停止：*\n[*] Arc projesi duyuruldu\n[*] Arc projesi başlatıldı\n[*] Arc projesi iptal edildi\n[*] Arc projesi tamamlandı\n[*] Arc güncellemesi\nAraştırma projesi durdu: *\n[*] Arc-projekt tillkännagivet\n[*] Arc-projekt startat\n[*] Arc-projekt avbrutet\n[*] Arc-projekt avslutat\n[*] Arc-uppdatering\nForskningsprojekt står still: *\n[*] Najavljen projekat Arc\n[*] Arc projekat pokrenut\n[*] Arc projekat otkazan\n[*] Arc projekat završen\n[*] Arc ažuriranje\nIstraživački projekat stoji: *\n[*] Najavljen projekt Arc\n[*] Arc projekt zagnan\n[*] Arc projekt preklican\n[*] Arc projekt zaključen\n[*] Posodobitev Arc\nRaziskovalni projekt stoji: *\n[*] Oznámený projekt Arc\n[*] Projekt Arc spustený\n[*] Projekt Arc zrušený\n[*] Projekt Arc dokončený\n[*] Aktualizácia Arc\nVýskumný projekt stojí: *\n[*] Proiect Arc anunțat\n[*] Proiect Arc pornit\n[*] Proiect Arc anulat\n[*] Proiect Arc completat\n[*] Actualizare Arc\nProiect de cercetare oprit: *\n[*] Объявлен проект Arc\n[*] Проект Arc запущен\n[*] Проект Arc отменён\n[*] Проект Arc завершён\n[*] Обновление Arc\nПроект стоит: *\n[*] Projecto Arc anunciado\n[*] Projecto Arc iniciado\n[*] Projecto Arc cancelado\n[*] Projecto Arc concluído\n[*] Actualização Arc\nProjeto de investigação parado: *\n[*] Projeto Arc anunciado\n[*] Projeto Arc iniciado\n[*] Projeto Arc cancelado\n[*] Projeto Arc concluído\n[*] Atualização Arc\nProjeto de pesquisa parado: *\n[*] Ogłoszono projekt Arc\n[*] Projekt Arc rozpoczęty\n[*] Projekt Arc anulowany\n[*] Projekt Arc ukończony\n[*] Aktualizacja Arc\nProjekt badawczy stoi: *\n[*] Arc-prosjekt kunngjort\n[*] Arc-prosjekt startet\n[*] Arc-prosjekt avbrutt\n[*] Arc-prosjekt fullført\n[*] Arc-oppdatering\nForskningsprosjekt står stille: *\n[*] Progetto Arc annunciato\n[*] Progetto Arc avviato\n[*] Progetto Arc annullato\n[*] Progetto Arc completato\n[*] Aggiornamento Arc\nProgetto di ricerca fermo: *\n[*] Arc-project aangekondigd\n[*] Arc-project gestart\n[*] Arc-project geannuleerd\n[*] Arc-project voltooid\n[*] Arc-update\nOnderzoeksproject staat stil: *\n[*] Arc-projektet bejelentettek\n[*] Arc-projekt elindult\n[*] Arc-projekt megszakítva\n[*] Arc-projekt befejezve\n[*] Arc-frissítés\nKutatási projekt áll: *\n[*] Arc projekt započet\n[*] Arc projekt otkazan\n[*] Arc projekt dovršen\nIstraživački projekt stoji: *\n[*] Projet Arc annoncé\n[*] Projet Arc lancé\n[*] Projet Arc annulé\n[*] Projet Arc terminé\n[*] Mise à jour Arc\nProjet de recherche à l’arrêt : *\n[*] Arc-projekti ilmoitettu\n[*] Arc-projekti käynnistetty\n[*] Arc-projekti peruutettu\n[*] Arc-projekti valmis\n[*] Arc-päivitys\nTutkimusprojekti seisoo: *\n[*] Proyecto Arc anunciado\n[*] Proyecto Arc iniciado\n[*] Proyecto Arc cancelado\n[*] Proyecto Arc completado\n[*] Actualización de Arc\nProyecto de investigación detenido: *\n[*] Arc project announced\n[*] Arc project started\n[*] Arc project cancelled\n[*] Arc project completed\n[*] Arc update\nResearch project stopped: *\n[*] Arc-Projekt angekündigt\n[*] Arc-Projekt gestartet\n[*] Arc-Projekt abgebrochen\n[*] Arc-Projekt abgeschlossen\n[*] Arc-Aktualisierung\nForschungsprojekt steht: *\n[*] Ανακοινώθηκε το έργο Arc\n[*] Ξεκίνησε το έργο Arc\n[*] Το έργο Arc ακυρώθηκε\n[*] Το έργο Arc ολοκληρώθηκε\n[*] Ενημέρωση Arc\nΤο ερευνητικό έργο σταμάτησε: *\n[*] Arc-projekt annonceret\n[*] Arc-projekt startet\n[*] Arc-projekt annulleret\n[*] Arc-projekt færdigt\n[*] Arc-opdatering\nForskningsprojekt står stille: *\n[*] Oznámen projekt Arc\n[*] Projekt Arc zahájen\n[*] Projekt Arc zrušen\n[*] Projekt Arc dokončen\n[*] Aktualizace Arc\nVýzkumný projekt stojí: *\n[*] Обявен проект Arc\n[*] Стартира проект Arc\n[*] Проектът Arc отменен\n[*] Проектът Arc завършен\n[*] Актуализация на Arc\nИзследователският проект спря: *",
    overcrowding: "Перенаселення на *\n* 出现人口过载\n* üzerinde aşırı kalabalık\nTrångboddhet på *\nPrenatrpanost na *\nPrenaseljenost na *\nPreľudnenie na *\nSupraaglomerare pe *\nПеренаселение на *\nSobrepovoamento em *\nSuperpopulação em *\nPrzeludnienie na *\nOverbefolkning på *\nSovraffollamento su *\nOverbevolking op *\nTúlnépesedés a(z) * bolygón\nPrenapučenost na *\nSurpopulation sur *\nYlitäysiä asukkaita *-planeetalla\nSobrepoblación en *\nOvercrowding on *\nÜberbevölkerung auf *\nΥπερπληθυσμός στον/στην *\nPřelidnění na *\nПренаселеност на *",
    population: "Звіт про перевезення населення: *\n人口转运报告：*\nNüfus Transfer Raporu: *\nRapport om befolkningsöverföring: *\nIzveštaj o prenosu stanovništva: *\nPoročilo o prenosu prebivalstva: *\nHlásenie o presune populácie: *\nRaport transfer populație: *\nОтчёт о перевозке населения: *\nRelatório de transferência de população: *\nRaport transferu populacji: *\nRapport om befolkningsoverføring: *\nRapporto trasferimento popolazione: *\nBevolkingstransferrapport: *\nNépességszállítási jelentés: *\nIzvješće o prijenosu populacije: *\nRapport de transfert de population : *\nVäestönsiirtoraportti: *\nInforme de traslado de población: *\nPopulation Transfer Report: *\nBevölkerungstransfer-Bericht: *\nΑναφορά μεταφοράς πληθυσμού: *\nRapport om befolkningsoverførsel: *\nHlášení o přesunu populace: *\nДоклад за превоз на население: *",
    personal: "Ви розірвали * з *\n* розірвав(-ла) ваш *\n你打破了与 * 的*\n* 打破了你的*\n* ile aranızdaki * sizin saldırınızla bozuldu\n* saldırdı: aranızdaki * bozuldu\nDu bröt din * med *\n* bröt din *\nPrekršili ste * sa *\n* prekršio je vaš *\nPrekršili ste * z *\n* je prekršil vaš *\nPorušili ste * s *\n* porušil váš *\nAți rupt * cu *\n* a rupt *\nВы разорвали * с *\n* разорвал(а) ваш *\nQuebrou o acordo com *: *\n* quebrou o acordo consigo: *\nVocê rompeu o acordo com *: *\n* rompeu o acordo com você: *\nZerwałeś swój * z *\n* zerwał twój *\nDu brøt *-en din med *\n* brøt *-en din\nHai infranto il patto con * (*)\n* ha infranto il tuo patto (*)\nU heeft uw * met * verbroken\n* heeft uw * verbroken\nMegszegted a(z) * játékossal kötött egyezményt: *\n* megszegte a veled kötött egyezményt: *\nPrekršili ste * s *\nVous avez rompu votre * avec *\n* a rompu votre *\nRikoit *-sopimuksen * kanssa\n* rikkoi *-sopimuksesi\nRompiste tu * con *\n* rompió tu *\nYou broke your * with *\n* broke your *\nDu hast deinen Pakt mit * gebrochen (*)\n* hat deinen Pakt gebrochen (*)\nΈσπασες τη(ν) * με *\nΟ/Η * έσπασε τη(ν) * σου\nDu brød din * med *\n* brød din *\nPorušil jste dohodu (*) s *\n* porušil vaši dohodu (*)\nНарушихте *-а с *\n* наруши *-а ви",
    baseResult: "Базу Генезису захоплено: *\n已攻占创世基地：*\nGenesis üssü ele geçirildi: *\nGenesis-bas intagen: *\nGenesis baza zauzeta: *\nBaza Genesis zavzeta: *\nZákladňa Genesis dobytá: *\nBază Genesis cucerită: *\nБаза Генезиса взята: *\nBase Génesis tomada: *\nBase Gênesis tomada: *\nBaza Genesis zdobyta: *\nGenesis-base inntatt: *\nBase Genesis conquistata: *\nGenesis-basis ingenomen: *\nGenesis bázis bevéve: *\nBase Genesis prise : *\nGenesis-tukikohta vallattu: *\nGenesis base taken: *\nGenesis-Basis erobert: *\nΗ βάση Genesis κατελήφθη: *\nGenesis-base indtaget: *\nZákladna Genesis dobyta: *\nБазата на Генезис е превзета: *",
    captures: "Захоплення наших станцій: *\n我方正被占领的空间站：*\nEle geçirilmekte olan istasyonlarımız: *\nНаши станции под захватом: *\nAs nossas estações em captura: *\nNossas estações em captura: *\nNasze przejmowane stacje: *\nLe nostre stazioni in fase di conquista: *\nElfoglalás alatt álló állomásaink: *\nNos stations en cours de capture : *\nNuestras estaciones bajo captura: *\nOur stations under capture: *\nUnsere Stationen unter Eroberung: *\nNaše stanice v obsazování: *",
    pirateKing: "Оголошений збір: *\nЗапрошення до спільного страйку: *\nЗбір скасовано: *\nМенше години до страйку на *\n15 хвилин або менше до удару на *\nПеремога: *\nБойова розсилка: *\nПіратський штаб переможений: *\n集合宣布：*\n联合进攻邀请：*\n聚会取消：*\n距离 * 进攻还有不到一小时\n距离 * 进攻还有 15 分钟或更短时间\n胜利：*\n战斗调度：*\n击败海盗总部：*\nToplantı duyuruldu: *\nOrtak saldırı daveti: *\nToplantı iptal edildi: *\n* saldırıine bir saatten az kaldı\n*'deki saldırıya 15 dakika veya daha az kaldı\nZafer: *\nSavaş gönderimi: *\nKorsan karargahı mağlup edildi: *\nSammankomst tillkännagav: *\nInbjudan till gemensam anfall: *\nSammankomst inställd: *\nMindre än en timme till anfallet på *\n15 minuter eller mindre till anfallet på *\nSeger: *\nStridsutskick: *\nPiratens högkvarter besegrade: *\nNajavljen skup: *\nPoziv na zajednički napad: *\nSkup otkazan: *\nManje od sat vremena do napada na *\n15 minuta ili manje do napada na *\nPobeda: *\nBorbena depeša: *\nGusarski štab poražen: *\nNapovedano zbiranje: *\nVabilo na skupno napad: *\nZbor odpovedan: *\nManj kot ena ura do udarca na *\n15 minut ali manj do udarca na *\nZmaga: *\nBojno sporočilo: *\nPiratski štab poražen: *\nOhlásené zhromaždenie: *\nPozvánka na spoločný útok: *\nZhromaždenie zrušené: *\nMenej ako hodinu do útoku na *\n15 minút alebo menej do úderu na *\nVíťazstvo: *\nBojové odoslanie: *\nPorazené veliteľstvo pirátov: *\nAdunare anunțată: *\nInvitație la atac comună: *\nAdunare anulată: *\nMai puțin de o oră până la greva de pe *\n15 minute sau mai puțin până la lovitura de pe *\nVictorie: *\nTrimiterea bătăliei: *\nCartierul general al piraților învins: *\nОбъявлен сбор: *\nПриглашение на совместный удар: *\nСбор отменён: *\nДо удара по цели «*»: меньше часа\nДо удара по цели «*»: не больше 15 минут\nПобеда: *\nДонесение о бое: *\nРазгром штаба: *\nReunião anunciada: *\nConvite de ataque conjunta: *\nReunião cancelada: *\nMenos de uma hora até ao ataque em *\n15 minutos ou menos até ao ataque em *\nVitória: *\nDespacho de batalha: *\nSede pirata derrotada: *\nMenos de uma hora até o ataque em *\n15 minutos ou menos até o ataque em *\nOgłoszono zgromadzenie: *\nZaproszenie do wspólnego ataku: *\nSpotkanie odwołane: *\nNiecała godzina do ataku na *\n15 minut lub mniej do uderzenia na *\nZwycięstwo: *\nKomunikat bojowy: *\nPokonana kwatera główna piratów: *\nSamling annonsert: *\nFelles angrepeinvitasjon: *\nSamling avlyst: *\nMindre enn én time til angrepet på *\n15 minutter eller mindre til angrepet på *\nSeier: *\nKamputsendelse: *\nPirathovedkvarter beseiret: *\nAnnunciato il raduno: *\nInvito all’attacco congiunto: *\nRaduno annullato: *\nMeno di un'ora all’attacco su *\nMancano 15 minuti o meno all’attacco su *\nVittoria: *\nInvio di battaglia: *\nQuartier generale dei pirati sconfitto: *\nBijeenkomst aangekondigd: *\nUitnodiging voor gezamenlijke aanval: *\nBijeenkomst geannuleerd: *\nMinder dan een uur tot de aanval op *\n15 minuten of minder tot de aanval op *\nOverwinning: *\nGevechtsverzending: *\nPiratenhoofdkwartier verslagen: *\nAz összejövetel bejelentette: *\nKözös támadásfelhívás: *\nGyülekező lemondva: *\nKevesebb mint egy óra a * támadásig\n15 perc vagy kevesebb a * támadásig\nGyőzelem: *\nCsataküldés: *\nA kalózok főhadiszállása legyőzte: *\nNajavljeno okupljanje: *\nOkupljanje otkazano: *\nManje od jednog sata do udara na *\n15 minuta ili manje do udarca na *\nPobjeda: *\nBojna poruka: *\nPiratski stožer poražen: *\nRassemblement annoncé : *\nInvitation à l’attaque commune : *\nRassemblement annulé : *\nMoins d'une heure avant l’attaque sur *\n15 minutes ou moins avant l’attaque sur *\nVictoire : *\nEnvoi de combat : *\nQuartier général des pirates vaincu : *\nIlmoitettu kokoontuminen: *\nYhteishyökkäyskutsu: *\nKokoontuminen peruttu: *\nAlle tunti *:n hyökkäykseen\n15 minuuttia tai vähemmän, kunnes *-isku alkaa\nVoitto: *\nTaistelun lähetys: *\nMerirosvojen päämaja voitettu: *\nReunión anunciada: *\nInvitación a ataque conjunta: *\nReunión cancelada: *\nMenos de una hora para el ataque de *\nFaltan 15 minutos o menos para el ataque de *\nVictoria: *\nDespacho de batalla: *\nCuartel general pirata derrotado: *\nGathering announced: *\nJoint strike invitation: *\nGathering cancelled: *\nLess than one hour until the strike on *\n15 minutes or less until the strike on *\nVictory: *\nBattle dispatch: *\nPirate headquarters defeated: *\nVersammlung angekündigt: *\nGemeinsame Angriff-Einladung: *\nVersammlung abgesagt: *\nWeniger als eine Stunde bis zum Angriff auf *\n15 Minuten oder weniger bis zum Angriff auf *\nSieg: *\nGefechtsversand: *\nPiratenhauptquartier besiegt: *\nΑνακοινώθηκε η συγκέντρωση: *\nΠρόσκληση κοινής επίθεσης: *\nΗ συγκέντρωση ακυρώθηκε: *\nΛιγότερο από μία ώρα μέχρι την επίθεση στο *\n15 λεπτά ή λιγότερο μέχρι την επίθεση στο *\nΝίκη: *\nΑποστολή μάχης: *\nΗττήθηκε το αρχηγείο πειρατών: *\nIndsamling annonceret: *\nInvitation til fælles angreb: *\nSamling aflyst: *\nMindre end en time til angrebet på *\n15 minutter eller mindre, indtil angrebet på *\nSejr: *\nKampudsendelse: *\nPirathovedkvarteret besejret: *\nOhlášeno shromáždění: *\nPozvánka na společnou stávku: *\nShromáždění zrušeno: *\nMéně než hodinu do úderu na *\n15 minut nebo méně do úderu na *\nVítězství: *\nBitevní odeslání: *\nPoražené velitelství pirátů: *\nОбявено събиране: *\nПокана за съвместна атака: *\nСъбирането е отменено: *\nПо-малко от час до удара на *\n15 минути или по-малко до удара на *\nБойно изпращане: *\nПиратският щаб е победен: *"
  };
  var TEXTS = {
    module: "Отримано модуль Флагмана: * (#). Він доступний у розділі «Флагман» > «Огляд».\n已获得旗舰模块：*（#）。可在“旗舰 > 概览”中查看。\nAmiral gemisi modülü elde edildi: * (#). Amiral gemisi > Genel Bakış bölümünde kullanılabilir.\nKommandoskeppsmodul hittad: * (#). Den finns under Flaggskepp > Översikt.\nPronađen modul komandnog broda: * (#). Dostupan je u Zastavnom brodu > Pregled.\nPridobljen modul poveljniške ladje: * (#). Na voljo je v Zastavni ladji > Pregled.\nZískaný modul veliteľskej lode: * (#). Je dostupný v sekcii Vlajková loď > Prehľad.\nModul pentru nava de comandă recuperat: * (#). Este disponibil în Nava amiral > Prezentare generală.\nПолучен модуль Флагмана: * (#). Он доступен в разделе «Флагман» > «Обзор».\nMódulo da Nave capitânia recuperado: * (#). Está disponível em Nave capitânia > Visão geral.\nZdobyto moduł Okrętu flagowego: * (#). Jest dostępny w Okręcie flagowym > Przegląd.\nKommandoskipsmodul funnet: * (#). Den er tilgjengelig under Flaggskip > Oversikt.\nModulo dell’Ammiraglia recuperato: * (#). È disponibile in Ammiraglia > Panoramica.\nCommandoschipmodule geborgen: * (#). Deze is beschikbaar onder Vlaggenschip > Overzicht.\nZászlóshajó-modul megszerezve: * (#). Elérhető a Zászlóshajó > Áttekintés alatt.\nPronađen modul zapovjednog broda: * (#). Dostupan je u Zastavnom brodu > Pregled.\nModule de vaisseau amiral récupéré : * (#). Il est disponible dans Vaisseau amiral > Vue d’ensemble.\nKomentolaivan moduuli löydetty: * (#). Se on käytettävissä kohdassa Lippulaiva > Yleiskatsaus.\nMódulo del Buque insignia recuperado: * (#). Está disponible en Buque insignia > Resumen.\nFlagship module recovered: * (#). It is available in Flagship > Overview.\nNeues # Flaggschiff-Modul geborgen: *. Es ist unter Flaggschiff > Übersicht verfügbar.\nΑνακτήθηκε μονάδα σκάφους διοίκησης: * (#). Είναι διαθέσιμη στη Ναυαρχίδα > Επισκόπηση.\nKommandoskibsmodul fundet: * (#). Det er tilgængeligt under Flagskib > Oversigt.\nZískán modul Vlajkové lodi: * (#). Je k dispozici v sekci Vlajková loď > Přehled.\nОткрит е модул за командния кораб: * (#). Достъпен е във Флагман > Преглед.",
    crew: "Найнято члена екіпажу: * (#). Він доступний у розділі «Флагман» > «Огляд».\n已招募船员：*（#）。可在“旗舰 > 概览”中查看。\nMürettebat üyesi katıldı: * (#). Amiral gemisi > Genel Bakış bölümünde kullanılabilir.\nBesättningsmedlem rekryterad: * (#). Personen finns under Flaggskepp > Översikt.\nRegrutovan je član posade: * (#). Dostupan je u Zastavnom brodu > Pregled.\nPridružen član posadke: * (#). Na voljo je v Zastavni ladji > Pregled.\nPrijatý člen posádky: * (#). Je dostupný v sekcii Vlajková loď > Prehľad.\nMembru al echipajului recrutat: * (#). Este disponibil în Nava amiral > Prezentare generală.\nНанят член экипажа: * (#). Он доступен в разделе «Флагман» > «Обзор».\nTripulante recrutado: * (#). Está disponível em Nave capitânia > Visão geral.\nZrekrutowano członka załogi: * (#). Jest dostępny w Okręcie flagowym > Przegląd.\nBesetningsmedlem rekruttert: * (#). Personen er tilgjengelig under Flaggskip > Oversikt.\nMembro dell’equipaggio reclutato: * (#). È disponibile in Ammiraglia > Panoramica.\nBemanningslid gerekruteerd: * (#). Deze is beschikbaar onder Vlaggenschip > Overzicht.\nLegénységi tag csatlakozott: * (#). Elérhető a Zászlóshajó > Áttekintés alatt.\nRegrutiran član posade: * (#). Dostupan je u Zastavnom brodu > Pregled.\nMembre d’équipage recruté : * (#). Il est disponible dans Vaisseau amiral > Vue d’ensemble.\nMiehistön jäsen värvätty: * (#). Hän on käytettävissä kohdassa Lippulaiva > Yleiskatsaus.\nTripulante reclutado: * (#). Está disponible en Buque insignia > Resumen.\nCrew member recruited: * (#). They are available in Flagship > Overview.\nNeues # Besatzungsmitglied rekrutiert: *. Es ist unter Flaggschiff > Übersicht verfügbar.\nΣτρατολογήθηκε μέλος πληρώματος: * (#). Είναι διαθέσιμο στη Ναυαρχίδα > Επισκόπηση.\nBesætningsmedlem rekrutteret: * (#). Personen er tilgængelig under Flagskib > Oversigt.\nPřijat člen posádky: * (#). Je k dispozici v sekci Vlajková loď > Přehled.\nПрисъедини се член на екипажа: * (#). Достъпен е във Флагман > Преглед.",
    identified: "Ваша наукова команда ідентифікувала # артефакт: *! Він готовий до активації.\n你的研究团队鉴定出一件#遗物：*！它已可激活。\nAraştırma ekibiniz bir # eser tanımladı: *! Aktivasyona hazır.\nDitt forskningsteam har identifierat en # artefakt: *! Den är redo att aktiveras.\nVaš istraživački tim identifikovao je # artefakt: *! Spreman je za aktivaciju.\nVaša raziskovalna ekipa je identificirala # artefakt: *! Pripravljen je za aktivacijo.\nVáš výskumný tím identifikoval # artefakt: *! Je pripravený na aktiváciu.\nEchipa dvs. de cercetare a identificat un artefact #: *! Este gata pentru activare.\nВаша научная команда идентифицировала # артефакт: *! Он готов к активации.\nA sua equipa de investigação identificou um artefacto #: *! Está pronto a ser activado.\nSua equipe de pesquisa identificou um artefato #: *! Ele está pronto para ser ativado.\nTwój zespół badawczy zidentyfikował # artefakt: *. Jest gotowy do aktywacji.\nForskerteamet ditt har identifisert en # artefakt: *! Den er klar for aktivering.\nIl tuo team di ricerca ha identificato un artefatto #: *! È pronto per essere attivato.\nUw onderzoeksteam heeft een # artefact geïdentificeerd: *! Het is klaar voor activatie.\nKutatócsapatod azonosított egy # artefaktumot: *! Aktiválásra kész.\nVaš istraživački tim identificirao je # artefakt: *! Spreman je za aktivaciju.\nVotre équipe de recherche a identifié un artefact # : * ! Il est prêt à être activé.\nTutkimusryhmäsi tunnisti # esineen: *! Se on valmis aktivoitavaksi.\nTu equipo de investigación identificó un artefacto #: *. Ya está listo para activarse.\nYour research team has identified an artifact: * (#)! It is now ready for activation.\nDein Forschungsteam hat ein # Artefakt identifiziert: *! Es ist nun aktivierungsbereit.\nΗ ερευνητική σου ομάδα ταυτοποίησε ένα # τέχνεργο: *! Είναι έτοιμο για ενεργοποίηση.\nDit forskningshold har identificeret en # artefakt: *! Den er klar til aktivering.\nVáš výzkumný tým identifikoval # artefakt: *! Je připraven k aktivaci.\nИзследователският ви екип идентифицира # артефакт: *! Готов е за активиране."
  };
  var TIERS = ["common|звичайний|普通|sıradan|vanlig|običan|navadni|bežný|comun|обычный|comum|zwykły|comune|gewoon|közönséges|obični|commun|tavallinen|común|gewöhnliches|κοινό|almindelig|běžný|обикновен", "rare|рідкісний|稀有|nadir|sällsynt|redak|redki|vzácny|rar|редкий|raro|rzadki|sjelden|zeldzaam|ritka|rijetki|harvinainen|seltenes|σπάνιο|sjælden|vzácný|рядък", "epic|very rare|епічний|史诗|destansı|episk|epski|epický|эпический|épico|epicki|epico|episch|epikus|épique|eeppinen|episches|επικό|епичен", "legendary|легендарний|传说|efsanevi|legendarisk|legendarni|legendárny|legendar|легендарный|lendário|legendarny|leggendario|legendarisch|legendás|légendaire|legendaarinen|legendario|legendäres|θρυλικό|legendární|легендарен"];

  // src/badges/messages.ts
  var TIER_NAMES = ["Common", "Rare", "Epic", "Legendary"];
  var TIERED = [
    { id: "identified", label: "Artifact identified", tiers: true },
    { id: "module", label: "Flagship module recovered", tiers: true },
    { id: "crew", label: "Crew member recruited", tiers: true }
  ];
  var k = (id2, label2) => ({ id: id2, label: label2 });
  var KINDS = [
    ["Players", [k("player", "Player messages")]],
    ["Artifacts and Xenoarchaeology", [k("recovered", "Artifact recovered"), k("gift", "Artifact received from a player"), k("expired", "Artifact expired"), k("xeno", "Xeno survey complete"), k("dig", "Dig results"), k("archaeologist", "Archaeologist ranks")]],
    ["Mining and outposts", [k("depleted", "Asteroid field depleted"), k("adrift", "Outpost adrift"), k("building", "Outpost construction started"), k("aborted", "Outpost construction aborted"), k("operational", "Outpost operational"), k("fields", "New asteroid fields detected"), k("eruption", "Resource eruptions detected")]],
    ["Genesis, expeditions and wormholes", [k("base", "Genesis base found"), k("baseResult", "Genesis base attack results"), k("core", "Genesis Core signal"), k("coreResult", "Genesis Core results"), k("beacon", "Recovery beacon deployed"), k("wormhole", "Wormhole collapsed, full or left early")]],
    ["Planets and fleets", [k("shipment", "Resource shipment received"), k("population", "Population transfer"), k("overcrowding", "Overcrowding"), k("garrison", "Allied defense arrived"), k("officer", "AI Officer"), k("capital", "Capital ships moved or lost"), k("truce", "Holiday truce")]],
    ["Attacks and spying", [k("spied", "Spying on you"), k("spies", "Your spies caught"), k("hacked", "Cyber attacks on you"), k("hacks", "Your cyber attacks"), k("mined", "Mines at your planets"), k("mines", "Your mines"), k("mineScan", "Mine scans")]],
    ["Stations", [k("capture", "Station capture started"), k("captures", "Stations under capture, overview"), k("captureOff", "Station capture cancelled"), k("stationFleet", "Station fleet returning")]],
    ["Alliance and diplomacy", [k("invites", "Invites and applications"), k("votes", "Council votes"), k("alliance", "Alliance changes"), k("trade", "Alliance trade delivered"), k("pacts", "Alliance wars and pacts"), k("personal", "Personal pacts"), k("arc", "Arc project"), k("rift", "Rift")]],
    ["Other", [k("market", "Market order filled"), k("pirateKing", "Pirate King event"), k("ranks", "Helper and mentor ranks"), k("mentors", "Looking for mentors"), k("anchors", "Spatial anchors about to expire"), k("commandCenter", "Command Center expired"), k("discord", "Discord")]]
  ];
  var LABELS = new Map([...TIERED, ...KINDS.flatMap(([, l]) => l)].map((x) => [x.id, x.label]));
  var labelOf = (kind) => LABELS.get(kind ?? "");
  var FIRST_CHOICE = () => ({
    off: ["recovered", "xeno", "dig", "depleted", "adrift", "building", "aborted", "fields", "eruption", "base", "baseResult", "core", "coreResult", "wormhole", "capital"],
    from: { identified: 3, module: 3, crew: 3 }
  });
  var wanted = (c, m) => m.kind === void 0 || !c.off.includes(m.kind) && (m.tier === void 0 || m.tier >= (c.from[m.kind] ?? 0));
  var chosen = (c) => !!c && (c.off.length > 0 || Object.keys(c.from).length > 0);
  function short2(text) {
    let h2 = 2166136261;
    for (let i = 0; i < text.length; i++) h2 = Math.imul(h2 ^ text.charCodeAt(i), 16777619);
    return ((h2 >>> 0) % 60466176).toString(36).padStart(5, "0");
  }
  var plain2 = (s) => s.trim().toLowerCase().replace(/[_\s]+/g, " ");
  var pattern = (p) => new RegExp(`^${p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^]*").replace("#", "([^]*?)")}$`);
  var exact;
  var patterns;
  var texts;
  var made = (all) => Object.entries(all).flatMap(([kind, l]) => l.split("\n").map((p) => [p, kind])).sort(([a], [b]) => b.replace(/[*#]/g, "").length - a.replace(/[*#]/g, "").length).map(([p, kind]) => [pattern(p), kind]);
  function sortMessage(subject, body) {
    exact ??= new Map(Object.entries(EXACT).flatMap(([kind2, all]) => (all.match(/.{5}/g) ?? []).map((s) => [s, kind2])));
    const text = subject.trim();
    let kind = exact.get(short2(text));
    if (!kind) kind = (patterns ??= made(PATTERNS)).find(([p]) => p.test(text))?.[1];
    if (kind !== "reward" && kind !== "identified") return kind ? { kind } : {};
    const hit = (texts ??= made(TEXTS)).flatMap(([p, of2]) => {
      const m = p.exec(body.trim());
      return m && (kind === "reward" ? of2 !== "identified" : of2 === kind) ? [[of2, m[1]]] : [];
    })[0];
    if (!hit) return kind === "reward" ? {} : { kind };
    const tier = TIERS.findIndex((words2) => words2.split("|").includes(plain2(hit[1])));
    return { kind: hit[0], ...tier >= 0 ? { tier } : {} };
  }

  // src/settings.ts
  var LEFT_PAGES = ["help", "templates"];
  var sortText = (s) => s.dir > 0 ? s.key : `-${s.key}`;
  function sortOf(text, keys) {
    const key2 = keys.find((k2) => k2 && (text === k2 || text === `-${k2}`));
    return key2 === void 0 ? null : { key: key2, dir: text === key2 ? 1 : -1 };
  }
  function flipSection(saved2, first2, name) {
    const was = saved2 ?? first2;
    const shut = was.includes(name) ? was.filter((x) => x !== name) : [...was, name];
    return shut.length === first2.length && first2.every((x) => shut.includes(x)) ? void 0 : shut;
  }
  function readLeft(raw2) {
    const known2 = LEFT_PAGES.flatMap((p) => {
      const l = raw2?.[p];
      if (!l || typeof l !== "object") return [];
      const one2 = { ...unknown(l, ["show", "sort", "shut"]), ...typeof l.show === "string" ? { show: l.show } : {}, ...typeof l.sort === "string" ? { sort: l.sort } : {}, ...Array.isArray(l.shut) ? { shut: [...new Set(strings(l.shut))].slice(0, 20) } : {} };
      return Object.keys(one2).length ? [[p, one2]] : [];
    });
    const left = { ...unknown(raw2, LEFT_PAGES), ...Object.fromEntries(known2) };
    return Object.keys(left).length ? { left } : {};
  }
  var HELP_DEFAULTS = { offer: true, minutes: 10 };
  function readHelp(raw2) {
    const r = raw2 && typeof raw2 === "object" ? raw2 : {};
    const n = (v, d) => typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : d;
    return { ...unknown(raw2, ["offer", "hours", "minutes"]), offer: r.offer !== false, minutes: n(r.minutes, HELP_DEFAULTS.minutes) };
  }
  var FILTER_PAGES = ["buildings", "research", "shipyard"];
  function readFilters(raw2) {
    const out2 = {};
    for (const p of FILTER_PAGES) {
      const f = raw2?.[p];
      if (!f || typeof f !== "object") continue;
      const on = strings(f.on).slice(0, 8);
      const one2 = { ...unknown(f, ["cat", "era", "on", "sort", "tab"]), ...typeof f.cat === "string" ? { cat: f.cat } : {}, ...Number.isInteger(f.era) && Number(f.era) >= 1 && Number(f.era) <= 5 ? { era: Number(f.era) } : {}, ...on.length ? { on } : {}, ...typeof f.sort === "string" ? { sort: f.sort } : {}, ...typeof f.tab === "string" ? { tab: f.tab } : {} };
      if (Object.keys(one2).length) out2[p] = one2;
    }
    return Object.keys(out2).length ? { filters: out2 } : {};
  }
  function readShut(raw2) {
    const out2 = {};
    for (const p of FILTER_PAGES) {
      const l = raw2?.[p];
      if (Array.isArray(l)) out2[p] = [...new Set(strings(l))].slice(0, 20);
    }
    return Object.keys(out2).length ? { shut: out2 } : {};
  }
  function readTables(raw2) {
    const r = raw2 && typeof raw2 === "object" ? raw2 : {};
    const ids2 = (v) => Array.isArray(v) ? [...new Set(v.filter((x) => Number.isInteger(x)))] : [];
    const values = {};
    for (const k2 of RES) {
      const n = r.values?.[k2];
      if (typeof n === "number" && Number.isFinite(n) && n >= 0) values[k2] = n;
    }
    const buildings = {};
    if (r.buildings && typeof r.buildings === "object") {
      for (const [k2, v] of Object.entries(r.buildings)) if (/^\d+$/.test(k2) && ids2(v).length) buildings[k2] = ids2(v);
    }
    return { ...unknown(raw2, ["cards", "values", "buildings", "research", "ships", "filters", "shut", "repairs"]), cards: r.cards === true, values, buildings, research: ids2(r.research), ships: ids2(r.ships), ...readFilters(r.filters), ...readShut(r.shut), ...r.repairs === true ? { repairs: true } : {} };
  }
  var strings = (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  function unknown(raw2, known2) {
    return raw2 && typeof raw2 === "object" && !Array.isArray(raw2) ? Object.fromEntries(Object.entries(raw2).filter(([k2]) => !known2.includes(k2))) : {};
  }
  var KNOWN = [
    "v",
    "modulesOff",
    "off",
    "game",
    "idle",
    "messages",
    "genesisSeen",
    "tables",
    "help",
    "templates",
    "calm",
    "left",
    "shut"
    /* until 1.2.51: the closed cards */
  ];
  function readMessages(raw2) {
    const r = raw2 && typeof raw2 === "object" ? raw2 : {};
    const from = Object.fromEntries(Object.entries(r.from && typeof r.from === "object" ? r.from : {}).filter((x) => Number.isInteger(x[1]) && x[1] > 0 && x[1] < TIER_NAMES.length));
    return { ...unknown(raw2, ["off", "from"]), off: [...new Set(strings(r.off))], from };
  }
  function readSettings(raw2) {
    const isNew = !raw2 || typeof raw2 !== "object";
    const r = raw2 && typeof raw2 === "object" ? raw2 : {};
    const idle = {};
    if (r.idle && typeof r.idle === "object") {
      for (const [k2, n] of Object.entries(r.idle)) if (typeof n === "number" && n >= 0 && Number.isFinite(n)) idle[k2] = Math.floor(n);
    }
    return { ...unknown(raw2, KNOWN), v: 1, modulesOff: strings(r.modulesOff), off: strings(r.off), game: strings(r.game), idle, messages: isNew ? FIRST_CHOICE() : readMessages(r.messages), ...typeof r.genesisSeen === "number" ? { genesisSeen: r.genesisSeen } : {}, tables: readTables(r.tables), help: readHelp(r.help), templates: { ...unknown(r.templates, ["fill"]), fill: r.templates?.fill !== false }, ...r.calm === true ? { calm: true } : {}, ...readLeft(r.left) };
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
    constructor(saved2) {
      this.saved = saved2;
    }
    /** Who is playing is known, so these are that player's settings. */
    get known() {
      return this.name !== null;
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
    left(page) {
      return this.data.left?.[page] ?? {};
    }
    /** Saves what is named here of how a page was left, and leaves the rest. undefined: as the first time. */
    leave(page, what) {
      this.change((d) => {
        const { [page]: was, ...others2 } = d.left ?? {};
        const one2 = Object.fromEntries(Object.entries({ ...was, ...what }).filter(([, v]) => v !== void 0));
        const left = Object.keys(one2).length ? { ...others2, [page]: one2 } : others2;
        if (Object.keys(left).length) d.left = left;
        else delete d.left;
      });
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
    isModuleOn(id2) {
      return !this.data.modulesOff.includes(id2);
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

  // src/tables/relied.ts
  var PLACES2 = [
    { id: "buildings", page: "/buildings", selector: ".buildings-page" },
    { id: "research", page: "/research", selector: ".research-page" },
    { id: "shipyard", page: "/shipyard", selector: ".shipyard-page" }
  ];
  var TABS = [
    { id: "economy", page: "/research", selector: 'button[data-hint="research-branch:economy"]', label: /economy/i },
    { id: "artifacts", page: "/research", selector: 'button[data-hint="research-branch:artifacts"]', label: /artifacts/i },
    { id: "recycling", page: "/research", selector: 'button[data-hint="research-branch:recycling"]', label: /recycling/i },
    { id: "projects", page: "/research", selector: 'button[data-hint="research-branch:projects"]', label: /projects/i }
  ];
  var ARC = { id: "science", page: "/research", selector: 'button[data-hint="research-branch:science"]', label: /science/i };
  var TYPES = {
    buildings: { selector: ".bld-tabs button.bld-tab", names: ["All", "Resource", "Energy", "Utility", "Military", "Defense"] },
    research: { selector: ["military", "economy", "science"].map((b) => `button[data-hint="research-branch:${b}"]`).join(), names: ["Military", "Economy", "Science"], address: ["branch", ["military", "economy", "science"]] },
    shipyard: { selector: ".shipyard-filter-chips button.shipyard-filter-chip", names: ["All", "Combat", "Civil", "Recon", "Special"], address: ["class", ["all", "combat", "utility", "recon", "special"]] }
  };
  function typeInAddress(page, search) {
    const { names, address } = TYPES[page];
    const i = address ? address[1].indexOf(new URLSearchParams(search).get(address[0]) ?? "") : -1;
    return names[i] ?? null;
  }
  function typeButtons(doc2, page) {
    const { selector, names } = TYPES[page];
    const all = [...doc2.querySelectorAll(selector)];
    const english = !doc2.documentElement.lang || doc2.documentElement.lang.startsWith("en");
    return all.length === names.length && all.every((b, i) => !english || b.textContent.trim().toLowerCase().includes(names[i].toLowerCase())) ? all.map((b, i) => [names[i], b]) : [];
  }
  function findRelied(doc2, r) {
    const all = doc2.querySelectorAll(r.selector);
    if (all.length !== 1) return { problem: all.length ? "more than one" : "missing" };
    const english = !doc2.documentElement.lang || doc2.documentElement.lang.startsWith("en");
    if (r.label && english && !r.label.test(all[0].textContent ?? "")) return { problem: "another label" };
    return { ok: all[0] };
  }

  // src/ui/press.ts
  function pressIt(el2) {
    if (el2.disabled) return;
    const win2 = el2.ownerDocument.defaultView;
    el2.dispatchEvent(new win2.MouseEvent("click", { bubbles: true, cancelable: true, composed: true, detail: 1 }));
  }

  // src/ui/visit.ts
  var Visit = class {
    path;
    shows;
    planet;
    /** The planet was on screen. When another one is, the visit is over. */
    arrived = false;
    /** The player hasn't chosen a filter yet. */
    open = true;
    closed = /* @__PURE__ */ new Set();
    constructor(path, shows, planet) {
      this.path = path;
      this.shows = shows;
      this.planet = planet;
    }
    /** True when the page now shows another planet than the badge was about. */
    left(planet) {
      if (this.planet === void 0 || planet === void 0) return false;
      if (planet === this.planet) this.arrived = true;
      return this.arrived && planet !== this.planet;
    }
    /** Of the sections left closed, those that stay closed. `about` are the ones with the badge's rows. */
    shut(saved2, about) {
      return saved2.filter((s) => !about.has(s) || this.closed.has(s));
    }
    /** A click on a section. True when it only closes one that this visit had opened, or opens that one again, so nothing changes in what is saved. */
    closes(section, saved2, shown) {
      if (!saved2.includes(section)) return false;
      if (shown.has(section)) return this.closed.delete(section);
      this.closed.add(section);
      return true;
    }
  };

  // src/ui/go.ts
  var latest = 0;
  var asked = null;
  function takeAsked(path) {
    const to = asked && Date.now() < asked.until && asked.to.path === path ? asked.to : null;
    if (to) asked = null;
    return { table: !!to?.table, visit: to?.shows ? new Visit(to.path, to.shows, to.planet) : null };
  }
  function push(win2, path, usr = null) {
    const s = win2.history.state;
    win2.history.pushState({ usr, key: `nlc${Date.now().toString(36)}`, idx: (s?.idx ?? 0) + 1 }, "", path);
    win2.dispatchEvent(new PopStateEvent("popstate", { state: win2.history.state }));
  }
  function stopGoing() {
    latest++;
  }
  async function until2(win2, run, fn, ms = 4e3) {
    const end = Date.now() + ms;
    while (Date.now() < end && run === latest) {
      const v = fn();
      if (v) return v;
      await new Promise((r) => win2.setTimeout(r, 60));
    }
    return null;
  }
  async function go(win2, to, state = to.state ?? null) {
    const run = ++latest;
    asked = null;
    if (to.planet !== void 0) {
      push(win2, `/planets/${to.planet}`);
      const moved2 = await until2(win2, run, () => win2.location.pathname === "/overview");
      if (run !== latest || !moved2) return;
      if (to.path === "/overview") return;
    }
    if (to.table || to.shows) asked = { to, until: Date.now() + 2e4 };
    if (to.state || win2.location.pathname + win2.location.search !== to.path) push(win2, to.path, state);
    for (const selector of to.press ?? []) {
      const b = await until2(win2, run, () => win2.document.querySelector(selector));
      if (!b || run !== latest) return;
      pressIt(b);
    }
    if (!to.find) return;
    const { each, name, text, press: press2, ms } = to.find;
    const row4 = () => until2(win2, run, () => [...win2.document.querySelectorAll(each)].find((x) => !name || x.querySelector(name)?.textContent?.trim() === text?.trim()), ms);
    let at3 = await row4();
    if (!at3 || run !== latest) return;
    const back = () => win2.document.querySelector(".chat-view .chat-back-btn");
    if (press2 && at3.classList.contains("active") && back()) {
      pressIt(back());
      await until2(win2, run, () => !back());
      at3 = await row4();
      if (!at3 || run !== latest) return;
    }
    if (press2) pressIt(at3);
    else at3.scrollIntoView({ block: "nearest" });
    if (press2 || !ms) return;
    let moved = false;
    const stop = () => {
      moved = true;
    };
    const moves = ["wheel", "pointerdown", "touchstart", "keydown"];
    for (const m of moves) win2.addEventListener(m, stop, { capture: true, passive: true });
    await until2(win2, run, () => {
      if (!moved) win2.document.querySelector(each)?.scrollIntoView({ block: "nearest" });
      return moved;
    }, ms);
    for (const m of moves) win2.removeEventListener(m, stop, { capture: true });
  }

  // src/ui/planet.ts
  var looking = null;
  var SLOW_MS = 800;
  var SYSTEM_MS = 2e4;
  async function openPlanet(win2, game, p, tell) {
    if (p.own) {
      looking = null;
      return go(win2, { path: `/${p.page ?? "overview"}`, planet: p.id, ...p.page === "research" ? { table: true } : {} });
    }
    const where = () => win2.location.href + JSON.stringify(win2.history.state);
    const from = where();
    if (looking?.id === p.id) return;
    const mine = looking = { id: p.id };
    const still = () => looking === mine && where() === from;
    const slow = win2.setTimeout(() => {
      if (still()) tell("Looking for the planet in the galaxy…", false);
    }, SLOW_MS);
    const system = await game.systemOf(p.id, p.find ?? [], still);
    win2.clearTimeout(slow);
    const open2 = still();
    if (looking === mine) looking = null;
    if (!open2) return;
    if (system) return go(win2, { path: `/galaxy?system=${system}&planet=${p.id}`, find: { each: ".planet-card.focused", ms: SYSTEM_MS } });
    tell(system === null ? "The game’s galaxy search doesn’t find this planet." : "The game’s galaxy search didn’t answer. Try again in a moment.", true);
  }

  // src/help/held.ts
  function heldOf(s) {
    const out2 = {};
    const jobs = s.data("jobs");
    if (jobs) out2.jobs = jobs;
    const activity = s.data("activity");
    if (activity) out2.activity = activity;
    const running2 = s.data("research")?.running;
    if (running2) out2.running = running2;
    const help = s.data("allyHelp");
    if (help) out2.help = help;
    const missions2 = s.data("missions");
    if (missions2) out2.missions = missions2;
    return out2;
  }
  function helpNeeds(d, o) {
    if (!d.jobs) return ["jobs"];
    if (!d.jobs.alliance) return ["jobs"];
    return ["jobs", "activity", ...d.jobs.jobs.some((j) => j.research !== null) || d.activity?.some((p) => p.researchEnds != null) ? ["research"] : [], ...o.allies && !o.page ? ["allyHelp"] : [], ...o.page ? ["missions"] : []];
  }

  // src/help/model.ts
  var HELP_GO = { path: "/alliance", state: { allianceTab: "help", nlcHelp: true } };
  var HELP_SECTIONS = [["ask", "Not asked yet"], ["can", "Allies asking for help"], ["no", "Can’t help now"], ["mine", "Your requests"], ["done", "You helped"], ["full", "No more help needed"]];
  var askFor = (j) => j.kind === "building" ? { kind: "building", planetId: j.planet, buildingDefId: j.def } : { kind: "research", researchDefId: j.def };
  var ownPlanet = (id2, kind) => ({ id: id2, own: true, page: kind === "building" ? "buildings" : "research" });
  var MINUTE = 6e4;
  var MOST = 0.2;
  function upTo(starts, ends, now) {
    if (starts == null || ends == null || ends <= starts) return null;
    return Math.max(0, Math.floor(Math.min((ends - starts) * MOST, ends - now) / MINUTE)) * MINUTE;
  }
  var tooLittle = (saves, minutes) => saves !== null && saves < minutes * MINUTE;
  var whyLittle = (minutes) => `Help would save less than ${minutes} ${minutes === 1 ? "minute" : "minutes"}. You can change this in settings.`;
  var LATE = "The job finishes before your shuttle gets there.";
  var saved = (ms) => ms < MINUTE ? "1m" : span(ms / 1e3);
  var sameLevel = (summary, job) => !summary || summary === job;
  var oldRun = (r, p) => !r.paused && r.ends !== null && !!p.researchEnds && p.researchEnds < Number.MAX_SAFE_INTEGER && p.researchEnds > r.ends + MINUTE;
  function ownJobs(d, now) {
    if (!d.jobs?.alliance || !d.activity) return [];
    const planets = new Map(d.activity.map((p) => [p.id, p]));
    return d.jobs.jobs.flatMap((j) => {
      const base = { key: j.key, level: j.level, asked: j.asked, brigades: j.there + j.coming, saved: j.saved };
      if (j.building !== null) {
        const p2 = planets.get(j.planet ?? 0);
        const q = p2?.build.items.find((i) => `b:${i.id}` === j.key);
        if (!p2 || !q || q.ends !== null && q.ends <= now) return [];
        return [{ ...base, kind: "building", def: j.building, planet: p2.id, place: p2.name, item: q.key, name: q.name ?? "", starts: q.starts ?? null, ends: q.ends }];
      }
      const r = d.running?.find((x) => x.id === j.research);
      const p = r && planets.get(r.planet);
      if (!r || !p || p.research?.key !== r.key || !sameLevel(p.research.level, j.level) || oldRun(r, p)) return [];
      const ends = r.paused ? null : p.researchEnds != null && p.researchEnds < Number.MAX_SAFE_INTEGER ? p.researchEnds : r.ends;
      if (ends !== null && ends <= now) return [];
      return [{ ...base, kind: "research", def: r.id, planet: p.id, place: p.name, item: r.key, name: r.name, starts: r.starts, ends }];
    });
  }
  function unknownJobs(d) {
    if (!d.jobs?.alliance || !d.activity) return { jobs: [], research: [] };
    const known2 = new Set(d.jobs.jobs.map((j) => j.key));
    const jobs = d.activity.flatMap((p) => p.build.items.filter((i) => i.on && i.id && i.op === "upgrade" && !known2.has(`b:${i.id}`)).map((i) => `b:${i.id}`));
    const research2 = [];
    for (const p of d.activity) {
      if (!p.research) continue;
      const id2 = `r:${p.id}:${p.research.key}:${p.research.level}`;
      const r = d.running?.find((x) => x.planet === p.id && x.key === p.research.key);
      if (!r || oldRun(r, p)) research2.push(id2);
      if (r && !d.jobs.jobs.some((j) => j.research === r.id && sameLevel(p.research.level, j.level))) jobs.push(id2);
    }
    return { jobs, research: research2 };
  }
  var canAsk = (j, now) => !j.asked && !j.brigades && upTo(j.starts, j.ends, now) !== null;
  var worthAsking = (j, now, minutes) => {
    const n = upTo(j.starts, j.ends, now);
    return canAsk(j, now) && !!n && !tooLittle(n, minutes);
  };
  function freeSlots(h2, m, now) {
    if (!h2.slotFree) return 0;
    if (!m?.maxSlots) return null;
    return Math.max(1, m.maxSlots - usedSlots(m, now));
  }
  var shuttles = (h2) => h2.shuttles.reduce((n, s) => n + s.count, 0);
  var tooLate = (r, o, now) => !o.first || r.ends !== null && r.ends - now <= o.seconds * 1e3;
  function allyRow(r, h2, now, nameOf2) {
    if (!r.paused && r.ends !== null && r.ends <= now) return null;
    const o = r.offer;
    const row4 = {
      id: `q${r.id}`,
      request: r.id,
      section: "can",
      kind: r.kind,
      name: nameOf2(r.kind, r.key, ""),
      level: r.level,
      who: r.who,
      place: r.place,
      brigades: r.brigades,
      ends: r.paused ? null : r.ends,
      saves: r.cut > 0 ? r.cut : null,
      about: "",
      ...r.planet ? { planet: { id: r.planet, own: false, find: [r.who, r.place] } } : {}
    };
    if (r.sent) {
      const flying = r.sent.flying && (r.sent.arrives === null || r.sent.arrives > now);
      return { ...row4, section: "done", good: true, ...flying ? { note: "Arrives in", ...r.sent.arrives !== null ? { arrives: r.sent.arrives } : {} } : { note: "Brigade there" } };
    }
    if (r.full) return { ...row4, section: "full" };
    if (r.paused) return { ...row4, section: "no", note: "Paused" };
    if (!h2.tech) return row4;
    if (!h2.slotFree) return { ...row4, note: "No free slot" };
    if (!o) return { ...row4, note: "No free shuttle" };
    if (!o.inRange) return { ...row4, section: "no", note: "Out of range" };
    Object.assign(row4, { flight: o.seconds, fuel: o.fuel, from: o.from });
    if (!o.fuelOk) return { ...row4, section: "no", note: `Needs ${o.fuel} hydrogen` };
    return { ...row4, button: { does: "send", ...tooLate(r, o, now) ? { off: LATE } : {} } };
  }
  function helpRows(d, now, minutes, nameOf2 = (_k, key2, given) => given || key2) {
    const own = d.help?.requests.filter((r) => r.own) ?? [];
    const listed = (j) => own.some((r) => r.kind === j.kind && r.key === j.item && r.level === j.level && (j.kind === "research" || r.planet === null || r.planet === j.planet));
    const out2 = [];
    for (const j of ownJobs(d, now)) {
      if (listed(j)) continue;
      const row4 = { id: j.key, section: "mine", kind: j.kind, name: nameOf2(j.kind, j.item, j.name), level: j.level, who: "", place: j.place, brigades: j.brigades, ends: j.ends, saves: j.saved > 0 ? j.saved : null, about: "so far", planet: ownPlanet(j.planet, j.kind) };
      if (!j.asked && !j.brigades) {
        const n = upTo(j.starts, j.ends, now);
        Object.assign(row4, {
          section: "ask",
          saves: n,
          about: "up to",
          ask: askFor(j),
          button: { does: "ask", ...tooLittle(n, minutes) ? { off: whyLittle(minutes) } : {} }
        });
      }
      out2.push(row4);
    }
    for (const r of own) {
      if (!r.paused && r.ends !== null && r.ends <= now) continue;
      out2.push({ id: `q${r.id}`, section: "mine", kind: r.kind, name: nameOf2(r.kind, r.key, ""), level: r.level, who: "", place: r.place, brigades: r.brigades, ends: r.paused ? null : r.ends, saves: r.saved > 0 ? r.saved : null, about: "so far", ...r.paused ? { note: "Paused" } : {}, ...r.planet ? { planet: ownPlanet(r.planet, r.kind) } : {} });
    }
    for (const r of d.help?.requests ?? []) {
      const row4 = r.own ? null : allyRow(r, d.help, now, nameOf2);
      if (row4) out2.push(row4);
    }
    return out2;
  }
  function canHelp(d, now) {
    if (!d.help?.tech) return 0;
    return d.help.requests.filter((r) => {
      if (r.own || r.sent || r.full || r.paused || r.ends !== null && r.ends <= now) return false;
      const o = r.offer;
      return !o || o.inRange && o.fuelOk && !tooLate(r, o, now);
    }).length;
  }
  var BY_SAVES = { key: "saves", dir: -1 };
  function nextSort(s, key2) {
    if (key2 === "saves") return s.key === "saves" ? { key: key2, dir: s.dir === 1 ? -1 : 1 } : BY_SAVES;
    return s.key !== key2 ? { key: key2, dir: 1 } : s.dir === 1 ? { key: key2, dir: -1 } : BY_SAVES;
  }
  function sortRows(rows2, s) {
    const v = (r) => s.key === "who" ? r.who || r.place : r[s.key];
    return [...rows2].sort((a, b) => {
      const x = v(a) ?? null;
      const y = v(b) ?? null;
      if (x === null || y === null) return Number(x === null) - Number(y === null);
      return (typeof x === "string" ? x.localeCompare(String(y)) : x - Number(y)) * s.dir;
    });
  }

  // src/help/offer.ts
  var STARTED = /^buildings\/planets\/(\d+)\/buildings\/\d+\/upgrade$/;
  var RESEARCH = /^research\/(\d+)\/start$/;
  var WAIT_MS = 9e4;
  var NEAR_MS = 15e3;
  var CLICK_MS = 5e3;
  var TOO_SOON_MS = 500;
  var GAP = 10;
  var Offer = class {
    d;
    /** `id` is the planet of a building, or the research. */
    started = [];
    /** The last jobs offered, so none is offered twice. */
    offered = [];
    /** Jobs to offer once the box on screen is gone. */
    next = [];
    click = null;
    /** By address, where the click was that sent it. */
    went = /* @__PURE__ */ new Map();
    shownAt = 0;
    spot = null;
    box = null;
    job = "";
    sending = false;
    say = null;
    constructor(d) {
      this.d = d;
    }
    /** True while a job just started and the lists don't show it yet. */
    get waiting() {
      return this.started.length > 0;
    }
    /** The player clicked somewhere. A button pressed with the keyboard counts as clicked in its middle. */
    clicked(e) {
      const b = e.target?.closest?.("button,a,[role=button]")?.getBoundingClientRect();
      const mouse = e.detail > 0;
      if (!mouse && !b) return;
      this.click = { at: Date.now(), spot: { x: mouse ? e.clientX : b.left + b.width / 2, top: Math.min(b?.top ?? Infinity, mouse ? e.clientY : Infinity), bottom: Math.max(b?.bottom ?? 0, mouse ? e.clientY : 0), page: this.page() } };
    }
    page() {
      return this.d.doc.location.pathname;
    }
    /** An action goes out. Its answer can take a while, and the player may have clicked elsewhere by then. */
    goes(path) {
      if (STARTED.test(path) || RESEARCH.test(path)) this.went.set(path, this.click && Date.now() - this.click.at < CLICK_MS ? this.click.spot : null);
    }
    wrote(path, at3) {
      const spot2 = this.went.get(path) ?? null;
      this.went.delete(path);
      if (!this.d.settings().offer) return;
      const research2 = Number(path.match(RESEARCH)?.[1]);
      if (research2) this.wait("research", research2, at3, spot2);
      const planet = Number(path.match(STARTED)?.[1]);
      if (planet) this.wait("building", planet, at3, spot2);
    }
    wait(kind, id2, at3, spot2) {
      this.started = [...this.started, { kind, id: id2, at: at3, spot: spot2 }];
    }
    changed() {
      const now = this.d.now();
      this.started = this.started.filter((s) => !this.seen(s, now));
      this.refresh();
      if (!this.box) this.showNext();
    }
    /** True when nothing more has to be waited for: the lists show the job, or never will. */
    seen(s, now) {
      if (Date.now() - s.at > WAIT_MS) return true;
      if (this.d.activityAt() < s.at) return false;
      const held2 = this.d.held();
      let key2 = "";
      if (s.kind === "building") {
        const on = held2.activity?.find((p) => p.id === s.id)?.build.items.find((i) => i.on && (i.ends === null || i.ends > now));
        if (on?.starts == null) return false;
        if (Math.abs(on.starts - (now - (Date.now() - s.at))) > NEAR_MS) return true;
        key2 = `b:${on.id}`;
      }
      const j = ownJobs(held2, now).find((x) => key2 ? x.key === key2 : x.kind === s.kind && x.def === s.id);
      if (!j || j.starts === null || j.ends === null) return false;
      const job = `${j.key} ${j.level}`;
      if (!this.d.settings().offer || this.offered.includes(job) || !canAsk(j, now)) return true;
      this.next.push({ key: j.key, spot: s.spot });
      this.offered = [...this.offered, job].slice(-20);
      return true;
    }
    showNext() {
      const now = this.d.now();
      for (let k2 = this.next.shift(); k2; k2 = this.next.shift()) {
        const j = ownJobs(this.d.held(), now).find((x) => x.key === k2.key && canAsk(x, now));
        if (j) return this.show(j, k2.spot);
      }
    }
    /** The box was answered. */
    done() {
      this.close();
      this.showNext();
    }
    refresh() {
      if (!this.box || this.sending) return;
      const j = this.open();
      if (!j) this.close();
      else if (this.say && this.say.textContent !== this.text(j)) {
        this.say.textContent = this.text(j);
        this.place();
      }
    }
    /** The job on offer, while it can still be asked for. */
    open() {
      const now = this.d.now();
      return ownJobs(this.d.held(), now).find((x) => x.key === this.job && canAsk(x, now));
    }
    text(j) {
      const most = upTo(j.starts, j.ends, this.d.now());
      return `Allies can make it ${most ? `up to ${saved(most)}` : "less than a minute"} shorter.`;
    }
    stop() {
      this.started = [];
      this.next = [];
      this.went.clear();
      this.click = null;
      this.close();
    }
    close() {
      this.d.doc.defaultView.removeEventListener("resize", this.place);
      this.box?.remove();
      this.box = null;
      this.job = "";
      this.say = null;
    }
    /** Below what was clicked, or above it when there is no room. Without a click, the style sheet puts it in the corner. */
    place = () => {
      const { box, spot: spot2 } = this;
      if (!box || !spot2) return;
      const { clientWidth: wide, clientHeight: high } = this.d.doc.documentElement;
      const { offsetWidth: w, offsetHeight: tall } = box;
      const below = spot2.bottom + GAP;
      const top = below + tall + GAP <= high ? below : spot2.top - GAP - tall;
      const within3 = (n, size, room) => `${Math.round(Math.max(GAP, Math.min(n, room - size - GAP)))}px`;
      Object.assign(box.style, { right: "auto", bottom: "auto", left: within3(spot2.x - w / 2, w, wide), top: within3(top, tall, high) });
    };
    show(j, spot2) {
      this.close();
      const { doc: doc2 } = this.d;
      const say = h(doc2, "p", "", { role: "status" }, this.text(j));
      const yes = h(doc2, "button", "go", { click: (e) => {
        if (meant(e)) void this.ask(j, say, yes);
      } }, "Ask for help");
      const meant = (e) => e.detail < 2 && Date.now() - this.shownAt > TOO_SOON_MS;
      const title = `${this.d.name(j.kind, j.item, j.name)} ${j.level} has started`;
      this.box = h(doc2, "section", "nlc-ask nlc-offer", { "aria-label": title }, h(doc2, "h2", "", {}, title), say, h(doc2, "nav", "", {}, yes, h(doc2, "button", "go q2", { click: (e) => {
        if (meant(e)) this.done();
      } }, "Not now")));
      this.job = j.key;
      this.say = say;
      this.spot = spot2?.page === this.page() ? spot2 : null;
      this.shownAt = Date.now();
      doc2.body.append(this.box);
      this.place();
      doc2.defaultView.addEventListener("resize", this.place);
    }
    async ask(j, say, yes) {
      if (this.sending) return;
      if (!this.open()) return this.done();
      this.sending = true;
      const r = await this.d.ask(askFor(j));
      this.sending = false;
      if (this.job !== j.key) return;
      if (r.ok) return this.done();
      this.say = null;
      say.textContent = r.message;
      yes.remove();
      this.place();
    }
  };

  // src/help/relied.ts
  var HELP_PLACES = {
    page: { id: "alliance", page: "/alliance", selector: ".alliance-page" },
    /** The game's list of planets to send from. It only changes what the page shows. */
    source: { id: "source", page: "/alliance", selector: ".ally-help-source select" },
    /** Our entry goes above this one. */
    menu: { id: "menu", page: "/alliance", selector: 'aside.sidebar a.sidebar-link[data-hint="nav:alliance"]' }
  };

  // src/help/view.ts
  var SHOWS = ["All", "Buildings", "Research"];
  var HELP_SHUT = ["done", "full"];
  var newHelpUi = (l = {}) => ({ show: SHOWS.find((x) => x === l.show) ?? "All", find: "", sort: sortOf(l.sort, COLS.map(([k2]) => k2).filter((k2) => k2 !== "")) ?? BY_SAVES, shut: new Set(HELP_SHUT) });
  var COLS = [
    ["name", "Job", "l"],
    ["who", "Who", "l"],
    ["brigades", "Brigades", "", "Here or on the way"],
    ["ends", "Time left", ""],
    ["saves", "Saves", "", "Allies’ jobs: what your brigade takes off. Yours: the most help can take off, then what it has taken off so far."],
    ["flight", "Flight", ""],
    ["", "", ""]
  ];
  var HelpView = class extends Sheet {
    act;
    constructor(doc2, act, now) {
      super(doc2, now, [["head", "header", "t-panel t-head"], ["tools", "div", "t-panel t-tools"], ["table", "div", "t-panel t-scroll"]]);
      this.root.classList.add("nlc-help");
      this.act = act;
    }
    draw(s) {
      const { ui } = s;
      this.part("head", [s.head], () => this.head(s));
      if (!this.inUse) this.part("tools", [ui.show, s.sources, s.source, s.busy], () => this.tools(s));
      this.part("table", [s.rows, s.busy, s.resting, s.sources, ui.show, ui.find, ui.sort, [...ui.shut]], () => this.table(s));
      this.placed(JSON.stringify([...this.at("table").querySelectorAll("tr")].map((r) => r.dataset.row ?? r.className)));
      this.tick();
    }
    head(s) {
      const { doc: doc2 } = this;
      const art = h(doc2, "div", "t-art", {});
      art.style.backgroundImage = "url(/api/images/page-heroes/alliance.webp)";
      const f = s.head;
      const b = (n, warn = false) => h(doc2, "b", warn ? "w" : "", {}, n);
      const facts = !f ? [] : !f.tech ? [h(doc2, "span", "", {}, "To send help, research ", h(doc2, "button", "link", { "data-k": "tech", click: () => this.act.research() }, "Experience Exchange"))] : [
        h(doc2, "span", "", {}, b(String(f.shuttles), !f.shuttles), ` free ${f.shuttles === 1 ? "shuttle" : "shuttles"}`),
        f.slots !== null && h(doc2, "span", "", {}, b(String(f.slots), !f.slots), ` free fleet ${f.slots === 1 ? "slot" : "slots"}`),
        f.slotAt !== null && h(doc2, "span", "", {}, "Next free fleet slot in ", h(doc2, "b", "", { "data-ends": f.slotAt }))
      ];
      const helped = f && (f.helped > 0 || f.next) && h(doc2, "span", "", {}, "Helped ", b(full(f.helped)), f.helped === 1 ? " time" : " times", ...f.next ? [", ", b(full(f.next.left)), ` more to ${f.next.rank}`] : []);
      return [art, h(doc2, "h1", "", {}, "Ally Help"), h(doc2, "div", "t-facts", {}, ...facts, helped)];
    }
    tools(s) {
      const { doc: doc2, act } = this;
      const { ui } = s;
      const find = h(doc2, "input", "", { type: "search", placeholder: "Find", "aria-label": "Find a job, player or planet", "data-k": "find", input: () => {
        ui.find = find.value;
        act.redraw();
      } });
      find.value = ui.find;
      const from = s.sources.length > 1 ? h(
        doc2,
        "select",
        "",
        { "data-k": "from", disabled: s.busy, change: () => {
          const v = Number(from.value) || null;
          from.blur();
          act.from(v);
        } },
        h(doc2, "option", "", { value: 0, selected: s.source === null }, "Nearest planet"),
        ...s.sources.map((x) => h(doc2, "option", "", { value: x.planet, selected: x.planet === s.source }, `${x.name}: ${x.count} ${x.count === 1 ? "shuttle" : "shuttles"}`))
      ) : null;
      return [
        h(doc2, "div", "t-seg", { role: "group", "aria-label": "Filter" }, ...SHOWS.map((x) => h(doc2, "button", "", { "aria-pressed": String(x === ui.show), "data-k": `show:${x}`, click: () => {
          ui.show = x;
          act.left();
        } }, x))),
        h(doc2, "span", "t-gap", {}),
        from && h(doc2, "label", "frag", {}, "Send from ", from),
        find
      ];
    }
    table(s) {
      const { doc: doc2 } = this;
      const { ui } = s;
      if (!s.rows) return [h(doc2, "p", "none", {}, "Loading")];
      const find = ui.find.trim().toLowerCase();
      const rows2 = sortRows(s.rows.filter((r) => (ui.show === "All" || ui.show === "Buildings" === (r.kind === "building")) && `${r.name}
${r.who}
${r.place}`.toLowerCase().includes(find)), ui.sort);
      const head = COLS.map(([key2, name, cls, tip]) => h(
        doc2,
        "th",
        cls,
        { scope: "col", "aria-sort": ui.sort.key === key2 ? ui.sort.dir > 0 ? "ascending" : "descending" : void 0 },
        key2 ? h(doc2, "button", "", { "data-k": `sort:${key2}`, "aria-label": `Sort by ${name}`, "data-tip": tip, click: () => {
          ui.sort = nextSort(ui.sort, key2);
          this.act.left();
        } }, name, ui.sort.key === key2 && (ui.sort.dir > 0 ? " ↑" : " ↓")) : h(doc2, "span", "", { hidden: true }, "Action")
      ));
      const body = h(doc2, "tbody", "", {});
      for (const [id2, name] of HELP_SECTIONS) {
        const list5 = rows2.filter((r) => r.section === id2);
        if (!list5.length) continue;
        const shut = ui.shut.has(id2) && !find;
        const all = id2 === "ask" && !shut ? list5.filter((r) => r.button && !r.button.off && r.saves).map((r) => r.id) : [];
        body.append(h(doc2, "tr", "group", {}, h(doc2, "td", "", { colspan: COLS.length }, h(
          doc2,
          "div",
          "",
          {},
          h(doc2, "button", "", { "data-k": `group:${id2}`, "aria-expanded": String(!shut), click: () => {
            if (!find) this.act.section(id2);
          } }, `${name} `, h(doc2, "span", "", {}, String(list5.length))),
          all.length > 1 && this.button("all", "ask-all", "Ask for all", () => this.act.askAll(all), s.busy)
        ))));
        if (!shut) for (const r of list5) body.append(this.row(r, s));
      }
      if (!rows2.length) body.append(h(doc2, "tr", "", {}, h(doc2, "td", "none", { colspan: COLS.length }, s.rows.length ? "Nothing found." : "Nobody is asking for help, and none of your buildings or research is running.")));
      return [h(doc2, "table", "", {}, h(doc2, "thead", "", {}, h(doc2, "tr", "", {}, ...head)), body)];
    }
    row(r, s) {
      const { doc: doc2 } = this;
      const now = this.now();
      const left = () => r.ends === null ? "" : h(doc2, "span", "", { "data-ends": r.ends });
      const from = r.from === void 0 ? "" : s.sources.find((x) => x.planet === r.from)?.name ?? "";
      const { planet } = r;
      const place = (k2) => planet && r.place ? this.planet(`${k2}:${r.id}`, r.place, () => this.act.planet(planet)) : r.place;
      return h(
        doc2,
        "tr",
        "row",
        { "data-row": r.id },
        h(doc2, "td", "l job", {}, h(doc2, "strong", "", {}, r.name), " ", h(doc2, "span", "lv", {}, h(doc2, "b", "", {}, String(r.level))), h(doc2, "small", "", {}, r.who || place("under"), r.ends !== null && " · ", left(), r.ends !== null && " left")),
        h(doc2, "td", "l", {}, r.who, r.who ? h(doc2, "span", "sub", {}, place("at")) : place("at")),
        h(doc2, "td", "", {}, r.brigades ? String(r.brigades) : h(doc2, "span", "dim", {}, "0")),
        h(doc2, "td", "", {}, r.ends !== null && h(doc2, "span", "", { "data-tip": `Ends ${when(r.ends, now)} server time` }, left())),
        h(doc2, "td", "", {}, r.saves !== null && (r.about === "up to" ? `up to ${saved(r.saves)}` : saved(r.saves)), r.saves !== null && r.about === "so far" && h(doc2, "span", "sub", {}, "so far")),
        h(doc2, "td", "", {}, r.flight !== void 0 && h(doc2, "span", "", { "data-tip": `${full(r.fuel ?? 0)} hydrogen${from ? ` from ${from}` : ""}` }, span(r.flight))),
        h(doc2, "td", "", {}, r.button ? this.button("", `go:${r.id}`, r.button.does === "ask" ? "Ask for help" : "Send help", () => r.button.does === "ask" ? this.act.ask(r) : this.act.send(r), r.button.off ?? (s.busy || r.button.does === "send" && s.resting)) : r.note && h(doc2, "span", r.good ? "good" : "why", {}, r.note, r.arrives !== void 0 && " ", r.arrives !== void 0 && h(doc2, "span", "", { "data-ends": r.arrives })))
      );
    }
  };

  // src/help/help.ts
  var GIVE_UP_MS = 12e3;
  var GAME_FIRST_MS = 3e3;
  var STYLE4 = "nlc-help-style";
  var ROOT = "data-nlc-help";
  var INSTEAD = "Use the game’s own button: Alliance, then Help requests.";
  var CHANGED = "This has changed in the meantime, so nothing was sent.";
  var AllyHelp = class {
    d;
    doc;
    sender;
    offer;
    on = false;
    view = null;
    place = null;
    ui = newHelpUi();
    /** A badge opened this page, and the section it is about is open. */
    visit = null;
    clock = null;
    since = 0;
    sending = false;
    /** Our last shuttle, for the message about it. */
    shot = null;
    /** The planet just chosen, until the list worked out from there comes. */
    choosing = null;
    /** Drawing failed. The game's own page shows until the player opens another. */
    failed = false;
    /** The player went to another tab of the game's page. Its tabs pass our mark along, so from then on the mark says nothing. */
    left = false;
    noData = false;
    player = null;
    /** Jobs the lists don't agree on: when first seen, and whether they were asked about. */
    seen = /* @__PURE__ */ new Map();
    constructor(d) {
      this.d = d;
      this.doc = d.win.document;
      d.notes.onRested(() => this.draw());
      this.sender = new Sender(d.win, d.game, (path) => this.on && !d.blocked() && d.maySend(path), INSTEAD);
      this.offer = new Offer({ doc: this.doc, held: () => heldOf(d.hub.store), activityAt: () => d.hub.store.get("activity")?.sentAt ?? 0, now: () => d.hub.serverNow(), settings: () => d.settings.data.help, name: this.nameOf, ask: (body) => this.sender.send("ally-help/requests", body).then((r) => {
        this.reread("jobs", r);
        return r;
      }) });
    }
    start() {
      if (this.on) return;
      this.on = true;
      addStyle(this.doc, STYLE4, HELP_CSS);
      this.d.win.addEventListener("popstate", this.onPop);
      this.doc.addEventListener("click", this.onClick, true);
    }
    stop() {
      if (!this.on) return;
      this.on = false;
      this.d.win.removeEventListener("popstate", this.onPop);
      this.doc.removeEventListener("click", this.onClick, true);
      this.offer.stop();
      this.unmount();
      this.endVisit();
      this.doc.documentElement.removeAttribute(ROOT);
      this.doc.getElementById(STYLE4)?.remove();
      this.seen.clear();
    }
    apply(on) {
      if (on) {
        this.start();
        this.changed();
      } else this.stop();
    }
    /** Data the module needs now. */
    needs(allies) {
      return this.on ? helpNeeds(heldOf(this.d.hub.store), { allies, page: !!this.view }) : [];
    }
    /** The menu shows our entry only to someone in an alliance. */
    get inAlliance() {
      return this.on && !!heldOf(this.d.hub.store).jobs?.alliance;
    }
    /** True when Ally Help was opened from our entry in the menu. The game's own tab stays as it is. */
    get isOpen() {
      const { win: win2 } = this.d;
      const usr = win2.history.state?.usr;
      const here = win2.location.pathname.replace(/\/$/, "") === HELP_GO.path;
      if (!here) this.left = false;
      else if (usr?.nlcHelp && usr.allianceTab !== "help") this.left = true;
      return here && !this.left && !!usr?.nlcHelp && usr.allianceTab === "help";
    }
    /** Our entry or a badge on it was pressed. */
    pressed() {
      this.left = false;
    }
    /** What 1.0 or the game presses by itself isn't trusted by the browser, so it doesn't count. */
    onClick = (e) => {
      if (e.isTrusted) this.offer.clicked(e);
    };
    /** An action goes out now. */
    went(path) {
      if (this.on) this.offer.goes(path);
    }
    /** An action went through, and the data doesn't show it yet. */
    wrote(path, at3) {
      if (this.on) this.offer.wrote(path, at3);
    }
    /** New data, or another player. */
    changed() {
      if (!this.on) return;
      const { player } = this.d.hub;
      if (player !== this.player) {
        this.player = player;
        this.seen.clear();
        this.offer.stop();
        this.choosing = null;
        this.visit = null;
        this.ui = newHelpUi(this.d.settings.left("help"));
      }
      if (this.noData && this.failed && this.rows()) this.failed = false;
      this.fillGaps();
      if (this.inAlliance) void this.d.game.ready();
      this.offer.changed();
      this.check();
      this.draw();
    }
    /** A job one list has and another hasn't: that list is read again, once for each job, unless the game does it first. */
    fillGaps() {
      const { hub } = this.d;
      const gaps = unknownJobs(heldOf(hub.store));
      const now = Date.now();
      const all = /* @__PURE__ */ new Set();
      for (const name of ["jobs", "research"]) {
        let ask2 = false;
        for (const k2 of gaps[name]) {
          const id2 = `${name} ${k2}`;
          all.add(id2);
          const s = this.seen.get(id2);
          if (!s) this.seen.set(id2, { at: now, asked: false });
          else if (!s.asked && now - s.at >= GAME_FIRST_MS) {
            s.asked = true;
            ask2 = true;
          }
        }
        if (ask2) hub.refresh(name, this.offer.waiting ? "action" : "time");
      }
      for (const id2 of [...this.seen.keys()]) if (!all.has(id2)) this.seen.delete(id2);
    }
    onPop = () => {
      this.d.win.setTimeout(() => this.check(), 0);
    };
    check() {
      if (!this.on) return;
      const open2 = this.isOpen && this.d.hub.player !== null;
      if (this.doc.documentElement.hasAttribute(ROOT) !== open2) this.doc.documentElement.toggleAttribute(ROOT, open2);
      const found = open2 ? findRelied(this.doc, HELP_PLACES.page) : null;
      const at3 = found && "ok" in found ? found.ok : null;
      if (!open2) {
        this.failed = false;
        this.endVisit();
      }
      const out2 = heldOf(this.d.hub.store).jobs?.alliance === false;
      if (!at3 || this.failed || out2) return void this.unmount();
      const { visit } = takeAsked(HELP_GO.path);
      if (visit) {
        this.visit = visit;
        this.ui = { ...newHelpUi(), sort: this.ui.sort };
      }
      if (at3 === this.place && this.view?.root.parentElement === at3) {
        if (visit) this.draw();
        if (at3.firstElementChild !== this.view.root) at3.prepend(this.view.root);
        return;
      }
      this.unmount();
      this.place = at3;
      this.view = new HelpView(this.doc, this.acts, () => this.d.hub.serverNow());
      this.draw();
      if (this.view) at3.prepend(this.view.root);
      void this.d.game.ready().then(() => this.draw());
      this.tick();
      this.d.moved();
    }
    /** What the player left there counts again. */
    endVisit() {
      if (this.visit) this.ui = newHelpUi(this.d.settings.left("help"));
      this.visit = null;
    }
    unmount() {
      if (this.clock !== null) this.d.win.clearTimeout(this.clock);
      this.clock = null;
      const was = this.view;
      this.place?.removeAttribute("data-nlc-t");
      this.view?.remove();
      this.view = null;
      this.place = null;
      this.since = 0;
      this.choosing = null;
      if (was && this.on) this.d.moved();
    }
    tick() {
      if (this.clock !== null) this.d.win.clearTimeout(this.clock);
      this.clock = null;
      if (!this.view) return;
      this.clock = this.d.win.setTimeout(() => {
        this.clock = null;
        if (this.doc.visibilityState === "visible") {
          this.check();
          this.draw();
        }
        this.tick();
      }, 1e3);
    }
    nameOf = (kind, key2, given) => this.d.game.text(`entities:${kind === "research" ? "research" : "buildings"}.${key2}`, given || words(key2));
    rows() {
      const d = heldOf(this.d.hub.store);
      return d.help && !d.help.nameless ? helpRows(d, this.d.hub.serverNow(), this.d.settings.data.help.minutes, this.nameOf) : null;
    }
    /** What Ask for all sends: of the rows that were on screen, those that can still be asked for. */
    askable(ids2) {
      const d = heldOf(this.d.hub.store);
      const now = this.d.hub.serverNow();
      const { minutes } = this.d.settings.data.help;
      const ok = new Set(ownJobs(d, now).filter((j) => worthAsking(j, now, minutes)).map((j) => j.key));
      return (this.rows() ?? []).filter((r) => ids2.includes(r.id) && r.section === "ask" && r.ask && ok.has(r.id)).sort((a, b) => (b.saves ?? 0) - (a.saves ?? 0)).map((r) => r.ask);
    }
    draw() {
      const { view } = this;
      if (!view || !this.place || this.d.blocked()) return;
      try {
        const d = heldOf(this.d.hub.store);
        const c = this.choosing;
        if (c && (d.help?.source === c.planet || Date.now() > c.until)) this.choosing = null;
        const rows2 = this.rows();
        if (rows2) this.since = 0;
        else if (!this.since) this.since = Date.now();
        else if (Date.now() - this.since > GIVE_UP_MS) {
          this.noData = true;
          this.failed = true;
          return this.unmount();
        }
        const h2 = d.help;
        const shut = this.d.settings.left("help").shut ?? HELP_SHUT;
        this.ui.shut = new Set(this.visit?.shut(shut, /* @__PURE__ */ new Set([this.visit.shows.section ?? ""])) ?? shut);
        view.draw({
          ui: this.ui,
          busy: this.sending || !!this.choosing,
          resting: this.d.notes.resting,
          rows: rows2,
          sources: h2?.tech ? h2.shuttles : [],
          source: this.choosing ? this.choosing.planet : h2?.source ?? null,
          head: h2 ? { tech: h2.tech, shuttles: shuttles(h2), slots: this.d.slotsShown() ? null : freeSlots(h2, d.missions, this.d.hub.serverNow()), slotAt: this.d.slotsShown() || h2.slotFree ? null : (d.missions && nextSlotAt(d.missions, this.d.hub.serverNow())) ?? h2.slotAt, helped: h2.helped, next: h2.next && { rank: this.d.game.text(`alliance:help.ranks.${h2.next.rank}`, words(h2.next.rank)), left: h2.next.left } } : null
        });
        if (this.place.getAttribute("data-nlc-t") !== "table") this.place.setAttribute("data-nlc-t", "table");
      } catch (e) {
        console.warn("[Nexus Legacy Companion] The Ally Help page could not be drawn, so the game’s own page is shown.", e);
        this.noData = false;
        this.failed = true;
        this.unmount();
      }
    }
    /* Clicks. */
    acts = {
      // The row on screen can be older than what is known now, so it is looked up again before anything is sent.
      ask: (r) => this.press(r, "ask", (x) => this.sender.send("ally-help/requests", x.ask), "jobs"),
      send: (r) => this.press(r, "send", (x, shot) => this.shuttle(x, shot), "help"),
      askAll: (ids2) => {
        const { player } = this.d.hub;
        const all = this.askable(ids2);
        if (all.length) void this.act(() => this.sender.askAll(all, () => !!this.view && this.d.hub.player === player), "jobs");
      },
      from: (planet) => this.choose(planet),
      research: () => void go(this.d.win, { path: "/research/experience_exchange" }),
      planet: (p) => void openPlanet(this.d.win, this.d.game, p, (text, bad) => this.view?.tell(text, bad)),
      left: () => {
        const { show, sort } = this.ui;
        const { settings } = this.d;
        const by = sortText(sort);
        if (this.visit && show !== "All") this.visit.open = false;
        settings.leave("help", { ...this.visit?.open ? {} : { show: show === "All" ? void 0 : show }, sort: by === sortText(BY_SAVES) ? void 0 : by });
        this.draw();
      },
      section: (id2) => {
        if (this.visit?.closes(id2, this.d.settings.left("help").shut ?? HELP_SHUT, this.ui.shut)) return this.draw();
        this.d.settings.leave("help", { shut: flipSection(this.d.settings.left("help").shut, HELP_SHUT, id2) });
        this.draw();
      },
      redraw: () => this.draw()
    };
    press(old, does, send, then) {
      const r = this.rows()?.find((x) => x.id === old.id);
      if (!r?.button || r.button.does !== does || r.button.off || r.from !== old.from) {
        this.draw();
        return this.view?.tell(r?.button?.off ?? CHANGED, true);
      }
      if (this.sending) return;
      const shot = does === "send" ? this.d.notes.start(LIST_PAUSE_MS) : null;
      if (does === "send" && !shot) return;
      void this.act(() => send(r, shot), then, !!shot);
    }
    /** Sends a brigade. How it went is said at the foot of the page, as for every launch, also when the player has left this one. */
    async shuttle(r, shot) {
      this.shot = shot;
      const { player } = this.d.hub;
      const tell = (x) => {
        if (x.ok) shot.ok(`Help is on its way to ${r.who}`);
        else shot.no(x.status >= 500 ? FAULT : x.message);
      };
      const first2 = await this.sender.send(`ally-help/requests/${r.request}/send`, { sourcePlanetId: r.from }, (late) => {
        if (this.d.hub.player !== player) return;
        tell(late);
        if (this.on) this.reread("help", late);
      });
      tell(first2);
      return first2;
    }
    /** The game asks the player something before it sends the brigade. */
    refused(path, body) {
      if (!this.shot?.open || !/^ally-help\/requests\/\d+\/send$/.test(path) || !asksFirst(body)) return;
      this.shot.wait();
      this.sender.wait();
    }
    /** `told`: the player hears how it went in another way. */
    async act(send, then, told = false) {
      if (this.sending) return;
      this.sending = true;
      this.draw();
      const r = await send();
      this.sending = false;
      if (!this.on) return;
      this.reread(then, r);
      if (!r.ok && !told) this.view?.tell(r.message, true);
      this.draw();
    }
    /** Has the game read what an action changed. A refusal can mean the list was out of date, so that reads again too. */
    reread(what, r) {
      if (!r.ok && r.code === NOT_SENT) return;
      if (what === "jobs") this.d.game.again("jobs", 0);
      if (this.view) this.d.game.againHelp();
    }
    /** The game's own list picks the planet, and reads the list again for it. */
    choose(planet) {
      const f = findRelied(this.doc, HELP_PLACES.source);
      const list5 = "ok" in f ? f.ok : null;
      const i = list5 ? [...list5.options].findIndex((o) => o.value === (planet === null ? "auto" : String(planet))) : -1;
      if (!list5 || i < 0) this.view?.tell("That planet can’t be chosen now.", true);
      else if (list5.selectedIndex !== i && this.d.game.may("ally-help")) {
        list5.selectedIndex = i;
        list5.dispatchEvent(new this.d.win.Event("change", { bubbles: true }));
        this.choosing = { planet, until: Date.now() + 6e3 };
      }
      this.draw();
    }
  };

  // src/net/game.ts
  var TRANSPORTS = /* @__PURE__ */ new Set(["freighter", "salvaged_freighter", "transport_shuttle", "tanker", "bulk_carrier", "ore_freighter"]);
  var FILE = /\/assets\/mountApp-[\w-]+\.js$/;
  var ESTIMATE = "/fleet/fuel-estimate";
  var RATES = ["sentinelSafe", "noEscort", "forcedRaid", "definitions"];
  var SEARCH_MS = 1e4;
  var has2 = (o, ...names) => !!o && names.every((n) => typeof o[n] === "function");
  function refused(e) {
    const r = e?.response;
    const status = Number(r?.status) || 0;
    const said2 = r?.data?.error ?? r?.data?.message;
    return { ok: false, stop: !status || status === 429 || status >= 500 || /HUMAN_CHALLENGE|SUDO/.test(String(r?.data?.code ?? "")), message: typeof said2 === "string" && said2 && said2.length < 200 ? said2 : status ? `The game refused this (${status}).` : "No answer from the game." };
  }
  var GameLink = class {
    win;
    load;
    found = null;
    client = null;
    data = null;
    user = null;
    help = null;
    view = null;
    rates = null;
    /** Asked before the game's page is made to send something: with an address when it is known. */
    may;
    texts = null;
    constructor(win2, load = (url) => import(url), may = () => true) {
      this.win = win2;
      this.load = load;
      this.may = may;
    }
    /** Looks for the client. Done once a visit, the first time a table is shown. */
    ready() {
      return this.found ??= this.find().catch((e) => {
        console.warn("[Nexus Legacy Companion] The game’s own client was not found.", e);
      });
    }
    address() {
      const here = this.win.location.origin;
      const names = [
        ...[...this.win.document.querySelectorAll('link[rel="modulepreload"]')].map((l) => l.href),
        ...this.win.performance.getEntriesByType("resource").map((e) => e.name)
      ];
      return names.find((n) => {
        try {
          const u = new URL(n);
          return u.origin === here && FILE.test(u.pathname);
        } catch {
          return false;
        }
      }) ?? null;
    }
    async find() {
      const url = this.address();
      if (!url) throw new Error("its file is not on this page");
      for (const x of Object.values(await this.load(url))) {
        if (!x) continue;
        if (typeof x.getState === "function") {
          let s;
          try {
            s = x.getState();
          } catch {
            continue;
          }
          if (has2(s, "fetchPlanet", "fetchShipyard", "fetchResearch")) this.data ??= x;
          if (has2(s, "setCurrentPlanet", "fetchUser")) this.user ??= x;
          if (has2(s, "fetchMyJobs", "ask")) this.help ??= x;
          if (has2(s, "setSupplyDraft")) this.view ??= x;
        } else if (has2(x, "post", "get", "request") && x.interceptors && String(x.defaults?.baseURL ?? "") === "/api") this.client ??= x;
        else if (typeof x === "function" && RATES.every((w) => String(x).includes(w))) this.rates ??= x;
        else if (has2(x, "t", "changeLanguage", "getResourceBundle")) this.texts ??= x;
      }
      if (!this.client) throw new Error("its request part was not recognised");
    }
    /** The client that sends, or null. */
    get sends() {
      return this.client;
    }
    /** Without the game's supply form there is nothing to fill in. */
    get canSupply() {
      return !!this.view;
    }
    state(s) {
      try {
        return s?.getState() ?? null;
      } catch {
        return null;
      }
    }
    /** Which planet the game has on screen, or null when it can't be told. */
    planet() {
      return Number(this.state(this.user)?.currentPlanetId) || null;
    }
    player() {
      const u = this.state(this.user)?.user;
      return u ? { commandCenter: !!u.commandCenterActive, fragments: Math.max(0, Math.floor(Number(u.precursorFragments) || 0)) } : null;
    }
    /** The game's own words for something, in the player's language, such as "entities:buildings.ore_mine". */
    text(key2, otherwise) {
      try {
        const said2 = this.texts?.t(key2, { defaultValue: otherwise });
        return typeof said2 === "string" && said2 ? said2 : otherwise;
      } catch {
        return otherwise;
      }
    }
    /* What the templates look up. The game has all of it already, except its own templates, which it reads when a send window opens. */
    shipDefs() {
      const l = this.state(this.data)?.shipDefs;
      return Array.isArray(l) && l.length ? l : null;
    }
    /** The game's own templates, read by the game's own function, which says nothing when it fails: then the list is still the old one. null: it couldn't. */
    async fleetTemplates() {
      if (!this.may("command-center/fleet-templates")) return null;
      try {
        const old = this.state(this.data).fleetTemplates;
        await this.state(this.data).fetchFleetTemplates(true);
        const l = this.state(this.data).fleetTemplates;
        return Array.isArray(l) && l !== old ? l : null;
      } catch {
        return null;
      }
    }
    campTier(id2) {
      const l = this.state(this.data)?.pirateCamps;
      const c = Array.isArray(l) ? l.find((x) => Number(x?.id) === id2) : null;
      return c?.tier ? String(c.tier) : null;
    }
    /** A level counts once it is finished, as in the game. */
    researchLevel(key2) {
      const l = this.state(this.data)?.researchList;
      const r = Array.isArray(l) ? l.find((x) => x?.key === key2) : null;
      const level = Math.max(0, Number(r?.level) || 0);
      return r?.status === "completed" || (r?.status === "in_progress" || r?.status === "paused") && level >= 1 ? level : 0;
    }
    /* What the launch bar looks up. All of it is on the page already. */
    /** The player's planets in their own order, with their place on the map. */
    planets() {
      const l = this.state(this.user)?.planets;
      const at3 = (v) => v !== null && v !== "" && Number.isFinite(Number(v)) ? Number(v) : null;
      return (Array.isArray(l) ? l : []).filter((p) => Number(p?.id) > 0).map((p) => ({ id: Number(p.id), name: String(p.name ?? p.id), x: at3(p.systemX ?? null), y: at3(p.systemY ?? null), dead: p.securityZone === "dead" }));
    }
    /** Shows another planet, as the game's own planet list does. False: it couldn't. */
    setPlanet(id2) {
      const s = this.state(this.user);
      if (!has2(s, "setCurrentPlanet") || !this.planets().some((p) => p.id === id2) || !this.may(`planets/${id2}`)) return false;
      try {
        s.setCurrentPlanet(id2);
        return true;
      } catch {
        return false;
      }
    }
    /** Where a pirate camp is, and whether only a Dead Zone planet can reach it. */
    camp(id2) {
      const l = this.state(this.data)?.pirateCamps;
      const c = Array.isArray(l) ? l.find((x) => Number(x?.id) === id2) : null;
      return c ? { tier: String(c.tier ?? ""), x: c.systemX, y: c.systemY, dead: c.requiresDeadPlanetOrigin === true } : null;
    }
    missions() {
      const s = this.state(this.data);
      return Array.isArray(s?.fleetMissions) && Number(s.maxFleetSlots) > 0 ? { list: s.fleetMissions, max: Number(s.maxFleetSlots) } : null;
    }
    /* What the Relocate window asks. The game's own functions ask the server, so its page and its short memory of the answers are used too. */
    /** Everything a move needs is there. */
    get canRelocate() {
      const s = this.state(this.data);
      return !!this.client && has2(s, "fetchGalaxyFieldMarkers", "estimateRelocateOutpost", "fetchUserOutposts", "fetchFleetMissions") && Array.isArray(s.userOutposts);
    }
    outposts() {
      const l = this.state(this.data)?.userOutposts;
      return Array.isArray(l) ? l : [];
    }
    outpost(id2) {
      return this.outposts().find((o) => Number(o?.id) === id2) ?? null;
    }
    /** Every system with belts. The game asks again after a minute at the soonest. null: it couldn't. */
    async belts() {
      if (!this.may("galaxy/field-index")) return null;
      try {
        const list5 = () => this.state(this.data).galaxyFieldMarkers;
        const was = list5();
        await this.soon(this.state(this.data).fetchGalaxyFieldMarkers());
        for (let i = 0; i < 60 && list5() === was && !was?.length; i++) await new Promise((done) => {
          this.win.setTimeout(done, 250);
        });
        const l = list5();
        return Array.isArray(l) && l.length ? l : null;
      } catch {
        return null;
      }
    }
    /** Where a system is, if the game has its map. */
    systemAt(id2) {
      const l = this.state(this.data)?.galaxyMap;
      const s = Array.isArray(l) ? l.find((x) => Number(x?.id) === id2) : null;
      return s && Number.isFinite(s.x) && Number.isFinite(s.y) ? { x: s.x, y: s.y } : null;
    }
    /** What moving an outpost to a belt would cost. It moves nothing. */
    async moveCost(outpost3, field) {
      if (!this.may(`outposts/${outpost3}/relocate/estimate`)) return { ok: false, message: "The Companion is off.", stop: true };
      try {
        return { ok: true, data: await this.soon(this.state(this.data).estimateRelocateOutpost(outpost3, field)) };
      } catch (e) {
        return refused(e);
      }
    }
    /** Has the game read its outposts and fleets again, as it does after its own Relocate. Done when the outposts are in. */
    async movedAgain() {
      const s = this.state(this.data);
      try {
        if (this.may("fleet/missions")) void Promise.resolve(s.fetchFleetMissions(true)).catch(() => void 0);
        if (this.may("outposts")) await s.fetchUserOutposts(true);
      } catch {
      }
    }
    /* What the survey table asks. Again by the game's own functions, so its Galaxy page has the answers too. */
    get canSurvey() {
      return !!this.client && has2(this.state(this.data), "fetchGalaxyMap", "fetchSurveyCooldowns", "fetchPlanetFleet", "fetchFleetMissions");
    }
    /** The systems of the game's map, as it has them now. The game puts each change in a new list. */
    map() {
      const l = this.state(this.data)?.galaxyMap;
      return Array.isArray(l) && l.length ? l : null;
    }
    cooldowns() {
      const l = this.state(this.data)?.surveyCooldowns;
      return Array.isArray(l) ? l : [];
    }
    /** The map is large, so it is read only when the page doesn't have it yet. After that the game keeps it up to date itself. False: it couldn't. */
    async readMap() {
      if (this.map()) return true;
      return this.read("galaxy/map", () => this.map(), async (s) => {
        const asked2 = await s.fetchGalaxyMap();
        for (let i = 0; asked2 === false && i < 60 && !this.map() && this.state(this.data)?.isGalaxyLoading; i++) await new Promise((done) => {
          this.win.setTimeout(done, 250);
        });
      });
    }
    readCooldowns() {
      return this.read("fleet/survey-cooldowns", () => this.state(this.data)?.surveyCooldowns, (s) => s.fetchSurveyCooldowns(true));
    }
    readFleets() {
      return this.read("fleet/missions", () => this.state(this.data)?.fleetMissions, (s) => s.fetchFleetMissions(true));
    }
    /** Reads a planet's ships without showing that planet. */
    readShips(planet) {
      return this.read(`planets/${planet}/fleet`, () => this.state(this.data)?.planetFleetById?.[planet]?.fleet, (s) => s.fetchPlanetFleet(planet, true));
    }
    /** One kind of ship at a planet, as the game last read it. null: it hasn't. */
    shipAt(planet, key2) {
      const f = this.state(this.data)?.planetFleetById?.[planet];
      if (!Array.isArray(f?.fleet) || !f.fleet.length && (f.error || f.isLoading)) return null;
      const s = f.fleet.find((x) => x?.definition?.key === key2);
      return { id: Number(s?.definition.id) || 0, n: Math.max(0, Math.floor(Number(s?.quantity) || 0)), list: f.fleet };
    }
    /** Every kind of ship at a planet that can fly now, with what one brings home from a belt. null: the game hasn't read them. */
    fleetOf(planet) {
      const f = this.state(this.data)?.planetFleetById?.[planet];
      if (!Array.isArray(f?.fleet) || !f.fleet.length && (f.error || f.isLoading)) return null;
      const ships = {};
      for (const x of f.fleet) {
        const d = x?.definition;
        const n = Math.max(0, Math.floor(Number(x?.quantity) || 0));
        if (!d?.key || !(Number(d.id) > 0)) continue;
        ships[d.key] = { id: Number(d.id), n: n + (ships[d.key]?.n ?? 0), hold: Number(d.effectiveMiningCargoCapacity ?? d.miningCargoCapacity) || 0, name: String(d.name ?? ""), civil: d.shipClass === "civilian" };
      }
      return { list: f.fleet, ships };
    }
    /* What the mining table asks. */
    get canMine() {
      const s = this.state(this.data);
      return !!this.client && has2(s, "fetchGalaxyFieldMarkers", "fetchPlanetFleet", "fetchFleetMissions") && Array.isArray(s.userOutposts);
    }
    /** What a mining fleet would cost. It sends no fleet. */
    async miningCost(body) {
      if (!this.client || !this.may(ESTIMATE.slice(1))) return { ok: false, message: "The Companion is off.", stop: true };
      try {
        return { ok: true, data: (await this.soon(this.client.post(ESTIMATE, body))).data };
      } catch (e) {
        return refused(e);
      }
    }
    /** The leader's ship as it is now. The game asks for this each time its own window opens. Read afresh, as a copy could be from before the last launch. null: no answer. */
    async leader() {
      if (!this.client || !this.may("leadership")) return null;
      try {
        return (await this.soon(this.client.get("/leadership", { headers: { "x-bypass-read-cache": "1" } }))).data;
      } catch {
        return null;
      }
    }
    /** How the game rates the escort of a mining fleet, by its own sums, such as 'weak' or 'noEscort'. '': it can't be told. */
    escortRisk(planet, ships, zone, leads) {
      try {
        const book = new Map((this.shipDefs() ?? []).map((s) => [s.id, s]));
        for (const x of this.state(this.data)?.planetFleetById?.[planet]?.fleet ?? []) if (x?.definition) book.set(x.definition.id, x.definition);
        return String(this.rates?.({ fleet: ships, definitions: [...book.values()], zone, training: false, forcedRaid: false, safeOpenMaxShips: 0, hasAdditionalProtection: leads })?.risk ?? "");
      } catch {
        return "";
      }
    }
    /** Whether the player lacks a research. Not known: no. */
    lacks(key2) {
      const l = this.state(this.data)?.researchList;
      return Array.isArray(l) && l.some((x) => x?.key === key2) && this.researchLevel(key2) === 0;
    }
    /** The game's functions say nothing when they fail, but only a good answer leaves a new list. */
    async read(address, list5, ask2) {
      if (!this.may(address)) return false;
      try {
        const was = list5();
        await this.soon(Promise.resolve(ask2(this.state(this.data))));
        const now = list5();
        return !!now && now !== was;
      } catch {
        return false;
      }
    }
    soon(answer) {
      let timer;
      return Promise.race([answer, new Promise((_, no2) => {
        timer = this.win.setTimeout(() => no2(new Error("no answer")), 2e4);
      })]).finally(() => this.win.clearTimeout(timer));
    }
    planetName(id2) {
      const l = this.state(this.user)?.planets;
      return String((Array.isArray(l) ? l.find((p) => Number(p?.id) === id2) : null)?.name ?? "");
    }
    /**
     * The system a planet is in, from the game's own galaxy search: the same read as typing in the search box there. It is made only when
     * the player clicks a planet. null: not among what it found. undefined: no answer, or no longer wanted.
     */
    async systemOf(planet, words2, still) {
      await this.ready();
      for (const q of new Set(words2.map((w) => w.trim()).filter((w) => w.length > 1))) {
        if (!still() || !this.client || !this.may("galaxy/search")) return void 0;
        let timer;
        try {
          const late = new Promise((done) => {
            timer = this.win.setTimeout(() => done(null), SEARCH_MS);
          });
          const r = await Promise.race([this.client.get(`/galaxy/search?q=${encodeURIComponent(q)}`), late]);
          const list5 = r?.data?.results;
          if (!Array.isArray(list5)) return void 0;
          const system = Number(list5.find((x) => Number(x?.id) === planet)?.systemId);
          if (system > 0) return system;
        } catch {
          return void 0;
        } finally {
          this.win.clearTimeout(timer);
        }
      }
      return null;
    }
    /** The transports at a planet, as the game last read them, with the player's cargo bonuses. null: it hasn't. */
    fleetAt(planet) {
      const f = this.state(this.data)?.planetFleetById?.[planet];
      if (!Array.isArray(f?.fleet) || f.error) return null;
      return { loading: !!f.isLoading, empty: !f.fleet.length, transports: f.fleet.filter((x) => TRANSPORTS.has(x?.definition?.key)).map((x) => ({
        id: Number(x.definition.id),
        available: Math.max(0, Math.floor(Number(x.quantity) || 0)),
        only: Array.isArray(x.definition.allowedCargo) ? x.definition.allowedCargo.map(String) : [],
        capacity: Math.floor((Number(x.definition.cargoCapacity) || 0) * (1 + (Number(f.cargoBonus) || 0) + (x.definition.key === "transport_shuttle" ? Number(f.shuttleCargoBonus) || 0 : 0)))
      })) };
    }
    /** Has the game's Help requests tab read its list again. False: it couldn't be told. */
    againHelp() {
      const s = this.state(this.help);
      if (!has2(s, "bumpList") || !this.may("ally-help")) return false;
      s.bumpList();
      return true;
    }
    /** Tells the game to read something again. False: it couldn't be told. */
    again(what, planet) {
      const d = this.state(this.data);
      const f = {
        planet: () => d.fetchPlanet(planet, true),
        yard: () => d.fetchShipyard(planet, true),
        fleet: () => d.fetchFleet(planet, true),
        research: () => d.fetchResearch(true, planet),
        summary: () => d.fetchActivitySummary(true),
        jobs: () => this.state(this.help).fetchMyJobs(true),
        user: () => this.state(this.user).fetchUser()
      };
      const address = { planet: `planets/${planet}`, yard: `planets/${planet}/shipyard`, fleet: `planets/${planet}/fleet`, research: "research", summary: "planets/activity-summary", jobs: "ally-help/my-jobs", user: "auth/me" }[what];
      if (!this.may(address)) return false;
      try {
        void Promise.resolve(f[what]()).catch(() => void 0);
        return true;
      } catch {
        return false;
      }
    }
    /** Fills in the game's own supply form. It sends nothing. */
    supply(s) {
      try {
        this.state(this.view).setSupplyDraft(s);
        return true;
      } catch {
        return false;
      }
    }
  };

  // src/net/guard.ts
  var CODE = "UNSUPPORTED_AUTOMATION";
  var LOOK_MS = 1e3;
  var HOUR = 36e5;
  var MOST_SENT = 60;
  var MOST_REPORTS = 3;
  var ANSWER_MS = 4e4;
  var SENT = "sent";
  var WARNINGS = "warnings";
  var Guard = class {
    d;
    over = false;
    timer = null;
    calls = [];
    constructor(d) {
      this.d = d;
    }
    start() {
      if (!this.over && this.timer === null) this.timer = this.d.win.setInterval(() => this.look(), LOOK_MS);
    }
    stop() {
      this.over = true;
      if (this.timer !== null) this.d.win.clearInterval(this.timer);
      this.timer = null;
    }
    /** Asked just before each request of ours. False: it may not be sent. */
    may(kind, what) {
      if (this.over || this.d.off() || this.look()) return false;
      const now = Date.now();
      this.d.saved.write(SENT, [...this.sent(now), [now, kind, what]].slice(-MOST_SENT));
      return true;
    }
    /** True when the game's cookie holds a warning the player wasn't told about. */
    look() {
      if (this.over) return false;
      const notice = this.d.saved.automationNotice();
      const w = this.warnings();
      if (!notice) {
        if (w.handled !== null) this.d.saved.write(WARNINGS, { ...w, handled: null });
        return false;
      }
      if (short3(notice) === w.handled) return false;
      this.trip({ how: "cookie" });
      return true;
    }
    /** The game refused something. `where` is its address, without anything that could be a name. */
    refused(body, where, by) {
      if (this.over || body?.code !== CODE) return;
      this.trip({ how: "reply", where, by });
    }
    /** The game's page sent a request of its own. */
    gameAsked() {
      const now = Date.now();
      this.calls = this.calls.filter((t) => t > now - 6e5 && t <= now);
      this.calls.push(now);
    }
    /** Whose request of the game's page this was: we may have had it sent, or a button of ours did. */
    whose(path) {
      const now = Date.now();
      const l = this.sent(now).filter(([at3, , what]) => what === path && now - at3 < ANSWER_MS);
      return l.some(([, kind]) => kind === "action") ? "ours" : l.length ? "asked" : "game";
    }
    /**
     * The player turns the Companion on again. The cookie can stay for a while, and must not stop it a second time.
     * False: that couldn't be saved, so it would.
     */
    accept() {
      const notice = this.d.saved.automationNotice();
      if (!notice) return true;
      const handled = short3(notice);
      const { reports: reports3 } = this.warnings();
      for (const w of [{ handled, reports: reports3 }, { handled, reports: [] }]) if (this.d.saved.write(WARNINGS, w) === "saved") return true;
      return false;
    }
    /** The newest report as text, to pass on. */
    report() {
      const r = this.warnings().reports.at(-1);
      if (!r) return "";
      const time4 = (t) => new Date(t).toISOString().slice(0, 19).replace("T", " ");
      return [
        `Automation warning, ${time4(r.at)} UTC, Companion ${r.version}`,
        r.how === "cookie" ? "Seen in the game’s cookie." : `The game refused ${r.where}, which ${r.by === "ours" ? "the Companion sent" : r.by === "asked" ? "the Companion had the game’s page send" : "the game’s page sent by itself"}.`,
        `Sent by the game’s page in that tab, also for the Companion: ${r.game[0]} in the last minute, ${r.game[1]} in the last ten.`,
        `The Companion’s requests in the hour before: ${r.sent.length}${r.sent.length === MOST_SENT ? " or more" : ""}`,
        ...r.sent.map(([at3, kind, what]) => `${time4(at3)}  ${kind}  ${what}`)
      ].join("\n");
    }
    trip(how) {
      this.stop();
      const first2 = !this.d.off();
      const sent2 = this.sent(Date.now());
      this.d.warned();
      if (first2) {
        const now = Date.now();
        const within3 = (ms) => this.calls.filter((t) => t > now - ms).length;
        const w = this.warnings();
        const r = { at: now, version: this.d.version, ...how, sent: sent2, game: [within3(6e4), within3(6e5)] };
        this.d.saved.write(WARNINGS, { ...w, reports: [...w.reports, r].slice(-MOST_REPORTS) });
      }
    }
    sent(now) {
      const l = this.d.saved.read(SENT);
      return Array.isArray(l) ? l.filter((x) => Array.isArray(x) && typeof x[0] === "number" && x[0] > now - HOUR && x[0] <= now + 6e4) : [];
    }
    warnings() {
      const w = this.d.saved.read(WARNINGS);
      return { handled: typeof w?.handled === "string" ? w.handled : null, reports: Array.isArray(w?.reports) ? w.reports.filter((r) => typeof r?.at === "number" && Array.isArray(r.sent) && Array.isArray(r.game)) : [] };
    }
  };
  function short3(s) {
    let n = 5381;
    for (let i = 0; i < s.length; i++) n = (Math.imul(n, 33) ^ s.charCodeAt(i)) >>> 0;
    return n.toString(36);
  }

  // src/tables/formulas.ts
  var BIG_GUNS = /* @__PURE__ */ new Set(["missile_defense", "laser_defense", "railgun_defense", "ion_defense", "plasma_defense", "shield_generator", "ew_system"]);
  var GROUND = /* @__PURE__ */ new Set(["aa_turret", "garrison", "defense_traps", "storage_cloaking"]);
  var raw = (per, level) => level <= 0 ? 0 : Math.floor(Math.abs(per) * level * 1.07 ** level) * Math.sign(per);
  var DIAL = /* @__PURE__ */ new Set(["ore_mine", "silicate_mine", "hydrogen_processor", "alloy_foundry", "rare_extractor", "quantum_synthesizer", "bio_complex", "research_lab", "p_shipyard", "orbital_dock", "construction_yard", "molecular_assembler"]);
  var powerOf = (kind, key2, level) => level === null || level === void 0 || kind === "planet" && !DIAL.has(key2) || !Number.isFinite(Number(level)) ? 100 : Number(level);
  var energyAt = (kind, per, level, power = 100) => (kind === "moon" ? per * Math.max(0, level) : raw(per, level)) * power / 100;
  function costPart(base, d, level, from) {
    if (base <= 0 || level < from || level <= 0) return 0;
    const c = level <= 10 ? base * d.costFactor ** (level - 1) : base * d.costFactor ** 9 * d.highFactor ** (level - 10);
    return Math.floor(d.doubleAfter > 0 && level > d.doubleAfter ? c * 2 : c);
  }
  function costAt(d, level) {
    const out2 = {};
    for (const r of RES) {
      const c = costPart(d.base[r] ?? 0, d, level, r === "alloys" ? d.alloysFrom : 1);
      if (c) out2[r] = c;
    }
    return out2;
  }
  var total = (c) => RES.reduce((n, r) => n + (c[r] ?? 0), 0);
  var TIME_CAP = { garrison: 15, storage_cloaking: 10, defense_traps: 10 };
  function timeWeight(d, level) {
    const cap = TIME_CAP[d.key] ?? (BIG_GUNS.has(d.key) && d.key !== "ew_system" ? 10 : Infinity);
    return d.timeFactor ** (Math.min(level, cap) - 1) * (level > cap ? 1.5 ** (level - cap) : 1);
  }
  function levelTime(b, level, speed) {
    if (b.time !== null && b.next > 0) return Math.max(1, Math.round(b.time * timeWeight(b.def, level) / timeWeight(b.def, b.next)));
    return Math.max(1, Math.ceil(Math.floor(b.def.time * timeWeight(b.def, level) / (BIG_GUNS.has(b.def.key) ? 3 : 1)) * speed));
  }
  function output(b, p) {
    const { def } = b;
    if (def.outputRes && def.output > 0) return [def.outputRes, def.output];
    if (def.key === "quantum_synthesizer") return ["quantumDust", 2];
    if (def.key === "bio_complex") return ["bioExtract", 1.35];
    if (def.key === "rare_extractor") return p.type === "ice" ? ["cryoIce", 10] : p.type === "volcanic" ? ["plasmaCore", 10] : null;
    return null;
  }
  function madeAt(b, p, level) {
    const per = output(b, p)?.[1] ?? 0;
    if (level <= 0) return 0;
    if (b.def.key === "rare_extractor") return Math.floor(per * level * (1 + 0.05 * (level - 1)));
    if (b.def.key === "bio_complex") return per * level * 1.07 ** level * (p.type === "terra" ? 2 : 1);
    return raw(per, level);
  }
  function gain(b, p) {
    const out2 = {};
    const makes = output(b, p);
    const at3 = b.power / 100;
    if (makes) {
      const extra = Math.round(at3 * (madeAt(b, p, b.next) - madeAt(b, p, b.next - 1)) * (p.makes[makes[0]]?.times ?? 1));
      if (extra) out2[makes[0]] = extra;
    }
    for (const [r, per] of b.def.uses) {
      const n = Math.round(at3 * (raw(per, b.next) - raw(per, b.next - 1)) * (p.makes[r]?.uses ?? 1));
      if (n) out2[r] = (out2[r] ?? 0) - n;
    }
    return out2;
  }
  var storageAt = (d, level) => level <= 0 ? 0 : d.storageAll ? Math.floor(d.storage * 1.5 ** level) : d.storage * level;
  var BARE = { storage: 1e4, people: 200, growth: 5 };
  function roomGain(b, p) {
    const { def } = b;
    const { room } = p;
    const all = (of2) => p.buildings.reduce((n, x) => n + of2(x), 0);
    const bonus = (has4, plain3) => has4 > 0 ? has4 / plain3 : 1;
    const step = (of2) => of2(b.next) - of2(b.next - 1);
    return {
      storage: Math.round(step((l) => storageAt(def, l)) * bonus(room.storage, BARE.storage + all((x) => storageAt(x.def, x.level)))),
      // No bonus counts for rare resources.
      rare: def.storageAll ? def.storage : 0,
      people: Math.round(def.people * bonus(room.people, BARE.people + all((x) => x.def.people * x.level))),
      growth: def.growth * bonus(room.growth, BARE.growth + all((x) => x.def.growth * x.level))
    };
  }
  function energyGain(b, p) {
    const at3 = (level) => energyAt("planet", b.def.energy, level, b.power);
    const n = at3(b.next) - at3(b.next - 1);
    if (n <= 0) return Math.round(n);
    const own = p.power[b.id];
    if (own && own.raw > 0) return Math.round(n * own.final / own.raw);
    const all = Object.values(p.power).filter((x) => x.raw > 0);
    return Math.round(all.length ? n * all.reduce((t, x) => t + x.final, 0) / all.reduce((t, x) => t + x.raw, 0) : n);
  }
  var LASER = { weapon: "laser", armor: "medium" };
  var GUN_KIND = { missile_defense: { weapon: "missile", armor: "heavy" }, laser_defense: LASER, defense_platform: LASER, railgun_defense: { weapon: "kinetic", armor: "heavy" }, plasma_defense: { weapon: "plasma", armor: "medium" }, ion_defense: { weapon: "ion", armor: "shielded" }, ew_system: { armor: "light" } };
  var RAPID = {
    fighter: { probe: 5, spy_probe: 5, torpedo_frigate: 4 },
    interceptor: { fighter: 4, scout: 6, probe: 5, spy_probe: 5 },
    cruiser: { fighter: 4, scout: 5, interceptor: 2 },
    battleship: { cruiser: 4, missile_cruiser: 4, interceptor: 5 },
    bomber: { missile_defense: 3, laser_defense: 3, railgun_defense: 3, plasma_defense: 3, ion_defense: 3, ew_system: 3 },
    missile_cruiser: { fighter: 5, interceptor: 4, bomber: 3 },
    carrier: { fighter: 3, scout: 5 },
    torpedo_frigate: { battleship: 3, dreadnought: 2, titan: 2 },
    dreadnought: { battleship: 3, bomber: 4, missile_cruiser: 5, cruiser: 7, interceptor: 2, fighter: 3, carrier: 2 },
    titan: { dreadnought: 3, battleship: 5, cruiser: 8, missile_cruiser: 5, bomber: 5, carrier: 5, fighter: 15, interceptor: 10, scout: 20 }
  };
  var GUNS = { missile_defense: [12, 150], laser_defense: [10, 170], railgun_defense: [9, 130], plasma_defense: [6, 170], ion_defense: [6, 220], ew_system: [0, 120], defense_platform: [10, 170] };
  var spent = (d, level) => {
    let n = 0;
    for (let l = 1; l <= level; l++) n += total(costAt(d, l));
    return n;
  };
  function gunsAt(d, level) {
    const g = GUNS[d.key];
    if (!g) return null;
    const n = spent(d, level);
    return { attack: Math.floor(n / 1e3 * g[0]), hp: Math.floor(n / 1e3 * g[1]) };
  }
  var shieldAt = (d, level) => level <= 0 ? 0 : Math.max(500 * level, Math.floor(spent(d, level) / 1e3 * 60));
  var partOf = (key2) => BIG_GUNS.has(key2) ? 0.8 : GROUND.has(key2) ? 0.5 : 0.3;
  var repairCost = (b) => shareOf(b, b.hitByPlayer ? 0.1 : partOf(b.def.key) * b.damage / 100);
  var topUpCost = (b, unpaid) => shareOf(b, unpaid / 100 * partOf(b.def.key));
  function unpaidDamage(r, now) {
    const { starts, ends } = r;
    const done = !r.running || starts === null || ends === null ? 0 : ends <= starts ? Number(now >= ends) : Math.max(0, Math.min(1, (now - starts) / (ends - starts)));
    const paid2 = Math.max(0, r.paid);
    const exact2 = (n) => Math.max(0, Math.round(n * 1e8) / 1e8);
    return exact2(exact2(Math.min(80, r.damage) - paid2 * done) - exact2(paid2 - paid2 * done));
  }
  function shareOf(b, share2) {
    const out2 = {};
    for (const [r, n] of Object.entries(costAt(b.def, b.level))) out2[r] = Math.ceil(n * share2);
    return out2;
  }
  var repairsAnytime = (key2, hitByPlayer) => hitByPlayer || BIG_GUNS.has(key2) || GROUND.has(key2);
  var canRepair = (b) => b.damage > 0 && !b.repairing && (repairsAnytime(b.def.key, b.hitByPlayer) || !b.upgrading && !b.pending);
  var ARTIFACT_SLOTS = 3;
  function withFragments(seconds, n, bonus, mult) {
    if (n <= 0) return seconds;
    return Math.max(1, Math.ceil(seconds * Math.max(0.1, 1 - n * (0.05 + Math.max(0, bonus)) * (1 + Math.max(0, mult)))));
  }
  function evenly(buildings, wanted4) {
    const l = buildings.filter((b) => !b.pinned && b.workers > 0).sort((a, b) => a.id - b.id);
    const all = l.reduce((n, b) => n + b.workers, 0);
    const left = all - Math.min(Math.max(0, wanted4), all);
    const keep = l.map((b) => {
      const x = b.workers * left / all;
      return { b, n: Math.floor(x), rest: x - Math.floor(x) };
    });
    let more = left - keep.reduce((n, k2) => n + k2.n, 0);
    for (const k2 of [...keep].sort((a, b) => b.rest - a.rest || a.b.id - b.b.id)) {
      if (more <= 0) break;
      k2.n++;
      more--;
    }
    return new Map(keep.map((k2) => [k2.b.id, k2.b.workers - k2.n]).filter(([, n]) => n > 0));
  }
  function readyShips(o, now) {
    if (o.kind !== "build" || o.quantity <= 1 || o.status === "pending") return 0;
    let n = o.done;
    const from = o.at ?? o.starts;
    if (o.status === "in_progress" && from !== null && o.ends !== null && o.ends > from) {
      const share2 = Math.min(1, Math.max(0, (now - from) / (o.ends - from)));
      n = Math.max(n, Math.min(o.quantity - 1, Math.floor(o.units + (o.quantity - o.units) * share2 + 1e-6)));
    }
    return Math.max(0, n - o.done);
  }
  var orderTime = (build, n, mult) => Math.max(1, Math.ceil(build * n * mult));
  var repairTime = (build, n, mult) => Math.max(1, Math.ceil(Math.ceil(build * 0.25) * n * mult));
  var repairShipTime = (build, n) => Math.max(1, Math.ceil(build * 0.5) * Math.max(1, n));
  var scrapTime = (build, n, mult) => Math.max(1, Math.ceil(build * n * mult * 0.5));
  var MAINTENANCE = { miner: 15, ice_drill: 25 };
  var DEFAULT_VALUES = { ore: 1, silicates: 2, hydrogen: 1.5, alloys: 8, cryoIce: 3, plasmaCore: 6, bioExtract: 10, quantumDust: 6, darkMatter: 6, antimatter: 64 };
  var worth = (a, values) => RES.reduce((n, r) => n + (a[r] ?? 0) * values[r], 0);

  // src/data/store.ts
  var CACHE_GUARD_MS = 3e4;
  var sureAt = (e) => e.fresh ? e.sentAt : e.sentAt - CACHE_GUARD_MS;
  var Store = class {
    entries = /* @__PURE__ */ new Map();
    wrote = /* @__PURE__ */ new Map();
    /** What the player just did to some data, until no old copy from the server's cache can come any more. */
    lately = /* @__PURE__ */ new Map();
    listeners = /* @__PURE__ */ new Set();
    get(key2) {
      return this.entries.get(key2);
    }
    data(key2) {
      return this.entries.get(key2)?.data;
    }
    /** Every entry whose key starts with a prefix, such as "stock:". */
    all(prefix) {
      const out2 = [];
      for (const [k2, e] of this.entries) if (k2.startsWith(prefix)) out2.push([k2, e]);
      return out2;
    }
    /** Returns true when the copy was kept. */
    put(key2, entry2) {
      const held2 = this.entries.get(key2);
      const wroteAt = this.wrote.get(key2);
      if (wroteAt !== void 0 && sureAt(entry2) < wroteAt) return false;
      if (held2 && !isNewer(entry2, held2)) return false;
      const did = this.lately.get(key2)?.filter((x) => sureAt(entry2) < x.at);
      if (!did?.length) this.lately.delete(key2);
      this.entries.set(key2, did?.length ? { ...entry2, data: did.reduce((data, x) => x.fn(data), entry2.data) } : entry2);
      for (const fn of this.listeners) fn(key2);
      return true;
    }
    drop(which) {
      for (const k2 of [...this.entries.keys()]) if (which(k2)) this.entries.delete(k2);
    }
    /** The player changed something this data depends on: older and cached copies are now out of date. */
    markWritten(key2, at3) {
      this.wrote.set(key2, Math.max(at3, this.wrote.get(key2) ?? 0));
    }
    /**
     * Applies what the player just did to the copy we hold, before the game confirms it with a new one.
     * With `at`, a reply to a request sent before that moment no longer counts as newer, and a later one that may still be an old copy
     * gets the same change. So `fn` must change nothing where the change is there already.
     */
    patch(key2, fn, at3) {
      if (at3 !== void 0) this.lately.set(key2, [...this.lately.get(key2) ?? [], { at: at3, fn }]);
      const e = this.entries.get(key2);
      if (!e) return;
      this.entries.set(key2, { ...e, data: fn(e.data), ...at3 !== void 0 ? { sentAt: Math.max(at3, e.sentAt), fresh: false } : {} });
      for (const l of this.listeners) l(key2);
    }
    /** A newer copy of one part of a list, such as the ships at one planet. The rest of the list is as old as it was, and a list from before that moment gets the part too. */
    patchPart(key2, part, fn, at3) {
      this.lately.set(key2, [...(this.lately.get(key2) ?? []).filter((x) => x.part !== part), { at: at3, fn, part }]);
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
      for (const [k2, e] of this.entries) if (e.sentAt > now) this.entries.delete(k2);
      for (const [k2, t] of this.wrote) if (t > now) this.wrote.set(k2, now);
      this.lately.clear();
    }
    clear() {
      this.entries.clear();
      this.wrote.clear();
      this.lately.clear();
    }
    dump() {
      return [...this.entries];
    }
    /** When the player last changed each thing, for changes a cached reply could still miss. */
    writes(now) {
      return [...this.wrote].filter(([, t]) => t > now - CACHE_GUARD_MS);
    }
    /** Puts back what dump() and writes() gave, after a page reload. The game may have loaded some of it again already. */
    restore(rows2, wrote = []) {
      const acted = new Map(this.wrote);
      for (const [k2, t] of wrote) {
        this.wrote.set(k2, Math.max(t, this.wrote.get(k2) ?? 0));
        const e = this.entries.get(k2);
        if (e && sureAt(e) < t) this.entries.delete(k2);
      }
      for (const [k2, e] of rows2) {
        if (sureAt(e) < (acted.get(k2) ?? -Infinity)) continue;
        const now = this.entries.get(k2);
        if (!now || !isNewer(now, e)) this.entries.set(k2, e);
      }
    }
  };
  function isNewer(next, held2) {
    if (next.serverAt !== void 0 && held2.serverAt !== void 0) {
      if (next.serverAt !== held2.serverAt) return next.serverAt > held2.serverAt;
      if (next.revision !== void 0 && held2.revision !== void 0) return next.revision >= held2.revision;
      return next.sentAt >= held2.sentAt;
    }
    if (next.sentAt < held2.sentAt) return false;
    if (held2.fresh && !next.fresh && !next.last && next.sentAt - held2.sentAt < CACHE_GUARD_MS) return false;
    return true;
  }

  // src/data/table.ts
  var AWAY_MS = 10 * 6e4;
  var ROUND_MS = 20 * 6e4;
  var FORMAT = 4;
  var key = (kind, id2) => `${kind}:${id2}`;
  function packUses(r, all) {
    const list5 = all[r.kind];
    for (const [k2, [, per]] of Object.entries(r.uses)) if (!list5.some((x) => x[0] === k2 && x[1] === per)) list5.push([k2, per]);
    return list5.map(([k2, per]) => {
      const u = r.uses[k2];
      return u && u[1] === per && u[0] ? `${u[0]}${u[2] === 100 ? "" : `*${u[2]}`}` : "";
    }).join(",").replace(/,+$/, "");
  }
  function unpackUses(text, list5) {
    const levels = text.split(",");
    const out2 = {};
    list5.forEach(([k2, per], i) => {
      const [level, power] = (levels[i] ?? "").split("*");
      if (level || !out2[k2]) out2[k2] = [Number(level) || 0, per, power === void 0 ? 100 : Number(power) || 0];
    });
    return out2;
  }
  var drains = (x) => {
    const list5 = (l) => Array.isArray(l) ? l.filter(Array.isArray).map(([k2, per]) => [String(k2), Number(per) || 0]) : [];
    return { planet: list5(x?.planet), moon: list5(x?.moon) };
  };
  var pack = (r, all) => [r.kind === "moon" ? 1 : 0, r.id, r.name, r.produced, r.used, r.damaged, Object.entries(r.power).map(([k2, p]) => [k2, ...p]), (r.lab ? 1 : 0) + (r.yard ? 2 : 0), r.readAt, r.energyAt, r.queue, r.landsAt ?? 0, r.old === "all" ? 2 : r.old ? 1 : 0, r.oldAt ?? 0, r.one ?? [], ...r.dock === void 0 ? [] : [[r.labLevel ?? 0, (r.arc ? 1 : 0) + (r.dock ? 2 : 0), ...r.hurt ?? []]], ...r.dock === void 0 || !r.uses ? [] : [packUses(r, all)]];
  function unpack(raw2, all) {
    if (!Array.isArray(raw2)) return null;
    const [kind, id2, name, produced, used, damaged3, power, flags, readAt, energyAt2, queue3, landsAt, old, oldAt, one2, more, uses] = raw2;
    if (![id2, produced, used, readAt, energyAt2].every((x) => typeof x === "number") || !Array.isArray(power) || !Array.isArray(queue3)) return null;
    return {
      kind: kind ? "moon" : "planet",
      id: id2,
      name: String(name ?? ""),
      produced,
      used,
      damaged: typeof damaged3 === "number" ? damaged3 : null,
      power: Object.fromEntries(power.filter(Array.isArray).map(([k2, ...p]) => [String(k2), p])),
      lab: !!(flags & 1),
      yard: !!(flags & 2),
      readAt,
      energyAt: energyAt2,
      queue: queue3.map(String),
      ...Array.isArray(one2) && one2.length ? { one: one2.map(String) } : {},
      ...Array.isArray(more) ? { labLevel: Number(more[0]) || 0, arc: !!(more[1] & 1), dock: !!(more[1] & 2), hurt: more.slice(2).map(String) } : {},
      ...typeof uses === "string" ? { uses: unpackUses(uses, all[kind ? "moon" : "planet"]) } : {},
      ...landsAt ? { landsAt } : {},
      ...old ? { old: old === 2 ? "all" : "energy", oldAt: Number(oldAt) || 0 } : {}
    };
  }
  function join(a, b) {
    const full3 = b.readAt > a.readAt || b.readAt === a.readAt && (b.oldAt ?? 0) > (a.oldAt ?? 0) ? b : a;
    const energy = b.energyAt > a.energyAt ? b : a;
    const out2 = { ...full3, produced: energy.produced, used: energy.used, energyAt: energy.energyAt };
    const other = full3 === a ? b : a;
    if (full3.dock === void 0 && other.dock !== void 0) Object.assign(out2, { labLevel: other.labLevel, arc: other.arc, dock: other.dock });
    delete out2.old;
    delete out2.oldAt;
    for (const x of [a, b]) if (x.old && x.oldAt > (x.old === "all" ? out2.readAt : out2.energyAt)) {
      out2.old = out2.old === "all" ? "all" : x.old;
      out2.oldAt = Math.max(out2.oldAt ?? 0, x.oldAt);
    }
    return out2;
  }
  var named = (l) => l.filter((q) => q.key).map((q) => `${q.key}>${q.target}`);
  var PlanetTable = class {
    rows = /* @__PURE__ */ new Map();
    /** Ships built in the Orbital Shipyard. null: no Shipyard page was open yet, so nobody told us. */
    heavy = null;
    problem = null;
    name = null;
    lastSave = "";
    seen = "";
    /** Places where something happened there alone: a finished building, an attack. They don't wait for the rest. */
    near = /* @__PURE__ */ new Set();
    /** Places that something known to change energy everywhere is still to be read for. They wait only for each other. */
    due = /* @__PURE__ */ new Set();
    /** What the game said is finished, until it leaves the queues we hold. */
    built = /* @__PURE__ */ new Map();
    /** When a place was last read for something that changed energy everywhere. */
    rounds = /* @__PURE__ */ new Map();
    d;
    constructor(d) {
      this.d = d;
    }
    load(who) {
      this.name = `planets:${who}`;
      this.seen = `seen:${who}`;
      this.rows.clear();
      const saved2 = this.d.saved.read(this.name);
      this.take(saved2);
      if (saved2 && !(Number(saved2.v) >= FORMAT)) for (const r of this.rows.values()) this.mark(r, "all", this.d.now());
      const away2 = this.d.now() - (Number(this.d.saved.read(this.seen)) || 0);
      if (away2 > AWAY_MS || away2 < -6e4) for (const r of this.rows.values()) this.mark(r, "all", this.d.now());
      this.isOpen();
      this.onData("heavy");
      for (const kind of ["place:", "energy:"]) for (const [k2] of this.d.store.all(kind)) this.onData(k2);
      this.d.changed();
    }
    /** A game is open. Called now and then, so that the next one knows how long none was. */
    isOpen() {
      if (this.name) this.d.saved.write(this.seen, this.d.now());
    }
    /** The player signed out. */
    unload() {
      this.near.clear();
      this.due.clear();
      this.built.clear();
      this.rounds.clear();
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
    inTime(row4) {
      const latest2 = this.d.now() + 6e4;
      if (row4.readAt > latest2) row4.readAt = 0;
      if (row4.energyAt > latest2) row4.energyAt = 0;
      if (row4.oldAt !== void 0 && row4.oldAt > latest2) row4.oldAt = this.d.now();
    }
    clockBack() {
      this.rounds.clear();
      for (const r of this.rows.values()) this.inTime(r);
      this.save();
    }
    /** Joins the saved rows with ours, so two tabs can't undo each other. Places the player no longer has are left out. */
    take(raw2) {
      const { rows: rows2, heavy, uses } = raw2 ?? {};
      const all = drains(uses);
      if (!this.heavy && Array.isArray(heavy)) this.heavy = new Set(heavy.map(String));
      if (!Array.isArray(rows2)) return;
      const known2 = new Set(this.places().map((p) => key(p.kind, p.id)));
      for (const packed of rows2) {
        const row4 = unpack(packed, all);
        if (!row4) continue;
        this.inTime(row4);
        const k2 = key(row4.kind, row4.id);
        const mine = this.rows.get(k2);
        if (mine) this.rows.set(k2, join(mine, row4));
        else if (!known2.size || known2.has(k2)) this.rows.set(k2, row4);
      }
    }
    save() {
      if (!this.name) return;
      this.take(this.d.saved.read(this.name));
      const uses = { planet: [], moon: [] };
      const all = [...this.rows.values()].map((r2) => pack(r2, uses));
      const heavy = this.heavy ? { heavy: [...this.heavy] } : {};
      const text = JSON.stringify([all, heavy, uses]);
      if (text === this.lastSave) return;
      this.lastSave = text;
      let r = this.d.saved.write(this.name, { v: FORMAT, ...heavy, uses, rows: all });
      this.problem = r === "saved" ? null : r;
      for (let n = Math.floor(all.length * 0.8); r === "too-big" && n > 0; n = Math.floor(n * 0.8)) r = this.d.saved.write(this.name, { v: FORMAT, ...heavy, uses, rows: [...all].sort((x, y) => Number(x[0]) - Number(y[0])).slice(0, n) });
    }
    /** The store has a new copy of something. */
    onData(k2) {
      const what = k2.split(":")[0];
      if (what === "place" || what === "energy") {
        const e = this.d.store.get(k2);
        if (e) this.fill(e.data, e.sentAt, sureAt(e));
      } else if (k2 === "activity") this.compare();
      else if (k2 === "incoming") this.incoming();
      else if (k2 === "heavy") {
        const h2 = this.d.store.data(k2);
        if (!h2) return;
        this.heavy = new Set(h2);
        this.save();
      }
    }
    /** `sure` is the moment the copy is certain to be true for, which decides if it settles a change. */
    fill(p, at3, sure) {
      const k2 = key(p.kind, p.id);
      const held2 = this.rows.get(k2);
      const full3 = p.damaged !== void 0 && p.power !== void 0;
      if (!full3 && !held2) return;
      const places2 = this.places();
      if (!held2 && places2.length && !places2.some((x) => key(x.kind, x.id) === k2)) return;
      if (held2?.old && sure < held2.oldAt) return;
      const row4 = held2 ? { ...held2 } : { kind: p.kind, id: p.id, name: "", produced: 0, used: 0, damaged: null, power: {}, lab: false, yard: false, readAt: 0, energyAt: 0, queue: this.queueNow(p.kind, p.id) };
      if (p.name) row4.name = p.name;
      if (at3 >= row4.energyAt) {
        row4.produced = p.produced;
        row4.used = p.used;
        row4.energyAt = at3;
      }
      if (full3 && at3 >= row4.readAt) {
        row4.damaged = p.damaged;
        row4.power = p.power;
        row4.uses = p.uses ?? {};
        row4.hurt = p.hurt ?? [];
        row4.lab = !!p.lab;
        row4.labLevel = p.labLevel ?? 0;
        row4.arc = !!p.arc;
        row4.yard = !!p.yard;
        row4.dock = !!p.dock;
        if (p.one?.length) row4.one = p.one;
        else delete row4.one;
        row4.readAt = at3;
        if (row4.landsAt !== void 0 && sure + this.d.serverNow() - this.d.now() > row4.landsAt) delete row4.landsAt;
      }
      if (row4.old && (full3 || row4.old === "energy")) {
        this.due.delete(k2);
        if (!this.near.delete(k2)) this.rounds.set(k2, at3);
        delete row4.old;
        delete row4.oldAt;
      }
      this.rows.set(k2, row4);
      this.save();
      this.d.changed();
    }
    places() {
      return (this.d.store.data("activity") ?? []).flatMap((p) => [
        { kind: "planet", id: p.id, name: p.name, queue: named(p.build.items) },
        ...p.moons.map((m) => ({ kind: "moon", id: m.id, name: m.name, queue: named(m.build.items) }))
      ]);
    }
    queueNow(kind, id2) {
      return this.places().find((p) => p.kind === kind && p.id === id2)?.queue ?? [];
    }
    /** What such a building changes there. Levels are only in the full reply. */
    reach(row4, k2) {
      return row4.power[k2] || row4.uses?.[k2] || row4.one?.includes(k2) || k2 === "research_lab" || k2 === "orbital_dock" || k2.includes("shipyard") ? "all" : "energy";
    }
    /** The game says this building is done, so only that place is read, at once. */
    done(kind, id2, building2, level) {
      const k2 = key(kind, id2);
      const row4 = this.rows.get(k2);
      if (!row4) return;
      const item = `${building2}>${level}`;
      this.mark(row4, this.reach(row4, building2), this.d.now(), true);
      if (row4.queue.includes(item)) {
        row4.queue = row4.queue.filter((q) => q !== item);
        this.built.set(k2, (this.built.get(k2) ?? /* @__PURE__ */ new Set()).add(item));
      }
      this.save();
      this.check();
    }
    /** Something that left a building queue was finished or cancelled, so that planet's energy changed. */
    compare() {
      const now = this.places();
      if (!now.length) return;
      const have2 = new Set(now.map((p) => key(p.kind, p.id)));
      for (const k2 of this.rows.keys()) if (!have2.has(k2)) this.rows.delete(k2);
      for (const p of now) {
        const row4 = this.rows.get(key(p.kind, p.id));
        if (!row4) {
          this.onData(`place:${p.kind}:${p.id}`);
          continue;
        }
        if (p.name) row4.name = p.name;
        const built = this.built.get(key(p.kind, p.id));
        for (const q of built ?? []) if (!p.queue.includes(q)) built.delete(q);
        const queue3 = p.queue.filter((q) => !built?.has(q));
        const gone = row4.queue.filter((q) => !queue3.includes(q)).map((q) => q.split(">")[0]);
        if (gone.length) this.mark(row4, gone.some((k2) => this.reach(row4, k2) === "all") ? "all" : "energy", this.d.now(), true);
        row4.queue = queue3;
      }
      this.save();
      this.check();
    }
    incoming() {
      for (const f of this.d.store.data("incoming") ?? []) {
        const row4 = this.rows.get(key(f.kind || "planet", f.id));
        if (row4 && f.at > this.d.serverNow()) row4.landsAt = Math.max(row4.landsAt ?? 0, f.at);
      }
      this.save();
    }
    /** `own`: it happened at this place alone. */
    mark(row4, what, at3, own = false) {
      if ((what === "all" ? row4.readAt : row4.energyAt) > at3 + CACHE_GUARD_MS) return;
      if (own) this.near.add(key(row4.kind, row4.id));
      row4.old = row4.old === "all" ? "all" : what;
      row4.oldAt = Math.max(row4.oldAt ?? 0, at3);
    }
    /** Something is known to have changed energy everywhere, such as research that adds to it. */
    allChanged(at3) {
      for (const k2 of this.rows.keys()) this.due.add(k2);
      this.markOld("energy", at3);
    }
    /** Marks rows as out of date since `at`: all of them, or one. */
    markOld(what, at3, kind, id2) {
      for (const r of this.rows.values()) if (kind === void 0 || r.kind === kind && r.id === id2) {
        this.mark(r, kind === "moon" ? "all" : what, at3, kind !== void 0);
      }
      this.save();
      this.check();
    }
    /** Asks for the rows that need it. Sends nothing itself: the reader does, within its limits. */
    check() {
      if (!this.name || !this.d.needed() || !this.d.mayRead()) return;
      const now = this.d.now();
      let landed = false;
      const spare = (p) => {
        const r = this.rows.get(key(p.kind, p.id));
        return r ? r.produced - r.used : -Infinity;
      };
      for (const p of [...this.places()].sort((a, b) => spare(a) === spare(b) ? 0 : spare(a) - spare(b))) {
        const row4 = this.rows.get(key(p.kind, p.id));
        const full3 = `place:${p.kind}:${p.id}`;
        const path = `${p.kind}s/${p.id}`;
        if (!row4) {
          this.d.want(full3, path, "table", 1);
          continue;
        }
        if (!row4.uses && row4.old !== "all") this.mark(row4, "all", now);
        if (row4.landsAt !== void 0 && this.d.serverNow() > row4.landsAt + 5e3) {
          delete row4.landsAt;
          this.mark(row4, "all", now, true);
          landed = true;
        }
        const near = this.near.has(key(p.kind, p.id));
        const why2 = near ? "time" : "table";
        if (row4.old === "all") this.d.want(full3, path, why2, row4.oldAt);
        else if (row4.old === "energy" && (near || this.due.has(key(p.kind, p.id)) || now >= (this.rounds.get(key(p.kind, p.id)) ?? 0) + ROUND_MS)) {
          if (p.kind === "planet") this.d.want(`energy:planet:${p.id}`, `${path}/resource-snapshot?verifyProduction=1`, why2, row4.oldAt);
          else this.d.want(full3, path, why2, row4.oldAt);
        }
      }
      if (landed) this.save();
    }
    /** The energy building with this id, if it is one. */
    energyBuilding(kind, id2, building2) {
      for (const [k2, p] of Object.entries(this.rows.get(key(kind, id2))?.power ?? {})) if (p[2] === building2) return { key: k2, level: p[0] };
      return void 0;
    }
    /** The player just queued a repair here. The row is marked out of date next, and the full read that follows confirms it. */
    repairQueued(kind, id2) {
      const r = this.rows.get(key(kind, id2));
      if (r?.damaged) r.damaged--;
      else r?.hurt?.pop();
    }
    list(kind) {
      return [...this.rows.values()].filter((r) => r.kind === kind);
    }
    stop() {
      this.name = null;
    }
  };
  function shortfall(row4, queue3) {
    const gap = Math.round(row4.used - row4.produced);
    if (gap <= 0) return 0;
    const at3 = (per, level, power) => energyAt(row4.kind, per, level, power);
    const all = Object.values(row4.power).reduce((n, [level, per, , times2]) => n + (times2 === 0 ? 0 : at3(per, level)), 0);
    const usual = all > 0 && row4.produced > 0 ? row4.produced / all : 1;
    let coming = 0;
    const ends = {};
    for (const q of queue3) {
      const now = (row4.power[q.key] ?? row4.uses?.[q.key])?.[0];
      if (now === void 0 || q.op === "repair" || (q.op === "demolish" ? q.target >= now : q.target <= now)) continue;
      const other = ends[q.key];
      ends[q.key] = other === void 0 ? q.target : q.op === "demolish" ? Math.min(other, q.target) : Math.max(other, q.target);
    }
    for (const [k2, target] of Object.entries(ends)) {
      const p = row4.power[k2];
      const u = row4.uses?.[k2];
      if (p) coming += (at3(p[1], target) - at3(p[1], p[0])) * (p[3] ?? usual);
      else if (u) coming += at3(u[1], target, u[2]) - at3(u[1], u[0], u[2]);
    }
    return coming >= gap ? 0 : gap;
  }

  // src/badges/rules.ts
  var MINING_SHIPS = [["miner", "Mining Vessel"], ["gas_collector", "Gas Collector"], ["ice_drill", "Ice Drill"], ["excavator", "Excavator"]];
  var MAINTAINED = /* @__PURE__ */ new Set(["miner", "ice_drill"]);
  var RES_NAME = { ore: "Ore", silicates: "Silicates", hydrogen: "Hydrogen", alloys: "Alloys", cryoIce: "Cryo Ice", quantumDust: "Quantum Dust", plasmaCore: "Plasma Core", bioExtract: "Bio Extract", darkMatter: "Dark Matter", antimatter: "Antimatter" };
  var HOUR2 = 36e5;
  var DONE = /* @__PURE__ */ new Set(["completed", "cancelled", "failed", "destroyed", "lost", "returned"]);
  var OUTPOSTS_TAB = ".mining-tabs .mining-tab:nth-of-type(2)";
  var researchTab = (id2) => ({ path: `/research?branch=${id2}`, press: [TABS.find((t) => t.id === id2).selector] });
  var fleet = (tab2) => ({ path: `/fleet?tab=${tab2}` });
  var free = (q) => q.items.length === 0 && q.used === 0;
  var colonies = (c) => c.store.data("activity") ?? [];
  var moons = (c) => colonies(c).flatMap((p) => p.moons);
  var missions = (c) => c.store.data("missions")?.missions.filter((m) => !DONE.has(m.status));
  var ahead = (c, t) => t == null || t > c.now;
  var row = (c, kind, id2) => c.rows[kind].find((r) => r.id === id2);
  var research = (c) => c.store.data("research");
  var upgrading = (q, key2) => q.items.some((i) => i.key === key2 && i.on && i.op !== "repair");
  var many = (n, one2, more = `${one2}s`) => `${n} ${n === 1 ? one2 : more}`;
  function fullOf(s, now) {
    const hours = Math.max(0, now - s.asOf) / HOUR2;
    return Object.keys(s.cap).filter((r) => {
      const cap = s.cap[r];
      return cap > 0 && (s.amount[r] ?? 0) + (s.rate[r] ?? 0) * hours >= cap - 0.5;
    });
  }
  function openYards(c, p) {
    const r = row(c, "planet", p.id);
    return [...r?.yard && !upgrading(p.build, "p_shipyard") ? ["Planetary Shipyard"] : [], ...r?.dock && !upgrading(p.build, "orbital_dock") ? ["Orbital Shipyard"] : []];
  }
  function idleYards(c, p) {
    const open2 = openYards(c, p);
    const { items } = p.yard;
    if (free(p.yard)) return open2;
    if (!c.heavy || items.length === 0 || items.some((i) => !i.key)) return [];
    return open2.filter((y) => !items.some((i) => c.heavy.has(i.key) === (y === "Orbital Shipyard")));
  }
  var oneOfTwo = (r, y) => r?.yard && r.dock ? { yard: y === "Orbital Shipyard" ? "orbital" : "planetary" } : {};
  function pickerYards(c, kind, id2) {
    const r = row(c, kind, id2);
    if (kind === "moon") {
      const m = moons(c).find((x) => x.id === id2);
      return m && r ? free(m.yard) && r.yard && !upgrading(m.build, "orbital_shipyard") ? [{ queue: "shipyard", name: "Dockyard" }] : [] : void 0;
    }
    const p = colonies(c).find((x) => x.id === id2);
    return p && r?.dock !== void 0 ? idleYards(c, p).map((y) => ({ queue: "shipyard", name: y, ...oneOfTwo(r, y) })) : void 0;
  }
  var buildIdle = (p) => free(p.build);
  var researchIdle = (c, p) => p.researchEnds === null && canResearch(c, p);
  var planetOf = (c, id2) => colonies(c).find((p) => p.id === id2);
  var idleBuild = (c, id2) => {
    const p = planetOf(c, id2);
    return p && buildIdle(p) ? [{ queue: "building", name: "Construction" }] : [];
  };
  var idleResearch = (c, id2) => {
    const p = planetOf(c, id2);
    return p && researchIdle(c, p) ? [{ queue: "research", name: "Research" }] : [];
  };
  function storage(c, kind, go2) {
    const names = /* @__PURE__ */ new Map();
    if (kind === "planet") for (const p of colonies(c)) names.set(p.id, p.name);
    if (kind === "moon") for (const m of moons(c)) names.set(m.id, m.name);
    if (kind === "outpost") {
      for (const o of c.store.data("outposts") ?? []) if (!o.moving) names.set(o.id, o.name);
    }
    return c.store.all(`stock:${kind}:`).flatMap(([, e]) => {
      const name = names.get(e.data.id);
      const full3 = name === void 0 ? [] : fullOf(e.data, c.now);
      return full3.length ? [{ id: `${kind}${e.data.id}`, text: `Storage full: ${name}, ${full3.map((r) => RES_NAME[r]).join(", ")}`, go: go2(e.data.id) }] : [];
    });
  }
  function repairable(c, l, key2) {
    if (l.ships.some((s) => s.key === "repair_ship" && s.qty > 0)) return true;
    const r = l.kind === "planet" || l.kind === "moon" ? row(c, l.kind, l.id) : void 0;
    if (!r) return true;
    if (r.kind === "moon") return r.yard && !upgrading(moons(c).find((m) => m.id === l.id)?.build ?? NOTHING, "orbital_shipyard");
    const p = colonies(c).find((x) => x.id === l.id);
    if (!p || r.dock === void 0) return true;
    const open2 = openYards(c, p);
    return c.heavy ? open2.includes(c.heavy.has(key2) ? "Orbital Shipyard" : "Planetary Shipyard") : open2.length > 0;
  }
  var NOTHING = { items: [], used: 0 };
  function damaged(c, maintenance) {
    return (c.store.data("ships") ?? []).flatMap((l) => {
      if (l.kind !== "planet" && l.kind !== "moon") return [];
      const n = l.ships.filter((s) => MAINTAINED.has(s.key) === maintenance && s.damaged > 0 && (maintenance || repairable(c, l, s.key))).reduce((a, s) => a + s.damaged, 0);
      if (!n) return [];
      return [{ id: `${l.kind}${l.id}`, text: `${maintenance ? "Ship maintenance" : "Ship repairs"}: ${l.name}, ${many(n, "ship")}`, go: l.kind === "planet" ? { path: "/shipyard", planet: l.id } : moon(l.id, "garrison") }];
    });
  }
  var moon = (id2, view) => {
    const tab2 = (v) => `nav.moon-workspace-tabs button[aria-controls="moon-view-${v}"]`;
    return { path: `/moons/${id2}`, ...!view ? {} : view === "buildings" ? { press: [tab2(view)] } : { press: [tab2("fleet"), `nav.moon-workspace-subtabs button[aria-controls="moon-fleet-view-${view}"]:enabled`] } };
  };
  var outpost = (c, id2) => {
    const at3 = (c.store.data("outposts") ?? []).findIndex((o) => o.id === id2);
    return { path: "/mining", press: [OUTPOSTS_TAB, ...at3 >= 0 ? [`.outpost-selector-row .outpost-selector-btn:nth-of-type(${at3 + 1})`] : []] };
  };
  var REPORT_LINES = [
    ["battle", "reports", "Battle reports", "battleReports"],
    ["mining", "reports", "Mining reports with losses", "miningReports"],
    ["mine", "reports", "Minefield reports"],
    ["fieldScan", "espionage", "Field scan reports"],
    ["swarmScout", "reports", "Swarm scout reports"],
    ["spy", "espionage", "Spy reports"],
    ["cyber", "reports", "Cyber reports"],
    ["survey", "surveys", "Survey reports with losses", "surveyReports"],
    ["pirate", "pirates", "Pirate reports with losses", "pirateReports"]
  ];
  function canResearch(c, p) {
    const r = row(c, "planet", p.id);
    const easiest = research(c)?.lab;
    return !!r?.lab && !r.arc && !upgrading(p.build, "research_lab") && easiest != null && (r.labLevel ?? Infinity) >= easiest;
  }
  function onBoard(c) {
    const m = missions(c);
    return m && new Set(m.flatMap((x) => x.artifacts ?? []));
  }
  function reports(c) {
    const u = c.store.data("unread");
    if (!u) return [];
    return REPORT_LINES.flatMap(([kind, tab2, label2, list5]) => {
      let ids2;
      if (list5) {
        const held2 = c.store.data(list5);
        ids2 = u[kind] > 0 && held2 ? held2.filter((r) => r.alert).map((r) => r.id) : [];
      } else ids2 = Array.from({ length: u[kind] }, (_, i) => i);
      return ids2.map((i) => ({ id: `${kind}${i}`, text: label2, group: label2, go: fleet(tab2) }));
    });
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
    { id: "storage", label: "Storage full", menu: "overview", rank: 1, needs: ["activity", "empire"], causes: (c) => storage(c, "planet", (id2) => ({ path: "/overview", planet: id2 })) },
    {
      id: "build-idle",
      label: "Build idle",
      menu: "buildings",
      rank: 2,
      needs: ["activity"],
      causes: (c) => colonies(c).filter((p) => buildIdle(p) && !c.muted("planet", p.id, "building")).map((p) => ({ id: `${p.id}`, text: `Build idle: ${p.name}`, go: { path: "/buildings", planet: p.id } }))
    },
    {
      id: "repairs",
      label: "Building repairs",
      menu: "buildings",
      rank: 3,
      needs: ["activity", "table"],
      causes: (c) => c.rows.planet.flatMap((r) => {
        const queue3 = colonies(c).find((p) => p.id === r.id)?.build.items ?? [];
        const n = (r.damaged ?? 0) + (r.hurt ?? []).filter((k2) => !queue3.some((q) => q.key === k2)).length;
        return n ? [{ id: `${r.id}`, text: `Building repairs: ${r.name}, ${many(n, "building")}`, go: { path: "/buildings", planet: r.id, shows: { hurt: true } } }] : [];
      })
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
        return n ? [{ id: `${p.id}`, text: `Negative energy: ${p.name}, ${n} short`, go: { path: "/buildings", planet: p.id, shows: { cat: "Energy" } } }] : [];
      })
    },
    {
      id: "research-idle",
      label: "Research idle",
      menu: "research",
      rank: 2,
      needs: ["activity", "table", "research"],
      causes: (c) => colonies(c).filter((p) => researchIdle(c, p) && !c.muted("planet", p.id, "research")).map((p) => ({ id: `${p.id}`, text: `Research idle: ${p.name}`, go: { path: "/research", planet: p.id, table: true } }))
    },
    {
      id: "artifacts",
      label: "Free artifact slot",
      menu: "research",
      rank: 5,
      needs: ["artifacts", "missions"],
      causes: (c) => {
        const a = c.store.data("artifacts");
        const away2 = onBoard(c);
        return a && away2 && a.active < c.artifactSlots && a.spare.some((id2) => !away2.has(id2)) ? [{ id: "active", text: `Free artifact slot: ${a.active} of ${c.artifactSlots} active`, go: researchTab("artifacts") }] : [];
      }
    },
    {
      id: "study",
      label: "Artifact ready to study",
      menu: "research",
      rank: 5,
      needs: ["artifacts", "research", "missions"],
      causes: (c) => {
        const a = c.store.data("artifacts");
        const slots2 = research(c)?.study;
        const away2 = onBoard(c);
        if (!a || slots2 === void 0 || !away2) return [];
        const n = Math.min(a.unknown.filter((id2) => !away2.has(id2)).length, Math.max(0, slots2 - a.studying.length));
        return Array.from({ length: n }, (_, i) => ({ id: `${i}`, text: "Artifacts ready to study", group: "Artifacts ready to study", go: researchTab("artifacts") }));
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
        return t && (t.next === null || t.next <= c.now) ? [{ id: "summon", text: "Trader: summon ready", go: researchTab("recycling") }] : [];
      }
    },
    {
      id: "yard-idle",
      label: "Shipyard idle",
      menu: "shipyard",
      rank: 2,
      needs: ["activity", "table"],
      causes: (c) => colonies(c).flatMap((p) => idleYards(c, p).filter((y) => !c.muted("planet", p.id, "shipyard", oneOfTwo(row(c, "planet", p.id), y).yard)).map((y) => ({ id: `${p.id}${y}`, text: `Shipyard idle: ${p.name}${row(c, "planet", p.id)?.dock ? `, ${y}` : ""}`, go: { path: "/shipyard", planet: p.id } })))
    },
    { id: "ship-repairs", label: "Ship repairs", menu: "shipyard", rank: 3, needs: ["ships", "activity", "table"], causes: (c) => damaged(c, false) },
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
        const out2 = [];
        if (x?.decision && ahead(c, x.decision.until)) out2.push({ id: `d${x.decision.id}`, text: "Genesis Core: decision needed", until: x.decision.until, go: fleet("genesis") });
        if (x?.signal && ahead(c, x.signal.until)) out2.push({ id: `s${x.signal.id}`, text: "Genesis Core: signal found", until: x.signal.until, go: fleet("genesis") });
        return out2;
      }
    },
    {
      id: "xeno",
      label: "Xeno reports unread",
      menu: "fleet",
      tab: "xeno",
      rank: 6,
      needs: ["xeno"],
      causes: (c) => (c.store.data("xeno")?.unread ?? []).map((id2) => ({ id: `${id2}`, text: "Xeno reports", group: "Xeno reports", go: fleet("xeno") }))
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
      needs: ["missions", "research"],
      causes: (c) => {
        const m = missions(c);
        const n = m && research(c)?.expeditions ? Math.max(0, 2 - m.filter((x) => x.type === "expedition").length) : 0;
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
      menu: "logistics",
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
      needs: ["surveyWork", "surveyReports", "missions"],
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
      needs: ["debris", "missions", "research"],
      causes: (c) => {
        const m = missions(c);
        return m && research(c)?.salvage ? (c.store.data("debris") ?? []).filter((d) => ahead(c, d.ends) && !m.some((x) => x.debris === d.id)).map((d) => ({ id: `${d.id}`, text: "Debris to collect", group: "Debris to collect", until: d.ends, go: fleet("debris") })) : [];
      }
    },
    {
      id: "moon-build",
      label: "Build idle on moons",
      menu: "moons",
      rank: 2,
      needs: ["activity"],
      causes: (c) => moons(c).filter((m) => free(m.build) && !c.muted("moon", m.id, "building")).map((m) => ({ id: `${m.id}`, text: `Build idle: ${m.name}`, go: moon(m.id, "buildings") }))
    },
    {
      id: "moon-yard",
      label: "Moon Dockyard idle",
      menu: "moons",
      rank: 2,
      needs: ["activity", "table"],
      causes: (c) => moons(c).filter((m) => pickerYards(c, "moon", m.id)?.length && !c.muted("moon", m.id, "shipyard")).map((m) => ({ id: `${m.id}`, text: `Moon Dockyard idle: ${m.name}`, go: moon(m.id, "dockyard") }))
    },
    { id: "moon-storage", label: "Storage full on moons", menu: "moons", rank: 1, needs: ["activity", "empire"], causes: (c) => storage(c, "moon", (id2) => moon(id2)) },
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
      causes: (c) => (c.store.data("outposts") ?? []).filter((o) => !o.moving && !o.constructing && (o.drifting || o.remaining === null || o.remaining <= 0)).map((o) => ({ id: `${o.id}`, text: `Relocate: ${o.name}`, go: outpost(c, o.id) }))
    },
    { id: "outpost-storage", label: "Outpost storage full", menu: "outposts", rank: 1, needs: ["outposts", "empire"], causes: (c) => storage(c, "outpost", (id2) => outpost(c, id2)) },
    {
      id: "help-ask",
      label: "Jobs you haven’t asked help for",
      menu: "help",
      module: "allyHelp",
      rank: 4,
      needs: ["activity", "jobs"],
      causes: (c) => ownJobs(heldOf(c.store), c.now).filter((j) => worthAsking(j, c.now, c.helpMinutes)).map((j) => ({ id: j.key, text: "Not asked for help yet", group: "Not asked for help yet", go: { ...HELP_GO, shows: { section: "ask" } } }))
    },
    {
      id: "help-allies",
      label: "Allies you can help now",
      menu: "help",
      module: "allyHelp",
      rank: 5,
      needs: ["jobs"],
      causes: (c) => Array.from({ length: canHelp(heldOf(c.store), c.now) }, (_, i) => ({ id: `${i}`, text: "Allies you can help", group: "Allies you can help", go: { ...HELP_GO, shows: { section: "can" } } }))
    },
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
        return Array.from({ length: l?.idle ? Math.max(0, Math.min(l.slots - l.filled, l.fits ?? 0)) : 0 }, (_, i) => ({ id: `${i}`, text: "Crew slots open", group: "Crew slots open", go: { path: "/leadership?tab=crew", press: ["nav.leadership-tabs button:nth-of-type(3)"] } }));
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
        return l?.idle && !l.capped ? [{ id: "idle", text: "Leader idle", go: fleet("expeditions") }] : [];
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
        const tab2 = (at3) => `.messages-tabs button.msg-tab:nth-of-type(${at3})`;
        const choice = chosen(c.messages) ? c.messages : null;
        const notes = (c.store.data("msgSystem") ?? []).slice(0, choice ? void 0 : n.system);
        const players = choice && !wanted(choice, { kind: "player" }) ? 0 : n.player;
        const system = notes.filter((x) => !choice || wanted(choice, x)).map((x) => {
          const text = x.subject || labelOf(x.kind) || "System messages";
          return { at: x.at, cause: { id: `s${x.id}`, text, group: text, go: { path: "/messages", press: [tab2(1), tab2(2)], ...x.subject ? { find: { each: ".system-list .system-item", name: ".system-subject", text } } : {} } } };
        });
        const talks = (c.store.data("msgTalks") ?? []).flatMap((x) => Array.from({ length: x.unread }, (_, i) => {
          const text = x.name ? `Player message: ${x.name}` : "Player messages";
          return { at: x.at, cause: { id: `p${x.id}-${i}`, text, group: text, go: { path: "/messages", press: [tab2(1)], ...x.name ? { find: { each: ".conv-list .conv-item", name: ".conv-name", text: x.name, press: true } } : {} } } };
        })).slice(0, players);
        const others2 = choice ? 0 : n.system - notes.length;
        return [
          ...Array.from({ length: players - talks.length }, (_, i) => ({ id: `p${i}`, text: "Player messages", group: "Player messages", go: { path: "/messages", press: [tab2(1)], find: { each: ".conv-list .conv-item.unread", press: true } } })),
          ...Array.from({ length: others2 }, (_, i) => ({ id: `s-${i}`, text: "System messages", group: "System messages", go: { path: "/messages", press: [tab2(1), tab2(2)] } })),
          ...[...talks, ...system].sort((a, b) => (b.at ?? 0) - (a.at ?? 0)).map((x) => x.cause)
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
        const places2 = c.store.data("ships");
        if (!places2) return [];
        return MINING_SHIPS.flatMap(([key2, name]) => {
          const over = c.idle[key2];
          if (over === void 0) return [];
          const at3 = places2.map((p) => ({ kind: p.kind, id: p.id, name: p.name, n: p.ships.filter((s) => s.key === key2).reduce((a, s) => a + s.qty, 0) })).filter((p) => p.n > 0).sort((a, b) => b.n - a.n);
          const n = at3.reduce((a, p) => a + p.n, 0);
          return n > over ? [{ id: key2, text: `${n} idle: ${name}, ${at3.slice(0, 3).map((p) => p.name).join(", ")}${at3.length > 3 ? ` and ${at3.length - 3} more` : ""}`, go: at3[0].kind === "moon" ? moon(at3[0].id, "garrison") : at3[0].kind === "planet" ? { path: "/shipyard", planet: at3[0].id, shows: { keys: [key2] } } : { path: "/mining" } }] : [];
        });
      }
    }
  ];

  // src/badges/board.ts
  var isOn = (b, s) => b.module && s.modulesOff.includes(b.module) ? false : b.id === "idle-mining" ? Object.keys(s.idle).length > 0 : !s.off.includes(b.id);
  function needsOf(s, badges = BADGES) {
    const needs2 = new Set(badges.filter((b) => isOn(b, s)).flatMap((b) => b.id === "messages" && chosen(s.messages) ? [...b.needs, "msgOlder"] : b.needs));
    if (needs2.has("ships") || needs2.has("empire")) for (const n of ["missions", "activity", "outposts"]) needs2.add(n);
    return needs2;
  }
  var urgent = (a, b) => a.badge.rank - b.badge.rank || (a.cause.until ?? Infinity) - (b.cause.until ?? Infinity) || 0;
  function workOut(ctx, s, badges = BADGES) {
    const board = { menu: /* @__PURE__ */ new Map(), tab: /* @__PURE__ */ new Map(), broken: /* @__PURE__ */ new Set() };
    const add2 = (m, k2, x) => {
      const l = m.get(k2);
      if (l) l.push(x);
      else m.set(k2, [x]);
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
      for (const cause of causes) {
        const x = { badge, cause };
        if (!badge.tabOnly) add2(board.menu, badge.menu, x);
        const tab2 = typeof badge.tab === "function" ? badge.tab(cause) : badge.tab;
        if (tab2) add2(board.tab, tab2, x);
      }
    }
    for (const l of [...board.menu.values(), ...board.tab.values()]) l.sort((a, b) => urgent(a, b) || 0);
    return board;
  }
  function linesOf(shown) {
    const lines2 = [];
    const seen = /* @__PURE__ */ new Map();
    for (const { badge, cause } of shown) {
      const k2 = cause.group ? `${badge.id}|${cause.group}` : void 0;
      const have2 = k2 ? seen.get(k2) : void 0;
      if (have2) {
        have2.count++;
        continue;
      }
      const l = { text: cause.group ?? cause.text, go: cause.go, count: 1, ...cause.until != null ? { until: cause.until } : {} };
      if (k2) seen.set(k2, l);
      lines2.push(l);
    }
    return lines2;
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
    const at3 = data.indexOf("[");
    if (at3 < 0) return null;
    const v = parse(data.slice(at3));
    return Array.isArray(v) && typeof v[0] === "string" ? [v[0], v[1]] : null;
  }
  function listen(win2, hooks) {
    let on = true;
    let last = 0;
    const idOf = (method) => method === "GET" ? 0 : ++last;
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
        hooks.later(() => safely(() => hooks.onWrite({ method: c.method, path: c.path, doneAt, body: parse(sentBody), reply: () => parse(body()), id: c.id })));
      }
    };
    const X = win2.XMLHttpRequest.prototype;
    const { open: open2, send, setRequestHeader } = X;
    const calls = /* @__PURE__ */ new WeakMap();
    const all = /* @__PURE__ */ new WeakMap();
    const ourOpen = function(method, url, ...rest) {
      safely(() => {
        const path = apiPath(String(url), win2.location.href);
        const m = String(method).toUpperCase();
        if (path !== null && (m !== "GET" || hooks.wants(path.path))) calls.set(this, { method: m, ...path, fresh: false, id: idOf(m) });
        else calls.delete(this);
        if (path !== null) all.set(this, path.path);
        else all.delete(this);
      });
      return open2.call(this, method, url, ...rest);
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
      const any = all.get(this);
      if (any !== void 0) {
        safely(() => {
          hooks.onCall();
          let told = false;
          this.addEventListener("readystatechange", () => safely(() => {
            if (told || this.readyState !== 4 || this.status < 400 || all.get(this) !== any) return;
            told = true;
            const type2 = this.responseType;
            if (type2 === "" || type2 === "text" || type2 === "json") hooks.onRefused(any, this.status, parse(type2 === "json" ? this.response : this.responseText), c?.id ?? 0);
          }));
        });
      }
      if (c) {
        safely(() => {
          const sentAt = hooks.now();
          if (c.method === "GET") hooks.onSent(c.path, sentAt);
          else hooks.onGo(c.path, c.id);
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
            if (!this.status && c.method !== "GET") return hooks.onLost(c.path, c.id);
            const type2 = this.responseType;
            const readable = type2 === "" || type2 === "text" || type2 === "json";
            finish(c, sentAt, doneAt || hooks.now(), this.status >= 200 && this.status < 300 && readable, () => type2 === "json" ? this.response : this.responseText, body);
          }), { once: true });
        });
      }
      return send.call(this, body);
    };
    const gameFetch = win2.fetch;
    const ourFetch = function(input, init) {
      const req = typeof input === "object" && "url" in input ? input : null;
      let copy = null;
      safely(() => {
        if (req && !init?.body && req.method !== "GET" && !req.bodyUsed && apiPath(req.url, win2.location.href)) copy = req.clone();
      });
      const p = gameFetch.call(win2, input, init);
      safely(() => {
        const at3 = apiPath(req ? req.url : String(input), win2.location.href);
        const method = (init?.method ?? req?.method ?? "GET").toUpperCase();
        const id2 = at3 === null ? 0 : idOf(method);
        if (at3 !== null) {
          hooks.onCall();
          if (id2) hooks.onGo(at3.path, id2);
          p.then(async (res) => {
            if (res.status < 400) return;
            const said2 = parse(await res.clone().text());
            safely(() => hooks.onRefused(at3.path, res.status, said2, id2));
          }).catch(() => void 0);
        }
        if (at3 === null || method === "GET" && !hooks.wants(at3.path)) return;
        const { path } = at3;
        const headers = new Headers(init?.headers ?? req?.headers);
        const c = { method, ...at3, fresh: headers.get("x-bypass-read-cache") === "1", id: id2 };
        const sentAt = hooks.now();
        if (method === "GET") hooks.onSent(path, sentAt);
        if (id2) p.catch(() => safely(() => hooks.onLost(path, id2)));
        p.then(async (res) => {
          const doneAt = hooks.now();
          const sent2 = init?.body ?? await copy?.text();
          const text = res.ok ? await res.clone().text() : "";
          safely(() => finish(c, sentAt, doneAt, res.ok, () => text, sent2));
        }).catch(() => safely(() => {
          if (method === "GET") hooks.onFailed(path);
        }));
      });
      return p;
    };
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
    const undo = () => {
      on = false;
      if (X.open === ourOpen) X.open = open2;
      if (X.send === ourSend) X.send = send;
      if (X.setRequestHeader === ourHeader) X.setRequestHeader = setRequestHeader;
      if (win2.fetch === ourFetch) win2.fetch = gameFetch;
      if (win2.WebSocket === OurSocket) win2.WebSocket = GameSocket;
    };
    try {
      X.open = ourOpen;
      X.setRequestHeader = ourHeader;
      X.send = ourSend;
      win2.fetch = ourFetch;
      win2.WebSocket = OurSocket;
    } catch (e) {
      undo();
      throw e;
    }
    return undo;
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
    /** The shortest time between two copies of the list of help requests. The game told of a change to it 1,180 times in 20 hours (28 December 2026). Everything else is read at the first signal. */
    help: 5 * 6e4,
    /** A safety stop, set on 27 December 2026. The busiest hour of a live log came to about 100. */
    perHour: 120,
    /** With room for no more of a kind than this part of its own share (12 and 20 for signals), a list that just came waits this long before a signal has it read again. So no badge has to wait for the hour to pass. */
    crowded: [[0.4, 15 * 6e4], [0.67, 5 * 6e4]],
    /** One list of help requests every five minutes. */
    helpPerHour: 12,
    /** How many the planet table may use, so a large empire can't keep other badges waiting. Enough to read 16 places every 20 minutes. */
    tablePerHour: 48,
    /** What each kind of read is sure of in an hour. Another kind can't use it up, however busy it is. The rest is for whoever comes first. `passing`: ships and stocks at one place. */
    sure: { help: 12, action: 8, news: 30, base: 16, passing: 12, table: 12 },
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
  var HOUR3 = 36e5;
  var HELP = "allyHelp";
  var PRIORITY = { action: 0, time: 1, event: 2, start: 3, back: 4, table: 5 };
  var forTable = (r) => r === "table";
  var KINDS2 = ["news", "table", "action", "base", "passing"];
  var kindOf = (key2, r) => key2 === HELP ? "help" : r === "table" ? "table" : r === "action" ? "action" : r === "time" ? "news" : r === "event" ? "passing" : "base";
  var kindRead = ([, key2, k2]) => key2 === HELP ? "help" : KINDS2[k2] ?? "news";
  function readLogOf(raw2) {
    const r = raw2;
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
    /** When this tab last got each kind of data, from the game's own reads or ours. Another tab's read doesn't bring the data here. */
    mine = /* @__PURE__ */ new Map();
    stopped = false;
    taking = false;
    tab = Math.random().toString(36).slice(2, 7);
    /** Goes up when the player changes, so an answer meant for the last one is dropped. */
    visit = 0;
    d;
    constructor(d) {
      this.d = d;
    }
    want(w) {
      if (this.stopped || this.refused(w.key)) return;
      const have2 = this.d.copyFrom(w.key);
      if (have2 !== void 0 && have2 >= w.after) return;
      const wait = w.reason === "start" || forTable(w.reason) ? 0 : LIMITS.letGameGoFirst;
      const q = this.queue.get(w.key);
      const kinds2 = [.../* @__PURE__ */ new Set([...q?.kinds ?? [], kindOf(w.key, w.reason), ...(w.reason === "time" || w.reason === "event") && /^(place|energy|port):/.test(w.key) ? ["table"] : []])];
      if (q && kinds2.length > q.kinds.length) {
        q.kinds = kinds2;
        this.plan();
      }
      if (q && q.after >= w.after && PRIORITY[q.reason] <= PRIORITY[w.reason]) return;
      const next = { ...w, notBefore: this.d.now() + wait, order: q?.order ?? this.order++, kinds: kinds2 };
      if (q) {
        next.after = Math.max(q.after, w.after);
        if (PRIORITY[q.reason] < PRIORITY[w.reason]) next.reason = q.reason;
        next.notBefore = Math.min(q.notBefore, next.notBefore);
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
    /** A new copy came, from the game's own read, ours or another tab's. `sure`: the moment it is certain to be true for. A cached one that may be from before the change doesn't count. */
    got(key2, at3, sure) {
      const q = this.queue.get(key2);
      if (q && sure < at3 && sure < q.after) return;
      this.mine.set(key2, Math.max(at3, this.mine.get(key2) ?? -Infinity));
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
    /** The limits of the hour hold a badge's data back for more than a few minutes: when the last of it may go. Otherwise null. The planet table always takes its time. */
    heldUntil() {
      const now = this.d.now();
      this.refresh(now);
      const wait = [...this.queue.values()].filter((q) => !forTable(q.reason) && this.hourReady(q) > now).sort((a, b) => PRIORITY[a.reason] - PRIORITY[b.reason]);
      const at3 = Math.max(0, ...wait.map((q, i) => this.hourReady(q, i)));
      return at3 > now + 3 * 6e4 ? at3 : null;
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
      const ahead2 = ([t]) => t > now + 6e4;
      const own = other.reads.length && !other.reads.some(ahead2) ? this.log.reads.filter((r) => !ahead2(r)) : this.log.reads;
      const all = new Map([...own, ...other.reads].map((r) => [`${r[0]} ${r[1]} ${r[3] ?? ""}`, r]));
      const late = [...all.values()].filter(ahead2);
      const by = Math.max(...late.map((r) => r[0])) - (now - LIMITS.sameAddress);
      const fair = (p) => p.at <= now + 6e4 && p.until <= now + LIMITS.backoffMax + 6e4 ? p : { until: 0, count: 0, at: 0 };
      const [theirs, ours] = [fair(other.pause), fair(this.log.pause)];
      this.log = {
        reads: [...all.values()].map((r) => ahead2(r) ? [r[0] - by, r[1], r[2], r[3]] : r).filter(([t]) => t > now - HOUR3).sort((a, b) => a[0] - b[0]),
        pause: theirs.at > ours.at ? theirs : ours
      };
      if (late.length) this.d.saveLog(this.log);
    }
    readyAt(q) {
      let at3 = Math.max(
        q.notBefore,
        this.log.pause.until,
        this.fails.get(q.key)?.until ?? 0,
        this.hourReady(q),
        (this.mine.get(q.key) ?? -Infinity) + this.gap(q)
      );
      for (const [t, key2, table] of this.log.reads) at3 = Math.max(at3, t + (key2 === q.key ? LIMITS.sameAddress : table === 1 && forTable(q.reason) ? LIMITS.tableSpacing : LIMITS.spacing));
      return at3;
    }
    /** How long after the last copy this may be read again. */
    gap({ key: key2, reason, kinds: kinds2 }) {
      if (reason !== "event" && reason !== "time") return 0;
      if (key2 === HELP) return LIMITS.help;
      return LIMITS.crowded.find(([part]) => kinds2.every((k2) => this.roomFor(k2, Math.floor(LIMITS.sure[k2] * part)) > 0))?.[1] ?? 0;
    }
    /** When the hour has room for this read. A kind that had less than its own share may always go. After that, what the others are sure of must stay free, for the player's actions too. */
    hourReady({ kinds: kinds2 }, before = 0) {
      return Math.min(...kinds2.map((k2) => this.roomFor(k2, before)));
    }
    roomFor(kind, before = 0) {
      const used = { help: 0, action: 0, news: 0, base: 0, passing: 0, table: 0 };
      const reads = this.log.reads.filter(([t]) => t > this.d.now() - HOUR3);
      for (const r of reads) used[kindRead(r)]++;
      let all = reads.length + before;
      used[kind] += before;
      const kept2 = (k2) => k2 === kind || k2 === "help" && !this.d.keepsHelp() ? 0 : Math.max(0, LIMITS.sure[k2] - used[k2]);
      const full3 = () => all + (used[kind] < LIMITS.sure[kind] ? 0 : Object.keys(used).reduce((n, k2) => n + kept2(k2), 0)) >= LIMITS.perHour || kind === "help" && used.help >= LIMITS.helpPerHour || kind === "table" && used.table >= LIMITS.tablePerHour;
      let at3 = 0;
      for (const r of reads) {
        if (!full3()) break;
        all--;
        used[kindRead(r)]--;
        at3 = r[0] + HOUR3;
      }
      return at3;
    }
    plan() {
      this.d.clearTimer(this.timer);
      this.timer = null;
      if (this.stopped || this.flying || this.taking || !this.queue.size || !this.d.visible()) return;
      const now = this.d.now();
      this.refresh(now);
      let at3 = Infinity;
      for (const q of this.queue.values()) at3 = Math.min(at3, this.readyAt(q));
      this.timer = this.d.setTimer(() => void this.pump(), Math.max(0, at3 - now));
    }
    async pump() {
      this.timer = null;
      if (this.stopped || this.flying || this.taking || !this.d.visible()) return;
      this.taking = true;
      let q = null;
      try {
        q = this.d.alone ? await this.d.alone(() => this.take()) : this.take();
      } finally {
        this.taking = false;
      }
      if (!q) return this.plan();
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
    /** Chooses the next read and notes it for all tabs. null: none may go now. */
    take() {
      if (this.stopped || !this.d.visible()) return null;
      const now = this.d.now();
      this.refresh(now);
      for (const [k2, q2] of this.queue) {
        const have2 = this.d.copyFrom(k2);
        if (have2 !== void 0 && have2 >= q2.after || !this.d.stillNeeded(k2)) this.queue.delete(k2);
        else if (q2.notBefore <= now && this.d.gameIsReading(k2)) q2.notBefore = now + 1e3;
      }
      const ready = [...this.queue.values()].filter((q2) => this.readyAt(q2) <= now).sort((a, b) => PRIORITY[a.reason] - PRIORITY[b.reason] || a.order - b.order);
      const q = ready[0];
      if (!q) return null;
      this.queue.delete(q.key);
      this.flying = q;
      this.mine.set(q.key, now);
      const kind = q.kinds.find((k2) => this.roomFor(k2) <= now) ?? q.kinds[0];
      this.log.reads.push([now, q.key, Math.max(0, KINDS2.indexOf(kind)), this.tab]);
      this.d.saveLog(this.log);
      return q;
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
        if (!again) this.d.gone?.(q.key);
      } else {
        const ok = status >= 200 && status < 300;
        if (ok) {
          this.refusedHere.delete(q.key);
          if (pause.count) {
            this.log.pause = { until: 0, count: 0, at: now };
            this.d.saveLog(this.log);
          }
        }
        const have2 = this.d.copyFrom(q.key);
        if (ok && have2 !== void 0 && have2 >= q.after) this.fails.delete(q.key);
        else {
          this.mine.delete(q.key);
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
    building_queue_started: { reads: ["activity"] },
    shipyard_queue_started: { reads: ["activity"] },
    building_complete: { reads: ["activity"] },
    moon_building_complete: { reads: ["activity"] },
    outpost_building_complete: { reads: ["outposts"] },
    shipyard_complete: { reads: ["activity"], ships: true },
    moon_shipyard_complete: { reads: ["activity"], ships: true },
    research_complete: { reads: ["activity", "research", "missions", "patrol", "empire"], energy: true },
    production_rates_updated: { ships: true, energy: true },
    ally_help_updated: { reads: ["allyHelp"] },
    timers_accelerated: { reads: ["activity", "missions"] },
    new_message: { reads: ["msgCount"] },
    station_capture_digest: { reads: ["msgCount"] },
    wormhole_encounter_resolved: { reads: ["wormholeRuns"] },
    wormhole_run_completed: { reads: ["wormholeRuns", "unread", "missions", "contracts"], tabs: ["wormholes"] },
    survey_complete: { reads: ["unread", "missions"], tabs: ["surveyReports", "wormholes", "camps"] },
    investigation_complete: { reads: ["unread", "missions", "contracts"], tabs: ["surveyReports", "debris"] },
    expedition_complete: { reads: ["unread", "missions", "contracts"] },
    patrol_complete: { reads: ["missions", "patrol"] },
    patrol_hunt_discovery: { reads: ["missions"], tabs: ["camps"] },
    camp_scout_result: { reads: ["unread", "missions"], tabs: ["camps"] },
    garrison_arrived: { reads: ["missions"] },
    incoming_gift: { ships: true },
    market_order_filled: { ships: true },
    mining_pirate_raid: { reads: ["unread", "missions"] },
    artifact_activated: { reads: ["artifacts"], energy: true },
    artifact_expired: { reads: ["artifacts"], energy: true },
    artifact_study_complete: { reads: ["artifacts"] },
    xeno_survey_complete: { reads: ["xeno"] },
    rogue_base_update: { reads: ["bases"] },
    genesis_core_update: { reads: ["core"] },
    station_capture_alarm: { reads: ["alarms"] },
    station_captured: { reads: ["alarms"] },
    outpost_defense_arrived: { reads: ["outposts"] }
  };
  var POWER = /* @__PURE__ */ new Set(["energy_systems", "advanced_solar", "zero_point_energy"]);
  var NEWS = [
    [/g[eéê]n[eé]sis|генезис|创世/i, ["bases", "core"]],
    [/art[eéi]fa[ckt]?t|артефакт|τεχν|\besine|\beser\b|遗物/i, ["artifacts"]],
    // A field that ran out leaves its outpost to be moved.
    [/ast[eé]ro[iïί]d|asteroi[tz]|aszteroid|астеро|αστεροειδ|小行星/i, ["outposts"]],
    // One that arrived at a field that is gone, too.
    [/adrift|treibend|deriv|dérive|sodródik|drift|driver|ajelehtii|lebdi|başıboş|dryfuje|pluta|plava|παρασύρεται|дрейф|漂流/i, ["outposts"]]
  ];
  var newsIn = (subject) => NEWS.flatMap(([words2, keys]) => words2.test(subject) ? keys : []);
  var newsOf = (m) => [...newsIn(m.subject), ...m.kind === "crew" || m.kind === "module" ? ["leader"] : []];
  function effectOf(name, payload, power = () => void 0) {
    if (name === "fleet_update") return fleet2(String(payload?.type ?? ""), String(payload?.event ?? ""));
    const e = E[name];
    if (!e) return void 0;
    if (name === "research_complete") return power(payload) === false ? { reads: e.reads } : e;
    const kind = Number(payload?.moonId) ? "moon" : "planet";
    const id2 = Number(payload?.moonId) || Number(payload?.planetId);
    if (!id2 || /^artifact_/.test(name)) return e;
    const built = /building_complete$/.test(name) && payload.buildingKey ? { built: { key: String(payload.buildingKey), level: Number(payload.newLevel) || 0 } } : {};
    return { ...e, place: { kind, id: id2 }, ...built };
  }
  var CARRIES = /^(ally_help|collect|collect_moon|deliver|supply|transfer|relocate_outpost)$/;
  function fleet2(type2, event) {
    const reads = ["missions"];
    const tabs = [];
    if (event === "reports_created" || event === "arrived" && !CARRIES.test(type2)) reads.push("unread");
    if (type2.startsWith("wormhole")) {
      reads.push("wormholeRuns");
      tabs.push("wormholes");
    }
    if (type2.startsWith("xeno")) reads.push("xeno");
    if (type2.startsWith("rogue")) reads.push("bases");
    if (type2.startsWith("genesis_core")) reads.push("core");
    if (type2.includes("patrol")) reads.push("patrol");
    if (type2.includes("pirates") && event === "arrived" || event === "pirate_assault_complete") {
      reads.push("contracts");
      tabs.push("camps", "debris");
    }
    if (type2 === "collect_debris" || event === "debris_complete") tabs.push("debris");
    if (type2 === "collect_salvage") tabs.push("surveyReports");
    if (type2.startsWith("artifact_")) reads.push("artifacts");
    if (type2 === "ally_help") reads.push("allyHelp");
    if (type2 === "relocate_outpost") reads.push("outposts");
    return { reads, tabs };
  }

  // src/data/flown.ts
  var real = (l) => l.filter((m) => m.id > 0);
  function flown(before, now, own) {
    const out2 = { at: [], unknown: false, landed: [], types: [] };
    const was = new Map(real(before).map((m) => [m.id, m]));
    const is = new Map(real(now).map((m) => [m.id, m]));
    const home = (m, more = {}) => {
      if (m.from) out2.at.push({ kind: m.from.kind, id: m.from.id, ...more });
      else out2.unknown = true;
    };
    const there = ({ to, type: type2 }) => {
      if (to && own(to.kind, to.id)) out2.at.push({ kind: to.kind, id: to.id, .../transfer|garrison|deploy|station/.test(type2) ? {} : { stock: true } });
    };
    const types = /* @__PURE__ */ new Set();
    for (const [id2, m] of is) if (was.get(id2)?.status !== m.status) types.add(m.type);
    for (const [id2, m] of was) if (!is.has(id2)) types.add(m.type);
    out2.types = [...types];
    for (const [id2, m] of is) {
      if (m.type === "ally_help") continue;
      const old = was.get(id2);
      if (!old) home(m, { left: true });
      else if (old.status !== m.status && !m.recalled) {
        there(m);
        if (m.type === "relocate_outpost") out2.landed.push(id2);
      }
    }
    for (const [id2, m] of was) {
      if (is.has(id2) || m.type === "ally_help") continue;
      const onWayBack = m.status === "returning" || m.recalled;
      if (!onWayBack) there(m);
      if (m.type === "relocate_outpost") {
        if (!onWayBack) out2.landed.push(id2);
      } else if (onWayBack || !/transfer/.test(m.type)) home(m);
    }
    return out2;
  }

  // src/data/missed.ts
  var open = (now) => (x) => (x.ends ?? x.until ?? Infinity) > now;
  var ids = (l, now) => l.filter(open(now)).map((x) => `${x.id}`);
  var LINES = {
    activity: (l) => l.flatMap((p) => [p, ...p.moons].map((x) => `${x === p ? "p" : "m"}${x.id} ${[...x.build.items, ...x.yard.items].map((q) => `${q.key}>${q.target}`).sort().join(",")}`)),
    missions: (s) => [...s.missions.filter((m) => m.id > 0).map((m) => `${m.id} ${m.type} ${m.status}`), `slots ${s.maxSlots}`],
    outposts: (l) => l.map((o) => `${o.id} L${o.level}${o.busy ? " busy" : ""}${o.moving ? " moving" : ""}${o.drifting ? " drifting" : ""}${o.belt ? "" : " no belt"}`),
    routes: (l) => l.map((r) => `${r.id}`),
    camps: ids,
    wormholes: ids,
    debris: ids,
    contracts: ids,
    surveyWork: (l, now) => l.filter((s) => Math.max(s.open ?? 0, s.freight ?? 0) > now).map((s) => `${s.id}`),
    wormholeRuns: (l) => l.map((r) => `${r.id}${r.waiting ? " waiting" : ""}`),
    patrol: (p) => [`${p.used} of ${p.total}`],
    unread: (u) => Object.entries(u).map(([k2, n]) => `${k2} ${n}`),
    artifacts: (a) => [`active ${a.active}`, `studying ${a.studying.length}`, ...a.unknown.map((id2) => `unknown ${id2}`), ...a.spare.map((id2) => `spare ${id2}`)],
    bases: (b, now) => ids(b.open, now),
    core: (c, now) => [...c.signal ? ids([c.signal], now) : [], ...c.decision ? ids([c.decision], now).map((x) => `decision ${x}`) : []],
    xeno: (x, now) => [...x.unread.map((id2) => `report ${id2}`), ...x.site && open(now)(x.site) ? ["site"] : []],
    alarms: (l, now) => l.filter((x) => (x.at ?? Infinity) > now).map((x) => `${x.id}`),
    leader: (l) => l ? [`perks ${l.perks}`, `crew ${l.filled} of ${l.slots}`, l.idle ? "idle" : "away"] : []
  };
  var KEEP = 60;
  var LATE_MS = 15e3;
  var TWICE_MS = 10 * 6e4;
  var Missed = class {
    /** When something last told that a list changes. */
    toldAt = /* @__PURE__ */ new Map();
    waiting = [];
    from;
    d;
    constructor(d) {
      this.d = d;
      this.from = d.now();
    }
    /** Something said this list changed. */
    told(list5, at3 = this.d.now()) {
      this.toldAt.set(list5, Math.max(at3, this.toldAt.get(list5) ?? 0));
    }
    /** Signals may have been lost until now: a new player, a lost connection, sleep. What we hold can't show a gap in the signals. */
    restart() {
      this.from = this.d.now();
      this.waiting = [];
    }
    /** A new copy came in place of `old`. */
    came(list5, old, next) {
      const lines2 = LINES[list5];
      if (!lines2 || !old || sureAt(old) < this.from) return;
      const now = this.d.serverNow();
      const [a, b] = [lines2(old.data, now), lines2(next.data, now)];
      const change = [...b.filter((x) => !a.includes(x)).map((x) => `+${x}`), ...a.filter((x) => !b.includes(x)).map((x) => `-${x}`)];
      if (change.length) this.waiting.push({ list: list5, since: sureAt(old), change: change.slice(0, 6).join(" | ").slice(0, 200), at: this.d.now() });
    }
    /** Called now and then: saves what still nothing told of. */
    settle() {
      const now = this.d.now();
      const due = this.waiting.filter((w) => w.at + LATE_MS <= now);
      if (!due.length) return;
      this.waiting = this.waiting.filter((w) => w.at + LATE_MS > now);
      const real2 = due.filter((w) => (this.toldAt.get(w.list) ?? -Infinity) < w.since);
      if (!real2.length) return;
      const raw2 = this.d.read();
      const notes = { from: Number(raw2?.from) || now, n: raw2?.n && typeof raw2.n === "object" ? { ...raw2.n } : {}, rows: Array.isArray(raw2?.rows) ? raw2.rows : [] };
      for (const w of real2) {
        if (notes.rows.some(([t, l, c]) => l === w.list && c === w.change && Math.abs(w.at - t) < TWICE_MS)) continue;
        notes.n[w.list] = (Number(notes.n[w.list]) || 0) + 1;
        notes.rows.push([w.at, w.list, w.change]);
      }
      notes.rows = notes.rows.slice(-KEEP);
      this.d.write(notes);
    }
  };

  // src/help/shapes.ts
  var num = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  };
  var str = (v) => v === null || v === void 0 ? "" : String(v);
  var list = (v) => Array.isArray(v) ? v : [];
  var time = (v) => {
    const t = typeof v === "string" ? Date.parse(v) : NaN;
    return Number.isFinite(t) ? t : null;
  };
  function request(r) {
    const o = r.offer;
    const b = r.myBrigade;
    const kind = r.kind === "research" ? "research" : "building";
    return {
      id: num(r.id),
      kind,
      own: !!r.own,
      who: str(r.requester?.username),
      planet: r.planetId == null ? null : num(r.planetId),
      place: str(r.planetName),
      key: str(kind === "research" ? r.researchKey : r.buildingKey),
      level: num(r.targetLevel),
      ends: time(r.endsAt),
      paused: !!r.paused,
      brigades: num(r.brigadesOnSite) + num(r.brigadesInFlight),
      saved: num(r.reducedMs),
      full: !!r.capReached,
      cut: num(r.cutMs),
      sent: b ? { flying: b.status === "flying", arrives: time(b.arrivesAt) } : null,
      offer: o ? { from: num(o.sourcePlanetId), seconds: num(o.travelSeconds), fuel: num(o.fuelCost), fuelOk: !!o.fuelOk, inRange: !!o.inRange, first: o.arrivesFirst !== false } : null
    };
  }
  function pickHelp(j, source) {
    if (!Array.isArray(j?.requests)) return null;
    const s = j.sender;
    const next = j.helper?.next;
    return {
      alliance: j.inAlliance !== false,
      source,
      requests: j.requests.map(request),
      helped: num(j.helper?.count),
      next: next ? { rank: str(next.titleValue), left: num(next.left) } : null,
      tech: !!s?.hasTech,
      shuttles: list(s?.couriers).filter((c) => num(c.quantity) > 0).map((c) => ({ planet: num(c.planetId), name: str(c.name), count: num(c.quantity) })),
      slotFree: s?.slotsFree !== false,
      slotAt: time(s?.slotFreeAt)
    };
  }
  var pickRunning = (j) => list(j?.activeResearches).map((r) => ({
    id: num(r.id),
    key: str(r.key),
    name: str(r.name),
    planet: num(r.planetId),
    place: str(r.planetName),
    starts: time(r.startsAt),
    ends: time(r.endsAt),
    paused: r.status === "paused"
  }));
  function sentHelp(h2, id2, from, now) {
    const r = h2.requests.find((x) => x.id === id2);
    if (!r || r.sent) return h2;
    return {
      ...h2,
      requests: h2.requests.map((x) => x === r ? { ...x, brigades: x.brigades + 1, sent: { flying: true, arrives: now + (x.offer?.seconds ?? 0) * 1e3 } } : x),
      shuttles: h2.shuttles.map((s) => s.planet === from ? { ...s, count: s.count - 1 } : s).filter((s) => s.count > 0)
    };
  }
  var withoutNames = (h2) => ({ ...h2, nameless: true, requests: h2.requests.map((r) => ({ ...r, who: "", place: "" })) });

  // src/tables/shapes.ts
  var num2 = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  };
  var or = (v, d) => v === null || v === void 0 || !Number.isFinite(Number(v)) ? d : Number(v);
  var str2 = (v) => v === null || v === void 0 ? "" : String(v);
  var list2 = (v) => Array.isArray(v) ? v : [];
  var time2 = (v) => {
    const t = typeof v === "string" ? Date.parse(v) : typeof v === "number" ? v : NaN;
    return Number.isFinite(t) ? t : null;
  };
  var camel = (k2) => k2.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
  var resOf = (k2) => {
    const c = camel(str2(k2));
    return RES.includes(c) ? c : null;
  };
  function amounts(o) {
    const out2 = {};
    if (o && typeof o === "object") for (const [k2, v] of Object.entries(o)) {
      const r = resOf(k2);
      if (r && num2(v) > 0) out2[r] = num2(v);
    }
    return out2;
  }
  var four = (o, prefix) => amounts({ ore: o?.[`${prefix}Ore`], silicates: o?.[`${prefix}Silicates`], hydrogen: o?.[`${prefix}Hydrogen`], alloys: o?.[`${prefix}Alloys`] });
  var need = (r) => ({ type: str2(r?.type), key: str2(r?.key), level: or(r?.level, 1), zones: list2(r?.zones).map(str2) });
  var refund = (r) => r && typeof r === "object" ? { target: num2(r.targetLevel), time: num2(r.timeSeconds), back: amounts(r.refund) } : null;
  function definition(d) {
    const uses = [];
    for (const n of ["", "2"]) {
      const r = resOf(d[`consumptionResource${n}`]);
      if (r && num2(d[`consumptionPerLevel${n}`]) > 0) uses.push([r, num2(d[`consumptionPerLevel${n}`])]);
    }
    return {
      id: num2(d.id),
      key: str2(d.key),
      name: str2(d.name),
      text: str2(d.description),
      category: str2(d.category),
      maxLevel: num2(d.maxLevel),
      base: four(d, "baseCost"),
      costFactor: or(d.costFactor, 1),
      doubleAfter: num2(d.costDoubleAfter),
      highFactor: or(d.highLevelFactor, 1.5),
      alloysFrom: or(d.alloysFromLevel, 1),
      time: num2(d.baseBuildTime),
      timeFactor: or(d.buildTimeFactor, 1),
      energy: num2(d.energyPerLevel),
      output: num2(d.productionPerLevel),
      outputRes: resOf(d.productionResource),
      storage: num2(d.storagePerLevel),
      storageAll: d.storageResource === "all",
      people: num2(d.populationPerLevel),
      growth: num2(d.populationGrowthPerLevel),
      uses,
      needs: list2(d.requirements).map(need),
      met: d.requirementsMet !== false,
      disabled: str2(d.disabledReason)
    };
  }
  function building(b) {
    const levels = list2(b.queueLevels).map((l) => ({ id: num2(l.queueId), target: num2(l.targetLevel), ends: time2(l.endsAt), status: str2(l.status) }));
    const level = num2(b.level);
    return {
      id: num2(b.id),
      def: definition(b.definition),
      level,
      next: or(b.nextLevel, level + 1),
      upgrading: !!b.isUpgrading,
      fixing: b.queueKind === "repair",
      pending: b.queueStatus === "pending" || levels.some((l) => l.status === "pending"),
      repairing: b.queueKind === "repair" || ["pending", "in_progress", "paused"].includes(str2(b.repairQueueStatus)) || !!b.defenseRepair,
      hitByPlayer: !!b.pvpEconomicDamagedAt,
      paused: !!b.pvpUpgradePaused,
      arc: !!b.arkLocked,
      pinned: !!b.workersPinned,
      safeUntil: time2(b.pvpEconomicLevelLossEligibleAt),
      saved: !!b.pvpEconomicRepairProtectsLevel,
      repair: b.defenseRepair ? { damage: num2(b.defenseRepair.damagePercent), paid: num2(b.defenseRepair.remainingPercent), running: !!b.defenseRepair.running, starts: time2(b.defenseRepair.startsAt), ends: time2(b.defenseRepair.endsAt) } : null,
      power: powerOf("planet", str2(b.definition.key), b.powerLevel),
      damage: num2(b.damagePercent),
      started: time2(b.upgradeStartedAt),
      levels,
      workers: num2(b.assignedWorkers),
      cost: b.previewUpgradeCost ? amounts(b.previewUpgradeCost) : null,
      time: b.previewBuildTimeSeconds == null ? null : num2(b.previewBuildTimeSeconds),
      one: refund(b.demolishPreview?.oneLevel),
      all: refund(b.demolishPreview?.allLevels)
    };
  }
  function timesOf(r, v) {
    if (v.workers == null) return num2(v.base) > 0 && num2(v.gross) > 0 ? num2(v.gross) / num2(v.base) : 1;
    const plus = RARE.has(r) ? (1 + num2(v.research)) * (1 + num2(v.race)) : num2(v.workers) * (1 + ["research", "race", "planetType", "temperature", "zone", "station"].reduce((n, k2) => n + num2(v[k2]), 0));
    return plus * or(v.artifact, 1) * or(v.energy, 1);
  }
  function pickPlanet(j) {
    const p = j?.planet;
    const all = j?.buildings ?? p?.buildings;
    if (!p || !Array.isArray(all) || !all.some((b) => b?.definition?.id != null)) return null;
    const buildings = all.filter((b) => b?.definition?.id != null).map(building);
    const e = j.resourceSnapshot?.energy;
    const makes = {};
    for (const [k2, v] of Object.entries(j.productionBreakdown?.breakdown ?? {})) {
      const r = resOf(k2);
      if (r && v) makes[r] = { times: timesOf(r, v), uses: or(v.energy, 1) };
    }
    const power = {};
    for (const [k2, v] of Object.entries(j.productionBreakdown?.energyProducers ?? {})) if (v) power[num2(v.id ?? v.buildingId ?? k2)] = { raw: num2(v.rawBase), final: num2(v.final) };
    const population = Math.floor(num2(p.population));
    return {
      id: num2(p.id),
      name: str2(p.name),
      type: str2(p.planetType),
      zone: str2(j.systemInfo?.securityZone ?? j.productionBreakdown?.securityZone ?? p.securityZone),
      used: or(p.usedBuildingSlots ?? j.usedBuildingSlots, 0),
      max: or(p.maxBuildingSlots ?? j.maxBuildingSlots, 0),
      queued: num2(j.buildQueueCount ?? p.buildQueueCount),
      queueMax: or(j.buildQueueMax ?? p.buildQueueMax, 1),
      speed: or(j.buildSpeedMult ?? p.buildSpeedMult, 1),
      population,
      free: Math.max(0, population - buildings.reduce((n, b) => n + b.workers, 0)),
      energy: Math.round(num2(e?.produced ?? p.energyProduced) - num2(e?.consumed ?? p.energyConsumed)),
      makes,
      room: { storage: num2(p.oreStorage), people: num2(p.maxPopulation), growth: num2(p.populationGrowthRate) },
      power,
      buildings
    };
  }
  var order = (o) => ({
    id: num2(o.id),
    key: str2(o.shipKey ?? o.key),
    name: str2(o.shipName ?? o.name ?? o.shipKey),
    quantity: or(o.quantity, 1),
    done: num2(o.completed),
    status: str2(o.status),
    kind: o.isRepair ? "repair" : str2(o.operation) || "build",
    starts: time2(o.startsAt),
    ends: time2(o.endsAt),
    units: num2(o.progressUnits),
    at: time2(o.progressAt)
  });
  function mines(s) {
    const own = MINING[str2(s.key)] ?? {};
    return Object.keys(FIELDS).filter((f) => own[f]).map((f) => {
      const base = or(s.baseMiningRates?.[f], own[f]);
      return { field: FIELDS[f], base, n: or(s.effectiveMiningRates?.[f], base) };
    });
  }
  var FIELDS = { ore: "Ore Belt", ice: "Ice Field", gas: "Gas Cloud", quantum: "Quantum Cluster", plasma: "Plasma Nebula", dark: "Dark Matter Rift" };
  var MINING = { miner: { ore: 40, plasma: 15 }, gas_collector: { gas: 15, quantum: 3 }, ice_drill: { ice: 20, dark: 3 }, excavator: { ore: 40, ice: 8, gas: 13, plasma: 24 }, freighter: { ore: 12 }, salvaged_freighter: { ore: 12 } };
  function ship(s) {
    return {
      id: num2(s.id),
      key: str2(s.key),
      name: str2(s.name),
      text: str2(s.description),
      group: str2(s.shipClass),
      size: str2(s.shipSize) || "small",
      order: num2(s.sortOrder),
      cost: { ...four(s, "cost"), ...amounts(s.rareCosts) },
      time: num2(s.buildTime),
      crew: num2(s.populationCost),
      hp: num2(s.effectiveHp ?? s.hp),
      shield: num2(s.effectiveShieldHp ?? s.shieldHp),
      attack: num2(s.effectiveAttack ?? s.attack),
      speed: num2(s.displaySpeed ?? s.effectiveSpeed ?? s.speed),
      cargo: num2(s.effectiveCargoCapacity ?? s.cargoCapacity),
      base: { hp: num2(s.hp), shield: num2(s.shieldHp), attack: num2(s.attack), speed: num2(s.speed), cargo: num2(s.cargoCapacity) },
      mines: mines(s),
      hold: num2(s.effectiveMiningCargoCapacity ?? s.miningCargoCapacity),
      weapon: str2(s.weaponType),
      armor: str2(s.armorType),
      open: s.available !== false,
      yardMet: s.shipyardMet !== false,
      researchMet: s.researchMet !== false,
      yardLevel: num2(s.requiredShipyardLevel),
      yardName: str2(s.shipyardName),
      needNames: list2(s.requirementNames).map((n) => str2(n?.name ?? n)),
      needs: list2(s.requirements).map(need),
      repair: amounts(s.repairCostPerUnit)
    };
  }
  function pickYard(j) {
    if (!Array.isArray(j?.ships)) return null;
    const lane = j.repairShipLane ?? {};
    return {
      ships: j.ships.map(ship),
      light: list2(j.planetaryQueueAll).map(order),
      heavy: list2(j.orbitalQueueAll).map(order),
      lane: list2(j.repairShipQueueAll).map(order),
      max: or(j.maxQueueSize, 1),
      speed: [or(j.shipSpeedMult, 1), or(j.orbitalShipSpeedMult, 1)],
      repairSpeed: [or(j.shipRepairSpeedMult, 1), or(j.orbitalShipRepairSpeedMult, 1)],
      scrapSpeed: [or(j.shipScrapSpeedMult, 1), or(j.orbitalShipScrapSpeedMult, 1)],
      repairOpen: [!!j.shipyardRepairOpen?.planetary, !!j.shipyardRepairOpen?.orbital],
      repairShips: { free: num2(lane.freeShips), busy: !!lane.busy, queued: num2(lane.queued), max: or(lane.maxQueueSize, 1) }
    };
  }
  function pickHere(j) {
    if (!Array.isArray(j?.fleet)) return null;
    return { ships: j.fleet.map((f) => ({ id: num2(f.shipDefId ?? f.definition?.id), key: str2(f.definition?.key ?? f.shipKey), name: str2(f.definition?.name ?? f.shipName), quantity: num2(f.quantity), damaged: num2(f.damagedQuantity) })) };
  }
  var running = (r) => ({ id: num2(r.id), key: str2(r.key), name: str2(r.name), status: str2(r.status), pause: str2(r.pauseReason), starts: time2(r.startsAt), ends: time2(r.endsAt), planet: num2(r.planetId), planetName: str2(r.planetName) });
  function pickResearch(j) {
    if (!Array.isArray(j?.research) || !j.research.some((r) => r?.id != null)) return null;
    const active = list2(j.activeResearches).length ? list2(j.activeResearches) : j.activeResearch ? [j.activeResearch] : [];
    return {
      techs: j.research.filter((r) => r?.id != null).map((r) => ({
        id: num2(r.id),
        key: str2(r.key),
        name: str2(r.name),
        text: str2(r.description),
        era: num2(r.era),
        branch: str2(r.branch),
        category: str2(r.category),
        maxLevel: or(r.maxLevel, 1),
        lab: num2(r.requiredLabLevel),
        needs: list2(r.requirements).map(need),
        status: str2(r.status),
        eraOpen: r.eraUnlocked !== false,
        level: num2(r.level),
        effects: list2(r.effects).map((e) => ({ type: str2(e.type), value: num2(e.value), resource: str2(e.resource), building: str2(e.buildingKey), ship: str2(e.shipKey), feature: str2(e.feature), slots: num2(e.slots) })),
        done: r.status === "completed" && (!!r.isMaxed || or(r.maxLevel, 1) <= 1),
        cost: { ...four(r, "nextCost"), ...amounts(r.nextRareCosts) },
        time: num2(r.nextResearchTime)
      })),
      running: active.map(running),
      arcHidden: !!j.s0RiftClosed,
      speed: or(j.researchSpeedMult, 1),
      fragBonus: num2(j.precursorFragmentEffectBonus),
      fragMult: num2(j.precursorFragmentEffectMultiplierBonus)
    };
  }
  var pickPlan = (j) => Array.isArray(j) ? j.map((x) => [num2(x?.researchDefId), num2(x?.targetLevel), num2(x?.id)]).filter(([id2]) => id2 > 0) : null;
  function pickJobs(j) {
    if (!Array.isArray(j?.jobs)) return null;
    return {
      alliance: !!j.inAlliance,
      jobs: j.jobs.map((x) => ({
        key: str2(x.jobKey),
        level: num2(x.targetLevel),
        building: x.kind === "building" ? num2(x.buildingDefId) : null,
        planet: x.planetId == null ? null : num2(x.planetId),
        research: x.kind === "research" ? num2(x.researchDefId) : null,
        asked: !!x.requested,
        coming: num2(x.brigadesInFlight),
        there: num2(x.brigadesOnSite),
        full: !!x.capReached,
        saved: num2(x.reducedMs)
      }))
    };
  }

  // src/data/facts.ts
  var num3 = (v) => Number(v) || 0;
  function easiestLab(research2) {
    const by = new Map(research2.map((r) => [r.key, r]));
    const has4 = (key2) => {
      const r = by.get(key2);
      return r && (r.status === "completed" || num3(r.level) >= 1) ? num3(r.level) : 0;
    };
    const labs = research2.filter((r) => r.key !== "ark" && r.status !== "in_progress" && r.status !== "paused" && r.eraUnlocked !== false && !(r.status === "completed" && (r.isMaxed || num3(r.maxLevel ?? 1) <= 1)) && (Array.isArray(r.requirements) ? r.requirements : []).every((n) => n?.type !== "research" || has4(n.key) >= num3(n.level ?? 1))).map((r) => num3(r.requiredLabLevel));
    return labs.length ? Math.min(...labs) : null;
  }
  var ROLES = ["ace_pilot", "attack_officer", "auxiliary_engineer", "chief_systems_engineer", "computation_master", "defense_officer", "fleet_coordinator", "planetary_advisor", "planetary_engineer", "scan_master", "shipboard_advisor"];
  var PER_ROLE = 2;
  function crewFits(modules) {
    const crew = modules.map((m) => ({ key: String(m?.key ?? ""), on: !!m?.equipped, slot: String(m?.slot ?? "") })).map((m) => ({ ...m, role: ROLES.find((r) => m.key.startsWith(`${r}_`)) ?? (/^crew(_|$)/.test(m.slot) ? m.key : "") })).filter((m) => m.role);
    const aboard = new Set(crew.filter((m) => m.on).map((m) => m.key));
    const count3 = /* @__PURE__ */ new Map();
    for (const m of crew) if (m.on) count3.set(m.role, (count3.get(m.role) ?? 0) + 1);
    let n = 0;
    for (const m of crew) {
      if (aboard.has(m.key) || (count3.get(m.role) ?? 0) >= PER_ROLE) continue;
      aboard.add(m.key);
      count3.set(m.role, (count3.get(m.role) ?? 0) + 1);
      n++;
    }
    return n;
  }

  // src/data/routes.ts
  var num4 = (v) => typeof v === "number" && Number.isFinite(v) ? v : Number(v) || 0;
  var time3 = (v) => {
    if (typeof v !== "string" && typeof v !== "number") return void 0;
    const t = typeof v === "number" ? v : Date.parse(v);
    return Number.isFinite(t) ? t : void 0;
  };
  var list3 = (v) => Array.isArray(v) ? v : [];
  var full2 = (what, id2, data) => data ? [{ key: `full:${what}:${id2}`, data }] : [];
  var port = (kind, id2, j) => {
    const h2 = pickHere(j);
    return h2 ? [{ key: `port:${kind}:${id2}`, data: h2.ships.map((s) => ({ key: s.key, def: s.id, name: s.name, qty: s.quantity, damaged: s.damaged })) }] : [];
  };
  var ONE_IS_ENOUGH = /* @__PURE__ */ new Set(["molecular_assembler", "dyson_sphere", "quantum_nexus", "diplomatic_embassy"]);
  var snake = (k2) => k2.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
  var camel2 = (k2) => k2.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
  var one = (name, data, serverAt) => [{ key: name, data, ...serverAt !== void 0 ? { serverAt } : {} }];
  function queue(single, many2, used) {
    const rows2 = list3(many2).length ? list3(many2) : single ? [single] : [];
    return {
      items: rows2.map((r) => ({
        key: String(r?.key ?? ""),
        target: num4(r?.targetLevel),
        ends: time3(r?.endsAt) ?? null,
        op: String(r?.operation ?? ""),
        id: num4(r?.id),
        name: String(r?.name ?? ""),
        starts: time3(r?.startsAt) ?? null,
        on: r?.status === "in_progress"
      })),
      used: num4(used?.used)
    };
  }
  function colony(p) {
    return {
      id: num4(p.planetId),
      name: String(p.planetName ?? ""),
      build: queue(p.buildingQueue, p.buildingQueues, p.buildQueue),
      yard: queue(p.shipyardQueue, p.shipyardQueues, null),
      ..."research" in p ? { researchEnds: p.research ? time3(p.research.endsAt) ?? Number.MAX_SAFE_INTEGER : null, research: p.research ? { key: String(p.research.key ?? ""), level: num4(p.research.targetLevel) } : null } : {},
      moons: list3(p.moons).map((m) => ({
        id: num4(m.id),
        name: String(m.name ?? ""),
        build: queue(m.buildingQueue, m.buildingQueues, m.buildQueue),
        yard: queue(m.shipyardQueue, m.shipyardQueues, null)
      }))
    };
  }
  function snapshotPieces(json) {
    const out2 = [];
    for (const s of [json?.resourceSnapshot, ...list3(json?.resourceSnapshots)]) {
      const kind = s?.locationType;
      if (!s || !s.resources || !s.storage || kind !== "planet" && kind !== "moon" && kind !== "outpost") continue;
      const serverAt = time3(s.serverNow);
      const asOf = time3(s.resourcesUpdatedAt) ?? serverAt;
      if (asOf === void 0) continue;
      const mult = s.productionMultiplier == null ? 1 : Math.max(0, num4(s.productionMultiplier));
      const stock = { kind, id: num4(s.locationId), asOf, amount: {}, rate: {}, cap: {} };
      for (const r of RES) {
        if (s.resources[r] == null) continue;
        stock.amount[r] = num4(s.resources[r]);
        stock.rate[r] = num4(s.productionRates?.[r]) * mult;
        const cap = s.storage[r] ?? (RARE.has(r) ? s.storage.rare : void 0);
        if (cap != null) stock.cap[r] = num4(cap);
      }
      out2.push({ key: `stock:${kind}:${stock.id}`, data: stock, ...serverAt !== void 0 ? { serverAt } : {}, ...s.revision != null ? { revision: num4(s.revision) } : {} });
    }
    return out2;
  }
  function energyPiece(json) {
    const s = json?.resourceSnapshot;
    if (!s?.energy || s.locationType !== "planet" && s.locationType !== "moon") return [];
    const serverAt = time3(s.serverNow);
    const d = { kind: s.locationType, id: num4(s.locationId), produced: num4(s.energy.produced), used: num4(s.energy.consumed) };
    return [{ key: `energy:${d.kind}:${d.id}`, data: d, ...serverAt !== void 0 ? { serverAt } : {} }];
  }
  function placePieces(json, kind, id2) {
    const p = json?.[kind] ?? json;
    const list_ = p?.buildings ?? json?.buildings;
    if (!p || !Array.isArray(list_)) return [];
    const e = json?.resourceSnapshot?.energy;
    if (!e && p.energyProduced == null) return [];
    const power = {};
    const uses = {};
    const times2 = {};
    for (const [k2, v] of Object.entries(json?.productionBreakdown?.energyProducers ?? {})) if (num4(v?.rawBase) > 0 && v.final != null) times2[num4(v.id ?? v.buildingId ?? k2)] = Math.round(num4(v.final) / num4(v.rawBase) * 1e3) / 1e3;
    let damaged3 = 0;
    const hurt = [];
    let lab = 0;
    let arc = false;
    let yard = false;
    let dock = false;
    const only = [];
    for (const b of list_) {
      const def = b.definition ?? b;
      const k2 = String(def.key ?? b.key ?? b.buildingKey);
      if (ONE_IS_ENOUGH.has(def.key) && (num4(b.level) > 0 || b.isUpgrading || list3(b.queueLevels).length)) only.push(def.key);
      if (num4(b.level) > 0) {
        if (k2 === "research_lab") {
          lab = num4(b.level);
          arc = !!b.arkLocked;
        }
        if (k2 === "p_shipyard" || k2 === "orbital_shipyard") yard = true;
        if (k2 === "orbital_dock") dock = true;
      }
      const per = num4(def.energyPerLevel ?? b.energyPerLevel);
      if (per > 0) {
        const own = times2[num4(b.id)];
        const plant = [num4(b.level), per, num4(b.definition?.id ?? b.id)];
        power[k2] = own === void 0 ? plant : [plant[0], plant[1], plant[2], own];
      }
      if (per < 0) uses[k2] = [num4(b.level), per, powerOf(kind, k2, b.powerLevel)];
      const repairing = ["pending", "in_progress", "paused"].includes(String(b.repairQueueStatus)) || b.queueKind === "repair" || !!b.defenseRepair;
      if (num4(b.damagePercent) > 0 && !repairing) {
        if (repairsAnytime(k2, !!b.pvpEconomicDamagedAt)) damaged3++;
        else hurt.push(k2);
      }
    }
    const d = { kind, id: id2, name: String(p.name ?? ""), produced: num4(e?.produced ?? p.energyProduced), used: num4(e?.consumed ?? p.energyConsumed), damaged: damaged3, hurt, power, uses, lab: lab > 0, labLevel: lab, arc, yard, dock, one: only };
    const serverAt = time3(json?.resourceSnapshot?.serverNow);
    return [{ key: `place:${kind}:${id2}`, data: d, ...serverAt !== void 0 ? { serverAt } : {} }];
  }
  function empireStock(kind, row4, asOf) {
    const mult = row4.productionMultiplier == null ? 1 : Math.max(0, num4(row4.productionMultiplier));
    const stock = { kind, id: num4(row4.id), name: String(row4.name ?? ""), asOf, amount: {}, rate: {}, cap: {} };
    for (const r of RES) {
      if (row4[r] == null) continue;
      stock.amount[r] = num4(row4[r]);
      stock.rate[r] = num4(row4[`${r}Rate`]) * mult;
      const cap = RARE.has(r) ? row4.rareResourceStorage ?? row4.rareStorage : row4[`${r}Storage`] ?? row4.storage ?? row4.basicStorage;
      if (cap != null) stock.cap[r] = num4(cap);
    }
    return { key: `stock:${kind}:${stock.id}`, data: stock, serverAt: asOf };
  }
  function anyLoss(v) {
    if (Array.isArray(v)) return v.some((r) => r && typeof r === "object" ? num4(r.lost ?? r.destroyed ?? r.quantity ?? 1) > 0 : !!r);
    if (v && typeof v === "object") return Object.entries(v).some(([k2, x]) => !k2.startsWith("_") && num4(x) > 0);
    return false;
  }
  var reports2 = (alert, when2 = () => true) => (json, name) => one(name, list3(json?.reports).filter((r) => !r.isRead && when2(r)).map((r) => ({ id: num4(r.id), alert: alert(r) })));
  var surveyReports = reports2((r) => anyLoss(r.shipsLost));
  var pirateReports = reports2((r) => r.outcome != null && r.outcome !== "attacker_won" || anyLoss(r.attackerLosses) || anyLoss(r.shipsLost) || anyLoss(r.cargoLost) || anyLoss(r.cargoStolen));
  var miningReports = reports2((r) => r.reportType !== "delivery" && (r.combatOutcome != null && r.combatOutcome !== "defender_won" || anyLoss(r.shipsLost) || anyLoss(r.cargoStolen)));
  var battleReports = reports2((r) => !(r.defenderId == null && r.planetId == null && r.moonId == null));
  function leaderPart(j) {
    const v = j?.vessel;
    return {
      ...v && typeof v === "object" ? {
        perks: num4(v.unspentTalentPoints),
        slots: 1 + Math.floor(num4(v.level)),
        idle: v.status === "ready" && !v.assignedMissionId && !v.travelEndsAt && !v.recoveryEndsAt,
        mission: v.assignedMissionId == null ? void 0 : num4(v.assignedMissionId),
        back: Math.max(time3(v.travelEndsAt) ?? 0, time3(v.recoveryEndsAt) ?? 0) || void 0
      } : {},
      ...Array.isArray(j?.modules) ? { filled: j.modules.filter((m) => /^crew_[1-9]\d*$/.test(String(m.slot)) && m.equipped).length, fits: crewFits(j.modules) } : {}
    };
  }
  var placeOf = (m, side) => {
    for (const [kind, name] of [["moon", "Moon"], ["outpost", "Outpost"], ["station", "Station"], ["planet", "Planet"]]) {
      const id2 = num4(m[`${side}${name}Id`]);
      if (id2) return { kind, id: id2, name: String(m[`${side}${name}Name`] ?? "") };
    }
    return void 0;
  };
  function pickMission(m) {
    const p = m.raidParams ?? {};
    const out2 = {
      id: num4(m.id),
      type: String(m.missionType),
      status: String(m.status),
      route: m.logisticsRouteId != null,
      ships: list3(m.fleetComposition).map((s) => ({ key: String(s.shipKey ?? ""), qty: num4(s.quantity) }))
    };
    const hurt = list3(m.fleetComposition).reduce((n, s) => n + num4(s.damagedQuantity), 0);
    if (hurt > 0) out2.damaged = hurt;
    if (p.campId != null) out2.camp = num4(p.campId);
    if (p.reportId != null) out2.report = num4(p.reportId);
    if (p.debrisId != null) out2.debris = num4(p.debrisId);
    if (p.wormholeId != null) out2.wormhole = num4(p.wormholeId);
    const began = time3(m.departsAt);
    if (began !== void 0) out2.leftAt = began;
    const a = time3(m.arrivesAt);
    if (a !== void 0) out2.arrivesAt = a;
    const r = time3(m.returnArrivesAt);
    if (r !== void 0) out2.returnsAt = r;
    if (/^artifact_/.test(out2.type)) out2.artifacts = (Array.isArray(m.cargo?.artifactIds) ? m.cargo.artifactIds : [m.cargo?.artifactId]).map(num4).filter(Boolean);
    const from = placeOf(m, "source");
    if (from) out2.from = from;
    const to = placeOf(m, "target");
    if (to) out2.to = to;
    const cargo = pickCargo(m.cargo);
    if (cargo) out2.cargo = cargo;
    const left = time3(m.returnDepartsAt);
    if (left !== void 0 && !p.continuousCollection) out2.homeAt = left;
    if (left !== void 0 && a !== void 0 && left < a) out2.recalled = true;
    return out2;
  }
  function pickCargo(cargo) {
    const out2 = {};
    for (const r of RES) {
      const n = Math.floor(num4(cargo?.[snake(r)] ?? cargo?.[r]));
      if (n > 0) out2[r] = n;
    }
    return Object.keys(out2).length ? out2 : void 0;
  }
  var ROUTES = [
    { name: "me", path: /^auth\/me$/, read: "auth/me", pick: (j) => {
      const u = j?.user ?? j;
      return u?.id == null ? [] : one("me", { id: num4(u.id), commandCenter: u.commandCenterActive !== false, artifactSlots: ARTIFACT_SLOTS + Math.max(0, Math.floor(num4(u.activeLeaderBonuses?.activeArtifactSlots))) });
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
        const at3 = time3(j?.serverNow);
        if (at3 === void 0) return [];
        return [
          ...one("empire", true, at3),
          ...list3(j.planets).map((r) => empireStock("planet", r, at3)),
          ...list3(j.moons).map((r) => empireStock("moon", r, at3)),
          ...list3(j.outposts).map((r) => empireStock("outpost", r, at3))
        ];
      }
    },
    {
      name: "ships",
      path: /^command-center\/fleet-overview$/,
      read: "command-center/fleet-overview",
      pick: (j) => Array.isArray(j?.locations) ? one("ships", j.locations.map((l) => ({
        kind: String(l.type),
        id: num4(l.id),
        name: String(l.name ?? ""),
        ships: list3(l.ships).map((s) => ({ key: String(s.shipKey), def: num4(s.shipDefId), name: String(s.shipName ?? s.shipKey), qty: num4(s.quantity), damaged: num4(s.damagedQuantity) }))
      })), time3(j.generatedAt)) : []
    },
    {
      name: "missions",
      path: /^fleet\/missions$/,
      read: "fleet/missions",
      pick: (j) => {
        if (!Array.isArray(j?.missions)) return [];
        const data = {
          maxSlots: num4(j.maxFleetSlots),
          missions: j.missions.map(pickMission)
        };
        return one("missions", data);
      }
    },
    {
      name: "outposts",
      path: /^outposts$/,
      read: "outposts",
      pick: (j) => Array.isArray(j?.outposts) ? [...one("outposts", j.outposts.map((o) => ({
        id: num4(o.id),
        name: String(o.name ?? ""),
        level: num4(o.level),
        busy: !!o.isConstructing || o.constructionType != null,
        constructing: !!o.isConstructing,
        builtAt: time3(o.constructionEndsAt),
        moving: !!o.isRelocating,
        drifting: !!o.isDrifting,
        ...o.asteroidField?.fieldType ? { belt: String(o.asteroidField.fieldType) } : {},
        ...typeof o.systemX === "number" && typeof o.systemY === "number" ? { x: o.systemX, y: o.systemY } : {},
        remaining: o.asteroidField ? num4(o.asteroidField.remainingResources) : null
      }))), ...snapshotPieces(j)] : []
    },
    { name: "planet", path: /^planets\/(\d+)$/, pick: (j, m) => [...snapshotPieces(j), ...energyPiece(j), ...placePieces(j, "planet", num4(m[1])), ...full2("planet", num4(m[1]), pickPlanet(j))] },
    { name: "planetSmall", path: /^planets\/(\d+)\/(resource-snapshot|fleet)$/, pick: (j, m) => [...snapshotPieces(j), ...energyPiece(j), ...m[2] === "fleet" ? [...port("planet", num4(m[1]), j), ...full2("fleet", num4(m[1]), pickHere(j))] : []] },
    { name: "yard", path: /^planets\/(\d+)\/shipyard$/, pick: (j, m) => {
      const y = pickYard(j);
      return [...y?.ships.length ? one("heavy", y.ships.filter((s) => s.size === "large").map((s) => s.key)) : [], ...full2("yard", num4(m[1]), y)];
    } },
    { name: "jobs", path: /^ally-help\/my-jobs$/, read: "ally-help/my-jobs", pick: (j) => {
      const d = pickJobs(j);
      return d ? one("jobs", d) : [];
    } },
    { name: "allyHelp", path: /^ally-help$/, read: "ally-help", pick: (j, _m, query) => {
      const d = pickHelp(j, num4(new URLSearchParams(query).get("sourcePlanetId")) || null);
      return d ? [{ key: "allyHelp", data: d, last: true }] : [];
    } },
    { name: "moon", path: /^moons\/(\d+)$/, pick: (j, m) => [...snapshotPieces(j), ...energyPiece(j), ...placePieces(j, "moon", num4(m[1]))] },
    { name: "moonSmall", path: /^moons\/(\d+)\/fleet$/, pick: (j, m) => [...snapshotPieces(j), ...energyPiece(j), ...port("moon", num4(m[1]), j)] },
    {
      name: "incoming",
      path: /^fleet\/incoming$/,
      pick: (j) => Array.isArray(j?.incoming) ? one("incoming", j.incoming.flatMap((f) => {
        const at3 = time3(f.arrivesAt);
        const kind = String(f.targetType ?? (f.targetPlanetId != null ? "planet" : f.targetMoonId != null ? "moon" : ""));
        const id2 = num4(f.targetPlanetId ?? f.targetMoonId ?? f.targetId);
        return at3 !== void 0 && id2 ? [{ kind, id: id2, at: at3 }] : [];
      })) : []
    },
    { name: "msgCount", path: /^messages\/unread-count$/, read: "messages/unread-count", pick: (j) => j?.count == null ? [] : one("msgCount", { total: num4(j.count), system: num4(j.systemCount), player: num4(j.playerCount ?? num4(j.count) - num4(j.systemCount)) }) },
    { name: "msgSystem", path: /^messages\/system$/, read: "messages/system?page=1", pick: (j) => Array.isArray(j?.notifications) ? one("msgSystem", j.notifications.filter((n) => !n.isRead).map(noteOf)) : [] },
    { name: "msgTalks", path: /^messages\/conversations$/, read: "messages/conversations", pick: (j) => Array.isArray(j?.conversations) ? one("msgTalks", j.conversations.filter((c) => num4(c.unreadCount) > 0).map((c) => ({ id: num4(c.id), name: String(c.otherUsername ?? ""), unread: num4(c.unreadCount), at: time3(c.lastMessageAt) }))) : [] },
    {
      name: "unread",
      path: /^fleet\/report-unread-summary$/,
      read: "fleet/report-unread-summary",
      pick: (j) => {
        const c = j?.counts;
        if (!c) return [];
        const u = { battle: num4(c.battle), spy: num4(c.spy), fieldScan: num4(c.fieldScan), cyber: num4(c.cyber), pirate: num4(c.pirate), mining: num4(c.mining), mine: num4(c.mine), expedition: num4(c.expedition), survey: num4(c.survey), wormhole: num4(c.wormhole), swarmScout: num4(c.swarmScout) };
        return one("unread", u);
      }
    },
    {
      name: "surveyReports",
      path: /^fleet\/survey-reports$/,
      read: "fleet/survey-reports",
      pick: (j) => Array.isArray(j?.reports) ? [...surveyReports(j, "surveyReports"), ...one("surveyWork", j.reports.flatMap((r) => {
        const open2 = !r.investigated && r.eventType !== "nothing" ? time3(r.anomalyExpiresAt) : void 0;
        const freight = anyLoss(r.uncollectedLoot) ? time3(r.salvageExpiresAt) : void 0;
        return open2 !== void 0 || freight !== void 0 ? [{ id: num4(r.id), place: String(r.systemName ?? ""), ...open2 !== void 0 ? { open: open2 } : {}, ...freight !== void 0 ? { freight } : {} }] : [];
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
        id: num4(r.id),
        wormhole: num4(r.wormholeId),
        waiting: r.questKey ? /^encounter_[1-4]_choice$/.test(String(r.questState?.phase ?? "")) : r.status === "inside" && num4(r.currentEncounter) < num4(r.totalEncounters) && !r.nextEncounterAt
      }))) : []
    },
    { name: "wormholes", path: /^fleet\/wormholes$/, read: "fleet/wormholes", pick: (j) => Array.isArray(j?.wormholes) ? one("wormholes", j.wormholes.filter((w) => !w.isCollapsed).map((w) => ({ id: num4(w.id), ends: time3(w.expiresAt) ?? null }))) : [] },
    { name: "camps", path: /^fleet\/pirate-camps$/, read: "fleet/pirate-camps", pick: (j) => Array.isArray(j?.camps) ? [...one("camps", j.camps.filter((c) => !c.destroyedAt).map((c) => ({ id: num4(c.id), name: String(c.name ?? "") }))), ...one("campsBack", j.camps.flatMap((c) => c.destroyedAt ? time3(c.respawnsAt) ?? [] : []))] : [] },
    { name: "debris", path: /^fleet\/system-debris$/, read: "fleet/system-debris", pick: (j) => Array.isArray(j?.debris) ? one("debris", j.debris.map((d) => ({ id: num4(d.id), place: String(d.systemName ?? ""), ends: time3(d.expiresAt) ?? null }))) : [] },
    { name: "contracts", path: /^fleet\/bounties$/, read: "fleet/bounties", pick: (j) => Array.isArray(j?.bounties) ? one("contracts", j.bounties.filter((b) => b.completedAt && !b.claimedAt).map((b) => ({ id: num4(b.id), kind: String(b.bountyType ?? ""), until: time3(b.claimUntil ?? b.expiresAt) ?? null }))) : [] },
    { name: "patrol", path: /^fleet\/patrol\/capacity$/, read: "fleet/patrol/capacity", pick: (j) => j?.total == null ? [] : one("patrol", { total: num4(j.total), used: num4(j.used) }) },
    {
      name: "artifacts",
      path: /^artifacts$/,
      read: "artifacts",
      pick: (j) => {
        if (!Array.isArray(j)) return [];
        const all = (s) => j.filter((a) => a.status === s);
        const data = {
          active: all("active").length + all("activating").length,
          studying: all("studying").map((a) => time3(a.studyEndsAt) ?? null),
          unknown: all("unidentified").map((a) => num4(a.id)),
          spare: all("inactive").filter((a) => a.planetId != null).map((a) => num4(a.id))
        };
        return one("artifacts", data);
      }
    },
    { name: "trader", path: /^artifacts\/trader$/, read: "artifacts/trader", pick: (j) => j?.serverNow == null ? [] : one("trader", { next: time3(j.nextSummonAt) ?? null }, time3(j.serverNow)) },
    {
      name: "research",
      path: /^research$/,
      read: "research",
      pick: (j, _m, query) => {
        if (!Array.isArray(j?.research)) return [];
        const level = (k2) => num4(j.research.find((r) => r.key === k2)?.level);
        const facts = {
          study: level("artifact_analysis"),
          power: j.research.filter((r) => r.id != null && POWER.has(String(r.key))).map((r) => num4(r.id)),
          salvage: level("salvage_operations") > 0,
          expeditions: level("dead_zone_navigation") > 0 || level("rift_navigation") > 0,
          lab: easiestLab(j.research)
        };
        return [...one("research", { ...facts, running: pickRunning(j) }), ...full2("research", num4(new URLSearchParams(query).get("planetId")), pickResearch(j))];
      }
    },
    {
      name: "xeno",
      path: /^xeno$/,
      read: "xeno",
      pick: (j) => {
        if (!j || !Array.isArray(j.reports)) return [];
        const site2 = j.chain?.site;
        return one("xeno", {
          unread: j.reports.filter((r) => !r.isRead).map((r) => num4(r.id)),
          site: site2 && !j.liveDig ? { place: String(site2.moonName ?? ""), ends: time3(j.chain.expiresAt) ?? null } : null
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
          signal: s ? { id: num4(s.id), until: time3(s.latestArrivalAt ?? s.expiresAt) ?? null } : null,
          decision: r && r.windowEndsAt && !r.strikeAt ? { id: num4(r.id), until: time3(r.windowEndsAt) ?? null } : null
        });
      }
    },
    {
      name: "bases",
      path: /^rogue-bases$/,
      read: "rogue-bases",
      pick: (j) => Array.isArray(j?.bases) ? one("bases", {
        open: j.bases.filter((b) => !b.attack && b.status !== "engaged").map((b) => ({ id: num4(b.id), place: String(b.sectorName ?? ""), until: time3(b.deadlineAt) ?? null })),
        reports: [...list3(j.reports), ...list3(j.scoutReports)].map((r) => time3(r.createdAt) ?? 0).sort((a, b) => b - a).slice(0, 60)
      }) : []
    },
    { name: "routes", path: /^logistics\/routes$/, read: "logistics/routes", pick: (j) => Array.isArray(j?.routes) ? one("routes", j.routes.filter((r) => !r.isActive).map((r) => ({ id: num4(r.id), from: String(r.sourcePlanetName ?? r.sourceMoonName ?? r.sourceOutpostName ?? r.sourceStationName ?? "?"), to: String(r.destinationPlanetName ?? r.destinationMoonName ?? r.destinationOutpostName ?? "?"), res: camel2(String(r.resourceType ?? "")) }))) : [] },
    {
      name: "leader",
      path: /^leadership$/,
      read: "leadership",
      pick: (j) => {
        if (typeof j !== "object" || !j || !("vessel" in j)) return [];
        if (!j.vessel || j.enabled === false || j.unlocked === false) return one("leader", null);
        return one("leader", { filled: 0, ...leaderPart(j), capped: j.levelCap != null && num4(j.vessel.level) >= num4(j.levelCap) });
      }
    },
    // The game reads this itself when Research opens. 1.0 never asks for it, so there is no `read`.
    { name: "plan", path: /^command-center\/research-plan$/, pick: (j) => {
      const l = pickPlan(j);
      return l ? one("plan", l) : [];
    } },
    { name: "alarms", path: /^station-operations\/capture-alarms$/, read: "station-operations/capture-alarms", pick: (j) => Array.isArray(j?.alarms) ? one("alarms", j.alarms.filter((a) => a.alarm).map((a) => ({ id: num4(a.stationId), name: String(a.stationName ?? ""), at: time3(a.alarm.resolvesAt) ?? null }))) : [] }
  ];
  var noteOf = (n) => ({ id: num4(n.id), subject: String(n.subject ?? ""), at: time3(n.createdAt), ...sortMessage(String(n.subject ?? ""), String(n.body ?? "")) });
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
  function busy(c, place, id2, which, building2) {
    const b = building2 === void 0 ? void 0 : c.energyBuilding(place, id2, building2);
    const queued = b ? { ...unnamed, key: b.key, target: num4(c.body?.targetLevel) || b.level + 1 } : unnamed;
    c.store.patch("activity", (list5) => list5.map((p) => {
      if (place === "planet" && p.id === id2) return { ...p, [which]: { items: [...p[which].items, queued], used: p[which].used + 1 } };
      if (place === "moon" && p.moons.some((m) => m.id === id2)) return { ...p, moons: p.moons.map((m) => m.id === id2 ? { ...m, [which]: { items: [...m[which].items, queued], used: m[which].used + 1 } } : m) };
      return p;
    }));
  }
  function repaired(c, kind, id2) {
    c.store.patch("ships", (list5) => list5.map((l) => l.kind === kind && l.id === id2 ? { ...l, ships: l.ships.map((s) => ({ ...s, damaged: 0 })) } : l));
    if (kind === "outpost") c.again("ships");
    else c.shipsAt(kind, id2);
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
  var without = (id2) => (rows2) => rows2.filter((r) => r.id !== id2);
  function readReport(c, kind, id2) {
    const k2 = REPORT_KIND[kind];
    if (!k2) return;
    c.store.patch("unread", (u) => ({ ...u, [k2.count]: Math.max(0, u[k2.count] - 1) }));
    c.store.markWritten("unread", c.at);
    if (k2.list) {
      c.store.patch(k2.list, without(id2));
      c.store.markWritten(k2.list, c.at);
    }
  }
  function outpost2(c, id2, change) {
    c.store.patch("outposts", (l) => l.map((o) => o.id === id2 ? { ...o, ...change } : o));
  }
  function sent(c, type2, moon2 = 0) {
    const b = c.body ?? {};
    const known2 = c.reply?.mission;
    const m = num4(known2?.id) && known2.missionType ? pickMission(known2) : { id: -c.at, type: String(known2?.missionType ?? b.missionType ?? type2), status: "outbound", route: false, ships: [] };
    const cargo = pickCargo(b.cargo);
    if (!m.cargo && cargo) m.cargo = cargo;
    if (!m.to && num4(b.targetPlanetId) && !num4(b.targetMoonId)) m.to = { kind: "planet", id: num4(b.targetPlanetId), name: "" };
    if (!m.from && (moon2 || num4(b.sourcePlanetId))) m.from = { kind: moon2 ? "moon" : "planet", id: moon2 || num4(b.sourcePlanetId), name: "" };
    for (const [k2, id2] of [["camp", b.campId], ["report", b.reportId], ["debris", b.debrisId], ["wormhole", b.wormholeId]]) if (id2 != null) m[k2] ??= num4(id2);
    return m;
  }
  var add = (c, m) => c.store.patch("missions", (s) => ({ ...s, missions: [...s.missions.filter((x) => x.id !== m.id), m] }));
  function launch(c, type2) {
    const b = c.body ?? {};
    add(c, sent(c, type2));
    c.store.patch("ships", (list5) => list5.map((l) => l.kind === "planet" && l.id === num4(b.sourcePlanetId) ? { ...l, ships: l.ships.map((s) => ({ ...s, qty: Math.max(0, s.qty - sentOf(b.ships, s.def, s.key)) })) } : l));
    if (b.attachLeader) c.store.patch("leader", (l) => l && { ...l, idle: false });
    c.again("missions");
    if (b.attachLeader) c.again("leader");
  }
  function out(c, moon2 = 0) {
    if (!c.reply?.mission && c.body?.missionType === "transfer" && c.body.targetMoonId != null && !c.body.ordinaryMoonTravel) {
      for (const id2 of [moon2, num4(c.body.targetMoonId)]) if (id2) c.shipsAt("moon", id2);
      return;
    }
    add(c, sent(c, "sent", moon2));
  }
  function sentOf(ships, def, key2) {
    if (Array.isArray(ships)) return ships.filter((s) => s?.shipDefId != null ? num4(s.shipDefId) === def : s?.shipKey === key2).reduce((a, s) => a + num4(s.quantity), 0);
    return ships && typeof ships === "object" ? num4(ships[def] ?? ships[key2]) : 0;
  }
  var WRITES = [
    { path: /^buildings\/planets\/(\d+)\/buildings\/(\d+)\/upgrade$/, does: (c, m) => {
      busy(c, "planet", num4(m[1]), "build", num4(m[2]));
      c.again("activity");
    } },
    { path: /^buildings\/planets\/(\d+)\/buildings\/\d+\/(?:cancel|demolish)$/, does: (c) => c.again("activity") },
    { path: /^buildings\/planets\/(\d+)\/buildings\/\d+\/repair$/, does: (c, m) => {
      c.repairQueued("planet", num4(m[1]));
      c.readPlace("planet", num4(m[1]), "all");
      c.again("activity");
    } },
    { path: /^buildings\/planets\/(\d+)\/buildings\/\d+\/(?:power|workers)(?:\/|$)/, does: (c, m) => c.readPlace("planet", num4(m[1]), "all") },
    { path: /^moons\/(\d+)\/buildings\/(\d+)\/upgrade$/, does: (c, m) => {
      busy(c, "moon", num4(m[1]), "build", num4(m[2]));
      c.again("activity");
    } },
    { path: /^moons\/(\d+)\/buildings\/\d+\/(?:cancel|demolish)$/, does: (c) => c.again("activity") },
    { path: /^moons\/(\d+)\/buildings\/\d+\/power$/, does: (c, m) => c.readPlace("moon", num4(m[1]), "energy") },
    {
      path: /^research\/\d+\/start$/,
      does: (c) => {
        const id2 = num4(c.body?.planetId);
        c.store.patch("activity", (l) => l.map((p) => p.id === id2 ? { ...p, researchEnds: Number.MAX_SAFE_INTEGER, research: null } : p));
        c.again("activity");
      }
    },
    // The game doesn't read the plan again after this.
    { path: /^command-center\/research-plan$/, does: (c) => {
      const add2 = [num4(c.body?.researchDefId), num4(c.body?.targetLevel), num4(c.reply?.id)];
      if (c.method === "POST" && add2[0]) c.store.patch("plan", (l) => l.some((x) => x[0] === add2[0] && x[1] === add2[1]) ? l : [...l, add2], c.at);
    } },
    { path: /^command-center\/research-plan\/(\d+)$/, does: (c, m) => {
      if (c.method === "DELETE") c.store.patch("plan", (l) => l.filter((x) => x[2] !== num4(m[1])), c.at);
    } },
    { path: /^research\/\d+\/cancel$/, does: (c) => c.again("activity") },
    { path: /^ally-help\/requests$/, does: (c) => {
      const b = c.body ?? {};
      const mine = (j) => b.kind === "research" ? j.research === num4(b.researchDefId) : j.building === num4(b.buildingDefId) && j.planet === num4(b.planetId);
      c.store.patch("jobs", (d) => ({ ...d, jobs: d.jobs.map((j) => mine(j) ? { ...j, asked: true } : j) }), c.at);
    } },
    { path: /^ally-help\/requests\/(\d+)\/send$/, does: (c, m) => {
      const seconds = c.store.data("allyHelp")?.requests.find((r) => r.id === num4(m[1]))?.offer?.seconds;
      const flight = seconds === void 0 ? {} : { leftAt: c.serverNow, arrivesAt: c.serverNow + seconds * 1e3 };
      c.store.patch("allyHelp", (h2) => sentHelp(h2, num4(m[1]), num4(c.body?.sourcePlanetId), c.serverNow), c.at);
      c.store.patch("missions", (s) => ({ ...s, missions: [...s.missions, { id: -c.at, type: "ally_help", status: "outbound", route: false, ships: [], ...flight }] }));
      c.again("missions");
    } },
    { path: /^(planet|moon)s\/(\d+)\/shipyard\/build$/, does: (c, m) => {
      busy(c, m[1], num4(m[2]), "yard");
      c.again("activity");
    } },
    { path: /^(planet|moon)s\/(\d+)\/shipyard\/(?:cancel|claim)\/\d+$/, does: (c, m) => {
      c.again("activity");
      c.shipsAt(m[1], num4(m[2]));
    } },
    { path: /^(planet|moon|outpost)s\/(\d+)\/(?:shipyard\/repair|maintenance-repair|field-repair)$/, does: (c, m) => {
      repaired(c, m[1], num4(m[2]));
      c.again("activity");
    } },
    { path: /^fleet\/bounties\/(\d+)\/claim$/, does: (c, m) => {
      c.store.patch("contracts", without(num4(m[1])));
      c.again("contracts");
    } },
    { path: /^fleet\/bounties\/\d+\/reroll$/, does: (c) => c.again("contracts") },
    { path: /^fleet\/reports\/read-all$/, does: (c) => {
      c.store.patch("unread", (u) => Object.fromEntries(Object.keys(u).map((k2) => [k2, 0])));
      c.store.markWritten("unread", c.at);
      for (const k2 of Object.values(REPORT_KIND)) if (k2.list) {
        c.store.patch(k2.list, () => []);
        c.store.markWritten(k2.list, c.at);
      }
    } },
    { path: /^fleet\/([a-z-]+)\/(\d+)\/read$/, does: (c, m) => readReport(c, m[1], num4(m[2])) },
    { path: /^fleet\/wormhole-runs\/(\d+)\/(?:continue|retreat|quest-choice)$/, does: (c, m) => {
      c.store.patch("wormholeRuns", (l) => l.map((r) => r.id === num4(m[1]) ? { ...r, waiting: false } : r));
      c.again("wormholeRuns");
    } },
    // It turns around at once, as in the game. When it is home isn't known until the list is read. A partial recall leaves the rest going.
    { path: /^fleet\/missions\/(\d+)\/recall$/, does: (c, m) => {
      if (c.store.data("missions")?.missions.find((x) => x.id === num4(m[1]))?.type.includes("patrol")) c.again("patrol");
      c.store.patch("missions", (s) => ({ ...s, missions: s.missions.map((x) => {
        if (x.id !== num4(m[1])) return x;
        const { returnsAt: _, ...rest } = x;
        return { ...rest, status: "returning", recalled: true };
      }) }));
      c.again("missions");
    } },
    { path: /^fleet\/missions\/\d+\/partial-recall$/, does: (c) => c.again("missions") },
    { path: /^fleet\/(system-debris\/(\d+)\/hide)$/, does: (c, m) => {
      c.store.patch("debris", without(num4(m[2])));
      c.store.markWritten("debris", c.at);
    } },
    { path: /^fleet\/system-debris\/hide-list$/, does: (c) => {
      const ids2 = new Set((Array.isArray(c.body?.ids) ? c.body.ids : []).map(num4));
      c.store.patch("debris", (l) => l.filter((d) => !ids2.has(d.id)));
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
      const kind = Object.entries(REPORT_KIND).find(([, k2]) => k2.count === String(c.body?.reportType).replace(/_(\w)/g, (_, x) => x.toUpperCase()))?.[0];
      const list5 = kind && REPORT_KIND[kind].list;
      if (list5 && c.store.data(list5)?.some((r) => r.id === num4(c.body.reportId))) readReport(c, kind, num4(c.body.reportId));
      c.again("unread");
    } },
    // Deleting reports that were read, and saving one, change nothing 1.0 shows.
    { path: /^fleet\/(?:report-deletions\/read|report-saves|evacuation-rules)/, does: () => void 0 },
    // Estimates are sent by every send window while it is open. None of these launches anything.
    { path: /^fleet\/(?:[a-z-]*estimate|supply-planet|leadership-raider-trail-prepare-trojan)$/, does: () => void 0 },
    { path: /^fleet\/([a-z-]+)$/, does: (c, m) => launch(c, m[1].replace(/-/g, "_")) },
    { path: /^artifacts\/trader\/summon$/, does: (c) => {
      c.store.patch("trader", () => ({ next: c.serverNow + 36e5 }));
      c.again("trader");
    } },
    { path: /^artifacts\/(\d+)\/study$/, does: (c, m) => {
      c.store.patch("artifacts", (a) => ({ ...a, unknown: a.unknown.filter((id2) => id2 !== num4(m[1])), studying: [...a.studying, null] }));
      c.again("artifacts");
    } },
    { path: /^artifacts\/(\d+)\/activate$/, does: (c, m) => {
      c.store.patch("artifacts", (a) => ({ ...a, active: a.active + 1, spare: a.spare.filter((id2) => id2 !== num4(m[1])) }));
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
      c.store.patch("bases", (b) => ({ ...b, open: without(num4(m[1]))(b.open) }));
      c.again("bases", "missions");
    } },
    { path: /^logistics\/routes\/(\d+)$/, does: (c, m) => {
      if (c.method === "DELETE" || c.body?.isActive === true) c.store.patch("routes", without(num4(m[1])));
      c.again("routes");
    } },
    { path: /^logistics\/routes\//, does: (c) => c.again("routes") },
    { path: /^leadership\/(talents\/)?/, does: (c, m) => {
      const now = leaderPart(c.reply);
      c.store.patch("leader", (l) => l && { ...l, ...now });
      c.again("leader");
      if (m[1]) c.again("missions");
    } },
    { path: /^outposts\/(\d+)\/relocate$/, does: (c, m) => {
      outpost2(c, num4(m[1]), { moving: true });
      c.again("outposts");
    } },
    { path: /^outposts\/(\d+)\/(upgrade|buildings\/[\w-]+)$/, does: (c, m) => {
      outpost2(c, num4(m[1]), { busy: true, ...m[2] === "upgrade" ? { constructing: true } : {} });
      c.again("outposts");
    } },
    { path: /^outposts\/(?:build|defend|\d+\/(?:dispatch-mining|garrison|recall-garrison|supply))$/, does: (c) => c.again("outposts", "missions") },
    // Only a question: what a move or a retirement would cost.
    { path: /^outposts\/\d+\/(?:[\w-]+\/)?estimate$/, does: () => void 0 },
    { path: /^outposts\//, does: (c) => c.again("outposts") },
    // What a moon's sensors find shows in Fleet.
    { path: /^moons\/\d+\/scan\/(wormhole|activity)$/, does: (c, m) => c.againOnFleet(m[1] === "wormhole" ? "wormholes" : "camps") },
    // Fleets that aren't sent through fleet/.
    { path: /^(?:moons\/(\d+)\/dispatch|(?:moons|stations)\/\d+\/(?:dispatch|send|recall)|(?:galaxy|moons)\/colonize|rift-seal\/(?:attack|defend|dispatch|spy)|(?:rogue-bases|pirate-king)\/\d+\/scout|swarm\/hives\/(?:strikes\/)?[\w-]+\/(?:attack|scout|strikes|join))$/, does: (c, m) => {
      out(c, num4(m[1]));
      c.again("missions");
    } },
    { path: /^(?:rift-seal\/recall\/\d+|swarm\/hives\/strikes\/[\w-]+\/strike-now)$/, does: (c) => c.again("missions") },
    { path: /^messages\/system\/read$/, does: (c) => {
      c.store.patch("msgCount", (n) => ({ ...n, total: Math.max(0, n.total - n.system), system: 0 }));
      c.store.patch("msgSystem", () => []);
      c.store.markWritten("msgCount", c.at);
      c.store.markWritten("msgSystem", c.at);
    } },
    { path: /^messages\/system\/(\d+)(?:\/read)?$/, does: (c, m) => {
      const id2 = num4(m[1]);
      const list5 = c.store.data("msgSystem");
      if (list5 && !list5.some((x) => x.id === id2) && c.method === "DELETE") return;
      c.store.patch("msgSystem", without(id2));
      c.store.patch("msgCount", (n) => ({ ...n, total: Math.max(0, n.total - 1), system: Math.max(0, n.system - 1) }));
      c.store.markWritten("msgCount", c.at);
      c.store.markWritten("msgSystem", c.at);
    } },
    { path: /^messages\/conversations\/(\d+)(?:\/read)?$/, does: (c, m) => {
      const id2 = num4(m[1]);
      const n = c.store.data("msgTalks")?.find((t) => t.id === id2)?.unread ?? 0;
      c.store.patch("msgTalks", without(id2));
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
  var ROUTES_MS = 20 * 6e4;
  var NEXT_RUN_MS = 6 * 6e4;
  var CATCH_UP_MS = 5 * 6e4;
  var FLEET = ["camps", "wormholes", "debris", "surveyReports"];
  var needOf = (key2) => key2.startsWith("stock:") ? "empire" : key2.startsWith("port:") ? "ships" : key2.startsWith("place:moon:") ? "empire" : key2 === "campsBack" ? "camps" : key2;
  var LONG_GAP_MS = 5 * 6e4;
  var SHORT_GAP_MS = 3e4;
  var TICK_MS = 5e3;
  var ANSWER_MS2 = 3e3;
  var SHARED_MS = 100;
  var NOT_AT_START = /* @__PURE__ */ new Set(["alarms", "surveyWork", ...FLEET]);
  var SIGN_IN = /^auth\/(?:login|login-from-lobby|register|logout|logout-all|verify-totp)(?:\/|$)/;
  var GAP_MS = 2 * 6e4;
  var LISTS = [["battle", "battleReports"], ["survey", "surveyReports"], ["pirate", "pirateReports"], ["mining", "miningReports"]];
  var PAGE = 30;
  var MOST_NOTES = 200;
  var LIVE_MS = 2e3;
  var SHAPES = 4;
  var Hub = class {
    store = new Store();
    reader;
    table;
    missed;
    player = null;
    commandCenter = true;
    /** How many artifacts the player can have active at once. */
    artifactSlots = ARTIFACT_SLOTS;
    /** Server time minus this computer's time. */
    offset = 0;
    timed = "no";
    /** The planet on screen: the last one the game itself asked for in full. It asks only for that one. */
    here = null;
    reading = /* @__PURE__ */ new Map();
    d;
    stopListening;
    timers = [];
    started = false;
    stopped = false;
    lastTick;
    lostAt = null;
    /** The computer slept while the tab was in the background. */
    slept = false;
    hiddenAt = null;
    /** Live events were missed for a moment until then: a reload, or a line that dropped. */
    missedUntil = 0;
    saidOpen = 0;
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
      const notes = () => `missed:${win2.location.hostname}:${this.player}`;
      this.missed = new Missed({ now: () => Date.now(), serverNow: () => this.serverNow(), read: () => d.saved.read(notes()), write: (v) => {
        if (this.player !== null && !d.blocked()) d.saved.write(notes(), v);
      } });
      this.reader = new Reader({
        now: () => Date.now(),
        setTimer: (fn, ms) => win2.setTimeout(fn, ms),
        clearTimer: (id2) => win2.clearTimeout(id2),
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
        stillNeeded: (key2) => /^(place|energy):/.test(key2) ? d.needs().has("table") && this.releaseLock !== null || key2.startsWith("place:moon:") && this.commandCenter && d.needs().has("empire") : key2 === "me" || key2 === "plan" || (key2.startsWith("port:") ? this.portNeeded(key2) && this.isOurs(key2) : d.needs().has(key2)) || this.isHere(key2),
        keepsHelp: () => d.helpOn(),
        alone: (fn) => this.alone(fn),
        gone: (key2) => {
          this.lostEmpire([key2]);
          d.changed();
        },
        loadLog: () => d.saved.read(this.readsName),
        saveLog: (l) => {
          if (!d.blocked()) d.saved.write(this.readsName, l);
        }
      });
      this.store.onChange((k2) => {
        this.table.onData(k2);
        if (k2 === "missions") this.checkFleets();
        if (k2 === "incoming") this.checkAttacks();
        if (k2 === "activity") {
          for (const p of this.store.data(k2) ?? []) if (p.research?.key) this.studied.set(p.id, p.research.key);
        }
        if (k2.startsWith("port:")) this.shipsCame(k2);
        if (k2 === "missions" || k2 === "leader") this.checkLeader();
        if (k2 === "msgSystem") {
          this.checkNews();
          this.saveNotes();
          this.checkOlder();
        }
        if (k2 === "unread" || k2 === "msgCount" || LISTS.some(([, l]) => l === k2)) this.checkLists();
        d.changed();
      });
      this.stopListening = listen(win2, {
        // Listening sends nothing, so it goes on while a badge or a module is off. Some lists come only from the game's own pages.
        wants: (path) => matchRoute(path) !== null,
        onSent: (path, at3) => {
          this.seeHere(path);
          for (const k2 of this.keysOf(path)) this.reading.set(k2, at3);
        },
        onFailed: (path) => {
          for (const k2 of this.keysOf(path)) this.reading.delete(k2);
        },
        onReply: (r) => this.reply(r),
        onWrite: (w) => this.write(w),
        onEvent: (name, payload) => this.event(name, payload),
        onGo: (path, id2) => d.onGo?.(path, id2),
        onLost: (path, id2) => d.onLost?.(path, id2),
        onCall: () => d.guard.gameAsked(),
        onRefused: (path, status, body, id2) => {
          const by = d.guard.whose(path);
          d.guard.refused(body, by !== "game" || matchRoute(path) ? path : `${path.split("/")[0]}/…`, by);
          d.onRefused?.(path, status, body, id2);
        },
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
      for (const q of this.todo.splice(0)) {
        const [, kind, id2] = q.key.match(/^port:(planet|moon):(\d+)$/) ?? [];
        if (kind) this.shipsAt(kind, Number(id2), q.after, q.reason);
        else this.want(q.key, q.reason, q.after);
      }
    }
    todo = [];
    /**
     * Settings changed: read what is newly needed, and nothing that isn't.
     * Data nobody needed for a while is used again if nothing happened to it in that time.
     */
    needsChanged() {
      if (this.stopped) return;
      const needs2 = this.d.needs();
      for (const q of this.reader.waiting()) if (!needs2.has(needOf(q.key))) this.miss(needOf(q.key), q.after);
      if (!this.started) return;
      const again = [...needs2].filter((n) => !this.needed.has(n));
      this.needed = new Set(needs2);
      if (again.length) this.askTabs();
      for (const n of again) {
        const passed = this.skipped.get(n);
        this.skipped.delete(n);
        if (passed !== void 0) this.want(n, n === "allyHelp" ? "event" : this.store.get(n) ? "back" : "start", passed);
      }
      this.askForMissing("start");
      this.checkLists();
      this.table.check();
      this.reader.wake();
    }
    needed = /* @__PURE__ */ new Set();
    /** When something last happened to data that nobody needed then. */
    skipped = /* @__PURE__ */ new Map();
    miss(name, at3) {
      this.skipped.set(name, Math.max(at3, this.skipped.get(name) ?? 0));
    }
    stop() {
      this.stopped = true;
      this.stopListening();
      this.reader.stop();
      this.cut.abort();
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
      if (n === "planet") return [`place:planet:${hit.m[1]}`, `full:planet:${hit.m[1]}`];
      if (n === "yard") return [`full:yard:${hit.m[1]}`];
      if (n === "research") return [n, `full:research:${this.here}`];
      if (n === "planetSmall") return [`energy:planet:${hit.m[1]}`, ...hit.m[2] === "fleet" ? [`port:planet:${hit.m[1]}`] : []];
      if (n === "moonSmall") return [`port:moon:${hit.m[1]}`];
      if (n === "moon") return [`place:moon:${hit.m[1]}`];
      return [n];
    }
    /** The game moved to another planet: the full copies of the last one go, so nobody can act on it by mistake. */
    seeHere(path) {
      const id2 = Number(path.match(/^planets\/(\d+)$/)?.[1]);
      if (!id2 || id2 === this.here) return;
      this.here = id2;
      this.store.drop((k2) => k2.startsWith("full:") && !this.isHere(k2));
      this.d.changed();
    }
    isHere(key2) {
      return key2.startsWith("full:") && this.here !== null && key2.endsWith(`:${this.here}`);
    }
    /** Reads the research plan, for when the game's number for one of its lines isn't known. */
    readPlan() {
      if (this.player === null) return;
      this.reader.want({ key: "plan", path: "command-center/research-plan", reason: "action", after: Date.now() });
    }
    /** Reads part of the planet on screen after an action, for when the game's own page can't be told to. */
    readHere(what) {
      if (this.here === null) return;
      const path = { planet: "", yard: "/shipyard", fleet: "/fleet", research: "" }[what];
      this.reader.want({ key: `full:${what}:${this.here}`, path: what === "research" ? `research?planetId=${this.here}` : `planets/${this.here}${path}`, reason: "action", after: Date.now() });
    }
    keep(pieces, e) {
      for (const p of pieces) {
        if (p.key.startsWith("full:") && !this.isHere(p.key)) continue;
        const entry2 = { data: p.data, sentAt: e.sentAt, fresh: e.fresh, ...p.serverAt !== void 0 ? { serverAt: p.serverAt } : {}, ...p.revision !== void 0 ? { revision: p.revision } : {}, ...p.last ? { last: p.last } : {} };
        const old = LINES[p.key] && this.lostAt === null ? this.store.get(p.key) : void 0;
        if (old && this.finishTimes().some(([name, times2]) => name === p.key && times2.some((t) => t - this.offset > sureAt(old) && t - this.offset <= Date.now()))) this.missed.told(p.key);
        if (!this.store.put(p.key, entry2)) continue;
        this.reader.got(p.key, e.sentAt, sureAt(entry2));
        this.missed.came(p.key, old, entry2);
      }
    }
    reply(r) {
      if (this.stopped || this.d.blocked()) return;
      for (const k2 of this.keysOf(r.path)) this.reading.delete(k2);
      const hit = matchRoute(r.path);
      if (!hit) return;
      if (r.sentAt < this.since) return;
      if (hit.route.name === "msgSystem") return this.notesCame(r);
      if (!firstPage(r.query)) return;
      const json = r.json;
      const said2 = Date.parse(json?.serverNow ?? json?.resourceSnapshot?.serverNow ?? "");
      if (Number.isFinite(said2)) {
        const guess2 = said2 - (r.sentAt + Date.now()) / 2;
        if (r.fresh || this.timed === "no" || this.timed === "guess" && guess2 > this.offset) this.offset = guess2;
        if (r.fresh) this.timed = "yes";
        else if (this.timed === "no") this.timed = "guess";
      }
      const pieces = hit.route.pick(json, hit.m, r.query);
      if (hit.route.name === "me") return this.signedIn(pieces[0]?.data);
      if (hit.route.name === "activity" && this.player !== null) {
        const had = this.store.data("activity");
        const got = pieces[0]?.data;
        if (had?.length && got?.length && !got.some((p) => had.some((q) => q.id === p.id))) this.signedOut(r.sentAt);
      }
      this.keep(pieces, r);
    }
    /**
     * A page of system messages. Opening the list marks all of them read, so nothing older than one that is read can be unread.
     * The list we hold has no gaps. When a page doesn't reach the ones we knew, those wait in `rest` until a later page does:
     * one of them still unread says all older ones are too.
     */
    notesCame(r) {
      const all = r.json?.notifications;
      if (!Array.isArray(all) || this.player === null) return;
      const page = all.filter((n) => !n.isRead).map(noteOf);
      const held2 = this.store.data("msgSystem");
      const whole2 = all.length >= PAGE && page.length === all.length;
      const oldest = Math.min(...page.map((n) => n.id));
      const reaches = (known2) => whole2 && oldest <= (known2.find((n) => !this.loose.has(n.id))?.id ?? -1);
      if (firstPage(r.query)) {
        const known2 = held2 ?? this.savedNotes();
        const joins2 = reaches(known2);
        const was = this.rest;
        this.rest = !whole2 ? [] : joins2 ? was : known2;
        this.keep([{ key: "msgSystem", data: joins2 ? together(page, known2.filter((n) => n.id < oldest)) : page }], r);
        if (this.store.get("msgSystem")?.sentAt !== r.sentAt) this.rest = was;
        else for (const id2 of [...this.loose]) if (id2 >= oldest) this.loose.delete(id2);
        return;
      }
      const at3 = Number(new URLSearchParams(r.query).get("page"));
      const asked2 = this.older;
      if (!asked2 || asked2.page === at3) this.keep([{ key: "msgOlder", data: null }], r);
      if (asked2?.page !== at3) return;
      this.older = null;
      if (!held2?.length || held2.at(-1).id !== asked2.last) return this.checkLists();
      const rest = this.rest ?? this.savedNotes();
      const joins = reaches(rest);
      const now = together(held2, page, joins ? rest : []);
      if (joins || !whole2) this.rest = [];
      if (!whole2) this.unlisted = Math.max(0, (this.store.data("msgCount")?.system ?? 0) - now.length);
      this.next = { page: at3 + 1, last: now.at(-1).id };
      for (const n of page) this.loose.delete(n.id);
      this.store.patch("msgSystem", () => now);
      this.checkLists();
    }
    /** The page of older messages being asked for, and the oldest message we held then. */
    older = null;
    /** The page that comes after the oldest message we hold, as long as that one is the oldest. */
    next = null;
    /** How many more the game counts than it lists. */
    unlisted = 0;
    /** Messages we knew, with a gap between them and the list. Not looked up yet: the saved ones. */
    rest;
    /** Arrived live and not seen on a page yet, so others may be missing just below them. */
    loose = /* @__PURE__ */ new Set();
    /** The count the list was last shortened to. */
    cutTo = null;
    /** Fewer are unread than we hold, so the list was opened somewhere else. The newest are left, and some of those may be new to us. */
    cutNotes(m) {
      const n = m.data.system;
      if (n < (this.counted.msgSystem ?? 0)) this.unlisted = 0;
      if (n !== this.cutTo) this.cutTo = null;
      const l = this.store.get("msgSystem");
      if (!l || n >= l.data.length || m.sentAt < l.sentAt - LIVE_MS || n === this.cutTo) return;
      const sure = sureAt(m) > l.sentAt;
      if (sure) this.store.patch("msgSystem", (x) => x.slice(0, n));
      if (sure && n === 0) return;
      this.cutTo = n;
      if (this.d.needs().has("msgOlder")) this.want("msgSystem", "time", m.sentAt);
    }
    /** With some kinds left out of the badge, every unread message has to be sorted. The first page holds only the newest. */
    checkOlder() {
      if (!this.d.needs().has("msgOlder")) this.older = null;
      if (!this.started || !this.d.needs().has("msgOlder") || this.older) return;
      const l = this.store.get("msgSystem");
      const n = this.store.get("msgCount");
      if (!l || !n || l.data.length < PAGE || l.data.length >= MOST_NOTES || n.data.system - l.data.length <= this.unlisted) return;
      if (l.sentAt < (this.grew.get("msgSystem") ?? 0)) return;
      const last = l.data.at(-1).id;
      const page = Math.max(Math.floor(l.data.length / PAGE) + 1, this.next?.last === last ? this.next.page : 0);
      if ((page - 1) * PAGE >= n.data.system) return;
      this.older = { page, last };
      this.reader.want({ key: "msgOlder", path: `messages/system?page=${page}`, reason: "back", after: Date.now() + 1 });
    }
    /** Kept across visits, so that a long list isn't read page by page each time. Without the subjects: they can hold names. */
    savedNotes() {
      const raw2 = this.d.saved.read(this.notesName());
      return Array.isArray(raw2) ? raw2.filter((x) => Array.isArray(x) && Number.isInteger(x[0])).map(([id2, at3, kind, tier]) => ({ id: id2, subject: "", ...typeof at3 === "number" ? { at: at3 } : {}, ...typeof kind === "string" && kind ? { kind } : {}, ...typeof tier === "number" ? { tier } : {} })) : [];
    }
    notesName() {
      return `unread:${this.d.win.location.hostname}:${this.player}`;
    }
    saveNotes() {
      if (this.player === null || this.d.blocked()) return;
      const l = this.store.data("msgSystem") ?? [];
      const on = this.d.needs().has("msgOlder");
      if (on && l.length && l.length < MOST_NOTES && (this.store.data("msgCount")?.system ?? Infinity) - l.length > this.unlisted) return;
      const rows2 = l.length > PAGE && on ? l.filter((n) => !this.loose.has(n.id)).map((n) => [n.id, n.at ?? 0, n.kind ?? "", ...n.tier === void 0 ? [] : [n.tier]]) : [];
      const was = this.d.saved.read(this.notesName());
      if (rows2.length ? JSON.stringify(was) !== JSON.stringify(rows2) : Array.isArray(was) && was.length) this.d.saved.write(this.notesName(), rows2);
    }
    /** The live message says all there is to know, so the list needs no read. */
    noteArrived(p) {
      if (p?.messageType !== "system" || !Number(p.id) || !p.subject || typeof p.body !== "string") return;
      const note = noteOf(p);
      if (!this.store.data("msgSystem")?.some((n) => n.id === note.id)) this.loose.add(note.id);
      this.store.patch("msgSystem", (l) => l.some((n) => n.id === note.id) ? l : [note, ...l].slice(0, MOST_NOTES), Date.now());
    }
    /** Forgets the player and their data. The next auth/me reply says who is signed in now. */
    signedOut(at3, ask2 = true) {
      this.since = at3;
      this.player = null;
      this.here = null;
      this.kept = null;
      this.counted = {};
      this.older = null;
      this.unlisted = 0;
      this.rest = void 0;
      this.next = null;
      this.loose.clear();
      this.cutTo = null;
      this.grew.clear();
      this.skipped.clear();
      this.onFleet.clear();
      this.fleets = null;
      this.leftAt.clear();
      this.landings.clear();
      this.attacks.clear();
      this.studied.clear();
      this.routesAt = [];
      this.store.clear();
      this.reader.forget();
      this.table.unload();
      if (this.started && ask2) this.want("me", "action", at3);
      this.d.changed();
    }
    signedIn(me) {
      if (!me) return;
      const had = this.commandCenter;
      this.commandCenter = me.commandCenter;
      if (this.player === me.id) {
        const slots2 = this.artifactSlots !== me.artifactSlots;
        this.artifactSlots = me.artifactSlots;
        if (had === me.commandCenter) return slots2 ? this.d.changed() : void 0;
        if (had) this.lostEmpire(["ships", "empire"]);
        else if (this.started) this.askForMissing("start");
        return this.d.changed();
      }
      if (this.player !== null) this.signedOut(this.since);
      this.player = me.id;
      this.missed.restart();
      this.artifactSlots = me.artifactSlots;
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
    /** Nothing brings these up to date any more. The stock of the planet on screen still comes with the game's own page. */
    lostEmpire(keys) {
      this.store.drop((k2) => keys.includes(k2) || keys.includes("empire") && k2.startsWith("stock:") && k2 !== `stock:planet:${this.here}`);
    }
    path(name) {
      if ((name === "empire" || name === "ships") && !this.commandCenter) return void 0;
      return routeByName(name)?.read;
    }
    want(name, reason, after) {
      const path = this.path(name);
      if (!path || this.player === null && name !== "me") return;
      if (name !== "me" && !this.d.needs().has(name)) return this.miss(name, after);
      if (reason !== "start" && reason !== "back") this.missed.told(name === "surveyReports" ? "surveyWork" : name);
      this.reader.want({ key: name, path, reason, after });
    }
    /** A planet's reply holds its stock too. A moon's holds only the ships. */
    portNeeded(key2) {
      const needs2 = this.d.needs();
      return this.commandCenter && (needs2.has("ships") || key2.startsWith("port:planet:") && needs2.has("empire"));
    }
    /** Ships or stock changed at one planet or moon. */
    shipsAt(kind, id2, after, reason, stockOnly = false) {
      if (this.player === null || !this.commandCenter) return;
      const needs2 = this.d.needs();
      for (const n of stockOnly ? ["empire"] : ["ships", "empire"]) if (!needs2.has(n)) this.miss(n, after);
      const port2 = `port:${kind}:${id2}`;
      if (this.portNeeded(port2) && !(stockOnly && (kind === "moon" || !needs2.has("empire")))) this.reader.want({ key: port2, path: `${kind}s/${id2}/fleet`, reason, after });
      if (kind === "moon" && needs2.has("empire")) this.reader.want({ key: `place:moon:${id2}`, path: `moons/${id2}`, reason, after });
    }
    /** A place the player no longer has gets no answer. */
    isOurs(key2) {
      const c = this.store.data("activity");
      const [, kind, id2] = key2.split(":");
      return !c?.length || (kind === "moon" ? c.flatMap((p) => p.moons) : c).some((p) => p.id === Number(id2));
    }
    /** Attacks on their way to the player, by place and time. The game reads that list itself. */
    attacks = /* @__PURE__ */ new Map();
    checkAttacks() {
      const now = this.serverNow();
      for (const [k2, f] of this.attacks) if (f.at > now) this.attacks.delete(k2);
      for (const f of this.store.data("incoming") ?? []) if (f.at > now) this.attacks.set(`${f.kind}:${f.id}:${f.at}`, f);
    }
    /** Nobody can say where, so the lists of all places are read. */
    shipsAnywhere(after) {
      this.want("ships", "event", after);
      this.want("empire", "event", after);
    }
    /** The ships of one place take their place in the list of all. */
    shipsCame(k2) {
      const e = this.store.get(k2);
      const [, kind, n] = k2.split(":");
      const id2 = Number(n);
      const all = this.store.get("ships");
      if (!e || !kind || all && sureAt(all) >= e.sentAt) return;
      const c = this.store.data("activity") ?? [];
      const name = () => (kind === "moon" ? c.flatMap((p) => p.moons) : c).find((p) => p.id === id2)?.name ?? "";
      this.store.patchPart("ships", k2, (l) => l.some((p) => p.kind === kind && p.id === id2) ? l.map((p) => p.kind === kind && p.id === id2 ? { ...p, ships: e.data } : p) : [...l, { kind, id: id2, name: name(), ships: e.data }], sureAt(e));
    }
    /** The fleets as last seen. null: not yet. */
    fleets = null;
    /** The player's own launches whose number the game hasn't said yet: from which place, how many, and the last one's time. */
    leftAt = /* @__PURE__ */ new Map();
    /** The last research that ran at each planet. */
    studied = /* @__PURE__ */ new Map();
    acting = false;
    /** Every fleet seen so far, by its number. */
    flew = /* @__PURE__ */ new Set();
    /** A fleet that left, arrived or came home says at which places ships and stock changed. */
    checkFleets() {
      const e = this.store.get("missions");
      if (!e || this.acting) return;
      const before = this.fleets;
      this.fleets = e.data.missions;
      for (const m of this.fleets) this.flew.add(m.id);
      if (!before) return;
      const c = this.store.data("activity") ?? [];
      const own = (kind, id2) => (kind === "outpost" ? this.store.data("outposts") ?? [] : kind === "moon" ? c.flatMap((p) => p.moons) : kind === "planet" ? c : []).some((p) => p.id === id2);
      const f = flown(before, this.fleets, own);
      const at3 = e.sentAt - 1e3;
      for (const p of f.at) {
        const mine = p.left ? this.leftAt.get(`${p.kind}:${p.id}`) : void 0;
        if (mine && --mine.n <= 0) this.leftAt.delete(`${p.kind}:${p.id}`);
        this.changedAt(p.kind, p.id, mine && mine.at > at3 - 2 * LIMITS.sameAddress ? mine.at : at3, "event", p.stock);
      }
      for (const type2 of f.types) {
        const e2 = effectOf("fleet_update", { type: type2 });
        for (const n of e2?.reads ?? []) if (n !== "missions") this.want(n, n === "allyHelp" ? "event" : "time", at3);
        for (const n of e2?.tabs ?? []) this.wantOnFleet(n, "event", at3);
      }
      if (f.unknown) this.shipsAnywhere(at3);
      for (const id2 of f.landed) this.landed(id2);
    }
    changedAt(kind, id2, after, reason, stockOnly = false) {
      if (kind === "planet" || kind === "moon") this.shipsAt(kind, id2, after, reason, stockOnly);
      if (kind !== "outpost") return;
      this.want("outposts", reason, after);
      if (!stockOnly) this.want("ships", reason, after);
    }
    /** An outpost landed, by the fleet's number. Its route may be paused now, or on the game's next run. */
    landed(fleet3) {
      if (this.landings.has(fleet3)) return;
      this.landings.add(fleet3);
      const now = Date.now();
      this.want("outposts", "time", now);
      this.want("routes", "time", now);
      this.routesLater(now);
    }
    routesLater(now) {
      if (!this.routesAt.some((t) => t > now + NEXT_RUN_MS - LIMITS.sameAddress)) this.routesAt.push(now + NEXT_RUN_MS);
    }
    landings = /* @__PURE__ */ new Set();
    routesAt = [];
    /** Lists that only the tabs of Fleet show. Elsewhere it is only noted that they changed. */
    wantOnFleet(name, reason, after) {
      this.missed.told(name === "surveyReports" ? "surveyWork" : name);
      if (this.fleetOpen()) return this.want(name, reason, after);
      this.onFleet.set(name, Math.max(after, this.onFleet.get(name) ?? 0));
    }
    onFleet = /* @__PURE__ */ new Map();
    fleetOpen() {
      return /^\/fleet(\/|$)/.test(this.d.win.location.pathname);
    }
    /** Something was seen that this data doesn't know about yet, so it is read again. */
    refresh(name, reason) {
      if (this.started && !this.stopped) this.want(name, reason, Date.now());
    }
    askForMissing(reason) {
      if (this.player === null) return;
      const lists = /* @__PURE__ */ new Set([...LISTS.map(([, l]) => l), "msgSystem", "msgTalks"]);
      for (const n of this.d.needs()) if (!this.store.get(n) && !NOT_AT_START.has(n) && !lists.has(n)) this.want(n, reason, 1);
      this.checkNews();
      this.checkLists();
    }
    /** An unread system message tells of something newer than our copy, such as a Genesis base found while the page was reloading. */
    checkNews() {
      if (!this.started) return;
      for (const m of this.store.data("msgSystem") ?? []) {
        if (m.at === void 0) continue;
        const at3 = Math.min(m.at - this.offset, Date.now());
        for (const k2 of newsOf(m)) {
          const e = this.store.get(k2);
          if (e && sureAt(e) < at3) this.want(k2, "time", at3);
        }
      }
    }
    /** The leader's mission is no longer in the list, so the leader is back. The game sends no event that says so. */
    checkLeader() {
      const l = this.store.get("leader");
      const m = this.store.get("missions");
      if (!l?.data?.mission || !m) return;
      const { mission } = l.data;
      if (m.data.missions.some((x) => x.id === mission)) this.leaderOut = mission;
      else if (this.leaderOut === mission && m.sentAt > l.sentAt) {
        this.leaderOut = null;
        this.want("leader", "time", m.sentAt);
      }
    }
    leaderOut = null;
    /** The routine kinds of report are only read when there are more unread ones than we hold. */
    checkLists() {
      const u = this.store.get("unread");
      if (!this.started) return;
      if (u) for (const [count3, list5] of LISTS) this.checkList(list5, u.data[count3], u.sentAt);
      const m = this.store.get("msgCount");
      if (!m) return;
      this.cutNotes(m);
      this.checkList("msgSystem", m.data.system, m.sentAt);
      this.checkList("msgTalks", m.data.player, m.sentAt);
      this.checkOlder();
    }
    /** A list holds one page, so with many unread it is always short. Only a count that went up is a reason to read it again. */
    checkList(list5, n, at3) {
      const before = this.counted[list5];
      this.counted[list5] = n;
      if (before === void 0 || n > before) this.grew.set(list5, at3);
      const l = this.store.get(list5);
      if (n <= 0) return;
      const hidden = (had) => list5 === "msgSystem" && this.d.needs().has("msgOlder") && had < MOST_NOTES && n - had > this.unlisted;
      if (!l) this.want(list5, before === void 0 ? "start" : "time", 1);
      else if (l.data.length < n && l.sentAt < this.grew.get(list5)) this.want(list5, n > 20 && !hidden(l.data.length) ? "event" : "time", this.grew.get(list5));
    }
    write(w) {
      if (this.stopped || this.d.blocked()) return;
      if (SIGN_IN.test(w.path)) return this.signedOut(w.doneAt, !w.path.includes("logout"));
      const mark = (k2) => {
        this.store.markWritten(k2, w.doneAt);
        if (k2 === "empire") for (const [s] of this.store.all("stock:")) this.store.markWritten(s, w.doneAt);
      };
      this.d.onWrite?.(w.path, w.doneAt);
      this.d.onDone?.(w);
      if (w.path.startsWith("logistics/routes")) this.routesLater(w.doneAt);
      this.acting = true;
      const had = new Set((this.store.data("missions")?.missions ?? []).map((m2) => m2.id));
      try {
        applyWrite(w.path, {
          store: this.store,
          at: w.doneAt,
          serverNow: this.serverNow(),
          body: w.body,
          reply: w.reply(),
          method: w.method,
          again: (...keys) => {
            for (const k2 of keys) {
              mark(k2);
              this.want(k2, "action", w.doneAt);
            }
          },
          shipsAt: (kind, id2) => {
            for (const k2 of [`port:${kind}:${id2}`, `stock:${kind}:${id2}`, ...kind === "moon" ? [`place:moon:${id2}`] : []]) this.store.markWritten(k2, w.doneAt);
            this.shipsAt(kind, id2, w.doneAt, "action");
          },
          againOnFleet: (...keys) => {
            for (const k2 of keys) this.wantOnFleet(k2, "action", w.doneAt);
          },
          energyBuilding: (kind, id2, building2) => this.table.energyBuilding(kind, id2, building2),
          repairQueued: (kind, id2) => this.table.repairQueued(kind, id2),
          readPlace: (kind, id2, what) => {
            this.store.markWritten(`place:${kind}:${id2}`, w.doneAt);
            this.store.markWritten(`energy:${kind}:${id2}`, w.doneAt);
            this.table.markOld(what, w.doneAt, kind, id2);
            if (!this.d.needs().has("table")) return;
            const small = what === "energy" && kind === "planet";
            this.reader.want({ key: `${small ? "energy" : "place"}:${kind}:${id2}`, path: small ? `planets/${id2}/resource-snapshot?verifyProduction=1` : `${kind}s/${id2}`, reason: "action", after: w.doneAt });
          }
        });
      } finally {
        this.acting = false;
      }
      const m = this.store.data("missions");
      if (m) this.fleets = m.missions;
      for (const x of m?.missions ?? []) {
        this.flew.add(x.id);
        if (had.has(x.id) || !x.from || x.type === "ally_help") continue;
        const { kind, id: id2 } = x.from;
        if (x.id < 0) this.leftAt.set(`${kind}:${id2}`, { at: w.doneAt, n: (this.leftAt.get(`${kind}:${id2}`)?.n ?? 0) + 1 });
        this.store.markWritten(`port:${kind}:${id2}`, w.doneAt);
        this.changedAt(kind, id2, w.doneAt, "action");
      }
      this.keep(snapshotPieces(w.reply()), { sentAt: w.doneAt, fresh: true });
      this.d.changed();
    }
    event(name, payload) {
      if (this.stopped || this.d.blocked()) return;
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
      if (name === "new_message") this.noteArrived(payload);
      let p = payload;
      if (name === "fleet_update" && !p?.type) p = { ...p, type: this.fleets?.find((m) => m.id === Number(p?.missionId))?.type };
      if (name === "new_message" && p?.messageType === "system") for (const n of newsOf(noteOf(p))) this.want(n, "time", now);
      const e = effectOf(name, p, (r) => {
        const ids2 = this.store.data("research")?.power;
        if (ids2?.length && Number(r?.researchDefId)) return ids2.includes(Number(r.researchDefId));
        const key2 = this.studied.get(Number(r?.planetId));
        return key2 === void 0 ? void 0 : POWER.has(key2);
      });
      if (!e) return;
      for (const n of e.reads ?? []) this.want(n, n === "allyHelp" || n === "empire" ? "event" : "time", now);
      for (const n of e.tabs ?? []) this.wantOnFleet(n, "event", now);
      const at3 = e.place;
      if (e.ships && e.energy && at3 && this.d.needs().has("table")) this.table.markOld("energy", now, at3.kind, at3.id);
      else if (e.ships && at3) this.shipsAt(at3.kind, at3.id, now, "event");
      else if (e.ships) this.shipsAnywhere(now);
      if (e.energy && at3) this.table.markOld("energy", now, at3.kind, at3.id);
      else if (e.energy) this.table.allChanged(now);
      if (e.built && at3) {
        this.table.done(at3.kind, at3.id, e.built.key, e.built.level);
        if (!this.d.needs().has("table")) this.shipsAt(at3.kind, at3.id, now, "event");
      }
      if (name !== "fleet_update") return;
      const id2 = Number(p?.missionId);
      if (p?.type === "relocate_outpost" && p.event === "arrived" && id2) this.landed(id2);
      if (p?.event === "returned" && this.fleets && !this.flew.has(id2)) this.shipsAnywhere(now);
    }
    /** The connection was lost, or the computer slept. */
    back(gap, now) {
      this.lost(now);
      if (gap > LONG_GAP_MS) {
        this.table.markOld("all", now - LONG_GAP_MS);
        this.readOld(now - LONG_GAP_MS);
        return;
      }
      if (gap > GAP_MS) this.readOld(now - gap);
      this.want("activity", "event", now);
      this.want("allyHelp", "event", now);
      if (gap > SHORT_GAP_MS) this.table.markOld("energy", now);
    }
    /** Signals may have been lost until now. */
    lost(now) {
      this.missedUntil = now;
      this.missed.restart();
      for (const n of FLEET) if (this.store.get(n)) this.onFleet.set(n, now);
    }
    readOld(before) {
      const needs2 = this.d.needs();
      for (const r of ROUTES) if (!needs2.has(r.name) && this.store.get(r.name)) this.miss(r.name, before);
      for (const n of needs2) {
        const e = this.store.get(n);
        if (e && !FLEET.includes(n) && sureAt(e) < before) this.want(n, "back", before);
      }
      this.askForMissing("start");
    }
    onVisible = () => {
      const now = Date.now();
      if (now - this.lastTick < -6e4) this.clockBack(now, now - this.lastTick);
      if (this.d.win.document.visibilityState !== "visible") {
        this.lastTick = Math.min(this.lastTick, now);
        this.hiddenAt = now;
        this.releaseLock?.();
        return;
      }
      this.takeLock();
      const slept = this.slept || now - this.lastTick > LONG_GAP_MS;
      const marked = this.slept && now - this.lastTick <= LONG_GAP_MS;
      this.slept = false;
      this.lastTick = now;
      if (this.started && this.hiddenAt !== null) {
        if (slept) {
          if (!marked) this.table.markOld("all", now - LONG_GAP_MS);
          this.readOld(now - LONG_GAP_MS);
          this.lost(now);
        }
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
      if (gap > LONG_GAP_MS) this.table.markOld("all", now - LONG_GAP_MS);
      if (Math.abs(now - this.saidOpen) >= 6e4) {
        this.saidOpen = now;
        this.table.isOpen();
      }
      if (this.d.win.document.visibilityState !== "visible") {
        if (gap > LONG_GAP_MS) this.slept = true;
        return;
      }
      if (gap > LONG_GAP_MS) this.back(gap, now);
      if (!this.started) return;
      for (const [name, times2] of this.finishTimes()) {
        const e = this.store.get(name);
        if (!e) continue;
        const passed = times2.map((t) => t - this.offset).filter((t) => t > sureAt(e) && t + 2e3 < now);
        if (!passed.length) continue;
        if (FLEET.includes(name)) this.wantOnFleet(name, "event", Math.max(...passed));
        else this.want(name, "time", Math.max(...passed));
      }
      this.catchUp(now);
      this.missed.settle();
      this.table.check();
      this.d.changed();
    }
    /** What waited for its moment. */
    catchUp(now) {
      for (const [k2, f] of this.attacks) if (f.at + 5e3 < this.serverNow()) {
        this.attacks.delete(k2);
        this.changedAt(f.kind || "planet", f.id, now, "event");
      }
      for (const at3 of this.routesAt.filter((t) => t <= now)) this.want("routes", "time", at3);
      this.routesAt = this.routesAt.filter((t) => t > now);
      if (this.fleetOpen()) for (const [name, at3] of this.onFleet) {
        this.onFleet.delete(name);
        this.want(name, "event", at3);
      }
      const needs2 = this.d.needs();
      const routes = this.store.get("routes");
      if (routes && needs2.has("routes") && routes.sentAt < now - ROUTES_MS) this.want("routes", "back", sureAt(routes) + 1);
      const lists = /* @__PURE__ */ new Set([...LISTS.map(([, l2]) => l2), "surveyWork", ...FLEET]);
      for (const n of needs2) {
        const e = this.store.get(n);
        if (e && !lists.has(n) && sureAt(e) < this.missedUntil && e.sentAt < now - CATCH_UP_MS) this.want(n, "back", this.missedUntil);
      }
      const l = this.store.get("msgSystem");
      if (l && needs2.has("msgOlder") && l.sentAt < this.missedUntil) this.want("msgSystem", "time", this.missedUntil);
    }
    /** When the limits on reads let the last of what waits go, in the game's time. null: nothing waits long. */
    heldUntil() {
      const t = this.reader.heldUntil();
      return t === null ? null : t + this.offset;
    }
    /** The computer's clock was put back. Everything timed by the old clock would look newest until the time catches up. */
    clockBack(now, gap) {
      this.offset -= gap;
      this.since = Math.min(this.since, now);
      this.store.clockBack(now);
      this.table.clockBack();
      this.reader.forget();
      this.grew.clear();
      this.skipped.clear();
      this.onFleet.clear();
      this.leftAt.clear();
      this.routesAt = this.routesAt.map(() => now);
      this.lost(now);
      this.counted = {};
      this.older = null;
      if (this.lostAt !== null) this.lostAt = now;
      if (this.started) this.askForMissing("start");
    }
    finishTimes() {
      const real2 = (l) => l.filter((t) => typeof t === "number" && t < Number.MAX_SAFE_INTEGER);
      const a = this.store.data("activity") ?? [];
      const ends = (c) => [...c.build.items, ...c.yard.items].map((i) => i.ends);
      const m = this.store.data("missions")?.missions ?? [];
      const landing = (l, type2) => l.filter((x) => x.id > 0 && x.type.startsWith(type2)).flatMap((x) => [x.arrivesAt, x.returnsAt]);
      return [
        ["activity", real2(a.flatMap((p) => [p.researchEnds, ...ends(p), ...p.moons.flatMap(ends)]))],
        ["missions", real2(m.filter((x) => x.id > 0).flatMap((x) => [x.arrivesAt, x.homeAt, x.returnsAt]))],
        ["allyHelp", real2([this.store.data("allyHelp")?.slotAt])],
        ["artifacts", real2([...this.store.data("artifacts")?.studying ?? [], ...landing(m, "artifact_")])],
        ["outposts", real2([...(this.store.data("outposts") ?? []).map((o) => o.builtAt), ...landing(m, "relocate_outpost")])],
        ["camps", real2(this.store.data("campsBack") ?? [])],
        ["leader", real2([this.store.data("leader")?.back])]
      ];
    }
    /** One tab at a time, and the next one only when what this one saved has reached it. */
    alone(fn) {
      const { win: win2 } = this.d;
      const { locks } = win2.navigator;
      if (!locks) return Promise.resolve(fn());
      return new Promise((done, failed2) => {
        locks.request("nlc1:read", () => {
          done(fn());
          return new Promise((free2) => {
            win2.setTimeout(free2, SHARED_MS);
          });
        }).catch(failed2);
      });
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
    /** Ends a read that is on its way when everything stops. */
    cut = new AbortController();
    async send(path, fresh) {
      if (!this.d.guard.may("read", path)) return 0;
      const sentAt = Date.now();
      const stop = new AbortController();
      for (const s of [this.cut.signal, AbortSignal.timeout(LIMITS.timeout)]) s.addEventListener("abort", () => stop.abort(), { once: true, signal: stop.signal });
      const res = await this.realFetch.call(this.d.win, `/api/${path}`, {
        credentials: "same-origin",
        headers: { Accept: "application/json", ...fresh ? { "x-bypass-read-cache": "1" } : {} },
        signal: stop.signal
      });
      if (res.ok) {
        const [p, query = ""] = path.split("?");
        this.reply({ path: p, query, sentAt, fresh, json: await res.json() });
        const rows2 = this.store.dump().filter(([k2, e]) => e.sentAt === sentAt && !/^(place:planet|energy|full|incoming|msgOlder)/.test(k2));
        if (rows2.length) this.tabs?.postMessage({ read: rows2, v: SHAPES, player: this.player, host: this.d.win.location.hostname });
      } else this.d.guard.refused(await res.json().catch(() => null), path, "ours");
      return res.status;
    }
    /** What another page of the same player can go on with. The planet table has its own saved item. */
    handOver() {
      if (this.player === null || this.stopped) return null;
      const needs2 = this.d.needs();
      return {
        v: SHAPES,
        player: this.player,
        host: this.d.win.location.hostname,
        offset: this.offset,
        rows: this.store.dump().filter(([k2]) => !/^(place|energy|port|incoming|msgOlder)/.test(k2) && needs2.has(needOf(k2))).map(([k2, e]) => [k2, k2 === "allyHelp" ? { ...e, data: withoutNames(e.data) } : e]),
        wrote: this.store.writes(Date.now()),
        todo: this.reader.waiting().filter((q) => q.after > 1 && !/^(place|energy):|^me$/.test(q.key))
      };
    }
    onLeave = () => {
      const h2 = this.handOver();
      if (h2) this.d.saved.keepForReload(h2);
    };
    /** After a reload of the same tab, data under 10 minutes old is used again instead of being read again. */
    restore() {
      const h2 = this.readHandOver(this.d.saved.takeReload());
      if (!h2) return;
      this.offset = h2.offset;
      this.timed = "guess";
      this.kept = h2;
      this.missedUntil = Date.now();
    }
    readHandOver(raw2) {
      const r = raw2;
      if (!r || r.v !== SHAPES || typeof r.player !== "number" || r.host !== this.d.win.location.hostname || !Array.isArray(r.rows)) return null;
      const now = Date.now();
      return {
        v: SHAPES,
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
        const h3 = this.handOver();
        if (h3?.rows.length) this.tabs?.postMessage({ give: h3 });
        return;
      }
      if (e.data?.read) {
        const { read: read2, v, player, host } = e.data;
        if (v !== SHAPES || player !== this.player || host !== this.d.win.location.hostname || !Array.isArray(read2)) return;
        for (const [key2, x] of read2) if (typeof x?.sentAt === "number" && this.d.needs().has(needOf(key2))) this.keep([{ ...x, key: key2, ...key2 === "allyHelp" ? { last: true } : {} }], x);
        this.d.changed();
        return;
      }
      const h2 = this.readHandOver(e.data?.give);
      if (!h2 || h2.player !== this.player || Math.abs(Date.now() - this.askedAt) > ANSWER_MS2) return;
      this.kept = h2;
      this.useKept();
      this.checkNews();
      this.checkLists();
      this.d.changed();
    };
    /** Uses the data kept across a reload, once we know it is the same player. */
    useKept() {
      const k2 = this.kept;
      this.kept = null;
      if (k2?.player === this.player) {
        const named5 = this.store.data("allyHelp")?.nameless === void 0 && !!this.store.get("allyHelp");
        const old = (key2) => !this.commandCenter && /^(ships|empire)$|^stock:/.test(key2);
        this.store.restore(k2.rows.filter(([key2]) => !(named5 && key2 === "allyHelp") && !old(key2)), k2.wrote);
        for (const [key2, e] of k2.rows) if (this.store.get(key2)?.sentAt === e.sentAt) this.reader.got(key2, e.sentAt, sureAt(e));
        for (const q of k2.todo) this.todo.push(q);
        if (this.started) this.askTodo();
      }
      this.fleets = this.store.data("missions")?.missions ?? this.fleets;
      for (const m of this.fleets ?? []) this.flew.add(m.id);
      this.table.onData("activity");
    }
  };
  function together(...lists) {
    return [...new Map(lists.flat().map((n) => [n.id, n])).values()].sort((a, b) => b.id - a.id).slice(0, MOST_NOTES);
  }
  function firstPage(query) {
    const q = new URLSearchParams(query);
    return ["cursor", "before", "beforeId", "after"].every((k2) => !q.get(k2)) && Number(q.get("page") ?? 1) <= 1 && Number(q.get("offset") ?? 0) <= 0;
  }

  // src/storage.ts
  var LIMIT = 2e4;
  var RELOAD_LIMIT = 1e5;
  var SCRIPT_LIMIT = 1e6;
  var SPARE = 5e5;
  var PREFIX = "nlc1:";
  var SCRIPT = `${PREFIX}update-script`;
  var OLD_TEMPLATES = "nl2.fl-tpl.v";
  var SWITCHED = `${PREFIX}switched`;
  var SIGNALS = `${PREFIX}signals`;
  var SPARABLE = ["sent", "warnings", "reads:", "planets:", "seen:", "unread:", "missed:"];
  var NOTICE = "nexus_automation_guard_notice=";
  var MUTE_EVENT = "nexus-idle-reminder";
  var MUTES = "nexus-idle:v1:";
  function browserStorage(win2) {
    const idleName = (player, kind, id2, queue3) => `${MUTES}${win2.location.hostname.split(".")[0]}:${player}:${kind}:${id2}:${queue3}`;
    const active = (until3) => until3 === "forever" || Number(until3) > Date.now();
    const inGame = (name) => {
      const raw2 = win2.localStorage.getItem(name);
      return raw2 === "forever" ? raw2 : raw2 === null ? null : Number(raw2);
    };
    const setInGame = (name, until3) => until3 === null ? win2.localStorage.removeItem(name) : win2.localStorage.setItem(name, String(until3));
    const yardsName = (player) => `yards:${win2.location.hostname}:${player}`;
    const ownYards = (player) => {
      const all = self.read(yardsName(player));
      return all && typeof all === "object" ? Object.fromEntries(Object.entries(all).filter(([, until3]) => active(until3))) : {};
    };
    const order2 = (until3) => !active(until3) ? 0 : until3 === "forever" ? Infinity : until3;
    const muteYard = (player, id2, name, until3, yard) => {
      const own = ownYards(player);
      const shared = inGame(name);
      const other = yard === "planetary" ? "orbital" : "planetary";
      const now = own[`${id2}:${other}`] ?? null;
      const want = { [yard]: until3, [other]: order2(now) > order2(shared) ? now : shared };
      const both2 = [want.planetary, want.orbital].sort((a, b) => order2(a) - order2(b))[0];
      const next = order2(both2) ? both2 : null;
      for (const y of [yard, other]) {
        if (active(want[y]) && want[y] !== next) own[`${id2}:${y}`] = want[y];
        else delete own[`${id2}:${y}`];
      }
      const longer = order2(next) > order2(shared);
      if (longer) setInGame(name, next);
      if (self.writeFirst(yardsName(player), own) === "saved" && !longer) setInGame(name, next);
    };
    const self = {
      gameMining(player) {
        const out2 = { retreat: 50, highway: true };
        try {
          const of2 = (what, end = "") => win2.localStorage.getItem(`${what}:${win2.location.hostname.split(".")[0]}:${player}${end}`);
          out2.highway = of2("nexus-highway", ":mine") !== "false";
          const r = JSON.parse(of2("nexus-mining-retreat") ?? "null");
          if ([30, 50, 70].includes(r?.threshold)) out2.retreat = r.threshold;
          if (r?.enabled === false) out2.retreat = null;
        } catch {
        }
        return out2;
      },
      writeFirst(name, value) {
        let r = self.write(name, value);
        try {
          for (const start of SPARABLE) {
            if (r !== "full") return r;
            for (const k2 of Object.keys(win2.localStorage)) if (k2.startsWith(PREFIX + start)) win2.localStorage.removeItem(k2);
            r = self.write(name, value);
          }
        } catch {
        }
        return r;
      },
      automationNotice() {
        try {
          return win2.document.cookie.split("; ").find((c) => c.startsWith(NOTICE))?.slice(NOTICE.length) || null;
        } catch {
          return null;
        }
      },
      muted(player, kind, id2, queue3, yard) {
        try {
          if (queue3 === "research") return `${id2}:research` in ownYards(player);
          return active(inGame(idleName(player, kind, id2, queue3))) || !!yard && `${id2}:${yard}` in ownYards(player);
        } catch {
          return false;
        }
      },
      mute(player, kind, id2, queue3, until3, yard) {
        try {
          const name = idleName(player, kind, id2, queue3);
          if (queue3 === "research") {
            const own = ownYards(player);
            if (until3 === null) delete own[`${id2}:research`];
            else own[`${id2}:research`] = until3;
            self.writeFirst(yardsName(player), own);
          } else if (yard) muteYard(player, id2, name, until3, yard);
          else {
            for (const start of ["", ...SPARABLE]) {
              if (start) {
                for (const k2 of Object.keys(win2.localStorage)) if (k2.startsWith(PREFIX + start)) win2.localStorage.removeItem(k2);
              }
              try {
                setInGame(name, until3);
                break;
              } catch {
              }
            }
          }
        } catch {
        }
        win2.dispatchEvent(new Event(MUTE_EVENT));
      },
      read(name) {
        try {
          const raw2 = win2.localStorage.getItem(PREFIX + name);
          return raw2 === null ? void 0 : JSON.parse(raw2);
        } catch {
          return void 0;
        }
      },
      write(name, value) {
        const raw2 = JSON.stringify(value);
        if (raw2.length > LIMIT) return "too-big";
        const save = () => {
          try {
            win2.localStorage.setItem(PREFIX + name, raw2);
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
      readOldTemplates() {
        try {
          return JSON.parse(win2.localStorage.getItem(OLD_TEMPLATES) ?? "null");
        } catch {
          return null;
        }
      },
      onOtherTab(fn) {
        const h2 = (e) => {
          if (e.key?.startsWith(PREFIX)) fn(e.key.slice(PREFIX.length));
          else if (e.key?.startsWith(MUTES)) fn(e.key);
        };
        win2.addEventListener("storage", h2);
        return () => win2.removeEventListener("storage", h2);
      },
      takeReload() {
        try {
          const raw2 = win2.sessionStorage.getItem(PREFIX + "reload");
          if (raw2 === null) return void 0;
          win2.sessionStorage.removeItem(PREFIX + "reload");
          return JSON.parse(raw2);
        } catch {
          return void 0;
        }
      },
      keepForReload(value) {
        try {
          const raw2 = JSON.stringify(value);
          if (raw2.length <= RELOAD_LIMIT) win2.sessionStorage.setItem(PREFIX + "reload", raw2);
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
      dropSignals() {
        try {
          win2.localStorage.removeItem(SIGNALS);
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
    return self;
  }

  // src/ui/dialog.ts
  var nameOf = (e) => e.getAttribute("aria-label") ?? e.textContent;
  var DOUBLE_MS = 500;
  var Dialog = class {
    doc;
    title;
    /** A question with its own buttons: a small window, with no Close button. */
    small;
    /** A few words next to the title. */
    note;
    shade = null;
    back = null;
    /** Stands next to the title, each time it opens. */
    beside = null;
    /** Called when it closes, however that happens. */
    closed = null;
    /** While this says so, the player can't close it. */
    hold = null;
    opened = 0;
    constructor(doc2, title, small = false, note = "") {
      this.note = note;
      this.small = small;
      this.doc = doc2;
      this.title = title;
    }
    get isOpen() {
      return !!this.shade?.isConnected;
    }
    /** Opens the window and lets the caller fill it. Does nothing when it is already open. */
    open(fill2) {
      if (this.shade?.isConnected) return;
      this.back = this.doc.activeElement;
      const shade = el(this.doc, "div", "nlc-shade");
      const box = el(this.doc, "div", `nlc-set${this.small ? " nlc-small" : ""}`);
      box.tabIndex = -1;
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.setAttribute("aria-label", this.title);
      const head = el(this.doc, "header");
      const shut = el(this.doc, "button", "nlc-btn", "Close");
      shut.type = "button";
      shut.addEventListener("click", (e) => {
        if (e.detail < 2) this.leave();
      });
      const name = el(this.doc, "h2", "", this.title);
      if (this.note) name.append(" ", el(this.doc, "small", "", this.note));
      head.append(name, ...this.beside?.() ?? [], ...this.small ? [] : [shut]);
      box.append(head);
      shade.append(box);
      shade.addEventListener("mousedown", (e) => {
        if (e.target !== shade) return;
        e.preventDefault();
        if (Date.now() - this.opened > DOUBLE_MS) this.leave();
      });
      shade.addEventListener("keydown", (e) => {
        e.stopPropagation();
        if (e.repeat && (e.key === "Enter" || e.key === " ")) e.preventDefault();
        if (e.key === "Escape") this.leave();
        if (e.key !== "Tab") return;
        const all = [...box.querySelectorAll("a,button,input,select,summary")].filter((x) => x.getClientRects().length);
        const first2 = all[0];
        const last = all[all.length - 1];
        const now = this.doc.activeElement;
        const outside = !all.includes(now);
        if (e.shiftKey && (now === first2 || outside)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (now === last || outside)) {
          e.preventDefault();
          first2.focus();
        }
      });
      this.doc.body.append(shade);
      this.shade = shade;
      this.opened = Date.now();
      fill2(box);
      (this.small ? box.querySelector("button") ?? box : shut).focus({ preventScroll: true });
    }
    /** Fills an open window again, below its title. Keeps the scroll place, and the focus on the same control. */
    refresh(fill2) {
      const box = this.shade?.isConnected ? this.shade.querySelector(".nlc-set") : null;
      if (!box) return;
      const top = box.scrollTop;
      const was = box.contains(this.doc.activeElement) ? this.doc.activeElement : null;
      while (box.childElementCount > 1) box.lastElementChild.remove();
      fill2(box);
      box.scrollTop = top;
      const now = this.doc.activeElement;
      if (was?.isConnected || !was && now?.closest(".nlc-set")) return;
      const all = [...box.querySelectorAll("button,input,select,summary")];
      const same2 = was && all.find((x) => x.tagName === was.tagName && nameOf(x) === nameOf(was) && x.getClientRects().length);
      (same2 || all[0])?.focus({ preventScroll: true });
      if (same2 instanceof HTMLInputElement) {
        const v = same2.value;
        same2.value = "";
        same2.value = v;
      }
    }
    /** The player closes it. */
    leave() {
      if (!this.hold?.()) this.close();
    }
    close() {
      if (!this.shade) return;
      this.shade.remove();
      this.shade = null;
      const back = this.back;
      const to = back && !back.isConnected ? [...this.doc.querySelectorAll(".nlc-set button")].find((x) => nameOf(x) === nameOf(back)) : back;
      if (to instanceof HTMLElement) to.focus();
      this.closed?.();
    }
  };

  // src/tables/art.ts
  var snake2 = (k2) => k2.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
  var resArt = (r) => `/images/resources/${snake2(r)}.webp`;
  var headArt = (p) => `/api/images/page-heroes/${p}.webp`;
  var GAS = /* @__PURE__ */ new Set(["solar_plant", "hydrogen_processor", "quantum_synthesizer"]);
  function itemArt(page, key2, planetType) {
    const k2 = encodeURIComponent(key2);
    if (page === "research") return `/api/images/research/${k2}.webp`;
    if (page === "shipyard") return `/api/images/ships/terran/${k2}.webp?v=20260517-ships-v1`;
    const kind = planetType === "gas_giant" && GAS.has(key2) ? "_gas_giant" : key2 !== "rare_extractor" ? "" : planetType === "ice" ? "_ice" : /^(volcanic|plasma)$/.test(planetType) ? "_plasma" : "";
    return `/api/images/buildings/terran/${k2}${kind}.webp?v=20260517-buildings-v2`;
  }
  var cargoKey = snake2;

  // src/tables/effects.ts
  var PLAIN = {
    terraforming_station: "+1 building slot",
    diplomatic_embassy: "+2 pact slots",
    quantum_nexus: "Faster research, builds",
    trade_hub: "Alliance trade orders",
    p_shipyard: "More ship types",
    orbital_dock: "More ship types",
    aa_turret: "Shoots down shuttles",
    garrison: "Guards your storage",
    storage_cloaking: "Hides part of your stock",
    defense_traps: "Destroys some shuttles",
    ew_system: "−2% attacker accuracy",
    logistics_hub: "+1 auto-delivery route",
    construction_yard: "−5% building time",
    // Only for some races.
    silicate_resonance: "+15% silicates per neighbor",
    lattice_forge: "+10% ship HP",
    hive_nexus: "+15% max population",
    spawning_pool: "Trains garrison troops"
  };
  var list4 = (a) => Object.entries(a);
  var people = (n, plus) => [n.storage > 0 && `${plus}${full(n.storage)} storage`, n.rare > 0 && `${plus}${full(n.rare)} rare storage`, n.people > 0 && `${plus}${full(n.people)} population`, n.growth > 0 && `${plus}${+n.growth.toFixed(1)} population growth`].filter((x) => !!x);
  function buildingEffect(b, extra, p) {
    const { def } = b;
    const guns = gunsAt(def, b.next);
    const all = [
      ...list4(extra).filter(([, n]) => n > 0).map(([r, n]) => `+${full(n)} ${inText(r)}/h`),
      def.key === "research_lab" && `Opens Lab ${b.next} research`,
      def.key === "shield_generator" && `+${full(shieldAt(def, b.next) - shieldAt(def, b.next - 1))} shield HP`,
      guns && `${guns.attack ? `${full(guns.attack)} atk, ` : ""}${full(guns.hp)} HP`,
      PLAIN[def.key],
      ...people(roomGain(b, p), "+"),
      ...list4(extra).filter(([, n]) => n < 0).map(([r, n]) => `${full(n)} ${inText(r)}/h`)
    ];
    return all.filter(Boolean).join(", ");
  }
  function buildingTotal(b, level, makes, p, short5 = false) {
    const { def } = b;
    const guns = gunsAt(def, level);
    const amounts2 = [];
    if (makes && level > 0) amounts2.push(`${full(Math.floor(madeAt(b, p, level)))} ${inText(makes[0])}/h`);
    if (def.energy > 0) amounts2.push(`${full(raw(def.energy, level))} energy`);
    amounts2.push(...people({ storage: storageAt(def, level), rare: def.storageAll ? def.storage * level : 0, people: def.people * level, growth: def.growth * level }, ""));
    const uses = def.uses.map(([r, per]) => `${full(raw(per, level))} ${inText(r)}/h`);
    const rest = [
      ...def.key === "shield_generator" ? [`${full(shieldAt(def, level))} shield HP`] : [],
      ...guns ? [`${guns.attack ? `${full(guns.attack)} attack, ` : ""}${full(guns.hp)} HP`] : [],
      ...def.key === "ew_system" ? [`−${Math.min(20, 2 * level)}% attacker accuracy`] : []
    ];
    const made2 = amounts2.length ? [`${amounts2.join(", ")}${short5 ? "" : " before bonuses"}`] : [];
    const all = [...made2, ...rest, ...uses.length ? [`${short5 ? "−" : "uses "}${uses.join(short5 ? ", −" : " and ")}`] : []];
    return all.join(", ") || (short5 && !def.key.startsWith("ew") ? PLAIN_DONE[def.key] ?? "" : "");
  }
  var PLAIN_DONE = Object.fromEntries(["trade_hub", "quantum_nexus", "aa_turret", "garrison", "storage_cloaking", "defense_traps", "spawning_pool"].map((k2) => [k2, PLAIN[k2]]));
  function gunKind(key2) {
    const g = GUN_KIND[key2];
    return g ? `${g.weapon ? `${words(g.weapon)} weapon, ${g.armor}` : words(g.armor)} armor.` : "";
  }
  var PERCENT = {
    production_bonus: "*",
    rare_production_bonus: "*",
    energy_bonus: "energy",
    solar_energy_bonus: "solar energy",
    build_speed_bonus: "build speed",
    storage_bonus: "storage",
    rare_storage_bonus: "rare storage",
    population_bonus: "max population",
    pop_capacity_bonus: "max population",
    pop_growth_bonus: "population growth",
    attack_bonus: "attack",
    laser_attack_bonus: "laser attack",
    kinetic_attack_bonus: "kinetic attack",
    plasma_attack_bonus: "plasma attack",
    missile_attack_bonus: "missile attack",
    ion_attack_bonus: "ion attack",
    bomber_attack_bonus: "bomber attack",
    dreadnought_attack_bonus: "dreadnought attack",
    planetary_attack_bonus: "planetary siege",
    ship_hp_bonus: "ship HP",
    research_speed_bonus: "research speed",
    shipyard_speed_bonus: "yard speed",
    ship_cost_bonus: "-ship cost",
    fleet_size_bonus: "fleet size",
    ship_speed_bonus: "ship speed",
    ftl_speed_bonus: "ship speed",
    fuel_cost_bonus: "-fuel cost",
    cargo_bonus: "cargo",
    damage_reduction: "-damage taken",
    shield_regen_bonus: "shield regen",
    trade_profit_bonus: "-market fee",
    garrison_bonus: "garrison",
    planetary_defense_bonus: "planetary defense",
    ship_shield_bonus: "ship shields",
    nanobot_repair_bonus: "hull repair",
    phase_shield_dodge: "dodge",
    fleet_tactics_bonus: "first-round attack",
    armor_pierce: "piercing",
    torpedo_bonus: "missiles vs capitals",
    ion_disable_chance: "shield disable",
    aa_intercept_bonus: "AA intercept",
    counter_intel_bonus: "counter-intel",
    transport_speed_bonus: "transport speed",
    building_hp_bonus: "building HP",
    morale_loss_reduction: "-morale loss",
    cyber_attack_bonus: "cyber attack",
    shuttle_cargo_bonus: "shuttle cargo",
    trade_commission_bonus: "-market commission"
  };
  var COUNT = { colony_slots: "colony slot", moon_slots: "moon slot", fleet_slots: "fleet slot", carrier_hangar_bonus: "hangar slot" };
  var FIXED = /* @__PURE__ */ new Set(["colony_slots", "moon_slots", "visibility_range", "arm_visibility", "galaxy_visibility", "torpedo_bonus"]);
  function amount(e, levels) {
    const by = FIXED.has(e.type) ? 1 : levels;
    if (e.type.startsWith("unlock_")) return { name: `Unlocks ${words(e.building || e.ship || e.feature)}` };
    const what = COUNT[e.type];
    if (what) {
      const n = (e.slots || e.value) * by;
      return { name: `${what}${n === 1 ? "" : "s"}`, n: `+${full(n)}` };
    }
    if (e.type === "jump_cooldown_reduction" && e.value > 0) return { name: "jump cooldown", n: by ? `−${span(e.value * by)}` : "0m" };
    if (e.type === "probe_range_bonus" && e.value > 0) return { name: "probe range", n: `+${full(e.value * by)}` };
    const name = PERCENT[e.type];
    if (!name) return { name: words(e.type) };
    if (!e.value) return null;
    const pct = `${+(Math.abs(e.value) * by * 100).toFixed(1)}%`;
    if (name === "*") {
      const r = resOf(e.resource);
      return { name: r ? inText(r) : words(e.resource), n: `+${pct}` };
    }
    return name.startsWith("-") ? { name: name.slice(1), n: `−${pct}` } : { name, n: `+${pct}` };
  }
  var together2 = (l, levels) => l.map((e) => amount(e, levels)).filter((x) => !!x).map((x) => x.n ? `${x.n} ${x.name}` : x.name).join(", ");
  function techEffect(t) {
    return t.done ? together2(t.effects, t.level) : together2(t.level > 0 ? t.effects.filter((e) => !e.type.startsWith("unlock_")) : t.effects, 1);
  }
  function techParts(t) {
    return t.effects.flatMap((e) => {
      if (e.building || e.ship) return [{ text: `Unlocks ${words(e.building || e.ship)}`, to: [e.building ? "buildings" : "shipyard", e.building || e.ship] }];
      const next = amount(e, t.done ? t.level : t.level + 1);
      if (!next?.name) return [];
      const name = next.name[0].toUpperCase() + next.name.slice(1);
      if (!next.n) return [{ text: name }];
      if (t.done || FIXED.has(e.type)) return [{ text: `${name} ${next.n}` }];
      return [{ text: `${name} ${t.level ? amount(e, t.level).n : "0"} → ${next.n}` }];
    });
  }

  // src/tables/model.ts
  var LAST2 = [["lock", "Unavailable"], ["on", "Unavailable"], ["done", "Completed"], ["hid", "Hidden"]];
  var DAMAGED = "Damaged";
  var sectionOf = (r) => LAST2.find(([s]) => s === r.state)?.[1] ?? r.group;
  var said = (text, warn = false) => ({ parts: [{ text }], ...warn ? { warn } : {} });
  function upgradeEnds(b, now) {
    if (!b?.upgrading || b.fixing) return null;
    const l = b.levels.find((x) => x.status !== "pending");
    if (l && l.target < b.level) return null;
    if (!l || l.ends === null) return void 0;
    return l.ends > now ? l.ends : null;
  }
  var LOSES_10 = "You get 90% of the resources back. 10% are lost.";
  var MAY_LOSE_10 = "It may have started already. Then you get 90% of the resources back and 10% are lost.";
  function waits(now) {
    let ahead2 = false;
    return ({ active, hold, starts, ends }) => {
      const begun = active || hold ? true : starts !== null ? starts <= now : ahead2 ? false : null;
      ahead2 = hold || begun === false || ends !== null && ends > now;
      return begun;
    };
  }
  var lacks = (cost, have2) => Object.entries(cost).some(([r, n]) => n > Math.floor(have2[r] ?? 0));
  var missing = (cost, have2) => Object.fromEntries(Object.entries(cost).map(([r, n]) => [r, n - Math.floor(have2[r] ?? 0)]).filter(([, n]) => Number(n) > 0));
  var share = (from, to, now) => from === null || to === null || to <= from ? null : Math.min(1, Math.max(0, (now - from) / (to - from)));

  // src/tables/buildings.ts
  var CATS = { resource: "Resource", energy: "Energy", storage: "Utility", utility: "Utility", military: "Military", defense: "Defense" };
  var CAT_LIST = ["Resource", "Energy", "Utility", "Military", "Defense"];
  var GROUPS = [DAMAGED, "Resource", "Energy", "Utility", "Military", "Fleet Defense", "Ground Defense"];
  var GROUND2 = /* @__PURE__ */ new Set(["garrison", "storage_cloaking", "defense_traps"]);
  var groupOf = (key2, cat) => cat !== "Defense" ? cat : GROUND2.has(key2) ? "Ground Defense" : "Fleet Defense";
  function check(n, c) {
    if (n.type === "building") {
      const b = c.planet.buildings.find((x) => x.def.key === n.key);
      return { text: `${n.key === "research_lab" ? "Lab" : b?.def.name ?? words(n.key)} ${n.level}`, to: ["buildings", n.key], met: (b?.level ?? 0) >= n.level };
    }
    if (n.type === "research") {
      if (!c.research) return null;
      const t = c.research.techs.find((x) => x.key === n.key);
      return { text: `${t?.name ?? words(n.key)}${n.level > 1 ? ` ${n.level}` : ""}`, to: ["research", n.key], met: !!t && t.level >= n.level };
    }
    if (n.type === "zone") return { text: and(n.zones.map(words)), met: n.zones.includes(c.planet.zone) };
    if (n.type === "role") return { text: "Leader or deputy", met: false };
    return n.key ? { text: words(n.key), met: false } : null;
  }
  function locked(b, c, needs2) {
    if (c.planet.zone === "sentinel" && b.def.category === "defense") return [{ text: "Sentinel Space" }];
    if (b.def.disabled) return [{ text: b.def.disabled === "rareExtractorPlanetTypeRestricted" ? "Wrong planet" : "Not on this planet" }];
    if (b.level > 0) return null;
    const at3 = c.elsewhere.get(b.def.key);
    if (at3 && !b.levels.length) return [{ text: "Built on", at: at3 }];
    if (b.def.met) return null;
    const why2 = needs2.filter((n) => !n.met).map((n) => n.text === "Leader or deputy" ? { text: n.text } : { ...n, text: `Needs ${n.text}` });
    return why2.length ? why2 : [{ text: "Requirements not met" }];
  }
  var STOPS = {
    research_lab: "During the upgrade, research here pauses and nothing new can start.",
    p_shipyard: "During the upgrade, light and medium ships here pause, and new orders and repairs can’t start. Maintain still works.",
    orbital_dock: "During the upgrade, heavy ships here pause, and new orders and repairs can’t start. Maintain still works."
  };
  function details(b, c, needs2, maxed) {
    const { def } = b;
    const out2 = [];
    if (b.hitByPlayer) {
      const paused = b.paused ? " The upgrade is paused until it is repaired." : "";
      if (b.saved) out2.push(said(`Hit by a player. The repair started in time, so this level is safe.${paused}`));
      else if (b.safeUntil !== null) out2.push(said((b.safeUntil > c.now ? `Hit by a player. This level is safe until ${until(b.safeUntil, c.now)}. Start the repair before then to keep it.` : "Hit by a player. The next successful attack can cost this level.") + paused, true));
      else if (paused) out2.push(said(`Hit by a player.${paused}`, true));
    }
    if (STOPS[def.key] && b.level > 0 && !maxed) out2.push(said(STOPS[def.key], true));
    if (def.text) out2.push(said(def.text));
    if (def.key === "rare_extractor") out2.push(said("Works on Ice planets (Cryo-Ice) and Volcanic planets (Plasma Core)."));
    const kind = gunKind(def.key);
    if (kind) out2.push(said(kind));
    const level = maxed ? b.level : b.next;
    const total4 = buildingTotal(b, level, output(b, c.planet), c.planet);
    if (total4) out2.push({ label: `At level ${level}:`, parts: [{ text: total4 }] });
    if (needs2.length && b.level === 0) out2.push({ label: "Needs:", parts: needs2 });
    return out2;
  }
  function queue2(c) {
    const all = c.planet.buildings.flatMap((b) => b.levels.map((l) => ({ b, l, active: l.status === "in_progress" || l.status === "paused" && b.upgrading })));
    all.sort((x, y) => Number(y.active) - Number(x.active) || x.l.id - y.l.id);
    let free2 = null;
    const start = waits(c.now);
    return all.map(({ b, l, active }) => {
      const down = l.target < b.level;
      const hold = l.status === "paused";
      const length = l.target <= b.level ? ([b.one, b.all].find((x) => x?.target === l.target)?.time ?? NaN) * 1e3 : levelTime(b, l.target, c.planet.speed) * 1e3;
      const starts = active ? b.started ?? (l.ends === null || Number.isNaN(length) ? null : l.ends - length) : free2;
      const ends = l.ends ?? (starts === null || hold || Number.isNaN(length) ? null : starts + length);
      free2 = hold ? null : ends;
      const higher = b.levels.map((x) => x.target).filter((t) => t > l.target).sort((x, y) => x - y);
      const also = higher.length ? `${higher.length > 1 ? "Levels" : "Level"} ${and(higher.map(String))} in the queue ${higher.length > 1 ? "are" : "is"} cancelled too` : "";
      const begun = start({ active, hold, starts, ends });
      const loses = begun === false ? "" : begun ? LOSES_10 : MAY_LOSE_10;
      const job = active && !down && c.jobs?.alliance ? c.jobs.jobs.find((j) => j.building === b.def.id && j.planet === c.planet.id) : void 0;
      return {
        id: `b${l.id}`,
        name: b.def.name,
        label: down ? `demolish to level ${l.target}` : l.target === b.level ? "repair" : `level ${l.target}`,
        art: { kind: "buildings", key: b.def.key },
        active: active || hold,
        starts,
        ends,
        pct: active ? share(starts, ends, c.now) : null,
        ...hold ? { paused: b.paused ? "Paused for repair" : "Paused" } : {},
        ...helpOf(job, { building: b.def.id }, upTo(starts, ends, c.now), c.minutes),
        ...down ? {} : { cancel: { id: l.id, ...loses ? { loses } : {}, ...also ? { also } : {} } }
      };
    });
  }
  function helpOf(job, what, most, minutes) {
    if (!job) return {};
    const n = job.there + job.coming;
    if (!n) return job.asked ? { note: "Your allies can see your request" } : { help: { ...what, label: most ? `Ask for help, up to ${saved(most)} shorter` : "Ask for help", ...tooLittle(most, minutes) ? { off: whyLittle(minutes) } : {} } };
    const less2 = job.saved >= 6e4 ? ` Allies saved ${savedText(job.saved)}.` : "";
    return { note: (job.full ? "No more brigades needed." : `Brigades: ${job.there} here, ${job.coming} on the way.`) + less2 };
  }
  var savedText = (ms) => {
    const m = Math.floor(ms / 6e4);
    return m >= 1440 ? `${Math.floor(m / 1440)}d ${Math.floor(m % 1440 / 60)}h` : m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`;
  };
  function row2(b, c) {
    const p = c.planet;
    const { def } = b;
    const waiting2 = b.levels.length > 0 || b.upgrading || b.pending;
    const maxed = def.maxLevel > 0 && b.next > def.maxLevel;
    const top = b.repair ? unpaidDamage(b.repair, c.now) : 0;
    const repairs = canRepair(b) || top > 0 && !!b.repair?.running;
    if (maxed && waiting2 && !repairs) return null;
    const needs2 = def.needs.map((n) => check(n, c)).filter((x) => !!x);
    const why2 = maxed ? null : locked(b, c, needs2);
    const extra = maxed ? {} : gain(b, p);
    const cat = CATS[def.category] ?? "Utility";
    const group = groupOf(def.key, cat);
    const lines2 = details(b, c, needs2, maxed);
    const effect = maxed ? buildingTotal(b, b.level, output(b, p), p, true) : buildingEffect(b, extra, p);
    const out2 = {
      id: def.id,
      own: b.id,
      key: def.key,
      name: def.name,
      cat,
      group,
      lines: lines2,
      words: plain([def.name, def.key, cat, group, effect, ...lines2.filter((l) => !l.warn).flatMap((l) => l.parts.map((x) => x.text))].join("\n")),
      state: "ready",
      level: maxed ? [b.level] : [b.next - 1, b.next],
      effect,
      cost: maxed ? {} : b.cost ?? {},
      time: maxed ? 0 : b.time ?? 0,
      busy: waiting2
    };
    if (!maxed) {
      out2.energy = energyGain(b, p);
      const pay = worth(extra, c.values);
      const price = worth(out2.cost, c.values);
      if (pay > 0 && price > 0) out2.roi = price / pay / 24;
      if (out2.energy > 0 && price > 0) out2.perEnergy = price / out2.energy;
    }
    if (b.level > 0 && !waiting2 && !b.arc) {
      if (b.one) out2.one = b.one;
      if (b.all && b.level > 1) out2.all = b.all;
    }
    const full3 = p.queued >= p.queueMax;
    if (b.damage > 0 && !maxed && !why2) {
      out2.effect = `Damaged ${Math.round(b.damage)}%`;
      delete out2.roi;
      delete out2.perEnergy;
    }
    if (b.damage > 0 || top > 0) out2.hurt = true;
    if (repairs) out2.group = DAMAGED;
    if (c.hidden.has(def.id) && !repairs) out2.state = "hid";
    else if (canRepair(b)) {
      out2.cost = repairCost(b);
      out2.time = 0;
      out2.effect = `Damaged ${Math.round(b.damage)}%`;
      out2.state = lacks(out2.cost, c.have) ? "short" : "ready";
      out2.button = out2.state === "short" ? { does: "bring", label: "Bring missing" } : { does: "repair", label: "Repair" };
    } else if (top > 0 && b.repair.running) {
      out2.cost = topUpCost(b, top);
      out2.time = 0;
      out2.effect = `Repair paid up to ${Math.floor(100 - top)}%`;
      out2.lines.unshift(said("New damage came in during the repair. Topping up pays for the rest."));
      out2.state = lacks(out2.cost, c.have) ? "short" : "ready";
      out2.button = out2.state === "short" ? { does: "bring", label: "Bring missing" } : { does: "repair", label: "Top up repair" };
    } else if (maxed && !(b.repairing && b.damage > 0)) out2.state = "done";
    else if (why2) {
      out2.state = "lock";
      out2.why = why2[0].text;
      if (why2[0].to) out2.whyTo = why2[0].to;
      if (why2[0].at) out2.whyAt = { ...why2[0].at, own: true, page: "buildings" };
      if (why2.length > 1) out2.whyFull = why2.map((x) => x.text).join(". ");
    } else if (b.repairing) out2.why = b.repair && !b.repair.running ? "Repair paused" : "Being repaired";
    else if (b.damage > 0) out2.why = "Damaged";
    else {
      out2.state = lacks(out2.cost, c.have) ? "short" : "ready";
      out2.button = out2.state === "short" ? { does: "bring", label: "Bring missing" } : full3 ? { does: "start", label: "Queue full", off: `${p.queued} of ${p.queueMax} in the queue` } : { does: "start", label: p.queued ? "Queue" : b.level ? "Upgrade" : "Build" };
    }
    return out2;
  }
  function best(rows2, of2) {
    const l = rows2.filter((r) => r[of2] !== void 0 && !r.busy && !ONE_IS_ENOUGH.has(r.key) && (r.state === "ready" || r.state === "short")).sort((a, b) => a[of2] - b[of2]);
    if (l.length > 1) l[0].best = true;
  }
  function buildingsPage(c) {
    const p = c.planet;
    const open2 = (b) => b.level > 0 || b.def.met;
    const order2 = (b) => {
      const i = CAT_LIST.indexOf(CATS[b.def.category] ?? "");
      return i < 0 ? 9 : i;
    };
    const list5 = [...p.buildings].sort((a, b) => Number(open2(b)) - Number(open2(a)) || order2(a) - order2(b) || a.def.id - b.def.id);
    const rows2 = list5.map((b) => row2(b, c)).filter((r) => !!r);
    best(rows2, "roi");
    best(rows2.filter((r) => r.cat === "Energy"), "perEnergy");
    return {
      title: `${p.name} Buildings`,
      cats: CAT_LIST,
      groups: GROUPS,
      rows: rows2,
      cards: queue2(c),
      facts: [
        ...p.max ? [{ bold: `${p.used} of ${p.max}`, text: "slots", after: true, warn: p.used >= p.max - 1 }] : [],
        { text: "Queue", bold: `${p.queued} of ${p.queueMax}` },
        { text: "Energy", bold: `${p.energy > 0 ? "+" : ""}${p.energy.toLocaleString("en-US").replace("-", "−")}`, warn: p.energy < 0 }
      ]
    };
  }

  // src/data/inbound.ts
  var DELIVERS = /* @__PURE__ */ new Set(["deliver", "gift", "supply", "supply_station", "transfer", "garrison", "garrison_moon", "garrison_station", "market_deliver", "alliance_trade"]);
  function entry(m, kind, id2) {
    if (!m.cargo) return null;
    const base = { id: m.id, type: m.type, route: m.route, cargo: m.cargo, ships: m.ships.reduce((n, s) => n + s.qty, m.damaged ?? 0) };
    if (m.status === "outbound") {
      if (m.type !== "deliver" && m.type !== "transfer" || m.to?.kind !== kind || m.to.id !== id2) return null;
      return { ...base, kind: m.type === "deliver" ? "delivery" : "transfer", from: m.from ?? null, at: m.arrivesAt ?? null };
    }
    if (m.status !== "returning" || m.from?.kind !== kind || m.from.id !== id2) return null;
    if (DELIVERS.has(m.type) && !m.recalled) return null;
    return { ...base, kind: "returning", from: m.to ?? null, at: m.returnsAt ?? null };
  }
  function inbound(s, id2, stockAt2 = 0, kind = "planet") {
    if (!s) return null;
    return s.missions.flatMap((m) => entry(m, kind, id2) ?? []).filter((x) => x.at === null || x.at > stockAt2).sort((a, b) => (a.at ?? Infinity) - (b.at ?? Infinity) || a.id - b.id);
  }
  function totalOf(list5) {
    const out2 = {};
    for (const x of list5) for (const r of RES) if (x.cargo[r]) out2[r] = (out2[r] ?? 0) + x.cargo[r];
    return out2;
  }
  function enoughAt(list5, need2) {
    const left = { ...need2 };
    const open2 = () => RES.some((r) => (left[r] ?? 0) > 0);
    if (!open2()) return null;
    for (const x of list5) {
      for (const r of RES) if (left[r]) left[r] -= x.cargo[r] ?? 0;
      if (!open2()) return x.at;
    }
    return null;
  }

  // src/data/stock.ts
  function stockAt(s, r, at3) {
    const n = s.amount[r];
    if (n === void 0) return void 0;
    const grown = n + (s.rate[r] ?? 0) * (Math.max(0, at3 - s.asOf) / 36e5);
    return Math.max(0, grown > n ? Math.max(n, Math.min(s.cap[r] ?? Infinity, grown)) : grown);
  }

  // src/tables/research.ts
  var CATS2 = { military: "Military", economy: "Economy", science: "Science" };
  var CAT_LIST2 = Object.values(CATS2);
  var TO_ADVANCE = { 1: 4, 2: 4, 3: 5, 4: 5 };
  var levelOf = (t) => t && (t.status === "completed" || t.level >= 1) ? t.level : 0;
  function needs(t, c, lab) {
    const out2 = [];
    for (const n of t.needs) {
      if (n.type !== "research") continue;
      const had = c.research.techs.find((x) => x.key === n.key);
      out2.push({ text: `${had?.name ?? words(n.key)}${n.level > 1 ? ` ${n.level}` : ""}`, to: ["research", n.key], met: levelOf(had) >= n.level });
    }
    if (!t.done && lab < t.lab) out2.push({ text: `Lab ${t.lab}`, to: ["buildings", "research_lab"], met: false });
    if (!t.eraOpen) out2.push({ text: `Era ${t.era}, ${eraCount(t, c)}`, met: false });
    return out2;
  }
  function eraCount(t, c) {
    const before = t.era - 1;
    return `opened by ${TO_ADVANCE[before] ?? 0} technologies of Era ${before}. You have ${c.research.techs.filter((x) => x.era === before && x.level > 0).length}`;
  }
  function locked2(t, c, lab, arc, list5) {
    if (t.key === "ark") return [{ text: "Alliance project" }];
    const why2 = [];
    if (lab < t.lab) why2.push({ text: `Needs Lab ${t.lab}`, to: ["buildings", "research_lab"] });
    for (const n of list5) if (n.met === false && n.to?.[0] === "research") why2.push({ text: `Needs ${n.text}`, to: n.to });
    if (!t.eraOpen) why2.push({ text: `Needs Era ${t.era}`, more: `Era ${t.era} is ${eraCount(t, c)}` });
    if (arc) why2.push({ text: "Lab is on the Arc" });
    return why2.length ? why2 : null;
  }
  function researchPage(c) {
    const lab = c.planet.buildings.find((b) => b.def.key === "research_lab");
    const level = lab?.level ?? 0;
    const ends = upgradeEnds(lab, c.now);
    const upgrade = ends === null ? "" : `The lab is upgrading${ends === void 0 ? "" : ` until ${until(ends, c.now)}`}`;
    const running2 = c.research.running.find((r) => r.planet === c.planet.id);
    const techs2 = c.research.techs.filter((t) => !(t.key === "ark" && c.research.arcHidden));
    const list5 = techs2.map((t, i) => ({ t, i })).sort((a, b) => Number(b.t.eraOpen) - Number(a.t.eraOpen) || a.t.lab - b.t.lab || a.i - b.i).map((x) => x.t);
    const rows2 = [];
    for (const t of list5) {
      const on = c.research.running.find((r2) => r2.id === t.id);
      if (on && on.planet === c.planet.id) continue;
      const time4 = t.key === "ark" ? t.time : Math.ceil(t.time * c.research.speed);
      const cat = CATS2[t.branch] ?? words(t.branch);
      const list6 = needs(t, c, level);
      const why2 = t.done || on ? null : locked2(t, c, level, !!lab?.arc, list6);
      const effects = techParts(t);
      const lines2 = [...t.text ? [said(t.text)] : [], ...effects.length ? [{ label: t.done ? "Gives:" : t.maxLevel > 1 ? `At level ${t.level + 1} of ${t.maxLevel}:` : "Gives:", parts: effects }] : [], ...list6.length && !t.done ? [{ label: "Needs:", parts: list6 }] : []];
      const effect = techEffect(t);
      const r = {
        id: t.id,
        key: t.key,
        name: t.name,
        cat,
        group: cat,
        state: "ready",
        lines: lines2,
        words: plain([t.name, t.key, t.text, effect, ...effects.map((x) => x.text), cat, t.category, `era ${t.era}`].join("\n")),
        era: t.era,
        level: t.done ? [t.level] : [t.level, t.level + 1],
        effect,
        cost: t.done ? {} : t.cost,
        time: t.done ? 0 : withFragments(time4, c.fragments.get(t.id) ?? 0, c.research.fragBonus, c.research.fragMult),
        lab: t.lab,
        labShort: !t.done && level < t.lab,
        afford: !lacks(t.cost, c.have),
        startable: t.key !== "ark" && !t.done && !on && t.eraOpen && list6.every((n) => n.met !== false || n.to?.[0] === "buildings")
      };
      const next = t.done ? void 0 : c.plan?.filter(([id2, to]) => id2 === t.id && to > t.level).sort((a, b) => a[1] - b[1])[0];
      if (next) r.planned = { level: next[1], entry: next[2] };
      if (c.hidden.has(t.id)) r.state = "hid";
      else if (t.done) r.state = "done";
      else if (on) {
        r.state = "on";
        r.why = "On";
        r.whyAt = { id: on.planet, own: true, page: "research", name: on.planetName };
      } else if (why2) {
        r.state = "lock";
        r.why = why2[0].text;
        if (why2[0].to) r.whyTo = why2[0].to;
        if (why2.length > 1 || why2[0].more) r.whyFull = why2.map((x) => x.more ?? x.text).join(". ");
      } else if (lacks(t.cost, c.have)) {
        r.state = "short";
        r.button = { does: "bring", label: "Bring missing" };
      } else r.button = { does: "start", label: "Research", ...upgrade || running2 ? { off: upgrade || `${running2.name} is running here` } : {} };
      rows2.push(r);
    }
    return {
      title: `${c.planet.name} Research`,
      cats: CAT_LIST2,
      groups: CAT_LIST2,
      rows: rows2,
      cards: running2 ? [card(running2, c)] : [],
      facts: [{ text: "Lab", bold: String(level) }, ...upgrade ? [{ text: `Lab upgrade${ends === void 0 ? "" : ` until ${until(ends, c.now)}`}, no new research`, bold: "", warn: true }] : [], { bold: `${techs2.filter((t) => t.done).length} of ${techs2.length}`, text: "finished", after: true }, ...c.owned === null ? [] : [{ bold: full(c.owned), text: c.owned === 1 ? "fragment" : "fragments", after: true }]]
    };
  }
  function card(r, c) {
    const t = c.research.techs.find((x) => x.id === r.id);
    const hold = r.status === "paused";
    const job = c.jobs?.alliance ? c.jobs.jobs.find((j) => j.research === r.id) : void 0;
    return {
      id: `r${r.id}`,
      name: r.name || (t?.name ?? ""),
      label: `level ${(t?.level ?? 0) + 1}`,
      art: { kind: "research", key: r.key },
      active: true,
      starts: r.starts,
      ends: hold ? null : r.ends,
      pct: hold ? null : share(r.starts, r.ends, c.now),
      ...hold ? { paused: r.pause === "lab_upgrading" ? "Paused while the lab is upgrading" : "Paused" } : {},
      ...hold ? {} : helpOf(job, { research: r.id }, upTo(r.starts, r.ends, c.now), c.minutes),
      cancel: { id: r.id, loses: LOSES_10 }
    };
  }

  // src/tables/ships.ts
  var CATS3 = { combat: "Combat", utility: "Civil", recon: "Recon", special: "Special" };
  var SIZES = { small: "Light Ships", medium: "Medium Ships", large: "Heavy Ships", capital: "Capital Ships" };
  var sizeAt = (s) => Object.keys(SIZES).indexOf(s.size);
  var LIGHT_YARD = "Planetary Shipyard";
  var HEAVY_YARD = "Orbital Shipyard";
  function wanted2(typed2) {
    const n = Math.floor(Number(typed2 ?? "1"));
    return n >= 1 && n <= 1e5 ? n : null;
  }
  var times = (a, n) => Object.fromEntries(Object.entries(a).map(([r, x]) => [r, x * n]));
  var paid = (s, have2) => Math.min(1e5, ...Object.entries(s.cost).filter(([, n]) => n > 0).map(([r, n]) => Math.floor(Math.floor(have2[r] ?? 0) / n)));
  function dismantled(s, n, y) {
    const back = {};
    for (const [r, c] of Object.entries(s.cost)) {
      const x = Math.floor(c * 0.5) * n;
      if (x) back[r] = x;
    }
    return { back, seconds: scrapTime(s.time, n, y.scrapSpeed[s.size === "large" ? 1 : 0]) };
  }
  function upgrading2(c, heavy) {
    const ends = upgradeEnds(c.planet.buildings.find((b) => b.def.key === (heavy ? "orbital_dock" : "p_shipyard")), c.now);
    if (ends === null) return null;
    const at3 = ends === void 0 ? "" : ` until ${until(ends, c.now)}`;
    return { until: at3, why: `The ${heavy ? HEAVY_YARD : LIGHT_YARD} is upgrading${at3}` };
  }
  function orders(list5, yard, max, c) {
    const sorted2 = [...list5].sort((a, b) => Number(b.status !== "pending") - Number(a.status !== "pending"));
    let free2 = null;
    const start = waits(c.now);
    return sorted2.map((o) => {
      const active = o.status !== "pending";
      const hold = o.status === "paused";
      const starts = active ? o.starts : o.starts ?? free2;
      const of2 = c.yard.ships.find((s) => s.key === o.key);
      const ship2 = o.kind === "build" ? of2 : void 0;
      free2 = o.ends ?? (ship2 && starts !== null && !hold ? starts + orderTime(ship2.time, o.quantity, c.yard.speed[yard === HEAVY_YARD ? 1 : 0]) * 1e3 : null);
      const begun = start({ active, hold, starts, ends: free2 });
      const collect = readyShips(o, c.now);
      return {
        id: `s${o.id}`,
        name: o.name || words(o.key),
        label: `${o.kind === "repair" ? "repair " : o.kind === "scrap" ? "dismantle " : ""}×${o.quantity.toLocaleString("en-US")}`,
        art: { kind: "shipyard", key: o.key },
        yard,
        yardMax: max,
        active,
        starts,
        ends: hold ? null : o.ends,
        pct: active && !hold ? share(o.starts, o.ends, c.now) : null,
        ...hold ? { paused: "Paused" } : {},
        ...collect ? { collect } : {},
        // The game has no Cancel for these two either.
        ...hold || o.kind === "scrap" ? {} : { cancel: { id: o.id, ...begun === null ? { loses: MAY_LOSE_10 } : begun ? { loses: `You get 90% of the resources back for ${o.kind === "repair" ? "the repair" : "ships that are not finished"}. 10% are lost.${o.kind === "build" && o.quantity > 1 ? " Finished ships stay." : ""}` } : of2 ? { back: times(o.kind === "repair" ? of2.repair : of2.cost, o.quantity) } : {} } }
      };
    });
  }
  function damaged2(c) {
    const y = c.yard;
    const lane = y.repairShips;
    const byShip = (lane.free > 0 || lane.busy) && lane.queued < lane.max;
    const yardFor = (heavy) => y.repairOpen[heavy ? 1 : 0] && !upgrading2(c, heavy);
    const rank = (x) => {
      if (MAINTENANCE[x.key]) return 0;
      const s = y.ships.find((d) => d.id === x.id || d.key === x.key);
      return s && Object.keys(s.repair).length && (byShip || yardFor(s.size === "large")) ? 1 : 2;
    };
    return (c.here?.ships ?? []).filter((x) => x.damaged > 0).sort((a, b) => rank(a) - rank(b)).map((x) => {
      const s = y.ships.find((d) => d.id === x.id || d.key === x.key);
      const base = { id: `d${x.id}`, name: x.name || (s?.name ?? words(x.key)), label: `${x.damaged.toLocaleString("en-US")} damaged`, art: { kind: "shipyard", key: x.key }, active: false, hurt: true, starts: null, ends: null, pct: null };
      const chosen3 = c.fixes?.get(x.id);
      const typed2 = chosen3?.typed ?? String(x.damaged);
      const n = Math.min(x.damaged, Math.max(0, Math.floor(Number(typed2) || 0)));
      const none2 = n ? "" : `Enter how many, from 1 to ${full(x.damaged)}`;
      const fix = { ship: x.id, most: x.damaged, typed: typed2, quantity: n };
      const each = MAINTENANCE[x.key];
      if (each) {
        const cost2 = { alloys: each * n };
        const off3 = none2 || (lacks(cost2, c.have) ? "Not enough resources" : "");
        return { ...base, ...n ? { cost: cost2 } : {}, fix: { ...fix, label: "Maintain", method: "maintain", ways: [], ...off3 ? { off: off3 } : {} } };
      }
      if (!s || !Object.keys(s.repair).length) return base;
      const heavy = s.size === "large";
      const upgrade = upgrading2(c, heavy);
      const yard = yardFor(heavy);
      const time4 = { shipyard: repairTime(s.time, n, y.repairSpeed[heavy ? 1 : 0]), repair_ship: repairShipTime(s.time, n) };
      const ways = byShip ? [...yard ? [{ method: "shipyard", label: `Shipyard, ${span(time4.shipyard)}` }] : [], { method: "repair_ship", label: `Repair Ship, ${span(time4.repair_ship)}` }] : [];
      const method = byShip && (!yard || chosen3?.method === "repair_ship") ? "repair_ship" : "shipyard";
      const cost = times(s.repair, n);
      const off2 = none2 || (method === "shipyard" && !yard ? upgrade?.why ?? "The shipyard is busy" : lacks(cost, c.have) ? "Not enough resources" : "");
      return { ...base, ...n ? { cost } : {}, ...ways.length || !n ? {} : { seconds: time4[method] }, fix: { ...fix, label: "Repair", method, ways, ...off2 ? { off: off2 } : {} } };
    });
  }
  function details2(s, c, yardAt) {
    const heavy = s.size === "large";
    const before = (n, now) => n && n !== now ? { tip: `${full(n)} before your bonuses` } : {};
    const nameOf2 = (key2) => c.yard.ships.find((x) => x.key === key2)?.name ?? c.planet.buildings.find((b) => b.def.key === key2)?.def.name ?? words(key2);
    const facts = [...s.shield ? [{ text: `${full(s.shield)} shield`, ...before(s.base.shield, s.shield) }] : [], ...s.weapon ? [{ text: `${s.weapon} weapon` }] : [], ...s.armor ? [{ text: `${s.armor} armor` }] : [], ...s.hold ? [{ text: `${full(s.hold)} mining cargo` }] : []];
    const first2 = facts[0];
    if (first2) first2.text = first2.text[0].toUpperCase() + first2.text.slice(1);
    const rapid = Object.entries(RAPID[s.key] ?? {});
    const list5 = s.open || s.size === "capital" ? [] : [
      ...s.yardLevel ? [{ text: `${heavy ? HEAVY_YARD : LIGHT_YARD} ${s.yardLevel}`, to: ["buildings", heavy ? "orbital_dock" : "p_shipyard"], met: s.yardMet && yardAt >= s.yardLevel }] : [],
      ...techs(s).map((t) => ({ ...t, met: s.researchMet }))
    ];
    return [
      ...s.text ? [said(s.text)] : [],
      ...facts.length ? [{ parts: facts }] : [],
      ...rapid.length ? [{ label: "Rapid fire:", parts: rapid.map(([k2, n]) => ({ text: `${nameOf2(k2)} ×${n}` })) }] : [],
      ...s.mines.length ? [{ label: "Mines per cycle:", parts: s.mines.map((m) => ({ text: `${m.field} ${full(m.n)}`, ...before(m.base, m.n) })) }] : [],
      ...s.key === "excavator" ? [said("+20% mining yield for its whole fleet")] : [],
      ...list5.length ? [{ label: "Needs:", parts: list5 }] : []
    ];
  }
  var techs = (s) => {
    const keys = s.needs.filter((n) => n.type === "research");
    return keys.length ? keys.map((n, i) => ({ text: words(s.needNames[i] ?? n.key), to: ["research", n.key] })) : s.needNames.map((n) => ({ text: words(n) }));
  };
  function row3(s, c) {
    const y = c.yard;
    const heavy = s.size === "large";
    const capital = s.size === "capital";
    const mine = c.here?.ships.find((x) => x.id === s.id || x.key === s.key);
    const here = mine?.quantity ?? 0;
    const { free: free2, population } = c.planet;
    const money = paid(s, c.have);
    const crewed = (people2) => s.crew > 0 ? Math.floor(people2 / s.crew) : Infinity;
    const most = Math.max(0, Math.min(money, crewed(free2) || crewed(population)));
    const queue3 = heavy ? y.heavy : y.light;
    const upgrade = capital ? null : upgrading2(c, heavy);
    const yardLevel = c.planet.buildings.find((b) => b.def.key === (heavy ? "orbital_dock" : "p_shipyard"))?.level ?? 0;
    const count3 = wanted2(c.wanted?.get(s.id)) ?? 1;
    const lines2 = details2(s, c, yardLevel);
    const cat = CATS3[s.group] ?? words(s.group);
    const group = SIZES[s.size] ?? words(s.size);
    const r = {
      id: s.id,
      key: s.key,
      name: s.name,
      cat,
      group,
      state: "ready",
      lines: lines2,
      words: plain(s.name),
      level: [0],
      effect: "",
      cost: s.cost,
      time: capital ? 0 : orderTime(s.time, 1, y.speed[heavy ? 1 : 0]),
      ship: { here, damaged: mine?.damaged ?? 0, hp: s.hp, shield: s.shield, attack: s.attack, speed: s.speed, cargo: s.cargo, crew: s.crew, most, free: free2, people: population, capital, open: s.open && !capital, heavy, scrap: here > 0 && !capital && yardLevel >= s.yardLevel && queue3.length < y.max, count: count3, wait: capital ? 0 : orderTime(s.time, count3, y.speed[heavy ? 1 : 0]), base: s.base }
    };
    if (c.hidden.has(s.id)) r.state = "hid";
    else if (capital) {
      r.state = "moon";
      r.why = "Moon Dockyard";
    } else if (!s.open) {
      r.state = "lock";
      const why2 = [...s.yardMet ? [] : [`Needs ${s.yardName || (heavy ? HEAVY_YARD : LIGHT_YARD)} ${s.yardLevel}`], ...s.researchMet ? [] : s.needNames.map((n) => `Needs ${words(n)}`)];
      r.why = why2[0] ?? "Requirements not met";
      const to = !s.yardMet ? ["buildings", heavy ? "orbital_dock" : "p_shipyard"] : techs(s)[0]?.to;
      if (why2.length && to) r.whyTo = to;
      if (why2.length) r.whyFull = why2.join(". ");
    } else if (money >= 1 && s.crew > population) {
      r.state = "short";
      r.why = "Not enough workers";
    } else if (money < (Math.floor(Number(c.wanted?.get(s.id) ?? 1)) || 1)) {
      if (money < 1) r.state = "short";
      r.button = { does: "bring", label: "Bring", tip: "Bring what is missing for this many" };
    } else if (upgrade) r.button = { does: "build", label: "Build", off: upgrade.why };
    else r.button = queue3.length >= y.max ? { does: "build", label: "Full", off: `${queue3.length} of ${y.max} in the queue` } : { does: "build", label: "Build" };
    return r;
  }
  function shipyardPage(c) {
    const y = c.yard;
    const list5 = [...y.ships].sort((a, b) => sizeAt(a) - sizeAt(b) || a.order - b.order || a.yardLevel - b.yardLevel || a.id - b.id);
    const level = (key2) => c.planet.buildings.find((b) => b.def.key === key2)?.level ?? 0;
    const ups = (heavy) => {
      const u = upgrading2(c, heavy);
      return u ? [{ text: `Upgrade${u.until}, no new ${heavy ? "heavy" : "light or medium"} ships`, bold: "", warn: true }] : [];
    };
    return {
      title: `${c.planet.name} Shipyard`,
      cats: ["Combat", "Civil", "Recon", "Special"],
      groups: Object.values(SIZES),
      rows: list5.map((s) => row3(s, c)),
      cards: [...orders(y.light, LIGHT_YARD, y.max, c), ...orders(y.heavy, HEAVY_YARD, y.max, c), ...orders(y.lane, "Repair Ships", y.repairShips.max, c), ...damaged2(c)],
      facts: [{ text: "Planetary", bold: String(level("p_shipyard")) }, ...ups(false), { text: "Orbital", bold: String(level("orbital_dock")) }, ...ups(true), { bold: c.planet.free.toLocaleString("en-US"), text: "free workers", after: true, warn: c.planet.free <= 0 }]
    };
  }

  // src/logistics/draw.ts
  var OVER = "The storage has no room for this when it lands.";
  var BOX = "t-in";
  var LABEL = "Resources on their way";
  function drawComing(doc2, c, now, img, link2) {
    const amounts2 = (x) => c.cols.map((r) => h(doc2, "td", "", {}, !!x[r] && h(doc2, "span", "r", { role: "img", "aria-label": `${full(x[r])} ${inText(r)}`, "data-tip": `${full(x[r])} ${inText(r)}` }, img(resArt(r), RES_NAMES[r]), short(x[r]))));
    const sum2 = (cls, name, x, tip) => h(doc2, "tr", cls, {}, h(doc2, "td", "l", {}, h(doc2, "span", "", { "data-tip": tip }, name)), h(doc2, "td", "", {}), ...amounts2(x), h(doc2, "td", "", {}));
    return [h(doc2, "table", "", {}, h(
      doc2,
      "tbody",
      "",
      {},
      ...c.lines.map((l) => h(
        doc2,
        "tr",
        "",
        { "data-fleet": l.id },
        h(doc2, "td", "l", {}, h(doc2, "span", "", { "data-tip": l.ships ? `${full(l.ships)} ${l.ships === 1 ? "ship" : "ships"}` : void 0 }, l.what)),
        h(doc2, "td", "l", {}, h(doc2, "span", "", { "data-tip": l.back ? `From ${l.back}` : void 0 }, l.planet && l.from ? link2(l) : l.from)),
        ...amounts2(l.cargo),
        h(doc2, "td", "", {}, l.at !== null && h(doc2, "span", "", { "data-ends": l.at, "data-done": "Landing", "data-tip": `Lands ${when(l.at, now)} server time` }))
      )),
      c.total ? sum2("sum", "Total", c.total) : "",
      c.over ? sum2("over", "Over storage", c.over, OVER) : ""
    ))];
  }

  // src/tables/view.ts
  var PAGES = [["buildings", "Buildings"], ["research", "Research"], ["shipyard", "Shipyard"]];
  var PLAN = "plan";
  var TICKS = {
    buildings: [],
    research: [
      ["todo", "Hide completed", "Hides research you have finished.", (r) => r.level[1] !== void 0],
      ["lab", "Levelable", "Shows only research this planet has the lab level, era and earlier research for.", (r) => !!r.startable && !r.labShort],
      ["pay", "Affordable", "Shows only research this planet has the resources for.", (r) => !!r.startable && !!r.afford],
      [PLAN, "Plan", "Shows everything in your research plan, whatever its type or era.", (r) => !!r.planned]
    ],
    shipyard: [
      ["can", "Available", "Shows only ships you can build on this planet.", (r) => !!r.ship?.open],
      ["here", "Here", "Shows only ships that are on this planet now.", (r) => !!r.ship && r.ship.here + r.ship.damaged > 0]
    ]
  };
  function filtered(rows2, page, ui, planKnown) {
    const find = plain(ui.find).trim();
    const ticks = TICKS[page].filter(([id2]) => ui.on.has(id2) && (id2 !== PLAN || planKnown));
    return rows2.filter((r) => (find ? r.words.includes(find) : ui.cat === "All" || r.cat === ui.cat) && (page !== "research" || !ui.era || r.era === ui.era) && ticks.every(([, , , ok]) => ok(r)));
  }
  var REPAIRS = 3;
  var SHUT = ["Completed", "Hidden"];
  var newUi = (f = {}, shut = SHUT, sort = null) => ({ cat: f.cat ?? "All", era: f.era ?? 0, on: new Set(f.on), fixes: /* @__PURE__ */ new Map(), find: "", sort: sort?.key ?? "", dir: sort?.dir ?? 1, open: /* @__PURE__ */ new Set(), all: false, shut: new Set(shut), amounts: /* @__PURE__ */ new Map(), fragments: /* @__PURE__ */ new Map(), tab: f.tab ?? "" });
  var costs = (width) => ["ore", "silicates", "hydrogen", "alloys"].map((r) => ({ name: RES_NAMES[r], key: `c:${r}`, width, res: r }));
  var COLS2 = {
    buildings: [
      { name: "Building", key: "name", width: 216, left: true },
      { name: "Level", key: "level", width: 66, left: true },
      { name: "Effect", key: "fx", width: 176, left: true },
      { name: "Energy", key: "energy", width: 66 },
      ...costs(72),
      { name: "Time", key: "time", width: 76 },
      { name: "ROI", key: "roi", width: 78, tip: "Return on investment: how many days until the extra output has paid for the upgrade. Uses your resource values configured" },
      { name: "", key: "act", width: 150 }
    ],
    research: [{ name: "Research", key: "name", width: 204, left: true }, { name: "Level", key: "level", width: 56, left: true }, { name: "Effect", key: "fx", width: 180, left: true }, { name: "Lab", key: "lab", width: 42 }, ...costs(68), { name: "Rare", key: "rare", width: 148 }, { name: "Time", key: "time", width: 78 }, { name: "", key: "act", width: 150 }],
    // The button beside the number and Max has room for its longest text, On its way.
    shipyard: [{ name: "Ship", key: "name", width: 187, left: true }, { name: "Here", key: "here", width: 60 }, { name: "HP", key: "hp", width: 59 }, { name: "Attack", key: "attack", width: 59 }, { name: "Speed", key: "speed", width: 52 }, { name: "Cargo", key: "cargo", width: 59 }, ...costs(54), { name: "Rare", key: "rare", width: 138 }, { name: "Crew", key: "crew", width: 52 }, { name: "Time", key: "time", width: 71 }, { name: "", key: "act", width: 189 }]
  };
  var rares = (c) => Object.entries(c).filter(([r]) => RARE.has(r));
  function sortValue(r, k2) {
    if (k2 === "name") return r.name;
    if (k2 === "level") return r.level[0];
    if (k2 === "fx") return r.perEnergy ?? r.effect;
    if (k2 === "rare") return rares(r.cost).reduce((n, [, x]) => n + x, 0);
    if (k2.startsWith("c:")) return r.cost[k2.slice(2)] ?? 0;
    if (k2 === "time") return r.time;
    if (k2 === "energy" || k2 === "roi" || k2 === "lab") return r[k2] ?? Infinity;
    return r.ship?.[k2] ?? 0;
  }
  function sorted(rows2, ui) {
    if (!ui.sort) return rows2;
    const empty = (v) => v === "" || v === Infinity;
    return [...rows2].sort((a, b) => {
      const x = sortValue(a, ui.sort);
      const y = sortValue(b, ui.sort);
      if (empty(x) || empty(y)) return Number(empty(x)) - Number(empty(y));
      if (typeof x !== typeof y) return typeof x === "number" ? -1 : 1;
      return (typeof x === "string" ? x.localeCompare(y) : x - y) * ui.dir;
    });
  }
  var View = class extends Sheet {
    act;
    have;
    cards = [];
    constructor(doc2, act, have2, now) {
      super(doc2, now, [["head", "header", "t-panel t-head"], ["coming", "section", BOX], ["queue", "section", "t-queue"], ["tools", "div", "t-panel t-tools"], ["table", "div", "t-panel t-scroll"]]);
      this.act = act;
      this.have = have2;
      this.at("coming").setAttribute("aria-label", LABEL);
      this.at("queue").setAttribute("aria-label", "Queue");
    }
    draw(s) {
      const { ui, model } = s;
      this.working = s.busy;
      this.part("head", [s.page, model?.title, model?.facts], () => {
        const art = h(this.doc, "div", "t-art", {});
        art.style.backgroundImage = `url(${headArt(s.page)})`;
        const name = PAGES.find(([id2]) => id2 === s.page)[1];
        return [art, h(this.doc, "h1", "", {}, model?.title ?? name), h(this.doc, "div", "t-facts", {}, ...(model?.facts ?? []).map((f) => {
          if (!f.bold) return h(this.doc, "span", "up", {}, f.text);
          const b = h(this.doc, "b", f.warn ? "w" : "", {}, f.bold);
          return f.after ? h(this.doc, "span", "", {}, b, ` ${f.text}`) : h(this.doc, "span", "", {}, `${f.text} `, b);
        }))];
      });
      this.part("coming", s.coming, () => s.coming ? drawComing(this.doc, s.coming, this.now(), (src, alt) => this.img(src, alt), (l) => this.planet(`from:${l.id}`, l.from, () => this.act.planet(l.planet))) : []);
      this.at("coming").hidden = !s.coming;
      this.cards = model?.cards ?? [];
      this.part("queue", [ui.all, this.cards.map((c) => ({ ...c, pct: 0 })), s.planetType, s.busy, this.cards.map((c) => c.cost ? this.lacking(c.cost) : 0)], () => this.queue(s));
      this.at("queue").hidden = !this.cards.length;
      this.part("tools", [s.page, s.mode, ui.find ? "" : ui.cat, ui.era, [...ui.on], ui.tab, s.tabs, s.plan, model?.cats], () => this.tools(s));
      const table = this.at("table");
      table.hidden = s.mode !== "table";
      if (s.mode === "table") this.part("table", [s.page, model?.rows.map((r) => r.ship ? { ...r, ship: { ...r.ship, most: 0 } } : r), model ? 1 : 0, ui.cat, ui.era, [...ui.on], s.plan, ui.find, ui.sort, ui.dir, [...ui.open], [...ui.shut], [...ui.fragments], s.fragments, s.canPlan, s.busy, model?.rows.map((r) => this.lacking(r.cost))], () => this.table(s));
      const layout = JSON.stringify([s.mode, s.coming && [s.coming.lines.length, !!s.coming.over], ui.all, this.cards.map((c) => c.id), [...ui.open], [...ui.shut], [...table.querySelectorAll("tr")].map((r) => r.dataset.row ?? r.className)]);
      this.placed(layout);
      this.tick();
    }
    /** Which of these amounts are more than the planet holds, as one short text to compare with. */
    lacking(c) {
      const have2 = this.have();
      return Object.entries(c).filter(([r, n]) => n > Math.floor(have2[r] ?? 0)).map(([r]) => r).join();
    }
    /** An amount with its picture, red when the planet holds less. */
    amount(r, n, text) {
      return h(this.doc, "span", `rare${n > Math.floor(this.have()[r] ?? 0) ? " short" : ""}`, { "data-tip": `${full(n)} ${inText(r)}`, "data-res": r, "data-n": n }, this.img(resArt(r), RES_NAMES[r]), text);
    }
    queue(s) {
      const active = this.cards.filter((c) => c.active).length;
      const yards = [...new Set(this.cards.map((c) => c.yard).filter((y) => !!y))];
      const card2 = (c) => this.card(c, s, active === 1 && !c.yard);
      return [...yards.map((y) => h(this.doc, "section", "yard", {}, h(this.doc, "h2", "", {}, `${y}, ${this.cards.filter((c) => c.yard === y).length} of ${this.cards.find((c) => c.yard === y).yardMax}`), ...this.cards.filter((c) => c.yard === y).map(card2))), ...this.cards.filter((c) => !c.yard && !c.hurt).map(card2), ...this.repairs(s.ui).map(card2), ...this.rest(s.ui)];
    }
    repairs(ui) {
      const hurt = this.cards.filter((c) => c.hurt);
      return ui.all ? hurt : hurt.slice(0, REPAIRS);
    }
    rest(ui) {
      const more = this.cards.filter((c) => c.hurt).length - REPAIRS;
      if (more <= 0) return [];
      const b = this.button("q2 rest", "repairs", ui.all ? "Show fewer" : `Show ${more} more`, () => this.act.repairs(!ui.all));
      b.setAttribute("aria-expanded", String(ui.all));
      return [b];
    }
    card(c, s, wide) {
      const { doc: doc2 } = this;
      const now = this.now();
      const time4 = c.hurt ? c.seconds ? span(c.seconds) : "" : c.paused ? c.paused : c.active ? h(doc2, "span", "", { "data-ends": c.ends ?? void 0 }) : c.starts !== null && c.ends !== null ? span((c.ends - c.starts) / 1e3) : "";
      const at3 = c.hurt || c.paused ? "" : c.active ? c.ends === null ? "" : when(c.ends, now) : c.starts === null ? "Waiting" : `Starts ${when(c.starts, now)}`;
      return h(
        doc2,
        "div",
        `q${c.hurt ? " hurt" : c.active ? ` now${wide ? " wide" : ""}` : ""}`,
        { "data-card": c.id },
        this.img(itemArt(c.art.kind, c.art.key, s.planetType), ""),
        h(doc2, "div", "", {}, h(doc2, "strong", "", {}, c.name, h(doc2, "span", "", {}, c.label)), c.note && h(doc2, "p", "", {}, c.note), c.cost && h(doc2, "p", "", {}, ...Object.entries(c.cost).map(([r, n]) => this.amount(r, n, full(n))))),
        h(doc2, "div", "t", {}, time4, at3 && h(doc2, "small", "", {}, at3)),
        h(
          doc2,
          "div",
          "act",
          {},
          !!c.collect && this.button("", `collect:${c.id}`, `Collect ${full(c.collect)}`, () => this.act.collect(c), s.busy),
          c.help && this.button("", `help:${c.id}`, c.help.label, () => this.act.help(c), c.help.off ?? s.busy),
          ...this.fixing(c),
          c.fix && this.button("", `fix:${c.id}`, c.fix.label, () => this.act.fix(c), c.fix.off ?? s.busy),
          c.cancel && this.button("bad", `cancel:${c.id}`, "Cancel", () => this.act.cancel(c), s.busy)
        ),
        c.active && c.starts !== null && c.ends !== null && h(doc2, "div", "t-bar", {}, h(doc2, "i", "", { "data-from": c.starts, "data-to": c.ends }))
      );
    }
    /** How many damaged ships to repair, and where. */
    fixing(c) {
      const { doc: doc2, act } = this;
      const f = c.fix;
      if (!f) return [];
      const input = f.most > 1 ? h(doc2, "input", "", {
        type: "text",
        inputmode: "numeric",
        autocomplete: "off",
        maxlength: 7,
        "data-k": `fixn:${c.id}`,
        "aria-label": `How many ${c.name} to repair`,
        input: () => {
          act.fixing(c, { typed: input.value.replace(/\D/g, "") });
        },
        focus: () => input.select()
      }) : null;
      if (input) input.value = f.typed;
      const way = (method, label2) => h(doc2, "button", "", { "aria-pressed": String(method === f.method), "data-k": `way:${c.id}:${method}`, click: () => act.fixing(c, { method }) }, label2);
      return [input, f.ways.length > 0 && h(doc2, "div", "t-seg", { role: "group", "aria-label": "Repair at" }, ...f.ways.map((w) => way(w.method, w.label)))];
    }
    tools(s) {
      const { doc: doc2, act } = this;
      const { ui } = s;
      const pick = (cat) => () => {
        ui.cat = cat;
        ui.find = "";
        act.filter();
        if (s.mode === "tab") act.tab("");
        else act.redraw();
      };
      const cats = s.mode === "cards" || !s.model ? null : h(
        doc2,
        "div",
        "t-seg",
        { role: "group", "aria-label": "Filter" },
        ...["All", ...s.model.cats].map((c) => h(doc2, "button", "", { "aria-pressed": String(s.mode === "table" && c === (ui.find ? "All" : ui.cat)), "data-k": `cat:${c}`, click: pick(c) }, c)),
        ...s.tabs.map(([id2, name]) => h(doc2, "button", "", { "aria-pressed": String(s.mode === "tab" && id2 === ui.tab), "data-k": `tab:${id2}`, click: () => act.tab(id2) }, name))
      );
      const find = h(doc2, "input", "", { type: "search", placeholder: s.page === "shipyard" ? "Ship name" : "Name or effect", "aria-label": s.page === "shipyard" ? "Find by ship name" : "Find by name or effect", "data-k": "find", input: () => {
        ui.find = find.value;
        act.redraw();
      } });
      find.value = ui.find;
      const table = s.mode === "table";
      const known2 = TICKS[s.page].filter(([id2]) => id2 !== PLAN || s.plan);
      const ticks = table && known2.length > 0 && h(doc2, "div", "ticks", { role: "group", "aria-label": "More filters" }, ...known2.map(([id2, name, tip]) => h(
        doc2,
        "label",
        "tick",
        { "data-tip": tip },
        h(doc2, "input", "", { type: "checkbox", "data-k": `tick:${id2}`, checked: ui.on.has(id2), change: () => this.check(ui, id2) }),
        name
      )));
      const eras = table && s.page === "research" && h(doc2, "div", "t-seg", { role: "group", "aria-label": "Era" }, ...[0, 1, 2, 3, 4, 5].map((e) => h(doc2, "button", "", { "aria-pressed": String(e === ui.era), "data-k": `era:${e}`, click: () => {
        ui.era = e;
        act.filter();
        act.redraw();
      } }, e ? `E${e}` : "All eras")));
      const two = s.page === "research";
      return [
        cats,
        !two && ticks,
        !two && table && find,
        h(doc2, "span", "t-gap", {}),
        h(
          doc2,
          "div",
          "t-seg",
          { role: "group", "aria-label": "View" },
          ...[["Table", false], ["Cards", true]].map(([name, cards]) => h(doc2, "button", "", { "aria-pressed": String(cards === (s.mode === "cards")), "data-k": `view:${name}`, click: () => act.mode(cards) }, name))
        ),
        two && table && h(doc2, "div", "t-more", {}, eras, ticks, h(doc2, "span", "t-gap", {}), find)
      ];
    }
    check(ui, id2) {
      if (!ui.on.delete(id2)) {
        if (id2 === PLAN) {
          ui.cat = "All";
          ui.era = 0;
          ui.find = "";
          ui.on.clear();
        }
        ui.on.add(id2);
      }
      this.act.filter();
      this.act.redraw();
    }
    table(s) {
      const { doc: doc2 } = this;
      const { ui, model } = s;
      if (!model) return [h(doc2, "p", "none", {}, "Loading")];
      const cols = COLS2[s.page];
      const find = ui.find.trim();
      const rows2 = sorted(filtered(model.rows, s.page, ui, s.plan), ui);
      const head = cols.map((c) => h(
        doc2,
        "th",
        c.left ? "l" : "",
        { scope: "col", "aria-sort": ui.sort === c.key ? ui.dir > 0 ? "ascending" : "descending" : void 0 },
        c.name ? h(
          doc2,
          "button",
          "",
          { "data-k": `sort:${c.key}`, "aria-label": `Sort by ${c.name}`, "data-tip": c.tip ?? (c.res && c.name), "data-link": c.tip ? 1 : void 0, click: () => this.sort(ui, c.key) },
          c.res ? this.img(resArt(c.res), c.name) : c.name,
          ui.sort === c.key && (ui.dir > 0 ? " ↑" : " ↓")
        ) : h(doc2, "span", "", { hidden: true }, "Action")
      ));
      const body = h(doc2, "tbody", "", {});
      const last = LAST2.map(([, name]) => name);
      const names = [.../* @__PURE__ */ new Set([...model.groups, ...rows2.map(sectionOf).filter((n) => !last.includes(n)), ...last])];
      for (const name of names) {
        const list5 = rows2.filter((r) => sectionOf(r) === name);
        if (!list5.length) continue;
        const shut = ui.shut.has(name) && !find;
        body.append(h(doc2, "tr", "group", {}, h(doc2, "td", "", { colspan: cols.length }, h(
          doc2,
          "div",
          "",
          {},
          h(doc2, "button", "", { "data-k": `group:${name}`, "aria-expanded": String(!shut), click: () => {
            if (!find) this.act.section(name);
          } }, `${name} `, h(doc2, "span", "", {}, String(list5.length))),
          name === "Hidden" && !shut && this.button("q2 all", "unhide-all", "Unhide all", () => this.act.unhideAll())
        ))));
        if (!shut) for (const r of list5) this.row(r, s, cols, body);
      }
      if (!rows2.length) body.append(h(doc2, "tr", "", {}, h(doc2, "td", "none", { colspan: cols.length }, "Nothing matches these filters.")));
      return [h(doc2, "table", s.page === "shipyard" ? "tight" : "", {}, h(doc2, "colgroup", "", {}, ...cols.map((c) => {
        const e = h(doc2, "col", "", {});
        e.style.width = `${c.width}px`;
        return e;
      })), h(doc2, "thead", "", {}, h(doc2, "tr", "", {}, ...head)), body)];
    }
    flip(set, x) {
      if (!set.delete(x)) set.add(x);
      this.act.redraw();
    }
    /** Fragments are chosen in an open row. Closed, nobody would see that some are to be spent, so the choice goes. */
    toggle(ui, id2) {
      if (ui.open.has(id2)) ui.fragments.delete(id2);
      this.flip(ui.open, id2);
    }
    sort(ui, key2) {
      if (ui.sort !== key2) {
        ui.sort = key2;
        ui.dir = 1;
      } else if (ui.dir > 0) ui.dir = -1;
      else {
        ui.sort = "";
        ui.dir = 1;
      }
      this.act.filter();
      this.act.redraw();
    }
    row(r, s, cols, body) {
      const { doc: doc2 } = this;
      const open2 = s.ui.open.has(r.id);
      body.append(h(doc2, "tr", `row${open2 ? " open" : ""}`, {
        "data-row": r.key,
        click: (e) => {
          if (!e.target.closest("a,button,input,select,label")) this.toggle(s.ui, r.id);
        }
      }, ...cols.map((c) => h(doc2, "td", [c.left && "l", c.key === "name" && "name", c.key === "fx" && "fx", c.key === "rare" && "rares"].filter(Boolean).join(" "), {}, ...this.cell(r, c, s)))));
      if (open2) body.append(h(doc2, "tr", "more", {}, h(doc2, "td", "", { colspan: cols.length }, h(doc2, "div", "", {}, h(doc2, "div", "facts", {}, ...r.lines.map((l) => this.line(l))), this.more(r, s)))));
    }
    line(l) {
      const { doc: doc2 } = this;
      return h(doc2, "p", l.warn ? "hot" : "", {}, !!l.label && h(doc2, "b", "", {}, l.label), !!l.label && " ", ...l.parts.flatMap((p, i) => [i > 0 && ", ", p.met && "✓ ", this.piece(p)]));
    }
    piece(p) {
      const { to } = p;
      const no2 = p.met === false;
      if (to) return h(this.doc, "button", `to${no2 ? " no" : ""}`, { click: () => this.act.openPage(...to) }, p.text);
      return no2 || p.tip ? h(this.doc, "span", no2 ? "short" : "", { "data-tip": p.tip }, p.text) : p.text;
    }
    cell(r, c, s) {
      const { doc: doc2 } = this;
      const none2 = () => h(doc2, "span", "dim", {}, "–");
      const num8 = (n, base) => n ? h(doc2, "span", "", { "data-tip": base && base !== n ? `${full(base)} before your bonuses` : void 0 }, n >= 1e5 ? short(n) : full(n)) : none2();
      const times2 = r.ship?.count ?? 1;
      if (c.res) {
        const n = (r.cost[c.res] ?? 0) * times2;
        return [n ? h(doc2, "span", n > Math.floor(this.have()[c.res] ?? 0) ? "short" : "", { "data-tip": `${full(n)} ${inText(c.res)}`, "data-res": c.res, "data-n": n }, short(n)) : none2()];
      }
      switch (c.key) {
        case "name":
          return [h(doc2, "button", "", { "data-k": `open:${r.id}`, "aria-expanded": String(s.ui.open.has(r.id)), click: () => this.toggle(s.ui, r.id) }, r.name)];
        case "level":
          return [r.level[1] === void 0 ? h(doc2, "span", "lv", {}, String(r.level[0])) : h(doc2, "span", "lv", {}, `${r.level[0]} → `, h(doc2, "b", "", {}, String(r.level[1])))];
        case "fx":
          return [r.perEnergy !== void 0 ? h(doc2, "span", r.best ? "best" : "", {}, `${few(r.perEnergy)} RSS per energy`) : r.effect ? h(doc2, "span", "", { "data-tip": r.effect.length > 27 ? r.effect : void 0 }, r.effect) : none2()];
        case "energy":
          return [r.energy ? h(doc2, "span", r.energy > 0 ? "good" : "", {}, `${r.energy > 0 ? "+" : ""}${full(r.energy)}`) : none2()];
        case "lab":
          return [r.lab ? h(doc2, "span", r.labShort ? "short" : "", {}, String(r.lab)) : none2()];
        case "roi":
          return [r.roi !== void 0 ? h(doc2, "span", r.best && r.perEnergy === void 0 ? "best" : "", {}, `${few(r.roi)}d`) : none2()];
        case "time": {
          const t = r.ship?.wait ?? r.time;
          return [t ? span(t) : none2()];
        }
        case "rare": {
          const l = rares(r.cost);
          return l.length ? l.map(([x, n]) => this.amount(x, n * times2, tiny(n * times2))) : [none2()];
        }
        case "crew": {
          const n = (r.ship?.crew ?? 0) * times2;
          const less2 = n > (r.ship?.free ?? 0);
          return [n ? h(doc2, "span", less2 ? "short" : "", { "data-tip": [n >= 1e4 && `${full(n)} workers`, less2 && `${full(r.ship.free)} free workers`].filter(Boolean).join(", ") || void 0 }, n >= 1e4 ? short(n) : full(n)) : none2()];
        }
        case "act":
          return this.action(r, s);
        default:
          return [num8(r.ship?.[c.key], r.ship?.base[c.key])];
      }
    }
    action(r, s) {
      const { doc: doc2 } = this;
      if (r.state === "hid") return [this.button("q2", `unhide:${r.id}`, "Unhide", () => this.act.hide(r, false))];
      const b = r.button;
      if (!b) {
        if (!r.why) return [];
        const { whyTo, whyAt } = r;
        if (whyAt) return [h(doc2, "span", "why", { "data-tip": r.why.length + whyAt.name.length > 16 ? `${r.why} ${whyAt.name}` : void 0 }, r.why, " ", this.planet(`at:${r.id}`, whyAt.name, () => this.act.planet(whyAt)))];
        const lead = whyTo && r.why.startsWith("Needs ");
        return [h(doc2, "span", "why", { "data-tip": r.whyFull ?? (r.why.length > 17 ? r.why : void 0) }, lead ? "Needs " : r.why, lead && h(doc2, "button", "to", { "data-k": `why:${r.id}`, click: () => this.act.openPage(...whyTo) }, r.why.slice(6)))];
      }
      const go2 = this.button(b.does === "bring" ? "need" : "", `go:${r.id}`, b.label, () => this.act.press(r), b.off ?? s.busy);
      if (b.tip) go2.dataset.tip = b.tip;
      if (!r.ship) return [go2];
      const { amounts: amounts2 } = s.ui;
      const input = h(doc2, "input", "", {
        type: "text",
        inputmode: "numeric",
        autocomplete: "off",
        maxlength: 6,
        "data-k": `n:${r.id}`,
        "aria-label": `How many ${r.name}`,
        value: "1",
        input: () => {
          input.value = input.value.replace(/\D/g, "");
          amounts2.set(r.id, input.value);
          this.act.want(r);
        },
        focus: () => input.select(),
        // Without preventDefault the same key also presses the first button of a window that opens.
        keydown: (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            go2.click();
          }
        }
      });
      input.value = amounts2.get(r.id) ?? "1";
      const most = this.button("q2", `max:${r.id}`, "Max", () => {
        input.value = String(this.most(r));
        amounts2.set(r.id, input.value);
        this.act.want(r);
      }, r.state === "short" && "Not enough for one");
      return [h(doc2, "div", "buy", {}, input, most, go2)];
    }
    /** The most ships that can be built now. Worked out at the click, since the stock grows all the time. */
    most = (r) => r.ship?.most ?? 1;
    more(r, s) {
      const { doc: doc2, act } = this;
      const hid = r.state === "hid";
      const waits2 = r.state === "ready" || r.state === "short" || r.state === "lock" || hid;
      const frag = s.page === "research" && s.fragments > 0 && (r.state === "ready" || r.state === "short");
      const select = frag ? h(
        doc2,
        "select",
        "",
        { "data-k": `frag:${r.id}`, change: () => {
          s.ui.fragments.set(r.id, Number(select.value));
          select.blur();
          act.redraw();
        } },
        ...Array.from({ length: s.fragments + 1 }, (_, n) => h(doc2, "option", "", { value: n, selected: n === (s.ui.fragments.get(r.id) ?? 0) }, String(n)))
      ) : null;
      return h(
        doc2,
        "nav",
        "",
        {},
        select && h(doc2, "label", "frag", {}, "Fragments ", select),
        this.button("q2", `page:${r.id}`, "Open page", () => act.openPage(s.page, r.key)),
        !!r.one && this.button("bad", `less:${r.id}`, "Demolish 1 level", () => act.demolish(r, false), s.busy),
        !!r.all && s.canPlan && this.button("bad", `none:${r.id}`, "Demolish all levels", () => act.demolish(r, true), s.busy),
        s.page === "research" && s.canPlan && (r.planned ? this.button("q2", `plan:${r.id}`, "Remove from plan", () => act.unplan(r), r.planned.entry ? s.busy : "Your plan is still loading") : waits2 && this.button("q2", `plan:${r.id}`, "Add to plan", () => act.plan(r), s.busy)),
        !!r.ship?.scrap && this.button("bad", `scrap:${r.id}`, "Dismantle", () => act.dismantle(r), s.busy),
        !hid && r.state !== "on" && r.group !== DAMAGED && this.button("q2", `hide:${r.id}`, "Hide", () => act.hide(r, true))
      );
    }
    /** How much more of a resource is needed, or the way to the settings. */
    tipMore(t) {
      const { doc: doc2 } = this;
      const less2 = t.dataset.res ? Number(t.dataset.n) - Math.floor(this.have()[t.dataset.res] ?? 0) : 0;
      return [
        less2 > 0 && h(doc2, "b", "", {}, `${full(less2)} more needed`),
        ...t.dataset.link ? [" ", h(doc2, "button", "", { click: () => {
          this.hideTip();
          this.act.values();
        } }, "here"), "."] : []
      ];
    }
  };

  // src/tables/tables.ts
  var GIVE_UP_MS2 = 12e3;
  var STYLE5 = "nlc-table-style";
  var ASK_MS = 2e3;
  var REREAD_MS = 6e3;
  var OWN_READ_MS = 65e3;
  var LOST_STORAGE = "STORAGE_OVERFLOW_CONFIRMATION_REQUIRED";
  var CHANGED2 = "The page changed in the meantime, so nothing was sent.";
  var HOW_MANY = "Enter how many, from 1 to 100,000.";
  var valuesOf = (s) => ({ ...DEFAULT_VALUES, ...s.data.tables.values });
  var Tables = class {
    d;
    doc;
    game;
    sender;
    on = false;
    view = null;
    place = null;
    page = null;
    uis = /* @__PURE__ */ new Map();
    /** A badge opened this page, and what it is about is on it. */
    visit = null;
    model = null;
    clock = null;
    since = 0;
    sending = false;
    /** The reads that show what the last action changed. Until they are in, the table is out of date and its buttons wait. */
    awaiting = null;
    /** Whose planet and which page the table on screen shows. An action is only for exactly that. */
    shown = null;
    /** Whose choices `uis` holds. Kept when the player leaves the page: on the same planet they are still there afterwards. */
    chosenFor = null;
    /** Where each row was at the last reply, so none moves by itself while the player points at the table. */
    held = null;
    /** What was shown above the table as on its way. */
    above = null;
    asked = false;
    dialog = null;
    /** The button in the question that says yes. */
    answer = null;
    /** Set when drawing failed on this page. The game's own page shows until the player opens another. */
    failed = null;
    /** The game's own Science tab is open under the table, for its Arc panel. */
    arc = false;
    /** The type chosen here is chosen in the game's cards too. Done once each time they are shown. */
    carried = false;
    /** It failed only because the data didn't come. */
    noData = false;
    constructor(d, game) {
      this.d = d;
      this.doc = d.win.document;
      this.game = game;
      this.sender = new Sender(d.win, game, (path) => this.on && !d.blocked() && d.maySend(path));
    }
    start() {
      if (this.on) return;
      this.on = true;
      addStyle(this.doc, STYLE5, PAGES_CSS);
      this.doc.addEventListener("click", this.follow, true);
    }
    /** Takes everything of the tables away. The game's own pages show again at once. */
    stop() {
      if (!this.on) return;
      this.on = false;
      this.doc.removeEventListener("click", this.follow, true);
      this.unmount();
      this.endVisit();
      this.doc.getElementById(STYLE5)?.remove();
    }
    /** One of the game's own tabs was pressed, by a badge or by the player under Cards. */
    follow = (e) => {
      if (this.page && e.target instanceof this.d.win.Element && this.mode() === "cards") {
        const type2 = typeButtons(this.doc, this.page).find(([, b]) => b.contains(e.target))?.[0];
        const ui = this.ui(this.page);
        if (type2 && (type2 !== ui.cat || ui.tab)) {
          ui.cat = type2;
          ui.tab = "";
          this.acts.filter();
        }
      }
      if (this.page !== "research" || !(e.target instanceof this.d.win.Element)) return;
      const t = TABS.find((x) => e.target.closest(x.selector));
      if (!t) return;
      const tab2 = t.id === "economy" ? "" : t.id;
      if (this.ui("research").tab === tab2) return;
      this.ui("research").tab = tab2;
      this.acts.filter();
      this.draw();
    };
    /** The module was switched, or a setting changed. */
    apply(on) {
      if (on) {
        this.start();
        this.changed();
      } else this.stop();
    }
    /** Our part of a planet page is on screen, over the game's cards too. */
    get shows() {
      return this.view !== null;
    }
    /** New data, or another player. */
    changed() {
      if (!this.on) return;
      if (this.noData && this.page === null && this.failed && this.build(this.failed)) this.failed = null;
      this.check();
      this.draw();
    }
    /** The game's page changed: is one of the three on screen, and is ours still in it? */
    check() {
      if (!this.on) return;
      const path = this.d.win.location.pathname.replace(/\/$/, "");
      if (this.visit && this.visit.path !== path) this.endVisit();
      const place = PLACES2.find((p) => p.page === path);
      const found = place && findRelied(this.doc, place);
      const at3 = found && "ok" in found ? found.ok : null;
      const page = at3 && this.d.hub.player !== null ? place.id : null;
      if (page !== this.failed) this.failed = null;
      if (!at3 || !page || this.failed) return void this.unmount();
      if (at3 === this.place && this.view?.root.isConnected && this.view.root.parentElement === at3) {
        if (at3.firstElementChild !== this.view.root) at3.prepend(this.view.root);
        return;
      }
      this.unmount();
      this.page = page;
      this.place = at3;
      const save = this.fromAddress();
      this.view = new View(this.doc, this.acts, () => this.have(), () => this.d.hub.serverNow());
      this.view.most = (r) => this.most(r);
      this.draw();
      if (this.view) at3.prepend(this.view.root);
      void this.game.ready().then(() => this.draw());
      this.tick();
      if (save && this.view) this.acts.filter();
    }
    /** The game opens Research on the tab in the address, or on its first. Under Cards the address says which type the game shows. True: that is another tab than the saved one. */
    fromAddress() {
      let save = false;
      const asked2 = takeAsked(this.d.win.location.pathname.replace(/\/$/, ""));
      if (this.page && asked2.visit) {
        this.visit = asked2.visit;
        const { sort, dir } = this.ui(this.page);
        this.uis.set(this.page, newUi({}, [], sort ? { key: sort, dir } : null));
      }
      const { search } = this.d.win.location;
      const branch = new URLSearchParams(search).get("branch");
      if (this.page === "research") {
        const ui = this.ui("research");
        const has4 = (id2) => TABS.some((t) => t.id === id2 && t.id !== "economy" && "ok" in findRelied(this.doc, t));
        const left = this.d.settings.data.tables.filters?.research?.tab ?? "";
        const { table } = asked2;
        ui.tab = has4(branch) ? branch : !branch && !table && has4(left) ? left : "";
        if (ui.tab && ui.tab !== branch) this.press(ui.tab);
        save = (!!branch || table) && ui.tab !== left;
      }
      const type2 = this.page && this.d.settings.data.tables.cards ? typeInAddress(this.page, search) : null;
      if (type2) this.ui(this.page).cat = type2;
      return save;
    }
    /** What the player left there counts again. */
    endVisit() {
      const page = PLACES2.find((p) => p.page === this.visit?.path);
      if (page) this.uis.delete(page.id);
      this.visit = null;
    }
    /** The sections with the rows a badge is about. */
    about() {
      const s = this.visit?.shows;
      return new Set(s && this.model ? this.model.rows.filter((r) => s.hurt && r.hurt || s.keys?.includes(r.key) || s.cat === r.cat && !LAST2.some(([state]) => state === r.state)).map(sectionOf) : []);
    }
    unmount() {
      if (this.clock !== null) this.d.win.clearTimeout(this.clock);
      this.clock = null;
      this.dialog?.close();
      this.place?.removeAttribute("data-nlc-t");
      this.view?.remove();
      this.view = null;
      this.place = null;
      this.page = null;
      this.model = null;
      this.shown = null;
      this.held = null;
      this.above = null;
      this.asked = false;
      this.arc = false;
      this.carried = false;
      this.since = 0;
    }
    tick() {
      if (this.clock !== null) this.d.win.clearTimeout(this.clock);
      this.clock = null;
      if (!this.view) return;
      this.clock = this.d.win.setTimeout(() => {
        this.clock = null;
        if (this.doc.visibilityState === "visible") this.draw();
        this.tick();
      }, 1e3);
    }
    ui(p) {
      let u = this.uis.get(p);
      const { filters, shut } = this.d.settings.data.tables;
      if (!u) this.uis.set(p, u = newUi(filters?.[p], shut?.[p], sortOf(filters?.[p]?.sort, COLS2[p].filter((c) => c.name).map((c) => c.key))));
      return u;
    }
    /* What the hub holds about the planet on screen. */
    full(what) {
      const { hub } = this.d;
      return hub.here === null ? null : hub.store.data(`full:${what}:${hub.here}`) ?? null;
    }
    /** What the planet holds now. */
    have() {
      const { hub } = this.d;
      const s = hub.store.data(`stock:planet:${hub.here}`);
      const out2 = {};
      if (!s) return out2;
      for (const r of RES) {
        const n = stockAt(s, r, hub.serverNow());
        if (n !== void 0) out2[r] = n;
      }
      return out2;
    }
    room() {
      return this.d.hub.store.data(`stock:planet:${this.d.hub.here}`)?.cap ?? {};
    }
    build(page) {
      const m = this.make(page);
      if (m) {
        for (const r of m.rows) if (r.button?.does === "bring") this.coming(r);
      }
      return m;
    }
    /** What `n` of something still needs, with what is on its way counted as if it had landed. `list` is null when the fleets aren't known. */
    toBring(cost, n) {
      const all = times(cost, n);
      const have2 = this.have();
      const { logistics, hub } = this.d;
      const list5 = !logistics.isOn || hub.here === null ? [] : logistics.coming(hub.here);
      const lands = totalOf(list5 ?? []);
      return { list: list5, bare: missing(all, have2), less: missing(all, Object.fromEntries(RES.map((r) => [r, (have2[r] ?? 0) + (lands[r] ?? 0)]))) };
    }
    /** A Bring button also says what is already on its way. The costs stay red: it isn't here yet. */
    coming(r) {
      const { less: less2, bare, list: list5 } = this.toBring(r.cost, r.ship?.count ?? 1);
      const kinds2 = Object.keys(bare);
      if (!list5?.length || !kinds2.length || !kinds2.some((k2) => list5.some((x) => x.cargo[k2]))) return;
      const now = this.d.hub.serverNow();
      const at3 = enoughAt(list5, bare);
      if (!Object.keys(less2).length) r.button = { does: "bring", label: "On its way", off: at3 === null ? "Everything missing is on its way" : `Lands ${until(at3, now)}` };
      else r.button = { ...r.button, tip: `Still needed after what is on its way: ${and(Object.entries(less2).map(([k2, x]) => `${full(x)} ${inText(k2)}`))}` };
    }
    make(page) {
      const planet = this.full("planet");
      const shown = this.game.planet();
      if (!planet || shown !== null && shown !== planet.id) return null;
      const { hub, settings } = this.d;
      const t = settings.data.tables;
      const base = { planet, have: this.have(), now: hub.serverNow(), minutes: settings.data.help.minutes };
      const jobs = hub.store.data("jobs") ?? null;
      const research2 = this.full("research");
      if (page === "buildings") {
        const elsewhere = new Map(hub.table.list("planet").filter((r) => r.id !== planet.id).flatMap((r) => (r.one ?? []).map((k2) => [k2, { id: r.id, name: r.name }])));
        return buildingsPage({ ...base, research: research2, jobs, values: valuesOf(settings), hidden: new Set(t.buildings[planet.id]), elsewhere });
      }
      if (page === "research") return research2 && researchPage({ ...base, research: research2, jobs, hidden: new Set(t.research), fragments: this.ui("research").fragments, owned: this.game.player()?.fragments ?? null, plan: this.plan() });
      const yard = this.full("yard");
      return yard && shipyardPage({ ...base, yard, here: this.full("fleet"), hidden: new Set(t.ships), wanted: this.ui("shipyard").amounts, fixes: this.ui("shipyard").fixes });
    }
    /** The research plan, once the game has read it, and what was added here since. Only with Command Center. */
    plan() {
      return this.game.player()?.commandCenter ? this.d.hub.store.data("plan") ?? null : null;
    }
    /** Without the game's number for it, a line can't be taken off the plan. Asked for once for each line, also when the answer has none. */
    numberPlan() {
      if (this.page !== "research" || this.mode() !== "table") return;
      let ask2 = false;
      for (const [id2, level, entry2] of this.plan() ?? []) {
        const k2 = `${id2}:${level}`;
        if (entry2) this.numbered.delete(k2);
        else if (!this.numbered.has(k2)) {
          this.numbered.add(k2);
          ask2 = true;
        }
      }
      if (ask2) this.d.hub.readPlan();
    }
    numbered = /* @__PURE__ */ new Set();
    mode() {
      if (this.d.settings.data.tables.cards) return "cards";
      return this.page === "research" && this.ui("research").tab ? "tab" : "table";
    }
    draw() {
      const { view, page } = this;
      if (!view || !page || !this.place) return;
      if (this.d.blocked()) return;
      const planet = this.full("planet")?.id;
      const { player: who } = this.d.hub;
      const onGame = this.game.planet();
      const last = this.chosenFor;
      if (this.shown && (this.shown.planet !== planet || this.shown.player !== who || onGame !== null && onGame !== planet)) this.moved();
      else if (last && planet !== void 0 && (last.planet !== planet || last.player !== who)) this.moved();
      else if (view.inUse) return;
      try {
        const a = this.awaiting;
        if (a && (Date.now() > a.until || a.keys.every((k2) => (this.d.hub.store.get(k2)?.sentAt ?? 0) >= a.since))) this.awaiting = null;
        this.numberPlan();
        if (this.visit?.left(planet)) this.endVisit();
        this.model = this.build(page);
        this.shown = this.model && planet !== void 0 ? { page, planet, player: who } : null;
        if (this.shown) this.chosenFor = this.shown;
        const ui = this.ui(page);
        const shut = this.d.settings.data.tables.shut?.[page] ?? SHUT;
        ui.shut = new Set(this.visit?.shut(shut, this.about()) ?? shut);
        ui.all = !!this.d.settings.data.tables.repairs;
        if (this.model && ui.cat !== "All" && !this.model.cats.includes(ui.cat)) ui.cat = "All";
        if (this.model) this.hold(this.model, view.inHand);
        if (!this.model && this.since && Date.now() - this.since > ASK_MS) this.askOnce(page);
        if (this.model) this.since = 0;
        else if (!this.since) this.since = Date.now();
        else if (Date.now() - this.since > GIVE_UP_MS2) {
          this.noData = true;
          this.failed = page;
          return this.unmount();
        }
        const player = this.game.player();
        const most = Math.min(5, player?.fragments ?? 0);
        const { fragments } = this.ui("research");
        for (const [id2, n] of fragments) if (n > most) fragments.delete(id2);
        const mode = this.mode();
        view.draw({
          page,
          model: this.model,
          planetType: this.full("planet")?.type ?? "",
          ui: this.ui(page),
          mode,
          busy: this.sending || !!this.awaiting,
          tabs: page === "research" ? TABS.slice(1).filter((t) => "ok" in findRelied(this.doc, t)).map((t) => [t.id, t.id[0].toUpperCase() + t.id.slice(1)]) : [],
          fragments: most,
          canPlan: !!player?.commandCenter,
          plan: !!this.plan(),
          coming: this.model && planet !== void 0 ? this.panel(page, planet, view.inHand) : null
        });
        if (this.place.getAttribute("data-nlc-t") !== mode) this.place.setAttribute("data-nlc-t", mode);
        this.showArc(mode);
        if (mode === "cards") this.carry();
      } catch (e) {
        console.warn("[Nexus Legacy Companion] The table could not be drawn, so the game’s own page is shown.", e);
        this.noData = false;
        this.failed = page;
        this.unmount();
      }
    }
    /** Chooses the same type in the game's cards as here. All stands for none in Research, so there the game's own choice stays. */
    carry() {
      if (this.carried || !this.page || this.ui(this.page).tab) return;
      const all = typeButtons(this.doc, this.page);
      if (!all.length) return;
      this.carried = true;
      const to = all.find(([name]) => name === this.ui(this.page).cat)?.[1];
      if (to && !to.classList.contains("active")) pressIt(to);
    }
    /** On servers with an Arc, the game shows its Arc panel on its own Science tab. With Science chosen here, that tab is opened under the table. */
    showArc(mode) {
      if (this.page !== "research") return;
      if (mode !== "table") {
        this.arc = false;
        return;
      }
      const research2 = this.full("research");
      const want = !!research2 && !research2.arcHidden && this.ui("research").cat === "Science";
      if (want === this.arc || !research2) return;
      if (want && !this.game.may("research/arc")) return;
      this.arc = want;
      const f = findRelied(this.doc, want ? ARC : TABS[0]);
      if ("ok" in f) pressIt(f.ok);
    }
    /** Another planet or player: nothing chosen or asked for the last one may count for this one. */
    moved() {
      const was = this.shown ?? this.chosenFor;
      if (was && was.player !== this.d.hub.player) {
        this.visit = null;
        this.uis.clear();
        this.numbered.clear();
        this.fromAddress();
      }
      this.dialog?.close();
      this.shown = null;
      this.chosenFor = null;
      this.held = null;
      this.awaiting = null;
      this.asked = false;
      for (const u of this.uis.values()) {
        u.open.clear();
        u.amounts.clear();
        u.fixes.clear();
        u.fragments.clear();
      }
    }
    same(at3) {
      const game = this.game.planet();
      return !!at3 && at3.page === this.page && at3.planet === this.full("planet")?.id && (game === null || game === at3.planet) && at3.player === this.d.hub.player;
    }
    /** What is on its way here. While the player points at the table it keeps its height, so no row moves. A fleet that landed stays until then. */
    panel(page, planet, inHand) {
      const { logistics } = this.d;
      const next = logistics.panel("planet", planet);
      const key2 = `${page}:${planet}:${this.d.hub.player}`;
      const rows2 = (c) => c ? c.lines.length + Number(!!c.total) + Number(!!c.over) : 0;
      const was = this.above?.key === key2 ? this.above : null;
      if (logistics.isOn && inHand && was && rows2(was.c) !== rows2(next)) return was.c;
      this.above = logistics.isOn && logistics.coming(planet) ? { key: key2, c: next } : null;
      return next;
    }
    /** The stock grows every second, and a row's button would change under the mouse. It waits for a reply or for the mouse to leave. */
    hold(m, inHand) {
      const { store, here } = this.d.hub;
      const from = JSON.stringify([...["full:planet", "full:yard", "full:fleet", "full:research", "stock:planet"].map((k2) => store.get(`${k2}:${here}`)?.sentAt), this.d.settings.data.tables]);
      if (inHand && this.held?.from === from) {
        for (const r of m.rows) {
          const was = this.held.rows.get(r.id);
          if (!was) {
            this.held.rows.set(r.id, { ...r });
            continue;
          }
          r.state = was.state;
          for (const k2 of ["button", "why", "whyFull", "whyTo", "whyAt", "afford", "best"]) {
            if (was[k2] === void 0) delete r[k2];
            else Object.assign(r, { [k2]: was[k2] });
          }
        }
      } else this.held = { from, rows: new Map(m.rows.map((r) => [r.id, { ...r }])) };
    }
    askOnce(page) {
      const planet = this.game.planet() ?? this.d.hub.here;
      if (this.asked || planet === null) return;
      this.asked = true;
      const want = this.full("planet")?.id === planet ? [] : ["planet"];
      if (page !== "buildings" && !this.full(page === "research" ? "research" : "yard")) want.push(...page === "research" ? ["research"] : ["yard", "fleet"]);
      this.readAgain(want, planet);
    }
    /** True when 1.0 has to read some of it itself, which can take a minute. */
    readAgain(what, planet) {
      let own = false;
      for (const w of what) if (!this.game.again(w, planet) && (w === "planet" || w === "yard" || w === "fleet" || w === "research")) {
        this.d.hub.readHere(w);
        own = true;
      }
      return own;
    }
    /** Reads what an action changed. The buttons wait until the page's own part of it is in. */
    refresh(at3, what) {
      if (!this.on || (this.game.planet() ?? this.d.hub.here) !== at3.planet || this.d.hub.player !== at3.player) return;
      const main = at3.page === "buildings" ? "planet" : at3.page === "shipyard" ? "yard" : "research";
      const keys = what.includes(main) ? [`full:${main}:${at3.planet}`] : what.includes("jobs") ? ["jobs"] : [];
      const since = Date.now();
      const own = this.readAgain(what, at3.planet);
      if (keys.length) this.awaiting = { keys, since, until: since + (own ? OWN_READ_MS : REREAD_MS) };
    }
    /* Clicks. */
    press(id2) {
      const t = TABS.find((x) => x.id === id2);
      const f = t && findRelied(this.doc, t);
      if (f && "ok" in f) pressIt(f.ok);
    }
    acts = {
      mode: (cards) => {
        this.carried = false;
        this.d.settings.change((d) => {
          d.tables.cards = cards;
        });
        this.draw();
      },
      tab: (id2) => {
        const ui = this.ui("research");
        ui.tab = id2;
        this.acts.filter();
        this.press(id2 || "economy");
        this.draw();
      },
      want: (r) => {
        this.held?.rows.delete(r.id);
        this.draw();
      },
      fixing: (c, f) => {
        const { fixes } = this.ui("shipyard");
        fixes.set(c.fix.ship, { ...fixes.get(c.fix.ship), ...f });
        this.draw();
      },
      filter: () => {
        const p = this.page;
        const u = this.ui(p);
        const { visit } = this;
        if (visit && (u.cat !== "All" || u.era || u.on.size)) visit.open = false;
        const f = { ...u.cat !== "All" ? { cat: u.cat } : {}, ...u.era ? { era: u.era } : {}, ...u.on.size ? { on: [...u.on] } : {}, ...u.sort ? { sort: sortText({ key: u.sort, dir: u.dir }) } : {}, ...u.tab ? { tab: u.tab } : {} };
        this.d.settings.change(({ tables: t }) => {
          const { [p]: was, ...rest } = t.filters ?? {};
          const { cat, era, on, sort: _, tab: __, ...others2 } = was ?? {};
          const later = visit?.open ? { ...others2, ...cat ? { cat } : {}, ...era ? { era } : {}, ...on ? { on } : {} } : others2;
          const next = Object.keys({ ...later, ...f }).length ? { ...rest, [p]: { ...later, ...f } } : rest;
          if (Object.keys(next).length) t.filters = next;
          else delete t.filters;
        });
      },
      press: (r) => {
        const does = r.button?.does;
        if (does === "bring") return this.bring(r);
        if (does === "build") return this.buildShips(r);
        if (does === "repair") return void this.act((p) => `buildings/planets/${p}/buildings/${r.own}/repair`, void 0, ["planet", "summary"]);
        if (does !== "start") return;
        if (this.page === "buildings") void this.act((p) => `buildings/planets/${p}/buildings/${r.id}/upgrade`, { targetLevel: r.level[1] }, ["planet", "research", "summary", "jobs"]);
        else {
          const ui = this.ui("research");
          const n = Math.min(ui.open.has(r.id) && ui.fragments.get(r.id) || 0, this.game.player()?.fragments ?? 0);
          void this.act(() => `research/${r.id}/start`, (p) => ({ planetId: p, ...n > 0 ? { useFragments: n } : {} }), ["research", "planet", "summary", "user", "jobs"]).then((ok) => {
            if (ok) this.ui("research").fragments.delete(r.id);
          });
        }
      },
      cancel: (old) => {
        const c = this.fresh(old);
        const { loses, also, back } = c.cancel;
        const says = [...loses ? [loses, also ? `${also}, with a full refund.` : ""] : [], ...this.over(back ?? {}, "could")].filter(Boolean);
        if (says.length) this.sure(c, says, () => void this.cancel(c));
        else void this.cancel(c);
      },
      collect: (c) => void this.act((p) => `planets/${p}/shipyard/claim/${c.cancel?.id ?? Number(c.id.slice(1))}`, void 0, ["yard", "fleet", "summary"]),
      help: (c) => void this.act(() => "ally-help/requests", (p) => c.help.building ? { kind: "building", planetId: p, buildingDefId: c.help.building } : { kind: "research", researchDefId: c.help.research }, ["jobs"]),
      fix: (c) => {
        const f = c.fix;
        const body = { shipDefId: f.ship, quantity: f.quantity };
        const done = (ok) => {
          if (ok) this.ui("shipyard").fixes.delete(f.ship);
        };
        if (f.method === "maintain") void this.act((p) => `planets/${p}/maintenance-repair`, body, ["fleet", "yard", "planet"]).then(done);
        else void this.act((p) => `planets/${p}/shipyard/repair`, { ...body, method: f.method }, ["yard", "fleet", "planet", "summary"]).then(done);
      },
      openPage: (page, key2) => void go(this.d.win, { path: `/${page}/${encodeURIComponent(key2)}` }),
      planet: (p) => void openPlanet(this.d.win, this.game, p, (text, bad) => this.view?.tell(text, bad)),
      demolish: (r, all) => {
        const x = all ? r.all : r.one;
        const name = all ? `Demolish all ${r.level.length > 1 ? r.level[1] - 1 : r.level[0]} levels of ${r.name}?` : `Demolish 1 level of ${r.name}?`;
        this.ask(name, [this.back(x.back), `It takes ${span(x.time)} and can’t be stopped once it starts.`, ...this.over(x.back)], "Demolish", () => void this.act((p) => `buildings/planets/${p}/buildings/${r.id}/demolish`, { targetLevel: x.target }, ["planet", "summary"]));
      },
      dismantle: (r) => this.dismantle(r),
      plan: (r) => void this.act(() => "command-center/research-plan", { researchDefId: r.id, targetLevel: r.level[1] ?? r.level[0] }, []).then((ok) => {
        if (ok) this.view?.tell(`${r.name} is on your research plan.`);
      }),
      unplan: (r) => {
        const { level, entry: entry2 } = r.planned;
        void this.act(() => `command-center/research-plan/${entry2}`, void 0, [], (x) => {
          if (x.code !== NOT_SENT) this.d.hub.readPlan();
          return false;
        }).then((ok) => {
          if (!ok) return;
          const left = this.plan()?.filter(([id2, to]) => id2 === r.id && to > level).map((x) => x[1]) ?? [];
          this.view?.tell(left.length ? `${r.name} level ${level} is off your research plan. Level ${left.sort((a, b) => a - b).join(" and ")} is still on it.` : `${r.name} is off your research plan.`);
        });
      },
      section: (name) => {
        const p = this.page;
        if (this.visit?.closes(name, this.d.settings.data.tables.shut?.[p] ?? SHUT, this.ui(p).shut)) return this.draw();
        this.d.settings.change(({ tables: t }) => {
          const { [p]: _, ...rest } = t.shut ?? {};
          const shut = flipSection(t.shut?.[p], SHUT, name);
          const next = shut ? { ...rest, [p]: shut } : rest;
          if (Object.keys(next).length) t.shut = next;
          else delete t.shut;
        });
        this.draw();
      },
      repairs: (all) => {
        this.d.settings.change(({ tables: t }) => {
          if (all) t.repairs = true;
          else delete t.repairs;
        });
        this.draw();
      },
      hide: (r, on) => {
        const planet = String(this.d.hub.here);
        this.ui(this.page).open.delete(r.id);
        this.ui(this.page).fragments.delete(r.id);
        this.d.settings.change((d) => {
          const t = d.tables;
          const flip = (l = []) => on ? [.../* @__PURE__ */ new Set([...l, r.id])] : l.filter((x) => x !== r.id);
          if (this.page === "buildings") {
            const l = flip(t.buildings[planet]);
            if (l.length) t.buildings[planet] = l;
            else delete t.buildings[planet];
          } else if (this.page === "research") t.research = flip(t.research);
          else t.ships = flip(t.ships);
        });
        this.draw();
      },
      unhideAll: () => {
        const planet = String(this.d.hub.here);
        this.d.settings.change(({ tables: t }) => {
          if (this.page === "buildings") delete t.buildings[planet];
          else if (this.page === "research") t.research = [];
          else t.ships = [];
        });
        this.draw();
      },
      values: () => this.d.openValues(),
      redraw: () => this.draw()
    };
    /** Sends one action for the planet on screen, then has the game read what it changed. True when the game took it. */
    async act(path, body, after, refused2) {
      const at3 = this.shown;
      if (this.sending || this.awaiting) {
        this.view?.tell("The last action is still on its way, so this one was not sent.", true);
        return false;
      }
      if (!at3 || !this.same(at3)) {
        this.view?.tell(CHANGED2, true);
        return false;
      }
      const { planet } = at3;
      this.sending = true;
      this.draw();
      const r = await this.sender.send(path(planet), typeof body === "function" ? body(planet) : body, () => {
        this.refresh(at3, after);
        this.draw();
      });
      this.sending = false;
      if (!this.on) return r.ok;
      if (r.ok || r.code !== NOT_SENT) this.refresh(at3, after.filter((w) => r.ok || w !== "user"));
      if (!r.ok && this.same(at3) && refused2?.(r)) {
        this.draw();
        return false;
      }
      if (!r.ok) this.view?.tell(r.message, true);
      this.draw();
      return r.ok;
    }
    /** The same card as things are now. It may have started since it was drawn, and then something is lost. */
    fresh(c) {
      return this.build(this.page)?.cards.find((x) => x.id === c.id && x.cancel) ?? c;
    }
    /** Asks before a Cancel that loses something. When it starts while the question is open, that loss is asked about too. */
    sure(c, says, then) {
      this.ask(`Cancel ${c.name}, ${c.label}?`, says, "Cancel it", () => {
        const now = this.fresh(c);
        if (now.cancel.loses && now.cancel.loses !== c.cancel.loses) return this.sure(now, [now.cancel.loses, ...says.filter((x) => x !== c.cancel.loses)], then);
        then();
      });
    }
    async cancel(c, sure = false) {
      const { id: id2 } = c.cancel;
      if (this.page === "research") return void await this.act(() => `research/${id2}/cancel`, void 0, ["research", "planet", "summary", "jobs"]);
      if (this.page === "shipyard") return void await this.act((p) => `planets/${p}/shipyard/cancel/${id2}`, void 0, ["yard", "fleet", "planet", "summary"]);
      await this.act((p) => `buildings/planets/${p}/buildings/${id2}/cancel`, { confirmStorageOverflow: sure }, ["planet", "summary", "jobs"], (r) => {
        if (sure || r.code !== LOST_STORAGE) return false;
        const lost2 = Object.entries(r.data?.lost ?? {}).flatMap(([k2, n]) => {
          const x = resOf(k2);
          return x && Number(n) > 0 ? [`${full(Number(n))} ${inText(x)}`] : [];
        });
        const { loses, also } = c.cancel;
        this.sure(c, [!loses && also ? `${also}.` : "", `Your storage can’t hold everything you get back.${lost2.length ? ` You lose ${and(lost2)}.` : ""}`].filter(Boolean), () => void this.cancel(c, true));
        return true;
      });
    }
    most(r) {
      const page = this.build("shipyard");
      return page?.rows.find((x) => x.id === r.id)?.ship?.most ?? r.ship?.most ?? 0;
    }
    buildShips(old) {
      const r = this.build("shipyard")?.rows.find((x) => x.id === old.id);
      const s = r?.ship;
      if (!r || !s) return;
      const { amounts: amounts2 } = this.ui("shipyard");
      const typed2 = amounts2.get(r.id);
      const at3 = this.shown;
      const n = wanted2(typed2);
      if (n === null) return this.view?.tell(HOW_MANY, true);
      const less2 = missing(times(r.cost, n), this.have());
      if (Object.keys(less2).length) return this.view?.tell(`Not enough for ${full(n)}: ${and(Object.entries(less2).map(([k2, x]) => `${full(x)} more ${inText(k2)}`))} needed.`, true);
      const crew = s.crew * n;
      if (crew > s.people) return this.view?.tell(`Not enough workers for ${full(n)}: ${full(crew)} needed, ${full(s.people)} live here.`, true);
      const send = (extra) => void this.act((p) => `planets/${p}/shipyard/build`, { shipDefId: r.id, quantity: n, ...extra }, ["yard", "planet", "summary"]).then((ok) => {
        if (!ok || !this.same(at3) || amounts2.get(r.id) !== typed2) return;
        amounts2.delete(r.id);
        const box = this.view?.root.querySelector(`[data-k="n:${r.id}"]`);
        if (!box) return;
        box.value = "1";
        box.blur();
      });
      if (crew <= s.free) return send({});
      this.workers(`Build ${full(n)} ${r.name}?`, crew - s.free, (extra) => send({ workerReallocation: extra }));
    }
    /** Which buildings give up workers for an order. It starts with the even share the game itself would take. */
    workers(title, needed, then) {
      const { doc: doc2 } = this;
      const from = (this.full("planet")?.buildings ?? []).filter((b) => b.workers > 0).sort((a, b) => b.workers - a.workers || a.id - b.id);
      const share2 = evenly(from, needed);
      const enough = [...share2.values()].reduce((n, x) => n + x, 0) >= needed;
      let own = !enough;
      const gives = new Map(from.map((b) => [b.id, share2.get(b.id) ?? 0]));
      const sum2 = () => [...gives.values()].reduce((n, x) => n + x, 0);
      const short5 = h(doc2, "p", "short", { role: "status" });
      const show = () => {
        const less2 = needed - sum2();
        short5.textContent = less2 > 0 ? `${full(less2)} more needed` : "";
        this.answer?.setAttribute("aria-disabled", String(less2 > 0));
      };
      const rows2 = from.map((b) => {
        const box = h(doc2, "input", "nlc-num", { type: "text", inputmode: "numeric", maxlength: 7, value: gives.get(b.id), "aria-label": `Workers from ${b.def.name}`, input: () => {
          const n = Math.min(b.workers, Number(box.value.replace(/\D/g, "")) || 0);
          if (box.value !== "") box.value = String(n);
          gives.set(b.id, n);
          own = true;
          show();
        } });
        return h(doc2, "label", "give", {}, `${b.def.name} (${full(b.workers)})`, box);
      });
      this.ask(title, [`This needs ${full(needed)} more ${needed === 1 ? "worker" : "workers"} than are free. Choose how many each building gives up. They then make less.`, h(doc2, "div", "gives", {}, ...rows2), short5], "Take them and build", () => {
        then(own ? { strategy: "manual", assignments: from.filter((b) => gives.get(b.id)).map((b) => ({ buildingId: b.id, assignedWorkers: b.workers - gives.get(b.id) })) } : { strategy: "proportional" });
      }, false);
      show();
    }
    dismantle(r) {
      const yard = this.full("yard");
      const ship2 = yard?.ships.find((x) => x.id === r.id);
      const here = r.ship?.here ?? 0;
      if (!yard || !ship2 || !here) return;
      const { doc: doc2 } = this;
      const out2 = h(doc2, "div", "", {});
      const count3 = () => Math.min(here, Math.max(0, Math.floor(Number(box.value) || 0)));
      const show = () => {
        const x = dismantled(ship2, count3(), yard);
        out2.replaceChildren(...count3() ? [this.back(x.back), h(doc2, "p", "", {}, `It takes ${span(x.seconds)} and can’t be stopped once it starts.`), ...this.over(x.back).map((t) => h(doc2, "p", "", {}, t))] : []);
      };
      const box = h(doc2, "input", "nlc-num", { type: "text", inputmode: "numeric", maxlength: 7, value: here, "aria-label": `How many ${r.name} to dismantle`, input: () => {
        box.value = box.value.replace(/\D/g, "");
        show();
      } });
      show();
      this.ask(`Dismantle ${r.name}?`, [h(doc2, "p", "", {}, h(doc2, "label", "", {}, `How many of your ${full(here)}: `, box)), out2], "Dismantle", () => {
        const n = count3();
        if (n) void this.act((p) => `planets/${p}/shipyard/scrap`, { shipDefId: r.id, quantity: n }, ["yard", "fleet", "summary"]);
      });
    }
    /** Opens the game's Dispatch page for what is missing. logistics/logistics.ts fills it in there. The player sends it. */
    bring(r) {
      const { hub, win: win2 } = this.d;
      const here = this.full("planet");
      const n = this.page === "shipyard" ? wanted2(this.ui("shipyard").amounts.get(r.id)) : 1;
      if (n === null) return this.view?.tell(HOW_MANY, true);
      const { less: less2, bare, list: list5 } = this.toBring(r.cost, n);
      const others2 = (hub.store.data("activity") ?? []).filter((p) => p.id !== here?.id);
      if (!here) return;
      if (!Object.keys(less2).length) {
        this.held = null;
        return this.draw();
      }
      if (!others2.length) return this.view?.tell("You have no other planet to bring it from.", true);
      const held2 = (id2, k2) => hub.store.data(`stock:planet:${id2}`)?.amount[k2];
      const lines2 = others2.map((p, i) => {
        const known2 = !!hub.store.data(`stock:planet:${p.id}`);
        const short5 = Object.entries(less2).filter(([k2, x]) => (held2(p.id, k2) ?? 0) < x).map(([k2]) => RES_NAMES[k2]);
        return { p, i, note: !known2 ? "" : short5.length ? `Short of ${and(short5)}` : "Has all of it", rank: !known2 ? 1 : short5.length ? 2 : 0 };
      }).sort((a, b) => a.rank - b.rank || a.i - b.i);
      const left = !list5 ? "Fleets already on their way aren’t known yet, so they aren’t counted." : list5.length && Object.keys(bare).some((k2) => bare[k2] !== less2[k2]) ? "What is already on its way is left out." : null;
      this.ask(`Bring to ${here.name}`, [this.back(less2), ...left ? [left] : [], h(this.doc, "div", "", {}, ...lines2.map(({ p, note }) => h(this.doc, "button", "from", {
        click: () => {
          this.dialog?.close();
          if (this.full("planet")?.id !== here.id) return this.view?.tell(CHANGED2, true);
          if (!this.d.logistics.bring({ from: p.id, to: here.id, fromName: p.name, toName: here.name, need: less2 })) return this.view?.tell("The game’s supply form was not found. Switch to Cards and use Supply there.", true);
          void go(win2, { path: `/fleet?sourcePlanetId=${p.id}` }, { fleetTab: "dispatch" });
        }
      }, p.name, h(this.doc, "small", "", {}, note))))], "", () => void 0);
    }
    back(a) {
      const { doc: doc2 } = this;
      return h(doc2, "div", "back", {}, ...Object.entries(a).filter(([, n]) => n > 0).map(([r, n]) => h(doc2, "span", "", {}, h(doc2, "img", "", { src: resArt(r), alt: RES_NAMES[r] }), full(n))));
    }
    /** A line for what the stores can't hold, when something comes back. */
    over(a, would = "would") {
      const have2 = this.have();
      const cap = this.room();
      const lost2 = Object.entries(a).map(([r, n]) => [r, Math.floor(Math.min(n, (have2[r] ?? 0) + n - (cap[r] ?? Infinity)))]).filter(([, n]) => n > 0);
      return lost2.length ? [`Your storage is too full for all of it. At today’s stock you ${would} lose ${and(lost2.map(([r, n]) => `${full(n)} ${inText(r)}`))}.`] : [];
    }
    /** A question before something is sent. Without `yes`, the buttons are in the text. */
    ask(title, says, yes, then, bad = true) {
      const { doc: doc2 } = this;
      this.dialog?.close();
      const at3 = this.shown;
      const d = new Dialog(doc2, title, true);
      this.dialog = d;
      d.open((box) => {
        box.append(h(doc2, "div", "nlc-ask", {}, ...says.map((x) => typeof x === "string" ? h(doc2, "p", "", {}, x) : x), h(
          doc2,
          "footer",
          "",
          {},
          h(doc2, "button", "go q2", { click: () => d.close() }, yes && bad ? "Keep" : "Close"),
          this.answer = yes ? h(doc2, "button", bad ? "go bad" : "go", { click: (e) => {
            if (e.detail > 1 || this.answer?.getAttribute("aria-disabled") === "true") return;
            d.close();
            if (this.same(at3)) then();
            else this.view?.tell(CHANGED2, true);
          } }, yes) : null
        )));
      });
    }
  };

  // src/templates/targets.ts
  var DRONES = ["Heavy Drones", "Screen Drones", "Torpedo Drones"];
  var FORGE = ["AI Battleships", "Cruisers", "Glass Drones"];
  var BASES = [["outpost", "Outpost", 4e4, DRONES], ["ambush", "Ambush", 1e5, DRONES], ["forge", "Forge", 25e4, FORGE]];
  var of = (group, start, list5) => list5.map(([k2, name]) => ({ key: `${start}:${k2}`, group, name }));
  var both = (a, b) => a.flatMap(([k2, n]) => b.map(([l, m]) => [`${k2}:${l}`, `${n}, ${m}`]));
  var MINE = "mine";
  var TARGETS = [
    ...BASES.flatMap(([k2, name, limit, inside2]) => inside2.map((note, i) => ({ key: `gen:${k2}:${i}`, group: "Genesis", name: `${name} ${i}`, note, limit }))),
    { key: "gen:core", group: "Genesis", name: "Genesis Core", limit: 4e5 },
    ...of("Expeditions", "ex", both([["dead", "Dead Zone"], ["rift", "Rift"]], [["1", "depth 1"], ["2", "depth 2"], ["3", "depth 3"], ["4", "depth 4"]])).filter((t) => t.key !== "ex:rift:1"),
    ...of("Pirates", "pc", [["scavenger", "Scavenger"], ["raider", "Raider"], ["marauder", "Marauder"], ["dread_fleet", "Dread Fleet"]]),
    ...of("Anomalies", "an", [["open", "Open Space"], ["sentinel", "Sentinel Space"], ["dead", "Dead Zone"]]),
    ...of("Patrol", "pt", both([["watch", "Watch"], ["sweep", "Sweep"], ["hunt", "Hunt"], ["salvage", "Salvage"]], [["orbital", "Orbital"], ["system", "System"], ["route", "Route"]])),
    ...of("Dig sites", "dig", [["ruins", "Ruins"], ["observatory", "Observatory"], ["spire", "Spire"], ["necropolis", "Necropolis"]]),
    ...of("Wormholes", "wh", [["c1", "C1"], ["c2", "C2"], ["c3", "C3"], ["c4", "C4"]]),
    { key: MINE, group: "Mining", name: "Mining" },
    // Not Deliver: templates are left out there on purpose. One saved for it in 1.2.1 stays in the browser, unlisted.
    ...of("Dispatch", "go", [["attack", "Attack"], ["raid", "Raid"], ["garrison", "Garrison"], ["transfer", "Transfer"]])
  ];
  var GROUPS2 = [...new Set(TARGETS.map((t) => t.group))];
  var ORDER = new Map(TARGETS.map((t, i) => [t.key, i]));
  var BY_KEY = new Map(TARGETS.map((t) => [t.key, t]));
  var targetOf = (key2) => BY_KEY.get(key2);
  var known = (key2) => BY_KEY.has(key2) ? key2 : null;

  // src/templates/ask.ts
  function ask(doc2, title, text, no2, yes, then) {
    const dialog = new Dialog(doc2, title, true);
    dialog.open((box) => box.append(h(doc2, "div", "nlc-ask", {}, !!text && h(doc2, "p", "", {}, text), h(
      doc2,
      "footer",
      "",
      {},
      h(doc2, "button", "go q2", { click: () => dialog.close() }, no2),
      h(doc2, "button", "go bad", { click: () => {
        dialog.close();
        then();
      } }, yes)
    ))));
    return dialog;
  }
  function askBring(doc2, offers, bring) {
    const dialog = new Dialog(doc2, "Bring in templates", true);
    let shown = null;
    const chosen3 = /* @__PURE__ */ new Set();
    const fill2 = (box) => {
      const cancel = h(doc2, "button", "go q2", { click: () => dialog.close() }, "Close");
      if (!shown) return void box.append(h(doc2, "div", "nlc-ask", {}, h(doc2, "p", "", { role: "status" }, "Loading"), h(doc2, "footer", "", {}, cancel)));
      const { list: list5, missing: missing2 } = shown;
      const go2 = h(doc2, "button", "go", { click: () => {
        if (!chosen3.size) return;
        const no2 = bring(list5.filter((o) => chosen3.has(o)));
        if (!no2) return dialog.close();
        says.textContent = no2;
        says.hidden = false;
      } });
      const says = h(doc2, "p", "bad", { role: "status", hidden: !missing2 }, "The game’s own templates can’t be read right now.");
      const count3 = () => {
        go2.textContent = `Bring in ${chosen3.size}`;
        go2.toggleAttribute("disabled", !chosen3.size);
      };
      const row4 = (o) => {
        const tick = h(doc2, "input", "", { type: "checkbox", change: () => {
          if (tick.checked && !o.t.to) {
            tick.checked = false;
            pick?.focus();
            return;
          }
          if (tick.checked) chosen3.add(o);
          else chosen3.delete(o);
          count3();
        } });
        tick.checked = chosen3.has(o);
        const pick = o.choice.length > 1 ? h(
          doc2,
          "select",
          "",
          { "aria-label": `${o.t.name} is used for`, change: () => {
            o.t.to = pick.value;
            tick.checked = !!o.t.to;
            if (o.t.to) chosen3.add(o);
            else chosen3.delete(o);
            count3();
          } },
          !o.t.to && h(doc2, "option", "", { value: "" }, "Choose a target"),
          ...o.choice.map((k2) => h(doc2, "option", "", { value: k2, selected: k2 === o.t.to }, targetOf(k2).name))
        ) : null;
        return h(doc2, "label", "", {}, tick, h(doc2, "span", "", {}, o.t.name), pick ?? h(doc2, "small", "", {}, o.t.to === MINE ? o.t.escort ? "Escort" : "Whole fleet" : targetOf(o.t.to).name));
      };
      const part = (title, from) => {
        const all = list5.filter((o) => o.from === from);
        return all.length ? [h(doc2, "h3", "", {}, title), ...all.map(row4)] : [];
      };
      count3();
      box.append(h(
        doc2,
        "div",
        "nlc-ask nlc-bring",
        {},
        ...part("Saved in the game", "game"),
        ...part("Saved in 0.5", "old"),
        !list5.length && !missing2 && h(doc2, "p", "", {}, "There is nothing to bring in that isn’t here already."),
        says,
        h(doc2, "footer", "", {}, cancel, list5.length > 0 && go2)
      ));
    };
    dialog.open(fill2);
    void offers.then((o) => {
      shown = o;
      for (const x of o.list) if (x.t.to) chosen3.add(x);
      dialog.refresh(fill2);
    });
    return dialog;
  }

  // src/templates/model.ts
  var ROLES2 = ["fighter", "bomber", "shuttle"];
  var NAME_MAX = 50;
  var MINERS = ["miner", "gas_collector", "ice_drill"];
  var CRAFT = { fighter: "fighter", bomber: "bomber", shuttle: "assault_shuttle" };
  var MOST2 = 9999999;
  var count = (v) => {
    const n = Math.floor(Number(v));
    return Number.isFinite(n) && n > 0 ? Math.min(n, MOST2) : 0;
  };
  var ratio = (v) => {
    const n = Math.round(Number(v) * 100) / 100;
    return Number.isFinite(n) && n > 0 ? Math.min(n, 1e3) : 0;
  };
  var amount2 = (v, per) => per ? ratio(typeof v === "string" ? v.replace(",", ".") : v) : count(typeof v === "string" ? v.replace(/[\s,.]/g, "") : v);
  function readTemplate(raw2) {
    const to = known(String(raw2?.to ?? ""));
    const id2 = count(raw2?.id);
    if (!to || !id2 || typeof raw2.name !== "string" || !raw2.name.trim()) return null;
    const escort = to === MINE && raw2.escort === true;
    const per = escort && Array.isArray(raw2.per) ? raw2.per.filter((k2) => typeof k2 === "string") : [];
    const ships = {};
    for (const [k2, v] of Object.entries(raw2.ships ?? {})) {
      if (!/^[a-z][a-z0-9_]{0,59}$/.test(k2) || escort && MINERS.includes(k2)) continue;
      const n = amount2(v, per.includes(k2));
      if (n) ships[k2] = n;
    }
    const hangar = {};
    for (const r of ROLES2) {
      const n = count(raw2.hangar?.[r]);
      if (n) hangar[r] = n;
    }
    const kept2 = per.filter((k2) => k2 in ships);
    return { id: id2, name: raw2.name.trim().slice(0, NAME_MAX), to, ships, hangar, ...escort ? { escort: true, ...kept2.length ? { per: kept2 } : {} } : {} };
  }
  var total2 = (ships) => Object.values(ships).reduce((a, b) => a + b, 0);
  var miners = (picked) => MINERS.reduce((a, k2) => a + (picked[k2] ?? 0), 0);
  function wanted3(t, mining) {
    if (!t.escort) return { ...t.ships };
    const out2 = {};
    if (mining > 0) for (const [k2, n] of Object.entries(t.ships)) out2[k2] = t.per?.includes(k2) ? Math.ceil(+(n * mining).toFixed(4)) : n;
    return out2;
  }
  var slots = (level) => ({ fighter: 16 + Math.max(0, Math.floor(level)), bomber: level >= 5 ? 5 : 4, shuttle: level >= 3 ? 5 : 4 });
  var rolesFor = (mode) => ROLES2.filter((r) => r !== "shuttle" || mode !== "orbital");
  function trim(h2, ships, level, mode) {
    const out2 = {};
    if (!mode) return out2;
    const each = slots(level);
    let left = count(ships.carrier);
    for (const r of rolesFor(mode)) {
      const n = Math.min(count(h2[r]), left, Math.ceil(count(ships[CRAFT[r]]) / each[r]));
      if (n > 0) out2[r] = n;
      left -= Math.max(0, n);
    }
    return out2;
  }
  var sameHangar = (a, b) => ROLES2.every((r) => (a[r] ?? 0) === (b[r] ?? 0));
  var sameShips = (a, b) => [.../* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])].every((k2) => (a[k2] ?? 0) === (b[k2] ?? 0));
  function fill(t, home, by) {
    const ships = {};
    if (t.escort) {
      for (const k2 of MINERS) if (by.picked[k2]) ships[k2] = by.picked[k2];
    }
    for (const [k2, n] of Object.entries(wanted3(t, miners(by.picked)))) {
      const m = Math.min(n, home[k2] ?? 0);
      if (m > 0) ships[k2] = m;
    }
    for (const [k2, n] of Object.entries(by.edits)) {
      if (n > 0) ships[k2] = n;
      else delete ships[k2];
    }
    return { ships, hangar: trim(t.hangar, ships, by.level, by.mode) };
  }
  function short4(t, home, picked, edits) {
    return Object.entries(wanted3(t, miners(picked))).filter(([k2, n]) => !(k2 in edits) && n > (home[k2] ?? 0)).map(([k2, n]) => [k2, n - (home[k2] ?? 0)]);
  }
  function withEdits(t, edits, hangar) {
    const ships = { ...t.ships };
    let per = t.per ?? [];
    for (const [k2, n] of Object.entries(edits)) {
      if (t.escort && MINERS.includes(k2)) continue;
      per = per.filter((x) => x !== k2);
      if (n > 0) ships[k2] = n;
      else delete ships[k2];
    }
    const { per: _, ...rest } = t;
    return { ...rest, ships, hangar: hangar ?? t.hangar, ...per.length ? { per } : {} };
  }
  function mass(ships, book) {
    let n = 0;
    for (const [k2, q] of Object.entries(ships)) {
      const s = book.get(k2);
      if (!s) return null;
      n += s.hp * q;
    }
    return n;
  }
  function lines(t, name) {
    const out2 = Object.entries(t.ships).map(([k2, n]) => t.per?.includes(k2) ? `${n} ${name(k2)} per mining ship` : `${full(n)} ${name(k2)}`);
    const h2 = ROLES2.filter((r) => t.hangar[r]).map((r) => `${t.hangar[r]} for ${{ fighter: "fighters", bomber: "bombers", shuttle: "shuttles" }[r]}`);
    return h2.length ? [...out2, `carriers: ${h2.join(", ")}`] : out2;
  }
  var nextSort2 = (s, key2) => s?.key !== key2 ? { key: key2, dir: 1 } : s.dir > 0 ? { key: key2, dir: -1 } : null;
  var natural = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
  function sections(list5, sort, name) {
    const at3 = (t) => ORDER.get(t.to);
    const by = {
      name: (a, b) => natural.compare(a.name, b.name),
      to: (a, b) => at3(a) - at3(b),
      ships: (a, b) => natural.compare(lines(a, name).join(), lines(b, name).join()),
      total: (a, b) => (a.escort ? 0 : total2(a.ships)) - (b.escort ? 0 : total2(b.ships))
    };
    const cmp = (a, b) => (sort ? by[sort.key](a, b) * sort.dir : 0) || at3(a) - at3(b);
    return GROUPS2.map((g) => [g, list5.filter((t) => targetOf(t.to).group === g).sort(cmp)]).filter(([, l]) => l.length);
  }

  // src/templates/box.ts
  var TemplatesBox = class extends Sheet {
    act;
    scene = null;
    /** The name being typed for a new template. null: not asked. */
    naming = null;
    constructor(doc2, act) {
      super(doc2, () => 0, [["box", "section", "tp"]]);
      this.root.classList.add("nlc-tp");
      this.at("box").setAttribute("aria-label", "Templates");
      this.act = act;
      this.root.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && this.naming !== null) {
          e.stopPropagation();
          this.name(null);
        }
      });
    }
    draw(s) {
      if (this.scene?.target !== s.target || !s.canSaveNew) this.naming = null;
      this.scene = s;
      this.part("box", [s, this.naming !== null], () => this.build(s));
      this.placed(JSON.stringify([s.chips.map((c) => c.id), s.notes.length, s.saveTo, s.canSaveNew, this.naming !== null]));
    }
    name(to) {
      this.naming = to;
      if (this.scene) this.draw(this.scene);
      const i = this.at("box").querySelector("input");
      i?.focus({ preventScroll: true });
      i?.select();
    }
    build(s) {
      const { doc: doc2, act } = this;
      const row4 = (...kids) => h(doc2, "div", "r", {}, ...kids);
      const chips = s.chips.map((c) => h(doc2, "button", "chip", { "data-k": `t:${c.id}`, "aria-pressed": String(c.on), "data-tip": c.tip, click: () => act.pick(c.id) }, c.name));
      const out2 = [
        !s.bare && row4(h(doc2, "span", "", {}, "Templates"), ...chips.length ? [h(doc2, "div", "t-seg", { role: "group", "aria-label": "Templates" }, ...chips)] : [h(doc2, "i", "dim", {}, `None for ${s.target} yet`)]),
        ...s.notes.map((n) => h(doc2, "div", n.warn ? "amb" : "", { role: "status" }, n.text))
      ];
      if (this.naming !== null) {
        const input = h(doc2, "input", "f", { type: "text", maxlength: NAME_MAX, "aria-label": "Template name", "data-k": "name", input: () => {
          this.naming = input.value;
        }, keydown: (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            save();
          }
        } });
        input.value = this.naming;
        const save = () => {
          if (input.value.trim() && act.saveNew(input.value.trim())) this.name(null);
        };
        out2.push(row4(input, this.button("", "save", "Save", save), this.button("bad", "cancel", "Cancel", () => this.name(null))));
      } else if (s.canSaveNew) {
        out2.push(row4(s.saveTo !== null && this.button("", "to", `Save to ${s.saveTo}`, () => act.saveTo()), this.button(s.saveTo !== null ? "q2" : "", "new", "Save as new", () => this.name(s.target))));
      }
      return out2;
    }
  };

  // src/templates/bring.ts
  var starting = (s) => TARGETS.filter((t) => t.key === s || t.key.startsWith(`${s}:`)).map((t) => t.key);
  var KINDS3 = { fleet: "go", mining: MINE, pirate_camp: "pc", wormhole: "wh", anomaly: "an", patrol: "pt", expedition: "ex", xeno_dig: "dig" };
  var ALL = TARGETS.map((t) => t.key);
  function guess(kind, name) {
    const n = name.toLowerCase();
    const has4 = (re) => re.test(n);
    const one2 = (list5) => {
      const hit = list5.filter(([re]) => has4(re));
      return hit.length === 1 ? hit[0][1] : "";
    };
    const digit = /(\d)/.exec(n)?.[1] ?? "";
    if (kind === MINE) return MINE;
    if (kind === "pc") {
      const g = one2([[/scav/, "scavenger"], [/raid/, "raider"], [/maraud/, "marauder"], [/dread/, "dread_fleet"]]);
      return g && `pc:${g}`;
    }
    if (kind === "an") {
      const g = one2([[/open/, "open"], [/sentinel/, "sentinel"], [/dead/, "dead"]]);
      return g && `an:${g}`;
    }
    if (kind === "ex") {
      const z = one2([[/^r\s*\d|rift/, "rift"], [/^d(z)?\s*\d|dead/, "dead"]]);
      return z && ALL.includes(`ex:${z}:${digit}`) ? `ex:${z}:${digit}` : "";
    }
    if (kind === "wh") {
      const c = /c\s*([1-4])/.exec(n)?.[1];
      return c ? `wh:c${c}` : "";
    }
    if (kind === "dig") {
      const g = one2([[/ruin/, "ruins"], [/observ/, "observatory"], [/spire/, "spire"], [/necro/, "necropolis"]]);
      return g && `dig:${g}`;
    }
    if (kind === "pt") {
      const m = one2([[/watch/, "watch"], [/sweep/, "sweep"], [/hunt/, "hunt"], [/salv/, "salvage"]]);
      const c = one2([[/orbit/, "orbital"], [/system/, "system"], [/route/, "route"]]);
      return m && c ? `pt:${m}:${c}` : "";
    }
    if (kind === "go") {
      const g = one2([[/attack/, "attack"], [/raid/, "raid"], [/garrison/, "garrison"], [/transfer/, "transfer"]]);
      return g && `go:${g}`;
    }
    return "";
  }
  function fromGame(list5, book) {
    return list5.flatMap((g) => {
      const kind = KINDS3[String(g?.templateType)];
      if (!kind) return [];
      const ships = {};
      for (const c of Array.isArray(g.composition) ? g.composition : []) {
        const s = book.get(Number(c?.shipDefId));
        if (s) ships[s.key] = (ships[s.key] ?? 0) + Number(c.quantity);
      }
      return offer("game", String(g.name ?? ""), guess(kind, String(g.name ?? "")), ships, g.hangarAssignments ?? {}, starting(kind));
    });
  }
  var OLD = [
    [/^gen:(\w+) (\d)$/, (m) => `gen:${m[1]}:${m[2]}`],
    [/^core:genesis$/, () => "gen:core"],
    [/^ex:(\w+):(\d)$/, (m) => `ex:${m[1]}:${m[2]}`],
    [/^pc:dread(_fleet)?$/, () => "pc:dread_fleet"],
    [/^pc:(\w+)$/, (m) => `pc:${m[1]}`],
    [/^(dead|open|sentinel)$/, (m) => `an:${m[1]}`],
    [/^pt:(\w+):(\w+)$/, (m) => `pt:${m[1]}:${m[2]}`],
    [/^xeno:(\w+)$/, (m) => `dig:${m[1]}`],
    [/^mine(:all)?$/, () => MINE],
    [/^wh:(c\d)$/, (m) => `wh:${m[1]}`],
    [/^pvp:(attack|raid)$/, (m) => `go:${m[1]}`]
  ];
  function fromOld(raw2) {
    return (Array.isArray(raw2?.list) ? raw2.list : []).flatMap((o) => {
      const scope = String(o?.scope ?? "");
      const hit = OLD.map(([re, to]) => {
        const m = re.exec(scope);
        return m && to(m);
      }).find((x) => x && ALL.includes(x)) || "";
      const ships = { ...o?.ships && typeof o.ships === "object" ? o.ships : {} };
      if (hit !== MINE) {
        const most = Object.fromEntries(ROLES2.map((r) => [r, ships[CRAFT[r]] ?? 0]));
        return offer("old", String(o?.name ?? ""), hit, ships, trim(most, ships, 0, "orbital"), hit ? [hit] : ALL);
      }
      const per = Object.keys(ships).filter((k2) => k2 !== "excavator" && !MINERS.includes(k2));
      if (!per.length) return [];
      return offer("old", String(o?.name ?? ""), MINE, { ...ships, excavator: 1 }, {}, [MINE], { escort: true, per });
    });
  }
  function offer(from, name, to, ships, hangar, choice, more = {}) {
    const t = readTemplate({ id: 1, name: name.trim() || "No name", to: to || choice[0], ships, hangar, ...more });
    if (!t || !Object.keys(t.ships).length) return [];
    const { id: _, ...rest } = t;
    return [{ from, t: { ...rest, to }, choice }];
  }
  var have = (o, list5) => list5.some((t) => t.name === o.t.name && !!t.escort === !!o.t.escort && (!o.t.to || t.to === o.t.to) && o.choice.includes(t.to) && sameShips(t.ships, o.t.ships) && sameHangar(t.hangar, o.t.hangar));

  // src/templates/filler.ts
  var SETTLE_MS = 400;
  var SHIPS_MS = 3e3;
  var SLOW_MS2 = 2e4;
  var HAND_MS = 250;
  var Filler = class {
    form;
    template = null;
    /** Ships the player set by hand since the template was filled in. */
    edits = {};
    /** The player set the carriers by hand. */
    hangarEdited = false;
    d;
    /** What should be in the window now. */
    was = { ships: {}, hangar: {} };
    /** Something was just filled in: when, and what was there before it. */
    settling = null;
    /** Waiting for the ships of the planet, since then. `seen`: what was there before. */
    waiting;
    source;
    target;
    home;
    /** `seen`: the ships that were listed before the launch planet was changed, if it was just now. They are another planet's. */
    constructor(form, d, seen = null) {
      this.form = form;
      this.d = d;
      this.source = form.source;
      this.target = form.target;
      this.home = homeOf(form.home);
      this.waiting = { since: d.now(), seen };
      this.look(form);
    }
    /** The window as it is now. `hand`: when the player last touched the part with the ships. */
    look(form, hand = 0) {
      const { d } = this;
      if (this.form.mode && !form.mode && this.template) this.form.setHangar({});
      this.form = form;
      const again = this.renew();
      const home = homeOf(form.home);
      if (form.source !== this.source) {
        this.source = form.source;
        this.edits = {};
        this.hangarEdited = false;
        this.was = { ships: {}, hangar: {} };
        this.settling = null;
        this.waiting = { since: d.now(), seen: this.home };
      }
      if (form.target !== this.target) {
        this.target = form.target;
        if (!this.handMade || !total2(form.picked)) {
          this.edits = {};
          this.hangarEdited = false;
          this.waiting ??= { since: d.now(), seen: null };
        }
        this.template = null;
      }
      if (this.waiting) {
        const { since, seen } = this.waiting;
        const there = Object.keys(form.home).length > 0 && (seen === null || home !== seen) || d.now() - since > (d.loading?.(form) ? SLOW_MS2 : SHIPS_MS) || hand > since && this.own;
        if (!there) return;
        this.waiting = null;
        this.lowered(home, d.now() - hand < HAND_MS);
        this.home = home;
        return this.arrive();
      }
      this.lowered(home, d.now() - hand < HAND_MS);
      this.changes(this.late(), d.now() - hand < HAND_MS);
      if (again || home !== this.home) {
        this.home = home;
        if (this.template && !Object.keys(this.edits).length && !this.hangarEdited) this.put();
      }
    }
    /** The window is not for a target of ours any more. What was filled in by itself goes, or it would be sent along unseen. */
    leave() {
      if (!this.template) return;
      if (!this.handMade) this.form.set({}, {});
      else if (!this.hangarEdited) this.form.setHangar({});
      this.template = null;
      this.was = { ships: {}, hangar: {} };
      this.target = this.source = this.home = "";
      this.edits = {};
      this.hangarEdited = false;
      this.settling = null;
    }
    /** The template may have been changed or deleted in the Templates tab, here or in another browser tab. True when it has to be filled in again. */
    renew() {
      const { template: t } = this;
      if (!t) return false;
      const now = this.d.get(t.id);
      const same2 = now && now.to === t.to && content(now) === content(t);
      if (same2) {
        this.template = now;
        return false;
      }
      this.template = now && now.to === this.target && !this.handMade ? now : null;
      return !!this.template;
    }
    /** Ships are picked that weren't filled in. Fewer than were filled in is the game's doing. */
    get own() {
      return differ(this.form.picked, this.was.ships).some((k2) => (this.form.picked[k2] ?? 0) > 0);
    }
    get handMade() {
      const own = Object.keys(this.edits).filter((k2) => !(this.template?.escort && MINERS.includes(k2)));
      return own.length > 0 || this.hangarEdited;
    }
    /** The ships are there: fill in, unless something was picked already. */
    arrive() {
      const { form } = this;
      if (this.own) {
        this.template = null;
        this.was = { ships: form.picked, hangar: form.hangar };
        this.edits = { ...form.picked };
        return;
      }
      this.template ??= this.d.best(form.target);
      if (this.template) this.put();
      else if (total2(form.picked) > 0) this.set({ ships: {}, hangar: {} });
      else this.was = { ships: form.picked, hangar: form.hangar };
    }
    /** What was filled in and isn't in the window yet. After a moment the window is taken as it is. */
    late() {
      const { form, was, settling } = this;
      const none2 = { ships: /* @__PURE__ */ new Set(), hangar: false };
      if (!settling) return none2;
      const ships = new Set(differ(form.picked, was.ships).filter((k2) => (form.picked[k2] ?? 0) === (settling.before.ships[k2] ?? 0)));
      const hangar = !sameHangar(form.hangar, was.hangar);
      if ((ships.size || hangar) && this.d.now() - settling.at < SETTLE_MS) return { ships, hangar };
      this.settling = null;
      const next = { ...was.ships };
      for (const k2 of ships) next[k2] = form.picked[k2] ?? 0;
      this.was = { ships: next, hangar: form.hangar };
      return none2;
    }
    /** With fewer ships listed than were filled in, the game lowers the number to what is there. That is no change by hand. */
    lowered(home, byHand) {
      const { form, was } = this;
      if (byHand || home === this.home) return;
      const less2 = differ(form.picked, was.ships).filter((k2) => !(k2 in this.edits) && (form.home[k2] ?? 0) < (was.ships[k2] ?? 0) && (form.picked[k2] ?? 0) === (form.home[k2] ?? 0));
      if (!less2.length || !total2(form.picked)) return;
      this.was = { ships: { ...was.ships }, hangar: form.hangar };
      for (const k2 of less2) this.was.ships[k2] = form.picked[k2] ?? 0;
    }
    /** What the player changed since the last look. */
    changes(late, byHand) {
      const { form, was, template: t } = this;
      if (!byHand && !late.ships.size && total2(was.ships) > 0 && !total2(form.picked)) {
        const again = !!t && !!this.d.again?.();
        if (!again) this.template = null;
        this.edits = {};
        this.hangarEdited = false;
        this.was = { ships: {}, hangar: form.hangar };
        if (again) this.put();
        return;
      }
      const changed = differ(form.picked, was.ships).filter((k2) => !late.ships.has(k2));
      if (changed.length) {
        const ships = { ...was.ships };
        for (const k2 of changed) ships[k2] = this.edits[k2] = form.picked[k2] ?? 0;
        this.was = { ships, hangar: form.hangar };
        if (!t) return;
        if (t.escort && changed.some((k2) => MINERS.includes(k2))) return this.put();
        const hangar = trim(t.hangar, ships, form.level, form.mode);
        if (!this.hangarEdited && !sameHangar(hangar, form.hangar)) this.set({ ships, hangar });
      } else if (!late.hangar && !sameHangar(form.hangar, was.hangar)) {
        this.was = { ships: was.ships, hangar: form.hangar };
        this.hangarEdited = true;
      }
    }
    put() {
      const { form, template: t } = this;
      if (!t) return;
      const next = fill(t, form.home, { edits: this.edits, picked: form.picked, level: form.level, mode: form.mode });
      if (this.hangarEdited) next.hangar = trim(form.hangar, next.ships, form.level, form.mode);
      this.set(next);
    }
    set(next) {
      this.was = next;
      if (sameShips(this.form.picked, next.ships) && sameHangar(this.form.hangar, next.hangar)) return;
      this.settling = { at: this.d.now(), before: { ships: this.form.picked, hangar: this.form.hangar } };
      this.form.set(next.ships, next.hangar);
    }
    /** The player picked a template: it replaces everything but the mining ships an escort goes with. */
    pick(t) {
      this.template = t;
      this.edits = {};
      this.hangarEdited = false;
      this.put();
    }
    /** The player wants no template: the window is empty, and nothing goes in by itself. */
    none() {
      this.template = null;
      this.edits = {};
      this.hangarEdited = false;
      this.waiting = null;
      this.set({ ships: {}, hangar: {} });
    }
    /** What is in the window is now what is saved. */
    saved(t) {
      this.template = t;
      const mining = {};
      if (t.escort) {
        for (const k2 of MINERS) if (k2 in this.edits) mining[k2] = this.edits[k2];
      }
      this.edits = mining;
      this.hangarEdited = false;
    }
    /** The template with the changes made by hand, or null when there are none. */
    changedTemplate() {
      return this.template && this.handMade && total2(this.form.picked) > 0 ? withEdits(this.template, this.edits, this.hangarEdited ? this.form.hangar : null) : null;
    }
    /** Ships are picked that no template accounts for. */
    get canSaveNew() {
      return total2(this.form.picked) > 0 && (!this.template || this.handMade);
    }
    get needsMiners() {
      return !!this.template?.escort && !miners(this.form.picked);
    }
    /** What the template asks for and isn't there. */
    short() {
      const { form, template: t } = this;
      if (!t || this.waiting) return [];
      return short4(t, form.home, form.picked, this.edits).filter(([k2]) => !form.blocked.includes(k2) && !(form.capped.includes(k2) && form.home[k2]));
    }
    /** Ships of the template that can't go here. */
    cannot() {
      return this.template ? Object.keys(this.template.ships).filter((k2) => this.form.blocked.includes(k2)) : [];
    }
    /** Something was set and isn't in yet, or ships are on their way. Look again soon. */
    get busy() {
      return !!this.settling || !!this.waiting;
    }
    /** The ships of the launch planet aren't listed yet. */
    get arriving() {
      return !!this.waiting;
    }
  };
  var content = (t) => JSON.stringify([t.ships, t.hangar, t.escort, t.per]);
  var homeOf = (h2) => JSON.stringify(Object.entries(h2).sort());
  var differ = (a, b) => [.../* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])].filter((k2) => (a[k2] ?? 0) !== (b[k2] ?? 0));

  // src/templates/relied.ts
  var FLEET_PLACES = {
    page: { id: "fleet", page: "/fleet", selector: ".fleet-page" },
    /** Our tab goes to the right of this one, after all of the game's own. */
    after: { id: "ai", page: "/fleet", selector: '.fleet-page .fleet-tab[data-fleet-tab="ai_officer"]' }
  };
  var TOOLS = ".fleet-selection-tools";
  var DISPATCH = { form: ".fleet-form", ships: ".ship-selection", row: ".fleet-templates-section", mission: '[data-hint="fleet:mission"]' };
  var MINING2 = ".mining-modal";
  var GENESIS = ".genesis-attack-modal";
  var NEVER = ".pk-dispatch";
  var WINDOW = { any: ".spy-modal", body: ".spy-modal-body", foot: ".spy-modal-footer", part: ".spy-modal-section", source: ".source-select", list: ".ship-select-list", row: ".ship-select-row" };
  var INLINE = { panel: ".patrol-v2", grid: ".patrol-v2-ship-grid", choices: ".patrol-v2-split" };

  // src/templates/fiber.ts
  var MOST3 = 6e3;
  function held(el2) {
    for (const k2 in el2) if (k2.startsWith("__reactFiber$")) return el2[k2];
    return null;
  }
  var inside = function* (f) {
    for (let c = f.child; c; c = c.sibling) yield c;
  };
  function around(el2) {
    const up = [];
    for (let f = held(el2); f; f = f.return) {
      up.push(f);
      if (up.length > 500) return [];
    }
    const top = up[up.length - 1];
    const root = top?.stateNode?.current;
    if (!root || root !== top && root !== top.alternate) return [];
    const out2 = [root];
    for (let i = up.length - 2; i >= 0; i--) {
      const f = up[i];
      let next = null;
      for (const c of inside(out2[0])) if (c === f || c === f.alternate) {
        next = c;
        break;
      }
      if (!next) return [];
      out2.unshift(next);
    }
    return out2;
  }
  function* within(f) {
    const todo = [f];
    for (let n = 0; todo.length && n < MOST3; n++) {
      const next = todo.pop();
      yield next;
      if (next.sibling && next !== f) todo.push(next.sibling);
      if (next.child) todo.push(next.child);
    }
  }
  var propsOf = (f) => f?.memoizedProps && typeof f.memoizedProps === "object" ? f.memoizedProps : {};
  var isFn = (v) => typeof v === "function";

  // src/templates/form.ts
  var num5 = (v) => {
    const n = Math.floor(Number(v));
    return Number.isFinite(n) && n > 0 ? n : 0;
  };
  var hangarOf = (a) => {
    const out2 = {};
    for (const r of ROLES2) if (num5(a?.[r])) out2[r] = num5(a[r]);
    return out2;
  };
  var shipOf = (d) => d && num5(d.id) && typeof d.key === "string" ? { id: num5(d.id), key: d.key, name: String(d.name ?? d.key), hp: Number(d.hp) || 0 } : null;
  var modeOf = (m) => m === void 0 ? "orbital" : m === "orbital" || m === "raid" || m === "defense" ? m : null;
  function findForms(doc2, d) {
    const out2 = [];
    const add2 = (make) => {
      try {
        const f = make();
        if (f && !out2.some((x) => x.el === f.el)) out2.push(f);
      } catch {
      }
    };
    for (const tools of doc2.querySelectorAll(TOOLS)) {
      if (tools.closest(NEVER)) continue;
      const dispatch = tools.closest(DISPATCH.form);
      add2(() => dispatch ? dispatchForm(dispatch) : sharedForm(tools, d));
    }
    for (const el2 of doc2.querySelectorAll(MINING2)) add2(() => miningForm(el2));
    for (const el2 of doc2.querySelectorAll(GENESIS)) add2(() => genesisForm(el2));
    return out2;
  }
  function sharedForm(tools, d) {
    const row4 = tools.parentElement;
    const up = around(row4);
    const at3 = up.findIndex((f) => typeof propsOf(f).templateType === "string" && isFn(propsOf(f).setSelectedShips));
    if (at3 < 0) return null;
    const p = propsOf(up[at3]);
    const outer = up.slice(at3 + 1);
    const modal = row4.closest(WINDOW.any);
    const panel = row4.closest(INLINE.panel);
    const el2 = modal ?? panel;
    const target = el2 && sharedTarget(p.templateType, outer, el2, d);
    if (!el2 || !target || !Array.isArray(p.availableShips)) return null;
    const { ships, home } = supply(p.availableShips);
    const keys = byId(ships);
    const mode = isFn(p.setHangarAssignments) ? modeOf(p.hangarMode ?? void 0) : null;
    const dig = p.templateType === "xeno_dig" ? panelIn(el2) : null;
    const grid = el2.querySelector(INLINE.grid);
    const from = sourceOf(el2);
    return {
      el: el2,
      target,
      ...from,
      source: from.source || String(d.planet() ?? ""),
      ships,
      home,
      blocked: dig ? blockedIn(el2, dig) : [],
      capped: dig ? ["excavator"] : [],
      hands: grid?.parentElement ?? el2,
      picked: named2(p.selectedShips, keys),
      hangar: hangarOf(p.hangarAssignments),
      mode,
      level: num5(p.carrierOperationsLevel),
      set(next, hangar) {
        p.setSelectedShips(numbered(next, ships));
        if (mode) p.setHangarAssignments(hangar);
        if (isFn(p.onLoad)) p.onLoad();
      },
      setHangar(hangar) {
        if (mode) p.setHangarAssignments(hangar);
      },
      row: row4,
      whole: false,
      before: modal ? beforeShips(modal) ?? row4 : inlineBefore(row4, el2)
    };
  }
  function sharedTarget(type2, outer, el2, d) {
    const from = (has4) => propsOf(outer.find((f) => has4 in propsOf(f) && typeof f.type !== "string"));
    if (type2 === "pirate_camp") {
      const w = from("campId");
      if (w.questMode || w.pirateKing || !num5(w.campId)) return null;
      return known(`pc:${d.camp(num5(w.campId)) ?? ""}`);
    }
    if (type2 === "wormhole") return known(`wh:${String(from("wormhole").wormhole?.wormholeClass ?? "").toLowerCase()}`);
    if (type2 === "anomaly") {
      const w = from("report");
      return (w.mode ?? "investigate") === "investigate" ? known(`an:${w.report?.securityZone}`) : null;
    }
    if (type2 === "xeno_dig") return known(`dig:${chosen2(el2, SIDES) || from("chain").chain?.trace}`);
    if (type2 === "expedition") return known(`ex:${chosen2(el2, ["dead", "rift"])}:${chosen2(el2, ["1", "2", "3", "4"])}`);
    if (type2 === "patrol") return known(`pt:${chosen2(el2, ["watch", "sweep", "hunt", "salvage"])}:${chosen2(el2, ["orbital", "system", "route"])}`);
    return null;
  }
  var SIDES = ["ruins", "observatory", "spire", "necropolis"];
  function chosen2(el2, names) {
    const on = [...el2.querySelectorAll("button")].filter((b) => b.getAttribute("aria-pressed") === "true" || b.classList.contains("active")).map((b) => around(b)[0]?.key).filter((k2) => k2 && names.includes(k2));
    return on.length === 1 ? on[0] : "";
  }
  function fields(list5, defs) {
    const out2 = [];
    for (const row4 of list5.querySelectorAll(WINDOW.row)) {
      const f = around(row4)[0];
      if (!f || String(f.key).startsWith("dmg-")) continue;
      let ship2;
      let set = null;
      for (const x of within(f)) {
        const p = propsOf(x);
        const key2 = p.shipKey ?? (p.type === "ship" ? p.entityKey : void 0);
        if (typeof key2 === "string") ship2 ??= [...defs.values()].find((s) => s.key === key2);
        if (!set && typeof x.type !== "string" && isFn(p.onChange) && "max" in p && "value" in p) set = p;
      }
      if (!ship2 || !set) return null;
      out2.push({ ship: ship2, now: num5(set.value), most: num5(set.max), blocked: !!set.disabled, set: set.onChange });
    }
    return out2;
  }
  var blockedIn = (el2, panel) => [...el2.querySelectorAll(WINDOW.list)].flatMap((l) => fields(l, panel.defs) ?? []).filter((f) => f.blocked).map((f) => f.ship.key);
  function panelIn(el2) {
    const f = around(el2)[0];
    if (!f) return null;
    for (const x of within(f)) {
      const p = propsOf(x);
      if (!Array.isArray(p.shipDefinitions) || !isFn(p.onChange) || !("carrierOperationsLevel" in p)) continue;
      const mode = modeOf(p.mode);
      return mode && { defs: byNumber(p.shipDefinitions), hangar: hangarOf(p.assignments), level: num5(p.carrierOperationsLevel), mode, set: p.onChange };
    }
    return null;
  }
  function fieldForm(el2, target, lists, panel, defs, place) {
    if (!target || !place.before) return null;
    const all = [];
    for (const l of lists) {
      const f = fields(l, defs);
      if (!f) return null;
      all.push(...f);
    }
    const ships = /* @__PURE__ */ new Map();
    const home = {};
    const picked = {};
    for (const f of all) {
      ships.set(f.ship.key, f.ship);
      if (f.blocked) continue;
      home[f.ship.key] = f.most;
      if (f.now) picked[f.ship.key] = f.now;
    }
    return {
      el: el2,
      target,
      ...sourceOf(el2),
      ships,
      home,
      blocked: all.filter((f) => f.blocked).map((f) => f.ship.key),
      capped: [],
      hands: place.hands ?? el2,
      picked,
      hangar: panel?.hangar ?? {},
      mode: panel?.mode ?? null,
      level: panel?.level ?? 0,
      set(next, hangar) {
        for (const f of all) if (!f.blocked && f.now !== (next[f.ship.key] ?? 0)) f.set(next[f.ship.key] ?? 0);
        panel?.set(hangar);
      },
      setHangar(hangar) {
        panel?.set(hangar);
      },
      row: place.row,
      whole: place.whole,
      before: place.before
    };
  }
  function genesisForm(el2) {
    const w = propsOf(around(el2).find((f) => typeof f.type !== "string" && ("base" in propsOf(f) || "signal" in propsOf(f))));
    const target = w.signal ? known("gen:core") : w.base ? known(`gen:${w.base.tier}:${numberOf(w.base)}`) : null;
    const panel = panelIn(el2);
    return panel && fieldForm(el2, target, [...el2.querySelectorAll(WINDOW.list)], panel, panel.defs, { row: null, whole: false, before: beforeShips(el2) });
  }
  var INSIDE2 = [/heavy_drone|ai_battleship/, /screen_drone|genesis_cruiser/, /torpedo_drone|glass_drone/];
  function numberOf(base) {
    if (Number.isInteger(base.variant)) return base.variant;
    const seen = Array.isArray(base.garrison) ? base.garrison.map((g) => String(g?.key)) : [];
    const i = INSIDE2.findIndex((re) => seen.some((k2) => re.test(k2)));
    return i < 0 ? "" : i;
  }
  function miningForm(el2) {
    const panel = panelIn(el2);
    const above = el2.querySelector(WINDOW.foot)?.previousElementSibling;
    const row4 = above && !above.matches(WINDOW.body) ? above : null;
    const form = panel && fieldForm(el2, MINE, [...el2.querySelectorAll(WINDOW.list)], panel, panel.defs, { row: row4, whole: true, before: beforeShips(el2) });
    if (form) form.blocked = [...panel.defs.values()].map((s) => s.key).filter((k2) => !(k2 in form.home));
    return form;
  }
  function dispatchForm(el2) {
    const list5 = el2.querySelector(DISPATCH.ships);
    const pick = el2.querySelector(DISPATCH.mission);
    const own = pick && around(pick);
    if (!list5 || !own) return null;
    const mission = pick instanceof HTMLSelectElement ? pick.value : propsOf(own.find((f) => "value" in propsOf(f) && propsOf(f)["data-hint"] === "fleet:mission")).value;
    const defs = /* @__PURE__ */ new Map();
    for (const f of listDefs(el2)) defs.set(f.id, f);
    return fieldForm(el2, known(`go:${mission}`), [list5], panelIn(el2), defs, { row: el2.querySelector(DISPATCH.row), whole: true, before: list5, hands: list5 });
  }
  function listDefs(el2) {
    const out2 = [];
    for (const row4 of el2.querySelectorAll(`${DISPATCH.ships} ${WINDOW.row}`)) {
      const f = around(row4)[0];
      if (!f) continue;
      for (const x of within(f)) {
        const p = propsOf(x);
        if (p.type === "ship" && typeof p.entityKey === "string") {
          out2.push({ id: out2.length + 1, key: p.entityKey, name: row4.querySelector(".ship-name")?.textContent ?? p.entityKey, hp: 0 });
          break;
        }
      }
    }
    return out2;
  }
  function supply(list5) {
    const ships = /* @__PURE__ */ new Map();
    const home = {};
    for (const x of list5) {
      const s = shipOf(x?.definition);
      if (!s) continue;
      ships.set(s.key, s);
      home[s.key] = num5(x.quantity);
    }
    return { ships, home };
  }
  var byNumber = (list5) => new Map(list5.map(shipOf).filter((s) => !!s).map((s) => [s.id, s]));
  var byId = (ships) => new Map([...ships.values()].map((s) => [s.id, s.key]));
  function named2(sel, keys) {
    const out2 = {};
    for (const [id2, n] of Object.entries(sel ?? {})) {
      const k2 = keys.get(Number(id2));
      if (k2 && num5(n)) out2[k2] = num5(n);
    }
    return out2;
  }
  function numbered(s, ships) {
    const out2 = {};
    for (const [k2, n] of Object.entries(s)) {
      const d = ships.get(k2);
      if (d && n > 0) out2[d.id] = n;
    }
    return out2;
  }
  function sourceOf(el2) {
    const none2 = { source: "", sourceName: "", setSource: null };
    const at3 = el2.querySelector(WINDOW.source);
    const f = at3 ? around(at3).find((x) => Array.isArray(propsOf(x).options) && "value" in propsOf(x)) : el2.matches(DISPATCH.form) ? first(el2, (p2) => Array.isArray(p2.options) && "value" in p2 && isFn(p2.onChange)) : void 0;
    if (!f) return none2;
    const p = propsOf(f);
    const o = p.options.find((x) => String(x?.value) === String(p.value));
    return {
      source: String(p.value ?? "").replace(/^planet:/, ""),
      sourceName: String(o?.label ?? "").replace(/\s*(?:[([·]| - [\d.,\s]+ly).*$/, ""),
      setSource: isFn(p.onChange) ? (id2) => {
        const to = p.options.find((x) => String(x?.value).replace(/^planet:/, "") === String(id2));
        if (!to || to.disabled) return false;
        p.onChange(String(to.value));
        return true;
      } : null
    };
  }
  function first(el2, is) {
    const f = around(el2)[0];
    if (f) {
      for (const x of within(f)) if (typeof x.type !== "string" && is(propsOf(x))) return x;
    }
    return void 0;
  }
  function beforeShips(el2) {
    const part = el2.querySelector(WINDOW.source)?.closest(WINDOW.part);
    let next = part?.nextElementSibling ?? null;
    while (next?.classList.contains("nlc-t")) next = next.nextElementSibling;
    return next ?? el2.querySelector(WINDOW.list)?.closest(WINDOW.part) ?? null;
  }
  function inlineBefore(row4, el2) {
    const choices = el2.querySelector(INLINE.choices);
    if (choices) return choices;
    let at3 = el2.querySelector(INLINE.grid);
    while (at3 && at3.parentElement !== row4.parentElement) at3 = at3.parentElement;
    return at3 ?? row4;
  }

  // src/templates/store.ts
  function readKept2(raw2) {
    const list5 = [];
    const other = [];
    const ids2 = /* @__PURE__ */ new Set();
    for (const r of Array.isArray(raw2?.list) ? raw2.list : []) {
      const t = readTemplate(r);
      const id2 = t?.id ?? Number(r?.id);
      if (!Number.isInteger(id2) || id2 < 1 || ids2.has(id2)) continue;
      ids2.add(id2);
      if (t) list5.push(t);
      else other.push(r);
    }
    const last = {};
    for (const [to, id2] of Object.entries(raw2?.last ?? {})) if (id2 === 0 || list5.some((t) => t.id === id2 && t.to === to) || other.some((t) => t.id === id2)) last[to] = id2;
    return { list: list5, other, last, next: Math.max(Number(raw2?.next) || 1, ...[...ids2].map((id2) => id2 + 1)) };
  }
  var TemplateStore = class {
    kept = readKept2(null);
    saved;
    name = null;
    constructor(saved2) {
      this.saved = saved2;
    }
    /** `who` is the server and the player. null: nobody is signed in. */
    load(who) {
      this.name = who && `templates:${who}`;
      this.kept = readKept2(this.name ? this.saved.read(this.name) : null);
    }
    /** Another tab saved something. True when it was this. */
    reloadIf(name) {
      if (!this.name || name !== this.name) return false;
      this.kept = readKept2(this.saved.read(this.name));
      return true;
    }
    /** Changes what is saved now, which another tab may have added to. When it can't be saved, everything stays as it was. */
    change(fn) {
      if (!this.name) return "full";
      const next = readKept2(this.saved.read(this.name));
      fn(next);
      const r = this.saved.write(this.name, { v: 1, list: [...next.list, ...next.other], last: next.last, next: next.next });
      if (r === "saved") this.kept = next;
      return r;
    }
    get(id2) {
      return this.kept.list.find((t) => t.id === id2);
    }
    for(target) {
      return this.kept.list.filter((t) => t.to === target);
    }
    /** The one to fill in: the last used for this target, else the first in the list. None when the player chose none. */
    best(target) {
      const all = this.for(target);
      if (this.kept.last[target] === 0) return void 0;
      return all.find((t) => t.id === this.kept.last[target]) ?? all[0];
    }
    /** Saves a changed template, or a new one when its id is 0. The id it got, or why it couldn't be saved. */
    put(t) {
      return this.add([t]);
    }
    /** All or none. */
    add(all) {
      let id2 = 0;
      const r = this.change((k2) => {
        for (const t of all) {
          id2 = t.id || k2.next++;
          const i = k2.list.findIndex((x) => x.id === id2);
          if (i >= 0) k2.list[i] = { ...t, id: id2 };
          else k2.list.push({ ...t, id: id2 });
        }
      });
      return r === "saved" ? { id: id2 } : { problem: r };
    }
    remove(id2) {
      return this.change((k2) => {
        k2.list = k2.list.filter((t) => t.id !== id2);
        for (const to in k2.last) if (k2.last[to] === id2) delete k2.last[to];
      });
    }
    used(t) {
      if (this.kept.last[t.to] !== t.id) this.change((k2) => {
        k2.last[t.to] = t.id;
      });
    }
    /** The player wants none for this target. */
    none(target) {
      if (this.kept.last[target] !== 0) this.change((k2) => {
        k2.last[target] = 0;
      });
    }
  };

  // src/templates/view.ts
  var newTabUi = (l = {}) => ({ sort: sortOf(l.sort, COLS3.map(([k2]) => k2)), shut: /* @__PURE__ */ new Set(), draft: null });
  var COLS3 = [["name", "Template", "l"], ["to", "Used for", "l"], ["ships", "Ships", "l"], ["total", "Total", ""]];
  var ROLE_NAMES = { fighter: "Fighter", bomber: "Bomber", shuttle: "Assault Shuttle" };
  var TemplatesView = class extends Sheet {
    act;
    constructor(doc2, act) {
      super(doc2, () => 0, [["head", "header", "t-panel t-head"], ["fresh", "div", "t-panel fresh"], ["table", "div", "t-panel t-scroll"]]);
      this.root.classList.add("nlc-tpl");
      this.act = act;
    }
    draw(s) {
      const { ui } = s;
      const known2 = s.book.size;
      this.part("head", [s.list.length], () => this.head(s));
      const fresh = ui.draft?.id === 0 ? ui.draft : null;
      this.at("fresh").hidden = !fresh;
      this.part("fresh", [fresh, known2, s.level], () => fresh ? [this.editor(fresh, s)] : []);
      this.part("table", [s.list, ui.sort, [...ui.shut], fresh ? null : ui.draft, known2, s.level], () => this.table(s));
      this.placed(JSON.stringify([!!fresh, fresh && Object.keys(fresh.ships), ...[...this.at("table").querySelectorAll("tr")].map((r) => r.dataset.row ?? r.className), ui.draft && Object.keys(ui.draft.ships)]));
    }
    head(s) {
      const { doc: doc2, act } = this;
      const art = h(doc2, "div", "t-art", {});
      art.style.backgroundImage = "url(/api/images/page-heroes/fleet.webp)";
      return [
        art,
        h(doc2, "h1", "", {}, "Templates"),
        h(doc2, "div", "t-facts", {}, h(doc2, "span", "", {}, h(doc2, "b", "", {}, full(s.list.length)), " saved")),
        h(doc2, "nav", "", {}, this.button("q2", "bring", "Bring in templates", () => act.bring()), this.button("", "create", "New template", () => act.create()))
      ];
    }
    table(s) {
      const { doc: doc2, act } = this;
      const { ui } = s;
      const head = COLS3.map(([key2, name, cls]) => h(
        doc2,
        "th",
        cls,
        { scope: "col", "aria-sort": ui.sort?.key === key2 ? ui.sort.dir > 0 ? "ascending" : "descending" : void 0 },
        h(doc2, "button", "", { "data-k": `sort:${key2}`, "aria-label": `Sort by ${name}`, click: () => {
          ui.sort = nextSort2(ui.sort, key2);
          act.sort();
        } }, name, ui.sort?.key === key2 && (ui.sort.dir > 0 ? " ↑" : " ↓"))
      ));
      const body = h(doc2, "tbody", "", {});
      for (const [group, list5] of sections(s.list, ui.sort, s.name)) {
        const shut = ui.shut.has(group);
        body.append(h(doc2, "tr", "group", {}, h(doc2, "td", "", { colspan: COLS3.length }, h(doc2, "button", "", { "data-k": `group:${group}`, "aria-expanded": String(!shut), click: () => act.section(group) }, `${group} `, h(doc2, "span", "", {}, String(list5.length))))));
        if (shut) continue;
        for (const t of list5) {
          const open2 = ui.draft?.id === t.id;
          const target = targetOf(t.to);
          const say = lines(t, s.name);
          body.append(h(
            doc2,
            "tr",
            `row${open2 ? " open" : ""}`,
            { "data-row": t.id, click: () => act.open(t.id) },
            h(doc2, "td", "l name", {}, h(doc2, "button", "", { "data-k": `open:${t.id}`, "aria-expanded": String(open2) }, t.name)),
            h(doc2, "td", "l", {}, t.to === MINE ? t.escort ? "Escort" : "Whole fleet" : target.name, !!target.note && h(doc2, "span", "dim", {}, ` ${target.note}`)),
            h(doc2, "td", "l", { "data-tip": say.join("\n") || void 0 }, say.join(", ") || h(doc2, "span", "dim", {}, "No ships")),
            h(doc2, "td", "", {}, t.escort ? "" : full(total2(t.ships)))
          ));
          if (open2) body.append(h(doc2, "tr", "more", {}, h(doc2, "td", "", { colspan: COLS3.length }, this.editor(ui.draft, s))));
        }
      }
      if (!s.list.length) body.append(h(doc2, "tr", "", {}, h(doc2, "td", "none", { colspan: COLS3.length }, "No templates yet. Make one here, bring in the ones you have, or save a fleet from a send window.")));
      return [h(doc2, "table", "", {}, h(doc2, "thead", "", {}, h(doc2, "tr", "", {}, ...head)), body)];
    }
    /** Every change goes into the draft, and the editor is drawn again from it. */
    editor(t, s) {
      const { doc: doc2, act } = this;
      const set = (fn) => {
        fn();
        act.redraw();
      };
      const limit = targetOf(t.to).limit;
      const heavy = () => limit === void 0 ? null : mass(t.ships, s.book);
      const why2 = () => {
        const m = heavy();
        return !t.name.trim() ? "Give it a name first" : !total2(t.ships) ? "Add a ship first" : m !== null && m > limit ? "This fleet is too heavy to get in" : "";
      };
      const weight = h(doc2, "p", "", {});
      const save = this.button("", "e:save", "Save", () => {
        if (!why2()) act.save();
      });
      const copy = this.button("q2", "e:copy", "Copy", () => {
        if (!why2()) act.copy();
      });
      const live = () => {
        const m = heavy();
        weight.hidden = m === null;
        weight.textContent = m === null ? "" : `Fleet mass ${full(m)} of ${full(limit)}`;
        weight.className = m !== null && m > limit ? "short" : "";
        const no2 = why2();
        for (const b of [save, copy]) if (no2) {
          b.setAttribute("aria-disabled", "true");
          b.dataset.tip = no2;
        } else {
          b.removeAttribute("aria-disabled");
          delete b.dataset.tip;
        }
      };
      live();
      const name = h(doc2, "input", "f", { type: "text", maxlength: NAME_MAX, "data-k": "e:name", input: () => set(() => {
        t.name = name.value;
      }) });
      name.value = t.name;
      const to = h(doc2, "select", "f", { "data-k": "e:to", change: () => set(() => retarget(t, to.value)) }, ...GROUPS2.map((g) => h(doc2, "optgroup", "", { label: g }, ...TARGETS.filter((x) => x.group === g).map((x) => h(doc2, "option", "", { value: x.key, selected: x.key === t.to }, x.name + (x.note ? ` (${x.note})` : ""))))));
      const kind = (label2, escort) => h(doc2, "button", "", { "data-k": `e:kind:${escort}`, "aria-pressed": String(!!t.escort === escort), click: () => set(() => setKind(t, escort)) }, label2);
      const left = [...s.book.values()].filter((x) => !(x.key in t.ships) && !(t.escort && MINERS.includes(x.key))).map((x) => ({ key: x.key, name: s.name(x.key) })).sort((a, b) => a.name.localeCompare(b.name));
      const add2 = h(doc2, "select", "f", { "data-k": "e:add", "aria-label": "Add a ship", change: () => {
        if (add2.value) set(() => {
          t.ships[add2.value] = 1;
        });
      } }, h(doc2, "option", "", { value: "" }, "Add a ship"), ...left.map((x) => h(doc2, "option", "", { value: x.key }, x.name)));
      return h(
        doc2,
        "div",
        "ed",
        {},
        h(
          doc2,
          "div",
          "",
          {},
          h(doc2, "label", "", {}, "Name", name),
          h(doc2, "label", "", {}, "Used for", to),
          t.to === MINE && h(doc2, "div", "t-seg kind", { role: "group", "aria-label": "Kind" }, kind("Whole fleet", false), kind("Escort", true)),
          weight
        ),
        h(doc2, "div", "", {}, ...Object.keys(t.ships).map((k2) => this.shipRow(t, k2, s, set, live)), left.length > 0 && h(doc2, "div", "sh", {}, add2), this.carriers(t, s)),
        h(
          doc2,
          "footer",
          "",
          {},
          save,
          ...t.id ? [copy, this.button("bad", "e:del", "Delete", () => act.remove())] : [this.button("bad", "e:cancel", "Cancel", () => act.cancel())]
        )
      );
    }
    shipRow(t, k2, s, set, live) {
      const { doc: doc2 } = this;
      const per = !!t.per?.includes(k2);
      const name = s.name(k2);
      const how = h(doc2, "select", "f", { "data-k": `e:per:${k2}`, "aria-label": `How ${name} is counted`, change: () => set(() => setPer(t, k2, how.value === "1")) }, h(doc2, "option", "", { value: "1", selected: per }, "per mining ship"), h(doc2, "option", "", { value: "", selected: !per }, "in total"));
      return h(
        doc2,
        "div",
        `sh${t.escort ? " per" : ""}`,
        {},
        h(doc2, "span", "", {}, name),
        this.stepper(`e:n:${k2}`, name, per ? 0.05 : 1, () => t.ships[k2] ?? 0, (v) => {
          t.ships[k2] = Math.max(per ? 0.01 : 1, amount2(v, per));
          tidy(t, s.level);
          live();
        }),
        t.escort && how,
        h(doc2, "button", "x", { "data-k": `e:rm:${k2}`, "aria-label": `Remove ${name}`, click: () => set(() => {
          delete t.ships[k2];
          if (t.per) t.per = t.per.filter((x) => x !== k2);
          tidy(t, s.level);
        }) }, "×")
      );
    }
    /** The game's own part for carriers, for a saved fleet. */
    carriers(t, s) {
      const { doc: doc2 } = this;
      const have2 = t.ships.carrier ?? 0;
      const roles = rolesFor(modeOf2(t.to)).filter((r) => (t.ships[CRAFT[r]] ?? 0) > 0);
      if (t.escort || !have2 || !roles.length) return null;
      const each = slots(s.level);
      const given = roles.reduce((a, r) => a + (t.hangar[r] ?? 0), 0);
      return h(
        doc2,
        "div",
        "car",
        {},
        h(doc2, "p", "", {}, h(doc2, "b", "", {}, "Carrier Hangar Assignment"), h(doc2, "span", "", {}, `${given} / ${have2} carriers`)),
        ...roles.map((r) => {
          const craft = t.ships[CRAFT[r]];
          const n = t.hangar[r] ?? 0;
          return h(
            doc2,
            "div",
            "line",
            {},
            h(doc2, "span", "", {}, `${ROLE_NAMES[r]} carriers`, h(doc2, "small", "", {}, `covers ${full(Math.min(craft, n * each[r]))} of ${full(craft)}`)),
            this.stepper(`e:h:${r}`, `Carriers for ${ROLE_NAMES[r]}`, 1, () => t.hangar[r] ?? 0, (v) => {
              t.hangar[r] = Math.min(amount2(v, false), have2 - (given - n), Math.ceil(craft / each[r]));
              tidy(t, s.level);
            })
          );
        })
      );
    }
    /** `to` puts a new number in the draft. While it is typed only the number changes; the editor is drawn again after. */
    stepper(k2, label2, by, now, to) {
      const { doc: doc2, act } = this;
      const step = (d) => {
        to(Math.max(0, Math.round((now() + d) * 100) / 100));
        act.redraw();
      };
      const input = h(doc2, "input", "", {
        type: "text",
        inputmode: by < 1 ? "decimal" : "numeric",
        autocomplete: "off",
        maxlength: 9,
        "data-k": k2,
        "aria-label": label2,
        focus: () => input.select(),
        input: () => to(input.value),
        // Leaving the box is often the first half of a click on Save. Drawing again at once would take that button away.
        change: () => {
          input.value = String(now());
          this.after();
        },
        keydown: (e) => {
          if (e.key === "Enter") input.blur();
        }
      });
      input.value = String(now());
      return h(doc2, "span", "st", {}, h(doc2, "button", "", { "data-k": `${k2}:-`, "aria-label": `Fewer ${label2}`, click: () => step(-by) }, "-"), input, h(doc2, "button", "", { "data-k": `${k2}:+`, "aria-label": `More ${label2}`, click: () => step(by) }, "+"));
    }
    later = null;
    after() {
      const win2 = this.doc.defaultView;
      if (this.later !== null) win2.clearTimeout(this.later);
      this.later = win2.setTimeout(() => {
        this.later = null;
        if (this.root.isConnected) this.act.redraw();
      }, 250);
    }
  };
  var modeOf2 = (to) => to === "go:raid" ? "raid" : to === "go:garrison" ? "defense" : "orbital";
  function tidy(t, level) {
    t.hangar = trim(t.hangar, t.ships, level, modeOf2(t.to));
  }
  function setKind(t, escort) {
    if (!!t.escort === escort) return;
    if (escort) {
      t.escort = true;
      t.hangar = {};
      for (const k2 of MINERS) delete t.ships[k2];
      return;
    }
    for (const k2 of t.per ?? []) if (t.ships[k2]) t.ships[k2] = Math.max(1, Math.round(t.ships[k2]));
    delete t.escort;
    delete t.per;
  }
  function setPer(t, k2, per) {
    if (per) {
      t.per = [...t.per ?? [], k2];
      return;
    }
    t.per = (t.per ?? []).filter((x) => x !== k2);
    t.ships[k2] = Math.max(1, Math.round(t.ships[k2]));
  }
  function retarget(t, to) {
    t.to = to;
    if (to !== MINE) setKind(t, false);
    t.hangar = trim(t.hangar, t.ships, 99, modeOf2(to));
  }

  // src/templates/templates.ts
  var STYLE6 = "nlc-templates-style";
  var SEND = `${TOOLS},${MINING2},${GENESIS}`;
  var ROW = "data-nlc-tpl-row";
  var UNDER = "data-nlc-tpl-tabs";
  var LOOK_MS2 = 1e3;
  var BUSY_MS = 120;
  var EVENTS = ["input", "change", "click", "keyup"];
  var REFUSED = { full: "Not saved: your browser’s storage for this site is full.", "too-big": "Not saved: there is no room for more templates. Delete some first." };
  var Templates = class {
    d;
    doc;
    store;
    on = false;
    who = null;
    windows = /* @__PURE__ */ new Map();
    /** Windows something went wrong in. The game's own row stays there. */
    failed = /* @__PURE__ */ new WeakSet();
    timer = null;
    ui = newTabUi();
    tab = null;
    button = null;
    constructor(d) {
      this.d = d;
      this.doc = d.win.document;
      this.store = new TemplateStore(d.saved);
    }
    /** Another player signed in. */
    load(who) {
      this.who = who;
      this.asking?.close();
      this.store.load(who);
      this.ui = newTabUi(this.d.settings.left("templates"));
      for (const el2 of [...this.windows.keys()]) this.drop(el2);
      this.check();
    }
    /** Another browser tab saved something. */
    otherTab(name) {
      const { draft } = this.ui;
      const clean2 = draft && !this.dirty;
      if (!this.store.reloadIf(name)) return;
      if (clean2 && draft.id) this.ui.draft = copyOf(this.store.get(draft.id));
      this.check();
    }
    start() {
      if (this.on) return;
      this.on = true;
      addStyle(this.doc, STYLE6, TEMPLATES_CSS);
      for (const e of EVENTS) this.doc.addEventListener(e, this.onAct, true);
    }
    /** Finds the game's own data. Only once there is something to use it for. */
    link() {
      if (this.linked) return;
      this.linked = true;
      void this.d.game.ready().then(() => this.check());
    }
    linked = false;
    /** The question that is open. It goes with the module and with the player. */
    asking = null;
    stop() {
      if (!this.on) return;
      this.on = false;
      for (const e of EVENTS) this.doc.removeEventListener(e, this.onAct, true);
      if (this.timer !== null) this.d.win.clearTimeout(this.timer);
      this.timer = null;
      this.asking?.close();
      for (const el2 of [...this.windows.keys()]) this.drop(el2);
      this.close();
      this.mark();
      this.button?.remove();
      this.button = null;
      this.doc.getElementById(STYLE6)?.remove();
    }
    apply(on) {
      if (on) {
        this.start();
        this.check();
      } else this.stop();
    }
    /** New data: the game may have its list of ships now, or nobody is signed in any more. */
    changed() {
      this.check();
    }
    /** The page changed. */
    check() {
      if (!this.on || this.d.blocked()) return;
      const here = this.who !== null && this.d.hub.player !== null;
      this.placeTab(here);
      this.d.before?.();
      if (!this.on || this.d.blocked()) return;
      this.look(here);
      this.d.after?.();
    }
    onAct = (e) => {
      const t = e.target?.closest?.(".fleet-tab[data-fleet-tab]");
      if (e.type === "click" && t) this.close();
      for (const w of this.windows.values()) if (w.filler.form.hands.contains(e.target) && !w.box.root.contains(e.target)) w.hand = Date.now();
      if (this.windows.size || t) this.soon(30);
    };
    soon(ms) {
      if (this.timer !== null) this.d.win.clearTimeout(this.timer);
      this.timer = this.d.win.setTimeout(() => {
        this.timer = null;
        this.check();
      }, ms);
    }
    name = (key2) => this.d.game.text(`entities:ships.${key2}`, this.book().get(key2)?.name ?? words(key2));
    known = { from: null, book: /* @__PURE__ */ new Map() };
    /** The game's ships by key. Made again only when the game has another list. */
    book() {
      const from = this.d.game.shipDefs();
      if (from && from !== this.known.from) this.known = { from, book: new Map(from.filter((s) => s?.id && s.key).map((s) => [s.key, { id: s.id, key: s.key, name: String(s.name ?? s.key), hp: Number(s.hp) || 0 }])) };
      return this.known.book;
    }
    /* For the launch bar. */
    get isOn() {
      return this.on;
    }
    list(to) {
      return this.store.for(to);
    }
    /** The one that goes in for this target. */
    best(to) {
      return this.store.best(to) ?? null;
    }
    /** The player chose one for a target. null: none. */
    choose(to, id2) {
      const t = id2 === null ? null : this.store.get(id2);
      if (t) this.store.used(t);
      else this.store.none(to);
      for (const { filler } of this.windows.values()) if (filler.form.target === to && filler.form.el.isConnected) {
        if (t) filler.pick(t);
        else filler.none();
      }
      this.check();
    }
    /** The form on the page, and the template in it. */
    form(el2) {
      const w = this.windows.get(el2);
      return w ? { form: w.filler.form, template: w.filler.template, busy: w.filler.busy, arriving: w.filler.arriving } : null;
    }
    tip(t) {
      return lines(t, this.name).join("\n");
    }
    /* The box in the send windows. */
    look(here) {
      if (here && this.doc.querySelector(SEND)) this.link();
      const forms = here ? findForms(this.doc, { camp: (id2) => this.d.game.campTier(id2), planet: () => this.d.game.planet() }).filter((f) => !this.failed.has(f.el)) : [];
      const seen = /* @__PURE__ */ new Set();
      for (const f of forms) {
        seen.add(f.el);
        if (!this.windows.has(f.el) && this.d.hold?.(f)) {
          this.soon(BUSY_MS);
          continue;
        }
        try {
          this.fillIn(f);
        } catch (e) {
          console.warn("[Nexus Legacy Companion] Templates don’t work in this window, so the game’s own are shown.", e);
          this.failed.add(f.el);
          this.drop(f.el);
        }
      }
      for (const [el2, w] of [...this.windows]) {
        if (!el2.isConnected || !here) this.drop(el2);
        else if (!seen.has(el2)) {
          if (!this.failed.has(el2)) w.filler.leave();
          w.box.root.remove();
          this.giveBack(w);
        }
      }
      if (this.timer === null && this.windows.size) this.soon([...this.windows.values()].some((w) => w.filler.busy) ? BUSY_MS : LOOK_MS2);
    }
    fillIn(form) {
      let w = this.windows.get(form.el);
      if (!w) {
        let now = null;
        const at3 = () => now?.form ?? form;
        const led = this.d.leads?.(form) ? form.target : null;
        const filler2 = new Filler(form, { now: () => Date.now(), best: (to2) => this.d.settings.data.templates.fill || to2 === led || this.d.leads?.(at3()) ? this.store.best(to2) ?? null : null, get: (id2) => this.store.get(id2), again: () => !!this.d.host?.(at3()), loading: (f) => !!this.d.game.fleetAt(Number(f.source) || 0)?.loading }, this.d.left?.(form) ?? null);
        now = filler2;
        const made2 = { hand: 0, filler: filler2, row: null, box: new TemplatesBox(this.doc, {
          pick: (id2) => {
            const t2 = this.store.get(id2);
            if (t2) {
              filler2.pick(t2);
              this.store.used(t2);
            }
            this.check();
          },
          saveTo: () => {
            const t2 = filler2.changedTemplate();
            if (t2) this.keep(made2, t2);
          },
          saveNew: (name) => this.keep(made2, { id: 0, name, to: filler2.form.target, ships: filler2.form.picked, hangar: filler2.form.hangar })
        }) };
        this.windows.set(form.el, w = made2);
      } else w.filler.look(form, w.hand);
      if (w.row !== form.row) this.giveBack(w);
      w.row = form.row;
      const hide = form.whole ? "all" : "rest";
      if (form.row && form.row.getAttribute(ROW) !== hide) form.row.setAttribute(ROW, hide);
      const { filler, box } = w;
      const t = filler.template;
      const to = filler.changedTemplate();
      const list5 = (all) => all.map(([k2, n]) => `${n.toLocaleString("en-US")} ${this.name(k2)}`).join(", ");
      const short5 = filler.short();
      const cannot = filler.cannot();
      const host = this.d.host?.(form) ?? null;
      box.draw({
        bare: !!host,
        target: targetOf(form.target).name,
        saveTo: to && t.name,
        canSaveNew: filler.canSaveNew,
        chips: this.store.for(form.target).map((x) => ({ id: x.id, name: x.name, tip: lines(x, this.name).join("\n"), on: x.id === t?.id })),
        notes: [
          ...filler.needsMiners ? [{ text: "Choose your mining ships. The escort follows.", warn: false }] : [],
          ...short5.length ? [{ text: `${this.place(form)} is short ${list5(short5)}`, warn: true }] : [],
          ...cannot.length ? [{ text: `Can’t go here: ${cannot.map(this.name).join(", ")}`, warn: true }] : []
        ]
      });
      if (host) {
        if (box.root.parentElement !== host) host.append(box.root);
      } else if (box.root.nextElementSibling !== form.before) form.before.before(box.root);
    }
    place(f) {
      const planet = f.source === "" ? this.d.game.planet() : /^\d+$/.test(f.source) ? Number(f.source) : null;
      return planet !== null && this.d.game.planetName(planet) || f.sourceName || "This planet";
    }
    keep(w, t) {
      const r = this.store.put(t);
      if ("problem" in r) {
        w.box.tell(REFUSED[r.problem], true);
        return false;
      }
      const saved2 = this.store.get(r.id);
      w.filler.saved(saved2);
      this.store.used(saved2);
      w.box.tell(`Saved ${saved2.name}`);
      this.check();
      return true;
    }
    giveBack(w) {
      w.row?.removeAttribute(ROW);
      w.row = null;
    }
    drop(el2) {
      const w = this.windows.get(el2);
      if (!w) return;
      this.giveBack(w);
      w.box.remove();
      this.windows.delete(el2);
    }
    /* The tab. */
    placeTab(here) {
      const found = here ? findRelied(this.doc, FLEET_PLACES.after) : null;
      const beside = found && "ok" in found ? found.ok : null;
      if (!beside) {
        this.close();
        this.button?.remove();
        return;
      }
      this.link();
      if (!this.button) {
        this.button = this.doc.createElement("button");
        this.button.type = "button";
        this.button.className = "fleet-tab nlc-tab";
        const icon = this.doc.createElement("span");
        icon.className = "nlc-tab-icon";
        icon.setAttribute("aria-hidden", "true");
        this.button.append(icon, "Templates");
        this.button.setAttribute("aria-pressed", "false");
        this.button.addEventListener("click", () => this.open());
      }
      if (beside.nextElementSibling !== this.button) beside.after(this.button);
      this.mark();
      const { tab: tab2 } = this;
      if (!tab2) {
        if (this.kept) this.open();
        return;
      }
      if (!tab2.page.isConnected || !tab2.tabs.contains(this.button) || tab2.page.dataset.fleetSection !== tab2.section) return this.close();
      if (tab2.view.root.previousElementSibling !== tab2.tabs) tab2.tabs.after(tab2.view.root);
      this.draw();
    }
    open() {
      const page = this.button?.closest(FLEET_PLACES.page.selector);
      if (this.tab || !page) return;
      let tabs = this.button;
      while (tabs.parentElement !== page) tabs = tabs.parentElement;
      const was = tabs.querySelector(".fleet-tab.active:not(.nlc-tab)");
      was?.classList.remove("active");
      was?.setAttribute("aria-pressed", "false");
      this.button.classList.add("active");
      this.button.setAttribute("aria-pressed", "true");
      this.remember(true);
      this.tab = { view: new TemplatesView(this.doc, this.acts), page, tabs, section: page.dataset.fleetSection, was };
      try {
        this.draw();
        tabs.setAttribute(UNDER, "");
        tabs.after(this.tab.view.root);
      } catch (e) {
        console.warn("[Nexus Legacy Companion] The Templates tab could not be drawn.", e);
        this.close();
      }
    }
    /** On the game's own entry in the browser's history that our tab is open. It is there again after a reload, and the game's next step writes one without it. */
    get kept() {
      return !!this.d.win.history.state?.nlcTemplates;
    }
    remember(on) {
      if (this.kept === on) return;
      const { nlcTemplates: _, ...rest } = this.d.win.history.state ?? {};
      this.d.win.history.replaceState(on ? { ...rest, nlcTemplates: true } : rest, "");
    }
    /** What was being edited is kept, and is there again when the tab opens. */
    close() {
      const { tab: tab2 } = this;
      if (!tab2) return;
      this.tab = null;
      if (tab2.page.isConnected) this.remember(false);
      tab2.view.remove();
      tab2.tabs.removeAttribute(UNDER);
      tab2.was?.classList.add("active");
      tab2.was?.setAttribute("aria-pressed", "true");
      this.button?.classList.remove("active");
      this.button?.setAttribute("aria-pressed", "false");
    }
    /**
     * An update reloads the page unless something is open or unsaved. It looks for windows by their class, and the installed copy that does
     * may be an old one, so while a template has unsaved changes there is a window nobody sees.
     */
    mark() {
      const id2 = "nlc-tpl-unsaved";
      const at3 = this.doc.getElementById(id2);
      if (!this.on || !this.dirty) return void at3?.remove();
      if (at3) return;
      const m = this.doc.createElement("div");
      m.id = id2;
      m.className = "nlc-unsaved-modal";
      m.setAttribute("aria-hidden", "true");
      this.doc.body.append(m);
    }
    draw() {
      this.mark();
      if (!this.tab || this.d.blocked()) return;
      this.ui.shut = new Set(this.d.settings.left("templates").shut ?? []);
      this.tab.view.draw({ ui: this.ui, list: this.store.kept.list, book: this.book(), name: this.name, level: this.d.game.researchLevel("carrier_operations") });
    }
    get dirty() {
      const { draft } = this.ui;
      if (!draft) return false;
      return draft.id ? JSON.stringify(draft) !== JSON.stringify(copyOf(this.store.get(draft.id))) : !!draft.name.trim() || total2(draft.ships) > 0;
    }
    /** Goes on to something that closes the editor. Asks first when that would lose changes. */
    leave(then) {
      if (!this.dirty) return then();
      this.asking = ask(this.doc, "Discard your changes?", "", "Keep editing", "Discard", then);
    }
    edit(t) {
      this.ui.draft = copyOf(t);
      this.draw();
    }
    acts = {
      redraw: () => this.draw(),
      sort: () => {
        const { sort } = this.ui;
        this.d.settings.leave("templates", { sort: sort ? sortText(sort) : void 0 });
        this.draw();
      },
      section: (g) => {
        this.d.settings.leave("templates", { shut: flipSection(this.d.settings.left("templates").shut, [], g) });
        this.draw();
      },
      open: (id2) => {
        const same2 = this.ui.draft?.id === id2;
        this.leave(() => this.edit(same2 ? null : this.store.get(id2)));
      },
      create: () => this.leave(() => {
        this.edit({ id: 0, name: "", to: "gen:outpost:0", ships: {}, hangar: {} });
        this.tab?.view.root.querySelector('[data-k="e:name"]')?.focus();
      }),
      cancel: () => this.leave(() => this.edit(null)),
      save: () => {
        const t = this.ui.draft;
        if (t) this.write({ ...t, name: t.name.trim() }, false);
      },
      copy: () => {
        const t = this.ui.draft;
        if (t) this.write({ ...t, id: 0, name: `${t.name.trim().slice(0, NAME_MAX - 5)} copy` }, true);
      },
      remove: () => {
        const t = this.ui.draft && this.store.get(this.ui.draft.id);
        if (!t) return this.edit(null);
        this.asking = ask(this.doc, `Delete ${t.name}?`, "It can’t be brought back.", "Keep", "Delete", () => {
          const r = this.store.remove(t.id);
          if (r !== "saved") this.tab?.view.tell(REFUSED[r], true);
          else this.edit(null);
        });
      },
      bring: () => {
        this.asking = askBring(this.doc, this.offers(), (chosen3) => {
          const r = this.store.add(chosen3.map((o) => ({ ...o.t, id: 0 })));
          if ("problem" in r) return REFUSED[r.problem];
          this.tab?.view.tell(chosen3.length === 1 ? `Brought in ${chosen3[0].t.name}` : `Brought in ${chosen3.length} templates`);
          this.draw();
          return "";
        });
      }
    };
    write(t, open2) {
      const r = this.store.put(t);
      if ("problem" in r) return this.tab?.view.tell(REFUSED[r.problem], true);
      this.edit(open2 ? this.store.get(r.id) : null);
      this.tab?.view.tell(`Saved ${t.name}`);
    }
    /** The game's own templates, and those 0.5 left in this browser. Read only when the player asks for them. */
    async offers() {
      await this.d.game.ready();
      const game = await this.d.game.fleetTemplates();
      const book = new Map([...this.book().values()].map((s) => [s.id, s]));
      const { list: list5 } = this.store.kept;
      const all = [...game && book.size ? fromGame(game, book) : [], ...fromOld(this.d.saved.readOldTemplates())];
      return { list: all.filter((o) => !have(o, list5)), missing: !game || !book.size };
    }
  };
  var copyOf = (t) => t ? structuredClone(t) : null;

  // src/pve/model.ts
  var TABS2 = ["genesis", "xeno", "expeditions", "patrol", "wormholes", "pirates"];
  var isInline = (t) => t === "expeditions" || t === "patrol";
  var CHOICES = {
    expeditions: [{ key: "zone", options: ["dead", "rift"] }, { key: "depth", options: ["1", "2", "3", "4"] }],
    patrol: [{ key: "mode", options: ["watch", "sweep", "hunt", "salvage"] }, { key: "coverage", options: ["orbital", "system", "route"] }, { key: "hours", options: ["2", "4", "8", "12"] }]
  };
  var DIG = { key: "dig", options: ["careful", "fast"] };
  var RETREAT = { key: "retreat", options: ["null", "0.3", "0.5"] };
  var ALL2 = [...CHOICES.expeditions, ...CHOICES.patrol, DIG, RETREAT];
  var NEAR = "near";
  var id = (v) => Number.isInteger(v) && v > 0 ? v : null;
  function readKept3(raw2) {
    const out2 = { from: {}, set: {}, route: id(raw2?.route) };
    for (const t of TABS2) {
      const v = raw2?.from?.[t];
      if (id(v)) out2.from[t] = v;
      else if (v === NEAR && !isInline(t) && t !== "xeno") out2.from[t] = NEAR;
    }
    for (const c of ALL2) if (c.options.includes(raw2?.set?.[c.key])) out2.set[c.key] = raw2.set[c.key];
    return out2;
  }
  function distance(p, to) {
    return !to || p.x === null || p.y === null || to.x === null || to.y === null ? null : Math.hypot(to.x - p.x, to.y - p.y);
  }
  var ly = (d) => `${(d >= 10 ? Math.round(d) : Math.round(d * 10) / 10).toLocaleString("en-US")} ly`;
  function label(p, to) {
    const d = distance(p, to);
    return d === null ? p.name : `${p.name}, ${ly(d)}`;
  }
  function covers(home, want) {
    const all = Object.entries(want);
    if (!home || !all.length) return 2;
    return all.every(([k2, n]) => (home[k2] ?? 0) >= n) ? 2 : all.some(([k2]) => (home[k2] ?? 0) > 0) ? 1 : 0;
  }
  var allowed = (planets, dead) => dead ? planets.filter((p) => p.dead) : planets;
  function nearest(planets, to, now, fit) {
    const far = (p) => distance(p, to) ?? (p.id === now ? 0 : Number.MAX_VALUE);
    return [...planets].sort((a, b) => fit(b) - fit(a) || far(a) - far(b))[0] ?? null;
  }
  function kinds(names) {
    const n = /* @__PURE__ */ new Map();
    for (const x of names) n.set(x, (n.get(x) ?? 0) + 1);
    return [...n].map(([k2, c]) => c > 1 ? `${c} ${k2}` : k2).join(", ");
  }
  function away(a, now, span2) {
    const left = a.until !== null && a.until > now ? span2(Math.round((a.until - now) / 1e3)) : "";
    if (a.mission) return left ? `Back in ${left}` : "On a mission";
    if (a.status === "ready") return a.place ? `At ${a.place}` : "On another planet";
    if (a.status === "travelling") return left ? `Arrives in ${left}` : "On the way";
    return left ? `Ready in ${left}` : "Not ready";
  }
  var NEEDS = { dead: [["stealth_ship", 2], ["hacker_ship", 1]], rift: [["scout", 1]] };
  function why(s, name) {
    const free2 = Math.max(0, s.total - s.used);
    if (s.tab === "expeditions" && s.total > 0 && !free2) return `${s.total === 2 ? "Both" : `All ${s.total}`} expeditions are out.${s.back && ` ${s.back}`}`;
    if (s.tab === "patrol" && s.cost > free2) return `This patrol uses ${s.cost}, and ${free2} of ${s.total} ${free2 === 1 ? "is" : "are"} free.`;
    if (s.route) return s.route === "planet" ? "Choose the second planet below." : "Choose the system to patrol below.";
    if (!Object.values(s.picked).some((n) => n > 0)) return "No ships are picked.";
    const short5 = s.tab === "expeditions" ? (NEEDS[s.set.zone ?? ""] ?? []).filter(([k2, n]) => (s.picked[k2] ?? 0) < n) : [];
    if (short5.length) return `This zone needs at least ${short5.map(([k2, n]) => `${n} ${name(k2)}`).join(" and ")}.`;
    if (s.says) return s.says;
    return s.set.mode === "hunt" ? "A Hunt needs recon ships, such as Scouts." : "The game can’t send this fleet. Look at its send button below.";
  }

  // src/pve/belts.ts
  var KINDS4 = [["dark", "Dark Matter Rift"], ["quantum", "Quantum Cluster"], ["plasma", "Plasma Nebula"], ["gas", "Gas Cloud"], ["ice", "Ice Field"], ["ore", "Ore Belt"]];
  var isKind = (k2) => KINDS4.some(([x]) => x === k2);
  var MINED = [["darkMatter", "dark"], ["quantumDust", "quantum"], ["plasmaCore", "plasma"], ["cryoIce", "ice"]];
  var MOST_BELTS = 10;
  var USED_MS = 6 * 36e5;
  function readBelts(systems) {
    const out2 = [];
    for (const s of systems) {
      if (s?.securityZone !== "dead" || s.questKey || !isKind(s.fieldType)) continue;
      const spot2 = { x: at(s.systemX), y: at(s.systemY) };
      for (const f of Array.isArray(s.fields) ? s.fields : []) {
        const id2 = Number(f?.id);
        const left = Number(f?.remaining);
        const name = String(f?.name ?? "");
        if (id2 > 0 && left > 0 && left >= Number(f.capacity) && !/eruption/i.test(name)) out2.push({ id: id2, name: named3(name, String(s.systemName ?? "")) || String(id2), kind: s.fieldType, spot: spot2, richness: Number(f.richness) || 0, left });
      }
    }
    return out2;
  }
  var named3 = (belt, system) => system && !belt.includes(system) ? [belt, system].filter(Boolean).join(", ") : belt;
  var at = (v) => v !== null && v !== void 0 && v !== "" && Number.isFinite(Number(v)) ? Number(v) : null;
  var spotOf = (x, y) => at(x) === null || at(y) === null ? null : { x: at(x), y: at(y) };
  var RICH = [1.2, 3];
  var green = (richness) => Math.round(Math.min(1, Math.max(0, (richness - RICH[0]) / (RICH[1] - RICH[0]))) * 100);
  function listBelts(all, kind, from, taken) {
    return all.filter((b) => b.kind === kind && !taken.has(b.id)).map((b) => ({ ...b, far: from && from.x !== null && from.y !== null ? distance({ x: from.x, y: from.y }, b.spot) : null })).sort((a, b) => (a.far ?? Infinity) - (b.far ?? Infinity) || b.richness - a.richness || a.id - b.id).slice(0, MOST_BELTS);
  }
  function takenBelts(outposts, missions2, used, now) {
    const out2 = new Set(used.filter(([, t]) => now - t < USED_MS).map(([id2]) => id2));
    for (const o of outposts) {
      const id2 = Number(o?.asteroidField?.id ?? o?.asteroidFieldId);
      if (id2 > 0) out2.add(id2);
    }
    for (const m of missions2) {
      const over = ["returning", "completed", "cancelled"].includes(m?.status);
      if (!over && (m?.missionType === "mine" || m?.missionType === "relocate_outpost") && Number(m.targetFieldId) > 0) out2.add(Number(m.targetFieldId));
    }
    return out2;
  }
  function startKind(outpost3, last) {
    const now = outpost3?.asteroidField?.fieldType;
    if (isKind(now)) return now;
    if (isKind(last)) return last;
    let best2 = "ore";
    let most = 0;
    for (const [r, kind] of MINED) {
      const n = Number(outpost3?.[r]) || 0;
      if (n > most) {
        most = n;
        best2 = kind;
      }
    }
    return best2;
  }
  function readCost(e) {
    const hydrogen = at(e?.fuelCost);
    const seconds = at(e?.travelTime);
    const have2 = at(e?.availableHydrogen);
    const enough = typeof e?.hasEnoughHydrogen === "boolean" ? e.hasEnoughHydrogen : have2 === null || hydrogen === null ? null : have2 >= hydrogen;
    if (hydrogen === null || seconds === null || enough === null) return null;
    return { name: named3(String(e.targetFieldName ?? ""), String(e.targetSystemName ?? "")), far: at(e.distance), hydrogen, seconds, enough, have: have2 };
  }
  var MOST_KNOWN = 60;
  function readMemory(v) {
    const last = {};
    for (const [id2, k2] of Object.entries(v?.last && typeof v.last === "object" ? v.last : {}).slice(-MOST_KNOWN)) {
      const spot2 = spotOf(k2?.x, k2?.y);
      if (Number(id2) > 0) last[id2] = { ...isKind(k2?.kind) ? { kind: k2.kind } : {}, ...spot2 ? { x: spot2.x, y: spot2.y } : {} };
    }
    return { last, used: (Array.isArray(v?.used) ? v.used : []).filter((u) => Array.isArray(u) && Number(u[0]) > 0 && typeof u[1] === "number").map((u) => [Number(u[0]), u[1]]).slice(-MOST_KNOWN) };
  }
  function learn(m, outposts) {
    if (!outposts.length) return;
    const old = m.last;
    m.last = {};
    for (const o of outposts) {
      const spot2 = spotOf(o.x, o.y);
      const k2 = { ...old[o.id], ...isKind(o.belt) ? { kind: o.belt } : {}, ...spot2 ? { x: spot2.x, y: spot2.y } : {} };
      if (Object.keys(k2).length) m.last[o.id] = k2;
    }
  }

  // src/pve/fields.ts
  var MINED2 = [
    { kind: "ore", name: "Ore", image: "ore", ships: ["miner", "excavator"] },
    { kind: "gas", name: "Hydrogen", image: "hydrogen", ships: ["gas_collector", "excavator"] },
    { kind: "ice", name: "Cryo-Ice", image: "cryo_ice", ships: ["ice_drill", "excavator"] },
    { kind: "plasma", name: "Plasma Core", image: "plasma_core", ships: ["miner", "excavator"] },
    // The game gives the Excavator no rate for these two.
    { kind: "quantum", name: "Quantum Dust", image: "quantum_dust", ships: ["gas_collector"] },
    { kind: "dark", name: "Dark Matter", image: "dark_matter", ships: ["ice_drill"] }
  ];
  var minedOf = (kind) => MINED2.find((m) => m.kind === kind) ?? MINED2[0];
  var EXCAVATOR = "excavator";
  var MINING_SHIPS2 = [...MINERS, EXCAVATOR];
  var SHIP_NAMES = { miner: "Mining Vessel", gas_collector: "Gas Collector", ice_drill: "Ice Drill", excavator: "Excavator" };
  var HAULERS = ["freighter", "salvaged_freighter"];
  var mines2 = (kind, ship2) => ship2 === EXCAVATOR || minedOf(kind).ships.includes(ship2) || kind === "ore" && HAULERS.includes(ship2);
  var isGuard = (ship2) => !MINING_SHIPS2.includes(ship2) && !HAULERS.includes(ship2);
  var ZONES = [["dead", "Dead Space"], ["open", "Open Space"], ["sentinel", "Sentinel Space"], ["rift", "Rift"]];
  var zoneName = (zone) => ZONES.find(([z]) => z === zone)?.[1] ?? zone;
  var num6 = (v) => v !== null && v !== void 0 && v !== "" && Number.isFinite(Number(v)) ? Number(v) : null;
  function readFields(systems) {
    const out2 = [];
    for (const s of systems) {
      if (s?.questKey || s?.allianceLocked || !isKind(s?.fieldType)) continue;
      const spot2 = { x: num6(s.systemX), y: num6(s.systemY) };
      const at3 = String(s.systemName ?? "");
      for (const f of Array.isArray(s.fields) ? s.fields : []) {
        const id2 = Number(f?.id);
        const left = Number(f?.remaining);
        if (!(id2 > 0) || !(left > 0)) continue;
        const name = String(f.name ?? "");
        out2.push({ id: id2, name: (at3 && !name.includes(at3) ? [name, at3].filter(Boolean).join(", ") : name) || `Belt ${id2}`, system: Number(s.systemId) || 0, zone: String(s.securityZone ?? ""), kind: s.fieldType, spot: spot2, richness: Number(f.richness) || 0, left, percent: Math.min(100, left / (Number(f.capacity) || left) * 100), dead: s.requiresDeadPlanetOrigin === true });
      }
    }
    return out2;
  }
  var MOST_FIELDS = 10;
  function listFields(all, f, from, out2, n = MOST_FIELDS) {
    const l = [];
    for (const b of all) {
      if (b.kind !== f.kind || f.zone && b.zone !== f.zone || b.richness < f.rich || b.percent < f.left || b.dead && !from.dead || out2(b.id)) continue;
      const far = distance(from, b.spot);
      if (far !== null) l.push({ ...b, far });
    }
    return l.sort((a, b) => a.far - b.far || b.left - a.left || a.id - b.id).slice(0, n);
  }
  var efficiency = (ships) => 1 / (1 + 325e-5 * Math.max(0, ships - 20));
  var loss = (ships) => {
    const n = 100 - Math.round(efficiency(ships) * 100);
    return n ? `−${n}%` : "0%";
  };
  var LEAST = 20;
  var comes = (kind, k2, home) => mines2(kind, k2) || isGuard(k2) && (!home[k2]?.civil || k2 === "tanker");
  var has3 = (home, k2) => home[k2]?.n ?? 0;
  var sum = (ships, of2) => Object.entries(ships).reduce((a, [k2, n]) => a + n * of2(k2), 0);
  var holdOf = (ships, home, kind) => sum(ships, (k2) => mines2(kind, k2) ? home[k2]?.hold ?? 0 : 0);
  var miningOf = (ships, kind) => sum(ships, (k2) => mines2(kind, k2) ? 1 : 0);
  var escortOf = (ships, kind) => sum(ships, (k2) => mines2(kind, k2) ? 0 : 1);
  function others(o, n) {
    const all = o.template ? wanted3(o.template, n) : n > 0 ? { [EXCAVATOR]: 1 } : {};
    const { [o.main]: _, ...rest } = all;
    return Object.fromEntries(Object.entries(rest).filter(([k2]) => comes(o.kind, k2, o.home) && (k2 !== EXCAVATOR || o.main !== EXCAVATOR)));
  }
  function follow(o, n) {
    return Object.fromEntries(Object.entries(others(o, n)).map(([k2, q]) => [k2, Math.min(q, has3(o.home, k2))]).filter(([, q]) => q > 0));
  }
  function plan(o, left, want) {
    const { home, main, template: t, kind, planet, name } = o;
    const why2 = Object.keys(t?.ships ?? {}).filter((k2) => !comes(kind, k2, home)).map((k2) => `${name(k2, 2)} can’t go to ${minedOf(kind).name} belts, so they stay here.`);
    if (t && !t.escort) {
      const ships = {};
      for (const [k2, n2] of Object.entries(t.ships)) {
        if (!comes(kind, k2, home)) continue;
        const m = Math.min(n2, has3(home, k2));
        if (m > 0) ships[k2] = m;
        if (m < n2) why2.push(`${planet} has ${full(has3(home, k2))} of ${full(n2)} ${name(k2, n2)}.`);
      }
      const no2 = !Object.keys(t.ships).some((k2) => mines2(kind, k2)) ? `This template has no ship that mines ${minedOf(kind).name}` : !miningOf(ships, kind) ? `None of this template’s mining ships are on ${planet}` : "";
      return { ships, why: why2, no: no2 };
    }
    if (!has3(home, main)) return { ships: {}, why: why2, no: `No ${name(main, 0)} on ${planet}` };
    const hold = home[main].hold;
    if (!(hold > 0)) return { ships: {}, why: why2, no: `The game doesn’t say how much a ${name(main)} can carry` };
    const per = new Set(t?.per ?? []);
    const once = follow(o, 1);
    const fixed = sum(once, (k2) => !per.has(k2) && mines2(kind, k2) ? home[k2].hold : 0);
    const each = [...per].reduce((a, k2) => a + (k2 !== main && (k2 !== EXCAVATOR || main !== EXCAVATOR) && mines2(kind, k2) && has3(home, k2) ? t.ships[k2] * home[k2].hold : 0), 0);
    const need2 = Math.ceil(Math.max(0, left - fixed) / (hold + each));
    const asked2 = want ?? Math.max(LEAST, need2);
    let n = Math.min(asked2, has3(home, main));
    if (n < need2) why2.push(`This belt needs ${full(need2)} ${name(main, need2)}. ${planet} has ${full(has3(home, main))}.`);
    let short5 = "";
    for (const k2 of Object.keys(others(o, 1))) {
      if (!per.has(k2)) {
        const q = t?.ships[k2] ?? 0;
        if (has3(home, k2) < q) why2.push(`${planet} has ${full(has3(home, k2))} of ${full(q)} ${name(k2, q)}.`);
        continue;
      }
      const most = Math.floor(+(has3(home, k2) / t.ships[k2]).toFixed(4));
      if (most < n) {
        n = most;
        short5 = k2;
      }
    }
    if (short5 && n < need2) why2.push(`The ${name(short5, 2)} on ${planet} are enough for ${full(n)} ${name(main, n)}. This belt needs ${full(need2)}.`);
    if (n < 1) return { ships: {}, why: [], no: has3(home, short5) ? `Too few ${name(short5, 0)} on ${planet} for this template` : `No ${name(short5, 0)} on ${planet}, and this template needs them` };
    return { ships: { [main]: n, ...follow(o, n) }, why: why2, no: "" };
  }
  var inOrder = (ships, main, kind) => Object.keys(ships).sort((a, b) => Number(b === main) - Number(a === main) || Number(mines2(kind, b)) - Number(mines2(kind, a)));
  function readEstimate(e) {
    const hydrogen = num6(e?.fuelCost);
    const seconds = num6(e?.travelTime);
    if (hydrogen === null || seconds === null) return null;
    const have2 = num6(e.hydrogenAvailable);
    return { hydrogen, have: have2, seconds, hold: num6(e.miningCargoCapacity), enough: typeof e.sufficient === "boolean" ? e.sufficient : have2 === null || have2 >= hydrogen, inRange: e.inRange !== false, highway: !!e.highway };
  }
  var within2 = (v, most) => {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? Math.min(n, most) : 0;
  };
  var MOST_RICH = 99;
  var typed = (text, most) => within2(text.trim().replace(",", ".").replace(/%$/, ""), most);
  function readChosen(v) {
    return {
      from: Number.isInteger(v?.from) && v.from > 0 ? v.from : null,
      kind: isKind(v?.kind) ? v.kind : "ore",
      main: Object.fromEntries(MINED2.flatMap((m) => m.ships.includes(v?.main?.[m.kind]) ? [[m.kind, v.main[m.kind]]] : [])),
      zone: ZONES.some(([z]) => z === v?.zone) ? v.zone : "",
      rich: within2(v?.rich, MOST_RICH),
      left: within2(v?.left, 100)
    };
  }

  // src/pve/miningView.ts
  var shipArt = (key2) => itemArt("shipyard", key2, "");
  var resArt2 = (image) => `/images/resources/${image}.webp`;
  function pill(doc2, richness) {
    const e = h(doc2, "span", "rich", {}, `×${richness.toFixed(2)}`);
    e.style.setProperty("--g", `${green(richness)}%`);
    return e;
  }
  function options(doc2, at3, list5, now) {
    const key2 = JSON.stringify(list5);
    if (key2 !== at3.dataset.was && !(at3.dataset.was && doc2.activeElement === at3)) {
      at3.dataset.was = key2;
      at3.replaceChildren(...list5.map(([v, text]) => h(doc2, "option", "", { value: v }, text)));
    }
    if (at3.value !== now) at3.value = now;
  }
  var MiningTable = class extends Sheet {
    act;
    from;
    template;
    zone;
    constructor(doc2, act, chosen3) {
      super(doc2, () => 0, [["bar", "div", "bar"], ["kinds", "div", "kinds"], ["ships", "div", "ships"], ["table", "div", "t-panel t-scroll"]]);
      this.act = act;
      this.root.classList.add("nlc-mn");
      const select = (k2, change) => {
        const s = h(doc2, "select", "", { "data-k": k2, change: () => change(s.value) });
        return s;
      };
      const box = (k2, value, unit, input) => {
        const i = h(doc2, "input", "", { "data-k": k2, inputmode: "decimal", autocomplete: "off", placeholder: "any", value: value || "", input: () => input(i.value) });
        return h(doc2, "span", "", {}, i, unit);
      };
      this.from = select("from", (v) => act.planet(Number(v)));
      this.template = select("template", (v) => act.template(Number(v) || null));
      this.zone = select("zone", (v) => act.zone(v));
      const label2 = (text, at3) => h(doc2, "label", "", {}, text, at3);
      this.at("bar").append(label2("Launch planet", this.from), label2("Template", this.template), label2("Space", this.zone), label2("Min. richness", box("rich", chosen3.rich, "", act.rich)), label2("Min. left", box("left", chosen3.left, " %", act.left)));
      this.at("kinds").setAttribute("role", "group");
      this.at("kinds").setAttribute("aria-label", "Resource");
      this.root.prepend(h(doc2, "h4", "tab-section-title", {}, "Launch Mining"));
    }
    draw(s) {
      const { doc: doc2 } = this;
      options(doc2, this.from, s.planets, String(s.planet));
      options(doc2, this.template, s.templates, s.template);
      this.template.dataset.tip = s.templateTip;
      options(doc2, this.zone, [["", "All"], ...s.zones], s.chosen.zone);
      this.part("kinds", [s.kinds, s.chosen.kind], () => s.kinds.map((k2) => this.choice(`kind:${k2.kind}`, "kind", k2.kind === s.chosen.kind, k2.off ? "No belts right now" : "", () => this.act.kind(k2.kind), this.img(resArt2(k2.image), ""), k2.name)));
      this.part("ships", [s.mining, s.guards], () => [
        h(doc2, "div", "", {}, h(doc2, "p", "", {}, "Mining ships"), h(doc2, "div", "g", { role: "group", "aria-label": "Mining ships" }, ...s.mining.map((t) => this.tile(t)))),
        s.guards.length > 0 && h(doc2, "div", "", {}, h(doc2, "p", "", {}, "Escort"), h(doc2, "div", "g", {}, ...s.guards.map((t) => this.tile(t))))
      ]);
      this.placed(s.rows.map((r) => r.field.id).join());
      this.part("table", [s.rows, s.resting, s.rows.length ? "" : s.note, s.again, s.head, s.wide], () => {
        const again = s.again && this.button("q2", "again", "Ask again", () => this.act.again());
        const rows2 = s.rows.length ? s.rows.map((r, i) => this.row(r, i, s.resting)) : [h(doc2, "tr", "", {}, h(doc2, "td", "none", { colspan: 9, role: "status" }, s.note, again))];
        const head = (cls, text) => h(doc2, "th", cls, { scope: text ? "col" : void 0 }, text);
        const t = h(doc2, "table", "", {}, h(doc2, "thead", "", {}, h(doc2, "tr", "", {}, head("l belt", "Belt"), head("l zone", "Space"), head("far", "Distance"), head("ri", "Richness"), head("left", "Left"), head("n", s.head), head("eff", "Efficiency"), head("esc", "Escort"), head("do", ""))), h(doc2, "tbody", "", {}, ...rows2));
        t.style.setProperty("--wide", `${s.wide}ch`);
        return [t];
      });
    }
    /** A choice that stays pressed. One that can't be used now still takes the focus and says why on hover. */
    choice(k2, cls, on, off2, click, ...kids) {
      return h(this.doc, "button", cls, { "data-k": k2, "aria-pressed": String(on), "aria-disabled": off2 ? "true" : void 0, "data-tip": off2 || void 0, click: () => {
        if (!off2) click();
      } }, ...kids);
    }
    tile(t) {
      const { doc: doc2 } = this;
      const cls = `tile${t.n === 0 ? " zero" : ""}${t.gray ? " gray" : ""}`;
      const kids = [this.img(shipArt(t.ship), ""), h(doc2, "span", "", {}, t.name, h(doc2, "b", "", {}, t.n === null ? "…" : full(t.n)))];
      return t.pick ? this.choice(`ship:${t.ship}`, cls, t.on, t.off, () => this.act.main(t.ship), ...kids) : h(doc2, "div", cls, {}, ...kids);
    }
    /** By its place in the list, so that the keyboard stays where it was when a row leaves. */
    row(r, i, resting) {
      const { doc: doc2 } = this;
      const { field: f } = r;
      const td = (cls, a, ...k2) => h(doc2, "td", cls, a, ...k2);
      const b = this.button("", `launch:${i}`, "Launch", () => this.act.go(f.id), r.off || resting);
      b.setAttribute("aria-label", `Launch to ${f.name}`);
      return h(
        doc2,
        "tr",
        "row",
        {},
        td("l belt", {}, this.planet(`belt:${i}`, f.name, () => this.act.open(f.system))),
        td("l zone", {}, zoneName(f.zone)),
        td("far", {}, ly(f.far)),
        td("ri", {}, pill(doc2, f.richness)),
        td("left", {}, full(f.left), h(doc2, "small", "", {}, `${Math.max(1, Math.floor(f.percent))}%`)),
        td(`n${r.why ? " few" : ""}`, { "data-tip": r.why || void 0 }, r.n ? full(r.n) : "—"),
        td("eff", { "data-tip": r.lostTip || void 0 }, r.lost || "—"),
        td("esc", { "data-tip": r.fleet || void 0 }, r.escort ? full(r.escort) : "—"),
        td("do", {}, b)
      );
    }
  };
  var MiningWindow = class extends Sheet {
    act;
    boxes = /* @__PURE__ */ new Map();
    counts = /* @__PURE__ */ new Map();
    constructor(doc2, act) {
      super(doc2, () => 0, [["about", "div", "about"], ["ships", "div", ""], ["lead", "div", "lead"], ["sums", "div", ""], ["warn", "div", ""], ["table", "div", "foot"]]);
      this.act = act;
      this.root.classList.add("nlc-mw");
      this.at("warn").setAttribute("role", "status");
    }
    draw(s) {
      const { doc: doc2 } = this;
      const { field: f } = s;
      this.part("about", f.id, () => [h(doc2, "span", "", {}, this.img(resArt2(s.kind.image), ""), s.kind.name), h(doc2, "span", "", {}, zoneName(f.zone)), h(doc2, "span", "", {}, ly(f.far)), pill(doc2, f.richness), h(doc2, "span", "", {}, `${full(f.left)} left (${Math.max(1, Math.floor(f.percent))}%)`)]);
      this.part("ships", [s.ships.map(({ n: _, ...x }) => x), s.sending], () => {
        this.boxes.clear();
        return [h(doc2, "table", "", {}, h(doc2, "tbody", "", {}, ...s.ships.map((x) => {
          const i = h(doc2, "input", "", { "data-k": `n:${x.ship}`, inputmode: "numeric", autocomplete: "off", "aria-label": x.name, value: x.n, disabled: s.sending, input: () => this.act.set(x.ship, Number(i.value.replace(/\D/g, ""))), change: () => {
            i.value = String(this.counts.get(x.ship) ?? 0);
          }, keydown: (e) => {
            if (e.key === "Escape") this.act.leave();
          } });
          this.boxes.set(x.ship, i);
          return h(doc2, "tr", "", {}, h(doc2, "td", "l", {}, this.img(shipArt(x.ship), ""), x.name), h(doc2, "td", "here", {}, `${full(x.here)} here`), h(doc2, "td", "num", {}, i), h(doc2, "td", "mx", {}, x.max && this.button("q2", "max", "Max", () => this.act.max(), s.sending)));
        })))];
      });
      this.counts = new Map(s.ships.map((x) => [x.ship, x.n]));
      for (const x of s.ships) {
        const i = this.boxes.get(x.ship);
        if (i.value !== String(x.n) && !(doc2.activeElement === i && !i.value && !x.n)) i.value = String(x.n);
      }
      this.part("lead", [s.leader, s.sending], () => {
        if (!s.leader) return [];
        const { on, no: no2 } = s.leader;
        return [h(doc2, "button", "", { "data-k": "leader", role: "checkbox", "aria-checked": String(on), "aria-disabled": no2 || s.sending ? "true" : void 0, "aria-label": `Leader${no2 ? `: ${no2}` : ""}`, click: () => {
          if (!no2 && !s.sending) this.act.lead();
        } }, h(doc2, "i", "", { "aria-hidden": true }), h(doc2, "span", "", {}, "Send the leader along")), no2 && h(doc2, "span", "no", {}, no2)];
      });
      this.part("sums", [s.hold, s.few, s.work, s.workTip, s.travel, s.hydrogen, s.short, s.retreat, s.highway], () => {
        const line = (name, text, cls = "", tip) => [h(doc2, "dt", "", {}, name), h(doc2, "dd", cls, { "data-tip": tip }, text)];
        return [h(
          doc2,
          "dl",
          "",
          {},
          ...line("Hold", s.hold, s.few ? "few" : ""),
          ...line("Mining efficiency", s.work, "", s.workTip),
          ...line("Travel, one way", s.travel),
          ...line("Hydrogen", s.hydrogen, s.short ? "short" : ""),
          ...s.retreat ? line("Escort retreats at", s.retreat, "", "As you last chose in the game’s own mining window") : [],
          ...s.highway ? line("Galactic Highway", "Yes", "", "As you last chose in the game’s own mining window") : []
        )];
      });
      this.part("warn", s.warn, () => [s.warn && h(doc2, "p", "", {}, s.warn)]);
      this.part("table", [s.off, s.sending], () => [this.button("", "send", s.sending ? "Sending…" : "Send fleet", () => this.act.send(), s.off)]);
    }
    focus() {
      this.at("table").querySelector("button")?.focus({ preventScroll: true });
    }
  };

  // src/pve/relied.ts
  var PAGE2 = { page: ".fleet-page[data-fleet-section]", body: ".fleet-tab-content" };
  var INLINE2 = {
    panel: ".patrol-v2",
    cap: ".patrol-v2-capbar",
    used: ".capbar-num",
    cost: ".patrol-v2-chip strong",
    choices: ".patrol-v2-split",
    send: ".patrol-v2-dispatch",
    says: ".patrol-v2-dispatch~.patrol-v2-warn",
    /** Buttons in here are never one of the choices. */
    not: ".patrol-v2-ship-grid,.patrol-v2-presets,.nlc-t",
    hunt: ".patrol-hunt-target",
    hunted: ".patrol-hunt-target-selected",
    /** The game's card for the leader's ship, and its button to take the ship along. No button: it can't come. */
    leader: ".leadership-dispatch-option",
    attach: ".leadership-dispatch-option-action.attach"
  };
  var XENO = { there: ".xeno-chain-layout,.xeno-empty", site: ".xeno-site:not(.pending)", dig: ".xeno-actions .xeno-btn.primary", window: ".xeno-dig-modal" };
  var GENESIS2 = { tab: ".genesis-tab", base: ".genesis-base-card", core: ".genesis-core-signal", actions: ".genesis-base-actions", window: ".genesis-attack-modal" };
  var CAMPS = { tab: ".fleet-section", card: ".pirate-camp-card:not(.leadership-quest-base)", button: ".btn-danger" };
  var OUTPOST = { page: ".outpost-detail", button: ".outpost-detail .outpost-hero-actions .entity-btn-action" };
  var SURVEYS = { tab: '.fleet-page[data-fleet-section="surveys"] .surveys-tab' };
  var HOLES = { tab: ".wormholes-tab", card: ".wormhole-card", button: ".wormhole-btn.dispatch" };
  var MINING_PAGE = { tabs: ".mining-page>.mining-tabs", first: ".mining-tab" };

  // src/pve/systems.ts
  var SHOWN = 10;
  function readSystems(raw2) {
    return raw2.filter((s) => s?.visibility === "full" && Number(s.id) > 0 && Number.isFinite(s.x) && Number.isFinite(s.y)).map((s) => ({ id: Number(s.id), name: String(s.name || `System ${s.id}`), x: s.x, y: s.y, dead: s.requiresDeadPlanetOrigin === true }));
  }
  function byDistance(systems, from) {
    return systems.filter((s) => !s.dead || from.dead).flatMap((s) => {
      const far = distance(from, s);
      return far === null ? [] : [{ id: s.id, name: s.name, far }];
    }).sort((a, b) => a.far - b.far || a.id - b.id);
  }
  function nearestOf(sorted2, out2, n = SHOWN) {
    const l = [];
    for (const t of sorted2) {
      if (out2(t.id)) continue;
      l.push(t);
      if (l.length === n) break;
    }
    return l;
  }
  function readCooldowns(raw2) {
    const out2 = /* @__PURE__ */ new Map();
    for (const c of raw2) {
      const t = Date.parse(c?.cooldownEndsAt ?? "");
      if (Number(c?.systemId) > 0 && t) out2.set(Number(c.systemId), t);
    }
    return out2;
  }
  var atPlanet = (missions2, planet) => missions2.filter((m) => Number(m?.sourcePlanetId) === planet || Number(m?.targetPlanetId) === planet).map((m) => m.id).sort().join();
  var surveyed = (missions2) => new Set(missions2.filter((m) => m?.missionType === "survey" && Number(m.targetSystemId) > 0).map((m) => Number(m.targetSystemId)));
  var Held = class {
    /** Sent from here: when. It waits for a list of fleets that was asked for later. */
    sent = /* @__PURE__ */ new Map();
    /** In the list of fleets, or gone from it since then. It waits for cooldowns that were asked for later. */
    seen = /* @__PURE__ */ new Map();
    has(id2) {
      return this.sent.has(id2) || this.seen.has(id2);
    }
    add(id2, now) {
      this.sent.set(id2, now);
    }
    drop(id2) {
      this.sent.delete(id2);
      this.seen.delete(id2);
    }
    clear() {
      this.sent.clear();
      this.seen.clear();
    }
    /** The game's list of fleets now, and when the last one we know the time of was asked for. True: the cooldowns have to be read. */
    fleets(now, asked2, at3) {
      for (const id2 of now) {
        this.sent.delete(id2);
        this.seen.set(id2, null);
      }
      for (const [id2, t] of this.sent) if (asked2 > t) {
        this.sent.delete(id2);
        this.seen.set(id2, at3);
      }
      for (const [id2, gone] of this.seen) if (gone === null && !now.has(id2)) this.seen.set(id2, at3);
      return [...this.seen.values()].some((gone) => gone !== null);
    }
    /** Cooldowns came that were asked for then. */
    cooldowns(asked2) {
      for (const [id2, gone] of this.seen) if (gone !== null && asked2 >= gone) this.seen.delete(id2);
    }
  };
  function whyNot(s) {
    if (s.untaught) return "Needs the Anomaly Scanning research";
    if (s.probes === null) return `The ships on ${s.planet} aren’t known yet`;
    if (s.probes === 0) return `No Probes on ${s.planet}`;
    return s.full ? "No free fleet slot" : "";
  }

  // src/pve/mining.ts
  var LOOK_MS3 = 2e3;
  var SOON_MS = 1e3;
  var CHOSEN_MS = 400;
  var RECENT_MS = 3e4;
  var BELTS_MS = 5 * 6e4;
  var RETRY_MS = 3e4;
  var TYPED_MS = 350;
  var STAY_MS = 500;
  var GONE = /field not found/i;
  var Mining = class {
    d;
    doc;
    send;
    on = false;
    name = "";
    chosen = readChosen(null);
    shown = null;
    open = null;
    linked = false;
    /** Another player, or the module was turned off and on: an answer for the time before no longer counts. */
    run = 0;
    look = null;
    /** Belts a fleet was sent to, and when. Each stays out until a list of fleets that was asked for later is here. */
    held = /* @__PURE__ */ new Map();
    /** Launches the game hasn't answered, however long it takes. */
    unanswered = /* @__PURE__ */ new Set();
    /** Belts the game says aren't there. They come back only with another list. */
    missing = /* @__PURE__ */ new Set();
    shot = null;
    spent = /* @__PURE__ */ new Map();
    lists = /* @__PURE__ */ new Map();
    shipsAsked = /* @__PURE__ */ new Map();
    fleetsAsked = 0;
    need = { fleets: 0, ships: 0, belts: 0 };
    soon = null;
    busy = false;
    fails = 0;
    picking = null;
    traffic = "";
    raw = null;
    fields = [];
    beltsAt = 0;
    constructor(d) {
      this.d = d;
      this.doc = d.win.document;
      this.send = new Sender(d.win, d.game, (path) => this.on && !d.blocked() && d.maySend(path), "Open the belt in Galaxy and use the game’s own Mine button.");
      d.notes.onRested(() => this.draw());
    }
    load(who) {
      this.hide();
      this.run++;
      for (const m of [this.held, this.unanswered, this.missing, this.spent, this.lists, this.shipsAsked]) m.clear();
      this.fleetsAsked = this.beltsAt = 0;
      this.need = { fleets: 0, ships: 0, belts: 0 };
      this.raw = null;
      this.fields = [];
      this.name = `mining:${who}`;
      this.chosen = readChosen(this.d.saved.read(this.name));
      this.check();
    }
    /** An open table stays as it is. The next one starts with what was chosen last. */
    otherTab(name) {
      if (this.name && name === this.name && !this.shown) this.chosen = readChosen(this.d.saved.read(name));
    }
    change(by) {
      this.chosen = { ...this.chosen, ...by };
      this.d.saved.write(this.name, { v: 1, ...this.chosen });
      this.draw();
    }
    apply(on) {
      if (on !== this.on) for (const e of ["focus", "visibilitychange"]) (on ? this.d.win.addEventListener : this.d.win.removeEventListener).call(this.d.win, e, this.back);
      this.on = on;
      this.check();
    }
    /** The player comes back to the page, perhaps after sending fleets from another tab. */
    back = () => {
      if (this.shown && this.inView && this.age(this.shown.planet) > RECENT_MS) {
        this.wants("ships");
        this.plan();
      }
    };
    get inView() {
      return this.doc.visibilityState === "visible";
    }
    age(planet) {
      return Date.now() - (this.shipsAsked.get(planet) ?? 0);
    }
    stop() {
      this.apply(false);
    }
    /** The page or the data changed, or a moment passed. */
    check() {
      this.place();
      if (this.look !== null) this.d.win.clearTimeout(this.look);
      this.look = this.shown ? this.d.win.setTimeout(() => {
        this.look = null;
        this.check();
      }, LOOK_MS3) : null;
      if (!this.shown) return;
      this.sync();
      this.draw();
      this.plan();
    }
    place() {
      const { d } = this;
      const tabs = this.on && !d.blocked() && this.name && d.hub.player !== null ? this.doc.querySelector(MINING_PAGE.tabs) : null;
      if (!tabs?.querySelector(MINING_PAGE.first)?.classList.contains("active")) return this.hide();
      if (!this.linked) {
        this.linked = true;
        void d.game.ready().then(() => this.check());
      }
      const planets = d.game.planets();
      if (!d.game.canMine || !planets.length) return this.hide();
      if (!this.shown) {
        const has4 = (id2) => planets.some((p) => p.id === id2);
        const now = d.game.planet();
        const view = new MiningTable(this.doc, {
          planet: (id2) => this.pickPlanet(id2),
          template: (id2) => {
            d.templates.choose(MINE, id2);
            this.draw();
          },
          zone: (zone) => this.change({ zone }),
          rich: (text) => this.change({ rich: typed(text, MOST_RICH) }),
          left: (text) => this.change({ left: typed(text, 100) }),
          kind: (kind) => this.change({ kind }),
          main: (ship2) => this.change({ main: { ...this.chosen.main, [this.chosen.kind]: ship2 } }),
          go: (id2) => this.start(id2),
          open: (system) => void go(d.win, { path: `/galaxy?system=${system}` }),
          again: () => void this.begin()
        }, this.chosen);
        this.shown = { view, planet: has4(this.chosen.from) ? this.chosen.from : this.richest() ?? (has4(now) ? now : planets[0].id), ready: false, failed: false, asking: false };
        void this.begin();
      }
      if (tabs.nextElementSibling !== this.shown.view.root) tabs.after(this.shown.view.root);
    }
    /** Until the player chooses one: the planet with the most mining ships, where that is known. */
    richest() {
      let best2 = null;
      let most = 0;
      for (const p of this.d.hub.store.data("ships") ?? []) {
        const n = p.kind === "planet" && this.planet(p.id) ? p.ships.reduce((a, s) => a + (MINING_SHIPS2.includes(s.key) ? s.qty : 0), 0) : 0;
        if (n > most) {
          most = n;
          best2 = p.id;
        }
      }
      return best2;
    }
    hide() {
      for (const t of [this.soon, this.picking]) if (t !== null) this.d.win.clearTimeout(t);
      this.soon = this.picking = null;
      this.traffic = "";
      this.open?.dialog.close();
      this.shown?.view.remove();
      this.shown = null;
    }
    pickPlanet(id2) {
      const v = this.shown;
      if (!v || !this.planet(id2)) return;
      v.planet = id2;
      if (v.ready) v.failed = false;
      this.traffic = "";
      this.change({ from: id2 });
      if (this.picking !== null) this.d.win.clearTimeout(this.picking);
      this.picking = this.d.win.setTimeout(() => {
        this.picking = null;
        if (this.age(id2) < RECENT_MS && this.home(id2)) return;
        void this.readShips(id2).then((ok) => {
          if (this.shown === v && v.planet === id2 && !ok) v.failed = !v.ready || !this.home(id2);
          this.draw();
        });
      }, CHOSEN_MS);
    }
    /* Reading. */
    async begin() {
      const v = this.shown;
      if (!v || v.asking) return;
      v.asking = true;
      v.failed = false;
      this.draw();
      const [belts, fleets] = await Promise.all([this.readBelts(), this.fleets(), this.readShips(v.planet)]);
      v.asking = false;
      if (this.shown !== v) return;
      v.ready ||= belts && fleets;
      v.failed = !v.ready || !this.home(v.planet);
      this.check();
    }
    /** The game's own read when the page loads can be answered with a copy from before a launch. So the first time it is read afresh; after that the game keeps it up to date. */
    async fleets() {
      return this.fleetsAsked > 0 && !!this.d.game.missions() || this.readFleets();
    }
    async readFleets() {
      const { run } = this;
      const asked2 = Date.now();
      if (!await this.d.game.readFleets() || run !== this.run) return false;
      this.fleetsAsked = asked2;
      for (const [id2, at3] of this.held) if (at3 < asked2) this.held.delete(id2);
      if (this.need.fleets <= asked2) this.need.fleets = 0;
      return true;
    }
    async readBelts() {
      const { run } = this;
      const asked2 = Date.now();
      if (this.fields.length && asked2 - this.beltsAt < BELTS_MS && !this.need.belts) return true;
      const raw2 = await this.d.game.belts();
      if (!raw2 || run !== this.run) return false;
      if (raw2 !== this.raw) {
        this.raw = raw2;
        this.fields = readFields(raw2);
        this.missing.clear();
      }
      this.beltsAt = asked2;
      if (this.need.belts <= asked2) this.need.belts = 0;
      return true;
    }
    async readShips(planet) {
      const { run } = this;
      const asked2 = Date.now();
      if (!await this.d.game.readShips(planet) || run !== this.run) return false;
      this.shipsAsked.set(planet, asked2);
      this.spent.set(planet, (this.spent.get(planet) ?? []).filter((p) => p.at > asked2));
      this.lists.set(planet, this.d.game.fleetOf(planet)?.list);
      if (this.need.ships <= asked2) this.need.ships = 0;
      return true;
    }
    wants(...what) {
      for (const w of what) this.need[w] = Date.now();
    }
    /** Compares the game's list of fleets with the one before: a fleet that came home or left changes the ships. */
    sync() {
      const v = this.shown;
      const list5 = this.d.game.missions()?.list;
      if (!v?.ready) return;
      if (list5) {
        const traffic = `${v.planet}:${atPlanet(list5, v.planet)}`;
        if (this.traffic && traffic !== this.traffic) this.wants("ships");
        this.traffic = traffic;
      }
      if (this.picking === null && !v.asking && !v.failed && !this.home(v.planet) && !this.need.ships) this.wants("ships");
      if (this.inView && Date.now() - this.beltsAt > BELTS_MS && !this.need.belts) this.wants("belts");
    }
    /** Sets the time for the next read, if one is needed. `anew`: something was just sent, so it waits a little longer. */
    plan(anew = false) {
      if (!this.shown?.ready || this.busy || !(this.need.fleets || this.need.ships || this.need.belts)) return;
      if (this.soon !== null) {
        if (!anew) return;
        this.d.win.clearTimeout(this.soon);
      }
      if (anew) this.fails = 0;
      this.soon = this.d.win.setTimeout(() => {
        this.soon = null;
        void this.catchUp();
      }, this.fails ? RETRY_MS * 2 ** Math.min(4, this.fails - 1) : SOON_MS);
    }
    async catchUp() {
      const v = this.shown;
      if (!v || this.busy) return;
      this.busy = true;
      let ok = true;
      if (this.need.fleets) {
        ok = await this.readFleets();
        this.sync();
      }
      if (this.need.ships) ok = await this.readShips(v.planet) && ok;
      if (this.need.belts) ok = await this.readBelts() && ok;
      this.busy = false;
      this.fails = ok ? 0 : this.fails + 1;
      this.check();
    }
    /* What the table shows. */
    planet(id2) {
      return this.d.game.planets().find((p) => p.id === id2) ?? null;
    }
    /** The ships that are there now. null: not known yet. */
    home(planet) {
      const f = this.d.game.fleetOf(planet);
      if (!f) return null;
      if (this.lists.get(planet) !== f.list) {
        this.lists.set(planet, f.list);
        this.spent.set(planet, (this.spent.get(planet) ?? []).filter((p) => !p.answered));
      }
      const out2 = (k2) => (this.spent.get(planet) ?? []).reduce((a, s) => a + (s.ships[k2] ?? 0), 0);
      return Object.fromEntries(Object.entries(f.ships).map(([k2, s]) => [k2, { n: Math.max(0, s.n - out2(k2)), hold: s.hold, civil: s.civil }]));
    }
    /** "Mining Vessels", or "Mining Vessel" for one. In another language the game's own word stays as it is. */
    shipName = (key2, n = 1) => {
      const english = SHIP_NAMES[key2] ?? this.d.game.shipDefs()?.find((s) => s.key === key2)?.name ?? words(key2);
      const name = this.d.game.text(`entities:ships.${key2}`, english);
      return n !== 1 && name === english ? `${name}s` : name;
    };
    get templates() {
      return this.d.templates.isOn ? this.d.templates.list(MINE) : [];
    }
    get template() {
      return this.d.templates.isOn ? this.d.templates.best(MINE) : null;
    }
    main(kind) {
      return this.chosen.main[kind] ?? minedOf(kind).ships[0];
    }
    taken() {
      const own = takenBelts(this.d.game.outposts(), this.d.game.missions()?.list ?? [], [], Date.now());
      return (id2) => own.has(id2) || this.held.has(id2) || this.unanswered.has(id2) || this.missing.has(id2);
    }
    order(from, home, kind, main, template) {
      return { kind, main, template, home, planet: from.name, name: this.shipName };
    }
    get full() {
      const slots2 = slotsNow(this.d.hub.store.data("missions"), this.d.game.missions(), this.d.hub.serverNow());
      return !!slots2 && slots2.used >= slots2.total;
    }
    draw() {
      this.drawWindow();
      const v = this.shown;
      const from = v && this.planet(v.planet);
      if (!v?.view.root.isConnected) return;
      if (!from) {
        this.hide();
        return;
      }
      const { chosen: chosen3 } = this;
      const { kind } = chosen3;
      const home = this.home(from.id);
      const main = this.main(kind);
      const t = this.template;
      const whole2 = !!t && !t.escort;
      const failed2 = v.failed && !v.asking && (!v.ready || !home);
      const taken = this.taken();
      const loading = !v.ready || !home;
      const listed = loading || failed2 ? [] : listFields(this.fields, chosen3, from, taken);
      const rows2 = listed.map((f) => {
        const p = plan(this.order(from, home, kind, main, t), f.left);
        const n = miningOf(p.ships, kind);
        return {
          field: f,
          n: whole2 ? n : p.ships[main] ?? 0,
          why: p.why.join(" "),
          lost: n ? loss(n) : "",
          lostTip: n ? this.lossTip(n) : "",
          escort: escortOf(p.ships, kind),
          fleet: inOrder(p.ships, main, kind).map((k2) => `${full(p.ships[k2])} ${this.shipName(k2, p.ships[k2])}`).join(", "),
          off: p.no || (this.full ? "No free fleet slot" : "")
        };
      });
      const there = new Set(this.fields.filter((f) => !f.dead || from.dead).map((f) => f.kind));
      const zones = new Set(this.fields.map((f) => f.zone));
      const tile = (k2, more) => ({ ship: k2, name: this.shipName(k2), n: home ? home[k2]?.n ?? 0 : null, on: false, off: "", pick: false, ...more });
      const guards = [...new Set(this.templates.flatMap((x) => Object.keys(x.ships)))].filter(isGuard);
      const filtered2 = !!(chosen3.zone || chosen3.rich || chosen3.left);
      v.view.draw({
        planets: this.d.game.planets().map((p) => [p.id, p.name]),
        planet: from.id,
        templates: [...this.templates.map((x) => [String(x.id), x.escort ? x.name : `${x.name} (whole fleet)`]), ["", "No escort"]],
        template: t ? String(t.id) : "",
        templateTip: t ? this.d.templates.tip(t) : "Only mining ships, with 1 Excavator for its 20% more yield",
        zones: ZONES.filter(([z]) => zones.has(z) || z === chosen3.zone),
        chosen: chosen3,
        kinds: MINED2.map((m) => ({ ...m, off: v.ready && !there.has(m.kind) })),
        mining: MINING_SHIPS2.map((k2) => {
          const can = minedOf(kind).ships.includes(k2);
          return tile(k2, { pick: true, on: !whole2 && k2 === main, off: !can ? `Can’t mine ${minedOf(kind).name}` : whole2 ? "This template chooses the mining ships" : "", gray: !can });
        }),
        guards: guards.map((k2) => tile(k2, {})),
        head: whole2 ? "Mining ships" : this.shipName(main, 2),
        wide: Math.max(...MINING_SHIPS2.map((k2) => this.shipName(k2, 2).length)),
        rows: rows2,
        resting: this.d.notes.resting,
        note: failed2 ? "The game didn’t answer." : loading ? "Loading the belts…" : from.x === null || from.y === null ? `The game doesn’t say where ${from.name} is.` : filtered2 ? `No ${minedOf(kind).name} belt fits these filters.` : `No ${minedOf(kind).name} belt right now.`,
        again: failed2
      });
    }
    lossTip(n) {
      const p = Math.round(efficiency(n) * 100);
      return `${full(n)} mining ships work at ${p}%. ${p < 100 ? "The more ships you have on one belt, the slower each one mines. They still fill up." : "A larger fleet mines slower per ship."}`;
    }
    /* The window. */
    start(id2) {
      const v = this.shown;
      const planet = v && this.planet(v.planet);
      const home = planet && this.home(planet.id);
      if (!v?.ready || !home || this.open || this.d.notes.resting || this.full) return;
      const field = listFields(this.fields, this.chosen, planet, this.taken()).find((f) => f.id === id2);
      if (!field) return;
      const main = this.main(field.kind);
      const template = this.template;
      const p = plan(this.order(planet, home, field.kind, main, template), field.left);
      if (p.no) return;
      const dialog = new Dialog(this.doc, `Mine ${field.name}`);
      const view = new MiningWindow(this.doc, {
        set: (ship2, n) => this.set(w, ship2, n),
        max: () => this.max(w),
        lead: () => {
          w.leads = !w.leads;
          this.changed(w);
        },
        send: () => void this.launch(w),
        leave: () => dialog.leave()
      });
      const w = { field, planet, main, template, dialog, view, ships: p.ships, leads: false, leader: null, sending: false, estimate: null, asked: "", timer: null, at: Date.now() };
      this.open = w;
      dialog.hold = () => w.sending;
      dialog.closed = () => {
        if (this.open === w) this.open = null;
        if (w.timer !== null) this.d.win.clearTimeout(w.timer);
        view.remove();
      };
      this.drawWindow();
      dialog.open((box) => box.append(view.root));
      view.focus();
      void this.ask(w);
      void this.d.game.leader().then((l) => {
        if (this.open !== w) return;
        w.leader = l;
        this.drawWindow();
      });
      if (!this.d.game.shipDefs()) this.d.game.again("yard", planet.id);
      if (template && Object.keys(template.hangar).length && !this.carriers) this.d.game.again("research", planet.id);
    }
    /** The escort follows the mining ships. A changed escort stays as it is until then. */
    set(w, ship2, n) {
      const home = this.home(w.planet.id);
      if (!home || w.sending) return;
      const q = Math.min(Math.max(0, Math.floor(n) || 0), home[ship2]?.n ?? 0);
      const per = w.template?.per ?? [];
      w.ships = { ...w.ships, [ship2]: q };
      if (ship2 === w.main && w.template?.escort) {
        const f = follow(this.order(w.planet, home, w.field.kind, w.main, w.template), q);
        for (const k2 of per) if (k2 in w.ships) w.ships[k2] = f[k2] ?? 0;
      }
      this.changed(w);
    }
    /** All mining ships that are here, or as many as the escort is enough for. */
    max(w) {
      const home = this.home(w.planet.id);
      if (!home || w.sending) return;
      const p = plan(this.order(w.planet, home, w.field.kind, w.main, w.template), w.field.left, home[w.main]?.n ?? 0);
      if (p.no) return;
      w.ships = { ...w.ships, ...p.ships };
      this.changed(w);
    }
    changed(w) {
      if (w.timer !== null) this.d.win.clearTimeout(w.timer);
      w.timer = null;
      this.drawWindow();
    }
    askSoon(w) {
      w.timer ??= this.d.win.setTimeout(() => {
        w.timer = null;
        void this.ask(w);
      }, TYPED_MS);
    }
    list(w) {
      const ids2 = this.d.game.fleetOf(w.planet.id)?.ships ?? {};
      return Object.entries(w.ships).filter(([k2, n]) => n > 0 && ids2[k2]).map(([k2, quantity]) => ({ shipDefId: ids2[k2].id, quantity }));
    }
    /** Sent as chosen, also without the research, as the game's own window does. The estimate says whether the way really goes there. */
    get highway() {
      return this.d.saved.gameMining(this.d.hub.player ?? 0).highway;
    }
    get carriers() {
      return this.d.game.researchLevel("carrier_operations");
    }
    hangar(w) {
      return w.template && !w.template.escort ? trim(w.template.hangar, w.ships, this.carriers, modeOf2(MINE)) : {};
    }
    leading(w) {
      return w.leads && !this.leaderNo(w);
    }
    key(w) {
      return JSON.stringify([this.list(w), this.leading(w), this.highway]);
    }
    /** What the flight costs, for the ships as they are now. An answer for other numbers doesn't count. */
    async ask(w) {
      const of2 = this.key(w);
      const ships = this.list(w);
      if (this.open !== w || w.sending || !ships.length || of2 === w.asked || of2 === w.estimate?.of) return;
      w.asked = of2;
      const a = await this.d.game.miningCost({ sourcePlanetId: w.planet.id, targetFieldId: w.field.id, ships, missionType: "mine", useHighway: this.highway, ...this.leading(w) ? { attachLeader: true } : {} });
      if (w.asked === of2) w.asked = "";
      if (this.open !== w) return;
      if (of2 !== this.key(w)) {
        this.drawWindow();
        return;
      }
      const is = a.ok ? readEstimate(a.data) : null;
      w.estimate = { of: of2, is, says: is ? "" : a.ok ? "The game didn’t say" : a.message };
      this.drawWindow();
    }
    /** Why the leader can't come. '' when they can. null: the player has none, or it isn't known yet. */
    leaderNo(w) {
      const v = w.leader?.enabled ? w.leader.vessel : null;
      if (!v) return null;
      if (v.status === "ready" && !v.assignedMissionId && Number(v.currentPlanetId) === w.planet.id) return "";
      const time4 = Date.parse(v.recoveryEndsAt ?? v.travelEndsAt ?? "") || null;
      const label2 = w.leader.location?.label;
      return away({ mission: !!v.assignedMissionId, status: String(v.status), place: this.d.game.planetName(Number(v.currentPlanetId) || 0) || (typeof label2 === "string" ? label2 : ""), until: time4 }, this.d.hub.serverNow(), span);
    }
    drawWindow() {
      const w = this.open;
      if (!w) return;
      const home = this.home(w.planet.id) ?? {};
      const { field: f } = w;
      if (!w.sending) {
        for (const [k2, n2] of Object.entries(w.ships)) if (n2 > (home[k2]?.n ?? 0)) w.ships[k2] = home[k2]?.n ?? 0;
      }
      const n = miningOf(w.ships, f.kind);
      const key2 = this.key(w);
      const now = w.estimate?.of === key2 ? w.estimate : null;
      const e = now?.is ?? null;
      const hold = e?.hold ?? holdOf(w.ships, home, f.kind);
      const no2 = this.leaderNo(w);
      const leads = this.leading(w);
      const list5 = this.list(w);
      if (!now && w.asked !== key2 && list5.length) this.askSoon(w);
      const risk = n ? this.d.game.escortRisk(w.planet.id, list5, f.zone, leads) : "";
      const warn = !n || leads && f.zone === "open" ? "" : risk === "noEscort" || !risk && !escortOf(w.ships, f.kind) && !leads ? "No escort. Pirates can attack this fleet." : risk === "weak" ? "The game rates this escort as too weak for pirates here." : "";
      const { retreat } = this.d.saved.gameMining(this.d.hub.player ?? 0);
      const p = Math.round(efficiency(n) * 100);
      w.view.draw({
        kind: minedOf(f.kind),
        field: f,
        sending: w.sending,
        ships: inOrder(w.ships, w.main, f.kind).map((k2) => ({ ship: k2, name: this.shipName(k2), here: home[k2]?.n ?? 0, n: w.ships[k2], max: k2 === w.main && (!w.template || !!w.template.escort) })),
        leader: no2 === null ? null : { on: leads, no: no2 },
        hold: `${full(hold)}, ${hold >= f.left ? "empties the belt" : `leaves ${full(f.left - hold)}`}`,
        few: hold < f.left,
        work: p < 100 ? `${p}% (${loss(n)})` : "100%",
        workTip: this.lossTip(n),
        travel: e ? span(e.seconds) : now ? "—" : "…",
        hydrogen: e ? `${full(e.hydrogen)}${e.have === null ? "" : ` of ${full(e.have)}`}` : now ? now.says : "…",
        short: !!e && !e.enough,
        retreat: !escortOf(w.ships, f.kind) ? "" : retreat === null ? "Never" : `${retreat}% damage`,
        highway: !!e?.highway,
        warn,
        off: w.sending || (!n ? "No mining ships are picked" : this.taken()(f.id) ? "You already have a fleet or outpost there" : this.full ? "No free fleet slot" : e && !e.inRange ? "This belt is out of range" : e && !e.enough ? `Not enough hydrogen on ${w.planet.name}` : this.d.notes.resting)
      });
    }
    /** The game asks the player something before it takes the fleet. */
    refused(path, body) {
      if (!this.shot?.open || path !== "fleet/mine" || !asksFirst(body)) return;
      this.shot.wait();
      this.send.wait();
    }
    /** One click, one fleet. */
    async launch(w) {
      const { field: f, planet } = w;
      const ships = this.list(w);
      if (this.open !== w || Date.now() < w.at + STAY_MS || w.sending || this.full || !miningOf(w.ships, f.kind) || this.taken()(f.id)) return;
      const shot = this.d.notes.start(LIST_PAUSE_MS);
      if (!shot) return;
      this.shot = shot;
      const { run } = this;
      const player = this.d.hub.player ?? 0;
      const { retreat } = this.d.saved.gameMining(player);
      const leads = this.leading(w);
      const body = {
        useHighway: this.highway,
        sourcePlanetId: planet.id,
        targetFieldId: f.id,
        ships,
        miningDuration: 600,
        ...retreat === null ? {} : { escortRetreatThreshold: retreat / 100 },
        ...leads ? { attachLeader: true } : {},
        hangarAssignments: this.hangar(w),
        mineUntilFull: true
      };
      const gone = { at: Date.now(), answered: false, ships: { ...w.ships } };
      w.sending = true;
      this.held.set(f.id, gone.at);
      this.spent.set(planet.id, [...this.spent.get(planet.id) ?? [], gone]);
      this.draw();
      this.d.win.setTimeout(() => {
        w.sending = false;
        w.dialog.close();
      }, STAY_MS);
      const answered = (r, late) => {
        const unsure = !r.ok && r.code !== NOT_SENT && (!r.status || r.status >= 500);
        if (late && run !== this.run) return;
        if (r.ok) shot.ok(`Mining fleet launched to ${f.name}`);
        else shot.no(`${f.name}: ${unsure && r.status ? FAULT : r.message}`);
        if (run !== this.run) return;
        if (!r.ok && r.code === OPEN) this.unanswered.add(f.id);
        else {
          this.unanswered.delete(f.id);
          gone.answered = true;
          if (r.ok || unsure) this.held.set(f.id, Date.now());
          else {
            this.held.delete(f.id);
            if (r.status === 404 || GONE.test(r.message)) this.missing.add(f.id);
            this.spent.set(planet.id, (this.spent.get(planet.id) ?? []).filter((p) => p !== gone));
          }
          if (r.ok || r.code !== NOT_SENT) this.wants("fleets", "ships");
        }
        this.draw();
        this.plan(true);
      };
      answered(await this.send.send("fleet/mine", body, (r) => answered(r, true)), false);
    }
  };

  // src/pve/bar.ts
  var Picks = class extends Sheet {
    open = false;
    listed;
    constructor(doc2, parts, act) {
      super(doc2, () => 0, parts);
      this.listed = act;
      const list5 = (e) => {
        if (e.target instanceof HTMLSelectElement) this.open = true;
      };
      this.root.addEventListener("pointerdown", list5);
      this.root.addEventListener("keydown", (e) => {
        if (e.key === "Escape") this.open = false;
        if (!["Tab", "Shift", "Escape"].includes(e.key)) list5(e);
      });
      this.root.addEventListener("focusout", () => {
        this.open = false;
      });
    }
    lists(name, from, labels, planet, template, more = () => []) {
      if (this.open && this.inUse) return;
      const one2 = (k2, p) => {
        if (!p) return null;
        const s = h(
          this.doc,
          "select",
          "",
          { "data-k": k2, "aria-label": p.name, "data-tip": p.tip, disabled: p.options.length < 1 || p.options.length === 1 && p.options[0][0] === "", change: () => {
            this.open = false;
            this.listed[k2](s.value);
          } },
          ...p.options.map(([v, text]) => h(this.doc, "option", "", { value: v }, text))
        );
        s.value = p.value;
        return labels ? h(this.doc, "label", "", {}, h(this.doc, "span", "", {}, p.name), s) : s;
      };
      this.part(name, [planet, template, from], () => [one2("planet", planet), one2("template", template), ...more()]);
    }
  };
  var LaunchBar = class extends Picks {
    /** The Templates module puts what the planet is short of and its save buttons here. */
    host;
    go;
    flip;
    /** Whether the box says that the leader comes along. */
    ticked = false;
    constructor(doc2, act) {
      super(doc2, [["sum", "div", "sum"], ["av", "div", "av"], ["pick", "div", "pick"], ["note", "div", "note"]], act);
      this.go = () => act.go();
      this.flip = (on) => act.leader(on);
      this.root.classList.add("nlc-pv");
      this.root.setAttribute("role", "region");
      this.root.setAttribute("aria-label", "Launch");
      this.host = h(doc2, "div", "host", {});
      this.root.append(this.host);
      this.at("note").setAttribute("role", "status");
    }
    leader(l) {
      const { doc: doc2 } = this;
      this.ticked = l.on;
      return h(doc2, "div", "lead", {}, h(doc2, "span", "", { "aria-hidden": "true" }, "Leader"), h(doc2, "button", "", {
        "data-k": "leader",
        role: "checkbox",
        "aria-checked": String(l.on),
        "aria-disabled": l.off ? "true" : void 0,
        // The second half of a double click would undo the first.
        click: (e) => {
          if (!l.off && e.detail < 2) this.flip(!l.on);
        }
      }, h(doc2, "i", "", {}), h(doc2, "span", "", {})));
    }
    draw(s) {
      const { doc: doc2 } = this;
      this.part("sum", [s.title, s.sub, s.tip], () => [h(doc2, "h2", "", {}, s.title), s.sub && h(doc2, "p", "", { "data-tip": s.tip || void 0 }, s.sub)]);
      this.part("av", s.counts, () => s.counts.map((c) => h(
        doc2,
        "div",
        c.tight ? "full" : "",
        {},
        h(doc2, "span", "", {}, `${c.name} `, h(doc2, "b", "", {}, `${c.used} / ${c.total}`)),
        c.total > 0 && c.total < 9 && h(doc2, "span", "pips", { "aria-hidden": "true" }, ...Array.from({ length: c.total }, (_, i) => h(doc2, "i", i < c.used ? "on" : i < c.used + c.next ? "next" : "", {})))
      )));
      this.lists("pick", [s.button, s.leader && [s.leader.on, s.leader.off]], true, s.planet, s.template, () => [s.leader && this.leader(s.leader), s.button && this.button("", "launch", s.button.text, this.go, s.button.off)]);
      if (!s.leader) this.ticked = false;
      const lead = s.leader && this.at("pick").querySelector("[data-k=leader]");
      const says = s.leader?.no || "Include";
      if (lead && lead.textContent !== says && lead.ariaChecked === String(s.leader.on) && lead.hasAttribute("aria-disabled") === s.leader.off) {
        lead.lastElementChild.textContent = says;
        lead.setAttribute("aria-label", `Leader: ${says}`);
        if (s.leader.no) lead.dataset.tip = says;
        else delete lead.dataset.tip;
      }
      this.part("note", s.note, () => [s.note]);
      this.at("note").hidden = !s.note;
      this.host.hidden = !this.host.querySelector(".tp>*,.t-say:not([hidden])");
      this.placed(`${s.tab}|${s.title}|${s.button?.text}|${!!s.button?.off}`);
    }
  };
  var RowLists = class extends Picks {
    constructor(doc2, act) {
      super(doc2, [["pick", "div", "pick"]], act);
      this.root.classList.add("nlc-pv-row");
    }
    /** `target`: what the row is for, so the lists can be told apart when they are read out. */
    draw(target, planet, template) {
      const of2 = (p) => p && { ...p, name: `${p.name}, ${target}` };
      this.lists("pick", "", false, of2(planet), of2(template));
    }
  };

  // src/pve/page.ts
  var num7 = (v) => v !== null && v !== void 0 && v !== "" && Number.isFinite(Number(v)) ? Number(v) : null;
  var spot = (x, y) => num7(x) === null || num7(y) === null ? null : { x: num7(x), y: num7(y) };
  var off = (b) => b.disabled === true;
  var named4 = (el2, c) => [...el2.querySelectorAll("button")].filter((b) => !b.closest(INLINE2.not)).map((b) => [String(around(b)[0]?.key ?? ""), b]).filter(([k2]) => c.options.includes(k2));
  var isOn2 = (b) => b.getAttribute("aria-pressed") === "true" || b.getAttribute("aria-checked") === "true" || b.classList.contains("active");
  function read(el2, c) {
    const on = named4(el2, c).filter(([, b]) => isOn2(b));
    return on.length === 1 ? on[0][0] : "";
  }
  function press(el2, c, want) {
    const all = named4(el2, c).filter(([k2]) => k2 === want);
    if (all.length !== 1 || off(all[0][1])) return false;
    pressIt(all[0][1]);
    return true;
  }
  function routeList(panel, planets, here) {
    const at3 = panel.querySelector(INLINE2.choices);
    const f = at3 && first(at3, (p2) => isFn(p2.onChange) && "value" in p2 && Array.isArray(p2.options) && p2.options.length > 0 && p2.options.every((o) => planets.has(Number(o?.value))));
    if (!f) return null;
    const p = propsOf(f);
    const now = num7(p.value) || null;
    return { now: now === here ? null : now, choose(id2) {
      const o = p.options.find((x) => Number(x?.value) === id2);
      if (!o || o.disabled) return false;
      p.onChange(String(id2));
      return true;
    } };
  }
  function capacity(panel) {
    const bar = panel.querySelector(INLINE2.cap);
    const n = bar?.querySelector(INLINE2.used)?.textContent?.match(/\d+/g)?.map(Number);
    return n?.length === 2 ? { used: n[0], total: n[1], cost: Number(bar.querySelector(INLINE2.cost)?.textContent) || 1 } : null;
  }
  var sendButton = (panel) => panel.querySelector(INLINE2.send);
  function refusal2(panel) {
    const at3 = sendButton(panel)?.previousElementSibling;
    return at3 && !at3.className.includes("patrol-v2") && !at3.childElementCount ? (at3.textContent ?? "").trim() : "";
  }
  function leader(panel) {
    const el2 = panel.querySelector(INLINE2.leader);
    const p = el2 && propsOf(around(el2).find((f) => {
      const x = propsOf(f);
      return typeof f.type !== "string" && "attached" in x && isFn(x.onToggle) && !!x.state?.vessel;
    }));
    if (!el2 || !p?.state) return null;
    const b = el2.querySelector(INLINE2.attach);
    const v = p.state.vessel;
    const trip = p.state.location?.assignment;
    const time4 = (x) => Date.parse(String(x ?? "")) || null;
    return {
      on: !!b && p.attached === true,
      no: b ? null : { mission: !!v.assignedMissionId, status: String(v.status ?? ""), place: String(p.state.location?.label ?? ""), until: v.status === "travelling" ? time4(v.travelEndsAt) : v.assignedMissionId ? trip?.status === "returning" ? time4(trip.returnArrivesAt) : null : time4(v.recoveryEndsAt) },
      set(on) {
        if (b && !b.disabled && on !== (p.attached === true)) pressIt(b);
      }
    };
  }
  var at2 = (el2, has4) => propsOf(around(el2).find((f) => typeof f.type !== "string" && has4 in propsOf(f)))[has4];
  function rows(body, tab2, game) {
    const out2 = [];
    const add2 = (el2, make) => {
      try {
        const r = make();
        if (r) out2.push(r);
      } catch {
        console.debug("[Nexus Legacy Companion] A row on this tab isn’t as expected.", el2);
      }
    };
    if (tab2 === "pirates") {
      for (const el2 of body.querySelectorAll(CAMPS.card)) add2(el2, () => {
        const id2 = Number(around(el2)[0]?.key);
        const c = id2 > 0 ? game.camp(id2) : null;
        const target = c && known(`pc:${c.tier}`);
        const button = el2.querySelector(CAMPS.button);
        return target && button ? { key: `pirates:${id2}`, el: el2, target, spot: spot(c.x, c.y), dead: c.dead, button, before: button.parentElement.querySelector(":scope>button") } : null;
      });
    } else if (tab2 === "wormholes") {
      for (const el2 of body.querySelectorAll(HOLES.card)) add2(el2, () => {
        const id2 = Number(around(el2)[0]?.key);
        const list5 = at2(el2, "wormholes");
        const w = Array.isArray(list5) ? list5.find((x) => Number(x?.id) === id2) : null;
        const target = w && !w.questKey ? known(`wh:${String(w.wormholeClass).toLowerCase()}`) : null;
        const button = el2.querySelector(HOLES.button);
        return target && button ? { key: `wormholes:${id2}`, el: el2, target, spot: spot(w.systemX, w.systemY), dead: w.requiresDeadPlanetOrigin === true, button, before: button } : null;
      });
    } else {
      const row4 = (el2, key2, target, s, button) => target && button ? { key: key2, el: el2, target, spot: spot(s.x, s.y), dead: false, button, before: el2.querySelector(`${GENESIS2.actions}>button`) } : null;
      const press2 = (el2) => [...el2.querySelectorAll(`${GENESIS2.actions}>button`)];
      for (const el2 of body.querySelectorAll(`${GENESIS2.base},${GENESIS2.core}`)) add2(el2, () => {
        const core = el2.matches(GENESIS2.core);
        const b = at2(el2, core ? "signal" : "base");
        const go2 = at2(el2, core ? "onDispatch" : "onAttack");
        return b ? row4(el2, `${core ? "core" : "genesis"}:${b.id}`, known(core ? "gen:core" : `gen:${b.tier}:${numberOf(b)}`), b, press2(el2).find((x) => propsOf(around(x)[0]).onClick === go2)) : null;
      });
    }
    return out2;
  }
  var TRACES = { key: "dig", options: ["ruins", "observatory", "spire", "necropolis"] };
  function site(body) {
    const el2 = body.querySelector(XENO.site);
    const chain = el2 && at2(el2, "chain");
    if (!el2 || !chain?.site) return null;
    const side = read(el2, TRACES);
    const target = known(`dig:${side || chain.trace}`);
    const s = chain.site;
    return target ? { target, name: String(s.moonName ?? s.systemName ?? ""), main: !side, spot: spot(s.x, s.y), live: !!at2(el2, "liveDig"), button: el2.querySelector(XENO.dig) } : null;
  }
  function clues(body) {
    const el2 = body.querySelector(".xeno-site");
    const c = el2 && at2(el2, "chain");
    return c && Array.isArray(c.clues) ? { have: c.clues.length, need: Number(c.siteClues) || 3 } : null;
  }

  // src/pve/store.ts
  var PveStore = class {
    kept = readKept3(null);
    saved;
    name = "";
    constructor(saved2) {
      this.saved = saved2;
    }
    load(who) {
      this.name = `pve:${who}`;
      this.kept = readKept3(this.saved.read(this.name));
    }
    /** Another browser tab saved something. */
    reloadIf(name) {
      if (this.name && name === this.name) this.kept = readKept3(this.saved.read(name));
    }
    /** If the browser has no room, the change holds until the page is reloaded. */
    change(fn) {
      if (!this.name) return;
      const was = JSON.stringify(this.kept);
      fn(this.kept);
      if (JSON.stringify(this.kept) !== was) this.saved.write(this.name, { v: 1, ...this.kept });
    }
  };

  // src/pve/pve.ts
  var STYLE7 = "nlc-pve-style";
  var LOOK_MS4 = 1e3;
  var BUSY_MS2 = 120;
  var CHOOSE_MS = 2e3;
  var OPEN_MS = 3e3;
  var SAME_VISIT_MS = 2e3;
  var SEND_MS = 1e4;
  var QUESTION = ".procedural-backdrop";
  var NOTHING2 = "Nothing was launched.";
  var SENDING_MS = 600;
  var REST_MS = 1500;
  var THERE = { genesis: GENESIS2.tab, xeno: XENO.there, expeditions: INLINE2.panel, patrol: INLINE2.panel, wormholes: HOLES.tab, pirates: CAMPS.tab };
  var WORD = { genesis: ["base", "bases"], wormholes: ["wormhole", "wormholes"], pirates: ["camp", "camps"] };
  var ZONE = { dead: "Dead Zone", rift: "Rift" };
  var expedition = (set) => [ZONE[set.zone ?? ""], set.depth].filter(Boolean).join(" ");
  var Pve = class {
    d;
    doc;
    store;
    on = false;
    who = null;
    timer = null;
    linked = false;
    busy = false;
    shown = null;
    /** The tab the bar was last on. `away`: the page went somewhere else since. */
    left = null;
    /** The ships that were listed when the launch planet was changed here. */
    before = null;
    panel = null;
    window = null;
    /** The planets a Route's other end was already put back for, on this visit. */
    routed = /* @__PURE__ */ new Set();
    /** The second planet at the last look. undefined: there was no list. */
    routeWas = void 0;
    lists = /* @__PURE__ */ new Map();
    /** Launch planets chosen in a row, for this visit. */
    own = /* @__PURE__ */ new Map();
    /** The window that is about to open, and the planet it must have. */
    opening = null;
    sending = null;
    /** Our launches the game hasn't answered yet. Only its answer says that a fleet has left. */
    shots = [];
    /** What the game answered to our last Launch, until something else is chosen. */
    said = "";
    constructor(d) {
      this.d = d;
      this.doc = d.win.document;
      this.store = new PveStore(d.saved);
      d.notes.onRested(() => this.draw());
    }
    load(who) {
      this.who = who;
      this.store.load(who);
      this.hide();
      this.left = null;
      this.check();
    }
    otherTab(name) {
      this.store.reloadIf(name);
      this.check();
    }
    apply(on) {
      if (on === this.on) return this.check();
      this.on = on;
      if (on) {
        addStyle(this.doc, STYLE7, PVE_CSS);
        this.doc.addEventListener("click", this.onClick, true);
        return this.check();
      }
      this.doc.removeEventListener("click", this.onClick, true);
      this.hide();
      this.doc.getElementById(STYLE7)?.remove();
    }
    stop() {
      this.apply(false);
    }
    /** The page changed, or a moment passed. */
    check() {
      this.prepare();
      this.draw();
    }
    /* What the Templates module asks. */
    /** The bar has the template of the tab's own form. */
    host(form) {
      return this.shown && isInline(this.shown.tab) && form.el.matches(INLINE2.panel) ? this.shown.bar.host : null;
    }
    /** The template is chosen here, so it goes in also when filling in by itself is turned off. */
    leads(form) {
      return !!this.host(form) || this.opening?.target === form.target;
    }
    hold(form) {
      const o = this.opening;
      return !!o && o.set > 0 && o.target === form.target && form.source !== String(o.planet) && Date.now() - o.set < SENDING_MS;
    }
    /** The game may still list the ships of the planet before. */
    leftOver(form) {
      const b = this.before;
      return b && b.target === form.target && form.source === String(b.planet) && Date.now() - b.at < OPEN_MS ? b.ships : null;
    }
    /** Everything but drawing: the bar's place, the remembered choices, and the planet of a window that just opened. */
    prepare() {
      this.busy = false;
      this.place();
      if (this.shown) {
        this.open();
        this.choices();
        this.sent();
      }
      if (this.timer !== null) this.d.win.clearTimeout(this.timer);
      this.timer = this.shown ? this.d.win.setTimeout(() => {
        this.timer = null;
        this.check();
      }, this.busy ? BUSY_MS2 : LOOK_MS4) : null;
    }
    place() {
      const page = this.on && !this.d.blocked() && this.who !== null && this.d.hub.player !== null ? this.doc.querySelector(PAGE2.page) : null;
      const tab2 = TABS2.find((t) => t === page?.dataset.fleetSection);
      if (this.left && this.left.tab !== tab2) this.left.away = true;
      const body = tab2 && page.querySelector(PAGE2.body);
      if (!tab2 || !body?.querySelector(THERE[tab2])) return this.hide();
      if (!this.linked) {
        this.linked = true;
        void this.d.game.ready().then(() => this.check());
      }
      if (!this.d.game.planets().length) return this.hide();
      if (this.shown?.tab !== tab2 || this.shown.page !== page) {
        this.hide();
        const bar = new LaunchBar(this.doc, { planet: (v) => this.setFrom(v), template: (v) => this.setTemplate(this.target(), v), go: () => this.launch(), leader: (on) => this.setLeader(on) });
        this.shown = { tab: tab2, bar, page, body, at: 0 };
        this.enter(tab2);
        if (!this.shown) return;
      }
      this.shown.body = body;
      this.shown.at = Date.now();
      if (body.firstElementChild !== this.shown.bar.root) body.prepend(this.shown.bar.root);
    }
    /** Expeditions and Patrol leave from the planet on screen, so opening the tab goes to the planet chosen last. */
    enter(tab2) {
      const back = this.left?.tab === tab2 && (!this.left.away || Date.now() - this.left.at < SAME_VISIT_MS);
      const from = this.store.kept.from[tab2];
      if (!back && isInline(tab2) && typeof from === "number" && from !== this.d.game.planet()) this.goTo(from);
    }
    /** Switches the game to another planet. */
    goTo(planet) {
      const f = this.forms().find((x) => x.el.matches(INLINE2.panel));
      this.before = f ? { target: f.target, planet, at: Date.now(), ships: homeOf(f.home) } : null;
      this.d.game.setPlanet(planet);
    }
    hide() {
      if (!this.shown) return;
      this.left = { tab: this.shown.tab, at: this.shown.at, away: false };
      this.shown.bar.remove();
      this.shown = this.panel = this.window = this.opening = this.sending = null;
      this.said = "";
      this.own.clear();
      this.routed.clear();
      this.routeWas = void 0;
      for (const l of this.lists.values()) this.drop(l);
      this.lists.clear();
    }
    /* The game's own choices. */
    choices() {
      const { tab: tab2, body } = this.shown;
      if (isInline(tab2)) {
        const el2 = body.querySelector(INLINE2.panel);
        this.panel = this.follow(this.panel, el2, CHOICES[tab2]);
        if (tab2 === "patrol" && !this.panel?.todo.length) this.route(el2);
      }
      const win2 = tab2 === "xeno" ? this.doc.querySelector(XENO.window) : tab2 === "genesis" ? this.doc.querySelector(GENESIS2.window) : null;
      this.window = win2 && this.follow(this.window, win2, [tab2 === "xeno" ? DIG : RETREAT]);
    }
    follow(w, el2, choices) {
      const { set } = this.store.kept;
      if (w?.el !== el2) w = { el: el2, since: Date.now(), choices, last: {}, todo: choices.filter((c) => set[c.key] !== void 0).map((c) => ({ c, want: set[c.key], pressed: false })) };
      while (w.todo.length) {
        const [t] = w.todo;
        if (read(el2, t.c) !== t.want) {
          if (!t.pressed) t.pressed = press(el2, t.c, t.want);
          if (read(el2, t.c) !== t.want) {
            if (Date.now() - w.since < CHOOSE_MS) {
              this.busy = true;
              return w;
            }
          }
        }
        w.todo.shift();
      }
      const now = {};
      for (const c of choices) {
        const v = read(el2, c);
        if (v) now[c.key] = v;
      }
      const was = JSON.stringify(w.last);
      if (JSON.stringify(now) === was) return w;
      if (was !== "{}") {
        this.store.change((k2) => {
          Object.assign(k2.set, now);
        });
        this.said = "";
      }
      w.last = now;
      return w;
    }
    route(el2) {
      const here = this.d.game.planet() ?? 0;
      const list5 = routeList(el2, this.ids(), here);
      if (!list5) {
        this.routeWas = void 0;
        return;
      }
      const was = this.routeWas;
      this.routeWas = list5.now;
      if (list5.now) {
        if (was !== void 0 && was !== list5.now) this.store.change((k2) => {
          k2.route = list5.now;
        });
        return;
      }
      const want = this.store.kept.route;
      if (want && want !== here && !this.routed.has(here)) {
        this.routed.add(here);
        list5.choose(want);
        this.busy = true;
      }
    }
    ids() {
      return new Set(this.d.game.planets().map((p) => p.id));
    }
    /* What the player does. */
    onClick = (e) => {
      const at3 = e.target;
      if (e.isTrusted && this.panel?.el.contains(at3) && at3.closest("button")) this.panel.todo = [];
      if (!this.shown) return;
      for (const { row: row4 } of this.lists.values()) if (row4.button.contains(at3)) {
        const p = this.fromOf(row4);
        if (p) this.opens(row4.target, p.id);
      }
      if (!this.shown.bar.root.contains(at3)) this.soon();
    };
    soon() {
      if (this.timer !== null) this.d.win.clearTimeout(this.timer);
      this.timer = this.d.win.setTimeout(() => {
        this.timer = null;
        this.check();
      }, 30);
    }
    setFrom(v) {
      const { tab: tab2 } = this.shown;
      const from = v === NEAR ? NEAR : Number(v);
      this.store.change((k2) => {
        k2.from[tab2] = from;
      });
      this.own.clear();
      this.said = "";
      if (isInline(tab2) && from !== NEAR && from !== this.d.game.planet()) this.goTo(from);
      this.check();
    }
    setTemplate(to, v) {
      this.said = "";
      if (to) this.d.templates.choose(to, Number(v) || null);
      this.check();
    }
    /** Presses the game's own button, which keeps whether the leader comes. The game lets go of it after a launch and on another planet. */
    setLeader(on) {
      const el2 = this.shown.body.querySelector(INLINE2.panel);
      if (!el2 || this.sending || this.d.blocked()) return this.check();
      leader(el2)?.set(on);
      this.said = "";
      this.soon();
    }
    launch() {
      const { tab: tab2, body } = this.shown;
      if (tab2 === "xeno") {
        const s = site(body);
        const from = this.digFrom();
        if (!s?.button || s.button.disabled || !from) return;
        this.opens(s.target, from.id);
        pressIt(s.button);
        return this.check();
      }
      const el2 = body.querySelector(INLINE2.panel);
      const b = el2 && sendButton(el2);
      const here = this.d.game.planet();
      if (el2 && tab2 === "expeditions" && this.shown.bar.ticked !== (leader(el2)?.on ?? false)) return this.check();
      if (!b || b.disabled || this.sending || !isInline(tab2) || this.d.templates.form(el2)?.arriving) return;
      if (tab2 === "patrol" && this.panel?.last.coverage === "route") {
        const r = routeList(el2, this.ids(), here ?? 0);
        if (r && !r.now) return;
      }
      const path = tab2 === "patrol" ? "fleet/patrol" : "fleet/expedition";
      if (!this.d.game.may(path, true)) return;
      const is = this.d.notes.start();
      if (!is) return;
      const to = tab2 === "expeditions" ? expedition(this.panel?.last ?? {}) : "";
      const name = here ? this.d.game.planetName(here) : "";
      const by = { path, is, id: null, yes: false, says: "", text: tab2 === "patrol" ? `Patrol launched${name ? ` from ${name}` : ""}` : `Expedition launched${to ? ` to ${to}` : ""}` };
      this.shots.push(by);
      if (here) this.store.change((k2) => {
        k2.from[tab2] = here;
      });
      this.sending = { at: Date.now(), used: capacity(el2)?.used ?? 0, said: refusal2(el2), by };
      this.said = "";
      pressIt(b);
      this.check();
    }
    /** The game's page sends something. The first to our address after the click is ours, and so is the one it repeats by itself. */
    went(path, id2) {
      this.shots = this.shots.filter((s2) => s2.id !== null || s2.is.open);
      const s = this.shots.find((x) => x.id === null && x.path === path);
      if (s) s.id = id2;
    }
    wrote(id2) {
      this.answered(id2, (s) => {
        s.yes = true;
        s.is.ok(s.text);
      });
    }
    lost(id2) {
      this.answered(id2, (s) => {
        s.says = LOST;
        s.is.no(LOST);
      });
    }
    refused(id2, status, body) {
      const s = this.shots.find((x) => x.id === id2);
      if (s && asksFirst(body)) {
        s.id = null;
        s.is.wait();
        this.asked(s, 0);
        return;
      }
      const r = refusal(status, body, "");
      if (!r.ok) this.answered(id2, (x) => {
        x.says = status >= 500 ? FAULT : "";
        x.is.no(x.says || r.message.trim());
      });
    }
    /** On whatever page the player is: as long as the game's question is open there is time, and once it is closed without a request nothing was launched. */
    asked(s, gone) {
      this.d.win.setTimeout(() => {
        if (s.id !== null || !s.is.open) return;
        const there = !!this.doc.querySelector(QUESTION);
        if (there) s.is.wait();
        const next = there ? 1 : gone && gone + 1;
        if (next < 4) return this.asked(s, next);
        this.forget(s);
        s.is.no(NOTHING2);
      }, 500);
    }
    forget(s) {
      this.shots = this.shots.filter((x) => x !== s);
    }
    answered(id2, fn) {
      const s = this.shots.find((x) => x.id === id2);
      if (!s) return;
      this.forget(s);
      fn(s);
    }
    /** The game answered, or it takes too long to wait for. */
    sent() {
      const s = this.sending;
      const el2 = s && this.shown.body.querySelector(INLINE2.panel);
      if (!s) return;
      const { by } = s;
      const past = Date.now() - s.at;
      const now = el2 ? refusal2(el2) : "";
      if (!now) s.said = "";
      if (!s.sent && (by.yes || el2 && (capacity(el2)?.used ?? s.used) > s.used)) s.sent = Date.now();
      if (!s.sent && el2) {
        const over = now && now !== s.said || past > SENDING_MS && (!sendButton(el2)?.disabled || !total2(this.form(el2)?.picked ?? {}));
        if (by.is.open ? by.id !== null || !over : !over && past <= SEND_MS) {
          this.busy = true;
          return;
        }
        if (by.is.open) {
          this.forget(by);
          by.is.no(now || NOTHING2);
        }
      }
      if (s.sent && Date.now() - s.sent < REST_MS) {
        this.busy = true;
        return;
      }
      this.sending = null;
      this.said = s.sent || !now ? "" : by.says || now;
    }
    /* The game's windows. */
    opens(target, planet) {
      this.opening = { target, planet, at: Date.now(), set: 0 };
    }
    /** The window that opens after a press gets the planet the row or the bar says. Once: after that it is the player's. */
    open() {
      const o = this.opening;
      if (!o) return;
      if (Date.now() - (o.set || o.at) > OPEN_MS) {
        this.opening = null;
        return;
      }
      this.busy = true;
      if (o.set) return;
      const f = this.forms().find((x) => x.target === o.target && !x.el.matches(INLINE2.panel));
      if (!f) return;
      o.set = Date.now();
      if (f.source === String(o.planet) || !this.d.game.may(`planets/${o.planet}/fleet`)) return;
      this.before = { target: f.target, planet: o.planet, at: Date.now(), ships: homeOf(f.home) };
      f.setSource?.(o.planet);
    }
    forms() {
      return findForms(this.doc, { camp: (id2) => this.d.game.campTier(id2), planet: () => this.d.game.planet() });
    }
    form(el2) {
      return this.d.templates.form(el2)?.form ?? this.forms().find((f) => f.el === el2) ?? null;
    }
    /* Planets and templates. */
    planetPick(value, planets, to, near) {
      return { name: "Launch from", value, options: [...near === null ? [] : [[NEAR, near]], ...planets.map((p) => [String(p.id), label(p, to)])] };
    }
    /** null while the Templates module is off. `now`: what is in the form already. */
    templatePick(to, now) {
      const { templates } = this.d;
      if (!templates.isOn || !to) return null;
      const list5 = templates.list(to);
      const t = now === void 0 ? templates.best(to) : now;
      return { name: "Template", value: list5.length ? String(t?.id ?? 0) : "", tip: t ? templates.tip(t) : void 0, options: list5.length ? [...list5.map((x) => [String(x.id), x.name]), ["0", "No template"]] : [["", `None for ${targetOf(to).name} yet`]] };
    }
    /** How well each planet can send it, by the counts that are here already. */
    fit(target) {
      const want = this.d.templates.isOn ? this.d.templates.best(target)?.ships : void 0;
      const places2 = want && this.d.hub.store.data("ships");
      if (!want || !places2) return () => 2;
      return (p) => {
        const at3 = places2.find((x) => x.kind === "planet" && x.id === p.id);
        const home = {};
        for (const s of at3?.ships ?? []) home[s.key] = (home[s.key] ?? 0) + s.qty;
        return covers(at3 ? home : {}, want);
      };
    }
    near(row4) {
      return nearest(allowed(this.d.game.planets(), row4.dead), row4.spot, this.d.game.planet(), this.fit(row4.target));
    }
    /** What the row's list says: its own choice, else the tab's, else the nearest. */
    choiceOf(row4) {
      const can = allowed(this.d.game.planets(), row4.dead);
      const v = this.own.get(row4.key) ?? this.store.kept.from[this.shown.tab] ?? NEAR;
      return v === NEAR || can.some((p) => p.id === v) ? v : NEAR;
    }
    fromOf(row4) {
      const v = this.choiceOf(row4);
      return v === NEAR ? this.near(row4) : this.d.game.planets().find((p) => p.id === v) ?? null;
    }
    digFrom() {
      const all = this.d.game.planets();
      return all.find((p) => p.id === this.store.kept.from.xeno) ?? all.find((p) => p.id === this.d.game.planet()) ?? all[0] ?? null;
    }
    /** What the tab's own template list is for. */
    target() {
      const { tab: tab2, body } = this.shown;
      if (tab2 === "xeno") return site(body)?.target ?? null;
      const el2 = isInline(tab2) && body.querySelector(INLINE2.panel);
      return el2 ? this.form(el2)?.target ?? null : null;
    }
    /* Drawing. */
    draw() {
      if (!this.shown || !this.shown.bar.root.isConnected) return;
      const { tab: tab2, bar, body } = this.shown;
      bar.draw(isInline(tab2) ? this.inline(tab2, body) : tab2 === "xeno" ? this.dig(body) : this.listed(tab2, body));
    }
    slots() {
      const s = slotsNow(this.d.hub.store.data("missions"), this.d.game.missions(), this.d.hub.serverNow());
      return s ? [{ name: "Fleet slots", ...s, next: 0, tight: s.used >= s.total }] : [];
    }
    name = (key2) => this.d.game.text(`entities:ships.${key2}`, words(key2));
    inline(tab2, body) {
      const { game, templates } = this.d;
      const el2 = body.querySelector(INLINE2.panel);
      const known2 = templates.form(el2);
      const form = known2?.form ?? this.form(el2);
      const set = this.panel?.last ?? {};
      const planets = game.planets();
      const here = game.planet();
      const picked = form?.picked ?? {};
      const cap = capacity(el2);
      const button = sendButton(el2);
      const list5 = tab2 === "patrol" && set.coverage === "route" ? routeList(el2, this.ids(), here ?? 0) : null;
      const lost2 = !!list5 && !list5.now;
      const to = list5?.now ? planets.find((p) => p.id === list5.now)?.name : "";
      const hunts = set.mode === "hunt" && !!el2.querySelector(INLINE2.hunt) && !el2.querySelector(INLINE2.hunted);
      const n = total2(picked);
      const lead = leader(el2);
      const no2 = lead?.no ? away(lead.no, this.d.hub.serverNow(), span) : "";
      let note = "";
      if (this.sending) note = "";
      else if (this.said) note = this.said;
      else if (button && (button.disabled || lost2) && !known2?.busy) {
        note = why({ tab: tab2, set, picked, used: cap?.used ?? 0, total: cap?.total ?? 0, cost: cap?.cost ?? 1, route: list5 && !list5.now ? "planet" : set.coverage === "route" && hunts ? "system" : null, says: (el2.querySelector(INLINE2.says)?.textContent ?? "").trim(), back: this.back() }, this.name);
      }
      return {
        tab: tab2,
        note,
        tip: Object.entries(picked).filter(([, q]) => q > 0).map(([k2, q]) => `${q.toLocaleString("en-US")} ${this.name(k2)}`).join("\n"),
        title: tab2 === "expeditions" ? expedition(set) || "Expedition" : [...[set.mode, set.coverage].filter(Boolean).map((x) => words(x)), set.hours && `${set.hours}h`].filter(Boolean).join(", ") || "Patrol",
        sub: n ? `${n.toLocaleString("en-US")} ${n === 1 ? "ship" : "ships"}${lead?.on ? " and the leader" : ""} from ${game.planetName(here ?? 0)}${to ? ` to ${to}` : ""}` : "No ships picked",
        counts: cap ? [{ name: tab2 === "expeditions" ? "Expeditions out" : "Patrols out", used: cap.used, total: cap.total, next: cap.used + cap.cost <= cap.total ? cap.cost : 0, tight: cap.used + cap.cost > cap.total }] : [],
        planet: this.planetPick(String(here ?? ""), planets, null, null),
        template: this.templatePick(form?.target ?? null, known2?.busy ? void 0 : known2?.template ?? null),
        // Not on Patrol: it keeps the leader away for hours and brings nothing.
        leader: tab2 === "expeditions" && lead ? { on: lead.on, no: no2, off: !!no2 || !!this.sending } : null,
        button: button && { text: this.sending ? this.sending.sent ? "Sent" : "Sending…" : "Launch", off: this.sending || this.d.notes.resting || known2?.arriving ? true : button.disabled || lost2 ? note || true : false }
      };
    }
    /** When the next expedition is home, if one is on its way. */
    back() {
      const home = (this.d.game.missions()?.list ?? []).filter((m) => m.missionType === "expedition").map((m) => Date.parse(m.returnArrivesAt)).filter((t) => t > this.d.hub.serverNow());
      return home.length ? `Next back in ${span(Math.round((Math.min(...home) - this.d.hub.serverNow()) / 1e3))}.` : "";
    }
    dig(body) {
      const s = site(body);
      const from = this.digFrom();
      const c = s ? null : clues(body);
      const live = s?.live || !!body.querySelector(`${XENO.site} ${XENO.dig}:disabled`);
      return {
        tab: "xeno",
        tip: "",
        title: s ? `${targetOf(s.target).name} dig` : "No dig site yet",
        sub: s ? [s.name, s.main ? "main entrance" : "side entrance", this.store.kept.set.dig ?? "careful"].filter(Boolean).join(", ") : c ? `${c.need} clues reveal one. You have ${c.have}.` : "",
        counts: [...s ? [{ name: "Digs out", used: live ? 1 : 0, total: 1, next: live ? 0 : 1, tight: live }] : [], ...this.slots()],
        planet: this.planetPick(String(from?.id ?? ""), this.d.game.planets(), s?.spot ?? null, null),
        template: this.templatePick(s?.target ?? null),
        button: { text: "Send dig", off: s ? live ? "One dig is under way." : !s.button : "No dig site yet." },
        note: live ? "One dig is under way." : ""
      };
    }
    listed(tab2, body) {
      const all = rows(body, tab2, this.d.game);
      this.drawRows(all);
      const [one2, more] = WORD[tab2];
      return {
        tab: tab2,
        tip: "",
        note: "",
        button: null,
        template: null,
        title: all.length ? `${all.length} ${all.length === 1 ? one2 : more}` : `No ${more}`,
        sub: kinds(all.map((r) => targetOf(r.target).name)),
        counts: this.slots(),
        planet: this.planetPick(String(this.store.kept.from[tab2] ?? NEAR), this.d.game.planets(), null, "Nearest planet")
      };
    }
    drawRows(all) {
      const planets = this.d.game.planets();
      const seen = /* @__PURE__ */ new Set();
      for (const row4 of all) {
        seen.add(row4.key);
        let l = this.lists.get(row4.key);
        if (l && l.el !== row4.el) {
          this.drop(l);
          l = void 0;
        }
        if (!l) {
          const made2 = { el: row4.el, row: row4, lists: new RowLists(this.doc, {
            planet: (v) => {
              this.own.set(made2.row.key, v === NEAR ? NEAR : Number(v));
              this.draw();
            },
            template: (v) => this.setTemplate(made2.row.target, v)
          }) };
          this.lists.set(row4.key, l = made2);
        }
        l.row = row4;
        const near = this.near(row4);
        l.lists.draw(targetOf(row4.target).name, this.planetPick(String(this.choiceOf(row4)), allowed(planets, row4.dead), row4.spot, near ? `Nearest: ${label(near, row4.spot)}` : "No planet in the Dead Zone"), this.templatePick(row4.target));
        row4.el.dataset.nlcPve = "";
        if (row4.before.previousElementSibling !== l.lists.root) row4.before.before(l.lists.root);
      }
      for (const [k2, l] of [...this.lists]) if (!seen.has(k2)) {
        this.drop(l);
        this.lists.delete(k2);
      }
    }
    drop(l) {
      l.lists.remove();
      delete l.el.dataset.nlcPve;
    }
  };

  // src/pve/relocate.ts
  var TYPED_MS2 = 350;
  var STAY_MS2 = 500;
  var SHOW_MS = 5e3;
  var LAST3 = "A move can’t be cancelled.";
  var Relocate = class {
    d;
    doc;
    send;
    /** Our last move, for the message about it. */
    shot = null;
    on = false;
    name = "";
    memory = readMemory(null);
    visit = null;
    /** The game's estimate could be read at least once. When the first one can't, the game has changed and its own form is used. */
    costsRead = false;
    changed = false;
    constructor(d) {
      this.d = d;
      this.doc = d.win.document;
      this.send = new Sender(d.win, d.game, d.maySend, "To use the game’s own Relocate, turn the PVE module off in Companion settings.");
      d.notes.onRested(() => {
        if (this.visit) this.draw(this.visit);
      });
    }
    load(who) {
      this.close();
      this.name = `belts:${who}`;
      this.memory = readMemory(this.d.saved.read(this.name));
    }
    otherTab(name) {
      if (this.name && name === this.name) this.memory = readMemory(this.d.saved.read(name));
    }
    apply(on) {
      if (on !== this.on) {
        this.on = on;
        if (on) this.doc.addEventListener("click", this.onClick, true);
        else {
          this.doc.removeEventListener("click", this.onClick, true);
          this.close();
        }
      }
      this.check();
    }
    stop() {
      this.apply(false);
    }
    /** The page or the data changed. */
    check() {
      if (!this.on || this.d.blocked()) return this.close();
      const known2 = this.d.hub.store.data("outposts");
      if (known2) this.change((m) => learn(m, known2));
      const page = this.doc.querySelector(OUTPOST.page);
      if (page) void this.d.game.ready();
      const v = this.visit;
      if (v && v.sending === null && (!page || (this.d.game.outpost(v.outpost)?.isRelocating ?? !this.d.game.outpost(v.outpost)))) this.close();
    }
    change(fn) {
      if (!this.name) return;
      const was = JSON.stringify(this.memory);
      fn(this.memory);
      if (JSON.stringify(this.memory) !== was) this.d.saved.write(this.name, { v: 1, ...this.memory });
    }
    onClick = (e) => {
      const b = e.target.closest?.(OUTPOST.button);
      if (!b || this.changed || this.d.blocked() || this.d.hub.player === null || !this.d.game.canRelocate) return;
      if (!this.isRelocate(b)) return;
      const id2 = Number(around(b).map(propsOf).find((p) => p.outpost && isFn(p.onRelocate))?.outpost.id);
      const outpost3 = id2 > 0 ? this.d.game.outpost(id2) : null;
      if (!outpost3 || outpost3.isRelocating || outpost3.isConstructing) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      this.open(outpost3);
    };
    /** Rename looks the same to the page, so the words decide. */
    isRelocate(b) {
      return b.textContent.trim() === this.d.game.text("mining:outpost.relocate", "Relocate").trim();
    }
    /** Our list can't work with what the game says now. */
    giveBack() {
      this.changed = true;
      this.close();
      const b = [...this.doc.querySelectorAll(OUTPOST.button)].find((x) => this.isRelocate(x));
      if (b) pressIt(b);
    }
    open(o) {
      this.close();
      const id2 = Number(o.id);
      const dialog = new Dialog(this.doc, `Relocate ${o.name ?? ""}`.trim());
      const view = new BeltList(this.doc, {
        kind: (k2) => {
          v.kind = k2;
          if (v.line?.again) v.line = null;
          this.draw(v);
          void this.ask(v);
        },
        other: (text) => this.typed(v, text),
        go: (belt) => void this.go(v, belt),
        close: () => dialog.leave(),
        again: () => {
          v.line = null;
          this.draw(v);
          void this.ask(v);
        }
      });
      const v = { outpost: id2, name: String(o.name ?? "").trim(), dialog, view, kind: startKind(o, this.memory.last[id2]?.kind), hydrogen: Math.floor(Number(o.hydrogen) || 0), from: null, belts: null, none: false, costs: /* @__PURE__ */ new Map(), other: null, typed: null, asking: false, sending: null, lost: false, line: null };
      this.visit = v;
      dialog.hold = () => v.sending !== null;
      dialog.closed = () => {
        this.visit = null;
        if (v.typed !== null) this.d.win.clearTimeout(v.typed);
        view.remove();
      };
      this.draw(v);
      dialog.open((box) => box.append(view.root));
      void this.read(v, o);
    }
    close() {
      this.visit?.dialog.close();
    }
    async read(v, o) {
      const systems = await this.d.game.belts();
      if (this.visit !== v) return;
      v.none = !systems;
      v.belts = readBelts(systems ?? []);
      const home = Number(o.systemId) || 0;
      const listed = home ? systems?.find((s) => Number(s?.systemId) === home) : null;
      const was = this.memory.last[v.outpost];
      v.from = spotOf(o.systemX, o.systemY) ?? spotOf(listed?.systemX, listed?.systemY) ?? (home ? this.d.game.systemAt(home) : null) ?? spotOf(was?.x, was?.y);
      this.draw(v);
      void this.ask(v);
    }
    listed(v) {
      return listBelts(v.belts ?? [], v.kind, v.from, takenBelts(this.d.game.outposts(), this.d.game.missions()?.list ?? [], this.memory.used, Date.now()));
    }
    typed(v, text) {
      if (v.typed !== null) this.d.win.clearTimeout(v.typed);
      v.other = null;
      this.draw(v);
      const n = /^\d{1,12}$/.test(text.trim()) ? Number(text) : 0;
      v.typed = n > 0 ? this.d.win.setTimeout(() => {
        v.typed = null;
        v.other = n;
        if (v.line?.again) v.line = null;
        this.draw(v);
        void this.ask(v);
      }, TYPED_MS2) : null;
    }
    /** Fills in the rows from the top, one question at a time. A field ID that was typed goes first. */
    async ask(v) {
      if (v.asking) return;
      v.asking = true;
      while (this.visit === v && v.sending === null && !v.lost && !v.line?.again) {
        const next = [v.other, ...this.listed(v).map((b) => b.id)].find((id2) => id2 !== null && !v.costs.has(id2));
        if (next === void 0 || next === null) break;
        const a = await this.d.game.moveCost(v.outpost, next);
        if (this.visit !== v) return;
        const cost = a.ok ? readCost(a.data) : null;
        if (cost) this.costsRead = true;
        else if (a.ok && !this.costsRead) return this.giveBack();
        if (!a.ok && a.stop) {
          if (!v.lost) v.line = { text: a.message, again: true };
        } else v.costs.set(next, cost ?? (a.ok ? "The game didn’t say what this costs." : a.message));
        if (cost?.have != null) v.hydrogen = cost.have;
        this.draw(v);
      }
      v.asking = false;
    }
    /** One click, one move. A refusal is shown in the row, and that row can't be pressed again. */
    async go(v, belt) {
      const cost = v.costs.get(belt);
      if (this.visit !== v || v.sending !== null || v.lost || !cost || typeof cost === "string" || !cost.enough) return;
      const shot = this.d.notes.start();
      if (!shot) return;
      v.sending = belt;
      v.line = null;
      const to = v.belts?.find((b) => b.id === belt)?.name || cost.name;
      this.draw(v);
      const stay = this.wait(STAY_MS2);
      const { game } = this.d;
      const gone = () => {
        shot.ok(`${v.name || "The outpost"} is on its way${to ? ` to ${to}` : ""}`);
        this.change((m) => {
          m.used = [...m.used.filter(([id2, t]) => id2 !== belt && takenBelts([], [], [[id2, t]], Date.now()).size), [belt, Date.now()]];
        });
      };
      this.shot = shot;
      const r = await this.send.send(`outposts/${v.outpost}/relocate`, { targetFieldId: belt }, (after) => {
        if (after.ok) gone();
        else if (after.status && after.status < 500) shot.no(after.message);
        void game.movedAgain();
      });
      if (r.ok) {
        gone();
        await Promise.all([stay, Promise.race([game.movedAgain(), this.wait(SHOW_MS)])]);
        if (this.visit === v) this.close();
        return;
      }
      v.lost = r.code !== NOT_SENT && (!r.status || r.status >= 500);
      const says = v.lost && r.status ? FAULT : r.message;
      shot.no(says);
      if (r.code === NOT_SENT || v.lost) v.line = { text: says, again: false };
      else v.costs.set(belt, r.message);
      v.sending = null;
      if (v.lost) void game.movedAgain().then(() => this.check());
      if (this.visit !== v) return;
      this.draw(v);
      void this.ask(v);
    }
    /** The game asks the player something before it moves the outpost. */
    refused(path, body) {
      if (!this.shot?.open || !/^outposts\/\d+\/relocate$/.test(path) || !asksFirst(body)) return;
      this.shot.wait();
      this.send.wait();
    }
    wait(ms) {
      return new Promise((done) => {
        this.d.win.setTimeout(done, ms);
      });
    }
    draw(v) {
      const row4 = (id2, b) => {
        const c = id2 === null ? void 0 : v.costs.get(id2);
        const cost = c && typeof c !== "string" ? c : null;
        return { id: id2, name: b?.name ?? cost?.name ?? "", far: cost?.far ?? b?.far ?? null, richness: b?.richness ?? null, left: b?.left ?? null, cost, says: typeof c === "string" ? c : "", wait: id2 !== null && c === void 0 && !v.lost && !v.line?.again, sending: id2 !== null && v.sending === id2, off: !cost?.enough || v.sending !== null || v.lost || this.d.notes.resting };
      };
      v.view.draw({
        kind: v.kind,
        hydrogen: v.hydrogen,
        rows: this.listed(v).map((b) => row4(b.id, b)),
        other: row4(v.other, null),
        note: !v.belts ? "Loading the belts…" : v.none ? "The game gave no list of belts. Close this and try again in a minute, or type a field ID." : "No full belts of this kind in Dead Space right now.",
        line: v.line
      });
    }
  };
  var BeltList = class extends Sheet {
    kind;
    have;
    body;
    rows = /* @__PURE__ */ new Map();
    otherAt;
    otherName;
    otherWas = "";
    lineAt;
    act;
    constructor(doc2, act) {
      super(doc2, () => 0, []);
      this.act = act;
      this.root.classList.add("nlc-rl");
      this.kind = h(doc2, "select", "f", { "data-k": "kind", change: () => act.kind(this.kind.value) }, ...KINDS4.map(([v, text]) => h(doc2, "option", "", { value: v }, text)));
      this.have = h(doc2, "b", "", {});
      this.body = h(doc2, "tbody", "", {});
      this.otherName = h(doc2, "span", "sub", {});
      const id2 = h(doc2, "input", "f", { inputmode: "numeric", autocomplete: "off", placeholder: "Field ID", "aria-label": "Field ID of another belt", input: () => act.other(id2.value), keydown: (e) => {
        if (e.key === "Escape") act.close();
      } });
      this.otherAt = h(doc2, "tr", "row id", {}, h(doc2, "td", "l", { colspan: 4 }, h(doc2, "label", "", {}, "Other belt ", id2), this.otherName));
      this.root.append(
        h(doc2, "div", "top", {}, h(doc2, "label", "", {}, "Resource ", this.kind), h(doc2, "span", "", {}, "Hydrogen in this outpost ", this.have)),
        h(doc2, "div", "t-scroll", {}, h(
          doc2,
          "table",
          "",
          {},
          h(doc2, "thead", "", {}, h(doc2, "tr", "", {}, ...["Belt", "Distance", "Richness", "Resources", "Hydrogen", "Travel", ""].map((t, i) => h(doc2, "th", i ? i < 4 ? "w" : "" : "l", { scope: t ? "col" : void 0 }, t)))),
          this.body,
          h(doc2, "tbody", "", {}, this.otherAt)
        )),
        this.lineAt = h(doc2, "div", "line", { role: "status" })
      );
    }
    draw(s) {
      if (this.kind.value !== s.kind) this.kind.value = s.kind;
      this.have.textContent = full(s.hydrogen);
      const { doc: doc2 } = this;
      for (const id2 of this.rows.keys()) if (!s.rows.some((r) => r.id === id2)) this.rows.delete(id2);
      const list5 = s.rows.map((r) => {
        const known2 = this.rows.get(r.id) ?? { at: h(doc2, "tr", "row", {}), was: "" };
        this.rows.set(r.id, known2);
        const now = JSON.stringify(r);
        if (known2.was === now) return known2.at;
        known2.was = now;
        this.fill(known2.at, 0, [
          h(doc2, "td", "l name", { title: r.name }, h(doc2, "span", "", {}, r.name), h(doc2, "small", "", {}, r.far === null ? "" : ly(r.far), this.rich(r), short(r.left))),
          h(doc2, "td", "w", {}, r.far === null ? "—" : ly(r.far)),
          h(doc2, "td", "w", {}, this.rich(r)),
          h(doc2, "td", "w", {}, full(r.left)),
          ...this.end(r)
        ]);
        return known2.at;
      });
      const shown = list5.length ? list5 : [h(doc2, "tr", "", {}, h(doc2, "td", "none", { colspan: 7, role: "status" }, s.note))];
      if (shown.length !== this.body.children.length || shown.some((r, i) => this.body.children[i] !== r)) {
        this.placed(s.rows.map((r) => r.id).join());
        this.body.replaceChildren(...shown);
      }
      const line = JSON.stringify(s.line);
      if (line !== this.lineAt.dataset.was) {
        this.lineAt.dataset.was = line;
        this.lineAt.replaceChildren(...s.line ? [s.line.text, ...s.line.again ? [this.button("q2", "again", "Ask again", () => this.act.again())] : []] : []);
      }
      const o = JSON.stringify(s.other);
      if (o === this.otherWas) return;
      this.otherWas = o;
      this.otherName.textContent = [s.other.name, s.other.far === null ? "" : ly(s.other.far)].filter(Boolean).join(", ");
      this.fill(this.otherAt, 1, this.end(s.other));
    }
    /** Puts new cells in a row, but keeps its button when only the rest changed, so a click that is under way still counts. */
    fill(row4, from, cells) {
      const old = [...row4.children].slice(from);
      const button = old.at(-1);
      const next = cells.at(-1);
      const same2 = !!button && button.isEqualNode(next);
      const focus = !same2 && !!button?.contains(this.doc.activeElement);
      for (const c of old) if (!same2 || c !== button) c.remove();
      if (same2) for (const c of cells.slice(0, -1)) button.before(c);
      else row4.append(...cells);
      if (focus) next.querySelector("button").focus({ preventScroll: true });
    }
    /** Greener is richer. */
    rich(r) {
      const pill2 = h(this.doc, "span", "rich", {}, `×${r.richness.toFixed(2)}`);
      pill2.style.setProperty("--g", `${green(r.richness)}%`);
      return pill2;
    }
    end(r) {
      const { doc: doc2 } = this;
      const cell = (cls, ...k2) => h(doc2, "td", cls, {}, ...k2);
      const b = this.button("", "go", r.sending ? "Sending…" : "Relocate", () => this.act.go(r.id), r.off);
      if (!r.off) b.dataset.tip = LAST3;
      const last = h(doc2, "td", "do", {}, b);
      if (r.says) return [h(doc2, "td", "says short", { colspan: 2, role: "status" }, h(doc2, "span", "", { "data-tip": r.says }, r.says)), last];
      if (!r.cost) return [cell("dim", r.wait ? "…" : ""), cell("dim", r.wait ? "…" : ""), last];
      return [cell(r.cost.enough ? "" : "short", full(r.cost.hydrogen)), cell("", span(r.cost.seconds)), last];
    }
  };

  // src/pve/surveys.ts
  var SHIP = "probe";
  var LOOK_MS5 = 2e3;
  var SOON_MS2 = 1e3;
  var CHOSEN_MS2 = 400;
  var RECENT_MS2 = 3e4;
  var EMPTY_MS = 12e4;
  var RETRY_MS2 = 3e4;
  var Surveys = class {
    d;
    doc;
    send;
    on = false;
    name = "";
    kept = null;
    shown = null;
    linked = false;
    /** Another player, or the module was turned off and on: an answer for the time before no longer counts. */
    run = 0;
    look = null;
    held = new Held();
    /** Surveys the game hasn't answered, however long it takes. */
    open = /* @__PURE__ */ new Set();
    shot = null;
    /** By planet: Probes that were sent and aren't missing from the game's list yet, that list, and when it was last asked for. */
    spent = /* @__PURE__ */ new Map();
    lists = /* @__PURE__ */ new Map();
    shipsAsked = /* @__PURE__ */ new Map();
    fleetsAsked = 0;
    /** What has to be read again, when, and since when. */
    need = { fleets: 0, cooldowns: 0, ships: 0 };
    soon = null;
    busy = false;
    fails = 0;
    chosen = null;
    /** The fleets to and from the survey planet at the last look. */
    traffic = "";
    map = null;
    cool = null;
    constructor(d) {
      this.d = d;
      this.doc = d.win.document;
      this.send = new Sender(d.win, d.game, (path) => this.on && !d.blocked() && d.maySend(path), "Open the system in Galaxy and use the game’s own Survey.");
      d.notes.onRested(() => this.draw());
    }
    load(who) {
      this.hide();
      this.run++;
      this.held.clear();
      this.open.clear();
      this.lists.clear();
      this.spent.clear();
      this.shipsAsked.clear();
      this.fleetsAsked = 0;
      this.need = { fleets: 0, cooldowns: 0, ships: 0 };
      this.map = this.cool = null;
      this.name = `surveys:${who}`;
      this.kept = this.saved();
      this.check();
    }
    saved() {
      const v = this.d.saved.read(this.name)?.from;
      return Number.isInteger(v) && v > 0 ? v : null;
    }
    otherTab(name) {
      if (this.name && name === this.name) this.kept = this.saved();
    }
    apply(on) {
      if (on !== this.on) for (const e of ["focus", "visibilitychange"]) (on ? this.d.win.addEventListener : this.d.win.removeEventListener).call(this.d.win, e, this.back);
      this.on = on;
      this.check();
    }
    /** The player comes back to the page, perhaps after sending Probes from another tab. */
    back = () => {
      if (this.shown && this.inView && this.age(this.shown.planet) > RECENT_MS2) {
        this.wants("ships");
        this.plan();
      }
    };
    get inView() {
      return this.doc.visibilityState === "visible";
    }
    age(planet) {
      return Date.now() - (this.shipsAsked.get(planet) ?? 0);
    }
    stop() {
      this.apply(false);
    }
    /** The page or the data changed, or a moment passed. */
    check() {
      this.place();
      if (this.look !== null) this.d.win.clearTimeout(this.look);
      this.look = this.shown ? this.d.win.setTimeout(() => {
        this.look = null;
        this.check();
      }, LOOK_MS5) : null;
      if (!this.shown) return;
      this.sync();
      this.draw();
      this.plan();
    }
    place() {
      const { d } = this;
      const tab2 = this.on && !d.blocked() && this.name && d.hub.player !== null ? this.doc.querySelector(SURVEYS.tab) : null;
      if (!tab2) return this.hide();
      if (!this.linked) {
        this.linked = true;
        void d.game.ready().then(() => this.check());
      }
      const planets = d.game.planets();
      if (!d.game.canSurvey || !planets.length) return this.hide();
      if (!this.shown) {
        const has4 = (id2) => planets.some((p) => p.id === id2);
        const now = d.game.planet();
        const view = new SurveyTable(this.doc, { planet: (id2) => this.choose(id2), go: (t) => void this.launch(t), open: (id2) => void go(d.win, { path: `/galaxy?system=${id2}` }), again: () => void this.begin() });
        this.shown = { view, planet: has4(this.kept) ? this.kept : has4(now) ? now : planets[0].id, ready: false, failed: false, asking: false };
        void this.begin();
      }
      if (tab2.nextElementSibling !== this.shown.view.root) tab2.after(this.shown.view.root);
    }
    hide() {
      for (const t of [this.soon, this.chosen]) if (t !== null) this.d.win.clearTimeout(t);
      this.soon = this.chosen = null;
      this.traffic = "";
      this.shown?.view.remove();
      this.shown = null;
    }
    choose(id2) {
      const v = this.shown;
      if (!v || !this.d.game.planets().some((p) => p.id === id2)) return;
      v.planet = this.kept = id2;
      if (v.ready) v.failed = false;
      this.d.saved.write(this.name, { v: 1, from: id2 });
      this.traffic = "";
      this.draw();
      if (this.chosen !== null) this.d.win.clearTimeout(this.chosen);
      this.chosen = this.d.win.setTimeout(() => {
        this.chosen = null;
        if (this.age(id2) < RECENT_MS2 && this.probes(id2) !== null) return;
        void this.readShips(id2).then((ok) => {
          if (this.shown === v && v.planet === id2 && !ok) v.failed = !v.ready || this.probes(id2) === null;
          this.draw();
        });
      }, CHOSEN_MS2);
    }
    /* Reading. */
    /** What the tab needs that the game's own Fleet page doesn't read. */
    async begin() {
      const v = this.shown;
      if (!v || v.asking) return;
      v.asking = true;
      v.failed = false;
      this.draw();
      const [map, cooldowns, fleets] = await Promise.all([this.d.game.readMap(), this.readCooldowns(), this.fleets(), this.readShips(v.planet)]);
      v.asking = false;
      if (this.shown !== v) return;
      v.ready ||= map && cooldowns && fleets;
      v.failed = !v.ready || this.probes(v.planet) === null;
      this.check();
    }
    /** The game's own read when the page loads can be answered with a copy from before a survey that was just sent. So the first time it is read afresh; after that the game keeps it up to date. */
    async fleets() {
      return this.fleetsAsked > 0 && !!this.d.game.missions() || this.readFleets();
    }
    async readFleets() {
      const { run } = this;
      const asked2 = Date.now();
      if (!await this.d.game.readFleets() || run !== this.run) return false;
      this.fleetsAsked = asked2;
      if (this.need.fleets <= asked2) this.need.fleets = 0;
      return true;
    }
    async readCooldowns() {
      const { run } = this;
      const asked2 = Date.now();
      if (!await this.d.game.readCooldowns() || run !== this.run) return false;
      this.held.cooldowns(asked2);
      if (this.need.cooldowns <= asked2) this.need.cooldowns = 0;
      return true;
    }
    async readShips(planet) {
      const { run } = this;
      const asked2 = Date.now();
      if (!await this.d.game.readShips(planet) || run !== this.run) return false;
      this.shipsAsked.set(planet, asked2);
      this.spent.set(planet, (this.spent.get(planet) ?? []).filter((p) => p.at > asked2));
      this.lists.set(planet, this.d.game.shipAt(planet, SHIP)?.list);
      if (this.need.ships <= asked2) this.need.ships = 0;
      return true;
    }
    wants(...what) {
      for (const w of what) this.need[w] = Date.now();
    }
    /** Compares the game's list of fleets with the one before. A survey that ended brings a cooldown and its Probe. */
    sync() {
      const list5 = this.d.game.missions()?.list;
      const v = this.shown;
      if (list5 && v) {
        const traffic = `${v.planet}:${atPlanet(list5, v.planet)}`;
        if (this.traffic && traffic !== this.traffic) this.wants("ships");
        this.traffic = traffic;
        const n = this.probes(v.planet);
        if (v.ready && this.chosen === null && !v.asking && (n === null ? !v.failed : n === 0 && this.inView && this.age(v.planet) > EMPTY_MS) && !this.need.ships) this.wants("ships");
      }
      if (list5 && this.held.fleets(surveyed(list5), this.fleetsAsked, Date.now()) && !this.need.cooldowns) this.wants("cooldowns", "ships");
    }
    /** Sets the time for the next read, if one is needed. `anew`: something was just sent, so it waits a little longer. */
    plan(anew = false) {
      if (!this.shown?.ready || this.busy || !(this.need.fleets || this.need.cooldowns || this.need.ships)) return;
      if (this.soon !== null) {
        if (!anew) return;
        this.d.win.clearTimeout(this.soon);
      }
      if (anew) this.fails = 0;
      this.soon = this.d.win.setTimeout(() => {
        this.soon = null;
        void this.catchUp();
      }, this.fails ? RETRY_MS2 * 2 ** Math.min(4, this.fails - 1) : SOON_MS2);
    }
    async catchUp() {
      const v = this.shown;
      if (!v || this.busy) return;
      this.busy = true;
      let ok = true;
      if (this.need.fleets) {
        ok = await this.readFleets();
        this.sync();
      }
      if (this.need.cooldowns) ok = await this.readCooldowns() && ok;
      if (this.need.ships) ok = await this.readShips(v.planet) && ok;
      this.busy = false;
      this.fails = ok ? 0 : this.fails + 1;
      this.check();
    }
    /* What the table shows. */
    planet(id2) {
      return this.d.game.planets().find((p) => p.id === id2) ?? null;
    }
    probes(planet) {
      const s = this.d.game.shipAt(planet, SHIP);
      if (!s) return null;
      if (this.lists.get(planet) !== s.list) {
        this.lists.set(planet, s.list);
        this.spent.set(planet, (this.spent.get(planet) ?? []).filter((p) => !p.answered));
      }
      return Math.max(0, s.n - (this.spent.get(planet) ?? []).length);
    }
    sorted(from) {
      const raw2 = this.d.game.map();
      if (!raw2) return [];
      if (this.map?.raw !== raw2) this.map = { raw: raw2, systems: readSystems(raw2), key: "", sorted: [] };
      const key2 = [from.id, from.x, from.y, from.dead].join();
      if (this.map.key !== key2) Object.assign(this.map, { key: key2, sorted: byDistance(this.map.systems, from) });
      return this.map.sorted;
    }
    targets(from) {
      const raw2 = this.d.game.cooldowns();
      if (this.cool?.raw !== raw2) this.cool = { raw: raw2, until: readCooldowns(raw2) };
      const { until: until3 } = this.cool;
      const now = this.d.hub.serverNow();
      const out2 = surveyed(this.d.game.missions()?.list ?? []);
      return nearestOf(this.sorted(from), (id2) => out2.has(id2) || this.open.has(id2) || this.held.has(id2) || (until3.get(id2) ?? 0) > now);
    }
    off(from) {
      const { game, hub } = this.d;
      const slots2 = slotsNow(hub.store.data("missions"), game.missions(), hub.serverNow());
      return whyNot({ planet: from.name, probes: this.probes(from.id), full: !!slots2 && slots2.used >= slots2.total, untaught: game.lacks("anomaly_scanning") });
    }
    draw() {
      const v = this.shown;
      const from = v && this.planet(v.planet);
      if (!v?.view.root.isConnected) return;
      if (!from) {
        this.hide();
        return;
      }
      const probes = this.probes(from.id);
      const failed2 = v.failed && !v.asking && (!v.ready || probes === null);
      const rows2 = v.ready && !failed2 ? this.targets(from) : [];
      v.view.draw({
        planets: this.d.game.planets().map((p) => [p.id, p.name]),
        planet: from.id,
        probes,
        rows: rows2,
        note: failed2 ? "The game didn’t answer." : !v.ready ? "Loading the systems…" : from.x === null || from.y === null ? `The game doesn’t say where ${from.name} is.` : "No system can be surveyed right now.",
        again: failed2,
        off: this.off(from) || this.d.notes.resting
      });
    }
    /** The game asks the player something before it takes the survey. */
    refused(path, body) {
      if (!this.shot?.open || path !== "fleet/survey" || !asksFirst(body)) return;
      this.shot.wait();
      this.send.wait();
    }
    /** One click, one survey. */
    async launch(t) {
      const v = this.shown;
      const from = v && this.planet(v.planet);
      const ship2 = from && this.d.game.shipAt(from.id, SHIP);
      if (!v?.ready || !from || !ship2?.id || !this.probes(from.id) || this.off(from) || this.held.has(t.id) || this.open.has(t.id)) return;
      const shot = this.d.notes.start(LIST_PAUSE_MS);
      if (!shot) return;
      this.shot = shot;
      const { run } = this;
      const probe = { at: Date.now(), answered: false };
      this.held.add(t.id, probe.at);
      this.spent.set(from.id, [...this.spent.get(from.id) ?? [], probe]);
      v.view.launched();
      this.draw();
      const answered = (r, late) => {
        const unsure = !r.ok && r.code !== NOT_SENT && (!r.status || r.status >= 500);
        if (late && run !== this.run) return;
        if (r.ok) shot.ok(`Survey launched to ${t.name}`);
        else shot.no(`${t.name}: ${unsure && r.status ? FAULT : r.message}`);
        if (run !== this.run) return;
        if (!r.ok && r.code === OPEN) this.open.add(t.id);
        else {
          this.open.delete(t.id);
          probe.answered = true;
          if (r.ok || unsure) this.held.add(t.id, Date.now());
          else {
            this.held.drop(t.id);
            this.spent.set(from.id, (this.spent.get(from.id) ?? []).filter((p) => p !== probe));
          }
          if (r.ok && !late) this.wants("fleets", "ships");
          else if (r.ok || r.code !== NOT_SENT) this.wants("fleets", "cooldowns", "ships");
        }
        this.draw();
        this.plan(true);
      };
      answered(await this.send.send("fleet/survey", { sourcePlanetId: from.id, targetSystemId: t.id, ships: [{ shipDefId: ship2.id, quantity: 1 }] }, (r) => answered(r, true)), false);
    }
  };
  var KEEP_MS = 1e4;
  var ELSEWHERE = ["wheel", "pointerdown", "keydown"];
  var SurveyTable = class extends Sheet {
    pick;
    listed = "";
    /** Where the table was on screen and how far the page was scrolled then, how often it moved by itself, and what it lists. */
    top = null;
    far = 0;
    shifts = 0;
    ids = "";
    keep = 0;
    sizes;
    seen = /* @__PURE__ */ new Set();
    act;
    constructor(doc2, act) {
      super(doc2, () => 0, [["top", "div", "top"], ["probes", "div", "probes"], ["table", "div", "t-panel"]]);
      this.act = act;
      this.root.classList.add("nlc-sv");
      this.pick = h(doc2, "select", "", { "data-k": "planet", change: () => act.planet(Number(this.pick.value)) });
      this.at("top").append(h(doc2, "label", "", {}, "Survey planet ", this.pick), this.at("probes"));
      this.sizes = new doc2.defaultView.ResizeObserver(() => this.settle());
      doc2.addEventListener("scroll", this.scrolled, true);
      for (const e of ELSEWHERE) doc2.addEventListener(e, this.left, { capture: true, passive: true });
      this.root.addEventListener("click", () => this.look(), true);
      this.root.prepend(h(doc2, "h4", "tab-section-title", {}, "Launch Surveys"));
    }
    remove() {
      this.sizes.disconnect();
      this.doc.removeEventListener("scroll", this.scrolled, true);
      for (const e of ELSEWHERE) this.doc.removeEventListener(e, this.left, true);
      super.remove();
    }
    launched() {
      this.keep = Date.now() + KEEP_MS;
    }
    left = (e) => {
      if (!this.root.contains(e.target)) this.keep = 0;
    };
    get scroll() {
      let n = 0;
      for (let e = this.root.parentElement; e; e = e.parentElement) n += e.scrollTop;
      return n;
    }
    /** How far the table moved on screen without the player scrolling. The browser can make up for a move by scrolling: then it is where it was. */
    drift() {
      const { top } = this.root.getBoundingClientRect();
      return this.top === null || Math.abs(top - this.top) < 1 ? 0 : top - this.top + this.scroll - this.far;
    }
    /** A move by itself in the same moment stays to be seen. */
    scrolled = () => {
      const by = this.drift();
      this.top = this.root.getBoundingClientRect().top - by;
      this.far = this.scroll;
    };
    /** Keeps the rows under the pointer when something above them grew or shrank. */
    settle() {
      const by = this.drift();
      const { height } = this.root.getBoundingClientRect();
      const seen = this.top !== null && this.top < this.doc.defaultView.innerHeight && this.top + height > 0;
      if (Math.abs(by) >= 1 && seen && (Date.now() < this.keep || this.root.matches(":hover"))) {
        let at3 = this.root.parentElement;
        while (at3 && !(at3.scrollHeight > at3.clientHeight && /auto|scroll/.test(getComputedStyle(at3).overflowY))) at3 = at3.parentElement;
        (at3 ?? this.doc.scrollingElement)?.scrollBy({ top: by, behavior: "instant" });
      }
      this.look();
    }
    /** A move that is still to be seen. Clicks right after it don't count. */
    look() {
      if (Math.abs(this.drift()) >= 4) {
        this.shifts++;
        this.placed(`${this.shifts}/${this.ids}`);
      }
      this.top = this.root.getBoundingClientRect().top;
      this.far = this.scroll;
    }
    watch() {
      for (let e = this.root.previousElementSibling; e; e = e.parentElement) {
        if (!this.seen.has(e)) {
          this.seen.add(e);
          this.sizes.observe(e);
        }
      }
    }
    draw(s) {
      const { doc: doc2 } = this;
      this.watch();
      const listed = JSON.stringify(s.planets);
      if (listed !== this.listed && !(this.listed && this.inUse)) {
        this.listed = listed;
        this.pick.replaceChildren(...s.planets.map(([id2, name]) => h(doc2, "option", "", { value: id2 }, name)));
      }
      if (this.pick.value !== String(s.planet)) this.pick.value = String(s.planet);
      this.at("probes").classList.toggle("zero", s.probes === 0);
      this.part("probes", s.probes, () => s.probes === null ? [] : [h(doc2, "b", "", {}, s.probes.toLocaleString("en-US")), s.probes === 1 ? " Probe" : " Probes"]);
      this.ids = s.rows.map((r) => r.id).join();
      this.placed(`${this.shifts}/${this.ids}`);
      this.part("table", [s.rows, s.off, s.rows.length ? "" : s.note, s.again], () => {
        const again = s.again && this.button("q2", "again", "Ask again", () => this.act.again());
        const rows2 = s.rows.length ? s.rows.map((t, i) => this.row(t, i, s.off)) : [h(doc2, "tr", "", {}, h(doc2, "td", "none", { colspan: 3, role: "status" }, s.note, again))];
        const heads = [h(doc2, "th", "l", { scope: "col" }, "System"), h(doc2, "th", "", { scope: "col" }, "Distance"), h(doc2, "th", "", {})];
        return [h(doc2, "table", "", {}, h(doc2, "thead", "", {}, h(doc2, "tr", "", {}, ...heads)), h(doc2, "tbody", "", {}, ...rows2))];
      });
    }
    /** By its place in the list, so that the keyboard stays where it was when a row leaves. */
    row(t, i, off2) {
      const { doc: doc2 } = this;
      const b = this.button("", `survey:${i}`, "Survey", () => this.act.go(t), off2);
      b.setAttribute("aria-label", `Survey ${t.name}`);
      return h(doc2, "tr", "row", {}, h(doc2, "td", "l", {}, this.planet(`system:${i}`, t.name, () => this.act.open(t.id))), h(doc2, "td", "", {}, ly(t.far)), h(doc2, "td", "", {}, b));
    }
  };

  // src/launch/cargo.ts
  var total3 = (l) => Object.values(l).reduce((a, b) => a + b, 0);
  function leftBehind(ships, load, choice = null) {
    const ground = {};
    for (const [r, n] of Object.entries(load)) if (n > 0) ground[r] = Math.ceil(n);
    const fleet3 = ships.filter((s) => s.capacity > 0 && (choice === null || choice === s.id)).map(({ id: id2, capacity: capacity2, available, only }) => ({ id: id2, capacity: capacity2, free: Math.floor(available), kinds: only.length ? only.filter((r) => r in ground) : Object.keys(ground), narrow: only.length }));
    const cargoFor = (t) => {
      let sum2 = 0;
      for (const r of t.kinds) sum2 += ground[r];
      return sum2;
    };
    const send = (t, count3) => {
      t.free -= count3;
      let space = count3 * t.capacity;
      for (const r of Object.keys(ground)) {
        if (!t.kinds.includes(r)) continue;
        const loaded = Math.min(space, ground[r]);
        ground[r] = ground[r] - loaded;
        space -= loaded;
      }
    };
    const fullShips = (t) => Math.min(t.free, Math.floor(cargoFor(t) / t.capacity));
    const picky = fleet3.filter((t) => t.narrow > 0 && t.free > 0);
    picky.sort((a, b) => a.narrow - b.narrow || b.capacity - a.capacity || a.id - b.id);
    for (const t of picky) send(t, fullShips(t));
    while (true) {
      let best2 = null;
      let most = 0;
      for (const t of fleet3) {
        if (t.free < 1) continue;
        const one2 = Math.min(t.capacity, cargoFor(t));
        if (one2 > most || best2 && one2 > 0 && one2 === most && t.id < best2.id) {
          best2 = t;
          most = one2;
        }
      }
      if (!best2) return ground;
      send(best2, fullShips(best2) || 1);
    }
  }
  function largest(most, ok) {
    if (ok(most)) return most;
    let low = 0;
    let high = most;
    while (high - low > 1) {
      const mid = Math.floor((low + high) / 2);
      if (ok(mid)) low = mid;
      else high = mid;
    }
    return low;
  }
  function whatFits(ships, load, choice = null) {
    const ok = (l) => total3(leftBehind(ships, l, choice)) === 0;
    if (ok(load)) return { ...load };
    const STEPS = 1e6;
    const at3 = (n) => Object.fromEntries(Object.entries(load).map(([r, x]) => [r, Math.floor(x * (n / STEPS))]));
    const out2 = at3(largest(STEPS, (n) => ok(at3(n))));
    for (const r of Object.keys(out2)) out2[r] = Math.max(out2[r], largest(load[r], (n) => ok({ ...out2, [r]: n })));
    return out2;
  }
  function less(load, over) {
    const sum2 = total3(load);
    const keep = sum2 > 0 ? Math.max(0, sum2 - over) / sum2 : 0;
    return Object.fromEntries(Object.entries(load).map(([r, n]) => [r, Math.floor(n * keep)]));
  }

  // src/launch/relied.ts
  var DELIVER = {
    form: ".fleet-form",
    mission: '.fleet-form [data-hint="fleet:mission"]',
    cargo: ".gift-cargo-section",
    head: ".gift-cargo-section h3",
    grid: ".gift-cargo-grid",
    group: ".form-group",
    input: "input[type=number]",
    /** The game's "Apply prepared cargo". It is there only while its own prepared delivery fits the page. */
    apply: ".gift-cargo-section .qol-tools button",
    ships: ".ship-selection",
    tools: ".fleet-selection-tools",
    /** "carried / room" */
    room: ".gift-cargo-section .cargo-capacity-label span",
    /** There once the game has worked out the fuel. */
    fuel: "[data-dispatch-metric=fuel]:not([data-unavailable])",
    send: ".dispatch-btn"
  };

  // src/launch/deliver.ts
  var snake3 = (k2) => k2.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
  var BY_KEY2 = new Map(RES.map((r) => [snake3(r), r]));
  var whole = (v) => Math.max(0, Math.floor(Number(v) || 0));
  function missionOf(doc2) {
    const el2 = doc2.querySelector(DELIVER.mission);
    const own = el2 && propsOf(around(el2).slice(0, 4).find((f) => typeof propsOf(f).value === "string" && isFn(propsOf(f).onChange)));
    return own?.value ?? null;
  }
  function readDeliver(doc2) {
    const el2 = doc2.querySelector(DELIVER.form);
    const grid = el2?.querySelector(DELIVER.grid);
    if (!el2 || !grid) return null;
    const fields2 = /* @__PURE__ */ new Map();
    for (const g of grid.querySelectorAll(DELIVER.group)) {
      const res = BY_KEY2.get(around(g)[0]?.key ?? "");
      const input = g.querySelector(DELIVER.input);
      if (res && input) fields2.set(res, { input, now: whole(input.value), most: whole(input.max) });
    }
    if (!fields2.size) return null;
    const tools = el2.querySelector(DELIVER.tools);
    const own = tools && propsOf(around(tools).find((f) => typeof f.type !== "string" && "cargoChoice" in propsOf(f)));
    const [from = null, to = null] = places(el2);
    const room = el2.querySelector(DELIVER.fuel) ? el2.querySelector(DELIVER.room)?.textContent?.split("/")[1]?.replace(/\D/g, "") : "";
    return {
      el: el2,
      from,
      to,
      fields: fields2,
      apply: el2.querySelector(DELIVER.apply),
      choice: whole(own?.cargoChoice?.value?.id) || null,
      fit: own && isFn(own.onCargo) && !own.cargoDisabled ? () => own.onCargo() : null,
      room: room ? Number(room) : null,
      send: el2.querySelector(DELIVER.send),
      picked: [...el2.querySelectorAll(`${DELIVER.ships} ${DELIVER.input}`)].map((i) => whole(i.value)).filter(Boolean).join()
    };
  }
  function places(el2) {
    const f = around(el2)[0];
    const out2 = [];
    if (f) for (const x of within(f)) {
      const p = propsOf(x);
      if (typeof x.type === "string" || !Array.isArray(p.options) || !isFn(p.onChange) || !/^(planet|moon):\d+$/.test(String(p.value))) continue;
      if (x.return && propsOf(x.return).options === p.options) continue;
      const [kind, id2] = String(p.value).split(":");
      out2.push(kind === "planet" ? Number(id2) : null);
      if (out2.length === 2) break;
    }
    return out2;
  }
  function type(f, n) {
    const w = f.input.ownerDocument.defaultView;
    Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, "value").set.call(f.input, String(n));
    f.input.dispatchEvent(new w.Event("input", { bubbles: true }));
  }

  // src/logistics/loadAll.ts
  var MISSIONS = ["deliver", "transfer"];
  var FUELS = ["hydrogen", "antimatter"];
  var SETTLE_MS2 = 500;
  var LOOK_MS6 = 300;
  var LoadAll = class {
    win;
    pressed;
    button;
    job = null;
    timer = null;
    /** `pressed`: from here on the numbers are this button's, not those of an earlier Bring missing. */
    constructor(win2, pressed) {
      this.win = win2;
      this.pressed = pressed;
      this.button = h(win2.document, "button", "nlc-all", { type: "button" }, "Load all");
      this.button.addEventListener("click", () => this.press());
    }
    check() {
      const { button } = this;
      const doc2 = this.win.document;
      const head = MISSIONS.includes(missionOf(doc2) ?? "") ? doc2.querySelector(DELIVER.head) : null;
      const f = head && readDeliver(doc2);
      if (!head || !f) return this.button.remove();
      const none2 = ![...f.fields.values()].some((x) => x.most > 0);
      if (button.getAttribute("aria-disabled") === "true" !== none2 || !button.title) {
        button.setAttribute("aria-disabled", String(none2));
        button.title = none2 ? "Nothing to load here" : "Load 100% of every resource here";
      }
      if (button.parentElement !== head) head.append(button);
      if (none2 && !this.job && this.timer === null) this.soon();
    }
    stop() {
      this.end();
      this.button.remove();
    }
    end() {
      this.job = null;
      if (this.timer !== null) this.win.clearTimeout(this.timer);
      this.timer = null;
    }
    soon() {
      if (this.timer !== null) this.win.clearTimeout(this.timer);
      this.timer = this.win.setTimeout(() => {
        this.timer = null;
        this.look();
        this.check();
      }, LOOK_MS6);
    }
    press() {
      this.end();
      const f = readDeliver(this.win.document);
      if (!f || this.button.getAttribute("aria-disabled") === "true") return;
      this.pressed();
      const ours = /* @__PURE__ */ new Map();
      for (const [r, x] of f.fields) {
        if (x.now !== x.most) type(x, x.most);
        if (x.most > 0) ours.set(r, x.most);
      }
      this.job = { el: f.el, ours, setAt: Date.now(), fuel: fuelOf(f), cut: /* @__PURE__ */ new Set() };
      this.soon();
    }
    look() {
      const { job } = this;
      if (!job) return;
      const f = readDeliver(this.win.document);
      if (!job.el.isConnected || f && f.el !== job.el) return this.end();
      if (!f) return this.soon();
      if (Date.now() - job.setAt < SETTLE_MS2) return this.soon();
      for (const [r, n] of [...job.ours]) if (f.fields.get(r)?.now !== n) job.ours.delete(r);
      if (!job.ours.size) return this.end();
      const fuel = fuelOf(f) || job.fuel;
      const falling = fuel === job.fuel;
      for (const [r, n] of [...job.ours]) {
        const x = f.fields.get(r);
        if (n === x.most || n < x.most && (falling || !FUELS.includes(r))) continue;
        const spare = falling && job.cut.has(r) ? Math.min(60 * (n - x.most), Math.ceil(x.most / 100)) : 0;
        if (falling) job.cut.add(r);
        const next = Math.max(0, x.most - spare);
        if (next > 0) job.ours.set(r, next);
        else job.ours.delete(r);
        type(x, next);
        job.setAt = Date.now();
      }
      job.fuel = fuel;
      this.soon();
    }
  };
  var fuelOf = (f) => f.el.querySelector(DELIVER.fuel)?.textContent ?? "";

  // src/logistics/rows.ts
  var NAMES = {
    mine: "Mining",
    xeno_dig: "Xeno dig",
    attack_moon: "Moon Attack",
    ai_scatter: "Scattered",
    attack_outpost: "Outpost Attack",
    attack_station: "Station Attack",
    attack_pirates: "Raid on Pirates",
    collect_moon: "Moon Collection",
    collect_station: "Station Collection",
    market_deliver: "Hub Delivery",
    market_pickup: "Hub Pickup",
    supply_station: "Station Supply",
    garrison_moon: "Moon Garrison",
    garrison_station: "Station Garrison",
    ally_help: "Ally help"
  };
  function lost(list5, r, stock, now) {
    const cap = stock.cap[r];
    let s = stock;
    let over = 0;
    for (const x of list5) {
      const n = x.cargo[r];
      if (!n) continue;
      const at3 = x.at ?? now;
      const holds = stockAt(s, r, at3);
      if (cap === void 0 || holds === void 0) return 0;
      const fits = Math.min(n, Math.max(0, cap - holds));
      over += n - fits;
      s = { ...s, asOf: Math.max(s.asOf, at3), amount: { [r]: holds + fits } };
    }
    return over;
  }
  function rowsOf(list5, nameOf2, stock, now, isOwn = () => true) {
    if (!list5?.length) return null;
    const all = totalOf(list5);
    const cols = RES.filter((r) => all[r]);
    const over = {};
    if (stock) for (const r of cols) {
      const much = Math.floor(lost(list5, r, stock, now));
      if (much > 0) over[r] = much;
    }
    const ref = (x) => x.kind === "returning" || x.from?.kind !== "planet" ? void 0 : isOwn(x.from.id) ? { id: x.from.id, own: true } : { id: x.from.id, own: false, find: [nameOf2(x.from)] };
    return {
      lines: list5.map((x) => ({ id: x.id, what: NAMES[x.type] ?? words(x.type), from: x.kind === "returning" ? "Returning" : x.from ? nameOf2(x.from) : "", ships: x.ships, back: x.kind === "returning" && x.from ? nameOf2(x.from) : "", at: x.at, cargo: x.cargo, ...ref(x) ? { planet: ref(x) } : {} })),
      cols,
      total: list5.length > 1 ? all : null,
      over: Object.keys(over).length ? over : null
    };
  }

  // src/logistics/logistics.ts
  var STYLE8 = "nlc-load-style";
  var OPEN_MS2 = 2e4;
  var FRESH_MS = 300;
  var SETTLE_MS3 = 500;
  var BUSY_MS3 = 150;
  var LOOK_MS7 = 600;
  var REFITS = 2;
  var Logistics = class {
    d;
    doc;
    on = false;
    job = null;
    timer = null;
    note;
    said = "";
    all;
    constructor(d) {
      this.d = d;
      this.doc = d.win.document;
      this.note = h(this.doc, "div", "nlc-load", { role: "status" });
      this.all = new LoadAll(d.win, () => this.end());
    }
    apply(on) {
      if (on === this.on) return;
      this.on = on;
      for (const e of ["input", "click"]) {
        if (on) this.doc.addEventListener(e, this.hand, true);
        else this.doc.removeEventListener(e, this.hand, true);
      }
      if (on) addStyle(this.doc, STYLE8, LOAD_CSS);
      else {
        this.end();
        this.all.stop();
        this.doc.getElementById(STYLE8)?.remove();
      }
    }
    stop() {
      this.apply(false);
    }
    get isOn() {
      return this.on;
    }
    /** What is on its way to a planet. null: the list of fleets hasn't come yet. */
    coming(planet) {
      return inbound(this.d.hub.store.data("missions"), planet, this.d.hub.store.data(`stock:planet:${planet}`)?.asOf);
    }
    /** What the panel shows for a planet or moon. null: nothing is on its way, or the module is off. */
    panel(kind, id2) {
      const { store } = this.d.hub;
      const stock = store.data(`stock:${kind}:${id2}`);
      return this.on ? rowsOf(inbound(store.data("missions"), id2, stock?.asOf, kind), (p) => this.nameOf(p), stock, this.d.hub.serverNow(), (p) => this.isOwn(p)) : null;
    }
    /** Until the player's planets are known, a planet counts as theirs: only their own fleets are listed. */
    isOwn(planet) {
      return this.d.hub.store.data("activity")?.some((x) => x.id === planet) ?? true;
    }
    /** A fleet that was just sent comes without the name. */
    nameOf(p) {
      if (p.name) return p.name;
      const own = this.d.hub.store.data("activity") ?? [];
      return (p.kind === "planet" ? own : p.kind === "moon" ? own.flatMap((x) => x.moons) : []).find((x) => x.id === p.id)?.name ?? "";
    }
    /** The player chose where to bring it from. False: the game's own form wasn't found. */
    bring(b) {
      this.end();
      const cargo = Object.fromEntries(RES.flatMap((r) => b.need[r] ? [[cargoKey(r), b.need[r]]] : []));
      if (!this.d.game.supply({ sourcePlanetId: b.from, targetPlanetId: b.to, cargo })) return false;
      if (this.on) {
        this.job = { ...b, cargo, since: Date.now(), el: null, ours: null, setAt: 0, picked: null, ships: false, refits: 0, cut: /* @__PURE__ */ new Set(), loaded: false, fewShips: false };
        this.soon(BUSY_MS3);
      }
      return true;
    }
    /** The page changed. */
    check() {
      if (this.job) this.look();
      if (this.on && !this.d.blocked()) this.all.check();
      else this.all.stop();
    }
    soon(ms) {
      if (this.timer !== null) this.d.win.clearTimeout(this.timer);
      this.timer = this.d.win.setTimeout(() => {
        this.timer = null;
        this.look();
      }, ms);
    }
    end() {
      this.job = null;
      if (this.timer !== null) this.d.win.clearTimeout(this.timer);
      this.timer = null;
      this.note.remove();
    }
    /** The player did something in the form. What 1.0 does itself isn't trusted by the browser, so it doesn't count. */
    hand = (e) => {
      const { job } = this;
      if (!job?.el || !e.isTrusted || !(e.target instanceof this.d.win.Element) || !job.el.contains(e.target)) return;
      const ships = !!e.target.closest(DELIVER.ships);
      if (ships) job.ships = true;
      if (!job.ours && (ships || e.target.closest(DELIVER.grid) || e.target.closest(DELIVER.apply))) this.end();
    };
    look() {
      const { job } = this;
      if (!job) return;
      if (!this.on || this.d.blocked()) return this.end();
      const f = readDeliver(this.doc);
      if (!f) return job.el || Date.now() - job.since > OPEN_MS2 ? this.end() : this.soon(BUSY_MS3);
      if (!job.el) {
        job.el = f.el;
        job.since = Date.now();
      }
      if (job.el !== f.el || f.from !== job.from || f.to !== job.to) return this.end();
      if (!job.ours) this.start(job, f);
      else this.keep(job, f);
      if (this.job) this.soon(this.job.ours && Date.now() - this.job.setAt > 4 * SETTLE_MS3 ? LOOK_MS7 : BUSY_MS3);
    }
    start(job, f) {
      const waited = Date.now() - job.since;
      const fleet3 = this.d.game.fleetAt(job.from);
      if ([...f.fields.values()].some((x) => x.now > 0) || waited > OPEN_MS2) return this.end();
      if (waited < FRESH_MS || fleet3?.loading) return;
      if (fleet3?.empty) {
        job.fewShips = true;
        job.ours = /* @__PURE__ */ new Map();
        job.setAt = Date.now();
        return this.tell(job, f);
      }
      if (!f.apply || f.apply.disabled) return;
      const there = {};
      for (const [r, x] of f.fields) if (job.need[r]) there[cargoKey(r)] = Math.min(job.need[r], x.most);
      const fits = fleet3 ? whatFits(fleet3.transports, there, f.choice) : there;
      job.fewShips = Object.entries(there).some(([k2, n]) => fits[k2] < n);
      job.ours = new Map([...f.fields.keys()].flatMap((r) => fits[cargoKey(r)] ? [[r, fits[cargoKey(r)]]] : []));
      job.setAt = Date.now();
      if (!job.ours.size) return this.tell(job, f);
      for (const k2 of Object.keys(job.cargo)) delete job.cargo[k2];
      for (const [k2, n] of Object.entries(fits)) if (n > 0) job.cargo[k2] = n;
      pressIt(f.apply);
    }
    keep(job, f) {
      const ours = job.ours;
      const settling = Date.now() - job.setAt < SETTLE_MS3;
      if (settling && [...ours].some(([r, n]) => f.fields.get(r)?.now !== n)) return;
      if ([...f.fields.values()].some((x) => x.now > 0)) job.loaded = true;
      else if (job.loaded || ours.size) return this.end();
      if (job.picked !== null) {
        if (job.picked !== f.picked) job.ships = true;
      } else if (!settling) job.picked = f.picked;
      for (const [r, n] of [...ours]) if (f.fields.get(r)?.now !== n) ours.delete(r);
      const next = new Map([...ours].map(([r, n]) => {
        const { most } = f.fields.get(r);
        if (n <= most) return [r, n];
        const spare = job.cut.has(r) ? Math.min(60 * (n - most), Math.ceil(most / 100)) : 0;
        job.cut.add(r);
        return [r, Math.max(0, most - spare)];
      }));
      if (f.room !== null && !job.ships) {
        const over = [...f.fields].reduce((a, [r, x]) => a + (next.get(r) ?? x.now), 0) - f.room;
        if (over > 0) {
          job.fewShips = true;
          const cut = less(Object.fromEntries(next), over);
          for (const r of next.keys()) next.set(r, cut[r]);
        }
      }
      const changed = [...next].filter(([r, n]) => n < ours.get(r));
      for (const [r, n] of changed) {
        ours.set(r, n);
        type(f.fields.get(r), n);
      }
      if (changed.length) job.setAt = Date.now();
      else if (!settling && !job.ships && f.fit && f.room !== null && job.cut.size && job.refits < REFITS) {
        const least = Math.min(...(this.d.game.fleetAt(job.from)?.transports ?? []).filter((t) => t.available > 0 && t.capacity > 0).map((t) => t.capacity));
        if (f.room - [...f.fields.values()].reduce((a, x) => a + x.now, 0) >= least) {
          job.refits++;
          job.picked = null;
          job.setAt = Date.now();
          f.fit();
          return;
        }
      }
      this.tell(job, f, next);
    }
    /** What the planet still lacks when this lands. Nothing is shown when nothing is short. */
    tell(job, f, next) {
      const { doc: doc2, note } = this;
      const short5 = RES.flatMap((r) => {
        const n = (job.need[r] ?? 0) - (next?.get(r) ?? f.fields.get(r)?.now ?? 0);
        return n > 0 ? [[r, n]] : [];
      });
      if (!short5.length || !f.send) return note.remove();
      const why2 = job.fewShips && !job.ships;
      const none2 = [...f.fields].every(([r, x]) => (next?.get(r) ?? x.now) === 0);
      const says = JSON.stringify([short5, why2, none2]);
      if (says !== this.said || !note.firstChild) {
        this.said = says;
        note.replaceChildren(
          h(doc2, "b", "", {}, none2 ? "Nothing to load" : "Partial load"),
          h(doc2, "span", "", {}, `${job.toName} will still need`),
          h(doc2, "div", "", {}, ...short5.map(([r, n]) => h(doc2, "span", "", {}, h(doc2, "img", "", { src: resArt(r), alt: RES_NAMES[r], title: RES_NAMES[r] }), full(n)))),
          why2 && h(doc2, "span", "", {}, `${job.fromName} has ${none2 ? "no transports for it" : "too few transports for more"}.`) || ""
        );
      }
      if (note.nextElementSibling !== f.send) f.send.before(note);
    }
  };

  // src/logistics/relied.ts
  var HEROES = { "/buildings": ".buildings-page>.bld-hero", "/research": ".research-page>.res-hero", "/shipyard": ".shipyard-page>.sy-hero" };
  var MOON = {
    list: ".moon-page>.moon-overview-missions",
    row: ".moon-mission-row",
    cargo: ".moon-mission-cargo>span",
    /** Only for a player with more than one moon. */
    pick: "select.moon-switcher"
  };

  // src/logistics/strip.ts
  var COVERED = "data-nlc-covered";
  var Box = class extends Sheet {
    open;
    constructor(doc2, now, open2) {
      super(doc2, now, [["in", "section", BOX]]);
      this.open = open2;
      this.at("in").setAttribute("aria-label", LABEL);
    }
    draw(c) {
      this.part("in", c, () => drawComing(this.doc, c, this.now(), (src, alt) => this.img(src, alt), (l) => this.planet(`from:${l.id}`, l.from, () => this.open(l.planet))));
      this.placed(c.lines.map((l) => l.id).join());
      this.tick();
    }
  };
  var Strip = class {
    d;
    doc;
    box = null;
    clock = null;
    constructor(d) {
      this.d = d;
      this.doc = d.win.document;
    }
    /** The page on screen is one that shows what is on its way, so the list of fleets is needed. */
    get wanted() {
      return this.d.logistics.isOn && this.d.hub.player !== null && (this.path() in HEROES || this.moon() !== null);
    }
    path() {
      return this.d.win.location.pathname.replace(/\/$/, "");
    }
    moon() {
      return Number(this.path().match(/^\/moons\/(\d+)$/)?.[1]) || null;
    }
    /** Puts the panel where it belongs and brings it up to date, or takes it away. */
    check() {
      if (!this.wanted || this.d.blocked()) return this.stop();
      const moon2 = this.moon();
      const { hub, game, logistics } = this.d;
      const own = moon2 === null || !this.there(moon2) ? null : this.one(MOON.list);
      const hero = moon2 === null && !this.d.taken() ? this.one(HEROES[this.path()]) : null;
      const planet = game.planet() ?? hub.here;
      const c = own ? logistics.panel("moon", moon2) : hero && planet !== null ? logistics.panel("planet", planet) : null;
      this.cover(own, !!own && !!c && this.covers(own, moon2, c));
      if (!c) return this.remove();
      this.box ??= new Box(this.doc, () => hub.serverNow(), (p) => void openPlanet(this.d.win, game, p, (text, bad) => this.box?.tell(text, bad)));
      this.box.draw(c);
      const { root } = this.box;
      if (own && own.previousElementSibling !== root) own.before(root);
      if (hero && hero.nextElementSibling !== root) hero.after(root);
      this.tick();
    }
    stop() {
      this.cover(null, false);
      this.remove();
    }
    one(selector) {
      const all = this.doc.querySelectorAll(selector);
      return all.length === 1 ? all[0] : null;
    }
    /** The game shows the last moon until the next one has loaded. */
    there(moon2) {
      const pick = this.doc.querySelector(MOON.pick);
      return !pick || Number(pick.value) === moon2;
    }
    /** The game's list also has fleets that leave and fleets without cargo. The panel stands in for it only while there are none. */
    covers(own, moon2, c) {
      const ours = new Set(c.lines.map((l) => l.id));
      const all = (this.d.hub.store.data("missions")?.missions ?? []).filter((m) => [m.from, m.to].some((p) => p?.kind === "moon" && p.id === moon2));
      const loads = new Set(c.lines.map((l) => Object.values(l.cargo).sort((a, b) => a - b).join()));
      const load = (row4) => [...row4.querySelectorAll(MOON.cargo)].map((e) => Number(e.textContent.replace(/\D/g, ""))).sort((a, b) => a - b).join();
      return all.every((m) => ours.has(m.id)) && [...own.querySelectorAll(MOON.row)].every((e) => loads.has(load(e)));
    }
    cover(own, on) {
      for (const e of this.doc.querySelectorAll(`[${COVERED}]`)) if (e !== own || !on) e.removeAttribute(COVERED);
      if (own && on && !own.hasAttribute(COVERED)) own.setAttribute(COVERED, "");
    }
    remove() {
      if (this.clock !== null) this.d.win.clearTimeout(this.clock);
      this.clock = null;
      this.box?.remove();
      this.box = null;
    }
    tick() {
      if (this.clock !== null) return;
      this.clock = this.d.win.setTimeout(() => {
        this.clock = null;
        if (this.doc.visibilityState === "visible") this.check();
        else this.tick();
      }, 1e3);
    }
  };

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
    const out2 = /* @__PURE__ */ new Set();
    for (const e of doc2.querySelectorAll('[class*="badge"],[class*="unread"]')) {
      if (e.childElementCount || !/^\d{1,5}\+?$/.test(e.textContent?.trim() ?? "")) continue;
      if (e.classList.contains("nlc-b") || !e.closest("a,button") || !e.closest(AREAS)) continue;
      if (GAME_BADGES.some((b) => e.matches(b.selector))) continue;
      out2.add(e.className.split(/\s+/).filter(Boolean).join(" "));
    }
    return [...out2];
  }

  // src/ui/menu.ts
  var LINK = (key2) => `aside.sidebar a.sidebar-link[data-hint="nav:${key2}"]`;
  var NAMES2 = { station: "Station Operations" };
  var MenuBadges = class {
    doc;
    open;
    now;
    board = null;
    extras = [];
    pop = null;
    closing = null;
    shownBy = /* @__PURE__ */ new WeakMap();
    constructor(doc2, open2, now) {
      this.doc = doc2;
      this.open = open2;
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
      const at3 = /* @__PURE__ */ new Map();
      for (const [menu, shown] of this.board.menu) {
        const host = this.host(menu);
        if (host) at3.set(host, [...at3.get(host) ?? [], ...shown]);
      }
      for (const [tab2, shown] of this.board.tab) {
        const host = this.doc.querySelector(`button.fleet-tab[data-fleet-tab="${tab2}"]`);
        if (host) at3.set(host, shown);
      }
      for (const b of this.doc.querySelectorAll(".nlc-b")) if (!b.parentElement || !at3.has(b.parentElement)) {
        if (this.pop?.owner === b) this.close();
        b.remove();
      }
      for (const [host, shown] of at3) this.badge(host, shown);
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
      const label2 = host.querySelector(".sidebar-link-label")?.textContent ?? NAMES2[shown[0].badge.menu] ?? host.textContent?.replace(/\d+$/, "").trim() ?? "";
      const say = `${label2}: ${n} to look at`;
      if (b.getAttribute("aria-label") !== say) b.setAttribute("aria-label", say);
      const before = this.shownBy.get(b);
      this.shownBy.set(b, shown);
      if (b.parentElement !== host) host.append(b);
      if (this.pop?.owner === b && !same(before, shown)) this.show(b);
    }
    press(b, e) {
      const s = this.shownBy.get(b);
      if (!s) {
        this.close();
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      this.close();
      if (s[0]) this.open(linesOf(s)[0].go);
    }
    show(owner) {
      const s = this.shownBy.get(owner);
      if (!s || owner.closest(".fleet-tab")) return;
      if (this.closing) {
        clearTimeout(this.closing);
        this.closing = null;
      }
      this.pop?.box.remove();
      const box = el(this.doc, "div", "nlc-pop");
      box.setAttribute("role", "menu");
      for (const l of linesOf(s)) box.append(this.line(l));
      box.addEventListener("mouseenter", () => {
        if (this.closing) {
          clearTimeout(this.closing);
          this.closing = null;
        }
      });
      box.addEventListener("mouseleave", () => this.closeSoon());
      this.doc.body.append(box);
      const next = box.children[ROWS2];
      if (next) box.style.maxHeight = `min(${next.getBoundingClientRect().top - box.getBoundingClientRect().top + 1}px, calc(100vh - 16px))`;
      const at3 = owner.getBoundingClientRect();
      const size = box.getBoundingClientRect();
      const w = this.doc.documentElement.clientWidth;
      const h2 = this.doc.documentElement.clientHeight;
      const beside = at3.right + 8 + size.width <= w - 8;
      box.style.left = `${Math.max(8, beside ? at3.right + 8 : Math.min(at3.left, w - size.width - 8))}px`;
      box.style.top = `${Math.max(8, Math.min(beside ? at3.top : at3.bottom + 6, h2 - size.height - 8))}px`;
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
      const wanted4 = new Set(this.extras.map((x) => x.menu));
      for (const a of this.doc.querySelectorAll("a.nlc-link")) if (!wanted4.has(a.dataset.nlc)) a.remove();
      if (!wanted4.has("help")) for (const a of this.doc.querySelectorAll("[data-nlc-was]")) this.dim(a, false);
      for (const x of this.extras) {
        const next = x.above ? this.doc.querySelector(LINK(x.above)) : null;
        const section = (next ?? this.doc.querySelector(LINK("mining")))?.closest(".sidebar-section");
        if (!section || x.above && !next) continue;
        let a = section.querySelector(`a.nlc-link[data-nlc="${x.menu}"]`);
        if (!a) {
          a = el(this.doc, "a", "sidebar-link nlc-link");
          a.dataset.nlc = x.menu;
          const icon = el(this.doc, "span", `sidebar-link-icon ${x.shape ? "nlc-shape" : "sidebar-link-art"}`);
          icon.style.setProperty(x.shape ? "--nlc-shape" : "background-image", `url(${x.icon})`);
          icon.setAttribute("aria-hidden", "true");
          a.append(icon, el(this.doc, "span", "sidebar-link-label", x.label));
          a.addEventListener("click", (e) => {
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
            e.preventDefault();
            const now = this.extras.find((y) => y.menu === x.menu);
            if (now) this.open(now.go);
          });
        }
        if (next ? next.previousElementSibling !== a : a.parentElement !== section) {
          if (next) next.before(a);
          else section.append(a);
        }
        if (a.getAttribute("href") !== x.go.path) a.setAttribute("href", x.go.path);
        const here = x.here();
        if (a.classList.contains("active") !== here) a.classList.toggle("active", here);
        if (next) this.dim(next, here);
      }
    }
    /** Takes the light off a game entry while ours has it, and gives it back. */
    dim(a, on) {
      if (on && a.classList.contains("active")) {
        a.classList.remove("active");
        a.dataset.nlcWas = "1";
      } else if (!on && a.dataset.nlcWas) {
        delete a.dataset.nlcWas;
        if (this.doc.location.pathname === a.getAttribute("href")) a.classList.add("active");
      }
    }
    remove() {
      this.close();
      for (const a of this.doc.querySelectorAll("[data-nlc-was]")) this.dim(a, false);
      this.doc.removeEventListener("keydown", this.onKey);
      for (const e of this.doc.querySelectorAll(".nlc-b,.nlc-link")) e.remove();
      this.board = null;
    }
  };
  var ROWS2 = 20;
  var same = (a, b) => !!a && a.length === b.length && a.every((x, i) => x.badge.id === b[i].badge.id && x.cause.id === b[i].cause.id && x.cause.text === b[i].cause.text);
  function timeLeft(ms) {
    if (ms <= 0) return "";
    const m = Math.max(1, Math.round(ms / 6e4));
    if (m < 60) return `${m}m left`;
    const h2 = Math.floor(m / 60);
    return h2 < 48 ? `${h2}h ${m % 60}m left` : `${Math.floor(h2 / 24)}d ${h2 % 24}h left`;
  }

  // src/modules.ts
  var MODULES = [
    { id: "badges", name: "Badges" },
    { id: "tables", name: "Planet tables" },
    { id: "allyHelp", name: "Ally Help" },
    { id: "templates", name: "Templates" },
    { id: "pve", name: "PVE" },
    { id: "logistics", name: "Logistics" },
    { id: "general", name: "General" }
  ];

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
            "Hover over a badge on the left menu to see what it counted. Click a line to go there.",
            "Click the badge to go straight to the first one, or for Messages to the newest unread one.",
            "Choose which badges you see in Companion settings, or turn them all off.",
            "To pick which messages get a badge, open Messages in the badge settings. For artifacts, flagship modules and crew you choose the lowest tier. At first those three show only Legendary, and routine kinds are off. The messages still arrive and stay unread.",
            "If you mute a planet or moon in the game’s own planet list, its build or shipyard badge is hidden here too.",
            "In that list, an icon shows when a build queue, shipyard or lab is idle. A flask is the lab. On a planet with two shipyards, P is the Planetary Shipyard and O the Orbital Shipyard.",
            "Overview, Buildings, Research and Shipyard have the same icons on the right of the header, for the planet you’re on. They show only while their badge is on in settings. Mute one there and it’s muted everywhere.",
            "Click an icon to hide only that badge on that planet, for 24 hours, 7 days or for good. The icon is then struck through. Click it again to change that.",
            "To get a badge for idle mining ships, enter a number in settings. It shows when more than that many are idle."
          ]
        },
        {
          title: "What they change",
          points: [
            "The game’s own count badges are hidden. You can turn any of them back on in settings.",
            "Some Fleet tab badges count things you could do, such as pirate camps to attack. The Fleet number in the menu leaves those out.",
            "Moons, Outposts and Leader get links in the left menu once you have them, as long as one of their badges is on.",
            "Badges never build, send or buy anything."
          ]
        },
        {
          title: "Good to know",
          points: [
            "With about 40 planets and moons or more, some badges can take an hour or longer to appear the first time.",
            "Without Command Center, a few badges don’t work. Settings shows which."
          ]
        }
      ]
    },
    tables: {
      what: "Planet tables show Buildings, Research and Shipyard as a list, grouped by type.",
      toSettings: "Table settings",
      toGuide: "How planet tables work",
      parts: [
        {
          title: "How to use them",
          points: [
            "Click a section heading to open or close it. It stays that way on every planet.",
            "Click a column heading to sort. A third click brings back the game’s order. Each page remembers its sorting.",
            "A cost in red is more than the planet holds. Hover over it to see how much more you need.",
            "Bring missing, or Bring in the Shipyard, asks which planet to bring it from and opens the Fleet page. With Logistics on, the cargo and ships are filled in.",
            "Hide moves a row to the Hidden section at the bottom. A building is hidden on that planet only.",
            "Damaged buildings you can repair are at the top, even if you hid them.",
            "Search looks in every type. It finds names, descriptions and effects, and in Research also what something unlocks. In the Shipyard it finds ship names only.",
            "The boxes above the list filter it, and each page remembers them. Hover over one to see what it does.",
            "Click a row to see every effect and what is still needed, with links to the game’s page for it.",
            "With Command Center, an opened research has a button to add it to your plan or take it off."
          ]
        },
        {
          title: "What the numbers mean",
          points: [
            "ROI is how many days it takes the extra output to pay for the upgrade, at the resource values in settings.",
            "RSS per energy is what an energy building costs for each unit of energy it adds.",
            "Green marks the lowest ROI you can choose, and the lowest RSS per energy.",
            "All clock times are server time."
          ]
        },
        {
          title: "Good to know",
          points: [
            "While the Research Lab or a shipyard is upgrading, the game takes no new research or ships there, so those buttons are grey. Maintain still works.",
            "If a ship order needs more crew than you have free, you choose which buildings give up workers.",
            "Each click does what the game’s own button does, once.",
            "Demolish and Dismantle ask you first. Cancel asks only when you don’t get everything back.",
            "Demolish all levels, Plan and Add to plan need Command Center."
          ]
        }
      ]
    },
    allyHelp: {
      what: "Ally Help is one page for asking your alliance for help with buildings and research, and for helping them with theirs. It’s in the left menu, above Alliance.",
      toSettings: "Ally Help settings",
      toGuide: "How Ally Help works",
      parts: [
        {
          title: "How to use it",
          points: [
            "Ask for help sends one request to your alliance. Ask for all does that for every job whose button isn’t grey, one a second, and stops if the game refuses one.",
            "Send help sends a brigade by shuttle. Hover over the flight time to see the hydrogen it needs and the planet it leaves from.",
            "Click a planet’s name to open it. Yours opens on Buildings or Research, an ally’s in the galaxy view.",
            "If more than one planet has shuttles, Send from lets you choose which one to use.",
            "When you start research, or a building on a planet that wasn’t building, a small window beside your click offers to ask for help. You can turn it off in settings."
          ]
        },
        {
          title: "Good to know",
          points: [
            "The job that saves the most time comes first in each section. Click a heading to sort by it. Your filter, sorting and closed sections are remembered.",
            "“Up to” is a fifth of the full time, the most we have seen help take off.",
            "Ask for help is grey when help would save less than 10 minutes. You can change that in settings. The small window has no such limit.",
            "Send help is grey when the job finishes before your shuttle gets there.",
            "You can only send help after you research Experience Exchange. Asking doesn’t need it.",
            "The game’s own list is still there: open Alliance, then Help requests."
          ]
        }
      ]
    },
    templates: {
      what: "Templates are fleets you save once and use again. Each is for one exact target, such as Ambush 2, and shows up when you send a fleet there. The Templates tab on the Fleet page lists them all.",
      toSettings: "Template settings",
      toGuide: "How templates work",
      parts: [
        {
          title: "How to use them",
          points: [
            "Open a send window and the template you last used for that target is filled in. Click another one to switch. You can turn this off in settings; the PVE launch bar still fills in what you choose there.",
            "Change the ships or carriers there, then click Save to update the template, or Save as new for a second one.",
            "On the Templates tab, click a row to change it. New template starts an empty one.",
            "Bring in templates copies the ones you saved in the game or in version 0.5 of the Companion. The originals stay as they are."
          ]
        },
        {
          title: "Mining",
          points: [
            "A mining template is a whole fleet or an escort. For an escort, you choose the mining ships in the window and the rest follows.",
            "In an escort, each ship is counted per mining ship, rounded up, or in total."
          ]
        },
        {
          title: "Good to know",
          points: [
            "If the planet doesn’t have every ship, you get what is there and see what is missing.",
            "Templates never send a fleet. You press the button that does.",
            "There are none for Deliver, Swarm hives, the Pirate King or temporary events. The game’s own stay in those windows.",
            "They are saved in this browser, for each player and server."
          ]
        }
      ]
    },
    pve: {
      what: "PVE puts a launch bar at the top of six Fleet tabs: Genesis, Xenoarchaeology, Expeditions, Patrol, Wormholes and Pirates. It shows what you’re about to send and how many are out. It also lists belts to mine or move an outpost to, and systems to survey.",
      toSettings: "PVE settings",
      toGuide: "How PVE works",
      parts: [
        {
          title: "Expeditions and Patrol",
          points: [
            "Choose the zone, depth, mode and hours with the game’s own buttons. They’re the same the next time you open the tab.",
            "Choose the planet and template in the bar, then press Launch. The template is filled in again for the next one.",
            "On Expeditions, tick Leader to send your leader along, if they’re on that planet. You tick it again for each launch.",
            "These fleets leave from the planet on screen. Opening the tab, or choosing a planet in the bar, switches the whole game to that planet.",
            "Launch is off when the game can’t send the fleet, and the bar says why."
          ]
        },
        {
          title: "When a fleet leaves",
          points: [
            "After a launch with one of our buttons, a green message at the bottom says the fleet is on its way. If the game refuses, it’s red and gives the reason. Relocate, surveys and mining from our tables, and Send help count as launches too.",
            "You also hear the game’s launch sound, unless the game is muted or Fleet sounds is at 0.",
            "Our launch buttons are off until the game answers, so a double click sends one fleet. Without an answer they come back after half a minute, and the message says so."
          ]
        },
        {
          title: "Genesis, Wormholes and Pirates",
          points: [
            "Each row has its own planet and template. Nearest is the closest planet that has all the ships of the template, or if none does, some of them.",
            "Nearest knows the ships on your other planets once their counts are loaded, which needs Command Center. Otherwise it goes by distance alone.",
            "Launch from in the bar is for every row on the tab. Change a row’s planet to make an exception for this visit.",
            "Attack or Enter opens the game’s window with both filled in. You send it from there.",
            "A Genesis attack also gets the retreat setting you last chose. Check it before you send."
          ]
        },
        {
          title: "Xenoarchaeology",
          points: ["Send dig opens the game’s window with your planet, your template, and Careful or Fast as you last chose it."]
        },
        {
          title: "Relocate an outpost",
          points: [
            "Relocate on the Outposts page opens a list of the 10 nearest full belts in Dead Space. It starts with what the outpost mines, and Resource switches to another kind.",
            "Relocate in a row sends the outpost there at once, without asking first. A move can’t be cancelled.",
            "The hydrogen comes from the outpost itself. If it holds too little, the cost is red and the button is off.",
            "Belts with a quest, an eruption or a fleet or outpost of yours aren’t listed, nor is one you sent an outpost to in the last 6 hours. For any other belt, type its field ID in the last row.",
            "The game doesn’t say which belts other players’ outposts are on. If it refuses a belt, its answer is in the row."
          ]
        },
        {
          title: "Launch surveys",
          points: [
            "The table at the foot of the Surveys tab lists the 10 nearest systems you can survey. Distances are from the survey planet, which you choose above it.",
            "Survey sends 1 Probe there at once, without your leader. The row leaves and the next system moves up.",
            "Systems aren’t listed for 4 hours after a survey, while a survey of yours is on its way, or before you have fully explored them.",
            "Survey is off when the planet has no Probes or no fleet slot is free. Hover over it to see why."
          ]
        },
        {
          title: "Launch mining",
          points: [
            "The table on Mining, under Missions, lists the 10 nearest belts of one resource. Choose the resource, the launch planet and your mining template above it.",
            "You can list belts in one kind of space only, or set the least richness and the least percent left.",
            "Each row shows how many mining ships empty that belt. The number is amber when the planet has too few ships or escorts, and the hover says which. A row plans at least 20, unless the planet has too few ships or escorts for that.",
            "Click Excavator to mine with Excavators instead. Ships that can’t mine the resource are gray.",
            "Launch opens a window with the fleet filled in. Change any number, tick the leader if they should come along, then press Send fleet.",
            "Templates that follow the mining ships keep their ratio of escorts. A template for a whole fleet sends its own numbers. No escort sends the mining ships and 1 Excavator.",
            "A large fleet mines slower, and Efficiency shows by how much. The fleet still brings home the same amount.",
            "The retreat setting and the Galactic Highway are as you last chose them in the game’s own mining window.",
            "Belts with a fleet or outpost of yours, or reserved for a quest or an alliance, aren’t listed."
          ]
        }
      ]
    },
    logistics: {
      what: "Logistics helps you move resources between your planets.",
      toSettings: "Logistics settings",
      toGuide: "How Logistics works",
      parts: [
        {
          title: "Bring missing",
          points: [
            "In the planet tables, click Bring missing and pick a planet. The Dispatch page opens with the cargo and transports filled in. Check them, then press Dispatch Fleet yourself.",
            "It never loads more than the planet has or its transports can carry, and it leaves the hydrogen the flight needs.",
            "If that doesn’t cover everything, Partial load above Dispatch Fleet shows what will still be missing.",
            "Change any number you like. It won’t be filled in again."
          ]
        },
        {
          title: "Load all",
          points: [
            "On Fleet, under Dispatch, a delivery or transfer has a Load all button above its resources. It loads 100% of every resource there.",
            "Once you pick ships, the hydrogen the flight needs stays behind.",
            "It picks no ships and doesn’t check their room. Fit transports to cargo picks them, and the game warns when they can’t carry it all."
          ]
        },
        {
          title: "Resources on their way",
          points: [
            "Buildings, Research, Shipyard and your moons’ pages list the fleets bringing resources there, the next to land first. The list is hidden when nothing is coming.",
            "It shows transfers, deliveries and loaded fleets coming home. Fleets still mining or exploring aren’t in it, because their cargo can change.",
            "Over storage, in red, is what won’t fit once everything has landed.",
            "Hover over an amount for the exact number, over a countdown for the landing time, or over a mission for its number of ships."
          ]
        },
        {
          title: "Already on its way",
          points: [
            "Bring missing counts deliveries, transfers and loaded fleets coming home as if they had landed, and brings only the rest.",
            "When everything is already coming, the button says On its way. Hover over it to see when the last of it lands."
          ]
        }
      ]
    },
    general: {
      what: "General holds small tools that work on every page: your fleet slots, your to-do list and a switch for a calmer look.",
      toSettings: "General settings",
      toGuide: "How General works",
      parts: [
        {
          title: "Fleet slots",
          points: [
            "The top bar shows how many fleet slots you use and how many you have, such as 7/12. It turns yellow when all are in use, and counts down to the next free one in minutes and seconds.",
            "Fleets on their way home still count. Patrols, logistics routes and moves of the Command Vessel don’t."
          ]
        },
        {
          title: "To-do list",
          points: [
            "Click TO DO on the right edge of the page to open your list. Click anywhere else to close it.",
            "Type a task and press Enter. New ones go on top.",
            "Tick a task when it’s done. Undo brings back the last one you ticked, for up to 24 hours.",
            "Click a task’s text to change it."
          ]
        },
        {
          title: "Tone down the UI",
          points: [
            "Turn this on in General settings if the game looks too busy for you. It’s off until you do.",
            "The left menu gets plain line icons.",
            "Fleets, reports and System messages lose the picture at the front of the row. A player’s own picture on a message stays.",
            "These pictures go too: the large mission on Overview, the ship on the Flagship button, the Construction queue, and the choices in Patrol and Expeditions.",
            "Icons that only repeat the words next to them go. Icons without words stay.",
            "Colors, text and backgrounds stay as they are."
          ]
        },
        {
          title: "Good to know",
          points: [
            "Something wrong? Press Report a problem at the top of Companion settings.",
            "If the game ever warns about unsupported automation, the whole Companion stops at once and says so. It stays off until you turn it on again at the top of Companion settings.",
            "Only you see your to-do list. It’s saved in this browser, for each player and server.",
            "With General off, the slots and the list are hidden and the game has its own look. Your tasks and choices are kept."
          ]
        }
      ]
    }
  };
  var BADGE_HELP = {
    "station-attack": "A station attack alarm is running.",
    storage: "At least one resource on the planet has reached its storage limit.",
    "build-idle": "The planet’s build queue is empty.",
    repairs: "A building is damaged and you can repair it now. An upgrade blocks most repairs, but not of defenses or raid damage.",
    energy: "The planet uses more energy than it makes, and nothing in the build queue covers the gap.",
    "research-idle": "The planet’s lab isn’t researching anything and could start something. Being short of resources doesn’t hide it.",
    artifacts: "You have room to activate another artifact, and one on a planet to use.",
    study: "You have an unidentified artifact that isn’t on its way somewhere, and a free study slot.",
    trader: "You can summon the trader.",
    "yard-idle": "A shipyard on the planet has an empty queue and isn’t being upgraded. The Planetary and the Orbital Shipyard count separately.",
    "ship-repairs": "Damaged ships on a planet or moon can be repaired there now. Mining Vessels and Ice Drills count under maintenance instead.",
    "ship-maintenance": "Mining Vessels or Ice Drills on a planet or moon are damaged.",
    reports: "Routine reports are left out, such as a mining, survey or pirate trip that went well. Expedition and wormhole reports aren’t counted.",
    wormhole: "A wormhole run needs your decision.",
    contracts: "A finished contract is ready to claim.",
    genesis: "A Genesis base is open and no attack on it is under way.",
    "genesis-reports": "A report has arrived since you last opened the Genesis tab.",
    "genesis-core": "A Core signal was found, or a Core run needs your decision.",
    xeno: "You have unread Xeno reports.",
    dig: "A dig site is open and you haven’t started digging.",
    "expedition-slot": "You have fewer than two expeditions running, and the research to send one.",
    "patrol-slot": "You can send another patrol.",
    routes: "A logistics route is switched off.",
    camps: "None of your fleets is on a mission to the camp.",
    wormholes: "The wormhole is open and you have no fleet or run there.",
    surveys: "A survey found something and none of your fleets is on a mission to it.",
    debris: "You can collect debris, and none of your fleets is on a mission to it. This badge is grey.",
    "idle-mining": "More ships of one type are idle than the number you set. No number means no badge.",
    "moon-build": "The moon’s build queue is empty.",
    "moon-yard": "The moon’s dockyard has an empty queue and isn’t being upgraded.",
    "moon-storage": "At least one resource on the moon has reached its storage limit.",
    "moon-energy": "The moon uses more energy than it makes, and nothing in the build queue covers the gap.",
    "help-ask": "A building or research is running, you haven’t asked for help with it, and its Ask for help button isn’t grey.",
    "help-allies": "Allies are asking for help, and your shuttle would get there in time. With no shuttle free, everyone who still needs help counts.",
    relocate: "The outpost is drifting, or its asteroid field has run out. An outpost under construction can’t move yet.",
    "outpost-storage": "At least one resource at the outpost has reached its storage limit, and the outpost isn’t moving.",
    perks: "You have perk points to spend.",
    crew: "Your leader is ready, and you have spare crew that fits an empty slot.",
    "leader-idle": "Your leader is ready, has no mission and is below the level limit.",
    messages: "You have unread messages from players or the game, of the types you chose."
  };

  // src/ui/panel.ts
  var MENUS = [["station", "Station Operations"], ["overview", "Overview"], ["buildings", "Buildings"], ["research", "Research"], ["shipyard", "Shipyard"], ["logistics", "Logistics"], ["fleet", "Fleet"], ["moons", "Moons"], ["outposts", "Outposts"], ["leader", "Leader"], ["help", "Ally Help"], ["messages", "Messages"]];
  var Panel = class {
    doc;
    d;
    dialog;
    constructor(doc2, d) {
      this.doc = doc2;
      this.d = d;
      this.dialog = new Dialog(doc2, "Companion settings", false, `Version ${d.version}`);
      this.dialog.beside = () => {
        try {
          return [this.outs()];
        } catch (e) {
          console.warn("[Nexus Legacy Companion]", e);
          return [];
        }
      };
    }
    /** What's new, and Report a problem. */
    outs() {
      const { d, doc: doc2 } = this;
      const report = this.out("Report a problem", d.problem());
      for (const press2 of ["click", "auxclick"]) report.addEventListener(press2, () => {
        report.href = d.problem();
      });
      const out2 = el(doc2, "div", "nlc-outs");
      const notes = this.out("What’s new", d.notes);
      notes.addEventListener("click", () => d.read());
      out2.append(notes, report);
      return out2;
    }
    /** Looks like a button, and opens a page outside the game in a new tab. */
    out(text, to) {
      const a = el(this.doc, "a", "nlc-btn", text);
      a.href = to;
      a.target = "_blank";
      a.rel = "noreferrer";
      return a;
    }
    /** The open cards, and the open sections in them. Every visit starts with all of them closed (decided 2026-12-28 and 2026-12-29), but for the module the menu was opened for. */
    shown = /* @__PURE__ */ new Set();
    open(at3) {
      if (!this.dialog.isOpen) this.shown.clear();
      if (at3) this.shown.add(at3);
      this.dialog.open((box) => {
        this.fill(box);
        if (at3) box.querySelector(`[data-module="${at3}"]`)?.scrollIntoView();
      });
    }
    /** Keeps the note about late badges right while this menu is open. */
    check() {
      this.told?.();
    }
    told;
    /** Another tab changed the settings while this menu is open. */
    refresh() {
      this.dialog.refresh((box) => this.fill(box));
    }
    fill(box) {
      box.append(this.whole());
      if (this.d.power.running) {
        try {
          this.modules(box);
        } catch (e) {
          console.warn("[Nexus Legacy Companion]", e);
          box.append(el(this.doc, "p", "nlc-warn", "The module settings can’t be shown."));
        }
      }
      if (this.d.power.running) box.append(el(this.doc, "p", "", "Settings are saved for each player and server."));
    }
    /** The switch for the whole Companion. */
    whole() {
      const { power } = this.d;
      const bar = el(this.doc, "div", "nlc-all");
      const says = el(this.doc, "div");
      const state = el(this.doc, "small");
      state.setAttribute("role", "status");
      power.says().forEach((line, i) => state.append(...i ? [el(this.doc, "br")] : [], line));
      says.append(el(this.doc, "h3", "", "Companion"), state);
      if (power.warning) {
        const copy = el(this.doc, "button", "nlc-btn nlc-copy", "Copy details");
        copy.type = "button";
        copy.title = "Copies what the Companion sent in the hour before, for finding the cause";
        const done = (said2) => {
          copy.textContent = said2;
        };
        const text = this.d.report();
        copy.addEventListener("click", () => {
          if (!text) return done("No details were saved");
          void Promise.resolve().then(() => this.doc.defaultView.navigator.clipboard.writeText(text)).then(() => done("Copied"), () => done("Couldn’t copy"));
        });
        says.append(copy);
      }
      bar.append(this.toggle("Companion", power.on, (on) => power.set(on)), says);
      return bar;
    }
    modules(box) {
      const { settings } = this.d;
      const warn = el(this.doc, "p", "nlc-warn");
      warn.setAttribute("role", "status");
      const tell = () => {
        const late = this.d.heldUntil();
        const says = settings.problem || this.d.tableProblem() === "full" ? "Your browser’s storage for this site is full, so changes last only until you close or reload this page." : this.d.tableProblem() ? "You have more planets and moons than the Companion can save, so it reads some of them again after a reload." : late !== null ? `The Companion has reached its limit of reads for this hour. Badges can be late until ${new Date(late).toISOString().slice(11, 16)} UTC.` : "";
        if (says !== warn.textContent) warn.textContent = says;
        warn.hidden = !says;
      };
      tell();
      this.told = () => {
        if (warn.isConnected) tell();
      };
      box.append(warn);
      for (const m of MODULES) box.append(this.module(m.id, m.name, this.sections[m.id](tell), tell));
    }
    /** What each module lets the player choose. */
    sections = { badges: (tell) => this.badges(tell), tables: (tell) => this.tables(tell), allyHelp: (tell) => this.allyHelp(tell), templates: (tell) => this.templates(tell), pve: () => this.pve(), logistics: () => this.logistics(), general: (tell) => this.general(tell) };
    /**
     * One card per module. Its bar holds only the switch, the name and what the switch does, so nothing else can look switched.
     * A click on the bar beside the switch closes or opens the card. The switch works either way.
     * The guide button and the settings sit below the bar. The settings show only while the module is on.
     */
    module(id2, name, body, tell) {
      const { settings } = this.d;
      const s = el(this.doc, "section", "nlc-card");
      s.dataset.module = id2;
      const how = el(this.doc, "button", "nlc-btn", GUIDE[id2].toGuide);
      how.type = "button";
      how.addEventListener("click", () => {
        this.dialog.close();
        this.d.openGuide(id2);
      });
      const bar = el(this.doc, "div", "nlc-bar");
      const says = el(this.doc, "div");
      const state = el(this.doc, "small");
      const title = el(this.doc, "h3");
      const fold = el(this.doc, "button", "nlc-fold", name);
      fold.type = "button";
      title.append(fold);
      says.append(title, state);
      const show = (on) => {
        body.hidden = !on;
        state.textContent = on ? "Module is on" : "Module is off. Your choices are kept for when you turn it on again.";
      };
      bar.append(this.toggle(`${name} module`, settings.isModuleOn(id2), (on) => {
        settings.change((d) => {
          d.modulesOff = on ? d.modulesOff.filter((x) => x !== id2) : [.../* @__PURE__ */ new Set([...d.modulesOff, id2])];
        });
        show(on);
        tell();
      }), says);
      show(settings.isModuleOn(id2));
      const inside2 = el(this.doc, "div", "nlc-in");
      inside2.append(how, body);
      const lay = (open2) => {
        inside2.hidden = !open2;
        fold.setAttribute("aria-expanded", String(open2));
      };
      lay(this.shown.has(id2));
      fold.addEventListener("click", () => {
        const open2 = !!inside2.hidden;
        if (open2) this.shown.add(id2);
        else this.shown.delete(id2);
        lay(open2);
      });
      s.append(bar, inside2);
      return s;
    }
    /** A part of a card with its own heading, which opens and closes it. Closed at first, like the cards. */
    part(name, inside2, level = "h4") {
      const s = el(this.doc, "section", "nlc-part");
      const head = el(this.doc, level);
      const fold = el(this.doc, "button", "nlc-fold", name);
      fold.type = "button";
      head.append(fold);
      const body = el(this.doc, "div");
      body.append(...inside2);
      const key2 = `${level}:${name}`;
      const lay = (open2) => {
        body.hidden = !open2;
        fold.setAttribute("aria-expanded", String(open2));
      };
      lay(this.shown.has(key2));
      fold.addEventListener("click", () => {
        const open2 = !!body.hidden;
        if (open2) this.shown.add(key2);
        else this.shown.delete(key2);
        lay(open2);
      });
      s.append(head, body);
      return s;
    }
    /** Rows under small headings, in two columns where there is room. */
    groups(list5) {
      const box = el(this.doc, "div", "nlc-list");
      for (const [name, rows2] of list5) {
        const s = el(this.doc, "section");
        s.append(el(this.doc, "h5", "", name), ...rows2);
        box.append(s);
      }
      return box;
    }
    badges(tell) {
      const { settings } = this.d;
      const box = el(this.doc, "div");
      const noBadge = el(this.doc, "p", "nlc-warn", "Unread messages is off under Our Badges, so none of these show.");
      const isOff = () => {
        noBadge.hidden = settings.isOn("messages");
      };
      isOff();
      const ours = this.groups(MENUS.map(([menu, name]) => [name, BADGES.filter((b) => b.menu === menu).map((b) => this.row(b.label, b.tabOnly ? "On its Fleet tab only" : this.d.trouble(b.id), this.toggle(b.label, settings.isOn(b.id), (on) => {
        settings.change((s) => {
          s.off = on ? s.off.filter((x) => x !== b.id) : [.../* @__PURE__ */ new Set([...s.off, b.id])];
        });
        isOff();
        tell();
      })))]));
      const mining = el(this.doc, "div", "nlc-list");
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
        mining.append(this.row(name, "", i));
      }
      const places2 = [...new Set(GAME_BADGES.map((b) => b.where))];
      const game = this.groups(places2.map((where) => [where, GAME_BADGES.filter((b) => b.where === where).map((b) => this.row(b.label, "", this.toggle(`${where}, ${b.label}`, settings.data.game.includes(b.id), (on) => {
        settings.change((s) => {
          s.game = on ? [.../* @__PURE__ */ new Set([...s.game, b.id])] : s.game.filter((x) => x !== b.id);
        });
        tell();
      })))]));
      const fresh = this.d.unknown();
      box.append(
        this.part("Our Badges", [ours]),
        this.part("Idle Mining Ships", [el(this.doc, "p", "", `Shows a badge on Mining when more than this many are idle. Leave a box empty for no badge.${this.d.trouble("idle-mining") ? ` ${this.d.trouble("idle-mining")}` : ""}`), mining]),
        this.part("The Game’s Own Badges", [el(this.doc, "p", "", "Hidden until you turn one on. New ones the game adds always show."), game, ...fresh.length ? [el(this.doc, "p", "", `New game badges found on this page, not on our list yet: ${fresh.join(", ")}`)] : []]),
        this.part("Messages", [noBadge, ...this.messages(tell)])
      );
      return box;
    }
    /** Which kinds of message get a badge. */
    messages(tell) {
      const { settings } = this.d;
      const change = (fn) => {
        settings.change((s) => fn(s.messages));
        tell();
      };
      const tiers = TIERED.map(({ id: id2, label: label2 }) => {
        const pick = el(this.doc, "select", "nlc-pick");
        pick.setAttribute("aria-label", `${label2}: lowest tier with a badge`);
        TIER_NAMES.forEach((name, i) => pick.append(new Option(i === 0 ? "All" : i === TIER_NAMES.length - 1 ? `${name} only` : `${name} or higher`, String(i))));
        pick.value = String(settings.data.messages.from[id2] ?? 0);
        pick.addEventListener("change", () => change((c) => {
          if (Number(pick.value)) c.from[id2] = Number(pick.value);
          else delete c.from[id2];
        }));
        return this.row(label2, "", pick);
      });
      const list5 = (rows2) => {
        const l = el(this.doc, "div", "nlc-list");
        l.append(...rows2);
        return l;
      };
      return [
        this.part("Lowest tier that gets a badge", [list5(tiers)], "h5"),
        ...KINDS.map(([name, kinds2]) => this.part(name, [list5(kinds2.map(({ id: id2, label: label2 }) => this.row(label2, "", this.toggle(label2, !settings.data.messages.off.includes(id2), (on) => change((c) => {
          c.off = on ? c.off.filter((x) => x !== id2) : [.../* @__PURE__ */ new Set([...c.off, id2])];
        })))))], "h5"))
      ];
    }
    tables(tell) {
      const { settings } = this.d;
      const box = el(this.doc, "div");
      const grid = el(this.doc, "div", "nlc-vals");
      const inputs = RES.map((r) => {
        const i = el(this.doc, "input", "nlc-num");
        i.type = "number";
        i.min = "0";
        i.step = "any";
        i.inputMode = "decimal";
        i.setAttribute("aria-label", `Value of ${RES_NAMES[r]}`);
        i.value = String(settings.data.tables.values[r] ?? DEFAULT_VALUES[r]);
        i.addEventListener("input", () => {
          const n = Number(i.value);
          if (i.value.trim() === "" || !Number.isFinite(n) || n < 0) return;
          settings.change(({ tables: { values } }) => {
            if (n === DEFAULT_VALUES[r]) delete values[r];
            else values[r] = n;
          });
          tell();
        });
        i.addEventListener("change", () => {
          i.value = String(settings.data.tables.values[r] ?? DEFAULT_VALUES[r]);
        });
        const line = this.row(RES_NAMES[r], "", i);
        const pic = el(this.doc, "img");
        pic.src = resArt(r);
        pic.alt = "";
        line.firstElementChild.prepend(pic);
        grid.append(line);
        return i;
      });
      const back = el(this.doc, "button", "nlc-btn bad", "Restore defaults");
      back.type = "button";
      back.addEventListener("click", () => {
        settings.change((s) => {
          s.tables.values = {};
        });
        inputs.forEach((i, n) => {
          i.value = String(DEFAULT_VALUES[RES[n]]);
        });
        tell();
      });
      box.append(el(this.doc, "h4", "", "Resource values"), el(this.doc, "p", "", "ROI and RSS per energy use these."), grid, back);
      return box;
    }
    allyHelp(tell) {
      const { settings } = this.d;
      const box = el(this.doc, "div");
      const number = (name, key2, step) => {
        const i = el(this.doc, "input", "nlc-num");
        i.type = "number";
        i.min = "0";
        i.step = step;
        i.inputMode = "decimal";
        i.setAttribute("aria-label", name);
        i.value = String(settings.data.help[key2]);
        i.addEventListener("input", () => {
          const n = Number(i.value);
          if (i.value.trim() === "" || !Number.isFinite(n) || n < 0) return;
          settings.change((s) => {
            s.help[key2] = n;
          });
          tell();
        });
        i.addEventListener("change", () => {
          i.value = String(settings.data.help[key2]);
        });
        return this.row(name, "", i);
      };
      const offer2 = "Offer to ask for help when a building or research starts";
      box.append(
        number("Least time help must save before the Ask buttons work, in minutes", "minutes", "1"),
        this.row(offer2, "", this.toggle(offer2, settings.data.help.offer, (on) => {
          settings.change((s) => {
            s.help.offer = on;
          });
          tell();
        })),
        el(this.doc, "p", "", "The two badges are in the Badges settings, under Ally Help.")
      );
      return box;
    }
    templates(tell) {
      const { settings } = this.d;
      const box = el(this.doc, "div");
      const fill2 = "Fill in the matching template when a send window opens";
      box.append(this.row(fill2, "", this.toggle(fill2, settings.data.templates.fill, (on) => {
        settings.change((s) => {
          s.templates.fill = on;
        });
        tell();
      })));
      return box;
    }
    pve() {
      const box = el(this.doc, "div");
      box.append(this.row("Launch bar", "At the top of the Genesis, Xenoarchaeology, Expeditions, Patrol, Wormholes and Pirates tabs", el(this.doc, "span")));
      box.append(this.row("Relocate an outpost", "A list of belts instead of the game’s form", el(this.doc, "span")));
      box.append(this.row("Launch surveys", "The nearest systems, at the foot of the Surveys tab", el(this.doc, "span")));
      box.append(this.row("Launch mining", "The nearest belts on the Mining page, with your mining template", el(this.doc, "span")));
      return box;
    }
    logistics() {
      const box = el(this.doc, "div");
      box.append(this.row("Bring missing", "Fills in the Dispatch page and counts what is already on its way", el(this.doc, "span")));
      box.append(this.row("Resources on their way", "On Buildings, Research, Shipyard and moons", el(this.doc, "span")));
      return box;
    }
    general(tell) {
      const { settings } = this.d;
      const box = el(this.doc, "div");
      const calm = "Tone down the UI";
      box.append(this.row(calm, "Turn this on if the game looks too loud to you. The left menu gets plain line icons, and lists of fleets and reports lose the picture at the front of each row, and icons that only repeat the words next to them are gone.", this.toggle(calm, !!settings.data.calm, (on) => {
        settings.change((s) => {
          if (on) s.calm = true;
          else delete s.calm;
        });
        tell();
      })));
      box.append(this.row("Fleet slots", "In use and in total, in the game’s top bar", el(this.doc, "span")));
      box.append(this.row("To-do list", "Your own list, on the right edge of every page", el(this.doc, "span")));
      return box;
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
    open(at3) {
      this.dialog.open((box) => {
        this.listOpen = false;
        this.fill(box);
        if (at3) box.querySelector(`[data-module="${at3}"]`)?.scrollIntoView();
      });
    }
    /** A module was turned on or off in another tab. A list the player opened stays open. */
    refresh() {
      this.dialog.refresh((box) => this.fill(box));
    }
    fill(box) {
      if (this.d.off()) box.append(el(this.doc, "p", "nlc-off", "The Companion is off. Turn it on in Companion settings."));
      for (const m of MODULES) box.append(this.section(m.id, m.name));
    }
    section(id2, name) {
      const entry2 = GUIDE[id2];
      const s = el(this.doc, "section", "nlc-guide");
      s.dataset.module = id2;
      const bar = el(this.doc, "div", "nlc-mod");
      const to = el(this.doc, "button", "nlc-btn", entry2.toSettings);
      to.type = "button";
      to.addEventListener("click", () => {
        this.dialog.close();
        this.d.openSettings(id2);
      });
      bar.append(el(this.doc, "h3", "", name));
      if (!this.d.off()) bar.append(to);
      s.append(bar);
      if (!this.d.off() && !this.d.isOn(id2)) s.append(el(this.doc, "p", "nlc-off", "Off. Turn it on in Companion settings."));
      s.append(el(this.doc, "p", "", entry2.what));
      const parts = el(this.doc, "div", "nlc-two");
      for (const { title, points } of entry2.parts) {
        const part = el(this.doc, "div");
        const list5 = el(this.doc, "ul");
        list5.append(...points.map((t) => el(this.doc, "li", "", t)));
        part.append(el(this.doc, "h4", "", title), list5);
        parts.append(part);
      }
      s.append(parts);
      if (id2 === "badges") s.append(this.meanings());
      return s;
    }
    meanings() {
      const all = el(this.doc, "details");
      all.open = this.listOpen;
      all.addEventListener("toggle", () => {
        if (all.isConnected) this.listOpen = all.open;
      });
      const list5 = el(this.doc, "div", "nlc-list");
      for (const [name, badges] of badgeGroups()) {
        const g = el(this.doc, "section");
        const dl = el(this.doc, "dl");
        for (const b of badges) dl.append(el(this.doc, "dt", "", b.label), el(this.doc, "dd", "", BADGE_HELP[b.id] ?? ""));
        g.append(el(this.doc, "h5", "", name), dl);
        list5.append(g);
      }
      all.append(el(this.doc, "summary", "", "What each badge means"), list5);
      return all;
    }
  };
  function badgeGroups() {
    const out2 = [];
    for (const [menu, name] of MENUS) {
      out2.push([name, BADGES.filter((b) => b.menu === menu && !b.tabOnly)]);
      if (menu === "fleet") out2.push(["Fleet tabs only", BADGES.filter((b) => b.tabOnly)], ["Mining", BADGES.filter((b) => b.menu === "mining")]);
    }
    return out2;
  }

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
  function readRelease(raw2) {
    const r = raw2;
    if (!r || typeof r !== "object") return null;
    if (typeof r.version !== "string" || !SHAPE.test(r.version)) return null;
    if (typeof r.sha256 !== "string" || !/^[0-9a-f]{64}$/.test(r.sha256)) return null;
    if (typeof r.size !== "number" || !(r.size > 0)) return null;
    return { version: r.version, sha256: r.sha256, size: r.size };
  }
  async function sha256(bytes) {
    return [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  // src/ui/shell.ts
  var WITH_MENU = /^\/(overview|buildings|research|shipyard|fleet|mining|galaxy|logistics|messages|alliance|rift-project|alliances|diplomacy|market|rankings|planets|moons|command-center|leadership|stations|profile|players)(\/|$)/;
  var MISSING_MS = 1e4;
  var Shell = class {
    d;
    doc;
    timer = null;
    missing = null;
    corner = null;
    watch;
    gone = false;
    constructor(d) {
      this.d = d;
      this.doc = d.win.document;
      this.watch = new d.win.MutationObserver(() => {
        if (this.timer !== null) return;
        this.timer = d.win.setTimeout(() => {
          this.timer = null;
          if (!this.gone && d.page()) this.place();
        }, 120);
      });
    }
    start() {
      if (this.gone) return;
      this.watch.observe(this.doc.body, { childList: true, subtree: true });
      this.place();
    }
    /** Puts the links in the menu when they aren't there, and says when the Companion is off. */
    place() {
      if (this.gone) return;
      const foot = this.doc.querySelector("aside.sidebar .sidebar-footer");
      if (foot && !foot.querySelector(".nlc-open")) {
        foot.prepend(
          this.link("nlc-guide-open", "Companion guide", "/images/nav/guide.webp", this.d.openGuide),
          this.link("nlc-open", "Companion settings", "/images/nav/commandCenter.webp", this.d.openSettings)
        );
      }
      const open2 = foot?.querySelector(".nlc-open");
      const tag = open2?.querySelector(".nlc-tag");
      if (this.d.isOn()) tag?.remove();
      else if (open2 && !tag) open2.append(el(this.doc, "span", "sidebar-badge nlc-tag", "Off"));
      this.placeCorner(!foot && WITH_MENU.test(this.d.win.location.pathname));
    }
    remove() {
      this.gone = true;
      this.watch.disconnect();
      this.placeCorner(false);
      for (const e of this.doc.querySelectorAll(".nlc-open,.nlc-guide-open,.nlc-shade")) e.remove();
    }
    placeCorner(needed) {
      if (!needed) {
        if (this.missing !== null) this.d.win.clearTimeout(this.missing);
        this.missing = null;
        this.corner?.remove();
        this.corner = null;
        return;
      }
      if (this.corner && !this.corner.isConnected) this.doc.body.append(this.corner);
      if (this.corner || this.missing !== null) return;
      this.missing = this.d.win.setTimeout(() => {
        const b = el(this.doc, "button", "nlc-corner", "Companion settings");
        b.type = "button";
        b.addEventListener("click", () => this.d.openSettings());
        this.corner = b;
        this.doc.body.append(b);
      }, MISSING_MS);
    }
    link(cls, label2, art, open2) {
      const b = el(this.doc, "button", `sidebar-link ${cls}`);
      b.type = "button";
      const icon = el(this.doc, "span", "sidebar-link-icon sidebar-link-art");
      icon.style.backgroundImage = `url(${art})`;
      icon.setAttribute("aria-hidden", "true");
      b.append(icon, el(this.doc, "span", "sidebar-link-label", label2));
      b.addEventListener("click", open2);
      return b;
    }
  };

  // src/ui/news.ts
  var NAME = "news";
  var NEW_MS = 24 * 60 * 6e4;
  var News = class {
    d;
    doc;
    line = null;
    watch;
    /** Holds on this page also when it can't be saved. */
    closed = false;
    before;
    noted = false;
    constructor(d) {
      this.d = d;
      this.doc = d.win.document;
      this.watch = new d.win.ResizeObserver(() => this.room());
      this.before = Number(d.saved.read("update")?.at) > 0;
      d.saved.onOtherTab((name) => {
        if (name === NAME) this.place();
      });
    }
    /** Writes down that this version runs here, once, and only where the Companion is on. */
    note() {
      if (this.noted) return;
      this.noted = true;
      const { version, saved: saved2 } = this.d;
      const seen = this.seen();
      if (seen && !newer(version, seen.version)) return;
      const since = seen ? seen.since : this.before ? void 0 : Date.now();
      saved2.write(NAME, { version, done: since !== void 0 && Date.now() - since < NEW_MS, since });
    }
    /** Shows the line or takes it away. It needs the game's own page around it, so the login page doesn't have it. */
    place() {
      if (this.d.isOn()) this.note();
      const seen = this.seen();
      const { doc: doc2, d } = this;
      const inGame = !!doc2.querySelector("aside.sidebar") || !!this.line && WITH_MENU.test(d.win.location.pathname);
      const due = !this.closed && inGame && d.isOn() && seen?.version === d.version && !seen.done;
      if (!due) return this.remove();
      if (this.line?.isConnected) return;
      this.line ??= this.draw();
      doc2.body.prepend(this.line);
      this.watch.observe(this.line);
      this.room();
    }
    /** The player has seen the notes or closed the line. */
    done() {
      this.closed = true;
      const seen = this.seen();
      if (seen?.version === this.d.version) this.d.saved.write(NAME, { ...seen, done: true });
      this.remove();
    }
    remove() {
      if (!this.line) return;
      this.watch.disconnect();
      this.line.remove();
      this.line = null;
      this.doc.getElementById("nlc-room")?.remove();
    }
    seen() {
      const s = this.d.saved.read(NAME);
      return typeof s?.version === "string" && /^\d+\.\d+\.\d+$/.test(s.version) ? { version: s.version, done: s.done === true, since: typeof s.since === "number" ? s.since : void 0 } : null;
    }
    /** The line can wrap on a narrow screen. While the updater's own bar is up it is hidden, and takes no room. */
    room() {
      const high = this.line?.isConnected ? this.line.offsetHeight : 0;
      if (high) addStyle(this.doc, "nlc-room", `:root:root{--safe-area-top:${high}px}`);
      else this.doc.getElementById("nlc-room")?.remove();
    }
    draw() {
      const line = el(this.doc, "div", "nlc-new");
      line.setAttribute("role", "status");
      const to = el(this.doc, "a", "", "See what’s new");
      to.href = this.d.notes;
      to.target = "_blank";
      to.rel = "noreferrer";
      const done = () => this.done();
      to.addEventListener("click", done);
      to.addEventListener("auxclick", (e) => {
        if (e.button === 1) done();
      });
      const x = el(this.doc, "button", "", "×");
      x.type = "button";
      x.title = "Close";
      x.setAttribute("aria-label", "Close");
      x.addEventListener("click", done);
      line.append(el(this.doc, "span", "", `Nexus Legacy Companion was updated to ${this.d.version}.`), to, x);
      return line;
    }
  };

  // src/ui/report.ts
  function browserName(nav) {
    const ua = nav.userAgent;
    const brand = nav.userAgentData?.brands?.map((b) => b.brand).find((b) => b !== "Chromium" && !/not.*brand/i.test(b));
    const name = brand?.replace(/^(Google|Microsoft) /, "") ?? [["Edg", "Edge"], ["OPR", "Opera"], ["Firefox", "Firefox"], ["Chrome", "Chrome"], ["Safari", "Safari"]].find(([k2]) => ua.includes(`${k2}/`))?.[1] ?? "Unknown browser";
    const system = nav.userAgentData?.platform || [["Android", "Android"], ["iPhone", "iOS"], ["iPad", "iOS"], ["Windows", "Windows"], ["Mac OS", "macOS"], ["CrOS", "ChromeOS"], ["Linux", "Linux"]].find(([k2]) => ua.includes(k2))?.[1];
    return system ? `${name} on ${system}` : name;
  }
  function reportAddress(repo, version, browser, on, isOn3) {
    const off2 = MODULES.filter((m) => !isOn3(m.id)).map((m) => m.name);
    const modules = !on ? "The whole Companion is off" : off2.length ? `Off: ${off2.join(", ")}` : "All on";
    return `https://github.com/${repo}/issues/new?${new URLSearchParams({ template: "1-bug.yml", version, browser, modules })}`;
  }

  // src/badges/relied.ts
  var HEADERS = { ...HEROES, "/overview": ".ov-hero" };

  // src/ui/idle.ts
  var DAY = 864e5;
  var keyOf = (i) => i.yard ?? i.queue;
  var IdleIcons = class {
    doc;
    d;
    look;
    box = null;
    /** The game's own class gives an icon the look of the planet list. */
    constructor(doc2, d, look = "") {
      this.doc = doc2;
      this.look = look;
      this.d = d;
    }
    /** Puts exactly these icons in `home`, after what the game has there. Cheap to call again: it touches only what differs. */
    draw(home, where, list5) {
      const at3 = where();
      if (!at3) return;
      const have2 = [...home.querySelectorAll(":scope>.nlc-idle-b")];
      for (const b of have2) if (!list5.some((i) => keyOf(i) === b.dataset.k)) b.remove();
      let last = null;
      for (const i of list5) {
        let b = have2.find((x) => x.dataset.k === keyOf(i));
        if (!b) {
          b = this.icon(i, where);
          const next = last ? last.nextElementSibling : home.querySelector(":scope>.nlc-idle-b");
          home.insertBefore(b, next);
        }
        last = b;
        const muted = this.d.muted(at3, i);
        if (b.classList.contains("is-muted") !== muted) b.classList.toggle("is-muted", muted);
        const say = `${muted ? "Hidden reminder: " : ""}${i.name} idle`;
        if (b.title !== say) {
          b.title = say;
          b.setAttribute("aria-label", say);
        }
      }
    }
    icon(i, where) {
      const b = el(this.doc, "button", `${this.look ? `${this.look} is-${i.queue} ` : ""}nlc-idle-b`);
      b.type = "button";
      b.dataset.idle = i.queue;
      b.dataset.k = keyOf(i);
      if (i.yard) b.dataset.yard = i.yard === "orbital" ? "O" : "P";
      b.setAttribute("aria-haspopup", "dialog");
      b.append(el(this.doc, "span", `${this.look ? "ui-icon " : ""}nlc-idle-i`));
      b.addEventListener("click", () => {
        const at3 = where();
        if (at3) this.ask(at3, i, b);
      });
      return b;
    }
    /** The same choices as behind the game's icon. Its planet list stays open while a window with this mark is up. */
    ask(at3, i, from) {
      this.close();
      const title = i.queue === "shipyard" ? "Shipyard idle" : `${i.name} idle`;
      const box = el(this.doc, "dialog", "qol-idle-dialog nlc-idle-ask");
      box.dataset.colonyIdleDialog = "true";
      box.setAttribute("aria-label", title);
      const panel = el(this.doc, "div", "qol-idle-panel");
      const head = el(this.doc, "header");
      const button = (text, press2) => {
        const b = el(this.doc, "button", "", text);
        b.type = "button";
        b.addEventListener("click", () => {
          press2();
          this.close();
        });
        return b;
      };
      const options2 = el(this.doc, "div", "qol-idle-options");
      head.append(el(this.doc, "h2", "", title), button("Close", () => void 0));
      const mute = (text, until3) => options2.append(button(text, () => this.d.mute(at3, i, until3())));
      mute("Hide for 24 hours", () => this.d.now() + DAY);
      mute("Hide for 7 days", () => this.d.now() + 7 * DAY);
      mute("Hide indefinitely", () => "forever");
      if (this.d.muted(at3, i)) mute("Show reminder again", () => null);
      panel.append(head, el(this.doc, "p", "", i.yard ? `${at3.name}, ${i.name}` : at3.name), options2);
      box.append(panel);
      box.addEventListener("click", (e) => {
        if (e.target === box) this.close();
      });
      box.addEventListener("keydown", (e) => {
        if (e.key === "Escape") e.stopPropagation();
      });
      box.addEventListener("close", () => {
        if (this.box === box) this.box = null;
        box.remove();
        if (from.isConnected) from.focus({ preventScroll: true });
      });
      this.doc.body.append(box);
      this.box = box;
      box.showModal();
    }
    close() {
      this.box?.close();
    }
  };

  // src/ui/headers.ts
  var HeaderReminders = class {
    d;
    doc;
    icons;
    box;
    constructor(doc2, d) {
      this.doc = doc2;
      this.d = d;
      this.icons = new IdleIcons(doc2, d);
      this.box = el(doc2, "div", "nlc-idles");
      this.box.dataset.nlcKeep = "";
      this.box.setAttribute("role", "group");
      this.box.setAttribute("aria-label", "Idle reminders");
    }
    /** Cheap to call again: it touches only what differs. */
    check() {
      const path = this.doc.location.pathname.replace(/\/$/, "");
      const header = this.header(path);
      const now = header && this.d.here();
      if (!header || !now || !now.idle.length) return this.remove();
      this.icons.draw(this.box, () => this.d.here()?.at ?? null, now.idle);
      if (this.box.parentElement !== header) header.append(this.box);
    }
    header(path) {
      const place = PLACES2.find((p) => p.page === path);
      return (place && this.doc.querySelector(`${place.selector}>.nlc-t>.t-head`)) ?? (path in HEADERS ? this.doc.querySelector(HEADERS[path]) : null);
    }
    remove() {
      if (this.box.contains(this.doc.activeElement)) this.doc.activeElement.blur();
      this.icons.close();
      this.box.remove();
    }
  };

  // src/ui/picker.ts
  var LIST = ".planet-switcher-dropdown";
  function placeOf2(row4) {
    for (const f of around(row4).slice(0, 1)) for (const part of [propsOf(f).children].flat(3)) {
      const { location: at3, name } = part?.props ?? {};
      if ((at3?.type === "planet" || at3?.type === "moon") && Number.isSafeInteger(at3.id)) return { kind: at3.type, id: at3.id, name: String(name ?? "") };
    }
    return null;
  }
  var Picker = class {
    doc;
    d;
    icons;
    constructor(doc2, d) {
      this.doc = doc2;
      this.d = d;
      this.icons = new IdleIcons(doc2, d, "qol-idle-trigger");
    }
    /** Cheap to call again: it touches only what differs. */
    check() {
      const list5 = this.doc.querySelector(LIST);
      if (!list5) return this.icons.close();
      let two = false;
      let lab = false;
      for (const row4 of list5.querySelectorAll(".ps-item")) {
        const at3 = placeOf2(row4);
        const yards = at3 ? this.d.yards(at3) : void 0;
        const research2 = at3 ? this.d.research(at3) : [];
        if (yards || research2.length) this.draw(row4, [...yards ?? [], ...research2], !!yards);
        else this.leave(row4);
        two ||= !!yards?.some((y) => y.yard);
        lab ||= research2.length > 0;
      }
      for (const [key2, on] of [["nlcTwo", two], ["nlcLab", lab]]) if (on !== key2 in list5.dataset) {
        if (on) list5.dataset[key2] = "";
        else delete list5.dataset[key2];
      }
    }
    draw(row4, idle, instead) {
      for (const b of row4.querySelectorAll(".qol-idle-trigger.is-shipyard:not(.nlc-idle-b)")) {
        if (!instead) delete b.dataset.nlcOff;
        else if (!b.dataset.nlcOff) b.dataset.nlcOff = "1";
      }
      const theirs = row4.querySelector(":scope > .qol-idle:not(.nlc-idle)");
      let extra = row4.querySelector(":scope > .nlc-idle");
      if (theirs || !idle.length) {
        extra?.remove();
        extra = null;
      } else if (!extra) {
        extra = el(this.doc, "span", "qol-idle nlc-idle");
        row4.append(extra);
      }
      const home = theirs ?? extra;
      if (home) this.icons.draw(home, () => placeOf2(row4), idle);
    }
    leave(row4) {
      for (const x of row4.querySelectorAll(".nlc-idle-b,.nlc-idle")) x.remove();
      for (const b of row4.querySelectorAll("[data-nlc-off]")) delete b.dataset.nlcOff;
    }
    remove() {
      this.icons.close();
      for (const row4 of this.doc.querySelectorAll(`${LIST} .ps-item`)) this.leave(row4);
      for (const list5 of this.doc.querySelectorAll(LIST)) {
        delete list5.dataset.nlcTwo;
        delete list5.dataset.nlcLab;
      }
    }
  };

  // src/update/record.ts
  var TRIES = 2;
  var NAME2 = "update";
  var count2 = (c) => c && typeof c.version === "string" && typeof c.n === "number" ? { version: c.version, n: c.n } : null;
  function readRecord(saved2) {
    const r = saved2.read(NAME2) ?? {};
    const t = r.trouble;
    const again = r.retry;
    return {
      at: typeof r.at === "number" && Number.isFinite(r.at) ? r.at : 0,
      retry: again && typeof again.n === "number" && typeof again.next === "number" ? { n: again.n, next: again.next } : null,
      trouble: t && typeof t.at === "number" && typeof t.file === "string" && typeof t.why === "string" ? { at: t.at, file: t.file, why: t.why } : null,
      fails: count2(r.fails),
      misses: count2(r.misses),
      starts: Array.isArray(r.starts) ? r.starts.filter((s) => s && typeof s.id === "string" && typeof s.version === "string" && typeof s.at === "number").slice(-20) : [],
      closed: typeof r.closed === "string" ? r.closed : ""
    };
  }
  function changeRecord(saved2, fn) {
    const r = readRecord(saved2);
    fn(r);
    return saved2.write(NAME2, r) === "saved";
  }
  var countOf = (c, version) => c?.version === version ? c.n : 0;
  var isBad = (r, version) => countOf(r.fails, version) >= TRIES;

  // src/update/launch.ts
  var SETTLED_MS = 5e3;
  var SETTLED_AT_MOST_MS = 2e4;
  var STUCK_MS = 45e3;
  function launch2(win2, saved2, installed, run, update) {
    if (win2.top !== win2 || win2.__nlc1) return;
    if (win2.__nlcSaved) return run();
    const running2 = update();
    const found = usable(saved2, installed);
    if (!found) return run();
    const { version, code } = found;
    const id2 = Math.random().toString(36).slice(2);
    const doc2 = win2.document;
    if (!changeRecord(saved2, (r) => {
      r.starts.push({ id: id2, version, at: Date.now() });
    })) return run();
    const settled = () => {
      win2.removeEventListener("pagehide", settled);
      doc2.removeEventListener("visibilitychange", hidden);
      changeRecord(saved2, (r) => {
        r.starts = r.starts.filter((s) => s.id !== id2);
      });
    };
    const hidden = () => {
      if (doc2.visibilityState === "hidden") settled();
    };
    try {
      running2(version);
      win2.__nlcSaved = version;
      new win2.Function(code)();
    } catch (e) {
      settled();
      running2(installed);
      console.warn("[Nexus Legacy Companion]", e);
      if (e instanceof win2.EvalError) {
        saved2.dropScript();
        return run();
      }
      const noted = failed(saved2, version, 1);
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
      if (countOf(readRecord(saved2).fails, version)) changeRecord(saved2, (r) => {
        r.fails = null;
      });
    };
    win2.setTimeout(started, SETTLED_AT_MOST_MS);
    const wait = () => win2.setTimeout(started, SETTLED_MS);
    if (doc2.readyState === "complete") wait();
    else win2.addEventListener("load", wait, { once: true });
  }
  function usable(saved2, installed) {
    const code = saved2.script();
    if (code === null) return null;
    const version = versionOf(code);
    if (version === null || !newer(version, installed)) {
      saved2.dropScript();
      return null;
    }
    const now = Date.now();
    const stuck = readRecord(saved2).starts.filter((s) => now - s.at > STUCK_MS || s.at > now);
    if (stuck.length) {
      const ids2 = new Set(stuck.map((s) => s.id));
      changeRecord(saved2, (r) => {
        r.starts = r.starts.filter((s) => !ids2.has(s.id));
      });
      const here = stuck.filter((s) => s.version === version && s.at <= now).length;
      if (here) failed(saved2, version, here);
    }
    if (!isBad(readRecord(saved2), version)) return { version, code };
    saved2.dropScript();
    return null;
  }
  function failed(saved2, version, times2) {
    const noted = changeRecord(saved2, (r) => {
      r.fails = { version, n: countOf(r.fails, version) + times2 };
    });
    if (isBad(readRecord(saved2), version)) saved2.dropScript();
    return noted;
  }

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
  var FIELDS2 = 'textarea,[contenteditable=""],[contenteditable="true"],input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=hidden])';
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
      for (const f of this.doc.querySelectorAll(FIELDS2)) if (!this.before.has(f)) this.before.set(f, textOf(f));
    };
    unsaved() {
      for (const f of this.doc.querySelectorAll(FIELDS2)) {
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

  // src/update/power.ts
  var NAME3 = "off";
  var RELOAD_MS = 8e3;
  var LOOK_MS8 = 5e3;
  var IDLE_MS = 6e4;
  function readOff(saved2) {
    const r = saved2.read(NAME3);
    return r && typeof r.at === "number" && typeof r.version === "string" ? { at: r.at, version: r.version, ...r.why === "automation" ? { why: r.why } : {}, ...r.seen ? { seen: true } : {} } : null;
  }
  var Power = class {
    /** What the switch shows. */
    on;
    /** Whether the modules run on this page. */
    running;
    d;
    act;
    startedOff;
    note = "";
    waiting = false;
    /** The warning, for as long as it couldn't be saved. */
    unsaved = null;
    closed = false;
    constructor(d) {
      this.d = d;
      this.on = this.running = readOff(d.saved) === null;
      this.startedOff = !this.on;
      this.act = new Activity(d.win.document, () => Date.now());
      d.saved.onOtherTab((name) => {
        if (name === NAME3) this.follow();
      });
      d.win.addEventListener("pageshow", (e) => {
        if (e.persisted) this.follow();
      });
    }
    /** The player pressed the switch. */
    set(on) {
      if (this.note === "reloading") return this.d.changed();
      const { warning } = this;
      this.on = on;
      if (!on) {
        this.halt();
        if (this.save()) return this.reload();
        this.say("here");
        return this.trySavingLater();
      }
      if (warning && !this.d.accept()) {
        this.on = false;
        return this.say("stuck");
      }
      this.unsaved = null;
      if (readOff(this.d.saved)) this.d.saved.write(NAME3, null);
      if (!readOff(this.d.saved)) return this.reload();
      this.on = false;
      this.say("stuck");
    }
    /**
     * The game warned about automation. Everything stops at once and stays off until the player uses the switch.
     * The page isn't reloaded: that would send the game a page full of requests just now, and could lose what the player typed.
     */
    warn() {
      if (this.closed || !this.running) return;
      this.on = false;
      this.unsaved = { at: Date.now(), version: this.d.version, why: "automation" };
      this.halt();
      this.keepWarning();
      this.say("");
    }
    /** Unlike the player's own choice, it stays saved also when that costs the newer copy: no reload of ours follows that could find an older copy. */
    keepWarning() {
      if (this.closed || !this.unsaved) return;
      if (!readOff(this.d.saved)) this.d.saved.writeFirst(NAME3, this.unsaved);
      if (readOff(this.d.saved)) this.unsaved = null;
      else this.d.win.setTimeout(() => this.keepWarning(), LOOK_MS8);
    }
    /** The game's warning that turned the Companion off, until the player turns it on again. */
    get warning() {
      const off2 = this.unsaved ?? readOff(this.d.saved);
      return !this.on && off2?.why ? off2 : null;
    }
    /** The player has read the note about it, so it needn't show again in any tab. */
    read() {
      const off2 = this.warning;
      if (!off2) return;
      if (this.unsaved) this.unsaved = { ...off2, seen: true };
      else this.d.saved.write(NAME3, { ...off2, seen: true });
      this.d.changed();
    }
    /**
     * Saves that the Companion is off. True when a reload will then find it off.
     * Saving can cost us the newer copy. The older one underneath may not know this switch, so then nothing stays saved.
     */
    save() {
      const { win: win2, saved: saved2, version } = this.d;
      const newerCopy = win2.__nlcSaved === version;
      if (newerCopy && saved2.script() === null) return false;
      saved2.write(NAME3, { at: Date.now(), version });
      if (readOff(saved2) && !(newerCopy && saved2.script() === null)) return true;
      if (readOff(saved2)) saved2.write(NAME3, null);
      return false;
    }
    /** Off in this tab only. Once there is room it is saved after all, before an update can reload the page with everything on. */
    trySavingLater() {
      this.d.win.setTimeout(() => {
        if (this.closed || this.note !== "here") return;
        if (!this.save()) return this.trySavingLater();
        this.say("refresh");
        this.reloadWhenQuiet();
      }, LOOK_MS8);
    }
    /** 0.5 is running: this page is no longer ours to reload. */
    close() {
      this.closed = true;
    }
    /** What the settings menu says under the switch. */
    says() {
      if (this.note === "reloading") return ["Reloading the game…"];
      if (this.note === "refresh") return ["Refresh the page to finish."];
      if (this.note === "stuck") return ["Your browser’s storage for this site is full, so this couldn’t be saved. The Companion is still off."];
      if (this.note === "here") return ["Off in this tab until you reload it. Your browser’s storage for this site is full, so this couldn’t be saved."];
      if (this.on) return ["Something broken? Turn this off to go back to the base game. The page reloads."];
      const { warning } = this;
      const off2 = warning ?? readOff(this.d.saved);
      const out2 = warning ? [
        `Stopped on ${new Date(warning.at).toISOString().slice(0, 16).replace("T", " at ")} server time, because the game warned about unsupported automation. It sends the game nothing until you turn it on again.`,
        "The game says access comes back by itself after a few minutes. Wait until the game works normally."
      ] : ["Off. You’re playing the base game, and your settings are kept."];
      if (off2 && newer(this.d.version, off2.version)) out2.push(`Version ${this.d.version} arrived after ${warning ? "that" : "you turned this off"}.`);
      return out2;
    }
    /** Another tab used the switch. This one stops at once, and reloads when that loses nothing. */
    follow() {
      if (this.closed) return;
      if (this.note === "here" && !readOff(this.d.saved)) return;
      if (this.unsaved && !readOff(this.d.saved)) return;
      this.on = readOff(this.d.saved) === null;
      if (!this.on) this.halt();
      this.say(this.due() && !this.warning ? "refresh" : "");
      this.reloadWhenQuiet();
    }
    /** True when this page isn't what the switch says. A page that was stopped still holds what the modules left behind. */
    due() {
      return this.on ? !this.running : !this.startedOff;
    }
    reloadWhenQuiet() {
      if (this.waiting || this.closed || !this.due() || this.warning) return;
      if (Date.now() - this.act.last >= IDLE_MS && !this.act.busy()) return this.reload();
      this.waiting = true;
      this.d.win.setTimeout(() => {
        this.waiting = false;
        this.reloadWhenQuiet();
      }, LOOK_MS8);
    }
    halt() {
      if (!this.running) return;
      this.running = false;
      this.d.stop();
    }
    reload() {
      const { win: win2 } = this.d;
      this.say("reloading");
      win2.setTimeout(() => {
        if (!this.closed) this.say("refresh");
      }, RELOAD_MS);
      win2.location.reload();
    }
    say(note) {
      this.note = note;
      this.d.changed();
    }
  };

  // src/ui/updateBar.ts
  var UpdateBar = class {
    doc;
    d;
    bar = null;
    constructor(doc2, d) {
      this.doc = doc2;
      this.d = d;
    }
    show(version, have2, kind) {
      const name = `${kind} ${version}`;
      if (this.bar?.isConnected && this.bar.dataset.for === name) return;
      this.remove();
      if (!this.doc.body) return;
      addStyle(this.doc, "nlc-update-style", BAR_CSS);
      const bar = el(this.doc, "div", "nlc-update");
      bar.dataset.for = name;
      bar.setAttribute("role", "status");
      bar.append(el(this.doc, "span", "", kind === "install" ? `Companion ${version} is out. You have ${have2}.` : `Companion ${version} is ready.`));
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
    asleep: 2 * MIN,
    /** With no room in the browser's storage, this long before the same version is downloaded again. */
    noRoom: 6 * 60 * MIN
  };
  var RETRY = [5e3, 15e3, 45e3];
  var MISSES = { offer: 2, stop: 5 };
  var Refused = class extends Error {
    status;
    constructor(status, text) {
      super(`${status} ${text.slice(0, 80)}`.trim());
      this.status = status;
    }
  };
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
    /** What the record can't hold when the browser's storage is full: when this page last asked, and the bar the player closed. */
    unsaved = null;
    closed = "";
    noRoom = null;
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
          this.closed = v;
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
      const { saved: saved2 } = this.d;
      const { at: noted, retry } = readRecord(saved2);
      const at3 = this.unsaved?.at ?? noted;
      const now = Date.now();
      const due = now < at3 || (retry ? now >= retry.next : now - at3 >= gap);
      if (this.checking || this.d.blocked() || !due) return;
      this.checking = true;
      let file = saved2.read("early") === true ? "early.json" : "version.json";
      let came = false;
      try {
        this.unsaved = changeRecord(saved2, (r) => {
          r.at = now;
        }) ? null : { at: now };
        const rel = readRelease(await this.get(file, (res) => res.json()));
        if (rel && this.wanted(rel)) {
          file = `versions/nl-companion-${rel.version}.user.js`;
          const bytes = await this.get(file, (res) => res.arrayBuffer());
          came = true;
          if (!this.d.blocked()) await this.take(rel, bytes);
        }
        changeRecord(saved2, (r) => {
          r.retry = null;
        });
      } catch (e) {
        if (!this.d.blocked()) this.badAnswer(file, e, came);
      } finally {
        this.checking = false;
      }
    }
    /** A bad answer is often gone seconds later. The time of the next try is saved, so it outlives a reload. */
    badAnswer(file, e, came) {
      const { saved: saved2, win: win2 } = this.d;
      const why2 = e instanceof Refused ? e.message : e instanceof Error ? e.name : "unknown";
      const n = readRecord(saved2).retry?.n ?? 0;
      const wait = e instanceof Refused && e.status >= 400 && e.status < 500 ? void 0 : RETRY[n];
      const now = Date.now();
      changeRecord(saved2, (r) => {
        r.trouble = { at: now, file, why: why2 };
        r.retry = wait === void 0 ? null : { n: n + 1, next: now + wait };
      });
      if (wait !== void 0) win2.setTimeout(() => void this.check(TIMES.every), wait);
      else {
        const version = file.match(/^versions\/nl-companion-(.+)\.user\.js$/)?.[1];
        const down = !came && (!(e instanceof Refused) || e.status >= 500 || e.status === 408 || e.status === 429);
        if (version) this.missed(version, down);
      }
    }
    /** Is this release worth downloading here and now? */
    wanted(rel) {
      const r = readRecord(this.d.saved);
      if (!newer(rel.version, this.version) || isBad(r, rel.version)) return false;
      if (this.noticeSaved() && !newer(rel.version, this.ready.version)) return false;
      if (rel.size > MAX_SCRIPT || !this.mayRunSaved()) {
        this.offer(rel.version);
        return false;
      }
      const full3 = this.noRoom;
      if (full3?.version === rel.version && Date.now() < full3.until) {
        this.offer(rel.version);
        return false;
      }
      const n = countOf(r.misses, rel.version);
      if (n >= MISSES.offer) this.offer(rel.version);
      return n < MISSES.stop;
    }
    async take(rel, bytes) {
      const whole2 = bytes.byteLength === rel.size && await sha256(bytes) === rel.sha256;
      const code = whole2 ? new TextDecoder().decode(bytes) : "";
      if (versionOf(code) !== rel.version) return this.missed(rel.version);
      if (this.d.saved.keepScript(code) !== "saved") {
        this.noRoom = { version: rel.version, until: Date.now() + TIMES.noRoom };
        return this.offer(rel.version);
      }
      this.noticeSaved();
    }
    /** Once can be a bad moment. Twice, and the player gets the link. */
    missed(version, down = false) {
      const was = countOf(readRecord(this.d.saved).misses, version);
      const n = down ? Math.max(was, Math.min(was + 1, MISSES.offer)) : was + 1;
      changeRecord(this.d.saved, (r) => {
        r.misses = { version, n };
      });
      if (n >= MISSES.offer) this.offer(version);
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
    async get(file, read2) {
      const { win: win2, base } = this.d;
      const stop = new win2.AbortController();
      const timer = win2.setTimeout(() => stop.abort(), TIMES.timeout);
      try {
        const res = await this.ask(`${base}${file}${file.endsWith(".json") ? `?t=${Date.now()}` : ""}`, { cache: "no-store", credentials: "omit", signal: stop.signal });
        if (!res.ok) throw new Refused(res.status, await res.text().catch(() => ""));
        return await read2(res);
      } finally {
        win2.clearTimeout(timer);
      }
    }
    wasClosed(version) {
      return this.closed === version || readRecord(this.d.saved).closed === version;
    }
    offer(version) {
      if (!this.wasClosed(version)) this.bar.show(version, this.version, "install");
    }
    maybeSwitch() {
      const r = this.ready;
      if (!r) return;
      const now = Date.now();
      const { saved: saved2, win: win2 } = this.d;
      const away2 = this.hiddenSince !== null && now - this.hiddenSince >= TIMES.hidden + this.stagger;
      const quiet = now - this.act.last >= TIMES.untouched + this.stagger;
      if ((away2 || quiet) && win2.navigator.onLine && saved2.switched() !== r.version && !this.act.busy()) {
        if (!this.noticeSaved()) {
          this.ready = null;
          return;
        }
        if (saved2.setSwitched(r.version)) return win2.location.reload();
      }
      if (now - r.since >= TIMES.offer && !this.wasClosed(r.version)) this.bar.show(r.version, this.version, "reload");
    }
  };

  // src/main.ts
  var NOTES = `https://github.com/${"Foolio1000/nl-companion-dist"}/blob/main/CHANGELOG.md`;
  var win = window;
  var doc = document;
  function boot(saved2) {
    win.__nlc1 = NLC_VERSION;
    if (win.__nl2) return void whenBody(sayOff);
    let modules = null;
    let aside = false;
    const settings = new Settings(saved2);
    const guard = new Guard({ win, saved: saved2, version: NLC_VERSION, off: () => readOff(saved2) !== null, warned: () => power.warn() });
    const power = new Power({
      win,
      saved: saved2,
      version: NLC_VERSION,
      accept: () => guard.accept(),
      stop: () => {
        guard.stop();
        attempt(() => modules?.stop());
      },
      changed: () => {
        panel.refresh();
        guide.refresh();
        shell.place();
        attempt(() => news?.place());
        whenBody(tellWarning);
      }
    });
    const panel = new Panel(doc, {
      settings,
      power,
      version: NLC_VERSION,
      notes: NOTES,
      read: () => attempt(() => news?.done()),
      problem: () => reportAddress("Foolio1000/nl-companion-dist", NLC_VERSION, browserName(win.navigator), power.on, (id2) => settings.isModuleOn(id2)),
      trouble: (id2) => modules?.trouble(id2) ?? "",
      tableProblem: () => modules?.tableProblem() ?? null,
      heldUntil: () => modules?.heldUntil() ?? null,
      unknown: () => unknownBadges(doc),
      openGuide: (id2) => guide.open(id2),
      report: () => guard.report()
    });
    const guide = new Guide(doc, { off: () => !power.on, isOn: (id2) => settings.isModuleOn(id2), openSettings: (id2) => panel.open(id2) });
    const news = safe(() => new News({ win, saved: saved2, version: NLC_VERSION, notes: NOTES, isOn: () => !aside && !win.__nl2 && power.running }), null);
    const shell = new Shell({
      win,
      isOn: () => power.on,
      openGuide: () => guide.open(),
      openSettings: () => panel.open(),
      page: () => {
        if (win.__nl2) stepAside();
        else {
          attempt(() => news?.place());
          if (power.running) attempt(() => modules?.page());
        }
        return !win.__nl2;
      }
    });
    function stepAside() {
      if (aside) return;
      aside = true;
      power.close();
      guard.stop();
      tellWarning();
      attempt(() => modules?.stop());
      shell.remove();
      attempt(() => news?.place());
      sayOff();
    }
    function tellWarning() {
      const have2 = doc.querySelector(".nlc-warned");
      const off2 = aside ? null : power.warning;
      if (!off2 || off2.seen) return have2?.remove();
      if (have2) return;
      const note = el(doc, "div", "nlc-note nlc-warned");
      note.setAttribute("role", "alert");
      note.append(el(doc, "span", "", "The game warned about unsupported automation, so the Companion stopped. It sends the game nothing and stays off until you turn it on again."));
      for (const [text, does] of [["Settings", () => panel.open()], ["OK", () => power.read()]]) {
        const b = el(doc, "button", "", text);
        b.type = "button";
        b.addEventListener("click", does);
        note.append(b);
      }
      doc.body.append(note);
    }
    addStyle(doc, "nlc-style", CSS2);
    whenBody(() => {
      shell.start();
      attempt(() => news?.place());
      tellWarning();
    });
    if (power.running && !guard.look()) guard.start();
    if (power.running) modules = startModules(saved2, settings, guard, { stepAside, redraw: () => {
      panel.refresh();
      guide.refresh();
    }, openSettings: (id2) => panel.open(id2), check: () => panel.check() });
    if (aside || !power.running) modules?.stop();
  }
  function attempt(fn) {
    try {
      fn();
    } catch (e) {
      console.warn("[Nexus Legacy Companion]", e);
    }
  }
  function safe(fn, otherwise) {
    let out2 = otherwise;
    attempt(() => {
      out2 = fn();
    });
    return out2;
  }
  function startModules(saved2, settings, guard, page) {
    const alliesOn = () => settings.isModuleOn("badges") && BADGES.some((b) => b.id === "help-allies" && isOn(b, settings.data));
    const needsNow = () => /* @__PURE__ */ new Set([...settings.isModuleOn("badges") ? needsOf(settings.data) : [], ...safe(() => help.needs(alliesOn()), []), ...settings.isModuleOn("general") || strip.wanted ? ["missions"] : []]);
    const hideNow = () => settings.isModuleOn("badges") ? hideCss(settings.data.game) : "";
    let needs2 = /* @__PURE__ */ new Set();
    let board = null;
    let drawTimer = null;
    let off2 = false;
    let linked = false;
    saved2.dropSignals();
    const hub = new Hub({
      win,
      saved: saved2,
      guard,
      needs: () => needs2,
      helpOn: () => safe(() => alliesOn() && help.inAlliance, false),
      changed: () => soon(),
      blocked: () => {
        if (win.__nl2) page.stepAside();
        return off2;
      },
      onPlayer: (who) => {
        attempt(() => settings.load(who));
        attempt(() => templates.load(who));
        attempt(() => pve.load(who));
        attempt(() => relocate.load(who));
        attempt(() => surveys.load(who));
        attempt(() => mining.load(who));
        attempt(() => todo.load(who));
        page.redraw();
      },
      onWrite: (path, at3) => attempt(() => help.wrote(path, at3)),
      onDone: (w) => attempt(() => pve.wrote(w.id)),
      onGo: (path, id2) => {
        attempt(() => pve.went(path, id2));
        attempt(() => help.went(path));
      },
      onLost: (_path, id2) => attempt(() => pve.lost(id2)),
      onRefused: (path, status, body, id2) => {
        attempt(() => pve.refused(id2, status, body));
        attempt(() => relocate.refused(path, body));
        attempt(() => surveys.refused(path, body));
        attempt(() => mining.refused(path, body));
        attempt(() => help.refused(path, body));
      }
    });
    const game = new GameLink(win, void 0, (what, action) => !off2 && guard.may(action ? "action" : "game", what));
    const maySend = (path) => guard.may("action", path);
    const logistics = new Logistics({ win, hub, game, blocked: () => off2 || !!win.__nl2 });
    const tables = new Tables({ win, hub, settings, logistics, blocked: () => off2 || !!win.__nl2, maySend, openValues: () => page.openSettings("tables") }, game);
    const strip = new Strip({ win, hub, game, logistics, taken: () => tables.shows, blocked: () => off2 || !!win.__nl2 });
    const stripNow = () => attempt(() => strip.check());
    const notes = new LaunchNote(win);
    const help = new AllyHelp({ win, hub, settings, game, notes, blocked: () => off2 || !!win.__nl2, maySend, moved: () => {
      menu.place();
      soon();
    }, slotsShown: () => slots2.shown });
    const templates = new Templates({
      win,
      hub,
      settings,
      game,
      saved: saved2,
      blocked: () => off2 || !!win.__nl2,
      host: (form) => pve.host(form),
      leads: (form) => pve.leads(form),
      hold: (form) => pve.hold(form),
      left: (form) => pve.leftOver(form),
      before: () => attempt(() => pve.prepare()),
      after: () => attempt(() => pve.draw())
    });
    const pve = new Pve({ win, hub, game, saved: saved2, templates, notes, blocked: () => off2 || !!win.__nl2 });
    const relocate = new Relocate({ win, hub, game, saved: saved2, notes, blocked: () => off2 || !!win.__nl2, maySend });
    const surveys = new Surveys({ win, hub, game, saved: saved2, notes, blocked: () => off2 || !!win.__nl2, maySend });
    const mining = new Mining({ win, hub, game, saved: saved2, templates, notes, blocked: () => off2 || !!win.__nl2, maySend });
    const slots2 = new Slots(win, () => hub.player === null ? void 0 : hub.store.data("missions"), () => hub.serverNow());
    const todo = new Todo({ win, saved: saved2, signedIn: () => hub.player !== null });
    const calm = new Calm(doc, saved2, settings);
    const tablesNow = () => attempt(() => tables.apply(!off2 && !win.__nl2 && settings.isModuleOn("tables")));
    const helpNow = () => attempt(() => help.apply(!off2 && !win.__nl2 && settings.isModuleOn("allyHelp")));
    const templatesNow = () => {
      for (const part of [pve, relocate, surveys, mining]) attempt(() => part.apply(!off2 && !win.__nl2 && settings.isModuleOn("pve")));
      attempt(() => templates.apply(!off2 && !win.__nl2 && settings.isModuleOn("templates")));
    };
    const logisticsNow = () => attempt(() => logistics.apply(!off2 && !win.__nl2 && settings.isModuleOn("logistics")));
    const generalNow = () => {
      for (const part of [calm, slots2, todo]) attempt(() => part.apply(!off2 && !win.__nl2 && settings.isModuleOn("general")));
    };
    const needAgain = () => {
      const next = needsNow();
      if (next.size === needs2.size && [...next].every((n) => needs2.has(n))) return;
      needs2 = next;
      hub.needsChanged();
    };
    const menu = new MenuBadges(doc, (to) => {
      void go(win, to);
      attempt(() => {
        if (to.state?.nlcHelp) help.pressed();
        help.check();
      });
      menu.place();
    }, () => hub.serverNow());
    let shown = null;
    const yardBadge = { planet: "yard-idle", moon: "moon-yard" };
    const reminds = (id2) => BADGES.some((b) => b.id === id2 && isOn(b, settings.data)) && !board?.broken.has(id2);
    const mutes = {
      muted: ({ kind, id: id2 }, what) => !!shown?.muted(kind, id2, what.queue, what.yard),
      mute: ({ kind, id: id2 }, what, until3) => {
        if (hub.player !== null) saved2.mute(hub.player, kind, id2, what.queue, until3, what.yard);
      },
      now: () => Date.now()
    };
    const picker = new Picker(doc, {
      ...mutes,
      yards: ({ kind, id: id2 }) => shown && reminds(yardBadge[kind]) ? pickerYards(shown, kind, id2) : void 0,
      research: ({ kind, id: id2 }) => shown && kind === "planet" && reminds("research-idle") ? idleResearch(shown, id2) : []
    });
    const headers = new HeaderReminders(doc, {
      ...mutes,
      here: () => {
        const id2 = game.planet() ?? hub.here;
        const p = hub.store.data("activity")?.find((x) => x.id === id2);
        if (!shown || !p) return null;
        return { at: { kind: "planet", id: p.id, name: p.name }, idle: [
          ...reminds("build-idle") ? idleBuild(shown, p.id) : [],
          ...reminds(yardBadge.planet) ? pickerYards(shown, "planet", p.id) ?? [] : [],
          ...reminds("research-idle") ? idleResearch(shown, p.id) : []
        ] };
      }
    });
    function soon() {
      if (drawTimer === null && !off2) drawTimer = win.setTimeout(draw, 60);
    }
    function draw() {
      drawTimer = null;
      if (off2) return;
      if (win.__nl2) return page.stepAside();
      attempt(() => slots2.check());
      attempt(() => tables.changed());
      stripNow();
      attempt(() => help.changed());
      attempt(() => pve.check());
      attempt(() => relocate.check());
      attempt(() => surveys.check());
      attempt(() => mining.check());
      attempt(() => templates.changed());
      attempt(() => todo.check());
      attempt(needAgain);
      attempt(() => page.check());
      if (off2) return;
      if (hub.player !== null) noteGenesis();
      if (hub.player === null || !settings.isModuleOn("badges")) {
        const link2 = hub.player === null ? [] : helpLink();
        if (board || link2.length || linked) menu.draw({ menu: /* @__PURE__ */ new Map(), tab: /* @__PURE__ */ new Map(), broken: /* @__PURE__ */ new Set() }, link2);
        linked = link2.length > 0;
        board = shown = null;
        attempt(() => picker.check());
        attempt(() => headers.check());
        return;
      }
      const player = hub.player;
      const ctx = {
        muted: (kind, id2, queue3, yard) => saved2.muted(player, kind, id2, queue3, yard),
        heavy: hub.table.heavy,
        artifactSlots: hub.artifactSlots,
        store: hub.store,
        rows: { planet: hub.table.list("planet"), moon: hub.table.list("moon") },
        now: hub.serverNow(),
        idle: settings.data.idle,
        messages: settings.data.messages,
        genesisSeen: settings.data.genesisSeen,
        helpMinutes: settings.data.help.minutes
      };
      shown = ctx;
      board = workOut(ctx, settings.data);
      attempt(() => picker.check());
      attempt(() => headers.check());
      menu.draw(board, [...extras(), ...helpLink()]);
      linked = true;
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
    function helpLink() {
      return safe(() => help.inAlliance, false) ? [{ menu: "help", label: "Ally Help", icon: "/images/ui-icons/m-ally-help.webp", shape: true, above: "alliance", go: HELP_GO, here: () => help.isOpen }] : [];
    }
    function extras() {
      const at3 = (path) => () => path.test(win.location.pathname);
      const moon2 = (hub.store.data("activity") ?? []).flatMap((p) => p.moons)[0];
      const out2 = [];
      if (moon2) out2.push({ menu: "moons", label: "Moons", icon: "/images/moons/barren.webp", go: { path: `/moons/${moon2.id}` }, here: at3(/^\/moons\//) });
      if (hub.store.data("outposts")?.length) out2.push({ menu: "outposts", label: "Outposts", icon: "/images/sections/outposts.webp", go: { path: "/mining", press: [OUTPOSTS_TAB] }, here: () => false });
      if (hub.store.data("leader")) out2.push({ menu: "leader", label: "Leader", icon: "/images/ui-icons/flagship.webp", go: { path: "/leadership" }, here: at3(/^\/leadership/) });
      return out2;
    }
    settings.onChange(() => {
      if (off2) return;
      addStyle(doc, "nlc-hide", hideNow());
      logisticsNow();
      tablesNow();
      stripNow();
      generalNow();
      helpNow();
      templatesNow();
      needs2 = needsNow();
      hub.needsChanged();
      soon();
    });
    saved2.onOtherTab((name) => {
      if (settings.reloadIf(name)) page.redraw();
      hub.table.otherTab(name);
      attempt(() => templates.otherTab(name));
      attempt(() => pve.otherTab(name));
      attempt(() => relocate.otherTab(name));
      attempt(() => surveys.otherTab(name));
      attempt(() => mining.otherTab(name));
      attempt(() => todo.otherTab(name));
      if (name.startsWith("yards:") || name.startsWith(MUTES)) soon();
    });
    win.addEventListener(MUTE_EVENT, soon);
    addStyle(doc, "nlc-sheet-style", TABLE_CSS);
    addStyle(doc, "nlc-hide", hideNow());
    attempt(() => calm.apply(settings.isModuleOn("general")));
    whenBody(() => {
      logisticsNow();
      tablesNow();
      stripNow();
      generalNow();
      helpNow();
      templatesNow();
      needs2 = needsNow();
    });
    const begin = () => win.setTimeout(() => {
      if (win.__nl2) return page.stepAside();
      if (!off2) hub.start();
    }, LIMITS.startDelay);
    if (doc.readyState === "complete") begin();
    else win.addEventListener("load", begin, { once: true });
    return {
      stop() {
        if (off2) return;
        off2 = true;
        stopGoing();
        win.removeEventListener(MUTE_EVENT, soon);
        for (const part of [() => tables.stop(), () => logistics.stop(), () => strip.stop(), () => help.stop(), () => pve.stop(), () => relocate.stop(), () => surveys.stop(), () => mining.stop(), () => notes.stop(), () => templates.stop(), () => calm.stop(), () => slots2.stop(), () => todo.stop(), () => hub.stop(), () => menu.remove(), () => picker.remove(), () => headers.remove(), () => doc.getElementById("nlc-hide")?.remove(), () => doc.getElementById("nlc-sheet-style")?.remove()]) attempt(part);
      },
      page: () => {
        if (!off2) for (const part of [() => menu.place(), () => picker.check(), () => slots2.check(), () => tables.check(), () => headers.check(), stripNow, () => help.check(), () => pve.check(), () => relocate.check(), () => surveys.check(), () => mining.check(), () => templates.check(), () => logistics.check(), () => todo.check(), needAgain]) attempt(part);
      },
      trouble(id2) {
        const b = BADGES.find((x) => x.id === id2);
        if (b?.module && !settings.isModuleOn(b.module)) return `The ${MODULES.find((m) => m.id === b.module).name} module is off`;
        if (b?.needs.some((n) => hub.unavailable(n))) return hub.commandCenter ? "The game refused the data for this one" : "Needs Command Center";
        return board?.broken.has(id2) ? "Stopped working. The others are not affected" : "";
      },
      tableProblem: () => hub.table.problem,
      heldUntil: () => hub.heldUntil()
    };
  }
  function whenBody(fn) {
    if (doc.body) fn();
    else doc.addEventListener("DOMContentLoaded", fn, { once: true });
  }
  function sayOff() {
    addStyle(doc, "nlc-style", CSS2);
    if (doc.querySelector(".nlc-note")) return;
    const note = el(doc, "div", "nlc-note");
    note.setAttribute("role", "status");
    note.append(el(doc, "span", "", "Nexus Legacy Companion is off because version 0.5 is running. To use the new one, turn 0.5 off in Tampermonkey and reload."));
    const ok = el(doc, "button", "", "OK");
    ok.type = "button";
    ok.addEventListener("click", () => note.remove());
    note.append(ok);
    doc.body.append(note);
  }
  function startUpdater(saved2) {
    try {
      const u = new Updater({
        win,
        saved: saved2,
        version: NLC_VERSION,
        blocked: () => !!win.__nl2,
        base: `https://raw.githubusercontent.com/${"Foolio1000/nl-companion-dist"}/main/`,
        notes: NOTES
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
