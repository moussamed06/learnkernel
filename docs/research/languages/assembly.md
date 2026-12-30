# Assembly

The processor’s own language, with words instead of numbers.

## What it is

Assembly is the closest you can get to the processor and still read it. Each line is one small order: copy this, compare that, jump there. There are no lists, no if and no functions until you build them. Every family of processors has its own version. This page uses x86-64, found in most PCs.

**Good for:** Reading what a compiler made, security work, operating systems, small devices, and the few lines that must be as fast as possible.

**Not for:** Almost any whole program. Use C or Rust when you want control, and look at the assembly they produce.

## The same small program

```asm
section .data
prices: db 2, 4, 3
lines:  db "tea 2  ", 10, "cake 4 ", 10, "bread 3", 10

section .text
global _start
_start: xor ebx, ebx              ; start at item 0
next:   cmp byte [prices+rbx], 3
        ja  skip                  ; not <= 3? jump over it
        mov eax, 1                ; 1 means write
        mov edi, 1                ; to the screen
        lea rsi, [lines+rbx*8]    ; this item's line
        mov edx, 8                ; 8 letters
        syscall
skip:   inc ebx
        cmp ebx, 3                ; three items
        jb  next
        mov eax, 60               ; 60 means stop
        xor edi, edi
        syscall
```

```output
tea 2
bread 3
```

Each line is one order to the processor. The marked line compares a price with 3, and the next one jumps over the item if it costs more.

## Path

### Ring 3: Read it first

Project: Explain ten lines from Compiler Explorer

| Stop | Verdict | Why |
|---|---|---|
| [How a processor runs](https://cpu.land/the-basics) | Learn | Fetch an order, obey it, take the next |
| [Registers](https://www.cs.virginia.edu/~evans/cs216/guides/x86.html) | Learn | The few boxes a processor works with |
| [Compiler Explorer](https://godbolt.org/) | Learn | Write C, read assembly |
| [Binary and hexadecimal](https://learn.sparkfun.com/tutorials/hexadecimal) | Learn | You’ll see a lot of both |

### Ring 2: Write a little

Project: The price list above, with a fourth item

| Stop | Verdict | Why |
|---|---|---|
| [Your first program](https://cs.lmu.edu/~ray/notes/nasmtutorial/) | Learn | Assemble, link and run |
| [Small steps](https://asmtutor.com/) | Learn | One new thing in each lesson |
| [Compare](https://www.felixcloutier.com/x86/cmp) | Learn | How it asks a question |
| [Jumps](https://www.felixcloutier.com/x86/jcc) | Learn | How it acts on the answer |

### Ring 1: Work with others

Project: A function in assembly, called from C

| Stop | Verdict | Why |
|---|---|---|
| [Asking the system](https://man7.org/linux/man-pages/man2/syscalls.2.html) | Learn | Print, read and stop |
| [The debugger](https://sourceware.org/gdb/current/onlinedocs/gdb.html/) | Learn | Watch the registers change |
| [The PC Assembly book](https://pacman128.github.io/pcasm/) | Learn | Functions and the stack, slowly |

### Ring 0: Use it for something

Project: Make one slow loop in C faster, and measure it

| Stop | Verdict | Why |
|---|---|---|
| [Many numbers at once](https://en.algorithmica.org/hpc/simd/) | Learn | The reason FFmpeg still writes assembly |
| [Taking programs apart](https://pwn.college/computing-101/) | Learn | Legal practice for security |
| [ARM](https://azeria-labs.com/writing-arm-assembly-part-1/) | Later | What phones and new Macs speak |

## What AI gets wrong

- There are several assembly languages, and AI mixes them. Always say which processor, which system and which assembler ([source](https://en.wikipedia.org/wiki/Assembly_language)).
- “ja” and “jg” both mean “jump if greater”. One is for plain numbers, the other for numbers that can be negative. The wrong one works until it doesn’t ([source](https://www.felixcloutier.com/x86/jcc)).

Ask today: Go through these ten lines with me. Before each one, ask me what will be in rax afterwards.

## How much it is used

- 7.2% of respondents used it in the past year ([Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages)).
- Number 19 in the TIOBE index of December 2026 ([TIOBE](https://www.tiobe.com/tiobe-index/)).

## Free courses

- [Computing 101, pwn.college](https://pwn.college/computing-101/). Best start. You write real assembly in the browser
- [NASM Tutorial, Ray Toal](https://cs.lmu.edu/~ray/notes/nasmtutorial/). One good page with many small programs
- [FFmpeg’s assembly lessons](https://github.com/FFmpeg/asm-lessons). From people who use it every day. Know some C first
- [Assembly with ARM, freeCodeCamp](https://www.youtube.com/watch?v=gfmRrPjnEw4). Two and a half hours, runs in a simulator

## Paid courses


## Books

- [PC Assembly Language, Paul Carter](https://pacman128.github.io/pcasm/). Older, 32-bit, still very clear. Free
- [The Art of 64-Bit Assembly, Randall Hyde](https://nostarch.com/art-64-bit-assembly). Thick and complete. For Windows. Paid

## YouTube

- [Assembly Language in 100 Seconds](https://www.youtube.com/watch?v=4gwYkEK0gOk), Fireship. Under three minutes, to see what it is
- [you can learn assembly in 10 minutes (try it RIGHT NOW)](https://www.youtube.com/watch?v=6S5KRJv-7RU), Low Level. Your first program, straight away
- [Modern x64 Assembly 1: Beginning Assembly Programming](https://www.youtube.com/watch?v=rxsBghsrvpI), Creel. First of a calm, long series
- [Assembly Language Programming with ARM – Full Tutorial for Beginners](https://www.youtube.com/watch?v=gfmRrPjnEw4), freeCodeCamp.org. The ARM side, for beginners

## Repositories

| Repository | Why | Stars |
|---|---|---|
| [FFmpeg/asm-lessons](https://github.com/FFmpeg/asm-lessons) | Lessons from the FFmpeg team | 12k |
| [mschwartz/assembly-tutorial](https://github.com/mschwartz/assembly-tutorial) | A long written tutorial for x86-64 | 2.2k |
| [0xAX/asm](https://github.com/0xAX/asm) | A series of posts for people who start from zero | 3.7k |
| [netwide-assembler/nasm](https://github.com/netwide-assembler/nasm) | The assembler itself | 3.4k |

## Frameworks and libraries

| Name | Why | Stars |
|---|---|---|

## History

| Year | What happened | Source |
|---|---|---|
| 1947 | Kathleen Booth describes the first assembly language | [Wikipedia](https://en.wikipedia.org/wiki/Assembly_language) |
| 1978 | Intel’s 8086 starts the x86 family | [Wikipedia](https://en.wikipedia.org/wiki/Intel_8086) |
| 1985 | The first ARM processor, now in nearly every phone | [Wikipedia](https://en.wikipedia.org/wiki/ARM_architecture_family) |
| 1999 | RollerCoaster Tycoon comes out, 99% assembly | [Wikipedia](https://en.wikipedia.org/wiki/RollerCoaster_Tycoon_%28video_game%29) |
| 2003 | AMD makes x86 64-bit, which PCs still use | [Wikipedia](https://en.wikipedia.org/wiki/X86-64) |
| 2010 | RISC-V starts, an instruction set nobody has to pay for | [Wikipedia](https://en.wikipedia.org/wiki/RISC-V) |
| 2020 | Macs move from Intel to ARM | [Wikipedia](https://en.wikipedia.org/wiki/Apple_silicon) |

## Official sources

- [NASM manual](https://www.nasm.us/doc/). For the assembler used on this page
- [x86 instruction reference](https://www.felixcloutier.com/x86/). One page for every instruction
- [Linux system calls](https://man7.org/linux/man-pages/man2/syscalls.2.html). The numbers behind “print” and “stop”
