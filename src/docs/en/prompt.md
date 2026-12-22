---
title: The prompt
description: What a Koe prompt looks like, what goes in each tag, and a full example from the dictated note to the prompt.
---
A Koe prompt is plain text, cut into blocks by XML tags. `<context>` opens one and `</context>` closes it, so Claude can tell your situation from your request. Anthropic [recommends XML tags](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#structure-prompts-with-xml-tags) when a prompt mixes instructions, context and material.

## The tags

| Tag | What you find in it |
|---|---|
| `<context>` | Your situation, why you want this and who it’s for |
| `<email>`, `<notes>`, `<draft>`… | What you dictated or will paste, in a tag named after it |
| `<examples>` | The samples you gave, if you gave any |
| `<task>` | What you want Claude to do |
| `<requirements>` | Your constraints, with the reasons you gave |
| `<output_format>` | The format, the tone and the length you asked for |

They come in this order, and a block with nothing to hold is left out. The tag names are in English. The rest is in the language you spoke.

## From the note to the prompt

This is the example on the home page. The dictated note:

> so basically my project is an app for my son’s soccer club, um the under-11s at us ivory, because every Saturday it’s chaos working out who drives who to the game. Right now it all goes through a WhatsApp group with forty parents and things get lost. I’d like each parent to say how many seats they have in their car, and the app splits up the kids. Oh and the coach has to be able to post the call-up, the time and the address of the field. I was thinking of building it in Flutter, no sorry, as a web app, because parents won’t install anything. Zero budget, I do this in the evenings, and it has to be ready for the new season in September. I don’t really know where to start to be honest.

Koe asks three questions first: plan or code, a WhatsApp link or accounts, and whether you already code. The answer:

> Plan first. A link is enough. A bit of JavaScript.

The prompt:

```xml
<context>
I’m building a web app, in the evenings and with no budget, for the under-11 team at my son’s soccer club, US Ivry [heard: "us ivory"]. Every Saturday, working out who drives who to the game is hard: it all goes through a WhatsApp group of forty parents, and things get lost. I know a bit of JavaScript.
</context>

<task>
Help me plan this project before writing any code.
</task>

<requirements>
- Each parent says how many seats they have in their car, and the app splits up the kids.
- The coach posts the call-up: the time and the address of the field.
- A web app rather than a mobile app, because parents won’t install anything.
- Parents get in through a link shared on WhatsApp, without creating an account.
- Everything has to be ready for the new season in September.
</requirements>

<output_format>
A step-by-step plan up to September. After the plan, add what I haven’t thought of.
</output_format>
```

Where it comes from:

- Flutter is gone, because the correction wins. The web app stays, with its reason.
- “us ivory” became US Ivry, with what was heard next to it for you to check.
- The plan, the WhatsApp link and the JavaScript come from the answers.
- The last line comes from “I don’t really know where to start”.

## A short request stays short

A simple request gets a few lines, with only the tags it needs. The longer form is for notes that mix context, material and constraints. The repository has [four more notes, and what Koe makes of each](https://github.com/Rateur/koe/blob/main/plugins/koe/skills/koe/references/examples.md), and the first one is short.

## Before you send it

Look for the square brackets. `[Paste the email here]` holds the place of something Claude doesn’t have. `US Ivry [heard: "us ivory"]` marks a word to check: keep the right one and delete the rest.

## Where to use it

- **In the same conversation.** Say go, and Claude carries out the prompt. Until then it does none of the work.
- **In a new chat.** Copy the block, paste it, fill in the brackets.
- **In Claude Code.** Start Koe inside your project, and the prompt names your real files.
- **In another AI.** It’s plain text, so it pastes anywhere. I have only tested it with Claude: see [How Koe is tested](../testing/).

A prompt that worked can serve again: change what’s inside the tags and keep the rest.
