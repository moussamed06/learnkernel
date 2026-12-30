# Dart

## Your first program

A small shop next to the ferry hires out bicycles, at 4 euros an hour. A family takes three bikes for five hours.

```dart run
void main() {
  print('Three bikes, five hours');
  print(3 * 5 * 4);
}
```

```output
Three bikes, five hours
60
```

Every Dart program starts at `main`. The braces hold what it does, and each instruction ends with a semicolon. `print` shows a line. `void` says that `main` gives nothing back, and you can ignore it until the chapter on functions.

Text stands between quotes, single or double. The sum has none, so Dart calculates it.

### Try it without installing anything

Open dartpad.dev in a browser. Type the program on the left, press Run, and read the result on the right. DartPad is made by the Dart team, and it is enough for the first half of these lessons.

### Get Dart on your computer

Most people learn Dart to make phone apps with Flutter. If that is you, follow the instructions on docs.flutter.dev and install Flutter. Dart comes with it. If you want only the language, dart.dev/get-dart has it for Windows, Mac and Linux. Then ask for the version:

```console
dart --version
```

The programs here were run with Dart 3.14.

For an editor, use Visual Studio Code with the Dart extension, or the Flutter extension, which includes it. It underlines mistakes while you type.

Save the program as `hire.dart` and run it from the folder where it is:

```console
dart run hire.dart
```

### Read what it says

Leave out a semicolon. Everybody does.

```dart run fail
void main() {
  print('Three bikes')
  print(3 * 5 * 4);
}
```

```output
main.dart:2:22: Error: Expected ';' after this.
  print('Three bikes')
                     ^
```

`main.dart:2:22` is the file, the line and the column. The little `^` marks the place. Dart noticed the problem at the end of line 2, and says what it expected to find there.

Dart reads and checks the whole program before it runs any of it. That is why `Three bikes` was not printed, although nothing is wrong with the word.

Here is a different kind of mistake. What do you think Dart will say?

```dart run fail
void main() {
  Print('Three bikes');
}
```

```output
main.dart:2:3: Error: Method not found: 'Print'.
  Print('Three bikes');
  ^^^^^
```

Capital letters count. `print` exists and `Print` doesn’t. The message calls it a method, which is another word for a function that belongs to something.

### Notes in the code

```dart run
// Prices from May to September
void main() {
  print('One hour: 4 euros');   // same for all bikes
  /* The cargo bike is broken.
  print('Cargo bike: 9 euros'); */
}
```

```output
One hour: 4 euros
```

After `//`, the rest of the line is a comment, and Dart ignores it. Between `/*` and `*/` you can switch off several lines.

Your editor can put the spaces and line breaks in order for you. In a terminal, `dart format hire.dart` does it. Nobody in a Dart team argues about where a brace goes, because the tool decides.

### Practice

1. What does this print? `print('3 * 5'); print(3 * 5);`
2. Find two mistakes: `void main() { print("Open at nine'); print(9) }`
3. Print the price for two bikes for a whole week, eight hours a day.
4. Put `//` in front of one line of your program and run it. Then remove it. When could that be useful?

## Values and their types

The same sum, but now a person can read it, and next season you change the price in one place.

```dart run
void main() {
  var bikes = 3;
  var hours = 5;
  const pricePerHour = 4.5;

  var total = bikes * hours * pricePerHour;
  print('$bikes bikes for $hours hours: $total euros');
}
```

```output
3 bikes for 5 hours: 67.5 euros
```

`var` makes a **variable**, a name for a value that may change. `const` is for a value that is known when you write the program and never changes. In a text, `$bikes` is replaced by the value. For anything longer than a name, use braces: `${bikes + 1}`.

### Dart remembers the type

Dart looks at the first value and decides what kind of thing the variable holds. After that, it stays so.

```dart run fail
void main() {
  var bikes = 3;
  bikes = 'four';
  print(bikes);
}
```

```output
main.dart:3:11: Error: A value of type 'String' can't be assigned to a variable of type 'int'.
  bikes = 'four';
          ^
```

`bikes` is an `int`, a whole number, and `'four'` is a `String`, a text. In some languages this would run, and break somewhere else on a Friday. Here it never starts.

You can write the type yourself where it helps the reader. It means the same.

```dart run
void main() {
  int bikes = 3;
  double price = 4.5;
  String town = 'Westhaven';
  bool raining = false;

  print(town.length);
  print(price.runtimeType);
  print(bikes > 2 && !raining);
}
```

```output
9
double
true
```

| Type | Holds | Example |
| --- | --- | --- |
| `int` | Whole numbers | `3`, `-20` |
| `double` | Numbers with a decimal point | `4.5` |
| `String` | Text | `'ferry'` |
| `bool` | Yes or no | `true`, `false` |

### Prefer final

```dart run fail
void main() {
  final opened = DateTime(2026, 5, 1);
  print(opened.year);
  opened = DateTime(2027, 5, 1);
}
```

```output
main.dart:4:3: Error: Can't assign to the final variable 'opened'.
  opened = DateTime(2027, 5, 1);
  ^^^^^^
```

`final` can be set once. The value may be worked out while the program runs, which `const` doesn’t allow. Most values never change after they are set. If you write `final` for all of them, the few that say `var` stand out, and they are where you look when something goes wrong.

### Numbers

What do these print?

```dart run
void main() {
  print(7 / 2);
  print(7 ~/ 2);
  print(7 % 2);
  print(0.1 + 0.2);
  print((13.456).toStringAsFixed(2));
}
```

```output
3.5
3
1
0.30000000000000004
13.46
```

`/` always gives a `double`. `~/` divides and drops the rest, and `%` gives the rest. The fourth line surprises people in every language: computers store decimals in twos, not tens, and some values come out a hair wrong. For money, count in cents with an `int`, and use `toStringAsFixed(2)` when you show it.

### Text

```dart run
void main() {
  const name = '  Anna Berg ';
  final clean = name.trim();
  print(clean.toUpperCase());
  print(clean.split(' '));
  print(clean.contains('Berg'));
  print(clean.replaceAll('Berg', 'B.'));
  print(clean.substring(0, 4));
  print('Bike'.padRight(8) + '7'.padLeft(3, '0'));
}
```

```output
ANNA BERG
[Anna, Berg]
true
Anna B.
Anna
Bike    007
```

None of these changes the text itself. Each gives you a new one. A place in a text is counted from 0, and `substring(0, 4)` takes the characters 0, 1, 2 and 3.

Three quotes in a row allow several lines, and an `r` in front switches off the dollar sign:

```dart run
void main() {
  print('''Bikes and more
Open 9 to 18''');
  print(r'Deposit: $50');
}
```

```output
Bikes and more
Open 9 to 18
Deposit: $50
```

### From text to number

What a person types is always text. Turn it into a number before you calculate.

```dart run
void main() {
  print(int.parse('12') + 1);
  print(double.parse('4.5') * 2);
  print(int.tryParse('twelve'));
}
```

```output
13
9.0
null
```

`int.parse` stops the program when the text isn’t a number. `int.tryParse` gives back `null`, which means “nothing here”. In a browser, and so in DartPad, the second line shows `9` in place of `9.0`. What to do with `null` has its own chapter.

### Practice

1. What does `print('Total: ${2 + 3 * 2}')` show?
2. Which would you use for each: `var`, `final` or `const`? The number of days in a week, the name a customer types in, the number of free bikes.
3. Repair this: `int price = 4.5;`
4. A tour takes 200 minutes. Print it as `3 h 20 min`.
5. A price is 1250 cents. Print `12.50 euros`.

## Choosing and repeating

Children under 12 pay half, and after 17:00 everything is one euro cheaper. The person at the desk forgets both. The program doesn’t.

```dart run
void main() {
  final age = 10;
  final hour = 18;
  var cents = 450;

  if (age < 12) {
    cents = cents ~/ 2;
  }
  if (hour >= 17) {
    cents -= 100;
  }
  print('$cents cents');
}
```

```output
125 cents
```

`if` runs the lines in braces when the question in brackets is true. The two questions are separate, so both rules can apply. `cents -= 100` is short for `cents = cents - 100`.

When only one of several cases can be right, chain them:

```dart run
void main() {
  final wind = 38;
  if (wind > 60) {
    print('Closed');
  } else if (wind > 30) {
    print('Harbour road only');
  } else {
    print('All routes open');
  }
}
```

```output
Harbour road only
```

Dart takes the first one that is true and skips the rest. Compare with `==` (equal), `!=` (not equal), `<`, `<=`, `>` and `>=`. Join questions with `&&` for and, `||` for or. The question must be a real `bool`. `if (wind)` is an error, since 38 is neither true nor false.

For a choice between two values, there is a short form: `final word = bikes == 1 ? 'bike' : 'bikes';`. Read the `?` as “then” and the `:` as “otherwise”.

### One value, many cases

```dart run
void main() {
  for (final size in ['S', 'M', 'XL', '?']) {
    final frame = switch (size) {
      'S' => 'frame 48',
      'M' || 'L' => 'frame 54',
      'XL' => 'frame 60',
      _ => 'ask at the desk',
    };
    print('$size: $frame');
  }
}
```

```output
S: frame 48
M: frame 54
XL: frame 60
?: ask at the desk
```

This `switch` gives back a value, and you can store it. Each line is a pattern, an arrow and a result. `||` means or, and `_` catches everything else. Leave out the last line and Dart refuses, because some sizes would have no answer.

There is an older form with `case` and `:`. Use it when each case has to do something, not give a value:

```dart run
void main() {
  final day = 'Sun';
  switch (day) {
    case 'Sat' || 'Sun':
      print('Weekend price');
      print('Bring a second person to the desk');
    default:
      print('Normal price');
  }
}
```

```output
Weekend price
Bring a second person to the desk
```

### Repeat

```dart run
void main() {
  for (var hour = 1; hour <= 3; hour++) {
    print('$hour h: ${hour * 4} euros');
  }

  var charge = 80;
  while (charge < 100) {
    charge += 9;
    print('Battery at $charge %');
  }
}
```

```output
1 h: 4 euros
2 h: 8 euros
3 h: 12 euros
Battery at 89 %
Battery at 98 %
Battery at 107 %
```

A `for` loop has three parts: where to start, how long to go on, and what to do after each round. `hour++` adds one. A `while` loop repeats as long as its question is true. Use it when you don’t know the number of rounds.

Look at the last line of the output. The battery is at 107 per cent. The loop asks its question only at the top of each round, and at 98 the answer was still yes. How would you repair it?

```dart run
import 'dart:math';

void main() {
  var charge = 80;
  while (charge < 100) {
    charge = min(charge + 9, 100);
    print('Battery at $charge %');
  }
}
```

```output
Battery at 89 %
Battery at 98 %
Battery at 100 %
```

`import` brings in a library, a set of ready functions. `dart:math` has `min`, `max`, `sqrt`, `pi` and random numbers.

`break` leaves a loop at once. `continue` skips to the next round:

```dart run
void main() {
  for (var bike = 1; bike <= 6; bike++) {
    if (bike == 2) continue;   // in repair
    if (bike == 5) break;      // the rest is out
    print('Bike $bike is free');
  }
}
```

```output
Bike 1 is free
Bike 3 is free
Bike 4 is free
```

### A dice game for rainy days

The shop has a game: roll two dice, and with a double you get an hour for free.

```dart run
import 'dart:math';

void main() {
  final random = Random(4);
  var rolls = 0;
  int a, b;
  do {
    a = random.nextInt(6) + 1;
    b = random.nextInt(6) + 1;
    rolls++;
    print('$a and $b');
  } while (a != b);
  print('A double after $rolls rolls');
}
```

```output
1 and 4
4 and 1
5 and 5
A double after 3 rolls
```

`nextInt(6)` gives a number from 0 to 5, so we add one. `do … while` runs once before it asks. The 4 in `Random(4)` is a **seed**. With the same seed you get the same dice each time, which is good for a book and for testing. For a real game, write `Random()`.

### Practice

1. What does this print? `for (var i = 5; i > 0; i -= 2) print(i);`
2. The day ticket costs 20 euros, the hour 4. Print the cheaper price for 3, 5 and 8 hours.
3. This loop never ends. Why? `var n = 10; while (n != 0) { n -= 3; }`
4. Print the numbers 1 to 15, but `bell` for every third one.
5. Write a `switch` that turns a month number into `closed`, `spring`, `summer` or `autumn`. The shop is closed from November to February.

## Lists, sets and maps

Which bikes are free, and what was each one hired for today? One variable for each bike would be silly. A **list** holds many values in order.

```dart run
void main() {
  final free = ['Gull', 'Tern', 'Heron'];
  free.add('Plover');
  free.remove('Tern');

  print(free);
  print('${free.length} free, the first is ${free[0]}');
  print(free.last);
  for (final bike in free) {
    print('- $bike');
  }
}
```

```output
[Gull, Heron, Plover]
3 free, the first is Gull
Plover
- Gull
- Heron
- Plover
```

(In this shop the bikes are named after birds.) `free[0]` is the first one, because places are counted from 0. `final` means that `free` will always be this list. What is in the list may change.

Dart also remembers what kind of things are inside. This is a `List<String>`, a list of texts, and it won’t take a number.

Ask for a place that isn’t there and the program stops:

```dart run fail
void main() {
  final free = ['Gull', 'Heron'];
  print(free[2]);
}
```

```output
Unhandled exception:
RangeError (length): Invalid value: Not in inclusive range 0..1: 2
#0      List.[] (dart:core-patch/growable_array.dart)
#1      main (file://main.dart:3:13)
#2      _delayEntrypointInvocation.<anonymous closure> (dart:isolate-patch/isolate_patch.dart:313:19)
#3      _RawReceivePort._handleMessage (dart:isolate-patch/isolate_patch.dart:192:12)
```

Dart can’t know in advance how long a list will be, so this mistake shows up only while the program runs. The first two lines say it all: a **RangeError**, the valid places are 0 and 1, and you asked for 2. The lines with `#` are the **stack trace**, the way the program got there. Look for the first one with your own file name and its line number, here `main.dart:3`.

### Ask a list for something

You will seldom need to count places. Say what you want:

```dart run
void main() {
  final minutes = [45, 180, 60, 240, 90];

  print(minutes.where((m) => m > 60));
  print(minutes.map((m) => m / 60).toList());
  print(minutes.any((m) => m > 200));
  print(minutes.reduce((a, b) => a + b));
  print(minutes.firstWhere((m) => m > 100));
}
```

```output
(180, 240, 90)
[0.75, 3.0, 1.0, 4.0, 1.5]
true
615
180
```

`(m) => m > 60` is a small function without a name: for a value `m`, answer whether it is above 60. `where` keeps the values that get a yes. `map` turns each value into another. `reduce` joins them two by two until one is left, here the sum.

`where` and `map` print with round brackets, not square ones. They haven’t made a list yet. They are waiting to be asked, and `toList()` makes them do the work and keep the result.

Sorting changes the list itself:

```dart run
void main() {
  final bikes = ['Heron', 'Gull', 'Oystercatcher', 'Tern'];
  bikes.sort();
  print(bikes);
  bikes.sort((a, b) => a.length.compareTo(b.length));
  print(bikes);
}
```

```output
[Gull, Heron, Oystercatcher, Tern]
[Gull, Tern, Heron, Oystercatcher]
```

The function for `sort` compares two items and says which goes first. Here it compares their lengths. Many people try to print the result of `sort()`. There is none:

```dart run fail
void main() {
  final bikes = ['Heron', 'Gull'];
  print(bikes.sort());
}
```

```output
main.dart:3:15: Error: This expression has type 'void' and can't be used.
  print(bikes.sort());
              ^
```

`void` again: `sort` does something and gives nothing back.

### Lists that build themselves

```dart run
void main() {
  const summer = true;
  final small = ['Wren', 'Robin'];
  final shop = [
    'Gull',
    if (summer) 'Tandem',
    ...small,
    for (var n = 1; n <= 2; n++) 'Cargo $n',
  ];
  print(shop);
}
```

```output
[Gull, Tandem, Wren, Robin, Cargo 1, Cargo 2]
```

Inside the brackets of a list you can use `if` and `for`. The three dots, called **spread**, pour one list into another. In Flutter, whole screens are put together in this way.

### A map finds things by name

```dart run
void main() {
  final euros = {'Gull': 12, 'Heron': 20};
  euros['Tern'] = 8;
  euros['Gull'] = euros['Gull']! + 4;

  print(euros['Gull']);
  print(euros['Emu']);
  print(euros.containsKey('Heron'));
  for (final MapEntry(:key, :value) in euros.entries) {
    print('$key earned $value');
  }
}
```

```output
16
null
true
Gull earned 16
Heron earned 20
Tern earned 8
```

A **map** has keys, and a value for each key. A key that isn’t there gives `null`. That is why line 4 needs the `!`: it tells Dart “I know there is something”. The chapter after next has better ways. `MapEntry(:key, :value)` takes each entry apart into its two halves.

Counting is the classic use:

```dart run
void main() {
  final hired = ['Gull', 'Tern', 'Gull', 'Heron', 'Gull'];
  final count = <String, int>{};
  for (final bike in hired) {
    count.update(bike, (n) => n + 1, ifAbsent: () => 1);
  }
  print(count);
}
```

```output
{Gull: 3, Tern: 1, Heron: 1}
```

`<String, int>{}` is an empty map, from text to whole number. An empty `{}` alone wouldn’t tell Dart what will go in. `update` changes the value for a key, and `ifAbsent` says what to store the first time.

### A set keeps each thing once

```dart run
void main() {
  final today = ['Anna', 'Ben', 'Anna'].toSet();
  final yesterday = {'Ben', 'Cleo'};
  print(today);
  print(today.intersection(yesterday));
  print(today.difference(yesterday));
  print([3, 1, 3, 2, 1].toSet().length);
}
```

```output
{Anna, Ben}
{Ben}
{Anna}
3
```

A **set** never holds the same thing twice, and it answers “is this in there?” quickly, however large it is. Both sets and maps use braces. If there are colons inside, it is a map, and so is an empty `{}`.

### Practice

1. What does `[1, 2, 3].map((n) => n * n).toList()` give?
2. From `['Gull', 'Tern', 'Heron']`, make one text with `, ` between the names. (Look for `join`.)
3. Given a map of bikes and kilometres, print those with more than 100 km, the highest first.
4. This removes things while walking through the list, and fails: `for (final b in bikes) { if (b == 'Gull') bikes.remove(b); }`. Do it in one line.
5. Two groups booked bikes, as lists of names. Print the bikes that were booked twice.

## Functions

The price is needed at the desk, on the website and on the receipt. If the rule stands in three places, it will soon be three rules.

```dart run
int price(int hours) {
  final cents = hours * 400;
  return cents > 2000 ? 2000 : cents;
}

void main() {
  print(price(2));
  print(price(9));
}
```

```output
800
2000
```

A **function** is a named piece of work. In front of the name stands the type of the answer, `int`. In the brackets is what the function needs, with types. `return` gives the answer back and ends the function. A function that answers nothing has the type `void`.

When the body is a single expression, an arrow makes it shorter: `int price(int hours) => min(hours * 400, 2000);`.

### Names for the arguments

What does this call mean? `hire('Gull', 3, true, false)`. Nobody knows without looking it up. Put the parameters in braces, and the caller has to name them:

```dart run
int price({required int hours, bool child = false, int bikes = 1}) {
  final each = child ? 200 : 400;
  return each * hours * bikes;
}

void main() {
  print(price(hours: 3));
  print(price(hours: 3, child: true));
  print(price(bikes: 2, hours: 1));
}
```

```output
1200
600
800
```

`required` means the caller can’t leave it out. The others have a default. The order doesn’t matter any more. All of Flutter is written in this style, so learn to read it: a name, a colon, a value.

Forget the one that is required, and the program doesn’t start:

```dart run fail
int price({required int hours, bool child = false}) =>
    hours * (child ? 200 : 400);

void main() {
  print(price(child: true));
}
```

```output
main.dart:5:14: Error: Required named parameter 'hours' must be provided.
  print(price(child: true));
             ^
main.dart:1:5: Context: Found this candidate, but the arguments don't match.
int price({required int hours, bool child = false}) =>
    ^^^^^
```

### A function is a value

You can put a function in a variable, or hand it to another function. You did so already with `where` and `map`.

```dart run
int normal(int hours) => hours * 400;
int evening(int hours) => hours * 300;

void receipt(String name, int hours, int Function(int) rule) {
  print('$name: ${rule(hours)} cents');
}

void main() {
  receipt('Anna', 3, normal);
  receipt('Ben', 3, evening);
  receipt('Cleo', 3, (h) => 500 + h * 100);
}
```

```output
Anna: 1200 cents
Ben: 900 cents
Cleo: 800 cents
```

`int Function(int)` is the type of `rule`: a function that takes an `int` and gives an `int`. There are no brackets after `normal` in the first call. With brackets you would run it, and without them you hand it over.

This is how a button works in Flutter. You give it a function, and it runs the function when somebody presses.

### Functions remember where they were made

```dart run
int Function() ticketMachine(int start) {
  var next = start;
  return () => next++;
}

void main() {
  final desk = ticketMachine(100);
  final web = ticketMachine(500);
  print([desk(), desk(), web(), desk()]);
}
```

```output
[100, 101, 500, 102]
```

`ticketMachine` ends, but the function it gave back still has its own `next`. Each call of `ticketMachine` makes a new one, so the two machines count separately. A function together with the variables it remembers is called a **closure**.

`next++` gives the old number and adds one afterwards. `++next` would add first.

### Practice

1. What does `price` in the first program give for 5 hours, and for 6?
2. Write `greet` with a required name and an optional title, so that `greet(name: 'Berg', title: 'Captain')` gives `Good morning, Captain Berg`.
3. Repair this function: `int half(int x) { return x / 2; }`
4. Write a function `twice` that takes a function without arguments and runs it two times.
5. Change the tickets so that the machine starts again at the first number after five tickets.

## Values that may be missing

Some customers leave a phone number and some don’t. If a bike isn’t back at closing time, you want to call. What do you call when there is no number?

```dart run fail
void main() {
  String? phone;
  print(phone.length);
}
```

```output
main.dart:3:15: Error: Property 'length' cannot be accessed on 'String?' because it is potentially null.
Try accessing using ?. instead.
  print(phone.length);
              ^^^^^^
```

The question mark in `String?` means “a text, or `null`”. `null` is Dart’s word for nothing here. Without the question mark, a variable can never be `null`, and Dart holds you to that. This is **null safety**. It moves a whole family of crashes from your customer’s phone to your editor.

The message says it plainly: `length` can’t be used, because the value may be `null`. You have to deal with that case first. There are four ways.

### Ask first

```dart run
void remind(String name, String? phone) {
  if (phone == null) {
    print('$name: wait at the desk');
    return;
  }
  print('$name: call $phone (${phone.length} digits)');
}

void main() {
  remind('Anna', '5550134');
  remind('Ben', null);
}
```

```output
Anna: call 5550134 (7 digits)
Ben: wait at the desk
```

After the `if`, Dart knows that `phone` can’t be `null` any more, and treats it as an ordinary `String`. This is called **promotion**. It works for local names. The changeable field of a class must first be copied into a `final`. It is the method to use whenever the missing case needs its own action.

### Use something else

```dart run
void main() {
  final Map<String, String> phones = {'Anna': '5550134'};

  final a = phones['Anna'] ?? 'no number';
  final b = phones['Ben'] ?? 'no number';
  print('$a, $b');

  String? note;
  note ??= 'nothing special';
  print(note);
}
```

```output
5550134, no number
nothing special
```

`??` gives the left side, or the right side if the left is `null`. `??=` stores a value only if there is none yet.

### Go on only if it is there

```dart run
void main() {
  String? note = 'brake squeaks';
  String? other;
  print(note?.toUpperCase());
  print(other?.toUpperCase());
  print(other?.length ?? 0);
}
```

```output
BRAKE SQUEAKS
null
0
```

`?.` calls the function when there is a value, and otherwise gives `null`. The last line combines both: the length, or 0 if there is no text.

### Insist

```dart run fail
void main() {
  final phones = {'Anna': '5550134'};
  print(phones['Anna']!.length);
  print(phones['Ben']!.length);
}
```

```output
7
Unhandled exception:
Null check operator used on a null value
#0      main (file://main.dart:4:22)
#1      _delayEntrypointInvocation.<anonymous closure> (dart:isolate-patch/isolate_patch.dart:313:19)
#2      _RawReceivePort._handleMessage (dart:isolate-patch/isolate_patch.dart:192:12)
```

`!` says “I am sure that there is a value”. Dart believes you. If you are wrong, the program stops at that line, as it does here. Each `!` is a small bet. Before you write one, see if one of the other three ways fits.

### Set later

Sometimes a variable gets its value after it was created, but surely before anyone reads it. Write `late`:

```dart run fail
late String todaysCode;

void main() {
  print('Shop opens');
  print(todaysCode);
}
```

```output
Shop opens
Unhandled exception:
LateInitializationError: Field 'todaysCode' has not been initialized.
#0      todaysCode (file://main.dart)
#1      main (file://main.dart:5:9)
#2      _delayEntrypointInvocation.<anonymous closure> (dart:isolate-patch/isolate_patch.dart:313:19)
#3      _RawReceivePort._handleMessage (dart:isolate-patch/isolate_patch.dart:192:12)
```

It was read before it was set, and `late` turned that into an error with a clear name. As with `!`, you make a promise and Dart checks it only when the program runs.

### Lists with gaps

`List<int?>` is a list that may contain gaps. `List<int>?` is a list that may be missing altogether. Read the type from the inside out.

```dart run
void main() {
  final List<int?> minutes = [45, null, 60];
  print(minutes.nonNulls.toList());
  final total = minutes.fold(0, (sum, m) => sum + (m ?? 0));
  print(total);
}
```

```output
[45, 60]
105
```

`nonNulls` leaves the gaps out. `fold` goes through a list with a running value: start at 0, add each one.

### Practice

1. Which of these can be `null`? `String a`, `String? b`, `List<String> c`, `List<String?> d`
2. What does `print((null ?? 5) + 1)` show?
3. Rewrite with one operator: `final n = x == null ? 0 : x;`
4. Write a function that takes a text from a customer and gives the number of hours, or 1 if the text isn’t a number.
5. Old code on a website says `String name;` in a class, without a value, and Dart 3.14 refuses it. Why, and what are the three possible repairs?

## Classes

A bike has a name, a distance it has travelled, and maybe a customer. It can be hired out and brought back. Keep the data and the actions together:

```dart run
class Bike {
  final String name;
  int km;
  String? customer;

  Bike(this.name, {this.km = 0});

  bool get isFree => customer == null;

  void hire(String who) {
    if (!isFree) throw StateError('$name is out with $customer');
    customer = who;
  }

  void bringBack(int distance) {
    km += distance;
    customer = null;
  }

  @override
  String toString() => '$name, $km km, ${customer ?? 'free'}';
}

void main() {
  final gull = Bike('Gull', km: 120);
  gull.hire('Anna');
  print(gull);
  gull.bringBack(14);
  print(gull);
  print(gull.isFree);
}
```

```output
Gull, 120 km, Anna
Gull, 134 km, free
true
```

A **class** describes a kind of thing. `Bike('Gull', km: 120)` makes one, and the thing you get is called an **object**. You can make as many as you like, and each has its own distance and customer.

The parts:

- `name`, `km` and `customer` are the **fields**, the data.
- `Bike(this.name, {this.km = 0})` is the **constructor**. `this.name` means: take the argument and store it in the field `name`.
- `hire` and `bringBack` are **methods**, functions that belong to the object and can use its fields.
- `isFree` is a **getter**. It looks like a field from outside, and is worked out each time.
- `toString` is what `print` uses. `@override` says that you are replacing a version that every object already has.

`hire` refuses when the bike is out. With `throw` it raises an error, and a later chapter deals with catching it.

### Keep hands off

Anyone can write `gull.km = -5`. A name that starts with an underscore is **private** to its file:

```dart run
class Till {
  int _cents = 0;
  int get cents => _cents;

  void add(int amount) {
    if (amount <= 0) throw ArgumentError.value(amount, 'amount');
    _cents += amount;
  }
}

void main() {
  final till = Till()
    ..add(400)
    ..add(1250);
  print(till.cents);
}
```

```output
1650
```

From another file, `cents` can be read and not set, and the only way to change it is `add`, which checks. The two dots call a method and then go on with the same object, so you don’t have to write `till` three times.

### More than one way to make it

```dart run
class Tour {
  final String name;
  final int minutes;

  const Tour(this.name, this.minutes);
  const Tour.short(String name) : this(name, 45);

  factory Tour.fromLine(String line) {
    final [name, minutes] = line.split(';');
    return Tour(name, int.parse(minutes));
  }
}

void main() {
  for (final t in [
    const Tour('Lighthouse', 120),
    const Tour.short('Harbour'),
    Tour.fromLine('Dunes;200'),
  ]) {
    print('${t.name}: ${t.minutes} min');
  }
}
```

```output
Lighthouse: 120 min
Harbour: 45 min
Dunes: 200 min
```

`Tour.short` is a **named constructor** that calls the first one. A **factory** may do some work before it makes the object. When all fields are `final`, the constructor can be `const`, and an object that is the same every time is then made only once. You will see `const` all over Flutter code.

### The short form

Since Dart 3.13, a small class can declare its fields right behind its name:

```dart run
class Tour(final String name, final int minutes) {
  String get label => '$name ($minutes min)';
}

void main() {
  print(Tour('Lighthouse', 120).label);
}
```

```output
Lighthouse (120 min)
```

It means the same as the longer version, field by field. This is a **primary constructor**. You will meet the longer form in nearly all older code, so be able to read both.

### One kind of something else

An electric bike is a bike with a battery.

```dart run
class Bike {
  final String name;
  Bike(this.name);
  int price(int hours) => hours * 400;
}

class ElectricBike extends Bike {
  int charge;
  ElectricBike(super.name, {this.charge = 100});

  @override
  int price(int hours) => super.price(hours) + 500;
}

void main() {
  final List<Bike> bikes = [Bike('Gull'), ElectricBike('Swift')];
  for (final bike in bikes) {
    print('${bike.name}: ${bike.price(2)}');
    if (bike is ElectricBike) print('  battery ${bike.charge} %');
  }
}
```

```output
Gull: 800
Swift: 1300
  battery 100 %
```

`extends` takes over everything from `Bike`. `super.name` passes the name up to it, and `super.price` uses its calculation. The list holds both kinds, and each one answers `price` in its own way. `is` asks for the kind, and afterwards Dart lets you use `charge`.

Go easy on this. If you can’t say “an X is a Y” without hesitation, let X have a Y as a field.

### A promise without the work

```dart run
abstract interface class Payment {
  String pay(int cents);
}

class Cash implements Payment {
  @override
  String pay(int cents) => '$cents cents in coins';
}

class Card implements Payment {
  final String bank;
  Card(this.bank);
  @override
  String pay(int cents) => '$cents cents from $bank';
}

void checkout(Payment how) => print(how.pay(400));

void main() {
  checkout(Cash());
  checkout(Card('Westhaven Bank'));
}
```

```output
400 cents in coins
400 cents from Westhaven Bank
```

`Payment` says what every payment must be able to do, and doesn’t say how. `implements` accepts that promise, and Dart checks that it is kept. `checkout` works with any payment, including one that you write next year.

A **mixin** is a third way to share: a bundle of methods that you add to a class using `with`. You will use the ones Flutter gives you long before you write one.

### Practice

1. What does `print(Bike('Tern'))` show if the class has no `toString`?
2. Add a method `needsService` to `Bike` that is true from 500 km on. Should it be a getter?
3. Why does `final gull = Bike('Gull'); gull.km = 10;` work, although `gull` is `final`?
4. Write a class `Basket` that holds names and cents, with a method to add an item and a getter for the total.
5. Write a `Voucher` that implements `Payment`. It holds an amount and says how much is left after paying.

## Records, enums and patterns

A function should give back two things: the bike that was hired most, and how often. You could write a class for that. For something this small, use a record.

```dart run
(String, int) busiest(Map<String, int> count) {
  final best = count.entries
      .reduce((a, b) => b.value > a.value ? b : a);
  return (best.key, best.value);
}

void main() {
  final (name, times) = busiest({'Gull': 3, 'Heron': 7, 'Tern': 2});
  print('$name went out $times times');
}
```

```output
Heron went out 7 times
```

A **record** is a few values in round brackets. The type `(String, int)` lists what is inside. On the other side, `final (name, times) =` takes it apart into two variables. That is a **pattern**: it has the same shape as the value, with names in the places you want.

Records can have names inside, and two records with equal values are equal:

```dart run
void main() {
  const start = (street: 3, avenue: 5);
  print(start.street);
  print(start == (street: 3, avenue: 5));

  var a = 1, b = 2;
  (a, b) = (b, a);
  print('$a $b');
}
```

```output
3
true
2 1
```

The line in the middle swaps two variables. With objects of a class, `==` would say false, because by default it asks whether both are the very same object.

### A fixed set of choices

A bike is free, out, or in repair. Nothing else. An **enum** lists the choices, and a spelling mistake becomes an error.

```dart run
enum Status {
  free('ready'),
  out('on the road'),
  repair('ask Jo');

  final String label;
  const Status(this.label);
}

String sign(Status s) => switch (s) {
      .free => 'green',
      .out => 'yellow',
      .repair => 'red',
    };

void main() {
  Status now = .free;
  print('${now.name}: ${now.label}, ${sign(now)}');
  print(Status.values.map((s) => s.name).toList());
}
```

```output
free: ready, green
[free, out, repair]
```

Each value can carry data, such as the label here. The `switch` needs no `_` line, since Dart sees that all three are covered. Add a fourth status next year, and Dart shows you every `switch` that forgot it. So don’t add a `_` to be on the safe side. You would switch that help off.

`.free` is short for `Status.free`, and it works where Dart can tell which type is meant. It needs Dart 3.10 or newer.

### Patterns with questions

```dart run
String describe(Object item) => switch (item) {
      0 => 'nothing',
      int n when n < 0 => 'less than nothing',
      int n => 'the number $n',
      String s => 'the text $s',
      [final only] => 'a list with only $only',
      [final first, ..., final last] => 'from $first to $last',
      _ => 'something else',
    };

void main() {
  for (final x in [0, -4, 12, 'bell', [7], [1, 2, 3], 4.5]) {
    print(describe(x));
  }
}
```

```output
nothing
less than nothing
the number 12
the text bell
a list with only 7
from 1 to 3
something else
```

Dart tries the patterns from top to bottom. `int n` fits any whole number and gives it a name. `when` adds a condition. A pattern in square brackets fits a list, and the three dots stand for any number of items.

This is very good at taking data from the internet apart, where you can’t trust the shape:

```dart run
import 'dart:convert';

void main() {
  const replies = [
    '{"bike": "Gull", "km": 14}',
    '{"bike": "Tern"}',
    '{"error": "no signal"}',
  ];
  for (final text in replies) {
    switch (jsonDecode(text)) {
      case {'bike': String name, 'km': int km}:
        print('$name rode $km km');
      case {'error': String why}:
        print('Failed: $why');
      default:
        print('I do not understand $text');
    }
  }
}
```

```output
Gull rode 14 km
I do not understand {"bike": "Tern"}
Failed: no signal
```

`jsonDecode` turns JSON, the usual text format for data on the web, into maps and lists. The first pattern asks for everything at once. Is it a map, does it have both keys, are the types right? Only then do `name` and `km` exist.

### A closed family

An enum value can carry data, but every value carries the same fields. When each case has different data, use a **sealed** class.

```dart run
sealed class Event {}

class Hired(final String bike, final String who) extends Event;
class Returned(final String bike, final int km) extends Event;
class Broken(final String bike) extends Event;

String line(Event e) => switch (e) {
      Hired(:final bike, :final who) => '$who took $bike',
      Returned(:final bike, km: > 50) => '$bike is back, check tyres',
      Returned(:final bike) => '$bike is back',
      Broken(:final bike) => '$bike needs Jo',
    };

void main() {
  final day = [Hired('Gull', 'Anna'), Returned('Gull', 72)];
  day.map(line).forEach(print);
}
```

```output
Anna took Gull
Gull is back, check tyres
```

`sealed` means that all the subclasses are in this file, so Dart knows the full family and can check that the `switch` covers it. `Hired(:final bike, :final who)` fits an object of that class and takes out two fields. `km: > 50` fits only long trips.

### Practice

1. Write a function that gives the smallest and the largest of a list of numbers as one record.
2. What does this print? `final (a, _, c) = (1, 2, 3); print(a + c);`
3. Add a value `lost` to `Status`, without touching `sign`. What will Dart say?
4. Write a `switch` that turns a list of names into text: none is `nobody`, one is `Anna`, two are `Anna and Ben`, and more are `Anna and 3 others`.
5. When would you choose a class over a record?

## Waiting without freezing

The desk wants tomorrow’s wind from a weather service. The answer takes a second, or ten. Meanwhile the screen must still react when somebody taps it.

```dart run
Future<int> fetchWind(String town) async {
  await Future.delayed(Duration(milliseconds: 50));
  return 38;
}

void main() async {
  print('Asking...');
  final wind = await fetchWind('Westhaven');
  print('Wind: $wind km/h');
}
```

```output
Asking...
Wind: 38 km/h
```

`Future.delayed` stands in for the slow internet. A **future** is a promise of a value: there is nothing yet, and there will be an `int` later. `await` waits for it and takes the value out. You can use `await` only in a function marked `async`, and such a function always returns a future itself.

`await` pauses this one function. The rest of the program goes on, and that is why the screen doesn’t freeze.

### In which order?

Write down the order before you look.

```dart run
Future<void> load() async {
  print('2 load begins');
  await Future.delayed(Duration(milliseconds: 20));
  print('4 load is done');
}

void main() async {
  print('1 main begins');
  final job = load();
  print('3 main goes on');
  await job;
  print('5 main is done');
}
```

```output
1 main begins
2 load begins
3 main goes on
4 load is done
5 main is done
```

`load()` runs straight away, up to its first `await`. Then it hands control back, and `main` carries on. Only `await job` makes `main` wait for the rest.

What happens if you forget the `await`?

```dart run
Future<int> fetchWind() async => 38;

void main() {
  final wind = fetchWind();
  print('Wind: $wind');
}
```

```output
Wind: Instance of 'Future<int>'
```

You get the promise and not the number. When you see `Instance of 'Future<int>'` on a screen, an `await` is missing somewhere.

### Several at once

```dart run
Future<String> fetch(String town, int ms) async {
  await Future.delayed(Duration(milliseconds: ms));
  return '$town ok';
}

void main() async {
  final watch = Stopwatch()..start();
  await fetch('Westhaven', 100);
  await fetch('Eastport', 100);
  print('one by one: over 190 ms? ${watch.elapsedMilliseconds > 190}');

  watch.reset();
  final all = await Future.wait([
    fetch('Westhaven', 100),
    fetch('Eastport', 100),
  ]);
  print('together: under 190 ms? ${watch.elapsedMilliseconds < 190}');
  print(all);
}
```

```output
one by one: over 190 ms? true
together: under 190 ms? true
[Westhaven ok, Eastport ok]
```

With two `await`s one after the other, the second question is sent only after the first answer. If the questions don’t depend on each other, start them together and use `Future.wait`.

### It may never come

```dart run
import 'dart:async';

Future<int> fetchWind(String town) async {
  await Future.delayed(Duration(milliseconds: 80));
  if (town == 'Nowhere') throw FormatException('unknown town');
  return 38;
}

Future<void> show(String town, int patience) async {
  try {
    final wind = await fetchWind(town)
        .timeout(Duration(milliseconds: patience));
    print('$town: $wind km/h');
  } on TimeoutException {
    print('$town: no answer, using yesterday');
  } on FormatException catch (e) {
    print('$town: ${e.message}');
  }
}

void main() async {
  await show('Westhaven', 500);
  await show('Nowhere', 500);
  await show('Westhaven', 10);
}
```

```output
Westhaven: 38 km/h
Nowhere: unknown town
Westhaven: no answer, using yesterday
```

An error inside a future comes out at the `await`, so `try` and `catch` work as usual. (The next chapter has more on them.) Everything that comes over a network needs both: an answer for “it failed” and an answer for “it takes too long”.

### Many values over time

A future brings one value. A **stream** brings many, one after the other: positions of a bike, messages in a chat, taps on a button.

```dart run
Stream<int> battery(int start) async* {
  for (var level = start; level > 0; level -= 15) {
    await Future.delayed(Duration(milliseconds: 10));
    yield level;
  }
}

void main() async {
  await for (final level in battery(50)) {
    print('$level %${level < 25 ? ', head for the shop' : ''}');
  }
  print('stream closed');
}
```

```output
50 %
35 %
20 %, head for the shop
5 %, head for the shop
stream closed
```

`async*` marks a function that makes a stream, and `yield` sends one value into it. `await for` takes the values as they arrive, and ends when the stream does.

If you don’t want to wait in a loop, listen, and Dart calls your function for each value:

```dart run
import 'dart:async';

void main() async {
  final desk = StreamController<String>();
  final ear = desk.stream
      .where((m) => m.startsWith('!'))
      .listen((m) => print('Urgent: $m'));

  desk.add('Anna is back');
  desk.add('!flat tyre at the lighthouse');
  await Future.delayed(Duration(milliseconds: 10));
  await ear.cancel();
  desk.add('!nobody hears this');
}
```

```output
Urgent: !flat tyre at the lighthouse
```

A `StreamController` is a stream that you feed yourself. `where` and `map` work on streams as on lists. **Cancel a subscription when you no longer need it.** In an app, a forgotten one keeps running after its screen has closed.

`async` doesn’t make heavy calculations faster, and a long loop still blocks everything. Work that keeps the processor busy for a noticeable time belongs in an **isolate**, a separate worker: `await Isolate.run(() => bigSum())`, with `import 'dart:isolate';`.

### Practice

1. What is the type of the value in `final x = fetchWind('Eastport');`, and what in `final x = await fetchWind('Eastport');`?
2. Put these in order: `print('a'); Future(() => print('b')); print('c');`
3. Write a function that asks `fetch` again if it fails, up to three times.
4. Write a stream that counts down from 3 to 1 and then says `go`.
5. Load three towns together, and print only the windy ones, over 40 km/h.

## Errors and tests

At the desk, somebody types `three` where a number should be. The program must not fall over in front of a queue.

```dart run in="three"
import 'dart:io';

void main() {
  final typed = stdin.readLineSync() ?? '';
  try {
    final hours = int.parse(typed);
    print('${hours * 4} euros');
  } on FormatException {
    print('Please type a number, such as 3');
  } finally {
    print('Next customer');
  }
}
```

```output
Please type a number, such as 3
Next customer
```

`stdin.readLineSync()` reads a line from the keyboard. If something inside `try` throws an error, Dart jumps to the first `on` that fits. `finally` runs in both cases, so it is the place to close and tidy up.

### Two families

An **exception** is something that can go wrong in a correct program: a wrong number, no network, a missing file. Catch those. An **error**, such as `RangeError` or `StateError`, means that the program has a mistake. Don’t catch it. Repair the program.

`catch (e)` without a type catches everything, your own mistakes included. Keep it for the outermost place, where you write the problem to a log.

You can make your own kind, and give it what the caller needs to know:

```dart run
class TooLate implements Exception {
  final int closesAt;
  TooLate(this.closesAt);
  @override
  String toString() => 'We close at $closesAt:00';
}

int hire({required int from, required int hours}) {
  if (hours < 1) throw ArgumentError.value(hours, 'hours');
  if (from + hours > 18) throw TooLate(18);
  return from + hours;
}

void main() {
  try {
    print('back by ${hire(from: 10, hours: 3)}:00');
    print('back by ${hire(from: 16, hours: 4)}:00');
  } on TooLate catch (e) {
    print('$e. Bring it back tomorrow?');
  }
}
```

```output
back by 13:00
We close at 18:00. Bring it back tomorrow?
```

A customer who comes too late is an exception. A negative number of hours is a mistake in our own code, because the screen should never have allowed it.

### Files

```dart run
import 'dart:convert';
import 'dart:io';

void main() async {
  final file = File('bikes.json');
  final bikes = [
    {'name': 'Gull', 'km': 120},
    {'name': 'Tern', 'km': 85},
  ];
  await file.writeAsString(jsonEncode(bikes));

  final back = jsonDecode(await file.readAsString()) as List;
  for (final bike in back) {
    print('${bike['name']}: ${bike['km']}');
  }
  try {
    await File('boats.json').readAsString();
  } on PathNotFoundException catch (e) {
    print('no file ${e.path}');
  }
}
```

```output
Gull: 120
Tern: 85
no file boats.json
```

`jsonEncode` makes text from lists and maps, and `jsonDecode` does the opposite. `dart:io` works on computers and phones, not in a browser, so DartPad can’t run this one.

### Tests

You changed the price rule in March. Does the evening price still work? A test answers that in a second. The package for it is called `test`. A project made with `dart create bikes` has it already, and any other gets it with `dart pub add dev:test`. Put a file in the folder `test`, with a name that ends in `_test.dart`:

```dart
import 'package:bikes/price.dart';
import 'package:test/test.dart';

void main() {
  test('an evening hour costs less', () {
    expect(price(hours: 1, start: 18), 300);
  });
  test('zero hours is refused', () {
    expect(() => price(hours: 0, start: 10), throwsArgumentError);
  });
}
```

Run all of them with `dart test`. `expect` takes what you got and what you wanted. To check that something throws, wrap the call in `() =>`, so that `expect` can run it and catch the error.

You can see the idea without any package:

```dart run
int price({required int hours, required int start}) {
  if (hours < 1) throw ArgumentError.value(hours, 'hours');
  final each = start >= 17 ? 300 : 400;
  final total = hours * each;
  return total > 2000 ? 2000 : total;
}

void expect(String what, Object? got, Object? wanted) {
  print('${got == wanted ? 'ok  ' : 'FAIL'} $what: $got');
}

void main() {
  expect('one hour', price(hours: 1, start: 10), 400);
  expect('at 16:00', price(hours: 1, start: 16), 400);
  expect('at 17:00', price(hours: 1, start: 17), 300);
  expect('five hours', price(hours: 5, start: 10), 2000);
  expect('six hours', price(hours: 6, start: 10), 2000);
}
```

```output
ok   one hour: 400
ok   at 16:00: 400
ok   at 17:00: 300
ok   five hours: 2000
ok   six hours: 2000
```

Look at which values were chosen: 16 and 17, five and six. Rules change at a border, and so do mistakes.

`dart analyze` is a third pair of eyes. It reads the project without running it and reports code that is allowed but suspicious, such as a variable nobody uses.

### Practice

1. Which of these would you catch? A phone without network, a list read at place 10 when it has 3 items, a text that is no date.
2. What does this print? `try { throw 'x'; } catch (e) { print('a'); } finally { print('b'); } print('c');`
3. Write `readHours(String text)` that gives the number, or throws a `FormatException` with a friendly message if it isn’t between 1 and 10.
4. Name three tests you would write for `readHours`.

## Flutter: from code to a phone

You have all the Dart you need for Flutter. This chapter shows how an app is put together. Its code needs a Flutter project, so it wasn’t run for this book. Try it as you read, on your own computer.

Follow the installation on docs.flutter.dev. It uses Visual Studio Code and the Flutter extension. For Android you also need Android Studio, and for iPhone a Mac with Xcode. You can start with neither and run your app in the Chrome browser.

```console
flutter doctor
flutter create hire_desk
cd hire_desk
flutter pub add material_ui
flutter run -d chrome
```

`flutter doctor` looks at your computer and lists what is missing. `flutter create` makes a project with a small working app in it. The code you will write is in `lib/main.dart`.

`material_ui` holds the buttons, bars and colours of Google’s design. For Apple’s look there is `cupertino_ui`. **Older tutorials write `import 'package:flutter/material.dart';` in its place**, because both used to be part of Flutter itself. That line is deprecated since Flutter 3.50 (last checked: 2026-12-30).

### Everything is a widget

```dart
import 'package:material_ui/material_ui.dart';

void main() => runApp(const HireApp());

class HireApp extends StatelessWidget {
  const HireApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: const Text('Bikes')),
        body: const Center(child: Text('Three bikes free')),
      ),
    );
  }
}
```

A **widget** describes a piece of the screen: a text, a button, also the space around something. Widgets contain widgets, and the whole screen is one big tree. Read the code from the outside in. The app has a home, a `Scaffold`, which is a page with a bar at the top and a body. In the middle of the body is a text.

`build` answers one question: what should this look like now? You recognise all of it. A class that extends another, named arguments, `const` where nothing changes.

### Put things next to each other

| Widget | Does |
| --- | --- |
| `Column`, `Row` | Children below, or beside, each other |
| `Padding`, `SizedBox` | Space around, space between |
| `Expanded` | Takes the room that is left |
| `ListView.builder` | A long list that scrolls |
| `Stack` | Children on top of each other |

```dart
Padding(
  padding: const EdgeInsets.all(16),
  child: Row(
    children: [
      const Icon(Icons.pedal_bike),
      const SizedBox(width: 12),
      Expanded(child: Text(bike.name)),
      Text('${bike.km} km'),
    ],
  ),
)
```

An icon, a gap, the name, and the kilometres pushed to the right edge, since `Expanded` takes all the room between them.

Sooner or later you will see yellow and black stripes at the edge of the screen, and a message about a `RenderFlex` that “overflowed”. A row or column has more in it than fits. Wrap the greedy child in `Expanded`, or use a `ListView`, which can scroll.

### Something that changes

A `StatelessWidget` never changes by itself. For a list you can add to, use a `StatefulWidget`. It has a partner, the **state**, that lives on while the screen is drawn again and again.

```dart
class BikeList extends StatefulWidget {
  const BikeList({super.key});
  @override
  State<BikeList> createState() => _BikeListState();
}

class _BikeListState extends State<BikeList> {
  final _bikes = <String>['Gull', 'Tern'];
  final _field = TextEditingController();

  void _add() {
    final name = _field.text.trim();
    if (name.isEmpty) return;
    setState(() => _bikes.add(name));
    _field.clear();
  }

  @override
  void dispose() {
    _field.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        TextField(controller: _field, onSubmitted: (_) => _add()),
        FilledButton(onPressed: _add, child: const Text('Add')),
        Expanded(
          child: ListView.builder(
            itemCount: _bikes.length,
            itemBuilder: (context, i) => ListTile(
              title: Text(_bikes[i]),
            ),
          ),
        ),
      ],
    );
  }
}
```

Follow one tap. The button calls `_add`. `setState` changes the list and tells Flutter that this widget is out of date. Flutter calls `build` again, and `build` describes a screen with one bike more. You never tell the list on the screen to add a line. You change the data, and the screen follows.

Change the list without `setState`, and the data are right while the screen stays old. It is the first bug everybody meets.

`onPressed: _add` hands over the function. With brackets, `_add()`, it would run while the screen is being built. `dispose` tidies up when the widget goes away.

While the app runs, change a colour and save. In the terminal, press `r`. The app changes within moments and keeps its state. This is called **hot reload**.

### Several screens

```dart
final booked = await Navigator.push<bool>(
  context,
  MaterialPageRoute(builder: (_) => BikePage(bike: bike)),
);
```

Screens lie on top of each other like cards. `Navigator.push` puts one on, and `Navigator.pop(context, true)` takes it off and hands `true` back to whoever is waiting.

### Data from the internet

Add the package with `flutter pub add http`. The rest you have seen: a future, a check, JSON, a pattern.

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

Future<int> fetchWind(Uri address) async {
  final reply = await http.get(address).timeout(
        const Duration(seconds: 10),
      );
  if (reply.statusCode != 200) {
    throw Exception('Weather service said ${reply.statusCode}');
  }
  return switch (jsonDecode(reply.body)) {
    {'wind': int kmh} => kmh,
    _ => throw const FormatException('Unexpected answer'),
  };
}
```

On the screen, a `FutureBuilder` shows one of three things: a turning circle, the value, or what went wrong. Start the request in `initState` and keep the future in a field. If you start it inside `build`, it runs again each time the screen is drawn, which can be many times a second.

An Android app needs permission for the internet. The line `<uses-permission android:name="android.permission.INTERNET" />` goes into the file `android/app/src/main/AndroidManifest.xml`, above `<application`. Forget it, and the app you publish may fail to load anything, though it worked while you were testing.

### State for the whole app

`setState` is enough for one widget. When the basket on one screen must change a number on another, the data has to live above both. A class that extends `ChangeNotifier` calls `notifyListeners()` after each change, and a `ListenableBuilder` draws its part again. Packages such as provider, Riverpod and Bloc solve the same problem, each in its own way. Pick one when passing data by hand begins to hurt, and not before.

### Tests and the shops

`flutter test` runs three sorts of test. Unit tests check plain Dart, as in the last chapter. Widget tests build a piece of the screen without a phone, tap on it and look for a text. Integration tests drive the full app, and are slow.

```dart
testWidgets('adds a bike', (tester) async {
  await tester.pumpWidget(
    const MaterialApp(home: Scaffold(body: BikeList())),
  );
  await tester.enterText(find.byType(TextField), 'Heron');
  await tester.tap(find.text('Add'));
  await tester.pump();
  expect(find.widgetWithText(ListTile, 'Heron'), findsOneWidget);
});
```

`pump` draws the next picture. Without it, the test would look at the old screen.

To publish on Android, make a key that proves the app is yours, and build with `flutter build appbundle`. Upload the result to the Play Console. **Keep a copy of that key somewhere safe, and never put it in a public repository.** For iPhone you need a Mac, a paid membership in the Apple Developer Program, and `flutter build ipa`. Let friends try it through TestFlight first. The two official release guides go step by step, and the steps change often enough that you should follow them on the day.

### Practice

1. Draw the tree of widgets for a page with a title bar, and a column with two texts and a button.
2. A counter goes up in the data, but the screen shows 0. What do you check first?
3. What is wrong with `onPressed: save()`?
4. Which parts of a weather app would you put in plain Dart files that know nothing about Flutter? Why?
5. Change `BikeList` so that a long press on a bike removes it. (`ListTile` has an argument `onLongPress`.)

## Project: the hire desk

Now the pieces come together: a program for the desk that knows the bikes, hires them out, takes them back, works out the price and remembers everything until tomorrow. It runs in a terminal. The rules know nothing about the terminal, so the same file could sit behind a Flutter screen.

### Step 1: what can happen

First the data. A bike is free or out, and when it is out we need to know who has it and since when. A sealed class says that better than two fields that may be `null`.

```dart file=rules.dart
import 'dart:math';

sealed class State {}

class Free extends State {}

class Out(final String who, final int since) extends State;

class Bike(final String name, var State state);

class Refused(final String why) implements Exception {
  @override
  String toString() => why;
}

int price(int hours) => min(max(hours, 1) * 400, 2000);
```

`price` treats less than an hour as one hour and stops at 20 euros. `Refused` is for everything the desk has to say no to.

Now the desk itself, in a second file:

```dart file=desk.dart
import 'rules.dart';

class Desk {
  final Map<String, Bike> _bikes;
  int cents = 0;

  Desk(Iterable<String> names)
      : _bikes = {for (final n in names) n: Bike(n, Free())};

  Iterable<Bike> get bikes => _bikes.values;

  Bike find(String name) =>
      _bikes[name] ?? (throw Refused('There is no bike $name'));

  void hire(String name, String who, int hour) {
    final bike = find(name);
    if (bike.state case Out(:final who)) {
      throw Refused('$name is out with $who');
    }
    bike.state = Out(who, hour);
  }

  int bringBack(String name, int hour) {
    final bike = find(name);
    final Out out = switch (bike.state) {
      final Out o => o,
      Free() => throw Refused('$name is not out'),
    };
    final due = price(hour - out.since);
    cents += due;
    bike.state = Free();
    return due;
  }

  List<String> board() => [
        for (final Bike(:name, :state) in bikes)
          switch (state) {
            Free() => '${name.padRight(7)} free',
            Out(:final who, :final since) =>
              '${name.padRight(7)} $who since $since:00',
          },
      ];
}
```

The part after the colon in the constructor fills the private map before anything else happens. `find` either gives a bike or refuses, so no other method has to deal with `null`. `hire` uses `if … case`: when the state is `Out`, take out the name and say who has it.

In `bringBack`, the `switch` gives the `Out` or throws. After it, `out.since` is safe to use. You couldn’t forget the check if you tried, because a bike that is free has no `since`.

### Step 2: try the rules

```dart run
import 'desk.dart';
import 'rules.dart';

void main() {
  final desk = Desk(['Gull', 'Tern', 'Heron']);
  desk.hire('Gull', 'Anna', 9);
  desk.hire('Tern', 'Ben', 10);
  print(desk.bringBack('Gull', 12));
  desk.board().forEach(print);

  for (final wrong in [
    () => desk.hire('Tern', 'Cleo', 11),
    () => desk.bringBack('Heron', 11),
    () => desk.hire('Emu', 'Dan', 11),
  ]) {
    try {
      wrong();
    } on Refused catch (e) {
      print('refused: $e');
    }
  }
}
```

```output
1200
Gull    free
Tern    Ben since 10:00
Heron   free
refused: Tern is out with Ben
refused: Heron is not out
refused: There is no bike Emu
```

`import 'desk.dart';` brings in our own file from the same folder.

### Step 3: remember until tomorrow

Saving is a job of its own, so it gets its own file. A free bike is written as `null`, a hired one as a list of two.

```dart file=store.dart
import 'dart:convert';
import 'desk.dart';
import 'rules.dart';

String save(Desk desk) => jsonEncode({
      'cents': desk.cents,
      'bikes': {
        for (final Bike(:name, :state) in desk.bikes)
          name: switch (state) {
            Free() => null,
            Out(:final who, :final since) => [who, since],
          },
      },
    });

Desk load(String text) {
  if (jsonDecode(text)
      case {'cents': int cents, 'bikes': Map<String, dynamic> all}) {
    final desk = Desk(all.keys)..cents = cents;
    for (final MapEntry(:key, :value) in all.entries) {
      if (value case [String who, int since]) {
        desk.find(key).state = Out(who, since);
      }
    }
    return desk;
  }
  throw const FormatException('This is not a hire desk file');
}
```

`load` checks the shape before it trusts the text. Save, load, and save again. If the two texts are equal, nothing was lost on the way:

```dart run
import 'desk.dart';
import 'store.dart';

void main() {
  final desk = Desk(['Gull', 'Tern'])..hire('Tern', 'Ben', 10);
  final text = save(desk);
  print(text);
  print(save(load(text)) == text);
}
```

```output
{"cents":0,"bikes":{"Gull":null,"Tern":["Ben",10]}}
true
```

### Step 4: talk to the person at the desk

The rest reads commands, calls the rules and prints. It keeps the file on the disk up to date after each command, so if the program stops, one customer at most is lost.

```dart file=hire.dart
import 'dart:io';
import 'desk.dart';
import 'rules.dart';
import 'store.dart';

const help =
    'hire BIKE NAME HOUR | back BIKE HOUR | board | till | quit';

String run(Desk desk, String line) =>
    switch (line.trim().split(RegExp(r'\s+'))) {
      ['hire', final bike, final who, final h] when _hour(h) != null =>
        _hire(desk, bike, who, _hour(h)!),
      ['back', final bike, final h] when _hour(h) != null =>
        '${_euros(desk.bringBack(bike, _hour(h)!))} please',
      ['board'] => desk.board().join('\n'),
      ['till'] => _euros(desk.cents),
      _ => help,
    };

String _hire(Desk desk, String bike, String who, int hour) {
  desk.hire(bike, who, hour);
  return 'Have a good ride, $who';
}

int? _hour(String text) => switch (int.tryParse(text)) {
      final int h && >= 0 && <= 23 => h,
      _ => null,
    };

String _euros(int cents) => '${(cents / 100).toStringAsFixed(2)} euros';

void main() {
  final file = File('desk.json');
  final desk = file.existsSync()
      ? load(file.readAsStringSync())
      : Desk(['Gull', 'Tern', 'Heron']);

  while (true) {
    stdout.write('> ');
    final line = stdin.readLineSync();
    if (line == null || line.trim() == 'quit') break;
    try {
      print(run(desk, line));
      file.writeAsStringSync(save(desk));
    } on Refused catch (e) {
      print('Sorry. $e');
    }
  }
  print('Bye');
}
```

The `switch` in `run` works on the list of words. `['hire', final bike, final who, final h]` fits exactly four words of which the first is `hire`, and gives names to the others. Whatever doesn’t fit gets the help line. `readLineSync` gives `null` when there is no more input, and then the loop ends as well.

Here is a morning at the desk. What the person types isn’t shown, only the answers after each `>`.

```dart run in="hire Gull Anna 9|hire Gull Ben 10|back Gull 12|hire Tern Cleo 25|board|till|quit"
import 'hire.dart' as desk;

void main() => desk.main();
```

```output
> Have a good ride, Anna
> Sorry. Gull is out with Anna
> 12.00 euros please
> hire BIKE NAME HOUR | back BIKE HOUR | board | till | quit
> Gull    free
Tern    free
Heron   free
> 12.00 euros
> Bye
```

Ben was told who has the bike. “Hour 25” got the help line. Three hours made 12 euros, and the till agrees.

### Step 5: a test that goes through everything

```dart run
import 'desk.dart';
import 'hire.dart' show run;

void main() {
  final desk = Desk(['Gull']);
  final script = {
    'hire Gull Anna 9': 'Have a good ride, Anna',
    'back Gull 9': '4.00 euros please',
    'hire Gull Ben 8': 'Have a good ride, Ben',
    'back Gull 18': '20.00 euros please',
    'till': '24.00 euros',
    'back Gull now': startsWithHire,
  };
  var failed = 0;
  script.forEach((line, wanted) {
    final got = run(desk, line);
    final ok = wanted is bool Function(String)
        ? wanted(got)
        : got == wanted;
    if (!ok) failed++;
    print('${ok ? 'ok  ' : 'FAIL'} $line');
  });
  print(failed == 0 ? 'all good' : '$failed failed');
}

bool startsWithHire(String s) => s.startsWith('hire');
```

```output
ok   hire Gull Anna 9
ok   back Gull 9
ok   hire Gull Ben 8
ok   back Gull 18
ok   till
ok   back Gull now
all good
```

`run` takes a text and gives a text, with no keyboard and no screen, and that is what makes it testable. The two hires check both ends of the price rule: less than an hour, and more than five.

Next you could put a Flutter screen in front of it. `board()` becomes a `ListView`, `hire` hides behind a button, and `Refused` turns into a message at the bottom of the screen. The rules stay as they are.

### Practice

1. What does `back Heron 12` answer on a fresh day, and which line of code decides it?
2. Add a command `repair BIKE`, so that the bike can’t be hired. Which places does Dart make you change?
3. Someone hires at 17 and returns at 9 the next day. What does the program charge? How would you store the time?
4. Add the command `free`, which lists only the names of the free bikes.
5. The file `desk.json` contains `{}` after a disk error. What happens at the start, and what should?

## Quick reference

### Values

| Write | Means |
| --- | --- |
| `var x = 1;`, `final x = 1;`, `const x = 1;` | May change, set once, known in advance |
| `int`, `double`, `String`, `bool` | The basic types |
| `'$name'`, `'${a + b}'` | A value inside a text |
| `7 ~/ 2`, `7 % 2` | Whole division, the rest |
| `int.tryParse(s)`, `x.toStringAsFixed(2)` | Text to number or `null`, two decimals |

### When it may be missing

| Write | Means |
| --- | --- |
| `String?` | A text or `null` |
| `a ?? b`, `a ??= b` | b if a is `null`, store only if `null` |
| `a?.length` | `null` if a is `null` |
| `a!` | I am sure. Stops if you are wrong |

### Collections

| Write | Means |
| --- | --- |
| `[1, 2]`, `{1, 2}`, `{'a': 1}` | List, set, map |
| `l.add(x)`, `l.remove(x)`, `l.length` | Add, take out, how many |
| `l.where(f)`, `l.map(f)`, `.toList()` | Keep some, change each, collect |
| `l.any(f)`, `l.every(f)`, `l.fold(0, f)` | One fits, all fit, add up |
| `[...a, if (x) b, for (final c in d) c]` | Build a list from parts |

### Shapes

| For | Write |
| --- | --- |
| Function | `int f(int a, {required int b, int c = 0}) => a + b;` |
| Loop | `for (final x in list) { … }` |
| Choice with a value | `final t = switch (x) { 1 => 'a', _ => 'b' };` |
| Class | `class P { final int x; const P(this.x); }` |
| Short class (3.13) | `class P(final int x);` |
| Record | `final (a, b) = (1, 2);` |
| Wait | `final x = await future;` in an `async` function |
| Catch | `try { … } on FormatException catch (e) { … }` |

### Commands

| Command | Does |
| --- | --- |
| `dart run file.dart` | Run a program |
| `dart create name`, `dart pub add http` | New project, add a package |
| `dart format .`, `dart analyze`, `dart test` | Tidy, check, test |
| `flutter doctor`, `flutter run` | What is missing, start the app |
| `flutter build appbundle`, `flutter build ipa` | For Google Play, for the App Store |

## Answers

### Your first program

1. First `3 * 5`, then `15`. The quotes turn the first one into text, which Dart copies without looking inside.
2. The text opens with `"` and closes with `'`. The two have to be the same kind. And `print(9)` needs a semicolon, even though the brace comes right after it.
3. Seven days of eight hours, two bikes, 4 euros:

   ```dart run
   void main() {
     print(2 * 7 * 8 * 4);
   }
   ```

   ```output
   448
   ```

   At that price they should buy one.
4. The line is skipped but not lost. It is a quick way to find out which line causes a problem: switch off half of them and see whether the problem goes away.

### Values and their types

1. `Total: 8`. The sum in the braces is worked out first, with the multiplication before the addition, and the result goes into the text.
2. A week will have seven days tomorrow as well, so `const`. The name is known only when the customer types it, and then it stays: `final`. Free bikes go up and down all day, which is what `var` is for.
3. 4.5 isn’t a whole number. Write `double price = 4.5;`, or `var price = 4.5;` and let Dart choose the same type. If you want whole cents, `int price = 450;` is even better.
4. `~/` gives the full hours and `%` what is left.

   ```dart run
   void main() {
     const minutes = 200;
     print('${minutes ~/ 60} h ${minutes % 60} min');
   }
   ```

   ```output
   3 h 20 min
   ```

5. Divide only at the very end, when the number is shown.

   ```dart run
   void main() {
     const cents = 1250;
     print('${(cents / 100).toStringAsFixed(2)} euros');
   }
   ```

   ```output
   12.50 euros
   ```

### Choosing and repeating

1. 5, 3 and 1. After 1 comes -1, the question `i > 0` is false, and the loop ends without printing it.
2. `min` takes the smaller of two values.

   ```dart run
   import 'dart:math';

   void main() {
     for (final hours in [3, 5, 8]) {
       print('$hours h: ${min(hours * 4, 20)} euros');
     }
   }
   ```

   ```output
   3 h: 12 euros
   5 h: 20 euros
   8 h: 20 euros
   ```

3. `n` goes 10, 7, 4, 1, -2 and never lands on 0. Ask `n > 0` instead. A question with `!=` in a loop is a bet that you will hit the number exactly. (Press Ctrl+C to stop a program that hangs.)
4. A number can be divided by three when the rest is zero.

   ```dart run
   void main() {
     final out = StringBuffer();
     for (var i = 1; i <= 15; i++) {
       out.write(i % 3 == 0 ? 'bell ' : '$i ');
     }
     print(out);
   }
   ```

   ```output
   1 2 bell 4 5 bell 7 8 bell 10 11 bell 13 14 bell
   ```

   `print` always ends the line. A `StringBuffer` collects pieces of text until you want to show them together.
5. Patterns can compare, too.

   ```dart run
   String season(int month) => switch (month) {
         < 1 || > 12 => 'no such month',
         >= 11 || <= 2 => 'closed',
         <= 5 => 'spring',
         <= 8 => 'summer',
         _ => 'autumn',
       };

   void main() {
     for (final m in [1, 4, 8, 10, 12, 13]) {
       print('$m: ${season(m)}');
     }
   }
   ```

   ```output
   1: closed
   4: spring
   8: summer
   10: autumn
   12: closed
   13: no such month
   ```

   The order does part of the work. When Dart reaches `<= 5`, January and February have been dealt with. The nonsense goes first, or month 13 would be closed like December.

### Lists, sets and maps

1. `[1, 4, 9]`. Each number goes through the function, and `toList()` collects the results.
2. `join` puts the text between the items, and not after the last one.

   ```dart run
   void main() {
     print(['Gull', 'Tern', 'Heron'].join(', '));
   }
   ```

   ```output
   Gull, Tern, Heron
   ```

3. A map can’t be sorted directly, so take its entries as a list.

   ```dart run
   void main() {
     final km = {'Gull': 140, 'Tern': 85, 'Heron': 310};
     final far = km.entries.where((e) => e.value > 100).toList()
       ..sort((a, b) => b.value.compareTo(a.value));
     for (final e in far) {
       print('${e.key} ${e.value}');
     }
   }
   ```

   ```output
   Heron 310
   Gull 140
   ```

   `b` before `a` turns the order round. The two dots call `sort` and then hand on the list, not the result of `sort`, which is nothing.
4. `bikes.removeWhere((b) => b == 'Gull');`. While a loop walks through a list, the list must not change its length, and Dart stops with a `ConcurrentModificationError` if it does.
5. Two sets, and what they have in common:

   ```dart run
   void main() {
     final first = ['Gull', 'Tern'];
     final second = ['Heron', 'Gull'];
     print(first.toSet().intersection(second.toSet()));
   }
   ```

   ```output
   {Gull}
   ```

### Functions

1. 2000 both times. Five hours are exactly 2000 cents, and six hours would be 2400, which is over the limit.
2. An empty title must not leave two spaces.

   ```dart run
   String greet({required String name, String title = ''}) {
     final full = title.isEmpty ? name : '$title $name';
     return 'Good morning, $full';
   }

   void main() {
     print(greet(name: 'Berg', title: 'Captain'));
     print(greet(name: 'Anna'));
   }
   ```

   ```output
   Good morning, Captain Berg
   Good morning, Anna
   ```

3. `/` gives a `double`, even for 4 / 2, and the function promises an `int`. Use `~/`, or change the promise to `double`.
4. A function that takes nothing and gives nothing has the type `void Function()`.

   ```dart run
   void twice(void Function() work) {
     work();
     work();
   }

   void main() => twice(() => print('Ring the bell'));
   ```

   ```output
   Ring the bell
   Ring the bell
   ```

5. The rest after dividing by five goes round in a circle: 0, 1, 2, 3, 4, 0, and so on.

   ```dart run
   int Function() ticketMachine(int start) {
     var given = 0;
     return () => start + given++ % 5;
   }

   void main() {
     final desk = ticketMachine(100);
     print([for (var i = 0; i < 7; i++) desk()]);
   }
   ```

   ```output
   [100, 101, 102, 103, 104, 100, 101]
   ```

### Values that may be missing

1. Only `b`. The list `d` always exists, though some of its items may be `null`. That is a different statement.
2. 6. The left side is `null`, so `??` gives 5, and one is added to that.
3. `final n = x ?? 0;`
4. `tryParse` gives `null` when it can’t read the text, and `??` takes care of it.

   ```dart run
   int hoursFrom(String text) => int.tryParse(text.trim()) ?? 1;

   void main() {
     print(hoursFrom(' 3 '));
     print(hoursFrom('three'));
   }
   ```

   ```output
   3
   1
   ```

   Is one hour a good guess? At a desk it may be. In a bank you would show an error.
5. The type says there is always a text, but nothing puts one there. The code is from the time before null safety. You can give it a value at once (`String name = '';`), ask for it when the object is made (`required this.name`), or admit that it may be missing (`String? name;`). `late` would also silence the error, and move it to a later moment.

### Classes

1. `Instance of 'Bike'`. Dart knows the class and has no idea which of the fields you care about.
2. A getter suits it, since it has no arguments, changes nothing and is quick: `bool get needsService => km >= 500;`. A method would be right if it did something, such as ordering the parts.
3. `final` protects the name `gull`, which will always mean this one bike. The bike itself may change, and `km` isn’t `final`.
4. A map from name to cents does the holding.

   ```dart run
   class Basket {
     final _items = <String, int>{};

     void add(String name, int cents) => _items[name] = cents;
     int get total => _items.values.fold(0, (sum, c) => sum + c);
   }

   void main() {
     final basket = Basket()
       ..add('bell', 350)
       ..add('map', 600);
     print(basket.total);
   }
   ```

   ```output
   950
   ```

   Adding a second bell replaces the first here. To count them, hold a list of items.
5. The amount changes with each payment, so it can’t be `final`.

   ```dart run
   abstract interface class Payment {
     String pay(int cents);
   }

   class Voucher implements Payment {
     int left;
     Voucher(this.left);

     @override
     String pay(int cents) {
       if (cents > left) return 'only $left cents left';
       left -= cents;
       return 'paid, $left cents left';
     }
   }

   void main() {
     final v = Voucher(1000);
     print(v.pay(400));
     print(v.pay(700));
   }
   ```

   ```output
   paid, 600 cents left
   only 600 cents left
   ```

### Records, enums and patterns

1. Named fields make the call easier to read than `.$1` and `.$2`, which are the names Dart gives by itself.

   ```dart run
   import 'dart:math';

   ({int low, int high}) range(List<int> n) =>
       (low: n.reduce(min), high: n.reduce(max));

   void main() {
     final r = range([14, 3, 72]);
     print('${r.low} to ${r.high}');
   }
   ```

   ```output
   3 to 72
   ```

   `reduce` fails on an empty list, since there is no smallest value in nothing.
2. 4. The underscore says that there is something in the middle and you don’t want it.
3. It refuses to run, and names the case you forgot:

   ```dart run fail
   enum Status { free, out, repair, lost }

   String sign(Status s) => switch (s) {
         .free => 'green',
         .out => 'yellow',
         .repair => 'red',
       };

   void main() => print(sign(.lost));
   ```

   ```output
   main.dart:3:34: Error: The type 'Status' is not exhaustively matched by the switch cases since it doesn't match 'Status.lost'.
    - 'Status' is from 'main.dart'.
   Try adding a wildcard pattern or cases that match 'Status.lost'.
   String sign(Status s) => switch (s) {
                                    ^
   ```

4. The patterns go from exact to general.

   ```dart run
   String who(List<String> names) => switch (names) {
         [] => 'nobody',
         [final a] => a,
         [final a, final b] => '$a and $b',
         [final a, ...final rest] => '$a and ${rest.length} others',
       };

   void main() {
     print(who([]));
     print(who(['Anna', 'Ben']));
     print(who(['Anna', 'Ben', 'Cleo', 'Dan']));
   }
   ```

   ```output
   nobody
   Anna and Ben
   Anna and 3 others
   ```

5. As soon as it needs rules or methods, or appears in more than a few places. A record is a parcel for a short trip, from one function to the next. A bike that refuses to be hired twice is a class.

### Waiting without freezing

1. `Future<int>` in the first and `int` in the second. If your editor shows a type starting with `Future` where you expected a value, you have found a missing `await`.
2. a, c, b. The function given to `Future` waits until the code that is running now has finished, even though nothing slow is involved.
3. Count the tries in a loop. On the last one, let the error through with `rethrow`, or the caller will never know.

   ```dart run
   var calls = 0;
   Future<String> shaky() async {
     calls++;
     if (calls < 3) throw Exception('no signal');
     return 'wind 38';
   }

   Future<T> retry<T>(Future<T> Function() job, {int times = 3}) async {
     for (var n = 1; ; n++) {
       try {
         return await job();
       } on Exception catch (e) {
         print('try $n: $e');
         if (n == times) rethrow;
       }
     }
   }

   void main() async => print(await retry(shaky));
   ```

   ```output
   try 1: Exception: no signal
   try 2: Exception: no signal
   wind 38
   ```

   `T` stands for any type. The same function can retry something that brings a text, a number or a list. A real version would wait a little between two tries.
4. A stream of texts can carry both the numbers and the word.

   ```dart run
   Stream<String> countdown(int from) async* {
     for (var n = from; n > 0; n--) {
       yield '$n';
     }
     yield 'go';
   }

   void main() async => print(await countdown(3).join(' '));
   ```

   ```output
   3 2 1 go
   ```

5. `Future.wait` keeps the order of the questions, so a record with the name inside makes the result easy to use.

   ```dart run
   Future<(String, int)> wind(String town, int kmh) async => (town, kmh);

   void main() async {
     final all = await Future.wait([
       wind('Westhaven', 38),
       wind('Eastport', 52),
       wind('Cape', 71),
     ]);
     for (final (town, kmh) in all) {
       if (kmh > 40) print('$town: $kmh');
     }
   }
   ```

   ```output
   Eastport: 52
   Cape: 71
   ```

### Errors and tests

1. The first and the last. They happen to correct programs. Place 10 in a list of 3 is a mistake in the code, and catching it would hide it from you, not from the customer.
2. a, b, c. The error was dealt with, so the program goes on after the block. Throwing a plain text is allowed, by the way. Throw an `Exception` or one of your own, so that others can catch it by its type.
3. `tryParse` gives `null` for nonsense. The pattern `int n && >= 1 && <= 10` wants a number and both limits.

   ```dart run
   int readHours(String text) {
     if (int.tryParse(text) case final int n && >= 1 && <= 10) return n;
     throw FormatException('Hours go from 1 to 10, not "$text"');
   }

   void main() {
     print(readHours('4'));
     try {
       readHours('40');
     } on FormatException catch (e) {
       print(e.message);
     }
   }
   ```

   ```output
   4
   Hours go from 1 to 10, not "40"
   ```

   `if … case` checks a value against one pattern.
4. The borders first: 1 and 10 are accepted, 0 and 11 are refused. Then something that isn’t a number, and the empty text, because people press Enter without typing.

### Flutter: from code to a phone

1. From the outside in: `MaterialApp`, `Scaffold`, then two branches. In `appBar` there is an `AppBar` with a `Text`. In `body` there is a `Column` with three children: `Text`, `Text` and `FilledButton`, and the button has one more `Text` inside. Drawing this on paper before you type saves a lot of bracket hunting.
2. Whether the change happens inside `setState`. If it does, look at where the number is kept: a variable created inside `build` starts at 0 again each time.
3. The brackets run `save` at once, while the screen is being built, and hand its result to the button. Write `onPressed: save`, or `onPressed: () => save(3)` when it needs an argument.
4. Everything that isn’t a picture: fetching, reading the JSON, turning kilometres into words, deciding when to warn. You can test those parts with `dart test` in a second, and use them again if the screen is redesigned.
5. The function needs the place of the bike, and the change goes through `setState`.

   ```dart
   itemBuilder: (context, i) => ListTile(
     title: Text(_bikes[i]),
     onLongPress: () => setState(() => _bikes.removeAt(i)),
   ),
   ```

   A long press leaves no trace of what happened. In a real app, offer a way to undo.

### Project: the hire desk

1. `Sorry. Heron is not out`. The `switch` in `bringBack` meets `Free()` and throws `Refused`. `main` catches it and adds the “Sorry”.
2. Add `class Repair extends State {}`. Dart then complains about every `switch` over the state that has no answer for it: in `bringBack`, `board` and `save`. It doesn’t complain about `hire`, because `if … case` only asks about `Out`. That one you have to find yourself, and a test that tries to hire a broken bike would find it for you. `load` needs a sign for it too, such as the text `"repair"`.
3. `9 - 17` is -8, `price` turns anything below one into one hour, and the customer pays 4 euros for a night. Store the full time: `DateTime.now()` when the bike goes out, and later `DateTime.now().difference(since).inHours`. In JSON, write it with `toIso8601String()` and read it with `DateTime.parse`.
4. A pattern in the loop does the choosing.

   ```dart run
   sealed class State {}
   class Free extends State {}
   class Out(final String who) extends State;

   void main() {
     final bikes = {'Gull': Out('Anna'), 'Tern': Free(), 'Heron': Free()};
     final free = [
       for (final MapEntry(:key, :value) in bikes.entries)
         if (value is Free) key,
     ];
     print(free.join(', '));
   }
   ```

   ```output
   Tern, Heron
   ```

   In the project, this becomes a getter of `Desk`, and `run` gets the line `['free'] => desk.free.join(', '),`.
5. The pattern in `load` doesn’t fit, so it throws a `FormatException`, nobody catches it, and the program stops with a stack trace. Stopping is right, since starting with an empty desk would overwrite the file and lose what could be rescued. The message should be for people, though: catch it in `main`, say which file is damaged, and end. Writing to a second file first and then renaming it would prevent most such damage.

