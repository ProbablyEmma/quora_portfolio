---
# Everything between the --- lines is metadata. Delete a line to drop that
# field from the page; hide whole sections with e.g.  hide: [metadata]
# (options: metadata, notes, views, upvotes, posted, updated, added,
#  keywords, original_url, summary).
title: What are AVX instructions in CPU?
original_url: https://www.quora.com/What-are-AVX-instructions-in-CPU/answer/Emma-B-1075
posted: 2019-03-01
views: 64931
upvotes: 37
stats_as_of: 2026-12-11
added: 2026-12-11
keywords: [avx, x86 vector extensions, simd, scalar processing, sse, vector register size]
summary: Explains that AVX is an x86 vector extension enabling SIMD operations, which vastly improves computation over traditional scalar processing.
draft: false
pinned: false
hide: []
quora_answer_id: 125304839
---

AVX is the name of one of many x86 vector extensions from Intel. It's been in use since the sandy bridge/bulldozer series of CPUs from Intel and AND respectively.

What is a vector extension?

Traditional CPU architecture (scalar processing) operates on a model called SISD: single instruction, single data. You have a processor core which operates on instructions sequentially, each operating on a single set of operands at a time.

This works well for most types of workloads, but it's generally ill-suited to some types of compute intensive workloads. Consider photo editing for example: if i wanted to double the brightness of an image, I'd have to double the brightness of an image pixel by pixel, which is slow. Each pixel is actually independent of others, meaning there's potential for massive parallelism: given enough compute ressources and the right architecture, one could theoretically do all that work in a single operation.

Enter vector processors: these operate on a model called SIMD. Instead of operating on a single element one by one, a vector processor concatenates many data elements into one large element (typically 256 bits or more), then performs operations on that. The result being that a vector processor can do work on many data elements in a single operation, when it would take several operations for a traditional processor to do so.

![](image-01.jpg)

[Basics of SIMD Programming](http://ftp.riken.go.jp/pub/Linux/kernel/people/geoff/cell/ps3-linux-docs/CellProgrammingTutorial/BasicsOfSIMDProgramming.html)

Traditional CPU architectures such as X86 were obviously not designed for SIMD operation. Over the years, Intel has continually added extensions to the x86 ISA to enhance it's functionality, and SIMD extensions were some of the earliest to appear.

It started with MMX on the Pentium, but that had pretty glaring limitations. Later on, Intel added the SSE instruction set extension, which removed some of these limitations. They further iterated on SSE in the coming decade, until they eventually introduced AVX.

AVX introduced some pretty significant improvements over its predecessor, SSE4.x

The vector register size was increased from 128bit to 256 bit, doubling potential throughput. Instructions went from the traditional 2 operand format (a = a+ b) to a 3 operand format ( a = b + c), improving flexibility. Alignement rules were also relaxed.

<!-- ═════════════════════════ AUTHOR'S NOTES ═════════════════════════
     Everything below this comment appears in the "Author's notes" box.
     Leave it empty (or delete this comment and everything after it) to hide the box.
-->

