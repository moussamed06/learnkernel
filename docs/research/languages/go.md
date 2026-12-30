# Go

Small, fast and dull in a good way. Servers and cloud tools.

Last checked: 2026-12-29

## What it is

Go is a small language from Google for programs that serve many people at once. There is usually one way to do a thing and a tool that formats your code for you. It compiles to a single file you can copy to a server.

**Good for:** Web servers, command-line tools and cloud software. Docker and Kubernetes are written in it.

**Not for:** Pick something else for data science (Python), interfaces (JavaScript) or games.

## The same small program

```go
package main

import "fmt"

func main() {
	names := []string{"tea", "cake", "bread"}
	prices := []int{2, 4, 3}

	for i, name := range names {
		if prices[i] <= 3 {
			fmt.Println(name, prices[i])
		}
	}
}
```

```output
tea 2
bread 3
```

An import or variable you don’t use is an error in Go. It keeps you tidy.

## Path

### Ring 3: First steps

Project: Guess the number

| Stop | Verdict | Why |
| --- | --- | --- |
| [Install and run](https://go.dev/doc/tutorial/getting-started) | Learn | Hello, world |
| [Variables and functions](https://go.dev/tour/basics/1) | Learn | The basics |
| [for, if and switch](https://go.dev/tour/flowcontrol/1) | Learn | There is only one kind of loop |
| [Slices and maps](https://go.dev/tour/moretypes/1) | Learn | Lists and lookups |

### Ring 2: The Go way

Project: A tool that checks if websites are up

| Stop | Verdict | Why |
| --- | --- | --- |
| [Errors are values](https://gobyexample.com/errors) | Learn | Check them, every time |
| [Structs](https://gobyexample.com/structs) | Learn | Your own kinds of thing |
| [Methods and interfaces](https://go.dev/tour/methods/1) | Learn | What something can do |
| [Modules](https://go.dev/doc/tutorial/create-module) | Learn | Your code, in packages |

### Ring 1: Serve people

Project: A small link shortener

| Stop | Verdict | Why |
| --- | --- | --- |
| [A web server](https://go.dev/doc/articles/wiki/) | Learn | No framework needed |
| [A database](https://go.dev/doc/tutorial/database-access) | Learn | Ask, scan, close |
| [Tests](https://go.dev/doc/tutorial/add-a-test) | Learn | Built in |
| [JSON](https://gobyexample.com/json) | Learn | What APIs speak |

### Ring 0: Many things at once

Project: Check a thousand websites in seconds

| Stop | Verdict | Why |
| --- | --- | --- |
| [Goroutines](https://go.dev/tour/concurrency/1) | Learn | Cheap to start, easy to forget |
| [Context](https://go.dev/blog/context) | Learn | Tell work to stop |
| [The race detector](https://go.dev/doc/articles/race_detector) | Learn | Finds what your eyes can’t |
| [Generics](https://go.dev/doc/tutorial/generics) | Later | When you truly need them |

## What AI gets wrong

- Goroutines that nobody stops pile up until the server falls over. Ask how each one ends ([source](https://go.dev/blog/pipelines)).
- An error assigned to _ is an error you will never see ([source](https://go.dev/doc/effective_go)).

Ask today: Here is my Go function. For every goroutine, ask me how it ends. Don’t tell me the answer straight away.

## How much it is used

- 16.5% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 13 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [A Tour of Go](https://go.dev/tour/). Start here if you know any language
- [Go by Example](https://gobyexample.com/). Best quick reference
- [Go track, Exercism](https://exercism.org/tracks/go). Practice with free mentoring

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Learn Go (Boot.dev)](https://www.boot.dev/courses/learn-golang) | 20 hours, code in the browser | $59/month or $399/year | [boot.dev](https://www.boot.dev/blog/backend/best-sql-courses) |
| [Go: The Complete Developer's Guide (Udemy)](https://www.udemy.com/course/go-the-complete-developers-guide/) † | Updated February 2026 | One-time price, often on sale | [onlinecourseing.com](https://onlinecourseing.com/best-golang-courses) |

## Books

- [Learn Go with Tests, Chris James](https://quii.gitbook.io/learn-go-with-tests). You write the test first. Free to read
- [Let’s Go, Alex Edwards](https://lets-go.alexedwards.net/). One web app from start to end. Paid
- [Learning Go, Jon Bodner](https://www.oreilly.com/library/view/learning-go-2nd/9781098139285/). For people who already program. Paid

## YouTube

- [Learn GO Fast: Full Tutorial](https://www.youtube.com/watch?v=8uiZC0l4Ajw), Alex Mux. Short and dense
- [Learn Go Programming - Golang Tutorial for Beginners](https://www.youtube.com/watch?v=YS4e4q9oBaU), freeCodeCamp.org. Beginner course from freeCodeCamp
- [Go Programming – Golang Course with Bonus Projects](https://www.youtube.com/watch?v=un6ZyFkqFKo), freeCodeCamp.org. Projects for after the basics

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [quii/learn-go-with-tests](https://github.com/quii/learn-go-with-tests) | Learn Go and testing together | 24k | 2026-10-26 |
| [inancgumus/learngo](https://github.com/inancgumus/learngo) | Over 1,000 examples and exercises | 20k | 2026-11-22 |
| [avelino/awesome-go](https://github.com/avelino/awesome-go) | Go directory | 201k | 2026-12-23 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [gin-gonic/gin](https://github.com/gin-gonic/gin) | Small web framework | 90k | 2026-12-27 |
| [spf13/cobra](https://github.com/spf13/cobra) | Command-line tools | 45k | 2026-12-19 |
| [charmbracelet/bubbletea](https://github.com/charmbracelet/bubbletea) | Pretty programs in the terminal | 46k | 2026-12-16 |
| [sqlc-dev/sqlc](https://github.com/sqlc-dev/sqlc) | Turns SQL into Go code | 19k | 2026-12-28 |
| [hajimehoshi/ebiten](https://github.com/hajimehoshi/ebiten) | Simple 2D games | 14k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2007 | Three Google engineers start sketching it | [go.dev](https://go.dev/doc/faq) |
| 2009 | Go becomes open source | [go.dev](https://go.dev/doc/faq) |
| 2012 | Go 1 promises that old programs keep working | [go.dev](https://go.dev/blog/go1) |
| 2013 | Docker, written in Go, is released | [wikipedia.org](https://en.wikipedia.org/wiki/Docker_%28software%29) |
| 2022 | Go 1.18 adds generics, the most requested feature | [go.dev](https://go.dev/blog/go1.18) |

## Official sources

- [A Tour of Go](https://go.dev/tour/). The official first step
- [Go documentation](https://go.dev/doc/)

## roadmap.sh

[golang](https://roadmap.sh/golang)

† The site blocks automated checks, so open this link by hand before publishing.
