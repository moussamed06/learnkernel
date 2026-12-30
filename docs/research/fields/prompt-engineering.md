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
| [openai/openai-python](https://github.com/openai/openai-python) | Call OpenAI models from Python | 32k | 2026-12-28 |
| [anthropics/anthropic-sdk-python](https://github.com/anthropics/anthropic-sdk-python) | Call Claude models from Python | 4.2k | 2026-12-22 |
| [googleapis/python-genai](https://github.com/googleapis/python-genai) | Call Gemini models from Python | 4.2k | 2026-12-28 |
| [BerriAI/litellm](https://github.com/BerriAI/litellm) | One way to call many models | 66k | 2026-12-29 |
| [ollama/ollama](https://github.com/ollama/ollama) | Run open models on your computer | 192k | 2026-12-29 |
| [567-labs/instructor](https://github.com/567-labs/instructor) | Get typed data back from a model | 14k | 2026-12-22 |
| [dottxt-ai/outlines](https://github.com/dottxt-ai/outlines) | Force output to follow a set shape | 16k | 2026-12-01 |
| [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) | Build small agents with checked outputs | 22k | 2026-12-29 |
| [stanfordnlp/dspy](https://github.com/stanfordnlp/dspy) | Program the task and tune prompts by score | 40k | 2026-12-28 |
| [gepa-ai/gepa](https://github.com/gepa-ai/gepa) | Improves prompts from feedback on failures | 8.0k | 2026-12-28 |
| [confident-ai/deepeval](https://github.com/confident-ai/deepeval) | Write tests for model answers in Python | 21k | 2026-12-29 |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | Track prompt versions, costs and traces | 39k | 2026-12-25 |
| [NVIDIA-NeMo/Guardrails](https://github.com/NVIDIA-NeMo/Guardrails) | Add safety checks around a chatbot | 7.9k | 2026-12-29 |

## Free courses

- [AI Prompting for Everyone, DeepLearning.AI](https://www.deeplearning.ai/courses/ai-prompting-for-everyone). No coding, videos free, certificate costs extra
- [AI Fluency: Framework and Foundations, Anthropic](https://anthropic.skilljar.com/ai-fluency-framework-foundations). Free beginner course on working with AI
- [Prompt Engineering Guide, Learn Prompting](https://learnprompting.org/docs/introduction). Plain lessons, one technique per page
- [Prompt Engineering Guide, DAIR.AI](https://www.promptingguide.ai/). Free reference for every technique
- [ChatGPT Prompt Engineering for Developers, DeepLearning.AI](https://www.deeplearning.ai/courses/chatgpt-prompt-engineering-for-developers). Short course, needs a little Python
- [Introduction to Large Language Models, Google](https://developers.google.com/machine-learning/crash-course/llm). Short lesson on how models work
- [AI Agents Course, Hugging Face](https://huggingface.co/learn/agents-course/unit0/introduction). Later step for building agents with code

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Google Prompting Essentials, Google on Coursera](https://www.coursera.org/specializations/prompting-essentials-google) | Short, no-code course for everyday work | $49/month after a 7-day free trial | [coursera.org](https://www.coursera.org/specializations/prompting-essentials-google) |
| [Prompt Engineering for ChatGPT, Vanderbilt on Coursera](https://www.coursera.org/learn/prompt-engineering) | Longer university course on prompt patterns | Coursera Plus, $59/month | [coursera.org](https://www.coursera.org/courseraplus) |
| [Learn Prompting Plus, Learn Prompting](https://learnprompting.org/pricing) | Includes prompt hacking and defence courses | $39/month | [learnprompting.org](https://learnprompting.org/pricing) |
| [AI Evals For Engineers and PMs, Maven](https://maven.com/parlance-labs/evals) | Advanced, for testing AI products at work | $4,500 | [maven.com](https://maven.com/parlance-labs/evals) |

## Books

- [Prompt Engineering (Google whitepaper), Lee Boonstra](https://leeboonstra.dev/images/TechAI-Goolge-whitepaper_Prompt%20Engineering_v4.pdf). Short free guide from the author. Free to read
- [Prompt Engineering for Generative AI, James Phoenix and Mike Taylor](https://oreilly.com/library/view/prompt-engineering-for/9781098153427) †. Beginner to intermediate, with Python. Paid
- [Prompt Engineering for LLMs, John Berryman and Albert Ziegler](https://oreilly.com/library/view/prompt-engineering-for/9781098156145/ch01.html) †. For people building apps with models. Paid
- [AI Engineering, Chip Huyen](https://huyenchip.com/books/). The wider job around prompts and testing. Paid

## YouTube

- [Large Language Models explained briefly](https://www.youtube.com/watch?v=LPZh9BOjkQs), 3Blue1Brown. Start here, how chatbots predict words
- [Discover the Art of Prompting | Google AI Essentials](https://www.youtube.com/watch?v=jNNatjruXx8), Grow with Google. First habits of a clear prompt
- [Prompting 101 | Code w/ Claude](https://www.youtube.com/watch?v=ysPbXH0LpIE), Anthropic. Watch one prompt improve step by step
- [RAG vs Fine-Tuning vs Prompt Engineering: Optimizing AI Models](https://www.youtube.com/watch?v=zYGDpG-pTho), IBM Technology. When prompting is not enough
- [Context Engineering vs. Prompt Engineering: Smarter AI with RAG & Agents](https://www.youtube.com/watch?v=vD0E3EUb8-8), IBM Technology. What else the model needs to see
- [What Is a Prompt Injection Attack?](https://www.youtube.com/watch?v=jrHRe9lSqqA), IBM Technology. The main security risk, explained
- [AI prompt engineering: A deep dive](https://www.youtube.com/watch?v=T9aRN5JkmL8), Anthropic. Practitioners talk through how they work
- [Prompting for Agents | Code w/ Claude](https://www.youtube.com/watch?v=XSZP9GhhuAc), Anthropic. Later step, prompts for agents

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [anthropics/prompt-eng-interactive-tutorial](https://github.com/anthropics/prompt-eng-interactive-tutorial) | Step by step lessons with exercises | 41k | 2026-12-21 |
| [dair-ai/Prompt-Engineering-Guide](https://github.com/dair-ai/Prompt-Engineering-Guide) | Source of a free technique guide | 81k | 2026-03-11 |
| [microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners) | Beginner lessons with code examples | 126k | 2026-12-24 |
| [NirDiamant/Prompt_Engineering](https://github.com/NirDiamant/Prompt_Engineering) | Notebooks showing one technique at a time | 8.0k | 2026-10-31 |
| [openai/openai-cookbook](https://github.com/openai/openai-cookbook) | Worked examples from OpenAI | 79k | 2026-12-29 |
| [anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks) | Worked examples from Anthropic | 57k | 2026-12-22 |
| [google-gemini/cookbook](https://github.com/google-gemini/cookbook) | Worked examples for Gemini | 18k | 2026-12-22 |
| [huggingface/agents-course](https://github.com/huggingface/agents-course) | Lessons on building agents | 37k | 2026-12-01 |
| [f/prompts.chat](https://github.com/f/prompts.chat) | Many example prompts to study | 182k | 2026-12-29 |
| [microsoft/AI-Red-Teaming-Playground-Labs](https://github.com/microsoft/AI-Red-Teaming-Playground-Labs) | Safe practice labs for attacking your own chatbot | 2.4k | 2026-02-13 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2017 | The paper that introduced the Transformer design is submitted in June | [arxiv.org](https://arxiv.org/abs/1706.03762) |
| 2020 | The GPT-3 paper on learning from a few examples is submitted in May | [arxiv.org](https://arxiv.org/abs/2005.14165) |
| 2022 | The chain-of-thought prompting paper is submitted in January | [arxiv.org](https://arxiv.org/abs/2201.11903) |
| 2022 | Simon Willison writes about prompt injection attacks in September | [simonwillison.net](https://simonwillison.net/2022/Sep/12/prompt-injection/) |
| 2022 | The ReAct paper, on reasoning and acting, is submitted in October | [arxiv.org](https://arxiv.org/abs/2210.03629) |
| 2022 | OpenAI introduces ChatGPT on November 30 | [openai.com](https://openai.com/index/chatgpt/) |
| 2023 | The DSPy paper, on prompts that improve themselves, is submitted in October | [arxiv.org](https://arxiv.org/abs/2310.03714) |
| 2024 | OpenAI announces o1, a model that reasons before answering, in September | [openai.com](https://openai.com/index/learning-to-reason-with-llms/) |
| 2024 | Anthropic introduces the Model Context Protocol in November | [anthropic.com](https://www.anthropic.com/news/model-context-protocol) |
| 2025 | Anthropic publishes a guide to context engineering in September | [anthropic.com](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| 2025 | Anthropic publishes its introduction to Agent Skills in October | [anthropic.com](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) |
| 2026 | OWASP publishes its 2026 list of risks for LLM apps in August | [genai.owasp.org](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026) |

## How it is adapting to AI

What the numbers say:

- A 2025 Wharton report found step-by-step prompting added 20-80% more time on reasoning models for only marginal gains ([source](https://gail.wharton.upenn.edu/research-and-insights/tech-report-chain-of-thought/)).
- A 2025 paper reports the GEPA prompt optimizer beat a reinforcement learning method by 6% on average across six tasks ([source](https://arxiv.org/abs/2507.19457)).
- In April 2025 LinkedIn data, prompt engineer roles were under 0.5% of postings across five AI and data roles ([source](https://arxiv.org/abs/2506.00058)).
- In the 2026 Stack Overflow survey, coding assistants and agents (66%) passed general chatbots (63%) as a use of AI ([source](https://survey.stackoverflow.co/2026/ai/)).
- Prompt injection is risk number 01 on the OWASP 2026 list for LLM apps ([source](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)).

Our view:

- **AI helps with:** rewriting your prompt, listing cases you forgot, scoring many answers.
- **Still your job:** knowing what a good answer looks like. If you can't say it, the model can't guess it.

## Official sources

- [Prompting best practices, Claude docs](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices). Official advice for Claude models
- [Prompt engineering, OpenAI docs](https://developers.openai.com/api/docs/guides/prompt-engineering). Official advice for OpenAI models
- [Prompt design strategies, Gemini API docs](https://ai.google.dev/gemini-api/docs/prompting-strategies). Official advice for Gemini models
- [Reasoning models, OpenAI docs](https://developers.openai.com/api/docs/guides/reasoning). How to prompt models that reason
- [Define success criteria and build evaluations, Claude docs](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests). How to decide if answers are good
- [Evaluation best practices, OpenAI docs](https://developers.openai.com/api/docs/guides/evaluation-best-practices). How to test model output
- [LLM01:2026 Prompt Injection, OWASP](https://genai.owasp.org/llm2026/llm012026-prompt-injection/). The risk and ways to reduce it
- [Prompt Injection Prevention Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html). Defence checklist for builders
- [Prompt injection is not SQL injection, NCSC](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection). Why this attack is hard to stop

## roadmap.sh

Follow the full roadmap there. Our own version is in the [curriculum](../curriculum/prompt-engineering.md).

[prompt-engineering](https://roadmap.sh/prompt-engineering), [ai-red-teaming](https://roadmap.sh/ai-red-teaming)
