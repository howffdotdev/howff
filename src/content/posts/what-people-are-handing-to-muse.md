---
title: "What people are handing to Muse: skills, a lighter browser and a 500-follower goal"
description: "Muse posts on X this week moved past first impressions to setups: a list of open-source skills, a faster browser for scraping, a growth goal turned into a daily target, and an honest comparison with Grok Bot and Gemini Agent."
pubDate: 2026-12-28
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots: []
---

Meta's Muse agent had a busy week on X. The useful posts were not rankings but specific setups people are running. Here are four worth knowing about.

## Install skills, not just prompts

[dyp2006dp](https://x.com/dyp2006dp/status/2137261609412354194) argues that how capable Muse gets depends heavily on the Skills you give it, and listed open-source projects to install. A few that stand out:

- **[muse-active-learning](https://github.com/shuo4476-ship-it/muse-active-learning):** when Muse hits a task it does not know, it searches GitHub for working approaches and saves them as reusable skills.
- **[find-skills](https://github.com/vercel-labs/skills):** lets Muse look for a missing Skill itself instead of you hunting for plugins.
- **[muse-xkit](https://github.com/Jonnyhlkw/muse-xkit):** reads public X posts, replies and profiles and searches keywords, with no API key or cookies.
- **[muse-video-prompt-skill](https://github.com/masonmosen/muse-video-prompt-skill):** prompt templates for Muse's built-in video model, including stitching longer videos from several clips.

As with any third-party skill, read what it can access before you install it.

## A lighter browser for scraping

[beautysheep1](https://x.com/beautysheep1/status/2137049333833109893) installed Lightpanda, an open-source browser written in Zig for AI agents, in Muse to scrape web pages. The appeal is that agents no longer launch a full Chrome for every page. Citing Lightpanda's own tests, the post says scraping 100 pages took headless Chrome 46 seconds and about 2GB of memory, against 5 seconds and 123MB for Lightpanda. It also outputs clean Markdown and supports MCP. Those are the project's numbers, not an independent benchmark, but the speed-up matters if your agent does a lot of web reading.

## Turn a vague goal into a daily number

[itsakashhere01](https://x.com/itsakashhere01/status/2137391040701272528) set up Muse, named it Spidey, and gave it one goal: grow from 30 to 500 verified followers and reach 500,000 verified impressions. He asked it to build the system with him, not write his posts. By morning it had a growth plan, the maths he had been avoiding (5,556 verified impressions a day), and a conclusion he did not want to hear: replies do not count, original posts do. Handing an agent a measurable goal rather than a task is a good way to test whether it will keep working on its own.

## Where Muse fits next to Grok Bot and Gemini Agent

[shaine](https://x.com/shaine/status/2136894688510505394) shared a candid comparison after a Grok Bot free trial. He found Grok Bot harder to move in and set up than Muse, and noted it does not post media to X for him. He uses Gemini Agent, included with Google Workspace, for content planning because it knows his Google apps. Muse, which he uses free, runs his personal life, and he calls it proactive and easy to move into.

He is fair about his own setup: he has not given Grok Bot a real job yet, and the trial only had his Plus allowance, which he was close to using up. His conclusion is that splitting work across agents does not slow him down because each handles something different. That matches what we keep seeing: people pick an agent per job rather than one winner.
