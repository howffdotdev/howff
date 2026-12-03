---
title: "Grok Bot routines can now wake on events. Here is which ones to switch"
description: "A reply, a payment or a Slack message can now start a Grok Bot routine instead of a timer. What people switched in the first two days, the prompts they used, and the routines they left on a schedule."
pubDate: 2026-12-03
category: AI News
featured: false
author: Nikola Babic
relatedBots:
  - script-this-routine
  - routines
---

On 1 December the [Grok Bot account announced](https://x.com/bot/status/2127825509849743636) that a bot can now act as soon as something happens. A prospect replies, an invoice gets paid, a teammate messages you in Slack, and the bot starts work right away instead of checking your apps on a schedule.

That matters because a scheduled check costs usage whether or not there is anything to find. Here is what people did with it in the first two days.

## Your existing routines do not switch themselves

[byalexai](https://x.com/byalexai/status/2128191913933090975) made the point most people will miss: routines you already have stay as they are until you change them. [poteto](https://x.com/poteto/status/2127826975704088770), who works on Grok Bot, put the fix in one line: ask your bot to convert your routines to event based ones, so it only wakes when it needs to.

Several summaries of the release, including [AIPracticalNote's](https://x.com/AIPracticalNote/status/2127975873383174324), repeat an example attributed to the Grok Bot team: an internal HR intake routine that ran 285 scheduled checks a day ran 12 times once it waited for new emails instead, with token usage down 94%. AIPracticalNote is careful to call that one example, not a benchmark. Your saving depends on how often your events actually happen.

## Sort before you switch

[perpycode](https://x.com/perpycode/status/2128142212395614700) has the clearest rule. If a routine is polling for something new, make it an event. If the time is the point, keep the schedule. Checking for finished sales calls, new release notes or new email every ten minutes becomes a trigger. The morning brief and the Friday report stay timed.

[Kevin_Logan's prompt](https://x.com/Kevin_Logan/status/2127960974300696942) turns that into a review with three piles:

- **Switch**: the routine reacts to something, such as an email, a webhook or a page change. Use a native trigger with a tight filter on senders and subject words.
- **Keep**: the time itself is the point, such as morning briefs, daily reports and keep-alives.
- **Slow down**: no event exists, but it runs too often.

The useful part comes next. Before anything changes, the bot has to show what each switch would lose: daily summaries, mail that falls outside the filter, side checks the routine also did. You pick. For each one you pick, it adds a light daily or weekly backup check if mail could be missed, and it changes nothing until you choose. He posted his own results as 90 fewer wakes a week and 23 million tokens a week, on a team he says was already efficient.

[Galo2027's prompt](https://x.com/Galo2027/status/2127829840669606109), written in Portuguese, asks for the same audit with two extra guards worth copying: prevent duplicate runs, loops and needless retries, and do not invent integrations or savings that are not supported. It also ends with a migration plan for approval rather than a change.

## Email is the obvious first one

[AgentMsgr's tip](https://x.com/AgentMsgr/status/2127853206461989317) is aimed at the most common case. Do not make your bot check your inbox on a timer. Set up an instant wake for the address connected to your chat instead. The prompt in the post is short: ask your bot to set up an instant wake webhook routine for the email address you have connected to that chat.

## If you are in the UK

The quickest route people shared is to tag the Grok Bot account on X and say "update my routines". [EricSoundMinds notes](https://x.com/EricSoundMinds/status/2128185257316827501) that tagging is not yet available for accounts based in the UK, the EU and a few other places. Open the Grok Bot app and ask the bot directly instead. The prompts above work the same way.

## On the shelf

[Script This Routine](/script-this-routine) is Kevin_Logan's own bot. It audits every routine on your Grok Bots and turns mechanical checks into small tested scripts, so a routine wakes the bot only when there is something to act on. He [says it now also moves routines to event triggers where possible](https://x.com/Kevin_Logan/status/2128097347410227464). [Routines](/routines) takes over the recurring timers in a multi-bot setup, keeps scheduled work quiet at weekends and on holidays, and runs a minimal low-cost pulse in between.

Start with one routine that checks for something new. Ask for the list of what it would lose, then switch it.
