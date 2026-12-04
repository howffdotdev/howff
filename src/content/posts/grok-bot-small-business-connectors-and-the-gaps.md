---
title: "Grok Bot now works inside QuickBooks, Shopify and HubSpot. Where it still stops"
description: "Twelve small-business connectors landed on 2 December. What the announcement says each one is for, the first setups owners posted, and the gaps one six-bot business hit in real use."
pubDate: 2026-12-04
category: AI News
featured: false
author: Nikola Babic
relatedBots:
  - invoice-coordinator
  - shopify-bot
  - store-manager
  - speed-to-lead
---

On 2 December the [Grok Bot account announced](https://x.com/bot/status/2128207130079658268) connectors for small businesses. The [announcement](https://grok.com/news/grok-bot-small-business-connectors) names twelve apps in four groups:

- **Finance and payroll:** QuickBooks and Gusto. Understand your finances, draft invoices, manage payroll information.
- **Sales and leads:** GoHighLevel, HubSpot, Zoho, WhatsApp Business and Jobber. Follow up with leads, manage the pipeline, message customers.
- **Store:** Shopify. Check sales, manage orders, update the store.
- **Growth:** Google Search Console, Google Analytics, Google Ads and TikTok Business.

QuickBooks and the three Google apps are the recent additions. The rest were already rolling out.

## The example worth copying

The clearest case in the announcement is a wholesale handoff. A Bot posts a clinic order in a Slack channel shared with the manufacturer. When the manufacturer replies with a tracking number, the Bot adds it to the order in Shopify, which notifies the customer. [_SpectreAI](https://x.com/_SpectreAI/status/2128234324088545310) picked out the same example as the best one.

It works because nobody has to watch the handoff, and the Bot only acts on a reply a person wrote.

## What owners said first

[aleckandking](https://x.com/aleckandking/status/2128701441187410064) runs spice shops in Manila plus online stores, with sales, ads and books in different apps that he checks by hand. His take: the win is not one connector, it is one Bot seeing money, orders and ads together. The app he still wants is Shopee.

[EricSoundMinds](https://x.com/EricSoundMinds/status/2128557630117290465) checked the official list against the announcement and wrote up how to connect one: open Connect apps, add the app, finish the sign-in in your browser, then type @ in a chat to attach it. His advice for apps that can reach invoices, customer messages and ad campaigns: tell the Bot to ask you before it sends, buys or deletes anything.

[iiiichigo_chan](https://x.com/iiiichigo_chan/status/2128541899141398916) set the same line in fewer words: money, invoices and anything promised to a customer wait for a tap.

## Where it still stops

The most useful post of the week is the least excited one. [Hold2LLC](https://x.com/Hold2LLC/status/2128218574418330065) runs a business on six Grok Bots and published [the gaps they hit](https://x.com/i/article/2128217547283595265). Before 12:30 that day, the team had already done ten automated runs, including bank transaction scans and routing QuickBooks invoices. Their conclusion: when a connector covers the whole workflow, it is a force multiplier. The trouble is the last 20 to 30%.

Their list, in short:

- The QuickBooks connector handles reports, invoicing, payroll and CSV imports, but cannot create or split expenses, transfers, deposits or journal entries, or touch the bank-feed review queue. Each of those falls back to the browser.
- Scheduled routines cannot fill saved logins, so an unattended bookkeeping run stalls when a portal session expires or asks for MFA.
- Gmail can start a routine on an event. Microsoft 365 cannot yet, so Outlook users still poll on a timer.
- There is no Etsy, Pinterest or LinkedIn connector.

## What to do with it

Start where the announcement itself says to start: one job you already do well, with the decisions you want back named in the instructions. If the job needs a write the connector does not have, find out before you hand it over, not when the routine stalls at 2am.

On the shelf, [Invoice Coordinator](/invoice-coordinator) routes and chases invoices, [Shopify Bot](/shopify-bot) runs a store through the official Shopify plugin, [Store Manager](/store-manager) reads the morning numbers and routes each job, and [Speed-to-Lead](/speed-to-lead) qualifies new inbound leads.
