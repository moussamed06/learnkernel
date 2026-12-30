# Go

### Every day

```go run
package main

import (
	"fmt"
	"slices"
)

func main() {
	names := []string{"Hest", "Noup"}
	names = append(names, "Gannet")
	slices.Sort(names)

	oil := map[string]int{"Hest": 95, "Noup": 0}
	for _, name := range names {
		if litres, ok := oil[name]; ok {
			fmt.Printf("%-6s %3d litres\n", name, litres)
		} else {
			fmt.Println(name, "sent nothing")
		}
	}
}
```

```output
Gannet sent nothing
Hest    95 litres
Noup     0 litres
```

| Write | Means |
| --- | --- |
| `x := 5`, `x = 6` | Make a variable, change it |
| `for i := range 5` | 0 to 4 |
| `for x < 9` | Go’s `while` |
| `float64(a) / float64(b)` | Otherwise whole numbers lose the rest |
| `if err != nil { return err }` | Pass a problem up |
| `fmt.Errorf("oil: %w", err)` | Say where it happened |
| `errors.Is(err, target)` | Is it this error? |
| `defer file.Close()` | Do it when the function ends |

### A complete program

Four lighthouses are asked at the same time.

```go run
package main

import (
	"errors"
	"fmt"
	"slices"
	"time"
)

type Answer struct {
	Name string
	Err  error
}

func ask(name string) error {
	time.Sleep(50 * time.Millisecond)
	if name == "Noup" {
		return errors.New("lamp is dark")
	}
	return nil
}

func main() {
	names := []string{"Hest", "Noup", "Lamb", "Gannet"}
	out := make(chan Answer)
	for _, name := range names {
		go func() { out <- Answer{name, ask(name)} }()
	}
	var good []string
	for range names {
		a := <-out
		if a.Err != nil {
			fmt.Printf("%s: %v\n", a.Name, a.Err)
			continue
		}
		good = append(good, a.Name)
	}
	slices.Sort(good)
	fmt.Println("Burning:", good)
}
```

```output
Noup: lamp is dark
Burning: [Gannet Hest Lamb]
```

### Commands

| Type | To |
| --- | --- |
| `go mod init example.com/x` | Start a project, before the others |
| `go run .` | Build and run |
| `go build` | Make one file you can copy |
| `go test -race ./...` | Test, and look for races |

### Three mistakes to avoid

1. **Throwing an error away with `_`.** You carry on with a zero that looks like a result.
2. **A goroutine without an end.** If nobody receives what it sends, it stays in memory for ever. Know how each one stops.
3. **Changing the loop variable.** `for _, t := range tanks` gives copies. Write `tanks[i].Oil = 5`.
