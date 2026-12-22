---
title: Dictating
description: Where to find dictation on your phone, on Windows, on a Mac and in Claude, and how to talk so Koe understands.
---
Koe works on text. The app you dictate in turns your voice into words, and Koe starts from those words, so any dictation will do.

## In the Claude app

- **On a phone**: tap the microphone on the right of the message box, talk, then tap the arrow to send. The first time, Claude asks for your language. To change it later, go to **Settings › Voice and dictation › Language**.
- **On a computer**, on the web or in the desktop app: press the microphone in the message box, talk, then send.

On phones, languages other than English are still in beta. If the result is poor, try your device’s own dictation, below.

> [!NOTE]
> Claude also has a voice mode, which is a spoken conversation. For Koe, use dictation: your note lands in the message box, and you can read it before you send it.

## With your phone’s keyboard

This works in any app, and in [the box on the site](https://koe.rateur.fr/?lang=en#essayer).

- **iPhone**: tap the microphone on the keyboard and talk. If it isn’t there, turn on **Enable Dictation** in **Settings › General › Keyboard**. It listens in the language of the keyboard you’re using.
- **Android, with Gboard**: tap the microphone at the top of the keyboard and talk. To switch languages, add yours to Gboard’s keyboards first, then tap the abbreviation at the bottom left of the voice toolbar.

## On Windows

Click in the message box, press **Win + H** and wait for “Listening…”. Windows needs an internet connection for this.

It listens in your keyboard’s language: **Win + Space** switches to another one. The gear in the small window has a switch for automatic punctuation.

## On a Mac

Turn on **Dictation** in **System Settings › Keyboard**. The **Shortcut** menu next to it lets you choose how to start it, by pressing Fn twice for example. **Edit**, next to **Languages**, adds yours.

Then click in the message box, use the shortcut and talk.

## In Claude Code

Claude Code has its own dictation. Run `/voice` once to turn it on. Then:

1. Type `/koe` and a space.
2. Hold the space bar and talk. Release it to stop.
3. Read the text, then press Enter.

If you’d rather not hold a key, run `/voice tap`: one press of the space bar starts, a second one sends. It only starts from an empty message, so say “koe” out loud instead of typing it.

### Set your language

Claude Code listens in English until you choose another language in `/config`. That setting is also the language Claude answers you in.

### If it won’t start

Dictation needs a Claude account: it doesn’t work with an API key, or over SSH. Your voice goes to Anthropic to be turned into text, and that doesn’t count towards your plan’s limits. [Claude Code’s page on dictation](https://code.claude.com/docs/en/voice-dictation) covers the error messages.

## How to talk

Talk to Koe as you would to a colleague who wasn’t there.

- **Say why.** “Before Friday” is a date. “Before Friday because my parents are coming” also tells Claude what matters, and the reason goes into the prompt.
- **Correct yourself out loud.** “Tuesday, no, Wednesday” is fine. The correction wins, so there’s no need to start over.
- **Explain the odd names.** Dictation may hear “Conto” when you say Qonto. “Qonto, the bank” gives Koe something to work with.
- **Say what you want to end up with**, an email or a plan for instance, and who will read it.

“Koe” is an odd word too, and dictation may write something else. If that happens, type it, or say “turn this into a prompt”.

## Long notes

Go on for as long as you need. The details you’d skip when typing are often the ones that help.

A long silence can cut the dictation off. Your words stay. On an iPhone or a Mac, it stops after 30 seconds without speech. In recent versions of Claude Code, `/voice tap` stops after a minute without words, or after ten minutes in all. Start dictating again and the rest is added to your text.

On the site, a note of more than about 500 words may not fit in the link that opens Claude. Claude then opens empty. The site has already copied everything: paste it.
