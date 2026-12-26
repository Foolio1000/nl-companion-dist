# Release notes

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
