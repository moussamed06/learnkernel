# Red teaming

You are paid to attack a system the way a real attacker would, then explain how to stop it.

Last checked: 2026-12-29

Everything to learn, topic by topic: [curriculum](../curriculum/red-teaming.md)

**Written permission first, always. Testing a system without it is a crime in most countries.**

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Get solid in Linux, networks and web basics | The first rings of the cybersecurity page |
| Ring 2 | Test a lab machine and write it up | One retired practice machine, as a proper report |
| Ring 1 | Understand Windows networks, or test an AI app | A home lab, or a chatbot you built and tried to break |
| Ring 0 | Plan and report a full exercise | A lab exercise mapped to MITRE ATT&CK, with fixes |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| Networking and Linux | Learn | - | The foundation |
| Web security | Learn | - | Often the way in |
| MITRE ATT&CK | Learn | - | The shared vocabulary for what attackers do |
| Report writing | Learn | - | The report is what the client pays for |
| Active Directory | Later | - | How most company networks are run |
| Metasploit | Later | - | Learn what it automates first |
| Atomic Red Team | Later | - | Small, safe tests that show if defenders notice |
| PyRIT, garak and promptfoo | Later | - | For testing AI systems |
| Copying attack tools you can't explain | Skip | - | You'll break something you were trusted with |

## Languages

- [Python](../languages/python.md). Scripts and AI testing tools
- [Bash](../languages/bash.md). Linux work
- [C](../languages/c.md). How low-level bugs happen
- [C#](../languages/csharp.md). Common in Windows tooling
- [SQL](../languages/sql.md). To understand injection

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [rapid7/metasploit-framework](https://github.com/rapid7/metasploit-framework) | The best-known testing framework | 40k | 2026-12-24 |
| [SpecterOps/BloodHound](https://github.com/SpecterOps/BloodHound) | Maps risky paths in Windows networks | 3.7k | 2026-12-29 |
| [redcanaryco/atomic-red-team](https://github.com/redcanaryco/atomic-red-team) | Small tests mapped to ATT&CK | 13k | 2026-12-21 |
| [mitre-attack/attack-navigator](https://github.com/mitre-attack/attack-navigator) | Plan and show coverage | 2.5k | 2026-12-23 |
| [microsoft/PyRIT](https://github.com/microsoft/PyRIT) | Microsoft's AI red teaming toolkit | 5.4k | 2026-12-24 |
| [NVIDIA/garak](https://github.com/NVIDIA/garak) | Scans language models for weak spots | 13k | 2026-12-22 |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | Tests prompts and agents | 29k | 2026-12-27 |

## Free courses

- [Web Security Academy, PortSwigger](https://portswigger.net/web-security). Best free start
- [Web LLM attacks, PortSwigger](https://portswigger.net/web-security/llm-attacks). AI attacks, with labs
- [AI Red Teaming 101, Microsoft](https://learn.microsoft.com/en-us/security/ai-red-team/training). Best free start for AI
- [Red Teaming LLM Applications, DeepLearning.AI](https://www.deeplearning.ai/courses/red-teaming-llm-applications). 1 h 39 min
- [Free AI security lab, Pwned Labs](https://pwnedlabs.io/blog/free-ai-security-labs). One guided practice

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [PNPT (TCM Security)](https://certifications.tcm-sec.com/pnpt/) | Best value first certificate. Training, exam and one retake | $499 | [certifications.tcm-sec.com](https://certifications.tcm-sec.com/pnpt/) |
| [CRTP (Altered Security)](https://www.alteredsecurity.com/adlab) | Windows networks. 30 days of lab | $249 list, often on sale | [alteredsecurity.com](https://www.alteredsecurity.com/adlab) |
| [Red Team Ops, CRTO (Zero-Point Security)](https://www.zeropointsecurity.co.uk/course/red-team-ops) | Best known red team course. Not for beginners | £399 | [hackerblueprint.com](https://hackerblueprint.com/blog/crto-certification) |
| [PEN-200, OSCP (OffSec)](https://www.offsec.com/courses/pen-200/) | The certificate employers know. Expensive | $1,749 with 90 days of labs | [cybersecurityguide.org](https://cybersecurityguide.org/programs/cybersecurity-certifications/oscp) |

## YouTube

- [AI Red Teaming 101 – Full Course (Episodes 1-10)](https://www.youtube.com/watch?v=DwFVhFdD2fs), Microsoft Developer. AI red teaming, all ten episodes
- [Ethical Hacking in 15 Hours - 2023 Edition - Learn to Hack! (Part 1)](https://www.youtube.com/watch?v=3FNYvj2U0HM), The Cyber Mentors. Classic testing, part 1. From 2023
- [Full Ethical Hacking Course - Beginner Network Penetration Testing (2019)](https://www.youtube.com/watch?v=WnN6dbos5u8), The Cyber Mentors. Network testing. From 2019, so tools have moved on

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [infosecn1nja/Red-Teaming-Toolkit](https://github.com/infosecn1nja/Red-Teaming-Toolkit) | Directory for red and blue teams | 11k | 2026-05-07 |
| [yeyintminthuhtut/Awesome-Red-Teaming](https://github.com/yeyintminthuhtut/Awesome-Red-Teaming) | Older directory. Last updated 2023 | 8.2k | 2023-12-28 |
| [juice-shop/juice-shop](https://github.com/juice-shop/juice-shop) | A deliberately broken shop to practise on | 15k | 2026-12-22 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1960s | The term "red teaming" starts in the United States | [wikipedia.org](https://en.wikipedia.org/wiki/Red_team) |
| 2003 | Metasploit is released | [wikipedia.org](https://en.wikipedia.org/wiki/Metasploit) |
| 2013 | MITRE starts ATT&CK | [attack.mitre.org](https://attack.mitre.org/resources/faq/) |
| 2026 | OWASP publishes its 2026 Top 10 for LLM applications | [genai.owasp.org](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026) |
| 2026 | OWASP publishes its GenAI Red Teaming Manual | [genai.owasp.org](https://genai.owasp.org/resource/genai-red-teaming-manual-version-1-0) |

## How it is adapting to AI

What the numbers say:

- AI is now a target too: prompt injection is number one on the OWASP 2026 list for LLM apps ([source](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)).
- Of 856 security professionals who use AI, 65% spend more time deciding when to trust it ([source](https://www.isc2.org/Insights/2026/07/rethinking-ai-impact-on-cybersecurity-roles)).

Our view:

- **AI helps with:** summarising scan results, drafting the report, suggesting what to check next.
- **Still your job:** staying inside the agreed scope, and proving each finding by hand. An agent that wanders outside the scope is your legal problem, not its own.

## Official sources

- [MITRE ATT&CK](https://attack.mitre.org/). How real attackers behave
- [MITRE ATLAS](https://atlas.mitre.org/). The same, for AI systems
- [OWASP GenAI Red Teaming Manual](https://genai.owasp.org/resource/genai-red-teaming-manual-version-1-0)
- [SP 800-115, NIST](https://csrc.nist.gov/pubs/sp/800/115/final). How a security test is planned and reported

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[ai-red-teaming](https://roadmap.sh/ai-red-teaming), [cyber-security](https://roadmap.sh/cyber-security), [devsecops](https://roadmap.sh/devsecops), [linux](https://roadmap.sh/linux)
