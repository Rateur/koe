---
title: Contributing
description: Send a note Koe got wrong, reword the skill, fix a page or change the code. Most of it needs no programming.
---
Koe has one maintainer, and help is welcome. Here is the short version. The full rules are in the repository’s [contributing guide](https://github.com/Rateur/koe/blob/main/.github/CONTRIBUTING.md).

## Send a note Koe got wrong

It’s the most useful thing you can send. The notes Koe is tested on were written for the test, and yours is real. [The form](https://github.com/Rateur/koe/issues/new?template=note.yml) asks for:

- your voice note, as the dictation wrote it
- the prompt Koe wrote
- what you expected
- the app you used

> [!WARNING]
> Issues are public. Change the names, companies and addresses before you send, in the note and in the prompt.

You need a GitHub account, which is free. Without one, send the note to [contact@rateur.fr](mailto:contact@rateur.fr).

## Reword the skill

What Koe does with a note is written in one text file, in plain English: [SKILL.md](https://github.com/Rateur/koe/blob/dev/plugins/koe/skills/koe/SKILL.md). To change a sentence, open it on GitHub and click the pencil: GitHub makes your copy and helps you send the change back as a pull request.

A new sentence can fix one note and spoil another, so show what yours does. Take at least two notes, the one your change is for and one Koe already handled well, and paste the prompt Koe writes for each, before and after. Use a new conversation every time. To try your version without setting anything up, turn off Koe if you have it installed, open a new chat, and paste the whole text of your SKILL.md, then your note. If you have no notes at hand, use [the ones from the test](https://github.com/Rateur/koe/blob/main/evals/voice-notes.json).

## Fix these pages

Each page of these docs has a link at its foot to edit it on GitHub. Behind it is a Markdown file in `src/docs/`, one per page and language. If you only write one of the two languages, say so in the pull request and I’ll add the other.

## Before you start

- Typos, broken links, unclear sentences, small bug fixes and a reworded sentence in the skill can go straight to a pull request.
- Anything bigger needs an issue first, and a yes on it.
- To take an issue, say so in a comment. One person per issue.
- One change per pull request.

## Choose `dev`

Changes land on the `dev` branch first, and `main` is what users install. GitHub often offers `main`: before you create the pull request, check that its base is `dev`. If you forget, a check named **Target branch** fails. Click **Edit title**, next to the title, and pick `dev`: the failure goes away with your next push.

The title is a [Conventional Commit](https://www.conventionalcommits.org), such as `fix: keep the reason next to its requirement`.

## Set it up on your computer

You need [Node.js](https://nodejs.org) 24, and [Claude Code](https://code.claude.com/docs/en/setup) to try the skill. Fork the repository on GitHub, then:

```bash
git clone https://github.com/<you>/koe
cd koe
git remote add upstream https://github.com/Rateur/koe
git fetch upstream
git switch --no-track -c fix/what-it-does upstream/dev
```

For the site and its docs:

```bash
npm install
npm run dev
```

To use your version of the skill in Claude Code, from the same folder:

```bash
claude plugin marketplace add ./ --scope local
claude plugin install koe@koe --scope local
```

Then start a new conversation there. After another change, a new conversation is enough. To remove it:

```bash
claude plugin uninstall koe@koe --scope local
claude plugin marketplace remove koe --scope local
```

> [!NOTE]
> If you already installed Koe in Claude Code from GitHub, run `claude --plugin-dir ./plugins/koe` instead. That session uses your version, and there is nothing to remove after it.

## Before you push

Run what the checks on GitHub run:

```bash
npm run lint && npm run check && npm test && npm run build
```

If you changed the skill or the plugin, add these:

```bash
claude plugin validate .
claude plugin validate plugins/koe --profile directory
```

On your first pull request, the checks start once I approve them.

Work done with an AI is welcome when you’ve tried it and can explain every line.

## Talk

Questions and ideas go to [Discussions](https://github.com/Rateur/koe/discussions), bugs to the [issues](https://github.com/Rateur/koe/issues/new/choose). A security problem goes through a [private report](https://github.com/Rateur/koe/security/advisories/new).
