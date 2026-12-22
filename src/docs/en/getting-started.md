---
title: Getting started
description: Install Koe where you use Claude, dictate a first note, then keep Koe up to date or remove it.
---
Koe is a free skill for Claude: written instructions that Claude follows when you call it. It is open source, under the MIT license. Pick the section for the place where you use Claude.

## Claude app

1. In Claude, open **Customize › Plugins**, or **Plugins** if your sidebar shows it directly.
2. Click **Add**, then **Add marketplace**.
3. Choose **Add from a repository** and enter `Rateur/koe`, the project’s address on GitHub.
4. In **Discover**, select Koe and click **Add**.

Koe is saved to your Claude account. It follows you to the desktop and phone apps, and to Claude Code when you sign in with the same account (version 2.1.273 or later). On a Team or Enterprise plan, an owner can limit what members add.

> [!NOTE]
> Install Koe from a computer. I haven’t checked the installation from the phone app, but once Koe is on your account, it works there too.

## Claude app, with koe.zip

Anthropic says plugins work on [every plan](https://support.claude.com/en/articles/13837440-use-plugins-in-claude). If your account still doesn’t let you add a marketplace, install the skill alone:

1. Download [koe.zip](https://github.com/Rateur/koe/releases/latest/download/koe.zip) and leave it zipped.
2. In **Settings › Capabilities**, turn on code execution. Newer layouts call it **Create and edit files**.
3. Open **Plugins**, click **Add**, then **Upload plugin**. If your sidebar shows **Customize** instead: **Customize › Skills**, **+**, **Create skill**, then **Upload a skill**.
4. Choose koe.zip.

Claude asks for code execution with every skill. Koe itself runs no script.

## Claude Code

```
/plugin install koe --marketplace Rateur/koe
```

Claude Code may ask you to confirm, then where to install it. **Install for you** gives you Koe in all your projects.

Before version 2.1.275, it takes two commands. First, the marketplace:

```
/plugin marketplace add Rateur/koe
```

Then the plugin:

```
/plugin install koe@koe
```

## Other agents

For Codex, Cursor, Gemini CLI and the other agents that read skills, with Node.js 22.20 or later on your computer:

```
npx skills add Rateur/koe
```

By default, Koe goes into the current project. Add `-g` to have it everywhere.

## Without installing anything

Dictate into [the box on the site](https://koe.rateur.fr/?lang=en#essayer). **Open in Claude** starts a chat with Koe’s instructions and your note, and **Copy for another AI** gives you the same text to paste wherever you like. [The council](../council/) needs Koe installed.

## Your first note

Open a new conversation, start [dictating](../dictation/), and say something you really need. For example:

> koe, I need to write to my landlord, the boiler’s been making noise since Monday, no sorry, since Sunday, and I want someone to look at it before Friday because my parents are staying this weekend

Koe may first ask you a question or two. Then you get a prompt that says Sunday, and that gives your parents’ visit as the reason for Friday. Koe ends by asking whether to run it there or let you copy it. [Using Koe](../using/) explains what comes next.

If Claude writes the letter straight away, it probably didn’t catch the word “koe”. Say “turn this into a prompt”, or see [Troubleshooting](../troubleshooting/).

## Update

- **Claude app, plugin**: on Koe’s marketplace, in your plugins, **Check for updates** fetches the latest version. With **Sync automatically** on, new versions arrive without you.
- **Claude app, koe.zip**: it doesn’t update by itself. Delete the skill, download [koe.zip](https://github.com/Rateur/koe/releases/latest/download/koe.zip) again and upload it.
- **Claude Code**, if you installed Koe there: run `claude plugin update koe@koe` in your terminal, then restart Claude Code. To stop thinking about it, turn on auto-update under **/plugin › Marketplaces**.
- **Other agents**: `npx skills update koe`.

The [changelog](https://github.com/Rateur/koe/blob/main/CHANGELOG.md) says what each version changes. To hear about new ones, watch the repository on GitHub with **Custom › Releases**.

## Remove

To uninstall Koe:

- **Claude app, plugin**: open Koe in your plugins, then its menu, and select **Remove**.
- **Claude app, koe.zip**: open Koe in your plugins or your skills, turn it off, click **…**, then **Delete**.
- **Claude Code**, if you installed Koe there: `claude plugin uninstall koe@koe` in your terminal.
- **Other agents**: `npx skills remove koe`, with `-g` if you installed it everywhere.
