---
title: Troubleshooting
description: Koe doesn’t start, a word was heard wrong, Claude opens empty, and the other problems you may run into.
---
## Koe doesn’t start

- **See if Claude has it.** Type `/` in the message box and look for Koe. If it’s missing, go back to [Getting started](../getting-started/).
- **In the Claude app, check two settings.** Skills need code execution, in **Settings › Capabilities** (newer versions call it **Create and edit files**). Koe also has to be switched on in your list of skills.
- **In Claude Code, reload.** After an install, start a new session or run `/reload-plugins`.
- **Read what the dictation wrote.** “Koe” is a Japanese word, and dictation may write another one. Say “turn this into a prompt” instead: it starts Koe too.

## Claude answers instead of writing the prompt

Koe didn’t start, so Claude took your note as a request to carry out. Begin with “Koe”, or type `/koe` in Claude Code before you dictate. If the note is already sent, say “turn this into a prompt”.

If Koe did start and did the work anyway, that’s a bug: [report it](#something-else).

## A word was heard wrong

When Koe has a doubt, it writes its best guess with what was heard in brackets, and lists the word above the prompt under “Words to check”. Tell it the right word, or fix it yourself before you send the prompt.

Koe can miss one that sounds plausible. Reread the names and the figures.

## Claude opens without your note

The site puts your note in the link that opens Claude, and a note of more than about 500 words may no longer fit. Claude then opens empty. Your note is on your clipboard with Koe’s instructions: paste it.

If the site says your browser blocks copying, allow it and try again. Browsers built into apps such as TikTok or Instagram often block it: open [koe.rateur.fr](https://koe.rateur.fr) in your usual browser.

Once Koe is installed, you dictate straight into Claude and skip the link.

## Dictation writes in the wrong language

- **Claude Code.** `/voice` listens in English until you choose another language in `/config`. If it doesn’t support yours, it warns you and goes back to English.
- **Windows.** Voice typing follows your keyboard’s language. **Win + Space** switches to another one.
- **Claude app, phone or Mac.** See [Dictation](../dictation/).

## One Claude plays every seat of the council

A plain Claude chat doesn’t run a plugin’s agents, so a single Claude plays the seats one after the other and tells you so. Its views are less independent.

For separate agents, install the plugin and run the council in Claude Code, in Cowork, or in the newer Claude where chat and Cowork are one: they [do run them](https://claude.com/docs/plugins/overview#compare-what-each-plugin-component-adds). With `koe.zip` or `npx skills add`, Koe uses the agents your app already has, if it has any.

## Koe doesn’t know the council

The council came with version 0.2.0, and Koe doesn’t update by itself unless you turn that on. For Claude Code, run this in your terminal, then restart it:

```bash
claude plugin update koe@koe
```

For the Claude app and other agents, see [Update](../getting-started/#update). The box on the site can’t run a council.

## The site shows no 3D

The paper tape on the home page needs WebGL 2. Without it, or when your browser is set to save data, you get a picture and the steps as text. Everything else works the same.

- [get.webgl.org/webgl2](https://get.webgl.org/webgl2/) tells you whether your browser has it.
- If it doesn’t, update your browser and your graphics driver, and turn on graphics acceleration in the browser’s settings. In Chrome, it’s in **Settings › System**.
- If the tape is there but stands still, your device asks for less motion and the site follows it.

## Something else

Koe lost a detail or made one up? [Send the note with the prompt it wrote](https://github.com/Rateur/koe/issues/new?template=note.yml), and take out what’s private first: issues are public. For anything else, [report a bug](https://github.com/Rateur/koe/issues/new/choose) or write to [contact@rateur.fr](mailto:contact@rateur.fr).

A security problem goes through a [private report](https://github.com/Rateur/koe/security/advisories/new).
