# C++

## Your first program

The Token is an arcade in what used to be a laundrette. It has eleven old machines, a change machine that lies, and one owner, Ilse, who is replacing its paper lists with programs. Today 64 games were played at 50 cents each.

```cpp run
#include <iostream>

int main() {
    std::cout << "The Token\n";
    std::cout << "Games: " << 64 << ", euros: " << 64 * 0.5 << "\n";
}
```

```output
The Token
Games: 64, euros: 32
```

`std::cout` is the screen. The arrows `<<` send things to it, one after the other, text and numbers alike. `\n` means “go to a new line”. C++ adds nothing by itself, so the spaces inside the quotes are the ones you see.

`main` is where every program starts. Its instructions stand between curly brackets and end with semicolons. `#include <iostream>` brings in the part of the standard library that knows about screens and keyboards. Names from that library begin with `std::`, short for standard.

### Get a compiler

C++ text has to be translated before it can run. The program that does it is a **compiler**.

- On Linux, install it with the package manager. On Ubuntu and Debian that is `sudo apt update`, then `sudo apt install g++`.
- On a Mac, type `xcode-select --install` in the Terminal. The compiler you get is clang, and the command `g++` starts it too.
- On Windows, install Visual Studio with the workload “Desktop development with C++”, which brings Microsoft’s compiler. Open “Developer Command Prompt for VS” from the Start menu. There, `cl /std:c++20 /EHsc /W4 token.cpp` takes the place of the `g++` line below, and `token` runs the program. Or type `wsl --install` in a PowerShell opened as administrator, restart, and follow the Linux line inside it.

Save the program as `token.cpp`, go to its folder in the terminal, then compile and run:

```console
g++ -std=c++20 -Wall -Wextra -o token token.cpp
./token
```

`-std=c++20` chooses the version of the language. `-Wall -Wextra` switch on warnings, and a program with warnings isn’t finished. After each change you compile again, because `./token` runs the last translation, whatever the text says now.

### Reading a complaint

```cpp run fail
#include <iostream>

int main() {
    std::cout << "The Token\n"
    std::cout << "Open until ten\n";
}
```

```output
main.cpp: In function ‘int main()’:
main.cpp:4:31: error: expected ‘;’ before ‘std’
    4 |     std::cout << "The Token\n"
      |                               ^
      |                               ;
    5 |     std::cout << "Open until ten\n";
      |     ~~~
```

File, line, position, complaint. The semicolon is missing at the end of line 4. C++ compilers can be very talkative, and later you will see one mistake fill the screen. Always read the *first* error, repair that, and compile again.

### Practice

1. What does this print?

   ```cpp
   std::cout << "2 + 3" << " = " << 2 + 3 << "\n";
   ```

2. This program has three mistakes. Find them before the compiler does.

   ```cpp
   #include <iostream>

   int main() {
       cout << "Insert coin\n";
       std::cout << "Lives: " << 3 << \n;
       std::cout << "Good luck" << "\n"
   }
   ```

3. A machine holds 240 coins of 50 cents. Print the number of coins and their value in euros, on two lines.

## Values, text and questions

Ilse’s first real program asks for a name and a number, and prints a card for the player.

```cpp run in="Noor Hadi|12"
#include <iostream>
#include <string>

int main() {
    std::string name;
    int coins = 0;

    std::cout << "Name? ";
    std::getline(std::cin, name);
    std::cout << "Coins? ";
    std::cin >> coins;

    const double coin_value = 0.5;
    std::cout << name << " has " << coins * coin_value << " euros\n";
    std::cout << "The name has " << name.size() << " characters\n";
}
```

```output
Name? Coins? Noor Hadi has 6 euros
The name has 9 characters
```

The typing isn’t part of the output, so the book shows under the program what was typed.

A **variable** has a type, and keeps it. `int` holds whole numbers, `double` holds numbers with a decimal point, and `std::string` holds text of any length. `bool` holds `true` or `false`, and `char` one character in single quotes. `const` marks a value that must not change.

`std::cin` is the keyboard. `>>` reads one word or number and stops at a space. `std::getline` reads the whole line, which is what you want for a name. If you use `>>` first and `getline` after it, the Enter key from the first answer is still waiting, and `getline` returns an empty line. Write `std::cin >> std::ws;` between the two to skip it.

### Give every variable a value

An `int` that you declare without a value holds whatever was in that memory before. Reading it is **undefined behaviour**: the language promises nothing about what happens then. A `std::string` starts out empty, because its type takes care of that.

There are several ways to write the first value, and curly brackets are the strictest:

```cpp run fail
#include <iostream>

int main() {
    double price = 2.75;
    int euros{price};
    std::cout << euros << "\n";
}
```

```output
main.cpp: In function ‘int main()’:
main.cpp:5:15: warning: narrowing conversion of ‘price’ from ‘double’ to ‘int’ [-Wnarrowing]
    5 |     int euros{price};
      |               ^~~~~
```

With `int euros = price;` you would get 2, and no complaint. If you do want to drop the decimals, say so: `static_cast<int>(price)`.

Two whole numbers divide to a whole number: `7 / 2` is 3, and `7 % 2` is the rest, 1. Write `7 / 2.0` when you want 3.5.

### Work with text

```cpp run
#include <iostream>
#include <string>

int main() {
    std::string high = "NOOR";
    high += "!";
    std::cout << high << " " << high[0] << "\n";
    std::cout << high.substr(0, 2) << "\n";
    std::cout << (high == "NOOR!") << "\n";

    auto place = high.find('R');
    if (place != std::string::npos)
        std::cout << "R is at " << place << "\n";

    int level = std::stoi("7") + 1;
    std::cout << "Level " + std::to_string(level) << "\n";
}
```

```output
NOOR! N
NO
1
R is at 3
Level 8
```

You can compare strings with `==` and join them with `+`. Positions start at 0. `find` answers `std::string::npos` when there is nothing to find. `std::stoi` turns text into an `int`, and `std::to_string` goes the other way.

`auto` lets the compiler work out the type from the value. Use it when the type is long or plain to see, and write the type when the reader would have to guess.

`std::string` counts bytes. An `é` takes two in UTF-8, so `size()` can be larger than the number of letters.

### Neat columns

`std::format` fills the gaps `{}` in a text, and after a colon you can say how.

```cpp run
#include <format>
#include <iostream>

int main() {
    std::cout << std::format("{:<10}{:>6}\n", "Player", "Score");
    std::cout << std::format("{:<10}{:>6}\n", "Noor", 4200);
    std::cout << std::format("{:.2f} euros\n", 7 / 3.0);
}
```

```output
Player     Score
Noor        4200
2.33 euros
```

`<10` means at the left of a space ten wide, `>6` at the right of six, and `.2f` two decimals. It came with C++20, and g++ has it since version 13. `g++ --version` tells you which one you have. In older code you will meet `std::setw` and `printf` instead.

### Practice

1. What does this print?

   ```cpp
   int a = 9, b = 4;
   std::cout << a / b << " " << a % b << " " << a / 4.0 << "\n";
   ```

2. Ask for a price in euros and a number of players, and print what each pays, with two decimals.
3. Ask for a name and print the initials of the first and the last word: `Noor Hadi` gives `NH`. `rfind` searches from the right.
4. A friend writes `"High" + "score"` and gets an error about `const char`. She changes it to `std::string("High") + "score"` and it works. Why?

## Guess the number

The first game Ilse wants is the oldest one. The machine thinks of a number, and you guess.

```cpp run in="50|25|abc|37"
#include <iostream>
#include <string>

int main() {
    const int secret = 37;
    int tries = 0;
    std::string word;

    std::cout << "A number from 1 to 100\n";
    while (std::cin >> word) {
        int guess = 0;
        try {
            guess = std::stoi(word);
        } catch (const std::exception&) {
            std::cout << "Digits, please\n";
            continue;
        }
        tries++;
        if (guess == secret) {
            std::cout << "Yes, in " << tries << " tries\n";
            break;
        } else if (guess < secret) {
            std::cout << "Higher\n";
        } else {
            std::cout << "Lower\n";
        }
    }
}
```

```output
A number from 1 to 100
Lower
Higher
Digits, please
Yes, in 3 tries
```

`while` repeats its block as long as the question in brackets gets a yes. Here the question also does the reading: `std::cin >> word` counts as no when there is nothing left to read. `break` leaves the loop, `continue` jumps to the next round.

`if` picks one of several branches, from top to bottom. `==` compares and `=` stores. Combine questions with `&&` for and, `||` for or, `!` for not.

`std::stoi("abc")` can’t give a number, so it **throws an exception**. The program leaves the `try` block at once and continues in `catch`. There is more about this in the chapter on files and errors.

### A real secret

A game with a fixed answer is fun once. Random numbers come from `<random>`, in two parts: an engine that produces bits, and a distribution that turns them into the numbers you want.

```cpp run
#include <iostream>
#include <random>

int main() {
    std::mt19937 engine(2026);
    std::uniform_int_distribution<int> pick(1, 100);

    bool in_range = true;
    for (int i = 0; i < 1000; i++) {
        int n = pick(engine);
        if (n < 1 || n > 100)
            in_range = false;
    }
    std::cout << (in_range ? "All from 1 to 100\n" : "Trouble\n");
}
```

```output
All from 1 to 100
```

The number in `engine(2026)` is the **seed**. The same seed gives the same row of numbers, which is handy for testing. For the game, write `std::mt19937 engine(std::random_device{}());`, and each start is different. Make the engine once, before the loop.

`for` has three parts: what happens at the start, the question before each round, and the step after each round. `question ? a : b` picks one of two values inside a line.

### Choose from a list

For one value with several known answers there is `switch`:

```cpp
switch (key) {
case 'l': x--; break;
case 'r': x++; break;
default:  std::cout << "Keys: l, r\n";
}
```

Forget a `break`, and the program walks on into the next case. With g++, `-Wextra` warns you. The clang on a Mac wants `-Wimplicit-fallthrough` for it.

### Practice

1. How often does this loop run, and what is the last value printed?

   ```cpp
   for (int i = 3; i < 20; i *= 2)
       std::cout << i << "\n";
   ```

2. Put the random secret into the game.
3. Give the player seven tries. After that, print the secret and stop. Why are seven enough for a number from 1 to 100?
4. What is wrong with `if (guess = secret)`, and why does it compile?

## Functions and references

The change machine gives 2 coins per euro and one extra for every 5 euros. That sum is needed in three programs.

```cpp run
#include <iostream>
#include <string>

int coins_for(int euros) {
    return euros * 2 + euros / 5;
}

std::string label(int coins, const std::string& word = "coin") {
    return std::to_string(coins) + " " + word + (coins == 1 ? "" : "s");
}

int main() {
    std::cout << label(coins_for(12)) << "\n";
    std::cout << label(1, "token") << "\n";
}
```

```output
26 coins
1 token
```

The first line of a function gives the type of its result, its name, and its parameters with their types. A function without a result has the type `void`. `word = "coin"` is a default for callers who leave it out. A function must stand above the place where it is used, or be announced there with its first line and a semicolon, `int coins_for(int euros);`.

What does `const std::string&` mean?

### Copies and references

```cpp run
#include <iostream>
#include <string>

void copy(std::string s) { s += "!"; }
void change(std::string& s) { s += "!"; }

int main() {
    std::string sign = "OPEN";
    copy(sign);
    std::cout << sign << "\n";
    change(sign);
    std::cout << sign << "\n";
}
```

```output
OPEN
OPEN!
```

Normally a function gets a copy, and what it does to that is its own affair. The `&` makes `s` a **reference**: another name for the caller’s string. Nothing is copied, and changes are visible outside.

For something you only want to read, `const std::string&` gives you the best of both. No copy is made, and the compiler won’t let you change it. That leads to a rule for parameters:

| You want to | Write |
| --- | --- |
| Read a small thing, like an `int` | `int n` |
| Read a big thing | `const std::string& s` |
| Change the caller’s thing | `std::string& s` |

A reference must refer to something when it is made, and it can’t move to another thing later. Never return a reference to a variable that was made inside the function. That variable is gone when the function ends, and `-Wall` tells you so.

### Same name, other types

```cpp run
#include <iostream>
#include <string>

void show(int score) { std::cout << "Score " << score << "\n"; }
void show(const std::string& name) { std::cout << name << "\n"; }

int main() {
    show("Noor");
    show(4200);
}
```

```output
Noor
Score 4200
```

Two functions may share a name when their parameters differ. The compiler picks the one that fits. This is called **overloading**, and it is the reason that `<<` can print both numbers and text.

### Practice

1. What does this print?

   ```cpp
   void add(int a, int& b) { a++; b++; }
   // in main:
   int x = 1, y = 1;
   add(x, y);
   std::cout << x << y << "\n";
   ```

2. Write `bool is_digit(char c)`. Characters can be compared like numbers.
3. Write a function that exchanges the values of two strings. Then find out what `std::swap` does.
4. Why does the compiler refuse `change("OPEN")`, while `copy("OPEN")` is fine?

## High scores

Every machine at The Token has a list of scores, on paper, in the order in which people walked in.

```cpp run
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> scores = {4200, 1850, 9900, 3100};
    scores.push_back(5600);

    std::sort(scores.begin(), scores.end());
    std::cout << scores.size() << " scores, best " << scores.back()
              << ", worst " << scores[0] << "\n";

    for (int s : scores)
        std::cout << s << " ";
    std::cout << "\n";
}
```

```output
5 scores, best 9900, worst 1850
1850 3100 4200 5600 9900
```

A `std::vector` is a row of values of one type that grows when you add to it. The type between the angle brackets says what goes in. When you need a list in C++, start with this one.

`for (int s : scores)` takes the values one after another. That line gives you a copy of each. For big things, write `for (const auto& s : scores)`, and to change the values in place, `for (auto& s : scores)`.

`std::sort` wants to know where to begin and where to end. `begin()` and `end()` are **iterators**, markers for a place in the row. `end()` marks the place *behind* the last value.

### Past the end

`scores[7]` in a vector of five is undefined behaviour. No check, no message, no promise. `scores.at(7)` checks:

```cpp run fail
#include <iostream>
#include <vector>

int main() {
    std::vector<int> scores = {4200, 1850};
    std::cout << scores.at(7) << "\n";
}
```

```output
terminate called after throwing an instance of 'std::out_of_range'
  what():  vector::_M_range_check: __n (which is 7) >= this->size() (which is 2)
```

This is an exception that nobody caught, so the program ended. While you’re learning, use `at`. While you’re testing, compile with `-g -fsanitize=address,undefined`. Those two **sanitizers** build checks into the program. At the first access to memory that isn’t yours it stops and reports the kind of mistake with file and line. A vector often has spare room behind its last value, though, and a step into that goes unseen. With g++, add `-D_GLIBCXX_ASSERTIONS`, and every `[]` on a vector is checked.

### Scores with names

```cpp run
#include <algorithm>
#include <format>
#include <iostream>
#include <string>
#include <vector>

struct Entry {
    std::string player;
    int score = 0;
};

int main() {
    std::vector<Entry> table = {{"Noor", 4200}, {"Tim", 9900}};
    table.push_back({"Ada", 4200});

    std::sort(table.begin(), table.end(),
              [](const Entry& a, const Entry& b) {
                  if (a.score != b.score) return a.score > b.score;
                  return a.player < b.player;
              });

    int place = 1;
    for (const auto& [player, score] : table)
        std::cout << std::format("{}. {:<6}{:>6}\n",
                                 place++, player, score);
}
```

```output
1. Tim     9900
2. Ada     4200
3. Noor    4200
```

A `struct` puts several values together under one name. You reach them with a dot, `table[0].player`. In the loop, `[player, score]` takes each entry apart into two names.

`sort` can’t know which of two entries goes first, so it gets a function that says so. This one has no name and is written right where it’s needed. Such a function is a **lambda**. The answer must be “yes” only if `a` really belongs before `b`. With `>=` in place of `>`, two equal entries would each claim to be first, and that is undefined behaviour inside `sort`.

### Let the library do it

```cpp run
#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> scores = {4200, 1850, 9900, 3100, 5600};
    int limit = 4000;

    auto good = std::ranges::count_if(
        scores, [limit](int s) { return s >= limit; });
    std::cout << good << " above " << limit << "\n";

    auto found = std::ranges::find(scores, 9900);
    if (found != scores.end())
        std::cout << "9900 is at " << found - scores.begin() << "\n";

    std::erase_if(scores, [](int s) { return s < 2000; });
    std::ranges::sort(scores, std::greater{});
    for (int s : scores) std::cout << s << " ";
    std::cout << "\n";
}
```

```output
3 above 4000
9900 is at 2
9900 5600 4200 3100
```

Functions such as these are called **algorithms**. The versions in `std::ranges` came with C++20 and take the whole vector, where the older ones need `begin` and `end`. `find` returns an iterator, and `end()` when there is nothing.

The square brackets of a lambda say what it may use from its surroundings. `[limit]` gives it a copy, `[&limit]` a reference, and `[]` nothing.

Don’t remove items from a vector inside a loop over that same vector. When it changes, its iterators may be worth nothing, and the loop uses one. `std::erase_if` does it properly.

### Look things up by name

```cpp run
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> played;
    for (std::string game : {"pong", "comet", "pong", "rally", "pong"})
        played[game]++;

    for (const auto& [game, times] : played)
        std::cout << game << " " << times << "\n";
    std::cout << played.contains("chess") << "\n";
}
```

```output
comet 1
pong 3
rally 1
0
```

A `std::map` connects keys with values and keeps the keys in order. `played[game]` creates a missing key with the value 0, which makes counting short. It also means that *asking* with `[]` adds an entry. To look without touching, use `contains` or `find`. `std::unordered_map` does the same work without the order, and is often faster.

### Practice

1. What does this print?

   ```cpp
   std::vector<int> v = {5, 6, 7};
   for (int x : v) x *= 2;
   std::cout << v[0] << "\n";
   ```

2. Print the three best scores of a vector, and make sure your program survives a vector with two.
3. Write a function `double average(const std::vector<int>& v)`. What should it do with an empty vector?
4. Read words until the input ends, and print how often each occurs. The keys arrive in capitals and small letters. Decide whether that matters.

## Classes

The change machine lies because anybody can set its counter. A program can have the same problem: if every line may write to `coins`, any of them may ruin it.

```cpp run
#include <iostream>
#include <stdexcept>
#include <string>

class Machine {
public:
    Machine(std::string name, int price)
        : name_{std::move(name)}, price_{price} {}

    void insert(int coins) {
        if (coins < 1)
            throw std::invalid_argument("coins must be 1 or more");
        coins_ += coins;
    }

    bool start() {
        if (coins_ < price_) return false;
        coins_ -= price_;
        games_++;
        return true;
    }

    int games() const { return games_; }
    const std::string& name() const { return name_; }

private:
    std::string name_;
    int price_;
    int coins_ = 0;
    int games_ = 0;
};

int main() {
    Machine comet("Comet", 2);
    comet.insert(3);
    std::cout << comet.start() << comet.start() << "\n";
    std::cout << comet.name() << ": " << comet.games() << " game\n";
}
```

```output
10
Comet: 1 game
```

A **class** holds data together with the functions that are allowed to change it. Those functions are its **members**. What stands under `public` is for everyone, and what stands under `private` only for the members. The underscore at the end of `coins_` is a habit that marks private data, nothing more.

The function with the same name as the class is the **constructor**. It runs when a `Machine` is made. The part after the colon gives the members their first values, before the body starts.

`const` after `games()` promises that this function changes nothing. Without the word, you couldn’t call it on a `const Machine&`, and that is how most functions will receive one.

### What private is for

```cpp run fail
class Machine {
public:
    void insert(int coins) { coins_ += coins; }
private:
    int coins_ = 0;
};

int main() {
    Machine comet;
    comet.coins_ = 500;
}
```

```output
main.cpp: In function ‘int main()’:
main.cpp:10:11: error: ‘int Machine::coins_’ is private within this context
   10 |     comet.coins_ = 500;
      |           ^~~~~~
main.cpp:5:9: note: declared private here
    5 |     int coins_ = 0;
      |         ^~~~~~
```

In the full `Machine`, only `insert` and `start` can change the number of coins. If the counter is ever wrong, you know where to look. A `struct` is the same thing with everything public at the start. Use it for plain bundles of data without rules, such as `Entry`.

### Teach it to print and compare

```cpp run
#include <iostream>
#include <vector>

struct Position {
    int x = 0, y = 0;
    auto operator<=>(const Position&) const = default;
};

Position operator+(Position a, Position b) {
    return {a.x + b.x, a.y + b.y};
}

std::ostream& operator<<(std::ostream& out, const Position& p) {
    return out << "(" << p.x << ", " << p.y << ")";
}

int main() {
    Position ship{3, 4}, step{1, 0};
    std::cout << ship + step << "\n";
    std::cout << (ship + step == Position{4, 4}) << "\n";
}
```

```output
(4, 4)
1
```

An operator is a function with a peculiar name, and you can write one for your own types. `operator<<` takes the stream, writes to it, and returns it, so that the next `<<` has something to work with. `= default` in the line with `<=>` asks the compiler to write all the comparisons, member by member.

Do this where the meaning is plain. Adding positions makes sense. Adding two machines doesn’t.

### Practice

1. What happens at `Machine pong;` with the first class in this chapter, and why?
2. Add a function `give_back()` that returns the coins that weren’t used and sets the counter to 0. Is it `const`?
3. Write a class `Lives` that starts with 3, has `lose()` and `left()`, and never goes below 0.
4. A colleague makes `coins_` public “because it’s only a small program”. What would you ask her to look at?

## Who cleans up?

In C you ask for memory and must remember to give it back. C++ has a better plan, and it hangs on one closing bracket.

```cpp run
#include <iostream>
#include <string>

class Light {
public:
    explicit Light(std::string where) : where_{std::move(where)} {
        std::cout << where_ << " on\n";
    }
    ~Light() { std::cout << where_ << " off\n"; }
    Light(const Light&) = delete;
    Light& operator=(const Light&) = delete;

private:
    std::string where_;
};

int main() {
    Light hall("Hall");
    {
        Light office("Office");
        std::cout << "Counting coins\n";
    }
    std::cout << "Locking up\n";
}
```

```output
Hall on
Office on
Counting coins
Office off
Locking up
Hall off
```

`~Light` is the **destructor**. It runs by itself when the object’s block ends, whether that happens at the closing bracket, through a `return`, or because of an exception. Objects go in the opposite order from the one in which they came.

So whatever needs to be given back, let an object own it: take it in the constructor, return it in the destructor. The habit has an ugly name, **RAII**, short for “resource acquisition is initialisation”. You have used it since the second chapter. A `std::string` gives its memory back this way, a `std::vector` does too, and a file closes itself.

The two lines with `= delete` forbid copies. Two objects for the same lamp would switch it off twice. `explicit` stops the compiler from turning any string that comes along into a `Light`.

### Pointers

A **pointer** holds the address of something. A reference is fixed to one thing for life. A pointer can be changed, and it can be `nullptr`, which means “nothing”.

```cpp run
#include <iostream>
#include <string>
#include <vector>

struct Player { std::string name; int score; };

const Player* find(const std::vector<Player>& all,
                   const std::string& name) {
    for (const Player& p : all)
        if (p.name == name) return &p;
    return nullptr;
}

int main() {
    std::vector<Player> all = {{"Noor", 4200}, {"Tim", 9900}};
    for (std::string who : {"Tim", "Zoe"}) {
        const Player* p = find(all, who);
        if (p != nullptr)
            std::cout << p->name << " " << p->score << "\n";
        else
            std::cout << who << " is new here\n";
    }
}
```

```output
Tim 9900
Zoe is new here
```

`&p` is the address of `p`, `*p` is the thing at the address, and `p->score` is short for `(*p).score`. Going through a `nullptr` is undefined behaviour, so ask first. And don’t add to `all` while you hold `p`: a growing vector may move its contents, and `p` would lead to the old place.

A plain pointer like this one looks and doesn’t own. It never cleans up.

### Smart pointers

Sometimes a thing has to live longer than the block it was made in. Old programs write `new` and, somewhere far away, `delete`. Today an object does the owning:

```cpp run
#include <iostream>
#include <memory>
#include <string>
#include <vector>

struct Prize {
    std::string what;
    explicit Prize(std::string w) : what{std::move(w)} {}
    ~Prize() { std::cout << "(" << what << " gone)\n"; }
};

int main() {
    std::vector<std::unique_ptr<Prize>> shelf;
    shelf.push_back(std::make_unique<Prize>("yo-yo"));
    shelf.push_back(std::make_unique<Prize>("comb"));

    std::unique_ptr<Prize> mine = std::move(shelf[0]);
    std::cout << "I have the " << mine->what << "\n";
    std::cout << "Shelf: " << (shelf[0] ? "full" : "empty") << "\n";
    shelf.clear();
    std::cout << "Going home\n";
}
```

```output
I have the yo-yo
Shelf: empty
(comb gone)
Going home
(yo-yo gone)
```

`std::make_unique` creates the object and returns a **`std::unique_ptr`**, its one and only owner. When the owner goes, the object goes. There can’t be two owners, so you can’t copy it. `std::move`, from `<utility>`, hands the object over, and the old pointer is empty afterwards.

Moving works for strings and vectors too. A copy of a vector with a million numbers makes a million new ones. A move passes on the memory. The old variable stays valid, but don’t count on what is in it.

When several parts of a program really share one object, and the last to leave should switch off the light, there is `std::shared_ptr`. It counts its owners. You will need it less often than you expect.

First ask whether you need a pointer at all. A `std::vector<Prize>` holds the prizes themselves.

### Practice

1. In what order do these objects say goodbye: `Light a("A"); Light b("B"); Light c("C");`?
2. Find the bug.

   ```cpp
   auto a = std::make_unique<Prize>("kite");
   auto b = std::move(a);
   std::cout << a->what << "\n";
   ```

3. Rewrite this with an object as the owner.

   ```cpp
   int* scores = new int[count];
   fill(scores, count);
   delete[] scores;
   ```

4. Write a class `Timer` that prints `done: ` and a name when its block ends. Where would you put it in a function with three `return`s?

## One word, many shapes

The arcade has machines that you play, and machines that hand out something. All of them must answer one question at closing time: what did you earn today?

```cpp run
#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Machine {
public:
    virtual ~Machine() = default;
    virtual std::string name() const = 0;
    virtual double earned() const = 0;
};

class Game : public Machine {
public:
    Game(std::string name, int plays)
        : name_{std::move(name)}, plays_{plays} {}
    std::string name() const override { return name_; }
    double earned() const override { return plays_ * 0.5; }
private:
    std::string name_;
    int plays_;
};

class Gumball : public Machine {
public:
    explicit Gumball(int sold) : sold_{sold} {}
    std::string name() const override { return "Gumball"; }
    double earned() const override { return sold_ * (0.2 - 0.05); }
private:
    int sold_;
};

int main() {
    std::vector<std::unique_ptr<Machine>> hall;
    hall.push_back(std::make_unique<Game>("Comet", 64));
    hall.push_back(std::make_unique<Gumball>(40));

    for (const auto& m : hall)
        std::cout << m->name() << ": " << m->earned() << "\n";
}
```

```output
Comet: 32
Gumball: 6
```

`Machine` is a **base class**. `= 0` says that it has no answer of its own, so nobody can make a plain `Machine`. `Game : public Machine` says that a game *is* a machine, and has to answer both questions.

The loop doesn’t know which kind it has in hand. `virtual` means that the answer comes from the real object, while the program runs. `override` asks the compiler to check that there is something to override. Leave out a `const` by mistake and it tells you, where without `override` you would silently have made a second function.

**A base class needs a virtual destructor.** Without it, deleting a `Game` through a pointer to `Machine` is undefined behaviour.

### The sliced object

What happens if the vector holds machines, and not pointers to them? With this base class the compiler refuses, because a plain `Machine` can’t exist. With a base class that can, only the base part would be copied into the vector, and everything that made the object a `Game` would be cut off. This is called **slicing**, and it gives no error. To keep different kinds in one vector, hold pointers.

### Often you don’t need it

Inheritance ties two classes together for ever. Use it when you really have many kinds behind one question. When a class only wants to *use* another, give it one as a member: a `Machine` has a `Light`, it isn’t one. And when the list of kinds is short and fixed, `std::variant` holds one of several types without any base class.

```cpp run
#include <iostream>
#include <string>
#include <variant>
#include <vector>

struct Coin { double value; };
struct Card { std::string holder; };
using Payment = std::variant<Coin, Card>;

int main() {
    std::vector<Payment> day = {Coin{0.5}, Card{"Noor"}, Coin{2}};
    for (const auto& p : day) {
        if (const Coin* c = std::get_if<Coin>(&p))
            std::cout << "coin " << c->value << "\n";
        else if (const Card* c = std::get_if<Card>(&p))
            std::cout << "card of " << c->holder << "\n";
    }
}
```

```output
coin 0.5
card of Noor
coin 2
```

`using` gives the long type a short name. `get_if` returns a pointer to the content if it has that type, and `nullptr` if it hasn’t.

### Practice

1. Add a class `PhotoBooth` that earns 3 euros per strip, and put one into the hall. Which existing lines did you have to change?
2. Is it inheritance or a member? A car and its engine; a circle and a shape; a player and a list of scores.
3. What does the compiler say if `Gumball` forgets `earned`? Try it, and find the useful line.

## One function, many types

The highest score is an `int`, the longest time is a `double`, and the last name in the alphabet is a `std::string`. The function is the same three times.

```cpp run
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

template <typename T>
T largest(const std::vector<T>& values) {
    if (values.empty())
        throw std::invalid_argument("no values");
    T best = values[0];
    for (const T& v : values)
        if (best < v) best = v;
    return best;
}

int main() {
    std::cout << largest(std::vector<int>{4200, 9900, 1850}) << "\n";
    std::cout << largest(std::vector<double>{31.5, 29.8}) << "\n";
    std::vector<std::string> names = {"Tim", "Noor", "Ada"};
    std::cout << largest(names) << "\n";
}
```

```output
9900
31.5
Tim
```

`template <typename T>` turns the function into a pattern with a hole called `T`. When you call it with a vector of `int`, the compiler fills the hole and makes a function for `int`. For each type that you use, it makes one. `std::vector` itself is a template, which is why you write the type in angle brackets.

### Say what you need

`largest` compares with `<`. What if a type has no `<`? The complaint then comes from inside the function, far from your mistake. Since C++20 you can state the condition on the first line.

```cpp
struct Prize { int size; };

template <std::totally_ordered T>
T larger(T a, T b) { return a < b ? b : a; }

larger(Prize{1}, Prize{2});       // not possible
```

`std::totally_ordered`, from `<concepts>`, is a **concept**, a condition for types. The error now names the call and the reason. These are three lines out of more than twenty:

```text
error: no matching function for call to ‘larger(Prize, Prize)’
note: constraints not satisfied
note: the required expression ‘(__t == __u)’ is invalid
```

A `Prize` can’t be compared. Give it an `operator<=>` as in the chapter on classes, and it works. In a long template error, look for the first line with the name of *your* file, and for the words after `error:` and `required`. Names that begin with two underscores belong to the library, and you can skip them.

### A class with a hole

This box remembers the best values and forgets the rest. How many it keeps is part of its type.

```cpp run
#include <algorithm>
#include <cstddef>
#include <functional>
#include <iostream>
#include <vector>

template <typename T, std::size_t Room>
class Best {
public:
    void add(T value) {
        items_.push_back(std::move(value));
        std::ranges::sort(items_, std::greater{});
        if (items_.size() > Room) items_.pop_back();
    }
    const std::vector<T>& items() const { return items_; }
private:
    std::vector<T> items_;
};

int main() {
    Best<int, 3> table;
    for (int score : {4200, 1850, 9900, 3100, 5600})
        table.add(score);
    for (int s : table.items()) std::cout << s << " ";
    std::cout << "\n";
}
```

```output
9900 5600 4200
```

You will use templates every day and write one now and then. When a function works for one type and you need it for one type, leave it as it is.

A template has to be in the header file, body and all, because the compiler needs the pattern wherever it fills the hole.

### Practice

1. Which functions does the compiler make for these calls: `largest(a)`, `largest(b)`, `largest(c)`, where `a` and `b` are vectors of `int` and `c` is one of `double`?
2. Write a template `contains(values, wanted)` for vectors of any type.
3. `largest(std::vector<const char*>{"Tim", "Noor"})` compiles, and gives an answer that means nothing. Why?

## Files, errors and tests

The scores should survive the night. This program writes them to a file and reads them back, with one line that somebody ruined.

```text file=scores.txt
Noor;4200
Tim;ninety
Ada;9900
```

```cpp run
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <string>

struct Entry { std::string player; int score = 0; };

Entry parse(const std::string& line) {
    auto cut = line.find(';');
    if (cut == std::string::npos)
        throw std::runtime_error("no semicolon");
    return {line.substr(0, cut), std::stoi(line.substr(cut + 1))};
}

int main() {
    std::ifstream in("scores.txt");
    if (!in) {
        std::cerr << "Can't open scores.txt\n";
        return 1;
    }

    std::ofstream out("good.txt");
    if (!out) {
        std::cerr << "Can't write good.txt\n";
        return 1;
    }

    std::string line;
    for (int number = 1; std::getline(in, line); number++) {
        try {
            Entry e = parse(line);
            out << e.player << ";" << e.score << "\n";
            std::cout << e.player << " " << e.score << "\n";
        } catch (const std::exception& e) {
            std::cerr << "line " << number << ": " << e.what() << "\n";
        }
    }
}
```

```output
Noor 4200
Ada 9900
line 2: stoi
```

`std::ifstream` reads files and `std::ofstream` writes them. They work with `<<`, `>>` and `getline`, as the screen and keyboard do. The file is closed by the destructor. A new `ofstream` wipes an existing file, unless you add `std::ios::app`. `std::cerr` is a second channel to the screen for complaints. The book prints it after the normal output.

`throw` leaves the function, and every function that called it, until a `catch` fits. On the way out all destructors run, so nothing is left open. Catch by `const std::exception&`, and `what()` gives you the reason. With g++, the one from `std::stoi` is a single word that only its author found sufficient.

Return 0 from `main` for success and another number for trouble. Without a `return`, `main` returns 0.

### When nothing is a normal answer

An exception is for things that shouldn’t happen. A player who isn’t in the list is no accident. `std::optional` holds a value or nothing:

```cpp run
#include <iostream>
#include <map>
#include <optional>
#include <string>

std::optional<int> score_of(const std::string& player) {
    static const std::map<std::string, int> table =
        {{"Noor", 4200}, {"Ada", 9900}};
    auto it = table.find(player);
    if (it == table.end()) return std::nullopt;
    return it->second;
}

int main() {
    if (auto s = score_of("Noor")) std::cout << *s << "\n";
    std::cout << score_of("Zoe").value_or(0) << "\n";
}
```

```output
4200
0
```

The type says it openly: there may be nothing in here. `*s` takes out the value. On an empty one that is undefined behaviour, so ask first, as the `if` does. A map’s iterator leads to a pair, with the key in `first` and the value in `second`.

### Test it

A test calls your function and compares. `assert` from `<cassert>` is enough to begin with:

```cpp
assert(score_of("Noor") == 4200);
assert(!score_of("Zoe").has_value());
```

A wrong answer stops the program with file and line. Bigger projects use a library for this, such as Catch2 or GoogleTest, which runs all the tests and reports every failure.

### Several files, and CMake

A larger program is split. The header `score.h` says what there is, and `score.cpp` contains the bodies:

```cpp
// score.h
#pragma once
#include <string>

struct Entry { std::string player; int score = 0; };
Entry parse(const std::string& line);
```

Every file that uses `parse` has `#include "score.h"`. `#pragma once` makes sure that the header is read only once per file. Don’t write `using namespace std;` in a header. It pours every name of the library into all the files that include it, and one day your `count` meets theirs.

**CMake** builds such a project on every system. Get it from cmake.org, or on Ubuntu and Debian with `sudo apt install cmake`. It reads a file called `CMakeLists.txt`:

```cmake
cmake_minimum_required(VERSION 3.20)
project(token LANGUAGES CXX)

add_executable(token main.cpp score.cpp)
target_compile_features(token PRIVATE cxx_std_20)
target_compile_options(token PRIVATE -Wall -Wextra)
```

```console
cmake -B build
cmake --build build
./build/token
```

The first command prepares a folder `build`, the second compiles what has changed. With Microsoft’s compiler, replace the two warning options with `/W4`, and look for the program in `build\Debug`.

### Practice

1. Add a check to `parse` that refuses a score below 0. What do you throw?
2. The file might contain `4200abc`. `std::stoi` says 4200 and is happy. Its second parameter is the address of a `std::size_t` in which it leaves the place where it stopped. Use it.
3. Which would you choose, exception or `optional`: a missing settings file that the program can’t do without; a search without a match; a date `2026-13-40` in a form?
4. Someone reports that the linker says `undefined reference to 'parse'`. The header is included. What is missing?

## Project: Snake

A snake walks over a board, eats apples, grows, and must not bite itself. Ilse wants it on machine twelve. We build the rules first and keep them apart from the screen, so that the same rules can later drive a real window.

### Step 1: what is a snake?

A row of positions, with the head at the front. One step forward means: put a new head in front, take away the last piece. When it eats, the last piece stays, and so it grows. Something that gains at one end and loses at the other is a `std::deque`, a vector that is quick at both ends.

```cpp
struct Position {
    int x = 0, y = 0;
    bool operator==(const Position&) const = default;
};

std::deque<Position> body = {{3, 2}, {2, 2}, {1, 2}};
```

### Step 2: one move

```cpp
Position next = body.front();
next.x += dx;
next.y += dy;

bool eats = next == apple;
if (!eats) body.pop_back();
if (outside(next) || on_snake(next)) alive = false;
else body.push_front(next);
```

The order needs a second look. The tail leaves before the snake checks for a bite, because the head may move into the square that the tail is just leaving.

### Step 3: the rules in a class

The class knows the board and nothing about keys or screens. Save it as `snake.h`.

```cpp file=snake.h
#pragma once
#include <algorithm>
#include <deque>
#include <random>

struct Position {
    int x = 0, y = 0;
    bool operator==(const Position&) const = default;
};

class Snake {
public:
    Snake(int width, int height, unsigned seed)
        : width_{width}, height_{height}, engine_{seed} { new_apple(); }

    void turn(char key) {
        Position d = direction_;
        if (key == 'w') d = {0, -1};
        if (key == 's') d = {0, 1};
        if (key == 'a') d = {-1, 0};
        if (key == 'd') d = {1, 0};
        bool back = d.x == -direction_.x && d.y == -direction_.y;
        if (!back) direction_ = d;
    }

    void step() {
        if (!alive_) return;
        Position next = body_.front();
        next.x += direction_.x;
        next.y += direction_.y;
        bool eats = next == apple_;
        if (!eats) body_.pop_back();
        if (outside(next) || on_snake(next)) { alive_ = false; return; }
        body_.push_front(next);
        if (eats) { score_++; new_apple(); }
    }

    char at(Position p) const {
        if (p == body_.front()) return '@';
        if (on_snake(p)) return 'o';
        return p == apple_ ? '*' : '.';
    }
    bool alive() const { return alive_; }
    int score() const { return score_; }
    Position apple() const { return apple_; }
    Position head() const { return body_.front(); }

private:
    bool outside(Position p) const {
        return p.x < 0 || p.y < 0 || p.x >= width_ || p.y >= height_;
    }
    bool on_snake(Position p) const {
        return std::ranges::find(body_, p) != body_.end();
    }
    void new_apple() {
        std::uniform_int_distribution<int> x(0, width_ - 1);
        std::uniform_int_distribution<int> y(0, height_ - 1);
        do apple_ = {x(engine_), y(engine_)}; while (on_snake(apple_));
    }

    int width_, height_;
    std::mt19937 engine_;
    std::deque<Position> body_ = {{3, 2}, {2, 2}, {1, 2}};
    Position direction_{1, 0}, apple_;
    bool alive_ = true;
    int score_ = 0;
};
```

`turn` ignores a key that points straight back, since the snake would bite its own neck. `do … while` runs its body first and asks afterwards: throw an apple, and again if it landed on the snake.

One order is fixed by the language. Members are made in the order in which the class lists them, whatever the constructor writes. The body comes before `new_apple` needs it, because the constructor’s own block runs last.

### Step 4: test the rules

No keyboard and no screen yet. A program can play much faster than you.

```cpp run
#include <cassert>
#include <iostream>
#include "snake.h"

int main() {
    Snake wall(8, 5, 1);
    for (int i = 0; i < 4; i++) wall.step();
    assert(wall.alive());
    wall.step();
    assert(!wall.alive());

    Snake neck(8, 5, 1);
    neck.turn('a');
    neck.step();
    assert(neck.alive() && neck.head().x == 4);

    Snake hungry(8, 5, 1);
    Position goal = hungry.apple();
    while (hungry.head().y != goal.y) {
        hungry.turn(hungry.head().y < goal.y ? 's' : 'w');
        hungry.step();
    }
    hungry.turn(hungry.head().x < goal.x ? 'd' : 'a');
    while (hungry.alive() && hungry.score() == 0) hungry.step();
    assert(hungry.score() == 1);
    std::cout << "The rules hold\n";
}
```

```output
The rules hold
```

The snake starts at column 3 of 8, so four steps reach the edge and the fifth leaves the board.

### Step 5: play

```cpp run in="d|s|a|a|w|w|a|a"
#include <iostream>
#include "snake.h"

void draw(const Snake& game, int width, int height) {
    for (int y = 0; y < height; y++) {
        for (int x = 0; x < width; x++) std::cout << game.at({x, y});
        std::cout << "\n";
    }
}

int main() {
    const int width = 8, height = 5;
    Snake game(width, height, 7);
    draw(game, width, height);

    char key = 0;
    while (game.alive() && std::cin >> key) {
        game.turn(key);
        game.step();
    }
    std::cout << "\n";
    draw(game, width, height);
    std::cout << (game.alive() ? "Still going" : "Game over")
              << ", score " << game.score() << "\n";
}
```

```output
........
*.......
.oo@....
........
........

........
@oo...*.
..o.....
........
........
Still going, score 1
```

To save paper, this version draws the board at the start and at the end. Move the call of `draw` into the loop to see every step. You press a letter and Enter for each move, and that makes for a very thoughtful snake. The seed 7 gives the same apples each time with the same compiler. Use `std::random_device{}()` for a game that surprises you.

### Into a window

C++ has no windows of its own. For games people add a library such as SFML or raylib, and its website shows how to install it. Your `snake.h` stays as it is. A window program has a loop that runs many times a second: read the keys and call `turn`, call `step` when a fifth of a second has passed, then draw a coloured square for each `at(p)` that isn’t a dot. Three of the five steps are already done.

### Practice

1. Let the snake leave the board on one side and come back on the other. Which line changes?
2. When the snake fills the whole board, `new_apple` never returns. Why? Add a rule that ends the game as won.
3. Store the best score in a file, and print it at the start.
4. Add a test: a snake that turns `s`, `a`, `w` in three steps with a length of three stays alive. Work out on paper why.

## Quick reference

### Containers

| Type | For |
| --- | --- |
| `std::vector<T>` | A list. `push_back`, `at`, `size`, `empty`, `back` |
| `std::array<T, 5>` | A fixed number of values |
| `std::map<K, V>` | Look up by key, in order. `find`, `contains` |
| `std::unordered_map<K, V>` | The same, no order |
| `std::deque<T>` | Quick at both ends |
| `std::optional<T>` | A value or nothing |

### Algorithms, in std::ranges

| Name | Does |
| --- | --- |
| `sort(v)`, `sort(v, std::greater{})` | Smallest or largest first |
| `find(v, x)`, `find_if(v, f)` | Iterator, or `v.end()` |
| `count_if`, `any_of` | How many, at least one |
| `max_element(v)` | Iterator to the largest |
| `std::erase_if(v, f)` | Remove what f says yes to |
| `std::accumulate(a, b, 0)` | Sum, from `<numeric>` |

### Who owns it?

| Write | Means |
| --- | --- |
| `T x` | I own it, it goes with my block |
| `const T& x`, `T& x` | I read yours, I change yours |
| `T* p` | I look at yours, or at nothing |
| `std::unique_ptr<T>` | I own it alone, and can hand it on |
| `std::shared_ptr<T>` | Several own it |

The C++ Core Guidelines, free on the web, are a long list of good habits from the people who design the language. Look up one rule at a time.

## Answers

### Your first program

1. `2 + 3 = 5`. The first part is text and stays as it is. The last sum has no quotes, and `+` goes before `<<`, so C++ adds first and prints the result.
2. `cout` needs `std::` in front, the second `\n` needs quotes, and the last line has no semicolon. The compiler may complain most loudly about `\n`, because a backslash in the open means nothing to it.
3. Leave both sums to the program.

   ```cpp run
   #include <iostream>

   int main() {
       std::cout << "Coins: " << 240 << "\n";
       std::cout << "Euros: " << 240 * 0.5 << "\n";
   }
   ```

   ```output
   Coins: 240
   Euros: 120
   ```

   It prints 120 and not 120.00. `std::cout` shows no decimals that aren’t needed. `std::format` with `{:.2f}` would.

### Values, text and questions

1. `2 1 2.25`. The first division has whole numbers on both sides and drops the rest, `%` gives that rest, and `4.0` makes the last one exact.
2. The price should be a `double`, which also makes the division exact.

   ```cpp run in="20 3"
   #include <format>
   #include <iostream>

   int main() {
       double price = 0;
       int players = 1;
       std::cin >> price >> players;
       std::cout << std::format("{:.2f} each\n", price / players);
   }
   ```

   ```output
   6.67 each
   ```

   Three times 6.67 is 20.01. Somebody at the table makes a cent.
3. `rfind` gives the last space, and the letter after it is the second initial.

   ```cpp run in="Noor Hadi"
   #include <iostream>
   #include <string>

   int main() {
       std::string name;
       std::getline(std::cin, name);
       auto space = name.rfind(' ');
       if (name.empty() || space == std::string::npos)
           std::cout << "Two words, please\n";
       else
           std::cout << name[0] << name[space + 1] << "\n";
   }
   ```

   ```output
   NH
   ```

   A name of one word has no space, and without the check `npos + 1` would point back to the first letter.
4. Text in quotes is not a `std::string`. It is an old C array of characters, and two of those can’t be added. As soon as one side is a real `std::string`, the `+` of that class takes over.

### Guess the number

1. Three times: 3, 6 and 12. The next value would be 24, and the question says no.
2. Add `#include <random>`, make the engine with `std::random_device{}()`, and write `const int secret = pick(engine);` before the loop. Inside the loop there would be a new secret for every guess, which is a different and crueller game.
3. Change the question to `while (tries < 7 && std::cin >> word)` and print the secret afterwards if the last guess was wrong. Each good guess halves what is left: 100, 50, 25, 12, 6, 3, 1. After the seventh there is nothing left to hide in.
4. One `=` stores the secret in `guess`. The result of storing is the stored value, 37, and any number other than 0 counts as yes, so everybody wins. `-Wall` suggests brackets around it, which is its polite way of asking whether you meant `==`.

### Functions and references

1. `12`. `a` was a copy of `x`, so `x` is still 1. `b` was another name for `y`.
2. `return c >= '0' && c <= '9';`. The digits stand next to each other in the character table, in order, so two comparisons are enough. The quotes matter: `'0'` is the character, and its number is 48.
3. The parameters must be references, or only copies change places.

   ```cpp run
   #include <iostream>
   #include <string>

   void exchange(std::string& a, std::string& b) {
       std::string keep = a;
       a = b;
       b = keep;
   }

   int main() {
       std::string left = "pong", right = "rally";
       exchange(left, right);
       std::cout << left << " " << right << "\n";
   }
   ```

   ```output
   rally pong
   ```

   `std::swap(left, right)` does the same for any type, and moves the contents where this one copies them.
4. `change` wants another name for an existing string that it may alter. `"OPEN"` isn’t a `std::string`, and the temporary one made from it would vanish straight away with your change in it. `copy` only needs a value.

### High scores

1. `5`. `x` is a copy of each value. With `for (int& x : v)` the vector itself would change, and the answer would be 10.
2. Sort with the largest first, and stop at 3 or at the end, whichever comes first: `for (std::size_t i = 0; i < 3 && i < v.size(); i++)`. The second question is what keeps a vector of two alive.
3. Add everything up as a `double`, then divide by `v.size()`. For an empty vector, 0 would be a lie, since a real average can be 0 as well. Throw an exception, or return a `std::optional<double>`; both are in the chapter on files and errors.
4. The counting loop from the chapter does the work, with `while (std::cin >> word) times[word]++;`. If `Pong` and `pong` should be one key, turn each letter into a small one first, with `tolower` from `<cctype>`:

   ```cpp
   for (char& c : word)
       c = std::tolower(static_cast<unsigned char>(c));
   ```

   For a list of games they are surely the same. For a list of passwords they aren’t.

### Classes

1. It doesn’t compile. The class has a constructor that needs a name and a price, and once you write a constructor, C++ no longer supplies one without parameters. A machine without a price would have been a mistake anyway.
2. Keep the number, clear the counter, return the number.

   ```cpp
   int give_back() {
       int rest = coins_;
       coins_ = 0;
       return rest;
   }
   ```

   It changes a member, so it can’t be `const`. If you return `coins_` first, the line that clears it never runs.
3. The rule sits in `lose`, and nobody can get around it.

   ```cpp run
   #include <iostream>

   class Lives {
   public:
       void lose() { if (left_ > 0) left_--; }
       int left() const { return left_; }
   private:
       int left_ = 3;
   };

   int main() {
       Lives lives;
       for (int i = 0; i < 5; i++) lives.lose();
       std::cout << lives.left() << "\n";
   }
   ```

   ```output
   0
   ```

4. Ask her to look at `insert`. It refuses numbers below 1, and with a public `coins_` that check protects nothing. Any line can write -50 past it.

### Who cleans up?

1. C, B, A. The last one made may depend on the earlier ones, so it goes first.
2. `a` is empty after the move, and `a->what` follows a `nullptr`. That is undefined behaviour, and usually a crash. Use `b`, which owns the kite now.
3. `std::vector<int> scores(count);` followed by `fill(scores);`. The vector frees its memory in its destructor, even when `fill` throws an exception. In the old version, an exception would skip the `delete[]`.
4. As the first line of the function.

   ```cpp run
   #include <iostream>
   #include <string>

   struct Timer {
       std::string name;
       ~Timer() { std::cout << "done: " << name << "\n"; }
   };

   int check(int score) {
       Timer t{"check"};
       if (score < 0) return -1;
       if (score == 0) return 0;
       return 1;
   }

   int main() { std::cout << check(5) << "\n"; }
   ```

   ```output
   done: check
   1
   ```

   All three returns leave the block, so all three run the destructor. To measure time, store `std::chrono::steady_clock::now()` when the object is made and subtract at the end.

### One word, many shapes

1. The class needs `name` and `earned` and a member for the number of strips. In `main` you add one line, `hall.push_back(std::make_unique<PhotoBooth>(10));`. The loop stays as it is, and that is what the base class was for.
2. A car *has* an engine, so that is a member. A circle *is* a shape: inheritance fits if you treat many shapes alike. A player has scores, a member again, most likely a vector.
3. The error appears at `make_unique<Gumball>`, and deep in the library. The useful words are `invalid new-expression of abstract class type` and the note that lists the functions without a body, with `earned` in it. Abstract means that some answer is still missing.

### One function, many types

1. Two: one for `int` and one for `double`. The second call uses the function made for the first.
2. The two types are the same `T`.

   ```cpp run
   #include <iostream>
   #include <vector>

   template <typename T>
   bool contains(const std::vector<T>& values, const T& wanted) {
       for (const T& v : values)
           if (v == wanted) return true;
       return false;
   }

   int main() {
       std::vector<int> scores = {4200, 9900};
       std::cout << contains(scores, 9900) << contains(scores, 1) << "\n";
   }
   ```

   ```output
   10
   ```

3. A `const char*` is an address, so `<` compares where the texts live and not what they say. The answer depends on where the compiler put them. Use `std::string` in the vector.

### Files, errors and tests

1. After `stoi`, write `if (score < 0) throw std::out_of_range("score below 0");`. `std::runtime_error` would do as well. Both are caught by the `catch` that is already there, because they are kinds of `std::exception`.
2. Compare the place where it stopped with the length of the text.

   ```cpp
   std::string text = line.substr(cut + 1);
   std::size_t end = 0;
   int score = std::stoi(text, &end);
   if (end != text.size())
       throw std::runtime_error("extra characters");
   ```

3. The settings file: an exception, because there is no way to go on. The search: `optional`, since finding nothing is a normal result. The date can be argued. People mistype dates all day, so inside a form it is a normal case, and an `optional` or an error text suits it.
4. The linker needs the body, and that is in `score.cpp`. The header only promises it. Compile both files, `g++ … main.cpp score.cpp`, or add `score.cpp` to `add_executable`.

### Project: Snake

1. In `step`, bring the new head back onto the board: `next.x = (next.x + direction_.x + width_) % width_;`, and the same for `y`. Adding the width first matters, because `-1 % 8` is -1 in C++. The check with `outside` never says yes any more and can go.
2. There is no free square, so every position it tries is on the snake. Before calling it, compare `body_.size()` with `width_ * height_`. If they are equal, set a member `won_` and stop the game.
3. Read it with `std::ifstream` into an `int` that starts at 0. If the file isn’t there the first time, the reading fails and the 0 stays, or you check `if (in)`. At the end, write the file only when the new score is higher.
4. The test is three pairs of `turn` and `step`, then `assert(game.alive())`. The head goes from (3, 2) to (3, 3), (2, 3) and (2, 2). A piece of the snake was lying on (2, 2) at the start. By the third step the end of the snake has moved on, so the place is free. A snake of five would have bitten itself.
