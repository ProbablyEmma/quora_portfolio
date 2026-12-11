---
# Everything between the --- lines is metadata. Delete a line to drop that
# field from the page; hide whole sections with e.g.  hide: [metadata]
# (options: metadata, notes, views, upvotes, posted, updated, added,
#  keywords, original_url, summary).
title: Why won't we create a huge CPU (In meters) to put a good amount of transistors in one big chip that can handle artificial superintelligence (ASI)? We do have the perfect environment for it (ignoring the script that makes it).
original_url: https://www.quora.com/Why-wont-we-create-a-huge-CPU-In-meters-to-put-a-good-amount-of-transistors-in-one-big-chip-that-can-handle-artificial-superintelligence-ASI-We-do-have-the-perfect-environment-for-it-ignoring-the-script-that-makes/answer/Emma-B-1075
posted: 2018-06-22
updated: 2019-09-21
views: 30516
upvotes: 440
stats_as_of: 2026-12-11
added: 2026-12-11
keywords: [silicon wafers, manufacturing yield, transistor density, signal propagation delay, wafer-scale integration, power requirements]
summary: Explains that physical limitations, including manufacturing yield, signal latency, and power consumption, prevent the creation of a single, massive integrated circuit.
draft: false
pinned: true
hide: []
quora_answer_id: 88426261
---

There are a couple very good reasons we don’t do this, and in fact, they apply to any type of IC manufacturing, not just the AI chips like google’s TPU.

**Technology and Cost :**

This is the main reason. Integrated circuits are cut from silicon wafers. These wafers are cut from near-perfect crystals of silicon. The size of the wafer is directly derived from the diameter of the crystal it came from.

![](image-01.jpg)

*image from Fujitsu*

For years, semiconductor companies have slowly increased the size of the wafers as their sales volume grew ( to cut costs ). From half-inch wafers, we’re now up to 300mm wide wafers. There was talk of producing 450mm wafers at the beginning of the decade, but it never materialized, as even Intel could not afford it (think about that for a second). We’re essentially stuck at 300mm at the moment, because as it turns out, producing a near-flawless crystal with a large diameter is very difficult. Producing a silicon ingot several meters wide is just impossible with current technology.

But lets say we could make such a wafer, what then ?

Well, there is a reason i described the crystals as **nearly** flawless. The things aren’t perfect. They have small imperfections in the crystal structure that can destroy structures built on them (transistors). Manufacturing is also imperfect, and creates defects as well.

![](image-02.png)

*image from Anandtech forums*

Essentially, what this means is that there are spots on the wafer that will kill and/or damage any chip made in that area. Ever wondered why Intel sells an i7, i5, i3 etc all based on the same chip? This is the reason. Some chips will simply not survive manufacturing or will come out damaged, meaning some sections may need to be disabled (cores, cache …). The amount of chips that come out functional from manufacturing is called the manufacturing yield (functional chips / total chips produced). The manufacturing yield is crucial to achieve market viability for a semiconductor manufacturing process. The cost of the wafer remains the same regardless of how many chips come out working, so per-chip cost is dependent on yield.

The thing is, as you increase the size of your IC, your yield decreases exponentially.This puts a practical limit on the size of an integrated circuit. A small chip will always yield better than a larger chip. A meter wide IC would have a yield of maybe one in a million, or worse. How could a company possibly hope to sell that at a reasonable price? Even if there were customers, the volume/demand would be so low that the company would NEVER recoup the costs. Most ICs today are made profitable because companies such as Nvidia or Intel sell the same chips in a wide variety of markets (for example, there is no *physical* difference between the GPU in a 5000\$ Quadro p5000 and that in a 500\$ gtx 1080, they use the same GP104 chip).

**Architectural limitations :**

In modern microprocessors, the main limiting factor for speed isn’t actually the transistors themselves. Those scale relatively well. The main limiter today is actually the wires, and their propagation delay. As you increase density, internal capacitance rises to a point where electricity can only travel at a small fraction of the speed of light. A modern 200mm² IC such as AMD’s zen-based zeppelin die has over 2km of wiring inside of it. How much wiring do you think will be in a meter-wide chip? Plus, even if you want to be fairly reasonable with clock speeds (let’s aim for 1ghz), that leaves 1ns for signals to travel per clock, which actually only lets our electrical signals travel a couple centimeters per clock, probably less (and not in a straight line, remember). Making a chip so large isn’t practical because of the amount of time it takes for signals to get from one side of the chip to the other. Latency is just too high for a monolithic design such as a CPU or GPU (cache coherence protocols would be incredibly hard to implement, not to mention memory access and how variable the latency would be depending on how far away the IMC is).

And I’m intentionally ignoring the whole many-core vs few brainiac ILP core debate here, as it’s isn’t the question , but let’s just say that exploiting that many free transistors effectively would be a challenge in its own right

**Heat and power :**

Such a chip would have an ungodly amount of transistors in it, but we’ve done nothing to make those more efficient. A transistor in a 100mm² cpu uses just as much power as an identical one in a 1m² cpu, running at the same clock speeds. It will also produce just as much heat, meaning the power requirements of such a monster would be awesome (in the biblical sense, which means terrifying). The sheer surface area would help with cooling, but you’ll still end up using dozens upon dozens (if not hundreds) of kilowatts to power it.

Plus, due to the sheer size and parasitic capacitance, if you’re not VERY careful about the layout, you could have local areas of blackout within the IC upon a sudden change in load.

There was actually an attempt at very large chips a couple decades ago (mainly for supercomputers that could afford it), with [Wafer-scale integration](https://en.wikipedia.org/wiki/Wafer-scale_integration), and it proved to be a bad idea. Those chips weren’t anywhere NEAR as large as what you’re suggesting.

The better solution to improve performance for such workloads is to build scalable systems using many small dies connected to each other, either on an MCM package or as nodes in a clustered supercomputer. It’s both cheaper and more practical, and you can rely on existing tech.

<!-- ═══ AUTHOR'S NOTES ═══ -->

