# C#

Unity games and Microsoft business software.

Last checked: 2026-12-29

## What it is

C# (say “see sharp”) is Microsoft’s main language. It looks like Java and has borrowed many comforts since. It runs on Windows, Mac and Linux, and it’s the language of the Unity game engine.

**Good for:** Unity games, business software and web servers.

**Not for:** Pick something else for machine learning (Python) or for a first web page (HTML and CSS).

## The same small program

```csharp
var prices = new Dictionary<string, int>
{
    ["tea"] = 2, ["cake"] = 4, ["bread"] = 3
};

foreach (var (name, price) in prices)
{
    if (price <= 3)
        Console.WriteLine($"{name} {price}");
}
```

```output
tea 2
bread 3
```

The $ lets you put values straight into the text.

## Path

### Ring 3: First steps

Project: A calculator that forgives typing mistakes

| Stop | Verdict | Why |
| --- | --- | --- |
| [Hello world](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/tutorials/hello-world) | Learn | In the browser first |
| [Numbers](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/tutorials/numbers-in-csharp) | Learn | Whole ones and the others |
| [Branches and loops](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/tutorials/branches-and-loops) | Learn | Choosing and repeating |
| [Lists](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/tutorials/list-collection) | Learn | More than one thing |

### Ring 2: Think in objects

Project: A text adventure with three rooms

| Stop | Verdict | Why |
| --- | --- | --- |
| [Classes](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/classes) | Learn | A plan for a thing |
| [Records](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/records) | Learn | A simple box for data |
| [Interfaces](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/interfaces) | Learn | A promise about what something can do |
| [Exceptions](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/) | Learn | When things go wrong |

### Ring 1: The comfortable parts

Project: One playable Unity level

| Stop | Verdict | Why |
| --- | --- | --- |
| [LINQ](https://learn.microsoft.com/en-us/dotnet/csharp/linq/) | Learn | Questions about lists |
| [Null safety](https://learn.microsoft.com/en-us/dotnet/csharp/nullable-references) | Learn | Say when something may be missing |
| [async and await](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/) | Learn | Wait without freezing |
| [Scripts in Unity](https://docs.unity3d.com/Manual/scripting.html) | Learn | C# that moves things |

### Ring 0: Ship it

Project: A web API or a finished small game

| Stop | Verdict | Why |
| --- | --- | --- |
| [Web APIs with ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api) | Learn | C# on the server |
| [Tests](https://learn.microsoft.com/en-us/dotnet/core/testing/) | Learn | Prove it works |
| [Packages with NuGet](https://learn.microsoft.com/en-us/nuget/what-is-nuget) | Learn | Use other people’s work |
| [Garbage collection](https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/fundamentals) | Later | Why a game stutters |

## What AI gets wrong

- “async void” hides errors and can crash the program. Return a Task ([source](https://learn.microsoft.com/en-us/archive/msdn-magazine/2013/march/async-await-best-practices-in-asynchronous-programming)).
- In Unity, code in Update runs every frame. AI often puts slow searches there ([source](https://docs.unity3d.com/ScriptReference/GameObject.Find.html)).

Ask today: Here is my Unity script. Which lines run every frame? Let me guess first, then correct me.

## How much it is used

- 27.1% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 5 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [Foundational C# with Microsoft, freeCodeCamp](https://www.freecodecamp.org/learn/foundational-c-sharp-with-microsoft/). Best start. Free certificate
- [Hands-On: C# for Beginners, Dometrain](https://dometrain.com/course/hands-on-csharp-for-beginners/). About 21 hours of exercises in the browser

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [C# Basics for Beginners (Udemy)](https://www.udemy.com/course/csharp-tutorial-for-beginners/) † | 5 hours, rated 4.6 by 80,449 people | One-time price, often on sale | [onlinecourseing.com](https://onlinecourseing.com/best-csharp-courses) |
| [Complete C# Unity 2D (GameDev.tv, Udemy)](https://www.udemy.com/course/unitycourse/) † | Best if games are the goal. Unity 6 | One-time price, often on sale | [onlinecourseing.com](https://onlinecourseing.com/game-development-courses) |

## Books

- [The C# Player’s Guide, RB Whitaker](https://csharpplayersguide.com/). Written like a game. Paid
- [C# in Depth, Jon Skeet](https://csharpindepth.com/). How it grew, and why. Paid

## YouTube

- [Learn C# Programming – Full Course with Mini-Projects](https://www.youtube.com/watch?v=YrtFtdTTfv0), freeCodeCamp.org. Full course with small projects
- [C# Full Course for free 🎵](https://www.youtube.com/watch?v=wxznTygnRfQ), Bro Code. Full course from Bro Code
- [C# Tutorial For Beginners - Learn C# Basics in 1 Hour](https://www.youtube.com/watch?v=gfkTfcpWqAY), Programming with Mosh. One-hour introduction

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [dotnet/eShop](https://github.com/dotnet/eShop) | Microsoft's reference web app | 11k | 2026-12-21 |
| [dotnet/samples](https://github.com/dotnet/samples) | Official samples | 3.8k | 2026-12-10 |
| [TheAlgorithms/C-Sharp](https://github.com/TheAlgorithms/C-Sharp) | Readable classic algorithms | 8.2k | 2026-12-22 |
| [quozd/awesome-dotnet](https://github.com/quozd/awesome-dotnet) | Library directory | 22k | 2026-03-26 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [dotnet/aspnetcore](https://github.com/dotnet/aspnetcore) | Websites and APIs | 39k | 2026-12-29 |
| [dotnet/efcore](https://github.com/dotnet/efcore) | Databases without writing much SQL | 15k | 2026-12-25 |
| [MonoGame/MonoGame](https://github.com/MonoGame/MonoGame) | Make games without a big engine | 15k | 2026-12-24 |
| [xunit/xunit](https://github.com/xunit/xunit) | Tests | 4.6k | 2026-12-23 |
| [dotnet/runtime](https://github.com/dotnet/runtime) | .NET itself, open to read | 19k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2000 | Microsoft presents it | [wikipedia.org](https://en.wikipedia.org/wiki/C_Sharp_%28programming_language%29) |
| 2002 | The first version ships with .NET | [wikipedia.org](https://en.wikipedia.org/wiki/C_Sharp_%28programming_language%29) |
| 2007 | LINQ lets you ask questions about lists | [wikipedia.org](https://en.wikipedia.org/wiki/Language_Integrated_Query) |
| 2014 | Microsoft makes its compiler open source | [wikipedia.org](https://en.wikipedia.org/wiki/Roslyn_%28compiler%29) |
| 2016 | .NET Core 1.0 takes it to Mac and Linux | [wikipedia.org](https://en.wikipedia.org/wiki/.NET) |

## Official sources

- [C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/)
- [Get started with C#, Microsoft Learn](https://learn.microsoft.com/en-us/training/paths/get-started-c-sharp-part-1/)

## roadmap.sh

[aspnet-core](https://roadmap.sh/aspnet-core)

† The site blocks automated checks, so open this link by hand before publishing.
