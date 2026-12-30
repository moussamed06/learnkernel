# Kotlin

## Your first program

The Crooked Die is a café with 180 board games on its shelves. A table costs 3 euros per person, and people stay for as long as the game does. Five friends have just finished an argument about a railway.

```kotlin run
fun main() {
    println("Five players at table 4")
    println(5 * 3)
}
```

```output
Five players at table 4
15
```

`fun main()` is where a Kotlin program starts. `fun` is short for function, though you may enjoy it as it stands. The curly brackets hold what the program does, one instruction on each line, without semicolons. `println` prints a line. Text goes between double quotes, and a sum doesn’t.

### Try it without installing

Open play.kotlinlang.org in a browser. It has an editor and a Run button, and every small program in these lessons works there, except the few that read what you type or use files.

### Install it

For your own computer, get IntelliJ IDEA from jetbrains.com. The free version knows Kotlin and brings what it needs. Choose New Project, then Kotlin, let it download a JDK if it asks, and give the project a name. (A JDK is the Java kit that Kotlin programs run on.) Open the file `Main.kt`, replace what is in it, and press the green arrow beside `fun main`.

If you want to make Android apps, install Android Studio from developer.android.com instead. It is the same editor with phone tools added. Learn the language first, though. An app has so many moving parts that you won’t know whether a mistake is yours or the phone’s.

There is also a compiler for the terminal. With `kotlinc` installed, two commands do the job:

```console
kotlinc Main.kt -include-runtime -d main.jar
java -jar main.jar
```

### A missing quote

```kotlin run fail
fun main() {
    println("Table 4 is free)
}
```

```output
main.kt:2:30: error: syntax error: Expecting '"'.
    println("Table 4 is free)
                             ^
main.kt:2:30: error: syntax error: Expecting ')'.
    println("Table 4 is free)
                             ^
```

The numbers after the file name are the line and the column. The first message is the one to read. The others are often only the echo of the first: without a closing quote, everything after it looks like text, so Kotlin also misses the bracket. Repair the first mistake, run again, and see what is left.

A comment starts with `//` and is for people. Kotlin skips it.

### Practice

1. What does `println("5 * 3")` print, and why?
2. Find three mistakes by reading.

   ```kotlin
   fun main {
       printLn("Open from 14 to 23")
       println('No dice on the floor')
   }
   ```

3. Print a sign for the café with its name, its hours and the price for a table of four, calculated by the program.
4. `print` exists as well as `println`. Use both to put `Table 4: ` and a sum on the same line.

## Values

```kotlin run
fun main() {
    val people = 5
    var hours = 2
    hours = 3
    val pricePerHour = 1.5

    val total = people * hours * pricePerHour
    println("$people people, $hours hours: $total euros")
    println("Each pays ${total / people}")
}
```

```output
5 people, 3 hours: 22.5 euros
Each pays 4.5
```

`val` gives a value a name for good. `var` makes a name whose value may change. Start with `val` every time. When you need `var`, the compiler will tell you, and then the word warns every reader that this one moves.

A `$` inside a text puts in a value, and `${ }` puts in anything you can calculate.

### Types you don’t write

Every value has a type, and Kotlin works it out from what you give it. `people` is an `Int`, a whole number. `pricePerHour` is a `Double`, a number with decimals. There are also `String` for text, `Boolean` for `true` and `false`, `Char` for one character in single quotes, and `Long` for very large whole numbers. You can write the type yourself: `val people: Int = 5`.

Once decided, it stays:

```kotlin run fail
fun main() {
    val people = 5
    people = 6
    var table = 4
    table = "window"
}
```

```output
main.kt:3:5: error: 'val' cannot be reassigned.
    people = 6
    ^^^^^^
main.kt:5:11: error: assignment type mismatch: actual type is 'String', but 'Int' was expected.
    table = "window"
          ^
```

Two mistakes, two messages. The first says that a `val` can’t be given a new value. The second says that text arrived where an `Int` was expected.

### Numbers

```kotlin run
fun main() {
    val minutes = 200
    println(minutes / 60)
    println(minutes % 60)
    println(minutes / 60.0)
    println("%.1f hours".format(minutes / 60.0))
    println(3.9.toInt())
}
```

```output
3
20
3.3333333333333335
3.3 hours
3
```

Between two whole numbers, `/` leaves the rest out and `%` gives you the rest. With one `Double` you get decimals, usually more than you want, so `format` shows a chosen number of them. On a computer set to German or French you may see `3,3`, because `format` follows the habits of the country. `toInt` cuts and doesn’t round.

### Ask something

```kotlin run in="Priya|4"
fun main() {
    print("Name? ")
    val name = readln()
    print("How many people? ")
    val people = readln().toInt()
    println("Table for $people, ${name.uppercase()}")
}
```

```output
Name? How many people? Table for 4, PRIYA
```

`readln` waits for a line and gives it back as text. `toInt` turns it into a number. If someone types `four`, the program stops with a `NumberFormatException`. The chapter on null shows a kinder way.

Text brings many helpers with it: `name.length`, `name[0]`, `name.trim()`, `name.contains("ri")`, `name.split(" ")`, `name.replace("a", "o")`. They give you a new text and leave the old one alone. To compare two texts use `==`, which looks at the letters.

### Practice

1. What does this print? `val a = 7; val b = a / 2; println(b * 2)`
2. Ask for the minutes a game took and print it as `3 h 20 min`.
3. Three players share a bill of 20 euros. Print what each pays with two decimals. Multiply that by three. Who pays the difference?
4. The café’s rule says that people always count as one more, for the coats. Repair: `val people = 4` followed by `people++`.
5. Print a player’s name with a capital first letter and the rest small, whatever was typed. `s.substring(1)` is everything from position 1 on.

## Choosing and repeating

```kotlin run
fun main() {
    val people = 7

    if (people > 6) {
        println("You need two tables")
    } else {
        println("Table 4 is free")
    }

    val price = if (people >= 5) 2.5 else 3.0
    println(price * people)
}
```

```output
You need two tables
17.5
```

The second `if` gives back a value, which goes into `price`. In Kotlin that is normal, and there is no separate short form for it. Conditions combine with `&&` (and), `||` (or) and `!` (not).

### When

```kotlin run
fun main() {
    val people = 4

    val tip = when (people) {
        1 -> "a puzzle"
        2 -> "a duel"
        in 3..5 -> "a railway game"
        else -> "something with shouting"
    }
    println("For $people: $tip")

    val minutes = 95
    when {
        minutes < 30 -> println("Quick")
        minutes < 90 -> println("An evening")
        else -> println("Cancel tomorrow")
    }
}
```

```output
For 4: a railway game
Cancel tomorrow
```

`when` compares a value with each line and takes the first that fits. `in 3..5` means 3, 4 or 5. With no value in brackets, each line has a condition of its own. If the result is used, `when` must cover everything, so here it needs an `else`.

### Again and again

```kotlin run
fun main() {
    for (round in 1..3) print("Round $round. ")
    println()
    for (i in 10 downTo 0 step 5) print("$i ")
    println()
    repeat(2) { println("Shuffle") }

    var points = 40
    var turns = 0
    while (points > 0) {
        points -= 7
        turns++
    }
    println("$turns turns")
}
```

```output
Round 1. Round 2. Round 3.
10 5 0
Shuffle
Shuffle
6 turns
```

`1..3` is a **range** and includes its end. `1..<3` stops before it. `repeat` is for when you don’t need the number. `break` leaves a loop and `continue` starts its next round.

### Build it: a dice roller

Someone has lost the dice again. People at the table say `2d6`, meaning two dice with six sides. The program should understand that.

```kotlin run in="2d6|3d8|banana|stop"
import kotlin.random.Random

fun main() {
    val random = Random(7)
    while (true) {
        print("Roll what? ")
        val typed = readln().trim().lowercase()
        if (typed == "stop") break

        val match = Regex("([1-9])d([1-9]\\d?)").matchEntire(typed)
        if (match == null) {
            println("Write it like 2d6.")
            continue
        }
        val (count, sides) = match.destructured
        val rolls = List(count.toInt()) {
            random.nextInt(1, sides.toInt() + 1)
        }
        println("${rolls.joinToString(" + ")} = ${rolls.sum()}")
    }
    println("Good game!")
}
```

```output
Roll what? 3 + 6 = 9
Roll what? 5 + 3 + 3 = 11
Roll what? Write it like 2d6.
Roll what? Good game!
```

Take it from the top. `Random(7)` makes a generator with a fixed start, so the page and your screen agree. Write `Random` without the brackets and the 7, and the dice are honest again.

`Regex` describes how the text must look: a digit, the letter d, one or two digits. The parts in round brackets are remembered, and `val (count, sides)` takes them out. If the text doesn’t fit, the result is `null`, which means “nothing”. `List(n) { ... }` makes a list by running the block `n` times. The end of `nextInt` isn’t included, hence the `+ 1`.

### Practice

1. How many times does `for (i in 1..<10 step 4)` run, and with which values?
2. Print the numbers from 1 to 20, but `die` for multiples of 3, `cup` for multiples of 5, and `diecup` for both.
3. Extend the dice roller so that `2d6+3` adds 3 to the sum. The pattern gets an optional part: `(?:\\+(\\d+))?`. For text without it, the third part is an empty string.
4. Write the café’s own guessing game: the program picks 1 to 100, the player guesses, and it answers “higher” or “lower”.
5. `val tip = when (people) { 1 -> "a puzzle"; 2 -> "a duel" }` doesn’t compile. Why does Kotlin care?

## Lists, sets and maps

```kotlin run
fun main() {
    val shelf = listOf("Harbour", "Moths", "Nine Kings")
    println(shelf[0])
    println(shelf.size)
    for (game in shelf) print("$game; ")
    println()
    for ((i, game) in shelf.withIndex()) println("${i + 1}. $game")

    val wanted = mutableListOf("Moths")
    wanted.add("Salt Road")
    wanted += "Harbour"
    wanted.remove("Moths")
    println(wanted)
}
```

```output
Harbour
3
Harbour; Moths; Nine Kings;
1. Harbour
2. Moths
3. Nine Kings
[Salt Road, Harbour]
```

Positions start at 0. `listOf` makes a list you can only read. `mutableListOf` makes one that can change. As with `val` and `var`, take the quiet one until you need the other.

They are two separate questions, and mixing them up confuses everyone once. `val wanted` means that the name always refers to the same list. The list itself can still grow.

```kotlin run fail
fun main() {
    val shelf = listOf("Harbour", "Moths")
    println(shelf[2])
}
```

```output
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 2 out of bounds for length 2
	at java.base/java.util.Arrays$ArrayList.get(Arrays.java:4225)
	at MainKt.main(main.kt:3)
	at MainKt.main(main.kt)
```

Three lines down you find `MainKt.main(main.kt:3)`: the third line of your file. If you aren’t sure that a position exists, `shelf.getOrNull(2)` gives `null` and doesn’t crash.

### Look things up

```kotlin run
fun main() {
    val minutes = mutableMapOf("Harbour" to 90, "Moths" to 25)
    minutes["Salt Road"] = 120
    minutes["Moths"] = 30

    println(minutes["Moths"])
    println(minutes["Chess"])
    println(minutes.getOrDefault("Chess", 0))
    for ((game, time) in minutes) println("$game: $time")

    val played = setOf("Moths", "Harbour", "Moths")
    println("${played.size} ${"Harbour" in played}")
}
```

```output
30
null
0
Harbour: 90
Moths: 30
Salt Road: 120
2 true
```

A **map** finds a value by its key, and `to` makes a pair of the two. A missing key gives `null`. A **set** holds each thing once. `in` asks whether something is there, and works for lists, sets, maps and ranges.

### Questions about a list

This is where Kotlin starts to pay off.

```kotlin run
fun main() {
    val minutes = listOf(90, 25, 120, 45, 60)

    println(minutes.filter { it <= 60 })
    println(minutes.map { it / 60.0 })
    println(minutes.sorted())
    println(minutes.sum() to minutes.average())
    println(minutes.count { it > 60 })
    println(minutes.any { it > 100 })
    println(minutes.maxOrNull())
}
```

```output
[25, 45, 60]
[1.5, 0.4166666666666667, 2.0, 0.75, 1.0]
[25, 45, 60, 90, 120]
(340, 68.0)
2
true
120
```

The block in curly brackets is a small function that runs once for each item, and `it` is the item. `filter` keeps those for which the answer is yes. `map` turns each into something new. Neither touches the original.

`maxOrNull` says in its name what happens with an empty list: there is no largest, so it gives `null`. The plain `max()` throws an exception.

### Practice

1. `val a = mutableListOf(1, 2); val b = a; b.add(3)`. What is in `a`? How do you get a real copy?
2. From `listOf("Harbour", "Moths", "Nine Kings", "Go")`, print the names with more than four letters, in small letters, sorted.
3. The guest book says `"moths harbour moths go moths"`. Count how often each game was played. `split(" ")` gives a list.
4. Two friends own `setOf("Go", "Moths")` and `setOf("Moths", "Salt Road")`. Print what both have, and everything they have together. Look at `intersect` and `union`.

## Functions

```kotlin run
fun price(people: Int, hours: Int = 2,
          member: Boolean = false): Double {
    val full = people * hours * 1.5
    return if (member) full * 0.9 else full
}

fun euros(amount: Double) = "€%.2f".format(amount)

fun main() {
    println(euros(price(4)))
    println(euros(price(4, 3)))
    println(euros(price(people = 4, member = true)))
}
```

```output
€12.00
€18.00
€10.80
```

Each parameter has a type after its name, and the type of the result comes after the brackets. `hours: Int = 2` has a **default**, used when you leave it out. You can name the arguments in a call, which lets you skip some and saves readers from guessing what a lonely `true` means.

`euros` is the short form. When a function is one expression, `=` replaces the brackets and the `return`, and Kotlin works out the type.

### Functions as arguments

```kotlin run
fun score(rolls: List<Int>, rule: (Int) -> Int): Int {
    var sum = 0
    for (r in rolls) sum += rule(r)
    return sum
}

fun main() {
    val rolls = listOf(6, 2, 6, 1)

    println(score(rolls) { it })
    println(score(rolls) { if (it == 6) 10 else it })
    println(score(rolls, { roll -> roll * 2 }))

    val double = { n: Int -> n * 2 }
    println(double(21))
}
```

```output
15
23
30
42
```

The type `(Int) -> Int` is a function that takes an `Int` and gives one back. A function written on the spot in curly brackets is a **lambda**. Its last expression is its result, with no `return`. If it is the last argument, it may stand outside the round brackets, and that is why `filter { ... }` and `repeat(2) { ... }` look the way they do. You have been calling ordinary functions all along.

With one parameter you can use `it`. As soon as lambdas sit inside each other, name the parameter, or nobody knows whose `it` it is.

### Add a function to a type

```kotlin run
fun Int.asTime(): String = "${this / 60} h ${this % 60} min"

fun List<Int>.middle(): Int = sorted()[size / 2]

fun String.initials() =
    split(" ").filter { it.isNotEmpty() }.map { it[0] }.joinToString("")

fun main() {
    println(200.asTime())
    println(listOf(90, 25, 120, 45, 60).middle())
    println("Nine Kings".initials())
}
```

```output
3 h 20 min
60
NK
```

An **extension function** is called as if it belonged to the type, although you wrote it. `this` is the value in front of the dot. `Int` itself isn’t changed. The function is yours, and in another package it must be imported. Much of what you use every day on lists and texts is made this way.

### Practice

1. Write `fun isWeekend(day: String): Boolean` in one line.
2. What does `price(3, member = true, hours = 1)` give? May the order be mixed like that?
3. Write `fun String.isPalindrome()`, which ignores spaces and capitals. Try it with `"Never odd or even"`.
4. Write `fun <T> List<T>.second(): T?`, which gives the second item or `null`. `T` stands for whatever type the list holds.
5. `fun twice(action: () -> Unit)` should call `action` two times. Write it and use it. `Unit` means that no useful value comes back.

## Values that may be missing

A guest asks for the owner’s rating of a game. Some games have none yet. In many languages this is where programs crash. Kotlin wants to know in advance.

```kotlin run fail
fun main() {
    val ratings = mapOf("Harbour" to 8, "Moths" to 6)
    val r = ratings["Salt Road"]
    println(r + 1)
}
```

```output
main.kt:4:15: error: unsafe operator call on receiver of nullable type 'Int?'. Consider using a safe call '?.' or non-null asserted call '!!.'.
    println(r + 1)
              ^
```

The program never started. A map may not have the key, so `r` has the type `Int?`. The question mark means “an `Int`, or `null`”. You can’t calculate with a perhaps, and you must first say what happens when there is nothing.

```kotlin run
fun main() {
    val ratings = mapOf("Harbour" to 8, "Moths" to 6)

    for (game in listOf("Harbour", "Salt Road")) {
        val r = ratings[game]
        if (r != null) {
            println("$game: ${r + 1} out of 11")
        } else {
            println("$game: nobody has dared")
        }
        println(ratings[game] ?: 0)
    }
}
```

```output
Harbour: 9 out of 11
8
Salt Road: nobody has dared
0
```

Inside the `if`, Kotlin knows that `r` isn’t `null` and treats it as a plain `Int`. This is called a **smart cast**. It fails for a `var` property of an object, such as `table.guest`, because something else might change it in between. Copy that into a `val` first. The `?:` gives the left side unless it is `null`, and otherwise the right side. It is named the Elvis operator. Tilt your head and look at the hair.

### Only if it’s there

```kotlin run
class Player(val name: String, val email: String?)

fun main() {
    val ana = Player("Ana", "ana@example.com")
    val tom = Player("Tom", null)

    for (p in listOf(ana, tom)) {
        println(p.email?.length)
        p.email?.let { println("Write to $it") }
        val domain = p.email?.substringAfter("@") ?: "no address"
        println(domain)
    }
}
```

```output
15
Write to ana@example.com
example.com
null
no address
```

`?.` calls something only if there is a value, and gives `null` otherwise. You can chain several of them and end with one `?:`. `?.let { }` runs a block only when there is something to work on.

`val name: String` without a question mark can never be `null`, and you never have to check it. Most of your types should look like that. The question mark belongs where a gap is a normal thing, such as a phone number.

### The two exclamation marks

`p.email!!` tells the compiler that you know better. If you’re wrong, the program stops with a `NullPointerException`, at the worst moment and in front of a guest. When the editor offers `!!` as a quick repair, ask what the user should see if the value is missing, and write that.

Another way out is to leave the function early:

```kotlin run in="four|4"
fun askPeople(): Int {
    while (true) {
        print("How many? ")
        val n = readln().toIntOrNull()
        if (n == null || n < 1) {
            println("A number, please.")
            continue
        }
        return n
    }
}

fun main() {
    println("Table for ${askPeople()}")
}
```

```output
How many? A number, please.
How many? Table for 4
```

`toIntOrNull` is the promised kinder way to read a number. Below the `if`, Kotlin has understood that `n` can’t be `null` any more.

### Practice

1. Which of these compile? `val a: String = null`, `val b: String? = null`, `fun size(c: String?) = c.length`.
2. What does `null ?: "a" ?: "b"` give? And `(null as String?)?.length ?: -1`?
3. Shorten: `if (name != null) { println(name.trim()) } else { println("guest") }`.
4. `fun longest(names: List<String?>): String?` should ignore missing names and return the longest, or `null` for an empty list. `filterNotNull` and `maxByOrNull` help.
5. A friend’s app contains 40 times `!!`. She says that it has never crashed. What would you ask her?

## Classes

```kotlin run
class Table(val number: Int, private val seats: Int) {
    private val guests = mutableListOf<String>()

    val free: Int
        get() = seats - guests.size

    fun sit(name: String): Boolean {
        if (free == 0) return false
        guests.add(name)
        return true
    }

    override fun toString() = "Table $number: $guests"
}

fun main() {
    val table = Table(number = 4, seats = 2)
    for (name in listOf("Ana", "Tom", "Priya")) {
        if (!table.sit(name)) println("No seat for $name")
    }
    println(table)
    println(table.free)
}
```

```output
No seat for Priya
Table 4: [Ana, Tom]
0
```

A **class** is a plan and `Table(4, 2)` makes an **object** from it. There is no `new`. The brackets behind the name are the constructor, and `val` or `var` in them turns a parameter into a **property** of the object at once.

`free` is a property that is calculated each time someone asks. It can’t get out of step with the list, because there is nothing to update. `private` keeps the list inside. The only way to a seat is through `sit`, and `sit` counts.

### Data classes

```kotlin run
data class Game(val name: String, val minutes: Int, val rating: Int?)

fun main() {
    val a = Game("Moths", 25, 6)
    val b = Game("Moths", 25, 6)
    val better = a.copy(rating = 7)

    println(a == b)
    println(better)
    val (name, minutes) = better
    println("$name, $minutes minutes")

    val shelf = listOf(Game("Harbour", 90, 8), better)
    println(shelf.sortedBy { it.minutes }.map { it.name })
}
```

```output
true
Game(name=Moths, minutes=25, rating=7)
Moths, 25 minutes
[Moths, Harbour]
```

`data` in front gives a class what plain data needs: a readable text, an `==` that compares contents, `copy` for a changed twin, and the taking apart in `val (name, minutes)`. Use it when the class is its data. The `Table` above is no such thing, since two tables with the same guests are still two tables.

### Interfaces

```kotlin run
interface Playable {
    val minutes: Int
    fun fits(evening: Int) = minutes <= evening
}

class BoardGame(override val minutes: Int) : Playable

class Tournament(private val rounds: List<Playable>) : Playable {
    override val minutes get() = rounds.sumOf { it.minutes }
}

fun main() {
    val cup = Tournament(listOf(BoardGame(45), BoardGame(90)))
    println(cup.minutes)
    println(cup.fits(120))
}
```

```output
135
false
```

An **interface** says what something can do, and may bring ready-made functions along. A tournament is made of things to play and is itself something to play. The last class doesn’t care whether its rounds are games or smaller tournaments.

Classes in Kotlin are closed. Nobody can build on them with inheritance unless you write `open class`. Few classes need it.

### One of a kind

```kotlin run
object Till {
    private var cents = 0
    fun take(amount: Int) { cents += amount }
    fun show() = "%.2f".format(cents / 100.0)
}

class Voucher private constructor(val code: String) {
    companion object {
        private var made = 0
        fun next() = Voucher("DIE-${++made}")
    }
}

fun main() {
    Till.take(1250)
    println(Till.show())
    Voucher.next()
    println(Voucher.next().code)
}
```

```output
12.50
DIE-2
```

`object` makes a class and its only object in one go. A `companion object` holds what belongs to the class and not to one of its objects, the job that `static` does in Java. Go easy on both. Anything can change `Till` from anywhere, and that is hard to test.

### Practice

1. What does `println(Player("Ana", null))` print for the ordinary class `Player` from the last chapter? What changes with `data`?
2. Give `Table` a function `leave(name: String)` that says whether the person was sitting there. `remove` on a list already returns that.
3. `val moths = Game("Moths", 25, 6); moths.minutes = 30` doesn’t compile. Give two ways forward and say which you prefer.
4. Write a `class Score` with `add(points: Int)` and a property `best`, the highest single result so far, or `null` when there is none.
5. Make a class `Solo` that is `Playable` and takes half the minutes of another `Playable`.

## Enums and sealed types

A table is free, taken by someone since a certain time, or broken. The three states carry different information. Kotlin can say that.

```kotlin run
enum class Size(val seats: Int) { SMALL(2), MEDIUM(4), LARGE(8) }

sealed interface State {
    data object Free : State
    data class Taken(val by: String, val since: Int) : State
    data class Broken(val what: String) : State
}

fun sign(s: State, now: Int): String = when (s) {
    State.Free -> "Please sit down"
    is State.Taken if now - s.since > 180 -> "Ask ${s.by} gently"
    is State.Taken -> "${s.by}, since ${now - s.since} min"
    is State.Broken -> "Out of order: ${s.what}"
}

fun main() {
    println(Size.entries.first { it.seats >= 3 })
    println(sign(State.Free, 1200))
    println(sign(State.Taken("Ana", 1000), 1200))
    println(sign(State.Taken("Tom", 1150), 1200))
    println(sign(State.Broken("one leg"), 1200))
}
```

```output
MEDIUM
Please sit down
Ask Ana gently
Tom, since 50 min
Out of order: one leg
```

An **enum** is a fixed set of values that all have the same shape. A **sealed** type is a fixed set of *kinds*, and each kind has its own properties. `is` asks for the kind, and after the arrow Kotlin knows it, so `s.by` is allowed there and only there. The extra `if` is a guard (Kotlin 2.2 and newer).

There is no `else`, and please don’t add one. Suppose the café starts taking reservations:

```kotlin run fail
sealed interface State {
    data object Free : State
    data class Taken(val by: String) : State
    data class Reserved(val by: String, val from: Int) : State
}

fun sign(s: State): String = when (s) {
    State.Free -> "Please sit down"
    is State.Taken -> s.by
}

fun main() = println(sign(State.Free))
```

```output
main.kt:7:30: error: 'when' expression must be exhaustive. Add the 'is Reserved' branch or an 'else' branch.
fun sign(s: State): String = when (s) {
                             ^^^^
```

The compiler points at every `when` in the program that has not heard about reservations. An `else` would have covered it up. On a phone, the usual use is a screen that is loading, showing a list, or showing an error, one kind for each.

### Practice

1. Why is `Taken` a data class and `Free` a `data object`?
2. Write a sealed interface `Shape` with `Circle(r)` and `Rect(w, h)`, and a function for the area. `Math.PI` helps.
3. The first version of the café’s program had `class Table(val free: Boolean, val by: String?, val brokenWhat: String?)`. Name two nonsense states that it allows.
4. Write `enum class Suit` with four suits and a property `red`. Print all red ones.

## Shorter, and still clear

After closing time Priya adds up the evening. She has a list of games played and wants several answers from it.

```kotlin run
data class Play(val game: String, val people: Int, val minutes: Int)

fun main() {
    val evening = listOf(
        Play("Moths", 4, 25), Play("Harbour", 5, 95),
        Play("Moths", 2, 30), Play("Go", 2, 60),
    )

    val times = evening.groupingBy { it.game }.eachCount()
    println(times)

    val minutes = evening.groupBy { it.game }
        .mapValues { (_, plays) -> plays.sumOf { it.minutes } }
    println(minutes)

    val (short, long) = evening.partition { it.minutes <= 30 }
    println("${short.size} short, ${long.size} long")

    evening.sortedWith(compareByDescending<Play> { it.people }
        .thenBy { it.minutes })
        .take(2)
        .forEach { println("${it.game} with ${it.people}") }
}
```

```output
{Moths=2, Harbour=1, Go=1}
{Moths=55, Harbour=95, Go=60}
2 short, 2 long
Harbour with 5
Moths with 4
```

`groupBy` makes a map from the thing you group by to a list of items. `partition` cuts a list in two by a yes-or-no question. `sortedWith` takes a rule, and `thenBy` settles a draw. Write such a chain with one step on each line, and read it like a recipe. When a chain needs a comment to be understood, give the middle result a name.

### Let, apply, also

Three small functions appear everywhere in Kotlin code, and they are easy to mix up.

```kotlin run
class Poster {
    var title = ""
    var size = 0
}

fun main() {
    val poster = Poster().apply {
        title = "Tournament"
        size = 3
    }
    println("${poster.title}, A${poster.size}")

    val letters = "  Nine Kings ".trim().let { it.length + 1 }
    println(letters)

    val winner = listOf("Tom", "Ana").sorted()
        .also { println("Asked: $it") }
        .first()
    println(winner)
}
```

```output
Tournament, A3
11
Asked: [Ana, Tom]
Ana
```

| Function | Inside | Gives back |
| --- | --- | --- |
| `x.let { }` | `it` | The block’s result |
| `x.apply { }` | `this` | `x` itself |
| `x.also { }` | `it` | `x` itself |
| `x.run { }` | `this` | The block’s result |

Use `apply` to set something up, `also` to look at a value in passing, and `?.let` for something that may be missing. If you find one inside another, go back to ordinary lines.

### Practice

1. From the evening above, make a map from each game to the highest number of people who played it.
2. What does this print? `println(listOf(3, 1, 2).also { it.sorted() })`
3. Write the guest list of a tournament in pairs. `listOf("Ana", "Tom", "Priya", "Lu").chunked(2)` gives small lists. Print them as `Ana - Tom`.
4. Rewrite with `let`: `val e = p.email; if (e != null) println(e.lowercase())`. Which one do you find clearer?

## Errors, files and tests

```kotlin run
class Reservation(val name: String, val people: Int) {
    init {
        require(people in 1..12) { "No table for $people" }
    }
}

fun main() {
    try {
        println(Reservation("Ana", 4).name)
        println(Reservation("The choir", 40).name)
    } catch (e: IllegalArgumentException) {
        println("Sorry. ${e.message}")
    } finally {
        println("Next, please")
    }

    val n = try { "4x".toInt() } catch (e: NumberFormatException) { 0 }
    println(n)
}
```

```output
Ana
Sorry. No table for 40
Next, please
0
```

`init` runs when the object is made. `require` throws an `IllegalArgumentException` if its condition is false. Its sister `check` throws an `IllegalStateException`, for “not now”. An exception leaves the `try` block at once and goes to the `catch` that fits. `finally` runs in any case.

Like `if`, `try` has a value. For numbers `toIntOrNull` is still shorter. In Kotlin, use `null` for “there is none” and exceptions for “something is broken”. Unlike Java, Kotlin never forces you to catch anything, so nothing reminds you that a file may be missing.

### Files

```kotlin run
import java.io.File

fun main() {
    val file = File("plays.csv")
    file.writeText("game,people\nMoths,4\nHarbour,5\n")
    file.appendText("Go,two\n")

    val people = file.readLines().drop(1).sumOf { line ->
        val (game, count) = line.split(",")
        count.toIntOrNull() ?: 0.also { println("Check $game") }
    }
    println(people)
    println(File("palys.csv").exists())

    file.bufferedWriter().use { out ->
        repeat(3) { out.write("${it + 1}\n") }
    }
    println(file.readText().length)
}
```

```output
Check Go
9
false
6
```

`File` is Java’s, and Kotlin has added `readLines`, `writeText` and the rest as extension functions. `writeText` replaces what was there. `use` closes the file after the block, whatever happens inside. For large files there is `file.forEachLine { }`, which holds one line at a time.

On a phone you work with other tools, because an app may only touch its own corner of the storage. The next chapters come back to that.

### Tests

A test is a function that calls your code and complains if the answer is wrong. In a Kotlin project that IntelliJ makes with Gradle, tests live in `src/test/kotlin`. Android Studio puts them in `app/src/test/java`, even though they are Kotlin, and its template imports `org.junit.Test` and `org.junit.Assert.*` in place of `kotlin.test` (last checked: 2026-12-30). A test looks like this:

```kotlin
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith

class ReservationTest {
    @Test
    fun `keeps the name`() {
        assertEquals("Ana", Reservation("Ana", 4).name)
    }

    @Test
    fun `refuses a choir`() {
        assertFailsWith<IllegalArgumentException> {
            Reservation("The choir", 40)
        }
    }
}
```

The backticks allow spaces in a function’s name, so a failing test reads like a sentence. A green arrow in the editor runs them. Test the rules of your program, such as prices and limits, and leave the drawing of screens for later.

### Practice

1. What does `"4x".toIntOrNull() ?: throw IllegalArgumentException("4x")` do? Where might that be useful?
2. Print a table: read `plays.csv` from the example and print each game with its number of players, lined up. `padEnd(10)` fills a text with spaces.
3. Write the tests for `Int.asTime()` that you think are needed. Which numbers are worth trying?
4. Someone wraps the whole `main` in `try { ... } catch (e: Exception) { }`. What will the next bug report look like?

## Waiting without freezing

A phone app has one thread that draws the screen and reacts to fingers. If it waits two seconds for a server, the app is frozen for two seconds. Kotlin’s answer is the **coroutine**, a piece of work that can pause and let others go on.

The words live in a library, `kotlinx-coroutines-core`. Android projects usually have it. In a plain IntelliJ project with Gradle, add it to `dependencies`, with the version that kotlinlang.org shows. The playground has it already.

```kotlin run
import kotlinx.coroutines.*

suspend fun ask(shop: String, ms: Long): Int {
    delay(ms)
    println("$shop answered")
    return shop.length
}

fun main() = runBlocking {
    launch {
        repeat(3) {
            println("tick")
            delay(100)
        }
    }
    val stock = ask("Meeple & Co", 250)
    println("In stock: $stock")
}
```

```output
tick
tick
tick
Meeple & Co answered
In stock: 11
```

`suspend` marks a function that may pause. `delay` pauses without blocking anything, unlike Java’s `Thread.sleep`. `launch` starts a coroutine that runs alongside, and here it ticks while the other waits. `runBlocking` connects this world with an ordinary `main`: it starts the first coroutine and holds the program until all are finished. In an app you won’t need it, because Android brings its own places to launch from.

A `suspend` function can only be called from another one, or from a coroutine. If you forget, the message says so clearly.

### Two questions at once

```kotlin run
import kotlinx.coroutines.*
import kotlin.system.measureTimeMillis

suspend fun price(shop: String): Int {
    delay(200)
    return if (shop == "Meeple & Co") 34 else 31
}

fun main() = runBlocking {
    val slow = measureTimeMillis {
        println(minOf(price("Meeple & Co"), price("Pawn Shop")))
    }
    val fast = measureTimeMillis {
        val a = async { price("Meeple & Co") }
        val b = async { price("Pawn Shop") }
        println(minOf(a.await(), b.await()))
    }
    println("Faster: ${fast < slow}")
}
```

```output
31
31
Faster: true
```

Suspend functions run one after the other unless you say otherwise. That makes them read like normal code. `async` starts one that will deliver a result, and `await` waits for it. If both don’t depend on each other, start both and then wait.

### When it takes too long, or fails

```kotlin run
import kotlinx.coroutines.*

suspend fun stock(shop: String): String {
    delay(if (shop == "Attic") 5000 else 50)
    if (shop == "Pawn Shop") throw IllegalStateException("closed")
    return "$shop has it"
}

fun main() = runBlocking {
    for (shop in listOf("Meeple & Co", "Attic", "Pawn Shop")) {
        val answer = try {
            withTimeoutOrNull(300) { stock(shop) } ?: "$shop is slow"
        } catch (e: IllegalStateException) {
            "$shop: ${e.message}"
        }
        println(answer)
    }

    val job = launch {
        try {
            delay(10_000)
        } finally {
            println("Tidied up")
        }
    }
    delay(50)
    job.cancel()
    job.join()
}
```

```output
Meeple & Co has it
Attic is slow
Pawn Shop: closed
Tidied up
```

Inside one coroutine, exceptions work as they do everywhere else. A `try` around `launch { }` catches nothing from inside it, though. Put the `try` in the block. `withTimeoutOrNull` stops the work after a time and gives `null`. `cancel` asks a coroutine to stop, and it does so at its next pause.

A coroutine always belongs to a **scope**, here that of `runBlocking`. When the scope ends, its coroutines are cancelled or waited for. On Android, a screen has a scope. The guest closes the screen, and the download that nobody needs any more stops too.

Cancelling travels as an exception of its own, a `CancellationException`. So don’t catch every `Exception` around a pause without passing that one on, or your coroutine becomes hard to stop.

### Values over time

```kotlin run
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun countdown(from: Int): Flow<Int> = flow {
    for (n in from downTo 1) {
        emit(n)
        delay(20)
    }
}

fun main() = runBlocking {
    countdown(5)
        .filter { it != 4 }
        .map { "$it..." }
        .collect { println(it) }
    println("Game over")
}
```

```output
5...
3...
2...
1...
Game over
```

A `suspend` function gives one answer. A **flow** gives many, one after another, and you handle them with the same `map` and `filter` as a list. Nothing happens until someone calls `collect`. Apps use flows for values that keep changing, such as the notes in a database.

### Practice

1. In which order does this print? `launch { println("A") }`, then `println("B")`, both inside `runBlocking`.
2. Ask five shops at once with `map { async { ... } }` and collect the answers with `awaitAll()`.
3. Someone writes `Thread.sleep(2000)` in a coroutine on the drawing thread of an app. What does the user see?
4. Write a `suspend fun retry(times: Int, block: suspend () -> Int): Int?`, which tries again after an `IllegalStateException` and gives `null` in the end.

## From here to a phone

You now know the language that new Android apps are written in. An app adds a way to describe screens, a place to keep data, and a good deal of patience while Android Studio starts.

### A screen

Screens are written with **Jetpack Compose**. A screen is a function that says what should be visible.

```kotlin
@Composable
fun DiceScreen() {
    var rolled by remember { mutableIntStateOf(1) }

    Column(Modifier.padding(24.dp)) {
        Text("You rolled $rolled")
        Button(onClick = { rolled = Random.nextInt(1, 7) }) {
            Text("Roll")
        }
    }
}
```

This is the dice roller again, now as an app. To run it, make a new project in Android Studio with the template Empty Activity, put the function into `MainActivity.kt`, and call it where the template calls its `Greeting`. Android Studio adds the imports when you press Alt and Enter (Option and Enter on a Mac) on a red name. A phone on the screen, the emulator, comes with it, or you connect your own by cable.

You never write “change the text to 5”. The text is described with `rolled` in it. `mutableIntStateOf` makes a value that Compose watches, and when it changes, Compose runs the function again. That is called **state**. `remember` keeps it from one run to the next, and `by` lets you use it like an ordinary variable. Turning the phone makes a new screen, and then `rolled` is 1 again, unless you write `rememberSaveable`.

### Where things belong

Put rules and data in ordinary Kotlin classes, like those in the next chapter. Between them and the screen stands a **ViewModel**, a class that holds the state and survives turning the phone. Screens show the state and report taps. Google’s guide to app architecture describes this in detail. Skim it now, and read it properly once your app has a third screen.

```kotlin
class NotesViewModel(private val store: NoteStore) : ViewModel() {
    val notes = store.all()
        .stateIn(viewModelScope, SharingStarted.Lazily, emptyList())

    fun add(text: String) {
        viewModelScope.launch { store.add(text) }
    }
}
```

`all()` returns a flow, `add` is a suspend function, and `viewModelScope` is a scope that ends when the ViewModel does: when the user leaves the screen for good, and not when they turn the phone. A ViewModel that needs something handed over, like `store` here, is made by a small **factory** that you write. Google’s guide shows how.

To remember data, apps use **Room**, a library around a small database on the phone. You describe a table as a data class and the questions as an interface:

```kotlin
@Entity
data class Note(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val text: String,
)

@Dao
interface NoteDao {
    @Query("SELECT * FROM Note ORDER BY id")
    fun all(): Flow<List<Note>>

    @Insert
    suspend fun add(note: Note)
}
```

A third class, marked `@Database`, ties the two together. Room writes the code behind it and checks your SQL while it builds. Since Room 3.0 its imports begin with `androidx.room3`, and older lessons have `androidx.room` (last checked: 2026-12-30). The part of this book on SQL explains the question inside the quotes.

### Into the store

Test the rules on your computer, and the app on a real phone, best on an old and slow one. To publish, you need a developer account at Google Play, a signed app bundle (Android Studio makes one under Build), pictures, and honest answers about the data you collect. A personal account made after 13 November 2023 must run a closed test first, with at least 12 testers who stay in it for 14 days without a break. Only then can you apply to publish for everyone (last checked: 2026-12-30). Read the current rules before you promise anyone a date.

### Other places

On servers, Kotlin runs wherever Java runs. Ktor is a library made for it, and Spring Boot supports it fully. With Kotlin Multiplatform the rules of an app can be shared between Android and iPhone. That is worth a look after your first finished app. For games there are better-known roads, C# with Unity or Godot’s own language, though libGDX works from Kotlin.

### Practice

1. In `DiceScreen`, what would happen without `remember`?
2. Change the screen on paper so that it rolls two dice and shows the sum. How many pieces of state do you need?
3. Which of these belong in a screen, which in a ViewModel, which in an ordinary class: the colour of a button, the rule that a note can’t be empty, the list of notes on show?
4. Why is `all()` in `NoteDao` not marked `suspend`, while `add` is?

## Project: notes that remember

The café keeps a notebook under the counter: lost pieces, who borrowed what, the name of the plumber. This project is that notebook. It runs in the terminal, and its inside could move into a phone app without changes.

### Step 1: what a note is, and what one can do

Someone types `add Dice 3 is missing #broken`, `find dice`, `done 2` or `list`. First turn the text into something with a type.

```kotlin run
sealed interface Command {
    data class Add(val text: String, val tags: Set<String>) : Command
    data class Find(val word: String) : Command
    data class Done(val id: Int) : Command
    data object ShowAll : Command
    data class Unknown(val why: String) : Command
}

fun parse(line: String): Command {
    val word = line.trim().substringBefore(" ")
    val rest = line.trim().substringAfter(" ", "").trim()
    return when (word) {
        "add" if rest.isEmpty() -> Command.Unknown("add what?")
        "add" -> {
            val (tags, words) = rest.split(" ")
                .partition { it.startsWith("#") }
            Command.Add(words.joinToString(" "),
                tags.map { it.drop(1) }.toSet())
        }
        "find" -> Command.Find(rest)
        "done" -> rest.toIntOrNull()?.let { Command.Done(it) }
            ?: Command.Unknown("done needs a number")
        "list" -> Command.ShowAll
        else -> Command.Unknown("no command '$word'")
    }
}

fun main() {
    println(parse("add Dice 3 is missing #broken"))
    println(parse("done two"))
    println(parse("dance"))
}
```

```output
Add(text=Dice 3 is missing, tags=[broken])
Unknown(why=done needs a number)
Unknown(why=no command 'dance')
```

Everything a user can type ends up as one of five kinds. A mistake is a kind too, and no exception is needed for it. You can test `parse` without a file or a keyboard.

### Step 2: the notebook, and the file

The whole program adds a `Notebook` that keeps the notes, saves after each change, and reads them again at the start. Each note is one line in the file: number, done or not, tags and text, with a tab between them.

```kotlin run
import java.io.File

sealed interface Command {
    data class Add(val text: String, val tags: Set<String>) : Command
    data class Find(val word: String) : Command
    data class Done(val id: Int) : Command
    data object ShowAll : Command
    data class Unknown(val why: String) : Command
}

fun parse(line: String): Command {
    val word = line.trim().substringBefore(" ")
    val rest = line.trim().substringAfter(" ", "").trim()
    return when (word) {
        "add" if rest.isEmpty() -> Command.Unknown("add what?")
        "add" -> {
            val (tags, words) = rest.split(" ")
                .partition { it.startsWith("#") }
            Command.Add(words.joinToString(" "),
                tags.map { it.drop(1) }.toSet())
        }
        "find" -> Command.Find(rest)
        "done" -> rest.toIntOrNull()?.let { Command.Done(it) }
            ?: Command.Unknown("done needs a number")
        "list" -> Command.ShowAll
        else -> Command.Unknown("no command '$word'")
    }
}

data class Note(val id: Int, val done: Boolean,
                val tags: Set<String>, val text: String) {
    fun show() = "$id. ${if (done) "[x]" else "[ ]"} $text" +
        tags.joinToString("") { " #$it" }

    fun toLine() = "$id\t$done\t${tags.joinToString(",")}\t$text"
}

fun noteFrom(line: String): Note? {
    val p = line.split("\t")
    val id = p[0].toIntOrNull()
    if (p.size != 4 || id == null) return null
    val tags = p[2].split(",").filter { it.isNotEmpty() }.toSet()
    return Note(id, p[1] == "true", tags, p[3])
}

class Notebook(private val file: File) {
    private var notes = load()

    private fun load(): List<Note> =
        if (file.exists()) file.readLines().mapNotNull(::noteFrom)
        else emptyList()

    private fun save(changed: List<Note>) {
        file.writeText(changed.joinToString("\n") { it.toLine() })
        notes = changed
    }

    fun run(command: Command): String = when (command) {
        is Command.Add -> {
            val id = (notes.maxOfOrNull { it.id } ?: 0) + 1
            save(notes + Note(id, false, command.tags, command.text))
            "Saved as $id"
        }
        is Command.Done -> {
            if (notes.none { it.id == command.id }) "No such note"
            else {
                save(notes.map {
                    if (it.id == command.id) it.copy(done = true)
                    else it
                })
                "Done: ${command.id}"
            }
        }
        is Command.Find -> show(notes.filter {
            it.text.contains(command.word, ignoreCase = true)
        })
        Command.ShowAll -> show(notes)
        is Command.Unknown -> "Sorry, ${command.why}"
    }

    private fun show(some: List<Note>) =
        if (some.isEmpty()) "Nothing"
        else some.joinToString("\n") { it.show() }
}

fun main() {
    val file = File("notes.txt")
    val evening = Notebook(file)
    for (line in listOf("add Dice 3 is missing #broken",
        "add Tom borrowed Moths", "done 2", "done 9", "find dice")) {
        println("> $line")
        println(evening.run(parse(line)))
    }
    println("--- next morning")
    val morning = Notebook(file)
    println(morning.run(parse("add Call the plumber")))
    println(morning.run(parse("list")))
}
```

```output
> add Dice 3 is missing #broken
Saved as 1
> add Tom borrowed Moths
Saved as 2
> done 2
Done: 2
> done 9
No such note
> find dice
1. [ ] Dice 3 is missing #broken
--- next morning
Saved as 3
1. [ ] Dice 3 is missing #broken
2. [x] Tom borrowed Moths
3. [ ] Call the plumber
```

The second notebook in `main` plays the next morning. It opens the same file and finds what was written, and the new note got number 3 and not a number that was used before.

Look at `run`. It takes a command and returns a text, and never prints. `main` prints. On a phone, a ViewModel would call `run` and a screen would show the result. `Notebook` holds its notes in a `private` list and gives out only results, so nobody can add a note without it being saved.

`private var notes = load()` starts with whatever `load` returns, and each change replaces the list with a new one. No note is ever altered in place, only copied with a difference.

To use it for real, replace the lines in `main` by a loop:

```kotlin
fun main() {
    val book = Notebook(File("notes.txt"))
    while (true) {
        print("> ")
        val line = readlnOrNull() ?: break
        if (line == "quit") break
        println(book.run(parse(line)))
    }
}
```

### Where to take it

Add `tag broken`, which lists the notes with one tag. Add a date with `java.time.LocalDate.now()`. Then make the app: a list, a text field and a button, first with a `Notebook` in the ViewModel, then with Room in its place. The commands and their rules can stay.

### Practice

1. A note contains a tab. What happens the next morning? Repair it.
2. Add the command `undo`, which brings back the state before the last change. The notes are never altered in place. How does that help?
3. What does `find DICE` find? Answer from the code before you try it.
4. `save` writes the whole file each time. When does that become a problem, and what would you do then?

## Quick reference

### Values and choices

| Write | Means |
| --- | --- |
| `val x = 5`, `var y = 5` | Fixed, may change |
| `"$x and ${x + 1}"` | Values inside text |
| `s.toIntOrNull()` | Number, or `null` |
| `if (a) b else c` | Has a value |
| `when (x) { 1, 2 -> a; in 3..9 -> b; else -> c }` | First that fits |
| `for (i in 0..<n)`, `repeat(n) { }` | n times |

### Missing values

| Write | Means |
| --- | --- |
| `String?` | A text or `null` |
| `x?.length` | Only if there |
| `x ?: "none"` | Otherwise this |
| `x?.let { }` | Do it if there |
| `x!!` | Crash if missing |

### Collections

| Write | Means |
| --- | --- |
| `listOf(1, 2)`, `mutableListOf<Int>()` | Read only, changeable |
| `mapOf("a" to 1)`, `m["a"]` | Look up; may be `null` |
| `filter`, `map`, `sortedBy`, `groupBy` | Choose, change, order, group |
| `sumOf { }`, `maxByOrNull { }`, `any { }` | One answer from many |
| `firstOrNull { }` | The first that fits, or `null` |

### Classes

| Write | Means |
| --- | --- |
| `class A(val x: Int)` | A class with a property |
| `data class` | Comparing, printing, `copy` |
| `enum class`, `sealed interface` | Fixed values, fixed kinds |
| `object` | The only one of its kind |
| `fun Int.half() = this / 2` | Extension function |

### Coroutines

| Write | Means |
| --- | --- |
| `suspend fun` | May pause |
| `launch { }` | Start, no result |
| `async { }`, `await()` | Start, fetch the result |
| `delay(100)` | Pause, block nobody |
| `withTimeoutOrNull(300) { }` | Give up after a while |
| `flow { emit(1) }`, `collect { }` | Many values over time |

## Answers

### Your first program

1. `5 * 3`, with the star. Between quotes it is a text, and Kotlin doesn’t look inside for sums.
2. `main` needs its brackets, `fun main()`. `printLn` has a capital in the wrong place, and Kotlin tells `println` and `printLn` apart. Text needs double quotes, because single ones hold exactly one character.
3. The sum stands outside the quotes: `println(4 * 3)`. You will soon see how to put it on the same line as a text.
4. `print("Table 4: ")` and then `println(4 * 3)`. `print` stays on the line, so the next thing continues there. Mind the space inside the quotes.

### Values

1. It prints 6. `7 / 2` is 3 between whole numbers, and 3 times 2 is 6. The half is lost at the first step and doesn’t come back.
2. `/` gives the hours, `%` the minutes that are left.

   ```kotlin run in="200"
   fun main() {
       print("Minutes? ")
       val m = readln().toInt()
       println("${m / 60} h ${m % 60} min")
   }
   ```

   ```output
   Minutes? 3 h 20 min
   ```

3. `"%.2f".format(20 / 3.0)` shows 6.67, and three times 6.67 is 20.01. The café gets a cent too many. Programs that split money count in cents and give the leftover cents to somebody on purpose.
4. A `val` can’t change. Either make it a `var`, or keep both facts: `val people = 4` and `val seats = people + 1`. The second is better, because `people` still means people.
5. `val s = typed.trim().lowercase()`, then `s.take(1).uppercase() + s.drop(1)`. With `s[0]` and `s.substring(1)` it works too, until somebody types nothing.

### Choosing and repeating

1. Three times, with 1, 5 and 9. The next would be 13, and 10 itself was excluded.
2. The case for both has to stand first, since `when` stops at the first fit.

   ```kotlin run
   fun main() {
       for (n in 1..20) {
           val word = when {
               n % 15 == 0 -> "diecup"
               n % 3 == 0 -> "die"
               n % 5 == 0 -> "cup"
               else -> n.toString()
           }
           print("$word ")
       }
   }
   ```

   ```output
   1 2 die 4 cup die 7 8 die cup 11 die 13 14 diecup 16 17 die 19 cup
   ```

3. Take out three parts, `val (count, sides, plus) = match.destructured`, and add `plus.toIntOrNull() ?: 0` to the sum. The empty string isn’t a number, so it becomes 0. The pattern reads: perhaps a plus and some digits.
4. Pick `val secret = Random.nextInt(1, 101)` once, before the loop. Inside, read with `readln().toIntOrNull()`, `continue` on `null`, and use a `when` with three cases. If you pick the number inside the loop, the poor player chases a new one each time.
5. `tip` must have a value whatever `people` is, and nobody said what 7 people get. Add an `else`. If the `when` stood alone, without its result being used, Kotlin would let it pass.

### Lists, sets and maps

1. `[1, 2, 3]`. There is one list with two names. `a.toMutableList()` makes a second one.
2. `filter` first, then change and sort.

   ```kotlin run
   fun main() {
       val games = listOf("Harbour", "Moths", "Nine Kings", "Go")
       println(games.filter { it.length > 4 }
           .map { it.lowercase() }.sorted())
   }
   ```

   ```output
   [harbour, moths, nine kings]
   ```

3. A map with a default of 0 does the counting. Later you will meet `groupingBy { it }.eachCount()`, which is made for this.

   ```kotlin run
   fun main() {
       val count = mutableMapOf<String, Int>()
       for (g in "moths harbour moths go moths".split(" ")) {
           count[g] = count.getOrDefault(g, 0) + 1
       }
       println(count)
   }
   ```

   ```output
   {moths=3, harbour=1, go=1}
   ```

4. `a intersect b` gives `[Moths]` and `a union b` gives `[Go, Moths, Salt Road]`. You can write them like this, between the two sets, or with a dot and brackets.

### Functions

1. `fun isWeekend(day: String) = day == "Saturday" || day == "Sunday"`. Or `day in setOf("Saturday", "Sunday")`, which is easier to extend.
2. 4.05, which is 3 people, 1 hour, 1.5 euros, minus a tenth. Named arguments may come in any order.
3. Clean first, then compare with the reverse.

   ```kotlin run
   fun String.isPalindrome(): Boolean {
       val clean = lowercase().filter { it.isLetter() }
       return clean == clean.reversed()
   }

   fun main() {
       println("Never odd or even".isPalindrome())
       println("Nine Kings".isPalindrome())
   }
   ```

   ```output
   true
   false
   ```

4. `fun <T> List<T>.second(): T? = getOrNull(1)`. The question mark is needed, because a list may have no second item.
5. `fun twice(action: () -> Unit) { action(); action() }`, used as `twice { println("Shuffle") }`. The brackets after `action` are what calls it. Without them you only mention the function.

### Values that may be missing

1. Only the second. `a` promises never to be `null`. `c` may be missing as far as its type says, so `c.length` needs a `?.`, and the result is then an `Int?`.
2. `a`, the first that isn’t `null`. The second gives -1: the length of nothing is `null`, and the Elvis operator replaces that.
3. `println(name?.trim() ?: "guest")`.
4. Every step has a name in the library.

   ```kotlin run
   fun longest(names: List<String?>): String? =
       names.filterNotNull().maxByOrNull { it.length }

   fun main() {
       println(longest(listOf("Ana", null, "Priya")))
       println(longest(emptyList()))
   }
   ```

   ```output
   Priya
   null
   ```

   After `filterNotNull` the type is `List<String>`, so `it.length` needs no question mark.
5. Has she tried it without a network, with an empty account, and with a rotated screen? Each `!!` is a claim that something can’t be missing. For each one she should be able to say why. Most of them will turn into `?:` with a sentence for the user.

### Classes

1. Something like `Player@4e50df2e`, the name of the class and a number. With `data` it prints `Player(name=Ana, email=null)`.
2. `fun leave(name: String): Boolean = guests.remove(name)`. `free` is right at once, because it is calculated.
3. `moths.copy(minutes = 30)` gives a changed twin, or you make the property a `var`. Prefer the copy. A game that sits in three lists at once would otherwise change in all of them.
4. `best` starts as `null` and has a private setter.

   ```kotlin run
   class Score {
       var best: Int? = null
           private set

       fun add(points: Int) {
           best = maxOf(best ?: points, points)
       }
   }

   fun main() {
       val s = Score()
       println(s.best)
       s.add(-3)
       s.add(-8)
       println(s.best)
   }
   ```

   ```output
   null
   -3
   ```

   Starting with 0 would be wrong for games in which people lose points.
5. `class Solo(private val game: Playable) : Playable { override val minutes get() = game.minutes / 2 }`. It works for a tournament as well.

### Enums and sealed types

1. `Taken` has contents that differ from table to table. `Free` has none, so one object is enough, and `data` gives it a readable name when printed.
2. The compiler checks that no shape is forgotten.

   ```kotlin run
   sealed interface Shape
   data class Circle(val r: Double) : Shape
   data class Rect(val w: Double, val h: Double) : Shape

   fun area(s: Shape) = when (s) {
       is Circle -> Math.PI * s.r * s.r
       is Rect -> s.w * s.h
   }

   fun main() {
       println("%.2f".format(area(Circle(1.0))))
       println(area(Rect(2.0, 3.5)))
   }
   ```

   ```output
   3.14
   7.0
   ```

3. A table that is free and taken by Ana. A table that is not free, taken by nobody and not broken. The sealed version has no way to write these down.
4. `enum class Suit(val red: Boolean) { HEARTS(true), DIAMONDS(true), CLUBS(false), SPADES(false) }`, then `println(Suit.entries.filter { it.red })`.

### Shorter, and still clear

1. `evening.groupBy { it.game }.mapValues { (_, plays) -> plays.maxOf { it.people } }` gives `{Moths=4, Harbour=5, Go=2}`. `maxOf` may be used without fear, since a group is never empty.
2. `[3, 1, 2]`. `sorted` makes a new list, which the block throws away, and `also` hands on the original.
3. `.chunked(2).forEach { println(it.joinToString(" - ")) }`. With an odd number of guests the last one stands alone, and `joinToString` copes with that where `it[1]` would crash.
4. `p.email?.let { println(it.lowercase()) }`. For one line, `let` is fine. For five, the plain `if` is easier to read, and it can have an `else`.

### Errors, files and tests

1. It gives the number, or stops with your own message. `throw` can stand where a value is expected. That suits a setting without which the program can’t do anything sensible.
2. Skip the headings and pad the names.

   ```kotlin
   File("plays.csv").readLines().drop(1).forEach { line ->
       val (game, people) = line.split(",")
       println(game.padEnd(10) + people)
   }
   ```

   A line without a comma would break the taking apart. For a file that people edit by hand, check the size first.
3. 0, 59, 60 and 200, where something changes or could go wrong. A negative number is worth one too, if only to decide what should happen: `(-5).asTime()` gives `0 h -5 min`.
4. “It doesn’t do anything.” The error was caught, and the only trace of it thrown away. Print at least the message, better the whole exception.

### Waiting without freezing

1. `B`, then `A`. `launch` only puts the work in the queue. It gets its turn when the current coroutine pauses or ends.
2. All five wait at the same time.

   ```kotlin run
   import kotlinx.coroutines.*

   suspend fun price(shop: Int): Int {
       delay(100)
       return 30 + shop * 7 % 5
   }

   fun main() = runBlocking {
       val all = (1..5).map { async { price(it) } }.awaitAll()
       println(all)
       println(all.min())
   }
   ```

   ```output
   [32, 34, 31, 33, 30]
   30
   ```

   `awaitAll` keeps the order of the list, whoever answers first.
3. A dead screen for two seconds: no scrolling, no reaction to taps. If it goes on for some seconds more, Android asks whether to close the app. `delay` would have let the screen live.
4. The last failure must give `null`, and no pause is needed after it.

   ```kotlin run
   import kotlinx.coroutines.*

   suspend fun retry(times: Int, block: suspend () -> Int): Int? {
       for (n in 1..times) {
           try {
               return block()
           } catch (e: IllegalStateException) {
               println("Try $n: ${e.message}")
               if (n < times) delay(50)
           }
       }
       return null
   }

   fun main() = runBlocking {
       var calls = 0
       println(retry(3) {
           if (++calls < 3) error("busy") else 34
       })
   }
   ```

   ```output
   Try 1: busy
   Try 2: busy
   34
   ```

   There is a trap in this one. The exception that cancels a coroutine is itself an `IllegalStateException`, so a real `retry` first catches `CancellationException` and throws it again. `error("busy")` throws an `IllegalStateException` with that message.

### From here to a phone

1. Each time the state changes, the function runs again and would make a new state with 1 in it. You would tap and always see a 1.
2. Two, one for each die. The sum is calculated from them in the function. If you stored it as well, you would have a third value to keep in step.
3. The colour goes in the screen, the rule in an ordinary class, where it can be tested without a phone, and the list on show in the ViewModel.
4. `add` does its work once and is finished. `all` only returns the flow, which takes no time. The waiting happens later, in whoever collects it.

### Project: notes that remember

1. The line in the file has five parts, `noteFrom` gives `null`, and `mapNotNull` drops the note without a word. The next save removes it for good. Replace tabs in `parse`, with `rest.replace("\t", " ")`. It would also be wise to print a warning when a line can’t be read.
2. Every old list still exists as it was. Keep the previous one in `save`, with `before = notes`, and let `undo` save `before` again. If notes were changed in place, you would have to work out how to reverse each change.
3. It finds the same as `find dice`, because of `ignoreCase = true`.
4. With some thousands of notes you would begin to feel it. There is an earlier danger, though: if the computer stops in the middle of writing, the file is cut off. Write to a second file and rename it, or use a database, which has solved both.
