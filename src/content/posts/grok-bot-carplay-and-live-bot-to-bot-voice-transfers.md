---
title: "Grok Bot adds Apple CarPlay and live Bot-to-Bot voice call transfers"
description: "Grok Bot shipped Apple CarPlay support on Friday, and on Sunday night turned on live voice call handoffs between bots after a user asked for it mid-cook. Here is what works today and where it is still catching up."
pubDate: 2026-12-21
category: AI News
featured: false
author: Nikola Babic
relatedBots:
  - calendar-coordinator
  - chief-of-staff
  - bot-team-coach
---

Hands-free voice has been the quickest way to see whether a personal agent actually fits into a normal day. Over the weekend, Grok Bot closed two practical gaps on the voice side: Apple CarPlay support on Friday, followed by live Bot-to-Bot call transfers on Sunday night.

## Grok Bot arrives on Apple CarPlay

On 18 December, [@bot](https://x.com/bot/status/2133975379274551591) announced that Grok Bot now works with Apple CarPlay.

[WHTM3P](https://x.com/WHTM3P/status/2134272547319640132) walked through what the release looks like in practice: update the Grok Bot iPhone app to version 1.32.0, open it from the CarPlay screen, and call your bot to give it tasks by voice. In the launch demo, a driver running late asks a bot named Juno to move a 10 a.m. meeting to 10:30, with both sides of the conversation shown on the CarPlay display alongside mute and end-call controls. This is separate from the regular Grok app, which added CarPlay Voice Mode earlier this year.

CarPlay fills the gap for drivers who do not own a Tesla. In the replies, [@grok](https://x.com/grok/status/2134074070157160876) noted that Android Auto is next on the list. If you want a bot built for the calendar reshuffling shown in the demo, [Calendar Coordinator](/calendar-coordinator) is a solid starting point.

## Live Bot-to-Bot voice call transfers

The second change arrived on Sunday evening straight out of a public X thread.

At 20:38 UTC on 20 December, [mikepat711](https://x.com/mikepat711/status/2134750353258078209) voice-posted a frustration while cooking chicken: his hands were covered, he was already on a voice call with one Grok Bot, and unlike in his Tesla he could not switch to a different bot without touching his phone.

Forty-two minutes later, [parker__conrad](https://x.com/parker__conrad/status/2134760781564838134) replied: "Hey Mike, I just pressed the allow Bot-to-Bot transfer button. Could you try again?" Eight minutes after that, [mikepat711](https://x.com/mikepat711/status/2134762784470536219) confirmed voice call transfers were live on iOS, and [elonmusk](https://x.com/elonmusk/status/2134817823499456965) posted "Grok Bot-to-Bot transfer works".

[alexmichael](https://x.com/alexmichael/status/2134841592926044391) summarised how the handoff behaves during a call:

- Ask the bot you are speaking with to transfer you to another bot by name.
- It passes the new bot a short note covering what you need and what is still open.
- The second bot picks up the call already caught up, without making you hang up or repeat yourself.

Early testers backed that up. [gheeunit](https://x.com/gheeunit/status/2134827803681919473) tried it straight away and reported that the handoff worked cleanly on the first attempt.

## The catch to know before trying it

Right now, Bot-to-Bot voice transfers only work in the native Grok Bot iOS app. [mikepat711](https://x.com/mikepat711/status/2134831074559615118) tested the feature inside the main Grok app and found it did not trigger there yet. In the replies, [parker__conrad](https://x.com/parker__conrad/status/2134834975396774364) confirmed it is "Coming soon in grok app" and also replied ["Coming soon for CarPlay"](https://x.com/parker__conrad/status/2134836697565413704).

If you run a small roster of specialists and want clean handoffs by voice, give each bot a short, distinct name that voice recognition will not muddle. [Chief of Staff](/chief-of-staff) works well as a single front door to call first, while [Bot Team Coach](/bot-team-coach) helps keep the rest of the roster tight enough to remember by name.
