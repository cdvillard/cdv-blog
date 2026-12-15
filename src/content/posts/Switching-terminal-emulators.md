---
title: Switching terminal emulators
pubDate: 2026-12-15T06:13:05.698Z
updatedDate: 2026-12-15T06:13:18.554Z
description: 'Sometimes, I just want a blank window and a cursor.'
draft: false
---

It's Day 15 of Blogvent! We're halfway through a post a day for December.

The earliest experience I can remember of working on web development in a terminal was when I tried out a task-runner called [Grunt](https://gruntjs.com/), one of the early build tools that proceeded the likes of Webpack, Turbo, and Vite.

It felt so drastically different and uncomfortable at first, going from visual UI to just text, sometimes not even receiving any feedback that a task was complete. With only a `$` at the beginning of each line for company, I would constantly spam `pwd` to make sure my `cd` commands into other folders actually worked.

Eventually, I learned about [oh-my-zsh through Wes Bos](https://wesbos.com/command-line-video-tutorials), and basically cribbed his custom theme almost line for line. It presented exactly the kind of information I wanted to be able to see immediately after writing any command in the terminal. I knew where I was in the system, got immediate feedback on whether or not something worked, and could see what branch I was in. It was everything I could ask for.

What always bothered me about the traditional terminal, though, was the need to navigate everything with your keys. I could see the error in my command and would reflexively try to point my cursor and click on the exact character I needed to fix, but to no avail. I would have to either hold the back button or figure out the right key combination that would allow me to jump to that position. That's not even getting into vim or emacs.

That was why I always appreciated projects like [Hyper](https://hyper.is/), and eventually [Warp](https://www.warp.dev/). They were great terminal emulators that also conveniently let you treat your terminal like a text field. l could finally click where I wanted to position my cursor, or even just hold Ctrl+Shift and the left arrow to jump words, and just fix the error!

I enjoyed using these tools at the time because they not only had features that fit how I wanted to work, but I had control over how I wanted to use them. I could theme them, add my own bindings, just enough for me to have better control with great defaults. It was a working surface I could control.

Which is why I'm reticent to keep using some of these tools.

As much as I enjoyed Warp, it's… changed. What was once supposed to be an innovation on the command-line terminal has taken on a new identity as a tool for building AI software factories across organizations. I don't blame them for this pivot, but it's now centered around an account-based experience that's given me less control over a work surface that I need to rely on.

Some alternatives have popped up on my radar recently. A few of the more promising ones include [Ghostty](https://ghostty.org/), [wezterm](https://wezterm.org/index.html), and [kitty](https://sw.kovidgoyal.net/kitty/). The creator of Ghosty actually even made another terminal called [Rex](https://www.superlogical.com/rex). It's interesting in concept, but again, it's yet another surface that deeply integrates with AI agents.

Nothing against the use of AI tools, by any means. Heck, I even use some! I simply want at least one digital working surface that I have control over. Perhaps even one that will let me opt into AI on my own terms, without it being the core feature sold to me with each update.

I'm still in the early stages of exploring these options, with the goal of settling on one by next year that gives me as much control as possible without flaunting AI capabilities at me whenever I want to change a directory.
