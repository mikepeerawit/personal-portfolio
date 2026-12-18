---
title: "Turning a Mac Studio into an always-on AI agent machine"
date: 2026-12-18
summary: "How I set up a headless Mac Studio to run AI agents 24/7, and why a sharp remote desktop on a 5K Studio Display took one more swap than I expected."
tags: [ai-agents, macos, remote-desktop, homelab]
draft: false
---

I've been using AI agents for more and more of my work. At some point it
stopped making sense to run them on the same laptop I use for everything else.
So last week I turned a Mac Studio into a machine that does one job: run agents,
24/7. My MacBook Pro stays my personal computer.

Here's how it went, where I got stuck, and what I'd do again from day one.

## The setup

The split is simple:

- **MacBook Pro**: my everyday computer, plugged into my Apple Studio Display
  and Magic Keyboard.
- **Mac Studio**: on all the time, with no screen of its own. The agents run
  there, and I connect to it remotely when I need to check on something.

So the first question was: how do I actually *see* the Mac Studio?

The Studio Display has a single Thunderbolt cable, so in theory I could just
move it from the MacBook to the Mac Studio whenever I needed to. To be honest,
swapping that cable every time I want to check on a job got annoying fast.
Remote desktop was the cleaner way.

## The snag: a 5K display and a 4K remote session

My first try was Apple's built-in Screen Sharing. It works, but its High
Performance mode tops out at 4K.

Why does that matter? The Studio Display is 5K, and I run it at the "looks like
2560×1440" Retina layout. That's what makes everything on it look so sharp. A
4K session can't match that, so the Mac Studio's desktop never looked as crisp
as the rest of the screen.

I was ready to try a workaround: a virtual display on the Mac Studio with
BetterDisplay. In the end I didn't need it.

## What worked: Jump Desktop

I switched to Jump Desktop: the viewer app on the MacBook Pro, and Jump Desktop
Connect on the Mac Studio. The remote session came through at the same sharp
"looks like 2560×1440" Retina layout, cleanly. No virtual display needed.

That's when the setup started to feel right. The Mac Studio is now just a
window I open, and it looks like it belongs there.

## The boring parts that matter

A machine that runs on its own around the clock needs a bit more care than a
laptop. A few things I set up:

- **Ethernet first, Wi-Fi as backup.** If a headless machine drops off the
  network, you can't reach it to fix it. A cable is more reliable, and Wi-Fi
  stays on just in case.
- **The macOS firewall, turned on.** The machine is always on and always
  reachable. It's worth the extra minute.
- **Two-factor authentication on every remote access tool.** I turned on 2FA
  for both Jump Desktop and Tailscale. Either account is a direct way into the
  machine, so it deserves the same protection as my email.

## What I'd tell myself a week ago

- If you have a high-resolution display, check the remote tool's maximum
  resolution first. "It works" and "it looks right" are not the same thing.
- Don't put up with a workflow you find annoying, like swapping a cable. Find
  the cleaner way early.
- Do the network and security basics on day one. Don't wait for something to
  go wrong.

Next, I want to write about the other half of this setup: how I split the work
between a lightweight orchestrator agent and heavier worker agents, so the big
jobs land on the right tool.
