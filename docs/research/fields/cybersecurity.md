# Cybersecurity and low-level languages

You learn how systems break, down to the memory, so you can protect them. Only with permission.

Last checked: 2026-12-29

Everything to learn, topic by topic: [curriculum](../curriculum/cybersecurity.md)

**Practise only on your own machines, on labs built for it, or with written permission.**

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Find your way around Linux and a network | The first ten levels of OverTheWire Bandit |
| Ring 2 | Understand and fix common web bugs | Five PortSwigger labs, with your own notes on the fix |
| Ring 1 | Read C and a little assembly | A C program you crash, explain and repair |
| Ring 0 | Take a program apart | A practice binary explained in one page |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| Networking | Learn | - | You can't protect what you can't picture |
| Linux and Bash | Learn | 51.3% (languages) | Most tools live there |
| Python | Learn | 58.0% (languages) | For small scripts |
| Wireshark and Nmap | Learn | - | See traffic, see what's listening. Your own network only |
| C | Later | 21.8% (languages) | Memory bugs make sense once you've caused one |
| Assembly (x86-64) | Later | - | Reading it is enough at first |
| Ghidra and a debugger | Later | - | To study programs without their source |
| Rust | Later | 18.0% (languages) | Prevents most of the memory bugs C allows |
| An expensive certificate first | Skip | - | Practise in free labs before you pay |

## Languages

- [Bash](../languages/bash.md). Daily tool
- [Python](../languages/python.md). Scripts and automation
- [C](../languages/c.md). How memory works
- [C++](../languages/cpp.md). Large programs, same dangers
- [Rust](../languages/rust.md). The safer alternative
- [SQL](../languages/sql.md). To understand injection

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [wireshark/wireshark](https://github.com/wireshark/wireshark) | Reads network traffic | 11k | 2026-12-26 |
| [nmap/nmap](https://github.com/nmap/nmap) | Lists open services | 14k | 2026-12-27 |
| [NationalSecurityAgency/ghidra](https://github.com/NationalSecurityAgency/ghidra) | Turns programs back into readable code | 104k | 2026-12-28 |
| [x64dbg/x64dbg](https://github.com/x64dbg/x64dbg) | Debugger for Windows | 51k | 2026-12-06 |
| [pwndbg/pwndbg](https://github.com/pwndbg/pwndbg) | Makes the Linux debugger friendlier | 11k | 2026-12-28 |
| [Gallopsled/pwntools](https://github.com/Gallopsled/pwntools) | Python toolkit for practice challenges | 14k | 2026-12-11 |

## Free courses

- [Web Security Academy, PortSwigger](https://portswigger.net/web-security). Best free web security training, with labs
- [CS50 Cybersecurity, Harvard](https://cs50.harvard.edu/cybersecurity/). Best free overview. Free certificate
- [Introduction to Cybersecurity, Cisco](https://www.netacad.com/courses/introduction-to-cybersecurity). About 6 hours
- [OverTheWire Bandit](https://overthewire.org/wargames/bandit/). Linux by puzzle
- [pwn.college](https://pwn.college/). Best free low-level training. Starts gently, gets hard
- [OpenSecurityTraining2](https://p.ost2.fyi/). Assembly and debuggers, free with an account

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [TryHackMe Premium](https://tryhackme.com/pricing) | Best guided start | €16.99/month when first checked, varies by country. Could not be re-read | [tryhackme.com](https://tryhackme.com/pricing) |
| [HTB Academy](https://academy.hackthebox.com/) | Deeper and harder | $10/month students, $30/month Silver | [hackthebox.com](https://www.hackthebox.com/blog/new-academy-pricing) |
| [Google Cybersecurity Certificate](https://www.coursera.org/professional-certificates/google-cybersecurity) | A recognised beginner certificate | $49/month in the US and Canada | [grow.google](https://grow.google/certificates/cybersecurity/) |

## YouTube

- [Computer Networking Course - Network Engineering [CompTIA Network+ Exam Prep]](https://www.youtube.com/watch?v=qiQR5rTSshw), freeCodeCamp.org. Networking first. Everything rests on it
- [The Secret step-by-step Guide to learn Hacking](https://www.youtube.com/watch?v=2TofunAI6fU), LiveOverflow. How to learn hacking, honestly
- [x86 Assembly Crash Course](https://www.youtube.com/watch?v=75gBFiFtAb8), Hack@UCF. Assembly in one sitting
- [Self-Learning Reverse Engineering in 2022](https://www.youtube.com/watch?v=gPsYkV7-yJk), LiveOverflow. How to study reverse engineering
- [GHIDRA for Reverse Engineering (PicoCTF 2022 #42 'bbbloat')](https://www.youtube.com/watch?v=oTD_ki86c9I), John Hammond. Ghidra on a small challenge

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) | Short defensive guides | 35k | 2026-12-27 |
| [juice-shop/juice-shop](https://github.com/juice-shop/juice-shop) | A deliberately broken shop to practise on | 15k | 2026-12-22 |
| [digininja/DVWA](https://github.com/digininja/DVWA) | Another safe practice target | 14k | 2026-12-11 |
| [sbilly/awesome-security](https://github.com/sbilly/awesome-security) | Security directory | 15k | 2026-01-11 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1972 | Dennis Ritchie develops C at Bell Labs | [wikipedia.org](https://en.wikipedia.org/wiki/C_(programming_language)) |
| 1988 | The Morris worm spreads across the early internet | [wikipedia.org](https://en.wikipedia.org/wiki/Morris_worm) |
| 2003 | OWASP publishes its first Top Ten | [wikipedia.org](https://en.wikipedia.org/wiki/OWASP) |
| 2010 | Stuxnet, malware aimed at industrial machines, is discovered | [wikipedia.org](https://en.wikipedia.org/wiki/Stuxnet) |
| 2015 | Rust 1.0 is released | [wikipedia.org](https://en.wikipedia.org/wiki/Rust_(programming_language)) |
| 2019 | The NSA releases Ghidra for free | [wikipedia.org](https://en.wikipedia.org/wiki/Ghidra) |

## How it is adapting to AI

What the numbers say:

- Of 856 security professionals who use AI, 65% spend more time deciding when to trust it and 63% more time checking its output ([source](https://www.isc2.org/Insights/2026/07/rethinking-ai-impact-on-cybersecurity-roles)).
- In the same survey, 56% said AI has reduced the need for entry-level roles ([source](https://www.isc2.org/Insights/2026/07/rethinking-ai-impact-on-cybersecurity-roles)).
- 62% said AI has not reduced the need for foundational skills ([source](https://www.isc2.org/insights/2026/07/isc2-ai-pulse-survey-2026)).
- AI was detected in 40.4% of merged Rust pull requests on GitHub ([source](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)).

Our view:

- **AI helps with:** summarising logs, explaining a piece of assembly, drafting a report.
- **Still your job:** deciding what is real. AI tools report problems that are not there and miss ones that are. The fundamentals are what let you tell.

## Official sources

- [OWASP Top Ten](https://owasp.org/www-project-top-ten/). The most common web security risks
- [Cybersecurity Framework, NIST](https://www.nist.gov/cyberframework). How organisations plan their defence
- [NICE Framework, NIST](https://www.nist.gov/itl/applied-cybersecurity/nice). What the jobs are

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[cyber-security](https://roadmap.sh/cyber-security), [linux](https://roadmap.sh/linux), [c](https://roadmap.sh/c), [cpp](https://roadmap.sh/cpp), [rust](https://roadmap.sh/rust), [computer-science](https://roadmap.sh/computer-science), [devsecops](https://roadmap.sh/devsecops)
