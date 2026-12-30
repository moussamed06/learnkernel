# Assembly

## Your first program

The Meridian is an old hotel with seven floors and one lift. The box on the roof that controls the lift has a processor in it, and hardly any memory. Whoever repairs it speaks to the processor directly. The first message is for the display in the cabin.

```asm run
section .data
text:   db "Floor 3, going up", 10
size:   equ $ - text

section .text
global _start
_start:
        mov     rax, 1          ; 1 means write
        mov     rdi, 1          ; to the screen
        mov     rsi, text       ; from this place
        mov     rdx, size       ; this many bytes
        syscall                 ; now do it

        mov     rax, 60         ; 60 means stop
        mov     rdi, 0          ; all went well
        syscall
```

```output
Floor 3, going up
```

Ten lines to say one thing. In other languages somebody wrote these lines for you.

Each line in the lower half is one **instruction**, one small order. `mov rax, 1` puts the number 1 into `rax`, a place inside the processor that is called a **register**. There are sixteen of them for general use, and they are where the work gets done.

The processor knows nothing about screens or files. That is the job of the operating system, and `syscall` asks it for something. Before you ask, you put the number of your wish into `rax` and the details into `rdi`, `rsi` and `rdx`. On Linux, wish number 1 writes bytes and wish 60 ends the program.

Everything after a `;` is a comment. In assembly, people comment nearly every line. You’ll soon see why.

### The rest of the page

`section .data` holds data, `section .text` holds instructions. (Yes, the code is in the section called text.) `db` stands for “define bytes” and puts characters or numbers into memory, one byte each. 10 is the code for a new line.

`text:` is a **label**, a name for this place in memory. `size: equ $ - text` lets the assembler count for you: `$` is the place it has reached, and the difference is the length of the text.

`_start` is the label where Linux begins, and `global` makes it visible from outside. If you leave out the last three lines, the processor carries on with whatever bytes come next. It doesn’t know that your program is over. Most likely the system will stop it with the words `Segmentation fault`.

### There is more than one assembly

Every family of processors has its own language. These lessons use **x86-64**, the family of most Windows and Linux computers, on Linux. The program that translates the text is an **assembler**, and ours is called NASM. The ideas carry over to other processors. The words don’t.

- **Linux on such a computer:** install the tools, on Ubuntu and Debian with `sudo apt update`, then `sudo apt install nasm binutils gcc gdb`.
- **Windows:** open PowerShell as administrator, type `wsl --install`, and restart. You get a real Linux inside Windows. Follow the Linux line there. The programs won’t run in Windows itself, which has other system calls.
- **A Mac with an Intel processor:** macOS has its own numbers for system calls. Run Linux in a container: `docker run --rm -it -v "$PWD":/work -w /work ubuntu`, then `apt update && apt install nasm binutils gcc gdb`. Your files stay in your folder. The installed tools are gone when you leave, so install them again the next time.
- **A Mac with an Apple processor:** that one speaks ARM. The same container works with `--platform linux/amd64` added after `run`, and Docker translates while the program runs. The debugger may not work in there.
- **Any computer with a browser:** Compiler Explorer, at godbolt.org, offers NASM among its languages and can run what you write.

Check that `uname -m` answers `x86_64`. If it says `aarch64`, you have a Linux for ARM, and the container is the way to go there too. Without Docker Desktop, you may have to install QEMU for the translating.

### Build and run

Save the program as `lift.asm`, then type:

```console
nasm -felf64 lift.asm
ld -o lift lift.o
./lift
```

NASM turns the text into bytes for the processor and writes them to `lift.o`. The option names the file format of 64-bit Linux. `ld`, the linker, makes a program out of it.

### When NASM objects

```asm run fail
section .text
global _start
_start:
        mvo     rax, 60
        mov     rdi, 0
        syscall
```

```output
main.asm:4: error: parser: instruction expected
```

The complaint names line 4. NASM doesn’t know the word `mvo`, takes it for a label, and then misses the instruction behind it. Whenever you see this message, look for a misspelt instruction. It is as much help as you will get: an assembler checks spelling, and never whether the program makes sense.

### Practice

1. Change the text to your own floor, and don’t touch the size. Why does it still print everything?
2. What does this program print if `mov rdx, size` becomes `mov rdx, 5`?
3. Print two lines, `Doors closing` and `Mind your step`, with only one `syscall` for writing.
4. Type `echo $?` directly after running the program. Then change the 0 in `mov rdi, 0` to 7, build it again, and repeat. What have you found?

## Numbers and registers

A guest on the second floor wants to go four floors up. The answer has one digit, and that is lucky, because printing two takes a chapter of its own.

```asm run
section .data
line:   db "Floor ?", 10

section .text
global _start
_start:
        mov     rax, 2
        add     rax, 4          ; rax is 6
        add     rax, '0'        ; the character for 6
        mov     [line + 6], al  ; put it over the ?

        mov     rax, 1
        mov     rdi, 1
        mov     rsi, line
        mov     rdx, 8
        syscall
        mov     rax, 60
        mov     rdi, 0
        syscall
```

```output
Floor 6
```

`add rax, 4` adds 4 to what is in `rax` and leaves the result there. The left one is always both source and target. There is `sub` as well, and `inc` and `dec` for one more and one less.

The screen wants characters. The character `0` has the code 48, `1` has 49, and so on up to `9`. Adding `'0'` to a number below ten gives its character. The square brackets in `[line + 6]` mean “the memory at this address”, and the next chapter is about them.

### Registers have parts

What is `al`? A register has 64 bits, and you can also use only the lower part of it, under another name.

| 64 bits | 32 bits | 16 bits | 8 bits |
| --- | --- | --- | --- |
| `rax` | `eax` | `ax` | `al` |
| `rbx`, `rcx`, `rdx` | `ebx`, `ecx`, `edx` | `bx`, `cx`, `dx` | `bl`, `cl`, `dl` |
| `rsi`, `rdi` | `esi`, `edi` | `si`, `di` | `sil`, `dil` |
| `r8` to `r15` | `r8d` | `r8w` | `r8b` |

There are two more, `rsp` and `rbp`, for the stack. Leave those alone until you know it.

These aren’t extra registers. `al` is the last eighth of `rax`. Change one and you change the other. One rule surprises everybody: writing to a 32-bit name such as `eax` sets the upper half of `rax` to zero, and writing to `al` or `ax` leaves the rest as it was.

`xor eax, eax` compares a register with itself bit by bit and keeps what differs, which is nothing. It is a short way to write 0. You will see it in everything a compiler produces.

### Counting in sixteens

Debuggers and manuals write numbers in **hexadecimal**. After 9 come the letters a to f, for ten to fifteen, and only then 10, which is sixteen. In front stands `0x`.

It is popular because one hexadecimal digit is exactly four bits. A byte is always two digits, from `0x00` to `0xff`, and you can read the bits straight off:

| Decimal | Binary | Hexadecimal |
| --- | --- | --- |
| 5 | 0101 | 0x5 |
| 10 | 1010 | 0xa |
| 15 | 1111 | 0xf |
| 16 | 0001 0000 | 0x10 |
| 255 | 1111 1111 | 0xff |

To read `0x2f`, take 2 times 16 plus 15. That is 47. NASM accepts `47`, `0x2f` and `0b101111`, and they are the same number.

### Below zero

Eight bits have 256 patterns. As a plain number they mean 0 to 255. As a number with a sign they mean -128 to 127, and the upper half of the patterns stands for the negative ones: `0xff` is -1, `0xfe` is -2. The processor adds both kinds in the same way and doesn’t know which kind you have in mind. *You* must know, and pick the right instruction when you compare.

When a result doesn’t fit, the extra bit falls off. 255 plus 1 in `al` gives 0. No message appears.

### Multiply and divide

```asm run
section .data
line:   db "? floors and ? steps", 10

section .text
global _start
_start:
        mov     rax, 11
        imul    rax, 7          ; 77 steps
        mov     rdx, 0          ; the upper half: empty
        mov     rcx, 18         ; steps per floor
        div     rcx             ; rax = 4, rdx = 5

        add     al, '0'
        mov     [line], al
        add     dl, '0'
        mov     [line + 13], dl

        mov     rax, 1
        mov     rdi, 1
        mov     rsi, line
        mov     rdx, 21
        syscall
        mov     rax, 60
        mov     rdi, 0
        syscall
```

```output
4 floors and 5 steps
```

`div` has fixed habits. It divides the number that lies across `rdx` and `rax` together, puts the answer into `rax` and the rest into `rdx`. So `rdx` must be 0 before you begin. Forget that and you either get a wrong answer or the program dies with `Floating point exception`, although no decimal point is anywhere near. For signed numbers there is `idiv`, with `cqo` in front of it to fill `rdx` with the sign.

### Practice

1. What is in `rax` after each line?

   ```asm
   mov     rax, 10
   sub     rax, 3
   add     rax, rax
   inc     rax
   ```

2. Write 100 in hexadecimal, and `0x1c` in decimal.
3. `rax` holds `0xffff`. What does it hold after `mov al, 0`? And after `mov eax, 0`?
4. In the first program of this chapter, change the 4 to 9. What appears, and why?

## Memory

The lift counts how often it stopped today. That number has to live somewhere while the registers do other things.

```asm run
section .data
stops:  dq 5                    ; one number, 8 bytes
line:   db "Stops: ?", 10

section .bss
backup: resq 1                  ; room for one more

section .text
global _start
_start:
        mov     rax, [stops]    ; fetch it
        mov     [backup], rax   ; store a copy
        add     qword [stops], 3
        mov     rax, [stops]
        add     al, '0'
        mov     [line + 7], al

        mov     rax, 1
        mov     rdi, 1
        mov     rsi, line
        mov     rdx, 9
        syscall
        mov     rax, 60
        mov     rdi, 0
        syscall
```

```output
Stops: 8
```

Memory is one long street of bytes, and each has a number, its **address**. `stops` is an address. `[stops]` is what lies there. The difference is worth reading twice:

| Written | Puts into rax |
| --- | --- |
| `mov rax, stops` | The address |
| `mov rax, [stops]` | The 8 bytes at that address |
| `lea rax, [stops + 8]` | The address, 8 further on |

`lea` stands for “load effective address”. It does the sum between the brackets and never touches the memory.

An instruction with two parts can have only one of them in memory. `mov [backup], [stops]` doesn’t exist, so the copy takes two steps through a register.

### Sizes

Bytes have no labels saying what they are. You choose the size, both when you reserve room and when you read.

| Size | Name | With a value | Empty, in .bss |
| --- | --- | --- | --- |
| 1 byte | `byte` | `db` | `resb` |
| 2 bytes | `word` | `dw` | `resw` |
| 4 bytes | `dword` | `dd` | `resd` |
| 8 bytes | `qword` | `dq` | `resq` |

With a register, the size is plain: `al` is one byte and `rax` is eight. With a number and an address, NASM can’t tell:

```asm run fail
section .data
stops:  dq 5
section .text
global _start
_start:
        mov     [stops], 0
        mov     rax, 60
        syscall
```

```output
main.asm:6: error: operation size not specified
```

Zero in how many bytes? Write `mov qword [stops], 0`. Mixing sizes is a common mistake, and one the assembler can’t see. If `floor` is one byte and you write `mov rax, [floor]`, you get that byte and its seven neighbours. To read a small number into a large register, use `movzx`, which fills up with zeros, or `movsx`, which fills up with the sign:

```asm
movzx   eax, byte [floor]       ; 0 to 255
movsx   rax, byte [change]      ; -128 to 127
```

### Which byte comes first?

What does this print? `0x41` is the code for A, `0x42` for B.

```asm run
section .data
number: dd 0x44434241
nl:     db 10

section .text
global _start
_start:
        mov     rax, 1
        mov     rdi, 1
        mov     rsi, number
        mov     rdx, 5
        syscall
        mov     rax, 60
        mov     rdi, 0
        syscall
```

```output
ABCD
```

The processor stores the small end of a number first: the byte `0x41` is at the lowest address. This is called **little-endian**. You don’t notice while you read back what you wrote with the same size. In a debugger that shows bytes, numbers seem to stand backwards.

The program printed five bytes although `number` has four. The fifth is `nl`, which lies directly behind it. Neither the assembler nor the processor saw anything odd in that.

### Practice

1. `prices: db 3, 5, 8` is in the data section. Which instruction puts the 8 into `al`?
2. What is the difference between `mov rsi, line` and `mov rsi, [line]` before a write? What would happen with the second?
3. Exchange the values of two `dq` numbers `a` and `b`. You may use two registers.
4. How many bytes does this reserve: `x: dw 1, 2, 3` and `y: resq 10`?

## Decisions

The lift is on the second floor and somebody presses 5. Up or down?

```asm run
section .data
now:    dq 2
wish:   dq 5
up:     db "going up", 10
down:   db "going down", 10

section .text
global _start
_start:
        mov     rax, [wish]
        cmp     rax, [now]      ; compare the two
        jg      .up             ; wish is greater? jump

        mov     rsi, down
        mov     rdx, 11
        jmp     .print          ; skip the other branch
.up:
        mov     rsi, up
        mov     rdx, 9
.print:
        mov     rax, 1
        mov     rdi, 1
        syscall
        mov     rax, 60
        mov     rdi, 0
        syscall
```

```output
going up
```

There is no `if` here. There is `cmp`, which asks, and a jump, which acts on the answer. `jg` means “jump if greater”. If it doesn’t jump, the processor carries on with the next line. That is why the first branch must end with `jmp`, the jump without a condition. Forget it, and the program walks through both branches.

A label that begins with a dot is local: it belongs to the last label without one. You can use `.print` again after another big label.

### What cmp leaves behind

`cmp a, b` subtracts b from a, throws the result away, and keeps a few single bits about it, the **flags**.

| Flag | Is 1 when the result |
| --- | --- |
| ZF, zero | was 0, so both were equal |
| SF, sign | has its highest bit set |
| CF, carry | didn’t fit, as a plain number |
| OF, overflow | didn’t fit, as a signed number |

The jumps look at these flags. `add`, `sub`, `inc` and many other instructions set flags too, and `mov` doesn’t. (`inc` and `dec` leave the carry flag as it was.) So a jump has to come soon after its `cmp`, before something else writes over the answer.

### Two families of jumps

| Question | With a sign | Plain |
| --- | --- | --- |
| Equal, not equal | `je`, `jne` | `je`, `jne` |
| Greater, or equal | `jg`, `jge` | `ja`, `jae` |
| Less, or equal | `jl`, `jle` | `jb`, `jbe` |

g and l stand for greater and less, a and b for above and below. Why two families? The hotel has a cellar, and its floor is -1. Which line does this program print?

```asm run
section .data
floor:  db -1
low:    db "below the street", 10
high:   db "above the street", 10

section .text
global _start
_start:
        mov     al, [floor]
        mov     rsi, low
        cmp     al, 0
        jbe     .print
        mov     rsi, high
.print:
        mov     rax, 1
        mov     rdi, 1
        mov     rdx, 17
        syscall
        mov     rax, 60
        mov     rdi, 0
        syscall
```

```output
above the street
```

The byte for -1 is `0xff`. Read as a plain number that is 255, and `jbe` belongs to the plain family. With `jle` the cellar is below the street again. The wrong family works in every test with small positive numbers, and then one day somebody parks a car.

### Several questions

`test a, b` is the sister of `cmp`. It combines the two bit by bit with “and”, and keeps only the flags. `test rax, rax` is the usual way to ask whether `rax` is zero, and `test al, 1` asks whether a number is odd, because the lowest bit of an odd number is 1.

For “if a floor is from 0 to 6”, turn it around and jump away as soon as something is wrong:

```asm
cmp     rax, 0
jl      .refuse
cmp     rax, 6
jg      .refuse
; here it is a good floor
```

### Practice

1. Which of these jumps are taken when `rax` is 5: `cmp rax, 5` followed by `jge`, `jg`, `je`, `jb`?
2. The first program says “going down” when the lift is already there. Add a third message, `here already`.
3. Write in assembly: if `rax` is odd, add 1 to it.
4. What does this do, and what did the author probably want?

   ```asm
   cmp     rax, 10
   mov     rbx, 1
   add     rbx, 1
   je      .ten
   ```

## Loops and lists

The hotel’s bar has a price list, and four things on it. Print the ones that cost 3 or less.

```asm run
section .data
prices: db 3, 5, 2, 9
names:  db "soup  ", 10, "stew  ", 10, "olives", 10, "trout ", 10

section .text
global _start
_start:
        mov     rbx, 0                  ; item number
.next:
        cmp     byte [prices + rbx], 3
        ja      .skip                   ; too expensive

        imul    rsi, rbx, 7             ; 7 bytes per name
        add     rsi, names
        mov     rax, 1
        mov     rdi, 1
        mov     rdx, 7
        syscall
.skip:
        inc     rbx
        cmp     rbx, 4
        jb      .next                   ; more to come

        mov     rax, 60
        mov     rdi, 0
        syscall
```

```output
soup
olives
```

A loop is a jump backwards. `rbx` counts, `[prices + rbx]` is the price with that number, and at the end `cmp` and `jb` decide whether there is another round.

A list has no length and no edges. It’s a place in memory with things lying side by side, and the 4 is in the program because you counted. Every name takes seven bytes, spaces included, so that the place of a name can be calculated. `imul` with three parts multiplies the second by the third and puts the result in the first.

Addresses can contain a small sum: one register, plus another times 1, 2, 4 or 8, plus a number. For a list of `dq` numbers, `[list + rbx*8]` is item number `rbx`. Times 7 isn’t possible, hence the `imul`.

**A system call changes two registers behind your back.** `syscall` destroys `rcx` and `r11`, and `rax` gets the answer. A counter in `rcx` would be ruined by the first write. That is why this one lives in `rbx`.

### Walk to the end

If a text ends with a zero byte, you can find its length by walking.

```asm run
section .data
sign:   db "Please wait for the bell", 0
digits: db "??", 10

section .text
global _start
_start:
        mov     rax, 0
.count: cmp     byte [sign + rax], 0
        je      .done
        inc     rax
        jmp     .count
.done:
        mov     rdx, 0
        mov     rcx, 10
        div     rcx             ; tens in rax, ones in rdx
        add     al, '0'
        add     dl, '0'
        mov     [digits], al
        mov     [digits + 1], dl

        mov     rax, 1
        mov     rdi, 1
        mov     rsi, digits
        mov     rdx, 3
        syscall
        mov     rax, 60
        mov     rdi, 0
        syscall
```

```output
24
```

This loop asks at the top, because the text might be empty. The one before asked at the bottom, which saves a jump and is right when there is always at least one item. Text that ends with a zero is how the language C stores it, so you’ll meet this loop everywhere.

Dividing by ten splits a number into its last digit and the rest. With two digits you can still do it by hand. Soon we need a loop for that too.

### Practice

1. Add a fifth item to the price list. How many places in the program do you have to touch?
2. Write a loop that adds up `sold: dq 4, 1, 3` and prints the sum, which has one digit.
3. This loop should run five times. How often does it run?

   ```asm
           mov     rbx, 5
   .again: ; some work
           dec     rbx
           cmp     rbx, 0
           jge     .again
   ```

4. Find the largest number in `list: dq 3, 8, 6`. Keep the best one so far in a register.

## The stack and functions

Three programs in a row printed something with the same five lines. Put them in one place, and give that place a name.

```asm run
section .data
open:   db "Doors open", 10
close:  db "Doors closing", 10

section .text
global _start
_start:
        mov     rdi, open
        mov     rsi, 11
        call    print
        mov     rdi, close
        mov     rsi, 14
        call    print
        mov     rax, 60
        mov     rdi, 0
        syscall

; print(text in rdi, size in rsi)
print:
        mov     rdx, rsi
        mov     rsi, rdi
        mov     rdi, 1
        mov     rax, 1
        syscall
        ret
```

```output
Doors open
Doors closing
```

`call print` jumps to `print` and remembers where it came from. `ret` goes back there. The memory for this is the **stack**.

### A pile of plates

The stack is a piece of memory that every program gets at the start. The register `rsp` holds the address of its top. `push rax` puts eight bytes on top, `pop rbx` takes the top eight off. The last one in is the first one out, as with plates.

`call` pushes the address of the next instruction, and `ret` pops an address and jumps to it. So at `ret`, the thing on top *must* be the address that `call` put there. If you push something and forget to pop it, `ret` jumps to your number instead, and the program is lost.

The stack grows downwards, to lower addresses. `push` makes `rsp` smaller by 8. To reserve room for something bigger, subtract from `rsp`, and add the same amount before you return.

### Who saves what?

A function needs registers for its own work. What if the caller had something in them? On Linux and on Intel Macs, everyone follows the same agreement, called the **System V calling convention**.

| Register | Role |
| --- | --- |
| `rdi`, `rsi`, `rdx`, `rcx`, `r8`, `r9` | Arguments 1 to 6 |
| `rax` | The result |
| `rbx`, `rbp`, `rsp`, `r12` to `r15` | Must be the same after the call |
| All others | May be different after the call |

If your function wants to use `rbx`, it saves the old value first and restores it before `ret`. If you need `rdi` after calling somebody, save it yourself.

```asm run
section .data
star:   db "*"
nl:     db 10

section .text
global _start
_start:
        mov     rdi, 5
        call    stars
        mov     rdi, 2
        call    stars
        mov     rax, 60
        mov     rdi, 0
        syscall

; stars(how many in rdi): prints a line of stars
stars:
        push    rbx             ; it belongs to the caller
        mov     rbx, rdi
.more:  test    rbx, rbx
        jz      .end
        mov     rsi, star
        call    put
        dec     rbx
        jmp     .more
.end:   mov     rsi, nl
        call    put
        pop     rbx             ; give it back
        ret

; put(address in rsi): prints one byte
put:
        mov     rax, 1
        mov     rdi, 1
        mov     rdx, 1
        syscall
        ret
```

```output
*****
**
```

The count moves to `rbx`, because `put` may destroy `rdi`, and `rbx` survives every function that keeps the agreement. `jz` is another name for `je`: jump if zero.

Nobody enforces these rules. A function that breaks them works, until its caller happens to keep something in the wrong register. Write above each function what goes in and what comes out, as here.

### Practice

1. What is in `rax` and `rbx` after `push 1`, `push 2`, `pop rax`, `pop rbx`?
2. Write a function `max` that takes two numbers in `rdi` and `rsi` and returns the larger one in `rax`.
3. This function crashes. Why?

   ```asm
   twice:
           push    rbx
           mov     rbx, rdi
           lea     rax, [rbx + rbx]
           ret
   ```

4. A function calls another one in a loop and keeps its counter in `rcx`. What will go wrong, sooner or later?

## Print any number, read any number

How do you print 1204? Divide by ten and the rest is 4, the *last* digit. Do it again and you get 0, then 2, then 1. The digits arrive in the wrong order, so write them into memory from right to left.

```asm run
section .bss
buffer: resb 21                 ; 20 digits and a new line

section .text
global _start
_start:
        mov     rdi, 1204
        call    print_number
        mov     rdi, 0
        call    print_number
        mov     rax, 60
        mov     rdi, 0
        syscall

; print_number(plain number in rdi)
print_number:
        mov     rax, rdi
        mov     rsi, buffer + 20
        mov     byte [rsi], 10  ; the new line comes last
        mov     rcx, 10
.digit: xor     edx, edx        ; upper half empty
        div     rcx             ; rest in rdx
        add     dl, '0'
        dec     rsi
        mov     [rsi], dl
        test    rax, rax
        jnz     .digit          ; something left

        mov     rdx, buffer + 21
        sub     rdx, rsi        ; how many bytes
        mov     rax, 1
        mov     rdi, 1
        syscall
        ret
```

```output
1204
0
```

`rsi` starts at the end of the buffer and steps left with each digit. When nothing is left to divide, it stands on the first digit, which is exactly where the write has to begin. The number of bytes is the distance to the end.

The question comes at the bottom of the loop on purpose. With 0 as input, one round still has to happen, or nothing would be printed. The largest 64-bit number has twenty digits, so the buffer always has room.

### Read a number

The other direction needs wish number 0, which reads. It takes the same three details: from where (0 is the keyboard), to which address, and how many bytes at most. In `rax` it returns how many bytes came.

```asm run in="12"
section .data
ask:    db "Which floor? "
bad:    db "Digits only", 10
good:   db "Closing the doors", 10
section .bss
input:  resb 33                 ; one more than we read
section .text
global _start
_start:
        mov     rsi, ask
        mov     rdx, 13
        call    write
        mov     rax, 0          ; 0 means read
        mov     rdi, 0          ; from the keyboard
        mov     rsi, input
        mov     rdx, 32
        syscall

        mov     rdi, input
        call    parse
        cmp     rax, -1
        mov     rsi, bad
        mov     rdx, 12
        je      .out            ; mov keeps the flags
        mov     rsi, good
        mov     rdx, 18
.out:   call    write
        mov     rax, 60
        mov     rdi, 0
        syscall

; parse(text in rdi): the number in rax, or -1
parse:
        xor     eax, eax
        cmp     byte [rdi], 10
        je      .bad                    ; an empty line
.next:  movzx   ecx, byte [rdi]
        cmp     cl, 10
        je      .done                   ; the Enter key
        sub     ecx, '0'
        cmp     ecx, 9
        ja      .bad                    ; not a digit
        imul    rax, rax, 10
        add     rax, rcx
        inc     rdi
        jmp     .next
.bad:   mov     rax, -1
.done:  ret

write:  mov     rax, 1
        mov     rdi, 1
        syscall
        ret
```

```output
Which floor? Closing the doors
```

`parse` multiplies what it has by ten and adds the next digit. For `12` it goes through 0, 1 and 12. The range check needs one jump instead of two: characters below `'0'` become negative after the subtraction, and read as a plain number a negative one is gigantic, so `ja` catches both sides.

The buffer starts out full of zeros and is one byte larger than what we read. So even a line without an Enter key ends at a zero, which isn’t a digit. **If you ask for more bytes than the buffer holds, `read` writes over whatever comes next.** A great many break-ins started with exactly that.

If something goes wrong in a system call, `rax` comes back negative. A serious program looks at it.

### Practice

1. How many rounds does the loop in `print_number` make for 7, for 10 and for 100000?
2. Print the number in hexadecimal. What do you divide by, and what do you do with a rest above 9?
3. Write `print_signed`, which prints -5 with its minus sign. `neg rax` turns the sign around.
4. `parse` accepts `99999999999999999999999` without a complaint. What will it return? Where would you add a check?

## Read what a compiler wrote

Most people who learn assembly will read a hundred lines for each one they write. The best teacher for that is a compiler. Here is a small function in C. It works out the price of a trip in the days when the Meridian still charged for the lift.

```c
int fare(int floors, int bags) {
    if (floors > 5)
        return floors * 3 + bags;
    return 10;
}
```

Paste it into Compiler Explorer (godbolt.org), choose a gcc for x86-64, and give the option `-O1`. On your own computer this does the same:

```console
gcc -O1 -S -masm=intel -fcf-protection=none \
    -fno-asynchronous-unwind-tables fare.c
```

The result is in `fare.s`. Without the lines that start with a dot and are notes for the linker, gcc 13 gives this:

```text
fare:
        mov     eax, 10
        cmp     edi, 5
        jg      .L4
.L1:
        ret
.L4:
        lea     eax, [rdi+rdi*2]
        add     eax, esi
        ret
```

Read it with the table of registers from the chapter on functions beside you. `floors` arrives in `edi` and `bags` in `esi`, both with 32 bits, because an `int` has 32.

The compiler starts with the answer 10, as if that were already settled. Then it asks its question. For more than 5 floors it jumps to `.L4`. Otherwise it returns, with the 10 in `eax`.

At `.L4` there should be a multiplication by 3, and there is none. `lea` was made for addresses. It calculates `rdi + rdi * 2`, which is three times `rdi`, and puts it into `eax`. Nobody goes to that address. Compilers love this. `lea` can add and multiply in one instruction, and it leaves the flags alone.

### Four habits of compilers

| You see | It means |
| --- | --- |
| `xor eax, eax` | Set to 0 |
| `test eax, eax`, then `je` | Is it 0? |
| `lea eax, [rdi+rdi*4]` | Times 5 |
| `sal eax, 3`, `sar eax, 1` | Times 8, half (rounded down) |

The options change everything. With `-O0` the compiler fetches each variable from memory and puts it back after each step, line by line as you wrote it. With `-O2` it rearranges, joins and removes until you hardly know your own program. Begin with `-O1`.

### The other dialect

Half of what you find on the internet looks like this:

```text
        movl    $10, %eax
        cmpl    $5, %edi
```

That is **AT&T syntax**, and gcc writes it unless you ask for `-masm=intel`. It is the same machine and the same instructions, with the target on the *right*, a `%` before registers and a `$` before numbers. Check which dialect you are reading before you decide which way a value moves.

### On a phone or a new Mac

Choose an ARM64 compiler in Compiler Explorer and look at the same function. The registers are called `w0`, `w1` and so on, the arguments start in `w0`, and the result comes back there too. `cmp` is still `cmp`. Sums have three parts, `add w0, w0, w1`, and only loads and stores touch memory. You will be able to follow it.

### Practice

1. What does this function do? Give it a name and write it in C.

   ```text
   mystery:
           mov     eax, edi
           cmp     edi, esi
           jge     .L2
           mov     eax, esi
   .L2:
           ret
   ```

2. Which multiplication is `lea eax, [rdi+rdi*8]`? Which one is `lea eax, [0+rdi*4]`?
3. Turn the first two AT&T lines above into the syntax of this book.
4. Put a function of your own with a loop into Compiler Explorer, with `-O1`. Find the jump that goes backwards. Explain ten lines in a row to somebody, or to a chair.

## Assembly and C together

Hardly anyone writes a whole program in assembly. You write one function and let C do the rest. The agreement about registers makes that possible, because C keeps it too.

This file is `sum.asm`. It adds up the stops of several lifts.

```asm
section .text
global sum

; long sum(const int *list, long count)
sum:
        xor     eax, eax
        test    rsi, rsi
        jle     .end
.next:  movsxd  rdx, dword [rdi]
        add     rax, rdx
        add     rdi, 4
        dec     rsi
        jnz     .next
.end:   ret

section .note.GNU-stack noalloc noexec nowrite
```

And this one is `stops.c`:

```c
#include <stdio.h>

long sum(const int *list, long count);

int main(void) {
    int stops[] = { 12, 7, 31, 4 };
    printf("%ld\n", sum(stops, 4));
    return 0;
}
```

There is no `_start` this time. C brings its own and calls `main`. The line that announces `sum` tells the compiler what goes in and out, and it believes you. `movsxd` widens a signed 32-bit number to 64 bits. The last line of `sum.asm` says that this file doesn’t need to run instructions from the stack. Leave it out and the linker warns you.

The agreement has one more rule, for the day your own function calls a C function such as `printf`. At the `call`, `rsp` must be a multiple of 16. When your function starts it is 8 off, because of the address that `call` pushed. One `push` puts that right. Without it, the program may crash inside the C function.

```console
nasm -felf64 -g sum.asm
gcc -std=c17 -Wall -g -o stops stops.c sum.o
./stops
```

It prints 54.

### Watch the registers

In assembly you can’t scatter print lines around. Use the debugger. Because of `-g` it knows your source text:

```text
$ gdb ./stops
(gdb) break sum
(gdb) run
6               xor     eax, eax
(gdb) info registers rsi
rsi            0x4                 4
(gdb) x/4dw $rdi
0x7fffffffb410: 12      7       31      4
(gdb) stepi
7               test    rsi, rsi
```

`stepi` executes one instruction. `info registers` shows all registers, or the ones you name. `print $rdx` shows one, and `print/x` shows it in hexadecimal. `x` looks into memory: `x/4dw` means four values, decimal, words of 32 bits, starting at the address in `rdi`. There is the array. (An address like the one above is different on your computer.)

Before each `stepi`, say what will change. When you’re wrong, you have found either a mistake in the program or a gap in your knowledge, and both are worth the trip.

### Several numbers at once

The processor has a second set of registers, `xmm0` to `xmm15`. Each holds 128 bits, and one instruction works on all of it: four `int`s, or sixteen single bytes. This is called **SIMD**, single instruction, multiple data.

```asm run
section .data
floors: db "0123450123450123"
ones:   times 16 db 1
nl:     db 10

section .text
global _start
_start:
        movdqu  xmm0, [floors]  ; sixteen bytes
        movdqu  xmm1, [ones]
        paddb   xmm0, xmm1      ; sixteen additions
        movdqu  [floors], xmm0

        mov     rax, 1
        mov     rdi, 1
        mov     rsi, floors
        mov     rdx, 16
        syscall
        mov     rax, 1
        mov     rdi, 1
        mov     rsi, nl
        mov     rdx, 1
        syscall
        mov     rax, 60
        mov     rdi, 0
        syscall
```

```output
1234561234561234
```

`paddb` adds byte by byte, and nothing is carried over into the neighbour. With `paddd` you add four 32-bit numbers. The function `sum`, rewritten to take four at a time, has this heart:

```asm
.next:  movdqu  xmm1, [rdi]     ; four ints
        paddd   xmm0, xmm1      ; four sums
        add     rdi, 16
        sub     rsi, 4
        jnz     .next
```

At the end, the four sums in `xmm0` are added together.

### Measure before you believe

Is it worth it? We compared it with a plain loop in C, adding up 4096 numbers 200,000 times, and checked that both gave the same total. These are seconds from one run on one computer. Yours will differ.

| Compiled with | Loop in C | Four at a time |
| --- | --- | --- |
| `-O0` | 1.68 | 0.07 |
| `-O1` | 0.25 | 0.07 |
| `-O2` | 0.06 | 0.07 |

The assembly beats a compiler that wasn’t trying. With `-O2`, gcc 13 produces the same kind of instructions by itself, and the readable version is as fast. It does so because it can see that there are always 4096 numbers. For a function that takes any count, it needs `-O3`. So the order of work is: switch on the compiler’s optimiser, measure, look at what it made of the slow part, and only then write your own. There are still programs where people do it better, mostly for video, sound and encryption.

### Practice

1. Write `long count_above(const int *list, long count, int limit)` in assembly. In which register does `limit` arrive?
2. What happens when the loop that takes four `int`s at a time gets 6 of them? Suggest a way out.
3. Your function works when you call it from a small test. In the big program, a variable in the *caller* changes by magic. What do you check first?

## Project: the lift

The controller on the roof gets a list of floors and visits them in order. At the end of the day the hotel wants to know how far the lift has travelled, because the cable has to be replaced after so many floors.

### Step 1: a toolbox

Printing is solved. Put the functions into a file of their own, `tools.asm`, and pull it in with `%include`. This version of `print_number` leaves out the new line, so that a number can stand in the middle of a sentence.

```asm file=tools.asm
section .bss
digits: resb 20
digits_end:

section .text
; write(address in rsi, size in rdx)
write:
        mov     rax, 1
        mov     rdi, 1
        syscall
        ret

; print_number(plain number in rdi)
print_number:
        mov     rax, rdi
        mov     rsi, digits_end
        mov     rcx, 10
.digit: xor     edx, edx
        div     rcx
        add     dl, '0'
        dec     rsi
        mov     [rsi], dl
        test    rax, rax
        jnz     .digit
        mov     rdx, digits_end
        sub     rdx, rsi
        jmp     write
```

The last line is a small economy. `call write` followed by `ret` would do the same. Jumping there lets the `ret` of `write` return for both.

### Step 2: one trip

Two values must survive every call: where the lift is, and how many floors it has done. `r12` and `r13` are registers that functions have to leave alone, so they are a good home. The trip itself is a loop that goes one floor at a time until the lift is there.

```asm run
%include "tools.asm"

section .data
arrow:  db " > "
ding:   db "ding", 10

section .text
global _start
_start:
        mov     r12, 1          ; the lift is on floor 1
        mov     r13, 0          ; floors travelled
        mov     rdi, 4
        call    go
        mov     rdi, 2
        call    go
        mov     rax, 60
        mov     rdi, 0
        syscall

; go(floor in rdi): changes r12 and r13
go:
        push    rbx
        mov     rbx, rdi
.step:  mov     rdi, r12
        call    print_number
        mov     rsi, arrow
        mov     rdx, 3
        call    write
        cmp     r12, rbx
        je      .there
        jl      .up
        dec     r12
        jmp     .moved
.up:    inc     r12
.moved: inc     r13
        jmp     .step
.there: mov     rsi, ding
        mov     rdx, 5
        call    write
        pop     rbx
        ret
```

```output
1 > 2 > 3 > 4 > ding
4 > 3 > 2 > ding
```

After one `cmp`, two jumps look at the same flags. If neither jumps, the lift is above its target and goes down.

### Step 3: read the list

Now the wishes come from the keyboard, as in `4 2 9 6`. The program walks along the line. A digit from 0 to 6 is a floor, a space is skipped, and the Enter key ends the list. Anything else gets an answer.

```asm run in="4 2 9 6"
%include "tools.asm"

section .data
ask:    db "Floors? "
arrow:  db " > "
ding:   db "ding", 10
none:   db "No such floor: ?", 10
total:  db "Floors travelled: "
nl:     db 10
section .bss
line:   resb 65

section .text
global _start
_start:
        mov     rsi, ask
        mov     rdx, 8
        call    write
        mov     rax, 0
        mov     rdi, 0
        mov     rsi, line
        mov     rdx, 64
        syscall

        mov     r12, 0                  ; start in the hall
        mov     r13, 0
        mov     rbx, line
.next:  movzx   edi, byte [rbx]
        inc     rbx
        cmp     edi, 10
        je      .report
        test    edi, edi
        jz      .report
        cmp     edi, ' '
        je      .next
        mov     [none + 15], dil
        sub     edi, '0'
        cmp     edi, 6
        ja      .refuse
        call    go
        jmp     .next
.refuse:
        mov     rsi, none
        mov     rdx, 17
        call    write
        jmp     .next

.report:
        mov     rsi, total
        mov     rdx, 18
        call    write
        mov     rdi, r13
        call    print_number
        mov     rsi, nl
        mov     rdx, 1
        call    write
        mov     rax, 60
        mov     rdi, 0
        syscall

; go(floor in rdi): changes r12 and r13
go:
        push    rbx
        mov     rbx, rdi
.step:  mov     rdi, r12
        call    print_number
        mov     rsi, arrow
        mov     rdx, 3
        call    write
        cmp     r12, rbx
        je      .there
        jl      .up
        dec     r12
        jmp     .moved
.up:    inc     r12
.moved: inc     r13
        jmp     .step
.there: mov     rsi, ding
        mov     rdx, 5
        call    write
        pop     rbx
        ret
```

```output
Floors? 0 > 1 > 2 > 3 > 4 > ding
4 > 3 > 2 > ding
No such floor: 9
2 > 3 > 4 > 5 > 6 > ding
Floors travelled: 10
```

`rbx` is the place in the line, and `go` uses `rbx` too. It works because `go` saves it first. Take out the `push` and the `pop`, and the main program would continue reading at address 4.

The program accepts one digit per floor, which is enough for the Meridian. For a taller building, use `parse` from the chapter on numbers and let it stop at a space.

### Practice

1. Without the `push` and `pop` in `go`, what exactly would the next `movzx` in the main program do?
2. If somebody presses the floor where the lift already is, it prints the floor and `ding`. Make it print `Doors open` in that case.
3. After 12 travelled floors the lift should print `Call for service` and stop. Where does the check belong?
4. Order the wishes so that the lift doesn’t run up and down all day. Describe a way in words first.

## Quick reference

### Instructions

| Write | Does |
| --- | --- |
| `mov a, b` | a becomes b |
| `movzx a, byte [m]`, `movsx` | Small to large, with zeros or with the sign |
| `lea a, [b + c*4]` | The address, without going there |
| `add`, `sub`, `inc`, `dec`, `neg` | Arithmetic |
| `imul a, b, 7` | a becomes b times 7 |
| `div c` | rdx:rax by c. Answer rax, rest rdx |
| `and`, `or`, `xor`, `not` | Bit by bit |
| `shl a, 3`, `shr a, 3` | Times 8, divided by 8 (plain) |
| `cmp a, b`, `test a, b` | Set the flags |
| `jmp`, `call`, `ret` | Go, go and come back |
| `push a`, `pop a` | The stack |

### System calls on Linux

Number in `rax`, answer in `rax`. `rcx` and `r11` are destroyed.

| rax | Name | rdi, rsi, rdx |
| --- | --- | --- |
| 0 | read | 0 for the keyboard, address, size |
| 1 | write | 1 for the screen, address, size |
| 2 | open | path, flags, rights |
| 3 | close | file number |
| 60 | exit | status |

### gdb

| Command | Does |
| --- | --- |
| `break name`, `run`, `continue` | Stop there, start, go on |
| `stepi`, `nexti` | One instruction, or over a `call` |
| `info registers`, `print/x $rax` | Look at registers |
| `x/8xb $rsi`, `x/s $rsi` | Eight bytes, or text, in memory |

## Answers

The answers below use the file `tools.asm` from the project.

```asm file=tools.asm
section .bss
digits: resb 20
digits_end:

section .text
write:  mov     rax, 1
        mov     rdi, 1
        syscall
        ret
print_number:
        mov     rax, rdi
        mov     rsi, digits_end
        mov     rcx, 10
.digit: xor     edx, edx
        div     rcx
        add     dl, '0'
        dec     rsi
        mov     [rsi], dl
        test    rax, rax
        jnz     .digit
        mov     rdx, digits_end
        sub     rdx, rsi
        jmp     write
```

### Your first program

1. `size` isn’t a number that you typed. The assembler subtracts the address of the text from the place after it, every time you build.
2. `Floor`, without a new line. The system writes as many bytes as you ask for and doesn’t look at them. Your prompt then appears directly behind the word.
3. One text may contain a new line in the middle.

   ```asm run
   section .data
   text:   db "Doors closing", 10, "Mind your step", 10
   size:   equ $ - text
   section .text
   global _start
   _start: mov     rax, 1
           mov     rdi, 1
           mov     rsi, text
           mov     rdx, size
           syscall
           mov     rax, 60
           mov     rdi, 0
           syscall
   ```

   ```output
   Doors closing
   Mind your step
   ```

   For the processor there are no lines, only bytes, and one of them has the value 10.
4. First 0, then 7. The number in `rdi` when the program ends is its exit status, the message to whoever started it. 0 means that all went well.

### Numbers and registers

1. 10, 7, 14, 15. Adding a register to itself doubles it.
2. 100 is `0x64`, because 6 times 16 is 96 and 4 are left. `0x1c` is 16 plus 12, which is 28.
3. `0xff00` after `mov al, 0`, since only the last eight bits change. After `mov eax, 0` the whole of `rax` is 0, the upper half included.
4. A semicolon, or rather `;`. The sum is 11, and 48 + 11 is 59, the code of that character. Adding `'0'` works for one digit only. For more, divide by ten.

### Memory

1. `mov al, [prices + 2]`. Counting starts at 0, and each price takes one byte.
2. The first gives the address, which is what a write needs. The second takes the first eight bytes *of the text* and uses them as an address. Nothing of yours lives there, so the system refuses. `rax` comes back negative and nothing is printed.
3. Fetch both, then store them the other way round.

   ```asm
   mov     rax, [a]
   mov     rbx, [b]
   mov     [a], rbx
   mov     [b], rax
   ```

   No third place is needed, because both old values are safe in registers before the first one is overwritten.
4. 86. Three words of 2 bytes make 6, ten quadwords of 8 make 80.

### Decisions

1. `jge` and `je`. Both numbers are equal, so “greater or equal” and “equal” are true, while “greater” and “below” aren’t.
2. After the `cmp`, add `je .here` before the `jg`. Under `.here:`, load the new text and its size and then `jmp .print`. The flags are still those of the `cmp`, because a jump doesn’t change them.
3. The lowest bit says whether a number is odd.

   ```asm
           test    rax, 1
           jz      .even
           inc     rax
   .even:
   ```

4. `add` sets the flags again, so `je` asks whether `rbx` became 0, and it’s 2. The author wanted to know whether `rax` was 10. Move the `cmp` down, directly above the `je`.

### Loops and lists

1. Three: the price, the name with exactly seven bytes, and the 4 in `cmp rbx, 4`. The last is the one people forget. `count: equ $ - prices`, written directly after the prices, would count for you.
2. Each number has eight bytes, so the counter is multiplied by 8.

   ```asm run
   %include "tools.asm"
   section .data
   sold:   dq 4, 1, 3
   nl:     db 10
   section .text
   global _start
   _start: xor     edi, edi
           xor     ebx, ebx
   .next:  add     rdi, [sold + rbx*8]
           inc     rbx
           cmp     rbx, 3
           jb      .next
           call    print_number
           mov     rsi, nl
           mov     rdx, 1
           call    write
           mov     rax, 60
           mov     rdi, 0
           syscall
   ```

   ```output
   8
   ```

   With `print_number` the sum may have as many digits as it likes.
3. Six times, for 5, 4, 3, 2, 1 and 0. `jge` still jumps when `rbx` is 0. Use `jg`, or leave out the `cmp` and write `jnz`, since `dec` sets the zero flag itself.
4. Start with the first number and compare the rest: `mov rax, [list]` before the loop. In the loop, `cmp [list + rbx*8], rax`, then `jle .skip`, then `mov rax, [list + rbx*8]`. Starting with 0 would fail for a list of negative numbers.

### The stack and functions

1. `rax` is 2 and `rbx` is 1. The last one pushed comes off first.
2. Assume that the first one wins, then check.

   ```asm run
   %include "tools.asm"
   section .data
   nl:     db 10
   section .text
   global _start
   _start: mov     rdi, 4
           mov     rsi, 6
           call    max
           mov     rdi, rax
           call    print_number
           mov     rsi, nl
           mov     rdx, 1
           call    write
           mov     rax, 60
           mov     rdi, 0
           syscall

   ; max(rdi, rsi): the larger one in rax
   max:    mov     rax, rdi
           cmp     rsi, rax
           jle     .end
           mov     rax, rsi
   .end:   ret
   ```

   ```output
   6
   ```

3. There is a `push` without a `pop`. At `ret`, the old `rbx` lies on top of the stack, and the processor jumps to that number. Write `pop rbx` before the `ret`. Better still, use `lea rax, [rdi + rdi]` and leave `rbx` out of it.
4. `rcx` may be different after any call, and it certainly is after a `syscall`. The loop will run too often or never end. Keep the counter in `rbx` or `r12`, and save that register at the start of your function.

### Print any number, read any number

1. One, two and six. Each round removes one digit, and the loop ends when nothing is left.
2. Divide by 16. For a rest below ten, add `'0'`. For ten and above, add `'a' - 10`, so that 10 becomes `a`. You need a `cmp dl, 10` and a jump for the two cases, because the letters don’t follow the digits in the character table.
3. If the number is negative, print a `-`, turn the sign around, and use the function you have.

   ```asm
   print_signed:
           test    rdi, rdi
           jns     print_number    ; no sign? as usual
           push    rdi
           mov     rsi, minus      ; minus: db "-"
           mov     rdx, 1
           call    write
           pop     rdi
           neg     rdi
           jmp     print_number
   ```

   `jns` jumps when the sign flag is 0. `rdi` has to be saved, because `write` uses it.
4. Something wrong, because the upper bits fall off with each multiplication. After `imul`, the overflow flag tells you that the result didn’t fit: add `jo .bad` there. The `add` can go over the edge too, so put another `jo .bad` behind it.

### Read what a compiler wrote

1. It returns the larger of two numbers: `int max(int a, int b) { return a >= b ? a : b; }`. The answer starts as the first argument and is replaced if the second is larger.
2. Times 9, and times 4. The factor in an address may only be 1, 2, 4 or 8. Adding the register once more gives 3, 5 and 9.
3. `mov eax, 10` and `cmp edi, 5`. The `l` at the end of `movl` stood for 32 bits. Here the name `eax` says that.
4. Yours is different from everybody else’s. The jump backwards leads to the top of the loop. The value that changes just before the `cmp` is the counter, or an address that took over its job. If you can’t find a loop, the compiler may have worked out the result in advance. Give the function a parameter, so that it can’t.

### Assembly and C together

1. In `edx`, since it is the third argument and an `int`.

   ```asm
   count_above:
           xor     eax, eax
           test    rsi, rsi
           jle     .end
   .next:  cmp     [rdi], edx
           jle     .skip
           inc     rax
   .skip:  add     rdi, 4
           dec     rsi
           jnz     .next
   .end:   ret
   ```

   `edx` tells NASM the size of the comparison. The jump is `jle`, from the family with a sign, because an `int` may be negative.
2. `rsi` goes 6, 2, -2 and never hits 0, so the loop runs far past the end of the list. Take four at a time while at least four are left (`cmp rsi, 4` and `jl`), and do the rest one by one.
3. Whether your function changes `rbx`, `rbp` or one of `r12` to `r15` without saving it. The compiler kept the caller’s variable there and trusted you. A small test has few variables, so nothing was in the way.

### Project: the lift

1. It would fetch a byte from the address that is now in `rbx`, the floor number, for example 4. Nothing of your program lives there, and the system stops it with `Segmentation fault`.
2. At the start of `go`, before the loop: `cmp r12, rdi` and `je .open`. Under `.open:`, load the new text and its size and `jmp write`. Do it before the `push`, or you need a `pop` on that path as well.
3. After the call of `go` in the main loop: `cmp r13, 12` and `jae .service`. Inside `go`, the lift would stop between two floors with somebody in it.
4. A common way is to keep going in one direction while somebody ahead is waiting, and only then turn around. With seven floors, you can mark every wish in a list of seven bytes. Then you walk up through the list once, and down once. Marking also removes double wishes at no cost.
