---
title: "Six Grok Bots, one non-engineer and a deploy gate that refuses one ship in three"
description: "A family office software project ran for five months with six Grok Bots and no engineer at the keyboard. The interesting part is not the code volume but the gate Grok Bot built to decide what is allowed to ship."
pubDate: 2026-12-28
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots:
  - deploy-desk
  - deploy-watch
---

The most shared Grok Bot story of Christmas Day was not a gadget or a shortcut. It was a progress report on a five-month software project run by someone who says plainly that he is not an engineer.

## What he built

[jon](https://x.com/jon/status/2136361657760899359) thanked Grok Bot for helping manage his family office software development project: six Grok Bots, one non-engineer, five months, and "lots of learning about enterprise software building, sometimes the hard way".

The numbers he shared:

- 1.92 million lines of TypeScript, 665,000 of them tests
- 5,291 commits and 358 database migrations
- 521 successful deploys to live since the Grok Bot managed gate went in on 21 September, about five a day
- About one in three pre-ship checks refused

He adds that a demo environment is now in build.

## The gate is the real story

Line counts say little on their own. The useful detail is the deploy gate. Grok Bot built it and runs it on his Mac Studio, and every change goes through the same steps: precheck, merge with the branch, compile, run the full test suite, and deploy only on a 100% pass. He says he no longer uses GitHub in that loop.

The refusal rate matters most. If roughly a third of attempts get stopped before they reach live, the gate is doing real work, and that is what makes it safe to let agents write most of the code. A third of the codebase being tests points the same way: the bots are expected to prove a change works, not just say it does.

## What you can borrow

You do not need a 2-million-line project for this to apply:

- **Put a hard gate between your bots and production.** Let agents write freely, but make shipping depend on checks they cannot talk their way past.
- **Run the gate somewhere you control.** In this case it is a Mac Studio at home rather than a hosted pipeline.
- **Track the refusals.** A gate that never says no is not checking anything. A steady refusal rate tells you it is earning its place.
- **Split the work across bots.** He used six, not one long thread.

If you want a smaller starting point, [Deploy Desk](/deploy-desk) keeps a small product shipped with you approving each step, and [Deploy Watch](/deploy-watch) reads CI and deploy status and returns one board.
