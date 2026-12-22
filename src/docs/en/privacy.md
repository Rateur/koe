---
title: Privacy
description: What the skill, the council and the site do with your words, and who else can see them.
---
Koe collects nothing. The skill is a set of instructions, and the site has no server behind it to receive your note.

## The skill

Claude reads Koe’s instructions, and that’s all there is: no script runs. Your note, your answers and the prompt stay in your conversation, so Anthropic handles them like the rest of your messages. On a personal plan, you choose in Claude’s **Settings › Privacy** whether your chats help improve its models: [Anthropic explains how](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings).

If you use Koe in another app, that app’s rules apply.

## Your voice

Koe never gets your voice, only the text your dictation tool wrote. The audio follows that tool’s rules. Claude Code’s `/voice` [sends it to Anthropic](https://code.claude.com/docs/en/voice-dictation#requirements) to transcribe it, and Windows voice typing [uses Microsoft’s online service](https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f). See [Dictation](../dictation/).

## The council

With the plugin, the council’s agents can read your files and search the web. They can’t change a file or run a command. In an app where Koe uses the app’s own agents, those keep the tools the app gives them.

> [!WARNING]
> To check a fact, an agent may search the web, so details of your idea can end up in a search. Leave out what you wouldn’t type into a search engine.

## The box on the home page

- **While you write**, your text stays in the page. The site doesn’t save it or send it.
- **Open in Claude** puts Koe’s instructions and your note in the link that opens claude.ai, and copies the same text to your clipboard. Anthropic gets it when the link opens. Your note is part of that link, so it can stay in your browser’s history.
- **Copy for another AI** writes to your clipboard and sends nothing.

A note [too long for the link](../troubleshooting/#claude-opens-without-your-note) goes to your clipboard only. The site never reads your clipboard.

## The site

There are no cookies and no analytics. The typeface, the pictures and the 3D come from the site itself, and what you search for in the docs stays in your browser.

GitHub Pages hosts it. GitHub [logs the IP address of every visitor](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection) for security, and its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) says what it does with it. The publisher and the host are in the [legal notice](../legal/).
