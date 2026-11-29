---
title: "I Built Two Production Apps Without Touching a Keyboard"
seoTitle: "I Built Two Production Apps Without Touching a Keyboard | Prishan Fernando"
description: "Two production apps with databases, data migration, and custom domains — built and deployed on Cloudflare entirely by voice on a Muse call."
date: "2026-11-29"
excerpt: "This morning I built and shipped two real web apps — with databases, user data, and custom domains — without writing a single line of code or typing a single command. I just talked."
tags: ["AI", "Software Development"]
published: true
---

# I Built Two Production Apps Without Touching a Keyboard

*How a Sunday morning voice call with Muse took two ideas from "wouldn't it be nice" to live on my own domain — databases, data migration, and all.*

---

## The short version

This morning I built and shipped two real web apps — with databases, user data, and custom domains — without writing a single line of code or typing a single command.

I just talked.

Both apps are live now on my own domain:

- **Speaking Practice** — [speakingpractice.prishanfernando.com](https://speakingpractice.prishanfernando.com/)
- **Video Library** — [videolibrary.prishanfernando.com](https://videolibrary.prishanfernando.com/)

Here's how it happened, and why I think the way we build software just changed.

---

## It started with a problem I actually had

I want to speak better — more clearly, more concisely, at work, in interviews, in conversation. I'd been collecting videos about it, starting with Vinh Giang's random-word exercise, and I wanted a place to keep them, plus a daily practice program to actually do the work.

So I described it out loud on a Muse call. A library of videos, frameworks I could refer back to, a 14-day random-word program with a timer, and a log of my practice sessions. Muse built it: the Speaking Practice app, with the library, a frameworks collection, tongue twisters, and the practice program with streaks.

That was earlier in the week. This Sunday morning I came back with a second idea, a general version of the same need: a library for *every* useful video I watch — YouTube or anywhere else. Paste a link, it fills in the title and thumbnail, tag it by category, find it again later. Same look and feel as the Speaking Practice app.

About an hour after I described it, the Video Library was live.

## Then I asked the question that mattered

The apps worked, but they lived inside Muse. I wanted them on my own domain, on real infrastructure, with real databases — something I could actually use every day and trust with my data.

So I asked: can you deploy these to Cloudflare?

What followed was the part that genuinely surprised me. Muse connected to my Cloudflare account, set up a database for each app, ported the code to run as a Cloudflare Worker, moved all my existing data over — every practice session, every framework, every saved video — and wired each app to its own subdomain.

When I asked for the Speaking Practice app to go on `speakingpractice.prishanfernando.com`, and the Video Library on `videolibrary.prishanfernando.com`, that's exactly where they went.

Nothing was lost in the move. My 36 practice sessions came across with their notes intact. The video library carried over with its categories. And before calling either one done, Muse tested the full loop on the live site — adding a video, seeing it appear, deleting it — so I knew the database actually worked, not just the homepage.

## What it felt like

The strangest part wasn't the speed. It was the shape of the work.

I never opened an editor. I never ran a command. I never read an error message. My entire job was the part only I can do: knowing what I wanted, answering a clarifying question or two, and saying "yes, that one" when there was a choice to make — like which subdomain, or whether to move the data over.

Everything else — the code, the database schema, the deployment, the DNS records, the verification — happened on the other side of the conversation, while I just kept talking.

There were moments it was honest with me, too. At one point the database was ready but the app upload wasn't, and it said so plainly instead of calling it done. That's the part that builds trust: an assistant that tells you what's actually finished and what isn't.

## What I think this means

I've been doing app development all my life. I've built software the old way — teams, tickets, sprints, deploys — for as long as I can remember. This is the first time I've experimented with building in a completely new way: no editor, no terminal, just a voice call.

And honestly, it surprised me. Not just that it worked, but how good the outcome was. Two production apps, with databases and data migration, live on my own domain — from a conversation. I expected a demo, a toy, something I'd have to rebuild properly later. What I got was software I actually use, with my real data in it.

Here's the part I want to be clear about, because I think it's the part people get wrong about this: it wasn't hands-off. I didn't just describe something vague and walk away. I guided and directed Muse the whole way — which app, which subdomain, what to carry over, what "done" actually meant. Every decision that mattered was mine. The difference is that my direction was the work now, instead of the typing.

The bottleneck was never really ideas. It was the distance between having an idea and having working software. That distance just collapsed. The constraint now isn't "can this be built" — it's "do I know what I want well enough to describe it."

If you've got an idea you've been sitting on — a tool for yourself, a tracker, a library, a small business — try describing it out loud. Stay in the driver's seat, direct it the way you'd direct a developer sitting next to you, and see how far one conversation goes. I did, and I'm still a little surprised by where it ended up.

---

*Both apps are live now — [Speaking Practice](https://speakingpractice.prishanfernando.com/) and [Video Library](https://videolibrary.prishanfernando.com/) — built with Muse, deployed on Cloudflare Workers + D1, entirely by voice.*
