# GDScript

## Your first script

The game in these lessons is about a cat called Miso. She crosses the roofs of a town at night and collects sardines. Before she can jump, she has to say something.

```gdscript run
extends Node

func _ready():
	print("Miso wakes up")
	print(3 + 4, " sardines tonight")
```

```output
Miso wakes up
7 sardines tonight
```

GDScript is the language inside Godot, a free game engine. An **engine** is a program that already knows how to draw pictures, play sounds and notice when two things touch. You tell it what should happen in your game.

### Get Godot

Go to godotengine.org and download Godot for your system. Take the standard version. The one marked .NET is for another language, C#. There is nothing to install: unpack the file and start the program. The scripts here were run with Godot 4.8.

Now make a place for your scripts:

1. In the window that opens, create a new project called `rooftops`, in an empty folder.
2. At the left is a panel called **Scene**. Click Other Node, type `Node`, choose the first one and press Create.
3. Right-click the new node, choose Attach Script, and press Create.
4. Replace everything in the script with the program above.
5. Save with Ctrl+S (Cmd+S on a Mac). Godot asks for a name for the scene. Call it `practice.tscn`.
6. Press F6 (Cmd+R on a Mac), which runs the scene you are looking at.

The game starts, as a grey window or a grey area inside the editor. It is empty, and that is correct. The text is in the panel called **Output**, at the bottom of the editor.

### Take it apart

`extends Node` says what this script belongs to. A **node** is one piece of a game, and there is a chapter on them.

`func _ready():` begins a function, a named group of instructions. Godot looks for the name `_ready` and runs it once, when the node appears in the game. The underscore in front marks the functions that Godot calls by itself.

The two lines below it are pushed in with a **tab**. This is how GDScript knows what belongs to `_ready`. The editor puts the tab there when you press Enter after a colon.

`print` takes several things, separated by commas, and shows them in one line. It adds no spaces, so the space before `sardines` is part of the text.

### When it goes wrong

Forget the tab and see what Godot says:

```gdscript run fail
extends Node

func _ready():
print("Miso wakes up")
```

```output
SCRIPT ERROR: Parse Error: Expected indented block after function declaration.
          at: GDScript::reload (res://main.gd:3)
```

A **parse error** means that Godot couldn’t read the script at all, so nothing in it ran. The message says what was expected, and `main.gd:3` gives the file and the line where the trouble starts. In the editor you don’t have to run anything to see it. The line turns red while you type.

A mistake in a name looks like this:

```gdscript run fail
extends Node

func _ready():
	pront("Miso wakes up")
```

```output
SCRIPT ERROR: Parse Error: Function "pront()" not found in base self.
          at: GDScript::reload (res://main.gd:4)
```

“Not found in base self” means: this script has no function with that name, and neither has the node it extends.

If you use spaces in one line and a tab in the next, Godot complains about mixed indentation. This happens when you copy code from a website. Delete the space at the front of the line and press Tab.

### Notes and pauses

```gdscript run
extends Node

# Miso is hungry at the start of each night
func _ready():
	print("Hungry")   # she always is

func eat():
	pass
```

```output
Hungry
```

Everything after `#` is a comment for people. `pass` means “do nothing”. A function can’t be empty, so this holds the place until you know what to write. Nobody called `eat`, and nothing was eaten.

### Practice

1. What does `print("2 + 3 = ", 2 + 3)` show?
2. Repair this script. It has three mistakes.

   ```gdscript
   extend Node

   func _ready()
   	print("Meow)
   ```

3. Make Miso say three things, each on its own line.
4. Rename `_ready` to `ready` and run it. What happens, and why is there no error?

## Names for values

Miso has nine lives, some sardines, and a speed. These change during the game, so each of them needs a name.

```gdscript run
extends Node

const MAX_LIVES = 9
var lives = MAX_LIVES
var fish = 0

func _ready():
	fish += 3
	lives -= 1
	print("Lives: ", lives, " of ", MAX_LIVES)
	print("Fish: ", fish)
```

```output
Lives: 8 of 9
Fish: 3
```

`var` makes a **variable**, a name for a value that may change. `const` makes a value that never does, and people write those in capitals. `fish += 3` is short for `fish = fish + 3`.

These variables stand outside the function, so all functions in the script can use them. One that you create inside a function lives only until the function ends.

### What kind of value?

```gdscript run
extends Node

func _ready():
	var lives: int = 9
	var speed: float = 220.5
	var cat: String = "Miso"
	var awake: bool = true
	var guess := 12
	print(typeof(guess) == TYPE_INT)
	print(cat.length(), " ", speed * 2, " ", not awake)
	print(lives)
```

```output
true
4 441.0 false
9
```

| Type | Holds |
| --- | --- |
| `int` | A whole number |
| `float` | A number with a decimal point |
| `String` | Text |
| `bool` | `true` or `false` |
| `Vector2` | Two numbers, x and y: a place or a direction |

You may leave the type out. If you write it, Godot stops you when something else goes in. One case slips through: an `int` takes a number with a point and drops what follows the point. `:=` means “work out the type yourself, and keep to it”. Use types from the start. The editor can then finish names for you, and it finds mistakes before the game runs:

```gdscript run fail
extends Node

func _ready():
	var lives: int = 9
	lives = "eight"
```

```output
SCRIPT ERROR: Parse Error: Cannot assign a value of type "String" as "int".
          at: GDScript::reload (res://main.gd:5)
SCRIPT ERROR: Parse Error: Value of type "String" cannot be assigned to a variable of type "int".
          at: GDScript::reload (res://main.gd:5)
```

### Sums, and one surprise

```gdscript run
extends Node

func _ready():
	print(7 / 2)
	print(7.0 / 2)
	print(7 % 2)
	print(2 ** 5)
	print(clamp(130, 0, 100), " ", max(3, 8), " ", abs(-4))
	print(snapped(3.14159, 0.01), " ", roundi(2.6))
```

```output
3
3.5
1
32
100 8 4
3.14 3
```

Dividing two whole numbers gives a whole number, and the rest is thrown away. The editor warns you about it. Write one of them with a decimal point, or `float(a) / b`, to get the exact result. Many health bars have stayed empty because of this: 3 / 9 is 0.

`clamp` keeps a value between two limits. You will use it for health, speed and the position of the camera.

### Text

```gdscript run
extends Node

func _ready():
	var cat := "Miso"
	var fish := 7
	print("%s has %d sardines" % [cat, fish])
	print("%05.1f seconds" % 9.3)
	print("Time: " + str(42))
	print(cat.to_upper(), " ", cat.repeat(2), " ", cat[0])
	print("a,b,c".split(","))
```

```output
Miso has 7 sardines
009.3 seconds
Time: 42
MISO MisoMiso M
["a", "b", "c"]
```

`%s` holds a place for any value, `%d` for a whole number, and `%05.1f` for a number with one decimal, filled up with zeros to five characters. The values follow after `%`, in square brackets if there is more than one.

Text and numbers don’t mix with `+`. Turn the number into text with `str()`.

### Change values from the editor

```gdscript run
extends Node

@export var jump_height := 96.0
@export_range(0, 9) var lives := 9

func _ready():
	print(jump_height, " ", lives)
```

```output
96.0 9
```

`@export` makes the variable appear in the **Inspector**, the panel on the right of the editor. You can change the number there and try the jump again without opening the script. Beware of one thing: when the Inspector holds a value, it wins over the one in the script. If you change the script and nothing happens, look there.

### Practice

1. What does `print(5 / 2 * 2)` show, and what does `print(5 / 2.0 * 2)` show?
2. Miso has 3 of 9 lives. Print the share in per cent, without decimals.
3. What is wrong with `print("Lives: " + 9)`? Give two repairs.
4. A game ran for 200 seconds. Print it as `3:20`.
5. Write a line that adds 25 to `health` and never goes above 100.

## Deciding and repeating

It is raining. Wet roofs are slippery, and Miso hates water. What she does depends on two things.

```gdscript run
extends Node

func _ready():
	var rain := true
	var fish := 2

	if rain and fish == 0:
		print("She goes out anyway")
	elif rain:
		print("She stays under the chimney")
	else:
		print("She is on the roof")
```

```output
She stays under the chimney
```

`if` runs the lines below it when the question is true. `elif` asks another question when the first answer was no, and `else` takes what is left. The tabs show what belongs to which line.

Compare with `==`, `!=`, `<`, `<=`, `>` and `>=`. Join questions with `and`, `or` and `not`. Two equals signs ask, one stores. Mix them up and Godot refuses the line.

### One value, many cases

```gdscript run
extends Node

func sound(thing: String) -> String:
	match thing:
		"sardine", "tuna":
			return "crunch"
		"dog":
			return "hiss"
		_:
			return "sniff"

func _ready():
	for thing in ["tuna", "dog", "umbrella"]:
		print(thing, ": ", sound(thing))
```

```output
tuna: crunch
dog: hiss
umbrella: sniff
```

`match` compares one value with several and takes the first that fits. The comma means or, and `_` fits everything, so it goes last.

### Repeat

```gdscript run
extends Node

func _ready():
	for i in 3:
		print("jump ", i)
	for x in range(100, 160, 20):
		print("roof at x = ", x)

	var energy := 10
	while energy > 0:
		energy -= 4
	print("energy ", energy)
```

```output
jump 0
jump 1
jump 2
roof at x = 100
roof at x = 120
roof at x = 140
energy -2
```

`for i in 3` runs three times, with `i` being 0, 1 and 2. `range(100, 160, 20)` starts at 100, goes up in steps of 20, and stops before 160.

`while` goes on as long as its question is true. The energy ends at -2, because the question is asked only at the top. **A `while` that never ends freezes the whole game**, window and all, since Godot can’t draw the next picture until your function is done. If that happens, press the stop button in the editor.

That is also why you must not wait in a loop, as in “while the door is closed”. A game asks its questions once per picture. The chapter on movement shows how.

`break` leaves a loop, `continue` goes to the next round:

```gdscript run
extends Node

func _ready():
	for roof in range(1, 8):
		if roof % 2 == 0:
			continue
		if roof > 5:
			break
		print("lands on roof ", roof)
```

```output
lands on roof 1
lands on roof 3
lands on roof 5
```

### Chance

```gdscript run
extends Node

func _ready():
	var rng := RandomNumberGenerator.new()
	rng.seed = 7
	for i in 3:
		print(rng.randi_range(1, 6))
	print(rng.randf_range(0.0, 1.0) < 0.3)
	print(["tuna", "sardine", "boot"][rng.randi() % 3])
```

```output
6
2
5
false
boot
```

`randi_range(1, 6)` rolls a die. `randf_range` gives a number with decimals, and comparing one between 0 and 1 with 0.3 is true three times in ten. The **seed** makes the numbers the same on each run, which is useful in tests and in this book. In a game you can use the short forms without a seed: `randi_range(1, 6)` and `["tuna", "boot"].pick_random()`.

### Practice

1. How often does this print, and what is the last number? `for i in range(2, 11, 3): print(i)`
2. Write an `if` that prints `full` for 9 lives, `careful` for 1, and `fine` for the rest.
3. Repair this: `if lives = 0: print("over")`.
4. Print the first five square numbers with a `for`.
5. A chest gives a sardine in one of four cases. Open 1000 chests with a seed of 1 and count. How close is it to 250?

## Lists and dictionaries

Miso keeps what she finds. The number of things isn’t known when you write the game, so you need a value that can grow.

```gdscript run
extends Node

func _ready():
	var bag: Array[String] = ["sardine", "button"]
	bag.append("feather")
	bag.erase("button")

	print(bag)
	print(bag[0], " and ", bag[-1])
	for thing in bag:
		print("- ", thing)
	print(bag.size(), " things, a feather? ", "feather" in bag)
```

```output
["sardine", "feather"]
sardine and feather
- sardine
- feather
2 things, a feather? true
```

An **array** holds values in order, counted from 0. A minus counts from the end, so `bag[-1]` is the last one. `Array[String]` means that only texts may go in.

Ask for a place that doesn’t exist:

```gdscript run
extends Node

func _ready():
	var bag := ["sardine"]
	print("looking")
	print(bag[3])
	print("never printed")
```

```output
looking
SCRIPT ERROR: Out of bounds get index '3' (on base: 'Array')
          at: _ready (res://main.gd:6)
              [0] _ready (res://main.gd:6)
```

This is an error while the game runs. Godot stops the function at that line, tells you where, and the game carries on without the rest of it. In the editor, the game pauses at that line and shows the values of all variables. Below the message comes the **stack**, the list of functions that led here.

### Useful things to do with an array

```gdscript run
extends Node

func _ready():
	var points := [40, 15, 90, 60]
	points.sort()
	print(points)
	print(points.max(), " ", points.slice(0, 2))
	print(points.filter(func(p): return p >= 50))
	print(points.map(func(p): return p * 2))
	print(points.reduce(func(sum, p): return sum + p))
	points.reverse()
	print(points.pop_front(), " taken, left: ", points)
```

```output
[15, 40, 60, 90]
90 [15, 40]
[60, 90]
[30, 80, 120, 180]
205
90 taken, left: [60, 40, 15]
```

`func(p): return p >= 50` is a small function without a name, also called a **lambda**. `filter` keeps the values for which it says true, `map` turns each value into another, and `reduce` joins all into one. `sort` and `reverse` change the array itself and give nothing back.

Two names can mean the same array. What does this print?

```gdscript run
extends Node

func _ready():
	var bag := ["sardine"]
	var other := bag
	other.append("boot")
	print(bag)

	var copy := bag.duplicate()
	copy.clear()
	print(bag)
```

```output
["sardine", "boot"]
["sardine", "boot"]
```

`other` isn’t a second bag. It is a second name for the first one. If you want a copy, ask for it with `duplicate()`. If there are lists inside the list, write `duplicate(true)` to copy those too.

### Look things up by name

```gdscript run
extends Node

func _ready():
	var value := {"sardine": 10, "tuna": 25}
	value["boot"] = -5
	print(value["tuna"])
	print(value.get("dragon", 0))
	print(value.has("boot"))
	for thing in value:
		print(thing, " is worth ", value[thing])
```

```output
25
0
true
sardine is worth 10
tuna is worth 25
boot is worth -5
```

A **dictionary** has keys, and a value for each key. Asking for a missing key with square brackets is an error. `get` gives something else in that case, 0 here.

Count things with the two together:

```gdscript run
extends Node

func _ready():
	var found := ["sardine", "boot", "sardine", "sardine"]
	var count := {}
	for thing in found:
		count[thing] = count.get(thing, 0) + 1
	print(count)
```

```output
{ "sardine": 3, "boot": 1 }
```

### Take things out safely

Removing items while a loop walks through the same array skips some of them, because the others move up. Walk through a copy, or keep the ones you want:

```gdscript run
extends Node

func _ready():
	var dogs := [3, 0, 0, 5]   # energy of each dog
	for d in dogs:
		if d == 0:
			dogs.erase(d)
	print("in the loop: ", dogs)

	dogs = [3, 0, 0, 5]
	dogs = dogs.filter(func(e): return e > 0)
	print("with filter: ", dogs)
```

```output
in the loop: [3, 0, 5]
with filter: [3, 5]
```

### Practice

1. What is `[10, 20, 30][1]`, and what is `[10, 20, 30][-3]`?
2. Make an array of the numbers 1 to 5 with a loop, and print their sum.
3. Miso’s bag is `["tuna", "boot", "tuna"]`, and the values are in the dictionary from this chapter. What is the bag worth?
4. Repair this: `var best = [3, 9, 4].sort(); print(best[0])`.
5. Keep a list of high scores: add 70 to `[90, 60, 40]`, sort from high to low, and keep three.

## Functions

Miso loses a life when a dog catches her, when she falls, and when she touches a wet cable. Three places in the game, one rule.

```gdscript run
extends Node

var lives := 2

func lose_life(reason: String) -> bool:
	lives -= 1
	print(reason, ". Lives: ", lives)
	return lives > 0

func _ready():
	if lose_life("Fell off the roof"):
		print("Try again")
	if not lose_life("Met a dog"):
		print("Game over")
```

```output
Fell off the roof. Lives: 1
Try again
Met a dog. Lives: 0
Game over
```

After the name come the **parameters** in brackets, with their types. `-> bool` says what kind of answer comes back, and `return` gives it. A function without an answer has `-> void`.

If you say what comes back, Godot holds you to it:

```gdscript run fail
extends Node

func points(fish: int) -> int:
	if fish > 0:
		return fish * 10

func _ready():
	print(points(3))
```

```output
SCRIPT ERROR: Parse Error: Not all code paths return a value.
          at: GDScript::reload (res://main.gd:3)
```

What is the answer for zero fish? The function doesn’t say, and Godot noticed. Add `return 0` at the end.

### Values you may leave out

```gdscript run
extends Node

func points(fish: int, bonus := 1.0) -> int:
	return int(fish * 10 * bonus)

func _ready():
	print(points(3))
	print(points(3, 1.5))
```

```output
30
45
```

A parameter with a value is optional. Those go at the end of the list.

### Small and boring is good

A function that only calculates, and touches nothing else, can be checked without starting a game. Separate the rule from the show:

```gdscript run
extends Node

func grade(fish: int, seconds: float) -> String:
	if fish >= 10 and seconds < 60.0:
		return "gold"
	if fish >= 5:
		return "silver"
	return "bronze"

func _ready():
	assert(grade(10, 59.9) == "gold")
	assert(grade(10, 60.0) == "silver")
	assert(grade(4, 10.0) == "bronze")
	print("grades are right")
```

```output
grades are right
```

`assert` stops with an error when something isn’t true. It works while you develop, and is left out of the finished game, so never put anything into it that the game needs to do.

### Functions as values

Without brackets, the name of a function is a value. You can store it and call it later:

```gdscript run
extends Node

func purr() -> void:
	print("purr")

func do_twice(action: Callable) -> void:
	action.call()
	action.call()

func _ready():
	do_twice(purr)
	do_twice(func(): print("stretch"))
```

```output
purr
purr
stretch
stretch
```

The type is `Callable`, something that can be called. You will need this for signals, where you tell a button which function to run.

### Practice

1. What does this print? `func f(a, b = 2): return a * b`, then `print(f(3), f(3, 5))`.
2. Write `is_night(hour)` that is true from 21 to 5.
3. Why is `func heal(): return lives + 1` a disappointing way to heal?
4. Write a function `stars(n)` that gives a text with `n` stars, filled up with dots to five.
5. Write three `assert` lines for `is_night`.

## Nodes and scenes

A cat in a game is a picture, a shape that can bump into things, and a sound. In Godot each of these is a node of its own, and they are put together like this:

```gdscript run
extends Node

func _ready():
	var cat := Node2D.new()
	cat.name = "Cat"
	add_child(cat)

	for part in ["Picture", "Shape", "Meow"]:
		var node := Node2D.new()
		node.name = part
		cat.add_child(node)

	print(cat.get_child_count(), " parts")
	print(cat.get_path())
	cat.print_tree_pretty()
```

```output
3 parts
/root/@Node@2/Cat
 ┖╴Cat
    ┠╴Picture
    ┠╴Shape
    ┖╴Meow
```

`Node2D.new()` makes a node, and `add_child` hangs it under another one. The result is a **tree**. A node has one parent and any number of children. When the parent moves, the children move along. When it is removed, they go too. (`@Node@2` in the path is our own script’s node. We gave it no name, so Godot made one up.)

You will seldom write this by hand. In the editor you build the same tree with the mouse, in the Scene panel, and save it as a **scene**, a file ending in `.tscn`.

### A few kinds of node

| Node | What it is for |
| --- | --- |
| `Node2D` | A place in a flat world, and a parent for others |
| `Sprite2D`, `AnimatedSprite2D` | A picture, a moving picture |
| `CharacterBody2D` | Something you steer: the player, a dog |
| `StaticBody2D` | Something solid that stays: a roof |
| `Area2D` | Notices who comes in: a sardine, an exit |
| `CollisionShape2D` | The outline of one of the three above |
| `Camera2D`, `Timer`, `AudioStreamPlayer` | View, clock, sound |
| `Label`, `Button` | Text and buttons on the screen |

Each kind builds on another. `Sprite2D` is a `Node2D` with a picture, and `Node2D` is a `Node` with a place. So everything you learn about `Node` is true for all of them.

### Build a sardine

Do this in the editor. It is the pattern for almost everything in a game.

1. Choose Scene, New Scene. As the first node, pick `Area2D` and rename it to `Sardine`.
2. Right-click it, Add Child Node, choose `Sprite2D`. Drag any picture from the FileSystem panel to its Texture in the Inspector. The file `icon.svg`, which comes with each project, will do.
3. Add a `CollisionShape2D` as a second child of `Sardine`. In the Inspector, set its Shape to a new `CircleShape2D` and pull the circle to the size of the picture.
4. Save it as `sardine.tscn`.

Leave out the shape, and a yellow triangle appears next to `Sardine`. It warns you that this area can never notice anything.

A saved scene is a stamp. In another scene you press the chain icon in the Scene panel, choose `sardine.tscn`, and put twenty of them on your roofs. Change the picture in the original, and all twenty change.

### Make copies while the game runs

The file is plain text, so we can show a small one here:

```text file=sardine.tscn
[gd_scene format=3]

[node name="Sardine" type="Area2D"]

[node name="Shape" type="CollisionShape2D" parent="."]
```

```gdscript run
extends Node

const SARDINE = preload("res://sardine.tscn")

func _ready():
	for i in 3:
		var fish := SARDINE.instantiate()
		fish.position = Vector2(100 + i * 60, 40)
		add_child(fish)
	for child in get_children():
		print(child.position, " has ", child.get_child(0).name)
```

```output
(100.0, 40.0) has Shape
(160.0, 40.0) has Shape
(220.0, 40.0) has Shape
```

`preload` reads the scene when the script is loaded. `res://` means the folder of your project. `instantiate()` makes a copy that isn’t in the game yet, and `add_child` puts it there. **Forget `add_child`, and nothing appears**, with no error to tell you.

### Find another node

From a script, `$` followed by a path gives you a child:

```gdscript run
extends Node

@onready var label: Label = $Screen/Points

func _init():
	var screen := Node.new()
	screen.name = "Screen"
	var points := Label.new()
	points.name = "Points"
	screen.add_child(points)
	add_child(screen)

func _ready():
	label.text = "Sardines: 3"
	print(label.text)
	print(has_node("Screen/Lives"))
```

```output
Sardines: 3
false
```

(`_init` runs when the node is made. Here it builds what you would build in the editor.) `$Screen/Points` is short for `get_node("Screen/Points")`. The children don’t exist yet when the variables of a script are created. `@onready` waits until they do.

Use a path that is wrong, and this is what you get:

```gdscript run
extends Node

func _ready():
	var label: Label = $Screen/Point
	label.hide()
```

```output
ERROR: Node not found: "Screen/Point" (relative to "/root/@Node@2").
   at: get_node (scene/main/node.cpp:1993)
       [0] _ready (res://main.gd:4)
SCRIPT ERROR: Cannot call method 'hide' on a null value.
          at: _ready (res://main.gd:5)
              [0] _ready (res://main.gd:5)
```

You will meet the last message, about a **null** value, more than any other. It says: you asked nothing at all to do something. The first message is the true cause. The node wasn’t found. Check the spelling, and check where in the tree your script sits, because the path starts there.

In the editor, drag a node from the Scene panel into the script and hold Ctrl (Cmd on a Mac) while you let go. Godot writes the full line for you.

### Remove it

```gdscript run
extends Node

func _ready():
	var fish := Node2D.new()
	add_child(fish)
	fish.queue_free()
	print(get_child_count(), " child")
	print("going? ", fish.is_queued_for_deletion())
	await get_tree().process_frame
	await get_tree().process_frame
	print(get_child_count(), " children")
	print("still there? ", is_instance_valid(fish))
```

```output
1 child
going? true
0 children
still there? false
```

`queue_free()` removes a node at the end of the current picture, when nobody is using it any more. `await get_tree().process_frame` waits for the next picture. After that, `fish` still has a name, but there is no node behind it. `is_instance_valid` tells you so.

### In which order

```gdscript run
extends Node

class Part extends Node:
	func _enter_tree():
		print(name, " enters")
	func _ready():
		print(name, " is ready")

func _ready():
	var cat := Part.new()
	cat.name = "Cat"
	var tail := Part.new()
	tail.name = "Tail"
	cat.add_child(tail)
	add_child(cat)
```

```output
Cat enters
Tail enters
Tail is ready
Cat is ready
```

Parents enter first, and children are ready first. When `_ready` runs in a node, everything below it is finished and can be used. (`class Part` makes a small kind of node inside this script.)

### Practice

1. Draw the tree for a dog with a picture, a shape and an area in front of it that notices cats. The area needs something too.
2. A script on `Main` should change the text of `Main/Screen/Points`. Which path follows the `$`?
3. Somebody calls `SARDINE.instantiate()` a hundred times and sees nothing. What is missing?
4. Write a script that makes five `Node2D`, 32 apart, and prints the place of the last one.
5. Why should a sardine remove itself with `queue_free()`, and not be removed by the cat?

## A square you can move

Something has to move, or it isn’t a game. Start with a square. Cats come later.

In the editor, make a new scene with a `ColorRect` as its first node, set its Size to 40 by 40 in the Inspector, and attach this script. The `func _process` part is what runs in your game.

```gdscript
extends ColorRect

var speed := 200.0

func _process(delta):
	var direction := Input.get_vector(
		"ui_left", "ui_right", "ui_up", "ui_down")
	position += direction * speed * delta
```

Press F6 and use the arrow keys. The square moves.

### Once per picture

A game is a film. Godot draws a picture, many times each second, and before each one it calls `_process` in every node that has it. A picture is called a **frame**. You move the square a tiny bit in each, and the eye sees a glide.

`delta` is the time since the last frame, in seconds. At 60 frames per second it is about 0.0167. Why multiply by it? Watch two computers run the same second:

```gdscript run
extends Node

func run(frames: int, use_delta: bool) -> float:
	var x := 0.0
	var delta := 1.0 / frames
	for i in frames:
		if use_delta:
			x += 200.0 * delta
		else:
			x += 3.0
	return snappedf(x, 0.1)

func _ready():
	for frames in [30, 60, 144]:
		print("%3d frames: %5.1f without delta, %5.1f with" % [
			frames, run(frames, false), run(frames, true)])
```

```output
 30 frames:  90.0 without delta, 200.0 with
 60 frames: 180.0 without delta, 200.0 with
144 frames: 432.0 without delta, 200.0 with
```

Without `delta`, a player with an expensive screen crosses the map almost five times as fast as one with an old laptop. With it, both cover 200 pixels in a second, and `speed` means something: pixels per second.

**Multiply by `delta` whatever changes over time.** Don’t do so for things that happen once, such as losing a life.

### Where is up?

`position` is a `Vector2`, an x and a y. The top left corner is `(0, 0)`. x grows to the right, and **y grows downwards**.

```gdscript run
extends Node2D

func _ready():
	position = Vector2(100, 100)
	position += Vector2.UP * 30
	print(position)
	position.x += 10
	print(position, " ", Vector2.UP, " ", Vector2.RIGHT)
```

```output
(100.0, 70.0)
(110.0, 70.0) (0.0, -1.0) (1.0, 0.0)
```

Up is minus one. Everybody gets this wrong in their first jump and sends the cat into the ground.

### Reading the keys

`Input.get_vector` takes four **actions**, in the order left, right, up, down, and gives a direction. An action is a name for something the player wants, and the keys belong to the action. The four `ui_` actions exist in each project and listen to the arrow keys and to a gamepad.

We have no keyboard in this book, but a script can press an action itself:

```gdscript run
extends Node2D

func _ready():
	Input.action_press("ui_right")
	print(read())
	Input.action_press("ui_down")
	print(read())
	Input.action_press("ui_left")
	print(read())

func read() -> Vector2:
	return Input.get_vector(
		"ui_left", "ui_right", "ui_up", "ui_down")
```

```output
(1.0, 0.0)
(0.707107, 0.707107)
(0.0, 1.0)
```

Two keys together give `(0.707, 0.707)`, not `(1, 1)`. The direction always has a length of 1 at most, so walking diagonally isn’t faster. Left and right together cancel each other.

Add your own actions under Project, Project Settings, Input Map. Type `jump`, press Add, then the plus sign next to it, and press the space bar. Your script asks for the action and never for the key, so a player with a gamepad needs no extra code.

| Question | Use |
| --- | --- |
| Is it held down now? | `Input.is_action_pressed("jump")` |
| Did it go down in this frame? | `Input.is_action_just_pressed("jump")` |
| Was it let go in this frame? | `Input.is_action_just_released("jump")` |

Walking asks the first question. Jumping asks the second, or Miso would hop for as long as the key is down.

### Stay on the screen

```gdscript run
extends Node2D

var speed := 200.0
var screen := Vector2(320, 180)

func step(direction: Vector2, delta: float) -> void:
	position += direction * speed * delta
	position = position.clamp(Vector2.ZERO, screen)

func _ready():
	position = Vector2(300, 90)
	for i in 30:
		step(Vector2.RIGHT, 1.0 / 60)
	print(position)
```

```output
(320.0, 90.0)
```

`clamp` on a vector keeps x and y between two corners. In a game, ask for the size of the window with `get_viewport_rect().size`.

The movement is in a function called `step` that gets the direction from outside. In `_process` you call `step(Input.get_vector(…), delta)`. In a test you call it with any direction you like. We will use this again.

### Practice

1. A cloud moves 15 pixels per second. Write the line for `_process`.
2. This makes the cat faster on fast computers. Where is the mistake? `position.x += speed`
3. What does `Vector2(3, 4) * 2` give? And `Vector2(3, 4) + Vector2.UP`?
4. Change `step` so that something that leaves on the right comes back on the left. (Look at `wrapf`.)
5. A door should turn 90 degrees in half a second. How many degrees per second is that, and what is the line with `rotation_degrees`?

## Directions and distances

A dog sleeps on roof seven. If Miso comes closer than 100 pixels, it wakes up and runs towards her. How far is she, and which way is “towards”?

```gdscript run
extends Node

func _ready():
	var dog := Vector2(400, 200)
	var cat := Vector2(340, 120)

	var way := cat - dog
	print(way)
	print(way.length())
	print(way.normalized())
	print(dog.distance_to(cat) < 120)
```

```output
(-60.0, -80.0)
100.0
(-0.6, -0.8)
true
```

`cat - dog` is the way from the dog to the cat: 60 to the left and 80 up. Learn it as **target minus self**. The other way round, the dog runs away.

`length()` is the distance in a straight line, here 100. `normalized()` keeps the direction and makes the length 1. Multiply that by a speed and you have a movement:

```gdscript run
extends Node

func _ready():
	var dog := Vector2(400, 200)
	var cat := Vector2(340, 120)
	var delta := 0.1
	for i in 4:
		dog += dog.direction_to(cat) * 150 * delta
		print(dog.round(), " ", roundi(dog.distance_to(cat)))
```

```output
(391.0, 188.0) 85
(382.0, 176.0) 70
(373.0, 164.0) 55
(364.0, 152.0) 40
```

`direction_to` does the subtraction and the shortening in one step. The dog covers 15 pixels in each step, from any side.

### Arrive without shaking

What happens when the dog gets there? It is 10 pixels away, takes a step of 15, lands on the other side, turns round, and trembles for ever. `move_toward` never goes too far:

```gdscript run
extends Node

func _ready():
	var dog := Vector2(0, 0)
	var bone := Vector2(40, 0)
	for i in 4:
		dog = dog.move_toward(bone, 15)
		print(dog)
```

```output
(15.0, 0.0)
(30.0, 0.0)
(40.0, 0.0)
(40.0, 0.0)
```

### Slow down at the end

A camera that sticks to the player is tiring to watch. One that closes part of the gap in each frame feels soft.

```gdscript run
extends Node

func _ready():
	var camera := 0.0
	for i in 5:
		camera = lerpf(camera, 100.0, 0.5)
		print(camera)
```

```output
50.0
75.0
87.5
93.75
96.875
```

`lerpf(a, b, t)` gives a value between a and b. With `t` at 0 it is a, at 1 it is b, and at 0.5 the middle. Used again and again, it goes half of what is left each time. In a real `_process`, the share must depend on the time: `1.0 - exp(-5.0 * delta)` in place of 0.5. A larger number than 5 makes the camera quicker.

### Is she in front of me?

The dog looks to the right. It shouldn’t notice a cat behind its back.

```gdscript run
extends Node

func sees(dog: Vector2, looks: Vector2, cat: Vector2) -> bool:
	if dog.distance_to(cat) > 200:
		return false
	return looks.dot(dog.direction_to(cat)) > 0.5

func _ready():
	var dog := Vector2(100, 100)
	print(sees(dog, Vector2.RIGHT, Vector2(180, 90)))
	print(sees(dog, Vector2.RIGHT, Vector2(20, 100)))
	print(sees(dog, Vector2.RIGHT, Vector2(110, 10)))
```

```output
true
false
false
```

`dot` compares two directions of length 1. The result is 1 if they are the same, 0 if one stands at a right angle to the other, and -1 if they are opposite. Above 0.5 means within 60 degrees to either side.

### Angles

```gdscript run
extends Node

func _ready():
	print(roundi(rad_to_deg(Vector2(1, 1).angle())))
	var down := Vector2.RIGHT.rotated(PI / 2)
	print(down.round())
	print(roundi(rad_to_deg(Vector2(0, 0).angle_to_point(Vector2(0, -5)))))
```

```output
45
(0.0, 1.0)
-90
```

Godot measures angles in **radians**, where a half turn is `PI`. Use `deg_to_rad` and `rad_to_deg` to translate. Since y points down, a positive angle turns clockwise. `look_at(point)` turns a node so that its right side faces the point, so draw your pictures looking to the right.

### Practice

1. The cat is at `(50, 80)` and the exit at `(80, 40)`. How far is it?
2. The dog should run away from the cat. Change one thing in `dog += dog.direction_to(cat) * 150 * delta`.
3. What does `Vector2(0, 0).normalized()` give, and why does that matter for a player who presses nothing?
4. Find the closest of three sardines at `(10, 90)`, `(60, 20)` and `(200, 0)` for a cat at `(50, 50)`.
5. Something should circle around `(100, 100)` at a distance of 50. Print its place at a quarter turn, using `rotated`.

## Signals: how things tell each other

Miso eats a sardine. The counter on the screen must go up, a sound must play, and the exit opens after the tenth. Should the sardine know about all of that?

```gdscript run
extends Node

class Sardine extends Node2D:
	signal eaten(points: int)

	func eat() -> void:
		eaten.emit(10)
		queue_free()

var score := 0

func _on_sardine_eaten(points: int) -> void:
	score += points
	print("Score: ", score)

func _ready():
	for i in 2:
		var fish := Sardine.new()
		fish.eaten.connect(_on_sardine_eaten)
		add_child(fish)
	for fish in get_children():
		fish.eat()
```

```output
Score: 10
Score: 20
```

A **signal** is an announcement. The sardine says “I was eaten, 10 points” and doesn’t care who listens. `signal` declares it, `emit` sends it, and `connect` says which function should run when it comes. There are no brackets after `_on_sardine_eaten`, because you hand over the function and don’t call it.

You can now add a sound, a door or a second counter, and never touch the sardine again.

### Built-in signals

Nearly every node has some. A `Button` has `pressed`, a `Timer` has `timeout`, and an `Area2D` has `body_entered`. Select a node in the editor and open the **Signals** panel, next to the Inspector. Double-click one, choose the node that should listen, and press Connect. Godot writes an empty function with a name such as `_on_button_pressed`.

Or connect them in code, which you must do for things that are made while the game runs:

```gdscript run
extends Node

func _ready():
	var button := Button.new()
	add_child(button)
	button.pressed.connect(func(): print("The night begins"))

	button.pressed.emit()
	print(button.pressed.get_connections().size(), " listener")
```

```output
The night begins
1 listener
```

We pressed the button ourselves by sending its signal. The same trick is useful for testing.

### Down with calls, up with signals

A rule that saves much trouble: a parent may call its children, because it put them there. A child doesn’t know its parent, and announces with a signal. A sardine that contains `get_parent().get_parent().score += 10` works in one level, and breaks in the next, where it lies inside a box.

### Clocks

```gdscript run
extends Node

var left := 3

func _ready():
	var timer := Timer.new()
	timer.wait_time = 0.05
	timer.timeout.connect(_on_tick)
	add_child(timer)
	timer.start()

func _on_tick() -> void:
	left -= 1
	print("left: ", left)
	if left == 0:
		get_child(0).stop()
		print("time is up")
```

```output
left: 2
left: 1
left: 0
time is up
```

A `Timer` sends `timeout` again and again. Set `one_shot` to true if once is enough. You can also build it in the editor, and that is the usual way.

For a short pause inside a function, use `await`:

```gdscript run
extends Node

func _ready():
	print("Miso crouches")
	await get_tree().create_timer(0.1).timeout
	print("Miso jumps")

func _enter_tree():
	print("The moon is up")
```

```output
The moon is up
Miso crouches
Miso jumps
```

`await` stops this function until the signal arrives, and the rest of the game goes on. You can wait for any signal, for example `await animation.animation_finished`.

One danger: the node may be gone when the wait is over. Miso can fall off the roof while she crouches. If a function has waited, check that things still make sense before it goes on.

### Things that everyone needs

The score has to survive when one level ends and the next begins. Changing the scene removes all its nodes. For this there are **autoloads**: under Project, Project Settings, Globals, add a script called `game.gd` with the name `Game`. Godot loads it first and keeps it. Any script may then write `Game.score += 10`, or connect to a signal in it. Keep it small. A place that everyone can change is a place where nobody knows who did.

### Practice

1. Which would you use: a call or a signal? The level tells a dog to sit. A dog tells the level that it caught the cat.
2. What is wrong with `button.pressed.connect(start_game())`?
3. Give Miso a signal `lives_changed(lives)`, and print the lives whenever she loses one.
4. A listener should react only to the first sardine. Look up `CONNECT_ONE_SHOT` and use it.
5. What does this print, and in which order? `print("a"); await get_tree().create_timer(0.1).timeout; print("b")` in `_ready`, called from a parent that prints `c` right after `add_child`.

## Falling, jumping, bumping into things

Miso runs to the edge and jumps. For a moment she goes up, more and more slowly, then she comes down, faster and faster. All of that is one addition, repeated.

```gdscript run
extends Node

func _ready():
	var delta := 0.1
	var y := 0.0
	var speed := -380.0      # up is minus
	for i in 9:
		speed += 900.0 * delta
		y += speed * delta
		print("%.1f s  speed %5.0f  height %4.0f" % [
			(i + 1) * delta, speed, -y])
```

```output
0.1 s  speed  -290  height   29
0.2 s  speed  -200  height   49
0.3 s  speed  -110  height   60
0.4 s  speed   -20  height   62
0.5 s  speed    70  height   55
0.6 s  speed   160  height   39
0.7 s  speed   250  height   14
0.8 s  speed   340  height  -20
0.9 s  speed   430  height  -63
```

**Gravity** changes the speed, and the speed changes the place. A jump is a sudden speed upwards, and gravity eats it. That is why `velocity` is kept from one frame to the next: it remembers how fast she is already falling.

How high does she get? Speed times speed, divided by two times gravity: 380 × 380 / 1800 is about 80 pixels. (The table shows less, because it takes such large steps. The game takes 60 a second.) So design it the other way round. Decide on the height first, then work out the speed:

```gdscript run
extends Node

func jump_speed(height: float, gravity: float) -> float:
	return -sqrt(2.0 * gravity * height)

func _ready():
	print(roundi(jump_speed(80, 900)))
	print(roundi(jump_speed(160, 900)))
```

```output
-379
-537
```

### A body that bumps into things

Moving by changing `position` goes through walls. For a character, use a `CharacterBody2D`. You set its `velocity`, call `move_and_slide()`, and Godot moves it, stops it at walls and slides it along floors.

In the editor: a new scene with a `CharacterBody2D` as the first node, a `Sprite2D` and a `CollisionShape2D` below it, saved as `cat.tscn`. In another scene, put a `StaticBody2D` with a long rectangle as its shape. That is a roof.

This is the script for the cat:

```gdscript file=cat.gd
extends CharacterBody2D

const SPEED = 160.0
const JUMP = -380.0
const GRAVITY = 900.0

func step(direction: float, jump: bool, delta: float) -> void:
	velocity.x = direction * SPEED
	if not is_on_floor():
		velocity.y += GRAVITY * delta
	elif jump:
		velocity.y = JUMP
	move_and_slide()

func _physics_process(delta: float) -> void:
	step(Input.get_axis("ui_left", "ui_right"),
		Input.is_action_just_pressed("ui_accept"), delta)
```

`_physics_process` is like `_process`, but it aims at a steady 60 times per second, however fast the screen is. Everything that collides belongs there. With keys, `get_axis` gives -1, 0 or 1, and a gamepad stick also gives values between. The action `ui_accept` listens to Enter and the space bar.

`move_and_slide()` is the one place where you don’t multiply by `delta`. It takes the velocity in pixels per second and does that itself. It also changes `velocity`: after landing on a floor, the falling speed is back at zero.

### Watch her land

```gdscript run
extends Node

func box(body: Node2D, size: Vector2, place: Vector2) -> Node2D:
	var shape := CollisionShape2D.new()
	shape.shape = RectangleShape2D.new()
	shape.shape.size = size
	body.add_child(shape)
	body.position = place
	add_child(body)
	return body

func _ready():
	box(StaticBody2D.new(), Vector2(400, 20), Vector2(200, 110))
	var cat = box(preload("res://cat.gd").new(),
		Vector2(20, 20), Vector2(50, 40))
	cat.set_physics_process(false)
	await get_tree().physics_frame

	for i in 40:
		cat.step(0, false, 1.0 / 60)
	print("landed: ", cat.is_on_floor(), ", y = ", roundi(cat.position.y))

	cat.step(0, true, 1.0 / 60)
	var top := 999.0
	while cat.velocity.y != 0:
		cat.step(1, false, 1.0 / 60)
		top = min(top, cat.position.y)
	print("jumped ", roundi(90 - top), " high, now at x = ",
		roundi(cat.position.x))
```

```output
landed: true, y = 90
jumped 83 high, now at x = 186
```

The roof is 20 thick with its middle at 110, so its surface is at 100. The cat is 20 tall and comes to rest with her middle at 90. Because the movement is in `step`, we can turn off the keyboard part with `set_physics_process(false)` and drive her ourselves. We wait for one `physics_frame` first, so that Godot knows about the new bodies.

The question at the end of the loop is worth a look. After landing, `velocity.y` is exactly 0, and the loop stops.

### Be kind to thumbs

Players press jump a moment too late, when the cat has already left the edge. They are sure that they pressed in time, and they stop playing. So good games lie a little and allow a jump for a tenth of a second after the edge. Developers call it coyote time.

```gdscript
var grace := 0.0

func step(direction: float, jump: bool, delta: float) -> void:
	velocity.x = direction * SPEED
	if is_on_floor():
		grace = 0.1
	else:
		grace -= delta
		velocity.y += GRAVITY * delta
	if jump and grace > 0.0:
		velocity.y = JUMP
		grace = 0.0
	move_and_slide()
```

Setting `grace` back to zero after the jump is needed, or she could jump again in the air.

### Notice without bumping

A sardine shouldn’t stop the cat. An `Area2D` lets everything through and sends a signal when a body comes in:

```gdscript run
extends Node

func shape(size: float) -> CollisionShape2D:
	var s := CollisionShape2D.new()
	s.shape = CircleShape2D.new()
	s.shape.radius = size
	return s

func _ready():
	var fish := Area2D.new()
	fish.add_child(shape(10))
	fish.position = Vector2(100, 0)
	fish.body_entered.connect(func(who): print(who.name, " eats it"))
	add_child(fish)

	var cat := CharacterBody2D.new()
	cat.name = "Miso"
	cat.add_child(shape(10))
	add_child(cat)
	cat.velocity = Vector2(600, 0)
	for i in 15:
		await get_tree().physics_frame
		cat.move_and_slide()
	print("she is at x = ", roundi(cat.position.x))
```

```output
Miso eats it
she is at x = 150
```

She ran straight through and the area noticed her.

When things ignore each other that shouldn’t, check in this order: does each have a shape, is the shape the right size, and do their **layers** match? In the Inspector under Collision, Layer says what a thing is, and Mask says what it looks for. A dog that looks only for layer 2 won’t see a cat on layer 1. To see the shapes while the game runs, switch on Debug, Visible Collision Shapes.

### Practice

1. Gravity is doubled. How must the jump speed change to reach the same height?
2. Why does this cat fall slowly and evenly? `velocity.y = GRAVITY * delta`
3. Miso should jump higher if the key is held longer. One line does it: when the key is let go while she is rising, halve her speed. Write it.
4. A trampoline is an `Area2D`. Write the function for its `body_entered`.
5. Change the falling table to print the highest point for steps of 0.1 and of 1/60 of a second. Which one is closer to 80?

## Saving, and finding mistakes

A player closes the game with 340 points. Tomorrow they should still be there. Everything in variables is gone when the program ends, so write it to a file.

```gdscript run
extends Node

const PATH = "user://save.json"

func save_game(data: Dictionary) -> void:
	var file := FileAccess.open(PATH, FileAccess.WRITE)
	file.store_string(JSON.stringify(data))

func load_game() -> Dictionary:
	var fresh := {"level": 1, "best": 0}
	if not FileAccess.file_exists(PATH):
		return fresh
	var data = JSON.parse_string(FileAccess.get_file_as_string(PATH))
	if data is Dictionary:
		fresh.merge(data, true)
	return fresh

func _ready():
	DirAccess.remove_absolute(PATH)
	print(load_game())
	save_game({"level": 3, "best": 340})
	print(load_game())
	DirAccess.remove_absolute(PATH)
```

```output
{ "level": 1, "best": 0 }
{ "level": 3.0, "best": 340.0 }
```

`user://` is a folder that belongs to your game on the player’s computer. `res://`, the folder of the project, can’t be written to once the game is finished and exported. JSON is a common text format for data.

Two things in `load_game` make it hard to break. It begins with values for a new game and lets the file replace them (`merge` with `true`), so an old file that lacks a new entry still works. And it checks that the file holds a dictionary, because players’ disks fail too. (The numbers come back as `3.0`, since JSON knows only one kind of number. Use `int()` where it matters.)

### Read the error, from the top

```gdscript run
extends Node

var dog: Node2D

func wake() -> void:
	dog.show()

func _ready():
	wake()
```

```output
SCRIPT ERROR: Cannot call method 'show' on a null value.
          at: wake (res://main.gd:6)
              [0] wake (res://main.gd:6)
              [1] _ready (res://main.gd:9)
```

`dog` was declared and never given a node. The message says what happened, and the lines below it show the way there: `wake` was called by `_ready`. The mistake is often in the caller, not in the line that failed.

In the editor, the game stops at that point and the **Debugger** panel opens. You can click on each function in the stack and see its variables. Click to the left of a line number to set a **breakpoint**, a red dot, and the game stops there on purpose. From there you go on line by line.

While the game runs, the Scene panel has two buttons at the top, Local and Remote. **Remote** shows the tree of the running game. Click on a node and watch its values change. If Miso has disappeared, look at her `position` there. She is usually still falling.

### Say what you expect

```gdscript run
extends Node

func set_volume(percent: float) -> float:
	if percent < 0 or percent > 100:
		push_warning("Volume out of range: %s" % percent)
	return clampf(percent, 0, 100) / 100

func _ready():
	print(set_volume(40))
	print(set_volume(400))
```

```output
0.4
1.0
WARNING: Volume out of range: 400.0
     at: push_warning (core/variant/variant_utility.cpp:1034)
         [0] set_volume (res://main.gd:5)
         [1] _ready (res://main.gd:10)
```

`push_warning` shows up in yellow in the Debugger, with the place it came from, and the game goes on. `push_error` does the same in red. Use them for things that shouldn’t happen but needn’t stop the player.

### Types find it for you

What does this print?

```gdscript run
extends Node

var speed = 100

func _ready():
	var seconds = "2"
	print(speed * int(seconds))
	print(seconds + "2")
```

```output
200
22
```

It is all legal, and the last line is probably not what anybody wanted. With types, the editor knows that `seconds` is a text and warns you where you use it as a number. You can make Godot insist: in Project Settings, turn on Advanced Settings, open Debug, GDScript, and set Untyped Declaration to Warn. Typed code also runs somewhat faster.

For your own scripts, write `class_name Cat` in the first line. Then `Cat` is a type like the others. You can write `var player: Cat`, ask `if body is Cat:`, and find it in the list when you add a node.

### A page of tests

Rules that don’t need a picture can be tested in a scene of their own:

```gdscript run
extends Node

func points(fish: int, seconds: float) -> int:
	var bonus := maxi(0, 60 - int(seconds))
	return fish * 10 + bonus

func check(what: String, got, wanted) -> void:
	if got == wanted:
		print("ok    ", what)
	else:
		print("FAIL  ", what, ": ", got, ", not ", wanted)

func _ready():
	check("fast", points(3, 20.0), 70)
	check("slow", points(3, 90.0), 30)
	check("nothing", points(0, 60.0), 0)
```

```output
ok    fast
ok    slow
ok    nothing
```

Run it with F6 after each change to the rules. When you have more than a handful, use GUT, a free add-on that finds and runs tests by itself.

### Practice

1. Why is `res://save.json` a bad place, even though it works while you test?
2. The error says `Cannot call method 'play' on a null value.` for the line `$Sounds/Meow.play()`. Name two things to check.
3. A save file from last month has no `lives`. What does `load_game()` in this chapter do, and what would you add?
4. Write a test for `points` with a time of exactly 60 seconds and 2 fish. What do you expect?

## A world, sound and a finished file

You can now build everything a small game needs. This chapter is about the editor, so there is little code in it. Do it with Godot open.

### Paint a level

Placing hundreds of roofs one by one is no fun. A **tile map** lets you paint them from small square pictures. Many sets of tiles are free. Those on kenney.nl are in the public domain, so you may use them in anything, even a game you sell (last checked: 2026-12-30).

1. Put the picture with the tiles into your project folder.
2. Add a `TileMapLayer` node. In the Inspector, give it a new `TileSet`, and set the tile size to that of your picture, often 16 × 16.
3. Open the TileSet panel at the bottom and drag the picture into it. Godot offers to cut it into tiles.
4. To make roofs solid, click on the TileSet in the Inspector and add an element under Physics Layers. Back in the TileSet panel, choose Paint, then the physics layer, and click on each solid tile.
5. Open the TileMap panel, pick a tile, and paint in the scene. The right mouse button erases.

Use one layer for what is solid and another for clouds and windows behind it. Tutorials that mention a node called `TileMap`, without Layer, are for older versions of Godot.

If small pictures look blurred, open Project Settings, Rendering, Textures, and set the default texture filter to Nearest.

### Make her walk

An `AnimatedSprite2D` shows a row of pictures one after the other. Give it a new `SpriteFrames` in the Inspector, and in the panel at the bottom make the animations `idle`, `run` and `jump`. The script only has to say which one:

```gdscript run
extends Node

func pick(velocity: Vector2, on_floor: bool) -> String:
	if not on_floor:
		return "jump"
	return "idle" if velocity.x == 0 else "run"

func _ready():
	print(pick(Vector2(0, 0), true))
	print(pick(Vector2(160, 0), true))
	print(pick(Vector2(160, -200), false))
```

```output
idle
run
jump
```

At the end of `_physics_process`, write `$Sprite.play(pick(velocity, is_on_floor()))`. To make her look the other way, set `$Sprite.flip_h = velocity.x < 0`, but only when she is moving. Otherwise she turns to the right each time she stops.

For other movements, such as a door that opens or a sign that swings, use an `AnimationPlayer`. It can change any value of any node over time: you set the value at one moment, then at a later one, and it fills in what lies between.

Small movements can also be made in code with a **tween**:

```gdscript run
extends Node2D

func _ready():
	var tween := create_tween()
	tween.tween_property(self, "position:y", -20.0, 0.1)
	tween.tween_property(self, "position:y", 0.0, 0.1)
	await tween.finished
	print("hopped, back at ", position.y)
```

```output
hopped, back at 0.0
```

One step after the other: up in a tenth of a second, and down again.

### Sound

Add an `AudioStreamPlayer`, drag a sound to its Stream, and call `$Meow.play()`. Use `.wav` files for short sounds and `.ogg` for music. For music, select the file, open the Import panel, switch on Loop, and press Reimport. An `AudioStreamPlayer2D` gets quieter with distance, which suits a dog that growls round the corner.

One trap. If the sardine plays a sound and removes itself at once, the sound goes with it. Hide the sardine, wait for `$Crunch.finished`, then call `queue_free()`. Or let the level play the sound when the signal comes.

Give the player a way to turn the sound down. It is the first thing many people look for.

### Text on the screen

Points and lives must stay in place while the camera moves. Put them on a `CanvasLayer`, with a `Label` below it. Everything on that layer ignores the camera. The script of the level changes the text when a signal arrives, and not in each frame.

For menus, use the nodes with a green icon: `Button`, `VBoxContainer`, `MarginContainer`. Containers arrange what is inside them, also when the window changes its size.

### Give it to somebody

Until now your game runs inside Godot. An **export** makes a file that other people can open.

1. Set the first scene of the game under Project Settings, Application, Run, Main Scene.
2. Choose Project, Export, press Add and pick a system. The first time, Godot asks for export templates. Install them from Editor, Manage Export Templates.
3. Press Export Project, choose an empty folder outside your project, and turn off Export With Debug for the version you give away.
4. Try the result on another computer. The spelling of file names is a common surprise: Windows doesn’t mind `Cat.png` for `cat.png`, and an exported game does.

For the web, choose the Web preset and call the file `index.html`. Put everything Godot wrote into one zip file. On itch.io, create a project of the kind HTML, upload the zip, and tick the box that says it will be played in the browser. Your friends then need nothing but a link.

Before you publish, watch one person play and say nothing. You will learn more in five minutes than in a week of testing by yourself. It hurts a little.

### Practice

1. Miso falls through a painted roof. What did you forget?
2. Why does the sprite flicker between two pictures if you call `play("run")` in one place and `play("idle")` in another in the same frame?
3. Make a tween that turns a node once round in one second. Which property, and to which value?
4. You publish the game, and a friend on Linux sees a missing picture that you see on Windows. What do you suspect?
5. Write down the five sounds your game needs most. Record one of them with your phone.

## Project: Rooftop Miso

Three sardines lie on the roofs of Miso’s street. She has three lives, and there is a gap between the houses. The whole game fits in four short scripts. It makes its own coloured squares, so you can play it before you have drawn a single picture.

Make a new folder in your project and save the four files there. When they are done, one scene with a plain `Node2D` and the last script is enough to play.

### Step 1: the cat

You know this one. It has the kind jump from the chapter on falling.

```gdscript file=cat.gd
extends CharacterBody2D

const SPEED = 160.0
const JUMP = -380.0
const GRAVITY = 900.0

var grace := 0.0   # seconds in which a jump is still allowed

func step(direction: float, jump: bool, delta: float) -> void:
	velocity.x = direction * SPEED
	if is_on_floor():
		grace = 0.1
	else:
		grace -= delta
		velocity.y += GRAVITY * delta
	if jump and grace > 0.0:
		velocity.y = JUMP
		grace = 0.0
	move_and_slide()

func _physics_process(delta: float) -> void:
	step(Input.get_axis("ui_left", "ui_right"),
		Input.is_action_just_pressed("ui_accept"), delta)
```

### Step 2: the sardine

It notices a visitor, says so, and goes.

```gdscript file=sardine.gd
extends Area2D

signal eaten

func _ready() -> void:
	body_entered.connect(_on_body_entered)

func _on_body_entered(_body: Node2D) -> void:
	eaten.emit()
	queue_free()
```

The underscore in `_body` tells the editor that you know you aren’t using it.

### Step 3: the street

The level is drawn with letters. `#` is a roof, `f` a fish, `c` the cat, and a dot is night sky. You can see the street in the code, and change it by typing.

```gdscript file=level.gd
extends Node2D

signal changed(fish: int, lives: int)
signal won
signal lost

const TILE = 32
const Cat = preload("res://cat.gd")
const Sardine = preload("res://sardine.gd")

var map := [
	"................",
	"...........f....",
	"..........###...",
	".c..f.........f.",
	"#######..#######",
]
var cat: Cat
var start: Vector2
var fish := 0
var lives := 3

func put(node: Node2D, at: Vector2, size: float, color: Color) -> void:
	var shape := CollisionShape2D.new()
	shape.shape = RectangleShape2D.new()
	shape.shape.size = Vector2(size, size)
	node.add_child(shape)
	var picture := ColorRect.new()
	picture.size = Vector2(size, size)
	picture.position = -picture.size / 2
	picture.color = color
	node.add_child(picture)
	node.position = at
	add_child(node)

func _ready() -> void:
	for y in map.size():
		for x in map[y].length():
			var place := Vector2(x + 0.5, y + 0.5) * TILE
			match map[y][x]:
				"#":
					var roof := StaticBody2D.new()
					put(roof, place, TILE, Color.GRAY)
				"f":
					var sardine := Sardine.new()
					sardine.eaten.connect(_on_eaten)
					put(sardine, place, 14, Color.SILVER)
					fish += 1
				"c":
					start = place
					cat = Cat.new()
					put(cat, place, 24, Color.ORANGE)

func _on_eaten() -> void:
	fish -= 1
	changed.emit(fish, lives)
	if fish == 0:
		won.emit()

func _physics_process(_delta: float) -> void:
	if cat.position.y > (map.size() + 3) * TILE:
		lives -= 1
		cat.position = start
		cat.velocity = Vector2.ZERO
		changed.emit(lives, fish)
		if lives == 0:
			lost.emit()
```

`put` gives any node a square shape and a square picture of the same size. `_ready` reads the map letter by letter, with x and y counting the columns and rows. Half a tile is added because the position of a square is its middle.

If the cat is three tiles below the street, she has fallen. She loses a life and goes back to where she began.

There is a mistake in this file. Godot doesn’t see it, and you may not have seen it either. The next step will find it.

### Step 4: let a robot play

You could play the level after each change and hope to notice what is broken. A robot does it in a second, and never gets tired. First, a check that needs no jumping: throw Miso off the roof once and see what the level announces.

```gdscript run
extends Node

func _ready():
	Engine.physics_ticks_per_second = 600
	Engine.time_scale = 10
	var level = preload("res://level.gd").new()
	add_child(level)
	level.changed.connect(func(fish, lives):
		print("fish ", fish, ", lives ", lives))
	level.cat.position = Vector2(256, 100)
	for i in 60:
		await get_tree().physics_frame
```

```output
fish 2, lives 3
```

`time_scale` makes time run ten times as fast, and ten times as many physics steps per second keep each step the same size. So this test takes a tenth of the time and gives the same result.

Miso fell once. Three sardines are left, and two lives. The level announced it the wrong way round: look at the `emit` in `_physics_process`. It sends lives first and fish second, but the signal promises fish first. Both are whole numbers, so no type could catch it. Here is the repaired function. Change it in your file:

```gdscript
func _physics_process(_delta: float) -> void:
	if cat.position.y > (map.size() + 3) * TILE:
		lives -= 1
		cat.position = start
		cat.velocity = Vector2.ZERO
		changed.emit(fish, lives)
		if lives == 0:
			lost.emit()
```

Now a robot that can win. It walks right, jumps at the gap, eats two sardines, turns round, and jumps onto the high roof from the right.

```gdscript run
extends Node

func _ready():
	Engine.physics_ticks_per_second = 600
	Engine.time_scale = 10
	var level = preload("res://level.gd").new()
	add_child(level)
	var cat = level.cat
	cat.set_physics_process(false)      # the robot steers
	var over := [false]
	level.won.connect(func(): over[0] = true)

	var steps := 0
	while not over[0] and steps < 600:
		await get_tree().physics_frame
		steps += 1
		var x: float = cat.position.x
		if level.fish > 1:
			cat.step(1, x > 205 and x < 225, 1.0 / 60)
		else:
			cat.step(-1, x < 445, 1.0 / 60)
	print("won: ", over[0], ", lives: ", level.lives)
	print("in less than 6 seconds: ", steps < 360)
```

```output
won: true, lives: 3
in less than 6 seconds: true
```

The level can be won, and without losing a life. Run the robot after each change to the map, the speed or the gravity. If you widen the gap by one roof and it fails, find out whether the robot is clumsy or the jump has become impossible.

(`over` is an array with one value. A lambda gets a copy of a number or a `bool`, so it couldn’t change a plain `bool` outside itself. An array is shared.)

### Step 5: put it on the screen

The last script joins the parts. It makes a level, shows the numbers, and says how it ended.

```gdscript file=game.gd
extends Node2D

const Level = preload("res://level.gd")
var label := Label.new()
var level: Level

func _ready() -> void:
	var screen := CanvasLayer.new()
	add_child(screen)
	screen.add_child(label)
	new_game()

func new_game() -> void:
	level = Level.new()
	level.changed.connect(show_numbers)
	level.won.connect(finish.bind("Miso is full. Good night!"))
	level.lost.connect(finish.bind("The dogs laugh. Again?"))
	add_child(level)
	show_numbers(level.fish, level.lives)

	var camera := Camera2D.new()
	camera.zoom = Vector2(2, 2)
	level.cat.add_child(camera)

func show_numbers(fish: int, lives: int) -> void:
	label.text = "Sardines left: %d   Lives: %d" % [fish, lives]

func finish(message: String) -> void:
	label.text = message
	level.cat.set_physics_process(false)
	await get_tree().create_timer(2.0).timeout
	level.queue_free()
	new_game()
```

`bind` stores an argument for later: when `won` is sent, `finish` runs with that text. The camera is a child of the cat, so it follows her without a line of code.

Attach `game.gd` to a `Node2D` in a new scene and press F6. The arrow keys walk, and the space bar jumps. In this book we can only read the label:

```gdscript run
extends Node

func _ready():
	var game = preload("res://game.gd").new()
	add_child(game)
	print(game.label.text)
	game.level.changed.emit(2, 3)
	print(game.label.text)
	game.level.won.emit()
	print(game.label.text)
```

```output
Sardines left: 3   Lives: 3
Sardines left: 2   Lives: 3
Miso is full. Good night!
```

### Step 6: make it yours

The squares did their job. Now replace them, one at a time, and play after each step:

1. Make `cat.tscn` in the editor with a `CharacterBody2D`, your picture and a shape. Attach `cat.gd`. In `level.gd`, load the scene, and use `instantiate()` in place of `Cat.new()`.
2. Do the same with the sardine, and give it a sound.
3. When you want larger levels, paint them on a `TileMapLayer` and place cat and sardines by hand. The scripts for the cat and the sardine don’t change.
4. Add a dog that walks between two points, using `move_toward`, and an area around it that sends `caught`.
5. Export it for the web and send somebody the link.

### Practice

1. Add a second row of roofs with a sardine on it, by changing the map only. Which numbers in the script do you need to touch?
2. When the last life is lost, the label is set to “Lives: 0” and then to the message. Which two signals cause that, and in which order?
3. Add a letter `t` for a trampoline.
4. Write a robot that only walks to the right. How many lives does it lose in 600 steps, and what does that prove?
5. Keep the best time in a file, so that it is there tomorrow. Which parts of the earlier chapters do you need?

## Quick reference

### Values and text

| Write | Means |
| --- | --- |
| `var a := 1`, `const B = 2` | A variable with a fixed type, a constant |
| `@export var speed := 160.0` | Can be changed in the Inspector |
| `@onready var l: Label = $L` | Set when the children are there |
| `"%s has %d" % [name, n]` | Values in a text |
| `7 / 2`, `7 / 2.0`, `7 % 2` | 3, 3.5, 1 |
| `clampf(x, 0, 1)`, `lerpf(a, b, t)` | Keep between, a point between |

### Lists

| Write | Means |
| --- | --- |
| `a.append(x)`, `a.erase(x)`, `a.size()` | Add, take out, how many |
| `a[0]`, `a[-1]`, `x in a` | First, last, is it there? |
| `a.filter(func(x): return x > 2)` | Keep some |
| `d[k]`, `d.get(k, 0)`, `d.has(k)` | Look up, with a default, is it there? |

### Functions that Godot calls

| Name | When |
| --- | --- |
| `_ready()` | Once, after the children |
| `_process(delta)` | Each frame |
| `_physics_process(delta)` | 60 times a second |
| `_input(event)` | For each key, click or touch |

### Nodes

| Write | Means |
| --- | --- |
| `$A/B`, `get_parent()`, `get_children()` | Find |
| `add_child(n)`, `n.queue_free()` | Put in, remove |
| `preload("res://x.tscn").instantiate()` | Make a copy of a scene |
| `signal hit(n: int)`, `hit.emit(3)` | Declare and send |
| `node.hit.connect(function)` | Listen, no brackets |
| `await signal` | Pause this function until it comes |

### Moving

| Write | Means |
| --- | --- |
| `position += direction * speed * delta` | Move without bumping |
| `velocity = …`, `move_and_slide()` | Move and bump, no `delta` here |
| `is_on_floor()`, `is_on_wall()` | After `move_and_slide()` |
| `a.direction_to(b)`, `a.distance_to(b)` | Which way, how far |
| `Input.get_axis("ui_left", "ui_right")` | From -1 to 1 |

### From Godot 3 to 4

| Old | New |
| --- | --- |
| `KinematicBody2D` | `CharacterBody2D` |
| `yield(t, "timeout")` | `await t.timeout` |
| `export var`, `onready var` | `@export var`, `@onready var` |
| `node.connect("hit", self, "_on_hit")` | `node.hit.connect(_on_hit)` |
| `scene.instance()` | `scene.instantiate()` |

## Answers

### Your first script

1. `2 + 3 = 5`. The first part is in quotes and stays as it is, the second is calculated.
2. The first word must be `extends`. The line with `func` needs a colon at the end. And the text has no closing quote.
3. Three calls of `print`, all with one tab in front.

   ```gdscript run
   extends Node

   func _ready():
   	print("Meow")
   	print("It is raining")
   	print("I want the other sardine")
   ```

   ```output
   Meow
   It is raining
   I want the other sardine
   ```

4. Nothing is printed. You wrote a perfectly good function called `ready`, and nobody calls it. Godot looks for `_ready` with the underscore and doesn’t find it. When a function never seems to run, check its name first.

### Names for values

1. 4 and 5. In the first, 5 / 2 is cut down to 2 before the multiplication. The decimal point in the second keeps the half.
2. Multiply first, or 3 / 9 becomes 0 and stays 0.

   ```gdscript run
   extends Node

   func _ready():
   	var lives := 3
   	print(100 * lives / 9, "%")
   	print(roundi(100.0 * lives / 9), "%")
   ```

   ```output
   33%
   33%
   ```

   Both show 33. For 6 lives, the first gives 66 and the second rounds up to 67.
3. A text and a number can’t be added. `print("Lives: ", 9)` hands over two things, and `"Lives: " + str(9)` makes the number a text first.
4. `%02d` fills the seconds up to two digits, so that five seconds are shown as `05`.

   ```gdscript run
   extends Node

   func _ready():
   	var t := 200
   	print("%d:%02d" % [t / 60, t % 60])
   ```

   ```output
   3:20
   ```

   Here the dropped rest in `t / 60` is exactly what you want.
5. `health = min(health + 25, 100)`. If damage and healing go through the same function, `clamp(health + change, 0, 100)` covers both ends.

### Deciding and repeating

1. Three times: 2, 5 and 8. The next would be 11, and `range` stops before the end value.
2. The order doesn’t matter here, because no number of lives fits two of the questions.

   ```gdscript run
   extends Node

   func mood(lives: int) -> String:
   	if lives == 9:
   		return "full"
   	elif lives == 1:
   		return "careful"
   	return "fine"

   func _ready():
   	print(mood(9), " ", mood(1), " ", mood(5))
   ```

   ```output
   full careful fine
   ```

   `return` ends the function, so the last line needs no `else`.
3. One equals sign stores a value, and here a question is needed: `if lives == 0:`. Better still, ask `lives <= 0`, in case two dogs bite at once.
4. `i` starts at 0, so add one before you multiply.

   ```gdscript run
   extends Node

   func _ready():
   	for i in 5:
   		print((i + 1) * (i + 1))
   ```

   ```output
   1
   4
   9
   16
   25
   ```

5. One of four numbers counts as a hit.

   ```gdscript run
   extends Node

   func _ready():
   	var rng := RandomNumberGenerator.new()
   	rng.seed = 1
   	var found := 0
   	for i in 1000:
   		if rng.randi_range(1, 4) == 1:
   			found += 1
   	print(found)
   ```

   ```output
   246
   ```

   It is near 250 and almost never exactly that. Players notice bad luck more than good luck, so many games cheat a little and make a hit certain after a long row of misses.

### Lists and dictionaries

1. 20, because counting starts at 0. And 10: the third from the end of three is the first.
2. An empty array grows with `append`.

   ```gdscript run
   extends Node

   func _ready():
   	var numbers: Array[int] = []
   	for i in range(1, 6):
   		numbers.append(i)
   	print(numbers.reduce(func(a, b): return a + b))
   ```

   ```output
   15
   ```

3. Look up each thing and add its value.

   ```gdscript run
   extends Node

   func _ready():
   	var value := {"sardine": 10, "tuna": 25, "boot": -5}
   	var total := 0
   	for thing in ["tuna", "boot", "tuna"]:
   		total += value.get(thing, 0)
   	print(total)
   ```

   ```output
   45
   ```

4. `sort()` works on the array itself and gives nothing back, so `best` can’t be an array. Do it in two steps: `var best = [3, 9, 4]`, then `best.sort()`. After that, `best[0]` is the smallest, so for the best score you want `best[-1]` or `best.max()`.
5. `sort_custom` takes a function that says whether `a` should come before `b`.

   ```gdscript run
   extends Node

   func _ready():
   	var scores := [90, 60, 40]
   	scores.append(70)
   	scores.sort_custom(func(a, b): return a > b)
   	scores.resize(3)
   	print(scores)
   ```

   ```output
   [90, 70, 60]
   ```

   If there might be fewer than three scores, use `scores.slice(0, 3)`. `resize` would fill up the list with empty places.

### Functions

1. `615`. The first call uses the default and gives 6, the second gives 15, and `print` puts no space between them.
2. The night goes over midnight, so it is made of two parts, joined by `or`.

   ```gdscript run
   extends Node

   func is_night(hour: int) -> bool:
   	return hour >= 21 or hour < 5

   func _ready():
   	print(is_night(23), " ", is_night(3), " ", is_night(12))
   ```

   ```output
   true true false
   ```

   With `and` it would never be true. No hour is above 21 and below 5.
3. It works out a number and hands it back, but `lives` stays as it was. Either write `lives += 1` inside, or store the answer: `lives = heal()`.
4. `repeat` does both halves.

   ```gdscript run
   extends Node

   func stars(n: int) -> String:
   	n = clampi(n, 0, 5)
   	return "*".repeat(n) + ".".repeat(5 - n)

   func _ready():
   	print(stars(3), " ", stars(9))
   ```

   ```output
   ***.. *****
   ```

   `clampi` is `clamp` for whole numbers. Without it, nine stars would need minus four dots.
5. Take the borders: `assert(is_night(21))`, `assert(not is_night(5))` and `assert(is_night(0))`. A test at 12 o’clock is worth less, since hardly any mistake would show up there.

### Nodes and scenes

1. `Dog` is a `CharacterBody2D`. Its children are a `Sprite2D`, a `CollisionShape2D` for its body, and an `Area2D` called something like `Nose`. The `Nose` has a `CollisionShape2D` of its own, larger and further forward. A shape always belongs to its direct parent, so the two never get mixed up.
2. `$Screen/Points`. The path starts at the node with the script and doesn’t mention it.
3. `add_child(…)`. The copies exist in memory, outside the tree, where nothing is drawn. They also stay there until the game ends, because a node that was never added is never cleaned up for you.
4. The last one is number 4, since the loop counts from 0.

   ```gdscript run
   extends Node

   func _ready():
   	for i in 5:
   		var n := Node2D.new()
   		n.position.x = i * 32
   		add_child(n)
   	print(get_child(-1).position)
   ```

   ```output
   (128.0, 0.0)
   ```

   Like an array, `get_child` accepts a minus and then counts from the end.
5. Then the sardine decides what happens when it is eaten: play a sound, sparkle, count, and only then disappear. If a dog can eat it as well, the dog needs no new code. Things that know how to look after themselves are easier to reuse.

### A square you can move

1. `position.x += 15 * delta`. For a cloud that comes from the right, use a minus.
2. `delta` is missing, so it moves by `speed` in every frame, whatever the time between frames. With a speed of 200, the cat would be gone after five pictures.
3. `(6, 8)`, since both numbers are multiplied. And `(3, 3)`: up is minus one in y.
4. `wrapf` takes a value and two limits, and starts again at the other side.

   ```gdscript run
   extends Node2D

   var speed := 200.0
   var width := 320.0

   func step(direction: Vector2, delta: float) -> void:
   	position += direction * speed * delta
   	position.x = wrapf(position.x, 0.0, width)

   func _ready():
   	position = Vector2(300, 90)
   	for i in 30:
   		step(Vector2.RIGHT, 1.0 / 60)
   	print(position.round())
   ```

   ```output
   (80.0, 90.0)
   ```

   It went 100 pixels: 20 to the edge and 80 more from the left.
5. 180 degrees per second, so `rotation_degrees += 180 * delta`. That alone goes on turning for ever. `rotation_degrees = move_toward(rotation_degrees, 90, 180 * delta)` stops at 90, exactly.

### Directions and distances

1. The way is `(30, -40)`, and its length is 50. This is the old triangle with sides 3, 4 and 5, ten times as large.
2. Write `-=` in place of `+=`. `cat.direction_to(dog)` with the plus works too, and says more clearly what is meant.
3. It gives `(0, 0)`. There is no direction in standing still, and Godot returns nothing instead of dividing by zero. So the movement is zero as well, and you need no special case.
4. Remember the best one so far while you go through the list.

   ```gdscript run
   extends Node

   func _ready():
   	var cat := Vector2(50, 50)
   	var fish := [Vector2(10, 90), Vector2(60, 20), Vector2(200, 0)]
   	var best: Vector2 = fish[0]
   	for f in fish:
   		if cat.distance_to(f) < cat.distance_to(best):
   			best = f
   	print(best)
   ```

   ```output
   (60.0, 20.0)
   ```

   With hundreds of things to compare, use `distance_squared_to`. It skips the square root, and the order stays the same.
5. Start with an arm of 50 to the right, turn it, and add the centre.

   ```gdscript run
   extends Node

   func _ready():
   	var arm := Vector2.RIGHT * 50
   	var place := Vector2(100, 100) + arm.rotated(PI / 2)
   	print(place.round())
   ```

   ```output
   (100.0, 150.0)
   ```

   A quarter turn to the right points down, where y is larger. In a game, the angle grows by `speed * delta`.

### Signals: how things tell each other

1. The level is the parent, so it calls `dog.sit()`. The dog is the child, so it sends `caught`, and the level decides what that means. In the tutorial it may mean “try again”, and in the last level the end.
2. The brackets call `start_game` at once, before anyone has pressed anything, and hand its answer to `connect`. Without the brackets, `connect(start_game)` hands over the function itself.
3. Change the number and announce it in the same function. If all code goes through it, no change can happen in silence.

   ```gdscript run
   extends Node

   class Cat extends Node:
   	signal lives_changed(lives: int)
   	var lives := 9

   	func lose_life() -> void:
   		lives -= 1
   		lives_changed.emit(lives)

   func _ready():
   	var miso := Cat.new()
   	add_child(miso)
   	miso.lives_changed.connect(func(n): print("lives: ", n))
   	miso.lose_life()
   	miso.lose_life()
   ```

   ```output
   lives: 8
   lives: 7
   ```

4. It is an option at the end of `connect`, and the connection removes itself after the first use.

   ```gdscript run
   extends Node

   signal eaten

   func _ready():
   	eaten.connect(func(): print("First one!"), CONNECT_ONE_SHOT)
   	eaten.emit()
   	eaten.emit()
   ```

   ```output
   First one!
   ```

5. a, c, b. At `await`, the child’s `_ready` gives control back, so the parent goes on and prints `c`. The rest follows a tenth of a second later.

### Falling, jumping, bumping into things

1. The height is speed × speed / (2 × gravity). To double the lower part, the speed must grow by the square root of two, about 1.41. From -380 to about -537. The cat now goes up and down faster and feels heavier.
2. The `=` sets the speed to the same small value in each frame, so nothing adds up. It has to be `+=`.
3. Rising means a negative `velocity.y`: `if Input.is_action_just_released("ui_accept") and velocity.y < 0: velocity.y *= 0.5`. A short tap now gives a hop.
4. Whoever comes in gets a speed upwards.

   ```gdscript
   func _on_body_entered(body: Node2D) -> void:
   	if body is CharacterBody2D:
   		body.velocity.y = -700
   ```

   The question with `is` protects you from other bodies, such as a falling flower pot, that have no `velocity`.
5. Put the loop into a function that takes the step.

   ```gdscript run
   extends Node

   func top(delta: float) -> float:
   	var y := 0.0
   	var speed := -380.0
   	while speed < 0:
   		speed += 900.0 * delta
   		y += speed * delta
   	return -y

   func _ready():
   	print(roundi(top(0.1)), " ", roundi(top(1.0 / 60)))
   ```

   ```output
   55 77
   ```

   Smaller steps come closer. This is why physics runs at a steady rate: with a step that changed all the time, the same jump would sometimes reach the roof and sometimes not.

### Saving, and finding mistakes

1. In the exported game, the project is packed into a file that the player’s copy can only read. It works for you, because in the editor `res://` is an ordinary folder. The first person to notice would be the first player who saves.
2. The spelling of the two names, including capitals. Then the place of the script: `$` starts at its own node, so the script must sit on the parent of `Sounds`. If both are right, ask when it runs, since the node may not exist yet.
3. The missing entry isn’t in the starting dictionary either, so `data["lives"]` would fail later. Add `"lives": 9` to `fresh`, and every old file gets nine lives. This is the whole reason for starting from `fresh`.
4. 20. The bonus is 60 - 60, so nothing, and `maxi` has no work to do. One second earlier it would be 21. Tests at such a border show whether you wrote what you meant.

### A world, sound and a finished file

1. The shape. A tile is only a picture until its TileSet has a physics layer and that tile has been painted with it. Switch on Visible Collision Shapes in the Debug menu, and you see at a glance which roofs are solid.
2. Each call starts its animation from the first picture, so neither gets to its second. Decide once per frame, as `pick` does, and call `play` once with the answer. Calling it with the animation that is running already changes nothing.
3. `tween.tween_property(self, "rotation", TAU, 1.0)`. `TAU` is a full turn, two times `PI`. For a coin that never stops, add `tween.set_loops()`, and set the rotation back at the start of each round.
4. A capital letter in the name of the file or in the path. Give all files small names with underscores from the first day, and you never have to look for it.
5. For a cat on roofs, probably jump, land, eat, get hurt, and win. Anything will do for the first version. A mouth makes a surprisingly good jump sound, and a carrot a good crunch.

### Project: Rooftop Miso

1. None. `map.size()` and `length()` measure the map, and the depth at which she counts as fallen follows from it. Keep in mind that she reaches about 80 pixels, two and a half tiles, so a roof three rows up can’t be reached in one jump.
2. `changed` first and `lost` second, in the last lines of `_physics_process`. Both change the text of the same label, and the later one wins. Since both happen before the next picture is drawn, nobody sees the zero. If you exchange the two lines, the message is overwritten, and that you would see.
3. It needs an area, a colour, and a function that throws whoever lands on it. In the `match`:

   ```gdscript
   "t":
   	var pad := Area2D.new()
   	pad.body_entered.connect(func(who): who.velocity.y = -600)
   	put(pad, place, 20, Color.LIME_GREEN)
   ```

   Only the cat can move here, so there is no need to ask who it is. With falling flower pots, there would be.
4. Use the robot from the chapter with `cat.step(1, false, 1.0 / 60)` in the loop, and print `level.lives` at the end. It eats the first sardine and falls into the gap every time, at a speed of 160 pixels per second, so it has lost all three lives long before the end. The number even goes below zero, because the level goes on after `lost`. In the game, `finish` stops the cat, but the level itself doesn’t protect the rule. Now you have a reason to write `if lives <= 0: return` at the top.
5. A variable that grows by `delta` in `_physics_process` of the level, the function `finish`, which knows when the game was won, and `save_game` and `load_game`. Save only if the new time is shorter than the old one, and start with a very large number, so that the first win counts as a record.

