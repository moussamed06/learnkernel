# Assembly

For x86-64 processors on Linux, in NASM’s spelling.

### A complete program

Prints any plain number. The digits come out of the division from right to left.

```asm run
section .bss
buffer: resb 21

section .text
global _start
_start: mov     rdi, 1204
        call    print_number
        mov     rax, 60         ; stop
        xor     edi, edi
        syscall

print_number:                   ; number in rdi
        mov     rax, rdi
        mov     rsi, buffer + 20
        mov     byte [rsi], 10
        mov     rcx, 10
.digit: xor     edx, edx
        div     rcx             ; rest in rdx
        add     dl, '0'
        dec     rsi
        mov     [rsi], dl
        test    rax, rax
        jnz     .digit
        mov     rdx, buffer + 21
        sub     rdx, rsi        ; size
        mov     rax, 1          ; write
        mov     rdi, 1          ; to the screen
        syscall
        ret
```

```output
1204
```

```console
nasm -felf64 main.asm && ld -o main main.o && ./main
```

### Registers

| Register | Role in a call |
| --- | --- |
| `rdi`, `rsi`, `rdx`, `rcx`, `r8`, `r9` | Arguments 1 to 6 |
| `rax` | Result, and the number of a system call |
| `rbx`, `rbp`, `r12` to `r15` | Save them before you use them |
| `rsp` | Top of the stack |

`eax` is the lower half of `rax`, `al` its last byte. Writing to `eax` clears the upper half.

### Every day

| Write | Means |
| --- | --- |
| `mov rax, x`, `mov rax, [x]` | The address, what lies there |
| `lea rax, [rdi + rdi*2]` | A sum, here times 3 |
| `movzx eax, byte [x]` | A byte into a big register |
| `cmp a, b`, then `je`, `jne` | Equal, not equal |
| `jg`, `jl` | Greater, less, with a sign |
| `ja`, `jb` | Above, below, plain numbers |
| `push`, `pop`, `call`, `ret` | The stack, functions |

### Three mistakes to avoid

1. **The wrong family of jumps.** For `ja`, the byte of -1 is 255. Use `jg` and `jl` when a number can be negative.
2. **A register that didn’t survive.** `syscall` destroys `rcx` and `r11`, and any function may change the ones that aren’t on the “save” line.
3. **`div` with leftovers in `rdx`.** Clear it first with `xor edx, edx`.
