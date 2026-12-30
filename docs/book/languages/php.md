# PHP

## Your first page

Crow Hut stands at 2,100 metres. Edda runs it, and every evening she writes the soup, the weather and the number of free beds on a board by the door. Hikers down in the valley would like to know before they start walking.

A fixed web page would be wrong by tomorrow. She needs a page that is put together at the moment somebody asks for it.

```php run
<?php
$soup = "lentil";
$beds = 14 - 9;
?>
<h1>Crow Hut</h1>
<p>Tonight: <?= $soup ?> soup.</p>
<p>Free beds: <?= $beds ?></p>
```

```output
<h1>Crow Hut</h1>
<p>Tonight: lentil soup.</p>
<p>Free beds: 5</p>
```

A PHP file is a text that is passed on as it is, except for the parts between `<?php` and `?>`. Those are run. `<?= ... ?>` runs too, and leaves its result in that place. So the HTML around the code came out unchanged, and the two gaps were filled.

Names that begin with a dollar sign are **variables**. `$soup` holds a text and `$beds` holds a number that PHP worked out.

### Get PHP

PHP runs on the server, not in the browser. For learning, your own computer is the server. Open a terminal and type:

```console
php --version
```

If the command isn’t found, install it. On a Mac, use Homebrew: `brew install php`. On Linux, the package is called `php-cli` or `php`. Debian and Ubuntu also need `php-mbstring` and `php-sqlite3` for later chapters. On Windows, follow the instructions under Downloads at php.net, and switch on `mbstring` and `pdo_sqlite` in the file `php.ini`. This book was run with PHP 8.3, and newer versions will do.

### Two ways to run it

Make a folder `crow-hut`, and save the program above in it as `index.php`. In the terminal, go to that folder. This prints the result as text:

```console
php index.php
```

And this starts a small web server for testing:

```console
php -S localhost:8000
```

Leave it running and open `http://localhost:8000` in your browser. There is the page. Now choose “View page source”. You see plain HTML and no PHP, because the code did its work before anything was sent. Stop the server with Ctrl+C.

Don’t open the file with a double-click. The browser would then read the raw file, and it can’t run PHP.

### Only code

Much of this book uses PHP without any HTML, because it is easier to see what happens. Then the file starts with `<?php` and never closes it. `echo` prints.

```php run
<?php
echo "Beds: ", 14 - 9, "\n";
echo 'Soup: lentil\n';
echo "\n";
echo "That was the board.\n";
```

```output
Beds: 5
Soup: lentil\n
That was the board.
```

`\n` in double quotes is a new line. In single quotes it stays as it is, two characters. Every statement ends with a semicolon.

A line that begins with `//` is a **comment**, for people only. `/* ... */` holds a longer one.

### When it goes wrong

Leave out one semicolon:

```php run fail
<?php
echo "Lentil soup\n"
echo "Free beds: 5\n";
```

```output
PHP Parse error:  syntax error, unexpected token "echo", expecting "," or ";" in main.php on line 3
```

The message says that something is wrong on line 3. Line 3 is fine. PHP was still waiting for the end of line 2 when it found the word `echo`, and complained there. When a syntax error points at a good line, look at the end of the one above.

On a web page you may see nothing but white. Many installations hide errors from visitors, for a good reason. While you’re learning, start the server with errors switched on:

```console
php -d display_errors=1 -S localhost:8000
```

### Practice

1. What does the browser get from `<p><?= 3 * 4 ?></p>`? And from `<p>3 * 4</p>`?
2. Change the first program so that it shows the number of guests as well, in a variable of its own, and works out the free beds from it.
3. This program prints `Soup: $soup`. Why, and what are two ways to repair it?

   ```php
   <?php
   $soup = "pea";
   echo 'Soup: $soup';
   ```

4. You open `index.php` in the browser and see the PHP code itself. What went wrong?

## Values and choices

A bed costs 32, and members of the hiking club pay less. Children under six sleep for nothing.

```php run
<?php
$age = 34;
$member = true;

if ($age < 6) {
    $price = 0;
} elseif ($member) {
    $price = 32 * 0.75;
} else {
    $price = 32;
}

echo "Price: $price\n";
echo "Three nights: " . $price * 3 . "\n";
```

```output
Price: 24
Three nights: 72
```

`if` runs the first block whose condition is true and skips the others. The dot joins texts, and the plus sign only adds numbers. In double quotes, `$price` is replaced by its value. A calculation in quotes isn’t carried out, so the last line uses dots.

### Kinds of values

`var_dump` shows a value together with its type. It is the tool you’ll use most when something puzzles you.

```php run
<?php
var_dump(7, 7.0, "7", true, null);
var_dump(7 / 2, intdiv(7, 2), 7 % 2);
```

```output
int(7)
float(7)
string(1) "7"
bool(true)
NULL
float(3.5)
int(3)
int(1)
```

The types are **int** for whole numbers, **float** for numbers with decimals, **string** for text, and **bool** for true and false. `null` means there is no value. The last line divides in three ways: with decimals, without the rest, and only the rest.

Like most languages, PHP can’t store every decimal fraction exactly, and small errors add up. Keep money in whole cents and divide by 100 when you show it.

```php run
<?php
$cents = 2450 * 3;
echo number_format($cents / 100, 2), "\n";
var_dump(0.1 + 0.2 == 0.3);
```

```output
73.50
bool(false)
```

### Equal, and really equal

A form sends everything as text. So is the text `"5"` the same as the number 5?

```php run
<?php
var_dump("5" == 5);
var_dump("5" === 5);
var_dump("1e3" == "1000");
```

```output
bool(true)
bool(false)
bool(true)
```

Two equals signs try to convert the values until they can be compared. That gives strange friends, as the third line shows: `1e3` is a way to write one thousand, so two different texts count as equal. Imagine those were passwords. Three equals signs ask for the same type and the same value. Use `===` and `!==` always.

### Match

When one value decides between several results, `match` is shorter than a row of `elseif`.

```php run
<?php
$wind = 55;

$flag = match (true) {
    $wind >= 70 => "red, stay inside",
    $wind >= 40 => "yellow, take care",
    default => "green",
};
echo "$wind km/h: $flag\n";
```

```output
55 km/h: yellow, take care
```

`match` compares with `===` and gives back a value. With `match (true)`, each line can hold a condition, and the first true one is taken. If nothing fits and there is no `default`, the program stops with an error. `switch` is the older relative. It compares loosely and runs on into the next case unless you write `break`.

### Something missing

`??` means “or this, if there is nothing there”.

```php run
<?php
$note = null;
echo $note ?? "no message today", "\n";
echo $warden ?? "nobody", "\n";
```

```output
no message today
nobody
```

`$warden` was never set, and still there is no complaint. You’ll use `??` for every value that comes from a form.

### Text

```php run
<?php
$name = "  Zoë Lindqvist ";
$name = trim($name);

echo strlen($name), " ", mb_strlen($name), "\n";
echo mb_strtoupper($name), "\n";
echo str_replace("Lindqvist", "L.", $name), "\n";
var_dump(str_contains($name, "Lind"));
```

```output
14 13
ZOË LINDQVIST
Zoë L.
bool(true)
```

`strlen` counts bytes, and the ë takes two of them. The functions that start with `mb_` count characters. Use those for anything people write.

### Practice

1. What do `"5" + "5"` and `"5" . "5"` give?
2. Write a `match` that turns the number of free beds into a text: 0 is “full”, 1 to 3 is “nearly full”, more is “come on up”.
3. Two people both have `$member = "false";`, read from a file. `if ($member)` treats them as members. Why?
4. Print a price of 1999 cents as `19.99`.

## Arrays and loops

Fourteen beds, nine guests, and each guest has a name, a bed and a soup.

```php run
<?php
$guests = ["Ines", "Omar", "Tove"];
$guests[] = "Ruben";

echo count($guests), " guests, first: $guests[0]\n";

foreach ($guests as $number => $name) {
    echo $number + 1, ". $name\n";
}
```

```output
4 guests, first: Ines
1. Ines
2. Omar
3. Tove
4. Ruben
```

An **array** holds several values. Empty brackets add one at the end. The first has number 0, which is why the list adds 1 for people to read. `foreach` goes through all of them, and gives you the number too if you ask for it.

### Your own keys

The same thing also works as a lookup table. You choose the keys.

```php run
<?php
$soups = ["lentil" => 650, "pea" => 600];
$soups["goulash"] = 890;
unset($soups["pea"]);

foreach ($soups as $soup => $cents) {
    printf("%-10s %6.2f\n", $soup, $cents / 100);
}
echo $soups["tomato"] ?? "no tomato today", "\n";
```

```output
lentil       6.50
goulash      8.90
no tomato today
```

Other languages have two different things for lists and lookups. PHP has one, and it keeps the order in which you added things. `printf` fills in a pattern: `%-10s` is a text ten wide, aligned left, and `%6.2f` a number six wide with two decimals.

Arrays can hold arrays. This is how rows from a database will look:

```php run
<?php
$guests = [
    ["name" => "Ines", "nights" => 2],
    ["name" => "Omar", "nights" => 1],
    ["name" => "Tove", "nights" => 4],
];
$total = 0;
foreach ($guests as $guest) {
    $total += $guest["nights"];
}
echo "Nights: $total\n";
echo "Last: {$guests[2]['name']}\n";
```

```output
Nights: 7
Last: Tove
```

Inside a string, put braces around anything longer than a plain variable.

### Choose, change, sort

Three functions replace many loops. They take a small function as an argument. `fn($x) => ...` is a function without a name that gives back what stands after the arrow.

```php run
<?php
$nights = ["Ines" => 2, "Omar" => 1, "Tove" => 4];

$long = array_filter($nights, fn($n) => $n >= 2);
$bills = array_map(fn($n) => $n * 32, $nights);
arsort($nights);

print_r($long);
echo implode(", ", $bills), "\n";
echo implode(", ", array_keys($nights)), "\n";
```

```output
Array
(
    [Ines] => 2
    [Tove] => 4
)
64, 32, 128
Tove, Ines, Omar
```

`array_filter` keeps the ones for which the function says true. `array_map` changes each one. `print_r` shows an array for people to read, and `implode` glues one together to a text. Its opposite is `explode`.

The sorting functions change the array itself, and their names are a nuisance. `sort` sorts by value and throws the keys away. `asort` keeps the keys, `ksort` sorts by key, and an `r` in the name turns the order round. For rows, say how two of them compare:

```php run
<?php
$rows = [["Ines", 2], ["Omar", 1], ["Tove", 4]];
usort($rows, fn($a, $b) => $b[1] <=> $a[1]);
echo $rows[0][0], "\n";
```

```output
Tove
```

`<=>` gives a number below, equal to or above zero, and that is what `usort` needs. With `$b` on the left, the largest comes first.

### Other loops

```php run
<?php
for ($bed = 1; $bed <= 3; $bed++) {
    echo "Bed $bed\n";
}
$snow = 50;
$days = 0;
while ($snow > 0) {
    $snow -= 15;
    $days++;
}
echo "Gone in $days days\n";
```

```output
Bed 1
Bed 2
Bed 3
Gone in 4 days
```

`for` counts, and `while` goes on as long as its condition is true. `break` leaves a loop and `continue` goes straight to the next round.

### When it goes wrong

```php run
<?php
$guest = ["name" => "Ines"];
echo "Bed: ", $guest["bed"], "\n";
echo "Carry on\n";
```

```output
Bed:
Carry on
PHP Warning:  Undefined array key "bed" in main.php on line 3
```

A missing key gives a warning, and the program goes on with `null`. (The warning is printed on its own channel, so here it stands at the end.) Warnings are easy to ignore, and the wrong values travel on into your data. Treat each one as an error.

### Practice

1. What does `print_r(array_filter([3, 0, 5, 0]))` show? No function is given. Look closely at the keys.
2. From the list of guests with `name` and `nights`, print only the names, separated by commas. `array_column($guests, "name")` helps.
3. Count how often each soup was ordered: `["pea", "lentil", "pea", "pea"]`. Do it with a loop and `??`.
4. This loop should print the last guest, and gives a warning. Why?

   ```php
   <?php
   $guests = ["Ines", "Omar"];
   echo $guests[count($guests)];
   ```

## Functions, files and errors

The price of a night appears on the page, on the bill and in the evening report. Written three times, it will soon be three prices.

```php run
<?php
declare(strict_types=1);

function price(int $nights, bool $member = false): int
{
    $cents = $nights * 3200;
    if ($member) {
        $cents = intdiv($cents * 75, 100);
    }
    return $cents;
}

echo price(2), "\n";
echo price(2, member: true), "\n";
```

```output
6400
4800
```

A **function** is a piece of program with a name. `$nights` and `$member` are its parameters, and `return` hands the result back. The second parameter has a default, so you can leave it out. In the last line it is given by name, and the reader sees what the `true` is about.

The words `int` and `bool` are promises about types, and PHP keeps you to them. The first line, `declare(strict_types=1)`, makes it strict: a text that looks like a number isn’t accepted as one. Put it at the top of each file.

```php run fail
<?php
declare(strict_types=1);

function price(int $nights): int
{
    return $nights * 3200;
}
echo price("two");
```

```output
PHP Fatal error:  Uncaught TypeError: price(): Argument #1 ($nights) must be of type int, string given, called in main.php on line 8 and defined in main.php:4
Stack trace:
#0 main.php(8): price()
#1 {main}
  thrown in main.php on line 4
```

Read the first line of the message: which function, which argument, which type it wanted and what it got. `Stack trace` below shows how the program came there.

A type with a question mark, `?string`, also allows null. `int|float` allows two types. A function that returns nothing has the type `void`.

A function doesn’t see the variables outside it. Whatever it needs goes in through the parameters, so you can understand it without reading the rest of the file.

### Files

The simplest guest book is a text file with one line for each entry.

```php run
<?php
file_put_contents("book.txt", "Ines: Good soup.\n");
file_put_contents("book.txt", "Omar: Cold feet.\n", FILE_APPEND);

$lines = file("book.txt", FILE_IGNORE_NEW_LINES);
foreach (array_reverse($lines) as $line) {
    [$name, $text] = explode(": ", $line, 2);
    echo "$name wrote: $text\n";
}
```

```output
Omar wrote: Cold feet.
Ines wrote: Good soup.
```

Without `FILE_APPEND`, the second line would replace the first. `file` reads the lines into an array, and `file_get_contents` reads everything as one text. `[$name, $text] = ...` takes an array apart. The 2 tells `explode` to stop after two pieces, so a colon in the message does no harm.

For structured data, use JSON. `json_encode` turns an array into text, and `json_decode($text, true)` turns it back into an array.

### Exceptions

Some problems can’t be solved where they happen. A function that reads the weather can’t know what the page wants to show if there is none. It throws an **exception**, and whoever called it decides.

```php run
<?php
function readWind(string $line): int
{
    if (!ctype_digit($line)) {
        throw new InvalidArgumentException("Not a number: $line");
    }
    return (int) $line;
}

foreach (["35", "strong"] as $line) {
    try {
        $wind = readWind($line);
        echo "Wind: $wind km/h\n";
    } catch (InvalidArgumentException $e) {
        echo "Skipped. ", $e->getMessage(), "\n";
    }
}
echo "Done\n";
```

```output
Wind: 35 km/h
Skipped. Not a number: strong
Done
```

`throw` leaves the function at once. PHP looks for the nearest `catch` that fits and goes on there. If there is none, the program ends with “Uncaught”.

Catch only what you can deal with. A `catch` that does nothing hides the fault, and you’ll look for it somewhere else.

On a real server, errors go into a log file, `log_errors=1`, and not onto the page, `display_errors=0`. A message with file names and queries helps an attacker more than it helps your visitors.

### Practice

1. What does this print, and why? `function f() { $x = 5; } $x = 1; f(); echo $x;`
2. Write a function `initials(string $name): string` that turns `"Ines Maria Duarte"` into `"IMD"`.
3. `file("missing.txt")` gives a warning and returns `false`. Write a function that reads the lines, or returns an empty array if the file isn’t there.
4. A function has the type `: int`, and one path through it has no `return`. What happens, and when do you find out?

## Forms, and visitors you can’t trust

A hiker wants to leave a message. The browser sends it, and PHP puts it into an array called `$_POST` before your program starts. Here is a form that sends to its own page.

```php
<form method="post" action="/">
  <label for="name">Name</label>
  <input id="name" name="name" required maxlength="40">
  <label for="text">Message</label>
  <textarea id="text" name="text" required></textarea>
  <button>Sign the book</button>
</form>
```

What someone types in the field with `name="text"` arrives as `$_POST["text"]`. With `method="get"`, the data stands in the address and arrives in `$_GET`: for `/?day=friday`, `$_GET["day"]` is `"friday"`.

You can try the PHP half without a browser by filling the array yourself. That is what the examples in this chapter do.

```php run
<?php
$_POST = ["name" => "Ines", "text" => "Good soup."];

$name = trim($_POST["name"] ?? "");
$text = trim($_POST["text"] ?? "");
echo "<p><b>$name</b>: $text</p>\n";
```

```output
<p><b>Ines</b>: Good soup.</p>
```

It works, and it has a hole you could drive a snowplough through.

### A rude visitor

```php run
<?php
$_POST = ["text" => '<script>alert("boo")</script>'];

echo "<p>", $_POST["text"], "</p>\n";
echo "<p>", htmlspecialchars($_POST["text"]), "</p>\n";
```

```output
<p><script>alert("boo")</script></p>
<p>&lt;script&gt;alert(&quot;boo&quot;)&lt;/script&gt;</p>
```

The first line hands the visitor’s text to every other visitor’s browser as part of your page. The browser sees a script and runs it. It could send everyone to another site, or act in their name. This is **cross-site scripting**, XSS for short.

`htmlspecialchars` replaces the characters that mean something in HTML. `<` becomes `&lt;`, which the browser shows as a harmless `<`. The visitor’s text looks exactly as typed, and stays text.

Do this at the moment you put a value into HTML, every time, wherever the value came from. Put quotes around it in an attribute. Inside a `<script>`, or as a whole address in `href`, it isn’t enough, so keep visitors’ text out of there. Don’t do it earlier. In the database you want the text the visitor wrote. Since you’ll need it on every line, give it a short name:

```php run
<?php
function e(string $text): string
{
    return htmlspecialchars($text);
}
?>
<p>Signed: <?= e("Omar & Tove <3") ?></p>
```

```output
<p>Signed: Omar &amp; Tove &lt;3</p>
```

### Check what arrives

`required` in the form is a courtesy. Anyone can send data without your form, so PHP checks again. Collect the problems, so the visitor hears about all of them at once.

```php run
<?php
function check(array $input): array
{
    $errors = [];
    $name = trim($input["name"] ?? "");
    if ($name === "") {
        $errors["name"] = "Please tell us your name.";
    } elseif (mb_strlen($name) > 40) {
        $errors["name"] = "Up to 40 characters, please.";
    }
    $nights = filter_var($input["nights"] ?? "", FILTER_VALIDATE_INT,
        ["options" => ["min_range" => 1, "max_range" => 14]]);
    if ($nights === false) {
        $errors["nights"] = "Nights must be a number from 1 to 14.";
    }
    return $errors;
}

print_r(check(["name" => " ", "nights" => "two"]));
print_r(check(["name" => "Tove", "nights" => "2"]));
```

```output
Array
(
    [name] => Please tell us your name.
    [nights] => Nights must be a number from 1 to 14.
)
Array
(
)
```

`filter_var` returns the number, or `false` if the text isn’t a whole number in that range. `FILTER_VALIDATE_EMAIL` does the same for the form of an e-mail address. Whether anybody reads the mail there, only a mail can tell.

If there are errors, show the form again with the messages next to the fields and the typed text still in place: `value="<?= e($name) ?>"`. Nobody likes to write a message twice.

### The page that sends twice

After a form is sent, the reload button sends it again, and the guest book has two copies. The cure is to answer with another address instead of a page:

```php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // check and save, then:
    header("Location: /");
    exit;
}
```

`header("Location: /")` tells the browser to fetch the page afresh, now with GET. Reloading that does no harm. `exit` matters, because without it PHP would carry on with the rest of the file. `header` must come before any output, even an empty line above `<?php`. Otherwise you get the message “headers already sent”.

### Practice

1. A page prints `Results for <?= $_GET["q"] ?>`. Write an address that abuses it, and repair the line.
2. Why is it a mistake to save `htmlspecialchars($text)` in the database?
3. A form has a checkbox `name="soup"`. What does `$_POST["soup"]` contain if it isn’t ticked, and how do you read it safely?
4. The price is in a hidden field: `<input type="hidden" name="price" value="3200">`. What can a visitor do, and what do you do about it?

## A guest book in a database

Two hikers change the text file in the same second, and one of the changes can be lost. Files are fine for one writer. For anything more, use a database.

PHP talks to databases through **PDO**. It speaks to SQLite, MySQL, PostgreSQL and others in the same way. SQLite needs no server. (If you haven’t met SQL yet, the SQL part of this book starts at the beginning.)

```php run
<?php
$db = new PDO("sqlite::memory:");

$db->exec("CREATE TABLE entries (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    text TEXT NOT NULL
)");

$add = $db->prepare("INSERT INTO entries (name, text) VALUES (?, ?)");
$add->execute(["Ines", "Good soup."]);
$add->execute(["Omar", "It's cold up here."]);

$rows = $db->query("SELECT name, text FROM entries ORDER BY id DESC");
foreach ($rows as $row) {
    echo "{$row['name']}: {$row['text']}\n";
}
```

```output
Omar: It's cold up here.
Ines: Good soup.
```

`new PDO` makes a connection, and `->` calls something that belongs to it. `sqlite::memory:` is a database that lives only while the program runs, which is good for trying things. To keep the data, name a file: `new PDO("sqlite:" . __DIR__ . "/hut.db")`. `__DIR__` is the folder of the current file. Keep the database outside the folder that the web server hands out, or somebody will download it.

### The question marks

Look at Omar’s message. It has an apostrophe in it, which in SQL ends a text. Glued into the query, it would break it. And a visitor who does this on purpose can do worse:

```php run
<?php
$db = new PDO("sqlite::memory:");
$db->exec("CREATE TABLE entries (name TEXT, secret TEXT)");
$db->exec("INSERT INTO entries VALUES ('Ines', 'bed 4'),
                                       ('Omar', 'bed 7')");
$typed = "x' OR '1' = '1";

$bad = $db->query("SELECT * FROM entries WHERE name = '$typed'");
echo count($bad->fetchAll()), " rows\n";

$good = $db->prepare("SELECT * FROM entries WHERE name = ?");
$good->execute([$typed]);
echo count($good->fetchAll()), " rows\n";
```

```output
2 rows
0 rows
```

There is no guest with that odd name. The first query still returned everything, because the visitor’s quote ended the text and the rest was read as SQL. This is **SQL injection**.

`prepare` sends the query with a gap in it, and `execute` sends the values separately. A value can’t turn into SQL that way. Use it for every query with a variable in it, even if you are sure that the variable is harmless. A gap can hold only a value. If visitors choose a column to sort by, compare their choice with a fixed list. You can also name the gaps, `:name`, and pass `["name" => $name]`.

Old tutorials use `mysql_query`. It was removed from the language in PHP 7, so close that tab.

### Reading

| Call | Gives |
| --- | --- |
| `$q->fetchAll()` | all rows, as an array |
| `$q->fetch()` | the next row, or `false` |
| `$q->fetchColumn()` | one value from the next row |
| `$db->lastInsertId()` | the `id` of the row you added |

Each row comes with both names and numbers as keys unless you ask for names only. Set that once, when you connect:

```php run
<?php
$db = new PDO("sqlite::memory:", options: [
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);
print_r($db->query("SELECT 14 AS beds, 'pea' AS soup")->fetch());
```

```output
Array
(
    [beds] => 14
    [soup] => pea
)
```

### When the database says no

```php run
<?php
$db = new PDO("sqlite::memory:");
$db->exec("CREATE TABLE beds (number INTEGER PRIMARY KEY, guest TEXT)");
$take = $db->prepare("INSERT INTO beds VALUES (?, ?)");

foreach ([[4, "Ines"], [4, "Omar"]] as $try) {
    try {
        $take->execute($try);
        echo "$try[1] has bed $try[0]\n";
    } catch (PDOException $e) {
        echo "$try[1]: refused, code ", $e->getCode(), "\n";
    }
}
```

```output
Ines has bed 4
Omar: refused, code 23000
```

Bed 4 can be taken once, because its number is the primary key. PDO turns the refusal into an exception. Code 23000 is the standard one for a broken rule. `getMessage()` has the details, and those are for your log. The page would say “that bed is taken”.

If two changes belong together, put them between `$db->beginTransaction()` and `$db->commit()`, and call `$db->rollBack()` in the `catch`.

### Practice

1. Repair this line: `$db->query("DELETE FROM entries WHERE id = " . $_GET["id"]);`. There are two problems. One of them isn’t about SQL.
2. Write a function `newest(PDO $db, int $n): array` that returns the last `$n` entries.
3. How do you count the entries with one call and no loop?
4. A search field should find part of a name. `"... WHERE name LIKE '%?%'"` doesn’t work. What does?

## Classes

A booking has a guest, a number of nights and a price, and there are rules for it. As an array, any part of the program can put minus two nights in it, or write `nihgts`.

```php run
<?php
declare(strict_types=1);

class Booking
{
    public function __construct(
        public readonly string $guest,
        public readonly int $nights,
        private bool $member = false,
    ) {
        if ($nights < 1) {
            throw new InvalidArgumentException("At least one night");
        }
    }

    public function cents(): int
    {
        $cents = $this->nights * 3200;
        return $this->member ? intdiv($cents * 75, 100) : $cents;
    }
}

$booking = new Booking("Tove", 2, member: true);
echo "$booking->guest pays {$booking->cents()}\n";
```

```output
Tove pays 4800
```

A **class** is the plan, and `new` makes an **object** from it. `__construct` runs at that moment. The words `public` and `private` in front of its parameters turn them into properties of the object, so nothing has to be written twice. `$this` is the object itself, and the functions of a class are called methods.

- `public` can be used from anywhere, `private` only inside the class.
- `readonly` can be set once and never changed.
- `a ? b : c` is a short if: b when a is true, otherwise c.

A booking with zero nights can’t exist, because the check stands at the only door. The rest of the program needn’t ask again.

```php run fail
<?php
class Booking
{
    public function __construct(public readonly int $nights) {}
}
$booking = new Booking(2);
$booking->nights = 5;
```

```output
PHP Fatal error:  Uncaught Error: Cannot modify readonly property Booking::$nights in main.php:7
Stack trace:
#0 {main}
  thrown in main.php on line 7
```

### A fixed set of choices

Is the state of a bed `"free"`, `"Free"` or `"empty"`? With texts, all three will turn up sooner or later. An **enum** lists what is allowed.

```php run
<?php
enum Soup: string
{
    case Lentil = "lentil";
    case Pea = "pea";

    public function cents(): int
    {
        return match ($this) {
            Soup::Lentil => 650,
            Soup::Pea => 600,
        };
    }
}

echo Soup::Pea->cents(), "\n";
var_dump(Soup::tryFrom("tomato"));
echo count(Soup::cases()), " soups\n";
```

```output
600
NULL
2 soups
```

`tryFrom` turns a text from a form into the enum, or into null if there is no such case. That makes it a good check for a select field.

### Ask for what you need

The guest book needs a database. It doesn’t open one itself. It is given one.

```php run
<?php
declare(strict_types=1);

class GuestBook
{
    public function __construct(private PDO $db)
    {
        $db->exec("CREATE TABLE IF NOT EXISTS entries (
            id INTEGER PRIMARY KEY, name TEXT, text TEXT)");
    }

    public function sign(string $name, string $text): void
    {
        $this->db->prepare("INSERT INTO entries (name, text)
            VALUES (?, ?)")->execute([$name, $text]);
    }

    public function count(): int
    {
        return (int) $this->db->query("SELECT count(*) FROM entries")
            ->fetchColumn();
    }
}

$book = new GuestBook(new PDO("sqlite::memory:"));
$book->sign("Ines", "Good soup.");
echo $book->count(), "\n";
```

```output
1
```

On the server it gets the real database, and in a test an empty one in memory. The class can’t tell the difference. All the SQL is in one place, and the page only says `sign` and `count`.

### Promises between classes

An **interface** lists methods without saying how they work. Any class that `implements` it can be used where the interface is asked for.

```php run
<?php
interface Notifier
{
    public function send(string $text): void;
}
class ScreenNotifier implements Notifier
{
    public function send(string $text): void
    {
        echo "[screen] $text\n";
    }
}
function announce(Notifier $to, int $beds): void
{
    $to->send("Free beds: $beds");
}
announce(new ScreenNotifier(), 5);
```

```output
[screen] Free beds: 5
```

A `MailNotifier` can follow later, and `announce` stays as it is. Classes can also build on another class with `extends`. You’ll do that often with a framework and seldom in your own code.

### Practice

1. Add a method `label()` to `Booking` that returns `"Tove, 2 nights"`, and `"Omar, 1 night"` without the s.
2. What does `echo $booking->member;` do in the first example?
3. Add `Soup::Goulash` to the enum and forget the `match`. When do you notice?
4. When is an array the better choice, and when a class?

## Remember who it is

Every request to a server stands alone. PHP answers and forgets everything. If Edda logs in and clicks on “Delete”, the second request knows nothing about the first.

A **session** solves that. On the first visit PHP makes up a long random number, sends it to the browser as a cookie, and opens a small store on the server under that number. The browser sends the cookie along with every request. Your part is small:

```php
<?php
session_start();
$_SESSION["visits"] = ($_SESSION["visits"] ?? 0) + 1;
?>
<p>You have been here <?= $_SESSION["visits"] ?> times.</p>
```

Save it as `visits.php`, start the test server, open `localhost:8000/visits.php` and reload a few times. Then open it in a private window, and the count starts again, because a private window has no cookie yet.

`session_start()` has to come before any output, as `header` does. The browser only gets the number. What you put into `$_SESSION` stays on the server, so a visitor can’t change it.

### Passwords

Never store a password. Store something that can check one.

```php run
<?php
$hash = password_hash("crow-and-cheese", PASSWORD_DEFAULT);

echo substr($hash, 0, 4), "... ", strlen($hash), " characters\n";
var_dump(password_verify("crow-and-cheese", $hash));
var_dump(password_verify("Crow-and-cheese", $hash));
```

```output
$2y$... 60 characters
bool(true)
bool(false)
```

A **hash** is calculated from the password, and there is no way to calculate back. If someone steals the table, they have to guess, and `password_hash` is slow on purpose so that guessing takes long. It mixes in some random characters too, so two people with the same password have different hashes. That is why you can’t compare hashes with `===`, and need `password_verify`.

Old code uses `md5` or `sha1` for this. Both are quick, which is the opposite of what you want.

### Logging in

```php file=login.php
<?php
function login(PDO $db, string $name, string $password): ?int
{
    $q = $db->prepare("SELECT id, hash FROM wardens WHERE name = ?");
    $q->execute([$name]);
    $row = $q->fetch(PDO::FETCH_ASSOC);
    if ($row === false || !password_verify($password, $row["hash"])) {
        return null;
    }
    return $row["id"];
}
```

```php run
<?php
require "login.php";

$db = new PDO("sqlite::memory:");
$db->exec("CREATE TABLE wardens
    (id INTEGER PRIMARY KEY, name TEXT UNIQUE, hash TEXT)");
$db->prepare("INSERT INTO wardens (name, hash) VALUES (?, ?)")
    ->execute(["Edda", password_hash("crow-and-cheese",
        PASSWORD_DEFAULT)]);

var_dump(login($db, "Edda", "crow-and-cheese"));
var_dump(login($db, "Edda", "1234"));
var_dump(login($db, "Olaf", "1234"));
```

```output
int(1)
NULL
NULL
```

`require` runs another file, and its functions are available from then on. If the file is missing, the program stops.

Unknown name and wrong password give the same answer. A page that says “no such user” helps a stranger find out who has an account.

When `login` returns a number, the page remembers it:

```php
if ($id !== null) {
    session_regenerate_id(true);
    $_SESSION["warden"] = $id;
}
```

`session_regenerate_id` hands out a fresh number at the moment of logging in. If somebody had planted a known number in Edda’s browser, it is now worthless. To log out, empty `$_SESSION` and call `session_destroy()`. Every page that only she may use begins with a check:

```php
if (!isset($_SESSION["warden"])) {
    http_response_code(403);
    exit("Wardens only.");
}
```

Hiding the link to the page isn’t enough. The address still works for anyone who guesses it.

### A form on somebody else’s site

Edda is logged in. In another tab she opens a page with a hidden form that sends itself to `crow-hut.example/delete`. Her browser may add her cookie, and your page thinks that she pressed the button. This is **cross-site request forgery**, CSRF.

Put a secret into your own forms that no other site can know:

```php
$_SESSION["token"] ??= bin2hex(random_bytes(32));
// in the form:
// <input type="hidden" name="token" value="<?= $_SESSION["token"] ?>">

// when the form arrives:
if (!hash_equals($_SESSION["token"], $_POST["token"] ?? "")) {
    http_response_code(400);
    exit("Please load the form again.");
}
```

`??=` sets a value only if there is none yet. Frameworks do all this for you, and after writing it once you know what they are doing. As a second lock, tell PHP to keep the cookie at home. Call this before `session_start()`:

```php
session_set_cookie_params([
    "httponly" => true,     // scripts on the page can't read it
    "secure" => true,       // sent only over https
    "samesite" => "Lax",    // not sent with POST forms from elsewhere
]);
```

`secure` assumes that your site has https. On `localhost` some browsers make an exception for it and some don’t.

### Practice

1. You run `password_hash("soup", PASSWORD_DEFAULT)` twice. Are the results the same? How can `password_verify` still work?
2. The hut wants to send forgotten passwords by mail. What do you answer?
3. A page checks `if ($_COOKIE["is_warden"] === "yes")`. How long does it take a visitor to get in?
4. `session_start()` gives the warning that headers were already sent. Name two things to look for.

## Packages, tests and old advice

Sooner or later you’ll need something that others have written well: sending mail, reading a spreadsheet, making a PDF. **Composer** fetches it for you and remembers which version you use. Get it from getcomposer.org.

### One folder, one project

A file called `composer.json` describes the project.

```json file=composer.json
{
    "require": { "php": "^8.3" },
    "autoload": {
        "psr-4": { "Hut\\": "src/" }
    }
}
```

`composer install` reads it, puts packages into a folder called `vendor`, and writes a `composer.lock` with the exact versions. Commit both `composer` files to Git, and leave `vendor` out. Anyone can make it again with one command. To add a package, type `composer require` and its name. You find them on packagist.org.

Look at a package before you take it. When was the last release? How many others use it? You are inviting its author onto your server.

### Files that load themselves

With forty classes, forty lines of `require` at the top of each file would be tiresome. The `psr-4` line above makes a deal: the class `Hut\Booking` is in `src/Booking.php`.

```php
<?php
// src/Booking.php
declare(strict_types=1);

namespace Hut;

class Booking
{
}
```

```php
<?php
// index.php
require __DIR__ . "/vendor/autoload.php";

use Hut\Booking;

$booking = new Booking();
```

A **namespace** is like a surname for classes. Your `Booking` and the one in some package can both exist, because their full names differ. `use` lets you write the short name in this file. After changing the `autoload` part, run `composer dump-autoload`.

### Tests

How do you know the price is still right after you changed the discount? You could open the page and look. You won’t do that forty times.

A **test** is a small program that checks another one. The idea needs no package:

```php run
<?php
function price(int $nights, bool $member): int
{
    $cents = $nights * 3200;
    return $member ? intdiv($cents * 75, 100) : $cents;
}

function same(mixed $expected, mixed $actual, string $what): void
{
    echo $expected === $actual ? "ok   " : "FAIL ", $what, "\n";
}

same(6400, price(2, false), "two nights");
same(4800, price(2, true), "two nights, member");
same(0, price(0, true), "no nights");
```

```output
ok   two nights
ok   two nights, member
ok   no nights
```

**PHPUnit** does this for whole projects. `composer require --dev phpunit/phpunit` adds it for development only. A test looks like this:

```php
<?php
// tests/BookingTest.php
use Hut\Booking;
use PHPUnit\Framework\TestCase;

class BookingTest extends TestCase
{
    public function testMembersPayLess(): void
    {
        $booking = new Booking("Tove", 2, member: true);
        $this->assertSame(4800, $booking->cents());
    }

    public function testZeroNightsIsRefused(): void
    {
        $this->expectException(InvalidArgumentException::class);
        new Booking("Tove", 0);
    }
}
```

Run it with `vendor/bin/phpunit tests`. Whenever you find a bug, write the test that shows it first and repair it second. That bug won’t come back unnoticed.

### Which old advice to ignore

PHP has been around for a long time, and so have its tutorials. If a page tells you to do something on the left, look for a newer page.

| Old | Today |
| --- | --- |
| `mysql_query(...)` | PDO with `prepare` |
| `md5($password)` | `password_hash` |
| `array(1, 2)` | `[1, 2]` |
| `addslashes` for SQL | prepared statements |
| `include` for each class | Composer’s autoloader |
| `==` | `===` |
| `@` to silence an error | deal with the error |

The site phptherightway.com keeps a longer list with reasons. The official manual at php.net is good too. Below each page are notes from readers, and some of those are older than your phone. Check the date.

### Finding a fault

1. Read the first error, not the last. Later ones are often its children.
2. Put `var_dump($x); exit;` before the place where it goes wrong. Is the value what you thought?
3. Look in the log. The test server prints errors in its terminal window.
4. If the page is white, the program stopped before printing anything. `php -l index.php` checks a file for syntax errors without running it.

### Practice

1. Why is `vendor` left out of Git, but not `composer.lock`?
2. In which file does the autoloader look for `Hut\Kitchen\Soup`, with the `composer.json` above?
3. Write three tests for `initials` from an earlier chapter. Think of names that could break it.
4. Someone puts `@` in front of a call, and the warning is gone. What have they done?

## The guest book, finished

Now the pieces go together: a page with a form, a database, checks, safe output, and a delete button for the warden. Three files, and you know every part of them.

### The book

```php file=GuestBook.php
<?php
declare(strict_types=1);

class GuestBook
{
    public function __construct(private PDO $db)
    {
        $db->exec("CREATE TABLE IF NOT EXISTS entries (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            text TEXT NOT NULL,
            day TEXT NOT NULL)");
    }

    /** Returns the problems. An empty array means it was saved. */
    public function sign(array $input, string $day): array
    {
        $name = trim($input["name"] ?? "");
        $text = trim($input["text"] ?? "");
        $errors = [];
        if ($name === "" || mb_strlen($name) > 40) {
            $errors["name"] = "A name of up to 40 characters, please.";
        }
        if ($text === "" || mb_strlen($text) > 500) {
            $errors["text"] = "A message of up to 500 characters.";
        }
        if ($errors === []) {
            $this->db->prepare("INSERT INTO entries (name, text, day)
                VALUES (?, ?, ?)")->execute([$name, $text, $day]);
        }
        return $errors;
    }

    public function delete(int $id): void
    {
        $this->db->prepare("DELETE FROM entries WHERE id = ?")
            ->execute([$id]);
    }

    public function newest(): array
    {
        return $this->db->query("SELECT * FROM entries
            ORDER BY id DESC LIMIT 20")->fetchAll(PDO::FETCH_ASSOC);
    }
}
```

The day comes in as a parameter. The class could ask the clock itself, but then a test would give a different result every day.

### Test it before there is a page

```php run
<?php
require "GuestBook.php";
$book = new GuestBook(new PDO("sqlite::memory:"));

echo count($book->sign([], "2026-07-01")), " problems\n";
$book->sign(["name" => "Ines", "text" => "Good soup."], "2026-07-01");
$book->sign(["name" => "Bob", "text" => "<b>Hi</b>"], "2026-07-02");
$book->delete(1);

foreach ($book->newest() as $row) {
    echo implode(" | ", $row), "\n";
}
```

```output
2 problems
2 | Bob | <b>Hi</b> | 2026-07-02
```

An empty form is refused with two problems, two entries go in, one is deleted. Bob’s tags are stored as he typed them.

### What the visitor sees

This file only shows things. It expects three variables, `$entries`, `$errors` and `$old`, and knows nothing about databases.

```php file=view.php
<?php function e(string $s): string { return htmlspecialchars($s); } ?>
<!doctype html>
<html lang="en">
<meta charset="utf-8"><title>Crow Hut guest book</title>
<h1>Guest book</h1>
<form method="post" action="/">
  <input type="hidden" name="token" value="<?= e($token) ?>">
  <label>Name
    <input name="name" value="<?= e($old["name"] ?? "") ?>"></label>
  <p><?= e($errors["name"] ?? "") ?></p>
  <label>Message
    <textarea name="text"><?= e($old["text"] ?? "") ?></textarea>
  </label>
  <p><?= e($errors["text"] ?? "") ?></p>
  <button>Sign the book</button>
</form>
<?php foreach ($entries as $entry): ?>
<article>
  <h2><?= e($entry["name"]) ?>, <?= e($entry["day"]) ?></h2>
  <p><?= nl2br(e($entry["text"])) ?></p>
</article>
<?php endforeach ?>
```

`foreach (...):` and `endforeach` are the same loop without braces, which is easier to read between HTML. `nl2br` turns new lines into `<br>`. It comes after `e`, or its own tags would be escaped as well.

```php run
<?php
$token = "abc";
$errors = ["text" => "A message of up to 500 characters."];
$old = ["name" => "Tove \"T\""];
$entries = [["name" => "Bob", "day" => "2026-07-02",
             "text" => "<b>Hi</b>\nBob"]];
require "view.php";
```

```output
<!doctype html>
<html lang="en">
<meta charset="utf-8"><title>Crow Hut guest book</title>
<h1>Guest book</h1>
<form method="post" action="/">
  <input type="hidden" name="token" value="abc">
  <label>Name
    <input name="name" value="Tove &quot;T&quot;"></label>
  <p></p>
  <label>Message
    <textarea name="text"></textarea>
  </label>
  <p>A message of up to 500 characters.</p>
  <button>Sign the book</button>
</form>
<article>
  <h2>Bob, 2026-07-02</h2>
  <p>&lt;b&gt;Hi&lt;/b&gt;<br />
Bob</p>
</article>
```

### The page

```php file=index.php
<?php
declare(strict_types=1);
require __DIR__ . "/GuestBook.php";

session_start();
$_SESSION["token"] ??= bin2hex(random_bytes(32));
$token = $_SESSION["token"];

$book = new GuestBook(new PDO("sqlite:" . __DIR__ . "/../hut.db"));
$errors = [];
$old = [];

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    if (!hash_equals($token, $_POST["token"] ?? "")) {
        http_response_code(400);
        exit("Please load the form again.");
    }
    $errors = $book->sign($_POST, date("Y-m-d"));
    if ($errors === []) {
        header("Location: /");
        exit;
    }
    $old = $_POST;
}
$entries = $book->newest();
require __DIR__ . "/view.php";
```

Read it from top to bottom and it tells the story of one request. Is it a form? Is it our form? Is it filled in? Save, and send the browser to the fresh page. Otherwise show the page, with the errors and the old text if there are any.

The database file lies one folder above, so the web server never hands it out. Put the three files into a folder called `public`, start `php -S localhost:8000 -t public`, and sign your own book.

### Going online

Rent space at a host that offers PHP 8.3 or newer, and upload the files. Check three things there: the site uses https, `display_errors` is off, and only `public` can be reached from outside.

### Practice

1. Add the delete button. It is a small form in each `<article>`, shown only if `$_SESSION["warden"]` is set. What has to be checked on the server?
2. What happens if someone sends `name[]=x` instead of `name=x`, so that `$_POST["name"]` is an array? Try it with `sign`, then repair it.
3. The book has 300 entries and shows 20. Add `?page=2`.
4. A robot signs the book every minute with links to shoes. Think of two defences that don’t annoy hikers.

## A first look at Laravel

You have written the token, the redirect, the escaping and the checks by hand. Every PHP site needs them, so there are frameworks that bring them along. **Laravel** is the best known. This chapter builds the start of a small shop for the hut. The code was run with Laravel 13.

```console
composer create-project laravel/laravel hut-shop
cd hut-shop
php artisan serve
```

The first command makes a folder with a complete, empty application, including an SQLite database. `artisan` is Laravel’s helper on the command line. It starts the test server, and it creates files for you.

### Routes

A **route** connects an address with the code that answers it. They are in `routes/web.php`.

```php
use Illuminate\Support\Facades\Route;

Route::get('/soup/{name}', function (string $name) {
    return "Today: " . e($name);
});
```

`{name}` is a gap, and whatever stands there in the address comes in as a parameter. `e` is the same helper you wrote yourself. Laravel has one too.

### A table

```console
php artisan make:model Product -m
```

This makes a class `Product` and, because of `-m`, a **migration**: a file that describes a change to the database. It is in `database/migrations`. Add two columns to it:

```php
Schema::create('products', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->integer('cents');
    $table->timestamps();
});
```

`php artisan migrate` applies it. The file goes into Git, so everyone’s database gets the same change, in the same order.

The class is in `app/Models/Product.php`. Laravel’s way of working with tables is called **Eloquent**, and an object of this class is one row of `products`.

```php
#[Fillable(['name', 'cents'])]
class Product extends Model
{
}
```

`Fillable` lists the columns that may be filled from a form. Without such a list, a visitor could add a field to the form and set a column you never meant to offer. Older projects write it as `protected $fillable = ['name', 'cents'];` inside the class. The attribute needs a line at the top of the file: `use Illuminate\Database\Eloquent\Attributes\Fillable;`.

### Show and save

```php
use App\Models\Product;
use Illuminate\Http\Request;

Route::get('/shop', function () {
    return view('shop', [
        'products' => Product::orderBy('name')->get(),
    ]);
});

Route::post('/shop', function (Request $request) {
    $data = $request->validate([
        'name' => 'required|max:80',
        'cents' => 'required|integer|min:1',
    ]);
    Product::create($data);
    return redirect('/shop');
});
```

You know all of this. `validate` checks, and if something is wrong it sends the visitor back to the form with the messages. `create` is a prepared `INSERT`. Then comes the redirect that prevents double sending.

The page is a **view**, `resources/views/shop.blade.php`:

```text
<h1>Hut shop</h1>
<ul>
@foreach ($products as $product)
    <li>{{ $product->name }}: {{ $product->cents / 100 }}</li>
@endforeach
</ul>
<form method="post" action="/shop">
    @csrf
    <label>Name <input name="name"></label>
    <label>Cents <input name="cents" type="number"></label>
    <button>Add</button>
</form>
```

`{{ }}` escapes what it prints. `@csrf` adds the hidden token. Forget it and Laravel answers with error 419.

### A test for the whole page

`php artisan make:test ShopTest` makes a file in `tests/Feature`. Inside the class:

```php
use RefreshDatabase;

public function test_a_product_is_listed(): void
{
    Product::create(['name' => 'Map <new>', 'cents' => 450]);

    $this->get('/shop')->assertOk()->assertSee('Map <new>');
}

public function test_a_price_is_needed(): void
{
    $this->post('/shop', ['name' => 'Soup'])
        ->assertSessionHasErrors('cents');
    $this->assertDatabaseCount('products', 0);
}
```

It needs two more lines at the top of the file: `use App\Models\Product;` and `use Illuminate\Foundation\Testing\RefreshDatabase;`. Run it with `php artisan test`. Each test gets an empty database of its own.

### Is it for you?

Laravel saves work once a site has logins, forms and several tables. For one page with one form, your three files are easier to understand and to keep alive. And when Laravel does something you don’t understand, look for the plain PHP it replaces. You’ve written most of it.

### Practice

1. Which address and which method does a browser use when the form in the view is sent, and which route answers?
2. Someone adds `<input name="id" value="1">` to the form with the inspector. What does the application do with it?
3. A colleague changes the migration file after everyone has already run it, and wonders why the new column is missing. What should they do instead?
4. Write a route `/beds/{count}` that answers “full” for 0 and “come on up” otherwise.

## Quick reference

### Text

| Call | Does |
| --- | --- |
| `trim($s)` | removes spaces at both ends |
| `mb_strlen($s)` | counts characters |
| `mb_substr($s, 0, 5)` | takes the first five |
| `str_contains($s, "x")` | is it in there? |
| `str_replace("a", "b", $s)` | replaces |
| `explode(",", $s)` | text to array |
| `implode(", ", $a)` | array to text |
| `sprintf("%05.2f", $n)` | fills a pattern |

### Arrays

| Call | Does |
| --- | --- |
| `count($a)` | how many |
| `$a[] = 1` | adds at the end |
| `in_array(3, $a, true)` | is the value there? (strictly) |
| `isset($a["k"])` | is the key there, and not null? |
| `array_map(fn($x) => $x * 2, $a)` | changes each |
| `array_filter($a, fn($x) => $x > 1)` | keeps some |
| `array_column($rows, "name")` | one field of each row |
| `usort($a, fn($x, $y) => $x <=> $y)` | sorts by your rule |

### Web

| Write | For |
| --- | --- |
| `$_GET["q"] ?? ""` | a value from the address |
| `$_POST["name"] ?? ""` | a value from a form |
| `htmlspecialchars($s)` | every value you put into HTML |
| `header("Location: /"); exit;` | going to another page |
| `session_start()` | before you use `$_SESSION` |
| `password_hash`, `password_verify` | passwords |

### Database

| Write | For |
| --- | --- |
| `new PDO("sqlite:hut.db")` | connecting |
| `$q = $db->prepare("... ?")` | a query with gaps |
| `$q->execute([$value])` | filling them |
| `$q->fetchAll(PDO::FETCH_ASSOC)` | all rows, keys by name |

### On the command line

| Type | To |
| --- | --- |
| `php file.php` | run a file |
| `php -S localhost:8000 -t public` | start a test server |
| `php -l file.php` | check the syntax |
| `composer require name/package` | add a package |
| `vendor/bin/phpunit tests` | run the tests |

## Answers

### Your first page

1. `<p>12</p>` and `<p>3 * 4</p>`. In the second there is no PHP, so nothing is worked out.
2. One number in one place. When a guest leaves, you change `$guests`, and the free beds follow.

   ```php run
   <?php
   $guests = 9;
   $beds = 14 - $guests;
   ?>
   <p>Guests tonight: <?= $guests ?></p>
   <p>Free beds: <?= $beds ?></p>
   ```

   ```output
   <p>Guests tonight: 9</p>
   <p>Free beds: 5</p>
   ```

3. In single quotes, PHP doesn’t look for variables. Use double quotes, or glue the pieces with a dot: `'Soup: ' . $soup`.
4. The file was read without PHP. Either you opened it with a double-click, or the address starts with `file://`. Start the server and use the address with `localhost`.

### Values and choices

1. 10 and “55”. The plus sign turns texts into numbers if they look like numbers, and the dot joins. If one isn’t a number, as in `"five" + 5`, PHP 8 stops with a TypeError.
2. The order does the work. After 0 is dealt with, `<= 3` means 1 to 3.

   ```php run
   <?php
   foreach ([0, 2, 9] as $beds) {
       echo $beds, ": ", match (true) {
           $beds === 0 => "full",
           $beds <= 3 => "nearly full",
           default => "come on up",
       }, "\n";
   }
   ```

   ```output
   0: full
   2: nearly full
   9: come on up
   ```

3. `"false"` is a text with five letters. Used as a condition, a text is true unless it is empty or `"0"`. Compare it: `$member === "true"`.
4. `number_format(1999 / 100, 2)`. For a number like 1950, a bare division would show `19.5`.

### Arrays and loops

1. Without a function, everything that counts as false goes, so both zeros. The others keep their old keys, 0 and 2, and there is a hole. `array_values` numbers them again.

   ```php run
   <?php
   print_r(array_filter([3, 0, 5, 0]));
   ```

   ```output
   Array
   (
       [0] => 3
       [2] => 5
   )
   ```

2. `echo implode(", ", array_column($guests, "name"));`. `array_column` picks one field from each row, which you’ll need often with a database.
3. The first time a soup appears it has no count yet, so `??` starts it at 0. PHP also has `array_count_values`, which does the whole job.

   ```php run
   <?php
   $counts = [];
   foreach (["pea", "lentil", "pea", "pea"] as $soup) {
       $counts[$soup] = ($counts[$soup] ?? 0) + 1;
   }
   print_r($counts);
   ```

   ```output
   Array
   (
       [pea] => 3
       [lentil] => 1
   )
   ```

4. Two guests have the numbers 0 and 1, and `count` gives 2. The last one is at `count($guests) - 1`. `end($guests)` gets it without counting.

### Functions, files and errors

1. It prints 1. The `$x` inside the function is a different variable, and it is gone when the function ends.
2. Take the words apart, take the first character of each, and put them together.

   ```php run
   <?php
   function initials(string $name): string
   {
       $words = explode(" ", $name);
       $first = fn($word) => mb_substr($word, 0, 1);
       return implode("", array_map($first, $words));
   }
   echo initials("Ines Maria Duarte"), "\n";
   ```

   ```output
   IMD
   ```

3. Ask first. An empty array is a good answer here, because a `foreach` over it does nothing.

   ```php run
   <?php
   function readBook(string $path): array
   {
       if (!is_file($path)) {
           return [];
       }
       return file($path, FILE_IGNORE_NEW_LINES);
   }
   echo count(readBook("missing.txt")), " entries\n";
   ```

   ```output
   0 entries
   ```

4. PHP stops with a TypeError that says “none returned”, but only when a call takes that path. That can be months later. Test the unusual paths, or use a checker such as PHPStan, which reads the code and finds them all.

### Forms, and visitors you can’t trust

1. `/?q=<script>alert(1)</script>`. Someone would send that address to a victim, whose browser runs the script on your page. Write `<?= htmlspecialchars($_GET["q"] ?? "") ?>`. The `??` also takes care of a visit without `q`.
2. The text is then only right for HTML. In a mail or a file it would say `&lt;3`. And when the page escapes it again, as it should, visitors see `&lt;3` there too. Store what was written, and convert on the way out.
3. The key isn’t there at all. `isset($_POST["soup"])` gives true or false. Reading it directly gives a warning.
4. Change it to 1 with the browser’s inspector and order a cheap night. Hidden isn’t protected. Send only which thing was chosen, and look up the price on the server.

### A guest book in a database

1. The value is glued in, so `?id=1 OR 1=1` deletes the whole book. Prepare it: `$db->prepare("DELETE FROM entries WHERE id = ?")->execute([$_GET["id"]])`. The other problem is that a GET address changes data. A search engine that follows the link deletes the entry. Changes belong in POST, and only for people who may make them.
2. The number is a value like any other, so it gets a gap. Bind it as an integer, because `execute` sends texts, and MySQL doesn’t accept a text after `LIMIT`.

   ```php run
   <?php
   function newest(PDO $db, int $n): array
   {
       $q = $db->prepare(
           "SELECT text FROM entries ORDER BY id DESC LIMIT ?");
       $q->bindValue(1, $n, PDO::PARAM_INT);
       $q->execute();
       return $q->fetchAll(PDO::FETCH_COLUMN);
   }
   $db = new PDO("sqlite::memory:");
   $db->exec("CREATE TABLE entries (id INTEGER PRIMARY KEY, text)");
   $db->exec("INSERT INTO entries (text) VALUES ('a'), ('b'), ('c')");
   echo implode(" ", newest($db, 2)), "\n";
   ```

   ```output
   c b
   ```

3. `$db->query("SELECT count(*) FROM entries")->fetchColumn()`. Loading all rows to count them works with ten entries and hurts with a million.
4. Inside quotes, the question mark is an ordinary character. Write `LIKE ?` and put the signs in the value: `$q->execute(["%$typed%"])`.

### Classes

1. A method can use everything in the object through `$this`.

   ```php run
   <?php
   class Booking
   {
       public function __construct(
           private string $guest, private int $nights) {}

       public function label(): string
       {
           $word = $this->nights === 1 ? "night" : "nights";
           return "$this->guest, $this->nights $word";
       }
   }
   echo (new Booking("Tove", 2))->label(), "\n";
   echo (new Booking("Omar", 1))->label(), "\n";
   ```

   ```output
   Tove, 2 nights
   Omar, 1 night
   ```

2. The program stops: “Cannot access private property”. The price depends on it, so `cents()` is the way to use it.
3. Only when somebody orders goulash and `cents()` is called. Then an `UnhandledMatchError` names the case. A test that goes through `Soup::cases()` and asks each one for its price finds it at once.
4. An array for a plain list, or for rows that go straight from the database to the page. A class once there are rules, or when the same keys are used in several files and a typing mistake would go unnoticed.

### Remember who it is

1. They differ, because each has its own random part, the salt. The salt isn’t secret and stands inside the hash, together with the method. `password_verify` reads it there and repeats the calculation.
2. You can’t, since you don’t have them, and that is good. Send a link with a long random token that works once and for a short time, and let the visitor choose a new password there.
3. As long as it takes to open the inspector. A visitor can write any cookie. Keep such things in `$_SESSION`, where the browser has only the number.
4. Something was printed before it: an `echo` or HTML above, or blank lines or a stray character before `<?php`, perhaps in a file that you `require`. The message names the file and the line where the output began.

### Packages, tests and old advice

1. `vendor` can be rebuilt from the lock file at any time, and it is big. The lock file holds the exact versions. Without it, a colleague who runs `composer install` next month may get newer packages than you tested with.
2. In `src/Kitchen/Soup.php`. `Hut\` is replaced by `src/`, and every further part of the name is a folder.
3. An ordinary name, a name with one word, and one with two spaces in a row. The last finds a weakness: `explode` makes an empty text between the spaces. Here nothing bad comes out, since the first character of an empty text is empty too. A test that passes is still worth keeping.

   ```php run
   <?php
   function initials(string $name): string
   {
       return implode("", array_map(
           fn($w) => mb_substr($w, 0, 1), explode(" ", $name)));
   }
   var_dump(initials("Ines Duarte") === "ID");
   var_dump(initials("Omar") === "O");
   var_dump(initials("Åsa  Berg") === "ÅB");
   ```

   ```output
   bool(true)
   bool(true)
   bool(true)
   ```

4. Covered the warning lamp with tape. The problem is still there, and the next person has to find it without a message.

### The guest book, finished

1. The form sends the `id`, the token and something that says “delete”, by POST. On the server: is the token right, and is a warden logged in? A hidden button isn’t a check, because anybody can send that request without seeing the button. Then call `$book->delete((int) $_POST["id"])` and redirect.
2. `trim` wants a string and stops with a TypeError, so the visitor gets an error page. No harm is done, but the log fills up. Accept only strings:

   ```php run
   <?php
   function text(array $input, string $key): string
   {
       $value = $input[$key] ?? "";
       return is_string($value) ? trim($value) : "";
   }
   var_dump(text(["name" => " Ines "], "name"));
   var_dump(text(["name" => ["x"]], "name"));
   ```

   ```output
   string(4) "Ines"
   string(0) ""
   ```

3. Turn the number into an `int` that is at least 1: `$page = max(1, (int) ($_GET["page"] ?? 1));`. Then use `LIMIT 20 OFFSET ?` with `($page - 1) * 20`, bound as an integer.
4. A field that people can’t see, hidden with CSS and called something like `website`: robots fill it in, and you quietly drop those entries. Tell screen readers to skip it with `aria-hidden="true"`, and keep Tab out with `tabindex="-1"`. Or let a warden approve entries that contain a link. A puzzle with traffic lights would work too, and hikers would hate it.

### A first look at Laravel

1. POST to `/shop`, so the second route. The two routes have the same address, and the method decides between them.
2. Nothing. `validate` returns only the fields it has rules for, so `id` never reaches `create`. `Fillable` would stop it as well.
3. Make a new migration for the change. Laravel remembers which files it has run and doesn’t run them again. On your own machine, `php artisan migrate:fresh` throws all tables away and starts over. Never do that with real data.
4. The value from the address becomes an `int` through the type of the parameter. `whereNumber` makes sure that only digits match, and everything else gets a 404 page.

   ```php
   Route::get('/beds/{count}', function (int $count) {
       return $count === 0 ? 'full' : 'come on up';
   })->whereNumber('count');
   ```
