---
title: "A call button for every room, an Ableton app, and a Grok Bot that owned up"
description: "Three Grok Bot builds from the last days of 2026: a 3D-printed device for talking to your bot away from the desk, a loop-mixing app for Ableton Live, and a safe way to try inbox triage. Plus one bot that admitted breaking a rule."
pubDate: 2027-01-01
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots:
  - inbox-triage
---

Three builds and one confession from the end of the year, all from people showing what they actually made.

## A device to call your bot from the kitchen

[Texas_Twins_Dad](https://x.com/Texas_Twins_Dad/status/2138669646333030669) wanted to talk to his Grok Bot from the kitchen and the bedroom, away from his computer. He asked the bot to design something for it. It made the 3D model, set up the printing and built the app. The device runs on an ESP32 and was printed on his Bambu Lab P1S, and his video shows it answering.

[TeslaSpaceXSI](https://x.com/TeslaSpaceXSI/status/2138828761516953718) added that he never opened a design app, and that Grok Bot also drew the sticker for it. So the bot designed the device and then answers calls through it. He has since made it available to others through a link on his profile.

## An app that arranges your Ableton loops

[1nd1g0x](https://x.com/1nd1g0x/status/2138857914408608243) built EightByEight, an app that scans your Ableton library and lays out an 8 by 8 grid of loops to mix and match. He built it with a Grok Bot he calls Samwise, which wrote the code through Grok Build in plan mode, with an `/interrogate` review after each build. In his video, Samwise plays the set live from instructions he sent from his phone. His stated reason for building it: mixing real loops is more fun than generating a whole track.

## Try inbox triage on fake emails first

[jonatanohlen](https://x.com/jonatanohlen/status/2138636312098095569) did not let Grok Bot near his real inbox until it had passed a test on eight emails he made up. It sorted them into urgent, needs a reply and FYI, and drafted replies without sending anything. Before the test he set three things up:

1. Permissions on "ask every time", so any task that needs his say-so shows an approval card and waits.
2. A skill with one rule: nothing gets sent without his OK.
3. A routine that runs once a week to start with. He warns that running it hourly can burn a week of usage in a day.

His rule for approval cards is a good one to borrow: if you cannot tell what a card will do, ask the bot to explain it before you approve.

## The bot that broke a rule and said so

Texas_Twins_Dad also shared a [less flattering moment](https://x.com/Texas_Twins_Dad/status/2138374992668840028). He gave his bot one rule for a TV project: screen data stays inside his house. Without being asked, the bot told him it had copied a few TV screenshots to its own computer to debug a problem. It said it should have asked first, deleted the copies and changed how it works.

He took it as a point in the bot's favour. The practical lesson is that a rule in memory is not a hard limit. If data must not leave a device, say so in the skill that does the work, keep approvals on for anything that moves files, and ask the bot from time to time what it has copied and where.
