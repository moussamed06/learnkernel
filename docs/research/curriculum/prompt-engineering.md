# Prompt engineering: everything to learn

The full list for the [Prompt engineering page](../fields/prompt-engineering.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: ask clearly

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| The basics | Learn | What you are talking to | LLMs and how they work; what a prompt is; what prompt engineering is; models from OpenAI, Google, Anthropic, Meta and xAI |
| The words | Learn | The ones you will meet every day | LLM; tokens; context window; hallucination (confident and wrong); agents; prompt injection; model weights and parameters; RAG; AI vs AGI; fine-tuning vs prompt engineering |
| Good habits | Learn | Most of the benefit is here | clear instructions before extra rules; short prompts; examples of the output you want; sections split by backticks or XML tags; try other formats and wording |

## Ring 2: control the answer

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Settings | Learn | Some newer models ignore or refuse these, so check the docs | sampling parameters; temperature; Top-K; Top-P; max tokens; stop sequences; repetition penalties; frequency penalty; presence penalty |
| Output | Learn | Answers your code can read | structured outputs; JSON, XML, Markdown or CSV; output control; maximum length |
| Core techniques | Learn | Try in this order | zero-shot; one-shot and few-shot; system prompting; role prompting; contextual prompting |

## Ring 1: harder problems

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Reasoning techniques | Later | Reasoning models do some of this on their own | Chain of Thought (CoT); step-back prompting; self-consistency; Tree of Thoughts (ToT); ReAct |
| Prompts that write prompts | Later | Useful once you can score the result | automatic prompt engineering; using an LLM to generate prompts |

## Ring 0: prompts in production

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Reliability | Learn | The same quality on a bad day | prompt debiasing; prompt ensembling; LLM self evaluation; calibrating LLMs |
| Working like an engineer | Learn | A prompt is code. Treat it like code | variables and placeholders; prompt versions; automated evaluation and unit tests; latency and cost; notes on decisions, failures and learnings |
| Attack and defence | Learn | Users will try | guarding against prompt injection; sanitizing user text; AI red teaming |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Context engineering | Learn | Prompting, plus everything else the model sees | choosing documents; order; trimming | [anthropic.com](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | 1 |
| Prompting reasoning models | Learn | Give the goal, not each step | effort settings; shorter instructions | [developers.openai.com](https://developers.openai.com/api/docs/guides/reasoning-best-practices) | 1 |
| Prompt caching | Later | Put the parts that never change first | stable text first; cost | [platform.claude.com](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | 0 |
| Pictures and files | Later | A prompt is not only text | images; PDFs; audio | [platform.claude.com](https://platform.claude.com/docs/en/build-with-claude/vision) | 0 |

## Where the topics come from

Topic names were checked against the [roadmap.sh prompt-engineering roadmap](https://roadmap.sh/prompt-engineering), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
