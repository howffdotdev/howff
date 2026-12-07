---
title: "Grok Bot routines now say when they stop working"
description: "Grok Bot 1.6.0 and 1.7.0 shipped on 1 and 3 December. Most of the changes are about routines that used to fail quietly, plus saved logins a routine can fill. What changed, and what to check on yours."
pubDate: 2026-12-07
category: AI News
featured: false
author: Nikola Babic
relatedBots:
  - script-this-routine
  - routines
  - vet
---

Event triggers got the attention last week. The two releases after them were quieter and arguably more useful. [Jyabs7 summed up 1.6.0](https://x.com/Jyabs7/status/2128984136228511876) as "mostly about routines not failing quietly", and the [changelog](https://grok.com/product/bot/changelog) bears that out.

## Routines that speak up (1.6.0, 1 December)

The changelog lists these:

- "When a routine's Gmail trigger can read no mail, the Bot asks you to connect Gmail, or moves the routine to a watch or a schedule that checks mail instead."
- "A routine whose page stays blocked pauses with a notice, its other sources keep reporting changes, and a change that lands during a cooldown is reported once the cooldown ends."
- A routine "whose setup is unfinished, or that reads nothing for a day, pauses and says so."
- "A routine on a personal Bot that is shared with a team turns off, and the Bot says so in the owner's own chat."
- "Asked to list its routines, the Bot lists them instead of answering from memory."

Jyabs7 compared it to the error watcher he built for his n8n flows: "the failures you never hear about are the expensive ones." A routine that reads nothing still runs, so the pause for an empty routine also saves usage.

The last item matters if you followed last week's advice to ask your bot to review its routines for event triggers. That review now starts from the real list.

## Saved logins in routines (1.7.0, 3 December)

The headline line in 1.7.0: "A routine on your own unshared Bot can fill your saved logins on the sites they are saved for, and it never changes what is saved."

[EricSoundMinds laid out the setup](https://x.com/EricSoundMinds/status/2128873329197039910): save the login in Vault under Settings, do the job once in a chat with that bot, then ask it to make the job a routine and use Test. He points out that a test run does real work, so tell the routine to ask you first before it sends, buys or deletes anything. Changing or removing a saved login is still something you do yourself in Vault. The routine only fills it in.

Note the limit: the changelog says your own unshared Bot, so this is not for a Bot your team uses.

## Smaller fixes worth knowing

Also in 1.7.0:

- A routine now opens in its own dialog showing Active or Paused, with Delete, Pause or Resume, and Edit in the footer.
- "A resumed routine shows a next run that is still ahead, not a time already past."
- "A routine that is asked to delete itself during its own run can do so." Useful for one-off watches that should end once they report.

And from 1.6.0, after a voice call the bot can read what was said from the main chat, "including the middle of a long call".

## What to check this week

Open each routine and look for any that now show Paused. Each pause comes with a reason: a blocked page, unfinished setup, or a day of reading nothing. Fix the cause or delete the routine. If you shared a personal Bot with a team, check its routines are still on.

For a wider tidy-up, [Script This Routine](/script-this-routine) audits every routine on your bots and turns mechanical checks into small scripts, [Routines](/routines) takes over recurring timers in a multi-bot setup, and [Vet](/vet) checks bots for unattended routines among other risks.
