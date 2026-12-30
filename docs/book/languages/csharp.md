# C#

## Your first program

Vera and Nell run an escape room business called Two Keys. Their first room is a cellar with three locks, and a team has sixty minutes to get out. The Hendersons needed 47.

```csharp run
Console.WriteLine("Cellar: the Hendersons are out!");
Console.WriteLine(60 - 47);
```

```output
Cellar: the Hendersons are out!
13
```

`Console` is the terminal, and `WriteLine` writes a line to it. The dot means “of the console”. Text goes between double quotes. A sum doesn’t, so C# works it out. Every instruction ends with a semicolon. The name of the language is said “see sharp”, by the way, and typing C# into a search box works fine.

### Get C#

C# comes with **.NET**, the kit that builds and runs it. Go to dotnet.microsoft.com, open Download, and take the .NET **SDK**, version 10 or newer. There is one for Windows, Mac and Linux. Open a new terminal afterwards and ask:

```console
dotnet --version
```

For writing, Visual Studio Code with the C# Dev Kit extension works everywhere. On Windows many people use Visual Studio, which is a different and much bigger program with a confusingly similar name.

Make a folder, save the two lines above in it as `keys.cs`, and run the file:

```console
dotnet run keys.cs
```

The first run takes a few seconds, because your program is translated before it starts. Running a single file like this is new in .NET 10. Larger programs are **projects**, folders made with `dotnet new console`, in which you type only `dotnet run`. The code inside is the same.

Older lessons begin with `class Program` and `static void Main(string[] args)` wrapped around everything. That still works. Today, one file of your program may skip it and start with instructions, and C# adds the wrapping.

### The missing semicolon

```csharp run fail
Console.WriteLine("Cellar: 13 minutes left")
Console.WriteLine("Library: closed");
```

```output
main.cs(1,45): error CS1002: ; expected

The build failed. Fix the build errors and run again.
```

The numbers in brackets are the line and the column. `CS1002` is the number of this kind of error, and typing it into a search engine leads to a page about it. Nothing was printed, not even the correct second line, because C# translates the whole file before it runs any of it.

Text after `//` is a **comment**. C# skips it, and people don’t.

### Practice

1. What does `Console.WriteLine("60 - 47");` print?
2. Find three mistakes by reading.

   ```csharp
   console.WriteLine("Two Keys");
   Console.WriteLine('Open from 10');
   Console.WriteLine("Closed on Mondays")
   ```

3. `Console.Write` writes without going to a new line. Print `Time left: 13 minutes` with two instructions, one for the text and one for a sum.
4. Make a door sign for a room: its name, the number of players, and the price for six people at 22 euros each, calculated by the program.

## Values

```csharp run
int players = 5;
double price = 22.5;
string room = "Cellar";
bool booked = true;

double total = players * price;
Console.WriteLine($"{room}: {players} players pay {total} euros");
Console.WriteLine($"With two decimals: {total:F2}, booked: {booked}");

players = 6;
players += 1;
Console.WriteLine(players);
```

```output
Cellar: 5 players pay 112.5 euros
With two decimals: 112.50, booked: True
7
```

Every variable has a **type**, written in front of its name: `int` for whole numbers, `double` for numbers with decimals, `string` for text, `bool` for `true` and `false`. The type stays. The value may change, and then you write the name without the type.

A `$` before the quotes lets you put values into the text, between curly brackets. `:F2` shows two decimals. On a computer set to German or French you may see `112,50`, because .NET follows the habits of the country.

If the right side makes the type clear, `var` saves you from writing it twice: `var room = "Cellar";`. It is still a `string`, for good. And `const int Minutes = 60;` makes a value that can’t change.

```csharp run fail
int players = 5;
players = "five";
int half = 2.5;
```

```output
main.cs(2,11): error CS0029: Cannot implicitly convert type 'string' to 'int'
main.cs(3,12): error CS0266: Cannot implicitly convert type 'double' to 'int'. An explicit conversion exists (are you missing a cast?)
main.cs(3,5): warning CS0219: The variable 'half' is assigned but its value is never used

The build failed. Fix the build errors and run again.
```

C# won’t put text into a number, nor a `double` into an `int`, where the .5 would get lost. If you accept the loss, say so with a **cast**: `(int)2.5` is 2.

### Numbers

```csharp run
int minutes = 200;
Console.WriteLine(minutes / 60);
Console.WriteLine(minutes % 60);
Console.WriteLine(minutes / 60.0);

double a = 0.1 + 0.2;
decimal b = 0.1m + 0.2m;
Console.WriteLine(a);
Console.WriteLine(b);
```

```output
3
20
3.3333333333333335
0.30000000000000004
0.3
```

Between two `int` values, `/` drops the rest and `%` gives you the rest. One `double` is enough to get decimals.

The third number type is there for money. A `double` stores 0.1 only nearly, since it counts in halves, quarters and eighths. A `decimal` counts in tenths, as people do. Its values end in `m`. Use it for prices.

### Text

```csharp run
string team = "  The Hendersons ";
string t = team.Trim();
Console.WriteLine(t.Length);
Console.WriteLine(t.ToUpper());
Console.WriteLine(t.Replace("The ", ""));
Console.WriteLine(t.Contains("son"));
Console.WriteLine(t[0]);
Console.WriteLine(t[4..8]);
Console.WriteLine(t == "The Hendersons");
```

```output
14
THE HENDERSONS
Hendersons
True
T
Hend
True
```

These give you a new text and leave the old one as it was. Positions start at 0. `t[4..8]` takes positions 4 to 7, because the end isn’t included. `==` compares the letters, so you don’t need a special method for that, as you do in Java.

### Ask a question

```csharp run in="Vera|5"
Console.Write("Your name? ");
string? name = Console.ReadLine();
Console.Write("How many players? ");
int players = int.Parse(Console.ReadLine() ?? "0");
Console.WriteLine($"{name}, that is {players * 22} euros.");
```

```output
Your name? How many players? Vera, that is 110 euros.
```

`ReadLine` waits for a line and gives it back as text, and `int.Parse` makes a number of it. The question marks are about the case that no line comes at all. A later chapter explains them. For now, read `?? "0"` as “or a zero, if there is nothing”.

### Practice

1. What does this print? `int a = 7; int b = a / 2; Console.WriteLine(b * 2);`
2. A team was out after 2,860 seconds. Print it as `47:40`. The format `:D2` fills a whole number up to two digits.
3. `double share = 1 / 3;` gives 0. Why? Give two repairs.
4. Ask for a word and print its first and last letter. `word[^1]` counts from the end.
5. Six players share a bill of 130 euros. Print what each pays as a `decimal` with two decimals. Multiply it by six. What does Nell do with the difference?

## Choosing and repeating

```csharp run
int players = 7;

if (players < 2)
{
    Console.WriteLine("Bring a friend");
}
else if (players <= 6)
{
    Console.WriteLine("The cellar is yours");
}
else
{
    Console.WriteLine("You need two rooms");
}

string price = players >= 5 ? "group" : "normal";
Console.WriteLine(price);
```

```output
You need two rooms
group
```

The condition stands in round brackets, and C# takes the first branch that is true. `&&` means and, `||` or, `!` not. The curly brackets get lines of their own in C#. That is custom and not law, but your editor will do it for you anyway. `a ? b : c` is the short form for choosing between two values.

### Switch

```csharp run
int minutes = 52;

string prize = minutes switch
{
    < 30 => "a free game",
    < 45 => "a photo",
    <= 60 => "a handshake",
    _ => "a key to the back door"
};
Console.WriteLine(prize);
```

```output
a handshake
```

This `switch` gives back a value. It goes through the cases from the top and takes the first that fits, and `_` catches the rest. There is an older form with `case` and `break` that runs instructions. You will meet it in older code and can read it now.

### Loops

```csharp run
for (int lockNumber = 1; lockNumber <= 3; lockNumber++)
{
    Console.Write($"lock {lockNumber}  ");
}
Console.WriteLine();

int left = 60;
int hints = 0;
while (left > 20)
{
    left -= 12;
    hints++;
}
Console.WriteLine($"{hints} hints, {left} minutes left");
```

```output
lock 1  lock 2  lock 3
4 hints, 12 minutes left
```

A `for` has a start, a condition, and a step. A `while` has only the condition, for when you don’t know how often. `break` leaves a loop, and `continue` goes to its next round.

### Build it: a calculator that forgives

The sisters do their sums on the computer at the desk, often with a phone in the other hand. Typing mistakes must not stop the program.

```csharp run in="60 - 47|22 x 6|tea|130 / 0|7,5 + 1|stop"
using System.Globalization;

while (true)
{
    Console.Write("> ");
    string line = Console.ReadLine() ?? "stop";
    if (line == "stop") break;

    string[] p = line.Replace(',', '.').Split(' ');
    var c = CultureInfo.InvariantCulture;
    if (p.Length != 3
        || !double.TryParse(p[0], c, out double a)
        || !double.TryParse(p[2], c, out double b))
    {
        Console.WriteLine("Write it like: 60 - 47");
        continue;
    }

    string answer = p[1] switch
    {
        "+" => $"{a + b}",
        "-" => $"{a - b}",
        "*" or "x" => $"{a * b}",
        "/" when b == 0 => "Not even Nell can do that.",
        "/" => $"{a / b}",
        _ => $"I don't know {p[1]}"
    };
    Console.WriteLine(answer);
}
```

```output
> 13
> 132
> Write it like: 60 - 47
> Not even Nell can do that.
> 8.5
>
```

`TryParse` is the polite sister of `Parse`. It doesn’t stop the program when the text isn’t a number. It answers `true` or `false`, and puts the number into the variable after `out`, which you can make on the spot. `Split(' ')` cuts the line at the spaces into an **array**, a fixed row of values.

`CultureInfo.InvariantCulture` says that the decimal sign is a point, on every computer in the world. The line before it turns commas into points, so both ways of typing work. `when` adds a condition to a case. Without that line, a `double` divided by zero gives infinity, which looks odd on a bill.

### Practice

1. What does `for (int i = 10; i > 0; i -= 4) Console.Write($"{i} ");` print?
2. Print the numbers 1 to 20, with `lock` for multiples of 3, `key` for multiples of 5, and `lockkey` for both.
3. Give the calculator the operation `^`, with `Math.Pow(a, b)`, and `%`.
4. Write a combination lock: the code is 471, the player has five tries, and after each wrong one hears whether the code is higher or lower.
5. Why does this `switch` never give a photo? `minutes switch { <= 60 => "a handshake", < 45 => "a photo", _ => "" }`. C# refuses to build it. Which rule did it apply?

## Lists and dictionaries

```csharp run
List<int> times = [47, 58, 35];
times.Add(61);
times.Remove(58);
times.Insert(0, 52);

Console.WriteLine(times.Count);
Console.WriteLine($"first {times[0]}, last {times[^1]}");
foreach (int t in times)
{
    Console.Write($"{t} ");
}
Console.WriteLine();

times.Sort();
Console.WriteLine(string.Join(", ", times));
```

```output
4
first 52, last 61
52 47 35 61
35, 47, 52, 61
```

A `List<int>` is a row of whole numbers that can grow. The square brackets fill it at the start. `foreach` takes the items one by one. Printing a list directly shows only the name of its type, so glue the items together with `string.Join`.

An array, `int[] codes = [4, 7, 1];`, has a fixed length, and asks for it with `Length`, not `Count`. Use a list unless the number of things never changes.

```csharp run fail
List<string> rooms = ["Cellar", "Library"];
Console.WriteLine("Third room:");
Console.WriteLine(rooms[2]);
```

```output
Third room:
Unhandled exception. System.ArgumentOutOfRangeException: Index was out of range. Must be non-negative and less than the size of the collection. (Parameter 'index')
   at System.Collections.Generic.List`1.get_Item(Int32 index)
   at Program.<Main>$(String[] args) in main.cs:line 3
```

Two rooms have the positions 0 and 1. The program was running already when it met the problem, so the first line did appear. This is an **exception**. Look for the line with your own file in it, at the end of the message: `main.cs:line 3`.

### Dictionaries

```csharp run
Dictionary<string, int> best = new()
{
    ["Cellar"] = 35,
    ["Library"] = 41
};
best["Attic"] = 58;
best["Cellar"] = 33;

Console.WriteLine(best["Cellar"]);
if (best.TryGetValue("Garden", out int time))
    Console.WriteLine(time);
else
    Console.WriteLine("Nobody got out of the garden yet");

foreach (var (room, minutes) in best)
{
    Console.WriteLine($"{room,-8}{minutes,4}");
}
```

```output
33
Nobody got out of the garden yet
Cellar    33
Library   41
Attic     58
```

A **dictionary** finds a value by its key. Asking for a key that isn’t there with `best["Garden"]` throws a `KeyNotFoundException`, so ask with `TryGetValue` when you aren’t sure, or `ContainsKey`. The number after the comma in `{room,-8}` is a width: 8 places, and the minus sets it to the left.

If you only care whether something is present, a `HashSet<string>` holds each value once.

### Don’t saw at the branch

```csharp run fail
List<string> props = ["rope", "rusty key", "lamp"];
foreach (string p in props)
{
    if (p.StartsWith("rusty")) props.Remove(p);
}
```

```output
Unhandled exception. System.InvalidOperationException: Collection was modified; enumeration operation may not execute.
   at System.Collections.Generic.List`1.Enumerator.MoveNext()
   at Program.<Main>$(String[] args) in main.cs:line 2
```

You can’t change a list while `foreach` walks over it. `props.RemoveAll(p => p.StartsWith("rusty"));` does the job in one line. The arrow is a small function, and there will be many more of them.

### Practice

1. `List<int> a = [1, 2]; var b = a; b.Add(3);` How many items has `a`? How do you make a real copy?
2. The clue book says `"key lamp key rope key lamp"`. Count each word with a dictionary.
3. Find the longest time in a list of times without `Max()` or `Sort()`, using a loop. What do you do with an empty list?
4. Two rooms use `["rope", "lamp", "key"]` and `["key", "mirror", "rope"]`. Print what both need. `HashSet` has `IntersectWith`.

## Methods

```csharp run
decimal Price(int players, bool weekend = false)
{
    decimal each = players >= 5 ? 20m : 22.5m;
    if (weekend) each += 3m;
    return players * each;
}

string Clock(int seconds) => $"{seconds / 60}:{seconds % 60:D2}";

Console.WriteLine(Price(4));
Console.WriteLine(Price(5, weekend: true));
Console.WriteLine(Clock(2860));
```

```output
90.0
115
47:40
```

A **method** begins with the type it gives back, then its name and its parameters. `return` hands over the result and ends the method. If nothing comes back, the type is `void`. `weekend` has a default value, and naming it in the call saves the reader from wondering what `true` means. For a single expression, `=>` replaces the brackets and the `return`.

By custom the names of methods begin with a capital letter in C#, and variables with a small one.

### More than one result

```csharp run
(int Minutes, int Hints) Best(List<(int Minutes, int Hints)> games)
{
    var best = games[0];
    foreach (var g in games)
    {
        if (g.Minutes < best.Minutes) best = g;
    }
    return best;
}

var (m, h) = Best([(47, 2), (35, 6), (58, 0)]);
Console.WriteLine($"{m} minutes with {h} hints");
```

```output
35 minutes with 6 hints
```

Values in round brackets form a **tuple**, a small bundle whose parts can have names. It is good for handing two results back. When the same bundle turns up in several places, it deserves a name of its own, and the chapter on records gives it one.

### Methods as values

```csharp run
int Total(List<int> minutes, Func<int, int> rule)
{
    int sum = 0;
    foreach (int m in minutes) sum += rule(m);
    return sum;
}

List<int> times = [47, 35, 58];
Console.WriteLine(Total(times, m => m));
Console.WriteLine(Total(times, m => m > 50 ? 60 : m));

Action<string> shout = s => Console.WriteLine(s.ToUpper() + "!");
shout("time is up");
```

```output
140
142
TIME IS UP!
```

`m => m * 2` is a **lambda**, a method without a name: the input, an arrow, the result. `Func<int, int>` is the type for one that takes an `int` and gives an `int`, where the last type is always the result. `Action<string>` takes a string and gives nothing back.

### Practice

1. Write `bool IsOpen(string day, int hour)`: closed on Mondays, otherwise open from 10 up to 22.
2. What does this print? `void AddOne(int n) { n++; } int x = 5; AddOne(x); Console.WriteLine(x);` And why does `void AddLamp(List<string> l) { l.Add("lamp"); }` behave differently?
3. Write `(int Min, int Max) Range(List<int> n)` and use both results.
4. Write `void Repeat(int times, Action what)` and use it to print “tick” three times.

## Classes

A game in progress has a clock, a number of hints and some locks. The rules are strict: every hint costs two minutes, and nobody gets a fourth hint.

```csharp run
var game = new Game("Cellar", 60);
game.Pass(20);
for (int i = 1; i <= 4; i++)
{
    if (!game.Hint()) Console.WriteLine("No more hints");
}
Console.WriteLine(game);

class Game(string room, int minutes)
{
    private int hints;

    public string Room { get; } = room;
    public int Left { get; private set; } = minutes;
    public bool Over => Left <= 0;

    public void Pass(int n) => Left = Math.Max(0, Left - n);

    public bool Hint()
    {
        if (hints == 3 || Over) return false;
        hints++;
        Pass(2);
        return true;
    }

    public override string ToString() =>
        $"{Room}: {Left} min left, {hints} hints";
}
```

```output
No more hints
Cellar: 34 min left, 3 hints
```

A **class** is the plan, and `new Game("Cellar", 60)` builds an **object** from it. In a single file, classes stand below the instructions that use them. The brackets behind the class name are its constructor: what you must hand over to get an object.

`hints` is a **field**, a variable inside the object, and `private` hides it from everyone outside. `Room` and `Left` are **properties**. They look like variables from outside, and the class decides what is allowed: anyone may read `Left` with `get`, and only the class itself may change it. `Over` is calculated each time someone asks.

Try to write `game.Left = 60;` from outside, and the compiler refuses. If a team’s clock is ever wrong, there are two methods to look at.

`WriteLine` asks an object for its `ToString`. `override` says that yours replaces the one that every object is born with, which gives only the name of the class.

### Build on a class

```csharp run
List<Lock> door = [new Lock("chain"), new CodeLock("safe", 471)];
foreach (var l in door)
{
    Console.WriteLine($"{l.Name}: {l.Try(471)}");
}

class Lock(string name)
{
    public string Name { get; } = name;
    public virtual bool Try(int code) => false;
}

class CodeLock(string name, int secret) : Lock(name)
{
    public override bool Try(int code) => code == secret;
}
```

```output
chain: False
safe: True
```

`CodeLock` has everything a `Lock` has and answers `Try` in its own way. `virtual` permits that, and `override` does it. The list holds locks of any kind, and each object uses its own version. This is called **inheritance**. Use it when the new thing truly is one of the old things. If you only want to share some work, put it in a method or in an object that both use.

### Belongs to the class

A member marked `static` exists once, for the class and not for each object. `Math.Max` and `Console.WriteLine` are static methods, which is why you never wrote `new Console()`. Constants and small helpers are fine as static members. Values that change are not, since every part of the program can reach them.

### Practice

1. `var a = new Game("Cellar", 60); var b = a; b.Pass(10);` How much time does `a` have left?
2. Give `Game` a method `Bonus(int minutes)`, which adds time but never beyond the time at the start.
3. Write a class `Safe` with a secret code, a method `Open(int code)`, and the rule that it stays shut for good after three wrong codes.
4. What happens if you delete `override` in front of `ToString` in `Game`? Try it and look at the warning.
5. A friend writes `public int left;` in place of the property and says that it does the same. When will she notice a difference?

## Records, enums and patterns

```csharp run
var a = new Team("Hendersons", 5);
var b = new Team("Hendersons", 5);
var bigger = a with { Players = 6 };

Console.WriteLine(a == b);
Console.WriteLine(bigger);
var (name, players) = bigger;
Console.WriteLine($"{name}: {players}");

record Team(string Name, int Players)
{
    public bool IsGroup => Players >= 5;
}
```

```output
True
Team { Name = Hendersons, Players = 6, IsGroup = True }
Hendersons: 6
```

A **record** is a class for data. One line gives you the properties, a readable text, an `==` that compares contents, and `with` for a changed copy. The original never changes. Two ordinary objects are equal only if they are the same object. For `Game` that is right, because two games with twenty minutes left are still two games.

### Enums

```csharp run
Level level = Level.Hard;
Console.WriteLine(level);
Console.WriteLine((int)level);
Console.WriteLine(Enum.TryParse("easy", true, out Level typed));
Console.WriteLine(typed);

enum Level { Easy = 1, Normal, Hard }
```

```output
Hard
3
True
Easy
```

An **enum** is a type with a short list of values. A text could contain “hrad”. A `Level` can’t, because the compiler knows all the names. Inside it is a number, counted up from the one you give. That leaves a hole: `TryParse` also says yes to a text like `"99"`. For typed input, check `Enum.IsDefined(typed)` as well.

### Interfaces, and asking what something is

```csharp run
List<IEvent> log =
[
    new Opened("chain", 12), new Hint(20),
    new Opened("safe", 58), new Escaped(59)
];
foreach (var e in log) Console.WriteLine(Line(e));

string Line(IEvent e) => e switch
{
    Opened { Minute: > 50 } o => $"{o.Lock} at the last moment",
    Opened(var name, var minute) => $"{name} after {minute} min",
    Hint => "a hint",
    Escaped(var minute) => $"out after {minute} min!",
    _ => $"unknown: {e}"
};

interface IEvent { int Minute { get; } }
record Opened(string Lock, int Minute) : IEvent;
record Hint(int Minute) : IEvent;
record Escaped(int Minute) : IEvent;
```

```output
chain after 12 min
a hint
safe at the last moment
out after 59 min!
```

An **interface** is a promise. Whatever has `: IEvent` behind its name must have a `Minute`. By custom the names begin with a capital I. A class can keep several such promises, but build on only one other class.

The `switch` now looks at kinds and contents. `Opened { Minute: > 50 } o` fits only an `Opened` with a late minute, and calls it `o`. `Opened(var name, var minute)` takes the record apart. For a single question there is `is`: `if (e is Hint h) Console.WriteLine(h.Minute);`.

C# can’t know that these three are all the events there will ever be. So it wants the last line, and a new kind of event ends up there. Make that line loud, or you won’t hear about it.

### Practice

1. Write `record Booking(string Room, DateOnly Day, int Players)` and move a booking to the next day. `day.AddDays(1)` helps.
2. `a == b` is true for two equal records. What does it give when both contain a `List<string>` with the same words? Try it.
3. Add an event `Broken(string Lock, int Minute)` without changing `Line`. What is printed?
4. Write a method that takes an `object` and returns “number”, “long text” (over 10 letters), “text” or “something else”, with a `switch`.
5. Would you use a class or a record for: a price list entry, a running clock, a position on a map?

## Nothing there, and things that fail

```csharp run fail
string? note = null;
Console.WriteLine(note.Length);
```

```output
main.cs(2,19): warning CS8602: Dereference of a possibly null reference.
Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.
   at Program.<Main>$(String[] args) in main.cs:line 2
```

Two messages came. The first is a **warning** from the compiler, before the program ran: this may be `null`, the word for “nothing here”. The second is the crash that the warning was about, a `NullReferenceException`. Read your warnings.

`string?` says that the text may be missing, and `string` without the question mark promises that it’s there. The compiler checks that you ask before you use a value that may be missing. This also works for numbers: an `int?` is a whole number or nothing.

```csharp run
Dictionary<string, string?> hints = new()
{
    ["chain"] = "Look up", ["safe"] = null
};

foreach (var (name, hint) in hints)
{
    if (hint is not null) Console.WriteLine(hint.ToUpper());
    Console.WriteLine(hint?.Length ?? 0);
    Console.WriteLine($"{name}: {hint ?? "no hint for this one"}");
}

int? best = null;
best ??= 60;
Console.WriteLine(best);
```

```output
LOOK UP
7
chain: Look up
0
safe: no hint for this one
60
```

| Write | Means |
| --- | --- |
| `x is not null` | Is there something? |
| `x?.Length` | The length, or `null` if `x` is missing |
| `x ?? 0` | `x`, or 0 if it’s missing |
| `x ??= 60` | Fill it only if it’s missing |
| `x!` | “Trust me”: no warning, and no safety |

The exclamation mark changes nothing while the program runs. It only silences the compiler. If you catch yourself typing it to get rid of a warning, the warning was probably right.

### Exceptions

```csharp run
int Players(string text)
{
    int n = int.Parse(text);
    if (n is < 2 or > 6)
        throw new ArgumentOutOfRangeException(null, $"2 to 6, not {n}");
    return n;
}

foreach (string text in new[] { "4", "four", "9" })
{
    try
    {
        Console.WriteLine($"Room for {Players(text)}");
    }
    catch (FormatException)
    {
        Console.WriteLine($"'{text}' is not a number");
    }
    catch (ArgumentException e)
    {
        Console.WriteLine($"Sorry: {e.Message}");
    }
    finally
    {
        Console.WriteLine("--");
    }
}
```

```output
Room for 4
--
'four' is not a number
--
Sorry: 2 to 6, not 9
--
```

`throw` stops the method and looks for a `catch` that fits, first here, then in the method that called, and so on up. `finally` runs in every case. An `ArgumentOutOfRangeException` is a kind of `ArgumentException`, so the second `catch` takes it.

Catch what you can do something about. An empty `catch { }` hides the disk that is full and your own typing mistakes alike. To pass an exception on after writing it down, use `throw;` alone. `throw e;` works too, but loses the trace of where it began.

Exceptions are for what shouldn’t happen. That people type nonsense is certain, and for that you have `TryParse`.

### Practice

1. What do these give if `s` is `null`? `s?.ToUpper()`, `s ?? "x"`, `s!.Length`.
2. Write `int? BestTime(List<int> times)`, which gives `null` for an empty list. Use it with `??`.
3. Which exception does each throw? `int.Parse("")`, `new List<int>()[0]`, `10 / zero` with an `int zero = 0`, and `10.0 / zero`.
4. In the exceptions program, put `catch (Exception)` above the other two. What does the compiler say, and why is it right?

## Questions about lists: LINQ

At the end of the month Vera wants to know which room is too easy. All she has is a list of games.

```csharp run
List<Play> plays =
[
    new("Cellar", 47, true), new("Library", 60, false),
    new("Cellar", 35, true), new("Attic", 58, true),
    new("Library", 52, true)
];

var fast = plays
    .Where(p => p.Won && p.Minutes < 55)
    .OrderBy(p => p.Minutes)
    .Select(p => $"{p.Room} {p.Minutes}");
Console.WriteLine(string.Join(", ", fast));

Console.WriteLine(plays.Count(p => p.Won));
Console.WriteLine(plays.Average(p => p.Minutes));
Console.WriteLine(plays.MinBy(p => p.Minutes)?.Room);
Console.WriteLine(plays.Any(p => p.Minutes > 60));

record Play(string Room, int Minutes, bool Won);
```

```output
Cellar 35, Cellar 47, Library 52
4
50.4
Cellar
False
```

This family of methods is called **LINQ**. Read the chain from top to bottom: keep some with `Where`, put them in order with `OrderBy`, turn each into something else with `Select`. Other languages call these filter, sort and map. The list `plays` isn’t changed.

The shorter methods below give a single answer. Put `ThenBy` after `OrderBy` for a draw, and `OrderByDescending` for the largest first.

### Groups

```csharp run
List<Play> plays =
[
    new("Cellar", 47), new("Library", 60), new("Cellar", 35),
    new("Attic", 58), new("Library", 52)
];

var rooms = plays
    .GroupBy(p => p.Room)
    .Select(g => new
    {
        Room = g.Key,
        Games = g.Count(),
        Average = g.Average(p => p.Minutes)
    })
    .OrderBy(r => r.Average);

foreach (var r in rooms)
{
    Console.WriteLine($"{r.Room,-8}{r.Games,3}{r.Average,7:F1}");
}

record Play(string Room, int Minutes);
```

```output
Cellar    2   41.0
Library   2   56.0
Attic     1   58.0
```

`GroupBy` makes one group for each room. A group has a `Key` and can be treated like a list. `new { ... }` without a class name builds a small object on the spot, an **anonymous type**, good for a result that lives only a few lines.

### It waits until you look

```csharp run
List<int> times = [47, 35];
var quick = times.Where(t => t < 50);
var saved = times.Where(t => t < 50).ToList();

times.Add(20);
Console.WriteLine(quick.Count());
Console.WriteLine(saved.Count);
```

```output
3
2
```

`quick` isn’t a list. It is a question that is asked anew each time somebody reads it, so it sees the 20 that came later. `ToList()` asks once and keeps the answer. Use it when you will read the result more than once, or when the source may change.

### Practice

1. From the first list, print the names of all rooms without repeats, in alphabetical order. Look for `Distinct`.
2. What does this give? `Enumerable.Range(1, 5).Where(n => n % 2 == 1).Sum()`
3. Which room has the best share of won games? Group, then use `Count` with and without a condition. Mind the whole-number division.
4. `First(p => p.Room == "Garden")` stops the program. What does `FirstOrDefault` do, and what must you do then?
5. Someone writes `plays.Where(p => { Console.WriteLine("!"); return true; });` and nothing is printed. Why?

## Waiting: async and await

The website asks three suppliers whether they have a brass lock. Each answers when it likes.

```csharp run
using System.Diagnostics;

async Task<int> Ask(string shop, int ms)
{
    await Task.Delay(ms);
    return shop.Length;
}

var clock = Stopwatch.StartNew();
int one = await Ask("Lockwood", 200);
int two = await Ask("Brass & Co", 200);
long slow = clock.ElapsedMilliseconds;

clock.Restart();
Task<int> a = Ask("Lockwood", 200);
Task<int> b = Ask("Brass & Co", 200);
int[] both = await Task.WhenAll(a, b);
long fast = clock.ElapsedMilliseconds;

Console.WriteLine($"{one + two} locks, {both.Sum()} locks");
Console.WriteLine($"Together is faster: {fast < slow}");
```

```output
18 locks, 18 locks
Together is faster: True
```

A **task** is work that will be finished later. `Task<int>` will deliver an `int`. `await` waits for it and takes the result out, and meanwhile the thread is free for something else, such as moving a window or answering another visitor. A method that uses `await` is marked `async`.

The first half waits for one shop and then asks the next, about 400 milliseconds in all. In the second half both questions are on their way before the first `await`, so it takes about 200. If one answer doesn’t depend on the other, start both first.

### Failing and giving up

```csharp run
async Task<string> Ask(string shop, CancellationToken stop)
{
    await Task.Delay(shop == "Attic Ltd" ? 5000 : 20, stop);
    if (shop == "Rusty") throw new InvalidOperationException("closed");
    return $"{shop} has two";
}

foreach (string shop in new[] { "Lockwood", "Rusty", "Attic Ltd" })
{
    using var limit = new CancellationTokenSource(300);
    try
    {
        Console.WriteLine(await Ask(shop, limit.Token));
    }
    catch (OperationCanceledException)
    {
        Console.WriteLine($"{shop} takes too long");
    }
    catch (InvalidOperationException e)
    {
        Console.WriteLine($"{shop}: {e.Message}");
    }
}
```

```output
Lockwood has two
Rusty: closed
Attic Ltd takes too long
```

An exception inside a task appears at the `await`, and you catch it there as usual. The `CancellationToken` is a message you can pass down: please stop. The methods in .NET that may take long accept one. `using` tidies up the source at the end of each round.

Two rules save much trouble. Never write `async void` for a method of your own, because nobody can await it, and an exception in it can end the whole program. Return a `Task`. The one exception is a method that a window calls when somebody clicks a button. And don’t call `.Result` or `.Wait()` on a task to avoid writing `async`. It blocks the thread, and in a program with windows it can hang for ever.

### Practice

1. `Task<int> t = Ask("Lockwood", 200); Console.WriteLine(t);` prints something odd. What is missing?
2. Ask five shops at once with `Select` and `Task.WhenAll`, and print the largest answer.
3. The compiler warns: “Because this call is not awaited, execution of the current method continues”. When would that be a real mistake?
4. A method reads a file, which takes one second, and then computes for ten seconds. Which part does `await` help with?

## Files, JSON and a web API

```csharp run
#:property PublishAot=false
using System.Text.Json;

string[] lines = ["Hendersons;47", "Night Shift;x", "Mill Road;35"];
await File.WriteAllLinesAsync("today.csv", lines);

List<Result> results = [];
foreach (string line in await File.ReadAllLinesAsync("today.csv"))
{
    string[] p = line.Split(';');
    if (p.Length == 2 && int.TryParse(p[1], out int m))
        results.Add(new Result(p[0], m));
    else
        Console.WriteLine($"Can't read: {line}");
}

string json = JsonSerializer.Serialize(results);
File.WriteAllText("today.json", json);
Console.WriteLine(json);

var back = JsonSerializer.Deserialize<List<Result>>(json);
Console.WriteLine(back?[1].Team);
Console.WriteLine(File.Exists("yesterday.json"));

record Result(string Team, int Minutes);
```

```output
Can't read: Night Shift;x
[{"Team":"Hendersons","Minutes":47},{"Team":"Mill Road","Minutes":35}]
Mill Road
False
```

`File` reads and writes whole files in one line. A missing file throws a `FileNotFoundException`. For large files there is `File.ReadLines`, which hands you one line at a time. `Serialize` turns objects into **JSON**, the format in which programs talk to each other, and `Deserialize` builds them again.

The first line begins with `#:`, an instruction for `dotnet run` and not for C#. A single-file program is prepared for a very compact kind of build that can’t look into your types while it runs, and this form of JSON needs exactly that. The line turns it off. In an ordinary project you don’t need it.

### Answer the web

**ASP.NET Core** is the part of .NET that serves the web. It comes with the SDK, and a small server fits on a page. This one starts, asks itself three questions, and stops.

```csharp run
#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
using System.Net.Http.Json;

var builder = WebApplication.CreateBuilder(args);
builder.Logging.ClearProviders();
var app = builder.Build();
app.Urls.Add("http://127.0.0.1:0");

List<Room> rooms = [new(1, "Cellar", 60)];

app.MapGet("/rooms/{id:int}", (int id) =>
    rooms.Find(r => r.Id == id) is Room r
        ? Results.Ok(r)
        : Results.NotFound());

app.MapPost("/rooms", (NewRoom n) =>
{
    if (string.IsNullOrWhiteSpace(n.Name))
        return Results.BadRequest("name is empty");
    var room = new Room(rooms.Count + 1, n.Name, n.Minutes);
    rooms.Add(room);
    return Results.Created($"/rooms/{room.Id}", room);
});

await app.StartAsync();
using var web = new HttpClient
    { BaseAddress = new Uri(app.Urls.First()) };

Console.WriteLine(await web.GetStringAsync("/rooms/1"));
var made = await web.PostAsJsonAsync("/rooms",
    new NewRoom("Attic", 75));
Console.WriteLine($"{(int)made.StatusCode} {made.Headers.Location}");
var none = await web.GetAsync("/rooms/9");
Console.WriteLine((int)none.StatusCode);
await app.StopAsync();

record Room(int Id, string Name, int Minutes);
record NewRoom(string Name, int Minutes);
```

```output
{"id":1,"name":"Cellar","minutes":60}
201 /rooms/2
404
```

`MapGet` connects an address with a method. `{id:int}` takes a whole number out of the address and hands it over as `id`. For a `POST`, the JSON in the request becomes a `NewRoom`, and what you return becomes JSON again. 200 means fine, 201 created, 404 not found.

For a server that stays, delete everything from `StartAsync` to `StopAsync` and write `app.Run();` there. Take out the line with `ClearProviders`, or the server says nothing, and change the `:0` to a fixed port such as `:5050`. Then open `http://127.0.0.1:5050/rooms/1`. Start larger ones with `dotnet new webapi`. Two things are missing here for real use: the list is gone when the server stops, and two visitors at the same moment can disturb each other in a `List`. A database solves both. The usual library is Entity Framework Core, which lets you ask it questions with LINQ.

### Practice

1. Change the JSON to the easy-to-read form with `new JsonSerializerOptions { WriteIndented = true }` as the second argument. Who is that for?
2. What does `Deserialize` do with `[{"Team":"Night Shift"}]`, where the minutes are missing? Guess, then try.
3. Add `GET /rooms`, which gives all rooms, and `DELETE /rooms/{id:int}`. Which status fits a successful delete?
4. The new id is `rooms.Count + 1`. When does that go wrong?

## Where C# goes from here

### Projects, packages, tests

A finished program is a project. `dotnet new console -o keys` makes a folder with a `Program.cs` and a `keys.csproj`, the file that lists settings and packages. Other people’s work comes from **NuGet**, a public store of packages, most of them free: `dotnet add package Humanizer` fetches one and notes its version. In a single file, a line such as `#:package Humanizer@3.0.1` does the same.

Tests get a project of their own, `dotnet new xunit -o keys.tests`, joined to the first with `dotnet add keys.tests reference keys`. Put `Game` in a file of its own in `keys` and write `public class Game`. Without `public`, another project can’t see it. A test looks like this:

```csharp
public class GameTests
{
    [Fact]
    public void A_hint_costs_two_minutes()
    {
        var game = new Game("Cellar", 60);
        game.Hint();
        Assert.Equal(58, game.Left);
    }

    [Theory]
    [InlineData(3, true)]
    [InlineData(4, false)]
    public void Only_three_hints(int wanted, bool allowed)
    {
        var game = new Game("Cellar", 60);
        bool last = false;
        for (int i = 0; i < wanted; i++) last = game.Hint();
        Assert.Equal(allowed, last);
    }
}
```

`dotnet test` runs them all. `[Fact]` is one test, and `[Theory]` runs once for each line of data. The expected value comes first in `Assert.Equal`.

### Games with Unity

In the Unity editor you place things in a scene and attach scripts to them. A script is a C# class.

```csharp
using UnityEngine;

public class Door : MonoBehaviour
{
    [SerializeField] float speed = 90f;
    bool open;
    float angle;

    public void Unlock() => open = true;

    void Update()
    {
        if (!open || angle >= 90f) return;
        float step = speed * Time.deltaTime;
        transform.Rotate(0f, step, 0f);
        angle += step;
    }
}
```

`MonoBehaviour` is Unity’s class for things that live in a scene. You don’t create it with `new`, and Unity calls `Update` once for every picture it draws. `Time.deltaTime` is the time since the last picture. Multiply by it, and the door opens equally fast on a slow and a quick computer. `[SerializeField]` puts `speed` into the editor, where you can change it without touching code.

Whatever stands in `Update` runs many times a second. Search for objects and load things in `Start`, once, and keep them in a field. Unity uses its own version of .NET, which is behind the newest C#. Unity 6 understands C# 9 (last checked: 2026-12-30), and these lessons use C# 14. File-based programs don’t work there, nor do lists filled with `[1, 2]`, nor constructor brackets behind the name of a class. Write `new List<int> { 1, 2 }`, and a constructor inside the class: `public Game(string room) { ... }`. A `record` needs a small workaround, which Unity’s manual describes. LINQ and `async` are the same.

### Phones and windows

.NET MAUI builds apps for Android, iPhone, Windows and Mac from one project. For Windows alone there are also WPF and WinForms, old, solid, and still used in many offices. In all of them the rules of your program belong in ordinary classes that know nothing about screens. The next chapter builds such a class.

### Practice

1. In the `Door`, what changes for the player if you delete `* Time.deltaTime`?
2. Write an xUnit test that says a finished game gives no hints. Use the class `Game` from the chapter on classes.
3. Why should a game look for the player object in `Start` and not in `Update`?
4. You want `Game` in a console program and in a Unity scene. Which instructions must not appear in the class?

## Project: three rooms

The next room is still a drawing. Before anyone buys wood, Nell wants to play it at the desk, as text: a hall, a study and a cellar, with a lamp and a key. The player types `go down`, `take lamp` or `look`.

### Step 1: the map

```csharp run
var map = World.Build();
var here = map["hall"];
Console.WriteLine(here.Text);
Console.WriteLine(string.Join(", ", here.Exits.Keys));
Console.WriteLine(map[here.Exits["east"]].Text);

record Room(string Text, Dictionary<string, string> Exits,
    List<string> Things, bool Dark = false);

static class World
{
    public static Dictionary<string, Room> Build() => new()
    {
        ["hall"] = new("A hall with a locked front door.",
            new() { ["east"] = "study", ["down"] = "cellar" }, []),
        ["study"] = new("A study. Somebody left in a hurry.",
            new() { ["west"] = "hall" }, ["lamp"]),
        ["cellar"] = new("A cellar. It smells of apples.",
            new() { ["up"] = "hall" }, ["key"], Dark: true)
    };
}
```

```output
A hall with a locked front door.
east, down
A study. Somebody left in a hurry.
```

The rooms are data. An exit is a direction and the name of another room, so a fourth room is one more entry and no new code. That is worth a lot when the designer changes her mind, and she will.

### Step 2: the game

`Game` knows where the player is and what they carry. It has one method for the world outside, `Do`, which takes what was typed and returns what to show.

```csharp run
var game = new Game(World.Build());
foreach (string line in new[]
{
    "look", "go down", "take key", "go up", "go east", "take lamp",
    "go west", "go down", "take key", "sing", "go up", "open door"
})
{
    Console.WriteLine($"> {line}");
    Console.WriteLine(game.Do(line));
}
Console.WriteLine($"Won: {game.Won}");

class Game(Dictionary<string, Room> map)
{
    private string at = "hall";
    private readonly HashSet<string> bag = [];

    public bool Won { get; private set; }
    private Room Here => map[at];
    private bool CanSee => !Here.Dark || bag.Contains("lamp");

    public string Do(string line)
    {
        string[] p = line.Trim().ToLower().Split(' ', 2,
            StringSplitOptions.TrimEntries);
        return (p[0], p.Length > 1 ? p[1] : "") switch
        {
            ("look", _) => Look(),
            ("go", var way) when Here.Exits.ContainsKey(way) => Go(way),
            ("go", _) => "There is no way.",
            ("take", _) when !CanSee => "You feel only cobwebs.",
            ("take", var thing) when Here.Things.Remove(thing)
                => Take(thing),
            ("take", var thing) => $"There is no {thing} here.",
            ("open", "door") when at != "hall" => "Which door?",
            ("open", "door") when !bag.Contains("key") => "Locked.",
            ("open", "door") => Escape(),
            _ => "Try look, go, take or open."
        };
    }

    private string Look()
    {
        if (!CanSee) return "It is pitch dark.";
        string things = Here.Things.Count == 0 ? ""
            : $" You see: {string.Join(", ", Here.Things)}.";
        return $"{Here.Text}{things} "
            + $"Ways: {string.Join(", ", Here.Exits.Keys)}.";
    }

    private string Go(string way)
    {
        at = Here.Exits[way];
        return Look();
    }

    private string Take(string thing)
    {
        bag.Add(thing);
        return $"You have the {thing}.";
    }

    private string Escape()
    {
        Won = true;
        return "The door swings open. You are out!";
    }
}

record Room(string Text, Dictionary<string, string> Exits,
    List<string> Things, bool Dark = false);

static class World
{
    public static Dictionary<string, Room> Build() => new()
    {
        ["hall"] = new("A hall with a locked front door.",
            new() { ["east"] = "study", ["down"] = "cellar" }, []),
        ["study"] = new("A study. Somebody left in a hurry.",
            new() { ["west"] = "hall" }, ["lamp"]),
        ["cellar"] = new("A cellar. It smells of apples.",
            new() { ["up"] = "hall" }, ["key"], Dark: true)
    };
}
```

```output
> look
A hall with a locked front door. Ways: east, down.
> go down
It is pitch dark.
> take key
You feel only cobwebs.
> go up
A hall with a locked front door. Ways: east, down.
> go east
A study. Somebody left in a hurry. You see: lamp. Ways: west.
> take lamp
You have the lamp.
> go west
A hall with a locked front door. Ways: east, down.
> go down
A cellar. It smells of apples. You see: key. Ways: up.
> take key
You have the key.
> sing
Try look, go, take or open.
> go up
A hall with a locked front door. Ways: east, down.
> open door
The door swings open. You are out!
Won: True
```

`Do` cuts the line into a verb and the rest and matches both at once. `("go", var way)` fits every line that begins with `go` and calls the rest `way`. `when` adds the conditions, and the order of the lines is the order of the rules: the question about the light comes before anything is picked up.

Nothing in `Game` reads the keyboard or prints. That is why the lines at the top can play a whole game by themselves, from an array. It is a test, too. If the last line isn’t the escape, a rule has broken.

To play it yourself, replace the loop at the top:

```csharp
var game = new Game(World.Build());
Console.WriteLine(game.Do("look"));
while (!game.Won)
{
    Console.Write("> ");
    string? line = Console.ReadLine();
    if (line is null or "quit") break;
    Console.WriteLine(game.Do(line));
}
```

### Where to take it

Write the map into a JSON file, so that Nell can change it without you. Give the player a limited number of moves. Save the game: the room’s name and the bag are enough, if you take what is in the bag out of the rooms when you load it. Then put a web page in front with `MapPost("/do", ...)`, or a Unity scene, where a click on the stairs calls the same `Do("go down")`. Your class `Game` doesn’t need to know which of them it is, though for Unity 6 you must rewrite the newer C# in it.

### Practice

1. The player types `take  lamp` with two spaces. What happens, and how does the code deal with it?
2. Add `inventory`, which lists the bag, or says that it is empty.
3. Put a fourth room into the map, a garden behind the study, with a spade in it.
4. Let the lamp burn for only ten moves after it is taken. Where do you count, and what must `look` in the cellar say afterwards?

## Quick reference

### Values and text

| Write | Means |
| --- | --- |
| `int`, `double`, `decimal` | Whole, decimal, money (`2.5m`) |
| `var x = 5;`, `const int X = 5;` | Type from the value, never changes |
| `$"{x} {y:F2} {z,6}"` | Values in text, 2 decimals, width 6 |
| `int.TryParse(s, out int n)` | Number? `true` or `false` |
| `s[^1]`, `s[2..5]` | Last, positions 2 to 4 |

### Collections

| Write | Means |
| --- | --- |
| `List<int> a = [1, 2];` | A list; `a.Add(3)`, `a.Count` |
| `new Dictionary<string, int>()` | Key to value |
| `d.TryGetValue(k, out var v)` | Ask safely |
| `new HashSet<string>()` | Each value once |

### LINQ

| Write | Means |
| --- | --- |
| `Where`, `Select`, `OrderBy` | Choose, change, order |
| `GroupBy(p => p.Room)` | Groups with a `Key` |
| `Sum`, `Average`, `MaxBy`, `Count` | One answer |
| `FirstOrDefault` | The first, or `null` or 0 |
| `ToList()` | Ask now and keep it |

### Types

| Write | Means |
| --- | --- |
| `record P(int X);`, `p with { X = 2 }` | Data, changed copy |
| `public int X { get; private set; }` | Read by all, changed inside |
| `class A : B, IC` | A builds on B and keeps promise IC |
| `x is Hint h`, `x switch { ... }` | Which kind? |

### Missing, failing, waiting

| Write | Means |
| --- | --- |
| `string?`, `x?.Length`, `x ?? "none"` | May be missing, only if there, otherwise |
| `try { } catch (FormatException e) { }` | Catch one kind |
| `using var f = ...;` | Close it at the end |
| `await task`, `Task.WhenAll(a, b)` | Wait for one, for all |

## Answers

### Your first program

1. `60 - 47`. In quotes it is a text, and C# writes it as it stands.
2. `Console` needs its capital C, because C# tells the two apart. Text wants double quotes. Single ones are for one character. The last line has no semicolon.
3. `Console.Write("Time left: ");` with a space before the closing quote, then `Console.WriteLine(60 - 47);`. If you end with `Write`, the next thing the terminal prints sticks to your line.
4. The sum goes outside the quotes: `Console.WriteLine(6 * 22);`. In the next chapter it can go inside, with a `$`.

### Values

1. It prints 6. `7 / 2` is 3, and twice 3 is 6. The half was gone before `b` got its value.
2. `Console.WriteLine($"{2860 / 60}:{2860 % 60:D2}");`. Without `:D2`, a time of 47 minutes and 5 seconds would read `47:5`.
3. Both numbers are `int`, so the division gives 0, and only then does it become a `double`. Write `1.0 / 3`, or put a cast in front of one of them: `(double)a / b`.
4. `Console.WriteLine($"{word[0]} {word[^1]}");`. If the player only presses Enter, there is no position 0, and the program stops with an `IndexOutOfRangeException`. Check `word.Length > 0` first.
5. The rounded share is 21.67, and six of them make 130.02.

   ```csharp run
   decimal share = Math.Round(130m / 6, 2);
   Console.WriteLine(share);
   Console.WriteLine(share * 6);
   ```

   ```output
   21.67
   130.02
   ```

   Nell gives two cents back, or lets five people pay 21.67 and the last one 21.65. The program has to decide, since the sum must be right.

### Choosing and repeating

1. `10 6 2`. The next value, -2, isn’t greater than 0.
2. Put the case for both first, or build the word from two parts as here.

   ```csharp run
   for (int n = 1; n <= 20; n++)
   {
       string word = "";
       if (n % 3 == 0) word += "lock";
       if (n % 5 == 0) word += "key";
       Console.Write($"{(word == "" ? n : word)} ");
   }
   ```

   ```output
   1 2 lock 4 key lock 7 8 lock key 11 lock 13 14 lockkey 16 17 lock 19 key
   ```

3. Two more lines in the `switch`, above the one with `_`: `"^" => $"{Math.Pow(a, b)}",` and `"%" => $"{a % b}",`. For `%` with a zero on the right you get `NaN`, “not a number”, so give it the same guard as the division.
4. Count the tries in the `for` itself, and leave it with `break` when the lock opens.

   ```csharp run in="500|400|471"
   for (int tries = 1; tries <= 5; tries++)
   {
       Console.Write("Code? ");
       if (!int.TryParse(Console.ReadLine(), out int code)) continue;
       if (code == 471)
       {
           Console.WriteLine($"Click. Tries: {tries}");
           break;
       }
       Console.WriteLine(code < 471 ? "Higher" : "Lower");
   }
   ```

   ```output
   Code? Lower
   Code? Higher
   Code? Click. Tries: 3
   ```

   With `continue`, nonsense costs a try as well, because the `for` still counts. Decide whether you want that.
5. The first case that fits is taken. Everything below 45 is also at most 60, so the second line could never be reached, and C# calls that an error. Put the narrow case above the wide one.

### Lists and dictionaries

1. Three. `b = a` gives the same list a second name. `List<int> c = [.. a];` or `a.ToList()` makes a copy.
2. `GetValueOrDefault` gives 0 for a new word.

   ```csharp run
   Dictionary<string, int> count = [];
   foreach (string w in "key lamp key rope key lamp".Split(' '))
   {
       count[w] = count.GetValueOrDefault(w) + 1;
   }
   foreach (var (word, n) in count) Console.WriteLine($"{word} {n}");
   ```

   ```output
   key 3
   lamp 2
   rope 1
   ```

3. Start with `int longest = times[0];` and replace it whenever a larger one comes. Starting with 0 works for times, but not for temperatures. An empty list has no longest time, so check `times.Count == 0` first and say so.
4. `HashSet<string> both = ["rope", "lamp", "key"];`, then `both.IntersectWith(["key", "mirror", "rope"]);` leaves `rope` and `key`. It changes the set it is called on.

### Methods

1. `bool IsOpen(string day, int hour) => day != "Monday" && hour >= 10 && hour < 22;`. The condition is the answer, so there is no need for `if ... return true`.
2. It prints 5. The method gets a copy of the number and changes the copy. With the list it gets a copy of the reference, which leads to the same list, so the lamp is there afterwards.
3. Begin with the first number for both.

   ```csharp run
   (int Min, int Max) Range(List<int> n)
   {
       var (min, max) = (n[0], n[0]);
       foreach (int x in n)
       {
           min = Math.Min(min, x);
           max = Math.Max(max, x);
       }
       return (min, max);
   }

   var r = Range([47, 35, 58]);
   Console.WriteLine($"{r.Min} to {r.Max}");
   ```

   ```output
   35 to 58
   ```

4. `void Repeat(int times, Action what) { for (int i = 0; i < times; i++) what(); }`, called as `Repeat(3, () => Console.WriteLine("tick"));`. The empty brackets say that the lambda takes nothing. The brackets after `what` are what makes it run.

### Classes

1. It has 50 left. `new` was used once, so there is one game with two names.
2. The start must be kept, since `Left` forgets it: `public void Bonus(int n) => Left = Math.Min(minutes, Left + n);`. `minutes` from the constructor can be used in the whole class. C# warns that the number is now kept in two places, which is what you want here: one for the start, one for what is left.
3. Two facts to remember, both private.

   ```csharp run
   var safe = new Safe(471);
   foreach (int code in new[] { 1, 2, 3, 471 })
   {
       Console.WriteLine(safe.Open(code));
   }

   class Safe(int secret)
   {
       private int wrong;
       public bool Open(int code)
       {
           if (wrong >= 3) return false;
           if (code == secret) return true;
           wrong++;
           return false;
       }
   }
   ```

   ```output
   False
   False
   False
   False
   ```

   The right code comes too late. A kinder safe would set `wrong` back to 0 after a success.
4. The compiler warns that your method *hides* the inherited one. `Console.WriteLine(game)` then prints only `Game`, because it asks for the inherited `ToString`, and you never replaced that.
5. On the day when a clock is wrong, and any line in the program could be to blame. Or when `Left` should do something as it changes, such as ring a bell at 0. A property can take that on without a change for anyone who uses it.

### Records, enums and patterns

1. A changed copy, since a record stays as it is.

   ```csharp run
   var b = new Booking("Cellar", new DateOnly(2027, 1, 31), 5);
   var later = b with { Day = b.Day.AddDays(1) };
   Console.WriteLine(later.Day.ToString("yyyy-MM-dd"));

   record Booking(string Room, DateOnly Day, int Players);
   ```

   ```output
   2027-02-01
   ```

2. `false`. A record compares its parts with their own `==`, and two lists are equal only if they are the same list. Records are at their best with plain values inside.
3. The last line catches it: `unknown: Broken { Lock = chain, Minute = 30 }`. The record prints itself readably, which makes the gap easy to find.
4. The order matters again: the long text before the text.

   ```csharp
   string Kind(object x) => x switch
   {
       int or double or decimal => "number",
       string { Length: > 10 } => "long text",
       string => "text",
       _ => "something else"
   };
   ```

5. The price list entry and the position are data, so records. The clock changes and has rules, so it is a class.

### Nothing there, and things that fail

1. `null`, `"x"`, and a `NullReferenceException`. The exclamation mark stops the warning and not the crash.
2. `int? BestTime(List<int> times) => times.Count == 0 ? null : times.Min();`, used as `BestTime(list) ?? 60`. With 0 for “no time yet”, the empty room would hold the record for ever.
3. `FormatException`, `ArgumentOutOfRangeException`, `DivideByZeroException`, and none. The `double` gives infinity and carries on.
4. It refuses, because the clauses below could never be reached: an `Exception` is what all the others are. Narrow above wide, as in a `switch`.

### Questions about lists: LINQ

1. `plays.Select(p => p.Room).Distinct().Order()` gives Attic, Cellar, Library. `Order()` sorts by the values themselves, so there is no need for `OrderBy(x => x)`.
2. 9, from 1 + 3 + 5. The second number in `Range` is how many, not the last one. It happens to be the same when you start at 1.
3. Multiply by 1.0, or the shares are all 0 or 1.

   ```csharp run
   List<Play> plays =
   [
       new("Cellar", true), new("Library", false),
       new("Cellar", true), new("Library", true)
   ];
   var best = plays.GroupBy(p => p.Room)
       .Select(g => (Room: g.Key,
           Share: 1.0 * g.Count(p => p.Won) / g.Count()))
       .MaxBy(x => x.Share);
   Console.WriteLine($"{best.Room} {best.Share:F2}");

   record Play(string Room, bool Won);
   ```

   ```output
   Cellar 1.00
   ```

4. It gives `null` for a class or record when nothing fits, and 0 for numbers. You then have to ask before you use it, with `is null` or `?.`. For numbers, 0 might also be a real answer, which is a trap.
5. `Where` only builds the question. No one has asked it yet. Add `.ToList()`, `.Count()` or a `foreach`, and the marks appear.

### Waiting: async and await

1. `await`. Without it you print the task itself. It answers with the name of its type, a very long one beginning with `System`, and the number never appears.
2. `Select` starts them all, `WhenAll` collects.

   ```csharp run
   async Task<int> Ask(int shop)
   {
       await Task.Delay(50);
       return shop * 7 % 5;
   }

   var tasks = Enumerable.Range(1, 5).Select(Ask);
   int[] stock = await Task.WhenAll(tasks);
   Console.WriteLine(string.Join(" ", stock));
   Console.WriteLine(stock.Max());
   ```

   ```output
   2 4 1 3 0
   4
   ```

   The answers keep the order of the questions.
3. When the next line relies on the work being done, for instance reading a file that is still being written. An exception in the forgotten task goes unnoticed, too.
4. With the file only. During the ten seconds nobody is waiting for anything, the processor is busy. In a program with a window you would move that work aside with `await Task.Run(() => Compute());`.

### Files, JSON and a web API

1. For people who read the file. Programs don’t care, and the compact form is smaller.
2. It fills in 0 minutes and says nothing, which would make the Night Shift the best team ever. Check what you read. Or take `Minutes` out of the brackets and give the record a body with `public required int Minutes { get; init; }`. Then it throws a `JsonException`.
3. `app.MapGet("/rooms", () => rooms);` is enough for the first. For the second, `RemoveAll` says how many it removed:

   ```csharp
   app.MapDelete("/rooms/{id:int}", (int id) =>
       rooms.RemoveAll(r => r.Id == id) > 0
           ? Results.NoContent()
           : Results.NotFound());
   ```

   `NoContent` is 204: done, and there is nothing to show.
4. After a delete. With rooms 1, 2 and 3, remove room 1, and the next new room is number 3, which exists. Keep a counter that only goes up, or let the database number them.

### Where C# goes from here

1. The door turns by 90 degrees for each picture, so it is open at once. With a smaller speed it would open faster on a faster computer.
2. `game.Pass(60);`, then `Assert.False(game.Hint());`. Check `Assert.Equal(0, game.Left)` too, since the refused hint must not cost anything.
3. A search through the whole scene costs time, and `Update` would repeat it for every picture although the answer stays the same. Search once and keep the result in a field.
4. `Console.ReadLine` and `Console.WriteLine`, because a scene has no terminal, and nothing from `UnityEngine`, because the console program doesn’t have it. The class takes values and returns values, and whoever calls it does the showing.

### Project: three rooms

1. `Split(' ', 2, ...)` cuts at the first space only, into `take` and ` lamp`. `TrimEntries` removes the extra space from the second part, so the lamp is found.
2. Two lines above the last one: `("inventory", _) when bag.Count == 0 => "Your bag is empty.",` and `("inventory", _) => string.Join(", ", bag),`.
3. Add `["garden"] = new("A garden in the rain.", new() { ["south"] = "study" }, ["spade"]),` and give the study the exit `["north"] = "garden"`. If you forget the second part, the garden exists and nobody can get there. If you misspell a room, `map[at]` throws. A loop over all exits at the start could check that.
4. Count in `Do`, because every move passes through it: `if (bag.Contains("lamp") && oil > 0) oil--;`. Then `CanSee` asks for the lamp and `oil > 0`. `look` in the cellar says that it is pitch dark, without a change to `Look`, because the rule about seeing stands in one place.
