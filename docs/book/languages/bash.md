# Bash

## Talking to the computer

Harbour Radio is a small station with two studios and one very full computer. Every show leaves a recording behind. This program says how many there are.

```bash run
touch monday.mp3 tuesday.mp3 wednesday.mp3
echo "Recordings on this computer:"
ls *.mp3 | wc -l
```

```output
Recordings on this computer:
3
```

`touch` makes empty files, so that we have something to count. `echo` shows text. `ls` lists files, and `*.mp3` means every name that ends in `.mp3`. The bar `|` hands that list to `wc -l`, which counts lines.

Four small programs did the work, and none of them knows about radio. Bash is the part in the middle that starts them and passes things between them. A program that does this job is called a **shell**.

### Open a terminal

You may already have Bash.

- On Linux, open the program called Terminal. It is very likely running Bash.
- A Mac has a Terminal too, but it starts another shell, called zsh. Type `bash` and press Enter to change to Bash. The one Apple ships is old. Almost everything in these lessons works in it, and the quick reference at the end lists what doesn’t.
- On Windows, open PowerShell as administrator, type `wsl --install`, and restart the computer. That gives you a real Linux, with Bash in it, next to Windows. Open it from the Start menu under the name Ubuntu.

Check what you have:

```console
bash --version
```

The examples here were run with Bash 5.2.

The terminal shows a short text ending in `$` and waits. That is the **prompt**. You type a command after it and press Enter. Some books print the `$` in front of commands. Don’t type it.

### A command has parts

```bash run
mkdir studio
touch studio/mixer.txt studio/keys.txt
ls -1 studio
```

```output
keys.txt
mixer.txt
```

The first word is the name of a program. Everything after it is an **argument**, something for the program to work on. An argument that begins with a dash is an **option**, and it changes how the program behaves. In the last line, `ls` is the program, `-1` (the digit one) asks for one name per line, and `studio` is the folder to look in.

Spaces separate the parts. That sounds harmless. A good share of all Bash trouble comes from it, and the third chapter is about nothing else.

To find out what a program can do, ask for its manual with `man ls`. Move with the arrow keys and press `q` to leave. People have been trapped in there for days without the `q`.

### Keep commands in a file

A **script** is a file with commands in it. Make a file called `open.sh` with a code editor:

```bash run
#!/usr/bin/env bash
# Says who is on air. Changed every morning.
echo "Harbour Radio is open"
echo "On air: Nadia"
```

```output
Harbour Radio is open
On air: Nadia
```

Go to the folder where you saved it and run it:

```console
bash open.sh
```

Bash reads the file from the top and does one line after the other. A line that starts with `#` is a **comment** for people, and Bash skips it.

The first line looks like a comment as well, but the system reads it. The marks `#!` say which program should run this file. With that line in place you can give the file permission to run by itself:

```console
chmod +x open.sh
./open.sh
```

`chmod +x` means “this may be run”. The `./` in front means “the one in this folder”. Without it, Bash searches only the folders where programs are normally installed, and says it can’t find `open.sh`.

### When it goes wrong

Here is a script with a typing mistake in the middle.

```bash run
echo "Opening the studio"
ehco "Lights on"
echo "Microphones on"
```

```output
Opening the studio
Microphones on
main.sh: line 2: ehco: command not found
```

Look at the order of things. Bash printed the first line, complained about the second, and then carried on with the third as if nothing had happened. (This book prints error messages after the normal output. In your terminal, the complaint appears between the two.)

Most languages stop at a mistake like that. Bash shrugs. You will see later how to make it stop, and why you should do that before a script touches anything you care about.

The message itself reads from left to right: the script, the line number, the word that caused trouble, and the reason. `command not found` means one of two things. Either the word is misspelt, or the program isn’t installed.

### Practice

1. What does this show, and why does the second line look different from the first?

   ```bash
   echo "Studio   two"
   echo Studio   two
   ```

2. Repair this script. It has two mistakes.

   ```bash
   Echo "Good morning"
   echo"Weather at eight"
   ```

3. Write a script that makes a folder called `jingles` with three empty files in it, then lists them one per line.
4. Look up `ls` with `man ls` and find the option that also shows hidden files, whose names begin with a dot. Try it on a folder that has one.

## Files and folders

Someone at the station saves everything to one folder: recordings, scripts for the news, photos of lunch. A few lines of Bash put it in order.

```bash run
mkdir desk && cd desk
touch monday.mp3 news.txt lunch.jpg tuesday.mp3 guests.txt

mkdir sound text pictures
mv *.mp3 sound
mv *.txt text
mv *.jpg pictures

ls -1 sound text pictures
```

```output
pictures:
lunch.jpg

sound:
monday.mp3
tuesday.mp3

text:
guests.txt
news.txt
```

`mv` moves files. The last argument is where they go, and all the ones before it are what goes there. `&&` runs the second command only if the first one worked, so Bash doesn’t try to enter a folder that couldn’t be made. The lines below still run, though. The chapter “When things go wrong” has the cure.

### Where am I?

A terminal is always standing in one folder, the **working directory**. Three commands are enough to walk around:

```bash run
mkdir -p station/2026/march
cd station/2026/march
touch show.mp3
ls
cd ../..
ls
basename "$PWD"
```

```output
show.mp3
2026
station
```

`cd` changes to another folder. Two dots mean the folder above, so `../..` goes up twice. `pwd` prints the whole address of the place you are in, for example `/home/nadia/station`. The same address is kept in `$PWD`, and `basename` cuts it down to the last part, which is `station`.

`mkdir -p` makes all the missing folders on the way, and doesn’t complain when one already exists.

An address that starts with `/` begins at the top of the disk and means the same thing everywhere. That is an **absolute path**. One without the `/` begins where you are standing. The sign `~` is short for your own home folder, so `cd ~` takes you home from anywhere. So does `cd` with nothing after it.

Press the Tab key while typing a name and Bash finishes it for you. If nothing happens, there are several possibilities: press Tab again to see them. This saves typing, and a name that Tab completes can’t be misspelt.

### Copy, move, rename

```bash run
echo "News at six" > news.txt
cp news.txt news-copy.txt
mv news-copy.txt news-old.txt
mkdir archive
cp -r archive archive-2
mv news-old.txt archive/
ls -1 . archive
```

```output
.:
archive
archive-2
main.sh
news.txt

archive:
news-old.txt
```

The `>` writes what `echo` says into a file, and has a chapter of its own soon. `cp` copies. There is no command for renaming, because `mv` does that too: moving a file to a new name in the same folder is a rename. Folders need `cp -r`, where the r stands for recursive, meaning with everything inside.

`ls` also found `main.sh`. That is the script itself, which lies in the same folder as the files it works on. You will see it in some of the outputs in this book.

### What does this print?

Read it first. How many files are left at the end?

```bash run
mkdir box && cd box
echo "interview with the mayor" > a.txt
echo "shopping list" > b.txt
mv b.txt a.txt
ls
cat a.txt
```

```output
a.txt
shopping list
```

One. `mv` found that `a.txt` existed already and replaced it. It didn’t ask, and the interview with the mayor is gone. `cat`, which prints a file, shows the shopping list.

`mv`, `cp` and `>` all do this. Add `-i` and the first two ask before they replace something. Add `-n` and they leave the existing file alone. Some versions, the one on a Mac among them, do it without the message:

```bash run
mkdir box && cd box
echo "interview with the mayor" > a.txt
echo "shopping list" > b.txt
mv -n b.txt a.txt
cat a.txt
```

```output
interview with the mayor
mv: not replacing 'a.txt'
```

### Deleting

`rm` removes files. `rm -r` removes a folder and everything in it. Neither uses the bin you know from your desktop. **What `rm` removes is gone.**

```bash run
mkdir old
touch old/january.mp3 keep.txt
rm old/january.mp3
rmdir old
ls -1
```

```output
keep.txt
main.sh
```

`rmdir` removes only empty folders. Use it when you believe a folder is empty. If you are wrong, it refuses, and you have lost nothing:

```bash run fail
mkdir old
touch old/january.mp3
rmdir old
```

```output
rmdir: failed to remove 'old': Directory not empty
```

You will meet `rm -rf` in answers on the internet. The `f` means force: no questions, no complaints. Before you press Enter on such a line, replace `rm -rf` with `ls` and read what it would have taken.

### Patterns for names

The `*` is a **wildcard**. Bash replaces the pattern with all the matching names before the program starts. `ls` never sees the star.

```bash run
mkdir week && cd week
touch show-1.mp3 show-2.mp3 show-10.mp3 show-1.txt
echo *.mp3
echo show-?.mp3
echo show-[12].*
echo *.wav
```

```output
show-1.mp3 show-10.mp3 show-2.mp3
show-1.mp3 show-2.mp3
show-1.mp3 show-1.txt show-2.mp3
*.wav
```

`?` stands for exactly one character, which is why `show-10.mp3` is missing from the second line. `[12]` is one character out of that set. The last line is a trap. Nothing ends in `.wav`, so Bash leaves the pattern as it was and `echo` prints a star.

Since Bash fills in the names, `echo` is a free rehearsal. Before `rm *.txt`, run `echo rm *.txt`, and you see the full command without running it.

### Practice

1. You are in `/home/nadia/station/2026`. Where does `cd ../music` take you?
2. A colleague typed `mv january.mp3 february.mp3 march.mp3` and expected three files to move somewhere. What will `mv` say, and why?
3. This is meant to delete all text files. What does it do instead? Don’t run it. `rm * .txt`
4. Make a folder `season` with the subfolders `spring`, `summer` and `autumn` in one command.
5. Create the files `a1.txt`, `a2.txt`, `b1.txt` and `b2.txt`. Move only those that start with `a` into a new folder, and show both places.

## Names, values and quotes

The recording of tonight’s show needs a file name with the presenter in it. Tomorrow it will be someone else, so the name goes in one place, at the top.

```bash run
presenter="Nadia"
show="Night boat"
echo "$show with $presenter"
echo "Saving as $show - $presenter.mp3"
```

```output
Night boat with Nadia
Saving as Night boat - Nadia.mp3
```

A **variable** is a name for a value. You write `presenter=` to set it and `$presenter` to use it. Bash replaces the `$presenter` with the value and then runs the line.

### No spaces around the equals sign

Everyone writes this once:

```bash run fail
presenter = "Nadia"
```

```output
main.sh: line 1: presenter: command not found
```

A line in Bash starts with the name of a program. With spaces, `presenter` looks like one, and `=` and `Nadia` look like its arguments. Without spaces, Bash sees a value being stored. This is one of the few places where you can’t add spaces to make things easier to read.

### Two kinds of quotes

What do these three lines print?

```bash run
guest="Omar"
echo "Tonight: $guest"
echo 'Tonight: $guest'
echo "The ticket costs \$5"
```

```output
Tonight: Omar
Tonight: $guest
The ticket costs $5
```

Double quotes keep the text together and still fill in variables. Single quotes switch everything off, so the dollar sign is a dollar sign. In double quotes, a backslash does that for one character.

Use double quotes unless you have a reason. Single quotes are for text that has to arrive untouched, such as the small programs you will hand to `awk` later.

### Why the quotes matter

The show is called “Night boat”, with a space. Watch what happens to the file.

```bash run
mkdir air && cd air
show="Night boat"
touch $show
ls -1
echo "---"
rm Night boat
touch "$show"
ls -1
```

```output
Night
boat
---
Night boat
```

Without quotes, Bash puts the value into the line and then cuts the line at the spaces. `touch` received two names and made two files. With quotes, the value stays in one piece.

Now imagine `rm` in place of `touch`, and a folder called `old shows` next to a folder called `old`. That is how people lose files. **Write `"$name"` with quotes, every time**, even when you are sure there is no space in it.

An empty variable is just as bad:

```bash run
folder=""
echo "rm -r $folder/*"
```

```output
rm -r /*
```

The `/` stands alone now, and `/*` is everything at the top of the disk. Only the `echo` and the quotes kept this line from being a command. To refuse an empty value, write `"${folder:?}"`. Bash then stops with an error when `folder` has nothing in it:

```bash run fail
folder=""
echo rm -r "${folder:?no folder given}"/*
```

```output
main.sh: line 2: folder: no folder given
```

### Keep the answer of a command

`$( )` runs a command and puts its output in the line.

```bash run
mkdir tapes && touch tapes/one.mp3 tapes/two.mp3
count=$(ls tapes | wc -l)
day=$(date -d 2026-03-02 +%A)
echo "$day: $count tapes"
```

```output
Monday: 2 tapes
```

`date` prints dates in any form you like. `%A` is the name of the day, and `-d` picks another day than today. (On a Mac, `-d` means something else. The quick reference has the difference.) For today, leave the `-d` part out. The most useful form for file names is `date +%F`, which gives the year, the month and the day, such as 2026-03-02. Names like that sort themselves into the right order.

### Numbers

Bash keeps everything as text. To calculate, wrap the sum in `$(( ))`:

```bash run
minutes=95
echo $minutes + 5
echo $((minutes + 5))
echo $((minutes / 60)) hours and $((minutes % 60)) minutes
echo $((7 / 2))
```

```output
95 + 5
100
1 hours and 35 minutes
3
```

The first line is text with a plus in it. Inside the double brackets, Bash calculates, and names don’t need a `$`. It only knows whole numbers, so 7 / 2 is 3, and `%` gives what is left over after dividing. A zero in front means another way of counting, so `08` is an error here. For decimals, hand the sum to another program:

```bash run
echo "scale=2; 7 / 2" | bc
awk 'BEGIN { print 7 / 2 }'
```

```output
3.50
3.5
```

### Cut pieces out of a value

Between braces, a variable can be changed on the way out. The value itself stays the same.

```bash run
file="2026-03-02 Night boat.mp3"
echo "${file%.mp3}"
echo "${file#* }"
echo "${file:0:10}"
echo "${file// /_}"
echo "${#file} characters"
echo "${place:-Studio 1}"
```

```output
2026-03-02 Night boat
Night boat.mp3
2026-03-02
2026-03-02_Night_boat.mp3
25 characters
Studio 1
```

| Written | Means |
| --- | --- |
| `${v%.mp3}` | Remove this from the end |
| `${v#* }` | Remove up to the first space, from the start |
| `${v:0:10}` | Ten characters, beginning at place 0 |
| `${v// /_}` | Replace every space with `_` |
| `${#v}` | The length |
| `${v:-text}` | Use this text if `v` is empty |

You need braces for another reason too. In `"$show_1"` Bash looks for a variable called `show_1`. Write `"${show}_1"` to say where the name ends.

### Practice

1. What does this print? `n=3; echo "$n+1" '$n' $((n+1))`
2. Why does this make three files, and how do you make one? `name="late night talk"; touch $name.txt`
3. A show lasts 135 minutes. Print it as hours and minutes, like `2:15`.
4. Given `file="jingle rain.wav"`, print `jingle_rain.mp3`. Use only what is in this chapter.
5. Write a script that greets the presenter whose name is in `presenter`, and says `Hello, whoever you are` if the variable is empty.

## Pipes and redirection

The disk of the station is full. Before anyone deletes anything, somebody has to find out what is taking the space.

```bash run
mkdir rec && cd rec
head -c 9000 /dev/zero > gala.wav
head -c 1200 /dev/zero > news.mp3
head -c 4500 /dev/zero > "night boat.mp3"
head -c 300 /dev/zero > jingle.mp3

wc -c * | sort -n -r | head -n 4
```

```output
15000 total
 9000 gala.wav
 4500 night boat.mp3
 1200 news.mp3
```

The four `head` lines only make files of a known size, filled with nothing. The last line is the interesting one. `wc -c` counts the bytes in each file, `sort -n -r` puts the numbers in order with the largest first, and `head -n 4` keeps the first four lines. `wc` adds a total by itself, and because the total is the largest number of all, it ends up on top.

The bar is called a **pipe**. It connects the output of one program to the input of the next. All the programs run at the same time, and the data flows through.

### Build it one step at a time

Don’t write a pipe with five parts in one go. Run the first part and look. Then add the next. Here is a list of the songs played last night:

```text file=played.txt
Harbour lights
Slow train
Harbour lights
Copper moon
Slow train
Harbour lights
```

Which song was played most?

```bash run
sort played.txt
echo "--- add uniq -c"
sort played.txt | uniq -c
echo "--- add sort -rn"
sort played.txt | uniq -c | sort -rn
```

```output
Copper moon
Harbour lights
Harbour lights
Harbour lights
Slow train
Slow train
--- add uniq -c
      1 Copper moon
      3 Harbour lights
      2 Slow train
--- add sort -rn
      3 Harbour lights
      2 Slow train
      1 Copper moon
```

`uniq -c` counts equal lines, but only when they are next to each other. That is why `sort` comes first. The second `sort` puts the counts in order. These three together, `sort | uniq -c | sort -rn`, answer the question “which one is most common?” for any list you will ever have.

### Into a file, out of a file

```bash run
echo "18:00 News" > plan.txt
echo "18:15 Weather" >> plan.txt
echo "18:20 Night boat" >> plan.txt
cat plan.txt
wc -l < plan.txt
```

```output
18:00 News
18:15 Weather
18:20 Night boat
3
```

One `>` creates the file, or empties it first if it exists. Two of them, `>>`, add to the end. `<` goes the other way and lets a program read from a file.

What does this leave in the file? Think before you look.

```bash run
echo "b
a" > names.txt
sort names.txt > names.txt
wc -c < names.txt
```

```output
0
```

Nothing. Bash opens and empties `names.txt` before `sort` starts, so `sort` reads an empty file. Write to a new file and move it over the old one, or use `sort -o names.txt names.txt`, which reads everything before it writes.

### Two exits

Every program has two ways out. Normal results leave by the first, **standard output**. Complaints leave by the second, **standard error**. A pipe and a `>` take only the first.

```bash run
echo "18:00 News" > plan.txt
cat plan.txt missing.txt > all.txt 2> errors.txt
echo "all.txt:"
cat all.txt
echo "errors.txt:"
cat errors.txt
```

```output
all.txt:
18:00 News
errors.txt:
cat: missing.txt: No such file or directory
```

`2>` is the second exit. The number 1 is the first, and `>` is short for `1>`. To send both to one place, write `> log.txt 2>&1`, which says: exit 1 goes to the file, and exit 2 goes wherever 1 goes. The order matters, so learn it as one piece.

`/dev/null` is a file that swallows everything. People write `2> /dev/null` to hide complaints. Hide them only when you know which ones will come. The message you hid is usually the one you need next month.

To see the output and keep it as well, put `tee` in the pipe:

```bash run
echo "studio check: ok" | tee check.log | tr a-z A-Z
cat check.log
```

```output
STUDIO CHECK: OK
studio check: ok
```

`tee` writes to the file and passes everything on. `tr` swaps characters, in this case small letters for capitals.

### Text inside the script

Several lines of input can sit in the script itself. The word after `<<` marks the end.

```bash run
host="Nadia"
cat << END
Good evening, this is $host.
The time is up to you.
END
wc -w <<< "one line of input"
```

```output
Good evening, this is Nadia.
The time is up to you.
4
```

Variables are filled in. Write `<< 'END'` with quotes when they should not be. `<<<` does the same for a single line.

### The ten biggest files you own

Now you can read the real thing. This one looks through your home folder and takes a while. The numbers are in kilobytes.

```console
find ~ -type f -exec du -k {} + 2>/dev/null | sort -rn | head -n 10
```

`find` lists the files, `du -k` says how much disk each one takes, and the rest you know. Here `2>/dev/null` is fair: some folders in your home belong to the system, and `find` would complain about each of them.

### Small programs worth knowing

| Program | What it does with lines |
| --- | --- |
| `head -n 5`, `tail -n 5` | Keep the first five, or the last five |
| `sort`, `sort -n`, `sort -r` | Order by letters, by number, in reverse |
| `uniq`, `uniq -c` | Drop repeats next to each other, count them |
| `cut -d, -f2` | Keep the second field, split at commas |
| `tr a-z A-Z`, `tr -d ' '` | Swap characters, or delete them |
| `wc -l`, `wc -w` | Count lines, or words |
| `paste -sd, -` | Join all lines with commas |

`tail -f file` is different from the others. It stays open and shows new lines as they arrive, which is how you watch a log. Ctrl+C ends it, as it ends almost everything.

### Practice

1. What is the difference between `ls > list.txt` and `ls | list.txt`?
2. Using `played.txt` from this chapter, print how many different songs there are.
3. Make a file with three presenter names in it, one per line. Print them sorted, joined with commas, on one line.
4. This should count the errors in a log, but always prints 0 and also shows the errors. Why? `cat missing.txt | wc -l`
5. Given lines such as `Nadia,Night boat,95`, print the length of the longest show.

## Did it work?

A show can only go on air if its recording exists and isn’t empty. A person would look. The script can look too:

```bash run
echo "sound" > gala.mp3
touch news.mp3

for file in gala.mp3 news.mp3 jingle.mp3; do
  if [[ ! -e "$file" ]]; then
    echo "$file: missing"
  elif [[ ! -s "$file" ]]; then
    echo "$file: empty"
  else
    echo "$file: ready"
  fi
done
```

```output
gala.mp3: ready
news.mp3: empty
jingle.mp3: missing
```

The `for` line goes through three names, and the next chapter explains it. Look at the middle. `if` asks a question, `elif` asks another when the first answer was no, and `else` catches the rest. `fi` closes it, which is `if` backwards. (`-e` asks whether the file exists, `-s` whether it has a size above zero, and `!` turns an answer round.)

### Zero means yes

Every program leaves a number behind when it ends, its **exit status**. Zero means it worked. Anything else means it didn’t. Bash keeps the last one in `$?`.

```bash run
echo "18:00 News" > plan.txt
grep -q News plan.txt
echo "looking for News: $?"
grep -q Sport plan.txt
echo "looking for Sport: $?"
cat missing.txt 2> /dev/null
echo "reading a missing file: $?"
```

```output
looking for News: 0
looking for Sport: 1
reading a missing file: 1
```

`grep` searches for text, and `-q` keeps it quiet, so only the exit status is left. Zero for success looks upside down until you see why: there is one way to succeed and there are many ways to fail, so the other numbers are free to say which.

`if` runs a command and looks at that number. The command can be anything:

```bash run
echo "18:00 News" > plan.txt
if grep -q News plan.txt; then
  echo "The news is planned"
fi
```

```output
The news is planned
```

So `[[ ... ]]` is a command as well, one that answers with 0 or 1. That explains its strict spacing. `[[` is the name of the command and needs a space after it.

### Questions you can ask

| Question | Written |
| --- | --- |
| Does it exist? Is it a file? A folder? | `-e f`, `-f f`, `-d f` |
| Is there something in it? | `-s f` |
| Same text, other text | `"$a" == "$b"`, `"$a" != "$b"` |
| Empty text, text that isn’t empty | `-z "$a"`, `-n "$a"` |
| Fits a pattern | `"$a" == *.mp3` |
| And, or, not | `&&`, `\|\|`, `!` |

For numbers, use double round brackets, where `<`, `<=`, `==` and the others mean what they mean in mathematics:

```bash run
listeners=340
if ((listeners >= 300)); then
  echo "A good night"
fi
```

```output
A good night
```

In older scripts you will find `[ "$listeners" -ge 300 ]`, with single brackets and letters: `-eq` equal, `-ne` not equal, `-lt` and `-le` less, `-gt` and `-ge` greater. You need to be able to read it.

What is wrong here?

```bash run
listeners=90
if [[ $listeners > 300 ]]; then
  echo "A good night"
fi
```

```output
A good night
```

Between square brackets, `>` compares text, letter by letter, as in a dictionary. The 9 comes after the 3, so 90 is “larger” than 300. No error warns you.

### And, or

`&&` runs the next command if the last one worked. `||` runs it if the last one failed.

```bash run fail
mkdir tapes && echo "made the folder"
mkdir tapes 2> /dev/null || echo "it was there already"
cd vault 2> /dev/null || { echo "no vault here"; exit 1; }
echo "never reached"
```

```output
made the folder
it was there already
no vault here
```

You will write the third line in some form in most scripts. If `cd` fails and the script carries on, everything after it happens in the wrong folder. `exit 1` ends the script and tells whoever started it that something failed. The braces group two commands, and the `;` before the closing brace must be there.

### One value, many cases

```bash run in="late"
read -r -p "Which shift? " shift_name
case "$shift_name" in
  early) echo "05:00 to 12:00" ;;
  late | evening) echo "17:00 to 23:00" ;;
  night*) echo "23:00 to 05:00" ;;
  *) echo "I know early, late and night" ;;
esac
```

```output
17:00 to 23:00
```

`read` waits for a line from the keyboard and stores it. `-r` keeps backslashes as they are, and `-p` shows a question first. (The question is missing from the output above because Bash shows it only when a real person is typing.)

`case` compares one value with patterns, from top to bottom, and takes the first that fits. The patterns work like the ones for file names. `;;` ends each case, `|` means or, and the lone `*` fits anything, so it goes last.

### Practice

1. What does this print? `true && echo one || echo two; false && echo three || echo four`
2. This `if` fails with an error. Repair it. `if [[-f plan.txt]]; then echo "found"; fi`
3. Ask for a temperature. Say `Check the transmitter` above 40, `Normal` from 10 to 40, and `Too cold` below 10.
4. Write a script that makes a folder called `backup` if there isn’t one, and says which of the two happened.
5. Use `case` to say what kind of file a name is: sound for `.mp3` and `.wav`, text for `.txt`, and `unknown` for anything else.

## The same thing, many times

Forty recordings are called things like `Night boat.MP3`. The website wants small letters and no spaces. Nobody wants to rename forty files by hand.

```bash run
mkdir web && cd web
touch "Night boat.MP3" "Long Lunch.mp3" news.mp3

for file in *; do
  new="${file// /-}"
  new="${new,,}"
  if [[ "$file" != "$new" ]]; then
    echo "$file -> $new"
    mv -n "$file" "$new"
  fi
done
ls -1
```

```output
Long Lunch.mp3 -> long-lunch.mp3
Night boat.MP3 -> night-boat.mp3
long-lunch.mp3
news.mp3
night-boat.mp3
```

`for` takes a list and runs the lines between `do` and `done` once for each item. Here the list is every name in the folder. `${new,,}` turns a value into small letters. (`^^` makes capitals. Neither works in the old Bash of a Mac.) `mv -n` won’t replace a file, in case two shows end up with the same name.

### Lists for a loop

```bash run
for day in Mon Wed Fri; do echo "$day 18:00"; done
for n in {1..3}; do echo "studio $n"; done
for ((n = 10; n > 7; n--)); do echo "$n"; done
```

```output
Mon 18:00
Wed 18:00
Fri 18:00
studio 1
studio 2
studio 3
10
9
8
```

The `;` stands in for a new line, so a short loop fits on one line. `{1..3}` counts, and `{01..10}` counts with leading zeros (from Bash 4 on, so not in the one on a Mac). The third form calculates: start at 10, go on while `n` is above 7, and take away one each time.

You will see `for file in $(ls)` in many places. Don’t copy it. The output of `ls` is cut at every space, so `Night boat.MP3` becomes two items. The pattern `*` keeps each name whole.

### Read a file line by line

```text file=shows.csv
Night boat,Nadia,95
Long lunch,Lena,120
News,Omar,15
```

```bash run
total=0
while IFS=, read -r title host minutes; do
  echo "$host presents $title"
  total=$((total + minutes))
done < shows.csv
echo "$total minutes"
```

```output
Nadia presents Night boat
Lena presents Long lunch
Omar presents News
230 minutes
```

`while` repeats as long as its command succeeds. `read` succeeds until there are no lines left. `IFS=,` says that fields are separated by commas, for this one command, and `read` puts them into the three names in order. The file goes in at the very end, after `done`. If its last line doesn’t end with a line break, the loop skips that line.

This handles tidy files. A CSV file with commas inside quotes needs a real CSV reader, and so another language.

### The loop that forgets

It would be natural to write the same thing with a pipe. What total do you expect?

```bash run
total=0
printf "95\n120\n15\n" | while read -r minutes; do
  total=$((total + minutes))
done
echo "$total minutes"
```

```output
0 minutes
```

Each part of a pipe runs in a copy of the shell, called a **subshell**. The copy added up its own `total` and then ended, taking the sum with it. Feed the loop from a file, or put the command behind `<` like this:

```bash run
total=0
while read -r minutes; do
  total=$((total + minutes))
done < <(printf "95\n120\n15\n")
echo "$total minutes"
```

```output
230 minutes
```

`<( )` makes the output of a command look like a file. The space between the two `<` is needed.

### Keep a list in a variable

An **array** holds several values under one name.

```bash run
queue=("Harbour lights" "Slow train")
queue+=("Copper moon")

echo "First: ${queue[0]}"
echo "Songs: ${#queue[@]}"
for song in "${queue[@]}"; do
  echo "- $song"
done
```

```output
First: Harbour lights
Songs: 3
- Harbour lights
- Slow train
- Copper moon
```

Counting starts at 0. `"${queue[@]}"` means all the items, each one whole, and it needs both the quotes and the braces. Nobody finds that pretty.

An array is also the right way to build a command from parts:

```bash run
options=(-1 -r)
touch "night boat.mp3" news.mp3
files=(*.mp3)
ls "${options[@]}" "${files[@]}"
```

```output
night boat.mp3
news.mp3
```

When names should point to values, declare an **associative array**:

```bash run
declare -A desk=([Nadia]="studio 1" [Omar]="newsroom")
desk[Lena]="studio 2"
echo "Omar sits in the ${desk[Omar]}"
echo "${#desk[@]} people"
```

```output
Omar sits in the newsroom
3 people
```

Looping over `"${!desk[@]}"` gives you the names, in no useful order. If you need lists inside lists, you have outgrown Bash. Move to Python and keep the script for starting it.

### Wait until something happens

```bash run
tries=0
until ((tries == 3)); do
  tries=$((tries + 1))
  echo "try $tries: is the transmitter up?"
  sleep 0.1
done
```

```output
try 1: is the transmitter up?
try 2: is the transmitter up?
try 3: is the transmitter up?
```

`until` is `while` turned round. `sleep` waits a number of seconds. Always count the tries. A loop that waits for something which never comes will run all weekend. `break` leaves a loop early and `continue` skips to the next turn.

### Practice

1. How many lines does this print? `for x in "one two" three; do echo $x; done`
2. Print the numbers from 1 to 15, but `news` for each multiple of 5.
3. Create `take1.wav` to `take3.wav`. Rename each to end in `.old.wav`, for example `take1.old.wav`.
4. From `shows.csv`, print only the shows longer than 60 minutes.
5. A folder has no mp3 files. What does `for f in *.mp3; do echo "playing $f"; done` print, and how do you stop that?

## Find it

“Where did I save the interview with the harbour master?” There are two questions in there. `find` looks for files by name, age or size. `grep` looks inside them.

```bash run
mkdir -p desk/2025 desk/2026/march
echo "Interview: the harbour master" > desk/2026/march/tuesday.txt
echo "Shopping: tea, tape" > desk/2025/list.txt
touch "desk/2026/harbour sounds.mp3"

find desk -name "*harbour*"
echo "---"
grep -r "harbour" desk
```

```output
desk/2026/harbour sounds.mp3
---
desk/2026/march/tuesday.txt:Interview: the harbour master
```

`find` starts at a folder and walks through everything below it. `grep -r` opens every file on the way and prints the lines that contain the word, with the file’s name in front.

### Ask find for more

```bash run
mkdir -p rec/old && cd rec
touch -d 2025-01-10 old/jan.mp3
touch -d 2025-06-02 june.mp3
touch new.mp3 notes.TXT
head -c 3000 /dev/zero > big.mp3

echo "older than 30 days:"; find . -type f -mtime +30 | sort
echo "larger than 2 kB:"; find . -type f -size +2k
echo "any kind of txt:"; find . -iname "*.txt"
echo "folders:"; find . -type d | sort
```

```output
older than 30 days:
./june.mp3
./old/jan.mp3
larger than 2 kB:
./big.mp3
any kind of txt:
./notes.TXT
folders:
.
./old
```

Conditions add up, so a file has to pass all of them. `-type f` means files, `-type d` folders. `-mtime +30` means changed more than 30 days ago (only whole days count, so at least 31), and `-mtime -7` less than a week ago. `-iname` ignores capitals. (Here, `touch -d` gives a file an old date so there is something to find. On a Mac it needs another form, shown in the quick reference. The `sort` is there because `find` lists files in the order the disk has them.)

Put the pattern in quotes. Without them, Bash fills in the star before `find` gets to see it.

### Do something with what you found

```bash run
mkdir -p rec && cd rec
touch "night boat.tmp" "news.tmp" keep.mp3
find . -name "*.tmp" -exec echo "would remove" {} \;
find . -name "*.tmp" -delete
ls
```

```output
would remove ./news.tmp
would remove ./night boat.tmp
keep.mp3
```

`-exec` runs a command for each file. `{}` is replaced by the name, whole, even with spaces in it. `\;` marks the end of the command. If you write `+` in its place, `find` hands over many names at once, which is faster.

**`-delete` goes last.** `find` reads its conditions from left to right, and `find . -delete -name "*.tmp"` deletes everything before it looks at a name. First run the line without `-delete`, read the list, and only then add it.

To send names through a pipe, separate them with a character that no name can contain:

```bash run
touch "night boat.mp3" news.mp3
find . -name "*.mp3" -print0 | xargs -0 -n 1 basename | sort
```

```output
news.mp3
night boat.mp3
```

`xargs` turns its input into arguments for another command. `-print0` and `-0` belong together: both use an invisible zero character as the divider, not the space or the new line.

### Look inside with grep

```text file=studio.log
18:00:01 INFO  mixer on
18:00:09 WARN  mic 2 quiet
18:04:30 INFO  news started
18:15:02 ERROR stream lost
18:15:40 INFO  stream back
18:52:11 ERROR stream lost
```

```bash run
grep -c "ERROR" studio.log
grep -n "mic" studio.log
grep -v "INFO" studio.log
grep -i -A 1 "error" studio.log
```

```output
2
2:18:00:09 WARN  mic 2 quiet
18:00:09 WARN  mic 2 quiet
18:15:02 ERROR stream lost
18:52:11 ERROR stream lost
18:15:02 ERROR stream lost
18:15:40 INFO  stream back
18:52:11 ERROR stream lost
```

`-c` counts, `-n` adds line numbers, and `-v` prints the lines that do not match. `-i` ignores capitals. `-A 1` shows one line after each match as well, and `-B` does so before it, which helps when the cause of a problem stands one line higher than the problem.

### Patterns inside a text

The patterns of `grep` are called **regular expressions**. They look like the ones for file names and mean different things. Use `-E` to get the modern form.

| Written | Fits |
| --- | --- |
| `.` | Any one character |
| `a*`, `a+`, `a?` | None or more, one or more, none or one |
| `[0-9]`, `[^0-9]` | A digit, anything but a digit |
| `^`, `$` | The start of the line, the end |
| `{2}` | Exactly two of what stands before |
| `(on\|off)` | One or the other |

```bash run
grep -E "^18:[1-5]" studio.log
grep "ERROR" studio.log | grep -oE "^[0-9]{2}:[0-9]{2}"
grep -E "(on|off)$" studio.log
```

```output
18:15:02 ERROR stream lost
18:15:40 INFO  stream back
18:52:11 ERROR stream lost
18:15
18:52
18:00:01 INFO  mixer on
```

`-o` prints only the piece that fits, not the whole line. A dot fits any character, so to look for a real dot, write `\.` or use `grep -F`, which switches patterns off.

### Practice

1. What is the difference between the star in `ls a*` and the star in `grep "a*"`?
2. Using `studio.log`, count the lines that are not `INFO`.
3. List all `.wav` files under a folder that are bigger than one megabyte. Which command, and which conditions?
4. From the text `Call 0151 22 or 0170 99`, print only the four-digit numbers.
5. In a folder with some empty files, list them, then delete them, in the safe order.

## Change text with sed and awk

The presenter of the night show has got married, and her old name stands in two hundred files. `sed` replaces text without opening an editor.

```bash run
echo "Night boat with Lena Holt" > plan.txt
sed 's/Lena Holt/Lena Marsh/' plan.txt
echo "--- the file itself:"
cat plan.txt
```

```output
Night boat with Lena Marsh
--- the file itself:
Night boat with Lena Holt
```

The instruction reads: **s**ubstitute, what to look for, what to put there. `sed` prints the changed text and leaves the file alone, which gives you a rehearsal for free. When the output is right, add `-i.bak`. That changes the file and keeps the old version under a name ending in `.bak`:

```bash run
echo "Night boat with Lena Holt" > plan.txt
sed -i.bak 's/Lena Holt/Lena Marsh/' plan.txt
cat plan.txt
ls
```

```output
Night boat with Lena Marsh
main.sh
plan.txt
plan.txt.bak
```

Without `.bak`, plain `-i` works on Linux and fails on a Mac. Written as `-i.bak`, it works on both, and you have a way back.

### More than one replacement

```bash run
line="mic, cable, mic, stand"
echo "$line" | sed 's/mic/microphone/'
echo "$line" | sed 's/mic/microphone/g'
echo "/home/lena/shows" | sed 's|/home/lena|/srv/radio|'
echo "2026-03-02" | sed -E 's/([0-9]+)-([0-9]+)-([0-9]+)/\3.\2.\1/'
```

```output
microphone, cable, mic, stand
microphone, cable, microphone, stand
/srv/radio/shows
02.03.2026
```

Only the first match on each line changes unless you add `g`, for global. In the third line, `|` takes the place of `/`, because the text is full of slashes. The fourth uses regular expressions with `-E`. Each pair of round brackets remembers a piece, and `\1`, `\2` and `\3` put the pieces back in another order.

`sed` can also choose lines. `sed -n '2,4p'` prints lines 2 to 4, `sed '/^#/d'` deletes the lines that start with `#`, and `sed '$d'` deletes the last one.

### Columns are for awk

Here is a week of shows, with the presenter, the minutes and the number of listeners.

```text file=week.txt
Mon Nadia 95 340
Mon Omar 15 610
Tue Lena 120 280
Tue Omar 15 590
Wed Nadia 95 410
```

```bash run
awk '{ print $2, $4 }' week.txt
echo "---"
awk '$4 > 400 { print $1 ": " $2 }' week.txt
```

```output
Nadia 340
Omar 610
Lena 280
Omar 590
Nadia 410
---
Mon: Omar
Tue: Omar
Wed: Nadia
```

`awk` splits every line at the spaces. `$1` is the first piece, `$2` the second, and `$0` is the whole line. A program for `awk` is made of pairs: a condition, then what to do in braces. Without a condition, it does it for every line.

The single quotes matter here. `$2` belongs to `awk`, and in double quotes Bash would take it for one of its own.

### Totals

```bash run
awk '{ sum += $4 } END { print sum, sum / NR }' week.txt
echo "---"
awk '{ who[$2] += $4 }
     END { for (w in who) print w, who[w] }' week.txt | sort
```

```output
2230 446
---
Lena 280
Nadia 750
Omar 1200
```

`sum` starts at nothing and grows with each line. The part after `END` runs once, when there are no lines left. `NR` is the number of lines read, so the second value is the average. `awk` can calculate with decimals, which Bash can’t.

The second program keeps one sum for each presenter. `who` is an array whose places are names. It answers “how much for each?” in two lines, and this is the reason most people learn any `awk` at all.

For files with commas, use `awk -F,`. To bring in a value from Bash, use `-v`:

```bash run
limit=500
awk -v limit="$limit" '$4 > limit { print $1, $2 }' week.txt
printf "Omar,15\nLena,120\n" | awk -F, '{ printf "%-6s %4d\n", $1, $2 }'
```

```output
Mon Omar
Tue Omar
Omar     15
Lena    120
```

`printf` prints with a pattern: `%-6s` is text in a column six wide, from the left, and `%4d` is a whole number in a column four wide, from the right.

### Which tool?

Take `grep` to choose lines, `sed` to replace something in them, `cut` for a column when the divider is a single character, and `awk` when you need a column and a condition or a sum. If your `awk` program needs a second page, write it in Python.

### Practice

1. What does `echo "ha ha ha" | sed 's/ha/ho/'` print?
2. Change `studio 1` to `Studio One` in a file, and keep a copy of the old one.
3. From `week.txt`, print the total minutes for Monday.
4. Print each presenter with the number of shows they had, the busiest first.
5. This prints nothing useful. Why? `awk "{ print $2 }" week.txt`

## Scripts with arguments, and functions

So far the values were written into the script. A useful tool takes them from the outside, the way `cp` does.

```bash run args="gala.wav 3"
file="$1"
copies="$2"
echo "Script: $0"
echo "Making $copies copies of $file"
echo "I got $# arguments"
```

```output
Script: main.sh
Making 3 copies of gala.wav
I got 2 arguments
```

`$1` is the first argument, `$2` the second, `$#` how many there are, and `$0` the name of the script. From the tenth on, you need braces: `${10}`.

People will forget the arguments, and so will you, in a month. Say what you expected:

```bash run fail
if (($# != 2)); then
  echo "Usage: copies.sh FILE NUMBER" >&2
  exit 1
fi
```

```output
Usage: copies.sh FILE NUMBER
```

`>&2` sends the message to the second exit, where complaints belong. That way it can’t slip into a file or a pipe.

### All of them at once

```bash run args="news.mp3 'night boat.mp3'"
for file in "$@"; do
  echo "checking: $file"
done
echo "that was $# files"
```

```output
checking: news.mp3
checking: night boat.mp3
that was 2 files
```

`"$@"` means every argument, each one whole. Without the quotes, `night boat.mp3` falls apart again. Your script can now be called as `check.sh *.mp3`, and Bash fills in all the names.

Options such as `-n` can be read with a loop and `case`:

```bash run args="-n 5 gala.wav"
count=1
while [[ "${1:-}" == -* ]]; do
  case "$1" in
    -n) count="${2:?-n needs a number}"; shift 2 ;;
    *) echo "Unknown option: $1" >&2; exit 1 ;;
  esac
done
echo "count is $count, file is $1"
```

```output
count is 5, file is gala.wav
```

`shift` throws away the first argument and moves the others down one place. After `shift 2`, the file name has become `$1`. The `:?` stops the script if nothing follows `-n`. Without it, `shift 2` would fail and the loop would never end.

### Give a piece of work a name

When you copy the same four lines for the third time, make them a **function**.

```bash run
as_time() {
  local minutes="$1"
  printf "%d:%02d\n" $((minutes / 60)) $((minutes % 60))
}

as_time 95
as_time 15
length=$(as_time 125)
echo "The gala lasts $length"
```

```output
1:35
0:15
The gala lasts 2:05
```

A function is called like a program, with its arguments after the name and no brackets. Inside, `$1` is the first argument of the function, not of the script. It gives its answer by printing it, and `$( )` catches the answer.

`local` keeps a variable inside the function. What happens without it?

```bash run
show="Night boat"
announce() {
  show="$1"
  echo "Next: $show"
}
announce "News"
echo "Now playing: $show"
```

```output
Next: News
Now playing: News
```

The function changed the variable of the whole script. Bash shares everything unless you say `local`, so say it for every variable in a function.

### Yes and no from a function

`return` sets the exit status, which makes a function fit into an `if`.

```bash run
is_sound() {
  [[ "$1" == *.mp3 || "$1" == *.wav ]]
}

for f in gala.wav rota.txt; do
  if is_sound "$f"; then echo "$f: play it"; else echo "$f: skip"; fi
done
```

```output
gala.wav: play it
rota.txt: skip
```

There is no `return` in there. A function ends with the status of its last command, and that is the answer we want. Write `return 1` when you need to say no early. It takes only numbers from 0 to 255, so it can’t carry a result such as “125 minutes”.

### Who may run it

Every file says who may read it (`r`), write to it (`w`) and run it (`x`).

```bash run
echo 'echo "on air"' > air.sh
chmod 644 air.sh
ls -l air.sh | cut -c1-10
./air.sh || echo "status $?"
chmod u+x air.sh
ls -l air.sh | cut -c1-10
./air.sh
```

```output
-rw-r--r--
status 126
-rwxr--r--
on air
main.sh: line 4: ./air.sh: Permission denied
```

After the first `-` come three groups of three: the owner, the group, and everybody else. `u+x` gives the owner (user) the right to run. In numbers, reading is 4, writing 2 and running 1, and each group gets the sum. So `644` means the owner may read and write and the rest may only read, while `755` is the usual choice for a script.

If someone tells you to fix a problem with `chmod 777`, they are telling you to let everybody change the file. Find out who needs what and give them that.

To call your script from anywhere, put it in a folder that Bash searches. The list of those folders is in `$PATH`. Many people make `~/bin` and add this line to the file `~/.bashrc`, which Bash reads when a terminal opens:

```console
export PATH="$HOME/bin:$PATH"
```

### Practice

1. A script is started with `bash go.sh one "two three" four`. What are `$#` and `$2`?
2. Write a function `shout` that prints its arguments in capitals.
3. Write a script that takes any number of file names and says for each whether it exists. Without arguments, it should print how to use it.
4. What is wrong here? `add() { return $(($1 + $2)); }; add 200 100; echo $?`
5. Which permissions does `chmod 640 rota.txt` give, and to whom?

## When things go wrong

A script copies the shows to a new disk and then clears the old one. One night the new disk is full. What should happen, and what does Bash do?

```bash run
cp shows/*.mp3 /new-disk/
echo "Copied. Clearing the old disk."
```

```output
Copied. Clearing the old disk.
cp: cannot stat 'shows/*.mp3': No such file or directory
```

No disk is full here, but the copy fails all the same, because there is no folder called `shows`. The script cheerfully announced the opposite. You have seen this before: Bash carries on after an error. For a script that runs without you, change that in the first lines.

### Stop at the first error

```bash run fail
#!/usr/bin/env bash
set -euo pipefail

cp shows/*.mp3 /new-disk/
echo "Copied. Clearing the old disk."
```

```output
cp: cannot stat 'shows/*.mp3': No such file or directory
```

`set -euo pipefail` is three settings in one:

- `-e` ends the script when a command fails.
- `-u` makes it an error to use a variable that was never set, so a misspelt name can’t turn into nothing.
- `-o pipefail` makes a pipe fail when any part of it fails. Normally only the last part counts.

```bash run fail
set -euo pipefail
target_folder="/tmp/shows"
echo "Clearing $taget_folder"
```

```output
main.sh: line 3: taget_folder: unbound variable
```

This is a safety belt, and it has gaps. `-e` ignores a failure inside an `if`, before `&&` or `||`, and in a function called from one of those places. Use the three settings, and still check the steps that matter yourself.

Sometimes a failure is fine. `grep` “fails” when it finds nothing. Say so with `|| true`:

```bash run
set -euo pipefail
echo "18:00 INFO mixer on" > studio.log
errors=$(grep -c ERROR studio.log || true)
echo "errors: $errors"
```

```output
errors: 0
```

### Clean up on the way out

A script that makes temporary files should remove them, also when it breaks halfway. A **trap** is a command that Bash runs when something happens. With `EXIT` that is the end of the script, also after an error or Ctrl+C. Only `kill -9` and a power cut get past it.

```bash run fail
set -euo pipefail
work=$(mktemp -d)
trap 'rm -rf "$work"; echo "cleaned up"' EXIT

cd "$work"
echo "half a mix" > mix.wav
echo "mixing"
cat voice.wav
echo "finished"
```

```output
mixing
cleaned up
cat: voice.wav: No such file or directory
```

`mktemp -d` makes a new empty folder with a name nobody else uses, and prints the name. The trap is set in the very next line. `cat` then fails, `-e` ends the script, and the trap still runs. Use single quotes around the command, so `$work` is filled in when the trap fires and not before.

Traps can also react to a signal. `trap 'echo stopped; exit 130' INT` runs when someone presses Ctrl+C.

### Say what failed

```bash run fail
set -euo pipefail

fail() {
  echo "ERROR: $*" >&2
  exit 1
}

[[ -d shows ]] || fail "no folder called shows here"
cp shows/*.mp3 /new-disk/ || fail "could not copy to the new disk"
```

```output
ERROR: no folder called shows here
```

Three lines for `fail`, and every check after it reads like a sentence. Give the reason in words that will make sense at two in the morning.

### Watch it work

When a script does something you don’t understand, let it show you every command before it runs:

```bash run
exec 2>&1
set -x
show="Night boat"
file="${show// /-}.mp3"
set +x
echo "$file"
```

```output
+ show='Night boat'
+ file=Night-boat.mp3
+ set +x
Night-boat.mp3
```

`set -x` prints each line with a `+` in front, after all values have been filled in. Most quoting mistakes are visible right there. `set +x` turns it off. For a whole script, type `bash -x script.sh`. (The first line here only sends both exits to one place, to keep the lines in order.)

Two more checks run nothing at all. `bash -n script.sh` reads the script and reports mistakes in its grammar:

```bash run
cat > air.sh << 'END'
if [[ -f plan.txt ]]; then
  echo "planned"
END
bash -n air.sh || echo "not ready"
```

```output
not ready
air.sh: line 3: syntax error: unexpected end of file
```

“Unexpected end of file” means that something was opened and never closed. Here the `fi` is missing.

**ShellCheck** goes much further. It is a free program, and its website, shellcheck.net, checks a script that you paste in. It finds missing quotes, `cd` without a check, and most of the traps in this book, and it explains each one. Run it on every script before you trust it.

### Practice

1. Which of the three settings in `set -euo pipefail` catches each problem? A misspelt variable, a failed `mkdir`, and a failed `cat` in `cat list.txt | sort`.
2. Why does this script end without printing `done`? `set -e; echo "mon" > a.txt; grep tue a.txt; echo "done"`
3. Add a trap to a script so that it prints `Finished with status` and the number, whether it worked or not.
4. The function `need` should end the script with a message when a program isn’t installed. Write it. (`command -v name` succeeds when the program exists.)
5. Use `set -x` to find out what `rm $file` would do when `file="old mix.wav"`. Put `echo` where it keeps you safe.

## Before it deletes anything

The script in this chapter clears out old recordings. A mistake in it can’t be undone, so we will treat it with suspicion from the first line.

The task: in a given folder, delete `.wav` files older than 90 days, and never touch anything in a subfolder called `keep`.

### Show first, delete later

The safest default is a script that does nothing. It prints what it would do, and you need an extra word to make it act. This is called a **dry run**.

```bash file=clean.sh
#!/usr/bin/env bash
# Deletes .wav files older than 90 days. Never touches keep/.
# Usage: clean.sh [--really] FOLDER
set -euo pipefail

really=no
if [[ "${1:-}" == "--really" ]]; then really=yes; shift; fi

folder="${1:?Usage: clean.sh [--really] FOLDER}"
[[ -d "$folder" ]] || { echo "No such folder: $folder" >&2; exit 1; }

while IFS= read -r -d '' file; do
  if [[ "$really" == yes ]]; then
    rm -- "$file"
    echo "deleted $file"
  else
    echo "would delete $file"
  fi
done < <(find "$folder" -name keep -prune -o \
           -type f -name "*.wav" -mtime +90 -print0 | sort -z)
```

Read it from the bottom. `find` prints the names separated by zero characters, `sort -z` orders them, and `read -d ''` takes one at a time, so a name with a space, a star or even a line break stays whole. `-name keep -prune -o` says: if it is called `keep`, don’t go in, otherwise carry on with the rest. A backslash at the end of a line continues it on the next.

The `--` after `rm` means “no more options from here”. The names here start with the folder, so it is a second lock on the door. A bare name such as `-r.wav` would be read as options without it.

### Make a place where nothing matters

Never test such a script on real files. Build a small copy of the world, with the awkward cases in it.

```bash run
world=$(mktemp -d)
trap 'rm -rf "$world"' EXIT
mkdir "$world/keep"
touch -d "200 days ago" "$world/old show.wav" "$world/keep/first.wav"
touch -d "200 days ago" "$world/notes.txt"
touch "$world/new.wav"

cd "$world"
bash "$OLDPWD/clean.sh" .
echo "--- now really"
bash "$OLDPWD/clean.sh" --really .
echo "--- what is left"
find . -type f | sort
```

```output
would delete ./old show.wav
--- now really
deleted ./old show.wav
--- what is left
./keep/first.wav
./new.wav
./notes.txt
```

An old file with a space in its name goes. The new one, the text file and the one in `keep` stay. (`$OLDPWD` is the folder we were in before the last `cd`, where `clean.sh` is. On a Mac, install `coreutils` with Homebrew and write `gtouch` for `touch`, here and in the next test.)

### Let the computer check

You will change the script one day, and you won’t want to read the whole list again. Write down what must be true, and let Bash compare.

```bash run
failed=0
check() {
  local name="$1" expected="$2" got="$3"
  if [[ "$expected" == "$got" ]]; then
    echo "ok   $name"
  else
    echo "FAIL $name: expected '$expected', got '$got'"
    failed=1
  fi
}

world=$(mktemp -d)
trap 'rm -rf "$world"' EXIT
mkdir "$world/keep"
touch -d "92 days ago" "$world/keep/a.wav" "$world/b c.wav"
touch -d "89 days ago" "$world/young.wav"

bash clean.sh "$world" > /dev/null
check "a dry run deletes nothing" 3 "$(find "$world" -type f | wc -l)"

bash clean.sh --really "$world" > /dev/null
check "young ones stay" yes "$([[ -e "$world/young.wav" ]] && echo yes)"
check "keep/ is left alone" a.wav "$(ls "$world/keep")"
check "old files go" "" "$(ls "$world" | grep "b c" || true)"

bash clean.sh 2> /dev/null && status=0 || status=$?
check "no folder is an error" 1 "$status"
exit "$failed"
```

```output
ok   a dry run deletes nothing
ok   young ones stay
ok   keep/ is left alone
ok   old files go
ok   no folder is an error
```

There is one line for each promise the script makes. The dates sit on both sides of the limit, 89 and 92 days, because that is where mistakes live. The last check runs the script without a folder and expects it to refuse. The test itself ends with 1 if anything failed, so another program can run it and notice.

Test the test, too. Change `+90` to `+9` in `clean.sh` and run it. If nothing says `FAIL`, your test isn’t looking.

### Before you press Enter

Four habits for anything that deletes:

1. Put `echo` in front of the command and read the full line.
2. Refuse empty values with `"${folder:?}"`.
3. Check every `cd`, or use full paths and don’t change folder at all.
4. Move things to a folder called `trash` when there is room, and delete that a week later.

And have a backup. Which brings us to the next chapter.

### Practice

1. What happens in `clean.sh` if you give it `--realy` by mistake? Is that good?
2. Why is this dangerous, and what is the smallest repair? Don’t run it. `cd "$tmp"; rm -rf *`
3. Change the script so that the number of days can be given in a variable called `DAYS`, and is 90 if it isn’t.
4. Write a function `trash` that moves files into a folder `trash` in place of deleting them, and never replaces a file already in there.

## Project: a backup you can trust

Harbour Radio wants a copy of its shows every night. The copy should carry the date in its name, old copies should disappear, and someone should hear about it when it fails. We will get there in four steps.

### Step 1: one file with everything in it

`tar` packs a folder into one file, and `gzip` makes it smaller. `tar -czf` does both.

```bash run
mkdir -p station/shows
echo "sound" > "station/shows/night boat.mp3"
echo "18:00 News" > station/plan.txt

tar -czf backup.tar.gz -C station .
tar -tzf backup.tar.gz | sort
```

```output
./
./plan.txt
./shows/
./shows/night boat.mp3
```

The letters mean create, gzip, and file, and the name of the file follows the `f`. `-C station .` says: go into `station` first, then pack what is there. With `t` in place of `c`, `tar` lists what is inside, and with `x` it unpacks.

### Step 2: a name with today’s date

`date +%F` gives a name such as `backup-2026-03-02.tar.gz`. For testing we want to choose the date ourselves, so the script asks for a variable first and uses today if there isn’t one:

```bash
today="${TODAY:-$(date +%F)}"
```

### Step 3: don’t leave half a backup

If the disk fills up in the middle, a file with the right name and half the content would be lying there. Nobody would notice until the day they need it. So the script packs under another name, reads the result back, and only then gives it the real name.

### Step 4: keep the last few

The names sort by date, so in the list `backup-*.tar.gz` the oldest comes first. While there are too many, remove the first.

Here is the whole script:

```bash file=backup.sh
#!/usr/bin/env bash
# Packs FROM into a dated file in TO and keeps the newest KEEP files.
# Usage: backup.sh FROM TO
set -euo pipefail
shopt -s nullglob

from="${1:?Usage: backup.sh FROM TO}"
to="${2:?Usage: backup.sh FROM TO}"
keep="${KEEP:-7}"
today="${TODAY:-$(date +%F)}"
final="$to/backup-$today.tar.gz"
part="$final.part"

finish() {
  local status=$?
  rm -f -- "$part"
  if ((status != 0)); then
    echo "BACKUP FAILED for $today (status $status)" >&2
  fi
}
trap finish EXIT

[[ -d "$from" ]] || { echo "No folder $from" >&2; exit 2; }
mkdir -p "$to"

tar -czf "$part" -C "$from" .
tar -tzf "$part" > /dev/null
mv -- "$part" "$final"
echo "saved $(basename "$final")"

copies=("$to"/backup-*.tar.gz)
while ((${#copies[@]} > keep)); do
  rm -- "${copies[0]}"
  echo "removed $(basename "${copies[0]}")"
  copies=("${copies[@]:1}")
done
```

Two lines are new. In `finish`, the exit status is stored at once, because the next command would replace it. `"${copies[@]:1}"` is the list from item 1 on, so everything except the first.

`keep` counts files, and doesn’t look at their age. If the backup fails for a month, the old ones stay. A script that deletes “everything older than a week” would have left you with nothing.

### Try it on a small world

```bash run
exec 2>&1
mkdir -p station copies
echo "sound" > station/show.mp3

for day in 01 02 03 04; do
  TODAY="2026-03-$day" KEEP=2 bash backup.sh station copies
done
echo "--- left:"; ls -1 copies

echo "--- a folder that is missing:"
TODAY=2026-03-05 bash backup.sh sattion copies || echo "it said no"
ls -1 copies
```

```output
saved backup-2026-03-01.tar.gz
saved backup-2026-03-02.tar.gz
saved backup-2026-03-03.tar.gz
removed backup-2026-03-01.tar.gz
saved backup-2026-03-04.tar.gz
removed backup-2026-03-02.tar.gz
--- left:
backup-2026-03-03.tar.gz
backup-2026-03-04.tar.gz
--- a folder that is missing:
No folder sattion
BACKUP FAILED for 2026-03-05 (status 2)
it said no
backup-2026-03-03.tar.gz
backup-2026-03-04.tar.gz
```

Four nights, two copies kept. Then a misspelt folder: the script complains, ends with an error, and the good copies are still there.

### Can you get it back?

A backup that nobody has ever unpacked is a hope. Practise the other direction before you need it:

```bash run
mkdir -p station copies restored
echo "18:00 News" > station/plan.txt
TODAY=2026-03-02 bash backup.sh station copies

rm station/plan.txt
tar -xzf copies/backup-2026-03-02.tar.gz -C restored
diff <(echo "18:00 News") restored/plan.txt && echo "it came back"
```

```output
saved backup-2026-03-02.tar.gz
it came back
```

`diff` compares two files line by line and says nothing when they are the same.

### Every night at half past two

**cron** starts programs at fixed times. Type `crontab -e` and add one line:

```text
30 2 * * * /srv/bin/backup.sh /srv/shows /mnt/nas >> /srv/b.log 2>&1
```

The five fields are minute, hour, day of the month, month and day of the week, and a star means every one. So this runs at 02:30 each day. `30 2 * * 1` would be Mondays only.

Three things surprise people:

- cron doesn’t start in your folder and has a very short `$PATH`. Use full paths for everything.
- Nobody sees the output. Send it to a file, as above.
- The computer has to be on at that time. A laptop that sleeps at night makes no backup.

To hear about a failure, put something after `||` that reaches you. Many systems can send mail from the command line, and many monitoring services give you a web address to call:

```text
30 2 * * * /srv/bin/backup.sh /srv/shows /mnt/nas || /srv/bin/tell-me.sh
```

Write `tell-me.sh` yourself and test it by giving the backup a folder that doesn’t exist. And keep the copies on another disk, better still in another building. A backup on the same disk dies with it.

### Practice

1. Which files are left after running the backup with `KEEP=3` on six days in a row?
2. The script runs twice on the same day. What happens to the first copy? Is that a problem?
3. Leave out files ending in `.tmp`. (`tar` has an option `--exclude`.)
4. Print the size of the new copy in bytes after `saved`.
5. Write the cron line for a backup every Sunday at 23:15.

## Quick reference

### Moving and looking

| Command | Does |
| --- | --- |
| `pwd`, `cd dir`, `cd ..`, `cd -` | Where am I, go in, go up, go back |
| `ls -la`, `ls -lt` | All with details, newest first |
| `cp -r a b`, `mv a b`, `mkdir -p a/b` | Copy, move or rename, make folders |
| `less file` | Read page by page, `q` leaves |
| `du -sh *`, `df -h` | Size of each item, room on the disks |
| `history`, Ctrl+R | Earlier commands, search in them |

### Values

| Written | Gives |
| --- | --- |
| `name=value`, `"$name"` | Set (no spaces), use (with quotes) |
| `"${name:-x}"`, `"${name:?text}"` | x if empty, stop if empty |
| `"${f%.*}"`, `"${f##*/}"` | Without the ending, without the folders |
| `$(command)`, `$((1 + 2))` | The output, the sum |
| `"$1"`, `"$@"`, `$#`, `$?` | First argument, all, how many, last status |
| `a=(x y)`, `"${a[@]}"`, `${#a[@]}` | A list, all items, how many |

### Shapes

| For | Write |
| --- | --- |
| Choice | `if [[ -f "$f" ]]; then …; else …; fi` |
| Each file | `for f in *.mp3; do …; done` |
| Each line | `while IFS= read -r l; do …; done < file` |
| Function | `name() { local x="$1"; …; }` |
| Safe start | `set -euo pipefail` |
| Clean up | `trap 'rm -rf "$work"' EXIT` |

### Different on a Mac

A Mac has its own versions of these programs, and its Bash is version 3.2. You can install a new Bash, and the Linux versions of the tools, with Homebrew (`brew install bash coreutils gnu-sed`). The new tools get a `g` in front: `gdate`, `gtouch`, `gstat`, `gsed` (last checked: 2026-12-30).

| Linux | Mac |
| --- | --- |
| `sed -i 's/a/b/' f` | `sed -i '' 's/a/b/' f` |
| `date -d "2 days ago" +%F` | `date -v-2d +%F` |
| `date -d 2026-03-02 +%A` | `date -j -f %F 2026-03-02 +%A` |
| `touch -d "90 days ago" f` | `touch -t 202601010000 f` |
| `stat -c %s f` | `stat -f %z f` |
| `${v,,}`, `declare -A`, `{01..10}` | Not in Bash 3.2. For capitals, use `tr` |

## Answers

### Talking to the computer

1. The quotes keep the three spaces.

   ```bash run
   echo "Studio   two"
   echo Studio   two
   ```

   ```output
   Studio   two
   Studio two
   ```

   In the first line, `echo` gets one argument with spaces inside it. In the second it gets two arguments, `Studio` and `two`, and puts a single space between them. The other spaces were gone before `echo` started.
2. `Echo` needs a small letter, since Bash treats `Echo` and `echo` as different names. (A Mac often accepts `Echo`, because its file system ignores capitals. The script would then break on every other computer.) In the second line a space is missing. Bash glues `echo"Weather at eight"` into one long word and looks for a program with that name.
3. `mkdir` has to come first, because `touch` can’t create a file inside a folder that isn’t there.

   ```bash run
   mkdir jingles
   touch jingles/news.mp3 jingles/rain.mp3 jingles/late.mp3
   ls -1 jingles
   ```

   ```output
   late.mp3
   news.mp3
   rain.mp3
   ```

4. It is `-a`, for all.

   ```bash run
   mkdir office
   touch office/rota.txt office/.old-rota.txt
   ls -1a office
   ```

   ```output
   .
   ..
   .old-rota.txt
   rota.txt
   ```

   You also get `.` and `..`. The first is the folder itself, the second is the folder above it. Every folder has both.

### Files and folders

1. To `/home/nadia/station/music`. The two dots go up from `2026` to `station`, and `music` goes down from there.
2. When there are more than two names, the last has to be a folder, because three things can’t have the same new name.

   ```bash run fail
   touch january.mp3 february.mp3 march.mp3
   mv january.mp3 february.mp3 march.mp3
   ```

   ```output
   mv: target 'march.mp3': Not a directory
   ```

   This was a lucky mistake. With two names, `mv january.mp3 february.mp3` would have replaced February without a word.
3. It deletes every file in the folder. The space makes two arguments: `*`, which is all the names, and `.txt`, a file that doesn’t exist. After everything is gone you get a complaint about the missing `.txt`. Rehearsing with `echo rm * .txt` would have shown the whole list.
4. `mkdir` accepts several names, and `-p` makes `season` on the way.

   ```bash run
   mkdir -p season/spring season/summer season/autumn
   ls -1 season
   ```

   ```output
   autumn
   spring
   summer
   ```

   There is a shorter way to write it: `mkdir -p season/{spring,summer,autumn}`. Bash turns the braces into the same three names.
5. Here the pattern `a*` picks the files, and the new folder must not start with `a`, or it would match as well.

   ```bash run
   mkdir work && cd work
   touch a1.txt a2.txt b1.txt b2.txt
   mkdir first
   mv a* first
   ls -1 . first
   ```

   ```output
   .:
   b1.txt
   b2.txt
   first

   first:
   a1.txt
   a2.txt
   ```

### Names, values and quotes

1. Three different treatments of the same variable:

   ```bash run
   n=3; echo "$n+1" '$n' $((n+1))
   ```

   ```output
   3+1 $n 4
   ```

   Double quotes fill in the 3 and leave `+1` as text. Single quotes fill in nothing. Only the last one is a sum.
2. After Bash has filled in the value, the line reads `touch late night talk.txt`, which is three names. Quotes keep it whole: `touch "$name.txt"`. The dot ends the variable name here, so braces aren’t needed.
3. Dividing gives the hours and `%` gives the rest.

   ```bash run
   length=135
   echo "$((length / 60)):$((length % 60))"
   ```

   ```output
   2:15
   ```

   Try it with 125 and you get `2:5`, which looks wrong. `printf "%d:%02d\n" 2 5` fills the minutes up to two digits.
4. It takes two steps, since each pair of braces does one thing.

   ```bash run
   file="jingle rain.wav"
   name="${file%.wav}"
   echo "${name// /_}.mp3"
   ```

   ```output
   jingle_rain.mp3
   ```

   This changes a text. It doesn’t turn a wav recording into an mp3. For that you need a program that understands sound.
5. The form with `:-` was made for this.

   ```bash run
   presenter=""
   echo "Hello, ${presenter:-whoever you are}"
   ```

   ```output
   Hello, whoever you are
   ```

### Pipes and redirection

1. `>` is followed by a file, and `|` is followed by a program. The first writes the names to `list.txt`. The second tries to start a program called `list.txt` and says `command not found`.
2. Sorting brings the repeats together, `uniq` drops them, and `wc -l` counts what is left.

   ```text file=played.txt
   Harbour lights
   Slow train
   Harbour lights
   Copper moon
   Slow train
   Harbour lights
   ```

   ```bash run
   sort played.txt | uniq | wc -l
   ```

   ```output
   3
   ```

   `sort -u` does the first two steps at once.
3. Read the pipe aloud: sort the names, then join them.

   ```bash run
   printf "Omar\nNadia\nLena\n" > team.txt
   sort team.txt | paste -sd, -
   ```

   ```output
   Lena,Nadia,Omar
   ```

   `printf` understands `\n` as a new line. The `-` at the end tells `paste` to read from the pipe. Linux doesn’t need it, a Mac does.
4. The complaint leaves `cat` by the second exit, and the pipe carries only the first. So `wc` gets no lines, while the message goes straight to your screen. `cat missing.txt 2>&1 | wc -l` sends both through the pipe and counts 1.
5. Cut out the third field, sort by number, and keep the last one.

   ```bash run
   cut -d, -f3 << END | sort -n | tail -n 1
   Nadia,Night boat,95
   Omar,News,15
   Lena,Long lunch,120
   END
   ```

   ```output
   120
   ```

   Without `-n`, `sort` compares letter by letter and puts 95 after 120, because 9 comes after 1.

### Did it work?

1. `true` always succeeds and `false` always fails. They exist for moments like this.

   ```bash run
   true && echo one || echo two; false && echo three || echo four
   ```

   ```output
   one
   four
   ```

   Don’t use `a && b || c` in place of a real `if`. When `b` itself fails, `c` runs as well.
2. `[[` needs a space on each side: `if [[ -f plan.txt ]]; then echo "found"; fi`. Without the space, Bash looks for a program named `[[-f`.
3. Ask about the hottest case first. After that, `elif` already knows the number is 40 or less.

   ```bash run in="43"
   read -r temp
   if ((temp > 40)); then
     echo "Check the transmitter"
   elif ((temp >= 10)); then
     echo "Normal"
   else
     echo "Too cold"
   fi
   ```

   ```output
   Check the transmitter
   ```

4. `-d` asks whether a folder exists.

   ```bash run
   if [[ -d backup ]]; then
     echo "backup was there"
   else
     mkdir backup && echo "made backup"
   fi
   ```

   ```output
   made backup
   ```

   If you don’t need to know which happened, `mkdir -p backup` is enough.
5. The pattern is matched against the whole name, which is why each one starts with a star.

   ```bash run
   name="gala.wav"
   case "$name" in
     *.mp3 | *.wav) echo "sound" ;;
     *.txt) echo "text" ;;
     *) echo "unknown" ;;
   esac
   ```

   ```output
   sound
   ```

### The same thing, many times

1. Two. The quotes make `one two` a single item, so the loop turns twice. Without quotes around `$x`, a double space inside an item would be lost, but the number of turns is decided in the `for` line.
2. `%` leaves nothing over when a number can be divided by 5.

   ```bash run
   for n in {1..15}; do
     if ((n % 5 == 0)); then echo "news"; else echo "$n"; fi
   done | paste -sd' ' -
   ```

   ```output
   1 2 3 4 news 6 7 8 9 news 11 12 13 14 news
   ```

   The pipe after `done` takes the output of the whole loop. It is there to save paper.
3. Remove the ending, then add the new one.

   ```bash run
   touch take{1..3}.wav
   for f in take*.wav; do
     mv -n "$f" "${f%.wav}.old.wav"
   done
   ls -1 take*
   ```

   ```output
   take1.old.wav
   take2.old.wav
   take3.old.wav
   ```

   If you run it a second time you get `take1.old.old.wav`. A script that can run twice without harm would skip names that already end in `.old.wav`.
4. The number check goes inside the loop.

   ```text file=shows.csv
   Night boat,Nadia,95
   Long lunch,Lena,120
   News,Omar,15
   ```

   ```bash run
   while IFS=, read -r title host minutes; do
     if ((minutes > 60)); then echo "$title"; fi
   done < shows.csv
   ```

   ```output
   Night boat
   Long lunch
   ```

   Leave out `host` and `minutes` would receive both remaining fields, because the last name takes whatever is left.
5. Once: `playing *.mp3`. With nothing to match, the pattern stays as it is. `shopt -s nullglob` changes that, and the loop then runs zero times.

   ```bash run
   shopt -s nullglob
   for f in *.mp3; do echo "playing $f"; done
   echo "done"
   ```

   ```output
   done
   ```

### Find it

1. In a file name, `*` stands for any characters by itself, so `a*` is every name that starts with `a`. In a regular expression it says how often the character before it may come, and none is allowed. `grep "a*"` therefore matches every line there is, including lines without an `a`.
2. `-v` and `-c` work together.

   ```text file=studio.log
   18:00:01 INFO  mixer on
   18:00:09 WARN  mic 2 quiet
   18:04:30 INFO  news started
   18:15:02 ERROR stream lost
   ```

   ```bash run
   grep -vc "INFO" studio.log
   ```

   ```output
   2
   ```

3. `find folder -type f -name "*.wav" -size +1M`. The quotes keep Bash away from the star. `-type f` leaves out folders, in case somebody named one `old.wav`.
4. A digit, four times. `-o` drops the rest of the line.

   ```bash run
   grep -oE "[0-9]{4}" <<< "Call 0151 22 or 0170 99"
   ```

   ```output
   0151
   0170
   ```

   In a longer number such as 015122 this would find the first four digits. `\b` marks the edge of a word, so `\b[0-9]{4}\b` is stricter.
5. `find` has a condition called `-empty`. Look first, and add `-delete` at the end once the list is right.

   ```bash run
   mkdir box && cd box
   touch a.mp3 b.mp3
   echo "sound" > c.mp3
   find . -type f -empty | sort
   find . -type f -empty -delete
   ls
   ```

   ```output
   ./a.mp3
   ./b.mp3
   c.mp3
   ```

### Change text with sed and awk

1. `ho ha ha`. Without `g` at the end, only the first match on the line is replaced.
2. The copy costs you four letters.

   ```bash run
   echo "Guests wait in studio 1" > rooms.txt
   sed -i.bak 's/studio 1/Studio One/' rooms.txt
   cat rooms.txt rooms.txt.bak
   ```

   ```output
   Guests wait in Studio One
   Guests wait in studio 1
   ```

3. The condition picks the Mondays and the sum does the rest.

   ```text file=week.txt
   Mon Nadia 95 340
   Mon Omar 15 610
   Tue Lena 120 280
   Tue Omar 15 590
   Wed Nadia 95 410
   ```

   ```bash run
   awk '$1 == "Mon" { m += $3 } END { print m }' week.txt
   ```

   ```output
   110
   ```

   Two equals signs compare. With one, `awk` would store `Mon` in every first column and add up the whole week.
4. You can count in `awk`, but the old trio from the chapter on pipes does it too.

   ```bash run
   awk '{ print $2 }' week.txt | sort | uniq -c | sort -rn
   ```

   ```output
         2 Omar
         2 Nadia
         1 Lena
   ```

   Two presenters have the same number of shows here. `sort -rn` then compares the rest of the line, also in reverse, so Omar comes before Nadia.
5. In double quotes, Bash replaces `$2` with its own second argument, which is empty. `awk` receives `{ print  }` and prints whole lines. Use single quotes.

### Scripts with arguments, and functions

1. `$#` is 3 and `$2` is `two three`. The quotes made one argument out of two words.
2. `"$*"` joins all arguments with spaces, which is what you want for one line of text.

   ```bash run
   shout() {
     echo "$*" | tr a-z A-Z
   }
   shout on air in five
   ```

   ```output
   ON AIR IN FIVE
   ```

   For names of files, use `"$@"` and keep them apart.
3. Count first, then loop.

   ```bash run args="main.sh nothing.txt"
   if (($# == 0)); then
     echo "Usage: exists.sh FILE..." >&2
     exit 1
   fi
   for f in "$@"; do
     if [[ -e "$f" ]]; then echo "yes  $f"; else echo "no   $f"; fi
   done
   ```

   ```output
   yes  main.sh
   no   nothing.txt
   ```

4. An exit status has room for 0 to 255. 300 doesn’t fit, so it starts again from zero:

   ```bash run
   add() { return $(($1 + $2)); }
   add 200 100
   echo $?
   ```

   ```output
   44
   ```

   Print the result with `echo` and catch it with `$( )`.
5. The 6 is 4 + 2, so the owner may read and write. The group gets 4 and may read. Everybody else gets nothing.

### When things go wrong

1. `-u` catches the misspelt variable, `-e` the failed `mkdir`. The failed `cat` needs `-o pipefail`, because `sort` is happy with no input at all and the pipe would count as a success.
2. `grep` finds no `tue` and ends with status 1. To `-e`, that is a failure like any other. Write `grep tue a.txt || true` if finding nothing is acceptable.
3. In the trap, `$?` still holds the status of the script.

   ```bash run fail
   trap 'echo "Finished with status $?"' EXIT
   echo "working"
   exit 3
   ```

   ```output
   working
   Finished with status 3
   ```

4. `command -v` prints where the program is, and we don’t need that part.

   ```bash run fail
   need() {
     command -v "$1" > /dev/null || {
       echo "Please install $1 first" >&2
       exit 1
     }
   }
   need sort
   need radio-mixer-9000
   ```

   ```output
   Please install radio-mixer-9000 first
   ```

   `sort` is there, so the first call says nothing.
5. The trace shows how many arguments there really are.

   ```bash run
   exec 2>&1
   file="old mix.wav"
   set -x
   echo rm $file
   echo rm "$file"
   ```

   ```output
   + echo rm old mix.wav
   rm old mix.wav
   + echo rm 'old mix.wav'
   rm old mix.wav
   ```

   The first has two separate names. In the second, Bash puts quotes around `old mix.wav` to show that it is a single one.

### Before it deletes anything

1. `--realy` isn’t `--really`, so it counts as the folder. There is no folder with that name, and the script stops with `No such folder: --realy`. It fails without deleting, which is the right way round.
2. If `$tmp` is empty or wrong, the `cd` doesn’t go where you think, and `rm` empties whatever folder you happen to be in. (In Bash 5.2, `cd ""` succeeds and stays where it is.) The repair: `cd "${tmp:?}" && rm -rf -- *`. Now `rm` runs only after a `cd` that worked.
3. Put `days="${DAYS:-90}"` near the top and use `-mtime "+$days"` in the `find` line. Whoever runs it can write `DAYS=30 bash clean.sh shows`. The same trick makes scripts easier to test, since a test can choose the values.
4. `mv -n` refuses to replace. With `mkdir -p`, it doesn’t matter whether the folder is there yet.

   ```bash run
   trash() {
     mkdir -p trash
     mv -n -- "$@" trash/
   }
   touch "old mix.wav" news.wav keep.wav
   trash "old mix.wav" news.wav
   ls -1 *.wav trash
   ```

   ```output
   keep.wav

   trash:
   news.wav
   old mix.wav
   ```

   A second `news.wav` would stay where it is. Adding the time to the name would solve that: `trash/$(date +%s)-news.wav`.

### Project: a backup you can trust

1. The three newest, so days four, five and six. Each night from the fourth on, one is added and one goes.
2. The name is the same, so `mv` replaces the first copy with the second. You get the later state of that day, and the count stays right. If you want both, add the time to the name with `date +%F-%H%M`. They still sort correctly.
3. Quote the pattern so that `tar` gets it and not Bash.

   ```bash run
   mkdir -p station && cd station
   touch show.mp3 half.tmp
   tar -czf ../b.tar.gz --exclude="*.tmp" -C . .
   tar -tzf ../b.tar.gz | sort
   ```

   ```output
   ./
   ./show.mp3
   ```

   Put `--exclude` before the folder. On some versions of `tar` it only counts for what comes after it.
4. `wc -c < "$final"` gives the number alone, because `wc` never learns the name of the file: `echo "saved $(basename "$final"), $(wc -c < "$final") bytes"`. A backup that is suddenly much smaller than yesterday’s is a warning you want to see.
5. `15 23 * * 0` and then the command. Sunday is 0. Most versions of cron accept 7 as well.

