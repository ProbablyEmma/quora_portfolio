---
# Everything between the --- lines is metadata. Delete a line to drop that
# field from the page; hide whole sections with e.g.  hide: [metadata]
# (options: metadata, notes, views, upvotes, posted, updated, added,
#  keywords, original_url, summary).
title: How do computers work the way they do? When does electricity become executable logic and how?
original_url: https://www.quora.com/How-do-computers-work-the-way-they-do-When-does-electricity-become-executable-logic-and-how/answer/Emma-B-1075
posted: 2019-05-07
updated: 2026-04-27
views: 52393
upvotes: 112
stats_as_of: 2026-12-11
added: 2026-12-11
keywords: [transistor, logic gates, boolean operators, processor architecture, ALU, fetch-decode-execute cycle]
summary: It details how transistors create logic gates, forming the basis for complex processors that operate via the fetch-decode-execute cycle.
draft: false
pinned: true
hide: []
quora_answer_id: 139305379
---

This answer will need to be a brief summary: there’s no way I’ll be able to summarize how digital logic works within one Quora answer.

The basic building block of any modern computer is the *transistor.* Transistors come in various shapes and sizes. When tinkering with electronics, you’ll probably come across discrete transistors:

![](image-01.jpg)

(Image: By Ulfbastel, CC BY-SA 3.0, [File:Transbauformen.jpg - Wikimedia Commons](https://commons.wikimedia.org/w/index.php?curid=3123331))

Of course, there are a variety of transistor types out there: BJT, MOSFET, JFET, etc.

Transistors are generally made up of 3 terminals: the gate, source and drain. We will be assuming an idealized transistor: apply voltage to the gate, and current will flow between the source and drain. All current flows as soon as voltage is applied to the gate. No analog shenanigans in this example. In computing, we typically associate a binary “0” with ground (0V), and a “1” with the nominal transistor voltage (5V, for example).

We can use these transistors as switching elements to build more complex blocks: logic gates. Logic gates are circuits that accept one or more inputs and generate an output based on the inputs. For example, the simple AND gate:[^1]

![](image-02.gif)

(Image: [Logic AND Gate Tutorial with the Logic AND Gate Truth Table](https://www.electronics-tutorials.ws/logic/logic_2.html))

As you can see, this AND gate will output a 1 when both of its 2 inputs are 1 (it puts 5V on the output if both A and B are 5V). These circuits allow us to perform basic operations on digital signals. There are other gate types as well: NAND, OR, NOR, XOR, XNOR and NOT are all common boolean operators

We can use these gates to build more complex blocks by connecting our logic gates, such as a full adder, which takes in 3 bits (two operand bits and a carry in) and computes the sum (and also provides a carry-out for the next adder in the chain).[^2]

![](image-03.png)

(Image: [Full Adder Circuit Diagram with Logic IC](https://theorycircuit.com/digital-electronics/full-adder-circuit-diagram-with-logic-ic/))

Or they can also be used to build latches, such as this SR latch (one basic memory element which can store a single bit until the power is cut).[^3]

![](image-04.png)

(Image: <https://www.allaboutcircuits.com/textbook/digital/chpt-10/s-r-latch/>)

We can build a variety of circuits using logic gates, aside from those already mentioned. Connect enough of these together, and you have a seriously complex circuit.

This is a simple RISC processor: [^4]

![](image-05.jpg)

(image source: <https://slideplayer.com/slide/16120367/> )

A processor needs to do a minimum of 4 things:

- Fetch an instruction from memory (fetch stage)
- Decode this instruction (decode stage)
- Execute it (EXecute stage)
- Write back the result to a register file and/or memory (Memory and Writeback stage).

A **register** is one type of memory element you’ll find in a processor: it is a small circuit which can hold at most a few bytes worth of memory. They use what is essentially the SR latch seen above, but with a bit more circuitry around it for control. There are two types of registers: *General purpose registers*, which hold program data, and *Special Purpose registers,* which hold other key pieces of data the process might need for operation.

Specifically, we have the *Program Counter (*PC): this holds the memory location of the next instruction in the program and effectively tracks the processor’s progression through the program. Every cycle, we will use this memory address to fetch the next instruction in the program.

Do note: processor instructions are simply binary numbers: they don’t hold any meaning on their own. So the processor pipes this instruction to another circuit, called a *decoder.* This circuit takes in the instruction and translates it to control signals, effectively steering data through the datapath, telling which circuits if they what to do and when. The decoder might get the number 0x0964 and understand that as being “perform an operation between the contents of GP register A and the number 0x64 (binary 0110 0100)”, triggering the appropriate hardware further down the pipeline.

The decoder is designed to deal with instructions from a specific instruction set, and is often hard-wired. The CPU designers have to create a circuit that maps a binary number to a set of control signals, such as “Enable the ALU” or “read register A”.

Now that the processor has fetched the instruction and knows what to do, it needs to execute it. For that, it uses the ALU: a set of circuits that can perform logical and arithmetic operations (ADD, Subtract, Divide, Multiply, AND, OR, XOR, NOT…). Supposedly, the decoder has enabled the appropriate circuitry in order for the operands to be steered to the ALU inputs. In our earlier instruction example, the decoder would have pushed the number 0x69 to one input, and the contents of register A to the other. Again, the decoder will have told the ALU to activate correct circuit (Or gates in this case), so that the expected operations performed. The result of this operation is then put on the output of our ALU.

![](image-06.png)

[^5]

(Image source: [A Simple ALU, drawn from the ZipCPU](https://zipcpu.com/zipcpu/2017/08/11/simple-alu.html) )

The OR operation doesn’t touch memory. But if it did, the data coming out of our ALU would then be piped to the memory stage. The decoder will have sent the target memory address (specified explicitly or implicitly in the instruction) to to our memory/cache controller already, so we can now read or write to memory.

Finally, we write the data back. Our OR operation’s result should be sent back to the A register (assume these are the ISA semantics). The decoder will have once again handled this, activating the required register in the processor’s register file. In this case, it enables register A, and we now write the result to it.

We can now update the Program Counter, as the instruction has completed execution.

This is the basic mode of operation for a processor: it takes in instructions and modifies memory values with it. There are many ways to handle output. Typically, each I/O device will have an assigned location in the processor’s address space (meaning these devices are accessed using standard memory operations). For example, one might write to a hexadecimal display by sending data over to the memory address corresponding to that device. You can get a lot more creative with I/O: dealing with a screen or a mouse can make things much more complex, and I won’t be dealing with that here.

[^1]: [https://www.electronics-tutorials.ws/logic/logic_2.html](https://www.electronics-tutorials.ws/logic/logic_2.html)
[^2]: [Full Adder Circuit Diagram](http://www.theorycircuit.com/full-adder-circuit-diagram/)
[^3]: [The S-R Latch | Multivibrators | Electronics Textbook](https://www.allaboutcircuits.com/textbook/digital/chpt-10/s-r-latch/)
[^4]: [CS 152 Computer Architecture and Engineering CS252 Graduate Computer Architecture Lecture 3 - Pipelining Krste Asanovic Electrical Engineering and Computer. - ppt download](https://slideplayer.com/slide/16120367/)
[^5]: [A Simple ALU, drawn from the ZipCPU](https://zipcpu.com/zipcpu/2017/08/11/simple-alu.html)

<!-- ═══ AUTHOR'S NOTES ═══ -->

