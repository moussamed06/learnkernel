# Unity

Make 2D and 3D games for phones, computers and consoles.

Last checked: 2026-12-29

## What it is

Unity is a game engine with an editor where you place things into a scene. Each thing is a GameObject, and you give it abilities by adding components. You write your own components as scripts in C#. Unity runs your script's methods at the right moments, such as when the game starts.

**Good for:** 2D and 3D games, especially on phones, and interactive things like VR or training simulations.

**Not for:** If you want a small, open source engine, try Godot. For a form or a shopping app, use an app framework such as Flutter.

**Before you start:** Know basic programming ideas such as variables, if and loops; you can learn C# alongside Unity.

## The same small program

```csharp
using System.Collections.Generic;
using TMPro;
using UnityEngine;

public class CheapList : MonoBehaviour
{
    [SerializeField] TMP_Text label;

    void Start()
    {
        var prices = new Dictionary<string, int>
            { ["tea"] = 2, ["cake"] = 4, ["bread"] = 3 };

        label.text = "";
        foreach (var (name, price) in prices)
            if (price <= 3)
                label.text += $"{name} {price}\n";
    }
}
```

```output
tea 2
bread 3
```

This is a component: you attach it to a GameObject, drag a TextMeshPro text into label, and Unity calls Start.

Tested: partly: Unity itself was not run. The script compiled with .NET SDK 8.0.428 (C# 9) against small stand-ins for the Unity classes and produced tea 2 and bread 3

## Path

### Ring 3: Find your way around

Project: A scene with a few shapes and a script that writes a message

| Stop | Verdict | Why |
| --- | --- | --- |
| [Editor and first steps](https://learn.unity.com/pathway/unity-essentials) | Learn | A guided start inside the editor itself |
| [GameObjects and components](https://docs.unity3d.com/6000.7/Documentation/Manual/Components.html) | Learn | The idea everything else in Unity rests on |
| [Scripts](https://docs.unity3d.com/6000.7/Documentation/Manual/creating-scripts.html) | Learn | Write your own behaviour in C# |
| [Start and Update](https://docs.unity3d.com/6000.7/Documentation/Manual/event-functions.html) | Learn | Know when Unity runs your code |

### Ring 2: Make things move

Project: A ball you steer to collect coins

| Stop | Verdict | Why |
| --- | --- | --- |
| [Transforms](https://docs.unity3d.com/6000.7/Documentation/Manual/class-Transform.html) | Learn | Move, turn and resize things |
| [Input System](https://docs.unity3d.com/Packages/com.unity.inputsystem@1.19/manual/QuickStartGuide.html) | Learn | Read keys, touch and gamepads |
| [Rigidbody physics](https://docs.unity3d.com/6000.7/Documentation/Manual/RigidbodiesOverview.html) | Learn | Let things fall, push and bounce |
| [Collisions](https://docs.unity3d.com/6000.7/Documentation/Manual/CollidersOverview.html) | Learn | Notice when two things touch |
| [Prefabs](https://docs.unity3d.com/6000.7/Documentation/Manual/Prefabs.html) | Learn | Build once, reuse many times |

### Ring 1: Build a small game

Project: A two level game with a menu, sound and a score

| Stop | Verdict | Why |
| --- | --- | --- |
| [Scenes](https://docs.unity3d.com/6000.7/Documentation/Manual/CreatingScenes.html) | Learn | Split the game into menus and levels |
| [Screen UI](https://docs.unity3d.com/6000.7/Documentation/Manual/UIE-get-started-with-runtime-ui.html) | Learn | Show scores, buttons and menus |
| [Audio](https://docs.unity3d.com/6000.7/Documentation/Manual/AudioOverview.html) | Learn | Add music and sound effects |
| [Animation](https://docs.unity3d.com/6000.7/Documentation/Manual/AnimationOverview.html) | Learn | Bring characters and objects to life |
| [Coroutines](https://docs.unity3d.com/6000.7/Documentation/Manual/Coroutines.html) | Learn | Spread an action over several frames |

### Ring 0: Ready for work

Project: Put it in Git, profile it, test it and build it

| Stop | Verdict | Why |
| --- | --- | --- |
| [Version control](https://unity.com/how-to/version-control-systems) | Learn | Keep your project safe and work with others |
| [Profiler](https://docs.unity3d.com/6000.7/Documentation/Manual/profiler-introduction.html) | Learn | Find what makes the game slow |
| [Testing](https://docs.unity3d.com/6000.7/Documentation/Manual/test-framework/test-framework-introduction.html) | Learn | Check your code still works |
| [Build profiles](https://docs.unity3d.com/6000.7/Documentation/Manual/build-profiles.html) | Learn | Make versions for each platform |

## What AI gets wrong

- AI may read keys with the old Input.GetKey. Ask for the newer Input System package ([source](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/Input.GetKey.html)).
- AI may use FindObjectOfType, which is deprecated. Ask for FindAnyObjectByType, or a reference set in the Inspector ([source](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/Object.FindObjectOfType.html)).

Ask today: Ask me what I expect this script to do each frame, then explain where I was wrong.

## How much it is used

- Unity says 72% of the top 1,000 mobile games were made with Unity, as of June 2026. ([source](https://unity.com/campaign/unity-6-for-games))

## Free courses

- [Unity Essentials, Unity Learn](https://learn.unity.com/pathway/unity-essentials). Official first course, made for newcomers
- [Junior Programmer, Unity Learn](https://learn.unity.com/pathway/junior-programmer). Official next step, learn C# by building
- [Unity Manual 6.7](https://docs.unity3d.com/6000.7/Documentation/Manual/scripting-get-started.html). Official explanations for scripting

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Complete Unity 3D Developer, GameDev.tv](https://gamedev.tv/courses/unity6-complete-3d) | Project based Unity 6 course, often discounted | $10 on sale when checked, $195 list | [gamedev.tv](https://gamedev.tv/courses/unity6-complete-3d) |

## Books

- [Learning C# by Developing Games with Unity 6, Harrison Ferrone](https://www.packtpub.com/en-us/product/learning-c-by-developing-games-with-unity-6-9781805808701) †. Teaches C# from zero while making a game. Paid
- [Game Programming Patterns, Robert Nystrom](https://gameprogrammingpatterns.com/contents.html). Free online, for later, not tied to Unity. Free

## YouTube

- [Learn Unity by Making a 2D Game – Full Beginner Course (6 Hours)](https://www.youtube.com/watch?v=ZEtKg9AyEJc), AlexDev. One full 2D game in Unity 6, from zero
- [Learn Unity 2D Beginner FREE COMPLETE Course (Unity Tutorial 2026)](https://www.youtube.com/watch?v=nGKd4yTP3M8), Code Monkey. A longer 2D course in Unity 6
- [HOW TO MAKE A GAME IN UNITY 6 - FULL COURSE TUTORIAL - HOW TO MAKE A GAME FOR BEGINNERS](https://www.youtube.com/watch?v=L-81sc7Alx4), Jimmy Vegas. A 3D start in Unity 6, step by step
- [UNITY 6 TUTORIAL PART 1 - LEARN THE BASICS - HOW TO MAKE A GAME FOR BEGINNERS](https://www.youtube.com/watch?v=HwI90YLqMaY), Jimmy Vegas. A shorter first look at the basics

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [Unity-Technologies/game-programming-patterns-demo](https://github.com/Unity-Technologies/game-programming-patterns-demo) | Official examples of common ways to organise code | 1.8k | 2025-10-23 |
| [Habrador/Unity-Programming-Patterns](https://github.com/Habrador/Unity-Programming-Patterns) | Patterns explained with small Unity examples | 2.1k | 2026-04-28 |
| [Unity-Technologies/com.unity.multiplayer.samples.coop](https://github.com/Unity-Technologies/com.unity.multiplayer.samples.coop) | A full official co-op game to study later | 2k | 2026-12-11 |
| [proyecto26/awesome-unity](https://github.com/proyecto26/awesome-unity) | A list of tools and learning material | 1.5k | 2026-03-22 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [Unity-Technologies/UnityCsReference](https://github.com/Unity-Technologies/UnityCsReference) | The engine's C# code, to read only | 13k | 2026-12-17 |
| [Cysharp/UniTask](https://github.com/Cysharp/UniTask) | Easier async code made for Unity | 11k | 2026-12-22 |
| [Demigiant/dotween](https://github.com/Demigiant/dotween) | Smooth movement and fades with little code | 2.7k | 2026-12-25 |
| [MirrorNetworking/Mirror](https://github.com/MirrorNetworking/Mirror) | Add online multiplayer | 6.4k | 2026-11-18 |
| [hadashiA/VContainer](https://github.com/hadashiA/VContainer) | Connect parts of larger projects cleanly | 3.1k | 2026-12-17 |
| [yasirkula/UnityIngameDebugConsole](https://github.com/yasirkula/UnityIngameDebugConsole) | Read error messages inside a built game | 2.8k | 2026-11-22 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2005 | Unity was first released, as a Mac game engine | [wikipedia.org](https://en.wikipedia.org/wiki/Unity_%28game_engine%29) |
| 2015 | Unity 5 arrived with better lighting and audio | [wikipedia.org](https://en.wikipedia.org/wiki/Unity_%28game_engine%29) |
| 2017 | UnityScript was dropped in favour of C# | [wikipedia.org](https://en.wikipedia.org/wiki/Unity_%28game_engine%29) |
| 2024 | Unity cancelled its planned fee per game install | [unity.com](https://unity.com/blog/unity-is-canceling-the-runtime-fee) |
| 2024 | Unity 6 was released | [unity.com](https://unity.com/blog/unity-6-features-announcement) |
| 2026 | Unity 6.7, a long-term support version, was released | [unity.com](https://unity.com/blog/unity-6.7-lts-is-now-available) |

## Official sources

- [Unity Manual 6.7](https://docs.unity3d.com/6000.7/Documentation/Manual/scripting-get-started.html). The official guide
- [Scripting reference](https://docs.unity3d.com/6000.7/Documentation/ScriptReference/MonoBehaviour.html). Every method and property explained
- [Unity releases](https://unity.com/releases). See which versions are supported
- [Unity Learn](https://learn.unity.com/pathways). Official free learning paths

† The site blocks automated checks, so open this link by hand before publishing.
