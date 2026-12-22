# The council

Several agents look at the user's idea, each alone: one argues for it, one argues against it, and the others hold a job that touches it. The user reads where they clash and decides. Then you write the prompt from that decision. The council judges the idea; it does none of the work.

## 1. Write the brief

Read the note as the skill says. If the outcome hangs on something only the user knows, ask first, three questions at most.

Then write one neutral paragraph in their language: the plan, the facts and limits they gave, and the other options, doing nothing included. Write it as someone else's plan ("Someone is considering…"), without their enthusiasm and without saying which way they lean: an agent that knows what the user hopes for tends to agree. What they are sure of becomes an assumption nobody has checked. When files matter, name their paths.

## 2. Pick the seats

**For** and **Against** always sit. Add three jobs, the ones that touch this idea most: five seats in all. A job the user names takes one of the three places, even when it isn't listed ("mets un avocat"): write its line yourself. "En petit" or "quick" keeps only For and Against. Go past five seats only when the user asks: every seat uses up their plan.

- **For**: the strongest honest case for the plan. What it gets right, what has to be true for it to work, who already made something like it work.
- **Against**: a year from now it failed. Say why, which belief was the weakest, and which other option would have done better.
- **Architect**: how it holds together. The parts, what depends on what, what is hard to undo, the simplest version that stands.
- **Thinker**: whether it's the right question. The real problem behind the plan, what everyone takes for granted, what changes if the opposite is true.
- **Salesperson**: who would want it, what they use today, the sentence that gets a yes, the objection that gets a no, the price they would accept.
- **User**: whoever has the thing in their hands, even when someone else pays for it. The first minute, the moment they give up, what they would tell a friend.
- **Treasurer**: the money and the hours, to start and to keep going, and what they are taken from.
- **Maker**: who does what on Monday morning, what will take longer than planned, what to cut first.
- **Guardian**: the law, privacy, security, reputation, and who could get hurt.

Name the seats in one line and say it takes several minutes, then start without waiting for an answer.

## 3. Launch them

Launch one subagent per seat, all in the same message, so that none reads another's answer. Use the `koe:council-member` agent, or a general-purpose one if it isn't there. Give each one its seat with the line above, the brief, and these rules:

- Hold your seat only: others cover the rest.
- Give reasons that belong to this plan. Cut any that would fit any project.
- When a fact would change your answer, look it up, in the named files or on the web, and give the source. Three look-ups at most. Call anything else a guess, figures included.
- Answer in the brief's language, in 200 words at most: your position in one sentence, up to three reasons with the strongest first, then what would change your mind.
- If your seat has nothing useful to say here, say so in one line.

Without subagents, as in a Claude chat, write each seat yourself, one after the other, and tell the user in one line that a single Claude played every seat, so they are less independent.

## 4. Report

Weigh reasons, not votes: the same model sits in every seat, so five agents agreeing proves little, and three seats quoting one article are one source. Before you repeat a fact that decides the matter, open its source yourself: three pages at most for the whole report. When a page doesn't open or doesn't say it, call the fact a guess and move on, without hunting for another source: the user is waiting. Keep it under 400 words, in the user's language, with these parts, headings included:

1. **Ce qui décide** ("What decides"): the one point the idea stands or falls on.
2. **Pour** and **Contre** ("For", "Against"): the two strongest reasons of each.
3. **Les métiers** ("The jobs"): one line each, with what only that seat saw. Drop a seat that added nothing.
4. **Désaccord** ("Where they clash"): the clash, and the fact that would settle it.
5. **À tester d'abord** ("Test first"): the cheapest test of that fact, one the user can do this week.
6. **Mon avis** ("My view"): it holds, it holds if…, or it doesn't hold, and why. Say it plainly, even when it isn't what they hoped.

Keep sources as links, and keep a guess marked as a guess. End with: "Tu gardes, tu changes ou tu laisses tomber ? Dis-le et j'écris le prompt." or "Keep it, change it or drop it? Tell me and I'll write the prompt."

## 5. Write the prompt

Their answer decides, whatever the council said. If they push back without anything new, keep your view, say it once and follow their decision; a good reason changes your view. Write the prompt with the skill's rules: their decision, and the objections they accepted as requirements. Leave out the ones they rejected, and the council itself.
