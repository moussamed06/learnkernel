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
| [wireshark/wireshark](https://github.com/wireshark/wireshark) | Reads network traffic packet by packet | 11k | 2026-12-26 |
| [nmap/nmap](https://github.com/nmap/nmap) | Lists open services, on your own network only | 14k | 2026-12-27 |
| [zeek/zeek](https://github.com/zeek/zeek) | Turns network traffic into readable logs | 8.4k | 2026-12-29 |
| [OISF/suricata](https://github.com/OISF/suricata) | Spots attacks in network traffic | 7.1k | 2026-12-21 |
| [SigmaHQ/sigma](https://github.com/SigmaHQ/sigma) | Shared rules for spotting attacks in logs | 12k | 2026-12-29 |
| [wazuh/wazuh](https://github.com/wazuh/wazuh) | Free monitoring platform to practise defence | 19k | 2026-12-29 |
| [VirusTotal/yara-x](https://github.com/VirusTotal/yara-x) | Writes rules that identify malware files | 1.4k | 2026-12-28 |
| [volatilityfoundation/volatility3](https://github.com/volatilityfoundation/volatility3) | Studies a computer's memory after an incident | 4.7k | 2026-12-28 |
| [aquasecurity/trivy](https://github.com/aquasecurity/trivy) | Finds known flaws in containers and code | 41k | 2026-12-29 |
| [gchq/CyberChef](https://github.com/gchq/CyberChef) | Decodes and converts data in the browser | 37k | 2026-12-25 |
| [NationalSecurityAgency/ghidra](https://github.com/NationalSecurityAgency/ghidra) | Turns programs back into readable code | 104k | 2026-12-28 |
| [x64dbg/x64dbg](https://github.com/x64dbg/x64dbg) | Debugger for Windows | 51k | 2026-12-06 |
| [pwndbg/pwndbg](https://github.com/pwndbg/pwndbg) | Makes the Linux debugger friendlier | 11k | 2026-12-28 |
| [Gallopsled/pwntools](https://github.com/Gallopsled/pwntools) | Python toolkit for practice challenges | 14k | 2026-12-11 |

## Free courses

- [CS50 Cybersecurity, Harvard](https://cs50.harvard.edu/cybersecurity/). Broad overview for complete beginners
- [Web Security Academy, PortSwigger](https://portswigger.net/web-security). Free web security training with labs
- [Introduction to Cybersecurity, Cisco](https://www.netacad.com/courses/introduction-to-cybersecurity). Short first look at the field
- [Security+ SY0-701 course, Professor Messer](https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/). Every Security+ topic in short videos
- [Security, compliance and identity basics, Microsoft Learn](https://learn.microsoft.com/en-us/training/paths/describe-concepts-of-security-compliance-identity/). Identity and compliance ideas in small modules
- [Bandit, OverTheWire](https://overthewire.org/wargames/bandit/). Learn Linux by solving puzzles
- [CyLab Security Academy, Carnegie Mellon (was picoCTF)](https://learn.cylabacademy.org/get-started). Beginner challenges with hints
- [pwn.college, Arizona State University](https://pwn.college/). Low-level training that starts gently
- [OpenSecurityTraining2](https://p.ost2.fyi/). Assembly and debugger classes, free account

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Premium, TryHackMe](https://tryhackme.com/pricing) | Guided paths that start from zero | about $14/month, varies with offers and country | [tryhackme.com](https://tryhackme.com/resources/blog/which-cyber-security-training-platform-actually-gets-you-job-ready-2026-comparison) |
| [HTB Academy, Hack The Box](https://academy.hackthebox.com/) | Deeper lessons once the basics feel easy | Silver $30/month, students $10/month | [hackthebox.com](https://hackthebox.com/letsdefend-to-hackthebox) |
| [Cybersecurity Certificate, Google](https://www.coursera.org/professional-certificates/google-cybersecurity) | A structured beginner certificate | $49/month in the US and Canada | [grow.google](https://grow.google/certificates/cybersecurity/) |
| [All-access membership, TCM Security](https://academy.tcm-sec.com/) | Practical courses, some free to try | $29.99/month | [academy.tcm-sec.com](https://academy.tcm-sec.com/) |

## Books

- [The Linux Command Line, William Shotts](https://linuxcommand.org/tlcl.php). The terminal from zero. Free to read
- [Dive into Systems, Matthews, Newhall and Webb](https://diveintosystems.org/). C, memory and assembly, gently explained. Free to read
- [Security Engineering, Ross Anderson](https://www.cl.cam.ac.uk/archive/rja14/book.html). How secure systems fail, chapters to download. Free to read
- [Reverse Engineering for Beginners, Dennis Yurichev](https://beginners.re/). Reading compiled code, for later. Free to read

## YouTube

- [Computer Networking Course - Network Engineering (CompTIA Network+ Exam Prep)](https://www.youtube.com/watch?v=qiQR5rTSshw), freeCodeCamp.org. Networking first, everything rests on it
- [Linux for Hackers // EP 1 (FREE Linux course for beginners)](https://www.youtube.com/watch?v=VbEx7B_PTOE), NetworkChuck. First steps in the Linux terminal
- [How to Pass Your SY0-701 Security+ Exam in 2026](https://www.youtube.com/watch?v=KiEptGbnEBc), Professor Messer. Map of the Security+ topics before studying
- [How NOT to Store Passwords! - Computerphile](https://www.youtube.com/watch?v=8ZtInClXe1Q), Computerphile. Why passwords must be hashed
- [Running an SQL Injection Attack - Computerphile](https://www.youtube.com/watch?v=ciNHn38EyRc), Computerphile. See how one web attack works
- [The Secret step-by-step Guide to learn Hacking](https://www.youtube.com/watch?v=2TofunAI6fU), LiveOverflow. How to learn hacking, honestly
- [x86 Assembly Crash Course](https://www.youtube.com/watch?v=75gBFiFtAb8), Hack@UCF. Assembly in one sitting
- [Self-Learning Reverse Engineering in 2022](https://www.youtube.com/watch?v=gPsYkV7-yJk), LiveOverflow. How to study reverse engineering
- [GHIDRA for Reverse Engineering (PicoCTF 2022 #42 'bbbloat')](https://www.youtube.com/watch?v=oTD_ki86c9I), John Hammond. Ghidra on a small practice challenge

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) | Short defensive guides | 35k | 2026-12-27 |
| [OWASP/Top10](https://github.com/OWASP/Top10) | The main web risks, explained with fixes | 6.8k | 2026-09-24 |
| [OWASP/wstg](https://github.com/OWASP/wstg) | Guide to testing websites you may test | 11k | 2026-12-27 |
| [juice-shop/juice-shop](https://github.com/juice-shop/juice-shop) | A deliberately broken shop to practise on locally | 15k | 2026-12-22 |
| [digininja/DVWA](https://github.com/digininja/DVWA) | Another safe practice target, keep it offline | 14k | 2026-12-11 |
| [WebGoat/WebGoat](https://github.com/WebGoat/WebGoat) | Lessons inside a deliberately weak app | 9.5k | 2026-12-21 |
| [OWASP/crAPI](https://github.com/OWASP/crAPI) | Practice app for API security flaws | 1.7k | 2026-12-16 |
| [meirwah/awesome-incident-response](https://github.com/meirwah/awesome-incident-response) | Directory of tools for handling incidents | 9.7k | 2026-11-26 |
| [microsoft/Security-101](https://github.com/microsoft/Security-101) | Beginner lessons on core security ideas | 7.1k | 2026-08-24 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1972 | Dennis Ritchie creates the C language at Bell Labs | [wikipedia.org](https://en.wikipedia.org/wiki/C_%28programming_language%29) |
| 1976 | Diffie and Hellman publish a way to agree on a secret key in public | [wikipedia.org](https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange) |
| 1988 | The Morris worm spreads across the early internet | [wikipedia.org](https://en.wikipedia.org/wiki/Morris_worm) |
| 2003 | OWASP first publishes its Top Ten list of web risks | [wikipedia.org](https://en.wikipedia.org/wiki/OWASP) |
| 2010 | Stuxnet, malware aimed at industrial machines, is discovered | [wikipedia.org](https://en.wikipedia.org/wiki/Stuxnet) |
| 2014 | The Heartbleed flaw in OpenSSL lets attackers read server memory | [wikipedia.org](https://en.wikipedia.org/wiki/Heartbleed) |
| 2017 | The WannaCry ransomware hits computers around the world | [wikipedia.org](https://en.wikipedia.org/wiki/WannaCry_ransomware_attack) |
| 2019 | The NSA releases the Ghidra reverse engineering tool for free | [wikipedia.org](https://en.wikipedia.org/wiki/Ghidra) |
| 2021 | The Log4Shell flaw in a popular Java logging library is disclosed | [wikipedia.org](https://en.wikipedia.org/wiki/Log4Shell) |
| 2024 | A hidden backdoor is found in the XZ Utils compression tool | [wikipedia.org](https://en.wikipedia.org/wiki/XZ_Utils_backdoor) |
| 2024 | NIST approves the first three post-quantum cryptography standards | [csrc.nist.gov](https://csrc.nist.gov/news/2024/postquantum-cryptography-fips-approved) |
| 2026 | EU rules start requiring makers to report actively exploited flaws | [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting) |

## How it is adapting to AI

What the numbers say:

- In Verizon's 2026 breach report, employee use of unapproved AI tools tripled to 45% ([source](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds)).
- The same report found that exploiting flaws, at 31% of breaches, is now the top way in, with AI speeding attacks up ([source](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds)).
- In DARPA's 2025 AI Cyber Challenge, AI systems found 86% of the planted flaws and fixed 68% of the ones they found ([source](https://www.darpa.mil/news/2025/aixcc-results)).
- In a 2026 ISC2 survey, 65% of participants spent more time deciding when to trust AI recommendations ([source](https://www.isc2.org/Insights/2026/07/rethinking-ai-impact-on-cybersecurity-roles)).
- In a 2026 ISC2 survey, over-reliance on AI was a top concern for 62% ([source](https://www.isc2.org/insights/2026/07/isc2-ai-pulse-survey-2026)).

Our view:

- **AI helps with:** summarising logs, explaining a piece of assembly, drafting a report.
- **Still your job:** deciding what is real. AI tools report problems that are not there and miss ones that are. The fundamentals are what let you tell.

## Official sources

- [Top Ten, OWASP](https://owasp.org/www-project-top-ten/). The most common web security risks
- [Cheat Sheet Series, OWASP](https://cheatsheetseries.owasp.org/). Short, practical defence advice
- [Cybersecurity Framework, NIST](https://www.nist.gov/cyberframework). How organisations plan their defence
- [NICE Framework, NIST](https://www.nist.gov/itl/applied-cybersecurity/nice). What the security jobs are
- [Incident Response Recommendations SP 800-61r3, NIST](https://csrc.nist.gov/pubs/sp/800/61/r3/final). Current advice on handling incidents
- [Digital Identity Guidelines SP 800-63, NIST](https://pages.nist.gov/800-63-4/). Current rules for passwords and logins
- [ATT&CK, MITRE](https://attack.mitre.org/). Catalogue of how real attackers behave
- [Known Exploited Vulnerabilities, CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog). Flaws attackers are using right now
- [CVE Program](https://www.cve.org/). The shared numbering of public flaws

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[cyber-security](https://roadmap.sh/cyber-security), [linux](https://roadmap.sh/linux), [c](https://roadmap.sh/c), [cpp](https://roadmap.sh/cpp), [rust](https://roadmap.sh/rust), [computer-science](https://roadmap.sh/computer-science), [devsecops](https://roadmap.sh/devsecops)
