---
# Everything between the --- lines is metadata. Delete a line to drop that
# field from the page; hide whole sections with e.g.  hide: [metadata]
# (options: metadata, notes, views, upvotes, posted, updated, added,
#  keywords, original_url, summary).
title: Why do CPUs need a clock? Why can’t they just do things “as fast as possible” without worrying about how fast they are doing it?
original_url: https://www.quora.com/Why-do-CPUs-need-a-clock-Why-can-t-they-just-do-things-as-fast-as-possible-without-worrying-about-how-fast-they-are-doing-it/answer/Emma-B-1075
posted: 2022-08-10
updated: 2026-04-27
views: 69786
upvotes: 672
stats_as_of: 2026-10-28
added: 2026-10-28
keywords: [Computer Science, Clock Frequency, Computer Hardware Parts, Processors, CPU Speed, Central Processing Units, Computer Architecture, Computer Hardware]
summary:
draft: false
pinned: true
hide: []
quora_answer_id: 375531374
---

They don't, strictly speaking. It just makes things easier.

Ever heard about those old-fashioned river locks?

![](image-01.jpg)

(Image By .@Photnart. (talk). The original uploader was Photnart at English Wikipedia. - Transferred from en.wikipedia to Commons by Jay8g using CommonsHelper.(Original text: I (.@Photnart. (talk)) created this work entirely by myself.), Public Domain, [File:HeidelbergLock2.jpg - Wikimedia Commons](https://commons.wikimedia.org/w/index.php?curid=17660389))

They're essentially just elevators for boats. You can both pump water in or out of the lock and open the doors on either side. Properly operated, it allows your boat to clear a gap of a few meters. I'd really recommend watching a video about their operation.

Traversing a lock is done in steps: first you match the internal water level with the side you're on, then you open the door on your side. You then enter into the lock, close the door, and either raise or drop the internal water level to match the other side of the lock. You then open the door and leave the lock on the other side.

This all takes time, and depending on the lock, its state and a myriad of other factors, it might take more or less of it.

That's all good, but what happens if you have **many** locks back to back?

![](image-02.jpg)

(Image via <https://www.britannica.com/technology/canal-waterway/Locks>)

And what happens if you have a constant stream of boats wanting to go from one end to the other?

Two boats cannot be in one lock at a time. You must wait for the next lock to be clear before a new boat can enter. The question here is the following: how do you ensure proper traffic control, avoiding collisions without throwing throughput out the window?

The “clocked" version of this problem boils down to the following: you *know* that it only takes so much time for a boat to clear a lock, even in the worst possible case. Call it 10 minutes for example's sake.

To ensure good throughput, you'll let all the boats move in lockstep every 10 minutes. Every 10 minutes exactly, each boat will move to the next lock simultaneously. This ensures that even the slowest boat will have cleared the lock, so there won't be any collisions. Simple, although it may not necessarily guarantee the best throughput as you pointed out. Crucially though, it's effectively “blind": you don't need to keep track of where boats are in the system if you give them sufficient time between steps.

The “clock-less" version of the problem involves each boat signaling the one(s) before it once it's cleared a lock, which it will only be able to do once the lock in front of it has also been cleared. You might also imagine a system where each lock houses a “traffic control" person who can see adjacent locks and instructs boats on when to enter and exit the lock.

On the face of it, this second system trades simplicity for throughput. It's already pretty apparent that the asynchronous version requires a massively more complex control system to function. Maybe it'll be faster, but there's a cost to it.

---

Back to CPUs for a bit: there have been designs for asynchronous (clockless) CPUs before. A simple Google search will return many hits on the subject, mainly in the form of research papers.

Usually, such designs promise increased performance and efficiency compared to synchronous (clocked) designs. However, to my knowledge the success of these designs has been limited. I don't think there have been more than a handful of low-power processors built using such a design.

Part of the problem is the increased complexity inherent to such a design: instead of having a clock signal which you propagate around, you need inter-stage interlocks between pipeline stages to control the flow of information through the processor. There's a lot more to keep track of, meaning more wires, more transistors, and more complexity.

To my knowledge too, it wouldn't necessarily help all that much: for one, throughput is **not** the limiting factor when it comes to modern processor performance. Actually *feeding* work to the machine (“feeding the beast") is, as most high-performance chips spend most of their time idling.

Additionally, modern designs use dynamic logic to save power and area compared to static logic. Dynamic logic essentially requires a “clock" to refresh it's cells regularly. I'm not saying you couldn't build an asynchronous design with dynamic logic, but it might pose additional constraints and eat into any potential benefits of the design type.

But I'd simply argue: Intel and AMD (and others) are constantly implementing new somewhat-experimental tricks to get more performance or efficiency from their designs. I'd imagine they probably considered a clockless CPU before, and rejected the idea.

<!-- ═══ AUTHOR'S NOTES ═══ -->

