# PHP

### The basics

```php
<?php
declare(strict_types=1);         // at the top of every file

$name = "Ines";                  // variables start with $
echo "Hello, $name\n";           // double quotes fill in values
echo 'No $magic' . " here\n";    // single quotes don't, a dot joins

$soups = ["pea" => 600, "lentil" => 650];
foreach ($soups as $soup => $cents) {
    if ($cents < 650) { echo $soup, "\n"; }
}
$day = $_GET["day"] ?? "today";  // or this, if nothing is there
```

In a page, `<?= $x ?>` puts a value between the HTML. `php -S localhost:8000` starts a test server in the current folder.

### Functions and classes

```php
function price(int $nights, bool $member = false): int
{
    return $nights * ($member ? 2400 : 3200);
}

class Booking
{
    public function __construct(
        public readonly string $guest,
        private int $nights,
    ) {}
    public function cents(): int { return price($this->nights); }
}
```

### A small guest book

```php run
<?php
$db = new PDO("sqlite::memory:");
$db->exec("CREATE TABLE entries (name TEXT, text TEXT)");

function sign(PDO $db, array $input): bool
{
    $name = trim($input["name"] ?? "");
    $text = trim($input["text"] ?? "");
    if ($name === "" || $text === "") {
        return false;
    }
    $db->prepare("INSERT INTO entries VALUES (?, ?)")
        ->execute([$name, $text]);
    return true;
}

sign($db, ["name" => "Ines", "text" => "Good soup."]);
sign($db, ["name" => "Bob", "text" => "<script>"]);
var_dump(sign($db, ["name" => "Tove"]));

foreach ($db->query("SELECT name, text FROM entries") as $row) {
    echo "<p>", htmlspecialchars($row["name"]), ": ",
        htmlspecialchars($row["text"]), "</p>\n";
}
```

```output
bool(false)
<p>Ines: Good soup.</p>
<p>Bob: &lt;script&gt;</p>
```

On a real page, pass `$_POST` to `sign`, and write `sqlite:hut.db` to keep the data.

### Every day

| Write | For |
| --- | --- |
| `===` | comparing, always |
| `count`, `implode`, `explode` | arrays and text |
| `array_map`, `array_filter` | change each, keep some |
| `var_dump($x)` | seeing a value and its type |
| `password_hash`, `password_verify` | passwords |

### Three mistakes

1. **Printing what a visitor typed.** Without `htmlspecialchars`, it can be a script that runs on your page.
2. **Gluing values into SQL.** Use `prepare` with `?` and pass the values to `execute`.
3. **Following old advice.** `mysql_query` is gone since PHP 7, and `md5` was never safe for passwords.
