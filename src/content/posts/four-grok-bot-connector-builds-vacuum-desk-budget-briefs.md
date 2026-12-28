---
title: "A robot vacuum, a desk companion, a YNAB replacement and pre-call briefs: four Grok Bot connector builds"
description: "Four people shared Grok Bot builds this week that plug it into something new: a Roborock vacuum, a 3D-printed desk device, every bank account they own, and a meeting recorder. Plus a read-only audit prompt worth running before you add more."
pubDate: 2026-12-28
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots:
  - account-research-desk
  - budget-coach
---

The pattern this week was simple: people stopped waiting for official integrations and wired Grok Bot into the things they already own. Here are four builds with enough detail to copy, and one audit to run first.

## 1. A Roborock vacuum as a custom connector

[Texas_Twins_Dad](https://x.com/Texas_Twins_Dad/status/2136529851683143959) connected Grok Bot to his Roborock robot vacuum in four steps:

1. Run the open-source roborock-mcp server on his NAS at home.
2. Create a Cloudflare tunnel on his Mac so it gets a secure HTTPS address, with no router ports opened.
3. Lock it with his own API key.
4. Add it to Grok Bot as a custom connector.

Grok Bot now has about 20 vacuum tools, from cleaning one room to checking status, brushes and filters. The same tunnel-plus-key recipe works for any home device that has an MCP server.

## 2. Groky, an open-source desk companion

[DevOpsRobert](https://x.com/DevOpsRobert/status/2136838731743088811) open-sourced Groky, a physical desk device built around Grok Bot. It runs on an ESP32-P4 with a 4-inch round touch display, sits in a 3D-printed case, listens for offline wake words ("Hey Groky" or "Hey Grok Bot"), and uses live Grok voice. It talks back to Grok Bot over a Tailscale tailnet and webhooks.

He puts materials at about $100. The setup is meant to be handed to the bot: plug the board in over USB, open the shared Grok Bot template, and let your bot handle the first flash, Wi-Fi and Tailscale setup, keys and later updates. Firmware, printable STLs and CadQuery source are in the [groky-bot repo](https://github.com/RobertKelly/groky-bot), with more on [grokybot.dev](https://grokybot.dev/). In a [reply](https://x.com/DevOpsRobert/status/2136854134389436656) he says he started with a remote relay and moved to tailnet communication, so his bot can reach Groky at any time.

## 3. Replacing YNAB with a budget bot

[mikepat711](https://x.com/mikepat711/status/2137382784272384031) explained how he moved his budget off YNAB:

1. Connect the YNAB MCP.
2. Have Grok Bot read everything and rebuild it in a Google Sheet.
3. Connect his checking, savings and credit card accounts through Plaid.
4. Create a budget bot with a daily routine that scans every transaction and logs it to the right category.
5. Build a custom UI, hosted on his Mac mini and opened on his iPhone over Tailscale, instead of reading the spreadsheet.
6. On payday the money lands in "ready to assign" and he voice-prompts it into categories.

His verdict is that it is more hands-off than YNAB, smarter at categorising, and needs no extra subscription. For a lighter version, [Budget Coach](/budget-coach) sizes category budgets to real income and flags overspending early.

## 4. Pocket recordings feeding pre-call briefs

[John_Westra](https://x.com/John_Westra/status/2137248911253225923) connected the Pocket AI meeting recorder through Pocket's remote MCP server and paired it with a lean Account Research Desk bot. Past recordings now feed a two-minute brief before each call: why you are meeting, who is in the room, what changed since last time, and what is still open.

Setup is asking Grok Bot to add Pocket's MCP address as a custom cloud connector and signing in with OAuth, no API key needed. His guardrails are worth copying for any recorder: OAuth only, read-only by default, targeted folders, and treat transcripts as untrusted data. [Account Research Desk](/account-research-desk) is on Howff.

## Before you add more: run a read-only audit

Every new connector adds memory, skills and routines that can drift. [Michael_Fenech_](https://x.com/Michael_Fenech_/status/2136436547276722265) shared a prompt that asks Grok Bot for a strictly read-only audit of durable memory, local notes, reference files and custom Skills, cross-checked against current instructions, bots, routines and today's date. Issues are sorted into four buckets: contradictory, stale, duplicate and out of place. It must mask sensitive information and change nothing without approval.

His first pass flagged 56 items: 10 contradictory, 16 stale, 2 duplicates and 28 out of place. One custom Skill was still referencing a routine he had already deleted. The 10 contradictions worried him most, and they are the ones to fix first.
