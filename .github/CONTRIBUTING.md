# Contributing

<!-- The site has a short version, src/docs/en/contributing.md and src/docs/fr/contributing.md: update them with this one. -->

Thanks for helping. Koe has one maintainer, so here is what gets merged.

## Help without writing code

- **Send a note Koe got wrong.** [This form](https://github.com/Rateur/koe/issues/new?template=note.yml) asks for the voice note, the prompt Koe wrote and what you expected. It's the most useful thing you can send: the notes Koe is tested on were written for the test, and yours is real. The issue is public, so take the private details out first. Without a GitHub account, write to contact@rateur.fr.
- **Reword the skill.** What Koe does is written in plain English in [SKILL.md](../plugins/koe/skills/koe/SKILL.md). You can change it in any text editor, then [show what it changes](#changing-the-skill).
- **Fix the docs.** Each page of [the docs](https://koe.rateur.fr/docs/) has a link at its foot to edit it on GitHub.

## Before you start

- Typos, broken links, unclear sentences in the docs, small bug fixes and a reworded sentence in the skill, with its notes, can go straight to a pull request.
- Anything bigger needs an issue first, and a yes on it: a new rule in the skill, a new seat on the council, a new part of the site. An issue open for a pull request gets the `help wanted` label. A large pull request without one will be closed.
- Koe builds what's on the [roadmap](https://github.com/Rateur/koe#roadmap). Ideas outside it are welcome in [Discussions](https://github.com/Rateur/koe/discussions) or in an issue, and decided case by case.
- To take an issue, say so in a comment and I'll assign it to you. One person per issue.
- One change per pull request, with no reformatting or renames on the side.

## Branches

`main` is what users get: the skill that installs from GitHub and the site at [koe.rateur.fr](https://koe.rateur.fr). It only changes when `dev` is merged for a release.

`dev` is where work lands. Open your pull request against `dev`, from a branch named after what it does: `feat/interview-mode`, `fix/trigger-in-french`, `docs/install-steps`, `chore/release-0.2.0`.

> [!IMPORTANT]
> GitHub offers `main` as the base of your pull request, because it's the default branch: plugin installs follow it. Choose `dev` instead. If you forget, the **Target branch** check fails: click **Edit title**, next to the title, and pick `dev`. The failure goes away with your next push.

Pull requests into `dev` are squash-merged, so the PR title becomes the commit message. Write it as a [Conventional Commit](https://www.conventionalcommits.org): `feat: ask before writing when the voice note is vague`, `fix(site): keep the copy button working in in-app browsers`.

## Setup

You need [Node.js](https://nodejs.org) 24, the version in `.node-version`, and [Claude Code](https://code.claude.com/docs/en/setup) to try the skill.

Fork the repository on GitHub, then start your branch from `dev`:

```bash
git clone https://github.com/<you>/koe
cd koe
git remote add upstream https://github.com/Rateur/koe
git fetch upstream
git switch --no-track -c fix/trigger-in-french upstream/dev
```

### The site

```bash
npm install
npm run dev
```

Open the address it prints. The home page follows your browser's language, and `?lang=fr` or `?lang=en` picks one. The docs are at `/docs/` in English and `/fr/docs/` in French. A change shows as soon as you save.

### The skill, in Claude Code

From the repository's folder:

```bash
claude plugin marketplace add ./ --scope local
claude plugin install koe@koe --scope local
```

`--scope local` installs your copy for you alone, in this folder. Start a new conversation there and say "koe", then your note. Claude Code reads the files where they are: after another change, a new conversation is enough.

To remove it:

```bash
claude plugin uninstall koe@koe --scope local
claude plugin marketplace remove koe --scope local
```

> [!NOTE]
> Is Koe already installed in Claude Code from GitHub? The first command would point that install at your copy too. Run `claude --plugin-dir ./plugins/koe` instead: that session uses your copy, and there is nothing to remove after it. If you already ran the first command, run `claude plugin marketplace remove koe --scope local`, then `claude plugin marketplace add Rateur/koe`, to go back to GitHub's copy.

## Changing the skill

`SKILL.md`, its `references/` and the council's agent are what every user's Claude reads. A diff doesn't show whether new words help, so a pull request that changes them shows it with real notes:

1. Take at least two notes: the one your change is for, and one Koe already handled well. [evals/voice-notes.json](../evals/voice-notes.json) holds twelve, in French and in English.
2. Run each before your change and after it, in a new conversation every time. A conversation keeps the skill it has already read. To try your version without setting anything up, turn off Koe if you have it installed, open a new chat, and paste the whole text of your SKILL.md, then your note.
3. Paste the notes and the prompts in the pull request, before and after, without private details. If one got worse, say so.

## How the repository is laid out

- `plugins/koe/` is the plugin, and the only folder users install: its manifest in `.claude-plugin/plugin.json`, its icon, the README the plugin directory shows, the skill, and the agent its council launches.
- `plugins/koe/skills/koe/SKILL.md` is the skill, and the single source of its rules. `references/examples.md` next to it holds the before and after examples the skill reads when it needs them, and `references/council.md` how the council runs.
- `plugins/koe/agents/council-member.md` is one seat of the council. It can only read and search; the skill gives it its seat and its rules. It isn't in `koe.zip`, so `council.md` also says how to run the council without it.
- `.claude-plugin/marketplace.json` makes the repository a plugin marketplace, so Claude and Claude Code can install Koe from its GitHub link. It points to `plugins/koe`, so the site's files and npm packages stay out of installs.
- `index.html`, `src/main.ts` and `src/style.css` are the site's home page, and `src/scene/` draws what is behind it: `voice.ts` the gradient, in plain WebGL, and `world.js` the 3D tape, with Three.js, whose words `text.js` prints. The page imports `SKILL.md` at build time, so the text it copies for other chats is always the skill's. `vite.config.ts` fills it with its French words at build time.
- `src/opening.html` is the logo that opens the site, put into `index.html` and `docs.html` when the site is built. `src/crossing.ts` closes one on the logo and opens the other from it.
- `src/docs/` holds the docs, one Markdown file per page in `en/` and in `fr/`, under the same name. `src/lib/docs.ts` turns them into pages when the site is built, and sets their order in the menu. `docs.html` is the frame of those pages, `src/docs.css` their look, and `src/docs-page.ts` what they do once open. `src/docs-search.ts` opens the search over the page, and `src/lib/search.ts` finds the sections. `src/lib/docs.test.ts` fails on a link to a page, a section or a repository file that doesn't exist, and on a page missing in one language.
- `src/lib/prompt.ts` builds the text for other chats and the link that opens Claude. `src/lib/i18n.ts` holds the site's words in French and English, `src/lib/proof.ts` the blind test's figures from `evals/README.md`, and `src/lib/page.ts` builds the page's parts from both. `src/lib/skill.test.ts` checks the skill the way agents load it.
- `public/fonts/` holds the site's typeface, cut to the characters French and English need by `scripts/subset-font.py`.
- `evals/` holds the blind test: its notes, its harness, its results and its limits.
- `docs/` holds what the maintainer reads: how a version ships in `releasing.md`, how contributions are handled in `maintaining.md`. What users read is in `src/docs/`.
- `.github/workflows/`: `ci.yml` checks every pull request, `site.yml` publishes the site from `main`, and `release.yml` drafts a release with `koe.zip` from a version tag.

## What I look at in review

- It does one thing, with tests for the logic.
- `SKILL.md` stays short and in plain words, and gives the reason of a rule when it isn't obvious. Claude reads the whole file each time, so a new line has to earn its place. The skill's examples change with its rules.
- The skill's rules live in `SKILL.md` alone. The docs say what the user gets, and link to it.
- Koe stays instructions only: no script, no hook, no server in `plugins/koe/`, and nothing there that users don't need. The council's agent keeps its reading and searching tools, and gets no other.
- It adds no package that ships to visitors, no request to another server and no tracking. The site has no server and collects nothing, and `marked`, which turns the docs into pages, runs only when the site is built.
- The site works on a phone, with a keyboard and with reduced motion, and its text keeps AA contrast.
- It reads like the code around it. Comments are short and say why, not what.
- It leaves no debt behind: no dead code and no `TODO`. A known limit gets a `// shortcut: <the limit>, <when to upgrade>` comment.
- A change users can see updates its page in the docs, the README when what users can do changes, and the home page's words if they talk about it, in English and French. If you don't write French, say so and I'll add it.

## Before you push

Run what CI runs:

```bash
npm run lint && npm run check && npm test && npm run build
```

When the skill or the plugin files change, also validate them with Claude Code:

```bash
claude plugin validate . && claude plugin validate plugins/koe --profile directory
```

TypeScript has no formatter here: match the surrounding style (single quotes, no semicolons, 2 spaces).

On your first pull request, CI starts once I approve it. Leave **Allow edits by maintainers** on, so I can bring your branch up to date.

## AI tools

Use them if they help. You answer for every line: you tried it, you understand it and you can explain it in review. Pull requests and issues that look generated and untested are closed without review. Coding agents get the short version of these rules from [AGENTS.md](../AGENTS.md).

Releases follow [docs/releasing.md](../docs/releasing.md).
