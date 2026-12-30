# Java

### Every day

```java run
void main() {
    List<String> box = new ArrayList<>(List.of("cup", "bell"));
    box.add("key");
    Collections.sort(box);

    Map<String, Integer> cents = new TreeMap<>();
    cents.put("cup", 400);
    cents.put("bell", 2600);

    for (String name : box) {
        int c = cents.getOrDefault(name, 0);
        IO.println("%-5s %6.2f".formatted(name, c / 100.0));
    }
    IO.println(box.stream().filter(n -> n.length() < 4).toList());
}
```

```output
bell   26.00
cup     4.00
key     0.00
[cup, key]
```

| Write | Means |
| --- | --- |
| `a.equals(b)` | Same text or content |
| `Integer.parseInt(s)` | Text to number |
| `7 / 2`, `7 / 2.0` | 3, 3.5 |
| `c ? a : b` | `a` if `c` is true, otherwise `b` |
| `List.of(1, 2)` | A list that can’t change |
| `s -> s.length()` | A lambda: input, arrow, result |
| `try { } catch (X e) { }` | Deal with exception X |

This is the short form of Java 25. Most code wraps it in `public class Main { public static void main(String[] args) { ... } }`, prints with `System.out.println`, and imports `java.util.*`.

### A complete program

```java run
sealed interface Event permits Lent, Broken {}
record Lent(String item, int days) implements Event {}
record Broken(String item) implements Event {}

String line(Event e) {
    return switch (e) {
        case Lent(var item, var days) when days > 90 ->
            item + ": ask the director";
        case Lent(var item, _) -> item + ": lent";
        case Broken(var item) -> item + ": get the glue";
    };
}

Event read(String text) {
    String[] p = text.split(",");
    return p.length == 1 ? new Broken(p[0])
        : new Lent(p[0], Integer.parseInt(p[1]));
}

void main() {
    for (String t : List.of("crown,120", "cup", "bell,two")) {
        try {
            IO.println(line(read(t)));
        } catch (NumberFormatException e) {
            IO.println("Can't read: " + t);
        }
    }
}
```

```output
crown: ask the director
cup: get the glue
Can't read: bell,two
```

### Which one?

| You need | Take |
| --- | --- |
| Data that stays the same | `record` |
| Something that changes and has rules | `class` with `private` fields |
| A fixed set of values | `enum` |
| A promise several types keep | `interface` |

### Three mistakes to avoid

1. **Comparing text with `==`.** It asks for the same object, and works by luck. Use `equals`.
2. **An empty `catch`.** The error happened and nobody will know. Catch the narrow type, and do something with it.
3. **Removing from a list inside a `for`.** Use `removeIf`.
