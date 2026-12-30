# Swift

The language for iPhone apps. You need a Mac.

Last checked: 2026-12-29

## What it is

Swift is Apple’s language for iPhone, iPad, Mac and Watch apps. It is strict about missing values, which saves you from many crashes. You need a Mac to publish an app, and Apple charges a yearly fee.

**Good for:** Apps for Apple devices.

**Not for:** Pick Kotlin for Android, or Dart with Flutter for both. With no Mac, start elsewhere.

## The same small program

```swift
let prices = [("tea", 2), ("cake", 4), ("bread", 3)]

for (name, price) in prices where price <= 3 {
    print(name, price)
}
```

```output
tea 2
bread 3
```

where puts the condition right into the loop.

## Path

### Ring 3: First steps

Project: A dice app

| Stop | Verdict | Why |
| --- | --- | --- |
| [A Swift tour](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/guidedtour/) | Learn | The whole language in an hour |
| [The basics](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/) | Learn | Values, names, optionals |
| [Control flow](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/controlflow/) | Learn | Choosing and repeating |

### Ring 2: Describe things

Project: A tip calculator

| Stop | Verdict | Why |
| --- | --- | --- |
| [Collections](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/collectiontypes/) | Learn | Lists, sets, lookups |
| [Structs and classes](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/classesandstructures/) | Learn | Use a struct first |
| [Closures](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/closures/) | Learn | Functions without a name |
| [SwiftUI](https://developer.apple.com/tutorials/swiftui/creating-and-combining-views) | Learn | Say what the screen shows |

### Ring 1: Make a real app

Project: A habit tracker that remembers

| Stop | Verdict | Why |
| --- | --- | --- |
| [Lists and navigation](https://developer.apple.com/tutorials/swiftui/building-lists-and-navigation) | Learn | From one screen to the next |
| [User input](https://developer.apple.com/tutorials/swiftui/handling-user-input) | Learn | Taps that change things |
| [Error handling](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/errorhandling/) | Learn | Fail politely |
| [Saving data](https://developer.apple.com/documentation/swiftdata) | Learn | SwiftData |

### Ring 0: Put it in the store

Project: Your app on a friend’s phone

| Stop | Verdict | Why |
| --- | --- | --- |
| [Concurrency](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/) | Learn | Wait without freezing |
| [Tests](https://developer.apple.com/documentation/testing) | Learn | Swift Testing |
| [TestFlight](https://developer.apple.com/testflight/) | Learn | Let people try it first |
| [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) | Later | Read before you build |

## What AI gets wrong

- An exclamation mark after a value says “trust me”. If it’s empty, the app crashes. AI uses it too often ([source](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/)).
- Many answers are from the older UIKit days. Say that you use SwiftUI ([source](https://developer.apple.com/documentation/swiftui)).

Ask today: Here is my SwiftUI view. Where could a value be missing? Point at the line and let me say what should happen.

## How much it is used

- 5.9% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 16 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [100 Days of SwiftUI](https://www.hackingwithswift.com/100/swiftui). Best start, free or paid
- [CS193p, Stanford](https://cs193p.stanford.edu/). Harder. Assumes you can already program

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [iOS & Swift: Complete App Development Bootcamp (Udemy)](https://www.udemy.com/course/ios-13-app-development-bootcamp/) † | Rated 4.6 by 96,821 people. Parts are dated | One-time price, often on sale | [onlinecourseing.com](https://onlinecourseing.com/best-swift-tutorials) |
| [Meta iOS Developer Certificate (Coursera)](https://www.coursera.org/professional-certificates/meta-ios-developer) | 12 courses, for the certificate | Coursera subscription | [onlinecourseing.com](https://onlinecourseing.com/best-swift-tutorials) |

## Books

- [The Swift Programming Language, Apple](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/). Official and up to date. Free to read
- [Hacking with Swift, Paul Hudson](https://www.hackingwithswift.com/read). Learn by building many small apps. Free to read

## YouTube

- [Swift Programming Tutorial - FULL COURSE - Absolute Beginner](https://www.youtube.com/watch?v=CwA1VWP0Ldw), Sean Allen. Swift for absolute beginners
- [SwiftUI Fundamentals - FULL COURSE - Beginner Friendly](https://www.youtube.com/watch?v=b1oC7sLIgpI), Sean Allen. SwiftUI fundamentals, same teacher
- [Swift Programming Tutorial – Full Course for Beginners](https://www.youtube.com/watch?v=8Xg7E9shq0U), freeCodeCamp.org. Full course from freeCodeCamp

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [vsouza/awesome-ios](https://github.com/vsouza/awesome-ios) | Large iOS directory | 54k | 2026-08-27 |
| [matteocrippa/awesome-swift](https://github.com/matteocrippa/awesome-swift) | Swift library directory | 26k | 2026-11-11 |
| [twostraws/HackingWithSwift](https://github.com/twostraws/HackingWithSwift) | Projects from Hacking with Swift | 6.4k | 2025-06-22 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [Alamofire/Alamofire](https://github.com/Alamofire/Alamofire) | Talking to servers | 42k | 2026-12-06 |
| [pointfreeco/swift-composable-architecture](https://github.com/pointfreeco/swift-composable-architecture) | Order for bigger apps | 15k | 2026-12-23 |
| [vapor/vapor](https://github.com/vapor/vapor) | Swift on a server | 26k | 2026-12-25 |
| [realm/SwiftLint](https://github.com/realm/SwiftLint) | Checks your style | 20k | 2026-12-28 |
| [onevcat/Kingfisher](https://github.com/onevcat/Kingfisher) | Images from the web | 24k | 2026-12-27 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2010 | Chris Lattner starts it at Apple | [wikipedia.org](https://en.wikipedia.org/wiki/Swift_%28programming_language%29) |
| 2014 | Apple surprises everyone by announcing it | [wikipedia.org](https://en.wikipedia.org/wiki/Swift_%28programming_language%29) |
| 2015 | Swift becomes open source | [wikipedia.org](https://en.wikipedia.org/wiki/Swift_%28programming_language%29) |
| 2019 | SwiftUI changes how screens are made | [wikipedia.org](https://en.wikipedia.org/wiki/SwiftUI) |
| 2024 | Swift 6 catches more bugs in code that does many things at once | [swift.org](https://www.swift.org/blog/announcing-swift-6/) |

## Official sources

- [The Swift Programming Language](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/)
- [SwiftUI tutorials, Apple](https://developer.apple.com/tutorials/swiftui)

## roadmap.sh

[swift-ui](https://roadmap.sh/swift-ui), [ios](https://roadmap.sh/ios)

† The site blocks automated checks, so open this link by hand before publishing.
