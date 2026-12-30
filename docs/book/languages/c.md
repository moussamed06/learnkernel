# C

## Your first program

Hollin Hill Observatory is a dome on a sheep field with one large telescope in it. Volunteers open it to the public on clear nights. Last night 23 people came, and tonight 18 have booked. Jonna, who runs the place, wants the total.

```c run
#include <stdio.h>

int main(void) {
    printf("Hollin Hill Observatory\n");
    printf("Visitors: %d\n", 23 + 18);
    return 0;
}
```

```output
Hollin Hill Observatory
Visitors: 41
```

Start in the middle. `printf` puts text on the screen. The `\n` at the end of the text means “go to a new line”, and C never adds one for you. In the second line, `%d` is a gap for a whole number, and the value after the comma goes into it. C works out `23 + 18` first and then fills the gap.

The lines around it are the frame that every C program has. `main` is where the program starts. Its instructions stand between the curly brackets, and each one ends with a semicolon. `return 0` tells the system that everything went well. `#include <stdio.h>` is needed because C knows nothing about screens: `stdio.h` describes the part of the standard library that reads and writes.

### From text to program

Your computer can’t run C text. A **compiler** translates the text into instructions for the processor and puts them in a new file, and you run that file.

- On Linux, install the compiler with the package manager. On Ubuntu and Debian that is `sudo apt update`, then `sudo apt install gcc make gdb`.
- On a Mac, type `xcode-select --install` in the Terminal. You get a compiler called clang, which also answers to the name `gcc`.
- On Windows, open PowerShell as administrator and type `wsl --install`, and restart. That gives you a real Linux inside Windows, and there you follow the Linux line. The last chapter needs it.

Save the program above as `visitors.c`, in a folder of its own, with an editor made for code. Then go to that folder in the terminal and type:

```console
gcc -std=c17 -Wall -Wextra -o visitors visitors.c
./visitors
```

The first line compiles, the second runs the result. `-o visitors` gives the new file its name. `-std=c17` picks the version of the language used in these lessons. `-Wall -Wextra` switches on warnings. Type those two every time, because in C the warnings do a large part of the teaching.

After every change you save, compile, run. If you forget the middle step, you will be running yesterday’s program, and wondering why your repair has no effect.

### When the compiler objects

```c run fail
#include <stdio.h>

int main(void) {
    printf("The dome is open\n")
    return 0;
}
```

```output
main.c: In function ‘main’:
main.c:4:33: error: expected ‘;’ before ‘return’
    4 |     printf("The dome is open\n")
      |                                 ^
      |                                 ;
    5 |     return 0;
      |     ~~~~~~
```

The message has a fixed shape: the file, the line, the position in that line, and then the complaint. Line 4 needs a semicolon. The compiler noticed when it reached `return`, which is why it draws that line too. When you can’t see anything wrong with the line it names, look at the end of the one before.

One missing sign can produce ten messages. Repair the first and compile again. Often the other nine were only echoes.

### Errors and warnings

An error stops the compiler. A **warning** says “I can translate this, but I don’t think you want it”.

```c run fail
#include <stdio.h>

int main(void) {
    printf("Visitors: %d\n");
    return 0;
}
```

```output
main.c: In function ‘main’:
main.c:4:24: warning: format ‘%d’ expects a matching ‘int’ argument [-Wformat=]
    4 |     printf("Visitors: %d\n");
      |                       ~^
      |                        |
      |                        int
```

There is a gap and nothing to put in it. Without the warnings, `gcc` would build this program, and it would print whatever number happened to be lying around. C often behaves like that: it trusts you. In this book a warning counts as a mistake, and every finished program compiles without one. You can make the compiler equally strict by adding `-Werror`.

### Comments

Everything between `/*` and `*/` is a note for people. So is the rest of a line after `//`. Use them for reasons that the code can’t show, such as “the floor is uneven, so don’t add chairs”.

### Practice

1. What does this print, and on how many lines?

   ```c
   printf("Moon");
   printf("rise\n");
   printf("at %d:%d\n", 21, 40);
   ```

2. Find the three mistakes by reading, then let the compiler confirm them.

   ```c
   #include <stdio.h>

   int main(void) {
       print("Clear sky\n");
       printf("Stars: %d\n" 9)
       return 0;
   }
   ```

3. Tickets cost 6. Write a program that prints the takings for the 41 visitors above, with the word `Takings:` in front. Let C do the sum.

## Values and their sizes

The telescope’s log has four columns: the number of the night, how long the dome was open, the temperature, and a grade for the sky.

```c run
#include <stdio.h>

int main(void) {
    int night = 212;
    double hours = 3.5;
    double degrees = -4.3;
    char grade = 'B';

    printf("Night %d, grade %c\n", night, grade);
    printf("%.1f hours at %.1f degrees\n", hours, degrees);

    night = night + 1;
    printf("Next: %d\n", night);
    return 0;
}
```

```output
Night 212, grade B
3.5 hours at -4.3 degrees
Next: 213
```

A **variable** is a place in memory with a name. In C you say what kind of thing will live there, and that never changes. `int` holds whole numbers, `double` holds numbers with a decimal point, `char` holds one character in single quotes.

In `printf`, each kind has its own gap: `%d` for `int`, `%f` for `double`, `%c` for `char`. `%.1f` shows one decimal. It rounds what you see and leaves the variable alone.

`night = night + 1` works out the right side with the old value, then stores the result under the same name. You can also write `night += 1`, or `night++` when the step is one.

### Give it a value at once

What does a variable hold before you put something in? Whatever was in that piece of memory earlier. C doesn’t clean up for you, but the compiler can notice:

```c run fail
#include <stdio.h>

int main(void) {
    int visitors;
    printf("%d\n", visitors);
    return 0;
}
```

```output
main.c: In function ‘main’:
main.c:5:5: warning: ‘visitors’ is used uninitialized [-Wuninitialized]
    5 |     printf("%d\n", visitors);
      |     ^~~~~~~~~~~~~~~~~~~~~~~~
main.c:4:9: note: ‘visitors’ was declared here
    4 |     int visitors;
      |         ^~~~~~~~
```

Write `int visitors = 0;` and the question never comes up.

### Everything has a size

```c run
#include <limits.h>
#include <stdio.h>

int main(void) {
    printf("char   %zu byte\n", sizeof(char));
    printf("int    %zu bytes\n", sizeof(int));
    printf("long   %zu bytes\n", sizeof(long));
    printf("double %zu bytes\n", sizeof(double));
    printf("An int goes from %d to %d\n", INT_MIN, INT_MAX);
    return 0;
}
```

```output
char   1 byte
int    4 bytes
long   8 bytes
double 8 bytes
An int goes from -2147483648 to 2147483647
```

Memory is a long row of bytes. `sizeof` says how many of them a type uses, and `%zu` is the gap for a size. Four bytes make about four thousand million different patterns, half of them for negative numbers, and there an `int` ends.

These are the sizes on 64-bit Linux and Mac. On Windows a `long` has 4 bytes. When the size matters, include `stdint.h` and ask for it by name: `int64_t` has 64 bits everywhere.

What happens past the end? If you write `INT_MAX + 1` in the program, the compiler sees it and warns about an `integer overflow in expression`. Usually the numbers arrive while the program runs, and then nobody warns you. The C standard calls the result **undefined behaviour**: it makes no promise about what the program does next. You may see a negative number, or something that changes when you compile with other options. A later chapter shows tools that catch it.

### Dividing

The observatory’s 41 visitors go up in groups of 6. How many full groups, and how many people are left?

```c run
#include <stdio.h>

int main(void) {
    int visitors = 41;
    printf("%d groups, %d left\n", visitors / 6, visitors % 6);
    printf("%.2f\n", visitors / 6.0);

    int clear = 9, nights = 30;
    double share = clear / nights;
    printf("Clear: %.2f\n", share);
    share = (double)clear / nights;
    printf("Clear: %.2f\n", share);
    return 0;
}
```

```output
6 groups, 5 left
6.83
Clear: 0.00
Clear: 0.30
```

When both sides are `int`, `/` gives an `int` and drops the rest. `%` gives you the rest. That is right for groups of people, and wrong for a share of nights: `9 / 30` is 0, and it is already 0 before it reaches the `double`. `(double)clear` makes a `double` out of the value first. That is called a **cast**.

### Values that stay the same

```c
const int seats = 25;
```

`const` is a promise that you won’t change this. Try it and the compiler answers `assignment of read-only variable ‘seats’`. It holds you to your word, and the next reader sees at once which numbers are settled.

Older code uses `#define SEATS 25` for the same purpose. That is a search-and-replace that runs before the compiler starts. You will still meet it for the sizes of arrays, because C17 doesn’t count a `const int` as a number that is fixed in advance.

### Practice

1. What does this print?

   ```c
   int a = 7, b = 2;
   printf("%d %d %.1f\n", a / b, a % b, a / 2.0);
   ```

2. The Moon’s light needs about 1.28 seconds to reach the telescope. Print how many metres that is, with no decimals. Light travels 299792458 metres in a second.
3. This prints `Average: 2.00`, and the right answer is 2.50. Repair it.

   ```c
   int stars = 5, people = 2;
   double average = stars / people;
   printf("Average: %.2f\n", average);
   ```

4. Store 7384 seconds in a variable and print it as hours, minutes and seconds, with `/` and `%`. `%02d` prints a number with two digits, and a zero in front when needed.

## Choosing and repeating

Before opening, Jonna looks at two numbers: the share of the sky covered by cloud, and the wind. Too much of either and the dome stays shut.

```c run in="20 35"
#include <stdio.h>

int main(void) {
    int cloud = 0, wind = 0;
    printf("Cloud in percent and wind in km/h: ");
    scanf("%d %d", &cloud, &wind);

    if (wind > 50) {
        printf("Closed. The dome can't turn in this.\n");
    } else if (cloud > 70) {
        printf("Closed. Come for the slide show.\n");
    } else {
        printf("Open at nine.\n");
    }
    return 0;
}
```

```output
Cloud in percent and wind in km/h: Open at nine.
```

The typing isn’t part of the output, so this book prints what was typed under the program. In your terminal you would see `20 35` after the question.

`scanf` reads numbers from the keyboard. The `&` in front of a name means “the place where this variable lives”. `scanf` needs the place, because it has to put something there. Forget the `&` and the compiler warns you. A few chapters from now, this sign gets the room it deserves.

An `if` has its question in round brackets. C takes the first branch whose answer is yes and skips the others. The spaces at the start of a line are for you. C looks at the curly brackets only.

### Yes and no are numbers

```c
bool clear = cloud < 30;
if (clear && !full_moon)
    printf("A good night for galaxies\n");
```

A comparison gives 1 for yes and 0 for no. In an `if`, 0 counts as no and every other number as yes. The type `bool`, with the words `true` and `false`, comes from `stdbool.h`. `&&` means and, `||` means or, `!` turns the answer around.

A branch of one line may stand without brackets. Many people write them anyway, because the day you add a second line is the day you forget them.

That zero-or-not rule has a famous victim: `if (cloud = 100)`. One `=` stores. This line puts 100 into `cloud`, and 100 isn’t 0, so the answer is always yes. The compiler warns with `suggest parentheses around assignment used as truth value`, in case you meant it. You meant `==`.

### Count with for

```c run
#include <stdio.h>

int main(void) {
    int visitors[] = { 23, 41, 0, 17, 30 };
    int total = 0;

    for (int i = 0; i < 5; i++) {
        total += visitors[i];
        printf("Night %d: %2d, total %3d\n", i + 1, visitors[i], total);
    }
    return 0;
}
```

```output
Night 1: 23, total  23
Night 2: 41, total  64
Night 3:  0, total  64
Night 4: 17, total  81
Night 5: 30, total 111
```

`visitors` is an **array**, a row of values of one type. The numbers of its places start at 0, so five values stand at 0 to 4.

A `for` has three parts between its brackets. `int i = 0` happens once, at the start. `i < 5` is asked before every round. `i++` happens after every round. Read it as “start at 0, go on while below 5, count up”. Programmers write this one from memory for the rest of their lives, and get the `<` wrong about once a year.

### Repeat until something changes

```c run in="12|9|-1"
#include <stdio.h>

int main(void) {
    int group = 0, total = 0;

    while (scanf("%d", &group) == 1 && group >= 0) {
        total += group;
        printf("Inside: %d\n", total);
    }
    printf("Doors closed.\n");
    return 0;
}
```

```output
Inside: 12
Inside: 21
Doors closed.
```

`while` asks its question before each round and stops at the first no. Here the question does some work as well. `scanf` gives back how many numbers it read, so a word or the end of the input ends the loop, and so does a number below zero. Because of the `&&`, C looks at `group` only when the reading went well.

There is also `do { … } while (question);`, which asks afterwards and so runs at least once. Inside any loop, `break` leaves it, and `continue` goes straight to the next round.

### A triangle of stars

The observatory’s sign needs a pattern. One star on the first line, two on the second, up to a number that you choose.

```c run in="5"
#include <stdio.h>

int main(void) {
    int lines = 0;
    printf("How many lines? ");
    if (scanf("%d", &lines) != 1 || lines < 1 || lines > 40) {
        printf("A number from 1 to 40, please.\n");
        return 1;
    }

    printf("\n");
    for (int line = 1; line <= lines; line++) {
        for (int star = 1; star <= line; star++)
            printf("*");
        printf("\n");
    }
    return 0;
}
```

```output
How many lines?
*
**
***
****
*****
```

The outer loop makes the lines. For each of them the inner loop runs from start to finish, and it runs as often as the number of the line says.

`scanf` gives back how many values it managed to read. If somebody types `five`, it reads none, the answer isn’t 1, and the program says what it wants. `return 1` from `main` tells the system that something went wrong. By custom 0 is good news and everything else is bad.

### Practice

1. How many lines does this print?

   ```c
   for (int i = 10; i > 0; i -= 3)
       printf("%d\n", i);
   ```

2. Turn the triangle upside down: the longest line first.
3. Turn it into a tree, with 1, 3, 5 and 7 stars, and spaces in front so that they stand in the middle.
4. `while (left > 0); { left -= 5; }` never ends when `left` starts at 25. Why?


## Functions

The dome’s volunteers write the wind in kilometres per hour. The telescope’s manual wants metres per second. The sum is short, and it turns up in four places.

```c run
#include <stdio.h>

double to_ms(double kmh) {
    return kmh / 3.6;
}

int main(void) {
    printf("%.1f m/s\n", to_ms(35));
    printf("%.1f m/s\n", to_ms(50));
    return 0;
}
```

```output
9.7 m/s
13.9 m/s
```

A **function** is a piece of program with a name. Read its first line from left to right: it gives back a `double`, it is called `to_ms`, and it needs one `double`, which it calls `kmh`. `return` ends the function and hands over the result. A function that gives nothing back has the type `void`, and `void` between the brackets means that it needs nothing.

### The compiler reads from the top

```c run fail
#include <stdio.h>

int main(void) {
    printf("%.1f m/s\n", to_ms(35));
    return 0;
}

double to_ms(double kmh) {
    return kmh / 3.6;
}
```

```output
main.c: In function ‘main’:
main.c:4:26: warning: implicit declaration of function ‘to_ms’ [-Wimplicit-function-declaration]
    4 |     printf("%.1f m/s\n", to_ms(35));
      |                          ^~~~~
main.c:4:16: warning: format ‘%f’ expects argument of type ‘double’, but argument 2 has type ‘int’ [-Wformat=]
    4 |     printf("%.1f m/s\n", to_ms(35));
      |             ~~~^         ~~~~~~~~~
      |                |         |
      |                double    int
      |             %.1d
main.c: At top level:
main.c:8:8: error: conflicting types for ‘to_ms’; have ‘double(double)’
    8 | double to_ms(double kmh) {
      |        ^~~~~
main.c:4:26: note: previous implicit declaration of ‘to_ms’ with type ‘int()’
    4 |     printf("%.1f m/s\n", to_ms(35));
      |                          ^~~~~
```

When the compiler reached line 4, it had never heard of `to_ms`. It assumed that the function gives back an `int`, as compilers did fifty years ago, and from there on everything went wrong. (Newer compilers don’t assume anything and stop right there.) Move the function up, or announce it. The announcement is its first line with a semicolon, and is called a **prototype**:

```c
double to_ms(double kmh);
```

Those files you include, such as `stdio.h`, consist mostly of prototypes.

### A function gets a copy

What does this print?

```c run
#include <stdio.h>

void add_guest(int seats_taken) {
    seats_taken = seats_taken + 1;
}

int main(void) {
    int taken = 18;
    add_guest(taken);
    printf("%d\n", taken);
    return 0;
}
```

```output
18
```

Eighteen. The function received the value 18 in a variable of its own, added one to that, and threw it away at the closing bracket. C always hands over a copy. To get something back, return it: `taken = add_guest(taken)`, with a function that ends in `return seats_taken + 1;`. The other way is to hand over the place instead of the value, and that is the next chapter.

A variable made inside a function exists from its line to the closing bracket. The function next door can’t see it, and may use the same name for something else.

### Practice

1. What does this print?

   ```c
   int twice(int n) { return n * 2; }
   /* in main: */
   printf("%d\n", twice(twice(3) + 1));
   ```

2. Write `double to_fahrenheit(double celsius)`. Multiply by 9, divide by 5, add 32. Test it with 0 and 100.
3. The compiler says `control reaches end of non-void function` about this one. For which value would it go wrong?

   ```c
   int price(int age) {
       if (age < 18)
           return 3;
       if (age > 18)
           return 6;
   }
   ```

4. Write `bool is_leap(int year)`. A year is a leap year when 4 divides it, except that a year ending in 00 must be divisible by 400. Try 2000, 2024, 2026 and 2100.

## Arrays and pointers

Two volunteers swap shifts, and you want a function that does it: `swap(friday, saturday)`. With what you know so far it can’t work. The function would get two copies, exchange them neatly, and throw them away. It has to know where the originals live.

```c run
#include <stdio.h>

void swap(int *a, int *b) {
    int keep = *a;
    *a = *b;
    *b = keep;
}

int main(void) {
    int friday = 7, saturday = 12;
    swap(&friday, &saturday);
    printf("Friday %d, Saturday %d\n", friday, saturday);
    return 0;
}
```

```output
Friday 12, Saturday 7
```

Every byte in memory has a number, its **address**. `&friday` is the address of `friday`. A variable that holds an address is a **pointer**, and `int *a` says that `a` is one: it holds the address of an `int`. Inside the function, `*a` means “the thing at that address”.

So the star has two jobs. In a declaration it says “this is a pointer”. In front of a pointer that you use, it says “go there”. Think of a slip of paper with a house number on it. `a` is the slip, `*a` is the house. Copying the slip doesn’t copy the house, and two people with the same slip knock on the same door.

Now you can see what `scanf("%d", &cloud)` is about. `scanf` gets the slip and puts the number in the house.

### A pointer to nowhere

`NULL` is the address that means “nothing here”. Functions use it to say that they found nothing.

```c run
#include <stdio.h>

int *find_free(int seats[], int count) {
    for (int i = 0; i < count; i++)
        if (seats[i] == 0)
            return &seats[i];
    return NULL;
}

int main(void) {
    int seats[4] = { 1, 1, 0, 1 };

    for (int guest = 1; guest <= 2; guest++) {
        int *seat = find_free(seats, 4);
        if (seat == NULL) {
            printf("Guest %d: full\n", guest);
        } else {
            *seat = 1;
            printf("Guest %d: sit down\n", guest);
        }
    }
    return 0;
}
```

```output
Guest 1: sit down
Guest 2: full
```

The first guest gets a place, and `*seat = 1` marks it in the array itself. The second finds nothing. **Never follow a `NULL` pointer.** On your computer that nearly always ends in `Segmentation fault`, which means the program touched memory that isn’t its own. Check first, as this program does.

### An array hands over its address

What will this print on a 64-bit computer, where an `int` has 4 bytes? Think about the second line.

```c run
#include <stdio.h>

void add_one(int *values, size_t count) {
    for (size_t i = 0; i < count; i++)
        values[i]++;
}

int main(void) {
    int visitors[] = { 23, 41, 0, 17, 30 };
    size_t count = sizeof visitors / sizeof visitors[0];

    printf("%zu bytes, %zu values\n", sizeof visitors, count);
    printf("%d\n", *visitors);

    add_one(visitors, count);
    printf("%d %d\n", visitors[0], visitors[4]);
    return 0;
}
```

```output
20 bytes, 5 values
23
24 31
```

When you use an array’s name in a sum or hand it to a function, C turns it into the address of the first value. So `*visitors` is the 23, and `add_one` changed the original without any `&`.

The function receives an address and nothing else. It can’t know how many values follow, so you pass the count along. The division in `main` works only where the array itself was made: all its bytes, divided by the bytes of one. Inside `add_one`, `sizeof values` would be the size of a pointer. `size_t` is the type for sizes and counts, and it is never negative.

### One step is one value

```c
int visitors[] = { 23, 41, 0, 17, 30 };
int *p = visitors;          /* *p is 23, *(p + 1) is 41 */
p += 3;                     /* *p is 17, p[1] is 30     */
```

`p + 1` is the address of the next `int`, four bytes on. C does the multiplication. `p[1]` and `*(p + 1)` are two ways to write the same thing, which is why counting starts at 0: the number says how many steps from the beginning.

### Nobody checks the number

```c
int visitors[5] = { 23, 41, 0, 17, 30 };
visitors[5] = 99;          /* there is no number 5 */
```

This compiles. It is also undefined behaviour, so there is no result to print under it. The 99 goes into whatever lies after the array. That may be nothing, or another variable, which then changes for no reason you can see. The program may stop, or work for a year. Many security holes began as a line like this.

Your defence is to pass counts along, to write `i < count` and never `i <= count`, and to test with the sanitizers that you’ll meet in a later chapter.

### The house was pulled down

```c run fail
#include <stdio.h>

int *best_night(void) {
    int best = 41;
    return &best;
}

int main(void) {
    printf("%d\n", *best_night());
    return 0;
}
```

```output
main.c: In function ‘best_night’:
main.c:5:12: warning: function returns address of local variable [-Wreturn-local-addr]
    5 |     return &best;
      |            ^~~~~
```

`best` exists until the function ends. The slip of paper survives, and the house doesn’t. Return the value itself, or let the caller pass a place to put it. If the thing has to outlive the function, you need the chapter on asking for memory.

### Practice

1. What does this print?

   ```c
   int a = 5, b = 8;
   int *p = &a;
   *p = 6;
   p = &b;
   *p = 9;
   printf("%d %d\n", a, b);
   ```

2. Write `void split(int seconds, int *minutes, int *rest)`, which gives back two results through its pointers. Try it with 754 seconds.
3. Write `int largest(const int *values, size_t count)`. What will you do when `count` is 0?
4. This loop has two faults. Name them.

   ```c
   int grades[4];
   for (int i = 1; i <= 4; i++)
       printf("%d\n", grades[i]);
   ```

5. Turn an array around in place, so that `1 2 3 4 5` becomes `5 4 3 2 1`. Use the `swap` from this chapter.

## Text

The names of stars are hard to spell, and the telescope’s catalogue has 9 characters of room for each. What happens to Betelgeuse?

```c run
#include <stdio.h>
#include <string.h>

int main(void) {
    char star[] = "Vega";
    printf("%s has %zu letters\n", star, strlen(star));
    printf("and takes %zu bytes\n", sizeof star);

    for (size_t i = 0; i < sizeof star; i++)
        printf("%d ", star[i]);
    printf("\n");
    return 0;
}
```

```output
Vega has 4 letters
and takes 5 bytes
86 101 103 97 0
```

Text in C is an array of `char`, and a `char` is a small number that stands for a character: 86 is V. After the last letter comes one more byte with the value 0, written `'\0'`. That zero is how every function finds the end. Four letters, five bytes.

`strlen` counts until it meets the zero, and `printf` with `%s` prints until then. If the zero is missing, they carry on into whatever comes next.

### Fit it in

`snprintf` works like `printf` but writes into an array. You tell it how much room there is, and it never goes past that.

```c run
#include <stdio.h>
#include <string.h>

int main(void) {
    char label[10];
    const char *stars[] = { "Vega", "Betelgeuse" };

    for (int i = 0; i < 2; i++) {
        int need = snprintf(label, sizeof label, "%s", stars[i]);
        printf("[%s]", label);
        if (need >= (int)sizeof label)
            printf(" cut off, needs %d letters", need);
        printf("\n");
    }
    return 0;
}
```

```output
[Vega]
[Betelgeus] cut off, needs 10 letters
```

Nine letters and the zero, then it stops. The number it gives back is the length the text would have had, so you can find out that something was lost.

You will find `strcpy`, `strcat` and `sprintf` in older code. They copy without asking how much room there is. `snprintf` can do the work of all three.

### Comparing

```c run fail
#include <stdio.h>

int main(void) {
    char wish[] = "Vega";
    char star[] = "Vega";
    if (wish == star)
        printf("Same star\n");
    return 0;
}
```

```output
main.c: In function ‘main’:
main.c:6:14: warning: comparison between two arrays [-Warray-compare]
    6 |     if (wish == star)
      |              ^~
main.c:6:14: note: use ‘&wish[0] == &star[0]’ to compare the addresses
```

The two arrays contain the same letters and live at different addresses, and `==` compares the addresses. The compiler suspects that you didn’t mean that. With two pointers it says nothing at all, and the `if` quietly picks the wrong branch. Compare text with `strcmp`, from `string.h`:

```c
if (strcmp(wish, star) == 0)
    printf("Same star\n");
```

It gives 0 when both are equal, a negative number when the first comes earlier in the alphabet, and a positive one when it comes later. Capitals count as earlier than small letters, so `Zeta` comes before `alpha`.

`const char *` is a pointer to the first letter of a text that you won’t change. Text written between double quotes in your program must not be changed, so that is the type for it. If you want to change letters, make an array, as in `char star[] = "Vega"`, and you get your own copy.

### Letter by letter

```c run
#include <ctype.h>
#include <stdio.h>

void shout(char *text) {
    for (char *p = text; *p != '\0'; p++)
        *p = (char)toupper((unsigned char)*p);
}

int main(void) {
    char sign[] = "Mind the 3 steps";
    shout(sign);
    printf("%s\n", sign);
    return 0;
}
```

```output
MIND THE 3 STEPS
```

The pointer `p` walks along the text and stops at the zero. This is the most common loop in all of C. `toupper` makes a capital, and `ctype.h` also has `isdigit`, `isalpha` and `isspace`. They expect an `unsigned char`, hence the cast.

An `é` takes two bytes in UTF-8, the usual way to store text today, and an emoji takes four or more. `strlen("café")` is 5. The functions in `ctype.h` look at one byte at a time, so they work for plain English letters and leave the others alone.

### Read a line

`scanf` with `%s` stops at the first space and doesn’t know how big your array is. Use `fgets`: it reads a whole line and respects the size.

```c run in="Barnard's Star"
#include <stdio.h>
#include <string.h>

int main(void) {
    char name[40];
    printf("Which star? ");
    if (fgets(name, sizeof name, stdin) == NULL)
        return 1;

    name[strcspn(name, "\n")] = '\0';
    printf("Looking for [%s]\n", name);
    return 0;
}
```

```output
Which star? Looking for [Barnard's Star]
```

`stdin` is the keyboard. `fgets` keeps the `\n` from the Enter key at the end of the text. `strcspn` finds the place of the first `\n`, or the end if there is none, and a zero goes there. When there is nothing left to read, `fgets` gives back `NULL`.

### From text to a number

```c run in="37x"
#include <errno.h>
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    char line[40];
    printf("Visitors: ");
    if (fgets(line, sizeof line, stdin) == NULL)
        return 1;

    char *end;
    errno = 0;
    long n = strtol(line, &end, 10);
    if (end == line || (*end != '\n' && *end != '\0') || errno != 0)
        printf("That isn't a whole number.\n");
    else
        printf("Noted: %ld\n", n);
    return 0;
}
```

```output
Visitors: That isn't a whole number.
```

`strtol` turns the beginning of a text into a `long` and leaves in `end` the place where it stopped. The question then has three parts. Did it move at all? Did it stop at the end of the line? Did the number fit? `errno` is a variable in which library functions leave the reason for a failure. The 10 is the base, ordinary decimal.

`atoi` does the same in five letters. It also makes 0 out of `hello` and never mentions it.

### Practice

1. How many bytes does `char city[] = "Oslo";` take, and what does `strlen(city)` give?
2. Write `int count_letter(const char *text, char letter)` and count the letter `e` in `Betelgeuse`.
3. A friend checks a password with `if (password == "saturn")`. Explain to her why it never works.
4. What does this print, and why is it not `Vega`?

   ```c
   char star[] = "Vega";
   star[2] = '\0';
   printf("%s\n", star);
   ```

## Your own kinds of thing

One night in the log is a date, a number of visitors and a temperature. Three separate arrays would do it, until someone sorts one of them and forgets the others.

```c run
#include <stdio.h>

struct night {
    char date[11];
    int visitors;
    double degrees;
};

int main(void) {
    struct night log[] = {
        { "2026-10-02", 23, 6.5 },
        { "2026-10-03", 41, 2.0 },
        { .date = "2026-10-09", .visitors = 17, .degrees = -1.5 },
    };
    int count = sizeof log / sizeof log[0];

    log[0].visitors += 2;
    for (int i = 0; i < count; i++)
        printf("%s %3d %5.1f\n",
               log[i].date, log[i].visitors, log[i].degrees);
    return 0;
}
```

```output
2026-10-02  25   6.5
2026-10-03  41   2.0
2026-10-09  17  -1.5
```

A `struct` puts several values under one name. Its parts are called **members**, and you reach them with a dot. The third night names its members, which takes more typing and survives when somebody adds a member in the middle. The date has 10 characters, so its array has 11 places.

### Give the function a pointer

```c run
#include <stdio.h>

typedef struct {
    char date[11];
    int visitors;
} Night;

void add_visitors(Night *n, int more) {
    n->visitors += more;
}

void print_night(const Night *n) {
    printf("%s: %d\n", n->date, n->visitors);
}

int main(void) {
    Night friday = { "2026-10-02", 23 };
    Night copy = friday;

    add_visitors(&friday, 4);
    print_night(&friday);
    print_night(&copy);
    return 0;
}
```

```output
2026-10-02: 27
2026-10-02: 23
```

`typedef` gives a type a new name, and spares you writing `struct` each time. `n->visitors` means `(*n).visitors`: follow the pointer, then take the member. C programmers read the arrow as “the visitors of n”.

`Night copy = friday` copies everything inside, arrays included. A struct handed to a function is copied as well, so big ones usually travel by pointer. `const Night *` says that the function will only look.

### A list of names for numbers

```c run
#include <stdio.h>

typedef enum { CLEAR, HAZY, CLOUDY, SKY_COUNT } Sky;

const char *sky_name(Sky s) {
    switch (s) {
    case CLEAR:  return "clear";
    case HAZY:   return "hazy";
    case CLOUDY: return "cloudy";
    case SKY_COUNT: break;
    }
    return "?";
}

int main(void) {
    Sky nights[] = { CLEAR, CLOUDY, CLEAR, HAZY, CLEAR };
    int seen[SKY_COUNT] = { 0 };

    for (int i = 0; i < 5; i++)
        seen[nights[i]]++;
    for (int s = 0; s < SKY_COUNT; s++)
        printf("%-7s %d\n", sky_name((Sky)s), seen[s]);
    return 0;
}
```

```output
clear   3
hazy    1
cloudy  1
```

An `enum` gives names to the numbers 0, 1, 2 and so on. The last name here isn’t a kind of sky. It stands for how many there are, and it grows by itself when you add one.

`switch` jumps to the `case` that matches and runs on from there. Each case here ends in a `return`. Where there is none, write `break;`, or C walks straight into the next case. With gcc, `-Wextra` warns you about that. The clang on a Mac wants `-Wimplicit-fallthrough` for it. `-Wall` tells you when a `switch` over an `enum` leaves out a name.

`{ 0 }` fills a whole array with zeros. `%-7s` prints text at the left side of a space seven wide.

### Sort them

The library has a sorting function that works for every type, because you tell it how to compare two things.

```c run
#include <stdio.h>
#include <stdlib.h>

typedef struct { char date[11]; int visitors; } Night;

int by_visitors(const void *a, const void *b) {
    const Night *x = a, *y = b;
    return (y->visitors > x->visitors) - (y->visitors < x->visitors);
}

int main(void) {
    Night log[] = {
        { "2026-10-02", 23 }, { "2026-10-03", 41 }, { "2026-10-09", 17 }
    };
    size_t count = sizeof log / sizeof log[0];

    qsort(log, count, sizeof log[0], by_visitors);
    for (size_t i = 0; i < count; i++)
        printf("%s %d\n", log[i].date, log[i].visitors);
    return 0;
}
```

```output
2026-10-03 41
2026-10-02 23
2026-10-09 17
```

`qsort` gets the array, the count, the size of one item, and the name of your function. It calls that function again and again with two addresses. A name without brackets is the address of the function itself, and C can pass those around too.

`void *` is an address of something unknown. `qsort` was written long before your `Night`, so it can’t name the type, and your first line gives it back. The answer must be negative when `a` goes first and positive when `b` does. The strange subtraction of two comparisons gives 1, 0 or -1. Many programs write `y->visitors - x->visitors`, which is shorter and goes wrong with very large numbers.

### Practice

1. Make a `struct` for a telescope with a name and an opening in millimetres. Print two of them.
2. What does this print?

   ```c
   typedef struct { int x; } Point;
   void move(Point p) { p.x = 10; }
   /* in main: */
   Point p = { 3 };
   move(p);
   printf("%d\n", p.x);
   ```

3. Sort the nights by date. Why does `strcmp` give the right order for dates written like `2026-10-02`, and not for `2 October 2026`?
4. Add `FOGGY` to the `enum` above, before `SKY_COUNT`, and compile without changing anything else. What does the compiler tell you?

## Files and the command line

For months the log was a text file. Jonna types one line per night: date, visitors, temperature.

```text file=log.txt
2026-10-02 23 6.5
2026-10-03 41 2.0
2026-10-09 seventeen
2026-10-14 30 -1.5
```

```c run
#include <stdio.h>

int main(void) {
    FILE *f = fopen("log.txt", "r");
    if (f == NULL) {
        perror("log.txt");
        return 1;
    }

    char line[100], date[11];
    int number = 0, visitors = 0, total = 0;
    double degrees = 0;
    while (fgets(line, sizeof line, f) != NULL) {
        number++;
        int got = sscanf(line, "%10s %d %lf",
                         date, &visitors, &degrees);
        if (got != 3) {
            fprintf(stderr, "line %d: can't read this\n", number);
            continue;
        }
        total += visitors;
    }
    fclose(f);
    printf("%d visitors\n", total);
    return 0;
}
```

```output
94 visitors
line 3: can't read this
```

`fopen` opens a file, here for reading (`"r"`), and gives you a pointer to a `FILE`. What’s in there is the library’s business. You pass the pointer to every other function, and when you are done `fclose` ends the work.

`sscanf` is `scanf` for a piece of text. `%10s` reads at most ten characters, so that `date` can’t overflow, and `%lf` reads into a `double`. (Reading needs `%lf`, printing needs only `%f`. That is history, not logic.) It gives back how many gaps it filled, and with three expected, anything else is a bad line.

Complaints go to `stderr`, a second channel to the screen. When somebody saves the output with `./log > total.txt`, the complaints still reach their eyes. The book prints that channel after the normal one.

### The file isn’t there

With a misspelt name, the same program says `lgo.txt: No such file or directory`. C has no exceptions. A function that fails says so in its return value, and you look at it or you don’t. `perror` prints your text and the reason that `errno` holds. Skip the check, and the next function gets a `NULL` to work with.

### Write a file

```c
FILE *f = fopen("report.txt", "w");
if (f == NULL) { perror("report.txt"); return 1; }
fprintf(f, "Visitors: %d\n", 94);
if (fclose(f) != 0) { perror("report.txt"); return 1; }
```

`"w"` starts an empty file and **wipes the old one**, if there was one. `"a"` adds at the end. The text waits in memory and may only reach the disk at `fclose`, so a full disk can show up there, and for a file that matters you check that call too.

### Count the words in a file

A program can be told what to do when it starts, as in `./words log.txt`. `main` then takes two parameters. `argc` is the number of words, and `argv` is an array with their texts. `argv[0]` is the name of the program itself, and `argv[1]` is the first word after it. Everything arrives as text, even a number.

This one counts lines, words and characters, the way the Unix program `wc` does.

```c run args="log.txt"
#include <ctype.h>
#include <stdbool.h>
#include <stdio.h>

int main(int argc, char *argv[]) {
    if (argc != 2) {
        fprintf(stderr, "Usage: %s FILE\n", argv[0]);
        return 1;
    }
    FILE *f = fopen(argv[1], "r");
    if (f == NULL) {
        perror(argv[1]);
        return 1;
    }

    long lines = 0, words = 0, bytes = 0;
    bool inside = false;
    int c;
    while ((c = fgetc(f)) != EOF) {
        bytes++;
        if (c == '\n')
            lines++;
        if (isspace(c)) {
            inside = false;
        } else if (!inside) {
            inside = true;
            words++;
        }
    }
    fclose(f);
    printf("%ld lines, %ld words, %ld bytes\n", lines, words, bytes);
    return 0;
}
```

```output
4 lines, 11 words, 76 bytes
```

`fgetc` reads one character and returns an `int`, because it needs one extra value, `EOF`, to say that the file is finished.

Counting spaces would give the wrong number as soon as somebody types two in a row. The program remembers instead whether it is inside a word. A word is counted once, at the step from outside to inside. A variable that remembers which situation you are in is called a **state**, and half the programs that read text are built around one.

### Practice

1. Write a program that prints a file with a number in front of each line. The name comes from the command line.
2. Somebody wants to read the log and opens it with `fopen("log.txt", "w")`. What happens, and when will he notice?
3. Print the coldest night in `log.txt`, with its date.
4. A `char c` in the loop `while ((c = fgetc(f)) != EOF)` may end too early or never. Explain why.

## Asking for memory

How many nights will the log have by the end of the year? Nobody knows, and an array needs its size when you write the program. So start small and ask the system for more when it’s full.

```c run in="23 41 0 17 30"
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int *items;
    size_t count, room;
} List;

int list_add(List *list, int value) {
    if (list->count == list->room) {
        size_t room = list->room == 0 ? 4 : list->room * 2;
        int *more = realloc(list->items, room * sizeof *more);
        if (more == NULL)
            return 0;
        list->items = more;
        list->room = room;
    }
    list->items[list->count++] = value;
    return 1;
}

int main(void) {
    List log = { NULL, 0, 0 };
    int visitors = 0;

    while (scanf("%d", &visitors) == 1)
        if (!list_add(&log, visitors)) {
            fprintf(stderr, "Out of memory\n");
            free(log.items);
            return 1;
        }

    printf("%zu nights, room for %zu\n", log.count, log.room);
    printf("Last: %d\n", log.items[log.count - 1]);
    free(log.items);
    return 0;
}
```

```output
5 nights, room for 8
Last: 30
```

This is the list that grows by itself in Python or JavaScript, built by hand. Take it apart in the order in which it lives.

`realloc(old, size)` asks for a block of `size` bytes, copies the old contents into it, and gives back its address. When `old` is `NULL` it hands out a new block. The size is a number of items times the bytes of one, and `sizeof *more` finds the second for you.

The answer may be `NULL`, when there is no memory left. That is why it first goes into `more`. Had it gone straight into `list->items`, a failure would have overwritten the only slip of paper that says where the old block is.

`room == 0 ? 4 : room * 2` is a choice inside a sum: if the question gets a yes take the 4, otherwise the other one. Doubling means that a long list is copied seldom.

Finally, `free` gives the block back. (If nobody types a number, `Last` looks at an item that isn’t there. Exercise 1 asks you to repair that.)

### malloc and free

The plain request is `malloc`. You get a block with leftovers in it. `calloc` gives you one full of zeros.

```c run
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char *join(const char *a, const char *b) {
    size_t size = strlen(a) + strlen(b) + 1;
    char *text = malloc(size);
    if (text != NULL)
        snprintf(text, size, "%s%s", a, b);
    return text;
}

int main(void) {
    char *name = join("log-", "2026.txt");
    if (name == NULL)
        return 1;
    printf("%s\n", name);
    free(name);
    return 0;
}
```

```output
log-2026.txt
```

The local variables of a function vanish when it ends. A block from `malloc` stays until somebody frees it, so `join` can return one. The `+ 1` is for the zero at the end. It is the most forgotten `+ 1` in the world.

Whoever calls `join` now has a duty: free this. The language can’t express that, so people write it in a comment above the function.

### Three ways to get it wrong

- **Never freeing.** The program holds more and more memory. This is a **leak**. In a program that runs for a second it hardly matters. In one that runs for a month it does.
- **Using after freeing.** The block may already belong to something else. Reading or writing there is undefined behaviour.
- **Freeing twice.** Undefined as well, and it can damage the list in which the library keeps its blocks.

The compiler catches the short cases:

```c run fail
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *seats = malloc(4 * sizeof *seats);
    if (seats == NULL)
        return 1;
    seats[0] = 25;
    free(seats);
    printf("%d\n", seats[0]);
    return 0;
}
```

```output
main.c: In function ‘main’:
main.c:10:5: warning: pointer ‘seats’ used after ‘free’ [-Wuse-after-free]
   10 |     printf("%d\n", seats[0]);
      |     ^~~~~~~~~~~~~~~~~~~~~~~~
main.c:9:5: note: call to ‘free’ here
    9 |     free(seats);
      |     ^~~~~~~~~~~
```

Between the `free` and the mistake there are usually three functions and two files, and then no warning comes. Some people set a pointer to `NULL` after freeing it. A stale slip of paper then turns into an empty one, and the program stops at the spot.

### Practice

1. Make the first program safe when no number was typed.
2. How many bytes does `malloc(10 * sizeof(double))` ask for, and how many numbers fit in?
3. Find the leak.

   ```c
   char *name = join("log-", "2026.txt");
   name = join(name, ".bak");
   printf("%s\n", name);
   free(name);
   ```

4. Write `char *copy_text(const char *text)`, which returns a copy that can be changed. Free it in `main`.

## Bigger programs, fewer mistakes

`List` is useful in more than one program. Put it in a file of its own, and split that in two: what others need to know, and how it’s done.

The first is a **header**, `visits.h`:

```c
#ifndef VISITS_H
#define VISITS_H

#include <stddef.h>

/* The mean of count numbers, or 0 if there are none. */
double mean(const int *values, size_t count);

#endif
```

The second is `visits.c`:

```c
#include "visits.h"

double mean(const int *values, size_t count) {
    double total = 0;
    for (size_t i = 0; i < count; i++)
        total += values[i];
    return count == 0 ? 0 : total / (double)count;
}
```

Your program includes the header and uses the function:

```c
#include <stdio.h>
#include "visits.h"

int main(void) {
    int visitors[] = { 23, 41, 17 };
    printf("%.1f\n", mean(visitors, 3));
    return 0;
}
```

`#include` pastes the text of a file into this one. Quotes mean “a file of mine”, angle brackets mean “from the library”. The lines with `#ifndef`, `#define` and `#endif` stop it from being pasted twice when two other headers ask for it. The body of the function stays out of the header, or every file that includes it would bring its own copy of `mean`.

Compile both `.c` files together:

```console
gcc -std=c17 -Wall -Wextra -o report report.c visits.c
```

What if you leave out `visits.c`? The message ends like this:

```text
report.c:(.text+0x3d): undefined reference to `mean'
collect2: error: ld returned 1 exit status
```

There is no line number, because it comes from another program. The compiler was happy: the header promised a `mean`. The **linker**, which joins the translated files into one program, looked for it and found nothing. `undefined reference` always means a missing file, a missing library, or a misspelt name.

### Let make do the typing

Write the commands down once, in a file called `Makefile`:

```makefile
CFLAGS = -std=c17 -Wall -Wextra -g

report: report.o visits.o
	$(CC) -o report report.o visits.o

report.o visits.o: visits.h

clean:
	rm -f report *.o
```

Now `make` builds the program. A rule names the thing to make, then what it’s made from. `make` compares the times of the files and repeats only what is out of date, and it knows by itself how to turn a `.c` into an `.o`. **The line under a rule must begin with a Tab.** With spaces you get `missing separator`, a message that has puzzled people since the seventies.

### When the answer is wrong

This program should print the warmest of three winter nights.

```c run
#include <stdio.h>

int largest(const int *values, int count) {
    int best = 0;
    for (int i = 0; i < count; i++)
        if (values[i] > best)
            best = values[i];
    return best;
}

int main(void) {
    int degrees[] = { -4, -9, -2 };
    printf("Warmest: %d\n", largest(degrees, 3));
    return 0;
}
```

```output
Warmest: 0
```

It says zero, and no night had zero degrees. You could add `printf` lines. Or you can stop the program in the middle and look.

### Stop time with gdb

Compile with `-g`, which keeps the names and line numbers, and start the **debugger**:

```console
gcc -std=c17 -Wall -Wextra -g -o warmest warmest.c
gdb ./warmest
```

It waits for commands behind `(gdb)`. This is a session, with the long address shortened:

```text
(gdb) break largest
Breakpoint 1 at 0x1178: file warmest.c, line 4.
(gdb) run
Breakpoint 1, largest (values=0x7ff..., count=3) at warmest.c:4
4           int best = 0;
(gdb) next
5           for (int i = 0; i < count; i++)
(gdb) next
6               if (values[i] > best)
(gdb) print best
$1 = 0
(gdb) print values[0]
$2 = -4
```

The program stands still before line 6, and there is the trouble: `best` is 0 although the program hasn’t looked at a single night. Nothing below zero will ever beat it. Begin with `best = values[0]`.

| Command | Does |
| --- | --- |
| `break name`, `break 12` | Stop at a function, or a line |
| `run`, `continue` | Start, go on to the next stop |
| `next`, `step` | One line, or into the function |
| `print x`, `backtrace` | Show a value, show who called whom |

On a Mac the debugger is `lldb`. There, write `b` for `break` and `bt` for `backtrace`. The other commands in this table are the same. After a `Segmentation fault`, start the program in the debugger, type `run`, and then `backtrace`. It names the line.

### Behaviour that nobody defined

The C standard has a list of things a program must not do: go past the end of an array, use freed memory, overflow an `int`, read a variable with nothing in it, follow a `NULL`. When it happens anyway, the standard promises nothing for the *whole run*, and compilers use that. They assume that you never do it, and drop code that would only matter if you did.

So “it works on my computer” proves little in C. A program with undefined behaviour can pass every test and fail after a new version of the compiler.

### Let the sanitizers look

The compiler can build checks into your program. It gets slower, so use this while testing:

```console
gcc -std=c17 -Wall -Wextra -g -fsanitize=address,undefined \
    -o log log.c
./log
```

Run the program as usual. At the first step out of bounds it stops and prints a report. The first line gives the kind of mistake, such as `heap-buffer-overflow` or `heap-use-after-free`. The lines that begin with `#0`, `#1` show where, with file and line number, and further down it says where that memory was requested. The other half, `undefined`, reports things like an overflowing `int` with the line and the numbers.

Read the first line, then the first of the numbered lines that names a file of yours. Skip the rest. It is long and mostly addresses. On Linux you also get a list of leaks when the program ends.

They check only what really happens in this run. Test with an empty file, one line, and a line that’s much too long.

### Say what must be true

```c
assert(count > 0);                  /* first line of largest */

int cold[] = { -4, -9, -2 }, one[] = { 7 };     /* in main */
assert(largest(cold, 3) == -2);
assert(largest(one, 1) == 7);
```

`assert` comes from `assert.h`. It stops the program with the file and line when its question gets a no. Inside a function it guards against a wrong call. In `main`, a row of them is a small set of tests that you can run after each change. Don’t use it for what people type: a build with `-DNDEBUG` removes every `assert`.

### Practice

1. Which files does `make` compile again after a change in `visits.c`? And after one in `visits.h`?
2. Somebody puts the whole body of `mean` in the header and includes it in two `.c` files. What will the linker say?
3. Which of these are undefined behaviour: `5 / 2`, `INT_MAX + 1`, `values[-1]` on an array, `strlen("")`, reading an `int` that never got a value?
4. This compiles without a warning. What will the sanitizer call it?

   ```c
   char *copy = malloc(strlen(name));
   if (copy != NULL)
       strcpy(copy, name);
   ```

5. Write three `assert` lines for `is_leap` from the chapter on functions. Which years are worth testing?

## Project: a small shell

A shell reads a line, starts the program you named, waits until it has finished, and asks again. You have used one since the first page. This one takes about fifty lines, and it needs Linux, a Mac or WSL, because it talks to the system in the Unix way.

### Step 1: cut the line into words

`strtok` cuts a text at every character from a list. It puts zeros into the text itself, so give it an array that may be changed.

```c
char *w = strtok(line, " \t\n");
while (w != NULL && n < MAX_WORDS - 1) {
    words[n++] = w;
    w = strtok(NULL, " \t\n");
}
words[n] = NULL;
```

The first call gets the line. Later calls get `NULL`, which means “go on in the same one”. The words aren’t copied. Each pointer leads into `line`, so `line` has to stay alive as long as you use them. Words that don’t fit into the array are left out. The row ends with a `NULL`, because the next step wants it that way.

### Step 2: start another program

Unix splits this into two moves. `fork` makes a copy of the running program, and from that line on there are two of them. `execvp` then replaces the copy with another program.

```c run
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    char *words[] = { "echo", "Saturn", "is", "up", NULL };

    pid_t child = fork();
    if (child < 0) { perror("fork"); return 1; }
    if (child == 0) {
        execvp(words[0], words);
        perror(words[0]);
        _exit(127);
    }
    int status = 0;
    waitpid(child, &status, 0);
    printf("Done, status %d\n", WEXITSTATUS(status));
    return 0;
}
```

```output
Saturn is up
Done, status 0
```

`fork` returns twice. The copy, called the **child**, gets 0. The original gets the number of its child, or -1 if no copy could be made. That is how each knows who it is.

If `execvp` works, it never comes back, since the program that called it has been replaced. So the line after it runs only when it failed. `_exit(127)` then ends the copy at once, and 127 is what shells use for “command not found”. Meanwhile the original waits for its child, and `WEXITSTATUS` takes out the number that the child’s `main` returned.

### Step 3: some words the shell does itself

`cd` can’t be a separate program. A child would change its own folder and then disappear. The shell has to do that itself, and `exit` too.

```c run in="echo The dome is open|cd nowhere|cd /|pwd|ehco|exit"
#include <stdio.h>
#include <string.h>
#include <sys/wait.h>
#include <unistd.h>

#define MAX_WORDS 32

static int split(char *line, char *words[]) {
    int n = 0;
    char *w = strtok(line, " \t\n");
    while (w != NULL && n < MAX_WORDS - 1) {
        words[n++] = w;
        w = strtok(NULL, " \t\n");
    }
    words[n] = NULL;
    return n;
}

static void run(char *words[]) {
    fflush(stdout);
    pid_t child = fork();
    if (child < 0) { perror("fork"); return; }
    if (child == 0) {
        execvp(words[0], words);
        perror(words[0]);
        _exit(127);
    }
    int status = 0;
    waitpid(child, &status, 0);
    if (WIFEXITED(status) && WEXITSTATUS(status) != 0)
        printf("(status %d)\n", WEXITSTATUS(status));
}

int main(void) {
    char line[256], *words[MAX_WORDS];
    for (;;) {
        printf("dome> ");
        fflush(stdout);
        if (fgets(line, sizeof line, stdin) == NULL) break;
        int n = split(line, words);
        if (n == 0) continue;
        if (strcmp(words[0], "exit") == 0) break;
        if (strcmp(words[0], "cd") == 0) {
            if (n != 2) fprintf(stderr, "cd needs one folder\n");
            else if (chdir(words[1]) != 0) perror(words[1]);
        } else {
            run(words);
        }
    }
    printf("Good night\n");
    return 0;
}
```

```output
dome> The dome is open
dome> dome> dome> /
dome> (status 127)
dome> Good night
nowhere: No such file or directory
ehco: No such file or directory
```

`for (;;)` is a loop with no question, so it goes on until a `break`. `printf` keeps text in memory for a while before it shows it, and `fflush(stdout)` sends it out now. Without that, the words of the child could come out before the prompt, for example when the output goes into a file.

`static` in front of a function means “only for this file”. The compiler then warns you about one that nobody uses.

Compile it, start it, and run `ls -l` or even `gcc` inside it. Quotes, `|` and `>` don’t work: the shell passes them on as ordinary words. That is the next thing to build, and `man 2 pipe` and `man 2 dup2` tell you how.

### Practice

1. Type `ls *.c` in your shell. Why does `ls` complain, although there are `.c` files?
2. Add a command `help` that lists the words the shell does itself. Why must it go before `run`?
3. A line longer than 255 characters is cut in two, and the second half runs as a command. Make the shell refuse such a line.
4. Let the prompt show the status of the last command, like `dome 127>`.

## Quick reference

### Types and gaps

| Type | Print | Read with scanf |
| --- | --- | --- |
| `int` | `%d` | `%d` |
| `long`, `long long` | `%ld`, `%lld` | the same |
| `size_t` | `%zu` | `%zu` |
| `double` | `%f`, `%.2f` | `%lf` |
| `char` | `%c` | `" %c"`, with a space |
| `char *` | `%s` | `%39s` for room of 40 |

### Reading declarations

| Written | Means |
| --- | --- |
| `int *p` | Address of an int |
| `const char *s` | Text you may look at |
| `int a[5]`, `int m[3][4]` | Five ints, three rows of four |
| `p->x`, `(*p).x` | Member x of the struct p leads to |
| `&x`, `*p` | Address of x, the thing at p |

### From the library

| Header | Has |
| --- | --- |
| `stdio.h` | `printf`, `snprintf`, `fgets`, `fopen`, `perror` |
| `stdlib.h` | `malloc`, `realloc`, `free`, `strtol`, `qsort`, `exit` |
| `string.h` | `strlen`, `strcmp`, `strchr`, `strstr`, `memcpy`, `memset` |
| `ctype.h` | `isdigit`, `isspace`, `toupper` |
| `math.h` | `sqrt`, `pow`, `fabs`. Link with `-lm` |
| `stdint.h` | `int64_t`, `uint8_t` |

Compile with `gcc -std=c17 -Wall -Wextra -g -fsanitize=address,undefined` while testing, and with `-O2` in place of the last two for the finished program.

## Answers

### Your first program

1. Two lines, `Moonrise` and `at 21:40`. The first `printf` has no `\n`, so the second goes on where it stopped.
2. `print` should be `printf`. A comma is missing between the text and the 9, and a semicolon after the bracket. The compiler reports the last two as errors. The first gives a warning, and then an `undefined reference`, because C allows for a function called `print` somewhere else.
3. The visitors are a sum of their own, so they need brackets.

   ```c run
   #include <stdio.h>

   int main(void) {
       printf("Takings: %d\n", (23 + 18) * 6);
       return 0;
   }
   ```

   ```output
   Takings: 246
   ```

   Without them C multiplies first, as you learned in school, and gets 131.

### Values and their sizes

1. `3 1 3.5`. Two whole numbers divide to a whole number, and `%` gives the rest. In `a / 2.0` one side is a `double`, so the division is exact.
2. The gap `%.0f` shows no decimals.

   ```c run
   #include <stdio.h>

   int main(void) {
       printf("%.0f metres\n", 299792458 * 1.28);
       return 0;
   }
   ```

   ```output
   383734346 metres
   ```

   The 1.28 makes the whole sum a `double`. That’s lucky, because 384 million would still fit in an `int` and the distance to the Sun wouldn’t.
3. Write `double average = (double)stars / people;`. The cast has to come before the division. `(double)(stars / people)` would convert a 2 that has already lost its half.
4. Take the hours out first, then work with what is left.

   ```c run
   #include <stdio.h>

   int main(void) {
       int all = 7384;
       printf("%d:%02d:%02d\n", all / 3600, all % 3600 / 60, all % 60);
       return 0;
   }
   ```

   ```output
   2:03:04
   ```

   `all % 3600` is the part that doesn’t fill an hour, and dividing by 60 turns it into minutes.

### Choosing and repeating

1. Four: 10, 7, 4 and 1. The next value is -2, and -2 is not above 0.
2. Count down in the outer loop, `for (int line = lines; line >= 1; line--)`. The inner loop stays as it was, because it only asks how long this line is.
3. Line number n needs 2n - 1 stars, and `lines - n` spaces in front of them.

   ```c run
   #include <stdio.h>

   int main(void) {
       int lines = 4;
       for (int n = 1; n <= lines; n++) {
           for (int i = 0; i < lines - n; i++) printf(" ");
           for (int i = 0; i < 2 * n - 1; i++) printf("*");
           printf("\n");
       }
       return 0;
   }
   ```

   ```output
      *
     ***
    *****
   *******
   ```

4. The semicolon after `while (left > 0)` is a complete, empty instruction, and the loop repeats that. The block below would run after the loop, which never ends. `-Wall` warns about it, and even points out that the block looks as if it belonged to the `while`.

### Functions

1. 14. The inner call gives 6, one more is 7, and twice that is 14.
2. Use decimals in the sum, or `9 / 5` becomes 1.

   ```c run
   #include <stdio.h>

   double to_fahrenheit(double celsius) {
       return celsius * 9 / 5 + 32;
   }

   int main(void) {
       printf("%.0f %.0f\n", to_fahrenheit(0), to_fahrenheit(100));
       return 0;
   }
   ```

   ```output
   32 212
   ```

   In this version `celsius * 9` comes first and is a `double`, so everything after it is one too.
3. For 18. Neither question gets a yes, and the function ends without an answer. Using that missing answer is undefined behaviour. Drop the second `if` and write `return 6;`.
4. One expression can say it all.

   ```c run
   #include <stdbool.h>
   #include <stdio.h>

   bool is_leap(int year) {
       return year % 4 == 0 && (year % 100 != 0 || year % 400 == 0);
   }

   int main(void) {
       int years[] = { 2000, 2024, 2026, 2100 };
       for (int i = 0; i < 4; i++)
           printf("%d %d\n", years[i], is_leap(years[i]));
       return 0;
   }
   ```

   ```output
   2000 1
   2024 1
   2026 0
   2100 0
   ```

   The brackets matter. `&&` goes before `||`, so without them the last question would stand alone.

### Arrays and pointers

1. `6 9`. The pointer first leads to `a`, then to `b`. Changing `p` itself moves the slip of paper and leaves both houses as they are.
2. The function writes to the two places it was given.

   ```c run
   #include <stdio.h>

   void split(int seconds, int *minutes, int *rest) {
       *minutes = seconds / 60;
       *rest = seconds % 60;
   }

   int main(void) {
       int m = 0, s = 0;
       split(754, &m, &s);
       printf("%d min %d s\n", m, s);
       return 0;
   }
   ```

   ```output
   12 min 34 s
   ```

3. Start with `values[0]` and compare the others with it, as the chapter on bigger programs does. With a count of 0 there is no `values[0]` and no honest answer. Either say in a comment that it isn’t allowed and check with `assert`, or return a `bool` and hand the result over through a pointer.
4. The array was never filled, so it holds leftovers. And the loop runs from 1 to 4, while the places are 0 to 3.
5. Exchange the first with the last, the second with the one before the last, and stop in the middle: `for (int i = 0; i < n / 2; i++) swap(&a[i], &a[n - 1 - i]);`. If you go all the way to `n`, every pair is exchanged twice and nothing seems to happen.

### Text

1. Five bytes, and `strlen` gives 4. The size includes the zero at the end, the length doesn’t.
2. Walk to the zero and count. It gives 4.

   ```c run
   #include <stdio.h>

   int count_letter(const char *text, char letter) {
       int n = 0;
       for (; *text != '\0'; text++)
           if (*text == letter) n++;
       return n;
   }

   int main(void) {
       printf("%d\n", count_letter("Betelgeuse", 'e'));
       return 0;
   }
   ```

   ```output
   4
   ```

   Moving `text` is fine. It is the function’s own copy of the address.
3. `==` asks whether both texts live at the same address. What the visitor typed is in one array and `"saturn"` is somewhere else, so the answer is always no. She needs `strcmp(password, "saturn") == 0`.
4. `Ve`. Every function stops at the first zero. The `a` is still in memory behind it, and nobody looks there.

### Your own kinds of thing

1. The names are fixed texts, so a pointer will do.

   ```c run
   #include <stdio.h>

   typedef struct { const char *name; int opening; } Telescope;

   int main(void) {
       Telescope all[] = { { "Big Bertha", 400 }, { "Pip", 90 } };
       for (int i = 0; i < 2; i++)
           printf("%s: %d mm\n", all[i].name, all[i].opening);
       return 0;
   }
   ```

   ```output
   Big Bertha: 400 mm
   Pip: 90 mm
   ```

2. 3. `move` changed its own copy. With `void move(Point *p) { p->x = 10; }` and `move(&p)` it would print 10.
3. The comparing function becomes `return strcmp(x->date, y->date);`. `strcmp` compares from left to right, and in `2026-10-02` the biggest unit comes first and every part has a fixed width. In `2 October 2026` the day would decide, and October would come before September.
4. It warns that the value `FOGGY` is not handled in the `switch`. Everything else adapts by itself: `SKY_COUNT` is now 4, and so is the size of `seen`.

### Files and the command line

1. Start from the program that reads the log, take the name from `argv[1]`, and use `printf("%3d  %s", ++number, line);` in the loop. There is no `\n` in it, since `fgets` left the one from the file in place.
2. `"w"` opens the file for writing and empties it at once. The loop reads nothing, prints nothing, and the log is gone. He notices when he looks for October. It needs `"r"`, and a check for `NULL`.
3. Take the reading loop from the chapter, and keep the best line so far in two more variables, `low` and `coldest`:

   ```c
   if (coldest[0] == '\0' || degrees < low) {
       low = degrees;
       snprintf(coldest, sizeof coldest, "%s", date);
   }
   ```

   `coldest` starts as an empty text, `char coldest[11] = "";`, and that is how the program knows that it hasn’t seen a night yet. Starting with `low = 0` alone would be the mistake from the chapter on bigger programs: a log from July would have no coldest night. This one gives 2026-10-14.
4. `EOF` is a negative number outside the range of characters. Stored in a `char`, it looks like an ordinary byte. Where `char` can be negative, a byte with the value 255 looks like the end and stops the loop early. Where it can’t, nothing ever equals `EOF`.

### Asking for memory

1. Ask before you look: `if (log.count > 0) printf("Last: %d\n", …);`. With no numbers, `log.count - 1` isn’t even -1. A `size_t` is never negative, so it turns into a gigantic number.
2. 80 bytes, room for ten. Counting in bytes yourself, as in `malloc(10)`, would leave room for one and a quarter.
3. The second `join` returns a new block, and its address replaces the old one in `name`. Nobody knows the first block any more, so nobody can free it. Use a second variable, and free both.
4. The length plus one, a check, and a copy.

   ```c
   char *copy_text(const char *text) {
       size_t size = strlen(text) + 1;
       char *copy = malloc(size);
       if (copy != NULL)
           memcpy(copy, text, size);
       return copy;
   }
   ```

   `memcpy` copies a number of bytes, and `size` includes the zero.

### Bigger programs, fewer mistakes

1. After `visits.c`, only `visits.o`, and then it links again. After `visits.h`, both, since both include it and the `Makefile` says so. Forget that line in the `Makefile`, and `report.o` would keep using the old promise.
2. `multiple definition of 'mean'`. Each `.c` file has pasted in the whole function, and the linker finds two with one name.
3. The second, third and fifth. `5 / 2` is 2, and `strlen("")` is 0, both perfectly well defined.
4. A `heap-buffer-overflow`. The block has room for the letters and not for the zero, which `strcpy` writes one byte past the end. It needs `strlen(name) + 1`.
5. One for each part of the rule: `assert(is_leap(2024))`, `assert(!is_leap(2100))` and `assert(is_leap(2000))`. An ordinary year such as 2026 is a good fourth. Four years that all go through the same branch would test one thing four times.

### Project: a small shell

1. In Bash, the shell replaces `*.c` with the names of the files before it starts `ls`. Yours hands over the two characters `*.` and the `c` as they are, and there is no file with that name.
2. Put `else if (strcmp(words[0], "help") == 0) printf("cd, exit, help\n");` after the branch for `cd`. The last `else` starts a program, and there is no program called `help`.
3. A complete line contains a `\n`. If there is none and the input isn’t finished, the line was too long. Read the rest away and start again:

   ```c
   if (strchr(line, '\n') == NULL && !feof(stdin)) {
       int c;
       while ((c = getchar()) != '\n' && c != EOF) { }
       fprintf(stderr, "Line too long\n");
       continue;
   }
   ```

4. Let `run` return the status as an `int`, store it in a variable that lives outside the loop, and print it with `printf("dome %d> ", last);`.
