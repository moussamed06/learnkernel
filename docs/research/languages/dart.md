# Dart

You learn it to use Flutter: one codebase, Android and iPhone.

Last checked: 2026-12-29

## What it is

Dart is Google’s language, and nearly everyone who learns it wants Flutter. With Flutter you write an app once and run it on Android, iPhone and more. The language itself holds few surprises.

**Good for:** One app for several kinds of phone.

**Not for:** Pick something else if you don’t want to use Flutter.

## The same small program

```dart
void main() {
  const prices = {'tea': 2, 'cake': 4, 'bread': 3};

  prices.forEach((name, price) {
    if (price <= 3) print('$name $price');
  });
}
```

```output
tea 2
bread 3
```

If you know JavaScript or Java, you can already read most of this.

## Path

### Ring 3: First steps

Project: A dice roller on your phone

| Stop | Verdict | Why |
| --- | --- | --- |
| [Introduction to Dart](https://dart.dev/language) | Learn | The language in one page |
| [Variables](https://dart.dev/language/variables) | Learn | And values that may be missing |
| [Loops](https://dart.dev/language/loops) | Learn | Repeating |
| [Branches](https://dart.dev/language/branches) | Learn | Choosing |

### Ring 2: Meet Flutter

Project: A list you can add to

| Stop | Verdict | Why |
| --- | --- | --- |
| [Collections](https://dart.dev/language/collections) | Learn | Lists, sets, maps |
| [Classes](https://dart.dev/language/classes) | Learn | Data and its functions |
| [Your first Flutter app](https://docs.flutter.dev/get-started/codelab) | Learn | The official start |
| [Layouts](https://docs.flutter.dev/ui/layout) | Learn | Rows, columns, boxes |

### Ring 1: Make a real app

Project: A weather app

| Stop | Verdict | Why |
| --- | --- | --- |
| [Async](https://dart.dev/libraries/async/async-await) | Learn | Wait without freezing |
| [Fetch data](https://docs.flutter.dev/cookbook/networking/fetch-data) | Learn | From a real API |
| [Navigation](https://docs.flutter.dev/cookbook/navigation/navigation-basics) | Learn | From one screen to the next |
| [State](https://docs.flutter.dev/data-and-backend/state-mgmt/simple) | Learn | What changes on screen |

### Ring 0: Put it in the stores

Project: The weather app on Android and iPhone

| Stop | Verdict | Why |
| --- | --- | --- |
| [Tests](https://docs.flutter.dev/testing/overview) | Learn | Parts, screens, whole app |
| [Release for Android](https://docs.flutter.dev/deployment/android) | Learn | Step by step |
| [Release for iPhone](https://docs.flutter.dev/deployment/ios) | Learn | You need a Mac here |
| [Performance](https://docs.flutter.dev/perf/best-practices) | Later | Find what makes it stutter |

## What AI gets wrong

- Old Flutter code is everywhere. Before null safety, Dart looked different, so tell AI your version ([source](https://dart.dev/null-safety)).
- Slow work inside build() makes the app stutter, because it can run very often ([source](https://docs.flutter.dev/perf/best-practices)).

Ask today: Here is my Flutter screen. Which widget really changes when I tap? Let me answer before you do.

## How much it is used

- 4.9% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages).
- Number 18 in the [TIOBE index](https://www.tiobe.com/tiobe-index/), December 2026. TIOBE counts search results, not users.

## Free courses

- [Flutter learning pathway](https://docs.flutter.dev/learn/pathway). Official and current
- [Dart track, Exercism](https://exercism.org/tracks/dart). Practice with free mentoring

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Flutter & Dart: The Complete Guide (Udemy)](https://www.udemy.com/course/learn-flutter-dart-to-build-ios-android-apps/) † | 30 hours, updated March 2026 | One-time price, often on sale | [courseduck.com](https://www.courseduck.com/best-mobile-app-development-courses) |
| [The Complete Flutter Development Bootcamp (Udemy)](https://www.udemy.com/course/flutter-bootcamp-with-dart/) † | Slower, for total beginners | One-time price, often on sale | [courseduck.com](https://www.courseduck.com/best-mobile-app-development-courses) |

## Books

- [Flutter in Action, Eric Windmill](https://www.manning.com/books/flutter-in-action). Good ideas, but from 2019. Paid

## YouTube

- [Flutter Course for Beginners – 37-hour Cross Platform App Development Tutorial](https://www.youtube.com/watch?v=VPvVD8t02U8), freeCodeCamp.org. 37 hours, very thorough
- [The Ultimate Flutter Tutorial for Beginners - 2025 Full Course](https://www.youtube.com/watch?v=3kaGC_DrUnw), Flutter Mapp. A 2025 beginner course
- [Dart Programming Tutorial - Full Course](https://www.youtube.com/watch?v=Ej_Pcr4uC2Q), freeCodeCamp.org. Dart alone

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [flutter/samples](https://github.com/flutter/samples) | Official samples | 19k | 2026-12-07 |
| [gskinnerTeam/flutter-wonderous-app](https://github.com/gskinnerTeam/flutter-wonderous-app) | A polished real app to study | 4.5k | 2026-12-15 |
| [Solido/awesome-flutter](https://github.com/Solido/awesome-flutter) | Flutter directory | 62k | 2026-09-03 |
| [yissachar/awesome-dart](https://github.com/yissachar/awesome-dart) | Dart directory | 2.5k | 2026-05-24 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [flutter/flutter](https://github.com/flutter/flutter) | The reason to learn Dart | 182k | 2026-12-29 |
| [flame-engine/flame](https://github.com/flame-engine/flame) | 2D games in Flutter | 11k | 2026-12-28 |
| [rrousselGit/riverpod](https://github.com/rrousselGit/riverpod) | Keeps track of what changes | 7.5k | 2026-12-28 |
| [felangel/bloc](https://github.com/felangel/bloc) | Another way to do that | 12k | 2026-12-24 |
| [flutter/samples](https://github.com/flutter/samples) | Example apps to read | 19k | 2026-12-07 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2011 | Google presents Dart | [wikipedia.org](https://en.wikipedia.org/wiki/Dart_%28programming_language%29) |
| 2013 | Dart 1.0 is released | [wikipedia.org](https://en.wikipedia.org/wiki/Dart_%28programming_language%29) |
| 2018 | Flutter 1.0 gives Dart its reason to exist | [wikipedia.org](https://en.wikipedia.org/wiki/Flutter_%28software%29) |
| 2023 | Dart 3 makes null safety the only way | [wikipedia.org](https://en.wikipedia.org/wiki/Dart_%28programming_language%29) |

## Official sources

- [Dart overview](https://dart.dev/overview)
- [Flutter: learn](https://docs.flutter.dev/learn)

## roadmap.sh

[flutter](https://roadmap.sh/flutter)

† The site blocks automated checks, so open this link by hand before publishing.
