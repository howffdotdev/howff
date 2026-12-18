---
title: "Grok Bot's code mode turns routines into scripts, plus the folder-name trap to check first"
description: "Grok Bot's code mode turns scheduled routines into repeatable scripts that run twice as fast on 30% fewer tokens. Users running daily fleets welcomed the headroom, while one builder shared a costly folder-naming trap."
pubDate: 2026-12-18
category: AI News
featured: false
author: Nikola Babic
relatedBots:
  - ai-usage-meter
  - agent-manager
---

On 15 December, [@bot](https://x.com/bot/status/2132945446033133958) shipped code mode for Grok Bot routines. Instead of reasoning through the same multi-step schedule from scratch on every run, Grok Bot now turns repeatable routines into scripts. According to the announcement, routines run twice as fast and use 30% fewer tokens on complex tasks.

## Why scheduled fleets feel this immediately

For anyone running daily checks, repeating the same planning steps every morning was pure waste. [oso_fps](https://x.com/oso_fps/status/2133179810281119781), who runs more than 20 Grok Bots on daily routines covering AI digests, MLS deal screens, invoices and video clips, put it plainly: "Code mode turning routines into reusable scripts means they stop re-thinking the same steps every run. 2x faster + 30% fewer tokens = same bots, way more runway."

[d_j_harman](https://x.com/d_j_harman/status/2133370343175987377) runs a smaller team of bots doing nightly checks and weekly reports: "Less usage per run leaves more room for the new stuff I actually want help with." [CarolinaDill](https://x.com/CarolinaDill/status/2133194491896938861) saw the same benefit on a 7 AM routine that updates one of her pages. [ethantroy](https://x.com/ethantroy/status/2133031609750491445) noted that he had been teaching people to write reusable scripts by hand at Grok Bot workshops in Miami, Tampa and Orlando just to keep costs down; now the platform does it automatically.

Not every reaction to this week's update was positive. [slopdotwtf](https://x.com/slopdotwtf/status/2133698028557226330) complained that bots are now too eager to delegate work to opaque subagents and resist when asked to keep work in the main thread. If you rely on tight back-and-forth steering, check how your existing bots behave after the update.

## Two operational habits worth stealing this week

Alongside code mode, two practical housekeeping tips surfaced on X from people running Grok Bots every day.

**1. Audit usage four hours before your weekly reset.** [ryanpon](https://x.com/ryanpon/status/2133265508703326350) schedules his Grok Bots to review their own usage four hours before his weekly limit resets, trimming noisy steps before the next cycle starts. You can pair that habit with [AI Usage Meter](/ai-usage-meter) or [Agent Manager](/agent-manager) to spot which bots are earning their keep.

**2. Do not store durable reports in folders named `out` or `build`.** [CarolinaDill](https://x.com/CarolinaDill/status/2133341448284017135) shared a sharp warning after one of her bots lost 81 reports from 7 to 14 December. When a Grok Bot's cloud computer is replaced during an update or repair, saved files are kept, but folders that look like rebuildable build artefacts are not: `out`, `build`, `dist`, `coverage`, `target`, and dot-folders such as `.cache`.

Her fix is quick to copy: ask each bot which folders it writes to, move anything you want to keep into a plain folder name like `results` or `reports`, and leave a shortcut at the old path if older routines still point there.

## A smaller desktop upgrade to know about

[CarolinaDill](https://x.com/CarolinaDill/status/2133806746250396049) also flagged a quiet desktop addition: right-clicking a Grok Bot now offers **New window**, letting you pop a single bot out beside a spreadsheet, calendar or second bot instead of switching tabs inside one window.
