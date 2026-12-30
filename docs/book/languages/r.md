# R

## Your first questions

You keep three beehives at the end of the garden. Each stands on a scale, because a hive that loses weight in spring may be a hive that is starving. This morning you wrote down three numbers.

```r run
weights <- c(31.2, 28.4, 35.1)
mean(weights)
weights < 30
```

```output
[1] 31.56667
[1] FALSE  TRUE FALSE
```

`c()` puts values together, and `<-` stores them under a name. `mean()` gives their average. The last line asks about all three hives at once: are you below 30 kilos? The answer is yes for the second one.

Look at what is missing. There was no instruction to go through the hives one by one. In R you talk to a whole column of numbers, and that is the main habit to learn.

### Get R

Go to cran.r-project.org and install R for your system. It comes with a plain window where you can type. Most people add RStudio, a free editor made for R, from posit.co. It shows your script, your results, your charts and your data in four panes. The examples here ran on R 4.3. A few signs need at least 4.2.

At the bottom left is the **console**. It shows a `>` and waits. Type `2 + 3`, press Enter, and it answers:

```r run
2 + 3
```

```output
[1] 5
```

The `[1]` in front says that the first value on this line is value number 1. With a long answer it helps you count:

```r run
options(width = 60)
101:125
```

```output
 [1] 101 102 103 104 105 106 107 108 109 110 111 112 113 114
[15] 115 116 117 118 119 120 121 122 123 124 125
```

The first line sets how wide the answers may be, to fit this page. `101:125` is all the whole numbers from 101 to 125. The second line starts with a number in square brackets too, and that tells you which value comes first there.

### Keep it in a script

The console forgets. Anything worth doing twice belongs in a **script**, a file that ends in `.R`. In RStudio, choose File, New File, R Script. Put the cursor on a line and press Ctrl+Enter (Cmd+Enter on a Mac) to run that line and move to the next.

You can also run a whole file from a terminal:

```console
Rscript hives.R
```

One difference will catch you. In the console, a value on a line of its own is shown. Inside a loop or a function it isn’t, and you have to ask for it with `print()`:

```r run
# Weights from Monday, in kilos
weights <- c(31.2, 28.4, 35.1)
print(max(weights))
cat("Heaviest hive:", max(weights), "kg\n")
```

```output
[1] 35.1
Heaviest hive: 35.1 kg
```

`print()` shows a value the way the console does. `cat()` shows plain text, with no `[1]`, and it needs `\n` to end the line. A `#` starts a comment.

### Names

A name can contain letters, digits, dots and underscores, and it starts with a letter. Capitals count, so `Weights` is not `weights`:

```r run fail
weights <- c(31.2, 28.4, 35.1)
mean(Weights)
```

```output
Error: object 'Weights' not found
Execution halted
```

`object 'Weights' not found` is the message you will see most often in R. An **object** is anything with a name. Check the spelling first. If that is right, you probably never ran the line that creates it.

`=` works in place of `<-`, and you will see both. This book uses `<-` to store a value and keeps `=` for the arguments of functions, as most R code does.

### Ask R about R

```r run
round(28.4567, digits = 1)
args(round)
```

```output
[1] 28.5
function (x, digits = 0)
NULL
```

`round()` takes the number and how many digits to keep. An exact half goes to the even digit, so `round(2.5)` is 2. The names of the arguments are shown by `args()`. For the full help page, type `?round` in the console. Scroll to the bottom first, because the examples are there and they are worth more than the rest.

### Practice

1. What does this print? `x <- 5; x * 2; x`
2. Repair this: `Mean(c(12, 15, 11)`
3. The hives weighed 31.2, 28.4 and 35.1 kilos. An empty hive weighs 21 kilos. Show how much bees, honey and wax weigh in each.
4. Find the difference between the heaviest and the lightest hive.
5. Look at `?rev`, then print the numbers from 10 down to 1 in two different ways.

## Vectors: a whole column at once

A week of weights from one hive. Did it gain or lose, and on which day did most happen?

```r run
kg <- c(28.4, 28.1, 28.9, 30.2, 31.0, 30.8, 31.5)
change <- diff(kg)
change
which.max(change)
```

```output
[1] -0.3  0.8  1.3  0.8 -0.2  0.7
[1] 3
```

`diff()` subtracts each value from the next one. The largest gain is number 3 in that list, so it happened between day 3 and day 4. Perhaps the lime trees opened.

`kg` is a **vector**, a row of values of the same kind. Even a single number is a vector in R, with a length of one.

### Arithmetic on all of it

```r run
kg <- c(28.4, 28.1, 28.9)
kg * 1000
kg + c(0.1, 0.2, 0.3)
sum(kg)
length(kg)
```

```output
[1] 28400 28100 28900
[1] 28.5 28.3 29.2
[1] 85.4
[1] 3
```

With a single number, R uses it for every value. With two vectors of the same length, it works in pairs, first with first and second with second.

What if the lengths don’t match?

```r run
c(1, 2, 3, 4, 5, 6) + c(10, 20)
```

```output
[1] 11 22 13 24 15 26
```

R repeats the short one: 10, 20, 10, 20, 10, 20. This is called **recycling**. It says nothing when the short length fits into the long one, and gives only a warning when it doesn’t. If a result looks odd, compare `length()` of both sides first.

### Pick values out

Square brackets choose. Counting starts at 1.

```r run
kg <- c(28.4, 28.1, 28.9, 30.2, 31.0, 30.8, 31.5)
kg[1]
kg[2:4]
kg[c(1, 7)]
kg[-1]
kg[kg > 30]
```

```output
[1] 28.4
[1] 28.1 28.9 30.2
[1] 28.4 31.5
[1] 28.1 28.9 30.2 31.0 30.8 31.5
[1] 30.2 31.0 30.8 31.5
```

`kg[-1]` is everything except the first value. (In Python, a minus counts from the end. Here it leaves out.) The last line is the one to remember. `kg > 30` gives seven answers, TRUE or FALSE, and the brackets keep the places where the answer is TRUE.

You can combine questions with `&` for and, `|` for or, and `!` for not:

```r run
kg <- c(28.4, 28.1, 28.9, 30.2, 31.0, 30.8, 31.5)
kg[kg > 28.2 & kg < 31]
sum(kg > 30)
mean(kg > 30)
which(kg > 30)
```

```output
[1] 28.4 28.9 30.2 30.8
[1] 4
[1] 0.5714286
[1] 4 5 6 7
```

TRUE counts as 1 and FALSE as 0. So `sum()` of a question says how many, and `mean()` says what share. `which()` gives the places.

### Give the values names

```r run
kg <- c(oak = 31.2, brook = 28.4, wall = 35.1)
kg["brook"]
names(kg)[kg > 30]
sort(kg, decreasing = TRUE)
```

```output
brook
 28.4
[1] "oak"  "wall"
 wall   oak brook
 35.1  31.2  28.4
```

Now an answer says which hive it means. The names travel with the values, also through `sort()`.

### Make a vector without typing it

```r run
seq(0, 1, by = 0.25)
rep(c("oak", "wall"), times = 2)
rep(c("oak", "wall"), each = 2)
paste("hive", 1:3)
paste0("H", 1:3, collapse = "+")
```

```output
[1] 0.00 0.25 0.50 0.75 1.00
[1] "oak"  "wall" "oak"  "wall"
[1] "oak"  "oak"  "wall" "wall"
[1] "hive 1" "hive 2" "hive 3"
[1] "H1+H2+H3"
```

`paste()` joins text, with a space in between, and `paste0()` without. Both work on whole vectors, like nearly everything else. `collapse` turns the result into a single piece of text.

### One kind only

```r run
c(28.4, "no reading", 31)
class(c(28.4, 31))
class(c(28.4, "no reading", 31))
as.numeric(c("28.4", "no reading", "31"))
```

```output
[1] "28.4"       "no reading" "31"
[1] "numeric"
[1] "character"
[1] 28.4   NA 31.0
Warning message:
NAs introduced by coercion
```

A vector holds one type. Add a single word to your numbers and all of them become text, with quotes round them. You can’t calculate with that. `as.numeric()` turns them back, and puts `NA` where it can’t.

`NA` means **not available**. A scale was broken, somebody was on holiday. R is strict about it:

```r run
kg <- c(28.4, NA, 28.9, 30.2)
mean(kg)
mean(kg, na.rm = TRUE)
kg == NA
is.na(kg)
```

```output
[1] NA
[1] 29.16667
[1] NA NA NA NA
[1] FALSE  TRUE FALSE FALSE
```

If one value is unknown, the average is unknown, and R says so. `na.rm = TRUE` means “remove the missing ones first”. Decide that yourself each time, because it is a claim: the missing days were ordinary days.

The third line is a classic. Is an unknown value equal to an unknown value? Unknown. Use `is.na()` to find the gaps.

### Practice

1. What does `c(5, 10, 15)[c(TRUE, FALSE, TRUE)]` give?
2. A week of rain in millimetres: `c(0, 4, 12, 0, 1, 0, 7)`. On how many days did it rain, and which days were they?
3. How much rain fell per rainy day, on average?
4. Someone wrote `kg[kg = 30]` to find the hives that weigh exactly 30. What went wrong?
5. Make the names `week-01` to `week-05` without typing them out. (Try `sprintf("%02d", 1:5)` first.)
6. With `kg <- c(28.4, NA, 31)`, replace the missing value with the average of the others.

## Data frames

One vector per hive is fine for a day. A year of notes is a table.

```r run
hives <- data.frame(
  name  = c("oak", "brook", "wall", "gate"),
  kg    = c(31.2, 28.4, 35.1, 26.9),
  frames = c(8, 6, 10, 5),
  queen = c(2025, 2024, 2025, 2023)
)
hives
```

```output
   name   kg frames queen
1   oak 31.2      8  2025
2 brook 28.4      6  2024
3  wall 35.1     10  2025
4  gate 26.9      5  2023
```

A **data frame** is a table made of vectors standing next to each other. All columns have the same length. Each column holds one type. The numbers on the left are the names of the rows, and R made them up. (`queen` is the year she was born. Beekeepers mark it on her back with a dot of paint.)

Before anything else, look at what you have:

```r run
hives <- data.frame(
  name = c("oak", "brook", "wall", "gate"),
  kg   = c(31.2, 28.4, 35.1, 26.9)
)
str(hives)
nrow(hives)
summary(hives$kg)
```

```output
'data.frame':	4 obs. of  2 variables:
 $ name: chr  "oak" "brook" "wall" "gate"
 $ kg  : num  31.2 28.4 35.1 26.9
[1] 4
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max.
  26.90   28.02   29.80   30.40   32.17   35.10
```

`str()` shows the structure, one line per column: `chr` is text and `num` is numbers. Run it on every table you receive. Sooner or later, a column of numbers will turn out to be text. `head(hives)` shows the first six rows, which you want when there are ten thousand.

### Columns

`$` takes one column out, and it is an ordinary vector. Everything from the last chapter works on it.

```r run
hives <- data.frame(
  name = c("oak", "brook", "wall", "gate"),
  kg   = c(31.2, 28.4, 35.1, 26.9)
)
mean(hives$kg)
hives$honey <- hives$kg - 21
hives$light <- hives$honey < 8
hives
```

```output
[1] 30.4
   name   kg honey light
1   oak 31.2  10.2 FALSE
2 brook 28.4   7.4  TRUE
3  wall 35.1  14.1 FALSE
4  gate 26.9   5.9  TRUE
```

Assigning to a column that isn’t there creates it. The whole column is calculated at once.

### Rows and columns together

In `table[rows, columns]`, what stands before the comma chooses rows and what comes after it chooses columns. Leave a side empty to keep all of it.

```r run
hives <- data.frame(
  name = c("oak", "brook", "wall", "gate"),
  kg   = c(31.2, 28.4, 35.1, 26.9),
  queen = c(2025, 2024, 2025, 2023)
)
hives[2, ]
hives[hives$kg > 30, c("name", "kg")]
subset(hives, queen < 2025, select = c(name, queen))
```

```output
   name   kg queen
2 brook 28.4  2024
  name   kg
1  oak 31.2
3 wall 35.1
   name queen
2 brook  2024
4  gate  2023
```

`subset()` does the same with less typing. Inside it, you can write `queen` without `hives$`.

Forget the comma and you get this:

```r run fail
hives <- data.frame(name = c("oak", "brook"), kg = c(31.2, 28.4))
hives[hives$kg > 30]
hives[hives$kgs > 30, ]
hives[c(TRUE, FALSE, TRUE)]
```

```output
   name
1   oak
2 brook
[1] name kg
<0 rows> (or 0-length row.names)
Error in `[.data.frame`(hives, c(TRUE, FALSE, TRUE)) :
  undefined columns selected
Calls: [ -> [.data.frame
Execution halted
```

Without a comma, R chooses columns. TRUE and FALSE picked the first column and dropped the second. That isn’t an error, and it isn’t what you wanted. The line after it has a misspelt name. `hives$kgs` doesn’t exist, and `$` gives back nothing at all, without complaint, so no rows are left. Only the last line fails, because there is no third column.

### Put it in order

```r run
hives <- data.frame(
  name = c("oak", "brook", "wall", "gate"),
  kg   = c(31.2, 28.4, 35.1, 26.9)
)
order(hives$kg)
hives[order(hives$kg), ]
hives[order(-hives$kg), ][1:2, ]
```

```output
[1] 4 2 1 3
   name   kg
4  gate 26.9
2 brook 28.4
1   oak 31.2
3  wall 35.1
  name   kg
3 wall 35.1
1  oak 31.2
```

`order()` doesn’t sort. It says which row should come first, which second, and so on: row 4, then 2, 1, 3. Put that before the comma and the table is in that order. A minus turns the order of numbers round. The last line sorts and then takes the top two.

### Categories have a type

The state of a hive is one of three words. R has a type for that, the **factor**.

```r run
state <- c("weak", "strong", "ok", "ok", "strong", "ok")
table(state)

state <- factor(state, levels = c("weak", "ok", "strong"))
table(state)
levels(state)
state[2] <- "excellent"
state
```

```output
state
    ok strong   weak
     3      2      1
state
  weak     ok strong
     1      3      2
[1] "weak"   "ok"     "strong"
[1] weak   <NA>   ok     ok     strong ok
Levels: weak ok strong
Warning message:
In `[<-.factor`(`*tmp*`, 2, value = "excellent") :
  invalid factor level, NA generated
```

`table()` counts. With plain text it lists the words by the alphabet, which puts strong before weak. The factor knows its **levels** and their order, and tables and charts follow it. It also knows which words are allowed. “excellent” isn’t one of them, so it became `NA`, with a warning.

One trap: a factor stores its values as numbers inside. If a column of years became a factor, `as.numeric(year)` gives 1, 2, 3 and not the years. Write `as.numeric(as.character(year))`.

### Lists

A data frame needs columns of one length. A **list** takes anything.

```r run
visit <- list(
  date = as.Date("2026-04-12"),
  hives = c("oak", "wall"),
  rain = FALSE
)
visit$hives
visit[["date"]] + 7
length(visit)
```

```output
[1] "oak"  "wall"
[1] "2026-04-19"
[1] 3
```

`$` and `[[ ]]` take one thing out of the list. `[ ]` gives a smaller list. Many functions return lists, so you will use them more often than you create them. The date shows another useful type: adding 7 to it gives the same day of the next week.

### Practice

1. Before running it, say what `nrow(hives[hives$kg > 100, ])` gives for our four hives.
2. Show the names of the hives whose queen is from 2024 or earlier, as a plain vector.
3. Add a column `per_frame` with the kilos per frame, rounded to one digit, and sort the table by it.
4. What is the difference between `hives["kg"]` and `hives$kg`?
5. Make a factor of the sizes `c("M", "S", "L", "M")` in a sensible order, and count them.

## From a file to a clean table

A neighbour also keeps bees and sends you her spreadsheet, saved as CSV. CSV means comma-separated values: one line for each row, commas between the columns. She typed it on her phone, standing next to the hives.

```text file=notes.csv
Date,Hive,Weight (kg),State
2026-04-01,North,28.4,ok
2026-04-01,south ,31.2,strong
2026-04-08,North,29.0,OK
2026-04-08,South,?,strong
2026-04-15,north,"30,1",ok
2026-04-15,South,33.8,strong
2026-04-15,South,33.8,strong
```

Read the file with your own eyes before R does. How many problems can you find?

```r run
notes <- read.csv("notes.csv")
str(notes, vec.len = 1)
```

```output
'data.frame':	7 obs. of  4 variables:
 $ Date       : chr  "2026-04-01" ...
 $ Hive       : chr  "North" ...
 $ Weight..kg.: chr  "28.4" ...
 $ State      : chr  "ok" ...
```

`read.csv()` reads the file from the folder R is working in. (`getwd()` shows which one that is. In RStudio, make a project for each piece of work, and R starts in its folder.)

(`vec.len = 1` shows fewer examples, so the lines fit this page.) The weights are `chr`, text. One value is a question mark and one has a comma in place of a dot, and that was enough to spoil the column. The name of the column changed as well: brackets and spaces became dots.

### Clean it in steps you can read again

Don’t repair the file by hand. A script records what you changed, it can be run again when next month’s file arrives, and the original stays as it was.

```r run
notes <- read.csv("notes.csv", na.strings = c("", "?"))
names(notes) <- c("date", "hive", "kg", "state")

notes$kg    <- as.numeric(sub(",", ".", notes$kg))
notes$hive  <- tolower(trimws(notes$hive))
notes$state <- tolower(notes$state)
notes$date  <- as.Date(notes$date)
notes <- unique(notes)

str(notes)
notes
write.csv(notes, "clean.csv", row.names = FALSE)
```

```output
'data.frame':	6 obs. of  4 variables:
 $ date : Date, format: "2026-04-01" "2026-04-01" ...
 $ hive : chr  "north" "south" "north" "south" ...
 $ kg   : num  28.4 31.2 29 NA 30.1 33.8
 $ state: chr  "ok" "strong" "ok" "strong" ...
        date  hive   kg  state
1 2026-04-01 north 28.4     ok
2 2026-04-01 south 31.2 strong
3 2026-04-08 north 29.0     ok
4 2026-04-08 south   NA strong
5 2026-04-15 north 30.1     ok
6 2026-04-15 south 33.8 strong
```

Step by step:

- `na.strings` lists what counts as missing in this file.
- `sub()` replaces the first comma with a dot, and `as.numeric()` turns the text into numbers.
- `trimws()` cuts off spaces at both ends. `"south "` with a space and `"south"` are different words to R.
- `as.Date()` understands dates written as year, month, day. For another order, say so: `as.Date("15/04/2026", format = "%d/%m/%Y")`.
- `unique()` drops rows that are the same in every column.

That last step deserves a thought. Were the two equal lines one visit typed twice, or two visits? Here it is clear. In a list of sales, two equal lines may well be two customers.

### Check, don’t hope

After cleaning, ask questions that only a clean table can answer correctly.

```r run
notes <- read.csv("notes.csv", na.strings = c("", "?"))
names(notes) <- c("date", "hive", "kg", "state")

table(notes$hive)
colSums(is.na(notes))
range(notes$date)
```

```output
 north  North  South south
     1      2      3      1
 date  hive    kg state
    0     0     1     0
[1] "2026-04-01" "2026-04-15"
```

This is the table before cleaning, and the check shows it: four hives where there are two. `table()` finds different spellings, `colSums(is.na())` counts the gaps in each column, and `range()` finds a date in the wrong century.

Then make the script stop if something is off:

```r run fail
kg <- c(28.4, 31.2, 290)
stopifnot(!is.na(kg))
stopifnot("a weight over 100 kg" = kg < 100)
```

```output
Error: a weight over 100 kg
Execution halted
```

`stopifnot()` says nothing when all is well. Somebody forgot a dot here, 29.0 became 290, and the script refuses to go on. Better now than in the report.

### Gaps are information

What will you do with the missing weight? There are three honest answers.

1. Leave it out, with `na.rm = TRUE` or `na.omit(notes)`, and say how many you left out.
2. Fill it in, with a reason, and mark it in a new column.
3. Ask the person. It took one message to learn that the scale was under water that day.

Ask why it is missing before you choose. If the scale fails when it rains, the days you lost are all rainy days, and the average of the rest describes good weather.

### Wide and tidy

People like tables with one column per week. R likes one row per measurement.

```r run
wide <- data.frame(hive = c("north", "south"),
                   w14 = c(28.4, 31.2), w15 = c(29.0, 32.5))
wide

long <- reshape(wide, direction = "long", idvar = "hive",
                varying = c("w14", "w15"), v.names = "kg",
                timevar = "week", times = c(14, 15))
rownames(long) <- NULL
long
```

```output
   hive  w14  w15
1 north 28.4 29.0
2 south 31.2 32.5
   hive week   kg
1 north   14 28.4
2 south   14 31.2
3 north   15 29.0
4 south   15 32.5
```

In the second form, each row is one weighing, and each column is one kind of fact: which hive, which week, how heavy. This is called **tidy data**. The week is now something you can calculate with, filter and draw, and a new week adds rows, not columns.

Nobody remembers the arguments of `reshape()`. Look them up each time, or use the tidyverse function `pivot_longer()`, which you will meet later.

### Practice

1. `read.csv()` says `cannot open file 'note.csv': No such file or directory`. Name two things to check.
2. What does `as.numeric("1,250")` give, and what would you do about it?
3. Turn `c("Yes", "no ", "YES", "n")` into TRUE and FALSE.
4. Take the clean table from this chapter and find the day on which each weight above 30 was measured.
5. Someone filled every gap with 0 before sending you the file. Why is that worse than leaving gaps?

## Groups, and two tables at once

Three hives stand in the sun and three in the shade. Does it matter for the honey?

```r run
honey <- data.frame(
  hive  = c("oak", "brook", "wall", "gate", "barn", "pond"),
  place = c("shade", "shade", "sun", "sun", "sun", "shade"),
  kg    = c(11, 9, 17, 14, 15, 12)
)
tapply(honey$kg, honey$place, mean)
```

```output
   shade      sun
10.66667 15.33333
```

`tapply()` takes three things: the values, the groups, and a function. It cuts the values into groups, applies the function to each, and puts the answers together. Split, apply, combine. A great many questions about data have that form.

### The same as a table

```text file=visits.csv
hive,place,month,kg
oak,shade,May,11
oak,shade,June,16
brook,shade,May,9
brook,shade,June,13
wall,sun,May,17
wall,sun,June,21
gate,sun,May,14
gate,sun,June,22
```

```r run
visits <- read.csv("visits.csv")
aggregate(kg ~ place, data = visits, FUN = mean)
aggregate(kg ~ place + month, data = visits, FUN = mean)
```

```output
  place    kg
1 shade 12.25
2   sun 18.50
  place month   kg
1 shade  June 14.5
2   sun  June 21.5
3 shade   May 10.0
4   sun   May 15.5
```

`aggregate()` answers with a data frame, so you can go on working with it. The sign `~` is read as “by”: kilos by place. This way of writing is called a **formula**, and you will see it again in charts and models.

The months came out in the order June, May. Text is sorted by the alphabet. A factor with levels puts that right:

```r run
visits <- read.csv("visits.csv")
visits$month <- factor(visits$month, levels = c("May", "June"))
with(visits, tapply(kg, list(place, month), mean))
```

```output
       May June
shade 10.0 14.5
sun   15.5 21.5
```

With two groupings, `tapply()` makes a grid. `with()` saves you from writing `visits$` three times.

### More than one number per group

```r run
visits <- read.csv("visits.csv")
describe <- function(x) c(n = length(x), mean = mean(x), max = max(x))
aggregate(kg ~ place, data = visits, FUN = describe)

pieces <- split(visits$kg, visits$place)
pieces
sapply(pieces, describe)
```

```output
  place  kg.n kg.mean kg.max
1 shade  4.00   12.25  16.00
2   sun  4.00   18.50  22.00
$shade
[1] 11 16  9 13

$sun
[1] 17 21 14 22

     shade  sun
n     4.00  4.0
mean 12.25 18.5
max  16.00 22.0
```

`describe` is a function of our own. The next chapter but one is about writing them. `split()` does only the cutting, and shows you the pieces. `sapply()` then runs a function on each piece and lines up the results. When `aggregate()` confuses you, do it in these two steps and look at the middle.

Always show `n`, how many. An average of two hives and an average of two hundred look the same on paper.

### Join two tables

The weights are in one table. The ages of the queens are in another. They share a column.

```r run
honey <- data.frame(hive = c("oak", "wall", "gate", "moor"),
                    kg = c(27, 38, 36, 20))
queens <- data.frame(hive = c("gate", "oak", "wall", "barn"),
                     born = c(2023, 2025, 2025, 2024))

merge(honey, queens, by = "hive")
merge(honey, queens, by = "hive", all.x = TRUE)
```

```output
  hive kg born
1 gate 36 2023
2  oak 27 2025
3 wall 38 2025
  hive kg born
1 gate 36 2023
2 moor 20   NA
3  oak 27 2025
4 wall 38 2025
```

`merge()` finds the rows that belong together, in whatever order they are. The first result has only the hives that appear in both tables. **moor vanished without a word.** With `all.x = TRUE`, every row of the first table stays, and what is unknown becomes `NA`.

Before a join, ask which rows have no partner. Afterwards, count.

```r run
honey <- data.frame(hive = c("oak", "wall"), kg = c(27, 38))
queens <- data.frame(hive = c("oak", "oak", "wall"),
                     born = c(2023, 2025, 2025))
setdiff(c("oak", "moor"), queens$hive)
both <- merge(honey, queens, by = "hive")
both
sum(honey$kg)
sum(both$kg)
```

```output
[1] "moor"
  hive kg born
1  oak 27 2023
2  oak 27 2025
3 wall 38 2025
[1] 65
[1] 92
```

`oak` got a new queen and stands in the second table twice, so its honey is now counted twice. The total went from 65 to 92 kilos and no error appeared. If the number of rows grows in a join, find out why before you use a single sum.

### Practice

1. In `visits.csv`, what is the total for each hive? Use `tapply()`.
2. Which place had the larger gain from May to June? Use the grid from this chapter.
3. Read `aggregate(kg ~ hive, data = visits, FUN = max)` aloud in plain words.
4. Two tables with 100 and 80 rows are merged. The result has 0 rows. What do you suspect?
5. Count the visits per place and month without using a mean or a sum. (`table()` takes two columns.)

## Charts that say something

This is the chart you would draw first: the weight of a hive over the season. Run it in RStudio and it appears in the pane at the bottom right.

```r run
week <- 14:23
kg <- c(24, 25, 25, 28, 33, 39, 44, 45, 45, 37)

plot(week, kg, type = "b",
     main = "Oak hive gained 20 kg in six weeks",
     xlab = "Week of 2026", ylab = "Weight (kg)")
abline(h = 24, lty = 2)
text(22.2, 38, "honey taken")
```

There is no output here, because a chart isn’t text. On your screen you see ten points joined by lines. The line lies flat, climbs steeply from week 16 to week 20, and drops at the end. A dashed line at the bottom marks the starting weight.

Each part has a name. `type` is `"p"` for points, `"l"` for a line, `"b"` for both. `main` is the title, `xlab` and `ylab` describe the two sides. `abline()` adds a straight line, across with `h` or upright with `v`. `text()` writes at a place you give in the units of the chart: week 22.2, 38 kilos.

### Which chart for which question?

| Question | Chart | Write |
| --- | --- | --- |
| How does it change over time? | Line | `plot(x, y, type = "l")` |
| Do two measurements go together? | Points | `plot(x, y)` |
| Which group has more? | Bars | `barplot(totals)` |
| How are the values spread? | Histogram | `hist(x)` |
| How does the spread differ by group? | Box plot | `boxplot(kg ~ place)` |

### What is inside a histogram

A **histogram** cuts the values into ranges and counts each. You can ask R for the counts without the drawing, and that makes it clear what the picture shows:

```r run
kg <- c(11, 9, 17, 14, 15, 12, 13, 14, 16, 30)
h <- hist(kg, breaks = seq(5, 30, by = 5), plot = FALSE)
data.frame(from = head(h$breaks, -1), to = h$breaks[-1],
           hives = h$counts)
```

```output
  from to hives
1    5 10     1
2   10 15     6
3   15 20     2
4   20 25     0
5   25 30     1
```

Six hives gave between 10 and 15 kilos, one less, two more, and one is far away on its own. An average of 15.1 would have told you nothing about that hive. Draw a histogram of every column before you calculate with it.

The number of ranges is your choice, and it changes the picture. Try two or three widths. If a pattern appears with only one of them, it may not be there.

A **box plot** squeezes the same thing into five numbers: the lowest, a quarter of the way, the middle, three quarters, and the highest. Points far outside get drawn separately.

```r run
kg <- c(11, 9, 17, 14, 15, 12, 13, 14, 16, 30)
box <- boxplot.stats(kg)
box$stats
box$out
```

```output
[1]  9 12 14 16 17
[1] 30
```

The line in the middle of the box is at 14, the box goes from 12 to 16, and the lonely 30 becomes a dot. It isn’t automatically a mistake. Go and look at the hive.

### Save it as a file

A chart for a report should come from the script, not from a screenshot. Open a file, draw, close it.

```r run
kg <- c(oak = 27, brook = 22, wall = 38, gate = 36)

png("honey.png", width = 1200, height = 800, res = 150)
barplot(sort(kg), horiz = TRUE, las = 1,
        xlab = "Honey in 2026 (kg)", main = "Wall hive gave the most")
invisible(dev.off())

file.exists("honey.png")
```

```output
[1] TRUE
```

`png()` opens the file, and until `dev.off()` closes it, every drawing goes there. If you forget `dev.off()`, the picture is empty or broken, and the next chart lands in the same file. (`invisible()` hides the message about which window is active.) `pdf("honey.pdf")` works the same way and stays sharp at any size.

`las = 1` turns the labels so they can be read without tilting your head. Bars that lie on their side leave room for long names, and sorted bars can be compared at a glance.

### Charts for other people

You know what your chart shows. The reader doesn’t. A few habits help:

- Put the finding in the title, “Hives in the sun gave more”, and leave the description to the labels.
- Write the unit on both sides.
- Start bars at zero. A bar shows an amount by its length, and cutting off the bottom makes a small difference look huge. Lines and points may start elsewhere.
- Don’t tell groups apart by colour alone. Many people can’t see the difference between red and green, and printers see nothing but grey. Use the shape of the points (`pch`) or write the name next to the line.
- Show single points when you have few. Six hives need no box plot.

### Practice

1. Which chart would you choose to show how the outside temperature and the number of bees at the entrance go together? Why not a line?
2. Two bars show 95 and 100. The axis starts at 90. How much larger does the second bar look, and how much larger is it?
3. Write the code for a line chart of `c(3, 5, 4, 8)` over the days 1 to 4, with a title and both labels, saved as `days.png`.
4. Use `hist(..., plot = FALSE)` to count how many values of `c(2, 3, 7, 8, 9, 14)` fall into 0 to 5, 5 to 10 and 10 to 15.
5. A title says “Honey by hive”. Rewrite it for the bar chart in this chapter so that it says something.

## Your own functions

You have typed `round(mean(x, na.rm = TRUE), 1)` eleven times this month. Give it a name.

```r run
avg <- function(x, digits = 1) {
  round(mean(x, na.rm = TRUE), digits)
}

avg(c(28.4, NA, 31.27))
avg(c(28.4, NA, 31.27), digits = 0)
```

```output
[1] 29.8
[1] 30
```

`function(x, digits = 1)` lists what the function needs. `digits` has a **default**, a value that is used when you don’t give one. The body stands in braces. A function gives back the value of its last line, so there is usually no need to write `return()`.

What you change inside a function stays inside:

```r run
kg <- c(28.4, 31.2)
without_box <- function(kg) {
  kg <- kg - 21
  kg
}
without_box(kg)
kg
```

```output
[1]  7.4 10.2
[1] 28.4 31.2
```

The second answer is the old one. The function worked on its own copy. If you want to keep the new values, store them: `honey <- without_box(kg)`. This makes R code calm to read, because an ordinary function doesn’t change your data behind your back. (The rare arrow `<<-` can.)

### Choosing

`if` decides once, about one value.

```r run
advice <- function(kg) {
  if (is.na(kg)) {
    "check the scale"
  } else if (kg < 25) {
    "feed them"
  } else {
    "leave them alone"
  }
}
advice(23.5)
advice(NA)
```

```output
[1] "feed them"
[1] "check the scale"
```

What happens when you hand it a whole column?

```r run fail
kg <- c(23.5, 31.2, 28.4)
if (kg < 25) "feed them"
```

```output
Error in if (kg < 25) "feed them" : the condition has length > 1
Execution halted
```

`if` wants a single yes or no and got three. For a column, use `ifelse()`, which answers for each value. For more than two outcomes, `cut()` sorts numbers into named ranges:

```r run
kg <- c(23.5, 31.2, 28.4)
ifelse(kg < 25, "feed them", "leave them alone")
cut(kg, breaks = c(0, 25, 30, Inf),
    labels = c("light", "normal", "heavy"))
```

```output
[1] "feed them"        "leave them alone" "leave them alone"
[1] light  heavy  normal
Levels: light normal heavy
```

### Going through things one at a time

You rarely need a loop for arithmetic. You do need one for tasks such as “read twelve files” or “draw a chart for each hive”.

```r run
for (hive in c("oak", "wall")) {
  cat("Chart for", hive, "\n")
}

files <- c("april.csv", "may.csv", "june.csv")
rows <- numeric(length(files))
for (i in seq_along(files)) {
  rows[i] <- nchar(files[i])
}
rows
```

```output
Chart for oak
Chart for wall
[1] 9 7 8
```

`seq_along(files)` counts 1, 2, 3. Use it, not `1:length(files)`: for an empty list, the second form counts 1, 0 and your loop runs twice over nothing. The result vector is made at its full size before the loop, and then filled.

When each turn is independent, `sapply()` says it in one line:

```r run
files <- c("april.csv", "may.csv", "june.csv")
sapply(files, nchar)
sapply(1:4, function(n) n^2)
vapply(files, toupper, character(1), USE.NAMES = FALSE)
```

```output
april.csv   may.csv  june.csv
        9         7         8
[1]  1  4  9 16
[1] "APRIL.CSV" "MAY.CSV"   "JUNE.CSV"
```

`sapply()` runs a function on each item and collects the answers. The function can be written on the spot, without a name. (`\(n) n^2` is a shorter way to write the same.) `vapply()` also checks that each answer has the type you promised, one piece of text here, which makes it the better choice inside a function.

### When something fails

A function should refuse nonsense early, in words the caller understands.

```r run fail
honey_left <- function(kg, taken) {
  if (!is.numeric(kg)) stop("kg must be numbers, got ", class(kg))
  if (any(taken > kg)) warning("more taken than there was")
  pmax(kg - taken, 0)
}
honey_left(c(12, 9), c(5, 10))
honey_left("12", 5)
```

```output
[1] 7 0
Warning message:
In honey_left(c(12, 9), c(5, 10)) : more taken than there was
Error in honey_left("12", 5) : kg must be numbers, got character
Execution halted
```

`stop()` ends everything. `warning()` lets the work go on and shows a message at the end. `pmax()` compares two columns in pairs and keeps the larger, so no hive ends below zero.

Sometimes one bad file must not stop the other eleven. `tryCatch()` says what to do in that case:

```r run
read_safely <- function(path) {
  tryCatch(
    nrow(read.csv(path)),
    error = function(e) NA,
    warning = function(w) NA
  )
}
write.csv(data.frame(kg = 1:3), "may.csv")
sapply(c("may.csv", "june.csv"), read_safely)
```

```output
 may.csv june.csv
       3       NA
```

Catch only what you expect, and leave a mark such as `NA`. A script that swallows every error produces beautiful charts from nothing.

### Find the mistake

This should give the share of heavy hives, in per cent. It gives 0.6.

```r run
share <- function(kg, limit = 30) {
  heavy <- kg > limit
  print(heavy)
  mean(heavy)
}
share(c(28, 31, 35, 29, 33))
```

```output
[1] FALSE  TRUE  TRUE FALSE  TRUE
[1] 0.6
```

A `print()` in the middle shows that the counting is right, so the mistake comes after it. The function forgot to multiply by 100. In RStudio you can also write `browser()` on a line of its own. R stops there and lets you look at every variable, until you type `Q`. After an error, `traceback()` shows which function called which.

When you have repaired it, write down what must be true, so that it stays repaired:

```r run
share <- function(kg, limit = 30) 100 * mean(kg > limit)

stopifnot(
  share(c(28, 31, 35, 29, 33)) == 60,
  share(c(1, 2)) == 0,
  share(30) == 0
)
cat("all good\n")
```

```output
all good
```

The third check settles a question: a hive of exactly 30 kilos doesn’t count as heavy.

### Practice

1. What does this print? `f <- function(x) { x <- x + 1; x * 2 }; x <- 5; f(x); x`
2. Write a function that turns Celsius into Fahrenheit (times 9, divided by 5, plus 32). Try it on `c(0, 20, 35)`.
3. Write `label_kg(x)` that gives “light” below 25, “normal” up to 30 and “heavy” above, using `ifelse()` twice.
4. Without a loop, find the longest name in `c("oak", "brook", "gate")`.
5. Make `avg()` stop with a clear message when it receives text.

## Is it real, or is it chance?

Hives in the sun gave more honey than hives in the shade. You are about to move all of them into the sun, which is a day of heavy lifting. Would the same thing happen again next year?

```r run
sun   <- c(17, 14, 15, 19, 16, 13)
shade <- c(11, 15, 12, 14, 10, 13)
mean(sun) - mean(shade)
sd(sun)
sd(shade)
```

```output
[1] 3.166667
[1] 2.160247
[1] 1.870829
```

The difference is a little over three kilos. `sd()` is the **standard deviation**. Roughly, it tells you how far a typical hive is from the average of its group. Hives in the same place differ by about two kilos anyway, for reasons nobody wrote down.

### Middle, spread and shape

```r run
kg <- c(11, 12, 12, 13, 14, 15, 60)
mean(kg)
median(kg)
quantile(kg)
```

```output
[1] 19.57143
[1] 13
  0%  25%  50%  75% 100%
11.0 12.0 13.0 14.5 60.0
```

The **median** is the value in the middle when all stand in a row. One hive with 60 kilos pulls the mean up to almost 20, which is more than any other hive gave. The median stays at 13. When the two are far apart, look at the values before you report either.

### Let the computer shuffle

Imagine that the place makes no difference at all. Then the labels “sun” and “shade” are only stickers, and you could deal them out again at random. How often would a random deal give a difference as large as yours?

```r run
sun   <- c(17, 14, 15, 19, 16, 13)
shade <- c(11, 15, 12, 14, 10, 13)
all <- c(sun, shade)
seen <- mean(sun) - mean(shade)

set.seed(7)
shuffled <- replicate(10000, {
  deal <- sample(all)
  mean(deal[1:6]) - mean(deal[7:12])
})
mean(abs(shuffled) >= abs(seen))
```

```output
[1] 0.0354
```

`sample()` shuffles. `replicate()` does the work in braces 10,000 times and keeps every answer. The last line gives the share of random deals that were at least as extreme as the real one, in either direction. (`set.seed()` makes the random numbers the same on each run, so you get the result printed here.)

That share is a **p-value**. It is small here: chance alone seldom produces such a gap. So the place, or something that goes together with the place, seems to matter.

The usual way to get a p-value for two averages is a t-test, one line long:

```r run
sun   <- c(17, 14, 15, 19, 16, 13)
shade <- c(11, 15, 12, 14, 10, 13)
result <- t.test(sun, shade)
result$p.value
result$conf.int
```

```output
[1] 0.0221461
[1] 0.5599624 5.7733709
attr(,"conf.level")
[1] 0.95
```

It comes to nearly the same answer by calculation. The second result is more useful. The **confidence interval** gives a range for the difference that fits these data: it may be little more than half a kilo, or almost six. Is it worth a day of lifting for half a kilo? The p-value can’t tell you that.

### What a p-value doesn’t say

- It is not the chance that you are wrong.
- A small one doesn’t mean a large effect. With thousands of hives, a difference of ten grams gets a tiny p-value.
- A large one doesn’t prove that nothing is there. Perhaps you had six hives.
- It says nothing about the cause. The hives in the sun may also stand next to the rape field.

### How to find anything you like

Suppose you try twenty different ideas on numbers that contain nothing but noise. How many come out “significant”, with a p-value under 0.05? (That limit is a habit. Nature knows nothing about it.)

```r run
set.seed(3)
p <- replicate(20, t.test(rnorm(10), rnorm(10))$p.value)
sum(p < 0.05)
round(sort(p)[1:3], 3)
```

```output
[1] 2
[1] 0.020 0.031 0.069
```

`rnorm(10)` makes ten random numbers around zero. There was nothing to find, and yet two ideas passed. If you report only those, nobody can tell. Decide on your question before you look at the numbers, write it down, and say how many things you tried.

### Do two things go together?

```r run
temp <- c(12, 15, 17, 20, 22, 25, 28)
bees <- c(14, 30, 33, 52, 60, 71, 69)
cor(temp, bees)

x <- -3:3
cor(x, x^2)
```

```output
[1] 0.9705002
[1] 0
```

`cor()` gives the **correlation**, from -1 to 1. Near 1, both rise together. Near -1, one falls as the other rises. The second pair is linked perfectly, since every value follows from the other, but not in a straight line, and the correlation is 0. Draw the points first, always.

And two things that rise together may have a common reason. Ice cream and bee stings go up in the same months. Neither causes the other.

### Practice

1. Find the mean and the median of `c(20, 22, 21, 95)`. Which would you report, and what would you check?
2. Toss a coin 100 times with `sample(c("heads", "tails"), 100, replace = TRUE)` and count. Use `set.seed(1)`.
3. A shuffle test gives 0.4. Say in one sentence what that means for your two groups.
4. A newspaper writes: “Villages with more storks have more babies.” Give an explanation without storks bringing babies.
5. The `t.test()` for two groups gives a confidence interval from -1.2 to 4.8. What does the zero inside it tell you?

## A line through the points

How much more honey does a hive give for each extra frame of bees in April? If you knew that, you could guess the harvest in spring and buy the right number of jars.

```r run
hives <- data.frame(
  frames = c(4, 5, 6, 6, 7, 8, 9, 10),
  honey  = c(9, 12, 13, 16, 17, 18, 23, 24)
)
fit <- lm(honey ~ frames, data = hives)
coef(fit)
```

```output
(Intercept)      frames
 -0.7619048   2.5108225
```

`lm()` stands for linear model. It finds the straight line that passes as close as possible to all the points. The formula says “honey by frames”: what you want to explain comes first.

The line has two numbers. For each extra frame, about 2.5 kilos more. The **intercept** is where the line would start, at zero frames: minus three quarters of a kilo. A hive without bees can’t give less than nothing, and that is a good reminder. The line describes hives with 4 to 10 frames. Outside that range it is guessing.

### Use it to predict

```r run
hives <- data.frame(
  frames = c(4, 5, 6, 6, 7, 8, 9, 10),
  honey  = c(9, 12, 13, 16, 17, 18, 23, 24)
)
fit <- lm(honey ~ frames, data = hives)
new <- data.frame(frames = c(5, 8))
round(predict(fit, new, interval = "prediction"), 1)
```

```output
   fit  lwr  upr
1 11.8  8.6 14.9
2 19.3 16.3 22.4
```

`predict()` needs a data frame with the same column name. `fit` is the best guess. `lwr` and `upr` are the lower and upper ends of a range for a single new hive. Tell people the range. “Between 16 and 22 kilos” is honest, and “19.3 kilos” sounds like knowledge you don’t have.

### Read the summary

```r run
hives <- data.frame(
  frames = c(4, 5, 6, 6, 7, 8, 9, 10),
  honey  = c(9, 12, 13, 16, 17, 18, 23, 24)
)
fit <- lm(honey ~ frames, data = hives)
summary(fit)
```

```output
Call:
lm(formula = honey ~ frames, data = hives)

Residuals:
     Min       1Q   Median       3Q      Max
-1.32468 -0.58550 -0.04762  0.44697  1.69697

Coefficients:
            Estimate Std. Error t value Pr(>|t|)
(Intercept)  -0.7619     1.5294  -0.498    0.636
frames        2.5108     0.2144  11.710 2.34e-05 ***
---
Signif. codes:  0 ‘***’ 0.001 ‘**’ 0.01 ‘*’ 0.05 ‘.’ 0.1 ‘ ’ 1

Residual standard error: 1.152 on 6 degrees of freedom
Multiple R-squared:  0.9581,	Adjusted R-squared:  0.9511
F-statistic: 137.1 on 1 and 6 DF,  p-value: 2.34e-05
```

It looks like a page from a tax office. Three places are enough to start with:

1. The row `frames`. `Estimate` is the slope. `Std. Error` says how unsure it is, and `Pr(>|t|)` is the p-value for “there is no slope at all”.
2. `Residual standard error`: a typical hive is about this many kilos away from the line.
3. `Multiple R-squared`: the share of the differences between hives that the line accounts for. Here it is most of them. In real life with real bees, a much lower number is normal and can still be useful.

### Look at what is left over

A **residual** is the distance from a point to the line: what happened, minus what the model said. If the line fits, the residuals look like noise.

```r run
day <- 1:8
bees <- c(1, 4, 9, 16, 25, 36, 49, 64)
fit <- lm(bees ~ day)
round(summary(fit)$r.squared, 2)
round(residuals(fit))
```

```output
[1] 0.95
 1  2  3  4  5  6  7  8
 7  1 -3 -5 -5 -3  1  7
```

R-squared is 0.95, which sounds excellent. But the residuals are positive, then negative, then positive again. That isn’t noise, it is a curve. The numbers are squares, and a straight line was the wrong idea. `plot(fit)` in RStudio draws this check for you: in the first picture, look for a bend.

### More than one reason

```r run
hives <- data.frame(
  frames = c(4, 5, 6, 6, 7, 8, 9, 10),
  place  = c("shade", "sun", "shade", "sun",
             "sun", "shade", "sun", "shade"),
  honey  = c(9, 13, 13, 16, 18, 18, 23, 22)
)
fit <- lm(honey ~ frames + place, data = hives)
round(coef(fit), 2)
```

```output
(Intercept)      frames    placesun
      -0.45        2.28        2.57
```

Add reasons with `+`. A column with words works too. R picks the first level, `shade`, as the starting point, and `placesun` is how much the sun adds to it, compared with a shady hive that has the same number of frames. That “with the same number” is why people use models. It compares like with like, as far as you have measured what matters.

Eight hives can’t support many reasons. With eight columns you could explain them perfectly and learn nothing.

For answers that are yes or no, such as whether a hive survived the winter, a straight line is the wrong shape. Use `glm(survived ~ kg, family = binomial)`, called logistic regression, when you get there.

### Practice

1. A model says `honey = 3 + 2 * frames`. What does it predict for 7 frames? What does the 2 mean?
2. Use the built-in table `cars` (speed, and the distance needed to stop) and find how much `dist` grows with each unit of `speed`.
3. What would the first model say about a hive with 40 frames? Should you believe it?
4. For the first model in this chapter, which hive is furthest from the line? (`residuals()` and `which.max()` on `abs()`.)
5. Your model has an R-squared of 0.3 and a clear slope. A friend says it is useless. What do you answer?

## The tidyverse, and reports others can run

Most R code you will meet in tutorials looks different from the code in this book. It uses the **tidyverse**, a family of packages that share one style. You have learned the ideas already, so the new part is mostly vocabulary.

A **package** is code that other people wrote and share through CRAN. You install it once, and load it in every script that uses it:

```r
install.packages("tidyverse")   # once, takes a few minutes
library(tidyverse)              # at the top of each script
```

The blocks in this section were not run for this book, because they need those packages. The rest of the chapter uses only what comes with R.

### The same question, two dialects

Which hives gave more than 10 kilos, and what was the average by place? In base R:

```r run
honey <- data.frame(
  hive  = c("oak", "brook", "wall", "gate"),
  place = c("shade", "shade", "sun", "sun"),
  kg    = c(11, 9, 17, 14)
)
honey |>
  subset(kg > 10) |>
  aggregate(kg ~ place, data = _, FUN = mean)
```

```output
  place   kg
1 shade 11.0
2   sun 15.5
```

The sign `|>` is a **pipe**. It takes what is on the left and hands it to the function on the right, so you can read from top to bottom: take honey, keep the heavy ones, average by place. The `_` marks the spot where the table goes when it isn’t the first argument.

With dplyr, the tidyverse package for tables:

```r
honey |>
  filter(kg > 10) |>
  group_by(place) |>
  summarise(kg = mean(kg), hives = n())
```

Older code writes the pipe as `%>%`. It does nearly the same.

| Job | Base R | dplyr and tidyr |
| --- | --- | --- |
| Keep rows | `subset(d, kg > 10)` | `filter(d, kg > 10)` |
| Keep columns | `d[c("hive", "kg")]` | `select(d, hive, kg)` |
| New column | `d$g <- d$kg * 1000` | `mutate(d, g = kg * 1000)` |
| Sort | `d[order(d$kg), ]` | `arrange(d, kg)` |
| Groups | `aggregate(…)` | `group_by()`, `summarise()` |
| Join | `merge(a, b, all.x = TRUE)` | `left_join(a, b)` |
| Make tidy | `reshape(…)` | `pivot_longer(…)` |

### ggplot2 draws in layers

Base plots are quick. For charts you will show to others, most people use ggplot2.

```r
ggplot(honey, aes(x = place, y = kg, colour = place)) +
  geom_point(size = 3) +
  labs(title = "Hives in the sun gave more",
       x = NULL, y = "Honey (kg)")
ggsave("honey.png", width = 6, height = 4)
```

You say which data to use, then with `aes()` which column goes where: place across, kilos upwards, one colour for each place. Then you add layers with `+`. `geom_point()` draws points, `geom_line()` lines, `geom_col()` bars. To get a separate small chart for each place, add `facet_wrap(~ place)`. The labels and the legend make themselves.

A common slip: the pipe `|>` connects the steps for a table, and `+` connects the layers of a chart. Mix them up and ggplot2 tells you so.

### Text and code in one document

You write a report in a word processor and paste in a chart. In May the numbers change. Now which of the charts are old?

**Quarto** solves this. It is a free program that works inside RStudio. If RStudio says it’s missing, get it from quarto.org. A Quarto document is a text file ending in `.qmd`. It holds your sentences, and blocks of R between them:

~~~text
---
title: "Honey in 2026"
format: html
---

The hives in the sun gave more honey.

```{r}
#| echo: false
honey <- read.csv("honey.csv")
boxplot(kg ~ place, data = honey)
```

We weighed `{r} nrow(honey)` hives.
~~~

Press Render. Quarto runs every block, in order, in a fresh R, and puts the results into the page. `echo: false` hides the code and shows only the chart. The last line takes its number from the data, so it can’t be out of date.

The fresh R is an advantage. If the report renders, then it contains everything it needs, and doesn’t depend on something you typed into the console on Tuesday.

### The same packages next year

Packages change. A script that ran last spring may fail today, or worse, give another number. The package **renv** keeps a list of versions with each project:

```r
renv::init()       # once: give this project its own packages
renv::snapshot()   # after changes: write the versions down
renv::restore()    # on another computer: install the same ones
```

The list is in a file called `renv.lock`. Keep it together with your scripts. For a small script without packages, one line at the end does the job:

```r run
cat(R.version.string, "\n")
```

```output
R version 4.3.3 (2024-02-29)
```

### Ready for a friend

Before you send an analysis to somebody, try this. In RStudio, choose Session, Restart R, and run the script from the top. Then ask yourself:

- Does it read its files by a short name, `data/visits.csv`, and not `C:/Users/me/Desktop/…`?
- Are the original files untouched, and the clean ones made by the script?
- Is there a `set.seed()` before anything random?
- Does it stop if the data are wrong?

### Practice

1. Translate into dplyr: `subset(visits, month == "May")`, then sorted by `kg`.
2. Rewrite `round(mean(sqrt(c(4, 9, 16))), 1)` with pipes. Which one do you find easier to read?
3. Why does `library(ggplot3)` fail, and what does the message tell you?
4. A report says “12 hives” in a sentence typed by hand, and a table below it shows 13. How does Quarto prevent that?

## Project: the report of the season

It is October. Your bee club asks for one page: how much each hive gave, whether the sun matters, and what you would do next year. The notes are in a file, and they are as untidy as notes are.

```text file=season.csv
date,hive,place,kg_taken
2026-05-24,Oak,shade,11
2026-05-24,brook,shade,9
2026-05-24,Wall,sun,17
2026-05-24,gate,sun,14
2026-05-24,barn,sun,15
2026-05-24,pond,shade,?
2026-07-12,oak,shade,16
2026-07-12,Brook ,shade,13
2026-07-12,wall,sun,21
2026-07-12,gate,sun,22
2026-07-12,barn,sun,17
2026-07-12,pond,shade,14
2026-07-12,pond,shade,14
```

### Step 1: a function that reads and checks

All the cleaning goes into one function in a file of its own. The report uses it, and so do the tests.

```r file=read_season.R
read_season <- function(path) {
  d <- read.csv(path, na.strings = c("", "?"))
  wanted <- c("date", "hive", "place", "kg_taken")
  if (!identical(names(d), wanted)) {
    stop("expected the columns ", paste(wanted, collapse = ", "))
  }
  d$date  <- as.Date(d$date)
  d$hive  <- tolower(trimws(d$hive))
  d$place <- factor(d$place, levels = c("shade", "sun"))
  d <- unique(d)

  stopifnot(
    "a date is missing or wrong" = !is.na(d$date),
    "unknown place" = !is.na(d$place),
    "weight out of range" = is.na(d$kg_taken) |
      (d$kg_taken >= 0 & d$kg_taken < 60)
  )
  d
}
```

A missing weight is allowed, because a missing weight is something that happens. A place other than sun or shade isn’t.

```r run
source("read_season.R")
season <- read_season("season.csv")
nrow(season)
season[is.na(season$kg_taken), ]
```

```output
[1] 12
        date hive place kg_taken
6 2026-05-24 pond shade       NA
```

`source()` runs another script, and after it the function exists. Thirteen lines came in and twelve are left, since pond was typed twice in July. One weight is missing.

### Step 2: totals by hive, and a decision

Pond has a value for July and none for May. Its total would be 14, which is too low for a hive that was harvested twice. The honest solution is to leave pond out of the comparison and to say so.

```r run
source("read_season.R")
season <- read_season("season.csv")

total <- aggregate(kg_taken ~ hive + place, data = season,
                   FUN = sum, na.action = na.pass)
total
complete <- subset(total, !is.na(kg_taken))
tapply(complete$kg_taken, complete$place, mean)
```

```output
   hive place kg_taken
1 brook shade       22
2   oak shade       27
3  pond shade       NA
4  barn   sun       32
5  gate   sun       36
6  wall   sun       38
   shade      sun
24.50000 35.33333
```

`na.action = na.pass` lets the missing value through, so pond’s total becomes `NA`. Without it, `aggregate()` drops the row with the gap before adding up, and pond would appear with 14 kilos and no warning at all. Try it.

### Step 3: when was the honey made?

Dates can be cut up and subtracted.

```r run
source("read_season.R")
season <- read_season("season.csv")

season$month <- format(season$date, "%B")
tapply(season$kg_taken, season$month, sum, na.rm = TRUE)

days <- unique(season$date)
diff(days)
format(days, "%d %b")
```

```output
July  May
 103   66
Time difference of 49 days
[1] "24 May" "12 Jul"
```

`format()` turns a date into text: `%B` is the name of the month, `%b` the short name, `%d` the day. The names come in the language your computer is set to. `diff()` says how many days lie between the two harvests. July comes before May because the names are plain text now, and text goes by the alphabet.

### Step 4: chance or not?

Two hives in the shade have a full record, and three in the sun. That is very little. The shuffle from the chapter on chance can still say how little, and with five hives we can list every possible way to deal out the labels.

```r run
kg <- c(brook = 22, oak = 27, barn = 32, gate = 36, wall = 38)
seen <- mean(kg[3:5]) - mean(kg[1:2])
seen

pairs <- combn(5, 2)
gaps <- apply(pairs, 2, function(i) mean(kg[-i]) - mean(kg[i]))
length(gaps)
mean(gaps >= seen)
```

```output
[1] 10.83333
[1] 10
[1] 0.1
```

`combn(5, 2)` gives all the ways to pick two hives out of five, one per column, and `apply(…, 2, …)` runs a function on each column. There are ten ways. Ours is the most extreme of them, one in ten. Even a perfect result can’t get below one in ten with five hives. So the report may say “it looks as if”, and may not say “we have shown”.

### Step 5: the report

Now everything together. The script writes a text file and a chart, and every number in the text comes from the data.

```r file=report.R
source("read_season.R")
season <- read_season("season.csv")

total <- aggregate(kg_taken ~ hive + place, data = season,
                   FUN = sum, na.action = na.pass)
left_out <- total$hive[is.na(total$kg_taken)]
total <- subset(total, !is.na(kg_taken))
total <- total[order(-total$kg_taken), ]
means <- tapply(total$kg_taken, total$place, mean)

png("report.png", width = 1200, height = 800, res = 150)
barplot(rev(total$kg_taken), names.arg = rev(total$hive),
        horiz = TRUE, las = 1, xlab = "Honey taken in 2026 (kg)",
        main = paste("Best hive:", total$hive[1]),
        col = ifelse(rev(total$place) == "sun", "grey40", "grey80"))
legend("bottomright", c("sun", "shade"),
       fill = c("grey40", "grey80"))
invisible(dev.off())

lines <- c(
  "HONEY 2026",
  sprintf("%-6s %-6s %3d kg", total$hive, total$place,
          as.integer(total$kg_taken)),
  "",
  sprintf("Average in the sun:   %.1f kg (%d hives)",
          means["sun"], sum(total$place == "sun")),
  sprintf("Average in the shade: %.1f kg (%d hives)",
          means["shade"], sum(total$place == "shade")),
  paste("Left out, a weight is missing:",
        paste(left_out, collapse = ", ")),
  "Too few hives to be sure that the place is the reason."
)
writeLines(lines, "report.txt")
```

```r run
source("report.R")
cat(readLines("report.txt"), sep = "\n")
file.exists("report.png")
```

```output
HONEY 2026
wall   sun     38 kg
gate   sun     36 kg
barn   sun     32 kg
oak    shade   27 kg
brook  shade   22 kg

Average in the sun:   35.3 kg (3 hives)
Average in the shade: 24.5 kg (2 hives)
Left out, a weight is missing: pond
Too few hives to be sure that the place is the reason.
[1] TRUE
```

`sprintf()` fills values into a pattern, and it does so for the whole column at once: five hives, five lines. The chart shows five bars lying on their side, the longest at the top, dark for the sun and light for the shade.

What to do next year? Weigh every hive at each visit, write “broken scale” when it is broken, and put two of the shady hives in the sun. If the same hives do better there, you have learned something that five bars can’t show.

### Step 6: test the reader

Next year’s file will have new mistakes. Check that the function refuses what it should refuse.

```r run
source("read_season.R")

refuses <- function(rows) {
  file <- tempfile(fileext = ".csv")
  writeLines(c("date,hive,place,kg_taken", rows), file)
  tryCatch({ read_season(file); FALSE }, error = function(e) TRUE)
}

stopifnot(
  !refuses("2026-05-24,oak,sun,12"),
  !refuses("2026-05-24,oak,sun,?"),
  refuses("2026-05-24,oak,moon,12"),
  refuses("2026-05-24,oak,sun,120"),
  nrow(read_season("season.csv")) == 12
)
cat("the reader works\n")
```

```output
the reader works
```

The first two lines are as important as the rest. A function that refuses everything would pass a test that only looks for refusals.

### Practice

1. Add the share of each hive in the total harvest, in per cent, to the table. Do the shares have to add up to 100?
2. The club wants the best hive of each place. Find it.
3. A date in the file reads `24/05/2026`. What happens, and is it what you want?
4. Change the report so that it works when no hive was left out. What would it print now?
5. Turn the report into a function `make_report(input, output)`, and say what that makes possible.

## Quick reference

### Look at data

| Write | Get |
| --- | --- |
| `str(d)`, `head(d)`, `summary(d)` | Structure, first rows, an overview |
| `nrow(d)`, `names(d)`, `class(x)` | Rows, column names, type |
| `table(x)`, `unique(x)` | Counts, the different values |
| `colSums(is.na(d))` | Gaps in each column |
| `?mean`, `example(mean)` | Help, examples that run |

### Choose and change

| Write | Get |
| --- | --- |
| `x[2]`, `x[-1]`, `x[x > 3]` | Second, all but the first, those above 3 |
| `d$kg`, `d[d$kg > 3, ]` | A column, some rows (mind the comma) |
| `d[order(-d$kg), ]` | Sorted, largest first |
| `d$new <- d$kg * 2` | A new column |
| `x %in% c("a", "b")` | Is each value one of these? |
| `ifelse(x > 3, "big", "small")` | An answer for each value |

### Text and dates

| Write | Get |
| --- | --- |
| `paste("a", 1)`, `paste0("a", 1)` | `a 1`, `a1` |
| `sprintf("%.1f kg", 2.345)` | `2.3 kg` |
| `toupper()`, `trimws()`, `nchar()` | Capitals, no outer spaces, length |
| `gsub("a", "b", x)`, `grepl("a", x)` | Replace all, does it contain? |
| `strsplit("a,b", ",")[[1]]` | The pieces |
| `as.Date("2026-05-24")`, `Sys.Date()` | A date, today |
| `format(date, "%d %B %Y")` | 24 May 2026 |

### Files, groups, statistics

| Write | Does |
| --- | --- |
| `read.csv(f)`, `write.csv(d, f, row.names = FALSE)` | Read, write |
| `tapply(x, g, mean)` | One number for each group |
| `aggregate(y ~ g, d, mean)` | The same as a table |
| `merge(a, b, by = "id", all.x = TRUE)` | Join, keep all of a |
| `mean()`, `median()`, `sd()`, `quantile()` | With `na.rm = TRUE` for gaps |
| `t.test(a, b)`, `cor(x, y)` | Two averages, two measurements |
| `lm(y ~ x, d)`, `predict(fit, new)` | Fit a line, use it |

## Answers

### Your first questions

1. It prints 10 and then 5. `x * 2` calculates a new value and shows it, but nothing stores it, so `x` is still 5.
2. The function is called `mean`, with a small m, and a closing bracket is missing at the end. In the console you would notice the bracket first: R shows a `+` in place of `>`, which means it is waiting for the rest. Press Esc to get out of that.
3. Subtract once, and R does it for every hive.

   ```r run
   weights <- c(31.2, 28.4, 35.1)
   weights - 21
   ```

   ```output
   [1] 10.2  7.4 14.1
   ```

4. Either of these works. `range()` gives the smallest and the largest value, and `diff()` the distance between neighbours.

   ```r run
   weights <- c(31.2, 28.4, 35.1)
   max(weights) - min(weights)
   diff(range(weights))
   ```

   ```output
   [1] 6.7
   [1] 6.7
   ```

5. The colon can count down by itself, and `rev()` turns any vector round.

   ```r run
   10:1
   rev(1:10)
   ```

   ```output
    [1] 10  9  8  7  6  5  4  3  2  1
    [1] 10  9  8  7  6  5  4  3  2  1
   ```

### Vectors: a whole column at once

1. 5 and 15. The brackets keep the places marked TRUE. When you write `kg[kg > 30]`, a vector like this one is made for you.
2. Ask the question once, then count it and locate it.

   ```r run
   rain <- c(0, 4, 12, 0, 1, 0, 7)
   sum(rain > 0)
   which(rain > 0)
   ```

   ```output
   [1] 4
   [1] 2 3 5 7
   ```

3. The dry days have to go before the average is taken. `mean(rain)` would divide by seven.

   ```r run
   rain <- c(0, 4, 12, 0, 1, 0, 7)
   mean(rain[rain > 0])
   ```

   ```output
   [1] 6
   ```

4. One equals sign doesn’t compare. Inside square brackets R ignores the name and reads `kg[30]`, the thirtieth value, which doesn’t exist:

   ```r run
   kg <- c(30, 28, 30)
   kg[kg = 30]
   kg[kg == 30]
   ```

   ```output
   [1] NA
   [1] 30 30
   ```

   Comparing numbers with decimals has its own problem. `0.1 + 0.2 == 0.3` is FALSE, because computers store decimals with tiny errors. Use `abs(kg - 30) < 0.05` for “close enough to 30”.
5. `%02d` means a whole number, two digits wide, filled up with zeros.

   ```r run
   sprintf("week-%02d", 1:5)
   ```

   ```output
   [1] "week-01" "week-02" "week-03" "week-04" "week-05"
   ```

6. Brackets work on the left side of the arrow too, and change only the places they choose.

   ```r run
   kg <- c(28.4, NA, 31)
   kg[is.na(kg)] <- mean(kg, na.rm = TRUE)
   kg
   ```

   ```output
   [1] 28.4 29.7 31.0
   ```

   Say so in your report if you do this. You have invented a measurement.

### Data frames

1. Zero. No hive is that heavy, and a table without rows is still a table. It keeps its columns, so the rest of a script can go on working with it.
2. The brackets go after the column, and a single column needs no comma.

   ```r run
   hives <- data.frame(
     name  = c("oak", "brook", "wall", "gate"),
     queen = c(2025, 2024, 2025, 2023)
   )
   hives$name[hives$queen <= 2024]
   ```

   ```output
   [1] "brook" "gate"
   ```

3. Two columns divided by each other give a new column.

   ```r run
   hives <- data.frame(
     name = c("oak", "brook", "wall", "gate"),
     kg   = c(31.2, 28.4, 35.1, 26.9),
     frames = c(8, 6, 10, 5)
   )
   hives$per_frame <- round(hives$kg / hives$frames, 1)
   hives[order(hives$per_frame), ]
   ```

   ```output
      name   kg frames per_frame
   3  wall 35.1     10       3.5
   1   oak 31.2      8       3.9
   2 brook 28.4      6       4.7
   4  gate 26.9      5       5.4
   ```

   The row names stay with their rows, which is why they now read 3, 1, 2, 4. They tell you where each row came from.
4. `hives["kg"]` is a data frame with one column. `hives$kg` is the vector inside. `mean()` works on the vector and gives `NA` with a warning for the data frame.
5. Without `levels`, the order would be L, M, S.

   ```r run
   size <- factor(c("M", "S", "L", "M"), levels = c("S", "M", "L"))
   table(size)
   ```

   ```output
   size
   S M L
   1 2 1
   ```

### From a file to a clean table

1. The spelling, for one: the file was called `notes.csv`. Then the folder. `getwd()` says where R is looking, and `list.files()` says what it can see there.
2. `NA`, with a warning, because the comma isn’t part of a number to R. Here it separates thousands, so it should go: `as.numeric(gsub(",", "", "1,250"))` gives 1250. In our neighbour’s file the comma was a decimal point. Look at the data and decide. No function can know.
3. Tidy the text first, then ask one question about it.

   ```r run
   x <- c("Yes", "no ", "YES", "n")
   tolower(trimws(x)) %in% c("yes", "y")
   ```

   ```output
   [1]  TRUE FALSE  TRUE FALSE
   ```

   `%in%` asks, for each value on the left, whether it is somewhere on the right. Anything unexpected becomes FALSE, so check with `table(x)` first.
4. The comparison gives `NA` for the missing weight, and `[` would show a row full of `NA` for it. `subset()` drops such rows.

   ```r run
   notes <- data.frame(
     date = as.Date(c("2026-04-01", "2026-04-08", "2026-04-15")),
     hive = "south",
     kg = c(31.2, NA, 33.8)
   )
   subset(notes, kg > 30, select = c(date, kg))
   ```

   ```output
           date   kg
   1 2026-04-01 31.2
   3 2026-04-15 33.8
   ```

5. A gap says “unknown”. A zero says that the hive weighed nothing. It goes into every average and every chart without a warning, and later you can’t tell the false zeros from real ones. For rain in millimetres, where zero is an ordinary value, you would never find them.

### Groups, and two tables at once

1. Values, groups, function, in that order.

   ```text file=visits.csv
   hive,place,month,kg
   oak,shade,May,11
   oak,shade,June,16
   brook,shade,May,9
   brook,shade,June,13
   wall,sun,May,17
   wall,sun,June,21
   gate,sun,May,14
   gate,sun,June,22
   ```

   ```r run
   visits <- read.csv("visits.csv")
   tapply(visits$kg, visits$hive, sum)
   ```

   ```output
   brook  gate   oak  wall
      22    36    27    38
   ```

2. The grid is a table with rows and columns, so you can subtract one column from the other.

   ```r run
   visits <- read.csv("visits.csv")
   grid <- with(visits, tapply(kg, list(place, month), mean))
   grid[, "June"] - grid[, "May"]
   ```

   ```output
   shade   sun
     4.5   6.0
   ```

   The sun, by a kilo and a half. With two hives in each group, that could be chance. The chapter on statistics is about how to tell.
3. “The largest number of kilos by hive, from the table visits.” If you can say a line aloud, you can usually write it.
4. The keys don’t match. Perhaps one table says `Oak` and the other `oak`, or one has spaces at the end. Compare them: `head(a$hive)`, `head(b$hive)` and `intersect(a$hive, b$hive)`.
5. Counting needs no values, only the groups.

   ```r run
   visits <- read.csv("visits.csv")
   table(visits$place, visits$month)
   ```

   ```output
           June May
     shade    2   2
     sun      2   2
   ```

### Charts that say something

1. Points. Each moment of watching gives one temperature and one number of bees, and you want to see whether the cloud leans. A line would join measurements that have nothing to do with each other.
2. The first bar is 5 units long on paper and the second 10, so it looks twice as large. The real difference is 5 out of 95, about five per cent.
3. The file is opened before drawing and closed after.

   ```r run
   png("days.png", width = 900, height = 600, res = 150)
   plot(1:4, c(3, 5, 4, 8), type = "l", main = "Busiest on day 4",
        xlab = "Day", ylab = "Visits")
   invisible(dev.off())
   file.exists("days.png")
   ```

   ```output
   [1] TRUE
   ```

4. The breaks are the edges of the ranges, so three ranges need four numbers.

   ```r run
   x <- c(2, 3, 7, 8, 9, 14)
   hist(x, breaks = c(0, 5, 10, 15), plot = FALSE)$counts
   ```

   ```output
   [1] 2 3 1
   ```

   A value exactly on an edge, such as 5, is counted in the lower range.
5. Something like “Wall and gate gave more than half of the honey”. (They did: 74 of 123 kilos.) A reader who sees nothing but the title now knows the result.

### Your own functions

1. 12, then 5. The function adds one to its own `x` and doubles that. The `x` outside is another object with the same name.
2. It works on a whole column without any extra effort, since every step in it does.

   ```r run
   to_f <- function(celsius) celsius * 9 / 5 + 32
   to_f(c(0, 20, 35))
   ```

   ```output
   [1] 32 68 95
   ```

   Thirty-five degrees is what bees keep their brood at, by the way.
3. The second `ifelse()` stands in the place of “no” in the first.

   ```r run
   label_kg <- function(x) {
     ifelse(x < 25, "light", ifelse(x <= 30, "normal", "heavy"))
   }
   label_kg(c(23.5, 30, 31.2, NA))
   ```

   ```output
   [1] "light"  "normal" "heavy"  NA
   ```

   A third one inside that would be hard to read. Use `cut()` then.
4. `nchar()` gives all the lengths at once, and `which.max()` the place of the largest.

   ```r run
   hives <- c("oak", "brook", "gate")
   hives[which.max(nchar(hives))]
   ```

   ```output
   [1] "brook"
   ```

5. Check before you calculate.

   ```r run fail
   avg <- function(x, digits = 1) {
     if (!is.numeric(x)) stop("avg() needs numbers, got ", class(x))
     round(mean(x, na.rm = TRUE), digits)
   }
   avg("28.4")
   ```

   ```output
   Error in avg("28.4") : avg() needs numbers, got character
   Execution halted
   ```

   Without the check, `mean("28.4")` gives `NA` and a warning, and `round()` might pass it on to a table where nobody sees the warning.

### Is it real, or is it chance?

1. The mean is 39.5 and the median 21.5.

   ```r run
   kg <- c(20, 22, 21, 95)
   mean(kg)
   median(kg)
   ```

   ```output
   [1] 39.5
   [1] 21.5
   ```

   The median describes three of the four hives well. But first find out about the 95. If it was a typing error for 25, both numbers change.
2. `replace = TRUE` puts the coin back after each toss. Without it, R runs out after two.

   ```r run
   set.seed(1)
   toss <- sample(c("heads", "tails"), 100, replace = TRUE)
   table(toss)
   ```

   ```output
   toss
   heads tails
      49    51
   ```

   It isn’t 50 to 50, and that is normal: exactly 50 heads come up only about 8 times in a hundred tries. If somebody shows you a hundred tosses with exactly 50 heads every time, they made them up.
3. If the groups didn’t matter at all, you would still see a gap like yours in about four of ten shuffles, so these data give you no reason to believe in a difference. They don’t show that there is none.
4. Size, perhaps: big villages have more roofs for storks and more families. Or place, since storks and large families may both be more common in the country. Two things that follow from a third go together without touching.
5. A difference of nothing at all fits these data, and so does one of almost five kilos in favour of the first group. You need more hives before you can say which.

### A line through the points

1. 3 + 2 × 7 is 17 kilos. The 2 says that of two hives, the one with one more frame gave two kilos more, on average.
2. `cars` comes with R, so there is nothing to load.

   ```r run
   coef(lm(dist ~ speed, data = cars))
   ```

   ```output
   (Intercept)       speed
    -17.579095    3.932409
   ```

   About 3.9 feet more for each mile per hour. The data are very old, as `?cars` admits. Don’t test it on the road.
3. About 100 kilos. No hive in the data had more than 10 frames, and nothing says that the line stays straight up to 40. It will also hardly fit into a hive.
4. `abs()` drops the sign, since being too low counts as much as being too high.

   ```r run
   hives <- data.frame(
     frames = c(4, 5, 6, 6, 7, 8, 9, 10),
     honey  = c(9, 12, 13, 16, 17, 18, 23, 24)
   )
   fit <- lm(honey ~ frames, data = hives)
   worst <- which.max(abs(residuals(fit)))
   hives[worst, ]
   round(residuals(fit)[worst], 1)
   ```

   ```output
     frames honey
   4      6    16
     4
   1.7
   ```

5. It depends on what you want. To predict a single hive, 0.3 is weak, because most of the differences come from things you didn’t measure. To learn whether frames matter, and by how much, the slope and its uncertainty are the answer, and they can be clear even when single hives are all over the place.

### The tidyverse, and reports others can run

1. `visits |> filter(month == "May") |> arrange(kg)`. For the largest first, write `arrange(desc(kg))`.
2. Each step moves to its own place in the line.

   ```r run
   c(4, 9, 16) |> sqrt() |> mean() |> round(1)
   ```

   ```output
   [1] 3
   ```

   With three steps, many prefer the pipe, because the first thing that happens is written first. With one step, `mean(x)` is clearer than `x |> mean()`.
3. There is no package with that name on your computer.

   ```r run fail
   library(ggplot3)
   ```

   ```output
   Error in library(ggplot3) : there is no package called ‘ggplot3’
   Execution halted
   ```

   The same message appears when the name is right and you haven’t installed the package yet. Check the spelling, then use `install.packages()`.
4. The number in the sentence is calculated: `{r} nrow(honey)` counts the rows each time the report is made. Text typed by hand knows nothing about the data.

### Project: the report of the season

1. Divide each value by the sum of all.

   ```r run
   kg <- c(wall = 38, gate = 36, barn = 32, oak = 27, brook = 22)
   share <- round(100 * kg / sum(kg), 1)
   share
   sum(share)
   ```

   ```output
    wall  gate  barn   oak brook
    24.5  23.2  20.6  17.4  14.2
   [1] 99.9
   ```

   The exact shares add up to 100. Rounded ones may miss it by a little, here or in another year. Leave it and add a note. Nobody should bend a number to make the sum look nice.
2. If the table is sorted from high to low, the first row of each place is the best. `duplicated()` marks everything that has appeared before.

   ```r run
   total <- data.frame(
     hive  = c("wall", "gate", "barn", "oak", "brook"),
     place = c("sun", "sun", "sun", "shade", "shade"),
     kg    = c(38, 36, 32, 27, 22)
   )
   total[!duplicated(total$place), ]
   ```

   ```output
     hive place kg
   1 wall   sun 38
   4  oak shade 27
   ```

3. It depends on the first date in the file, because `as.Date()` picks the format from the first one it can read.

   ```r run
   as.Date(c("2026-05-24", "24/05/2026"))
   as.Date("24/05/2026")
   ```

   ```output
   [1] "2026-05-24" NA
   [1] "24-05-20"
   ```

   In the middle of a good file it becomes `NA`, and our check stops with “a date is missing or wrong”. On its own, it turns into the year 24, which no beekeeper remembers. Checking that `d$date > as.Date("2000-01-01")` would catch that too.
4. It would print the sentence with nothing after the colon. Build the line only when it is needed: `if (length(left_out) > 0) paste(…)`. When the condition is FALSE, `if` gives `NULL`, and `c()` drops it, so the line disappears from the report.
5. Put the body of the script in `make_report <- function(input, output) { … }` and replace the two file names with the arguments. Then a loop can write the reports of ten years, and a test can run the whole thing on a small invented file.

