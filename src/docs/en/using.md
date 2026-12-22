---
title: Using Koe
description: How to call Koe, what happens after your note, and what it keeps of what you said.
---
You talk, Koe hands you a prompt, and you decide what to do with it. Until you say so, none of the work gets done.

## Calling Koe

Start your message with “koe”, or say “turn this into a prompt”, then talk. In Claude Code, you can also type `/koe`. The prompt comes back in the language you spoke.

If you call Koe with nothing after it, it tells you it’s listening. Dictate your request in the next message.

When you want Claude to do the thing right away, ask it directly, without saying “koe”.

## Notes to borrow

- “koe: plan the week’s dinners, there are four of us, no fish, and Thursday has to be quick because of judo”
- “turn this into a prompt: write back to Mrs Garnier about her late invoice, polite but firm”
- “koe: I have a phone interview with Decathlon on Thursday, help me get ready”
- “koe: checkout broke after the Next.js upgrade, Stripe throws an error, I want a plan before any change”
- “koe, interview me: I’d like to organise a team offsite but nothing is decided yet”

Yours can be much longer and messier. [The examples Koe reads](https://github.com/Rateur/koe/blob/main/plugins/koe/skills/koe/references/examples.md) show four notes, three of them in French, and what Koe makes of each.

## When Koe asks first

Sometimes the result depends on something only you know: who it’s for, or what “the usual stuff” means. Koe then asks up to three short questions before writing. Answer out loud, in one go, in any order.

It asks once. If you leave a question out, you still get your prompt, and the prompt tells Claude to ask you before it starts.

When your idea is still vague, say “koe, interview me”. Koe then asks a few questions at a time until it can write the whole thing.

## Words it may have misheard

Dictation gets names wrong. When Koe isn’t sure, it writes its best guess with what it heard next to it, like `Qonto [heard: "Conto"]`, and lists these words above the prompt. Tell it which ones are wrong, or fix them yourself after copying.

## Blanks to fill in

If you mention an email, a job ad or an error message Claude hasn’t seen, the prompt keeps a place for it: `<email>[Paste the email from Paul here]</email>`. Paste the text there before you send the prompt. If you run it in the same conversation, send the text along with your go.

In Claude Code, Koe can see your project, so it names the real files.

## Run it or copy it

The prompt comes in one block that copies in one tap. Below it, Koe asks whether to run it here or let you copy it.

- **Run it**: say “go”. Claude does the work in the same conversation, and checks with you again before it deletes, sends or publishes anything.
- **Copy it**: paste it into a new chat, or into another AI.

Read it first. If something is off, say so out loud, the way you’d tell a colleague: “no, the meeting is on Tuesday, and drop the part about the budget”.

## What Koe keeps

| You say | The prompt says |
|---|---|
| “a 20% discount, no sorry, 10%” | 10% |
| “a small app” | a small app |
| “not too long, I’ll read it on the train” | a short answer, and why it has to be short |
| “um, so basically” | nothing |

Names, dates and constraints stay, along with the reasons you gave, even when that makes the prompt longer.

## What Koe doesn’t add

Koe is told to write only what you said: no made-up fact, example or length limit. There is one exception. When your note calls for it, the prompt gets a sentence on how Claude should work, such as showing you a plan before it touches your code. [The prompt](../prompt/) goes through each part.

> [!WARNING]
> Koe is instructions, and Claude can slip. In the [blind test](../testing/), 3 lines that nobody had said got into the prompts over 36 runs. Read yours before you launch it.
