# C

### Every day

```c run
#include <stdio.h>
#include <string.h>

typedef struct { char name[12]; int minutes; } Look;

void extend(Look *l, int more) { l->minutes += more; }

int main(void) {
    Look plan[] = { { "Moon", 15 }, { "Saturn", 40 } };
    size_t count = sizeof plan / sizeof plan[0];

    extend(&plan[0], 5);
    for (size_t i = 0; i < count; i++)
        if (strcmp(plan[i].name, "Pluto") != 0)
            printf("%-8s%3d min\n", plan[i].name, plan[i].minutes);
    return 0;
}
```

```output
Moon     20 min
Saturn   40 min
```

| Written | Means |
| --- | --- |
| `&x`, `*p`, `p->m` | Address of x, the thing at p, its member m |
| `%d %ld %zu %f %c %s` | int, long, size_t, double, char, text |
| `7 / 2`, `7 % 2`, `7 / 2.0` | 3, 1, 3.5 |
| `strcmp(a, b) == 0` | The same text |
| `snprintf(t, sizeof t, …)` | Write into the array t, never past its end |

### Compile

```console
gcc -std=c17 -Wall -Wextra -g -fsanitize=address,undefined \
    -o log log.c
```

Repair every warning. The sanitizers stop the program at the first memory mistake and name the line. Use `-O2` in their place for the finished program.

### A complete program

Reads numbers into a list that grows, and prints the largest.

```c run in="23 41 17"
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *list = NULL, value = 0, best = 0;
    size_t count = 0, room = 0;

    while (scanf("%d", &value) == 1) {
        if (count == room) {
            room = room ? room * 2 : 4;
            int *more = realloc(list, room * sizeof *more);
            if (more == NULL) {
                free(list);
                return 1;
            }
            list = more;
        }
        list[count++] = value;
    }
    for (size_t i = 0; i < count; i++)
        if (i == 0 || list[i] > best)
            best = list[i];
    printf("%zu numbers, largest %d\n", count, best);
    free(list);
    return 0;
}
```

```output
3 numbers, largest 41
```

### Three mistakes to avoid

1. **One step too far.** An array of 5 has places 0 to 4. Write `i < 5`. What happens beyond the end is undefined, so “it worked” proves nothing.
2. **No room for the zero.** Text needs `strlen(s) + 1` bytes.
3. **Memory without an owner.** Every `malloc` needs one `free`, after the last use. Decide who does it when you write the function.
