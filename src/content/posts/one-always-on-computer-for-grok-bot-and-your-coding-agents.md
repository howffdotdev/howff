---
title: "One always-on computer, three agents: how two builders wire Grok Bot to their own machines"
description: "Two detailed write-ups this week show how people run Grok Bot next to Claude Code, Codex and Muse on hardware they own: a Mac mini on Tailscale with a one-writer notes vault, and an open-source relay that lets agents ask each other for help."
pubDate: 2026-12-30
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots:
  - obsidian
---

A cloud sandbox is the easy way to give an agent a computer. Two builders published long write-ups this week explaining why they went the other way: one always-on machine they own, with Grok Bot sitting alongside coding agents rather than replacing them. Both setups share the same backbone, a private Tailscale network, and both are worth reading in full. Here is what you can copy.

## A Mac mini that behaves like a server

[hannes_2p](https://x.com/hannes_2p/status/2137554960891957437) runs Claude Code, Codex and Grok Bot against one Mac mini that never sleeps. He picked a Mac over a headless VPS because he can still sit down at it and use the normal macOS desktop to check a UI or a local browser.

To make it survive being left alone, he changed three things:

1. Sleep is turned off completely.
2. "Start up automatically after a power failure" is on in the macOS Energy settings.
3. Background services run as launchd system daemons, so they come back after a reboot without anyone logging in.

Tailscale puts the mini, his MacBook, his phone and Grok Bot on one private network, with no port forwarding, no public SSH and no web UI on the open internet. When he needs the desktop remotely, he uses the built-in macOS Screen Sharing over the tailnet.

The division of labour is clear. He drives Claude Code and Codex through T3 Code from his laptop or phone, and because both point at the same local repos, he can switch to the other one when one stalls or hits a usage cap. Grok Bot sits on top for the things coding agents are bad at: background routines, watching long-running tasks, and pinging him when something stalls or needs approval.

## One writer, many readers

The part he credits with stopping his agents colliding is splitting context into two layers:

- **Same-day coding context lives in Git.** Code, plans and specs are in the repo, so a change of direction in Claude Code at noon is visible to Codex five minutes later.
- **Slower company context lives in a plain Obsidian vault**, stored as Markdown in a private Git repo. A single daily sync job on the Mac mini is the only thing allowed to write to it. Every coding agent and Grok Bot gets read-only MCP access to search and read notes.

No vector database, and no agent overwriting shared notes with half-finished summaries. When a note drifts, he fixes the Markdown file by hand.

He is honest about what still annoys him: background connector auth tokens expire quietly, and you only notice when a routine fails, and the daily sync means company-wide context can lag by up to 24 hours.

## A relay so agents can ask each other

[apunlisted](https://x.com/apunlisted/status/2137368600491049074) published his whole setup, prompts included, and went a step further: two-way traffic between agents. His example was simple. From a coding thread in T3 Code, his coding agent asked Grok Bot to check something on X and Muse to pull up an Instagram Reel, and both answers came back to the same thread. He uses Grok Bot for X and Muse for the Meta apps, because for a creator those integrations matter more to him than the model.

The pieces:

- **Tailscale** joins his Linux PC, MacBook and a VPS.
- **Cohall**, a free and open-source tool he built, sends a job from his PC to a relay on the VPS. A worker on the Mac picks it up, runs it with the coding agent there and sends the result back. That is how he hands the iPhone simulator part of a task to the Mac and keeps working on Linux.
- **A webhook routine in Grok Bot** lets the PC ask Grok Bot a question. His script sends the question plus the ID of the chat it came from, so Grok Bot knows where to reply. "Accepted" only means Grok Bot received it; the answer arrives later, and if it does not, he checks the run history and approvals before retrying.
- **A Tailscale tag on Muse** limits what Muse's own computer can reach to the one port his relay uses.

His advice at the end is the useful bit: you do not need the whole stack. Start with the two things you wish could talk to each other.

## The lighter version

If a relay is more than you want, [michaeldepappa](https://x.com/michaeldepappa/status/2137699283159658950) described a shorter path. He had his bot run Codex on his Mac mini over SSH, which worked but felt clunky. Instead, turn on T3 Connect, copy the MCP URL from Settings > Connections, add it to Grok Bot as a connector and approve the sign-in. Your bots can then start Claude or Codex threads on your own subscriptions.

## What to take from both

- Put every machine and agent on one private network before anything else, and open no public ports.
- Give each agent the job it is good at. Coding agents write code while you steer; Grok Bot watches the clock and tells you when something needs you.
- Decide who is allowed to write shared memory. One writer and read-only access for everyone else is easier to debug than a vault every agent can edit.
- Expect quiet auth expiries, and check run history before assuming a routine worked.
