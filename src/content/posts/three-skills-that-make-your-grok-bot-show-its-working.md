---
title: "Three skills that make your Grok Bot show its working"
description: "A research skill that must argue against its own answer, a planning skill that hunts for the one failure that stops everything, and a writing skill built from your sent mail. The prompts people shared on X, and the clause they all end with."
pubDate: 2026-12-07
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots:
  - cited-research
  - premortem-desk
  - copy-humanizer
---

Most skill posts on X promise a smarter bot. The useful ones this week did something narrower. They changed what the bot has to put on the page, so you can check it before you act.

## Research that argues back

[Michael_Fenech_](https://x.com/Michael_Fenech_/status/2128599614014333188) built a research skill on three methods: techniques from CIA analysis to challenge conclusions, the SIFT method to trace claims to their source, and Philip Tetlock's forecasting work to start estimates from how often similar things happen. He tested it by having his bot research the same company twice, with and without the skill.

His verdict on the biggest difference: "It gave me the strongest reason its own conclusion could be wrong." He [repeated the point this morning](https://x.com/Michael_Fenech_/status/2129817178882933039): before you act on a recommendation, ask "What's the strongest reason you could be wrong?"

The full prompt is in his post. The lines that do the work:

- Trace every statistic back to where it started, and prefer official sites, filings and registries over roundups.
- Draft with a link on every key claim, then reopen each link and confirm, fix or cut the claim. "Never cite a page you didn't open."
- Use fixed likelihood words with ranges, from "almost no chance 1-5%" to "almost certain 95-99%", and state the strength of the evidence in a separate sentence.
- Stop when new sources stop changing the answer, and say so.

His test is a good one to borrow. Rerun a question you have already researched and ask which report you would trust if you had to decide today.

## Plans that look for the single point of failure

His [planning skill](https://x.com/Michael_Fenech_/status/2126404190729887812), which he [reshared on 5 December](https://x.com/Michael_Fenech_/status/2129080575244095874), borrows from military planning. It runs eight steps in order, from defining the intent to challenging the plan. The last step is the one he says made the difference: name any single point of failure, "such as one access route, one person, one supplier or one account", and say how you would recover if it were down for days, not just how you would notice.

Two smaller rules are worth stealing on their own. Decision triggers must be concrete, "by 7am" or "down for more than 4 hours", never "if things go badly". And the skill ends with "This skill prepares plans; it does not authorise execution."

## Drafts that sound like you

[OskiZamoraC](https://x.com/OskiZamoraC/status/2128847196258754815) gave his bot a short guide to how he writes: how he talks to his boss compared with his team, how he signs off in English and in Spanish, and the tells that give away an AI. His prompt:

> Read my last 30 sent emails and Slack messages. Create a skill called 'write like me' with my rules: how I open and close messages, sentence length, the phrases I repeat, how my tone changes for my boss, my team, and external people, and a list of things I never do. Use it every time you draft something for me, and show me the draft before sending.

He still reviews everything before it goes out. The skill changes the draft, not who presses send.

## The clause they share

Both of Fenech's prompts end with the same instruction: "Replace, don't add". If an existing skill overlaps, the bot shows what it would update or archive and waits for a yes. After a few weeks of pasting prompts from X, that one line is what stops a bot collecting three half-overlapping research skills.

[BudaBChristian](https://x.com/BudaBChristian/status/2129252873674301878) suggested a related habit for anyone with more than one bot: ask your lead bot for a table of each bot, its skills, tasks and limitations, kept in Drive and updated when a bot learns something new.

If you would rather start from a bot than a prompt, [Cited Research](/cited-research) answers with sources attached and separates evidence from inference, [Premortem Desk](/premortem-desk) takes a plan you have committed to and lists the likeliest ways it fails, and [Copy Humanizer](/copy-humanizer) rewrites drafts to keep your voice and shows every change.
