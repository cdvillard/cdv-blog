---
title: Frustrations
pubDate: 2026-12-18T06:57:50.357Z
updatedDate: 2026-12-18T07:16:15.299Z
description: Things breaking is never fun.
draft: false
---

Day 17 of Blogvent. One post a month through December. You know the drill, moving on.

I'm rushing this one out because a bug kept me from logging in. It's frustrating. I'm frustrated.

I use TinaCMS. It's great. They do good work. I can host the admin myself, log in from any computer, and post a blog.

Except for apparently tonight, because I got this error:![A splash error message for a TinaCloud backend stating "This site address isn't allowed. TinaCloud can't sign you in from https://charlesvillard.co because that address isn't in this project's Site URLs. Does your team own this address? Ask a project admin to add it to Site URLs on the project's Configuration page in TinaCloud, then sign in again. If not, don't add it. A site in that list can receive sign-in access for this project's editors."](/Screenshot-2026-12-18-at-12.49.22-AM.png)

Again, I reiterate, TinaCMS is great. I last configured this site two years ago. It's been solid. Reliable. Logging in has never been an issue.

Tonight was the exception. Strange. I did some experimenting.

When you self-host the TinaCMS admin, you configure site addresses to tell TinaCloud where admins can log in from. The addresses can be URL strings or glob patterns. 

Sites might be configured with glob patterns to let admins to log in from any page. I had several configured, including a `https://*charlesvillard.co` pattern as a catch-all just in case.

That worked until tonight. I freaked out a bit, and started investigating. I checked my DNS, inspected my network, and watched for console errors as I tried to figure out why this was happening.

Then, I dropped the asterisk. Problem solved.

At least, for me, for now. I've filed an [issue](https://github.com/tinacms/tinacms/issues/8190) in case this is wider spread, though I hope it's not. 
