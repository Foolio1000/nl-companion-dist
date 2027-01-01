# Release notes

## 1.3.3

- Patrol and Expeditions: fixed a fault where your template was chosen but none of its ships were picked.

## 1.3.2

- French (beta): when the game is in French, the Companion is too. We haven’t been able to confirm the translations, so some may be wrong. If one is, press Report a problem in Companion settings.
- Patrol and Expeditions: you can launch when a planet is short of ships. What is there goes, and the bar says what is missing.
- Patrol and Expeditions: your template stays chosen after you reload the page.
- Logistics: clicking the badge shows your paused routes right away.
- Badges: a click now scrolls to what the badge counted, such as the unread report, the artifacts to study or the full outpost storage.
- Research: the Artifacts, Recycling and Projects tabs also show when the game isn’t in English.
- Buildings, Research, Shipyard and Ally Help: the buttons at the end of each row stay in view in narrower windows.
- Launch Mining: belt names stay readable in narrower windows. Space and Escort are hidden there to make room.
- Ally Help: a planet’s name stays clickable next to a long player name.
- Fleet: the template list is wide enough for its longest text.

## 1.3.1

- Mining: a new table under Missions lists the 10 nearest belts for the resource you choose, with how many ships each one needs. Launch opens a window with the fleet filled in from your mining template, and Send fleet sends it.
- Fleet: Load all puts everything a planet has in a delivery or transfer.
- Research: what you’re already researching on another planet is now under Unavailable.
- Shipyard: at most 3 kinds of damaged ships show. Press Show more for the rest. Your choice stays on every planet.
- Shipyard: "On its way" is no longer cut off.
- Buildings: damaged buildings you can repair are at the top, even if you hid them.
- Ally Help: the pop-up that offers to ask for help opens where you clicked.

## 1.3.0

The first version for players. The Companion adds:

- Badges on the menu for things waiting for you, such as an empty build queue or full storage.
- Tables on the planet pages, with costs, times and how soon an upgrade pays for itself.
- Ally Help, one page to ask your alliance for help and to help others.
- Fleet templates, and a launch bar for expeditions, patrols, pirates and more.
- Deliveries filled in for you, and a view of the resources on their way.
- Fleet slots in the top bar, a to-do list and a calmer look.

You can turn off any part in Companion settings. The Companion guide in the left menu explains each one.

# Test versions

## 1.2.55

- After an update, a line at the top of the game shows your new version, with a link to what’s new. It goes away when you press the link or the X.
- Companion settings now has What’s new and Report a problem at the top. Report a problem opens the bug form on GitHub, with your version, browser and modules filled in.
- Buildings: a Diplomatic Embassy or Quantum Nexus you already have on another planet no longer shows up as buildable after a day.
- After Send help or a survey, there’s now at least 0.6 seconds before you can launch again, up from 0.5.
- The Companion guide is shorter and easier to read.
- The Companion now has the MIT license, so anyone may use, change and share it.

## 1.2.54

- Badges show up about 3 seconds after something changes in the game, not 5 to 20 minutes later. While more keeps changing, they update once a minute.
- Paused routes are still checked every 20 minutes, because the game doesn’t report them. After an outpost lands, its route is checked right away and again a few minutes later.
- The Outpost upgrade ready badge is gone.
- Overview, Buildings, Research and Shipyard now show the idle reminders for the planet you’re on, at the right of the header. Mute one there and it’s muted everywhere.
- A flask in the planet list and the headers tells you a planet’s lab is idle. Click it to mute the Research idle badge for that planet.
- When all your fleet slots are in use, the top bar counts down to the next free one. Ally Help no longer repeats that time.
- Send help on the Ally Help page now tells you whether the shuttle left, with the game’s launch sound.
- The Shipyard header is shorter: “Planetary 10”, “Orbital 5”, and no count of ships here.
- Launch on Expeditions and Patrol no longer clicks twice, and opening those tabs no longer clicks by itself.
- In the Shipyard, Enter in the amount box no longer also presses a button in the window that opens.

## 1.2.53

- Buildings: Cancel no longer asks when you get everything back, also when higher levels in the queue are cancelled with it. It still asks when you would lose something. For ships it now also asks when your storage is too full for the refund.

## 1.2.52

- Badges: you can now choose which messages get a badge. In Companion settings, press Choose types next to Unread messages. Most types are on or off. For artifacts you identify, flagship modules and crew you choose the lowest tier, such as Legendary only. The messages themselves still arrive and stay unread. Everything is on until you change it.
- “Artifact recovered” is on or off, because the game doesn’t say the tier until the artifact is identified.
- A new system message shows on the badge sooner, without a read.
- Companion settings now open with every module’s card closed. Click a card to open it.

## 1.2.51

- PVE: Fleet, Surveys has a new table at the bottom, Launch Surveys. It lists the 10 nearest systems you can survey, measured from the survey planet you choose above it. Survey sends 1 Probe there at once. The row leaves and the next system moves up. Systems still on cooldown, with a survey of yours on its way, or not fully explored aren’t listed.

## 1.2.50

- The small window that offers to ask for help now always shows when you start research, or a building on a planet that wasn’t building. Before, it showed only for jobs of an hour or more, and only when help saved enough. The setting for the hours is gone.
- It also shows when you start a building right after the last one there ended.

## 1.2.49

- Launch on Expeditions and Patrol, and Relocate for an outpost, now tell you at the bottom of the page how it went: green when the game says the fleet is on its way, red with the reason when it isn’t. With the green message comes the game’s launch sound. It follows the game’s Mute and Fleet sounds.
- After a launch, these buttons are off until the game has answered, for half a second at least, so a double click sends one fleet.
- The launch bar says Sent only when the game took the fleet. When the connection fails, it says to check first whether the fleet left.

## 1.2.48

- Patrol no longer has the Leader box in the launch bar. Expeditions keeps it.

## 1.2.47

- The badge for a paused route now shows on Logistics in the menu instead of on Fleet.

## 1.2.46

- For development only: the temporary log from 1.2.45 also notes the developer’s own launches, scans and route changes. In your copy it still does nothing and saves nothing.

## 1.2.45

- For development only: a temporary log of the game’s live events, for three days in the developer’s own browser. In your copy it does nothing and saves nothing. A later version takes it out again.

## 1.2.44

- Badges, Fewer than 3 active artifacts is now called Free artifact slot and counts your real number of slots. A scientist leader at level 15 has a fourth one, going by the game’s code. If you had turned the badge off, it stays off.

## 1.2.43

- Badges, Building repairs and Negative energy no longer wait for up to an hour. After an attack or a finished building they show within minutes, also with many planets. When something changes energy everywhere, such as research, they usually show within about 20 minutes for up to about 16 planets and moons.

## 1.2.42

- Updates: when GitHub is down for a while, the Companion keeps trying until the new version arrives. Before, it could give up on that version after five failed checks.

## 1.2.41

- Badges show by themselves, without opening their page first. Most appear within about five minutes of a change. A paused route or an outpost that can be upgraded can take about 20, and longer in a very busy hour. With many planets, damage and missing energy can take up to an hour.
- The Companion now reads what changed, instead of going round every planet. In a busy hour that is about 80 reads, and never more than 120. Companion settings tell you when that holds badges back.
- An outpost that arrives where the asteroid belt is already gone now shows its badge at once.

## 1.2.40

- Tone down the UI: the last icons that only repeat the words next to them are gone, such as on Cards and List on Station Operations, on Upgrade and Repair, and in the titles of dialogs. An icon that turns while something is busy now stays.

## 1.2.39

- Every calculation in the badges and tables was checked against the game’s own code and real numbers. What was wrong:
- Badges, Negative energy now also counts what the buildings in the queue will use. Before, it could go away while the planet stayed short. It also counts a demolition in the queue.
- Buildings, Storage Complex now shows the room a level really adds. It said 10,000 for every level, while level 15 can add over 3 million. Rare storage has its own number.
- Buildings, population and population growth now count the planet’s bonuses.
- Buildings, Bio Complex on a Terra planet now shows its real output, which is double, and the ROI follows. Rare Extractor now uses its own rule.
- Buildings, the first level of a resource the planet doesn't make yet now counts your bonuses.
- Buildings, what a level makes and uses is now right for a building at lower power, and what it uses on a planet that is short of energy.
- Research, Fleet Coordination now counts a fleet slot for each level.
- Shipyard, the time for several ships is now rounded as in the game. It could be a little too long.

## 1.2.38

- Badges: a click on Building repairs, Negative energy, Idle mining or one of the two Ally Help badges always shows what it is about, also when the filter or a closed section you left there would hide it. The page is back as you left it on your next visit.

## 1.2.37

- Badges, Negative energy now goes away as soon as the energy buildings in the queue cover the gap. It counted too little for them: it left out the planet's bonuses, and that each level adds more than the one before.

## 1.2.36

- Tone down the UI: more icons that only repeat the words next to them are gone, such as on the Leader page, Market, Station Operations and in chat.

## 1.2.35

- Every page and table now stays as you left it, after a reload and when you change planets. New are the sorting on Buildings, Research and Shipyard, the filter, sorting and closed sections on Ally Help, and the sorting and closed sections on Templates. Research opens on Artifacts, Recycling or Projects again if you left it there, and the Templates tab comes back after a reload. Search text and opened rows start again.
- Badges, Building repairs now opens Buildings on that planet, where each damaged building has a Repair button. It opened Overview.
- Badges, Leader idle now opens Expeditions on the Fleet page. It opened Active.
- Badges, Moon Dockyard idle now opens the moon's Dockyard. It opened the Garrison.

## 1.2.34

- Gray now only means that a button can't be used. Helper buttons such as Max, Hide and Close are a thin blue outline, and the main button of a row is a stronger blue.

## 1.2.33

- The planet list now has a shipyard icon for each yard on planets with two: P for the Planetary Shipyard, O for the Orbital Shipyard. Each one is muted on its own, and the Shipyard badge follows. A planet you had muted before stays muted for both yards until you show one again.

## 1.2.32

- Each module's section in Companion settings can be closed and opened with a click on its bar. The settings remember which ones you closed.
- Tone down the UI hides more. Icons that only repeat the words next to them are gone from tabs, titles and buttons. So are the large mission picture on Overview, the ship on the Flagship button, and the pictures in the Construction queue and on the choices in Patrol and Expeditions.

## 1.2.31

- The Ally Help badge now counts every ally you could help. Before, it never showed more than your free fleet slots or shuttles.
- The Relocate list shows richness as a pill: the richer the belt, the greener.

## 1.2.30

- A click on an ally's planet now also scrolls the game's system panel to that planet. It could be out of view, below the asteroid fields.

## 1.2.29

- The Leader box in the launch bar now says Include.

## 1.2.28

- A planet's name in our tables is now a link. Your own planet opens on the page the row is about: Buildings for a building, Research for research, Overview for a fleet. An ally's planet opens in the galaxy view.

## 1.2.27

- Tone down the UI is rebuilt. When it is on, the left menu has plain line icons, and fleets, reports and other rows on the Fleet tabs have no picture at the front. Some system messages lose theirs too.
- Everything else it changed is back to the game's own: colors, fonts, backgrounds, labels, buttons and the icons on the pages.

## 1.2.26

- New on Expeditions and Patrol: a Leader box in the launch bar. Tick it to send your leader along. When they can't come, it says why, such as where they are or when they're back. The tick isn't remembered, so set it for each launch.

## 1.2.25

- New in PVE: Relocate on an outpost opens a list of the 10 nearest belts, with distance, richness, hydrogen and travel time. Relocate in a row sends the outpost there at once, without another question, and a move can't be cancelled. You can switch to another resource, or type the field ID of any other belt. With PVE off, the game's own form is back.

## 1.2.24

- Fixed: the badge for a new Genesis base or Genesis Core signal could stay away for hours, also after a reload. It now shows within seconds of the game's message. The same goes for artifacts your fleets bring home and outposts whose asteroid field has run out.

## 1.2.23

- Companion settings: the version is at the top, next to the title.

## 1.2.22

- Tone down the UI: clearer colors. The line icons in the menu are blue instead of gray, Command Center's is gold, sections are a deeper blue, and progress bars have the game's full colors again. Fleets have their mission's color at the edge.
- Tables: red, green, gold and blue are clearer, on numbers, buttons and section headers. This is the same with Tone down the UI off.

## 1.2.21

- Buildings, Research and Shipyard: a section you close in one tab now closes in your other open tabs too.
- The Buildings, Research and Shipyard buttons above the table are gone. The left menu has them.

## 1.2.20

- Fixed: when a planet's ships load slowly, a template could go in with the ships of the planet you were on before, so the fleet left without some of its ships. Launch now waits for the right ships.
- Fixed: the launch bar could switch you back to its own planet after you chose another one.
- Fixed: a number you typed in the Shipyard while an order was on its way was set back to 1.
- Fixed: with two game windows side by side, the Companion could read from the game more often than its own limit.
- Fixed: sending many fleets while a storage or repair badge showed could freeze the other badges for up to 40 minutes.
- Badges that need Command Center go away when it runs out, instead of showing old numbers.
- Going back to an older version keeps settings it doesn't know. This works from 1.2.20 on.

## 1.2.19

- Research: the bar at the top shows how many fragments you have, on every tab.

## 1.2.18

- Safety stop: if the game ever warns about unsupported automation, the whole Companion stops at once in every tab and tells you why. It sends the game nothing and stays off until you turn it on again at the top of Companion settings.

## 1.2.17

- Tone down the UI, second version. The game's icons become plain line icons in the menu and on the pages, and icons that only repeat the words next to them are gone.
- With it on, the game's text is less bold, labels lose their boxes, and buttons and progress bars are calmer. The list of active fleets shows no pictures.
- The stars behind the page are back, and sections stand out more from them.

## 1.2.16

- Shipyard: the search finds ships by name only.
- Shipyard: large numbers in the Here, Crew and cost columns are no longer cut off.

## 1.2.15

- Badges on the Fleet page's tabs no longer open a list when you hover over them. The Fleet badge in the left menu still does.

## 1.2.14

- Tone down the UI no longer makes the whole game darker and duller. The game's normal colors are back, and the glow and pictures are still gone.

## 1.2.13

- New setting in General: Tone down the UI. Turn it on if the game looks too bright, loud or colorful to you. Colors get softer, glow and most blinking stop, and the space background and banner pictures are hidden. Planets, ships, resources, badges and warnings stay. It is off until you turn it on.

## 1.2.12

- Click the Messages badge to open the newest unread message. Each line on its list opens its own.
- The shipyard icon in the game's planet list follows our idle badges. It also shows when only one of a planet's two yards is idle, and hovering over it says which. It's gone while that yard is being upgraded.
- Badges for cyber reports, field scan reports and open crew slots now open the right tab. The one for idle mining ships opens the planet or moon that has the most of them.

## 1.2.11

- The list on a badge shows up to 20 rows without a scroll bar.

## 1.2.10

- Research: Unfinished is now called Hide completed, and Lab ready is called Levelable.
- Research that is in your plan has a Remove from plan button.
- When you start research that takes an hour or more, a small window offers to ask for help, as it does for buildings. Settings can turn it off or change the hours.
- A section you close or open on Buildings, Research or Shipyard stays that way on every planet and after a reload.
- What a row needs is always on the right, like the buttons, and is no longer cut off. The Rare column in the Shipyard shows every resource.

## 1.2.9

- New module, PVE: a launch bar at the top of the Genesis, Xenoarchaeology, Expeditions, Patrol, Wormholes and Pirates tabs. It shows what you are about to send, where from, and how many are out.
- Expeditions and Patrol: choose the planet and template in the bar and press Launch. The zone, depth, mode and hours you pick with the game's buttons are remembered.
- Genesis, Wormholes and Pirates: choose a planet, with its distance, and a template in each row. Nearest picks the closest planet that has the ships. Attack or Enter opens the game's window with both filled in, and a Genesis attack with the retreat setting you last chose.
- Xenoarchaeology: Send dig opens the game's window with your planet, template and dig mode.
- On Expeditions and Patrol the templates are now in the launch bar instead of lower on the page.

## 1.2.8

- Resources on their way: Buildings, Research, Shipyard and your moons' pages list the fleets bringing resources there, with what each one carries, when it lands and the total. It is part of Logistics.
- Over storage, in red, shows what won't fit once everything has landed.
- On a moon the list replaces the game's own missions list, unless that one also has fleets that leave or carry nothing.

## 1.2.7

- A lighter look everywhere: buttons are thin outlines that fill in when you point at them, section headers are a faint band, and less text is bold.

## 1.2.6

- New module, Logistics. After Bring missing, the Dispatch page is filled in for you: the cargo, never more than the planet has, and the transports. Check it and press Dispatch Fleet.
- It leaves the hydrogen the flight needs. If the planet or its transports can't cover everything, Partial load shows what will still be missing.
- Bring missing counts deliveries, transfers and loaded fleets coming home as if they had landed, and brings only the rest. When everything is coming, the button says On its way.
- Fixed: Apply prepared cargo filled in more than the planet had, which kept Dispatch Fleet grey.

## 1.2.5

- Fleet slots in the game's top bar, right of the planet, on every page: how many are in use and how many you have, such as 7/12. They turn yellow when all are in use. They belong to the General module.
- Ally Help no longer shows the free fleet slots in its header, now that they are in the top bar. When none is free, it still says when the next one is.
- Fixed: having a send window open, or choosing a supply planet, made 1.0 count a fleet that wasn't sent, for up to a minute, and read the fleets again.
- No Templates box in Dispatch when the mission is Deliver.

## 1.2.4

- The type you choose on Buildings, Research or Shipyard stays chosen when you switch between Table and Cards.
- Research table: choose an era, and tick Unfinished, Lab ready, Affordable or Plan. Shipyard table: tick Available or Here. The Companion remembers them.
- Search on all three tables finds descriptions and effects too, and what a research unlocks.
- An opened row shows every effect, what is still needed with links to it, the highest level a research can reach, what a building uses, and the shield, weapon, armor and rapid fire of a ship.
- In the Shipyard, cost, crew and time follow the number you type. You choose how many damaged ships to repair, and whether the shipyard or a Repair Ship does it.
- When a ship order needs more crew than you have free, you choose which buildings give up workers.
- Buildings: top up a defense repair, and see how long a damaged level is safe.
- Research and Build are grey while the lab or shipyard upgrades, because the game refuses them then. A repair doesn't count as an upgrade.
- One set of button colors everywhere: blue does it, gold gets what is missing, red takes something away.

## 1.2.3

- Badges hide while you can't act on them. Research idle, Shipyard idle and Moon Dockyard idle hide while that building is being upgraded, and Ship repairs hides when no damaged ship there can be repaired now. Ship maintenance keeps showing.
- Research idle also hides when the lab is on the Arc or there is nothing it can start. Being short of resources doesn't hide it.
- The Planetary and the Orbital Shipyard count separately, so one that is idle shows while the other one builds.
- Building repairs shows raid damage and defenses you can repair during an upgrade, and leaves out what the upgrade blocks.
- Outposts, expedition slots, debris, artifacts and crew slots only show when you can do something about them.
- Mute a build or shipyard reminder in the game's own planet list and our badge for it is hidden too.

## 1.2.2

- New module, General. Its first tool is a to-do list: click TO DO on the right edge of any page to open it. Type a task and press Enter, tick it when it's done, and click its text to change it. Undo brings back the last ones you ticked, for up to 24 hours.
- The list is saved in your browser for each player and server. It reads nothing from the game and sends nothing.

## 1.2.1

- New module, Templates: save a fleet once and use it again. Each template is for one exact target, such as Ambush 2 or a Marauder camp, and holds the ships and the carrier assignment.
- A Templates box in the send windows for Genesis, expeditions, pirates, anomalies, patrol, dig sites, wormholes, mining and Dispatch. It fills in the template you last used for that target and says what the planet is short of. You still press the game's own send button. A setting turns the filling in off.
- A Templates tab on the Fleet page, right of AI Officer, to make, change, copy and delete them.
- Mining templates can be a whole fleet, or an escort that follows the mining ships you choose.
- Bring in templates copies the ones you saved in the game and in 0.5. The originals stay as they are.
- In the planet tables, Buildings, Research and Shipyard are grouped by type. What you can't start, have completed or have hidden stays at the bottom.
- In the Shipyard you can type how many ships you want even when the planet can't pay for them. Bring then brings what is missing for exactly that number.
- A Diplomatic Embassy is unavailable when you already have one on another planet.
- The Cultural Center, Logistics Hub and Construction Yard show their effect.
- The Trader and Artifacts badges open the right Research tab.

## 1.2.0

- New module, Ally Help: one page in the left menu, above Alliance, to ask your alliance for help with your buildings and research and to send help to allies. You see it when you are in an alliance.
- Every job shows how much time help saves or could save, and the biggest saving comes first. Ask for all asks for every job worth asking for.
- Ask for help is grey when help would save less than 10 minutes, here and in the planet tables. You can change the number in settings. Send help is grey when the job finishes before your shuttle gets there.
- When you start a building that takes an hour or more, a small window offers to ask for help. Settings can turn it off or change the hours.
- Two new badges on Ally Help: jobs you haven't asked help for, and allies you can help now.
- In the planet tables, the Ask for help button says how much time help can save.

## 1.1.1

- The section headers in the planet tables stand out from the rows.

## 1.1.0

- New module, Planet tables: Buildings, Research and Shipyard as tables, with costs, ROI, RSS per energy and one button per row. A Table | Cards switch brings back the game's own cards, and settings hold your ten resource values.
- The buttons in the tables act in the game. One click sends one request, and anything that loses resources or can't be stopped asks first.
- One switch at the top of Companion settings turns the whole Companion off and brings back the base game, for when something is broken. The guide and settings stay, your settings are kept, and updates still arrive.
- When the check for a new version gets an error, it tries again within seconds instead of waiting ten minutes. This and the off switch are only sure to work once 1.1.0 or later is installed in Tampermonkey.
- The energy badge recognises an upgrade that is already in the queue.

## 1.0.1

The first release. Its first module is Badges.

- Hides the game's 24 known count badges. A new one the game adds still shows, and the settings menu names it.
- Shows our own badges on the left menu and the Fleet tabs. Hover for the reasons, click one to go there.
- Adds Moons, Outposts and Leader to the left menu.
- Each module has an on/off switch in the settings menu. A module that is off shows nothing and reads nothing for itself.
- Companion guide in the left menu: what each module is, how to use it and what each badge means.
- Settings menu: choose which badges show, and set a number for each type of idle mining ship.
- Updates itself. A new version is saved in the background and starts when you reload, or by itself when you've been away for a few minutes.
