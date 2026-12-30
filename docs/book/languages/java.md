# Java

## Your first program

In a former button factory stands the Museum of Everyday Things. It owns 1,204 objects: eggcups, bus tickets, a wall of doorbells. Lately 37 more arrived in a shoebox.

```java run
void main() {
    IO.println("Museum of Everyday Things");
    IO.println("Objects: " + (1204 + 37));
}
```

```output
Museum of Everyday Things
Objects: 1241
```

`void main()` marks the place where the program starts, and the curly brackets hold what it does. `IO.println` prints a line. Text goes between double quotes, `+` glues a value to a text, and each instruction ends with a semicolon. The inner brackets around the sum matter. The practice will show you why.

### Get Java

You need a **JDK**, a Java Development Kit. Several organisations offer the same Java for free. One is Eclipse Temurin, at adoptium.net. Choose version 25 or newer, because the short programs in this book need it. Afterwards, ask in a terminal:

```console
java --version
```

If an old number appears, or none, close the terminal and open a new one. For writing, use an editor made for code. Many Java programmers use IntelliJ IDEA, whose free version is enough for years. Visual Studio Code with the Java extensions works as well.

Save the program as `Main.java` in a folder of its own, and run it from there:

```console
java Main.java
```

That single command translates the file and runs it. Large programs do this in two steps. `javac Main.java` writes the translation to `Main.class`, and `java Main` runs that. A `.class` file works on any computer that has the same Java version or a newer one, whether it was made on Windows, Mac or Linux.

### The long form

Nearly all Java you will find in books, at work and in old answers online looks like this:

```java run
public class Main {
    public static void main(String[] args) {
        System.out.println("Museum of Everyday Things");
    }
}
```

```output
Museum of Everyday Things
```

It does the same as the short one. For now, read the first two lines as “the program starts here”, and `System.out.println` as the older name of `IO.println`. By the end of the chapter on classes, every word in it will mean something. The short form is for learning and small tools. Java treats it as if you had written the long one.

### A missing semicolon

```java run fail
void main() {
    IO.println("Museum of Everyday Things")
    IO.println("Open from 10");
}
```

```output
Main.java:2: error: ';' expected
    IO.println("Museum of Everyday Things")
                                           ^
1 error
```

The message names the file, the line and the kind of mistake, and the little `^` points at the spot. Nothing was printed, not even the correct second line. Java reads the whole file first and starts only if all of it makes sense.

Text after `//` is a **comment**, which Java skips. Longer ones go between `/*` and `*/`.

### Practice

1. Take the inner brackets out of `"Objects: " + (1204 + 37)`. What do you expect? Run it, and explain what you see.
2. Find three mistakes by reading.

   ```java
   void main() {
       IO.printn("Closed on Mondays");
       IO.println('Tickets: 6 euros');
       IO.println("Children free")
   }
   ```

3. Print the sign on the museum’s door in three lines: name, hours, price of a ticket.
4. Rewrite your sign in the long form. Which lines changed?

## Values and types

A ticket costs 6 euros, a guided tour 2.50 more. A school class wants both.

```java run
void main() {
    int pupils = 23;
    double tour = 2.50;
    String school = "Mill Road";
    boolean booked = true;

    double total = pupils * (6 + tour);
    IO.println(school + " pays " + total);
    IO.println("Booked: " + booked);
}
```

```output
Mill Road pays 195.5
Booked: true
```

Every variable in Java has a **type**, written in front of its name, and keeps it for life. The four here cover most needs: `int` for whole numbers, `double` for numbers with decimals, `String` for text, and `boolean` for `true` or `false`. After the first line you change a variable without repeating the type: `pupils = 24;`.

If the type is clear from the right side, `var` saves typing: `var school = "Mill Road";`. It is still a `String`, decided once. A variable marked `final` can’t get a second value.

Put the wrong thing in and the program doesn’t start:

```java run fail
void main() {
    int price = 2.50;
    IO.println(price);
}
```

```output
Main.java:2: error: incompatible types: possible lossy conversion from double to int
    int price = 2.50;
                ^
1 error
```

“Possible lossy conversion” means that an `int` has no room for the .50. Either the variable should be a `double`, or you say that you accept the loss with a **cast**: `(int) 2.50` is 2.

### Whole numbers divide whole

```java run
void main() {
    int buttons = 250;
    IO.println(buttons / 60);
    IO.println(buttons % 60);
    IO.println(buttons / 60.0);

    int big = 2_147_483_647;
    IO.println(big + 1);
}
```

```output
4
10
4.166666666666667
-2147483648
```

Between two `int` values, `/` drops the rest and `%` gives it to you. One `double` in the sum is enough to get decimals.

The last line is a surprise worth having early. An `int` has a largest value, and one step further it falls off the end and comes back at the bottom. Java says nothing. For counting views or cents of a large company, use `long`, which has far more room: `long views = 3_000_000_000L;`. The underscores are for your eyes.

### Is it the same text?

```java run
void main() {
    String wanted = "eggcup";
    String typed = "EGG".toLowerCase() + "cup";

    IO.println(typed);
    IO.println(typed == wanted);
    IO.println(typed.equals(wanted));
}
```

```output
eggcup
false
true
```

Both print as `eggcup`, and `==` says they differ. For objects, and a `String` is one, `==` asks whether the two are one and the same object in memory. `equals` asks whether they say the same. With texts you nearly always want `equals`. The nasty part is that `==` sometimes works, because Java stores a text that is written twice in the code only once. It passes your first test and fails with text from a user.

Text can do a lot more. These don’t change the original. They give you a new `String`.

| Write | Gives |
| --- | --- |
| `s.length()` | Number of characters (an emoji counts as 2 or more) |
| `s.charAt(0)` | The first one, a `char` |
| `s.substring(0, 3)` | Characters 0, 1 and 2 |
| `s.contains("cup")` | `true` or `false` |
| `s.strip()` | Without spaces at the ends |
| `s.split(",")` | The pieces between commas |
| `s.isBlank()` | Is there nothing but spaces? |

### Ask, and show nicely

```java run in="Mill Road|23"
void main() {
    String school = IO.readln("Which school? ");
    int pupils = Integer.parseInt(IO.readln("How many? "));
    double total = pupils * 8.5;
    IO.println("%s: %.2f euros".formatted(school, total));
}
```

```output
Which school? How many? Mill Road: 195.50 euros
```

`IO.readln` shows a question and waits for a line. It always gives text, so `Integer.parseInt` makes a number of it. If someone types `twenty`, the program stops with a `NumberFormatException`. We’ll catch that later.

In `formatted`, each `%` marks a gap: `%s` for anything as text, `%d` for a whole number, `%.2f` for two decimals. On a computer set to German or French you may see `195,50`, because `formatted` follows the habits of the country. A number in between sets the width, so `%6d` takes six places and columns line up.

### Practice

1. What does this print? `int a = 5; int b = a; a = 8; IO.println(a + " " + b);`
2. The museum packs eggcups in boxes of 24. Ask how many eggcups there are, and print the full boxes and the loose ones.
3. `double share = 2 / 3;` gives 0.0. Why, although `share` is a `double`?
4. Print the first and the last letter of a word that somebody types. What happens if they only press Enter?
5. `0.1 + 0.2` prints 0.30000000000000004. Suggest a way for the till to avoid this.

## Choosing and repeating

```java run
void main() {
    int age = 15;
    boolean member = false;

    if (age < 6 || member) {
        IO.println("Free");
    } else if (age < 18) {
        IO.println("3 euros");
    } else {
        IO.println("6 euros");
    }
}
```

```output
3 euros
```

The condition stands in round brackets. Java takes the first branch that is true. `&&` means and, `||` means or, `!` means not. Compare numbers with `==`, `!=`, `<`, `>=` and so on, and remember `equals` for text.

Java lets you leave out the curly brackets if a branch has one line. Then somebody adds a second line, with the right indentation, and it runs every time. Always write them.

### Switch gives an answer

```java run
void main() {
    String day = "Monday";

    String hours = switch (day) {
        case "Monday" -> "closed";
        case "Saturday", "Sunday" -> "10 to 18";
        default -> "10 to 17";
    };
    IO.println(day + ": " + hours);
}
```

```output
Monday: closed
```

This `switch` is an expression: it has a value, which goes into `hours`. That is why there is a semicolon at the end. Older code has a `switch` with colons and `break` after each case. Forget one `break` there and the next case runs as well. With arrows that can’t happen.

### Loops

```java run
void main() {
    for (int room = 1; room <= 4; room++) {
        IO.print("Room " + room + "  ");
    }
    IO.println();

    int visitors = 200;
    int groups = 0;
    while (visitors > 0) {
        visitors -= 35;
        groups++;
    }
    IO.println(groups + " groups");
}
```

```output
Room 1  Room 2  Room 3  Room 4
6 groups
```

A `for` has three parts: how it starts, how long it goes on, and what happens after each round. `room++` adds one. Use `while` when you don’t know the number of rounds in advance. `break` leaves a loop, `continue` goes to its next round, and `do { ... } while (...)` checks at the end, so it runs at least once.

### Build it: guess the number

The museum has a machine from 1961 that thinks of a number. Its relays are tired. This is the replacement.

```java run in="50|75|abc|63"
void main() {
    var random = new Random(4);
    int secret = random.nextInt(1, 101);
    int tries = 0;

    IO.println("I have a number from 1 to 100.");
    while (true) {
        String line = IO.readln("Your guess: ").strip();
        if (!line.matches("\\d{1,4}")) {
            IO.println("Digits, please.");
            continue;
        }
        int guess = Integer.parseInt(line);
        tries++;
        if (guess == secret) {
            IO.println("Yes! Tries: " + tries);
            break;
        }
        IO.println(guess < secret ? "Too low" : "Too high");
    }
}
```

```output
I have a number from 1 to 100.
Your guess: Too low
Your guess: Too high
Your guess: Digits, please.
Your guess: Yes! Tries: 3
```

`new Random(4)` makes a random generator with a fixed start, a seed, so your game matches the page. Remove the 4 and every game is different. `nextInt(1, 101)` gives 1 to 100, because the end isn’t included.

`line.matches("\\d{1,4}")` asks whether the line consists of one to four digits. The pattern is a **regular expression**, a small language of its own for describing text. `split` reads its argument that way too. A dot means “any character” there, so to cut at dots write `split("\\.")`. In the last line, `a ? b : c` is a short `if` with a value: `b` when `a` is true, otherwise `c`.

On the page the answers aren’t visible, since they come from the keyboard. On your screen each one stands behind its question.

### Practice

1. What does `for (int i = 10; i > 0; i -= 3) IO.print(i + " ");` print?
2. For the numbers 1 to 20, print `cup` when the number can be divided by 3, `egg` when by 5, `eggcup` when by both, and otherwise the number.
3. This loop is meant to run five times and never ends. Find the reason.

   ```java
   int i = 0;
   while (i < 5); {
       i++;
   }
   ```

4. Give the player at most seven tries. After the last one, tell the secret.
5. Turn this into a `switch` with a value: 1, 2 and 3 are “ground floor”, 4 and 5 “first floor”, everything else “no such room”.

## Rows, lists and maps

Visitors were counted each day of the week. Seven variables would be silly.

```java run
void main() {
    int[] visitors = {0, 41, 38, 55, 62, 120, 97};

    IO.println(visitors.length + " days, first " + visitors[0]);
    int sum = 0;
    for (int n : visitors) {
        sum += n;
    }
    IO.println("Total " + sum);

    visitors[0] = 12;
    IO.println(Arrays.toString(visitors));
}
```

```output
7 days, first 0
Total 413
[12, 41, 38, 55, 62, 120, 97]
```

`int[]` is an **array**: a fixed row of values of one type. Positions start at 0. The `for` with a colon takes the values one by one, read it as “for each `n` in `visitors`”. Printing an array directly shows something like `[I@1b6d3586`, its type and a number, so use `Arrays.toString`.

```java run fail
void main() {
    int[] visitors = {0, 41, 38};
    IO.println(visitors[3]);
}
```

```output
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3
	at Main.main(Main.java:3)
```

An **exception** stopped the program while it was running. The first line says what happened: there is no index 3 in an array of length 3. The lines that start with `at` say where. This one points at line 3 of `Main.java`. If lines with `java.base` stand on top, skip them. Those are Java’s own.

### Lists grow

An array can’t get longer. For most work you want an `ArrayList`.

```java run
void main() {
    List<String> shoebox = new ArrayList<>();
    shoebox.add("thimble");
    shoebox.add("bus ticket");
    shoebox.add("eggcup");
    shoebox.remove("bus ticket");
    shoebox.addFirst("doorbell");

    IO.println(shoebox + " " + shoebox.size());
    IO.println(shoebox.get(0) + ", " + shoebox.contains("spoon"));
    Collections.sort(shoebox);
    IO.println(shoebox);
}
```

```output
[doorbell, thimble, eggcup] 3
doorbell, false
[doorbell, eggcup, thimble]
```

The part between `<` and `>` says what the list holds. Try to add a number and the program won’t build. On the left stands `List`, which says what it can do, on the right `ArrayList`, which says how it is made. The next chapters explain why people split it like that.

A list can’t hold a bare `int`. Write `List<Integer>`, with the type’s full name, and Java packs and unpacks the numbers for you. A packed number is an object, so compare two of them with `equals`. With `==`, two that both hold 1000 can count as different.

`List.of("cup", "spoon")` makes a list that never changes. Call `add` on it and you get an `UnsupportedOperationException`. That is a good thing to have: nobody can alter your list of opening days behind your back.

In the long form of a program you must say where these names come from, with `import java.util.*;` at the top. The short form does that for you.

### Maps find things

```java run
void main() {
    Map<String, Integer> shelf = new TreeMap<>();
    shelf.put("eggcup", 14);
    shelf.put("doorbell", 3);
    shelf.put("thimble", 14);
    shelf.put("doorbell", 7);

    IO.println(shelf.get("doorbell"));
    IO.println(shelf.get("teapot"));
    IO.println(shelf.getOrDefault("teapot", 0));
    for (var entry : shelf.entrySet()) {
        IO.println(entry.getKey() + ": " + entry.getValue());
    }
}
```

```output
7
null
0
doorbell: 7
eggcup: 14
thimble: 14
```

A **map** stores a value under a key. The second `put` for the doorbell replaced the first. A key that isn’t there gives `null`, Java’s word for “nothing”, which causes trouble as soon as you calculate with it. `getOrDefault` spares you that.

`TreeMap` keeps its keys in order. `HashMap` is quicker with many entries and promises no order at all. If you only need to know whether something is there, use a **set**: `new TreeSet<String>()` holds each value once.

### Taking away while you walk

```java run fail
void main() {
    var box = new ArrayList<>(List.of("cup", "rust", "bell"));
    for (String thing : box) {
        if (thing.equals("cup")) {
            box.remove(thing);
        }
    }
}
```

```output
Exception in thread "main" java.util.ConcurrentModificationException
	at java.base/java.util.ArrayList$Itr.checkForComodification(ArrayList.java:1096)
	at java.base/java.util.ArrayList$Itr.next(ArrayList.java:1050)
	at Main.main(Main.java:3)
```

You can’t add to a list or remove from it while a loop like this walks over it. Java usually notices, but not always: take out `rust` here instead of `cup`, and the loop ends early without a word. The message sounds as if two programs fought, but it is only you and the loop. Write `box.removeIf(thing -> thing.equals("cup"));` for this. The arrow gets its own chapter.

### Practice

1. Print the busiest day of `{0, 41, 38, 55, 62, 120, 97}` as a number from 1 to 7, and how many came.
2. What does this print, and why? `var a = new int[]{1, 2}; var b = a; b[0] = 9; IO.println(a[0]);`
3. Count how often each word occurs in `"cup bell cup spoon bell cup"`. `text.split(" ")` gives an array of words.
4. `List<Integer> n = new ArrayList<>(List.of(5, 6, 7)); n.remove(1);` What is left? What would you write to remove the number 6 by its value?
5. Two shoeboxes contain `cup, bell, key` and `key, spoon, cup`. Print what is in both. Sets have a method `retainAll`.

## Methods

Prices are needed at the till, on the website and in the letter to schools. Work them out in one place.

```java run
double price(int age) {
    if (age < 6) return 0;
    if (age < 18) return 3;
    return 6;
}

double price(int age, boolean tour) {
    return price(age) + (tour ? 2.50 : 0);
}

void receipt(String name, double amount) {
    IO.println("%-6s %6.2f".formatted(name, amount));
}

void main() {
    receipt("Ada", price(12));
    receipt("Milo", price(41, true));
}
```

```output
Ada      3.00
Milo     8.50
```

A **method** has a type in front (what it gives back), a name, and its parameters in brackets. `return` hands over the result and leaves the method at once. `void` means that nothing comes back. Two methods may share a name if their parameters differ, and Java picks the one that fits your call.

The compiler checks every road through a method. Leave out the last `return 6;` and it says `missing return statement`, even if you are sure that nobody is over 17.

### What a method can change

```java run
void addOne(int n) {
    n++;
}

void addCup(List<String> box) {
    box.add("cup");
}

void main() {
    int n = 5;
    addOne(n);
    var box = new ArrayList<String>();
    addCup(box);
    IO.println(n + " " + box);
}
```

```output
5 [cup]
```

Java hands a method a copy of what is in the variable. In `n` there is a number, and changing the copy changes nothing outside. In `box` there is a **reference**, a note that says where the list is. The copy of the note leads to the same list, so both see the new cup. That one rule explains most of the surprises you will have with objects in your first year.

### Any number of values

```java run
int total(int... coins) {
    int sum = 0;
    for (int c : coins) sum += c;
    return sum;
}

void main() {
    IO.println(total(200, 50, 50));
    IO.println(total());
    IO.println(Math.max(3, 8) + " " + Math.round(2.5));
}
```

```output
300
0
8 3
```

Three dots collect the values in an array. `Math` comes with Java and has `sqrt`, `pow`, `abs`, `min` and others.

### Practice

1. Write `boolean isOpen(String day, int hour)`: closed on Mondays, otherwise open from 10 up to 17.
2. Write `String repeat(String s, int n)` with a loop. Then look for a method of `String` that does it already.
3. What does this print? `int twice(int n) { n = n * 2; return n; }`, called with `int x = 4; twice(x); IO.println(x);`
4. A method `void discount(double price) { price = price * 0.9; }` has no effect. Repair it, and the call too.

## Classes and objects

Visitors can load money on a café card. Two cards, two balances, and one rule that must never break: no card goes below zero.

```java run
class Card {
    private final String owner;
    private int cents;

    Card(String owner, int cents) {
        this.owner = owner;
        this.cents = cents;
    }

    boolean pay(int amount) {
        if (amount <= 0 || amount > cents) return false;
        cents -= amount;
        return true;
    }

    void load(int amount) {
        if (amount > 0) cents += amount;
    }

    @Override
    public String toString() {
        return "%s: %.2f".formatted(owner, cents / 100.0);
    }
}

void main() {
    var ada = new Card("Ada", 1000);
    var milo = new Card("Milo", 250);

    IO.println(milo.pay(320));
    if (ada.pay(320)) milo.load(320);
    IO.println(ada);
    IO.println(milo);
}
```

```output
false
Ada: 6.80
Milo: 5.70
```

A **class** is the plan, and `new Card(...)` makes an **object** from it. Each object has its own `owner` and `cents`, its **fields**. The part that looks like a method without a return type is the **constructor**. It runs once, when the object is made. `this.owner` is the field, and plain `owner` is the parameter with the same name.

`private` closes the fields to code outside the class. (Everything in this small file belongs to one hidden class, so here Java would let you through. In a project with one file per class it won’t.) Nobody can write `milo.cents = -500`. They have to go through `pay` and `load`, and the rule lives there. When the balance is wrong one day, you have two methods to search and not the whole program.

`println` asks an object for its `toString`. Without one you get something like `Card@5e91993f`. `@Override` tells the compiler that you mean to replace a method that exists already, so it can complain if you misspell the name.

### What belongs to the class

```java run
class Card {
    static final int LIMIT = 10_000;
    private static int made = 0;
    final int number;

    Card() {
        made++;
        number = made;
    }

    static int count() {
        return made;
    }
}

void main() {
    var first = new Card();
    var second = new Card();
    IO.println(second.number + " of " + Card.count());
    IO.println(Card.LIMIT);
}
```

```output
2 of 2
10000
```

`static` things exist once, for the class itself, and you reach them through its name. `Math.max` is a static method, and `static final` is how Java writes constants, by custom in capital letters.

Now the long form from the first chapter can be read. `public class Main` is a class. `public static void main(String[] args)` is a method that everyone may call, that needs no object, returns nothing, and receives the words typed after the program’s name.

### Extend a class

```java run
class Item {
    final String name;
    Item(String name) { this.name = name; }
    String label() { return name; }
}

class Loan extends Item {
    final String from;
    Loan(String name, String from) {
        super(name);
        this.from = from;
    }
    @Override
    String label() { return super.label() + ", lent by " + from; }
}

void main() {
    for (Item item : List.of(new Item("Eggcup"),
            new Loan("Crown", "a dentist"))) {
        IO.println(item.label());
    }
}
```

```output
Eggcup
Crown, lent by a dentist
```

`Loan` has everything an `Item` has, plus a lender. `super` reaches the parent. The loop knows only that these are items, and each object answers with its own `label`. Use `extends` when the new thing really is a kind of the old one, and never to borrow a few methods. Long chains of parents are hard to change later. Most classes you write need none.

### Practice

1. `var a = new Card("Ada", 500); var b = a; b.pay(200);` What does `a` have left, and why?
2. Add a method `boolean sendTo(Card other, int amount)` that moves money from one card to another. What must hold if it returns `false`?
3. Write a class `Counter` for the door, with `enter()`, `leave()` and `inside()`. The number never goes below zero.
4. A classmate made all fields `public` “because it’s shorter”. Give her one situation in which she’ll regret it.
5. Why can’t a `static` method use `cents`?

## Interfaces, records and enums

At the desk, three kinds of thing cost money: tickets, postcards and guided tours. The till wants one question answered by all of them.

```java run
interface Priced {
    int cents();

    default String tag() {
        return "%.2f".formatted(cents() / 100.0);
    }
}

record Postcard(String picture) implements Priced {
    public int cents() { return 120; }
}

record Tour(int people) implements Priced {
    public int cents() { return Math.max(people * 250, 2000); }
}

int sum(List<Priced> basket) {
    int total = 0;
    for (Priced p : basket) total += p.cents();
    return total;
}

void main() {
    var card = new Postcard("doorbells");
    var tour = new Tour(5);
    IO.println(card.tag() + " " + tour.tag());
    IO.println(sum(List.of(card, tour)));
    IO.println(tour);
}
```

```output
1.20 20.00
2120
Tour[people=5]
```

An **interface** is a promise: whoever `implements Priced` has a method `cents()`. The method `sum` depends on that promise and on nothing else. Next year’s umbrella rental fits in without a change to the till. A `default` method comes with the interface for free.

You have relied on one already. `List` is an interface, and `ArrayList` is one class that keeps its promise.

### Records

`record Postcard(String picture)` is a whole class in one line. It gets a constructor, a method `picture()` to read the field, a useful `toString`, and an `equals` that compares contents. The fields can’t change afterwards, though a list inside a field still can.

```java run
record Item(String name, int year) {
    Item {
        if (year > 2100) {
            throw new IllegalArgumentException("year " + year);
        }
    }

    boolean old() { return year < 1950; }
}

void main() {
    var a = new Item("eggcup", 1931);
    var b = new Item("eggcup", 1931);
    IO.println(a.equals(b) + " " + (a == b));
    IO.println(a.name() + " " + a.old());
    IO.println(Set.of(a).contains(b));
}
```

```output
true false
eggcup true
true
```

The block without brackets after the name checks the values before they are stored. Use a record for anything that is only data. Use a class when there is something to protect that changes, like a balance.

### Enums

```java run
enum State {
    SHOWN("on display"), STORED("in the cellar"), LENT("away");

    final String text;
    State(String text) { this.text = text; }
}

void main() {
    State s = State.STORED;
    IO.println(s + ": " + s.text);
    IO.println(State.valueOf("LENT").text);
    IO.println(State.values().length);
}
```

```output
STORED: in the cellar
away
3
```

An **enum** is a type with a fixed set of values. A text could say “stroed”. A `State` can’t, because the compiler checks it. Compare enums with `==`, which is safe here, since each value exists once.

### Kinds of things, and a switch that knows them all

```java run
sealed interface Event permits Arrived, Lent, Broken {}
record Arrived(String item) implements Event {}
record Lent(String item, String to, int days) implements Event {}
record Broken(String item) implements Event {}

String line(Event e) {
    return switch (e) {
        case Arrived(var item) -> "New: " + item;
        case Lent(var item, var to, var days) when days > 90 ->
            item + " to " + to + ", ask the director";
        case Lent(var item, var to, _) -> item + " to " + to;
        case Broken(_) -> "Get the glue";
    };
}

void main() {
    IO.println(line(new Arrived("thimble")));
    IO.println(line(new Lent("crown", "Oslo", 120)));
    IO.println(line(new Broken("eggcup")));
}
```

```output
New: thimble
crown to Oslo, ask the director
Get the glue
```

`sealed` with `permits` lists everything that may be an `Event`. The `switch` takes each record apart and gives its fields names. `when` adds a condition, and `_` stands for a part you don’t need. There is no `default`, and that is the point. If somebody adds a fourth kind of event, this method stops compiling until it says what to do with it.

### Practice

1. Write a record `Ticket(int age)` that implements `Priced`: free under 6, 300 cents under 18, 600 from there.
2. What happens when you write `a.year = 1932;` for a record `a`? How do you get an eggcup from 1932?
3. Add an event `Repaired(String item, int cents)`. Which message do you get before you touch `line`?
4. Should an opening day be a `String` or an enum? And the name of a visitor? Say why.

## When things go wrong

```java run in="six|6"
void main() {
    while (true) {
        String line = IO.readln("How many tickets? ");
        try {
            int n = Integer.parseInt(line.strip());
            IO.println("To pay: " + n * 6);
            break;
        } catch (NumberFormatException e) {
            IO.println("Not a number: " + e.getMessage());
        }
    }
}
```

```output
How many tickets? Not a number: For input string: "six"
How many tickets? To pay: 36
```

`parseInt` can’t turn `six` into a number, so it **throws** an exception. Java leaves the `try` block at that point and looks for a `catch` that fits. After the `catch` the program goes on normally, here with another round.

Catch the exception you expect, by its name. `catch (Exception e) {}` swallows everything, including mistakes of your own that you would have liked to hear about.

### Throw your own

```java run fail
class Shelf {
    private final int max;
    private final List<String> items = new ArrayList<>();

    Shelf(int max) { this.max = max; }

    void add(String item) {
        if (items.size() == max) {
            throw new IllegalStateException(
                "shelf full, no room for " + item);
        }
        items.add(item);
    }
}

void main() {
    var shelf = new Shelf(1);
    shelf.add("thimble");
    shelf.add("teapot");
}
```

```output
Exception in thread "main" java.lang.IllegalStateException: shelf full, no room for teapot
	at Main$Shelf.add(Main.java:9)
	at Main.main(Main.java:19)
```

Read the lines with `at` from top to bottom: the exception came out of `add`, which was called by `main` on line 19. In a large program there may be forty such lines. Look for the first one with a file of yours.

Two types cover most cases. `IllegalArgumentException` says “you gave me a wrong value”, `IllegalStateException` says “not now”.

### Exceptions the compiler asks about

```java run fail
void main() {
    String text = Files.readString(Path.of("loans.csv"));
    IO.println(text);
}
```

```output
Main.java:2: error: unreported exception IOException; must be caught or declared to be thrown
    String text = Files.readString(Path.of("loans.csv"));
                                  ^
1 error
```

This didn’t even compile. A file can be missing however careful you are, so `readString` declares that it may throw an `IOException`, and Java insists that you decide. Either catch it here, or pass it on by writing `throws` after the brackets: `void main() throws IOException {`. Exceptions of this sort are called **checked**. The ones that come from mistakes in the program, such as a wrong index, are not.

### Close what you open

```java run
void main() {
    try (var out = Files.newBufferedWriter(Path.of("log.txt"))) {
        out.write("10:00 doors open\n");
        out.write("10:04 first question about toilets\n");
    } catch (IOException e) {
        IO.println("Could not write: " + e.getMessage());
    }

    try {
        IO.print(Files.readString(Path.of("log.txt")));
        IO.println(Files.readString(Path.of("lgo.txt")));
    } catch (NoSuchFileException e) {
        IO.println("No such file: " + e.getMessage());
    } catch (IOException e) {
        IO.println("Trouble: " + e);
    } finally {
        IO.println("done");
    }
}
```

```output
10:00 doors open
10:04 first question about toilets
No such file: lgo.txt
done
```

A `try` with brackets closes `out` at the end, whether the block worked or not. `finally` runs in every case. With several `catch` blocks Java takes the first that fits, so the narrow type goes above the wide one.

### Nothing there

The exception you will meet most is the `NullPointerException`.

```java run fail
record Lender(String name, String phone) {}

void main() {
    var lenders = Map.of("crown", new Lender("Dr Hale", "555-0107"));
    IO.println(lenders.get("crown").phone());
    IO.println(lenders.get("teapot").phone());
}
```

```output
555-0107
Exception in thread "main" java.lang.NullPointerException: Cannot invoke "Main$Lender.phone()" because the return value of "java.util.Map.get(Object)" is null
	at Main.main(Main.java:6)
```

The message says exactly what was `null`. `get` found no teapot and returned nothing, and you can’t ask nothing for its phone number.

If a method of yours may have no answer, say so in its type with an **Optional**.

```java run
Optional<String> phone(String item) {
    var phones = Map.of("crown", "555-0107");
    return Optional.ofNullable(phones.get(item));
}

void main() {
    IO.println(phone("crown").orElse("no number"));
    IO.println(phone("teapot").orElse("no number"));
    phone("crown").ifPresent(p -> IO.println("Call " + p));
}
```

```output
555-0107
no number
Call 555-0107
```

Nobody can use an `Optional<String>` as if it were a text. They have to say what happens when it is empty.

### Practice

1. Which exception does each of these throw? `"cup".charAt(5)`, `List.of(1).add(2)`, `10 / 0`, `10.0 / 0`.
2. Write `int askNumber(String question, int low, int high)`, which asks until it gets a number between the two.
3. A colleague’s code has `catch (IOException e) { }`. The museum’s daily file is sometimes empty, and nobody knows why. What do you tell him?
4. Change `Card.pay` from the chapter on classes so that it throws when the amount is negative, and still returns `false` when there is too little money. Why treat the two differently?
5. What does `Optional.ofNullable(name).map(String::length).orElse(0)` give for `"Ada"` and for `null`?

## Lambdas and streams

The director wants the names of all objects from before 1950, in alphabetical order. You could write a loop, an `if`, a new list and a sort.

```java run
record Item(String name, int year, int cents) {}

void main() {
    var items = List.of(
        new Item("thimble", 1890, 400),
        new Item("bus ticket", 1961, 50),
        new Item("eggcup", 1931, 700),
        new Item("doorbell", 1948, 2600));

    var old = items.stream()
        .filter(i -> i.year() < 1950)
        .map(i -> i.name())
        .sorted()
        .toList();
    IO.println(old);

    int worth = items.stream().mapToInt(Item::cents).sum();
    IO.println(worth / 100.0);
}
```

```output
[doorbell, eggcup, thimble]
37.5
```

Read it from top to bottom. A **stream** sends the items along a line of steps. `filter` lets some through, `map` turns each into something else, `sorted` puts them in order, and `toList` collects what arrives. The original list stays as it was.

`i -> i.year() < 1950` is a **lambda**, a small method without a name: parameter on the left, result on the right. Longer ones have curly brackets and a `return`. If a lambda only calls one method, you can point at the method: `Item::cents` is short for `i -> i.cents()`.

### Lambdas in variables

```java run
int apply(int cents, Function<Integer, Integer> rule) {
    return rule.apply(cents);
}

void main() {
    Function<Integer, Integer> half = c -> c / 2;
    Predicate<String> isShort = s -> s.length() < 5;

    IO.println(apply(700, half));
    IO.println(apply(700, c -> c - 100));
    IO.println(isShort.test("bell"));

    var names = new ArrayList<>(List.of("thimble", "cup", "bell"));
    names.sort(Comparator.comparing(String::length));
    IO.println(names);
    names.forEach(n -> IO.print(n.toUpperCase() + " "));
}
```

```output
350
600
true
[cup, bell, thimble]
CUP BELL THIMBLE
```

The type of a lambda is an interface with a single method. `Function<A, B>` takes an `A` and gives a `B`. `Predicate<A>` answers yes or no. `Comparator.comparing` builds a rule for sorting from the thing you want to sort by. Add `.reversed()` for the other direction, or `.thenComparing(...)` for a draw.

A lambda may use the variables of the method around it only if they never change. Otherwise the compiler complains about variables that are not “effectively final”.

### Collect in groups

```java run
record Item(String name, String room, int cents) {}

void main() {
    var items = List.of(
        new Item("thimble", "sewing", 400),
        new Item("eggcup", "kitchen", 700),
        new Item("ladle", "kitchen", 300));

    Map<String, List<String>> byRoom = items.stream().collect(
        Collectors.groupingBy(Item::room, TreeMap::new,
            Collectors.mapping(Item::name, Collectors.toList())));
    IO.println(byRoom);

    var stats = items.stream()
        .mapToInt(Item::cents).summaryStatistics();
    IO.println(stats.getMax() + " " + stats.getAverage());

    IO.println(items.stream().anyMatch(i -> i.cents() > 600));
    IO.println(items.stream().map(Item::name)
        .collect(Collectors.joining(", ")));
}
```

```output
{kitchen=[eggcup, ladle], sewing=[thimble]}
700 466.6666666666667
true
thimble, eggcup, ladle
```

`groupingBy` makes a map from the thing you group by to the items in each group. This line is as hard as streams get in daily work, and most people look it up each time.

A stream is good for “take these, choose, change, collect”. When you need two results at once, or have to stop in the middle and tell somebody, a plain loop is easier to read. Nobody gives points for avoiding `for`.

### Practice

1. With the first list of items: print the names of everything worth 500 cents or more, the dearest first.
2. What does this print? `IO.println(IntStream.rangeClosed(1, 5).filter(n -> n % 2 == 1).sum());`
3. Turn this loop into a stream: `int n = 0; for (String s : words) { if (s.startsWith("b")) n++; }`
4. `items.stream().filter(i -> { IO.println(i); return true; });` prints nothing. Find out why.
5. Count the words in `"cup bell cup"` with `groupingBy` and `Collectors.counting()`.

## Files: the visitor report

The till writes one line for each ticket group into a CSV file, which is text with commas. At the end of the month someone has to add it all up. This program does.

```text file=visits.csv
date,kind,people,cents
2026-11-03,adult,2,1200
2026-11-03,school,23,6900
2026-11-04,adult,three,1800
2026-11-05,adult,4,2400

2026-11-05,member,1,0
```

```java run
record Visit(LocalDate date, String kind, int people, int cents) {
    static Visit parse(String line) {
        String[] p = line.split(",");
        if (p.length != 4) {
            throw new IllegalArgumentException("4 fields needed");
        }
        return new Visit(LocalDate.parse(p[0]), p[1].strip(),
            Integer.parseInt(p[2]), Integer.parseInt(p[3]));
    }
}

void main() throws IOException {
    var visits = new ArrayList<Visit>();
    var lines = Files.readAllLines(Path.of("visits.csv"));
    for (int i = 1; i < lines.size(); i++) {
        if (lines.get(i).isBlank()) continue;
        try {
            visits.add(Visit.parse(lines.get(i)));
        } catch (RuntimeException e) {
            IO.println("line " + (i + 1) + ": " + e.getMessage());
        }
    }

    var people = visits.stream().collect(Collectors.groupingBy(
        Visit::kind, TreeMap::new,
        Collectors.summingInt(Visit::people)));
    people.forEach((k, n) -> IO.println("%-7s %4d".formatted(k, n)));

    int cents = visits.stream().mapToInt(Visit::cents).sum();
    IO.println("Total   %7.2f".formatted(cents / 100.0));
    Files.writeString(Path.of("report.txt"), "cents=" + cents);
}
```

```output
line 4: For input string: "three"
adult      6
member     1
school    23
Total    105.00
```

`Files` and `Path` do nearly everything you need with files. `readAllLines` gives a list, and the loop starts at 1 to skip the headings. A wrong line is reported with its number and left out, so that one typing mistake doesn’t stop the report. In a till, someone must then look at that line. A total that quietly leaves out 18 euros is worse than no total.

The `catch` names `RuntimeException`, the parent of both the wrong number and the wrong date. That is wide, and here it is meant.

`LocalDate` is a date without a time. It knows the calendar: `date.plusDays(30)`, `date.getDayOfWeek()`, `ChronoUnit.DAYS.between(a, b)`. In the long form of a program it needs `import java.time.LocalDate;`.

Splitting at commas is good enough for your own files. Real CSV can hold commas inside quotes, and for that you use a library such as Apache Commons CSV.

### When the file is big

`readAllLines` holds the whole file in memory. For a large one, let the lines pass by one at a time:

```java
try (var lines = Files.lines(Path.of("visits.csv"))) {
    long adults = lines.filter(l -> l.contains(",adult,")).count();
    IO.println(adults);
}
```

The brackets after `try` matter here, because the stream keeps the file open until it is closed.

### Never open a stranger’s objects

Java can also write whole objects to a file and read them back, with `ObjectOutputStream` and `ObjectInputStream`. You will find it in old lessons. Don’t use it for data that comes from anyone else: a prepared file can run code while it is being read. Text, CSV and JSON have no such trapdoor.

### Practice

1. Add the average number of cents per person to the report. What if nobody came?
2. Print the total for each day, with the weekday.
3. The file `visits.csv` is missing. What does the program do? Make it say something a cashier can use.
4. Write all visits of kind `school` to a new file `schools.csv`, with the headings.

## The tools of a team

One file is fine for learning. A program with fifty classes has one file for each, sorted into **packages**, which are folders: `museum/shop/Till.java` starts with `package museum.shop;`, and others write `import museum.shop.Till;`. Only classes and methods marked `public` can be used from another package.

Nobody runs `javac` by hand on fifty files. A build tool does, and it fetches the libraries too. **Maven** is the older of the two common ones, Gradle the other. Maven expects this layout:

```text
museum/
  pom.xml                       what to build, which libraries
  src/main/java/museum/...      the program
  src/test/java/museum/...      the tests
```

IntelliJ makes such a project for you. (In the New Project window, Maven stands in the list Build system.) IntelliJ brings its own Maven, with buttons for the steps below. To type them in a terminal you must install Maven as well. Then `mvn test` compiles and tests, and `mvn package` makes a `.jar`, one file with all your classes in it.

### Tests

The standard tool is **JUnit**, a library that Maven fetches when `pom.xml` asks for it. A test class looks like this:

```java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class CardTest {
    @Test
    void refusesToGoBelowZero() {
        var card = new Card("Ada", 100);
        assertFalse(card.pay(101));
        assertEquals("Ada: 1.00", card.toString());
    }

    @Test
    void rejectsNegativeAmounts() {
        var card = new Card("Ada", 100);
        assertThrows(IllegalArgumentException.class,
            () -> card.pay(-5));
    }
}
```

`@Test` marks a method that JUnit should run. `assertEquals` wants the expected value first. The second test expects the `Card` from the practice on exceptions, which throws for a negative amount. The first `Card` returned `false`, and with that one the test fails. Give tests names that say what should be true, because when one fails, the name is the first thing you see.

You can test in one file as well, without any library. The next chapter does that.

### Where people use Java

**Spring Boot** is where most web jobs in Java are. You write a class, mark it with `@RestController`, mark its methods with addresses, and Spring starts the server, reads the JSON and connects the database.

```java
@RestController
class ItemController {
    private final Items items;

    ItemController(Items items) { this.items = items; }

    @GetMapping("/items/{id}")
    Item one(@PathVariable int id) {
        return items.find(id);
    }
}
```

`Items` stands for a class of yours that looks things up. Mark it with `@Component`, and Spring makes one and hands it to the constructor.

Build a small server without it first, as you will in the project. Then you know which work Spring takes off your hands, and its error messages make more sense.

For phones, Android began with Java, and much of its older code still is. New apps are mostly written in Kotlin, which uses the same libraries and can live in the same project. If a phone is your goal, finish this part, then read the one on Kotlin. It will go quickly.

For games, there is libGDX for writing your own. And Minecraft’s Java Edition can be changed with mods written in Java.

### Many things at once

```java run
int ask(String museum) throws InterruptedException {
    Thread.sleep(100);
    return museum.length();
}

void main() throws Exception {
    var names = List.of("Oslo", "Lyon", "Porto");
    var answers = new ArrayList<Future<Integer>>();
    try (var pool = Executors.newVirtualThreadPerTaskExecutor()) {
        for (String n : names) answers.add(pool.submit(() -> ask(n)));
    }
    int sum = 0;
    for (var a : answers) sum += a.get();
    IO.println(sum);
}
```

```output
13
```

Three questions that each take a tenth of a second, asked at the same time by three **virtual threads**. The `try` waits until all are done. A `Future` is a ticket for a result, and `get` picks it up. This can wait until you need it. When threads share something they change, such as an `ArrayList`, they can damage it. Let each return its own result, as here.

### Practice

1. Which of these belong in `src/main` and which in `src/test`: `CardTest`, `Card`, a file with example visits for the tests?
2. Write the JUnit test for `sendTo` from the practice on classes: after a failed transfer both cards are unchanged.
3. `assertEquals(card.toString(), "Ada: 1.00")` works too. What is confusing about it when it fails?
4. The program above needs about 100 milliseconds. How long would it take if you called `a.get()` directly after each `submit`?

## Project: the museum answers

A school wants to look up objects from its classroom, and the café wants to add new ones. The museum needs a small **API**, a server that other programs talk to. Java has a simple web server built in, so there is nothing to install.

### Step 1: the heart, without a web

Begin with the part that knows the objects. It doesn’t know what the internet is, which makes it easy to test.

```java run
record Item(int id, String name, int year) {
    Item {
        if (name.isBlank()) {
            throw new IllegalArgumentException("name is empty");
        }
    }
    String json() {
        return "{\"id\":%d,\"name\":\"%s\",\"year\":%d}"
            .formatted(id, name.replace("\"", "'"), year);
    }
}

class Store {
    private final Map<Integer, Item> items = new TreeMap<>();

    synchronized Item add(String name, int year) {
        var item = new Item(items.size() + 1, name, year);
        items.put(item.id(), item);
        return item;
    }
    synchronized Optional<Item> find(int id) {
        return Optional.ofNullable(items.get(id));
    }
}

void check(String what, Object want, Object got) {
    IO.println((want.equals(got) ? "ok    " : "WRONG ") + what);
}

void main() {
    var store = new Store();
    store.add("eggcup", 1931);
    check("first id is 1", "eggcup", store.find(1).get().name());
    check("unknown id", Optional.empty(), store.find(9));
    check("json", "{\"id\":1,\"name\":\"eggcup\",\"year\":1931}",
        store.find(1).get().json());
}
```

```output
ok    first id is 1
ok    unknown id
ok    json
```

Two things are new. `synchronized` lets only one thread into the object’s methods at a time, because a busy server may answer several people at once. And `json()` writes JSON by hand, which is all right for three fields and a lesson. At work you would use a library, Jackson for example, because names can contain more awkward characters than a quotation mark.

### Step 2: put it on the web

The server hands each request to one method, `answer`. That method decides on a status and a text, and never touches the network itself.

```java run
import com.sun.net.httpserver.*;
import java.net.http.*;

record Item(int id, String name, int year) {
    Item {
        if (name.isBlank()) {
            throw new IllegalArgumentException("name is empty");
        }
    }
    String json() {
        return "{\"id\":%d,\"name\":\"%s\",\"year\":%d}"
            .formatted(id, name.replace("\"", "'"), year);
    }
}

class Store {
    private final Map<Integer, Item> items = new TreeMap<>();

    synchronized Item add(String name, int year) {
        var item = new Item(items.size() + 1, name, year);
        items.put(item.id(), item);
        return item;
    }
    synchronized Optional<Item> find(int id) {
        return Optional.ofNullable(items.get(id));
    }
}

record Reply(int status, String text) {}

final Store store = new Store();

Reply answer(String method, String path, String body) {
    try {
        if (method.equals("POST") && path.equals("/items")) {
            String[] p = body.split(",");
            var item = store.add(p[0], Integer.parseInt(p[1]));
            return new Reply(201, item.json());
        }
        if (method.equals("GET") && path.startsWith("/items/")) {
            int id = Integer.parseInt(path.substring(7));
            return store.find(id)
                .map(i -> new Reply(200, i.json()))
                .orElse(new Reply(404, "no such object"));
        }
        return new Reply(404, "no such address");
    } catch (RuntimeException e) {
        return new Reply(400, "bad request");
    }
}

void handle(HttpExchange x) throws IOException {
    try (x) {
        var body = new String(x.getRequestBody().readAllBytes());
        var r = answer(x.getRequestMethod(),
            x.getRequestURI().getPath(), body);
        byte[] out = r.text().getBytes();
        x.sendResponseHeaders(r.status(), out.length);
        x.getResponseBody().write(out);
    }
}

void main() throws Exception {
    var server = HttpServer.create(new InetSocketAddress(0), 0);
    server.createContext("/", this::handle);
    server.start();

    String home = "http://localhost:" + server.getAddress().getPort();
    try (var client = HttpClient.newHttpClient()) {
        for (String line : List.of("POST /items eggcup,1931",
                "POST /items doorbell,old", "GET /items/1",
                "GET /items/7", "GET /shop")) {
            String[] p = line.split(" ");
            String body = p.length > 2 ? p[2] : "";
            var uri = URI.create(home + p[1]);
            var request = HttpRequest.newBuilder(uri)
                .method(p[0], HttpRequest.BodyPublishers.ofString(body))
                .build();
            var reply = client.send(request,
                HttpResponse.BodyHandlers.ofString());
            IO.println(reply.statusCode() + " " + reply.body());
        }
    }
    server.stop(0);
}
```

```output
201 {"id":1,"name":"eggcup","year":1931}
400 bad request
200 {"id":1,"name":"eggcup","year":1931}
404 no such object
404 no such address
```

`HttpServer` calls `handle` for each request. `getRequestMethod` is `GET` for reading and `POST` for adding. The numbers are the web’s own: 200 fine, 201 created, 400 you sent something wrong, 404 not found. A wrong year or an empty name ends in the `catch` and becomes a 400, so a visitor’s mistake can’t stop the server.

`main` plays both sides. It starts the server on port 0, which means “any free one”, sends five requests with Java’s own `HttpClient`, and stops. For a server that stays, use `new InetSocketAddress("localhost", 8080)`, which only your own computer can reach. Put `store.add("eggcup", 1931);` before `server.start()`, delete everything after it in `main`, and open `http://localhost:8080/items/1` in a browser. This server answers one request at a time. To let it answer several at once, write `server.setExecutor(Executors.newVirtualThreadPerTaskExecutor());` before the start. That is when `synchronized` earns its place.

### Where to take it

Keep the objects when the program stops: write them to a file after each `add`, and read them at the start. Add `DELETE /items/1`. Then build the same thing once more with Spring Boot and a database, and compare. The `Item` and the `Store` will hardly change. That is the reward for keeping the web out of them.

### Practice

1. Which status does `GET /items/abc` give, and through which line?
2. Add `GET /items`, which returns all objects as a JSON list.
3. The new number is `items.size() + 1`. What goes wrong once objects can be deleted? Repair it.
4. Write a `check` for each of these, by calling `answer` directly: a wrong year, an unknown address, a new object.

## Quick reference

### Types and text

| Write | Means |
| --- | --- |
| `int`, `long`, `double`, `boolean` | Whole, large whole, decimal, yes or no |
| `var x = 5;`, `final int x = 5;` | Type from the value, never changes |
| `(int) 2.9` | 2, the rest is cut off |
| `Integer.parseInt(s)` | Text to number |
| `a.equals(b)` | Same content; `==` is for `int`, `double` and enums |
| `"%s %.2f".formatted(s, d)` | Fill the gaps |
| `"""` ... `"""` | Text over several lines |

### Collections

| Write | Means |
| --- | --- |
| `new ArrayList<String>()` | A list that grows |
| `List.of(1, 2)` | A list that never changes |
| `list.get(0)`, `list.size()` | Read one, count |
| `new HashMap<String, Integer>()` | Key to value, no order |
| `new TreeMap<...>()` | The same, sorted by key |
| `map.getOrDefault(k, 0)` | No `null` |
| `map.merge(k, 1, Integer::sum)` | Count with a map |

### Streams

| Write | Means |
| --- | --- |
| `.filter(x -> ...)` | Keep some |
| `.map(x -> ...)`, `.mapToInt(...)` | Change each |
| `.sorted(Comparator.comparing(A::b))` | Order |
| `.toList()`, `.count()`, `.sum()` | Collect; `sum` needs `mapToInt` |
| `Collectors.groupingBy(A::b)` | A map of groups |

### Classes

| Write | Means |
| --- | --- |
| `record P(int x) {}` | Data in one line |
| `class A implements B` | A keeps the promise of B |
| `sealed interface A permits B, C` | Only these kinds |
| `private`, `public` | Only here, everyone |
| `static` | Belongs to the class |
| `throw new X("why")` | Stop and say why |
| `try (var f = ...) { }` | Close it in any case |

## Answers

### Your first program

1. It prints `Objects: 120437`. Java works from left to right. `"Objects: " + 1204` is already a text, and adding 37 to a text glues it on. With the brackets, the numbers meet first.
2. `printn` should be `println`. Text needs double quotes, because single ones are for a single character. The last line has no semicolon. Java reports the quotes and the semicolon first, since it can’t read the file until those are right.
3. Three calls to `IO.println` will do. If the price is a plain number, it doesn’t need quotes.
4. Two lines open around your program and two brackets close it, and everything between moves to the right. `IO.println` may stay as it is, or become `System.out.println`.

### Values and types

1. `8 5`. `b = a` copies the number that `a` holds at that moment. The two variables have nothing to do with each other afterwards.
2. Both questions use the same two numbers.

   ```java run in="250"
   void main() {
       int cups = Integer.parseInt(IO.readln("Eggcups? "));
       IO.println(cups / 24 + " boxes, " + cups % 24 + " loose");
   }
   ```

   ```output
   Eggcups? 10 boxes, 10 loose
   ```

3. The right side is worked out before anything is stored. `2 / 3` are two `int` values, so the result is 0, and that 0 is then turned into 0.0. Write `2.0 / 3`.
4. `w.charAt(0)` and `w.charAt(w.length() - 1)`. An empty text has no character 0, so the program stops with a `StringIndexOutOfBoundsException`. Ask `w.isEmpty()` first.
5. Count in whole cents, in an `int` or a `long`, and divide by 100.0 only to show the amount. A `double` has no exact form for 0.1, as a decimal number has none for one third.

### Choosing and repeating

1. `10 7 4 1`. The next value would be -2, which isn’t greater than 0.
2. Build the word from its parts, and the case for both takes care of itself.

   ```java run
   void main() {
       for (int i = 1; i <= 20; i++) {
           String word = "";
           if (i % 3 == 0) word += "cup";
           if (i % 5 == 0) word = "egg" + word;
           IO.print((word.isEmpty() ? i : word) + " ");
       }
   }
   ```

   ```output
   1 2 cup 4 egg cup 7 8 cup egg 11 cup 13 14 eggcup 16 17 cup 19 egg
   ```

3. The semicolon after `while (i < 5)` is an empty instruction, and that is what gets repeated. `i` never changes. The block below isn’t part of the loop at all.
4. Replace `while (true)` with `while (tries < 7)`. After the loop you don’t know whether the player won or ran out, so remember it: set `boolean won = true;` before the `break`, and print the secret `if (!won)`.
5. Several values can share a case.

   ```java
   String floor = switch (room) {
       case 1, 2, 3 -> "ground floor";
       case 4, 5 -> "first floor";
       default -> "no such room";
   };
   ```

   With an `int`, Java demands the `default`, because the cases can’t cover every number.

### Rows, lists and maps

1. Remember the position of the best so far, and you have both answers.

   ```java run
   void main() {
       int[] week = {0, 41, 38, 55, 62, 120, 97};
       int best = 0;
       for (int i = 1; i < week.length; i++) {
           if (week[i] > week[best]) best = i;
       }
       IO.println("Day " + (best + 1) + ": " + week[best]);
   }
   ```

   ```output
   Day 6: 120
   ```

2. It prints 9. `b = a` doesn’t copy the array. Both names lead to the same one. `a.clone()` would give you a second.
3. `merge` puts a 1 for a new word, and adds 1 to a known one.

   ```java run
   void main() {
       var count = new TreeMap<String, Integer>();
       for (String w : "cup bell cup spoon bell cup".split(" ")) {
           count.merge(w, 1, Integer::sum);
       }
       IO.println(count);
   }
   ```

   ```output
   {bell=2, cup=3, spoon=1}
   ```

   `count.put(w, count.getOrDefault(w, 0) + 1)` does the same and needs no explaining.
4. `[5, 7]`. With an `int`, `remove` takes a position, and position 1 holds the 6. Here both readings give the same result, which hides the problem until the numbers change. To remove by value, write `n.remove(Integer.valueOf(6))`.
5. `var both = new TreeSet<>(List.of("cup", "bell", "key"));` and then `both.retainAll(List.of("key", "spoon", "cup"));` leaves `[cup, key]`. The method changes the set it is called on, so use a copy if you still need the first box.

### Methods

1. `return !day.equals("Monday") && hour >= 10 && hour < 17;`. No `if` is needed, because the condition is already a `boolean`. “Up to 17” is read here as closed from 17 on. Ask the museum.
2. Start with `""` and add `s` in each round. The ready-made one is `s.repeat(n)`.
3. It prints 4. The method changed its own copy, and its result was thrown away. `x = twice(x);` keeps it.
4. Give the new price back: `double discount(double price) { return price * 0.9; }`, and call it with `price = discount(price);`.

### Classes and objects

1. 300 cents. There is one card with two names, since `b = a` copies the reference. `new` appears once, so there is one object.
2. `boolean sendTo(Card other, int amount) { if (!pay(amount)) return false; other.load(amount); return true; }`. If it returns `false`, both balances must be as before. `pay` checks everything before it takes money, so that holds.
3. The guard belongs in `leave`.

   ```java run
   class Counter {
       private int inside = 0;
       void enter() { inside++; }
       void leave() { if (inside > 0) inside--; }
       int inside() { return inside; }
   }

   void main() {
       var door = new Counter();
       door.enter();
       door.leave();
       door.leave();
       IO.println(door.inside());
   }
   ```

   ```output
   0
   ```

   If the count tries to go below zero, somebody slipped in uncounted. A real program would write that down.
4. One day a balance is negative, and any line in the whole program may have done it. With `private` it can only have been `pay` or `load`. She will also want to change `cents` to a `long` some day, without repairing everybody else’s code.
5. A static method belongs to the class, and there may be no card at all, or a thousand. Whose `cents` would it take?

### Interfaces, records and enums

1. `record Ticket(int age) implements Priced { public int cents() { return age < 6 ? 0 : age < 18 ? 300 : 600; } }`. The method must be `public`, because what an interface promises is public.
2. The compiler refuses, since fields of a record are final. Make a new one: `new Item(a.name(), 1932)`.
3. First, that `Repaired` isn’t allowed to implement a sealed interface that doesn’t list it. After you add it to `permits`, the `switch` in `line` “does not cover all possible input values”.
4. An enum for the day, or the ready-made `DayOfWeek`: there are seven, and a misspelled one is caught before the program runs. A name can be anything, so it is a `String`.

### When things go wrong

1. `StringIndexOutOfBoundsException`, `UnsupportedOperationException`, `ArithmeticException`, and none. Dividing a `double` by zero gives `Infinity`, which travels on through your sums without a word.
2. Two things can be wrong, the text and the number, and both lead back to the question.

   ```java run in="many|40|4"
   int askNumber(String question, int low, int high) {
       while (true) {
           try {
               int n = Integer.parseInt(IO.readln(question).strip());
               if (n >= low && n <= high) return n;
           } catch (NumberFormatException e) {
               // falls through to the message below
           }
           IO.println("A number from " + low + " to " + high);
       }
   }

   void main() {
       IO.println(askNumber("Room? ", 1, 5));
   }
   ```

   ```output
   Room? A number from 1 to 5
   Room? A number from 1 to 5
   Room? 4
   ```

   An empty `catch` is all right here, because the next line deals with the problem. The comment says so.
3. Perhaps the disk was full, or the folder was gone. The program knew it and said nothing. He should at least print the exception, and better let it stop the program, so that somebody finds out the same evening.
4. Put `if (amount < 0) throw new IllegalArgumentException("amount " + amount);` first. Too little money is an ordinary event at a till, and the caller has to deal with it. A negative amount means that the calling code is wrong.
5. 3 and 0. `map` works on the value if there is one and does nothing to an empty Optional.

### Lambdas and streams

1. Sort before you turn items into names, or the price is gone.

   ```java
   items.stream()
       .filter(i -> i.cents() >= 500)
       .sorted(Comparator.comparing(Item::cents).reversed())
       .map(Item::name)
       .toList();
   ```

   With the four items it gives `[doorbell, eggcup]`.
2. 9, which is 1 + 3 + 5. `rangeClosed` includes its end, `range` doesn’t.
3. `long n = words.stream().filter(s -> s.startsWith("b")).count();`. `count` gives a `long`, since a stream may be very long.
4. The steps in the middle only describe the work. Nothing moves until a last step, such as `toList` or `count`, asks for a result. Streams are lazy.
5. `Arrays.stream(text.split(" ")).collect(Collectors.groupingBy(w -> w, Collectors.counting()))` gives `{bell=1, cup=2}`. Compare it with the solution using `merge` and keep the one you can still read tomorrow.

### Files: the visitor report

1. Add up the people as well, as `int heads`, since `people` is already the name of the map. Guard the division: `heads == 0 ? 0 : cents / heads`. With `int` values, dividing by zero throws an `ArithmeticException`, on the one day when nobody is there to see it.
2. Group by the date. A `TreeMap` sorts dates correctly.

   ```java
   var perDay = visits.stream().collect(Collectors.groupingBy(
       Visit::date, TreeMap::new,
       Collectors.summingInt(Visit::cents)));
   perDay.forEach((d, c) ->
       IO.println(d.getDayOfWeek() + " " + c / 100.0));
   ```

3. It stops with a `NoSuchFileException` and a list of lines that no cashier wants to see. Catch that exception around `readAllLines`, print `The till has not saved visits.csv yet.`, and `return`.
4. Keep the original lines and you needn’t build them again.

   ```java
   var out = new ArrayList<String>();
   out.add(lines.get(0));
   for (String line : lines) {
       if (line.contains(",school,")) out.add(line);
   }
   Files.write(Path.of("schools.csv"), out);
   ```

### The tools of a team

1. `Card` goes to `src/main/java`, `CardTest` to `src/test/java`, and the example file to `src/test/resources`. What lies under `src/test` isn’t packed into the finished program.
2. Check both cards after the failure.

   ```java
   @Test
   void failedTransferChangesNothing() {
       var ada = new Card("Ada", 100);
       var milo = new Card("Milo", 0);
       assertFalse(ada.sendTo(milo, 500));
       assertEquals("Ada: 1.00", ada.toString());
       assertEquals("Milo: 0.00", milo.toString());
   }
   ```

3. The message would call the real result “expected”, and you would go looking on the wrong side.
4. About 300. Each `get` waits for its answer before the next question is even asked.

### Project: the museum answers

1. It gives 400. `Integer.parseInt("abc")` throws a `NumberFormatException`, which is a `RuntimeException`, and the `catch` at the end of `answer` turns it into “bad request”. One could argue for 404. Decide once and stay with it.
2. Give `Store` a method `synchronized List<Item> all()` that returns `List.copyOf(items.values())`. In `answer`, join the pieces before the line that asks for `/items/`:

   ```java
   if (method.equals("GET") && path.equals("/items")) {
       return new Reply(200, store.all().stream().map(Item::json)
           .collect(Collectors.joining(",", "[", "]")));
   }
   ```

   The copy lets the lock go at once. Nobody else has to wait while the text is put together.
3. With objects 1, 2 and 3, delete 1. Then `size() + 1` is 3, and the new object overwrites the old number 3. Keep a field `private int next = 1;` and use `next++`. A number is never given twice.
4. No server is needed for these, which is why `answer` was kept apart from it.

   ```java
   check("wrong year", 400,
       answer("POST", "/items", "cup,old").status());
   check("unknown address", 404, answer("GET", "/shop", "").status());
   check("new object", 201,
       answer("POST", "/items", "cup,1950").status());
   ```
