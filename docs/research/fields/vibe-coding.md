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
- [Bash](../languages/bash.md). You will be asked to approve commands. Know what they do

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [anthropics/claude-code](https://github.com/anthropics/claude-code) | The tool itself | 161k | 2026-12-29 |
| [anthropics/skills](https://github.com/anthropics/skills) | Official example skills. Read these first | 213k | 2026-12-22 |
| [obra/superpowers](https://github.com/obra/superpowers) | A popular set of working habits as skills | 342k | 2026-12-18 |
| [github/spec-kit](https://github.com/github/spec-kit) | Write the plan before the code | 157k | 2026-12-24 |
| [agentsmd/agents.md](https://github.com/agentsmd/agents.md) | A rules file many agents read | 26k | 2026-09-10 |
| [openai/codex](https://github.com/openai/codex) | OpenAI's coding agent | 141k | 2026-12-28 |

## Free courses

- [Claude Code 101, Anthropic](https://academy.claude.com/en/courses/claude-code-101). Best start. 12 lessons, about 1.5 hours
- [Introduction to agent skills, Anthropic](https://academy.claude.com/courses/introduction-to-agent-skills). 6 lessons, about an hour
- [Claude Code, DeepLearning.AI](https://www.deeplearning.ai/courses/claude-code-a-highly-agentic-coding-assistant). About 2 hours. Needs some Python and Git
- [Vibe Coding 101 with Replit, DeepLearning.AI](https://www.deeplearning.ai/courses/vibe-coding-101-with-replit). Best if you've never coded
- [Introduction to vibe coding, Microsoft](https://learn.microsoft.com/en-us/training/modules/introduction-vibe-coding/). Uses GitHub Copilot

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [The Vibe Coding Bootcamp (Zero To Mastery)](https://zerotomastery.io/courses/learn-vibe-coding/) | 18 hours of projects | $299 once, or membership from $25/month | [zerotomastery.io](https://zerotomastery.io/courses/learn-vibe-coding/) |
| [Google AI Professional Certificate (Coursera)](https://www.coursera.org/professional-certificates/google-ai) | Broader than coding. Includes app building | $49/month | [vibecodingdeck.com](https://vibecodingdeck.com/guides/vibe-coding-courses) |

## YouTube

- [Claude Code Full Course – Autonomous Goals, MCP, and VS Code Setup](https://www.youtube.com/watch?v=7l6bXLAKyEI), freeCodeCamp.org. Claude Code, start to deploy. August 2026
- [CLAUDE SKILLS FULL COURSE 2.5 HOURS (Beginner to Expert)](https://www.youtube.com/watch?v=-DawhgUKiOg), Eliot Prince. Skills only. September 2026
- [Git and GitHub for Beginners - Crash Course](https://www.youtube.com/watch?v=RGOj5yH7evk), freeCodeCamp.org. Git, before you need it

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | Curated directory | 61k | 2026-12-23 |
| [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | Directory of skills | 82k | 2026-09-18 |
| [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | A full planning method. Heavy for a beginner | 57k | 2026-12-25 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2021 | GitHub Copilot is announced | [wikipedia.org](https://en.wikipedia.org/wiki/GitHub_Copilot) |
| 2025 | Andrej Karpathy coins "vibe coding" on February 2 | [merriam-webster.com](https://www.merriam-webster.com/dictionary/vibe%20coding) |
| 2025 | Anthropic introduces Claude Code on February 24 | [anthropic.com](https://www.anthropic.com/news/claude-3-7-sonnet) |
| 2025 | Claude Code becomes generally available on May 22 | [anthropic.com](https://www.anthropic.com/news/claude-4) |
| 2025 | Agent Skills launch on October 16 and become an open standard on December 18 | [anthropic.com](https://www.anthropic.com/news/skills) |

## How it is adapting to AI

What the numbers say:

- Researchers audited 200 public apps built with AI agents. 91.0% had at least one vulnerability ([source](https://arxiv.org/abs/2606.23130)).
- Canada's cyber security centre says a qualified person should review AI-generated code before it is deployed ([source](https://www.cyber.gc.ca/en/guidance/managing-security-risks-vibe-coding-itsm60043)).
- More than 40% of GitHub pull requests started with an agent as of September 2026, up from 17% in March ([source](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)).

Our view:

- **AI helps with:** getting from an idea to something you can click. Learning by asking why it did that.
- **Still your job:** saying clearly what you want, and refusing what you don't understand. Karpathy described vibe coding as forgetting the code exists. That suits a weekend project, not one that holds other people's data.

## Official sources

- [Claude Code: skills](https://code.claude.com/docs/en/skills). How to write a SKILL.md
- [Claude Code: best practices](https://code.claude.com/docs/en/best-practices)
- [Claude Code: hooks](https://code.claude.com/docs/en/hooks-guide)
- [Claude Code: subagents](https://code.claude.com/docs/en/sub-agents)
- [Claude Code: plugins](https://code.claude.com/docs/en/plugins/overview)
- [Agent Skills standard](https://agentskills.io/specification). Skills that work in other tools too
- [Managing the security risks of vibe coding, Canada](https://www.cyber.gc.ca/en/guidance/managing-security-risks-vibe-coding-itsm60043)

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[vibe-coding](https://roadmap.sh/vibe-coding), [claude-code](https://roadmap.sh/claude-code), [codex](https://roadmap.sh/codex), [openclaw](https://roadmap.sh/openclaw), [ai-agents](https://roadmap.sh/ai-agents)
