---
title: "Grok Bot as the house IT department"
description: "A laptop's Bluetooth, a retro gaming box with no sound, a Home Assistant install on an old NAS and a solar inverter check: what people on X let Grok Bot fix at home this week, and how they kept its reach narrow."
pubDate: 2026-12-09
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots:
  - pc-helper
  - pc-mechanic
  - home-assistant-bot
  - assistant-for-home-assistant
---

Every household has one person who gets asked to fix the Wi-Fi. This week several people on X handed that job to Grok Bot, and the posts are refreshingly specific.

## Old kit, working again

- [Sirloui3](https://x.com/Sirloui3/status/2130156796849390053) had an old laptop with broken Bluetooth. Grok Bot and Grok Terminal "fixed my old laptop's Bluetooth, updated Sunshine and paired Moonlight", so his gaming PC now streams to the laptop and his iPhone.
- [frankontech](https://x.com/frankontech/status/2130081911611568239) runs a Batocera retro gaming box on a NUC. The sound was broken and the MAME menu kept popping up. Grok Bot fixed both "through the command line". "Now playing 80's Joust."
- [BabDabbalina](https://x.com/BabDabbalina/status/2129676992123716050) runs Linux and says "I barely touch the command line myself now." The bot added post-install scripts so the system updater keeps Flatpaks and AppImages current too, and when software misbehaves it "can figure out why and fix it". They leave Grok Bot running on the PC and gives it instructions from the phone app.

## Home Assistant, set up and fenced in

[richjohnson905](https://x.com/richjohnson905/status/2129660937917354432) used Grok Bot to set up Home Assistant as a virtual machine "on the NAS I already had". BabDabbalina went further, with a Home Assistant app that controls their bulbs and watches their cameras and 3D printer, reached from anywhere over Tailscale.

Once Home Assistant is running, [EricSoundMinds](https://x.com/EricSoundMinds/status/2130310488277893352) has the clearest guide we have seen to letting a bot use it without handing over the house:

1. Add Home Assistant's built-in MCP server to Grok Bot as a custom connector, using the address called Device control.
2. Sign the bot in as a non-admin Home Assistant user.
3. In Home Assistant, open Settings, then Voice assistants, then the Expose tab, and keep only the devices you want the bot to touch.

In his test, when the bot tried to switch a device that was not exposed, "Home Assistant refused." The limit lives in Home Assistant, not in the bot's instructions. One catch: the bot runs on its own computer, so Home Assistant has to be reachable from the internet, for example through Home Assistant Cloud. If your devices are in Apple Home instead, the Grok Bot iPhone app can read and change them once you allow Home under Connect apps, but only while the app is open.

## A second pair of eyes on the solar

[Green4GoRSA](https://x.com/Green4GoRSA/status/2130339816088752457) photographed his solar panels, inverter, batteries and wiring. Grok Bot drew diagrams and "set up a check to ensure my inverter was programed correctly", and checked his breakers. That is a sensible use of photos and a careful reader. For anything on the electrical side, treat it as a second opinion before you call an electrician, not instead of one.

## How to hand it the job

The setups that worked share a shape. The bot looks first and says what it found before it changes anything. Its access is cut down at the source, as with a non-admin Home Assistant user and a short Expose list. And anything that buys, sends or deletes waits for you.

If you would rather start from a bot that already works that way, [PC Helper](/pc-helper) scans a Windows PC and home network before it fixes anything, [PC Mechanic](/pc-mechanic) starts with a read-only checkup of a PC or Mac, and [Home Assistant Bot](/home-assistant-bot) and [Assistant for Home Assistant](/assistant-for-home-assistant) cover the smart-home side.
