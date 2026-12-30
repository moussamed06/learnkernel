# R

### Columns, not loops

```r run
kg <- c(oak = 31.2, brook = 28.4, wall = NA, gate = 35.1)
kg[1:2]
kg[!is.na(kg) & kg > 30]
mean(kg, na.rm = TRUE)
round(kg * 2.2, 1)
```

```output
  oak brook
 31.2  28.4
 oak gate
31.2 35.1
[1] 31.56667
  oak brook  wall  gate
 68.6  62.5    NA  77.2
```

| Write | Get |
| --- | --- |
| `x[2]`, `x[-1]`, `x[x > 3]` | One, all but one, those that fit |
| `sum(x > 3)`, `mean(x > 3)` | How many, what share |
| `seq(0, 1, by = 0.1)`, `1:10` | Rows of numbers |
| `paste("a", 1)`, `sprintf("%.1f", x)` | Text from values |
| `is.na(x)` | Gaps. Never `x == NA` |

### Tables

| For | Write |
| --- | --- |
| Read, look | `d <- read.csv("f.csv")`, `str(d)` |
| Some rows, some columns | `d[d$kg > 30, c("hive", "kg")]` |
| New column | `d$g <- d$kg * 1000` |
| Sort | `d[order(-d$kg), ]` |
| By group | `aggregate(kg ~ place, d, mean)` |
| Join, keep all of a | `merge(a, b, by = "id", all.x = TRUE)` |
| Chart | `plot(x, y)`, `hist(x)`, `boxplot(kg ~ place, d)` |

### A complete script

```text file=honey.csv
hive,place,kg
oak,shade,27
brook,shade,22
wall,sun,38
gate,sun,36
barn,sun,?
```

```r run
d <- read.csv("honey.csv", na.strings = "?")
cat("missing:", sum(is.na(d$kg)), "\n")
d <- na.omit(d)
stopifnot(d$kg > 0, d$kg < 100)

aggregate(kg ~ place, data = d, FUN = mean)
best <- d[which.max(d$kg), ]
cat("best:", best$hive, best$kg, "kg\n")
```

```output
missing: 1
  place   kg
1 shade 24.5
2   sun 37.0
best: wall 38 kg
```

### Three mistakes to avoid

1. **Forgetting the comma.** `d[d$kg > 30, ]` chooses rows. Without the comma, R chooses columns.
2. **Letting R repeat a short vector.** `1:6 + 1:2` runs without a word. Compare `length()` first.
3. **Trying tests until one says “significant”.** In twenty tries on noise, expect about one. Choose the question before you see the numbers.
