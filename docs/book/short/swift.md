# Swift

### Every day

```swift run
struct Session {
    let piece: String
    var minutes: Int
}

func best(_ log: [Session]) -> Session? {
    log.max { $0.minutes < $1.minutes }
}

var log = [Session(piece: "waltz", minutes: 25)]
log.append(Session(piece: "scales", minutes: 10))
log[1].minutes += 5

for s in log where s.minutes > 10 {
    print("\(s.piece): \(s.minutes) min")
}
if let top = best(log) { print("Best: \(top.piece)") }
print(log.map(\.minutes).reduce(0, +))
```

```output
waltz: 25 min
scales: 15 min
Best: waltz
40
```

| Write | Means |
| --- | --- |
| `let`, `var` | Fixed, can change |
| `x?`, `x ?? 0` | May be missing, this instead of nothing |
| `guard let x else { return }` | Leave if it’s missing |
| `1...6`, `0..<6` | With the 6, without it |
| `d["a", default: 0] += 1` | Count in a dictionary |
| `try`, `await` | May fail, may take a while |

### Which one?

| Type | When |
| --- | --- |
| `struct` | Nearly always. It’s copied |
| `enum` | Exactly one of several cases |
| `class` | One shared thing |
| `actor` | Shared between tasks |

### A complete program

```swift run in="25|lots|-5|40|done"
enum InputError: Error { case notANumber(String), negative }

func minutes(from text: String) throws -> Int {
    guard let n = Int(text) else {
        throw InputError.notANumber(text)
    }
    guard n >= 0 else { throw InputError.negative }
    return n
}

var total = 0
while let line = readLine(), line != "done" {
    do {
        total += try minutes(from: line)
    } catch InputError.notANumber(let text) {
        print("\(text) is not a number")
    } catch {
        print("Problem: \(error)")
    }
}
print("\(total / 60) h \(total % 60) min")
```

```output
lots is not a number
Problem: negative
1 h 5 min
```

Run a file with `swift file.swift`. SwiftUI and the iPhone need a Mac with Xcode.

### Three mistakes to avoid

1. **`!` to silence the compiler.** An empty value then stops the program. Use `if let`, `guard let` or `??`.
2. **`array[i]` without a check.** Past the end, the program stops, and `catch` can’t help. Loop over the values, or use `first` and `last`.
3. **Expecting an order.** Dictionaries and sets have none. Sort before you show them.
