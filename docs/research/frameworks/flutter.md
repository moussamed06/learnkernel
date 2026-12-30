# Flutter

Build phone, web and desktop apps from one set of code.

Last checked: 2026-12-29

## What it is

Flutter is Google's toolkit for building app screens, using a language called Dart. You build a screen by putting small pieces called widgets inside each other. When your data changes, you tell Flutter and it redraws what needs to change. The same code can run on phones, the web and computers.

**Good for:** Apps that should look and behave much the same on Android and iPhone, made by one small team. It also suits apps with custom looking screens.

**Not for:** For a website that is mostly text and should be found by search engines, use HTML or a web framework. For an app that lives on one platform and leans on its newest features, use Kotlin for Android or Swift for iPhone.

**Before you start:** Know basic programming, such as variables, functions, lists and classes, which you can also learn through Dart.

## The same small program

```dart
import 'package:material_ui/material_ui.dart';

const prices = {'tea': 2, 'cake': 4, 'bread': 3};

void main() {
  final cheap = prices.entries.where((e) => e.value <= 3);

  runApp(
    MaterialApp(
      home: Scaffold(
        body: Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              for (final e in cheap) Text('${e.key} ${e.value}'),
            ],
          ),
        ),
      ),
    ),
  );
}
```

```output
tea 2
bread 3
```

The screen is widgets inside widgets, and a plain for loop chooses which lines to add.

Tested: yes: Flutter 3.50.4 (Dart 3.14.4) with material_ui; flutter analyze found no issues and a widget test read tea 2 and bread 3. Not run on a phone or emulator

## Path

### Ring 3: First screen

Project: A card with your name, a line about you and an icon

| Stop | Verdict | Why |
| --- | --- | --- |
| [Install and first app](https://docs.flutter.dev/get-started/quick) | Learn | Get something running before reading theory |
| [Dart basics](https://dart.dev/language) | Learn | The language every Flutter screen is written in |
| [Widgets](https://docs.flutter.dev/ui/widgets-intro) | Learn | Everything you see is built from these |
| [Layouts](https://docs.flutter.dev/ui/layout) | Learn | Put things in rows, columns and boxes |

### Ring 2: Make it respond

Project: A to-do list where you add, tick and remove items

| Stop | Verdict | Why |
| --- | --- | --- |
| [Taps and state](https://docs.flutter.dev/ui/interactivity) | Learn | Make the screen change when someone taps |
| [Lists](https://docs.flutter.dev/cookbook/lists/long-lists) | Learn | Show many items and scroll through them |
| [Forms](https://docs.flutter.dev/cookbook/forms/validation) | Learn | Read and check what people type |
| [Moving between screens](https://docs.flutter.dev/cookbook/navigation/navigation-basics) | Learn | Open a new screen and come back |
| [Themes](https://docs.flutter.dev/cookbook/design/themes) | Learn | Set colours and fonts in one place |

### Ring 1: Build a real app

Project: A weather app that fetches data and remembers your city

| Stop | Verdict | Why |
| --- | --- | --- |
| [Async and await](https://dart.dev/libraries/async/async-await) | Learn | Wait for slow things without freezing the app |
| [Fetching data](https://docs.flutter.dev/cookbook/networking/fetch-data) | Learn | Get information from the internet |
| [JSON](https://docs.flutter.dev/data-and-backend/serialization/json) | Learn | Turn server answers into Dart objects |
| [Managing state](https://docs.flutter.dev/data-and-backend/state-mgmt/intro) | Learn | Share data between screens without a mess |
| [Saving on the device](https://docs.flutter.dev/cookbook/persistence/key-value) | Learn | Keep settings after the app closes |

### Ring 0: Ready for work

Project: Add tests to the weather app and build a release version

| Stop | Verdict | Why |
| --- | --- | --- |
| [Widget tests](https://docs.flutter.dev/cookbook/testing/widget/introduction) | Learn | Check screens still work after changes |
| [App architecture](https://docs.flutter.dev/app-architecture/guide) | Learn | Keep a growing app easy to change |
| [DevTools](https://docs.flutter.dev/tools/devtools) | Learn | Find slow or broken parts of your app |
| [Releasing on Android](https://docs.flutter.dev/deployment/android) | Learn | Turn your project into an app people install |

## What AI gets wrong

- AI may import package:flutter/material.dart, which is now deprecated. Ask for the material_ui package and Flutter 3.50 code ([source](https://docs.flutter.dev/release/breaking-changes/material-ui-and-cupertino-ui)).
- AI may write withOpacity() for see-through colours. Ask for withValues(alpha: ...) instead ([source](https://docs.flutter.dev/release/breaking-changes/wide-gamut-framework)).
- AI may use WillPopScope to handle the back button. Ask for PopScope ([source](https://docs.flutter.dev/release/breaking-changes/android-predictive-back)).

Ask today: Explain this widget tree line by line, then let me change one thing myself and check my answer.

## How much it is used

- The Flutter team reports over one million Flutter apps published on Google Play. ([source](https://flutter.dev/blog/whats-new-in-flutter-3-50))

## Free courses

- [Flutter learning pathway, Flutter team](https://docs.flutter.dev/learn/pathway). Official path with Dart and Flutter tutorials in order
- [Flutter documentation](https://docs.flutter.dev/). Guides and recipes for almost every task
- [Dart language tour, Dart team](https://dart.dev/language). Learn the language with short examples
- [Your first Flutter app, Google Codelabs](https://codelabs.developers.google.com/codelabs/flutter-codelab-first). Build a small app step by step

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Flutter Foundations, Code with Andrea](https://codewithandrea.com/courses/flutter-foundations) | Builds one larger app, updated April 2025, before material_ui | $59 for the shorter pack, $99 complete | [codewithandrea.com](https://codewithandrea.com/courses/flutter-foundations) |

## Books

- [Flutter for Beginners (4th edition), Thomas Bailey and Alessandro Biessek](https://www.packtpub.com/en-us/product/flutter-for-beginners-9781805803645) †. A 2026 book that starts from zero. Paid
- [Flutter Apprentice, Kodeco](https://www.kodeco.com/books/flutter-apprentice/v2.0). Project based book, check its Flutter version first. Paid

## YouTube

- [Welcome to the Dart and Flutter tutorial!](https://www.youtube.com/watch?v=2kjp9yAKpT4), Flutter. The official short welcome to Dart and Flutter
- [First steps with Flutter](https://www.youtube.com/watch?v=sE1M2EayFes), Flutter. Official first steps, from setup to first app
- [The Ultimate Flutter Tutorial for Beginners - 2025 Full Course](https://www.youtube.com/watch?v=3kaGC_DrUnw), Flutter Mapp. Long beginner course from 2025, imports differ slightly now
- [Flutter Beginner Tutorial 2026: Build Your First App (Setup + Modern Best Practices) 🚀](https://www.youtube.com/watch?v=96SavUZS-48), Tech With Sam. Short 2026 setup and first app walkthrough

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [flutter/samples](https://github.com/flutter/samples) | Official example apps to read and run | 19k | 2026-12-07 |
| [flutter/codelabs](https://github.com/flutter/codelabs) | Code behind the official step by step lessons | 2.1k | 2026-12-24 |
| [brianegan/flutter_architecture_samples](https://github.com/brianegan/flutter_architecture_samples) | One to-do app built in several styles | 8.9k | 2025-11-06 |
| [Solido/awesome-flutter](https://github.com/Solido/awesome-flutter) | A long list of packages and guides | 62k | 2026-09-03 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [flutter/flutter](https://github.com/flutter/flutter) | The framework itself | 182k | 2026-12-29 |
| [flutter/packages](https://github.com/flutter/packages) | Official add-ons, including routing with go_router | 5.4k | 2026-12-26 |
| [rrousselGit/riverpod](https://github.com/rrousselGit/riverpod) | A popular way to manage shared data | 7.5k | 2026-12-28 |
| [felangel/bloc](https://github.com/felangel/bloc) | Another common way to manage state | 12k | 2026-12-24 |
| [cfug/dio](https://github.com/cfug/dio) | Talk to servers with more features | 13k | 2026-12-28 |
| [simolus3/drift](https://github.com/simolus3/drift) | Store data in a local database | 3.3k | 2026-12-28 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2015 | An early version called Sky was shown at the Dart developer summit | [wikipedia.org](https://en.wikipedia.org/wiki/Flutter_%28software%29) |
| 2017 | The first alpha release came out | [wikipedia.org](https://en.wikipedia.org/wiki/Flutter_%28software%29) |
| 2018 | Flutter 1.0, the first stable release, arrived | [developers.googleblog.com](https://developers.googleblog.com/2018/12/flutter-10-googles-portable-ui-toolkit.html) |
| 2021 | Flutter 2 added the web and desktop to the plan | [developers.googleblog.com](https://developers.googleblog.com/2021/03/announcing-flutter-2.html) |
| 2022 | Flutter 3 made macOS and Linux apps stable | [flutter.dev](https://flutter.dev/blog/introducing-flutter-3) |
| 2023 | Dart 3 made null safety apply to all code | [dart.dev](https://dart.dev/blog/announcing-dart-3) |
| 2026 | Flutter 3.50 moved Material and Cupertino designs into separate packages | [docs.flutter.dev](https://docs.flutter.dev/release/breaking-changes/material-ui-and-cupertino-ui) |

## Official sources

- [Flutter documentation](https://docs.flutter.dev/). The official guides
- [Flutter release notes](https://docs.flutter.dev/release/release-notes). See what each version changed
- [Breaking changes](https://docs.flutter.dev/release/breaking-changes). Check when old code stops working
- [Dart documentation](https://dart.dev/language). The official language guide

† The site blocks automated checks, so open this link by hand before publishing.
