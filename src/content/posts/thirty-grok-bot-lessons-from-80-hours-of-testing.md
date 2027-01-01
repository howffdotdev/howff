---
title: "Thirty Grok Bot lessons from 80 hours of testing, and the ten worth copying first"
description: "One user spent more than 80 hours running small experiments on Grok Bot, from clipped memory notes to a research run that cost four times the tokens it needed. Here are the findings that change how you set up your bots."
pubDate: 2027-01-01
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots:
  - memory-janitor
  - cited-research
  - bot-team-health-check
  - usage-auditor
---

[Michael_Fenech_](https://x.com/Michael_Fenech_/status/2138298820593135888) posted 30 lessons from more than 80 hours of testing Grok Bot. What makes the list useful is that most lessons come with a small experiment and a number, and he is open about what he could not prove. These are the ten we would act on first.

## Memory

**Check the last sentence of each memory note.** Of 55 project notes his bot pulled up, 15 stopped at exactly 500 characters, some mid-word. Two earlier notes cut off right where the exception to a rule was explained. He does not know whether the rest was lost or just not returned. His fix: keep each note under 400 characters, put the important instruction first, and move long procedures into a skill.

**Save where to look, not the answer.** His bot got 2 of 8 questions about his own setup right. After a memory clean-up it got 8 of 8, and for five of those the gain came from teaching it where to find information that changes. Save "check our current price list before quoting", not "our price is $99".

**Audit every bot's memory.** Of 96 memory notes he audited, only 43 belonged there: 35 held information that changes, 11 were duplicates, 6 were out of date and 1 contradicted itself. He suggests a monthly audit run by a chief of staff bot, with each bot proposing changes for approval.

## Cost and accuracy

**Try a script before you schedule a website task.** Finding 4 and 5 star books and their prices on a practice site took about 213,000 tokens by clicking through, 51,000 with a browser script, and hardly any extra once a plain script was running. Ask for the cheaper method first, compare results, then save the routine.

**Run an important prompt three times.** A deliberately sloppy prompt scored 12 out of 13. Run again, the same prompt scored minus 4. His structured prompt scored 13 out of 13 both times. He also flags that his better prompt named the exact feature to check, so not all of the gain is down to structure.

**Make research reopen its links.** His bot named a company's headquarters correctly but linked to an About page that never mentioned the city; the answer was on the Terms page. The instruction he would add to any research skill: reopen every link before delivering, and if the information is not on that page, find the page that proves it or mark it unverified.

**Give it two ways to say "I don't know".** "I checked the page and couldn't find it" and "I couldn't access the page" are different problems. One access method failed on 2 of 6 company sites where another read most of them.

## Running several bots

**Hand work over through a shared folder.** One bot saved a random phrase to a file. He gave his chief of staff only the file's location and it read the phrase back 32 seconds later. Personal bots share a computer, so stop pasting results between chats.

**Ask four questions before adding a bot.** Does the job need a different trigger, a different source, different permissions or its own memory? If all four answers are no, add a skill or routine to an existing bot. He also points out that separate job descriptions do not separate access: personal bots share the computer, browser sessions, connected apps and Vault.

**Keep a regression set.** Before changing a bot, save five jobs it already gets right, with inputs and expected results, and rerun them afterwards. He could not find a built-in version history for custom skills and instructions, so this is his way of spotting a fix that broke something else.

## The one that surprised him

His last lesson is the most interesting: teaching one bot something does not teach the team. With a shared skills library and a file of mistakes and fixes, he could not find a single case of another bot benefiting from a lesson without being taught again. His suggestion is to put one bot in charge of a shared lessons file, tell the other bots in their skills when to read it, then test it by giving a different bot the same problem without the answer.

He closes with a prompt that asks your chief of staff bot to review all 30 lessons against your setup, rank the gaps and change nothing until you approve. The full post is worth forwarding to your bot in exactly that way. Some details, such as how the routine Test button behaves, he marks as possibly out of date, so check those against your own app before relying on them.
