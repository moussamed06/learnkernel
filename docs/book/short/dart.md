# Dart

### Every day

```dart run
import 'dart:math';

int price({required int hours, bool child = false}) =>
    min(hours, 5) * (child ? 200 : 400);

void main() {
  final free = ['Gull', 'Tern', 'Heron'];
  final km = {'Gull': 120, 'Tern': 85};

  for (final bike in free) {
    print('$bike: ${km[bike] ?? 'new'}');
  }
  print(free.where((b) => b.length > 4).toList());
  print(price(hours: 3, child: true));
}
```

```output
Gull: 120
Tern: 85
Heron: new
[Heron]
600
```

| Write | Means |
| --- | --- |
| `var`, `final`, `const` | May change, set once, known in advance |
| `String?`, `a ?? b`, `a?.x` | May be missing, otherwise b, only if there |
| `7 ~/ 2`, `7 % 2` | Whole division, the rest |
| `int.tryParse(s)` | A number, or `null` |
| `await f()` | Wait for a future, in an `async` function |
| `on X catch (e)` | Catch one kind of error |

### A complete program

```dart run
sealed class Event {}
class Hired(final String bike, final String who) extends Event;
class Returned(final String bike, final int km) extends Event;

String line(Event e) => switch (e) {
      Hired(:final bike, :final who) => '$who took $bike',
      Returned(:final bike, km: > 50) => '$bike: check the tyres',
      Returned(:final bike) => '$bike is back',
    };

Future<List<Event>> load() async {
  await Future.delayed(Duration(milliseconds: 20));
  return [Hired('Gull', 'Anna'), Returned('Gull', 72)];
}

void main() async {
  for (final event in await load()) {
    print(line(event));
  }
}
```

```output
Anna took Gull
Gull: check the tyres
```

The fields behind the class name need Dart 3.13.

### In Flutter

| Widget | For |
| --- | --- |
| `StatelessWidget` | A piece of screen that only shows |
| `StatefulWidget`, `setState` | One that changes |
| `Column`, `Row`, `Expanded` | Below, beside, take the rest |
| `ListView.builder` | Long lists |

### Three mistakes to avoid

1. **Silencing `null` with `!`.** It stops the app when you are wrong. Ask with `if`, or give another value with `??`.
2. **Forgetting `await`.** You get `Instance of 'Future<int>'` and not the number.
3. **Slow work in `build`.** It can run many times a second. Load data in `initState`.
