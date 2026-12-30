# Prompt engineering: everything to learn

The full list for the [Prompt engineering page](../fields/prompt-engineering.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: ask clearly

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| The basics | Learn | What you are talking to | [LLMs and how they work](https://developers.google.com/machine-learning/crash-course/llm/transformers); [what a prompt is](https://www.promptingguide.ai/introduction/basics); [what prompt engineering is](https://developers.google.com/machine-learning/resources/prompt-eng); [models from OpenAI, Google, Anthropic, Meta and xAI](https://artificialanalysis.ai/models) |
| The words | Learn | The ones you will meet every day | [LLM](https://platform.claude.com/docs/en/about-claude/glossary); [tokens](https://developers.openai.com/api/docs/concepts); [context window](https://platform.claude.com/docs/en/build-with-claude/context-windows); [hallucination (confident and wrong)](https://www.ibm.com/think/topics/ai-hallucinations); [agents](https://huggingface.co/learn/agents-course/unit1/what-are-agents); [prompt injection](https://www.ibm.com/think/topics/prompt-injection); [model weights and parameters](https://www.ibm.com/think/topics/llm-parameters); [RAG](https://www.ibm.com/think/topics/retrieval-augmented-generation); [AI vs AGI](https://www.ibm.com/think/topics/artificial-general-intelligence); [fine-tuning vs prompt engineering](https://www.ibm.com/think/topics/rag-vs-fine-tuning-vs-prompt-engineering) |
| Good habits | Learn | Most of the benefit is here | [clear instructions before extra rules](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#be-clear-and-direct); [short prompts](https://www.promptingguide.ai/introduction/tips); [examples of the output you want](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively); [sections split by backticks or XML tags](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/prompts/structure-prompts); [try other formats and wording](https://ai.google.dev/gemini-api/docs/prompting-strategies#iteration) |

## Ring 2: control the answer

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Settings | Learn | Some newer models ignore or refuse these, so check the docs | [sampling parameters](https://huggingface.co/blog/how-to-generate); [temperature](https://www.ibm.com/think/topics/llm-temperature); [Top-K](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/prompts/adjust-parameter-values); [Top-P](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/prompts/adjust-parameter-values); [max tokens](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/prompts/adjust-parameter-values); [stop sequences](https://www.promptingguide.ai/introduction/settings); [repetition penalties](https://docs.together.ai/docs/inference-parameters); [frequency penalty](https://developers.openai.com/api/docs/guides/advanced-usage); [presence penalty](https://developers.openai.com/api/docs/guides/advanced-usage) |
| Output | Learn | Answers your code can read | [structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs); [JSON, XML, Markdown or CSV](https://learnprompting.org/docs/basics/formalizing); [output control](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#control-the-format-of-responses); [maximum length](https://www.promptingguide.ai/introduction/settings) |
| Core techniques | Learn | Try in this order | [zero-shot](https://www.promptingguide.ai/techniques/zeroshot); [one-shot and few-shot](https://learnprompting.org/docs/basics/few_shot); [system prompting](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/advanced-prompt-engineering); [role prompting](https://learnprompting.org/docs/basics/roles); [contextual prompting](https://ai.google.dev/gemini-api/docs/prompting-strategies#context) |

## Ring 1: harder problems

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Reasoning techniques | Later | Reasoning models do some of this on their own | [Chain of Thought (CoT)](https://learnprompting.org/docs/intermediate/chain_of_thought); [step-back prompting](https://learnprompting.org/docs/advanced/thought_generation/step_back_prompting); [self-consistency](https://www.promptingguide.ai/techniques/consistency); [Tree of Thoughts (ToT)](https://www.ibm.com/think/topics/tree-of-thoughts); [ReAct](https://www.promptingguide.ai/techniques/react) |
| Prompts that write prompts | Later | Useful once you can score the result | [automatic prompt engineering](https://www.promptingguide.ai/techniques/ape); [using an LLM to generate prompts](https://developers.openai.com/api/docs/guides/prompt-generation) |

## Ring 0: prompts in production

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Reliability | Learn | The same quality on a bad day | [prompt debiasing](https://learnprompting.org/docs/reliability/debiasing); [prompt ensembling](https://learnprompting.org/docs/reliability/ensembling); [LLM self evaluation](https://learnprompting.org/docs/reliability/lm_self_eval); [calibrating LLMs](https://learnprompting.org/docs/reliability/calibration) |
| Working like an engineer | Learn | A prompt is code. Treat it like code | [variables and placeholders](https://langfuse.com/docs/prompt-management/features/variables); [prompt versions](https://langfuse.com/docs/prompt-management/features/prompt-version-control); [automated evaluation and unit tests](https://www.promptfoo.dev/docs/getting-started/); [latency and cost](https://developers.openai.com/api/docs/guides/cost-optimization); [notes on decisions, failures and learnings](https://genaiforbusiness.github.io/prompts/anatomy/next-steps) |
| Attack and defence | Learn | Users will try | [guarding against prompt injection](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html); [sanitizing user text](https://learnprompting.org/docs/prompt_hacking/defensive_measures/filtering); [AI red teaming](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/red-teaming) |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Context engineering | Learn | Prompting, plus everything else the model sees | [choosing documents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents); [order](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#long-context-prompting); [trimming](https://developers.openai.com/cookbook/examples/agents_sdk/session_memory) | [anthropic.com](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | 1 |
| Prompting reasoning models | Learn | Give the goal, not each step | [effort settings](https://platform.claude.com/docs/en/build-with-claude/effort); [shorter instructions](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#prompt-for-better-reasoning) | [developers.openai.com](https://developers.openai.com/api/docs/guides/reasoning) | 1 |
| Prompt caching | Later | Put the parts that never change first | [stable text first](https://developers.openai.com/api/docs/guides/prompt-caching); [cost](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | [platform.claude.com](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | 0 |
| Pictures and files | Later | A prompt is not only text | [images](https://platform.claude.com/docs/en/build-with-claude/vision); [PDFs](https://platform.claude.com/docs/en/build-with-claude/pdf-support); [audio](https://ai.google.dev/gemini-api/docs/audio) | [platform.claude.com](https://platform.claude.com/docs/en/build-with-claude/vision) | 0 |
| Privacy in the chat box | Learn | What you paste may be kept or used | what not to paste; training opt-out; temporary chats | [help.openai.com](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance) | 3 |
| Grounding answers | Learn | Fewer made-up facts in the answer | permission to say I don't know; quoting the source; checking citations | [platform.claude.com](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) | 2 |
| Prompt chaining | Learn | Split a big job into small prompts | subtasks; passing output on; draft, review, refine | [promptingguide.ai](https://www.promptingguide.ai/techniques/prompt_chaining) | 1 |
| Tool calling | Learn | Tool descriptions are prompts too | function definitions; writing tool descriptions; reading tool results | [developers.openai.com](https://developers.openai.com/api/docs/guides/function-calling) | 1 |
| Image prompts | Later | Making pictures needs its own habits | subject; composition; style; edits | [developers.openai.com](https://developers.openai.com/cookbook/examples/multimodal/image-gen-models-prompting-guide) | 1 |
| Instruction files and skills | Learn | Reusable instructions that coding agents read | AGENTS.md; SKILL.md; project rules | [agents.md](https://agents.md/) | 1 |
| Changing models | Learn | A new model can answer the same prompt differently | pinning a snapshot; rerunning tests; updating old prompts | [developers.openai.com](https://developers.openai.com/api/docs/guides/prompt-engineering) | 0 |

## Where the topics come from

Topic names were checked against the [roadmap.sh prompt-engineering roadmap](https://roadmap.sh/prompt-engineering), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
