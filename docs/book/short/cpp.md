# C++

### Every day

```cpp run
#include <algorithm>
#include <format>
#include <iostream>
#include <string>
#include <vector>

struct Entry { std::string player; int score = 0; };

int total(const std::vector<Entry>& table) {
    int sum = 0;
    for (const auto& e : table) sum += e.score;
    return sum;
}

int main() {
    std::vector<Entry> table = {{"Noor", 4200}, {"Tim", 9900}};
    table.push_back({"Ada", 5600});
    std::ranges::sort(table, std::greater{}, &Entry::score);
    for (const auto& [player, score] : table)
        std::cout << std::format("{:<6}{:>6}\n", player, score);
    std::cout << "Total " << total(table) << "\n";
}
```

```output
Tim     9900
Ada     5600
Noor    4200
Total 19700
```

| Write | Means |
| --- | --- |
| `const T& x`, `T& x` | Read yours, change yours |
| `auto x = f();` | The compiler works out the type |
| `v.at(i)`, `v[i]` | Checked, unchecked |
| `[limit](int s) { return s > limit; }` | A function on the spot |
| `std::optional<T>` | A value or nothing |
| `std::make_unique<T>(…)` | A new object with one owner |

### Compile

```console
g++ -std=c++20 -Wall -Wextra -g -fsanitize=address,undefined \
    -o token token.cpp
```

### A complete program

Counts words, and shows the three most frequent.

```cpp run in="pong comet pong rally comet pong chess"
#include <algorithm>
#include <iostream>
#include <map>
#include <string>
#include <utility>
#include <vector>

int main() {
    std::map<std::string, int> times;
    std::string word;
    while (std::cin >> word) times[word]++;

    std::vector<std::pair<int, std::string>> list;
    for (const auto& [w, n] : times) list.push_back({-n, w});
    std::ranges::sort(list);

    for (std::size_t i = 0; i < 3 && i < list.size(); i++)
        std::cout << list[i].second << " " << -list[i].first << "\n";
}
```

```output
pong 3
comet 2
chess 1
```

The minus sign puts the largest count first and leaves equal ones in the order of the alphabet.

### Three mistakes to avoid

1. **`new` and `delete` by hand.** Use a `std::vector`, a `std::string` or `std::make_unique`. They give the memory back even when something throws.
2. **A reference that outlives its thing.** Don’t return a reference to a local variable, and don’t keep pointers into a vector that still grows.
3. **A base class without a virtual destructor.** If objects are deleted through a pointer to it, write `virtual ~Base() = default;`.
