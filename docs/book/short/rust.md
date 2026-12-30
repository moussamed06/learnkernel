# Rust

### Every day

```rust run
#[derive(Debug, Clone)]
struct Bag { what: String, kg: u32 }

fn heaviest(bags: &[Bag]) -> Option<&Bag> {
    bags.iter().max_by_key(|b| b.kg)
}

fn main() {
    let mut bags = vec![Bag { what: "cello".into(), kg: 14 }];
    bags.push(Bag { what: "trunk".into(), kg: 31 });
    for bag in &mut bags {
        bag.kg += 1;
    }
    if let Some(bag) = heaviest(&bags) {
        println!("{}: {} kg", bag.what, bag.kg);
    }
    let light = bags.iter().filter(|b| b.kg < 20).count();
    println!("{light} light, {} in all", bags.len());
}
```

```output
trunk: 32 kg
1 light, 2 in all
```

| Write | Means |
| --- | --- |
| `let mut x` | May change. Without `mut` it can’t |
| `let b = a;` | `a` has moved, unless it is a Copy type |
| `&x`, `&mut x` | Lend it to read, or to change |
| `x?` | Take out the value, or leave with the error |
| `match x { … }` | Every case must be there |
| `v.get(i)` | A value or `None`. `v[i]` can panic |
| `#[derive(Debug)]` | Print it with `{x:?}` |

### The rule

A value has one owner. You may lend it to many readers or to one writer, never to both, and only while the owner is there.

### A complete program

```text file=bags.txt
cello;14
trunk;heavy
hatbox;2
```

```rust run
use std::error::Error;
use std::fs;

fn parse(line: &str) -> Result<(&str, u32), Box<dyn Error>> {
    let (what, kg) = line.split_once(';').ok_or("no semicolon")?;
    Ok((what, kg.trim().parse()?))
}

fn main() -> Result<(), Box<dyn Error>> {
    let text = fs::read_to_string("bags.txt")?;
    let mut total = 0;
    for (i, line) in text.lines().enumerate() {
        match parse(line) {
            Ok((what, kg)) => {
                println!("{what:<8}{kg:>3}");
                total += kg;
            }
            Err(e) => println!("line {}: {e}", i + 1),
        }
    }
    println!("{total} kg");
    Ok(())
}
```

```output
cello    14
line 2: invalid digit found in string
hatbox    2
16 kg
```

### Cargo

| Command | For |
| --- | --- |
| `cargo new`, `cargo run` | Start a project, run it |
| `cargo check`, `cargo clippy` | Mistakes, advice |
| `cargo test`, `cargo add` | Run the tests, add a crate |

### Three mistakes to avoid

1. **`clone()` until it compiles.** A function that only looks should take `&str` or `&[T]`.
2. **`unwrap()` on input.** It stops the program when somebody mistypes. Use `?` or `match`.
3. **Cutting text with `&s[..n]`.** That counts bytes and panics inside an `é`. Use `s.chars().take(n)`.
