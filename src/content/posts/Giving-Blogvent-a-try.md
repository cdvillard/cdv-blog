---
title: Giving Blogvent a try
pubDate: 2026-12-01T22:45:39.426Z
updatedDate: 2026-12-02T06:36:38.923Z
description: 'I''m older now, is why I''m writing this.'
draft: false
---

Today's the first day of Blogvent, where bloggers strive to post one new piece of work every day in December. It also happens to be my birthday. Seeing as I haven't done much to my site since April, both reasons seem like perfect arbitrary excuses to brush the cobwebs off my blog and start putting thoughts to screen again. But I had to make some major updates to the site just to write this post.

See, a while ago, I decided I wanted a better editing experience for my [Astro](https://astro.build/)-based site, so I borrowed inspiration from Cassidy Williams' [TinaCMS setup](https://cassidoo.co/post/trying-tinacms/). It worked a treat, but my implementation used some approaches that were sound but that TinaCMS didn't officially support. That made getting to Astro 5 a bit tricky, though I managed it eventually. Then, earlier this year, Astro released v6, then v7, and then was adopted as TinaCMS's official [default starter](https://tina.io/blog/astro-is-becoming-the-default-tinacms-starter). 

Great for me, as an Astro stan! Unfortunately, I'd spent a lot of this past year immersed in learning domain knowledge for my [job](https://charlesvillard.co/blog/lets-play-ball/) and never set aside the time to properly upgrade my site. At some point, [attempts were made](https://bsky.app/profile/charlesvillard.co/post/3mobqaszdr22j), but I kept hitting a wall of dependency issues with whatever version of TinaCMS I was using. Couple that with family responsibilities, and I couldn't justify prioritizing it. 

Fast forward to today, when my attempt to log into my TinaCMS admin and write this very post was thwarted by an alert declaring my version of TinaCMS was out of date and needed to be updated before I logged in to use my blog. 

At that point, I decided enough was enough. I had to get these updates done. Mind you, Tina has every right to drop support for a dated version, and my content is all in markdown, so I can edit it in basically anything. What I couldn't abide by was the fact that I'd let the system I'd adopted for myself break. I use Tina because it lets me sign into my blog from any computer and write a post, while also letting me control my architecture and build processes. The fact that I'd let it flounder to the point that I couldn't log in anymore? No. Not okay.

I always try to keep my blog and personal code as hand-typed as possible, but seeing myself locked out got my goat enough that I turned to AI to handle the upgrade. I won't pretend to be any arbiter of AI best practices while an entire industry is still trying to figure those out, but for the curious, I prompted an agent with something like the following. I'll let y'all judge:

```
I'd like to update this blog to the latest compatible versions of Astro and TinaCMS. Create a plan to accomplish these upgrades using the smallest changes required while maintaining functionality. These changes should not affect the actual content of the blog. Changes in how content is retrieved and rendered to the page should be scrutinized. Ask me questions about any decisions that need to be made that are not part of the documentation available.
```

My agent went through my build and created a plan that captured a baseline of my website and its content, upgraded dependencies, applied fixes to certain features, and then validated everything against that original baseline. The whole process took forty minutes. And scrutinize me, it did, about my config choices, what to keep, what to refactor, what to drop, and other details.

At first, I felt like I was just giving into using AI to do work for me, which isn't a great feeling. However, a few questions in, I realized I was relearning my project and what drove certain decisions. That kind of mirror can be really helpful, and I think I want to explore this approach to AI more. I've been trying to learn [atproto](https://atproto.com/) off and on for some time now, wanting to integrate [standard.site](https://standard.site/) into my writing workflow in a way that publishes both a post to my blog and a document record to my PDS. That way, links shared on sites like BlueSky will be ready to render a preview card enhanced with publication metadata by the time I'm posting them, rather than the OpenGraph preview. This may be how I make some deeper progress.
