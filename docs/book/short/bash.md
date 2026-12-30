# Bash

### Every day

```bash run
name="night boat"            # no spaces around =
file="$name.mp3"             # always quote
touch "$file" news.mp3

for f in *.mp3; do
  echo "${f%.mp3}: $(wc -c < "$f") bytes"
done
if [[ -f "$file" ]]; then echo "found it"; fi
echo "$((95 / 60)) h $((95 % 60)) min"
```

```output
news: 0 bytes
night boat: 0 bytes
found it
1 h 35 min
```

| Written | Means |
| --- | --- |
| `a \| b` | Output of a becomes input of b |
| `> f`, `>> f`, `2> f` | Replace, add to the end, errors only |
| `a && b`, `a \|\| b` | b if a worked, b if a failed |
| `"$1"`, `"$@"`, `$?` | First argument, all, last exit status |
| `*`, `?`, `[ab]` | Any text, one character, one of these |

### Find and change

| For | Write |
| --- | --- |
| Files by name | `find . -type f -name "*.wav"` |
| Text in files | `grep -rn "word" folder` |
| Replace, keep a copy | `sed -i.bak 's/old/new/g' file` |
| Second column | `awk '{ print $2 }' file` |
| Most common line | `sort f \| uniq -c \| sort -rn` |
| Biggest items | `du -k * \| sort -rn \| head` |

### A complete script

Copies a folder into a file with a date in its name, and stops at the first error.

```bash run args="shows copies"
#!/usr/bin/env bash
set -euo pipefail
mkdir -p shows && touch shows/gala.mp3    # something to save

from="${1:?Usage: backup.sh FROM TO}"
to="${2:?Usage: backup.sh FROM TO}"
file="$to/backup-$(date +%F).tar.gz"

mkdir -p "$to"
trap 'rm -f "$file.part"' EXIT
tar -czf "$file.part" -C "$from" .
mv "$file.part" "$file"
echo "saved $(ls "$to" | wc -l) backup"
```

```output
saved 1 backup
```

### Three mistakes to avoid

1. **No quotes.** `rm $file` with the value `old mix.wav` removes `old` and `mix.wav`. Write `rm -- "$file"`.
2. **Trusting a script to stop.** Bash carries on after an error. Start with `set -euo pipefail`, and check `cd` with `|| exit 1`.
3. **Deleting without looking.** Put `echo` in front of `rm`, and run `find` without `-delete` first. There is no bin.
