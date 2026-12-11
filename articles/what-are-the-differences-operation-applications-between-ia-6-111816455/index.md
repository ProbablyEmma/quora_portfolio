---
# Everything between the --- lines is metadata. Delete a line to drop that
# field from the page; hide whole sections with e.g.  hide: [metadata]
# (options: metadata, notes, views, upvotes, posted, updated, added,
#  keywords, original_url, summary).
title: What are the differences (operation, applications) between IA-64 and x86-64 architectures?
original_url: https://www.quora.com/What-are-the-differences-operation-applications-between-IA-64-and-x86-64-architectures/answer/Emma-B-1075
posted: 2018-12-10
updated: 2019-02-17
views: 33052
upvotes: 435
stats_as_of: 2026-10-01
added: 2026-10-01
keywords: [ia64, x86-64, epic, vliw, superscalar processing, instruction set architecture]
summary: The answer contrasts IA-64's Explicitly Parallel Instruction Computing (EPIC) design with x86-64's backward-compatible ISA extension.
draft: false
pinned: false
hide: []
quora_answer_id: 111816455
---

In the mid to late 90s, Intel had a problem. It needed a new 64-bit architecture to compete in the 64-bit computing era, spearheaded by the DEC Alpha processors. But this itself wasn't the problem.

Processors at the time were about to hit a wall. Power and clock speeds were soaring. Processors were getting more and more complex, in an effort to squeeze every possible ounce of ILP. In less than 10 years, we had gone from fairly simple 32-bit CISC designs, like the 386 and 68k series, to massive processor cores with huge caches, out-of-order execution, and superscalar processing.

![](image-01.gif)

Image from [Index of /main-images/die](http://www.happytrees.org/main-images/die/)

*This is an image of the MIPS R10000 processor core.*

The dominant question being “How much longer?” As mentioned, architectures were getting quite complex, reaching diminishing returns. Some started to question whether or not the industry as a whole could keep on building wider and more complex processor cores to improve performance.

Intel wanted a new 64-bit architecture to replace their old x86 ISA. They had tried (and failed) to kill x86 before, but this transition was a great time to do so, hopefully for good.

Why did Intel want to kill X86? As mentioned, many people doubted that we could go out and keep building wider and wider superscalar processors. Intel bet that a paradigm shift was needed: a new architecture meant for the new millennium, free of any 1970s baggage. Switching architectures also killed two birds with one stone, as far as Intel was concerned: they had lost control of X86. Vendors like AMD and Cyrix were making chips on their architecture. Intel wanted sole ownership of their ISA, and killing x86 was one way to achieve that goal.

Their solution was called Itanium. It would be a brand new, 64-bit architecture designed in collaboration with HP, called IA64. It would work in a fundamentally different way than contemporary architectures as well: instead of a traditional superscalar architecture, Intel’s design was called EPIC (Explicitly Parallel Instruction Computing). Behind the fancy name was pretty much a clustered VLIW, however.

The whole philosophy behind VLIW was to move as much functionality as possible to software. All instruction re-ordering and code optimization is done by the compiler. Interlocks are removed and the pipeline is exposed to the compiler. This can work quite well in some cases: DSPs and GPUs are well suited to a VLIW setup.

However, they don’t work that well in traditional desktop architectures, because not much parallelism is typically available at compile time.

To counteract this, Intel designed their architecture with features that would enable it to recoup some of the advantages of superscalar processors. Some of these features were not necessarily proven either.

The VLIW bundles were split into chunks, with dependency checking within those chunks. They had a rotating register file to do in-hardware loop unrolling. They implemented extensive predication to remove some of the branches. They added speculation. Notice a trend?

Intel originally designed Itanium to reduce complexity, allowing for more performance through higher efficiency. But they then added a lot of complexity *back in* while trying to make it behave more like an out-of-order superscalar. In the end, they got most of the drawbacks of VLIW, with none of the advantages. The extra registers did help, though.

Itanium was originally slated to appear sometime in 1998, but delays started cropping up. The chip was delayed, coming out in 2001. When Itanium came out, it was slow, expensive, and incompatible. The fastest variants were only running at 800MHz, whereas their own desktop chips were already nearing in excess of 2GHz (albeit on the admittedly poor Netburst architecture).

Intel sought to rectify this, releasing the updated Itanium 2 in 2002 through 2004. Many of the original Itanium’s problems were fixed, and the new chip now ran up to ~1.6GHz. Overall, though, the architecture still received a resounding *meh. S*oftware compatibility was still a major sticking point. The IA64 wasn’t off to a good start.

This is where AMD comes in.

AMD, being a high-performance processor designer and manufacturer, also needed a 64-bit processor architecture to compete. However, the company didn’t want to create a brand new architecture. Being a relatively small company compared to Intel, releasing a new incompatible chip would be suicide, as far as they were concerned. The decision was made early on to extend the x86 architecture for the 64 bit era.

Their solution was x86–64, an extension to the x86 instruction set, adding 64-bit registers, larger address spaces, and more registers (something which was sorely needed) to the old ISA. All processors with this extension would be fully compatible with older x86 applications; all new 64-bit circuitry would essentially be disabled when in 32-bit mode.

Their first processor to sport this extension was the original Opteron, based on their K8 micro-architecture. This processor was then adapted for consumer use, taking the form of the Athlon 64, released in 2003, using their codename Hammer Core.

In a way, you could say that AMD ultimately proved Intel wrong: they *did* build those faster superscalar processors after all. The compatibility with existing code ensured its success.

The unfortunate reality is that most code outlives the systems it was written for. Some code even outlives its creators. That’s why there’s still 1960s-era COBOL and FORTRAN that needs maintaining. People write code which is never replaced. People just want faster computers; rewriting software is expensive and inconvenient. Sweeping concerns under the rug and turning a blind eye is just easier.

**That** is why x86–64 has succeeded when Itanium did not. **That** is why X86 is still with us today. **That** is why we still have remnants of space-age code in our modern devices.

<!-- ═════════════════════════ AUTHOR'S NOTES ═════════════════════════
     Everything below this comment appears in the "Author's notes" box.
     Leave it empty (or delete this comment and everything after it) to hide the box.
-->

