# AI engineering

You build software around AI models that someone else trained.

Last checked: 2026-12-29

Everything to learn, topic by topic: [curriculum](../curriculum/ai-engineering.md)

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Write Python and call an API | A script that asks a model one question |
| Ring 2 | Control the output and use your own documents | A chatbot that answers from your notes and says where |
| Ring 1 | Give a model tools, and measure it | An agent that does one job, with 30 test cases |
| Ring 0 | Make it safe, cheap and reliable | That agent, online, with limits and logs |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| Python | Learn | 58.0% (languages) | Most tools and courses assume it |
| One model API | Learn | - | OpenAI, Anthropic or Google. The ideas carry over |
| Testing model output (evals) | Learn | - | Without it you are guessing |
| FastAPI | Later | 18.5% (web) | To put your work online |
| Vector search | Later | - | When your documents don't fit in the prompt. PostgreSQL can do it |
| MCP | Later | - | A shared way to connect models to tools |
| LangChain | Later | 30% (agent tools) | Useful, but call an API by hand first |
| Training your own model | Skip | - | Rarely the first answer. Try better prompts first |

## Languages

- [Python](../languages/python.md). First
- [TypeScript](../languages/typescript.md). If you come from the web
- [SQL](../languages/sql.md). Your data lives there

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [openai/openai-python](https://github.com/openai/openai-python) | OpenAI from Python | 32k | 2026-12-28 |
| [anthropics/anthropic-sdk-python](https://github.com/anthropics/anthropic-sdk-python) | Claude from Python | 4.2k | 2026-12-22 |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | Building blocks for AI apps | 151k | 2026-12-29 |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | Agents with explicit steps | 47k | 2026-12-29 |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | Questions over your documents | 53k | 2026-12-22 |
| [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) | Agents with checked output | 22k | 2026-12-29 |
| [qdrant/qdrant](https://github.com/qdrant/qdrant) | Vector search | 36k | 2026-12-28 |
| [modelcontextprotocol/python-sdk](https://github.com/modelcontextprotocol/python-sdk) | Build an MCP server | 25k | 2026-12-23 |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | Test prompts and agents | 29k | 2026-12-27 |

## Free courses

- [Agents Course, Hugging Face](https://huggingface.co/learn/agents-course). Best free pick. Free certificate
- [LLM Zoomcamp, DataTalks.Club](https://github.com/DataTalksClub/llm-zoomcamp). Build and evaluate a real app
- [Building with the Claude API, Anthropic](https://academy.claude.com/courses/building-with-the-claude-api). Tools, documents and agents, on one provider's API

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Agentic AI (DeepLearning.AI)](https://www.deeplearning.ai/courses/agentic-ai) | Andrew Ng. Videos are free, graded work is paid | $25/month billed yearly or $30/month | [deeplearning.ai](https://www.deeplearning.ai/courses/agentic-ai) |
| [AI Engineer path (Zero To Mastery)](https://zerotomastery.io/career-paths/become-an-ai-engineer/) | From no Python to deployment, about 6 months | $49/month or $299/year | [codingbootcampguides.com](https://codingbootcampguides.com/paths/best-ai-engineering-courses) |
| [AI Engineer Core Track (Udemy, Ed Donner)](https://www.udemy.com/course/llm-engineering-master-ai-and-large-language-models/) † | Hands-on, 33.5 hours | $109.99 list, often far less on sale | [thepivotwave.com](https://thepivotwave.com/blog/best-generative-ai-courses) |

## YouTube

- [Deep Dive into LLMs like ChatGPT](https://www.youtube.com/watch?v=7xTGNNLPyMI), Andrej Karpathy. How the models work, no code
- [RAG From Scratch: Part 1 (Overview)](https://www.youtube.com/watch?v=wd7TZ4w1mSw), LangChain. Answering from documents
- [AI Engineer Full Course in 3 Hours [FREE]](https://www.youtube.com/watch?v=XFNggsFFZJw), Cloud X Berry. Overview of the whole job, October 2026

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners) | 18 lessons | 84k | 2026-12-19 |
| [microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners) | Building with AI models | 126k | 2026-12-24 |
| [openai/openai-cookbook](https://github.com/openai/openai-cookbook) | Worked examples | 79k | 2026-12-29 |
| [anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks) | Worked examples for Claude | 57k | 2026-12-22 |
| [chiphuyen/aie-book](https://github.com/chiphuyen/aie-book) | Free companion to the AI Engineering book | 19k | 2026-07-03 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2017 | "Attention Is All You Need" introduces the transformer | [arxiv.org](https://arxiv.org/abs/1706.03762) |
| 2020 | The GPT-3 paper shows one model doing many tasks from a few examples | [arxiv.org](https://arxiv.org/abs/2005.14165) |
| 2020 | The paper that names retrieval-augmented generation (RAG) | [arxiv.org](https://arxiv.org/abs/2005.11401) |
| 2022 | ChatGPT launches on November 30 | [openai.com](https://openai.com/index/chatgpt/) |
| 2023 | "The Rise of the AI Engineer" helps give the job its name | [latent.space](https://www.latent.space/p/ai-engineer) |
| 2024 | Anthropic introduces the Model Context Protocol | [anthropic.com](https://www.anthropic.com/news/model-context-protocol) |

## How it is adapting to AI

What the numbers say:

- Among agent-building tools, 30% use LangChain and 24% the OpenAI Agents SDK ([source](https://survey.stackoverflow.co/2026/ai)).
- 48% of developers trust AI when the answer is easy to check ([source](https://survey.stackoverflow.co/2026/ai)).
- Prompt injection is number one on the OWASP risk list for LLM apps, 2026 ([source](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)).

Our view:

- **AI helps with:** writing the glue code, making test cases, trying prompt variations.
- **Still your job:** deciding what "good enough" means and proving it. Tools here change every few months; testing, data and security skills last longer.

## Official sources

- [OpenAI API documentation](https://platform.openai.com/docs/)
- [Claude API documentation](https://platform.claude.com/docs/)
- [Building effective agents, Anthropic](https://www.anthropic.com/engineering/building-effective-agents). When to keep it simple
- [Model Context Protocol](https://modelcontextprotocol.io/)

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[ai-engineer](https://roadmap.sh/ai-engineer), [ai-agents](https://roadmap.sh/ai-agents), [prompt-engineering](https://roadmap.sh/prompt-engineering), [inference-engineering](https://roadmap.sh/inference-engineering)

† The site blocks automated checks, so open this link by hand before publishing.
