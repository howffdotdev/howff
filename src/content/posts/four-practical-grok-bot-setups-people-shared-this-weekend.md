---
title: "Four practical Grok Bot setups people shared this weekend"
description: "From a morning decision queue and bed-side voice journaling to daily X unfollow diffs and a 14-part hardware order across multiple shops, four concrete workflows Grok Bot users actually ran this weekend."
pubDate: 2026-12-21
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots:
  - chief-of-staff
  - x-stats-tracker
  - claudeboss
---

Most public AI agent threads are still screenshots of dashboards nobody uses a week later. Over the weekend, several Grok Bot users shared small, specific setups that solved one annoying problem cleanly.

## 1. One bot for the morning decision queue

When you run more than two bots, the failure mode is rarely capability. It is dropped approvals sitting in threads you forgot to open.

[kylekane](https://x.com/kylekane/status/2133904419192176854) solved that by giving one Grok Bot a single job: keeping his entire morning decision list in one place. Every morning it gathers only the items that genuinely need his yes and chases down anything that stalled overnight. His advice for newcomers is blunt: start with one bot that turns a scattered to-do pile into one clean queue. On Howff, [Chief of Staff](/chief-of-staff) follows the same front-door pattern.

## 2. Bed-side morning pages via Wispr Flow

Journaling habits tend to die on the friction of opening a notebook or staring at a bright screen first thing.

[philippacsany](https://x.com/philippacsany/status/2134924554745114952) shared a voice-first version using Wispr Flow and Grok Bot: instead of writing, he rambles for at least 15 minutes while still in bed and transcribes it with Wispr Flow. When he stops recording, his Grok Bot picks up the transcript and files tasks, goal progress and learnings into the right places. You get the clear head of morning pages without having to sort the raw brain dump yourself.

## 3. Daily X unfollow diffs that catch suspended accounts

X does not tell you who unfollowed you, and its built-in analytics quietly hide accounts that were suspended.

[ElitzaVasileva](https://x.com/ElitzaVasileva/status/2133900046458311010) set up a daily morning Grok Bot automation that compares her follower list against yesterday's snapshot and reports who dropped off, noting that suspended accounts vanish every day without showing up cleanly in standard analytics. [joseph_mugen](https://x.com/joseph_mugen/status/2134295331835727934) built a similar morning check that explicitly separates genuine unfollows from suspended accounts. If you want to track account hygiene on a schedule, [X Stats Tracker](/x-stats-tracker) and [X Follower Spam Scanner](/x-follower-spam-scanner) cover neighbouring parts of that routine.

## 4. Multi-store hardware ordering and coding delegation

Two heavier weekend setups showed how people are chaining Grok Bot with specialised tools rather than asking one bot to do everything.

[mikepat711](https://x.com/mikepat711/status/2134838060441375068) had his Grok Bot sketch a smart speaker concept, produce CAD dimensions and STL files to email to his brother's 3D printer, and compile a 14-piece hardware bill of materials across several stores. He passed the list to his shopping bot, which grouped items from multiple sites into a single checkout cart. When one shop required an account, [the bot paused for a confirmation card](https://x.com/mikepat711/status/2134845746763472912), created the account, saved the generated password to the vault, and returned a single confirm card to buy.

On the software side, [drtwo101](https://x.com/drtwo101/status/2134780324836254113) uses Grok Bot for coordination and I/O across X, GitHub and Slack while running OpenAI's Codex on the Grok Bot computer for heavy thinking. [wilguish](https://x.com/wilguish/status/2133768020917199251), a non-coder solo builder, runs a similar split on his phone and local PC, orchestrating Codex and Claude Code through Grok Bot. He also flagged the real tradeoff to watch: relying on Grok Bot to drive long coding sessions can chew through an Ultra plan in about three days. Handing the coding session straight to a dedicated harness such as [ClaudeBoss](/claudeboss) and checking weekly burn with [Usage Coach](/usage-coach) keeps the coordinator from becoming the bottleneck.
