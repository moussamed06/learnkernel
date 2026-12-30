# Godot

A free, open source engine for making 2D and 3D games.

Last checked: 2026-12-29

## What it is

Godot is a program where you build games by combining small parts called nodes. A group of nodes saved together is called a scene, and scenes fit inside other scenes. You give nodes behaviour with GDScript, a language that looks a lot like Python.

**Good for:** 2D games, smaller 3D games and learning how games are put together. It is small to download, free to use and you keep all of what you earn.

**Not for:** If you want a job at a large studio, or very realistic 3D graphics, look at Unreal Engine. Unity is another common choice for job hunting.

**Before you start:** You can start without code, but knowing variables, if statements, loops and functions will make it much easier.

## The same small program

```gdscript
extends VBoxContainer

const PRICES := {"tea": 2, "cake": 4, "bread": 3}

func _ready() -> void:
	for item: String in PRICES:
		if PRICES[item] <= 3:
			var label := Label.new()
			label.text = "%s %d" % [item, PRICES[item]]
			add_child(label)
```

```output
tea 2
bread 3
```

Each line of text on screen is a node that the script creates and adds to the scene.

Tested: yes: Godot 4.8 stable for Linux, headless, with this script on a VBoxContainer node; a test script read the two labels, tea 2 and bread 3. The window itself was not looked at.

## Path

### Ring 3: Meet nodes and scripts

Project: A label that changes its text when you press a key

| Stop | Verdict | Why |
| --- | --- | --- |
| [The editor](https://docs.godotengine.org/en/stable/getting_started/introduction/first_look_at_the_editor.html) | Learn | Find the panels you will use every day |
| [Nodes and scenes](https://docs.godotengine.org/en/stable/getting_started/step_by_step/nodes_and_scenes.html) | Learn | Everything in a Godot game is made of these |
| [Your first script](https://docs.godotengine.org/en/stable/getting_started/step_by_step/scripting_first_script.html) | Learn | Make something on screen do what you say |
| [GDScript basics](https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html) | Learn | The language you will write your game in |

### Ring 2: Make something move

Project: A character that walks around and collects coins

| Stop | Verdict | Why |
| --- | --- | --- |
| [Player input](https://docs.godotengine.org/en/stable/getting_started/step_by_step/scripting_player_input.html) | Learn | Let keys and buttons control the game |
| [Signals](https://docs.godotengine.org/en/stable/getting_started/step_by_step/signals.html) | Learn | How nodes tell each other something happened |
| [Instancing scenes](https://docs.godotengine.org/en/stable/getting_started/step_by_step/instancing.html) | Learn | Make many enemies or coins from one design |
| [Character movement](https://docs.godotengine.org/en/stable/tutorials/physics/using_character_body_2d.html) | Learn | Walk, jump and bump into walls |

### Ring 1: Build a small game

Project: A platformer with a menu, sound, a score and saved progress

| Stop | Verdict | Why |
| --- | --- | --- |
| [Areas](https://docs.godotengine.org/en/stable/tutorials/physics/using_area_2d.html) | Learn | Notice when the player touches a coin |
| [TileMaps](https://docs.godotengine.org/en/stable/tutorials/2d/using_tilemaps.html) | Learn | Draw levels from small reusable tiles |
| [UI containers](https://docs.godotengine.org/en/stable/tutorials/ui/gui_containers.html) | Learn | Keep menus and scores neatly in place |
| [Animation](https://docs.godotengine.org/en/stable/tutorials/animation/introduction.html) | Learn | Give movement and life to your game |
| [Saving games](https://docs.godotengine.org/en/stable/tutorials/io/saving_games.html) | Learn | Keep progress after the game closes |

### Ring 0: Ready to share it

Project: Tidy the platformer, fix slow parts and export it for others to play

| Stop | Verdict | Why |
| --- | --- | --- |
| [Static typing](https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/static_typing.html) | Learn | Catch mistakes before you run the game |
| [Resources](https://docs.godotengine.org/en/stable/tutorials/scripting/resources.html) | Learn | Keep game data apart from game code |
| [Debugging tools](https://docs.godotengine.org/en/stable/tutorials/scripting/debug/overview_of_debugging_tools.html) | Learn | Find what is broken or slow |
| [Exporting](https://docs.godotengine.org/en/stable/tutorials/export/exporting_projects.html) | Learn | Turn your project into a game others run |

## What AI gets wrong

- AI may write old Godot 3 code, such as KinematicBody or instance(). Tell it you use Godot 4 and ask for CharacterBody and instantiate() ([source](https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html)).
- AI may build levels with the old TileMap node. It is deprecated, so ask for TileMapLayer nodes ([source](https://docs.godotengine.org/en/stable/classes/class_tilemap.html)).

Ask today: Explain which nodes I need for this feature and why, then let me write the script and check it.

## How much it is used

- In GDC's November 2026 survey, 11% of respondents worked at indie studios using Godot, up from 7%. ([source](https://gdconf.com/state-of-the-game-industry-november-2026))
- The Godot team reports that Steam got over 1,200 new Godot games in 2025. ([source](https://godotengine.org/releases/4.6/))

## Free courses

- [Getting started, official Godot docs](https://docs.godotengine.org/en/stable/getting_started/step_by_step/index.html). The best first stop, short lessons in order
- [Learn GDScript From Zero, GDQuest](https://gdquest.github.io/learn-gdscript/). Practise code in your browser, for complete beginners
- [Your first 2D game, official Godot docs](https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html). Build one whole small game step by step
- [Godot 4 Recipes, KidsCanCode](https://kidscancode.org/godot_recipes/4.x/). Short answers for common game features

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Learn Gamedev From Zero with Godot 4, GDQuest](https://gdquest.com/product) | 2D and 3D with practice inside the editor | $154 when checked (list $179.95) | [gdquest.com](https://gdquest.com/product) |
| [Godot 4 2D Game Dev, GameDev.tv](https://gamedev.tv/courses/godot-2d) | Video course that builds three 2D games | $10 on sale when checked (list $149) | [gamedev.tv](https://gamedev.tv/courses/godot-2d) |

## Books

- [Game Programming Patterns, Robert Nystrom](https://gameprogrammingpatterns.com/). How to organise game code, free to read online. Free
- [Learning GDScript by Developing a Game with Godot 4, Sander Vanhove](https://books.apple.com/gb/book/learning-gdscript-by-developing-a-game-with-godot-4/id6740344242). Learns the language by building one game. Paid

## YouTube

- [How to make a Video Game - Godot Beginner Tutorial](https://www.youtube.com/watch?v=LOhfqjmasi0), Brackeys. Your first whole game in about an hour, Godot 4
- [How to program in Godot - GDScript Tutorial](https://www.youtube.com/watch?v=e1zJS31tr88), Brackeys. GDScript explained for people new to code
- [Godot 101 for Complete Beginners: Getting started in Godot 4 (Ep 01/03)](https://www.youtube.com/watch?v=_OaClYFJMyI), The GameDev Tavern. A slower, recent start in the editor
- [Your First 3D GAME From Zero in Godot 4  **Survivor Arena FPS**](https://www.youtube.com/watch?v=NJJNWGD25rg), GDQuest. A first 3D game once 2D makes sense
- [The new ultimate introduction to Godot](https://www.youtube.com/watch?v=TLG2yVpLDT8), Clear Code. A very long course for going deeper

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [godotengine/godot-demo-projects](https://github.com/godotengine/godot-demo-projects) | Small official examples you can open and change | 10k | 2026-12-11 |
| [GDQuest/learn-gdscript](https://github.com/GDQuest/learn-gdscript) | Source of the interactive GDScript lessons | 2.8k | 2026-12-21 |
| [gdquest-demos/godot-open-rpg](https://github.com/gdquest-demos/godot-open-rpg) | A whole small role playing game to study | 3.1k | 2026-10-13 |
| [godotengine/godot-docs](https://github.com/godotengine/godot-docs) | The source of the official manual | 6k | 2026-12-21 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [godotengine/godot](https://github.com/godotengine/godot) | The engine itself | 123k | 2026-12-27 |
| [nathanhoad/godot_dialogue_manager](https://github.com/nathanhoad/godot_dialogue_manager) | Write branching conversations for your characters | 4.1k | 2026-12-24 |
| [ramokz/phantom-camera](https://github.com/ramokz/phantom-camera) | Smooth camera follow and camera switching | 3.7k | 2026-12-06 |
| [limbonaut/limboai](https://github.com/limbonaut/limboai) | Behaviour trees and state machines for enemies | 3.2k | 2026-12-21 |
| [bitwes/Gut](https://github.com/bitwes/Gut) | Write tests for your GDScript | 2.8k | 2026-08-18 |
| [TokisanGames/Terrain3D](https://github.com/TokisanGames/Terrain3D) | Build large 3D landscapes | 5.7k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2014 | Godot gets its first public release, after earlier use inside companies | [wikipedia.org](https://en.wikipedia.org/wiki/Godot_%28game_engine%29) |
| 2014 | Godot 1.0, the first stable release, comes out | [godotengine.org](https://godotengine.org/article/godot-engine-reaches-1-0/) |
| 2018 | Godot 3.0 brings a new 3D renderer and C# support | [godotengine.org](https://godotengine.org/article/godot-3-0-released/) |
| 2023 | Godot 4.0 arrives after a large rewrite of the engine | [godotengine.org](https://godotengine.org/article/godot-4-0-sets-sail/) |
| 2025 | Godot 4.5 adds screen reader support for interfaces | [godotengine.org](https://godotengine.org/blog/release/) |
| 2026 | Godot 4.6 begins a period of polish and speed work | [godotengine.org](https://godotengine.org/blog/release/) |
| 2026 | Godot 4.8 is released in December | [godotengine.org](https://godotengine.org/download/linux/) |

## Official sources

- [Godot documentation](https://docs.godotengine.org/en/stable/). The official manual and class reference
- [Download Godot](https://godotengine.org/download/linux/). Official downloads and the current version
- [Godot release news](https://godotengine.org/blog/release/). What changed in each version
- [Upgrading from Godot 3 to 4](https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html). Spot old code before you copy it
