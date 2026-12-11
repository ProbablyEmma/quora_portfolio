---
# Everything between the --- lines is metadata. Delete a line to drop that
# field from the page; hide whole sections with e.g.  hide: [metadata]
# (options: metadata, notes, views, upvotes, posted, updated, added,
#  keywords, original_url, summary).
title: What is the difference between a 64-bit system and 32-bit system? Why isn't there something like 128-bit or more?
original_url: https://www.quora.com/What-is-the-difference-between-a-64-bit-system-and-32-bit-system-Why-isnt-there-something-like-128-bit-or-more/answer/Emma-B-1075
posted: 2018-05-25
updated: 2020-03-13
views: 38287
upvotes: 138
stats_as_of: 2026-12-11
added: 2026-12-11
keywords: [alu width, data bus, address bus, virtual addressing, physical address space, bit-level parallelism (blp)]
summary: Explains that processor bit width relates to data operation size, while memory capacity is determined by the separate address bus and virtual addressing scheme.
draft: false
pinned: true
hide: []
quora_answer_id: 84829528
---

The number of bits defined this way generally refers to the width of the main ALU and integer registers. It's actually only loosely related to the amount of addressable ram.

There 2 different buses that are used when accessing ram: the data bus, which is usually the same width as the main ALU (it defines the amount of data that can be transferred to and from RAM in a single operation) and the address bus; this is what defines how many locations (how much memory) can be addressed by the microprocessor.

![](image-01.jpg)

*image source : google images (couldn’t find a single source)*

Here’s the thing though, these 2 buses are actually unrelated in terms of size. A 32 bit CPU can very much have a different size address space. This has actually been the case frequently throughout history:

- the 8 bit 6502 and z80 were capable of addressing 64K of RAM with a 16 bit address bus
- the 16 bit Intel 8086 had a 20 bit address range
- the 16/32 bit Motorola 68000 had a 24 bit address space
- the Intel PAE extension to x86 allows for 36 bits (64GB ) of physical address space on 32 bit microprocessors ( virtual addressing is still 32 bits though, enforcing a 4GB limit per process)
- The 64 bit x86–64 extension only allows for 52 bits of physical and 48 bits of virtual addressing.

I like to point this out because it’s frequently overlooked when talking about bits in the context of microprocessor. In fact, many people incorrectly assume that we need 64 bits to go around a 4GB barrier, when in fact this is just a limitation of x86’s virtual addressing scheme. Nothing stops someone from making an 8 bit CPU that can use 64GB of ram, it would just be inefficient. Similarly, if we run out of address space on a 64 bit CPU, we don’t need to move to 128 bits. We just need a larger address space.

Anyway, what **does** the amount of bits tell you? It tells you the maximum size of numbers you can deal with in a single operation. So the maximum number a 32 bit microprocessor can express is (2^32)–1, or 4 294 967 295. The maximum number a 64 bit CPU can express is (2^64)–1, or 18 446 744 073 709 551 615, which is mind-mindbogglingly huge. If we’re talking about x86 for a second here, this is what you get when moving to the 64 bit ISA:

- bigger virtual and physical address space
- bigger numbers
- more architectural registers

Anyway, here’s when i would like to introduce a concept called **bit-level parallelism ( BLP).**

Let’s use an example here: let’s say we want to add 2 integers together :

$$
568 + 27
$$

568 needs a full 10 bits to be expressed, while 27 only needs 5 .

Here’s the setup: we’re in the 1970’s and we got our hands on an 8 bit CPU. We add those 2 numbers together, but oh no! 568 doesn’t fit in 8 bits. Because of this, and because these are byte addressable systems, we tell our CPU to first add the lower bytes together, then do the same with the high order bytes, accounting for any overflow . this allows us to effectively add 2 numbers that are larger than the ALU can handle, BUT it took us 2 operations to do so.

We’re in the 1980’s now. We just got our hands on a brand new 16 bit microprocessor. We decide to add those same 2 numbers again. Because our CPU can now perform operations on 16 bit integers in one operation now, our previous addition example completes in a half the time, because we can do all the math at once. This was an effective exploitation of BLP: we made our workload faster by increasing the processor word size.

**The problem: why not keep increasing the width of our ALU ?**

So we moved on to the 1990’s and got our hands on a brand new 32 bit chip. We run the same calculations again. But oh no! We’re not seeing any speedup, and the addition still completes in one operation. And that’s the thing, adding bits will not make your workload faster anymore, and only helps IF the operands you’re using don’t fit in the main ALU. In the meantime, you just doubled transistor count and nearly doubled the amount of traces on your motherboard, at great expense.

We just established that adding bits isn’t always the solution to the problem. Now think about this: 32 bits lets you express integers up to ~4 Billion. 64 bits allows you to do so with numbers up to 18.5 **quintillion**. How often do you you use numbers that large or larger, if at all ? If you’ve ever written code, then you know most frequently used integers are relatively small (a billion at most). There can be an argument made for supporting values over 4 billion, but 18 **quintillion**?

Surely, if you happen to need such large numbers, they won’t be very common and won’t pose much of a problem if they are run in 2 cycles instead of one.

If we do decide to make a processor with a 128 bit wide ALU, then we’d be doubling the transistor count and motherboard trace count for a performance improvement in fringe workloads.

<!-- ═══ AUTHOR'S NOTES ═══ -->

