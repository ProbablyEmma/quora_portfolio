---
# Everything between the --- lines is metadata. Delete a line to drop that
# field from the page; hide whole sections with e.g.  hide: [metadata]
# (options: metadata, notes, views, upvotes, posted, updated, added,
#  keywords, original_url, summary).
title: Why is it so hard to make CPU?
original_url: https://www.quora.com/Why-is-it-so-hard-to-make-CPU/answer/Emma-B-1075
posted: 2019-05-23
views: 117927
upvotes: 911
stats_as_of: 2026-12-11
added: 2026-12-11
keywords: [cpu design, fpgas, transistor count, microprocessors, silicon fabrication, architectural complexity]
summary: Explains that modern CPU development is challenging primarily due to increased scale and architectural complexity, requiring billions of transistors and rigorous verification.
draft: false
pinned: false
hide: []
quora_answer_id: 143031908
---

Making a CPU isn’t hard on its own. Many university students in CS have designed simple CPUs before. Heck, that’s what I’m aiming for as well.

With the advent of FPGAs especially, designing a CPU is actually quite accessible, assuming you have the know-how.

However, the CPUs you might build at school or as a hobby project aren’t very complex: they can’t be due to time and budgetary constraints. You’ll typically build something similar to what would have been around during the 70s and 80s. These chips are slow, scalar and generally don’t have virtual memory support, so they can’t do much.

Modern CPUs made by ARM/Intel/AMD etc are very different beasts altogether. Not necessarily because the concepts are much more complicated, but because complexity is substantially higher: processors from the 70s might have a couple thousand transistors, while modern ones have billions of them.

More complex circuitry means you need more manpower to design a piece of hardware. That larger piece of hardware needs more thorough verification due to its increased complexity. As nodes progress, mapping this hardware to silicon also becomes increasingly difficult to do well. And companies like Intel also need to worry about selling their hardware and keeping up with competition, which isn’t necessarily something you need to worry about when designing a CPU for fun or for school.

If anything, most of the difficulty of designing modern processors simply comes down to scale.

Think about it:

This…[^1]

![](image-01.jpg)

…is probably a lot easier to design and build compared to this:[^2]

![](image-02.jpg)

[^1]: [Chester’s Old Stone Bridge](https://cch.novascotia.ca/stories/chesters-old-stone-bridge)
[^2]: [10 longest bridges to drive across](https://eu.usatoday.com/story/travel/destinations/2013/04/28/10-longest-bridges-to-drive-across/2118739/)

<!-- ═════════════════════════ AUTHOR'S NOTES ═════════════════════════
     Everything below this comment appears in the "Author's notes" box.
     Leave it empty (or delete this comment and everything after it) to hide the box.
-->

