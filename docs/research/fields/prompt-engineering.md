# Prompt engineering

You learn to ask a model for exactly what you need, and to check that you got it.

Last checked: 2026-12-29

Everything to learn, topic by topic: [curriculum](../curriculum/prompt-engineering.md)

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Write a clear request with context | One prompt, improved five times, with notes |
| Ring 2 | Get output in a fixed format | Emails turned into a clean table |
| Ring 1 | Break down harder problems | A prompt that shows its steps, compared with one that doesn't |
| Ring 0 | Test prompts like code | Twenty test cases that run on every change |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| Plain, specific writing | Learn | - | Most of the skill |
| Examples in the prompt | Learn | - | Often better than another paragraph of rules |
| Structured output, such as JSON | Learn | - | So code can use the answer |
| Test cases | Learn | - | "It looked good once" is not a result |
| Reasoning techniques | Later | - | Reasoning models already do some of this |
| DSPy | Later | - | Improves prompts by score, once you have one |
| Lists of magic prompts | Skip | - | Fine for ideas. They won't know your problem |

## Languages

- [Python](../languages/python.md). Once you want to test prompts, not just write them

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | Test prompts and compare models | 29k | 2026-12-27 |
| [stanfordnlp/dspy](https://github.com/stanfordnlp/dspy) | Program the task, let it tune the prompt | 40k | 2026-12-28 |
| [openai/openai-python](https://github.com/openai/openai-python) | OpenAI from Python | 32k | 2026-12-28 |
| [anthropics/anthropic-sdk-python](https://github.com/anthropics/anthropic-sdk-python) | Claude from Python | 4.2k | 2026-12-22 |

## Free courses

- [Prompt Engineering Guide](https://www.promptingguide.ai/). A free reference with every technique
- [ChatGPT Prompt Engineering for Developers](https://www.deeplearning.ai/courses/chatgpt-prompt-engineering-for-developers). Short, with code
- [Learn Prompting](https://learnprompting.org/docs/introduction). Free guide for beginners

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Prompt Engineering for ChatGPT, Vanderbilt](https://www.coursera.org/learn/prompt-engineering) | About 18 hours, for depth | Coursera subscription | [metarix.io](https://metarix.io/prompt-engineering-courses) |
| [Learn Prompting Plus](https://learnprompting.org/) | If you want security and red teaming too | $39/month or $249/year | [metarix.io](https://metarix.io/prompt-engineering-courses) |

## YouTube

- [Prompt Engineering Tutorial – Master ChatGPT and LLM Responses](https://www.youtube.com/watch?v=_ZvnD73m40o), freeCodeCamp.org. A full introduction

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [dair-ai/Prompt-Engineering-Guide](https://github.com/dair-ai/Prompt-Engineering-Guide) | The source of the free guide | 81k | 2026-03-11 |
| [anthropics/prompt-eng-interactive-tutorial](https://github.com/anthropics/prompt-eng-interactive-tutorial) | Exercises you run yourself | 41k | 2026-12-21 |
| [f/prompts.chat](https://github.com/f/prompts.chat) | A large collection, for ideas | 182k | 2026-12-29 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2020 | The GPT-3 paper shows a model learning a task from a few examples | [arxiv.org](https://arxiv.org/abs/2005.14165) |
| 2022 | Chain-of-thought prompting is described in January | [arxiv.org](https://arxiv.org/abs/2201.11903) |
| 2022 | Self-consistency follows in March | [arxiv.org](https://arxiv.org/abs/2203.11171) |
| 2022 | Simon Willison writes about "prompt injection" in September | [simonwillison.net](https://simonwillison.net/2022/Sep/12/prompt-injection/) |
| 2023 | Tree of Thoughts is described | [arxiv.org](https://arxiv.org/abs/2305.10601) |

## How it is adapting to AI

What the numbers say:

- 63% of surveyed developers use general AI chat tools at work ([source](https://survey.stackoverflow.co/2026/ai/data)).
- Prompt injection is number one on the OWASP risk list for LLM apps, 2026 ([source](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)).

Our view:

- **AI helps with:** rewriting your prompt, listing cases you forgot, scoring many answers.
- **Still your job:** knowing what a good answer looks like. If you can't say it, the model can't guess it.

## Official sources

- [Prompt engineering, Claude docs](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)
- [Prompt engineering, OpenAI docs](https://developers.openai.com/api/docs/guides/prompt-engineering)

## roadmap.sh

Follow the full roadmap there. Our own version is in the [curriculum](../curriculum/prompt-engineering.md).

[prompt-engineering](https://roadmap.sh/prompt-engineering), [ai-red-teaming](https://roadmap.sh/ai-red-teaming)
