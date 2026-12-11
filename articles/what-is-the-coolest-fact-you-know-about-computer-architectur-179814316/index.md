---
# Everything between the --- lines is metadata. Delete a line to drop that
# field from the page; hide whole sections with e.g.  hide: [metadata]
# (options: metadata, notes, views, upvotes, posted, updated, added,
#  keywords, original_url, summary).
title: What is the coolest fact you know about computer architecture?
original_url: https://www.quora.com/What-is-the-coolest-fact-you-know-about-computer-architecture/answer/Emma-B-1075
posted: 2019-11-11
updated: 2026-04-27
views: 72101
upvotes: 1998
stats_as_of: 2026-12-11
added: 2026-12-11
keywords: [zilog z80, processor architecture, 4-bit ALU, databus, embedded market, bitwise arithmetic]
summary: Explains the Zilog Z80's efficient design, detailing how a narrow 4-bit ALU processes data across an 8-bit databus.
draft: false
pinned: true
hide: []
quora_answer_id: 179814316
---

I’m always fascinated by simple hacks: designs that achieve something major while keeping complexity down. More generally, I’d say I’m a sucker for elegant designs. I was actually going to talk about the [Fast inverse square root](https://en.wikipedia.org/wiki/Fast_inverse_square_root) hack, but then I remembered that this is about computer architecture.

Anyway, while this is fairly well-known at this point, I’d really like to talk about the [Zilog Z80](https://en.wikipedia.org/wiki/Zilog_Z80):

![](image-01.jpg)

Image source: [File:Zilog Z80.jpg - Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Zilog_Z80.jpg#/media/File:Zilog_Z80.jpg)<br>
The Z80 was designed as an enhanced clone of Intel’s 8080 processor (with a few incompatibilities), and was actually built by former Intel engineers. It was initially aimed at the embedded market, but saw great success in many computers and video game consoles due to its low cost. It was notably used in the Sega Master System, many CPM-based computers of the late 70s and early 80s, and most of Sinclair’s computers (such as the ZX80, ZX81 and ZX spectrum; the later QL is the exception).

Like most processors of its time, it had an 8 bit databus and a 16bit address bus. It also supported limited 16bit arithmetic for pointer manipulation.

Here’s the interesting part though: when you look at a diagram for this processor, you find out that the Z80 did not actually have an 8bit ALU. It could not perform mathematical operations on a set of operands in one go. Instead, the Z80 had a **4 bit** ALU which it re-used multiple times.

This might not be much of a surprise when you consider that many processors from the era re-used their ALU whenever they need to do pointer arithmetic, but I find it surprising here because the ALU isn’t even wide enough to accommodate the processor’s word size during normal non-pointer-related operations. *Every operation* goes through a dwarfed ALU. In fact:

![](image-02.png)

*image:* [*The Z-80 has a 4-bit ALU. Here's how it works.*](http://www.righto.com/2013/09/the-z-80-has-4-bit-alu-heres-how-it.html)

The Z80’s ALU was actually designed with an 8 bit “interface” of sorts, it just splits up the operation internally. It first does the math on the lower 4 bits, then on the upper 4 bits.

This might seem like something that would cripple performance, but here’s the thing: *it didn’t.* The Z80 designers quickly realized that memory speed would be the limiting factor here, so they figured that they had enough time between memory accesses to run data through the ALU twice.[^1] Given the low transistor count of the Z80 (only ~8500 !), only needing half of an ALU can save a lot of resources.

This might not seem like something that noteworthy, but I see it as the exact type of thing one would think of while taking a shower, which is why I love it.

[^1]: [Reading Silicon: How to Reverse Engineer Integrated Circuits](https://www.youtube.com/watch?v=aHx-XUA6f9g)

<!-- ═══ AUTHOR'S NOTES ═══ -->

