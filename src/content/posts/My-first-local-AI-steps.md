---
title: My first local AI steps
pubDate: 2026-12-12T07:36:45.966Z
updatedDate: 2026-12-12T07:39:32.771Z
description: 'In light of recent news, I figure now''s as good a time as any.'
draft: false
---

This post marks day 11 of Blogvent, where I write one every day for the month of December.

Earlier this week, the [TRACE Act](https://www.yahoo.com/news/politics/articles/trace-act-put-kyc-open-140724835.html?guccounter=1) was introduced in the U.S. House of Representatives, a bipartisan legislative effort to verify the users who download and upload open-weight models and other AI tools sites like Hugging Face and GitHub. Seeing how this goes against the grain of open-source software, I decided now was as good a time as any to learn a little bit about using open-weight models in local .

Of course, that means understanding *what* I can currently work with given the capacity I have access to. Models need to be loaded into memory and can range from around 200MB, like the [Parakeet Ultra model used by Handy](https://charlesvillard.co/blog/sometimes-its-just-easier-to-not/), to around 100GB like DeepSeek v4. This all depends on a number of things including parameter count and quantization, a word I'm learning about that sounds made up. Basically, those refer to the number of options a model will have access to using in a response, and how big each of those options are in memory, respectively. When you hear about a model being dense, that means it's able to fit more parameters into a given amount of memory, giving it more options when crafting a response to a prompt.

At the moment, my working capacity is limited to a Macbook Air with an M4 chip, which relegates me to 32GB of Apple's unified memory. Well, it's actually more like 25GB, given the overhead necessary to run the machine in the first place. The late 2000s computer gamer in me loves that number; that's plenty of memory for World of Warcraft and League of Legends! However, that doesn't necessarily translate to local AI very well, which means I've needed to do some digging to better understand what I can use.

Tools exist to help with this, thankfully. So far in my exploration, I've been recommended:

* [CanIRun.ai](https://canirun.ai/), which can give an idea of what purpose-based models can run on certain hardware
* [LM Studio](https://lmstudio.ai/), a desktop model discovery app with a chat interface to experiment with models in,
* and [oMLX](https://omlx.ai/), a macOS inference server with model recommendation systems in-built.

I'm still exploring this space at my own pace and developing opinions, so I'll be sure to post updates for those interested in my journey as I learn.
