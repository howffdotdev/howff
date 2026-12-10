---
title: "Point your Grok Bot at your bills, and expect some hang-ups"
description: "An internet bill cut from $99 to $65, an AT&T saving, a refund for a trial that kept charging, and an eBay shop that ran a new claims playbook backwards over 90 days. What people got back this week, and where calls still fail."
pubDate: 2026-12-10
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots:
  - bill-watch
  - bill
  - call-desk
  - charge-dispute-draft
---

[TonyChanBuilds posted a three-line exchange](https://x.com/TonyChanBuilds/status/2130561335276569033) on 9 December. His bot noticed his internet bill had gone up to $99 a month. He told it to call. It came back with $65. Over a thousand likes later, the replies were full of people doing the same, and a few explaining why it does not always work.

## What actually happened on the call

The details in the thread are more useful than the headline. The provider [was Xfinity](https://x.com/TonyChanBuilds/status/2130731165787275774). "The first guy hung up when he noticed it was ai, but the second person, she did talk for a bit, but then grok bot transferred the call to me." He [gave the bot what it needed ahead of time](https://x.com/TonyChanBuilds/status/2130753602071523624), and [if it needs more during a call it asks you in real time](https://x.com/TonyChanBuilds/status/2130848929717665819).

Not everyone has his luck. [TacticaLJes replied](https://x.com/TacticaLJes/status/2130668750433390767) that "95% of the companies that Grokbot calls for me say they don't deal with AI agents and hang up." Plan for a handover, not a finished job.

## Other ways people got money back

- **Statements first.** [slavey's bot saved $70 a month on an AT&T bill](https://x.com/slavey/status/2130845822770458720), and [he is feeding it all his statements](https://x.com/slavey/status/2130887364000330221), plus his age so it can look for age-related offers.
- **Proof, not persistence.** [HefeGlass](https://x.com/HefeGlass/status/2130764557564162279) found a free trial he had cancelled on day one still charging $30 a month for six months. The company denied it, the bot sent screenshots as proof, and the next day they agreed to credit him $180.
- **Email instead of the phone.** [quentin_t got three refunds by email](https://x.com/quentin_t/status/2130911052527292656) for AI tools that renewed yearly when he wanted out.
- **Tax returns.** [wjonthomas had his bot review past returns](https://x.com/wjonthomas/status/2130673944831140070). It found itemising would have beaten the standard deduction and spotted a missing mortgage interest form. He is amending for about $3,200.

Grok Bot is not the only agent on the phone. [___bp3 has had Muse call three insurers and an internet provider](https://x.com/___bp3/status/2130888483367494028), and when a human is needed, it waits for you to join.

## Run the new process backwards

The most copyable idea came from [rhanley's eBay card shop](https://x.com/rhanley/status/2130671608368865320). He recorded how he handles a lost Standard Envelope order, and his chief of staff bot turned it into a six-step playbook: check tracking, screenshot the order and the case before refunding, refund, wait until day 30 after the label, file the claim, then book the payout against the sale.

Then he approved a sweep that ran the playbook over 90 days of orders. It checked 14 refunds, found eight lost cards with no claim filed, and filed all eight on 2 December, worth $45.03. Two of the claim windows were due to close on 7 and 9 December. His point: "the day a bot learns a process, point it backward at the backlog." The money is filed, not yet paid.

## Before you hand it your bills

- Give it the account details and limits up front, so it does not stall on hold.
- Tell it what it may agree to. A lower price on the same plan is fine. A new contract or a longer lock-in is a question for you.
- Keep the evidence. HefeGlass got his money because the bot had screenshots, and rhanley added a screenshot step after finding none had been saved.
- Grok Bot 1.10.0, which shipped on 9 December, [won't call a number on the Do Not Call list](https://grok.com/product/bot/changelog), so expect it to refuse some numbers.

On the shelf, [Bill Watch](/bill-watch) combs your inbox for charges you stopped tracking, [Bill](/bill) argues wireless bill errors in the carrier's own support channel, [Call Desk](/call-desk) makes the call, and [Charge Dispute Draft](/charge-dispute-draft) writes the letter when a call is not the right route.
