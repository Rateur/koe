<!-- Pull requests go into `dev`: GitHub offers `main`, so change the base. The title becomes the commit message: write it as a Conventional Commit, like `fix: keep the copy button working in in-app browsers`. -->

Closes #

## What and why

## How to test

## Notes before and after

<!-- Only when the skill, its references or the council's agent change: at least two voice notes, each with the prompt Koe wrote before and after, without private details. Otherwise, delete this section. -->

- [ ] One change, agreed in the linked issue if it's more than a small fix
- [ ] Tests for new logic; lint, type check, tests and build pass, and both `claude plugin validate` commands from AGENTS.md when the plugin changed
- [ ] It reads like the code around it: same naming, short comments that say why, no dead code or `TODO` (a known limit gets `// shortcut:`)
- [ ] A change users can see updates its page in the docs, and the README and the home page if they talk about it, in English and French
- [ ] Screenshot for a visual change, on a computer and on a phone, and with reduced motion if it moves
- [ ] No new package that ships to visitors, no request to another server, no tracking, and nothing in `plugins/koe/` that users don't need
- [ ] I tried it and understand every line, including any written with AI
