---
title: "Grok Bot in 3D: Blender, Forma and a printer that waits for a yes"
description: "3D work kept turning up in Grok Bot posts this week: Blender driven over MCP, a new agent-first modeller called Forma, a remote render scene built without opening the editor, and printed parts that only print after a yes."
pubDate: 2026-12-09
category: Agent Use Cases
featured: false
author: Nikola Babic
relatedBots: []
---

This week several people on X showed Grok Bot building, editing and rendering real scenes, and a few sent the result to a printer. Here is what they used and where the rough edges are.

## Blender over MCP

The post that started it was [0x_rody's mechanical snake](https://x.com/0x_rody/status/2130289726154236055), which he says Grok Bot rendered "from one prompt", with ten free repos doing "the heavy lifting". First on his list is Blender MCP: "Grok Bot drives Blender for you: models, materials, lights." The rest of the list covers single-photo models (Hunyuan3D-2, TripoSR, TRELLIS), browser 3D (Three.js, React Three Fiber, drei), photo scans (Meshroom, gsplat) and Remotion for turning a scene into an MP4.

[kunal_twts](https://x.com/kunal_twts/status/2130248101885850043) chained some of the same pieces: an image model, TripoSR, Blender and Three.js gave him "a hover racer you can fly, from one text prompt". He says the 3D step "ran on a plain cpu in under a minute".

## Forma, a modeller built for agents

The newer name is Forma, a headless rewrite of Blender aimed at agents. [alucardiox](https://x.com/alucardiox/status/2129927704636006566) runs it as one of ten skills in Grok Bot and points to its README benchmark: "5.25x fewer tokens than doing the same job in Blender Python." He also flags the catch: "Forma is 5 days old and GPL-3.0."

[0x_rody followed up](https://x.com/0x_rody/status/2130364465551905044) with the startup figures he posted from the project: Blender at 953 MB on disk, 223 MB RAM and 1,306 ms to launch, against Forma at under 2 MB, 6 to 14 MB RAM and about 15 ms. His setup is one MCP entry (`npx -y -p forma-3d forma-3d-mcp`), which gives the agent four tools: eval, inspect, tx and export. We have not run these numbers ourselves, so treat them as the project's claims.

## A remote scene you never open

[MaxGaniyev](https://x.com/MaxGaniyev/status/2130418212084875452) asked Grok Bot to connect to Packshot's remote MCP server and build a scene showing off its OpenPBR materials. His summary: he "never opened the editor", the scene "was built, edited, and rendered directly in chat" on a cloud RTX 5090, Grok Bot "generated all the needed textures" and pulled some materials straight from the Packshot library. Because the bot runs on its own cloud computer, a hosted MCP server like this needs nothing installed on your side.

## From model to printer

The most practical posts were about printing.

- [tpresnell](https://x.com/tpresnell/status/2129694715323035788) gave his main bot "the model numbers of every appliance and electronic device in my house". When a plastic foot on his washer broke, the bot "modeled the part as an STL file and sent it straight to my 3D printer."
- [MGCadenhead](https://x.com/MGCadenhead/status/2129626182870028738) has a CAD bot that takes an STL, "adds grooves, pegs, and vents, dials in tolerances and wall thickness, repairs the mesh", and returns a print-ready 3MF with preview renders and orientation notes. "Every version saved as a new file, so nothing gets overwritten."
- [BitsbyBrandon](https://x.com/BitsbyBrandon/status/2130151840809717888) started with a keychain: the bot "taught me about openscad" and wrote the code for his printer.
- [kamilbanc](https://x.com/kamilbanc/status/2129958565913723100) uses it to design prints with his kids as part of homeschool, with one rule: "nothing prints till i say yes".

## Where it still falls short

The replies were fair. Under the snake post, [UltrazvukStudio](https://x.com/UltrazvukStudio/status/2130351927359930853) said Blender MCP is the one to try first, "though I'd want to see it fix one joint on the snake without changing the rest". And [madebyoliver](https://x.com/madebyoliver/status/2130304009143570725) made the same point about a different demo: "One-shot generation is the demo; the value is in the loop where you feed details and it keeps the geometry consistent."

## Where to start

If you already have Blender, add Blender MCP and ask for one small edit to an existing file before you ask for a whole scene. If you do not, Forma is the lighter thing to try, with its licence and age in mind. If a printer is involved, copy MGCadenhead and kamilbanc: save every version as a new file, and make the bot wait for your yes before anything prints.
