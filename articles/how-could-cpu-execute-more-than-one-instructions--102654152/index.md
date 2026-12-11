---
# Everything between the --- lines is metadata. Delete a line to drop that
# field from the page; hide whole sections with e.g.  hide: [metadata]
# (options: metadata, notes, views, upvotes, posted, updated, added,
#  keywords, original_url, summary).
title: How could CPU execute more than one instructions?
original_url: https://www.quora.com/How-could-CPU-execute-more-than-one-instructions/answer/Emma-B-1075
posted: 2018-10-05
updated: 2026-04-27
views: 10870
upvotes: 18
stats_as_of: 2026-12-11
added: 2026-12-11
keywords: [pipelining, superscalar processors, simultaneous multi-threading (smt), instruction-level parallelism, thread-level parallelism, datapath]
summary: Explains how modern CPUs achieve high throughput by utilizing techniques like pipelining, superscalar design, and SMT to execute multiple instructions concurrently.
draft: false
pinned: false
hide: []
quora_answer_id: 102654152
---

I assume you mean “**can a CPU execute multiple instructions simultaneously**”, given that programs are generally composed of more than 1 instruction.

There are techniques modern CPUs use to extract parallelism within code to execute multiple instructions at once. These techniques have allowed us to build processors far beyond the capabilities of old 1970’s era processors, and in fact considerably faster than the clock speed bump alone would suggest .

The question here is “how can a CPU execute more than one instruction at once, and potentially multiple instructions per clock cycle?”.

In the old, archaic times known as the 70s, processors weren't very fast. They ran at low clock speeds, took multiple clock cycles per instruction, and could only start fetching an instruction once the previous one has fully completed, *ie* only one processor instruction in the pipeline at any given time (no overlapping of instructions).

These processors are slow. They are simple and thus can be built on the tech available at the time, but that’s about the only benefit .

If we want to go faster, we’ll need to increase our clock rate and our IPC/CPI.

So how can we do it?

Well for starters, we can use pipelining.

Assume for a moment that a CPU is just a pipe through which instructions flow. Instructions enter the pipe, and the result comes out the end. This is called the datapath.

The problem here is that while this works just fine, it’s not great for hardware utilization. When we use the ALU, that means our fetch unit, memory subsystem etc remain idle and are essentially wasting time, thus performance. Pipelining consists of breaking down the CPU’s datapath into multiple different sections, by inserting flipflops between different sections. These sections are called stages.

When an instruction reaches the end of a stage into the next one, we can now fetch a new instruction while the current one goes to the ALU or whatever. These stages are also shorter, enabling you to run your clock faster.

Do note that pipelining doesn’t actually speed up individual instructions. While each stage is shorter than before, there are also more of them. This means that an individual instruction will take the same amount of time (if not more) to get from one end to the other of the datapath. But in theory, you’re still retiring an instruction every cycle, meaning throughput goes up. Your CPU now has multiple instructions running through it at various stages of execution (fetch, decode, execute, memory writeback) .

![](image-01.png)

[How Pipelining Improves CPU Performance - Stack Pointer](https://stackpointer.io/hardware/how-pipelining-improves-cpu-performance/113/)

Pipelined processors are more complex however, requiring more circuitry to be effective. But a simple pipelined CPU fundamentally only has a single instruction per stage: it can only fetch, decode, execute, and write-back one instruction per cycle.

What if i want to go faster than that? What if i want to execute 2 instructions at once?

Well, you can start building what’s known as a superscalar processors. In a superscalar processor, some elements of the datapath are doubled up, such as the decoders, register file ports, control circuitry and sometimes the ALUs. In a perfect world with perfect code, this would mean consistent execution of 2 instructions every cycle.

![](image-02.png)

*image CC BY-SA 3.0,* [*File:Fivestagespipeline.png - Wikimedia Commons*](https://commons.wikimedia.org/w/index.php?curid=140179)

But in practice, this doesn’t happen. There are data dependencies and various hazards that mean you might end up with less than ideal utilization of those extra resources. In a worst case scenario, a superscalar might not perform any better than the simple scalar processor we talked about before.

How do you fill these gaps? Well, there are ways to do so. Modern processors re-order instructions on the fly in an attempt to fill these execution slots.

But arguably more relevant to the question you asked, let’s talk about simultaneous multi-threading, or SMT.

SMT is a hardware technique for filling up free execution resources. The idea itself isn’t new, but modern implementations of it can be found in Intel’s Hyper-threading tech, or AMD’s unnamed implementation.

Basically, when there are free resources available, the processor will attempt to find instructions from an alternate thread to schedule instead. This can result in fairly decent performance boosts.

![](image-03.jpg)

I should mention that unlike superscalar processors and pipelining, SMT tries to take advantage of Thread-level parallelism. The former 2 take advantage of Instruction-level parallelism instead. Do note that all these techniques are often combined.

Also, if you consider a CPU to be more than one core, you can also think of multi-core processors as CPUs capable of executing multiple instructions at once.

<!-- ═════════════════════════ AUTHOR'S NOTES ═════════════════════════
     Everything below this comment appears in the "Author's notes" box.
     Leave it empty (or delete this comment and everything after it) to hide the box.
-->

