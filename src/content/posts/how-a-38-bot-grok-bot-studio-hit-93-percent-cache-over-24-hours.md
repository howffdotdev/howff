---
title: "How a 38-bot Grok Bot studio processed 1.83B tokens in 24 hours on 65.8% of an Ultra limit"
description: "Mitchell Manelius published his raw 24-hour events CSV from running 38 bots flat out, hitting a 93.4% prompt cache rate across 19,640 calls. The interesting part is not the prompt wording, it is the five operational rules underneath."
pubDate: 2026-12-23
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots:
  - botops-chief-of-staff
  - usage-coach
  - chief-of-staff
---

Most multi-bot setups fall apart well before bot number four. Context swells, two bots overwrite the same file, background loops poll every few seconds, and a weekly usage allowance evaporates before lunch.

On 21 December, [MitchManelius](https://x.com/MitchManelius/status/2135006654110277979) published an unusual set of receipts: a 24-hour events CSV export from running a 38-bot solo studio flat out between Sunday 20 December (8:31 AM EST) and Monday 21 December (8:18 AM EST). Across the week to that point, Grok Bot accounted for 65.8% of his shared Ultra weekly usage limit.

## The numbers from the CSV

Over 23 hours and 47 minutes, his studio logged:

- **Total tokens processed:** 1,834,354,497 (77.1M tokens per hour)
- **Cached tokens:** 1,713,986,848 (a 93.4% cache hit rate)
- **Fresh input and output tokens:** 120,061,255 (95.3M prompt and 24.7M completion)
- **Cache-write tokens:** 306,394
- **Total tool and model calls:** 19,640 (12,878 from Grok Bot, 6,637 from Grok Build and 125 from Cursor)

Because cached prompt tokens reuse stable system instructions, standing rules and earlier turns at a steep discount, that 93.4% cache rate gave him 15.3 tokens processed for every 1 fresh token. Inside the same 24-hour window, the studio finished eight deliverables, including a 197-page book rewrite staged across three Amazon KDP editions, 29 workshop pages, 58 Blender assets pushed to GitHub LFS, a headless Printful API tool, and two staging pull requests.

## The five rules that kept it from collapsing

Manelius credits the throughput to plain production discipline rather than clever prompting. Five rules did the work:

1. **One bot, one lane.** Each specialist owns its own job and files. No bot reaches into another specialist's workspace.
2. **One canonical folder tree.** Bots write directly to a single live working root, and superseded drafts move to an archive immediately so no bot accidentally reads stale files.
3. **Event-driven handoffs, zero polling.** Background workers notify when they finish instead of burning calls checking a process ID every ten seconds.
4. **Evidence-first QA.** Nothing counts as complete until the output file, diff or render is verified on disk.
5. **Trim prompt bloat to protect the cache.** During the sprint, he audited all 37 existing bot profiles and cut 20.5% of prompt bloat across the roster before onboarding bot number 38. Leaner, steadier instructions are what kept the 93.4% cache hit rate intact.

## What to borrow for a three-bot setup

You do not need 38 bots to benefit from those rules. Even with three or four bots, archiving old drafts out of the active folder, cutting polling loops, and pruning bloated instructions once a month will immediately show up in your weekly usage chart.

If you are coordinating more than a handful of specialist bots, [BotOps · Chief of Staff](/botops-chief-of-staff) is built as a single front door for a fleet, [Chief of Staff](/chief-of-staff) keeps daily summaries in one place, and [Usage Coach](/usage-coach) flags which routines are eating fresh tokens fastest.
