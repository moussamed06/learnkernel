# C++

Game engines and anything that must be fast. The hardest one here.

Last checked: 2026-12-29

## What it is

C++ began as C with classes and kept growing for forty years. It gives you speed and control plus a lot of ways to organise big programs. It is hard because there is simply so much of it.

**Good for:** Big games, browsers, trading systems and anything that must be fast and huge.

**Not for:** Pick something else as a first language unless your game engine or your course demands it.

## The same small program

```cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> prices{
        {"tea", 2}, {"cake", 4}, {"bread", 3}
    };

    for (const auto& [name, price] : prices)
        if (price <= 3)
            std::cout << name << ' ' << price << '\n';
}
```

```output
bread 3
tea 2
```

This prints bread first. A map keeps its names in alphabetical order.

## Path

### Ring 3: First steps

Project: Guess the number

| Stop | Verdict | Why |
| --- | --- | --- |
| [Your first program](https://www.learncpp.com/cpp-tutorial/statements-and-the-structure-of-a-program/) | Learn | Statements and structure |
| [Variables](https://www.learncpp.com/cpp-tutorial/introduction-to-variables/) | Learn | Give them a value at once |
| [Functions](https://www.learncpp.com/cpp-tutorial/introduction-to-functions/) | Learn | Work with a name |
| [if and blocks](https://www.learncpp.com/cpp-tutorial/if-statements-and-blocks/) | Learn | Choose |

### Ring 2: Use the standard library

Project: High scores that stay sorted

| Stop | Verdict | Why |
| --- | --- | --- |
| [std::string](https://www.learncpp.com/cpp-tutorial/introduction-to-stdstring/) | Learn | Text without the pain |
| [std::vector](https://www.learncpp.com/cpp-tutorial/introduction-to-containers-and-arrays/) | Learn | The list to use first |
| [References](https://www.learncpp.com/cpp-tutorial/lvalue-references/) | Learn | Another name for the same thing |
| [Pointers](https://www.learncpp.com/cpp-tutorial/introduction-to-pointers/) | Learn | An address, not the thing |

### Ring 1: Think in objects

Project: Snake, in a window

| Stop | Verdict | Why |
| --- | --- | --- |
| [Classes](https://www.learncpp.com/cpp-tutorial/introduction-to-classes/) | Learn | Data and the functions that guard it |
| [Destructors](https://www.learncpp.com/cpp-tutorial/introduction-to-destructors/) | Learn | Clean up without remembering to |
| [Smart pointers](https://www.learncpp.com/cpp-tutorial/introduction-to-smart-pointers-move-semantics/) | Learn | Memory that gives itself back |
| [Inheritance](https://www.learncpp.com/cpp-tutorial/introduction-to-inheritance/) | Learn | Useful, and easy to overdo |

### Ring 0: Work on something big

Project: One Unreal level with your own C++ in it

| Stop | Verdict | Why |
| --- | --- | --- |
| [Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines) | Learn | Habits from the people who made it |
| [CMake](https://cmake.org/cmake/help/latest/guide/tutorial/index.html) | Learn | How big projects get built |
| [Function templates](https://www.learncpp.com/cpp-tutorial/function-templates/) | Learn | One function, many types |
| [C++ in Unreal](https://dev.epicgames.com/documentation/en-us/unreal-engine/programming-with-cplusplus-in-unreal-engine) | Later | Its own dialect |

## What AI gets wrong

- AI mixes old and new styles. If you see new and delete, ask for a smart pointer or a vector ([source](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)).
- Keeping a reference to something inside a vector that then grows leaves you pointing at nothing ([source](https://en.cppreference.com/w/cpp/container/vector)).

Ask today: Here is my C++ code. Which of these lines could be written more simply in modern C++? Name the lines and let me try.

## How much it is used

- 24.3% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 4 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [LearnCpp.com](https://www.learncpp.com/). Best overall, free or paid. Covers C++20 and C++23
- [C++ track, Exercism](https://exercism.org/tracks/cpp). Practice with free mentoring

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Beginning C++ Programming (Udemy)](https://www.udemy.com/course/beginning-c-plus-plus-programming/) † | 46 hours, rated 4.5 by 82,267 people | One-time price, often on sale | [classcentral.com](https://www.classcentral.com/report/best-c-plus-plus-courses/) |

## Books

- [Programming: Principles and Practice, Bjarne Stroustrup](https://www.stroustrup.com/programming.html). For beginners, by its inventor. Paid
- [A Tour of C++, Bjarne Stroustrup](https://www.stroustrup.com/tour3.html). Thin. For people who already code. Paid

## YouTube

- [C++ Programming Course - Beginner to Advanced](https://www.youtube.com/watch?v=8jLOx1hD3_o), freeCodeCamp.org. 31 hours, beginner to advanced
- [C++ Full Course for free ⚡️](https://www.youtube.com/watch?v=-TkoO8Z07hI), Bro Code. Shorter full course
- [Welcome to C++](https://www.youtube.com/watch?v=18c3MTX0PK0), The Cherno. First video of The Cherno's series

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [isocpp/CppCoreGuidelines](https://github.com/isocpp/CppCoreGuidelines) | How to write C++ well | 46k | 2026-11-02 |
| [federico-busato/Modern-CPP-Programming](https://github.com/federico-busato/Modern-CPP-Programming) | A complete modern course in slides | 16k | 2026-04-19 |
| [changkun/modern-cpp-tutorial](https://github.com/changkun/modern-cpp-tutorial) | What's new since C++11 | 26k | 2026-11-09 |
| [fffaraz/awesome-cpp](https://github.com/fffaraz/awesome-cpp) | C++ directory | 75k | 2026-12-23 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [SFML/SFML](https://github.com/SFML/SFML) | Windows, pictures and sound for small games | 12k | 2026-12-17 |
| [godotengine/godot](https://github.com/godotengine/godot) | A whole game engine to read | 123k | 2026-12-27 |
| [ocornut/imgui](https://github.com/ocornut/imgui) | Quick tool windows | 78k | 2026-12-23 |
| [google/googletest](https://github.com/google/googletest) | Tests | 40k | 2026-12-28 |
| [nlohmann/json](https://github.com/nlohmann/json) | JSON without tears | 51k | 2026-12-29 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1979 | Bjarne Stroustrup starts “C with Classes” | [wikipedia.org](https://en.wikipedia.org/wiki/C%2B%2B) |
| 1983 | It is renamed C++ | [wikipedia.org](https://en.wikipedia.org/wiki/C%2B%2B) |
| 1985 | Stroustrup’s book teaches it to everyone else | [wikipedia.org](https://en.wikipedia.org/wiki/C%2B%2B) |
| 1998 | The first world standard | [wikipedia.org](https://en.wikipedia.org/wiki/C%2B%2B) |
| 2011 | C++11 changes how it is written | [wikipedia.org](https://en.wikipedia.org/wiki/C%2B%2B11) |
| 2024 | C++23 is published | [wikipedia.org](https://en.wikipedia.org/wiki/C%2B%2B23) |

## Official sources

- [C++ reference](https://en.cppreference.com/w/) †. Community-run, the usual reference
- [Get started, isocpp.org](https://isocpp.org/get-started) †. From the C++ Foundation

## roadmap.sh

[cpp](https://roadmap.sh/cpp)

† The site blocks automated checks, so open this link by hand before publishing.
