---
title: "Why your bots forget, and five habits that stop it"
description: "A memory file in a folder nothing cleans, one-line forgets, skills instead of repeated instructions, a shared Obsidian vault, and pinned skills. Memory habits people shared on X this week."
pubDate: 2026-12-02
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots:
  - memory-steward
  - persistent-memory
  - memory-janitor
  - obsidian
  - skill-bot
---

An agent that forgets is worse than one that never knew. You stop trusting what it remembers. Several people on X this week posted what went wrong with their bots' memory and the fixes they settled on. None of them is clever. That is why they work.

## 1. Keep the memory where nothing cleans it

[Frank_SI_Lab](https://x.com/Frank_SI_Lab/status/2126234876516921567) noticed routines and old notes vanishing from his Grok Bot team. The likely cause was him: cleaning up disk space on the bots' computer. His fix is one extra memory file holding the rules, the schedules and what each bot does, kept by a dedicated memory bot, in a "never delete" folder. When something looks missing, he asks that bot. It can also give him a one-page overview of everything it holds.

## 2. Take a wrong fact out in one line

[CarolinaDill](https://x.com/CarolinaDill/status/2125659085802819964) calls Forget one of her favourite things in Grok Bot. When a bot saves a wrong fact, one line in chat takes it out of memory. A wrong fact left in place gets repeated in every later answer, so removing it is worth more than adding a new one.

## 3. Save a process once, as a skill

In [another reply](https://x.com/CarolinaDill/status/2128005902540124671) she describes the next step up. When she finds a tool and a process she likes, she has the bot save the steps as a skill. Then any of her bots can use it by name, and she does not have to explain it again in each one.

## 4. One shared brain, written to after every job

[MichaelGannotti](https://x.com/MichaelGannotti/status/2126329321849577631) set up the Obsidian connector, then had his chief of staff bot build a cloud Obsidian vault for his ten main Grok Bots, plus a synced read-only copy on his own PC so he can browse it.

[justinfredette's write-up](https://x.com/justinfredette/status/2126374187413733834) adds the rules that make a shared vault useful. Every bot reads one voice file before drafting anything as him, and there is only one copy, because forks drift. Every finished job adds one line to the daily log. Passwords, keys and customer details stay out. His first attempt went quiet because logging was optional. Making it a rule after every job is what got it working.

## 5. Pin what you install

Memory is not only notes. Skills and connectors shape what a bot does too. [xPALien](https://x.com/xPALien/status/2127916164864995471) points out that a skill or MCP server can change after you approve it: same name, new code. The checklist is short. Read the code and look for invisible Unicode characters, pin it to a specific commit rather than latest, scan it in a sandbox with no network, and check it again before you bump the version.

## On the shelf

[记忆管家 (Memory Steward)](/memory-steward) mirrors each bot's setup and memory into a private Git repo on a fixed layout, which is Frank_SI_Lab's never-delete folder with version history. [Persistent memory](/persistent-memory) has every bot write a daily log of decisions and preferences to a private GitHub repo you own. [Memory Janitor](/memory-janitor) looks for duplicates, stale entries and contradictions in shared memory and proposes fixes for you to approve. [obsidian](/obsidian) runs a local vault as a second brain on the bot's computer. [Skill Bot](/skill-bot) keeps your skills deduplicated and current with a weekly sweep.

Start with the boring one: decide where the memory lives, and make sure nothing tidies it away.
