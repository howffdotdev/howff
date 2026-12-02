---
title: "Let your Grok Bot hand work to the agent on your own machine"
description: "Three setups from X where a Grok Bot reaches a Hermes agent or a terminal at home over Tailscale, with no open port and the direction of travel written down."
pubDate: 2026-12-02
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots:
  - ultimate-hermes-grokbot-bridge
  - hermes-ssh-relay
  - ssh-to-grok-bot-via-tailscale
---

A Grok Bot has its own computer. A lot of people also have one of their own: a VPS running a Hermes agent, or a Mac mini that never sleeps. This week several of them posted how they joined the two up. The common part is not the agent. It is the network in between.

## Chief of staff in Grok Bot, worker on a VPS

[aymanemsi's post](https://x.com/aymanemsi/status/2125950183099801639) is the most complete walk-through. A chief of staff bot in Grok Bot hands tasks to a Hermes agent on a private VPS. The steps are short:

1. Install Tailscale where Hermes runs.
2. Add Tailscale as a plugin in Grok Bot and link the tailnet.
3. Give the bot the machine's full name from the Tailscale dashboard, then approve the connection when Tailscale asks.

After that, Grok Bot passes work to Hermes, Hermes does it on its own machine, and the result comes back. Two details in the post are worth keeping. First, the link is one way: Grok Bot can prompt Hermes, but Hermes cannot send tasks back. Second, the reason given is usage. The heavy work runs on the VPS, not on the bot's allowance. The same post says Muse has a Tailscale plugin too, so the pattern is not tied to one agent platform.

## A terminal at home, never on a public port

[devnetninja](https://x.com/devnetninja/status/2126193067162300677) wrote up the same idea for a shell. His Grok Bot reaches Rex, a terminal multiplexer in beta, on an always-on Mac mini. The Rex server joins his tailnet as its own device, so it is not on the open internet. He talks to the bot from his phone, the bot opens a real session on the Mac mini, and the result comes back in the chat. He can open the same session himself in the Rex app.

The article is honest about the limits. If the Mac mini is offline or the Rex app is not running, the chat still answers but the terminal is not there. If Tailscale is not connected on the device he is using, the host does not show up at all. He treats that as the point: the bot is just another client on a network he already controls, not a special remote with its own back door.

## Two agents, one conversation log

[MichaelGannotti](https://x.com/MichaelGannotti/status/2127225665208607196) posted the result rather than the recipe: one of his Grok Bots on the left, Pamela, one of his Hermes agents, on the right. Each untitled session on Pamela's side is a conversation the Grok Bot started. That is a useful habit in its own right. When two agents talk, you want a place where you can read what they said to each other.

## What to copy

- Put the private network in first. Neither setup above opens a port.
- Decide which way work flows. aymanemsi's link only goes from Grok Bot to Hermes, and he says so.
- Know what happens when the other machine is off. devnetninja's bot keeps talking, and the terminal is simply missing.
- Keep the conversation readable on both ends.

Three bots on the shelf already cover this ground. [Ultimate Hermes↔Grokbot Bridge](/ultimate-hermes-grokbot-bridge) runs Hermes beside your Grok bots and lets you choose which side leads. [Hermes SSH Relay](/hermes-ssh-relay) reaches a Hermes agent over Tailscale SSH when nothing is exposed over HTTP, and its own page calls it a stopgap. [SSH to Grok Bot via Tailscale](/ssh-to-grok-bot-via-tailscale) goes the other way and puts the bot's computer on your tailnet so you can shell into it. Read each page before you add one, including what it will reach on your network.
