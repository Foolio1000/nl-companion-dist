# Nexus Legacy Companion

A free add-on for the browser game Nexus Legacy. It adds badges that tell you what needs attention, tables for your buildings, research and ships, saved fleets, and a page for alliance help. It never builds, sends or buys anything unless you click.

> **Only tested in Chrome on a computer.** It may not work in other browsers or on a phone.

**[Install](#install)** · **[Guide](GUIDE.md)** · **[Release notes](CHANGELOG.md)** · **[Report a bug, request a feature or ask a question](https://github.com/Foolio1000/nl-companion-dist/issues/new/choose)**

![The Buildings page as a table: levels, costs, time and one button per row](pictures/planet-tables.png)

<details>
<summary>Another picture: Ally Help</summary>

![Ally Help: your own jobs to ask help for, and allies you can help](pictures/ally-help.png)

</details>

## What you get

- **Badges** on the menu that count what is waiting for you, such as an empty build queue or full storage.
- **Planet tables** for Buildings, Research and Shipyard, with costs, times and what pays back soonest.
- **Ally Help**, one page to ask your alliance for help and to help others.
- **Templates**, fleets you save once and use again.
- **PVE**, a launch bar for expeditions, patrols, pirates and more.
- **Logistics**, which fills in deliveries and shows the resources on their way.
- **General**, small tools such as fleet slots in the top bar, a to-do list and a calmer look.

You can switch each of these off. The [guide](GUIDE.md) explains them all.

## Install

You need Chrome on a computer. You only do this once. Install the Companion only from this page, so you know you have the real one.

1. Install [Tampermonkey](https://www.tampermonkey.net/), the browser extension that runs the Companion.
2. Allow it to run scripts: right-click the Tampermonkey icon, choose **Manage Extension**, and turn on **Allow User Scripts**.
3. **[Click here to install the Companion](https://raw.githubusercontent.com/Foolio1000/nl-companion-dist/main/nl-companion.user.js)**. Tampermonkey opens a page. Press **Install** there.
4. Open Nexus Legacy, or reload it if it's already open. **Companion guide** and **Companion settings** are now in the left menu.

If you used version 0.5, turn it off in Tampermonkey. The two can't run together.

### If it doesn't work

- **The install link shows an error, such as 503:** GitHub is busy. Wait a few minutes, or use the [spare link](https://cdn.jsdelivr.net/gh/Foolio1000/nl-companion-dist@4c1342d758dceda49f3598aaa9aff9c4fb902771/nl-companion.user.js). It can give you an older version, which then updates itself.
- **Nothing new in the left menu:** check step 2, then reload the game.
- **Still stuck:** [tell us](https://github.com/Foolio1000/nl-companion-dist/issues/new/choose).

## Updates

You don't have to do anything. While the game is open, the Companion gets new versions by itself and switches to them when you're idle or away. The [release notes](CHANGELOG.md) say what changed.

## Turn it off

To turn off one part, or the whole Companion, open **Companion settings** in the game. To remove it, delete it in Tampermonkey.

## Your data

The Companion works with what the game shows your own account. Your settings, templates and to-do list are saved in your browser. It talks only to the game and to GitHub, where it looks for new versions, and it sends nothing about you to us.

---

Made by a player. Not an official part of Nexus Legacy.
