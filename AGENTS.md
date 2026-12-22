# Notes for coding agents

Koe's rules are in [CONTRIBUTING](.github/CONTRIBUTING.md): start with [How the repository is laid out](.github/CONTRIBUTING.md#how-the-repository-is-laid-out) and [What I look at in review](.github/CONTRIBUTING.md#what-i-look-at-in-review).

Pull requests target `dev`, although GitHub offers `main`, from a `type/what` branch such as `fix/trigger-in-french`, with a [Conventional Commit](https://www.conventionalcommits.org) title. Before you finish, run what CI runs, then the plugin's checks if you touched it:

```bash
npm run lint && npm run check && npm test && npm run build
claude plugin validate . && claude plugin validate plugins/koe --profile directory
```

A change to the skill, its references or the council's agent is tried on real notes, each in a new conversation, and the pull request shows them [before and after](.github/CONTRIBUTING.md#changing-the-skill). A release does more: follow [docs/releasing.md](docs/releasing.md).

Never:

- Keep a second copy of the skill's rules. `plugins/koe/skills/koe/SKILL.md` is the only one: the site imports it, and the docs say what the user gets.
- Rename the skill or its folder `plugins/koe/skills/koe/`: installs and the release zip depend on the folder name matching `name: koe`.
- Put anything in `plugins/koe/` that users don't need. Every install copies that folder, and a `package.json` with its lockfile there makes Claude Code run npm for each user.
- Give the council's agent a tool beyond reading and searching.
- Change one language alone: `README.md` and `README.fr.md`, the pages of `src/docs/en/` and `src/docs/fr/`, and the French and English words in `src/lib/i18n.ts` change together.
- Add to the site a package that ships to visitors, a request to another server or tracking. `marked` only builds the docs, and stays out of the pages.
- Push to `main`.
