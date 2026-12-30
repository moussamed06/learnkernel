# Statistics and chance

| Word | Meaning | Python |
| --- | --- | --- |
| Mean | Add up, divide. One huge value pulls it away | `mean(values)` |
| Median | The one in the middle. Stays calm | `median(values)` |
| Standard deviation | How far a normal value is from the mean | `stdev(values)` |
| Correlation | Do two lists move together, −1 to 1 | `correlation(a, b)` |

These four are in the module `statistics`.

```python run
import random
random.seed(1)

games = 100_000
wins = sum(random.randint(1, 6) + random.randint(1, 6) == 7
           for _ in range(games))
print(f"two dice make 7: {wins / games:.1%}")
```

```output
two dice make 7: 16.6%
```

- When you don’t know the formula, play it a hundred thousand times and count.
- “And” multiplies the chances. “At least one” is 1 minus the chance of none.
- Moving together isn’t causing. Look for a third thing.
- A percentage needs its whole. Per what?
- Small groups give wild results, good and bad.
- A positive test for a rare thing is often wrong. Count 10,000 imaginary people.
- Ask who is missing from the numbers.
