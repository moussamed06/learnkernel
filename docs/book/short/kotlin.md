# Kotlin

### Every day

```kotlin run
fun price(people: Int, hours: Int = 2) = people * hours * 1.5

fun main() {
    val games = mutableListOf("Moths", "Harbour")
    games += "Go"
    val minutes = mapOf("Moths" to 25, "Harbour" to 90)

    for (game in games.sorted()) {
        println("$game: ${minutes[game] ?: "unknown"}")
    }
    println(games.filter { it.length > 2 }.map { it.uppercase() })
    println("%.2f".format(price(people = 5)))
}
```

```output
Go: unknown
Harbour: 90
Moths: 25
[MOTHS, HARBOUR]
15.00
```

| Write | Means |
| --- | --- |
| `val`, `var` | Fixed, may change |
| `String?` | A text or `null` |
| `x?.length`, `x ?: 0` | Only if there, otherwise 0 |
| `s.toIntOrNull()` | Number, or `null` |
| `1..5`, `0..<5` | With the end, without it |
| `7 / 2`, `7 / 2.0` | 3, 3.5 |
| `{ it * 2 }` | A lambda; `it` is the input |

### A complete program

```kotlin run
import kotlinx.coroutines.*

sealed interface Reply {
    data class Price(val shop: String, val euros: Int) : Reply
    data class Failed(val shop: String) : Reply
}

suspend fun ask(shop: String): Reply {
    delay(50)
    if (shop == "Attic") return Reply.Failed(shop)
    return Reply.Price(shop, 20 + shop.length)
}

fun main() = runBlocking {
    val shops = listOf("Pawn Shop", "Attic", "Meeple & Co")
    val replies = shops.map { async { ask(it) } }.awaitAll()

    for (r in replies) {
        println(when (r) {
            is Reply.Price -> "${r.shop}: ${r.euros}"
            is Reply.Failed -> "${r.shop}: no answer"
        })
    }
    val best = replies.filterIsInstance<Reply.Price>()
        .minByOrNull { it.euros }
    println("Buy at ${best?.shop ?: "nobody"}")
}
```

```output
Pawn Shop: 29
Attic: no answer
Meeple & Co: 31
Buy at Pawn Shop
```

`async` asks all three shops at the same time. It needs the library `kotlinx-coroutines-core`.

### In an Android app

| Word | For |
| --- | --- |
| `@Composable` | A function that describes a piece of screen |
| `remember { mutableStateOf(0) }` | A value the screen follows |
| `ViewModel` | Holds the state, survives turning the phone |
| Room | A database on the phone |

### Three mistakes to avoid

1. **Silencing `null` with `!!`.** It crashes in front of the user. Decide with `?:` what they should see.
2. **`else` in a `when` over a sealed type.** The compiler can’t tell you any more that you forgot a kind.
3. **Blocking the screen.** No `Thread.sleep` and no slow work on the main thread. Use a `suspend` function.
