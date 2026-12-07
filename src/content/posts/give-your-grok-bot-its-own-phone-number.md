---
title: "Give your Grok Bot its own phone number"
description: "Grok Bot can now call from your own number. People on X spent the weekend giving their bots a second line for texts too, with a free Google Voice number, an Android pairing or a Mac. What works, and the terms that bite."
pubDate: 2026-12-07
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots:
  - call-desk
  - call-bot
  - call-shield
  - apple-mac-tools
---

On 4 December the [Grok Bot account posted](https://x.com/bot/status/2128928386970255681) a short one: "Grok Bot can now make calls from your own phone number." Calls were already possible from a temporary number. The change is that the person you ring sees you, not a stranger. Within a day people were asking the next question: if it can call, can it text?

## Calls from your number

The setup is in the changelog. In 1.4.0 on 30 November, "a verified caller number now expires after 30 days, and after a call from a temporary number the Bot offers once to set up your own." You verify the number by answering a card, and you approve each call before it dials.

[EugeneLee638277](https://x.com/EugeneLee638277/status/2128957564478226843) used it to ring customer service about his 401k. He verified a code once so the bot could use his number, and called it simple and convenient. The 30 days is the part to write down. When calls start failing a month from now, that is the first thing to check.

## A second number for texts

The post that travelled furthest came from [RyDawg42](https://x.com/RyDawg42/status/2129286573976117345): set up a free Google Voice account and let the bot use that number. It was a reply to [Texas_Twins_Dad](https://x.com/Texas_Twins_Dad/status/2129255613733675136) showing "Grok Bot can text me now".

Why bother when it can already call? RyDawg42 [answered that in the replies](https://x.com/RyDawg42/status/2129796592769396909): with a temporary number it can only call, and if you ask it to text it says it cannot. There is no Google Voice connector either. [His bot already had his Gmail](https://x.com/RyDawg42/status/2129290532447014965), so it opened Google Voice in its own browser and signed in.

His [step-by-step](https://x.com/RyDawg42/status/2129620885619577316) is three lines: make the account, tell the bot "sign in to google voice on your computer and use it to text", and that is it. He uses it for reminders, updates and follow-ups, and [registered the same number as the caller ID](https://x.com/RyDawg42/status/2129295531474301224), so calls and texts come from one line and his own mobile stays private.

[TheGrokBotGuide wrote it up as a thread](https://x.com/TheGrokBotGuide/status/2129546670064943505) with two habits worth copying. Save the Google login in Vault, or take over the bot's computer to sign in, and never paste the password into the chat. And test with a prompt that sets the rule up front:

> Open Google Voice on your computer and sign in with my account. Send a text from my Google Voice number to [my mobile] that says "[Test from my Bot]". Tell me when it's sent. Never text anyone else from this number unless I approve the exact message.

Then save the number in your contacts as your bot, so you know at a glance who is texting.

## Where it stops

- **US only.** The free Google Voice number needs a US setup. RyDawg42 [pointed people in Europe](https://x.com/RyDawg42/status/2129600382087450635) to Twilio, which charges per use.
- **Texts, not talk.** It texts through the browser, so it cannot hold a conversation on a Google Voice call. Calls go through the built-in calling feature instead.
- **New accounts wait.** RyDawg42 says a brand new Google account takes 90 days before it can claim a Voice number.
- **Google's rules.** [ToddRobinson314 warned](https://x.com/ToddRobinson314/status/2129388427774927127) that Google Voice does not allow automated texts. [Google's own FAQ](https://support.google.com/voice/community-guide/439163909/google-voice-standalone-starter-standard-tiers-faqs?hl=en) lists "automated message sending or automated replies" among prohibited uses, even when recipients signed up. A text to yourself now and then is one thing. A reminder service for customers is another. Todd runs his business reminders through Inkbox, a paid service, for that reason.

## Other routes

Two came up in the replies. On Android, [OahuRE_com](https://x.com/OahuRE_com/status/2129655652301848946) had the bot open Google Messages for web and pair it with his phone, so it texts from his real number. He says it took two minutes. On a Mac or with an old iPhone, the bot can send through iMessage. [Apple Mac Tools](/apple-mac-tools) sets up the command-line tools a Grok Bot needs to reach Apple apps, iMessage included.

If calling is the job rather than texting, [Call Desk](/call-desk) dials out on errands such as booking a table or chasing a bill, [Call Bot](/call-bot) sits on hold and works through phone menus with you approving every dial, and [Call Shield](/call-shield) works on cutting the spam calls coming the other way.
