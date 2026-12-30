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
| [microsoft/PyRIT](https://github.com/microsoft/PyRIT) | Microsoft's toolkit for red teaming AI systems | 5.4k | 2026-12-24 |
| [NVIDIA/garak](https://github.com/NVIDIA/garak) | Scans language models for known weak spots | 13k | 2026-12-22 |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | Tests your own prompts and agents | 29k | 2026-12-27 |
| [UKGovernmentBEIS/inspect_ai](https://github.com/UKGovernmentBEIS/inspect_ai) | UK government framework for testing models | 3.7k | 2026-12-29 |
| [Giskard-AI/giskard-oss](https://github.com/Giskard-AI/giskard-oss) | Tests and evaluates AI agents | 6.0k | 2026-12-23 |
| [confident-ai/deepteam](https://github.com/confident-ai/deepteam) | Red teaming framework for LLM apps | 3.2k | 2026-12-10 |
| [Trusted-AI/adversarial-robustness-toolbox](https://github.com/Trusted-AI/adversarial-robustness-toolbox) | Test classic models against attacks and defences | 6.4k | 2026-12-26 |
| [NVIDIA-NeMo/Guardrails](https://github.com/NVIDIA-NeMo/Guardrails) | Add rules around a chatbot, then test them | 7.9k | 2026-12-29 |
| [guardrails-ai/guardrails](https://github.com/guardrails-ai/guardrails) | Checks what goes into and out of models | 7.7k | 2026-12-22 |
| [trailofbits/fickling](https://github.com/trailofbits/fickling) | Checks Python model files for hidden code | 687 | 2026-12-27 |
| [protectai/modelscan](https://github.com/protectai/modelscan) | Scans model files for unsafe code | 823 | 2026-09-28 |
| [cisco-ai-defense/mcp-scanner](https://github.com/cisco-ai-defense/mcp-scanner) | Checks MCP tool servers for risks | 1.2k | 2026-12-24 |
| [snyk/agent-scan](https://github.com/snyk/agent-scan) | Scans your agent tools and skills | 3.4k | 2026-12-28 |
| [mitre-attack/attack-navigator](https://github.com/mitre-attack/attack-navigator) | Plan and show which techniques you covered | 2.5k | 2026-12-23 |
| [rapid7/metasploit-framework](https://github.com/rapid7/metasploit-framework) | For networks. The best-known testing framework | 40k | 2026-12-24 |
| [SpecterOps/BloodHound](https://github.com/SpecterOps/BloodHound) | For networks. Maps risky paths in Windows | 3.7k | 2026-12-29 |
| [redcanaryco/atomic-red-team](https://github.com/redcanaryco/atomic-red-team) | For networks. Small, safe tests that show if defenders notice | 13k | 2026-12-21 |

## Free courses

- [AI Red Teaming 101, Microsoft](https://learn.microsoft.com/en-us/security/ai-red-team/training). Best free start for AI
- [AI security fundamentals, Microsoft Learn](https://learn.microsoft.com/en-us/training/paths/ai-security-fundamentals/). Short path on security basics for AI
- [Web LLM attacks, PortSwigger](https://portswigger.net/web-security/llm-attacks). AI attacks, with safe labs
- [Web Security Academy, PortSwigger](https://portswigger.net/web-security). Free web security lessons with labs
- [Red Teaming LLM Applications, DeepLearning.AI](https://www.deeplearning.ai/courses/red-teaming-llm-applications). 1 h 39 min, taught by Giskard
- [Learn AI Red Teaming, PyRIT](https://microsoft.github.io/PyRIT/latest/red-teaming/red-teaming). A reading route from the tool makers
- [AI Agents Course, Hugging Face](https://huggingface.co/learn/agents-course/unit0/introduction). Learn how agents work before testing them
- [Machine Learning Crash Course, Google](https://developers.google.com/machine-learning/crash-course). The model basics, with exercises
- [OWASP FinBot CTF](https://owasp-finbot-ctf.org/). Browser challenges on a practice agent

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Practical AI Pentest Associate, TCM Security](https://certifications.tcm-sec.com/papa/) | Beginner exam with training included | $249 | [certifications.tcm-sec.com](https://certifications.tcm-sec.com/papa/) |
| [Certified AI Security Professional, Practical DevSecOps](https://www.practical-devsecops.com/certified-ai-security-professional/) | Course, labs and a practical exam | $1099 list, seen at $934.15 | [practical-devsecops.com](https://www.practical-devsecops.com/certified-ai-security-professional/) |
| [AI-300 Advanced AI Red Teaming, OffSec](https://www.offsec.com/courses/ai-300/) | Hard practical course, not for beginners | $1,749 with 90 days of labs | [offsec.com](https://www.offsec.com/courses/ai-300/) |
| [PNPT, TCM Security](https://certifications.tcm-sec.com/pnpt/) | For networks. Training, exam and one retake | $499 | [certifications.tcm-sec.com](https://certifications.tcm-sec.com/pnpt/) |
| [CRTP, Altered Security](https://www.alteredsecurity.com/adlab) | For Windows networks, 30 days of lab | $249 | [alteredsecurity.com](https://www.alteredsecurity.com/adlab) |
| [Red Team Ops (CRTO), Zero-Point Security](https://www.zeropointsecurity.co.uk/course/red-team-ops) | For networks. Well known, and not for beginners | £399 | [hackerblueprint.com](https://hackerblueprint.com/blog/crto-certification) |

## Books

- [Practical AI Security, Harriet Farlow](https://nostarch.com/practical-ai-security). Attacking and defending AI, for security people. Paid
- [Security Engineering, Ross Anderson](https://www.cl.cam.ac.uk/archive/rja14/book.html). Classic security book, chapters free from the author. Free to read
- [AI Agents for Offensive Security, Mark Foudy](https://www.manning.com/books/ai-agents-for-offensive-security). How agents change offensive testing work. Paid

## YouTube

- [Large Language Models explained briefly](https://www.youtube.com/watch?v=LPZh9BOjkQs), 3Blue1Brown. What a language model is, quickly
- [Generative AI's Greatest Flaw - Computerphile](https://www.youtube.com/watch?v=rAEqP9VEhe8), Computerphile. Why hidden instructions fool chatbots
- [AI Red Teaming 101 – Full Course (Episodes 1-10)](https://www.youtube.com/watch?v=DwFVhFdD2fs), Microsoft Developer. AI red teaming, all ten episodes
- [OWASP's Top 10 Ways to Attack LLMs: AI Vulnerabilities Exposed](https://www.youtube.com/watch?v=gUNXZMcd2jU), IBM Technology. The OWASP risk list explained
- [Prompt Injection, explained](https://www.youtube.com/watch?v=FgxwCaL6UTA), Simon Willison. From the person who named prompt injection, 2023
- [Securing AI Agents: How to Prevent Hidden Prompt Injection Attacks](https://www.youtube.com/watch?v=5ZA1lTxTH3c), IBM Technology. How a browsing agent gets tricked
- [Defending against AI jailbreaks](https://www.youtube.com/watch?v=BaNXYqcfDyo), Anthropic. How one company defends against jailbreaks
- [MCP Security Fundamentals Course](https://www.youtube.com/watch?v=gYXLRMycVMk), freeCodeCamp.org. Securing the tools agents connect to
- [Black Hat USA 2025 | From Prompts to Pwns: Exploiting and Securing AI Agents](https://www.youtube.com/watch?v=zipgr080EQU), Black Hat. A conference talk on real agent weaknesses
- [Ethical Hacking in 15 Hours - 2023 Edition - Learn to Hack! (Part 1)](https://www.youtube.com/watch?v=3FNYvj2U0HM), The Cyber Mentors. For networks. Classic testing, part 1, from 2023

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [microsoft/AI-Red-Teaming-Playground-Labs](https://github.com/microsoft/AI-Red-Teaming-Playground-Labs) | Practice labs from Microsoft, run them yourself | 2.4k | 2026-02-13 |
| [GenAI-Security-Project/finbot-ctf](https://github.com/GenAI-Security-Project/finbot-ctf) | Practice agent hacking on a safe OWASP target | 151 | 2026-12-28 |
| [ReversecLabs/damn-vulnerable-llm-agent](https://github.com/ReversecLabs/damn-vulnerable-llm-agent) | A deliberately weak agent to practise on | 565 | 2025-06-25 |
| [ethz-spylab/agentdojo](https://github.com/ethz-spylab/agentdojo) | University testbed for agent attacks and defences | 1.2k | 2026-06-02 |
| [OWASP/CheatSheetSeries](https://github.com/OWASP/CheatSheetSeries) | Short defence guides you can cite in reports | 35k | 2026-12-27 |
| [OWASP/www-project-ai-testing-guide](https://github.com/OWASP/www-project-ai-testing-guide) | Source of the OWASP AI Testing Guide | 874 | 2026-06-01 |
| [OWASP/www-project-ai-security-and-privacy-guide](https://github.com/OWASP/www-project-ai-security-and-privacy-guide) | Source of the OWASP AI Exchange | 450 | 2026-12-27 |
| [mitre-atlas/atlas-data](https://github.com/mitre-atlas/atlas-data) | The ATLAS attack list as data | 224 | 2026-12-23 |
| [juice-shop/juice-shop](https://github.com/juice-shop/juice-shop) | A deliberately broken shop to practise on | 15k | 2026-12-22 |
| [ottosulin/awesome-ai-security](https://github.com/ottosulin/awesome-ai-security) | Large directory of AI security resources | 1.7k | 2026-12-13 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1960s | The idea of red teaming emerges in the United States | [wikipedia.org](https://en.wikipedia.org/wiki/Red_team) |
| 2013 | Researchers show tiny input changes can fool neural networks | [arxiv.org](https://arxiv.org/abs/1312.6199) |
| 2013 | MITRE starts ATT&CK, a shared list of attacker behaviour | [attack.mitre.org](https://attack.mitre.org/resources/faq/) |
| 2018 | Microsoft forms an AI red team | [microsoft.com](https://www.microsoft.com/en-us/security/blog/2023/08/07/microsoft-ai-red-team-building-future-of-safer-ai/) |
| 2020 | Microsoft and MITRE release a threat matrix for machine learning | [microsoft.com](https://www.microsoft.com/en-us/security/blog/2020/10/22/cyberattacks-against-machine-learning-systems-are-more-common-than-you-think/) |
| 2022 | Prompt injection gets its name | [simonwillison.net](https://simonwillison.net/2022/Sep/12/prompt-injection/) |
| 2024 | Microsoft releases PyRIT, its open red teaming tool | [microsoft.com](https://www.microsoft.com/en-us/security/blog/2024/02/22/announcing-microsofts-open-automation-framework-to-red-team-generative-ai-systems/) |
| 2025 | Microsoft reports lessons from testing over 100 AI products | [microsoft.com](https://www.microsoft.com/en-us/security/blog/2025/01/13/3-takeaways-from-red-teaming-100-generative-ai-products/) |
| 2025 | OWASP publishes a Top 10 for AI agents | [genai.owasp.org](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) |
| 2026 | A public competition makes over 250,000 attacks on AI agents | [nist.gov](https://www.nist.gov/blogs/caissi-research-blog/insights-ai-agent-security-large-scale-red-teaming-competition) |
| 2026 | OWASP updates its Top 10 for LLM applications | [genai.owasp.org](https://genai.owasp.org/llm2026/llm012026-prompt-injection/) |

## How it is adapting to AI

What the numbers say:

- Valid prompt injection reports on HackerOne rose 540% in a year, its 2025 report says ([source](https://www.hackerone.com/press-release/hackerone-report-finds-210-spike-ai-vulnerability-reports-amid-rise-ai-autonomy)).
- In a NIST test, new attacks raised agent hijacking success from 11% to 81% ([source](https://www.nist.gov/news-events/news/2025/01/technical-blog-strengthening-ai-agent-hijacking-evaluations)).
- Repeating an attack 25 times raised average success from 57% to 80% in NIST tests ([source](https://www.nist.gov/news-events/news/2025/01/technical-blog-strengthening-ai-agent-hijacking-evaluations)).
- In one competition, 1.8 million attacks on agents found over 60,000 policy breaks ([source](https://arxiv.org/abs/2507.20526)).
- In a 2026 contest reported by NIST, every one of the leading models tested was hijacked at least once ([source](https://www.nist.gov/blogs/caissi-research-blog/insights-ai-agent-security-large-scale-red-teaming-competition)).

Our view:

- **AI helps with:** summarising scan results, drafting the report, suggesting what to check next.
- **Still your job:** staying inside the agreed scope, and proving each finding by hand. An agent that wanders outside the scope is your legal problem, not its own.

## Official sources

- [OWASP GenAI Red Teaming Guide](https://genai.owasp.org/resource/genai-red-teaming-guide/). How to plan an AI red team
- [OWASP Top 10 for LLM applications, 2026](https://genai.owasp.org/llm2026/llm012026-prompt-injection/). The risk names used in reports
- [OWASP Top 10 for Agentic Applications](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/). Risks specific to AI agents
- [OWASP AI Exchange, testing chapter](https://owaspai.org/docs/5_testing/). What to test for, and how
- [MITRE ATLAS](https://atlas.mitre.org/). How attackers target AI systems
- [NIST AI 100-2, adversarial machine learning](https://csrc.nist.gov/pubs/ai/100/2/e2025/final). The standard words for AI attacks
- [NIST SP 800-115](https://csrc.nist.gov/pubs/sp/800/115/final). How a security test is planned and reported
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework). How organisations manage AI risk
- [Microsoft security testing rules of engagement](https://www.microsoft.com/en-us/msrc/pentest-rules-of-engagement). Shows what permission to test looks like
- [Vulnerability Disclosure Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html). How to report what you find

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[ai-red-teaming](https://roadmap.sh/ai-red-teaming), [cyber-security](https://roadmap.sh/cyber-security), [devsecops](https://roadmap.sh/devsecops), [linux](https://roadmap.sh/linux)
