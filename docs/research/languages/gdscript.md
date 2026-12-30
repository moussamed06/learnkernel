# GDScript

Godot's own language. Easy, but only useful inside Godot.

Last checked: 2026-12-29

## What it is

GDScript is the language inside Godot, a free game engine. It looks like Python and exists to move things around in a game. What you learn here helps with any language later.

**Good for:** Games in Godot, from your first evening.

**Not for:** It doesn’t work outside Godot. For Unity learn C#, for Unreal learn C++.

## The same small program

```gdscript
extends Node

func _ready():
	var prices = {"tea": 2, "cake": 4, "bread": 3}

	for item in prices:
		if prices[item] <= 3:
			print(item, " ", prices[item])
```

```output
tea 2
bread 3
```

_ready runs once, when this thing appears in the game.

## Path

### Ring 3: First steps

Project: A square you can move

| Stop | Verdict | Why |
| --- | --- | --- |
| [Learn it in the browser](https://gdquest.github.io/learn-gdscript/) | Learn | No install |
| [Nodes and scenes](https://docs.godotengine.org/en/stable/getting_started/step_by_step/nodes_and_scenes.html) | Learn | What a Godot game is made of |
| [Your first script](https://docs.godotengine.org/en/stable/getting_started/step_by_step/scripting_first_script.html) | Learn | Make something move |
| [Player input](https://docs.godotengine.org/en/stable/getting_started/step_by_step/scripting_player_input.html) | Learn | Keys and buttons |

### Ring 2: A whole small game

Project: Dodge the Creeps, then change three things

| Stop | Verdict | Why |
| --- | --- | --- |
| [Signals](https://docs.godotengine.org/en/stable/getting_started/step_by_step/signals.html) | Learn | How things tell each other |
| [Your first 2D game](https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html) | Learn | Start to finish |
| [Vectors](https://docs.godotengine.org/en/stable/tutorials/math/vector_math.html) | Learn | Direction and distance |

### Ring 1: Make it yours

Project: A platformer with one good level

| Stop | Verdict | Why |
| --- | --- | --- |
| [Characters that walk and fall](https://docs.godotengine.org/en/stable/tutorials/physics/using_character_body_2d.html) | Learn | CharacterBody2D |
| [Tilemaps](https://docs.godotengine.org/en/stable/tutorials/2d/using_tilemaps.html) | Learn | Build levels by painting |
| [Animation](https://docs.godotengine.org/en/stable/tutorials/animation/introduction.html) | Learn | Things that look alive |
| [Sound](https://docs.godotengine.org/en/stable/tutorials/audio/audio_streams.html) | Learn | Silence feels broken |

### Ring 0: Finish and share

Project: Your game, on itch.io

| Stop | Verdict | Why |
| --- | --- | --- |
| [Saving games](https://docs.godotengine.org/en/stable/tutorials/io/saving_games.html) | Learn | Let people stop |
| [Static typing](https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/static_typing.html) | Learn | Catch mistakes sooner |
| [Exporting](https://docs.godotengine.org/en/stable/tutorials/export/exporting_projects.html) | Learn | A file others can open |
| [Your first 3D game](https://docs.godotengine.org/en/stable/getting_started/first_3d_game/index.html) | Later | When 2D feels easy |

## What AI gets wrong

- AI often mixes Godot 3 and Godot 4. Names changed between them, so say “Godot 4” every time ([source](https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html)).
- Movement that ignores delta runs faster on faster computers ([source](https://docs.godotengine.org/en/stable/getting_started/step_by_step/scripting_first_script.html)).

Ask today: I’m using Godot 4. Here is my player script. Ask me what happens when two keys are pressed at once.

## How much it is used

- 4.0% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).

## Free courses

- [Learn GDScript From Zero, GDQuest](https://gdquest.github.io/learn-gdscript/). Best start. Runs in the browser
- [Godot documentation](https://docs.godotengine.org/en/stable/). The next step after it

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Learn 2D Gamedev From Zero (GDQuest)](https://school.gdquest.com/) | Interactive practice inside Godot | $99.95 list each, $179.95 for 2D and 3D | [codingbootcampguides.com](https://codingbootcampguides.com/game-development/best-godot-courses/) |

## Books

- [Godot documentation](https://docs.godotengine.org/en/stable/). Reads like a good book, and it’s free. Free to read
- [Game Programming Patterns, Robert Nystrom](https://gameprogrammingpatterns.com/). Ideas for any engine. Free to read

## YouTube

- [How to make a Video Game - Godot Beginner Tutorial](https://www.youtube.com/watch?v=LOhfqjmasi0), Brackeys. Brackeys: your first game
- [How to program in Godot - GDScript Tutorial](https://www.youtube.com/watch?v=e1zJS31tr88), Brackeys. Brackeys: GDScript itself
- [The ultimate introduction to Godot 4](https://www.youtube.com/watch?v=nAh_Kx5Zh5Q), Clear Code. Long introduction to Godot 4

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [godotengine/godot-demo-projects](https://github.com/godotengine/godot-demo-projects) | Official demos | 10k | 2026-12-11 |
| [GDQuest/learn-gdscript](https://github.com/GDQuest/learn-gdscript) | Source of the free interactive course | 2.8k | 2026-12-21 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [godotengine/godot](https://github.com/godotengine/godot) | The engine | 123k | 2026-12-27 |
| [godotengine/godot-demo-projects](https://github.com/godotengine/godot-demo-projects) | Small official examples | 10k | 2026-12-11 |
| [gdquest-demos/godot-open-rpg](https://github.com/gdquest-demos/godot-open-rpg) | A role-playing game to learn from | 3.1k | 2026-10-13 |
| [bitwes/Gut](https://github.com/bitwes/Gut) | Tests for GDScript | 2.8k | 2026-08-18 |
| [Orama-Interactive/Pixelorama](https://github.com/Orama-Interactive/Pixelorama) | A pixel art program made in Godot | 12k | 2026-12-27 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2014 | Godot becomes open source, with GDScript inside | [wikipedia.org](https://en.wikipedia.org/wiki/Godot_%28game_engine%29) |
| 2018 | Godot 3.0 is released | [wikipedia.org](https://en.wikipedia.org/wiki/Godot_%28game_engine%29) |
| 2023 | Godot 4.0 comes with a rewritten GDScript | [wikipedia.org](https://en.wikipedia.org/wiki/Godot_%28game_engine%29) |
| 2023 | Rival Unity announces a fee per install, then drops it a year later | [wikipedia.org](https://en.wikipedia.org/wiki/Unity_%28game_engine%29) |

## Official sources

- [GDScript basics](https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html)
- [Your first 2D game](https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html). Official and beginner-friendly

## roadmap.sh

[game-developer](https://roadmap.sh/game-developer)
