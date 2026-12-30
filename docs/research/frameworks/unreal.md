# Unreal Engine

A large engine for detailed 3D games, from Epic Games.

Last checked: 2026-12-29

## What it is

Unreal Engine is a program for building games and other 3D scenes. You place objects called Actors into a level and give them behaviour. You can do that by connecting boxes in a visual system called Blueprints, or by writing C++. That holds for version 5. Version 6 will work differently: Epic says it drops Blueprints and Actors for its own language, Verse.

**Good for:** Good looking 3D games, film and design visuals, and jobs at studios that use it. You can start making things with Blueprints before you know C++.

**Not for:** For a small 2D game or an older computer, pick Godot, which is much lighter and simpler to begin with.

**Before you start:** Be comfortable installing large software on a strong computer; learn basic C++ before the C++ parts.

## The same small program

```cpp
#include "PriceBoard.h"
#include "Engine/Engine.h"

void APriceBoard::BeginPlay()
{
    Super::BeginPlay();
    const TMap<FString, int32> Prices = {
        {TEXT("tea"), 2}, {TEXT("cake"), 4}, {TEXT("bread"), 3}};

    for (const auto& Item : Prices)
    {
        if (GEngine && Item.Value <= 3)
        {
            const FString Line = FString::Printf(
                TEXT("%s %d"), *Item.Key, Item.Value);
            GEngine->AddOnScreenDebugMessage(
                -1, 30.f, FColor::White, Line, false);
        }
    }
}
```

```output
tea 2
bread 3
```

BeginPlay runs when the Actor enters the game; its class is declared in a header file that is not shown.

Tested: no: Unreal Engine was not installed here, so this was not compiled or run. The call was compared with Epic's 5.9 API page.

## Path

### Ring 3: Find your way around

Project: A small room you can walk through, with a door that opens

| Stop | Verdict | Why |
| --- | --- | --- |
| [The editor](https://dev.epicgames.com/documentation/unreal-engine/unreal-editor-interface) | Learn | Learn the windows before building anything |
| [Levels](https://dev.epicgames.com/documentation/unreal-engine/levels-in-unreal-engine) | Learn | The places where your game happens |
| [Actors](https://dev.epicgames.com/documentation/unreal-engine/actors-in-unreal-engine) | Learn | Every object placed in a level is one |
| [Blueprints](https://dev.epicgames.com/documentation/unreal-engine/introduction-to-blueprints-visual-scripting-in-unreal-engine) | Learn | Make things react without writing code yet |

### Ring 2: Make things happen

Project: A level where you pick up coins and avoid traps

| Stop | Verdict | Why |
| --- | --- | --- |
| [Components](https://dev.epicgames.com/documentation/unreal-engine/components-in-unreal-engine) | Learn | Build an object from reusable parts |
| [C++ quick start](https://dev.epicgames.com/documentation/unreal-engine/unreal-engine-cpp-quick-start) | Learn | Write your first Actor in code |
| [Gameplay framework](https://dev.epicgames.com/documentation/unreal-engine/gameplay-framework-in-unreal-engine) | Learn | Which class handles players, rules and cameras |
| [Enhanced Input](https://dev.epicgames.com/documentation/unreal-engine/enhanced-input-in-unreal-engine) | Learn | Read keys, mouse and gamepad |
| [Collision](https://dev.epicgames.com/documentation/unreal-engine/collision-in-unreal-engine) | Learn | Decide what bumps into what |

### Ring 1: Build a small game

Project: A short game with a menu, a health bar and saved progress

| Stop | Verdict | Why |
| --- | --- | --- |
| [Properties](https://dev.epicgames.com/documentation/unreal-engine/unreal-engine-uproperties) | Learn | Show your C++ values in the editor |
| [On screen interface](https://dev.epicgames.com/documentation/unreal-engine/umg-ui-designer-quick-start-guide-in-unreal-engine) | Learn | Add health bars and menus with UMG |
| [Materials](https://dev.epicgames.com/documentation/unreal-engine/unreal-engine-materials) | Learn | Control how surfaces look |
| [Timers](https://dev.epicgames.com/documentation/unreal-engine/gameplay-timers-in-unreal-engine) | Learn | Do something after a delay |
| [Saving and loading](https://dev.epicgames.com/documentation/unreal-engine/saving-and-loading-your-game-in-unreal-engine) | Learn | Keep progress after the game closes |

### Ring 0: Ready for a team

Project: Put it under source control, profile it and package it

| Stop | Verdict | Why |
| --- | --- | --- |
| [Object handling](https://dev.epicgames.com/documentation/unreal-engine/unreal-object-handling-in-unreal-engine) | Learn | Avoid objects vanishing from memory unexpectedly |
| [Unreal Insights](https://dev.epicgames.com/documentation/unreal-engine/unreal-insights-in-unreal-engine) | Learn | Find what makes your game slow |
| [Source control](https://dev.epicgames.com/documentation/unreal-engine/source-control-in-unreal-engine) | Learn | Work with others without losing work |
| [Packaging](https://dev.epicgames.com/documentation/unreal-engine/packaging-your-project) | Learn | Turn your project into something people install |

## What AI gets wrong

- AI may set up controls with the old Action mappings. Ask for Enhanced Input with Input Actions and a Mapping Context ([source](https://dev.epicgames.com/documentation/unreal-engine/enhanced-input-in-unreal-engine)).
- AI may store an engine object in a plain pointer, so Unreal can delete it while you still use it. Ask for a UPROPERTY where it should be kept ([source](https://dev.epicgames.com/documentation/unreal-engine/unreal-object-handling-in-unreal-engine)).

Ask today: Explain which Unreal class should own this behaviour and why, before showing me any code.

## How much it is used

- In GDC's November 2026 survey, 35% of developers were using Unreal Engine, down from 42%. ([source](https://gdconf.com/state-of-the-game-industry-november-2026))
- Epic said in November 2026 that Unreal Engine 6 will not include Blueprints or Actors. Version 5 keeps them, so projects you start today still work there. ([source](https://www.gamesindustry.biz/unreal-engine-6-wont-include-blueprints-or-actor-gameplay-framework))

## Free courses

- [Your First Game in Unreal Engine, Epic Games](https://dev.epicgames.com/documentation/unreal-engine/your-first-game-in-unreal-engine). Official videos that build a platformer
- [Unreal Engine for New Users, Epic Games](https://dev.epicgames.com/documentation/unreal-engine/unreal-engine-for-new-users). Official starting point with the first steps
- [Unreal Engine C++ Complete Guide, Tom Looman](https://tomlooman.com/unreal-engine-cpp-guide/). One long, clear guide to C++ in Unreal
- [Learn C++, LearnCpp.com](https://www.learncpp.com/). Learn plain C++ before the engine's version

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Unreal 5 C++ Developer, GameDev.tv](https://gamedev.tv/courses/unreal-c-dev) | Learns C++ by making four small games | $10 on sale when checked (list $195) | [gamedev.tv](https://gamedev.tv/courses/unreal-c-dev) |

## Books

- [Game Programming Patterns, Robert Nystrom](https://gameprogrammingpatterns.com/). How to organise game code, free to read online. Free
- [Unreal Engine 5 Game Development with C++ Scripting, Packt](https://leanpub.com/unrealengine5gamedevelopmentwithcscripting). Takes you from C++ basics to a finished game. Paid

## YouTube

- [Unreal Engine 5 Beginner Tutorial 2026 - UE5 Starter Course](https://www.youtube.com/watch?v=e83pKSlfGR0), Unreal Sensei. A long, recent course for complete beginners
- [Unreal Engine 5.8 Beginner Tutorial | Getting Started (2026)](https://www.youtube.com/watch?v=57yLCKqC9m8), Smart Poly. A shorter first tour, made on 5.8
- [Unreal Engine 5 | Blueprint For Beginners (2026)](https://www.youtube.com/watch?v=c6qW2NP8TP4), Smart Poly. Visual scripting from the start
- [All Unreal Engine Nodes You Need To Know About](https://www.youtube.com/watch?v=KE_8OwmHY-A), Unreal University . A quick reference for common Blueprint nodes
- [From Blueprints to C++ in Unreal Engine (Beginner Tutorial)](https://www.youtube.com/watch?v=4AdGIPV1Yw4), Ali Elzoheiry. The step from Blueprints to C++

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [tomlooman/ActionRoguelike](https://github.com/tomlooman/ActionRoguelike) | A C++ sample game from a well known teacher | 4.7k | 2026-12-15 |
| [tranek/GASDocumentation](https://github.com/tranek/GASDocumentation) | Guide to the Gameplay Ability System, last updated 2024 | 6k | 2024-04-06 |
| [Allar/ue5-style-guide](https://github.com/Allar/ue5-style-guide) | Naming and folder habits for tidy projects | 6.4k | 2023-10-05 |
| [insthync/awesome-unreal](https://github.com/insthync/awesome-unreal) | A long list of tools and examples | 1.6k | 2026-12-14 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [UnrealEngine/UnrealEngine](https://github.com/UnrealEngine/UnrealEngine) | The engine source, under Epic's licence | 144 | 2026-12-18 |
| [Tencent/puerts](https://github.com/Tencent/puerts) | Script your game with TypeScript | 6.3k | 2026-12-22 |
| [CesiumGS/cesium-unreal](https://github.com/CesiumGS/cesium-unreal) | Real world 3D maps inside Unreal | 1.3k | 2026-12-11 |
| [MothCocoon/FlowGraph](https://github.com/MothCocoon/FlowGraph) | Design quests and story flow visually | 2k | 2026-12-18 |
| [ufna/VaRest](https://github.com/ufna/VaRest) | Talk to web services from Blueprints | 1.1k | 2026-12-18 |
| [sinbad/SPUD](https://github.com/sinbad/SPUD) | Helps save and load game state | 615 | 2026-11-03 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1998 | The first Unreal Engine powers the shooter game Unreal | [wikipedia.org](https://en.wikipedia.org/wiki/Unreal_Engine) |
| 2006 | The first games made with Unreal Engine 3 come out | [wikipedia.org](https://en.wikipedia.org/wiki/Unreal_Engine) |
| 2014 | Unreal Engine 4 brings Blueprints, its visual scripting system | [wikipedia.org](https://en.wikipedia.org/wiki/Unreal_Engine) |
| 2022 | Unreal Engine 5 is officially released | [wikipedia.org](https://en.wikipedia.org/wiki/Unreal_Engine) |
| 2026 | Epic officially announces Unreal Engine 6 | [wikipedia.org](https://en.wikipedia.org/wiki/Unreal_Engine) |
| 2026 | Unreal Engine 5.9 is released with a new licence agreement | [unrealengine.com](https://www.unrealengine.com/news/whats-changing-in-the-unreal-engine-eula-with-5-9) |

## Official sources

- [Unreal Engine documentation](https://dev.epicgames.com/documentation/en-us/unreal-engine). The official manual
- [Programming with C++](https://dev.epicgames.com/documentation/unreal-engine/programming-with-cplusplus-in-unreal-engine). Official guides to C++ in the engine
- [Epic C++ Coding Standard](https://dev.epicgames.com/documentation/unreal-engine/epic-cplusplus-coding-standard-for-unreal-engine). How Epic writes its own code
- [An update on Blueprints and the path to UE6](https://www.unrealengine.com/news/an-update-on-blueprints-and-the-path-to-ue6). What changes for Blueprints in Unreal Engine 6
- [What's changing in the Unreal licence with 5.9](https://www.unrealengine.com/news/whats-changing-in-the-unreal-engine-eula-with-5-9). When it is free and when you pay
