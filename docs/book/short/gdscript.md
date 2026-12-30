# GDScript

### Every day

```gdscript run
extends Node

@export var speed := 160.0        # change it in the Inspector
var bag: Array[String] = ["tuna"]
var worth := {"tuna": 25, "boot": -5}

func total() -> int:
	var sum := 0
	for thing in bag:
		sum += worth.get(thing, 0)
	return sum

func _ready() -> void:
	bag.append("boot")
	print("%d things, worth %d" % [bag.size(), total()])
	print(7 / 2, " ", 7 / 2.0, " ", Vector2.UP)
```

```output
2 things, worth 20
3 3.5 (0.0, -1.0)
```

| Function | Godot calls it |
| --- | --- |
| `_ready()` | Once, when the node and its children are there |
| `_process(delta)` | Before each picture |
| `_physics_process(delta)` | 60 times a second, for things that collide |

| Write | Means |
| --- | --- |
| `$Screen/Points` | A node below this one |
| `add_child(n)`, `queue_free()` | Put into the game, remove |
| `SCENE.instantiate()` | A copy of a scene |
| `await get_tree().create_timer(1.0).timeout` | Wait one second |
| `(b - a).normalized()` | The direction from a to b |

### A character that walks and jumps

For a `CharacterBody2D` with a picture and a shape. Up is minus.

```gdscript
extends CharacterBody2D

func _physics_process(delta: float) -> void:
	velocity.x = Input.get_axis("ui_left", "ui_right") * 160
	if not is_on_floor():
		velocity.y += 900 * delta
	elif Input.is_action_just_pressed("ui_accept"):
		velocity.y = -380
	move_and_slide()
```

### Tell others with a signal

```gdscript run
extends Node

signal eaten(points: int)

func _ready() -> void:
	eaten.connect(func(p): print("score +", p))
	eaten.emit(10)
```

```output
score +10
```

### Three mistakes to avoid

1. **No `delta`.** `position.x += 3` is faster on a faster screen. Write `position.x += speed * delta`. Only `move_and_slide()` does it for you.
2. **A wrong path.** “Null value” means that `$Name` found nothing. Check the spelling and where the script sits.
3. **Code for Godot 3.** `KinematicBody2D` is now `CharacterBody2D`, `yield` is `await`, and `move_and_slide()` takes no arguments.
