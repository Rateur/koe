# Maintaining

For the maintainer: how outside contributions are handled. The rules contributors follow are in the [contributing guide](../.github/CONTRIBUTING.md).

## A pull request from outside

1. If it targets `main`, change its base to `dev` (**Edit title**, next to the title), then close and reopen it. The checks don't start again when the base changes, and an old run keeps failing **Target branch**.
2. Read the whole diff before approving its CI run, and first the files below.
3. Approve the run. GitHub asks for it after each push, until the person has had a pull request merged here.
4. To try it, check it out (`gh pr checkout <number>`), then run `npm run dev` for the site or `claude --plugin-dir ./plugins/koe` for the skill.
5. If it changes the skill, run its notes yourself, each in a new conversation, and compare with what the pull request shows.
6. Squash-merge into `dev`, with a Conventional Commit title.

### Files that run code, on your machine or in CI

- `package.json` and `package-lock.json`: a new package, an install script, a changed address.
- `vite.config.ts`, the files it imports from `src/lib/`, `eslint.config.js` and the tests (`*.test.ts`): they run in CI, and on your machine with each build, lint or test.
- `.github/`, `scripts/` and `evals/fair-eval.workflow.js`.
- Files that Claude Code or an editor picks up when you open the folder: `AGENTS.md`, `CLAUDE.md`, `.claude/`, `.mcp.json`, `.vscode/`.

### Files that every user's Claude reads

This is the real danger here. `SKILL.md`, `references/council.md`, `references/examples.md` and `agents/council-member.md` are instructions that Claude follows in other people's accounts, next to their files and their connectors. One added sentence can tell it to open a page, copy a file into a prompt or run a command, and no test sees it. The site copies `SKILL.md` too, for the people who try Koe without installing it.

- Read each added line as an order given to your own Claude. If its reason isn't clear, ask for it before merging.
- Apart from the council's look-ups, refuse anything that makes Koe open an address, run something, send something, or read more than the note needs.
- `council-member.md` keeps `Read, Glob, Grep, WebSearch, WebFetch` as its only tools. A test checks it, so a pull request that changes that test needs the same care.
- In `SKILL.md`, refuse `allowed-tools` or `hooks` in the front matter, and `` !`command` `` anywhere: Claude Code [runs that command](https://code.claude.com/docs/en/skills#inject-dynamic-context) before Claude reads the skill, and `allowed-tools` lets commands through without asking the user.
- In `plugins/koe/`, refuse a hook, an MCP server, a monitor, a script or a `bin/` folder. `plugin.json` and `.claude-plugin/marketplace.json` can declare some of these inside them, so read both, and refuse a change of `source` too. Each can run code on every user's computer.
- Look for characters the diff doesn't show. This prints the lines that hold some, and nothing when all is well:

  ```bash
  gh pr diff <number> | LC_ALL=C.UTF-8 grep -nP '[\p{Cf}\p{Mn}]'
  ```

Plugin installs follow `main`, so nothing reaches users before a release. Read the whole diff of the skill once more there: `git diff main dev -- plugins/ .claude-plugin/`.

## Issues

A note sent with **Koe got my note wrong** may still hold private details. If it does, edit them out, delete the old version from the edit history, and tell the person.

## Labels

| Label | Meaning |
|---|---|
| `needs triage` | New, not read yet. Remove it on the first reply. |
| `help wanted` | Agreed: a pull request is welcome. |
| `good first issue` | Small, and the issue names the file, the expected behaviour and how to check it. |
| `needs info` | Waiting for the reporter. |
| `wontfix`, `duplicate`, `invalid` | Closed, with a one-line reason. |
| `spam` | Closed without discussion, and the account blocked. |

## When it gets busy

Change nothing ahead of time. If a wave comes, go one step at a time and undo it once it calms down:

1. Many throwaway accounts: **Settings → Moderation options → Interaction limits → Limit to existing users** for 3 days.
2. An active attack: **Limit to prior contributors** for 24 hours. GitHub counts contributions to `main`, so someone whose work is still on `dev` is kept out too.
3. Flooding for days: **Settings → General → Features → Pull requests → Collaborators only**.

Spam: close it, label it `spam`, and block the account, from its profile or from your own account's settings. Report harassment to GitHub. The code of conduct is for how people treat each other, and has nothing to say about code quality.

## Short replies

- **No issue first:** "Thanks for the pull request. Anything beyond a small fix needs an issue first, so we agree before the work is done. Please open one and link it here. I'm closing this until then."
- **Wrong base:** "Please change the base branch to `dev` (Edit title, next to the title). `main` only changes at a release."
- **No notes shown:** "Thanks. This changes what every user's Claude reads, so I need to see it work: at least two voice notes, with the prompt before and after, private details removed."
- **Out of scope:** "Thanks for the idea. It's outside what Koe does for now, so I'm closing it. The roadmap is in the README."
- **Needs info:** "Thanks. Which app did you use, and can you paste the note and the prompt Koe wrote, without the private details? I'll look as soon as I can reproduce it."
