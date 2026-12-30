# C#

### Every day

```csharp run
List<string> rooms = ["Cellar", "Library"];
rooms.Add("Attic");
Dictionary<string, int> best = new() { ["Cellar"] = 35 };

foreach (string room in rooms.Order())
{
    string time = best.TryGetValue(room, out int m)
        ? $"{m} min" : "no time yet";
    Console.WriteLine($"{room,-8} {time}");
}
Console.WriteLine($"{Price(5):F2}");

decimal Price(int players) => players * (players >= 5 ? 20m : 22.5m);
```

```output
Attic    no time yet
Cellar   35 min
Library  no time yet
100.00
```

| Write | Means |
| --- | --- |
| `var x = 5;` | Type from the value |
| `7 / 2`, `7 / 2.0` | 3, 3.5 |
| `int.TryParse(s, out int n)` | Is it a number? |
| `string?`, `x ?? "none"` | May be missing, otherwise this |
| `x?.Length` | Only if there |
| `m => m * 2` | A lambda: input, arrow, result |
| `list[^1]` | The last one |

### A complete program

```csharp run
List<Play> plays =
[
    new("Cellar", 47), new("Attic", 58), new("Cellar", 35)
];

var rooms = plays.GroupBy(p => p.Room)
    .Select(g => (Room: g.Key, Best: g.Min(p => p.Minutes)))
    .OrderBy(r => r.Best);

foreach (var (room, minutes) in rooms)
{
    Console.WriteLine($"{room}: {minutes}, {Prize(minutes)}");
}

try
{
    Console.WriteLine(await Ask("Lockwood"));
}
catch (InvalidOperationException e)
{
    Console.WriteLine($"No lock today: {e.Message}");
}

string Prize(int minutes) => minutes switch
{
    < 45 => "a photo",
    <= 60 => "a handshake",
    _ => "a key"
};

async Task<int> Ask(string shop)
{
    await Task.Delay(20);
    throw new InvalidOperationException($"{shop} is closed");
}

record Play(string Room, int Minutes);
```

```output
Cellar: 35, a photo
Attic: 58, a handshake
No lock today: Lockwood is closed
```

Save it as `keys.cs` and type `dotnet run keys.cs`. That works from .NET 10 on.

### In Unity

| Word | For |
| --- | --- |
| `Start` | Once, at the beginning |
| `Update` | Every picture, so keep it short |
| `Time.deltaTime` | Seconds since the last picture |
| `[SerializeField]` | Change a value in the editor |

### Three mistakes to avoid

1. **Silencing a `null` warning with `!`.** The crash still comes. Use `??` or ask first.
2. **`async void`.** Nobody can wait for it or catch its errors. Return a `Task`.
3. **`double` for money.** 0.1 + 0.2 isn’t 0.3. Use `decimal`, with an `m`.
