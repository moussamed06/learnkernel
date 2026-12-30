# Kotlin

The language for Android apps.

Last checked: 2026-12-29

## What it is

Kotlin does what Java does with far less typing. Google recommends it for Android apps, and it can use every Java library. It makes you say when a value may be missing.

**Good for:** Android apps. Also servers, and code shared between Android and iPhone.

**Not for:** Pick Swift if you only want iPhone apps, or Dart with Flutter for one codebase on both.

## The same small program

```kotlin
fun main() {
    val prices = mapOf("tea" to 2, "cake" to 4, "bread" to 3)

    for ((name, price) in prices) {
        if (price <= 3) println("$name $price")
    }
}
```

```output
tea 2
bread 3
```

val means it won’t change. Use var only when it must.

## Path

### Ring 3: First steps

Project: A dice roller in the terminal

| Stop | Verdict | Why |
| --- | --- | --- |
| [Hello, world](https://kotlinlang.org/docs/kotlin-tour-hello-world.html) | Learn | In the browser |
| [Basic types](https://kotlinlang.org/docs/kotlin-tour-basic-types.html) | Learn | Text, numbers, yes or no |
| [Collections](https://kotlinlang.org/docs/kotlin-tour-collections.html) | Learn | Lists, sets, maps |
| [Control flow](https://kotlinlang.org/docs/kotlin-tour-control-flow.html) | Learn | Choosing and repeating |

### Ring 2: The Kotlin way

Project: The dice roller as an Android app

| Stop | Verdict | Why |
| --- | --- | --- |
| [Functions](https://kotlinlang.org/docs/kotlin-tour-functions.html) | Learn | Short ones |
| [Classes](https://kotlinlang.org/docs/kotlin-tour-classes.html) | Learn | Data and its functions |
| [Null safety](https://kotlinlang.org/docs/kotlin-tour-null-safety.html) | Learn | Say when something may be missing |
| [Your first Android app](https://developer.android.com/codelabs/basic-android-kotlin-compose-first-app) | Learn | With Jetpack Compose |

### Ring 1: Make a real app

Project: A notes app that remembers

| Stop | Verdict | Why |
| --- | --- | --- |
| [Compose](https://developer.android.com/develop/ui/compose/tutorial) | Learn | Say what the screen shows |
| [State](https://developer.android.com/develop/ui/compose/state) | Learn | What changes on screen |
| [Coroutines](https://kotlinlang.org/docs/coroutines-basics.html) | Learn | Wait without freezing |
| [Room](https://developer.android.com/training/data-storage/room) | Learn | Keep data on the phone |

### Ring 0: Put it in the store

Project: Your app in a closed test on Google Play

| Stop | Verdict | Why |
| --- | --- | --- |
| [App architecture](https://developer.android.com/topic/architecture) | Learn | Google’s advice |
| [Tests](https://developer.android.com/training/testing) | Learn | On a computer and a phone |
| [Publishing](https://developer.android.com/studio/publish) | Learn | What the store asks for |
| [Kotlin Multiplatform](https://kotlinlang.org/docs/multiplatform/get-started.html) | Later | Share code with iPhone |

## What AI gets wrong

- Two exclamation marks (!!) mean “crash if it’s missing”. Ask for a real answer instead ([source](https://kotlinlang.org/docs/null-safety.html)).
- A lot of Android code online is from before Compose. Say which one you use ([source](https://developer.android.com/develop/ui/compose)).

Ask today: Here is my Kotlin code. Find one place where a value could be missing, and ask me what the user should see then.

## How much it is used

- 10.8% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 35 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [Android Basics with Compose, Google](https://developer.android.com/courses/android-basics-compose/course). Best route. Teaches Kotlin and Android together
- [Kotlin track, Exercism](https://exercism.org/tracks/kotlin). Practice with free mentoring
- [Learn Kotlin, Codecademy](https://www.codecademy.com/learn/learn-kotlin) †. Lessons in the browser

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Complete Kotlin Development Masterclass (Udemy)](https://www.udemy.com/course/kotlin-masterclass-programming-course/) † | For beginners. Updated February 2026 | One-time price, often on sale | [onlinecourseing.com](https://onlinecourseing.com/best-kotlin-tutorials) |
| [Kotlin for Java Developers (JetBrains, Coursera)](https://www.coursera.org/learn/kotlin-for-java-developers) | Only if you already know Java | Coursera subscription | [onlinecourseing.com](https://onlinecourseing.com/best-kotlin-tutorials) |

## Books

- [Kotlin in Action, second edition](https://www.manning.com/books/kotlin-in-action-second-edition). By people from the Kotlin team. Paid
- [Atomic Kotlin, Bruce Eckel and Svetlana Isakova](https://www.atomickotlin.com/). Tiny steps, for beginners. Paid

## YouTube

- [Full 2025 Kotlin Crash Course For Beginners](https://www.youtube.com/watch?v=dzUc9vrsldM), Philipp Lackner. Crash course from an Android specialist, 2025
- [Learn Kotlin Programming – Full Course for Beginners](https://www.youtube.com/watch?v=EExSSotojVI), freeCodeCamp.org. Full beginner course from freeCodeCamp
- [Android Development Full Course for Beginners (2026) - Kotlin & Jetpack Compose](https://www.youtube.com/watch?v=4O56p2h9Srw), Neat Roots. Kotlin and Compose, published January 2026

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [android/nowinandroid](https://github.com/android/nowinandroid) | Google's full sample app | 22k | 2026-12-23 |
| [android/compose-samples](https://github.com/android/compose-samples) | Official Jetpack Compose samples | 24k | 2026-12-21 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [android/nowinandroid](https://github.com/android/nowinandroid) | A real Android app by Google, to read | 22k | 2026-12-23 |
| [ktorio/ktor](https://github.com/ktorio/ktor) | Servers and clients | 15k | 2026-12-29 |
| [lysine-dev/okhttp](https://github.com/lysine-dev/okhttp) | Talking to servers | 47k | 2026-12-29 |
| [coil-kt/coil](https://github.com/coil-kt/coil) | Images from the web | 12k | 2026-12-28 |
| [JetBrains/compose-multiplatform](https://github.com/JetBrains/compose-multiplatform) | One interface for many devices | 20k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2011 | JetBrains presents it, named after an island | [wikipedia.org](https://en.wikipedia.org/wiki/Kotlin_%28programming_language%29) |
| 2016 | Kotlin 1.0 is released | [wikipedia.org](https://en.wikipedia.org/wiki/Kotlin_%28programming_language%29) |
| 2017 | Google supports it on Android | [wikipedia.org](https://en.wikipedia.org/wiki/Kotlin_%28programming_language%29) |
| 2019 | Google makes it the first choice for Android | [wikipedia.org](https://en.wikipedia.org/wiki/Kotlin_%28programming_language%29) |
| 2021 | Jetpack Compose 1.0 changes how Android screens are made | [android-developers.googleblog.com](https://android-developers.googleblog.com/2021/07/jetpack-compose-announcement.html) |

## Official sources

- [Kotlin documentation](https://kotlinlang.org/docs/home.html)
- [Kotlin tour](https://kotlinlang.org/docs/kotlin-tour-welcome.html). A quick start in the browser

## roadmap.sh

[kotlin](https://roadmap.sh/kotlin), [android](https://roadmap.sh/android)

† The site blocks automated checks, so open this link by hand before publishing.
