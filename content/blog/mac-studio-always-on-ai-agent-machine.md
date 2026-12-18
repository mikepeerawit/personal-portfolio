---
title: "Turning a Mac Studio into an always-on AI agent machine"
date: 2026-12-18
summary: "Notes from setting up a headless Mac Studio for AI agents, and why remote desktop on a 5K Studio Display took one more swap than I expected."
tags: [ai-agents, macos, remote-desktop, homelab]
draft: true
---

I've started leaning on AI agents for more and more of my work, and at some
point it stopped making sense to run them on the same laptop I use for
everything else. So last week I set up a Mac Studio as a dedicated, always-on
machine for agents, and kept my MacBook Pro as my personal computer.

This is a short write-up of what that looked like, what tripped me up, and the
small things I'd do again from day one.

## The setup

The split is simple:

- **MacBook Pro** — my day-to-day computer, connected to my Apple Studio
  Display and Magic Keyboard.
- **Mac Studio** — runs 24/7 with no display of its own. Agents run there, and
  I reach it remotely when I need to look at it or step in.

The first question was how to actually *see* the Mac Studio. The Studio
Display has a single Thunderbolt cable, so technically I could unplug it from
the MacBook and plug it into the Studio whenever I needed to. In practice,
swapping that cable every time I want to check on a job is just annoying, and
that kind of friction makes you stop checking. Remote desktop was the cleaner
path.


## The snag: 5K display, 4K remote session

My first attempt was Apple's built-in Screen Sharing. It works, but its High
Performance mode caps out at 4K.

That matters more than it sounds on a 5K Studio Display. I run the display at
the default "looks like 2560×1440" Retina layout, which is what makes text on
it look so sharp. A 4K remote session can't match that, so the Mac Studio's
desktop never looked quite right next to everything else on the screen. Fine
for a quick glance, tiring for real work.

I looked at creating a virtual display on the Mac Studio with BetterDisplay as
a workaround, but in the end I didn't need it.

## What worked: Jump Desktop

I switched to Jump Desktop — the viewer app on the MacBook Pro, and Jump
Desktop Connect on the Mac Studio. With that, the remote session came through
at the same sharp "looks like 2560×1440" Retina layout as the MacBook's own
desktop. No virtual display, no extra tweaking.

That was the moment the setup started to feel right: the Mac Studio is just a
window I can open, and it looks native.

## The boring parts that matter

A machine that runs unattended around the clock needs a little more care than
a laptop. A few things I set up early:

- **Ethernet first, Wi-Fi as backup.** A headless machine that drops off the
  network is a machine you can't reach to fix. Wired is simply more reliable,
  and Wi-Fi stays on as a fallback.
- **Turn on the macOS firewall.** A box that's always on and always reachable
  is worth the extra minute.
- **Two-factor authentication on every remote access tool.** I turned on 2FA
  for both Jump Desktop and Tailscale. If either account were compromised, it
  would be a direct path into the machine, so they deserve the same protection
  as email.

## What I'd tell myself a week ago

- Decide how you'll reach the machine **before** you set it up headless — it's
  much easier with a screen still attached.
- If you have a high-resolution display, check the remote tool's maximum
  resolution up front. "It works" and "it looks right" aren't the same thing.
- Do the network and security basics on day one, not after something goes
  wrong.

Next up, I want to write about the other half of this: how I split work
between a lightweight orchestrator agent and heavier worker agents, so the
expensive jobs land on the right tool.
