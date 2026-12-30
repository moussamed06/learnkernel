# Go

## Your first program

The Skerry Coast Office looks after nine lighthouses and has two people to do it. Every evening Runa phones round to ask which lamps are burning. Tonight seven are.

```go run
package main

import "fmt"

func main() {
	fmt.Println("Lamps burning:", 7)
	fmt.Println("Still dark:", 9-7)
}
```

```output
Lamps burning: 7
Still dark: 2
```

Two lines do the work, and the others are the frame that Go wants around them. `package main` says that this file is a program and not a library for others. `import "fmt"` fetches the package that prints; people pronounce it “fumpt”. `func main()` is where the program starts, and the curly brackets hold what it does. `fmt.Println` prints whatever you give it, with a space between the pieces and a new line at the end.

### Get Go

Go to go.dev, open Download, and install the version it offers for your computer. Then open a terminal (Terminal on a Mac, Terminal or PowerShell on Windows) and ask it:

```console
go version
```

The answer should contain a number of 1.27 or higher, the version used here. If the terminal says it can’t find `go`, close it and open a new one, since a terminal that was already open doesn’t notice new programs.

You also need an editor for code. Visual Studio Code with its Go extension is a common choice, and free.

### Two ways to run it

Make a folder called `coast`. Save the program in it as `main.go`, go there in the terminal, and type:

```console
cd coast
go run main.go
```

`go run` translates your program into machine code, runs it, and throws the translation away. To keep it, build it:

```console
go build main.go
./main
```

Now there is a file called `main` (`main.exe` on Windows) that runs without Go. You could copy it to another computer of the same kind and it would work there, which is a large part of why servers are written in Go.

### An unused thing is a mistake

Runa planned to print the time as well, and then didn’t.

```go run fail
package main

import (
	"fmt"
	"time"
)

func main() {
	fmt.Println("Lamps burning:", 7)
}
```

```output
# command-line-arguments
./main.go:5:2: "time" imported and not used
```

Read the first number as the line and the second as the column. Nothing ran. Other languages would let the extra import pass, or give a warning that everybody learns to ignore. Go refuses, and does the same for a variable inside a function that you never use. The Go extension removes unused imports each time you save, so you will meet this message less than you fear.

### Formatting is not your problem

Go code is indented with tabs, opening brackets stay at the end of the line, and nobody argues about it, because a tool decides:

```console
gofmt -w main.go
```

It rewrites your file in the one accepted style. (In a larger project you will type `go fmt ./...`, which does this for every file.) Most editors run it on every save. The bracket rule is more than taste, though. Put the `{` of `main` on a line of its own and the program won’t build.

A comment starts with `//` and runs to the end of the line. Go ignores it. Use one for a reason the code can’t show, such as `// Gannet Rock has no telephone`.

### Practice

1. What does `fmt.Println("9 - 7 =", 9-7)` print? Decide before you run it.
2. Find the three mistakes by reading.

   ```go
   package main

   import "fmt"

   func main()
   {
   	fmt.println("Lamps burning: 7)
   }
   ```

3. `fmt.Print` exists too. Print two words with two calls to `Print`, then with two calls to `Println`. What is different?
4. Make a sign for a lighthouse door: its name, the year it was built, and how many steps it has. Use a sum for the number of steps, 11 floors of 18 steps.

## Values and names

Lamp oil comes in drums of 50 litres, and Gannet Rock burns 8.5 litres a night. How long does a delivery of three drums last?

```go run
package main

import "fmt"

func main() {
	drums := 3
	perNight := 8.5

	litres := drums * 50
	nights := float64(litres) / perNight
	fmt.Println(litres, "litres")
	fmt.Println(nights, "nights")
}
```

```output
150 litres
17.647058823529413 nights
```

`:=` makes a new variable and gives it a value. Go looks at the value and picks a **type**: `drums` holds a whole number, so it is an `int`. `perNight` has a decimal point, so it is a `float64`. The type never changes afterwards.

Go doesn’t mix types in a sum, even when the meaning looks clear to you. Take away `float64( )` and see:

```go run fail
package main

import "fmt"

func main() {
	litres := 150
	perNight := 8.5
	fmt.Println(litres / perNight)
}
```

```output
# command-line-arguments
./main.go:8:14: invalid operation: litres / perNight (mismatched types int and float64)
```

“Mismatched types” means: you decide. `float64(litres)` makes a float from the whole number. `int(8.5)` goes the other way and cuts the decimals off, so it gives 8.

### Dividing whole numbers

```go run
package main

import "fmt"

func main() {
	steps := 200
	fmt.Println(steps / 18)
	fmt.Println(steps % 18)
	fmt.Println(200.0 / 18)
}
```

```output
11
2
11.11111111111111
```

Between two ints, `/` gives an int and drops the rest. `%` gives you that rest. A sum such as `7 / 9 * 100` therefore comes out as 0, because 7 divided by 9 is already 0 before anything is multiplied. That one has embarrassed people with years of Go behind them.

### Declare, change, promise

```go run
package main

import "fmt"

const lamps = 9

func main() {
	var keeper string
	var burning int
	fmt.Printf("%q %d\n", keeper, burning)

	keeper = "Runa"
	burning = 7
	burning++
	fmt.Println(keeper, "sees", burning, "of", lamps)
}
```

```output
"" 0
Runa sees 8 of 9
```

`var` makes a variable without a value of your choice, and Go fills in the **zero value**: 0 for numbers, `""` for text, `false` for yes-or-no. There is no such thing as an uninitialised variable in Go. Use `=` to change a variable that exists, and `:=` only to make a new one. `burning++` adds one.

`const` is a promise that the value stays the same. Try to change `lamps` and the program won’t build.

The other new thing is `Printf`. It fills the gaps in a text, and each gap says how to show its value.

| Gap | Shows |
| --- | --- |
| `%d` | A whole number |
| `%.1f` | A float with one decimal |
| `%s` | Text |
| `%q` | Text with quotes around it |
| `%v` | Anything, in its usual form |
| `%5d`, `%-8s` | At least 5 wide, or 8 wide and to the left |

`Printf` doesn’t go to a new line by itself. That is what `\n` is for.

### Text is bytes

`len("Ørsay")` is 6, though you count five letters. `len` counts bytes, and `Ø` needs two of them. A **rune** is Go’s word for one Unicode character, and `len([]rune("Ørsay"))` is 5. (Some emoji are built from several runes.) For English text you will never notice. For everybody else’s names it matters.

### Practice

1. What does this print? `a := 5`, then `b := a`, then `a = 8`, then `fmt.Println(a, b)`.
2. A supply boat carries 1,000 kilos. One crate weighs 36. Print how many crates fit and how many kilos are left over.
3. Seven of nine lamps burn. Print that as a percentage with one decimal. In `Printf`, a real percent sign is written `%%`.
4. This doesn’t build. Say why, and give two ways to repair it.

   ```go
   burning := 7
   burning := 8
   fmt.Println(burning)
   ```

5. Diesel costs 1.64 a litre. A friend stores all prices as whole cents, in an `int`. Give a reason for doing that, then print the price of 35 litres her way, as euros with two decimals.

## Choosing and repeating

When the wind passes 90 kilometres an hour, no boat goes out. Above 60 the skipper decides.

```go run
package main

import "fmt"

func main() {
	wind := 72

	if wind > 90 {
		fmt.Println("No boat today")
	} else if wind > 60 {
		fmt.Println("Ask the skipper")
	} else {
		fmt.Println("Boat at 8")
	}
}
```

```output
Ask the skipper
```

No round brackets around the condition, and the curly ones are always needed, even for one line. Go takes the first branch that is true and skips the rest.

`==` asks whether two values are equal and `!=` whether they differ. Combine questions with `&&` (and), `||` (or) and `!` (not). A condition has to be a real yes or no: `if burning {` with a number doesn’t build. Write `if burning > 0 {`.

### One loop, four shapes

Go has no `while`. It has `for`, and `for` does everything.

```go run
package main

import "fmt"

func main() {
	for floor := range 3 {
		fmt.Println("Floor", floor)
	}

	for hour := 20; hour <= 24; hour += 2 {
		fmt.Print(hour, " ")
	}
	fmt.Println()

	oil := 40.0
	nights := 0
	for oil >= 8.5 {
		oil -= 8.5
		nights++
	}
	fmt.Println(nights, "nights,", oil, "litres left")
}
```

```output
Floor 0
Floor 1
Floor 2
20 22 24
4 nights, 6 litres left
```

`range 3` counts 0, 1, 2. The second form has three parts: how to start, how long to go on, and what to do after each round. The third has only a condition and repeats while it is true. The fourth shape is a bare `for {`, which never stops by itself. You leave it with `break`, and `continue` jumps to the next round.

### Switch

A lighthouse is recognised by its light. A sailor who sees two flashes every ten seconds looks in a book.

```go run
package main

import "fmt"

func main() {
	flashes := 2

	switch flashes {
	case 1:
		fmt.Println("Gannet Rock")
	case 2, 3:
		fmt.Println("North Skerry or Hest")
	default:
		fmt.Println("Not one of ours")
	}

	hour := 21
	switch {
	case hour < 6:
		fmt.Println("Night watch")
	case hour < 20:
		fmt.Println("Office")
	default:
		fmt.Println("Evening round")
	}
}
```

```output
North Skerry or Hest
Evening round
```

One case runs and then the switch is over. If you know C, Java or JavaScript, you will reach for `break`. You don’t need it here. Inside a loop it can even fool you: a `break` in a `switch` leaves the `switch` and not the loop. The second form has no value after `switch`, and each case is a condition of its own. It reads better than a long row of `else if`.

### Build it: guess the number

On quiet nights Runa thinks of a number and Tor guesses. This program takes her side.

```go run in="50|80|abc|65"
package main

import (
	"bufio"
	"fmt"
	"math/rand/v2"
	"os"
	"strconv"
)

func main() {
	r := rand.New(rand.NewPCG(5, 3))
	secret := r.IntN(100) + 1
	in := bufio.NewScanner(os.Stdin)

	fmt.Println("I have a number from 1 to 100.")
	for tries := 1; in.Scan(); tries++ {
		guess, err := strconv.Atoi(in.Text())
		if err != nil {
			fmt.Println("Digits, please.")
			continue
		}
		switch {
		case guess < secret:
			fmt.Println(guess, "is too low")
		case guess > secret:
			fmt.Println(guess, "is too high")
		default:
			fmt.Println("Yes! Tries:", tries)
			return
		}
	}
}
```

```output
I have a number from 1 to 100.
50 is too low
80 is too high
Digits, please.
Yes! Tries: 4
```

There is a lot of new material here, so take it in order. `rand.New(rand.NewPCG(5, 3))` makes a random generator with a fixed start, a **seed**, so that this page and your screen show the same game. When you have it working, replace `r.IntN` with `rand.IntN` and delete the line above it. Then every game is different.

A `Scanner` reads what is typed, a line at a time. `in.Scan()` waits for a line and says whether there was one, and `in.Text()` hands it over. What you get is text, so `strconv.Atoi` turns it into a number. The odd name means “ASCII to integer” and is older than you are.

`Atoi` gives back two things: the number, and an error. If the error is `nil`, which means “none”, all went well. You will write `if err != nil` a great many times in Go, and a later chapter is about nothing else. `return` leaves `main`, and with it the program.

### Practice

1. What does this print?

   ```go
   for i := 10; i > 0; i -= 3 {
   	fmt.Print(i, " ")
   }
   ```

2. Tor typed `abc` in the game above and it cost him a try. Change the program so that nonsense is free.
3. Print the numbers from 1 to 20. For every third write `flash` instead, for every fifth `horn`, and for a number that is both, `flash horn`.
4. Why does this never end? `for wind := 70; wind > 60; wind++ { }`

## Slices and maps

Nine lighthouses would need nine variables. Put them in one.

```go run
package main

import "fmt"

func main() {
	names := []string{"Gannet Rock", "Hest", "North Skerry"}
	names = append(names, "Lamb Holm")

	fmt.Println(len(names), names[0])
	for i, name := range names {
		fmt.Println(i, name)
	}
}
```

```output
4 Gannet Rock
0 Gannet Rock
1 Hest
2 North Skerry
3 Lamb Holm
```

`[]string` is a **slice** of strings: a row of values of one type that can grow. Positions start at 0. `range` gives the position and the value each time round. If you don’t need the position, write `_` in its place, because an unused `i` would stop the build.

`append` returns the longer slice, and you have to store it. `append(names, "Lamb Holm")` on a line by itself is refused by the compiler, which has seen people forget.

### Outside the row

```go run fail
package main

import "fmt"

func main() {
	names := []string{"Gannet Rock", "Hest"}
	fmt.Println("Looking for number 2")
	fmt.Println(names[2])
}
```

```output
Looking for number 2
panic: runtime error: index out of range [2] with length 2

goroutine 1 [running]:
main.main()
	main.go:8 +0x4a
```

This time the program was built and started. Then it hit a **panic**, Go’s name for a mistake it can’t continue from. The message is good: you asked for index 2 in something of length 2, on line 8. The last position is always `len(names)-1`.

### Parts, sorting, searching

```go run
package main

import (
	"fmt"
	"slices"
)

func main() {
	oil := []int{420, 95, 310, 60, 240}

	fmt.Println(oil[1:3], oil[:2], oil[3:])
	slices.Sort(oil)
	fmt.Println(oil)
	fmt.Println(slices.Max(oil), slices.Contains(oil, 95))
	fmt.Println(slices.Index(oil, 310))
}
```

```output
[95 310] [420 95] [60 240]
[60 95 240 310 420]
420 true
3
```

`oil[1:3]` starts at 1 and stops before 3. The `slices` package has most of what you would otherwise write yourself: `Sort`, `Contains`, `Index`, `Max`, `Reverse`.

A part of a slice is not a copy. It is a window on the same values, and that can surprise you:

```go run
package main

import "fmt"

func main() {
	oil := []int{420, 95, 310}
	first := oil[:2]
	first[0] = 0
	fmt.Println(oil)

}
```

```output
[0 95 310]
```

The change through `first` shows up in `oil`. When you want your own copy, ask for one with `slices.Clone`.

### Maps look things up

To find the oil level of Hest you could walk through two slices side by side. A **map** goes straight to it. It stores a value under a key.

```go run
package main

import (
	"fmt"
	"maps"
	"slices"
)

func main() {
	oil := map[string]int{"Hest": 95, "Gannet Rock": 420}
	oil["Lamb Holm"] = 60
	oil["Hest"] += 200
	delete(oil, "Gannet Rock")

	fmt.Println(oil["Hest"], oil["Atlantis"])

	litres, found := oil["Atlantis"]
	fmt.Println(litres, found)

	for _, name := range slices.Sorted(maps.Keys(oil)) {
		fmt.Println(name, oil[name])
	}
}
```

```output
295 0
0 false
Hest 295
Lamb Holm 60
```

A key that isn’t there gives the zero value, so `oil["Atlantis"]` says 0 without complaint. Is the tank empty, or is there no such lighthouse? Take the second value, usually called `ok`, and you know.

The last loop does something that may look like extra work. A plain `for name := range oil` goes through a map in a random order, which can differ from run to run. Go does that on purpose, so that nobody builds on an order that was never promised. `slices.Sorted(maps.Keys(oil))` gives you the keys in alphabetical order.

### Practice

1. `row := []int{5, 6, 7, 8}`. What are `row[1:]`, `row[:1]` and `row[1:1]`?
2. The logbook says `"Hest Gannet Hest Lamb Hest Gannet"`, one word per fault. Count the faults of each lighthouse in a map. `strings.Fields(log)` cuts a text at the spaces.
3. This crashes. Read the message, then repair the first line.

   ```go run fail
   package main

   func main() {
   	var oil map[string]int
   	oil["Hest"] = 95
   }
   ```

   ```output
   panic: assignment to entry in nil map

   goroutine 1 [running]:
   main.main()
   	main.go:5 +0x28
   ```

4. Wind speeds of a week: 34, 61, 95, 20, 72, 58, 90. Print the average with one decimal, and how many days no boat went out (above 90).

## Functions and errors

The delivery sum is now needed in the office, on the boat and in the yearly report. Write it once and give it a name.

```go run
package main

import "fmt"

func nights(litres, perNight float64) float64 {
	return litres / perNight
}

func main() {
	fmt.Printf("%.1f\n", nights(150, 8.5))
}
```

```output
17.6
```

Read the first line aloud: a function `nights` that takes two floats and returns a float. The type comes after the name, which feels backwards if you know C, and normal after a day. A function gets copies of its arguments. It may change a number or a text without anyone outside noticing. Slices and maps are different: the copy leads to the same values, so `litres[0] = 0` inside a function is seen outside.

### More than one result

What should `nights(150, 0)` give? With floats Go answers `+Inf`, infinity, which looks bad in a report. A Go function can return two values, and the second is by custom an **error**.

```go run
package main

import (
	"errors"
	"fmt"
)

func nights(litres, perNight float64) (float64, error) {
	if perNight <= 0 {
		return 0, errors.New("a lamp must burn something")
	}
	return litres / perNight, nil
}

func main() {
	n, err := nights(150, 0)
	if err != nil {
		fmt.Println("Can't say:", err)
		return
	}
	fmt.Println(n)
}
```

```output
Can't say: a lamp must burn something
```

Errors in Go are ordinary values. They don’t fly past you to some handler elsewhere, as they do in Python or Java. The function hands you the error next to the result, and you deal with it on the next line. It makes Go code longer. It also means that you can point at the exact place where each thing may fail.

You can write `n, _ := nights(150, 0)` and throw the error away. Then `n` is 0, and the report says that the lamp goes out tonight. Do that only when you can say why the error doesn’t matter.

### Say where it happened

An error that reads “invalid syntax” helps nobody at three in the morning. Each function on the way up can add what it was doing.

```go run
package main

import (
	"errors"
	"fmt"
	"strconv"
)

var ErrEmpty = errors.New("tank empty")

func level(name, text string) (int, error) {
	n, err := strconv.Atoi(text)
	if err != nil {
		return 0, fmt.Errorf("level of %s: %w", name, err)
	}
	if n == 0 {
		return 0, fmt.Errorf("level of %s: %w", name, ErrEmpty)
	}
	return n, nil
}

func main() {
	for _, text := range []string{"95", "9S", "0"} {
		n, err := level("Hest", text)
		switch {
		case errors.Is(err, ErrEmpty):
			fmt.Println("Send the boat now:", err)
		case err != nil:
			fmt.Println("Ask again:", err)
		default:
			fmt.Println(n, "litres")
		}
	}
}
```

```output
95 litres
Ask again: level of Hest: strconv.Atoi: parsing "9S": invalid syntax
Send the boat now: level of Hest: tank empty
```

`fmt.Errorf` makes a new error from a text, and `%w` **wraps** the old one inside it. The original isn’t lost. `errors.Is` looks through all the layers for a particular error, here the named `ErrEmpty`.

### Clean up with defer

```go run
package main

import "fmt"

func visit(name string) {
	fmt.Println("Unlock", name)
	defer fmt.Println("Lock", name)

	if name == "Hest" {
		fmt.Println("Door is stuck, going home")
		return
	}
	fmt.Println("Clean the lens")
}

func main() {
	visit("Lamb Holm")
	visit("Hest")
}
```

```output
Unlock Lamb Holm
Clean the lens
Lock Lamb Holm
Unlock Hest
Door is stuck, going home
Lock Hest
```

`defer` puts a call aside until the function ends, whichever way it ends. Write it directly after the thing it cleans up, and a `return` you add next year can’t skip it. Only `os.Exit`, which stops the program on the spot, does.

### Hand over a function

```go run
package main

import (
	"cmp"
	"fmt"
	"slices"
)

func main() {
	names := []string{"Hest", "North Skerry", "Lamb Holm"}
	slices.SortFunc(names, func(a, b string) int {
		return cmp.Compare(len(a), len(b))
	})
	fmt.Println(names)
}
```

```output
[Hest Lamb Holm North Skerry]
```

`SortFunc` wants to know which of two comes first. The function you give it answers with a negative number, zero or a positive one, and `cmp.Compare` produces exactly that.

### Practice

1. Write `fahrenheit(c float64) float64` and use it for 0, 18.5 and 100.
2. A function runs `defer fmt.Println("one")`, then `defer fmt.Println("two")`, then `fmt.Println("three")`. What is printed, and in which order?
3. Write `minMax(n []int) (int, int, error)`. An empty slice is an error.
4. Name two ways in which `err.Error() == "tank empty"` can break.

## Structs, methods and interfaces

A lighthouse has a name, a tank and a lamp. Three separate maps can get out of step. One **struct** keeps what belongs together.

```go run
package main

import "fmt"

type Lighthouse struct {
	Name  string
	Oil   float64
	Burns float64
	Lit   bool
}

func (l Lighthouse) Nights() float64 {
	return l.Oil / l.Burns
}

func main() {
	hest := Lighthouse{Name: "Hest", Oil: 95, Burns: 8}
	hest.Lit = true

	fmt.Printf("%.1f nights\n", hest.Nights())
	fmt.Printf("%+v\n", hest)
}
```

```output
11.9 nights
{Name:Hest Oil:95 Burns:8 Lit:true}
```

`type Lighthouse struct` describes the shape. Fields you leave out get their zero value. `Nights` is a **method**: a function that belongs to a type. The part between `func` and the name, `(l Lighthouse)`, is the receiver, the lighthouse on the left of the dot. `%+v` prints a struct with its field names, handy when you are looking for a mistake.

Capital letters mean something in Go. A name that starts with one can be used from other packages. `oil` in small letters would be private to this one.

### Change the original

Tor refuels Hest. Nothing happens.

```go run
package main

import "fmt"

type Lighthouse struct {
	Name string
	Oil  float64
}

func (l Lighthouse) FillCopy(litres float64) {
	l.Oil += litres
}

func (l *Lighthouse) Fill(litres float64) {
	l.Oil += litres
}

func main() {
	hest := Lighthouse{"Hest", 95}
	hest.FillCopy(100)
	fmt.Println(hest.Oil)
	hest.Fill(100)
	fmt.Println(hest.Oil)
}
```

```output
95
195
```

A method gets a copy of its receiver, as every function gets copies of its arguments. `FillCopy` filled the tank of a copy, and the copy was thrown away. The star in `*Lighthouse` makes the receiver a **pointer**: the address of the real one. Changes through it reach the original.

You make a pointer with `&`, as in `p := &hest`. Then `p.Oil` works like `hest.Oil`. A pointer that points nowhere is `nil`, and asking `nil` for a field is a panic. For your own types, use pointer receivers for all methods as soon as one of them changes something.

The same trap waits in a loop. In `for _, t := range tanks`, the variable `t` is a copy of each item, so `t.Oil += 100` changes nothing you will ever see. Use the position: `for i := range tanks { tanks[i].Oil += 100 }`.

### Interfaces: what can it do?

The newer lighthouses have no oil. One runs on the sun, another on a cable from the shore. Runa doesn’t care how. She wants to know how many nights are left.

```go run
package main

import "fmt"

type Power interface {
	Nights() int
}

type Oil struct{ Litres, Burns int }

func (o Oil) Nights() int { return o.Litres / o.Burns }

type Battery struct{ Percent int }

func (b Battery) Nights() int { return b.Percent / 20 }

func warn(name string, p Power) {
	if n := p.Nights(); n < 5 {
		fmt.Printf("%s: %d nights left\n", name, n)
	}
}

func main() {
	warn("Gannet Rock", Oil{420, 8})
	warn("Lamb Holm", Oil{30, 8})
	warn("Hest", Battery{65})
}
```

```output
Lamb Holm: 3 nights left
Hest: 3 nights left
```

An **interface** lists methods. Any type that has them fits, and it doesn’t have to say so. `Oil` never mentions `Power`. That means you can write an interface for a type somebody else made. If its methods have a star, hand over the address: `warn("Hest", &tank)`. Keep them small: one or two methods is normal in Go, and you usually write the interface next to the function that needs it.

In `if n := p.Nights(); n < 5` the variable is made and tested on one line, and exists only inside the `if`.

You have been using interfaces all along. An `error` is anything with a method `Error() string`, so your own types can be errors too. And `Println` looks for a method `String() string` before it prints a value. After `type Coins int`, a new type made from an old one, you can give `Coins` such a method, and `Println` shows 5740 as €57.40.

### Build with parts

There are no classes in Go, and no inheritance. If a buoy needs everything a tank has, put a tank in it: `type Buoy struct { Tank; Number int }`. A type written without a field name is **embedded**, and its fields and methods can be used as if they were the buoy’s own: `b.Oil`, `b.Fill(40)`.

### Practice

1. Add a method `Name() string` to the interface `Power`, and nothing else. What does the compiler say?
2. Write a struct `Keeper` with a name and a slice of visited lighthouses, and a method `Visit(name string)` that adds one. Does it need a star?
3. Write a type `Celsius` that prints itself as `18.5 °C`.
4. The office also has a generator. It has `Diesel` and `PerHour`, both `int`, and runs 10 hours a night. Make it fit `Power`, and warn about one with 90 litres that uses 2 an hour.
5. What does this print, and why?

   ```go
   a := Tank{Oil: 10}
   b := a
   c := &a
   b.Oil = 20
   c.Oil = 30
   fmt.Println(a.Oil, b.Oil)
   ```

## Text, files and JSON

The keepers send their numbers as lines of text, with a comma between name and litres. One of them types carelessly.

```text file=oil.txt
Gannet Rock,420
Hest, 95

Lamb Holm,sixty
```

```go run
package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

func main() {
	file, err := os.Open("oil.txt")
	if err != nil {
		fmt.Println(err)
		return
	}
	defer file.Close()

	total := 0
	lines := bufio.NewScanner(file)
	for n := 1; lines.Scan(); n++ {
		name, text, ok := strings.Cut(lines.Text(), ",")
		if !ok {
			continue
		}
		litres, err := strconv.Atoi(strings.TrimSpace(text))
		if err != nil {
			fmt.Printf("line %d, %s: %v\n", n, name, err)
			continue
		}
		total += litres
	}
	fmt.Println("Total:", total)
}
```

```output
line 4, Lamb Holm: strconv.Atoi: parsing "sixty": invalid syntax
Total: 515
```

It is the same `Scanner` that read the keyboard in the guessing game. It takes anything it can read from, and a file is one of those. `defer file.Close()` stands directly after the check, so every way out of `main` closes the file. `Scan` also returns `false` when reading fails, or when a line is longer than 64 kilobytes. After the loop, `lines.Err()` tells you whether that happened. Check it in a real program.

For a small file there is a shorter road: `os.ReadFile("oil.txt")` returns the whole content as `[]byte`, a slice of bytes, and `string(data)` turns that into text. The scanner is the better choice when the file might be large, since it holds one line at a time.

When the file isn’t there, `os.Open` gives an error and no panic: `open oil.txt: no such file or directory`. If a missing file is normal for you, ask `errors.Is(err, fs.ErrNotExist)`, with the package `io/fs`.

### Work on text

```go run
package main

import (
	"fmt"
	"strings"
)

func main() {
	line := "  Hest; lamp OK ; wind 40 "
	parts := strings.Split(line, ";")
	for i := range parts {
		parts[i] = strings.TrimSpace(parts[i])
	}
	fmt.Println(strings.Join(parts, " | "))
	fmt.Println(strings.ToLower(parts[1]))
	fmt.Println(strings.HasPrefix(parts[2], "wind"))
}
```

```output
Hest | lamp OK | wind 40
lamp ok
true
```

Text can’t be changed in place, so every function returns a new one. The manual for the rest is in your terminal: `go doc strings`.

### JSON

Other programs don’t want your commas. Most of them speak JSON.

```go run
package main

import (
	"encoding/json"
	"fmt"
	"os"
)

type Report struct {
	Name   string `json:"name"`
	Litres int    `json:"litres"`
	Note   string `json:"note,omitempty"`
	secret string
}

func main() {
	day := []Report{
		{Name: "Hest", Litres: 95, secret: "key under mat"},
		{Name: "Lamb Holm", Litres: 60, Note: "gulls"},
	}
	data, err := json.MarshalIndent(day, "", "  ")
	if err != nil {
		fmt.Println(err)
		return
	}
	err = os.WriteFile("day.json", data, 0o644)
	fmt.Println(string(data), err)

	var back []Report
	err = json.Unmarshal(data, &back)
	fmt.Println(back[1].Name, back[1].Note, err)
}
```

```output
[
  {
    "name": "Hest",
    "litres": 95
  },
  {
    "name": "Lamb Holm",
    "litres": 60,
    "note": "gulls"
  }
] <nil>
Lamb Holm gulls <nil>
```

The text between backticks after a field is a **tag**. It tells the `json` package which name to use outside. `omitempty` leaves an empty field out. `secret` starts with a small letter, so the package can’t see it and it stays home.

`Unmarshal` needs the `&`, because it has to fill your variable and not a copy. `0o644` says who may read the file: everybody, while only you may write. Windows mostly ignores it.

JSON with an unexpected field is accepted in silence, and a missing one leaves the zero value. Check what you received before you trust it.

### Practice

1. Read `oil.txt` and print only the names of the lighthouses whose numbers can’t be read.
2. In the JSON program, change `Name` to `name` in the struct and in the code. It still builds. What comes out?
3. Write a function `initials(name string) string` that turns `Gannet Rock` into `GR`.
4. Decode `{"name":"Hest","litres":"95"}` into a `Report` and print the error. What did the sender do wrong?

## Many things at once

A phone call to a lighthouse takes a while, mostly spent listening to it ring. Nine calls one after another take nine times as long. With nine phones they take as long as the slowest one.

```go run
package main

import (
	"fmt"
	"sync"
	"time"
)

func call(name string, ms int) {
	time.Sleep(time.Duration(ms) * time.Millisecond)
	fmt.Println(name, "answered")
}

func main() {
	start := time.Now()
	var wg sync.WaitGroup
	wg.Go(func() { call("Hest", 300) })
	wg.Go(func() { call("Gannet Rock", 100) })
	wg.Go(func() { call("Lamb Holm", 200) })
	wg.Wait()

	fast := time.Since(start) < 500*time.Millisecond
	fmt.Println("Under half a second:", fast)
}
```

```output
Gannet Rock answered
Lamb Holm answered
Hest answered
Under half a second: true
```

The three waits add up to 600 milliseconds, and the program needed about 300. Each call ran in its own **goroutine**, a function that runs alongside the rest. The plain way to start one is the word `go` in front of a call: `go call("Hest", 300)`. The `WaitGroup` counts the ones that are still busy. `wg.Go` starts one and counts it, and `wg.Wait()` stops until all are done. `wg.Go` came with Go 1.25. In older code you will see `wg.Add(1)`, `go`, and `defer wg.Done()` do the same work.

Why wait at all? Because the program ends when `main` ends, no matter who is still on the phone.

Replace the three `wg.Go` lines by `go call("Hest", 300)` and take out the other two lines with `wg`, and the import of `sync`. The program prints its last line and is gone, and Hest answers an empty room. If the call is quick, the answer may arrive on some days and not on others, and a program that works on some days is the worst kind.

### Channels

The goroutines above print. Usually you want their results back. A **channel** is a pipe: one goroutine puts a value in, another takes it out.

```go run
package main

import (
	"fmt"
	"time"
)

type Answer struct {
	Name string
	Lit  bool
}

func call(name string, ms int, out chan<- Answer) {
	time.Sleep(time.Duration(ms) * time.Millisecond)
	out <- Answer{name, ms < 250}
}

func main() {
	out := make(chan Answer)
	waits := map[string]int{"Hest": 300, "Gannet": 100, "Lamb": 200}
	for name, ms := range waits {
		go call(name, ms, out)
	}
	for range waits {
		a := <-out
		fmt.Println(a.Name, a.Lit)
	}
}
```

```output
Gannet true
Lamb true
Hest false
```

`out <- value` sends, `<-out` receives. Both wait until the other side is ready, so no `WaitGroup` is needed: `main` asks for exactly as many answers as there are calls. `chan<- Answer` in the function says that `call` may only send.

What if you ask for one answer too many?

```go run fail
package main

import "fmt"

func main() {
	out := make(chan string)
	go func() { out <- "Hest: lit" }()
	fmt.Println(<-out)
	fmt.Println(<-out)
}
```

```output
Hest: lit
fatal error: all goroutines are asleep - deadlock!

goroutine 1 [chan receive]:
main.main()
	main.go:9 +0xea
```

A **deadlock**: everybody waits and nobody is left who could send. Go notices when *all* goroutines are stuck. If a single one hangs while the others work, you get no message, and it stays in memory until the program ends. So ask of every goroutine you start: how does it end?

### A few workers, many calls

The office has three phones, not nine. Put the names in a channel and let three workers take from it.

```go run
package main

import (
	"fmt"
	"slices"
	"sync"
)

func main() {
	names := []string{"Hest", "Lamb", "Gannet", "Skerry", "Noup"}
	jobs := make(chan string)
	results := make(chan string)

	var wg sync.WaitGroup
	for range 3 {
		wg.Go(func() {
			for name := range jobs {
				results <- name + " called"
			}
		})
	}
	go func() {
		for _, name := range names {
			jobs <- name
		}
		close(jobs)
	}()
	go func() {
		wg.Wait()
		close(results)
	}()

	var all []string
	for r := range results {
		all = append(all, r)
	}
	slices.Sort(all)
	fmt.Println(len(all), all[0])
}
```

```output
5 Gannet called
```

`close(jobs)` means “nothing more will come”. A `range` over a channel takes values until it is closed, so each worker stops by itself. When all three have stopped, `results` is closed too, and that ends the loop in `main`. The sort is there because the answers arrive in any order.

You can use this shape again and again. Change the number 3 and you decide how hard you hit whatever is on the other side.

### Two hands in one drawer

```go
total := 0
var wg sync.WaitGroup
for range 1000 {
	wg.Go(func() { total++ })
}
wg.Wait()
fmt.Println(total)
```

This ought to print 1000. It may print 987, or 1000 on your machine and 961 on the server. `total++` reads, adds and writes back, and two goroutines can read the same old value. This is a **data race**. Go has a tool that finds them while the program runs:

```console
go run -race main.go
```

It prints `WARNING: DATA RACE` with the two lines that got in each other’s way. It sees only the races that happen during that run. Use it whenever you have more than one goroutine. (On Windows and Linux it needs a C compiler installed.)

One repair is a **mutex**, a lock that only one goroutine can hold.

```go run
package main

import (
	"fmt"
	"sync"
)

type Counter struct {
	mu sync.Mutex
	n  int
}

func (c *Counter) Add() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.n++
}

func main() {
	var c Counter
	var wg sync.WaitGroup
	for range 1000 {
		wg.Go(c.Add)
	}
	wg.Wait()
	fmt.Println(c.n)
}
```

```output
1000
```

Keep the lock next to the value it protects, inside one struct, and touch the value only through methods. Channels are for handing work and results over. A mutex is for something that several goroutines share and change.

### Stop waiting

Some lighthouses never answer. Tor once held the line to Noup for forty minutes. The program needs a limit.

```go run
package main

import (
	"fmt"
	"time"
)

func call(ms int) <-chan string {
	out := make(chan string, 1)
	go func() {
		time.Sleep(time.Duration(ms) * time.Millisecond)
		out <- "lamp burning"
	}()
	return out
}

func main() {
	for _, ms := range []int{50, 900} {
		select {
		case answer := <-call(ms):
			fmt.Println(answer)
		case <-time.After(200 * time.Millisecond):
			fmt.Println("no answer")
		}
	}
}
```

```output
lamp burning
no answer
```

`select` waits for several channels at once and takes the first that is ready. `time.After` gives a channel that receives something when the time is up. The `1` in `make(chan string, 1)` gives the channel room for one value. Without it, the late goroutine would wait for ever to hand over an answer nobody wants any more. That is how servers slowly fill up.

### Tell the work to stop

We stopped listening, but the goroutine went on. A **context** carries the message “you can stop now” down to the work itself.

```go run
package main

import (
	"context"
	"errors"
	"fmt"
	"time"
)

func climb(ctx context.Context, floors int) error {
	for f := 1; f <= floors; f++ {
		select {
		case <-ctx.Done():
			return fmt.Errorf("floor %d: %w", f, ctx.Err())
		case <-time.After(100 * time.Millisecond):
		}
	}
	return nil
}

func main() {
	ctx, cancel := context.WithTimeout(
		context.Background(), 250*time.Millisecond)
	defer cancel()

	fmt.Println(climb(ctx, 2))
	err := climb(ctx, 11)
	fmt.Println(err)
	fmt.Println(errors.Is(err, context.DeadlineExceeded))
}
```

```output
<nil>
floor 1: context deadline exceeded
true
```

The first climb takes 200 of the 250 milliseconds. The second gets what is left. A context is the first argument by custom and is called `ctx`. `context.Background()` is the empty one you begin with. `cancel` stops everything early and must be called in any case, which is why it is deferred. Whatever in the standard library may take long, such as web requests and databases, accepts a context.

### Practice

1. The first program printed Gannet Rock first, though Hest was called first. Explain.
2. `main` consists of `go fmt.Println("Hest answered")` and `fmt.Println("Going home")`. Make it wait for Hest, without `time.Sleep`.
3. Three goroutines each add up one of these slices: `{1, 2, 3}`, `{10, 20}`, `{100}`. Collect the sums over a channel and print the total.
4. A map is shared by ten goroutines that all write to it. Why is that a mistake even if each uses a different key? What would you do?
5. Someone writes `ctx, _ := context.WithTimeout(...)`. What is wrong with that underscore? `go vet`, a tool that comes with Go, will tell you too.

## A web server

Boat crews want to see the lamps on their phones. Go needs no extra software for that. The standard library contains a server that many companies use as it is.

```go
package main

import (
	"fmt"
	"net/http"
)

func main() {
	http.HandleFunc("GET /", func(w http.ResponseWriter,
		r *http.Request) {
		fmt.Fprintln(w, "Seven lamps burning")
	})
	fmt.Println(http.ListenAndServe("localhost:8080", nil))
}
```

Run it and open `http://localhost:8080` in a browser. `localhost` means this computer, so no phone can reach it yet. The program keeps running until you press Ctrl and C. A **handler** is a function with two arguments: `r` is the request that came in, and what you write to `w` goes back.

A program that never stops is awkward on paper. The next one starts a server, sends it requests like a browser would, and stops. The package `httptest` is made for that, and you will use it again for tests.

```go run
package main

import (
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
)

var oil = map[string]int{"hest": 95, "lamb": 60}

func showOil(w http.ResponseWriter, r *http.Request) {
	litres, ok := oil[r.PathValue("name")]
	if !ok {
		http.Error(w, "no such lighthouse", http.StatusNotFound)
		return
	}
	fmt.Fprintf(w, "%d litres\n", litres)
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /oil/{name}", showOil)

	server := httptest.NewServer(mux)
	defer server.Close()

	for _, path := range []string{"/oil/hest", "/oil/atlantis"} {
		resp, err := http.Get(server.URL + path)
		if err != nil {
			fmt.Println(err)
			return
		}
		body, _ := io.ReadAll(resp.Body)
		resp.Body.Close()
		fmt.Print(resp.StatusCode, " ", string(body))
	}
}
```

```output
200 95 litres
404 no such lighthouse
```

A **mux** decides which handler gets which request. The pattern `GET /oil/{name}` matches one method and any name, and `r.PathValue` reads the name. The numbers are the web’s own: 200 means fine, 404 means not found.

The `return` after `http.Error` is easy to forget. `http.Error` writes an answer and doesn’t stop your function. Without the `return`, the crew would read “no such lighthouse” followed by “0 litres”.

On the calling side, close the `Body` of every response, or the connection stays open.

### Build it: a link shortener

The forecast page has an address of ninety characters, and crews copy it by hand. The office wants `/s/1`.

```go run
package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strconv"
	"strings"
	"sync"
)

type Links struct {
	mu   sync.Mutex
	urls map[string]string
}

func (l *Links) Add(w http.ResponseWriter, r *http.Request) {
	var in struct{ URL string }
	err := json.NewDecoder(r.Body).Decode(&in)
	if err != nil || !strings.HasPrefix(in.URL, "https://") {
		http.Error(w, "send a url with https", 400)
		return
	}
	l.mu.Lock()
	defer l.mu.Unlock()
	code := strconv.Itoa(len(l.urls) + 1)
	l.urls[code] = in.URL
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(map[string]string{"code": code})
}

func (l *Links) Go(w http.ResponseWriter, r *http.Request) {
	l.mu.Lock()
	url, ok := l.urls[r.PathValue("code")]
	l.mu.Unlock()
	if !ok {
		http.NotFound(w, r)
		return
	}
	http.Redirect(w, r, url, http.StatusFound)
}

func routes() http.Handler {
	links := &Links{urls: map[string]string{}}
	mux := http.NewServeMux()
	mux.HandleFunc("POST /links", links.Add)
	mux.HandleFunc("GET /s/{code}", links.Go)
	return mux
}

func try(h http.Handler, method, path, body string) {
	r := httptest.NewRequest(method, path, strings.NewReader(body))
	w := httptest.NewRecorder()
	h.ServeHTTP(w, r)
	text := strings.TrimSpace(w.Body.String())
	fmt.Println(method, path, w.Code, w.Header().Get("Location"))
	if method == "POST" {
		fmt.Println("  ", text)
	}
}

func main() {
	h := routes()
	try(h, "POST", "/links", `{"url":"https://example.com/fog"}`)
	try(h, "POST", "/links", `{"url":"fog"}`)
	try(h, "GET", "/s/1", "")
	try(h, "GET", "/s/9", "")
}
```

```output
POST /links 201
   {"code":"1"}
POST /links 400
   send a url with https
GET /s/1 302 https://example.com/fog
GET /s/9 404
```

Every request runs in its own goroutine, so two crews can arrive in the same instant. That is what the mutex is for. A **redirect** is an answer with code 302 and a header `Location`, and the browser goes there by itself. The function `try` uses a recorder in place of a real connection, which is quicker and enough for checking a handler.

To try it in a browser, make `fmt.Println(http.ListenAndServe("localhost:8080", routes()))` the only line of `main`. On a server that others should reach, the address is `":8080"`. Before you do that, decide who may add links, and limit the size of a request with `http.MaxBytesReader`. The links are gone when the program stops. To keep them you want a database.

### A database, in words and one block

The package `database/sql` talks to databases, and each kind of database needs a **driver**, which is a module you add. The Go functions are the same for all.

```go
rows, err := db.QueryContext(ctx,
	"SELECT code, url FROM links WHERE url LIKE ?", pattern)
if err != nil {
	return err
}
defer rows.Close()
for rows.Next() {
	var code, url string
	if err := rows.Scan(&code, &url); err != nil {
		return err
	}
	fmt.Println(code, url)
}
return rows.Err()
```

Ask, scan each row into variables, close. The question mark is a hole for a value. (Some drivers write it differently: for PostgreSQL it is `$1`, `$2` and so on.) Never glue text from a visitor into the SQL yourself, or the visitor can write SQL too.

### Practice

1. Which status code does the first server give for `POST /oil/hest`? Think, then try it with `http.Post(server.URL+"/oil/hest", "", nil)`.
2. Add `GET /oil`, which returns the whole map as JSON. Set the header `Content-Type` to `application/json` before you write.
3. What goes wrong if `Add` calls another method that also does `l.mu.Lock()`?
4. Codes such as 1, 2, 3 let anyone read all links by counting. Suggest something better. The package `crypto/rand` has a function `Text()`.

## Tests, modules and generics

The report said that 0% of the lamps were burning on a night when Runa could see six of them. Here is the function.

```go
package main

import "fmt"

func lit(on, total int) string {
	if total == 0 {
		return "no lamps"
	}
	return fmt.Sprintf("%d%%", on/total*100)
}
```

Before repairing it, write down what it should do. Go’s tests live in a file next to the code, whose name ends in `_test.go`.

```go
package main

import "testing"

func TestLit(t *testing.T) {
	tests := []struct {
		on, total int
		want      string
	}{
		{0, 0, "no lamps"},
		{9, 9, "100%"},
		{3, 4, "75%"},
	}
	for _, tc := range tests {
		got := lit(tc.on, tc.total)
		if got != tc.want {
			t.Errorf("lit(%d, %d) = %q, want %q",
				tc.on, tc.total, got, tc.want)
		}
	}
}
```

The folder needs a file `go.mod` first. `go mod init example.com/lamps` makes one, and the next section explains it. Then type `go test`, and this comes back:

```text
--- FAIL: TestLit (0.00s)
    lamps_test.go:17: lit(3, 4) = "0%", want "75%"
FAIL
exit status 1
FAIL	example.com/lamps	0.002s
```

Most Go tests are a table of cases and one loop. The first two passed, which is how the mistake got into the report. You know this bug already. `3/4` is 0 between whole numbers. Write `on*100/total` and the test passes.

### Modules

`go test` and `go get` want to know which project they are in. One command per project settles that:

```console
go mod init example.com/coast
go get golang.org/x/text
```

The first line makes a file `go.mod` with the name of your **module**, usually the address where the code will live. The second adds somebody else’s module and notes its exact version. `go mod tidy` removes what you no longer use. Put `go.mod` and `go.sum` in version control.

Within a module, each folder is a package. If `coast/oil/oil.go` starts with `package oil`, then `main.go` can say:

```go
import "example.com/coast/oil"

fmt.Println(oil.Nights(150, 8.5))
```

Only names with a capital letter come along. Start with one folder. Split when a file has two subjects, and not before.

### One function for many types

`slices.Sort` sorts numbers and texts alike. It is a **generic** function: `func First[T any](items []T) T` works for a slice of any type `T`, which is filled in at the call. You use such functions from the first week. Write your own when you are about to copy a function for a second type, and rarely before.

### Practice

1. Add a case to the test for more lamps on than there are. What should `lit(5, 4)` say? Who decides?
2. Rewrite `lit` so that the test passes, and read your line aloud. In which order does Go calculate?
3. A friend writes his own `check(name, got, want)`, which prints failures. What does `go test` give him on top?
4. Which of these belongs in another package: `oil.Nights`, `oil.roundUp`? Which can `main.go` call?

## Project: a thousand lamps

The nine lighthouses now have a small box each that answers web requests, and so do all the buoys. A program should ask every one of them whether its lamp is burning, and be done in seconds. The same program can check websites.

We have no thousand lighthouses, so the program brings its own: a test server plays all of them. Every hundredth lamp is dark, and number 7 never answers in time.

```go run
package main

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"slices"
	"strings"
	"sync"
	"time"
)

type Result struct {
	URL string
	Err error
}

func check(ctx context.Context, c *http.Client,
	url string) Result {
	r, err := http.NewRequestWithContext(ctx, "GET", url, nil)
	if err != nil {
		return Result{url, err}
	}
	resp, err := c.Do(r)
	if err != nil {
		return Result{url, err}
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return Result{url, errors.New(resp.Status)}
	}
	return Result{url, nil}
}

func checkAll(urls []string, workers int,
	limit time.Duration) []Result {
	jobs, results := make(chan string), make(chan Result)
	client := &http.Client{}
	var wg sync.WaitGroup
	for range workers {
		wg.Go(func() {
			for url := range jobs {
				ctx, cancel := context.WithTimeout(
					context.Background(), limit)
				results <- check(ctx, client, url)
				cancel()
			}
		})
	}
	go func() {
		for _, url := range urls {
			jobs <- url
		}
		close(jobs)
		wg.Wait()
		close(results)
	}()
	var bad []Result
	for r := range results {
		if r.Err != nil {
			bad = append(bad, r)
		}
	}
	return bad
}

func lamp(w http.ResponseWriter, r *http.Request) {
	time.Sleep(20 * time.Millisecond)
	id := r.PathValue("id")
	switch {
	case id == "007":
		time.Sleep(3 * time.Second)
	case strings.HasSuffix(id, "00"):
		http.Error(w, "dark", http.StatusServiceUnavailable)
	}
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /lamp/{id}", lamp)
	server := httptest.NewServer(mux)
	defer server.Close()

	var urls []string
	for i := range 1000 {
		urls = append(urls,
			fmt.Sprintf("%s/lamp/%03d", server.URL, i))
	}
	start := time.Now()
	bad := checkAll(urls, 100, 2*time.Second)
	slices.SortFunc(bad, func(a, b Result) int {
		return strings.Compare(a.URL, b.URL)
	})
	fmt.Println(len(urls), "checked,", len(bad), "failed")
	for _, r := range bad[:4] {
		why := r.Err.Error()
		if errors.Is(r.Err, context.DeadlineExceeded) {
			why = "no answer in time"
		}
		fmt.Println(strings.TrimPrefix(r.URL, server.URL), why)
	}
	quick := time.Since(start) < 5*time.Second
	fmt.Println("Under five seconds:", quick)
}
```

```output
1000 checked, 11 failed
/lamp/000 503 Service Unavailable
/lamp/007 no answer in time
/lamp/100 503 Service Unavailable
/lamp/200 503 Service Unavailable
Under five seconds: true
```

Begin with `check`. It asks one address and reports whether it worked, and if not, why.

`http.Get` would do for a first try, but it has no time limit of its own and can wait for ever. This version takes a context, so whoever calls it sets the limit.

`checkAll` has the shape you know: workers take addresses from one channel and put results in another. Look for the end of each goroutine. The workers end when `jobs` is closed. The goroutine that feeds them ends after closing `results`. Here `cancel()` is called directly and not deferred, because a `defer` inside a loop runs only when the whole function ends, and a worker may run for a long time.

Each answer takes the server 20 milliseconds, so one after another would need at least 20 seconds. With a hundred workers it is under five, and usually far less. `errors.Is` sees through the layers that `net/http` has wrapped around the timeout.

### Make it yours

Read the addresses from a file, one on each line. Take the number of workers from the command line with `os.Args` or the package `flag`. Then point it at pages you own or are allowed to test, with few workers: a hundred requests at once to a small site is not a check, it’s an attack.

After that, let it run every five minutes with a `time.Ticker`, keep the last result for each address, and print only what changed. For the web side, serve the results as JSON with the server from the chapter before. A checker and a page to read it on is already a small product, and most of the Go that people are paid for has this form: something listens, something asks, and errors are handled where they happen.

For games and phone apps, look elsewhere first. Go has libraries for both, but few people to ask.

### Practice

1. Change the number of workers to 1 and then to 1,000, and compare the times with `time.Since`. Why does the gain stop?
2. A lamp that fails once may be fine a second later. Write `checkTwice`, which tries again after 50 milliseconds, and only then reports the failure.
3. Suppose `checkAll` returned as soon as it found the first dark lamp. What would happen to the workers?
4. The program reports `no answer in time` for one kind of error and shows the others as they are. Why isn’t it enough to compare `r.Err == context.DeadlineExceeded`?

## Quick reference

### Values

| Write | Means |
| --- | --- |
| `x := 5` | New variable, type from the value |
| `float64(n)`, `int(f)` | Convert; `int` cuts the decimals |
| `strconv.Atoi(s)` | Text to number, and an error |
| `&x`, `*p` | Address of `x`, value at `p` |

### Control

| Write | Means |
| --- | --- |
| `for i, v := range list` | Position and value |
| `for x < 9`, `for` | While true, for ever |
| `if v, ok := m[k]; ok` | Make, then test |
| `switch { case a > b: }` | First true case, no `break` needed |
| `defer f()` | When the function ends |

### Slices and maps

| Write | Means |
| --- | --- |
| `s[1:3]` | A window: items 1 and 2 |
| `slices.Sort(s)` | Sort in place |
| `slices.Clone(s)` | A real copy |
| `v, ok := m[k]` | Value, and was it there? |

### Errors and goroutines

| Write | Means |
| --- | --- |
| `if err != nil { return err }` | Pass it up |
| `fmt.Errorf("x: %w", err)` | Add where it happened |
| `errors.Is(err, target)` | Is it this one? |
| `errors.AsType[T](err)` | Is it of this type? Go 1.26 |
| `go f()` | Run alongside |
| `wg.Go(f)`, `wg.Wait()` | Start and count, wait for all |
| `ch <- v`, `v := <-ch` | Send, receive |
| `close(ch)` | Nothing more will come |
| `select { case ... }` | First channel that is ready |
| `mu.Lock()`, `mu.Unlock()` | One at a time |

### Commands

| Type | To |
| --- | --- |
| `go run .` | Build and run this folder (needs `go.mod`) |
| `go fmt ./...`, `go vet ./...` | Format, look for mistakes |
| `go test -race ./...` | Run all tests, look for races |
| `go mod init`, `go mod tidy` | Start a module, clean it up |
| `go doc strings.Cut` | Read the manual in the terminal |

## Answers

### Your first program

1. `9 - 7 = 2`. The first part is in quotes and is printed as it stands. `Println` puts the space before the 2.
2. The `{` stands on its own line, `println` needs a capital `P`, and the text has no closing quote. Go reports only some of them at a time, because the missing quote confuses it about everything after.
3. `Print` adds no new line, and between two texts it adds no space either, so you get both words stuck together. `Println` gives two lines.
4. Yours will have other names in it. The sum goes outside the quotes: `fmt.Println("Steps:", 11*18)` prints `Steps: 198`.

### Values and names

1. `8 5`. `b := a` copies the value that `a` has at that moment. Later changes to `a` don’t reach it.
2. `1000 / 36` is 27, and `1000 % 36` is 28. Both are whole numbers, so `/` gives full crates without any rounding.
3. Convert first, since `7 / 9` alone would be 0. `fmt.Printf("%.1f%%\n", float64(7)/float64(9)*100)` prints `77.8%`.
4. `:=` makes a new variable, and `burning` exists already. Write `burning = 8`, or give the second one another name and print that one too, since Go refuses an unused variable.
5. Floats can’t hold 1.64 exactly, and in a long bill the tiny errors add up. Whole cents are exact.

   ```go run
   package main

   import "fmt"

   func main() {
   	cents := 35 * 164
   	fmt.Printf("%d.%02d euros\n", cents/100, cents%100)
   }
   ```

   ```output
   57.40 euros
   ```

   `%02d` fills up with a zero, so that 5 cents become `05`.

### Choosing and repeating

1. `10 7 4 1`. After 1 comes -2, which is not greater than 0.
2. Move the `tries++`. Take it out of the `for` line, which becomes `for in.Scan() {`, set `tries := 0` before it, and write `tries++` after the check for errors. `continue` then jumps over it.
3. A `switch` without a value does it, with `case n%15 == 0:` at the top, then 3, then 5, and `default:` for the plain number. The case for both has to come first. If “every third” came first, 15 would stop there and never sound the horn.
4. The wind starts at 70 and only grows, so it is always above 60. The step has to move towards the end of the loop, here with `wind--`.

### Slices and maps

1. `[6 7 8]`, `[5]` and `[]`. The last one starts at 1 and stops before 1.
2. A missing count is 0, so `++` works for a name it has never seen.

   ```go run
   package main

   import (
   	"fmt"
   	"strings"
   )

   func main() {
   	log := "Hest Gannet Hest Lamb Hest Gannet"
   	faults := map[string]int{}
   	for _, name := range strings.Fields(log) {
   		faults[name]++
   	}
   	fmt.Println(faults)
   }
   ```

   ```output
   map[Gannet:2 Hest:3 Lamb:1]
   ```

   `Println` shows a map with its keys sorted, although a loop wouldn’t.
3. The zero value of a map is `nil`. You can read from it but not write to it. Make a real one: `oil := map[string]int{}`.
4. The average is 61.4, from `float64(sum) / float64(len(week))`. Convert before dividing, or you get 61.0. The boat stayed in on one day, the one with 95. The day with exactly 90 doesn’t count, and limits like that deserve a second look in every program.

### Functions and errors

1. The function is `return c*9/5 + 32`, and because `c` is a float, no whole-number division sneaks in. The results are 32, 65.3 and 212.
2. `three`, `two`, `one`. Deferred calls run last in, first out, like plates from a pile. That is what you want when the second thing depends on the first.
3. `n[0]` on an empty slice would panic, so that check comes first.

   ```go run
   package main

   import (
   	"errors"
   	"fmt"
   )

   func minMax(n []int) (int, int, error) {
   	if len(n) == 0 {
   		return 0, 0, errors.New("no numbers")
   	}
   	low, high := n[0], n[0]
   	for _, v := range n {
   		low, high = min(low, v), max(high, v)
   	}
   	return low, high, nil
   }

   func main() {
   	fmt.Println(minMax([]int{34, 95, 20}))
   	fmt.Println(minMax(nil))
   }
   ```

   ```output
   20 95 <nil>
   0 0 no numbers
   ```

   `min` and `max` are built in. Starting with `low := 0` is the usual mistake: then the lowest wind of the week is always 0.
4. If `err` is `nil`, calling `Error()` on it panics. And any change to the text, or another lighthouse, makes the comparison false. `errors.Is(err, ErrEmpty)` has neither problem.

### Structs, methods and interfaces

1. It says that `Oil` does not implement `Power`, and names the missing method. The error appears at each call of `warn`, where the value has to fit, and not at the type itself.
2. Yes. `append` gives a new slice that must be stored in the original keeper: `func (k *Keeper) Visit(name string) { k.Visited = append(k.Visited, name) }`.
3. `func (c Celsius) String() string { return fmt.Sprintf("%.1f °C", float64(c)) }`. The `float64(c)` is there for safety. With `%v` and plain `c`, `Sprintf` would call `String` again, which calls `Sprintf`, until the program dies.
4. `func (g Generator) Nights() int { return g.Diesel / (g.PerHour * 10) }`. With 90 litres that is 90 / 20, so 4 nights, and `warn` speaks up. `Power` and `warn` stay as they are.
5. `30 20`. `b` is a copy and goes its own way. `c` points at `a`, so changing `c.Oil` changes `a`.

### Text, files and JSON

1. Keep the loop, and print `name` where `Atoi` returns an error. Only `Lamb Holm` appears. The empty line has no comma and is skipped before that.
2. The name disappears from the JSON, since the package sees only fields with capital letters. The program doesn’t complain, though `go vet` does.
3. Loop over `strings.Fields(name)` and add `string([]rune(word)[0])` for each word. `Fields` copes with double spaces, which `strings.Split(name, " ")` doesn’t. The detour through runes keeps a first letter such as `Ø` whole.
4. The error says that a string can’t go into the field `litres` of type `int`. The sender put quotes around the number. JSON keeps `95` and `"95"` apart, and Go holds the sender to it.

### Many things at once

1. All three started at almost the same moment. Gannet Rock needed 100 milliseconds, the least, so it finished first. The order of starting says nothing about the order of finishing.
2. Start it with `wg.Go(func() { fmt.Println("Hest answered") })` and call `wg.Wait()` before `main` ends. `time.Sleep` would only make the mistake rarer.
3. One send for each goroutine, one receive for each in `main`.

   ```go run
   package main

   import "fmt"

   func main() {
   	lists := [][]int{{1, 2, 3}, {10, 20}, {100}}
   	sums := make(chan int)
   	for _, list := range lists {
   		go func() {
   			sum := 0
   			for _, n := range list {
   				sum += n
   			}
   			sums <- sum
   		}()
   	}
   	total := 0
   	for range lists {
   		total += <-sums
   	}
   	fmt.Println(total)
   }
   ```

   ```output
   136
   ```

   No mutex is needed, because only `main` touches `total`.
4. Adding a key can rearrange the whole map inside, and another goroutine may be in the middle of using it. Go often notices and stops the program with `concurrent map writes`. Put a mutex around the map, or let each goroutine send its result over a channel to one that owns the map.
5. The underscore throws `cancel` away. The context then keeps its timer until the limit is reached, even if the work ended long before. In a server that handles many requests, those add up.

### A web server

1. 405, Method Not Allowed. The path exists, but only for `GET`. If you hadn’t written the method in the pattern, the handler would answer to everything.
2. Encode straight into `w`:

   ```go
   func allOil(w http.ResponseWriter, r *http.Request) {
   	w.Header().Set("Content-Type", "application/json")
   	json.NewEncoder(w).Encode(oil)
   }
   ```

   Register it with `mux.HandleFunc("GET /oil", allOil)`. A header set after the first write is ignored, because the headers have already left.
3. It waits for the lock that its own caller holds, for ever. A Go mutex doesn’t know who locked it. Lock in the outer method, and let the inner helper expect a lock that is already held.
4. Use random codes. `rand.Text()[:8]` gives eight letters and digits, and you check that the code isn’t taken. Then a short link isn’t secret, but nobody finds it by counting.

### Tests, modules and generics

1. The function says 125%, which is nonsense but true to its sum. An error would be more honest. Whoever uses the report decides, and the test is where that decision is written down.
2. `on*100/total` works from left to right: 3 times 100 is 300, divided by 4 is 75. With `on/total*100` the division came first, and its rest was already gone.
3. His function is fine for one small program. `go test` also finds all tests by itself, runs one of them by name, keeps test code out of the finished program, and tells other tools whether it failed.
4. Both can live in the package `oil`. `main.go` can call only `oil.Nights`, since `roundUp` starts with a small letter.

### Project: a thousand lamps

1. One worker needs over 20 seconds. A thousand are not ten times faster than a hundred: starting connections costs time, your computer has a limit on open ones, and the slow lamp number 7 holds up the end in every case.
2. Between the tries, listen to the context as well.

   ```go
   func checkTwice(ctx context.Context, c *http.Client,
   	url string) Result {
   	first := check(ctx, c, url)
   	if first.Err == nil {
   		return first
   	}
   	select {
   	case <-ctx.Done():
   		return first
   	case <-time.After(50 * time.Millisecond):
   		return check(ctx, c, url)
   	}
   }
   ```

   Two is plenty. Programs that keep trying make a struggling server worse.
3. They would be stuck. Each tries to send to `results`, nobody receives, and they stay in memory until the program ends. Give `checkAll` a context, cancel it when you leave, and let the workers send inside a `select` that also watches `ctx.Done()`.
4. `net/http` wraps the timeout in an error of its own, with the method and the address. `==` compares only the outer layer and says no. `errors.Is` goes through all of them.
