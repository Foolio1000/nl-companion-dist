# Nexus Legacy Companion

A free add-on for the browser game Nexus Legacy. It shows what needs your attention, turns Buildings, Research and Shipyard into tables, and saves you clicks when you send fleets or help allies. It never builds, sends or buys anything unless you click.

> **Only tested in Chrome on a computer.** It may not work in other browsers or on a phone.

**[Install](#install)** · **[Guide](GUIDE.md)** · **[Release notes](CHANGELOG.md)** · **[Report a bug, request a feature or ask a question](https://github.com/Foolio1000/nl-companion-dist/issues/new/choose)**

![The Buildings page as a table: levels, costs, time and one button per row](pictures/planet-tables.png)

<details>
<summary>Another picture: Ally Help</summary>

![Ally Help: your own jobs to ask help for, and allies you can help](pictures/ally-help.png)

</details>

## What you get

- **Badges** on the menu for things waiting for you, such as an empty build queue or full storage
- **Planet tables** with costs, times and how soon an upgrade pays for itself
- **Ally Help**, one page to ask your alliance for help and to help others
- **Templates**, fleets you save once and use again
- **PVE**, a launch bar for expeditions, patrols, pirates and more
- **Logistics**, which fills in deliveries and shows resources on their way
- **General**, with fleet slots in the top bar, a to-do list and a calmer look

You can turn off any part you don't want. The [guide](GUIDE.md) explains them all.

## Install

You only do this once, in Chrome on a computer. Install only from this page, so you know you have the real one.

1. Install [Tampermonkey](https://www.tampermonkey.net/), the browser extension that runs the Companion.
2. Right-click the Tampermonkey icon, choose **Manage Extension**, and turn on **Allow User Scripts**.
3. **[Click here to install the Companion](https://raw.githubusercontent.com/Foolio1000/nl-companion-dist/main/nl-companion.user.js)**, then press **Install** on the page that opens.
4. Open Nexus Legacy, or reload it. **Companion guide** and **Companion settings** are now in the left menu.

If you have version 0.5, turn it off in Tampermonkey. The two can't run together.

### If it doesn't work

- **The install link shows an error, such as 503:** GitHub is busy. Wait a few minutes, or use the [spare link](https://cdn.jsdelivr.net/gh/Foolio1000/nl-companion-dist@4c1342d758dceda49f3598aaa9aff9c4fb902771/nl-companion.user.js). It may give you an older version, which then updates itself.
- **Nothing new in the left menu:** check step 2, then reload the game.
- **Still stuck:** [ask us](https://github.com/Foolio1000/nl-companion-dist/issues/new/choose).

## Updates

The Companion updates itself while the game is open, and switches to the new version when you're idle or away. The [release notes](CHANGELOG.md) say what changed.

## Turn it off or remove it

Turn off one part, or everything, in **Companion settings** in the game. To remove the Companion, delete it in Tampermonkey.

## Your data

Your settings, templates and to-do list are saved in your browser. The Companion talks only to the game and to GitHub, where it looks for new versions. It sends us nothing about you.

---

Made by a player. Not an official part of Nexus Legacy.

Open source under the [MIT license](LICENSE). The icons are from [Lucide](https://lucide.dev), under their own license.
