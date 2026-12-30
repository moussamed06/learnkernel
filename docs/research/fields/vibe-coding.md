# Vibe coding and Claude Code skills

You describe what you want, an AI agent writes the code, and you check it.

Last checked: 2026-12-29

Everything to learn, topic by topic: [curriculum](../curriculum/vibe-coding.md)

**The courses are free, but Claude Code itself needs a paid Claude plan or API credit.**

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Build something small by describing it | A page only you will use |
| Ring 2 | Plan first, and save your work with Git | A small app, built in steps you can undo |
| Ring 1 | Write your own CLAUDE.md and a skill | A skill that checks your work the way you like |
| Ring 0 | Ship something safe | An app whose logins and secrets you checked yourself |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| Git | Learn | - | Your undo button. Agents make big mistakes quickly |
| Claude Code | Learn | 66% (coding agents) | The most used coding agent in the survey |
| CLAUDE.md | Learn | - | A short file with your project's rules |
| Reading code | Learn | - | You can't check what you can't read |
| Skills | Later | - | When you explain the same thing a third time |
| Hooks | Later | - | For rules that must always run, not usually run |
| MCP | Later | - | Connects the agent to other tools |
| Subagents and plugins | Later | - | When one conversation gets crowded |
| GitHub Copilot | Later | 59% (coding agents) | A fine alternative. Pick one to start |
| Accepting everything unread | Skip | - | Fine for a toy. Not for anything with a login |

## Languages

- [HTML and CSS](../languages/html-css.md). So you can read what it makes
- [JavaScript](../languages/javascript.md). Most small apps end up here
- [TypeScript](../languages/typescript.md). Gives the agent more ways to notice mistakes
- [Python](../languages/python.md). Scripts and data
- [Bash](../languages/bash.md). The agent runs commands on your computer. Know what they do

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [anthropics/claude-code](https://github.com/anthropics/claude-code) | The coding agent this field centres on | 161k | 2026-12-29 |
| [anthropics/skills](https://github.com/anthropics/skills) | Official example skills to copy and change | 213k | 2026-12-22 |
| [obra/superpowers](https://github.com/obra/superpowers) | Ready made working habits as skills | 342k | 2026-12-18 |
| [github/spec-kit](https://github.com/github/spec-kit) | Write the plan before the code | 157k | 2026-12-24 |
| [agentsmd/agents.md](https://github.com/agentsmd/agents.md) | One rules file that many agents read | 26k | 2026-09-10 |
| [openai/codex](https://github.com/openai/codex) | OpenAI coding agent, the main alternative | 141k | 2026-12-28 |
| [anomalyco/opencode](https://github.com/anomalyco/opencode) | Open source agent that works with many models | 237k | 2026-12-29 |
| [cline/cline](https://github.com/cline/cline) | Open source coding agent inside your editor | 72k | 2026-12-23 |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | Lets the agent open and check web pages | 42k | 2026-12-28 |
| [upstash/context7](https://github.com/upstash/context7) | Gives the agent current library documentation | 67k | 2026-12-29 |
| [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | Anthropic managed directory of plugins | 51k | 2026-12-25 |
| [anthropics/claude-code-action](https://github.com/anthropics/claude-code-action) | Runs Claude on GitHub pull requests | 11k | 2026-12-29 |
| [ccusage/ccusage](https://github.com/ccusage/ccusage) | Shows how many tokens you used | 20k | 2026-12-29 |

## Free courses

- [Build with Andrew, DeepLearning.AI](https://www.deeplearning.ai/courses/build-with-andrew). Start here if you have never written code
- [Claude Code 101, Anthropic](https://anthropic.skilljar.com/claude-code-101). First Claude Code steps, tool needs paid access
- [Vibe Coding 101 with Replit, DeepLearning.AI](https://www.deeplearning.ai/courses/vibe-coding-101-with-replit). Build two apps with an agent
- [Claude Code with Lydia Hallie, Master.dev](https://master.dev/courses/claude-code/). Free course by a Claude Code team member
- [Introduction to agent skills, Anthropic](https://academy.claude.com/courses/introduction-to-agent-skills). Six short lessons on writing skills
- [Introduction to subagents, Anthropic](https://anthropic.skilljar.com/introduction-to-subagents). Learn when to hand off work
- [Claude Code: A Highly Agentic Coding Assistant, DeepLearning.AI](https://www.deeplearning.ai/courses/claude-code-a-highly-agentic-coding-assistant). Intermediate practice on real codebases
- [Agent Skills with Anthropic, DeepLearning.AI](https://www.deeplearning.ai/courses/agent-skills-with-anthropic). Deeper lessons on building skills
- [Claude Code in Action, Anthropic](https://anthropic.skilljar.com/claude-code-in-action). Longer runs you can still trust
- [Introduction to vibe coding, Microsoft Learn](https://learn.microsoft.com/en-us/training/modules/introduction-vibe-coding/). Short module using GitHub Copilot

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Vibe Coding Essentials, Scrimba on Coursera](https://www.coursera.org/specializations/vibe-coding) | Five beginner courses, no coding needed | Coursera Plus $199/year | [coursera.org](https://www.coursera.org/specializations/vibe-coding) |
| [The Vibe Coding Bootcamp, Zero To Mastery](https://zerotomastery.io/courses/learn-vibe-coding/) | Long project course | $299 once, or membership from $25/month | [zerotomastery.io](https://zerotomastery.io/courses/learn-vibe-coding/) |
| [Google AI Professional Certificate, Coursera](https://www.coursera.org/professional-certificates/google-ai) | Broad AI skills, includes some vibe coding | $49/month in US and Canada | [coursera.org](https://www.coursera.org/professional-certificates/google-ai) |

## Books

- [Pro Git, Scott Chacon and Ben Straub](https://git-scm.com/book/en/v2). Learn Git so you can undo anything. Free to read
- [Eloquent JavaScript, Marijn Haverbeke](https://eloquentjavascript.net/). Learn to read what the agent writes. Free to read
- [Agentic Engineering Patterns, Simon Willison](https://simonwillison.net/guides/agentic-engineering-patterns/). Online guide to working well with agents. Free to read
- [Beyond Vibe Coding, Addy Osmani](https://beyond.addy.ie/). Going from quick demo to production. Paid
- [Vibe Coding, Gene Kim and Steve Yegge](https://itrevolution.com/product/vibe-coding-book/). Longer view of building with agents. Paid

## YouTube

- [What is Claude Code?](https://www.youtube.com/watch?v=fl1DSmwQKKY), Claude. Three minutes on what Claude Code is
- [Full Claude Code Tutorial for Non-Technical Beginners in 2026 (step-by-step)](https://www.youtube.com/watch?v=bqJzIWAEn40), Futurepedia. Step by step for non technical beginners
- [Ultimate Vibe Coding Guide for Beginners](https://www.youtube.com/watch?v=SM17ps6-gAY), Tech With Tim. How vibe coding works end to end
- [Git and GitHub for Beginners - Crash Course](https://www.youtube.com/watch?v=RGOj5yH7evk), freeCodeCamp.org. Git basics, older but still useful
- [Claude Code - Full Tutorial for Beginners](https://www.youtube.com/watch?v=ntDIxaeo3Wg), Tech With Tim. Claude Code tutorial assuming no prior knowledge
- [Claude Code Full Course – Autonomous Goals, MCP, and VS Code Setup](https://www.youtube.com/watch?v=7l6bXLAKyEI), freeCodeCamp.org. Longer course in VS Code with MCP
- [What are skills?](https://www.youtube.com/watch?v=bjdBVZa66oU), Claude. Three minutes on what a skill is
- [CLAUDE SKILLS FULL COURSE 2.5 HOURS (Beginner to Expert)](https://www.youtube.com/watch?v=-DawhgUKiOg), Eliot Prince. Long course only about skills
- [Vibe Coding Has A Security Problem (And How To Fix It)](https://www.youtube.com/watch?v=tK4NQtzfZbM), Chris Raroque. Security problems to fix before publishing

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [luongnv89/claude-howto](https://github.com/luongnv89/claude-howto) | Guided examples from simple to advanced | 48k | 2026-12-26 |
| [anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks) | Official worked examples with code | 57k | 2026-12-22 |
| [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | Collected tips with working examples | 77k | 2026-12-29 |
| [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | Directory of tools, skills and guides | 61k | 2026-12-23 |
| [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | Many example skills to read | 82k | 2026-09-18 |
| [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) | Example subagent files to study | 27k | 2026-12-21 |
| [microsoft/mcp-for-beginners](https://github.com/microsoft/mcp-for-beginners) | Lessons on connecting tools with MCP | 18k | 2026-12-24 |
| [github/awesome-copilot](https://github.com/github/awesome-copilot) | Instructions and skills if you use Copilot | 42k | 2026-12-23 |
| [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | A full planning method, heavy for beginners | 57k | 2026-12-25 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2021 | GitHub announced a technical preview of GitHub Copilot | [github.blog](https://github.blog/news-insights/product-news/introducing-github-copilot-ai-pair-programmer/) |
| 2022 | GitHub Copilot became generally available to individual developers | [github.blog](https://github.blog/news-insights/product-news/github-copilot-is-generally-available-to-all-developers/) |
| 2024 | Anthropic open sourced the Model Context Protocol (MCP) | [anthropic.com](https://www.anthropic.com/news/model-context-protocol) |
| 2025 | Andrej Karpathy posted about “vibe coding” on February 2. Merriam-Webster traces the term to that message | [merriam-webster.com](https://www.merriam-webster.com/dictionary/vibe%20coding) |
| 2025 | Anthropic released Claude Code as a limited research preview | [anthropic.com](https://www.anthropic.com/news/claude-3-7-sonnet) |
| 2025 | OpenAI launched a research preview of the Codex coding agent | [openai.com](https://openai.com/index/introducing-codex/) |
| 2025 | Claude Code became generally available | [anthropic.com](https://www.anthropic.com/news/claude-4) |
| 2025 | Collins Dictionary named vibe coding its Word of the Year | [blog.collinsdictionary.com](https://blog.collinsdictionary.com/language-lovers/collins-word-of-the-year-2025-ai-meets-authenticity-as-society-shifts/) |
| 2025 | OpenAI announced donating AGENTS.md to the new Agentic AI Foundation | [openai.com](https://openai.com/index/agentic-ai-foundation/) |
| 2025 | Anthropic published Agent Skills as an open standard on December 18 | [anthropic.com](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) |
| 2026 | Anthropic published how it built auto mode for Claude Code | [anthropic.com](https://www.anthropic.com/engineering/claude-code-auto-mode) |
| 2026 | Google and Kaggle reported over 353,000 people joining a vibe coding course | [blog.google](https://blog.google/innovation-and-ai/technology/developers-tools/ai-agents-intensive-recap-2026/) |

## How it is adapting to AI

What the numbers say:

- More than 40% of GitHub pull requests started with an agent by September 2026, up from 17% in March ([source](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)).
- A 2026 audit of 200 public apps built with AI agents found 1,186 vulnerabilities, with at least one in 91% of the apps ([source](https://arxiv.org/abs/2606.23130)).
- In a March 2026 test by DryRun Security, which sells a security tool, 26 of 30 pull requests written by agents had at least one vulnerability ([source](https://www.helpnetsecurity.com/2026/03/13/claude-code-openai-codex-google-gemini-ai-coding-agent-security/)).
- In a 2025 test by Veracode, which sells code scanning, 45% of AI code samples failed security tests ([source](https://www.veracode.com/blog/genai-code-security-report/)).
- A 2025 METR study found experienced developers 19% slower with AI. Its newer data hints at a speedup, but METR calls that data unreliable ([source](https://metr.org/blog/2026-02-24-uplift-update/)).
- In the 2026 Stack Overflow survey, coding assistants and agents were the top AI use at 66% ([source](https://survey.stackoverflow.co/2026/ai)).

Our view:

- **AI helps with:** getting from an idea to something you can click. Learning by asking why it did that.
- **Still your job:** saying clearly what you want, and refusing what you don't understand. Karpathy described vibe coding as forgetting the code exists. That suits a weekend project, not one that holds other people's data.

## Official sources

- [Claude Code documentation: overview](https://code.claude.com/docs/en/overview). The starting point for everything official
- [Claude Code: best practices](https://code.claude.com/docs/en/best-practices). How to work well with it
- [Claude Code: skills](https://code.claude.com/docs/en/skills). How to write a skill
- [Claude Code: security](https://code.claude.com/docs/en/security). What it can do and how to stay safe
- [Claude Code: changelog](https://code.claude.com/docs/en/changelog). Check what changed, updates are frequent
- [Agent Skills specification](https://agentskills.io/specification). Skills that work in other tools too
- [Model Context Protocol documentation](https://modelcontextprotocol.io/docs/getting-started/intro). How agents connect to tools
- [AGENTS.md](https://agents.md/). Shared rules file for coding agents
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/). Common security risks in AI apps
- [Managing the security risks of vibe coding, Canadian Cyber Centre](https://www.cyber.gc.ca/en/guidance/managing-security-risks-vibe-coding-itsm60043). Government advice on reviewing AI code

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[vibe-coding](https://roadmap.sh/vibe-coding), [claude-code](https://roadmap.sh/claude-code), [codex](https://roadmap.sh/codex), [openclaw](https://roadmap.sh/openclaw), [ai-agents](https://roadmap.sh/ai-agents)
