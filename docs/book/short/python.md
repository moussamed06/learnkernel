# Python

### Every day

```python
name = "Sara"                    # text
price, count = 2.5, 3            # two variables at once
print(f"{name} pays {price * count:.2f}")
age = int(input("Age? "))        # input is always text

items = ["tea", "cake"]          # list: in order
items.append("soup")
items[0], items[-1], items[1:]   # first, last, the rest
prices = {"tea": 2.5}            # dictionary: look up by key
prices.get("juice", 0)           # 0 if it isn't there
seen = {"tea", "cake"}           # set: no doubles
big = [p for p in prices.values() if p > 2]
```

```python
if age < 12:
    print("free")
elif age >= 65:
    print("half price")
else:
    print("full price")

for number, item in enumerate(items, start=1):
    print(number, item)
```

Four spaces show what belongs to the line above. `range(5)` counts from 0 to 4. `break` leaves a loop and `continue` goes to the next round.

| Need | Write |
| --- | --- |
| Cut and glue text | `s.split(",")`, `" ".join(words)` |
| Clean text | `s.strip().lower()` |
| Sort by something | `sorted(x, key=lambda v: v[1])` |
| Read a file | `Path("a.txt").read_text(encoding="utf-8")` |
| Read JSON | `json.loads(text)` |
| Borrow code | `import math`, `from pathlib import Path` |

### A complete program

It reads what each person spent, skips lines it can’t use, and prints totals.

```text file=spent.csv
name,amount
Sara,12.50
Omar,8
Sara,lots
Omar,3.25
```

```python run
import csv

def totals(path):
    """Return {name: total} and the numbers of the bad lines."""
    result, bad = {}, []
    with open(path, encoding="utf-8", newline="") as file:
        for number, row in enumerate(csv.DictReader(file), start=2):
            try:
                amount = float(row["amount"])
            except ValueError:
                bad.append(number)
                continue
            name = row["name"]
            result[name] = result.get(name, 0) + amount
    return result, bad

if __name__ == "__main__":
    spent, bad = totals("spent.csv")
    for name, amount in sorted(spent.items()):
        print(f"{name:<6}{amount:>7.2f}")
    print("Can't read lines:", bad)
```

```output
Omar    11.25
Sara    12.50
Can't read lines: [4]
```

### Three mistakes to avoid

**A list as a default value.** `def add(item, items=[])` makes one list and shares it between all calls. Write `items=None` and create the list inside.

**A bare `except:`.** It hides your own typing mistakes too. Name the error you expect, such as `except ValueError:`, and put only the risky line under `try`.

**Installing without an environment.** Run `python3 -m venv .venv` in each project, activate it with `source .venv/bin/activate` (Windows: `.venv\Scripts\activate`), and only then use `python -m pip install`. Look up a package on pypi.org first, because AI tools sometimes invent names.

When a program stops, read the last line of the error first. It names the problem, and the lines above it show where.
