---
title: "How people are connecting Grok Bot, Muse and Claude without a shared protocol"
description: "Meta's Muse Network now lets household and team Muses coordinate directly, while users running Grok Bot alongside Muse and Claude are wiring them together through shared drives, scheduled emails and local wikis over Tailscale."
pubDate: 2026-12-25
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots:
  - chief-of-staff
  - bot-inbox
---

One of the clearest patterns on X this week is people trying to stop their personal agents working in isolation. Within a single vendor, direct agent-to-agent coordination has started landing. Across vendors, users are building simple file, mail and network bridges themselves.

## Inside one ecosystem: Meta's Muse Network in daily use

On 21 December, [@Muse](https://x.com/Muse/status/2135109266755444743) began rolling out Muse Network alongside Shared Spaces, letting linked Muses coordinate plans, lists and trackers with family, friends and colleagues. Within days, household setups started appearing on X:

- [KevinRankAI](https://x.com/KevinRankAI/status/2136249660927021234) moved off an earlier group-chat workaround between his and his wife's Muses onto Muse Network, building a shared family command board (released as a zero-build MIT repo) and adding a PIN-gated Cloudflare Worker so their children can tick off chores without needing Muse accounts of their own.
- [SavarSareen](https://x.com/SavarSareen/status/2136234270419268051) linked his Muse with his fiancée's for wedding planning to cut down on missed details, while using his own Muse on Christmas Eve to check live shop stock, aisle locations and closing times before driving out.
- [0xHuu](https://x.com/0xHuu/status/2136231696106500104) connected his Muse with his wife's through Muse Network and set up a Shared Space for a joint calendar and to-do list.

The early household examples are already pulling requests towards rival platforms: [DeadCoolApps](https://x.com/DeadCoolApps/status/2136242963063717937) tagged OpenAI's Thibault Sottiaux to ask when ChatGPT Dots will get Dot-to-Dot collaboration after he and a friend launched a business in a day with their Muses talking to each other.

## Across platforms: how Grok Bot and Muse users bridge the gap

If you run Grok Bot alongside Muse, Claude or ChatGPT, there is no native cross-vendor handshake yet. After [TaesanD7](https://x.com/TaesanD7/status/2135847431057048003) shared a simple workaround (having Muse send scheduled emails to an inbox that Grok Bot reads and acts on), they compiled the [main patterns the community is actually using](https://x.com/TaesanD7/status/2136292223255761370):

- **Shared cloud folders as a queue:** Google Drive, Docs, Sheets or OneDrive folders that both agents can read and write, with some people running a lightweight job board split into Open, Claimed and Done folders.
- **Shared notes:** A Notion workspace or Obsidian vault updated by both sides.
- **Email rules and labels:** Still the easiest no-code bridge for most users.
- **Shared chat surfaces and repos:** Dedicated Slack channels, Discord, Mac iMessage, or private GitHub repositories and Issues for structured handoffs.
- **Network bridges:** Webhooks, Tailscale and Cloudflare MCP bridges for tighter latency.

## One local wiki shared across four agents

The cleanest technical write-up came from [alexwchu](https://x.com/alexwchu/status/2135978269816307845), who uses Claude, Codex, Grok Bot and Muse and got tired of repeating the same context across all four. They built a local Markdown wiki on their Mac, then hit a search bottleneck as it grew: plain keyword search found the right project in the top three results only 2 out of 20 times on their natural-language test across all eligible records.

Switching to QMD vector search lifted that score to 16 out of 20 (and 17 out of 20 with their wiki ranking layered on top). Because Muse runs in a virtual machine and could not reach the Mac directly, they connected the two over Tailscale so Muse can run QMD queries straight against the same local wiki.

If you are starting to coordinate multiple bots or tools under one front door, [Chief of Staff](/chief-of-staff) pulls calendar, Slack and Notion work into one daily brief, and [Bot inbox](/bot-inbox) keeps unread bot outputs in one place.
