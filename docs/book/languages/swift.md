# Swift

## Your first program

Idris teaches piano in a room above a bakery. He has 14 pupils, and every lesson takes half an hour. How long is he at the piano each week?

```swift run
let pupils = 14
print("Pupils:", pupils)
print("Hours a week:", pupils / 2)
```

```output
Pupils: 14
Hours a week: 7
```

`let` gives a name to a value. `print` shows something and goes to a new line. Text stands between double quotes, and a comma puts two things on one line with a space between them. There is no semicolon at the end, and no frame around it: the file starts at the top.

### Get Swift

- **On a Mac**, install Xcode from the App Store. Swift is part of it. Up to the chapter on SwiftUI, use the terminal as below.
- **On Linux and Windows**, follow the instructions for your system at swift.org/install. You can do nearly everything in these lessons there. What you can’t do is build apps for an iPhone, because Apple’s tools run on a Mac only.

Check it with `swift --version`. These lessons use Swift 6.4 (the newest when last checked: 2026-12-30), in the language mode called Swift 6, which is strict about work that happens at the same time.

Put the program into a file called `piano.swift`, go to its folder in the terminal, and type:

```console
swiftc -swift-version 6 piano.swift
./piano
```

`swiftc` is the **compiler**. It translates the file into a program and leaves that next to it. For a quick try, `swift piano.swift` does both steps at once and keeps nothing.

### When it goes wrong

```swift run fail
let pupils = 14
print("Pupils:", pupil)
```

```output
main.swift:2:18: error: cannot find 'pupil' in scope
1 | let pupils = 14
2 | print("Pupils:", pupil)
  |                  `- error: cannot find 'pupil' in scope
3 |
```

The message gives the file, the line, the position, and then the problem. Swift doesn’t know a `pupil`, because the name has an s at the end. “In scope” means “that can be seen from here”.

Nothing was printed, although line 1 was fine. A compiler reads the whole file first, and as long as there is an error, there is no program.

### What changes and what doesn’t

```swift run fail
let pupils = 14
pupils = 15
print(pupils)
```

```output
main.swift:2:1: error: cannot assign to value: 'pupils' is a 'let' constant
1 | let pupils = 14
  | `- note: change 'let' to 'var' to make it mutable
2 | pupils = 15
  | `- error: cannot assign to value: 'pupils' is a 'let' constant
3 | print(pupils)
4 |
```

A name made with `let` is a **constant**. It keeps its value. A name made with `var` is a **variable**, and may get a new one. Swift programmers write `let` first and change it to `var` when the compiler asks. Whoever reads the program then knows which values to keep an eye on.

Notes for people start with `//` and run to the end of the line. Swift skips them.

### Practice

1. What does this print?

   ```swift
   var pupils = 14
   pupils = pupils + 2
   print("Pupils", pupils)
   pupils -= 5
   print("Pupils", pupils)
   ```

2. Two mistakes. Find them by reading.

   ```swift
   let teacher = "Idris
   Print(teacher)
   ```

3. A lesson costs 24. Print what 14 pupils pay for four weeks, with a word in front.

## Values and text

```swift run
let name = "Lea"
let minutes = 45
let hours = 1.5
let paid = true

print("\(name) played \(minutes) minutes")
print("That is \(Double(minutes) / 60 / hours) of the goal")
print("Paid: \(paid)")
```

```output
Lea played 45 minutes
That is 0.5 of the goal
Paid: true
```

Every value has a type, and Swift works it out by itself. `"Lea"` is a `String`, `45` an `Int`, `1.5` a `Double`, and `true` a `Bool`. If you want to say it yourself, write it after a colon: `let hours: Double = 2`.

`\( )` inside a text puts in a value or a sum. This is called **interpolation**, and you will use it in nearly every line that prints.

### Swift doesn’t mix numbers

```swift run fail
let minutes = 25
let hours = 1.5
print(minutes / hours)
```

```output
main.swift:3:15: error: binary operator '/' cannot be applied to operands of type 'Int' and 'Double'
1 | let minutes = 25
2 | let hours = 1.5
3 | print(minutes / hours)
  |               |- error: binary operator '/' cannot be applied to operands of type 'Int' and 'Double'
  |               `- note: overloads for '/' exist with these partially matching parameter lists: (Double, Double), (Duration, Double), (Int, Int)
4 |
```

An `Int` and a `Double` can’t be divided by each other. Many languages would convert one of them silently. Swift wants to see it: `Double(minutes) / hours`. In the other direction, `Int(2.9)` cuts off the decimals and gives 2.

Two `Int`s divide to an `Int`. `25 / 10` is 2, and `25 % 10` is the rest, 5.

If a sum becomes too large for its type, the program stops. In C the same thing would go on with nonsense. Swift prefers a loud end to a wrong answer.

### Text

```swift run
let song = "Für Elise"
print(song.count)
print(song.uppercased(), song.hasPrefix("Für"))
print(song.replacing("Elise", with: "Lea"))

for letter in song.prefix(3) {
    print(letter, terminator: " ")
}
print()

let words = song.split(separator: " ")
print(words[1], words.count)
```

```output
9
FÜR ELISE true
Für Lea
F ü r
Elise 2
```

`count` gives the number of characters that a person would count: the ü is one, and so is an emoji. That comes at a price. Characters have different sizes in memory, so `song[2]` isn’t allowed. Take text apart with `prefix`, `suffix`, `split` and loops.

`terminator: " "` replaces the new line at the end of `print` with a space. Here you also see how Swift reads: many parameters have a name, and you write it at the call.

Longer texts stand between three quotes on lines of their own:

```swift run
import Foundation

let total = 1344.5
print("""
    Dear parents,
    this month: \(String(format: "%.2f", total)) euros.
    """)
```

```output
Dear parents,
this month: 1344.50 euros.
```

The spaces in front of the closing quotes are cut off every line. `String(format:)` rounds for display. It comes from **Foundation**, a large library that is part of every Swift installation.

### Practice

1. What does this print?

   ```swift
   let a = 7, b = 2
   print(a / b, a % b, Double(a) / Double(b))
   ```

2. Convert 100 minutes to hours and minutes, and print `1 h 40 min`.
3. Why does `let price: Int = 24.50` give an error, while `let price: Double = 24` doesn’t?
4. Print the initials of `"Lea Moreau"`. `words[0].prefix(1)` helps.

## The dice decide

Nobody likes scales. So Idris lets a die choose which one to play today.

```swift run
func scale(for number: Int) -> String {
    switch number {
    case 1: "C major"
    case 2, 3: "G major"
    case 4...6: "a minor, twice"
    default: "The die fell off the piano"
    }
}

for number in [1, 3, 6, 7] {
    print(number, scale(for: number))
}
```

```output
1 C major
3 G major
6 a minor, twice
7 The die fell off the piano
```

`for … in` takes the values of a list one by one. `switch` compares a value with a row of cases and picks the first that fits. A case can be one value, several, or a range: `4...6` means 4, 5 and 6. `4..<6` would stop before the 6.

**A `switch` must cover every possible value.** Leave out `default`, and the program won’t compile, since an `Int` might be 7. Once a case is finished, the `switch` is over. There is nothing like C’s `break` to forget.

`func` makes a function. It gets its own chapter soon.

### If, and an if that has a value

```swift run
let minutes = 25
let tired = false

if minutes >= 30 {
    print("Goal reached")
} else if minutes >= 20 && !tired {
    print("Five more?")
} else {
    print("Tomorrow, then")
}

let mood = if minutes > 20 { "good" } else { "so-so" }
print("Mood: \(mood)")
```

```output
Five more?
Mood: good
```

The question needs no round brackets, and the branches always need curly ones. `&&` means and, `||` means or, `!` turns it around. The question must be a `Bool`. `if minutes { }` isn’t allowed, so `if minutes = 30` can’t slip through either.

An `if` or a `switch` can also produce a value. That saves a `var` that changes once and never again.

### Roll it

`Int.random(in: 1...6)` rolls a die. This book can’t print a random result that will match yours, so the program plays many times and checks the borders:

```swift run
var rolls = 0
var lowest = 6
var highest = 1

while rolls < 1000 {
    let die = Int.random(in: 1...6)
    lowest = min(lowest, die)
    highest = max(highest, die)
    rolls += 1
}
print("From \(lowest) to \(highest)")
```

```output
From 1 to 6
```

`while` repeats as long as its question gets a yes. `break` leaves a loop, and `continue` skips to the next round. When you only want to repeat something a number of times, write `for _ in 1...3`. The underscore says that you don’t need the number.

### Ask the player

```swift run in="roll|x|stop"
var count = 0
while true {
    print("roll or stop? ", terminator: "")
    guard let answer = readLine(), answer != "stop" else {
        break
    }
    if answer == "roll" {
        count += 1
        print("The die rolls")
    } else {
        print("I know two words.")
    }
}
print("\nRolled \(count) time(s)")
```

```output
roll or stop? The die rolls
roll or stop? I know two words.
roll or stop?
Rolled 1 time(s)
```

`readLine()` waits for a line from the keyboard. When there is nothing more to read, it returns nothing, and `guard let` deals with that. It’s explained two chapters from here. In the real app, put `Int.random(in: 1...6)` into the line that prints.

### Practice

1. How many lines does this print?

   ```swift
   for a in 1...3 {
       for b in 1..<a { print(a, b) }
   }
   ```

2. Print the twos: `1 x 2 = 2` up to `10 x 2 = 20`.
3. Roll two dice 10,000 times and count how often the sum is 7. About which share do you expect?
4. Write a `switch` that turns a number of minutes into `nothing`, `short` (below 15), `good` (15 to 45) and `long`. What do you do with a negative number?

## Lists, dictionaries and sets

Lea wrote down how long she practised each day this week. Two days are zero, and she’d like to talk about the others.

```swift run
var minutes = [25, 0, 40, 15, 0, 35]
minutes.append(20)

print("Days:", minutes.count)
print("First:", minutes[0])
print("Best:", minutes.max() ?? 0)
print("Sorted:", minutes.sorted())

for (index, m) in minutes.enumerated() where m > 30 {
    print("Day \(index + 1): \(m)")
}
```

```output
Days: 7
First: 25
Best: 40
Sorted: [0, 0, 15, 20, 25, 35, 40]
Day 3: 40
Day 6: 35
```

An **array** keeps values of one type in order, and counting starts at 0. `enumerated()` hands you the position together with the value, and `where` lets only some of them into the loop. The `?? 0` after `max()` is there because an empty array has no largest value. The next chapter is about that.

An array made with `let` can’t change at all, neither its length nor its contents.

Ask for a place that doesn’t exist, such as `minutes[7]`, and the program stops with `Index out of range`. It doesn’t return a wrong number, and you can’t catch it. Check `count` first, or loop over the values themselves.

### Copies are copies

```swift run
let monday = ["scales", "Für Elise"]
var tuesday = monday
tuesday.append("a waltz")
print(monday.count, tuesday.count)
```

```output
2 3
```

Two arrays. In Python or JavaScript the same lines would leave you with one array under two names. In Swift, arrays, dictionaries, strings and numbers are **values**: giving one to somebody else gives them a copy. (Behind the scenes nothing is copied until one of the two changes, so this is cheap.)

### Look up by name

```swift run
var fees = ["Lea": 24, "Omar": 24, "Ines": 30]
fees["Tom"] = 18
fees["Omar"] = nil

print(fees["Ines"] ?? 0)
print(fees["Zoe"] ?? 0)
for (name, fee) in fees.sorted(by: { $0.key < $1.key }) {
    print(name, fee)
}

var played: [String: Int] = [:]
for piece in ["waltz", "scales", "waltz"] {
    played[piece, default: 0] += 1
}
print(played["waltz", default: 0])
```

```output
30
0
Ines 30
Lea 24
Tom 18
2
```

A **dictionary** connects keys with values. Setting a key to `nil` removes it. The order is not fixed and changes from one run to the next, so sort before you print. The braces after `by:` say how to compare two entries, and the chapter on functions explains them. `default: 0` gives missing keys a value to start from, which makes counting short.

A **set**, `Set(["scales", "waltz"])`, holds each value once and knows quickly whether something is in it. Use `contains`, `union` and `intersection`.

### Practice

1. What does this print?

   ```swift
   var a = [1, 2, 3]
   let b = a
   a[0] = 9
   print(b[0], a[0])
   ```

2. Work out the average of `[25, 0, 40, 15]` as a `Double`. `reduce(0, +)` adds up an array.
3. Count how often each letter occurs in `"allegretto"`, and print the letters in the order of the alphabet.
4. Two pupils have lists of pieces they can play. Which can they play together, and which only the first?

## A value that may be missing

Tom has never told Idris his phone number. What goes into the list? An empty text would look like a number that is very short. Swift has a word for “nothing here”, and a type that admits it.

```swift run
let phones = ["Lea": "555 0142"]

let lea: String? = phones["Lea"]
let tom: String? = phones["Tom"]

if let number = lea {
    print("Calling \(number)")
}
if tom == nil {
    print("No number for Tom")
}
print(tom ?? "ask his mother")
```

```output
Calling 555 0142
No number for Tom
ask his mother
```

The question mark makes the type an **optional**. A `String?` holds a `String` or `nil`, which means nothing. A plain `String` can never be `nil`. So the compiler knows where something might be missing, and it won’t let you forget:

```swift run fail
let phones = ["Lea": "555 0142"]
let number = phones["Lea"]
print(number.count)
```

```output
main.swift:3:7: error: value of optional type 'String?' must be unwrapped to refer to member 'count' of wrapped base type 'String'
1 | let phones = ["Lea": "555 0142"]
2 | let number = phones["Lea"]
3 | print(number.count)
  |       |- error: value of optional type 'String?' must be unwrapped to refer to member 'count' of wrapped base type 'String'
  |       |- note: chain the optional using '?' to access member 'count' only for non-'nil' base values
  |       `- note: force-unwrap using '!' to abort execution if the optional value contains 'nil'
4 |
```

You have to open the box first. Swift suggests two ways, with `?` and with `!`, and has good reasons to list `?` first.

### Four ways to open it

| Write | Meaning |
| --- | --- |
| `if let x { }` | Only if there is something |
| `guard let x else { return }` | Leave now if there is nothing |
| `x ?? 0` | This instead of nothing |
| `x?.count` | Ask, and get `nil` if `x` is `nil` |

`guard` is for the start of a function. It deals with the bad case and leaves, and below it the value is there for everybody:

```swift run
func minutes(from text: String?) -> Int {
    guard let text, let number = Int(text), number >= 0 else {
        return 0
    }
    return number
}

print(minutes(from: "25"), minutes(from: "lots"), minutes(from: nil))
```

```output
25 0 0
```

`Int("lots")` returns an optional, because not every text is a number. `guard let text` is short for `guard let text = text`. The three conditions are checked from left to right, and one failure is enough.

### The exclamation mark

`number!` opens the box without looking. If it’s empty, the program stops on the spot: `Unexpectedly found nil while unwrapping an Optional value`. On a phone, the app vanishes from the screen.

Each `!` is a claim that you know better than the compiler. You’ll see many in old examples and in what an AI writes. For each one, ask who promised that there is a value. Most of the time the honest answer is “nobody”, and `guard let` takes one line.

### Practice

1. What is the type of each: `Int("12")`, `[3, 1].max()`, `["a": 1]["a"]`, `"abc".count`?
2. What does this print?

   ```swift
   let words = ["forte", "piano"]
   print(words.first?.count ?? 0, words.first { $0 == "x" } ?? "none")
   ```

3. Rewrite this without `!`: `let age = Int(readLine()!)!`. Ask again until a number comes.
4. A dictionary has the type `[String: String?]`. What could `nil` mean in there? Why is that a bad idea?

## Functions and closures

```swift run
func price(minutes: Int, sibling: Bool = false) -> Double {
    let full = Double(minutes) * 0.8
    return sibling ? full * 0.9 : full
}

func greet(_ name: String, at hour: Int) {
    print("\(name) comes at \(hour)")
}

print(price(minutes: 30))
print(price(minutes: 45, sibling: true))
greet("Omar", at: 16)
```

```output
24.0
32.4
Omar comes at 16
```

After `->` stands the type of the result. A function with a single expression can leave out the `return`, as `scale(for:)` did.

Parameters have names, and the caller writes them. A parameter may have two: `at` is for the caller, `hour` for the inside. An underscore means that the caller writes no name. The aim is a call that reads like a sentence. `sibling: Bool = false` has a default, so you can leave it out.

`condition ? a : b` picks one of two values.

### Change the caller’s value

A function can’t change its parameters. If it’s supposed to, say so on both sides:

```swift run
func addWarmUp(to minutes: inout Int) {
    minutes += 5
}

var monday = 25
addWarmUp(to: &monday)
print(monday)
```

```output
30
```

The `&` at the call warns the reader that `monday` won’t be the same afterwards.

### Functions without a name

A **closure** is a piece of code that you hand over like a value. Arrays ask for them all the time.

```swift run
let minutes = [25, 0, 40, 15, 0, 35]

let practised = minutes.filter { (m: Int) -> Bool in
    return m > 0
}
let short = minutes.filter { $0 > 0 }
print(practised == short)

let hours = short.map { Double($0) / 60 }
print(hours.count, hours[3] > 0.5)

let total = minutes.reduce(0) { $0 + $1 }
print(total, minutes.contains { $0 >= 40 })
```

```output
true
4 true
115 true
```

The first closure is written out in full: a parameter `m`, a result, and after `in` the work. The second says the same. Swift knows from `filter` what goes in and what comes out, and `$0` is the first parameter if you don’t name it.

`filter` keeps the values for which the answer is yes. `map` makes a new value out of each. `reduce` folds them all into one, beginning with 0. When a closure is the last argument, it can stand outside the round brackets, or replace them.

### Closures remember

```swift run
func makeCounter() -> () -> Int {
    var count = 0
    return {
        count += 1
        return count
    }
}

let lessons = makeCounter()
_ = lessons()
print(lessons(), lessons())
```

```output
2 3
```

`makeCounter` gives back a function, `() -> Int`. The variable `count` should be gone when `makeCounter` ends. The closure still uses it, so it stays. `_ =` means “I know there is a result, and I don’t want it”.

Buttons in an app work like this: you hand over what should happen, and it happens later, with the values it caught.

### Practice

1. Write `func lessons(_ count: Int, of minutes: Int) -> Int`, which returns the total minutes, and call it.
2. From `["Lea", "Omar", "Ines"]`, make a list of the names with more than three letters, in capitals, sorted.
3. What does `[3, 1, 2].sorted { $0 > $1 }` give, and why?
4. Why can’t a function that is declared `func f(x: Int)` contain the line `x += 1`? Give two ways out.

## Structs and classes

After the summer concert, Idris and some parents eat pizza. Somebody has to work out the tip.

```swift run
struct Bill {
    var amount: Double
    var tipPercent = 10
    var people = 1

    var tip: Double { amount * Double(tipPercent) / 100 }
    var total: Double { amount + tip }
    var each: Double { total / Double(people) }

    mutating func join(_ more: Int) {
        people += more
    }
}

var pizza = Bill(amount: 80, people: 4)
print(pizza.tip, pizza.total)
pizza.join(1)
print(pizza.each)

var second = pizza
second.tipPercent = 0
print(pizza.tip, second.tip)
```

```output
8.0 88.0
17.6
8.0 0.0
```

A **struct** bundles values, its **properties**, with functions that work on them, its **methods**. You didn’t write a function to create one. Swift made `Bill(amount:tipPercent:people:)` from the list, and the ones with a value may be left out.

`tip`, `total` and `each` aren’t stored. They are **computed properties**, worked out each time you ask. If the amount changes, they can’t be out of date.

A method that changes its own struct must say `mutating`. On a struct held by `let`, you can’t call it.

The last lines show that a struct is a value, like an array. `second` is a copy with a life of its own.

### Keep nonsense out

`Bill(amount: 80, people: 0)` would divide by zero and print `inf`. An initialiser of your own can refuse:

```swift run
struct Bill {
    let amount: Double
    let people: Int

    init?(amount: Double, people: Int) {
        guard amount >= 0, people > 0 else { return nil }
        self.amount = amount
        self.people = people
    }
}

if let bill = Bill(amount: 80, people: 0) {
    print(bill.amount / Double(bill.people))
} else {
    print("At least one person has to pay")
}
```

```output
At least one person has to pay
```

`init?` may fail and then gives `nil`. `self` is the object itself, and you need the word where a parameter has the same name. A `private` before a property hides it from everything outside the struct.

### When there must be only one

There is one piano. If two parts of a program hold “the piano”, they should hold the same one.

```swift run
final class Piano {
    let maker: String
    var tuned = false

    init(maker: String) {
        self.maker = maker
    }

    deinit { print("The \(maker) is sold") }
}

var room: Piano? = Piano(maker: "Erard")
var hall = room
room?.tuned = true
print(hall?.tuned ?? false, hall === room)

room = nil
print("Still in the hall")
hall = nil
```

```output
true true
Still in the hall
The Erard is sold
```

A **class** makes objects that are shared. `hall = room` copies the reference and not the piano. `===` asks whether both lead to the same object. A class needs its own `init`, since Swift doesn’t write one from the list of properties.

Swift counts how many references lead to an object. When the last one goes, `deinit` runs and the memory is free. There is one trap. Two objects that hold each other keep each other alive for ever. Mark one of the two references `weak`, and it no longer counts.

A class can inherit from another, `class Grand: Piano`, unless it is `final`. You’ll do this less in Swift than elsewhere.

**Start with a struct.** Change to a class when you need one shared thing that several parts of the program change.

### Practice

1. What does this print? What would it print if `Room` were a class with an `init`?

   ```swift
   struct Room { var chairs = 2 }
   var a = Room()
   var b = a
   b.chairs = 5
   print(a.chairs)
   ```

2. Add a computed property `perPersonText` to `Bill` that gives the share with two decimals and the word `euros`.
3. Round each share up to the next half euro. `(x * 2).rounded(.up) / 2` does the rounding. How much too much do five people pay for the pizza?
4. The compiler says `cannot use mutating member on immutable value: 'pizza' is a 'let' constant`. What are your two options?

## Enums and protocols

A lesson is planned, or it took a number of minutes, or it was cancelled for some reason. It’s always exactly one of the three.

```swift run
enum Lesson {
    case planned
    case done(minutes: Int)
    case cancelled(reason: String)
}

func describe(_ lesson: Lesson) -> String {
    switch lesson {
    case .planned:
        "still to come"
    case .done(let minutes) where minutes > 40:
        "a long one, \(minutes) minutes"
    case .done(let minutes):
        "\(minutes) minutes"
    case .cancelled(let reason):
        "cancelled: \(reason)"
    }
}

let week: [Lesson] = [
    .done(minutes: 30), .cancelled(reason: "a cold"),
    .done(minutes: 45), .planned,
]
for lesson in week { print(describe(lesson)) }
```

```output
30 minutes
cancelled: a cold
a long one, 45 minutes
still to come
```

An **enum** lists all the possibilities, and each may carry its own data. With a struct you’d have a `minutes`, a `reason` and a `done`, and somewhere a cancelled lesson with 30 minutes. Here that can’t be written.

Where Swift knows the type, `.planned` is enough. The `switch` needs no `default`, since it covers every case. When you add a fourth case next year, the compiler shows you every `switch` that doesn’t know it yet. A `default` would hide them.

If you want one case only, there is `if case .done(let m) = lesson { }`. And the optional you met earlier is an enum too, with the cases `none` and `some`.

For plain choices, an enum can have a text behind each case and a list of all of them:

```swift run
enum Day: String, CaseIterable {
    case monday = "Mon", tuesday = "Tue", friday = "Fri"
}
print(Day.allCases.map(\.rawValue))
print(Day(rawValue: "Sun") == nil)
```

```output
["Mon", "Tue", "Fri"]
true
```

`\.rawValue` is short for a closure that takes this property.

### A promise that types can make

Pieces and scales have little in common, but both can be practised.

```swift run
protocol Practisable {
    var name: String { get }
    var minutes: Int { get }
}

extension Practisable {
    var line: String { "\(name), \(minutes) min" }
}

struct Piece: Practisable {
    let composer: String
    let title: String
    let minutes: Int
    var name: String { "\(composer): \(title)" }
}

struct Scale: Practisable {
    let name: String
    let minutes = 5
}

let plan: [any Practisable] = [
    Scale(name: "G major"),
    Piece(composer: "Satie", title: "Gymnopédie 1", minutes: 20),
]
for item in plan { print(item.line) }
print(plan.reduce(0) { $0 + $1.minutes })
```

```output
G major, 5 min
Satie: Gymnopédie 1, 20 min
25
```

A **protocol** lists what a type must have. It doesn’t say how. A type that writes the name of the protocol after a colon has to deliver, or it won’t compile. `any Practisable` is a box for any type that keeps the promise.

An **extension** adds something to a type or a protocol that exists already, here a `line` for all that is practisable. You can extend types that aren’t yours, even `Int`.

### Protocols that Swift knows

Name one of these, and Swift often writes the code for you.

| Protocol | Gives you |
| --- | --- |
| `Equatable` | `==` |
| `Hashable` | Can be a dictionary key, or in a set |
| `Comparable` | `<`, `sorted()`, `max()`. You write `<` |
| `CustomStringConvertible` | Your own text in `print` |
| `Codable` | To JSON and back |
| `Identifiable` | An `id`, which lists in SwiftUI want |

### One function for many types

```swift run
func longest<T: Comparable>(_ items: [T], default other: T) -> T {
    var best = other
    for item in items where item > best { best = item }
    return best
}

print(longest([25, 40, 15], default: 0))
print(longest(["waltz", "scale"], default: ""))
```

```output
40
waltz
```

`T` stands for any type that can be compared, and each call decides which. This is a **generic** function. `Array` and `Dictionary` are generic in the same way: `[Int]` is short for `Array<Int>`.

### Practice

1. Add a case `moved(to: String)` to `Lesson` without touching `describe`, and compile. What do you learn from the message?
2. Write a function that adds up the minutes of all lessons that took place.
3. Make a struct `Pupil` with a name and a fee, `Equatable` and `Comparable` by name, and sort three of them.
4. What does `extension Int { var hours: Double { Double(self) / 60 } }` allow you to write?

## Errors, files and tests

A pupil types her week into a text file. Sooner or later there will be a line that nobody can read.

```swift run
enum LogError: Error {
    case noColon(line: String)
    case badMinutes(String)
}

func parse(_ line: String) throws -> (day: String, minutes: Int) {
    let parts = line.split(separator: ":")
    guard parts.count == 2 else {
        throw LogError.noColon(line: line)
    }
    let text = parts[1].trimmingPrefix(" ")
    guard let minutes = Int(text), minutes >= 0 else {
        throw LogError.badMinutes(String(text))
    }
    return (String(parts[0]), minutes)
}

for line in ["Mon: 25", "Tue 40", "Wed: some"] {
    do {
        let entry = try parse(line)
        print(entry.day, entry.minutes)
    } catch LogError.noColon(let line) {
        print("No colon in “\(line)”")
    } catch {
        print("Problem: \(error)")
    }
}
```

```output
Mon 25
No colon in “Tue 40”
Problem: badMinutes("some")
```

A function marked `throws` may give up. `throw` leaves it with an error, and an enum is the natural type for one. The caller must write `try`, so everybody who reads the line sees that it can fail. `do` and `catch` deal with it. The last `catch` takes everything that is left, under the name `error`.

There are two short forms. `try? parse(line)` gives an optional and forgets the reason. `try! parse(line)` stops the program if it fails, and deserves the same suspicion as the other `!`.

The function returns two values at once, as a **tuple** with names.

An error is for things that may well happen, such as a missing file. For a mistake in the program itself, `precondition(minutes >= 0)` stops at once.

### Save it as JSON

```swift run
import Foundation

struct Entry: Codable, Equatable {
    var day: String
    var minutes: Int
}

let week = [Entry(day: "Mon", minutes: 25),
            Entry(day: "Tue", minutes: 40)]
let file = URL(fileURLWithPath: "week.json")

do {
    let encoder = JSONEncoder()
    encoder.outputFormatting = [.sortedKeys]
    try encoder.encode(week).write(to: file, options: .atomic)
    print(try String(contentsOf: file, encoding: .utf8))

    let data = try Data(contentsOf: file)
    let back = try JSONDecoder().decode([Entry].self, from: data)
    print(back == week)
} catch {
    print("Could not save or load: \(error)")
}
```

```output
[{"day":"Mon","minutes":25},{"day":"Tue","minutes":40}]
true
```

`Codable` is all the struct has to say. Swift writes the code in both directions. `[Entry].self` names the type that you expect, and if the file has something else, `decode` throws. `.atomic` writes to a second file first and then swaps them, so that a power cut can’t leave half a file.

### Test it

Swift has a testing library of its own. In a project made with `swift package init`, a test looks like this:

```swift
import Testing
@testable import Practice

@Test func readsAGoodLine() throws {
    let entry = try parse("Mon: 25")
    #expect(entry.minutes == 25)
}

@Test(arguments: ["Tue 40", "Wed: some", ""])
func refusesBadLines(line: String) {
    #expect(throws: LogError.self) { try parse(line) }
}
```

`#expect` checks one thing and, when it fails, shows both sides. The second test runs three times, once for each line. Start them all with `swift test`, or with Command-U in Xcode. In older projects you’ll find XCTest, with functions like `XCTAssertEqual`.

### Practice

1. What does `parse("Thu: -5")` do? And `parse("Fri: 10: 20")`?
2. Write a line that uses 0 minutes when a line can’t be read, with `try?`.
3. Give `Entry` a third property `piece: String?`. Can it still read the old file? Try it, then do the same with a `String` that isn’t optional.
4. Which would you use, an optional or `throws`: a pupil who isn’t in the list; a file that can’t be saved; a text that isn’t a number?

## Waiting without freezing

An app asks a server for the timetable. That takes two seconds. If the app stands still meanwhile, people think it has crashed. Swift marks such waits with two words.

```swift run
func load(_ what: String, seconds: Double) async throws -> String {
    try await Task.sleep(for: .seconds(seconds))
    return "\(what) loaded"
}

print(try await load("Timetable", seconds: 0.1))

async let pupils = load("Pupils", seconds: 0.2)
async let fees = load("Fees", seconds: 0.1)
print("Both are on their way")
print(try await pupils, "/", try await fees)
```

```output
Timetable loaded
Both are on their way
Pupils loaded / Fees loaded
```

`Task.sleep` stands in for the slow server. A function marked `async` may pause. At every `await` the program can do something else until the answer is there, such as drawing the screen. The word is there for you as well: whatever you knew before this line may have changed after it.

The first call waits, then the next line runs. The two with `async let` start at once and work side by side, so both together take as long as the slower one.

For a number of tasks that you don’t know in advance, there is a group:

```swift run
func fetch(_ page: Int) async -> (Int, String) {
    try? await Task.sleep(for: .milliseconds(40 - page * 10))
    return (page, "page \(page)")
}

let pages = await withTaskGroup(of: (Int, String).self) { group in
    for page in 1...3 { group.addTask { await fetch(page) } }
    var found: [Int: String] = [:]
    for await (number, text) in group { found[number] = text }
    return found.sorted { $0.key < $1.key }.map(\.value)
}
print(pages)
```

```output
["page 1", "page 2", "page 3"]
```

The answers come back in the order in which they finish. That is why each brings its number along, and why the list is sorted at the end.

### Two hands on one variable

```swift run fail
var total = 0
await withTaskGroup(of: Void.self) { group in
    for _ in 1...3 {
        group.addTask { total += 1 }
    }
}
print(total)
```

```output
main.swift:4:25: error: main actor-isolated var 'total' can not be mutated from a nonisolated context
1 | var total = 0
  |     `- note: mutation of this var is only permitted within the actor
2 | await withTaskGroup(of: Void.self) { group in
3 |     for _ in 1...3 {
4 |         group.addTask { total += 1 }
  |                         |- error: main actor-isolated var 'total' can not be mutated from a nonisolated context
  |                         `- note: consider declaring an isolated method on 'MainActor' to perform the mutation
5 |     }
6 | }
```

If several tasks change the same variable at once, one of them may overwrite what another has just written. This is a **data race**. In most languages it shows up as a wrong number, once a month, on somebody else’s computer. Swift 6 refuses to compile it.

The message mentions an **actor**. An actor is like a class that lets one task in at a time.

```swift run
actor Tally {
    private var minutes = 0
    func add(_ more: Int) { minutes += more }
    func total() -> Int { minutes }
}

let tally = Tally()
await withTaskGroup(of: Void.self) { group in
    for _ in 1...100 {
        group.addTask { await tally.add(5) }
    }
}
print(await tally.total())
```

```output
500
```

A hundred tasks, and always 500. From outside, every call to an actor needs `await`, because somebody else may be in there.

There is a special one, the **main actor**. It owns the screen. Variables at the top level of a program belong to it, as you saw in the error, and so do the views of an app. Mark a class with `@MainActor` when the screen uses it.

What travels between tasks must be safe to share, and Swift calls this `Sendable`. Structs and enums made of simple values are, by themselves. Another reason to start with a struct.

### Practice

1. Three calls take 1, 2 and 3 seconds. How long does it take with three lines of `await`, and how long with `async let`?
2. Rewrite `Tally` so that it counts minutes for each pupil, in a dictionary.
3. Why doesn’t `let page = await fetch(1)` compile inside an ordinary function? Name two ways out.
4. A colleague solves the data race by making `total` a `let`. What does the compiler say now?

## An app with SwiftUI

This chapter needs a Mac with Xcode. The code here **was not run** for this book, because Apple’s libraries for screens exist only on Apple’s systems. Everything you’ve learned so far is what it is made of.

In Xcode, choose File, New, Project, and select App. You get a SwiftUI project, and you name it when you save it (Xcode 27, last checked: 2026-12-30). Older versions ask first: choose App under iOS, a name, and SwiftUI as the interface. There are two files: one that starts the app, and `ContentView.swift`, which is the screen. On the right, the preview shows it while you type. Choose an iPhone in the list beside the Run button. The button then starts the app in a simulator, a phone in a window.

### Say what the screen shows

```swift
import SwiftUI

struct DiceView: View {
    @State private var number = 1

    var body: some View {
        VStack(spacing: 20) {
            Image(systemName: "die.face.\(number)")
                .font(.system(size: 90))
            Button("Roll") {
                number = Int.random(in: 1...6)
            }
        }
        .padding()
    }
}
```

A screen is a struct that keeps the protocol `View`, and `body` describes what is on it. `VStack` puts things below each other, `HStack` side by side. The dots behind a view are **modifiers**: each returns a changed view, so their order can matter. Padding and then a colour isn’t the same as a colour and then padding.

`some View` means “one certain type of view, whose long name you may keep to yourself”.

Nowhere does the program say “now draw it again”. `@State` marks a value that belongs to this view. When it changes, SwiftUI works out `body` anew and updates what is different. So you never change the screen. You change the data, and the screen follows.

### Input goes both ways

This is the tip calculator, with the `Bill` from the chapter on structs behind it.

```swift
struct TipView: View {
    @State private var bill = Bill(amount: 80)

    var body: some View {
        Form {
            TextField("Amount", value: $bill.amount, format: .number)
                .keyboardType(.decimalPad)
            Stepper("Tip: \(bill.tipPercent) %",
                    value: $bill.tipPercent, in: 0...30, step: 5)
            Stepper("People: \(bill.people)",
                    value: $bill.people, in: 1...20)
            LabeledContent("Each pays") {
                Text(bill.each, format: .currency(code: "EUR"))
            }
        }
    }
}
```

A text field shows a value and also changes it. For that it needs more than a copy. `$bill.amount` is a **binding**, a wire to the original. When you type, the amount changes, `each` is computed, and the last line is right again.

### From a list to the next screen

```swift
struct PiecesView: View {
    let pieces: [Piece]          // Piece is Identifiable and Hashable

    var body: some View {
        NavigationStack {
            List(pieces) { piece in
                NavigationLink(piece.name, value: piece)
            }
            .navigationTitle("Pieces")
            .navigationDestination(for: Piece.self) { piece in
                Text("\(piece.minutes) minutes")
            }
        }
    }
}
```

`List` makes a row for each piece. It needs an `id` to tell them apart, which is what `Identifiable` promises. Touch a row, and the link hands its `value` to the destination.

### Remember it

`@State` is gone when the app ends. For data that should stay, Apple offers **SwiftData**:

```swift
import SwiftData
import SwiftUI

@Model
final class Session {
    var date: Date
    var minutes: Int
    init(date: Date, minutes: Int) {
        self.date = date
        self.minutes = minutes
    }
}

struct SessionsView: View {
    @Environment(\.modelContext) private var context
    @Query(sort: \Session.date) private var sessions: [Session]

    var body: some View {
        VStack {
            List(sessions) { Text("\($0.minutes) min") }
            Button("Add 15 minutes") {
                context.insert(Session(date: .now, minutes: 15))
            }
        }
    }
}
```

`@Model` makes a class that can be stored. `@Query` fetches the stored ones and keeps the list up to date. The place where the app starts needs one more line, `.modelContainer(for: Session.self)`, behind the first view.

### To somebody else’s phone

Your own iPhone, connected to the Mac, can run your app with an ordinary Apple account. Turn on Developer Mode on the phone first, in Settings under Privacy & Security. After seven days the app stops, and you install it again from Xcode. To give it to other people you need the paid Apple Developer Program. **TestFlight** then sends a test version to people you invite, up to 10,000 of them. Apple reviews the first version before people outside your team get it, and each version works for 90 days at most (last checked: 2026-12-30). Do this early. A friend with a real thumb finds more in five minutes than you will in a week. The store comes last, with a review by Apple, and its guidelines are worth reading before you build, since some kinds of app aren’t accepted at all.

Many answers on the internet, and from AI tools, still use UIKit, the older library, with names such as `UIViewController`. It works, but it is another way of thinking. Say “SwiftUI” when you search.

### Practice

1. What happens on the screen when you leave out `@State` in `DiceView`? What will the compiler say first?
2. Add a label to `DiceView` that shows how often you have rolled.
3. Which of these do you mark with `@State`: a list of pieces that never changes; the text in a search field; the sum of all minutes?

## Project: a practice log that remembers

Lea wants to see how many days in a row she has practised. We build the part behind the screen, as a program for the terminal. The same structs could later stand behind a SwiftUI view.

### Step 1: the data

A day is a number here, day 1, day 2 and so on, so that the example shows the same thing whenever you run it. In an app you would use `Date` and `Calendar`.

```swift
struct Session: Codable {
    let day: Int
    let piece: String
    let minutes: Int
}
```

### Step 2: the questions

How long is the row of days up to today? Put the days into a set, start at today and walk back until one is missing. If there is nothing yet for today, the row still stands, because the day isn’t over. So the walk starts yesterday.

```swift
func streak(today: Int) -> Int {
    let days = Set(sessions.map(\.day))
    var day = days.contains(today) ? today : today - 1
    var length = 0
    while days.contains(day) {
        length += 1
        day -= 1
    }
    return length
}
```

### Step 3: words into commands

An enum describes what the user may ask for, and its initialiser reads the line. If the line makes no sense, there is no command.

### The whole program

This file is there from yesterday:

```text file=practice.json
[{"day":1,"minutes":20,"piece":"scales"},
 {"day":3,"minutes":25,"piece":"waltz"},
 {"day":4,"minutes":30,"piece":"waltz"}]
```

```swift run in="show|add waltz 15|add scales|show|quit"
import Foundation

struct Session: Codable {
    let day: Int
    let piece: String
    let minutes: Int
}

struct PracticeLog {
    private(set) var sessions: [Session] = []
    private let file: URL

    init(file: URL) throws {
        self.file = file
        guard FileManager.default.fileExists(atPath: file.path) else {
            return
        }
        let data = try Data(contentsOf: file)
        sessions = try JSONDecoder().decode([Session].self, from: data)
    }

    mutating func add(_ session: Session) throws {
        sessions.append(session)
        try JSONEncoder().encode(sessions)
            .write(to: file, options: .atomic)
    }

    func streak(today: Int) -> Int {
        let days = Set(sessions.map(\.day))
        var day = days.contains(today) ? today : today - 1
        var length = 0
        while days.contains(day) {
            length += 1
            day -= 1
        }
        return length
    }

    var byPiece: [(piece: String, minutes: Int)] {
        Dictionary(grouping: sessions, by: \.piece)
            .map { ($0.key, $0.value.reduce(0) { $0 + $1.minutes }) }
            .sorted { $0.1 > $1.1 }
    }
}

enum Command {
    case add(piece: String, minutes: Int)
    case show, quit

    init?(_ line: String) {
        let words = line.split(separator: " ").map(String.init)
        switch words.first {
        case "show": self = .show
        case "quit": self = .quit
        case "add":
            guard words.count == 3, let minutes = Int(words[2]),
                  minutes > 0 else { return nil }
            self = .add(piece: words[1], minutes: minutes)
        default: return nil
        }
    }
}

func run(today: Int) throws {
    let file = URL(fileURLWithPath: "practice.json")
    var log = try PracticeLog(file: file)

    while let line = readLine() {
        guard let command = Command(line) else {
            print("add PIECE MINUTES, show, or quit")
            continue
        }
        switch command {
        case .add(let piece, let minutes):
            try log.add(Session(day: today, piece: piece,
                                minutes: minutes))
            print("Saved")
        case .show:
            for (piece, minutes) in log.byPiece {
                print("\(piece): \(minutes) min")
            }
            print("Days in a row: \(log.streak(today: today))")
        case .quit:
            return
        }
    }
}

do {
    try run(today: 5)
} catch {
    print("The log can't be used: \(error)")
}
```

```output
waltz: 55 min
scales: 20 min
Days in a row: 2
Saved
add PIECE MINUTES, show, or quit
waltz: 70 min
scales: 20 min
Days in a row: 3
```

Day 2 is missing, so the row began on day 3. After today’s entry it is three days long.

`private(set)` lets everyone read the sessions and only the struct itself change them, and that keeps the file and the memory equal. If the file is damaged, `decode` throws, and the program stops before it writes anything. Starting with an empty list instead would have overwritten Lea’s work at the next `add`.

### Practice

1. Add a command `undo` that removes the last session. Which places does the compiler lead you to?
2. When two pieces have the same number of minutes, their order changes from run to run. Why? Repair it.
3. Write a test for `streak` with an empty log, and one for a day that has two sessions.
4. Let `add` accept a piece with several words, such as `add Für Elise 20`.

## Quick reference

### Values and collections

| Write | Means |
| --- | --- |
| `let x = 1`, `var x = 1` | Fixed, can change |
| `"\(name): \(n + 1)"` | Text with values in it |
| `1...6`, `0..<6` | With the 6, without it |
| `[Int]`, `[String: Int]`, `Set<Int>` | Array, dictionary, set |
| `a.first`, `a.max()`, `d["x"]` | All optional |
| `d["x", default: 0] += 1` | Count |
| `a.map`, `a.filter`, `a.reduce(0, +)` | Change each, keep some, fold |
| `a.sorted { $0.n > $1.n }` | Largest n first |

### Shapes

| Write | For |
| --- | --- |
| `guard let x else { return }` | Leave early |
| `switch v { case .a(let n): … }` | Every case must be there |
| `struct`, `class`, `enum`, `actor` | Copy, shared, one of several, shared between tasks |
| `extension T { }`, `protocol P { }` | Add to a type, a promise |
| `try`, `try?`, `do { } catch { }` | May fail, optional, deal with it |
| `await f()`, `async let x = f()` | Wait, start side by side |

### SwiftUI

| Mark | For |
| --- | --- |
| `@State` | A value that this view owns |
| `@Binding`, `$x` | A wire to somebody else’s value |
| `@Observable` | A class that views can follow |
| `@Environment` | Something the app provides |
| `@Model`, `@Query` | Stored data, and fetching it |

## Answers

### Your first program

1. `Pupils 16`, then `Pupils 11`. The right side is worked out first with the old value, and `-=` is the short way to write such a step.
2. The closing quote after `Idris` is missing, and `print` begins with a small letter. Swift complains about the quote first, because it can’t tell where the text ends.
3. Give the numbers names, so that next year’s price has one place.

   ```swift run
   let fee = 24
   let pupils = 14
   print("Income:", fee * pupils * 4)
   ```

   ```output
   Income: 1344
   ```

### Values and text

1. `3 1 3.5`. Two `Int`s give an `Int`, `%` gives the rest, and two `Double`s divide exactly.
2. Division gives the hours, and the rest is the minutes.

   ```swift run
   let all = 100
   print("\(all / 60) h \(all % 60) min")
   ```

   ```output
   1 h 40 min
   ```

3. 24.50 would have to lose its decimals to become an `Int`, and Swift never throws anything away unasked. 24 written in the program has no type yet, so it can become a `Double` without loss. A *variable* of type `Int` couldn’t.
4. `split` gives the words, and `prefix(1)` the first letter of each.

   ```swift run
   let words = "Lea Moreau".split(separator: " ")
   print("\(words[0].prefix(1))\(words[1].prefix(1))")
   ```

   ```output
   LM
   ```

   With a single name, `words[1]` would stop the program. For real names, use a loop over all the words.

### The dice decide

1. Three: `2 1`, `3 1` and `3 2`. For `a = 1` the range `1..<1` is empty, which is allowed.
2. `for n in 1...10 { print("\(n) x 2 = \(n * 2)") }`. With `0...10` you’d get eleven lines.
3. Six of the 36 combinations give 7, so about one in six, near 1,667.

   ```swift
   var sevens = 0
   for _ in 1...10_000 {
       let sum = Int.random(in: 1...6) + Int.random(in: 1...6)
       if sum == 7 { sevens += 1 }
   }
   print(sevens)
   ```

   Rolling once with `Int.random(in: 2...12)` would be wrong. It makes 2 as likely as 7.
4. The cases are `0`, `1..<15`, `15...45` and `46...`, a range without an end. The negative numbers are left, and `default` has to catch them. Call them `impossible` rather than `nothing`, so that a mistake elsewhere is seen.

### Lists, dictionaries and sets

1. `1 9`. `b` got a copy, and the change to `a` came later.
2. Convert both before dividing.

   ```swift run
   let minutes = [25, 0, 40, 15]
   print(Double(minutes.reduce(0, +)) / Double(minutes.count))
   ```

   ```output
   20.0
   ```

   With an empty array this would be 0 divided by 0, which prints `nan`, not a number. Check `isEmpty` first.
3. Counting needs one line, and sorting the keys makes the order fixed.

   ```swift run
   var times: [Character: Int] = [:]
   for letter in "allegretto" { times[letter, default: 0] += 1 }
   for letter in times.keys.sorted() {
       print(letter, times[letter]!, terminator: "  ")
   }
   print()
   ```

   ```output
   a 1  e 2  g 1  l 2  o 1  r 1  t 2
   ```

   The `!` is safe for once: the key came out of this very dictionary, one line earlier.
4. Turn both lists into sets. `first.intersection(second)` gives what both can play, `first.subtracting(second)` what only the first can.

### A value that may be missing

1. `Int?`, `Int?`, `Int?` and `Int`. Text may not be a number, an array may be empty, a key may be missing. But every text has a length.
2. `5 none`. The first word exists and has five letters. No word equals `"x"`, so `first` with a condition gives `nil`, and `??` steps in.
3. Loop until both questions get a yes.

   ```swift run in="ten|10"
   var age: Int?
   while age == nil {
       guard let line = readLine() else { break }
       age = Int(line)
       if age == nil { print("Digits, please") }
   }
   print(age ?? 0)
   ```

   ```output
   Digits, please
   10
   ```

   The `guard` covers the end of the input. Without it, the loop would go on asking somebody who has left.
4. Two different things: the pupil isn’t in the list, or she is and has no number. The reader can’t see which. An enum with the cases `unknown`, `noPhone` and `phone(String)` says it in words.

### Functions and closures

1. The body is `count * minutes`, and the call reads `lessons(4, of: 30)`. Without the underscore it would be `lessons(count: 4, of: 30)`.
2. Filter first, so that less work is left for the rest.

   ```swift run
   let names = ["Lea", "Omar", "Ines"]
   let long = names.filter { $0.count > 3 }.map { $0.uppercased() }
   print(long.sorted())
   ```

   ```output
   ["INES", "OMAR"]
   ```

3. `[3, 2, 1]`. The closure answers “does the first belong before the second?”, and here the larger one does.
4. Parameters are constants. Either make a copy inside, `var x = x`, and return the result, or declare `x: inout Int` if the caller’s own variable should change. The first is easier to follow.

### Structs and classes

1. 2, because `b` is a copy. With a class, `a` and `b` would be the same room, and the answer would be 5.
2. It’s a computed property like the others:

   ```swift
   var perPersonText: String {
       String(format: "%.2f euros", each)
   }
   ```

   You need `import Foundation` for the formatting. The number itself stays exact.
3. Each share is 17.60 and becomes 18.00. That is 0.40 too much for each and 2.00 in all, so the waiter gets 10 instead of 8.
4. Change `let pizza` to `var pizza`. Or make a changed copy and give it a new name: `var more = pizza`, then `more.join(1)`. The second leaves the original as it was.

### Enums and protocols

1. `switch must be exhaustive`, with the missing case in a note. You learn every place in the program that has to know about moved lessons.
2. Take the minutes out of the one case that has them.

   ```swift run
   enum Lesson {
       case planned, done(minutes: Int), cancelled(reason: String)
   }

   func total(_ lessons: [Lesson]) -> Int {
       var sum = 0
       for case .done(let minutes) in lessons { sum += minutes }
       return sum
   }
   print(total([.done(minutes: 30), .planned, .done(minutes: 45)]))
   ```

   ```output
   75
   ```

   `for case` skips everything that doesn’t match.
3. You write `<`. Swift writes `==`.

   ```swift run
   struct Pupil: Comparable {
       let name: String
       let fee: Int
       static func < (a: Pupil, b: Pupil) -> Bool { a.name < b.name }
   }

   let all = [Pupil(name: "Omar", fee: 24), Pupil(name: "Lea", fee: 24),
              Pupil(name: "Ines", fee: 30)]
   print(all.sorted().map(\.name))
   ```

   ```output
   ["Ines", "Lea", "Omar"]
   ```

   `Comparable` includes `Equatable`, so naming the first is enough.
4. `45.hours`, which is 0.75. Every `Int` in this program has it now, the number of pupils too. Add things to common types sparingly.

### Errors, files and tests

1. The first throws `badMinutes`, because `Int("-5")` works and the check `minutes >= 0` fails. The second has three parts and throws `noColon`, which is a misleading name for it. A case `wrongShape` would be more honest.
2. `let minutes = (try? parse(line))?.minutes ?? 0`. You lose the reason. In a sum that may be fine. When a person typed the line, tell her.
3. With `String?` the old file still loads, and `piece` is `nil`. With a plain `String`, `decode` throws, because the key is missing and there is no value to put in. Make new properties optional when old files are around.
4. Optional; `throws`; optional. When there is only one possible reason, `nil` says enough. A file can fail for many reasons, and somebody will want to know which.

### Waiting without freezing

1. Six seconds one after the other, about three side by side.
2. Only the inside changes, and that is the advantage of an actor.

   ```swift run
   actor Tally {
       private var minutes: [String: Int] = [:]
       func add(_ more: Int, for name: String) {
           minutes[name, default: 0] += more
       }
       func total(of name: String) -> Int { minutes[name] ?? 0 }
   }

   let tally = Tally()
   await tally.add(25, for: "Lea")
   await tally.add(15, for: "Lea")
   print(await tally.total(of: "Lea"), await tally.total(of: "Tom"))
   ```

   ```output
   40 0
   ```

3. An ordinary function can’t pause. Mark it `async`, and its callers then need `await` too. Or start the work with `Task { … }` inside it. The function then returns at once, and the task finishes later.
4. That you can’t change it: `total` is a `let` constant. The race is gone, and so is the counting. Constants are safe to share because nobody can write to them, which helps for everything that needn’t change.

### An app with SwiftUI

1. Nothing would move. But it doesn’t get that far: `body` may not change the view’s own properties, so the compiler says that `self` is immutable. `@State` keeps the value outside the struct, where a change is allowed and noticed.
2. Add `@State private var rolls = 0`, then `rolls += 1` in the button, and `Text("Rolled \(rolls) times")` in the stack. You don’t tell the text to update.
3. Only the search field. The list never changes, so `let` will do. The sum can be computed from the minutes, and a stored copy could fall out of date.

### Project: a practice log that remembers

1. Add `case undo` to the enum, and the `switch` in `run` no longer compiles until you handle it. The initialiser won’t complain, because it has a `default`, so you must remember the line for `"undo"` yourself. In `PracticeLog`, a method `undo()` calls `_ = sessions.popLast()` and saves. (`removeLast()` would stop the program on an empty log.)
2. The dictionary from `Dictionary(grouping:)` has no fixed order, and the comparison calls equal minutes equal. Give it a second question: `.sorted { ($0.1, $1.0) > ($1.1, $0.0) }` compares the minutes first, then the names, and the swapped names put a before b.
3. The empty log should give 0. Two sessions on day 5 and nothing else should give 1. The set makes one day out of both. A version that counted sessions would say 2, and this is the test that would catch it.
4. The minutes are the last word, and everything between is the piece: `words.dropFirst().dropLast().joined(separator: " ")`. The check becomes `words.count >= 3` with `Int(words[words.count - 1])`.
