---
title: When and where AI can make sense
pubDate: 2026-12-21T19:38:11.465Z
updatedDate: 2026-12-21T19:54:03.692Z
description: Guess what? It doesn't involve huge feature overhauls!
draft: false
---

We're at day 21 of Blogvent, only a few more days away from one post every day for the month of December!

My [website](https://github.com/cdvillard/cdv-blog) is not all that complicated. It's built on Astro, uses TinaCMS as my content backend, and is deployed using Netlify as a statically generated website through some GitHub Actions.

So it struck me as odd when, in the wee hours of the morning while sleepily checking on my site's latest build publishing yesterday's post, I noticed a huge spike in network requests on my observability graph.

![](/Screenshot-2026-12-21-at-2.01.20-PM.png)

Like, almost 1,000 of them. Within a span of minutes.

Digging around, I found those requests were all coming from the same IP address, supposedly originating from Bulgaria, possibly from somewhere else. I say “supposedly” and “possibly” because I know just enough about networking and protocols to know they could have been sent through a VPN.

Also, I know not enough about all that to admit I mostly have no idea what I'm talking about. I'd like to get better, so I can understand and build with [atproto](https://charlesvillard.co/blog/my-excitement-and-hopes-for-atproto/), but I'm not quite there yet.

What I also know is enough about databases to be dangerous, and to know I shouldn't expose any part of them to the open web.

How does that apply to a static website? Not at all, other than that was what this particular Bulgarian IP address was in search of. All the requests sent were GET requests to endpoints probing for various database partials, backups, and primitives, in what I'm guessing was an attempt to scrape for PII or other sensitive data.

Clearly, this wasn't going to be an issue for my particular static website, but I thought it might be worth asking Netlify support staff about it. I sleepily filed a support ticket identifying the issue, and promptly went to sleep.

This morning, I was met by this friendly little message with an AI summary of my ticket:\
![](/Screenshot-2026-12-21-at-2.20.04-PM.png)

I will say, I am writing this under the assumption that this is an AI summary. I tend to scoff whenever the first contact after submitting a support request or contact form clearly comes from AI, especially when it attempts to route me to anything other than a person who can help me with my specific issue. But you know what? If it an AI summary, kudos to Netlify; I can appreciate this.

Instead of giving me generic options to links I could have found myself, my submitted request was read by an LLM, summarized, and sent back to me for clarification before being sent to a person. As someone who doesn't have the best grasp of the shared language used in the fields of networking, cybersecurity, and DevOps, I can appreciate how this levels the playing field so a support engineer and a user aren't talking past each other.

Your mind might have done a [pop shove-it](https://www.youtube.com/shorts/pzYhVOU4Auw) after reading me applaud AI given the bulk of my posts this month. Let me be clear: AI can be useful and quiet powerful. It's a tool at the end of the day. I just think that, just as I got excited for a [bucket](https://bsky.app/profile/charlesvillard.co/post/3n4xtd4f57s2c), people with a lot of capital and influence got excited for LLMs. Unlike me, who intends for my bucket to be a really good bucket, many of them decided they needed their LLMs to be marginally good everything-elses, which is where I take issue.

Here, however, is a considerately designed use of an LLM that benefits more than one user in a single exchange. I groggily typed up and submitted my support request before falling into a slumber, with the risk of sleepily introducing typos and mistakes. The request was routed to an LLM who summarized it and asked me to double-check it. I confirmed its summary was good, which then routed it to a human being.

This likely could be done with cheap models that don't cost a fortune in tokens per month. No one's time was wasted. It's an incremental feature to an existing workflow that doesn't center automation and remove the human element as much as possible.

Again, I'm assuming this is using AI. I don't know for sure, but if it is, that's the kind of AI in the wild I can abide by.
