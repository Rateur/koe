---
title: How Koe is tested
description: Twelve notes, a judge who doesn’t know which answer is Koe’s, and a result that leans Koe’s way without being statistically solid.
---
Claude already understands rough dictation. So the test asks one thing: does it answer a Koe prompt better than the note itself?

## The test

There are 12 voice notes written for the test, 8 in French and 4 in English: an email to answer, a React bug, a meal plan, a cover letter and others. Each one has fillers, a correction said out loud and misheard words. Each comes with what the speaker really wants. Only the judges see that, and the stand-in who answers for the speaker.

For each note:

1. Claude, with Koe, turns the note into a prompt.
2. One Claude answers the raw note, and another answers the prompt.
3. A judge scores the answers out of 10 without knowing which one is Koe’s. A second judge checks the prompt: the details it kept, the lines it made up.

Either side may ask questions once, and the stand-in answers them. Each note runs three times, which makes 36 runs.

## The result

These figures are from November 2026, for version 2 of the skill’s rules, the released one.

| | Raw note | Koe |
|---|---|---|
| Average out of 10 (95% interval) | 7.14 (± 0.42) | 7.61 (± 0.34) |
| Runs won | 10 | 19 |
| Asked questions first | 0 of 36 | 6 of 36 |

The other 7 runs are ties. In the 6 runs where Koe asked its questions, its answer won every time. It got all 36 spoken corrections right, and the second judge gave it 9.7 out of 10 for the details it kept. It also made up 3 lines.

> [!WARNING]
> This result isn’t statistically solid. A sign test gives p = 0.14, so luck could explain the gap. What the test shows is a direction.

## The first test was unfair

In the first version of the test, when the raw note’s side replied with questions, it lost by default, while Koe’s questions got answers. That gave Koe an edge. In the second test, both sides have the same right to ask, and the figures in the table come from there.

That first test still taught me something. Version 1 of the skill lost to the raw note, 5 to 7: it added rules the speaker never gave, and it almost never asked anything. Version 2 is told to add only what you asked for, and to ask when something is missing.

## What isn’t known

- **Real dictation.** An AI agent wrote the 12 notes to sound spoken, and nobody dictated them. If Koe gets one of yours wrong, [send it](https://github.com/Rateur/koe/issues/new?template=note.yml).
- **A judge other than Claude.** The judges, the stand-in and the answers are all Claude.
- **How much Koe helps.** Twelve notes are too few to put a size on it.
- **Other uses.** A weaker model, or an agent that works for hours, may gain more from a structured prompt. I haven’t measured it.

## The council

I tried [the council](../council/) by hand, on eleven runs in French and English. So I know it works. I haven’t measured how good its advice is.

## Check it yourself

The notes, the script and the figures are in [evals/](https://github.com/Rateur/koe/tree/main/evals). The answers of each run aren’t published. You’ll also see the figures of a version 3: it went through the same test and isn’t released. The script is a Claude Code workflow, and a comment near the top says which files it needs. If you’d like to improve the test, start with [Contributing](../contributing/).
