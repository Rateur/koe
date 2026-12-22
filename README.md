<div align="center">
  <img src=".github/assets/logo.svg" width="104" height="104" alt="">
  <h1>Koe</h1>
  <p><b>Dictate a request the way it comes to you. Claude gets a prompt it understands.</b></p>
  <p>
    <a href="https://github.com/Rateur/koe/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/Rateur/koe?style=flat-square&color=0E4A7B"></a>
    <a href="https://github.com/Rateur/koe/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/Rateur/koe/ci.yml?branch=dev&style=flat-square&label=CI"></a>
    <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/github/license/Rateur/koe?style=flat-square&color=EC4A28"></a>
  </p>
  <p><a href="https://koe.rateur.fr/?lang=en">Website</a> | <a href="https://koe.rateur.fr/docs/">Docs</a> | <a href="#install">Install</a> | <a href="#contributing">Contribute</a> | <a href="README.fr.md">Français</a></p>
</div>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset=".github/assets/koe-en.jpg">
  <img src=".github/assets/koe-en.webp" width="860" alt="A dictated note about a team app runs across the screen. Koe strikes out its “so basically” and “um”, asks three questions, then lays out the structured prompt.">
</picture>

Koe (声, “voice” in Japanese) is a free skill for Claude. Talk for as long as you like, hesitations and corrections included. Koe strikes out the noise, asks for what only you know, and writes the prompt you would have written with time to spare.

```
/plugin install koe --marketplace Rateur/koe
```

That's for Claude Code. There's also a way in for [the Claude app](#in-the-claude-app), for [Codex, Cursor and other agents](#in-other-agents), and [without installing anything](#without-installing-anything).

## From a voice note to a prompt

Someone dictates this:

> koe: um so I need to write back to Mrs Garnier, she's the client on the website project, and basically she wants 20 percent off, no sorry, 10 percent, because we delivered on the 22nd and not the 15th, but like, she sent the photos on the 12th instead of the 1st so it's kind of on her. I can go to 5 percent, that's the max. Polite, but I don't want to apologise for three paragraphs, you know

Koe answers with this. It's a real run, with nothing changed but the line breaks:

```xml
<context>
Mrs Garnier is my client on the website project. She is asking for 10 percent off because we
delivered on the 22nd instead of the 15th. But she sent us the photos on the 12th instead of
the 1st, so the delay is kind of on her. I can go up to 5 percent, that's the maximum.
</context>

<client_message>
[Paste Mrs Garnier's message here]
</client_message>

<task>
Write my reply to the message from Mrs Garnier in <client_message>, offering her 5 percent
off instead of the 10 percent she is asking for.
</task>

<requirements>
- Explain that the photos reached us on the 12th instead of the 1st, and that this played a
  part in the later delivery.
- Don't go above 5 percent.
- Keep any apology brief: I don't want to apologise for three paragraphs.
</requirements>

<output_format>
A polite reply, ready to send, signed [your name].
</output_format>
```

Then it asks whether to run the prompt here or let you copy it into another chat. It never carries out the request until you say so.

| When you… | Koe… |
| :-- | :-- |
| correct yourself: “20 percent, no sorry, 10” | keeps the correction |
| mention something Claude can't see | leaves a place to paste it |
| say a word that was probably misheard | writes its best guess and what it heard: `Qonto [heard: "Conto"]` |
| give a reason: “short, I'll read it on the train” | keeps the reason with the request |
| leave out something only you know | asks first, three short questions at most, which you can answer out loud |

[More examples](plugins/koe/skills/koe/references/examples.md), and [what each part of the prompt is for](https://koe.rateur.fr/docs/prompt/).

## Ask the council

![A council on the idea “I want to sell the app to clubs for 15 euros a month”: the reasons for it on the left, the reasons against it on the right](.github/assets/council-en.webp)

Not sure about an idea? Say “koe council” and describe it. One agent argues for it, another argues against it, and three more look at it from the jobs that touch it most, such as architect, thinker or salesperson. You get the reasons on each side, where they clash and what to test first. You decide, then Koe writes the prompt.

- “koe council: I want to sell an app to football clubs for 15 euros a month”
- “koe council, with a lawyer: I'd like to rent out my flat while I travel”
- “koe council, quick: do I move the site to Next.js?” keeps only the two sides

In Claude Code or Cowork, each voice is a separate agent, so a council takes several minutes and uses much more of your plan than a prompt does. In a plain chat, one Claude plays them all. [How the council works](https://koe.rateur.fr/docs/council/).

## Does it help?

I tested it blind, on 12 voice notes run 3 times each. Claude's answer to Koe's prompt beat its answer to the raw note 19 times out of 36, lost 10 times and tied 7. That's a good sign, not a proof (p = 0.14). The clearest result is about the questions: the 6 times Koe asked some first, it won all 6.

The notes were written for the test, so [yours would help](#contributing). Here are [the results and their limits](https://koe.rateur.fr/docs/testing/), and [the method](evals/README.md).

## Install

### In Claude Code

```
/plugin install koe --marketplace Rateur/koe
```

Before Claude Code 2.1.275, run `/plugin marketplace add Rateur/koe`, then `/plugin install koe@koe`. To update, run `claude plugin update koe@koe` in your terminal, then restart Claude Code, or turn auto-update on under **/plugin › Marketplaces**.

### In the Claude app

1. Open **Plugins** in the sidebar, or **Customize › Plugins** if that's what yours shows.
2. Click **Add › Add marketplace** and enter `Rateur/koe`.
3. Add Koe from **Discover**.

It then follows your account to claude.ai, the desktop and phone apps, and Claude Code. If your account can't add a marketplace, [install the skill alone with koe.zip](https://koe.rateur.fr/docs/getting-started/#claude-app-with-koe-zip).

### In other agents

For Codex, Cursor, Gemini CLI and the other agents that read skills:

```
npx skills add Rateur/koe
```

### Without installing anything

Dictate into the box on [koe.rateur.fr](https://koe.rateur.fr/?lang=en). It opens Claude with Koe's instructions and your note, or copies them for another chat. The council needs Koe installed.

## Use

Start with “koe”, or say “turn this into a prompt”, then talk. In Claude Code, type `/koe` and dictate with `/voice`.

- “koe: I have a phone interview with Decathlon on Thursday, help me get ready”
- “koe: checkout broke after the Next.js upgrade, Stripe throws an error, I want a plan before any change”
- “koe, interview me: I'd like to organise a team offsite but nothing is decided yet”

Koe answers in the language you speak.

## Docs

| Page | What you find there |
| :-- | :-- |
| [Getting started](https://koe.rateur.fr/docs/getting-started/) | Install Koe step by step, dictate a first note, update it, remove it |
| [Using Koe](https://koe.rateur.fr/docs/using/) | How to call it, what happens after your note, what it keeps |
| [Dictating](https://koe.rateur.fr/docs/dictation/) | Where to find dictation on each device, and how to talk so Koe understands |
| [The council](https://koe.rateur.fr/docs/council/) | When to call it, who sits on it, what it costs |
| [Privacy](https://koe.rateur.fr/docs/privacy/) | Koe runs no script and collects nothing. The council's agents may search the web |
| [Troubleshooting](https://koe.rateur.fr/docs/troubleshooting/) | When Koe doesn't start, or answers instead of writing the prompt |

## Roadmap

- [ ] Koe tested on long, real dictations
- [ ] Choose how much Koe pushes back on an idea
- [ ] An English address of its own for the site
- [ ] Koe in Anthropic's plugin directory

[The changelog](CHANGELOG.md) says what each version changed. To hear about new ones, click **Watch › Custom › Releases**.

## Contributing

Koe means voice, and yours is welcome. Most of these need no code:

| You want to… | Do this |
| :-- | :-- |
| Show a note Koe got wrong | [Send it with the prompt it wrote](https://github.com/Rateur/koe/issues/new?template=note.yml), private details removed. Nothing helps more |
| Suggest something, or ask a question | [Start a discussion](https://github.com/Rateur/koe/discussions) |
| Report a bug | [Open an issue](https://github.com/Rateur/koe/issues/new/choose) |
| Fix the docs | Click **Fix this page on GitHub** at the foot of [any page](https://koe.rateur.fr/docs/using/) |
| Improve the skill | Edit [SKILL.md](plugins/koe/skills/koe/SKILL.md), which is plain text, and show two notes before and after |
| Work on the site | It's TypeScript and Three.js, in [src/](src) |

To send a change:

1. For anything bigger than a small fix, open an issue first, so nobody works for nothing.
2. Fork the repository, then start a branch from `dev`:

   ```bash
   git clone https://github.com/<you>/koe && cd koe
   git remote add upstream https://github.com/Rateur/koe
   git fetch upstream
   git switch --no-track -c fix/what-you-fix upstream/dev
   npm install && npm run dev
   ```

3. Run what CI runs: `npm run lint && npm run check && npm test && npm run build`
4. Open a pull request **into `dev`**. GitHub offers `main`: change it.

[The contributing guide](.github/CONTRIBUTING.md) has the rest: how to try the skill on your computer, what I look at in review, and how branches work. Everyone follows the [code of conduct](.github/CODE_OF_CONDUCT.md), and coding agents start with [AGENTS.md](AGENTS.md).

No time? [A star](https://github.com/Rateur/koe) takes one click and helps other people find Koe.

## License

[MIT](LICENSE). The site's typeface, Recursive by Arrow Type, is under the [SIL Open Font License](public/fonts/OFL.txt).
