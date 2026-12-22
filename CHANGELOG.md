# Changelog

What changes in each version of Koe, written for the people who use it. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- On the site, the logo stays with you all the way down, and takes you back to the first screen from any section: it turns backwards, like a tape being rewound, instead of running the whole story in reverse. On a phone it steps aside while you read on, and comes back as soon as you head back up.

## [0.2.1] - 2026-12-22

### Added

- The site has docs, in English at [koe.rateur.fr/docs](https://koe.rateur.fr/docs/) and in French at [koe.rateur.fr/fr/docs](https://koe.rateur.fr/fr/docs/): how to install Koe, dictate, call the council, what the prompt contains, privacy and troubleshooting. Ctrl K searches them.
- Koe is open to contributions. A new section of the site says how to help: give the project a star, send a note Koe got wrong, share an idea, or take part in the code. Issues, Discussions and pull requests are open to everyone.
- Going from the site to its docs and back, the voice closes on the logo, then opens the other page from it.

### Changed

- The README shows Koe at work: a short film, a real note with its prompt, a council, and how to contribute.
- The site's install steps no longer split by plan, since Anthropic says plugins work on every plan. `koe.zip` is for accounts that can't add a marketplace.
- On the site, spell check is off in the note's box, so a browser that checks spelling online has nothing to send.
- The site has a new picture for shared links, in French and in English.

### Fixed

- `koe.zip` no longer has a field that claude.ai refuses in an upload (`argument-hint`, which only Claude Code reads).

### Known limits

- The fix for `koe.zip` follows Claude's documentation, and hasn't been tried on a real account. If claude.ai still refuses the file, [say so](https://github.com/Rateur/koe/issues/new/choose).

## [0.2.0] - 2026-12-22

### Added

- The council: say "koe council" and one agent argues for your idea, another argues against it, and three more look at it from the jobs it touches, such as architect, thinker or salesperson. You get the reasons on each side and what to test first, you decide, and Koe writes the prompt. "Quick" keeps only the two sides, and you can name a job of your own.

### Changed

- The site has one living background from top to bottom: a grainy gradient where every wave is a word of the dictated note. The waves leave the logo when the page opens, flatten into straight lines as Koe strikes out the noise, split into a warm and a cold side for the council, answer what you write in the box, and go back into the logo at the end. One button stops everything that moves by itself.
- A new section of the site shows a council at work.

### Fixed

- On the site, the links at the top of the page (logo, Install, the other language) work with a mouse and with a finger.
- On the site, the example prompt no longer says something the note doesn't.

### Known limits

- A council takes several minutes and uses much more of your plan than a prompt does, because each seat is a separate agent. Its agents may search the web, so details of your idea can end up in a search.
- With `koe.zip` or `npx skills add`, the council uses the agents your app already has, or one Claude that plays every seat.

## [0.1.3] - 2026-11-23

### Fixed

- On the site, spacing is even throughout, and the line about starting a note with « Koe » now sits under the install steps.

## [0.1.2] - 2026-11-22

### Changed

- The site is one scroll along a strip of paper tape printed with a dictated note: Koe cuts out the fillers, corrects the misheard name, asks its questions, and the tape lands as the prompt Claude gets, ready to copy. If you ask your device for less motion, the tape holds still at each step; without WebGL, the steps read as text.
- The blind test is one figure: each of the 36 runs is a hole punched in the tape, next to both average scores and their 95 % intervals.

### Fixed

- On the site, a French question mark no longer sticks to the word before it.

### Removed

- The site's pictures of a rakugo storyteller and of old shorthand machines.

## [0.1.1] - 2026-11-21

### Changed

- The site's test figures come from a fairer rerun, where the raw note could ask questions too and every note ran three times: Koe's prompt won 19 times, lost 10 and tied 7 out of 36. Every time Koe asked its questions, its answer won. The method and its limits are in [evals/](https://github.com/Rateur/koe/tree/main/evals).

### Known limits

- The test notes were written for the test, not dictated, and none of the overall differences is statistically solid yet.
- From about 580 words, a note no longer fits in the link that opens Claude from the site, so Claude opens empty. The site copies your note first: paste it.
- Installing from the Claude phone app hasn't been checked. Install from a computer, and Koe then works on your phone.

## [0.1.0] - 2026-11-21

The first version.

### Added

- Say "koe" or "transforme ça en prompt", then dictate. Koe turns your note into an XML prompt for Claude, in your language: the context first, then your material, the task, your requirements and the format you want.
- Every detail and reason you gave stays. The fillers go, and your corrections win: "20 %, non pardon 10 %" becomes 10 %.
- When the result depends on something only you know, Koe first asks up to three short questions you can answer out loud.
- A word the dictation may have misheard keeps a best guess and what was heard, and is listed above the prompt.
- What Claude won't have, such as the email you're answering, gets a placeholder for you to fill.
- Nothing runs until you say so: Koe offers to run the prompt there, or to copy it into a new chat or another AI.
- Install it in the Claude app from `Rateur/koe` on a paid plan, as `koe.zip` on the free plan, in Claude Code with `/plugin install koe --marketplace Rateur/koe`, or in other agents with `npx skills add Rateur/koe`.
- [koe.rateur.fr](https://koe.rateur.fr) lets you try Koe without installing it, in French and English.

### Known limits

- Koe was tested on 12 voice notes written for the test, not dictated, and each ran once. In that test the raw note wasn't allowed to ask questions; a fairer one is running.
- From about 580 words, a note no longer fits in the link that opens Claude from the site, so Claude opens empty. The site copies your note first: paste it.
- Installing from the Claude phone app hasn't been checked. Install from a computer, and Koe then works on your phone.

[Unreleased]: https://github.com/Rateur/koe/compare/v0.2.1...HEAD
[0.2.1]: https://github.com/Rateur/koe/releases/tag/v0.2.1
[0.2.0]: https://github.com/Rateur/koe/releases/tag/v0.2.0
[0.1.3]: https://github.com/Rateur/koe/releases/tag/v0.1.3
[0.1.2]: https://github.com/Rateur/koe/releases/tag/v0.1.2
[0.1.1]: https://github.com/Rateur/koe/releases/tag/v0.1.1
[0.1.0]: https://github.com/Rateur/koe/releases/tag/v0.1.0
