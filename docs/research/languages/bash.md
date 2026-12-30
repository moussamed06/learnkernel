# Bash

The terminal, automated. Learn enough to stop being afraid of it.

Last checked: 2026-12-29

## What it is

Bash is what listens when you type in a terminal. Put the same commands in a file and you have a script. It is great at gluing other programs together and bad at almost everything else.

**Good for:** Moving files, starting programs, and jobs that run every night.

**Not for:** When a script needs lists inside lists, or passes a hundred lines, switch to Python.

## The same small program

```bash
while read -r name price; do
  if [ "$price" -le 3 ]; then
    echo "$name $price"
  fi
done <<END
tea 2
cake 4
bread 3
END
```

```output
tea 2
bread 3
```

-le means “less than or equal”. Bash is older than your patience, and it shows.

## Path

### Ring 3: Move around

Project: Tidy a messy folder without a mouse

| Stop | Verdict | Why |
| --- | --- | --- |
| [What the shell is](https://linuxcommand.org/lc3_lts0010.php) | Learn | You type, it runs |
| [Moving around](https://linuxcommand.org/lc3_lts0020.php) | Learn | pwd, cd, ls |
| [Copy, move, delete](https://linuxcommand.org/lc3_lts0050.php) | Learn | There is no bin to rescue from |

### Ring 2: Connect commands

Project: Find the ten biggest files you own

| Stop | Verdict | Why |
| --- | --- | --- |
| [Pipes and redirection](https://linuxcommand.org/lc3_lts0070.php) | Learn | One command feeds the next |
| [Permissions](https://linuxcommand.org/lc3_lts0090.php) | Learn | Who may read, write, run |
| [Shell tools](https://missing.csail.mit.edu/2020/shell-tools/) | Learn | From MIT’s course |
| [Data wrangling](https://missing.csail.mit.edu/2020/data-wrangling/) | Learn | grep, sed and friends |

### Ring 1: Write scripts

Project: A backup that names itself after today

| Stop | Verdict | Why |
| --- | --- | --- |
| [Your first script](https://linuxcommand.org/lc3_wss0010.php) | Learn | A file of commands |
| [Variables](https://linuxcommand.org/lc3_wss0030.php) | Learn | No spaces around the = |
| [if and exit status](https://linuxcommand.org/lc3_wss0080.php) | Learn | Zero means it worked |
| [Loops](https://linuxcommand.org/lc3_wss0120.php) | Learn | The same thing, many times |

### Ring 0: Make it safe to run

Project: The backup, every night, that tells you if it failed

| Stop | Verdict | Why |
| --- | --- | --- |
| [ShellCheck](https://www.shellcheck.net/) | Learn | Finds the classic mistakes |
| [Errors and traps](https://linuxcommand.org/lc3_wss0150.php) | Learn | Clean up on the way out |
| [cron](https://en.wikipedia.org/wiki/Cron) | Learn | Run it on a schedule |
| [Style guide](https://google.github.io/styleguide/shellguide.html) | Later | Google’s, including when to stop using Bash |

## What AI gets wrong

- Variables without quotes break on file names with spaces, and with rm that hurts ([source](https://mywiki.wooledge.org/BashPitfalls)).
- Never paste a command you can’t read, wherever it came from. Look each part up first ([source](https://explainshell.com/)).

Ask today: Explain this command one piece at a time. After each piece, wait for me to say what I think the next one does.

## How much it is used

- 51.3% of respondents used it in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data/languages) (all shells together).

## Free courses

- [The Missing Semester, MIT](https://missing.csail.mit.edu/). Terminal, Git and debugging. Everyone should do it
- [The Linux Command Line](https://linuxcommand.org/tlcl.php). Free book, complete and friendly
- [OverTheWire Bandit](https://overthewire.org/wargames/bandit/). Learn commands by solving levels

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Bash Scripting and Shell Programming (Udemy)](https://www.udemy.com/course/bash-scripting/) † | 2.5 hours, updated December 2026 | One-time price, often on sale | [onlinecourseing.com](https://onlinecourseing.com/bash-shell-courses) |
| [Learn Linux (Boot.dev)](https://www.boot.dev/courses/learn-linux) | 10 hours, browser terminal | $59/month | [boot.dev](https://www.boot.dev/blog/devops/best-linux-courses) |

## Books

- [The Linux Command Line, William Shotts](https://linuxcommand.org/tlcl.php). The best start there is. Free to read
- [Bash Guide, Greg’s Wiki](https://mywiki.wooledge.org/BashGuide). Good habits, no nonsense. Free to read

## YouTube

- [Bash Scripting Tutorial for Beginners](https://www.youtube.com/watch?v=tK9Oc6AEnR4), freeCodeCamp.org. Bash scripting for beginners
- [The 50 Most Popular Linux & Terminal Commands - Full Course for Beginners](https://www.youtube.com/watch?v=ZtqBQ68cfJc), freeCodeCamp.org. The 50 commands you'll use most
- [Beginner's Guide to the Bash Terminal](https://www.youtube.com/watch?v=oxuRxtrO2Ag), Joe Collins (EzeeLinux). A calm first look at the terminal

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [jlevy/the-art-of-command-line](https://github.com/jlevy/the-art-of-command-line) | One excellent page. Stable since 2024 | 163k | 2024-06-25 |
| [koalaman/shellcheck](https://github.com/koalaman/shellcheck) | Finds mistakes in your scripts | 41k | 2026-12-09 |
| [awesome-lists/awesome-bash](https://github.com/awesome-lists/awesome-bash) | Bash directory | 10k | 2026-11-26 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [koalaman/shellcheck](https://github.com/koalaman/shellcheck) | Checks your scripts | 41k | 2026-12-09 |
| [junegunn/fzf](https://github.com/junegunn/fzf) | Search anything as you type | 85k | 2026-12-27 |
| [BurntSushi/ripgrep](https://github.com/BurntSushi/ripgrep) | Search inside files, fast | 71k | 2026-12-23 |
| [jqlang/jq](https://github.com/jqlang/jq) | Read JSON in the terminal | 37k | 2026-12-27 |
| [tldr-pages/tldr](https://github.com/tldr-pages/tldr) | Short examples instead of long manuals | 65k | 2026-12-27 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1971 | Unix gets its first shell, by Ken Thompson | [wikipedia.org](https://en.wikipedia.org/wiki/Thompson_shell) |
| 1979 | The Bourne shell ships with Unix version 7 | [wikipedia.org](https://en.wikipedia.org/wiki/Bourne_shell) |
| 1989 | Brian Fox releases Bash for the GNU project | [wikipedia.org](https://en.wikipedia.org/wiki/Bash_%28Unix_shell%29) |
| 2014 | Shellshock, a serious hole in Bash, is found | [wikipedia.org](https://en.wikipedia.org/wiki/Shellshock_%28software_bug%29) |
| 2016 | Microsoft brings Bash to Windows 10 | [wikipedia.org](https://en.wikipedia.org/wiki/Windows_Subsystem_for_Linux) |
| 2019 | Apple makes zsh the default on the Mac | [wikipedia.org](https://en.wikipedia.org/wiki/Z_shell) |

## Official sources

- [GNU Bash manual](https://www.gnu.org/software/bash/manual/) †. Reference, not a tutorial

## roadmap.sh

[shell-bash](https://roadmap.sh/shell-bash), [linux](https://roadmap.sh/linux)

† The site blocks automated checks, so open this link by hand before publishing.
