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
| [openai/openai-python](https://github.com/openai/openai-python) | OpenAI models from Python | 32k | 2026-12-28 |
| [anthropics/anthropic-sdk-python](https://github.com/anthropics/anthropic-sdk-python) | Claude models from Python | 4.2k | 2026-12-22 |
| [vercel/ai](https://github.com/vercel/ai) | Model calls and streaming from TypeScript | 29k | 2026-12-29 |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | Building blocks for AI apps | 151k | 2026-12-29 |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | Agents with explicit steps | 47k | 2026-12-29 |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | Questions over your own documents | 53k | 2026-12-22 |
| [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) | Agents with checked output | 22k | 2026-12-29 |
| [modelcontextprotocol/python-sdk](https://github.com/modelcontextprotocol/python-sdk) | Build an MCP server | 25k | 2026-12-23 |
| [qdrant/qdrant](https://github.com/qdrant/qdrant) | Database for vector search | 36k | 2026-12-28 |
| [pgvector/pgvector](https://github.com/pgvector/pgvector) | Vector search inside PostgreSQL | 24k | 2026-12-26 |
| [ollama/ollama](https://github.com/ollama/ollama) | Run open models on your computer | 192k | 2026-12-29 |
| [BerriAI/litellm](https://github.com/BerriAI/litellm) | One interface to many model providers | 66k | 2026-12-29 |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | Test prompts and agents | 29k | 2026-12-27 |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | See what your app did and cost | 39k | 2026-12-25 |

## Free courses

- [LLM Zoomcamp, DataTalks.Club](https://datatalks.club/blog/llm-zoomcamp.html). Build and test one real app
- [Agents Course, Hugging Face](https://huggingface.co/learn/agents-course). Build agents, with a free certificate
- [Claude Platform 101, Anthropic](https://academy.claude.com/courses/claude-platform-101). Short first course on one model API
- [LLM Course, Hugging Face](https://huggingface.co/learn/llm-course/chapter1/1). How language models work, with code
- [MCP Course, Hugging Face](https://huggingface.co/learn/mcp-course/unit0/introduction). Connect models to tools with MCP
- [Context Course, Hugging Face](https://huggingface.co/learn/context-course/unit0/introduction). Give coding agents the right context
- [Qdrant Essentials, Qdrant](https://qdrant.tech/course/essentials/). Vector search from the start
- [Machine Learning Crash Course, Google](https://developers.google.com/machine-learning/crash-course). Background ideas, from embeddings to models

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Agentic AI, DeepLearning.AI](https://www.deeplearning.ai/courses/agentic-ai) | Andrew Ng teaches agent patterns | $25/month billed yearly or $30/month | [deeplearning.ai](https://www.deeplearning.ai/courses/agentic-ai) |
| [AI Engineer Path, Scrimba](https://scrimba.com/the-ai-engineer-path-c02v) | Hands-on, for people who know JavaScript | $49/month list price, discounts vary | [scrimba.com](https://scrimba.com/our-pricing) |
| [Applied AI Engineering Fundamentals, Frontend Masters](https://frontendmasters.com/courses/ai-engineering/) | Adds an agent to an app and tests it | $39/month | [frontendmasters.com](https://frontendmasters.com/join) |
| [AI Evals for Engineers and PMs, Maven](https://maven.com/parlance-labs/evals) | Live course on testing AI, for later | $4,500 | [maven.com](https://maven.com/parlance-labs/evals) |

## Books

- [AI Engineering, Chip Huyen](https://huyenchip.com/books/). The broad view of the whole job. Paid
- [Hands-On Large Language Models, Jay Alammar and Maarten Grootendorst](https://www.llm-book.com/). Pictures and code explain how models work. Paid
- [Build an AI Agent (From Scratch), Jungjun Hur and co-authors](https://www.manning.com/books/build-an-ai-agent-from-scratch). Write an agent yourself, piece by piece. Paid
- [Speech and Language Processing, Dan Jurafsky and James H. Martin](https://web.stanford.edu/~jurafsky/slp3/). Free draft for the theory, when curious. Free to read

## YouTube

- [Large Language Models explained briefly](https://www.youtube.com/watch?v=LPZh9BOjkQs), 3Blue1Brown. Short picture of what a language model is
- [Deep Dive into LLMs like ChatGPT](https://www.youtube.com/watch?v=7xTGNNLPyMI), Andrej Karpathy. How the models are made, no code
- [Essential Skills for Becoming an AI Engineer: RAG, AI Agents, & More](https://www.youtube.com/watch?v=XN3xNJvWXsc), IBM Technology. Map of the skills the job needs
- [Learn RAG From Scratch – Python AI Tutorial from a LangChain Engineer](https://www.youtube.com/watch?v=sVcwVQRHIc8), freeCodeCamp.org. Build answers from your own documents
- [Context Engineering vs. Prompt Engineering: Smarter AI with RAG & Agents](https://www.youtube.com/watch?v=vD0E3EUb8-8), IBM Technology. What to put in front of the model
- [How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk), AI Engineer. When to use an agent, and when not
- [Intro to MCP Servers – Model Context Protocol with Python Course](https://www.youtube.com/watch?v=DosHnyq78xY), freeCodeCamp.org. Build your first MCP server in Python
- [How to Write Your First AI Eval - SallyAnn DeLucia, Arize AI](https://www.youtube.com/watch?v=gv4w23xYj-0), AI Engineer. Write your first test for model output
- [Agentic AI – Complete Course for Beginners](https://www.youtube.com/watch?v=Zy7EXDONlTY), freeCodeCamp.org. Long course that builds and ships agents

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners) | Lessons on building with AI models | 126k | 2026-12-24 |
| [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners) | Lessons on building agents | 84k | 2026-12-19 |
| [openai/openai-cookbook](https://github.com/openai/openai-cookbook) | Worked examples for OpenAI | 79k | 2026-12-29 |
| [anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks) | Worked examples for Claude | 57k | 2026-12-22 |
| [google-gemini/cookbook](https://github.com/google-gemini/cookbook) | Worked examples for Gemini | 18k | 2026-12-22 |
| [DataTalksClub/llm-zoomcamp](https://github.com/DataTalksClub/llm-zoomcamp) | Course code and projects to follow | 8.0k | 2026-12-14 |
| [huggingface/agents-course](https://github.com/huggingface/agents-course) | Source of the free agents course | 37k | 2026-12-01 |
| [microsoft/mcp-for-beginners](https://github.com/microsoft/mcp-for-beginners) | Step by step MCP lessons | 18k | 2026-12-24 |
| [NirDiamant/RAG_Techniques](https://github.com/NirDiamant/RAG_Techniques) | Many retrieval methods as notebooks | 31k | 2026-11-02 |
| [chiphuyen/aie-book](https://github.com/chiphuyen/aie-book) | Notes and links beside the AI Engineering book | 19k | 2026-07-03 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2017 | A research paper introduces the transformer design | [arxiv.org](https://arxiv.org/abs/1706.03762) |
| 2020 | The GPT-3 paper shows one model doing many tasks from a few examples | [arxiv.org](https://arxiv.org/abs/2005.14165) |
| 2020 | A research paper names retrieval-augmented generation (RAG) | [arxiv.org](https://arxiv.org/abs/2005.11401) |
| 2022 | OpenAI launches ChatGPT on November 30 | [openai.com](https://openai.com/index/chatgpt/) |
| 2023 | OpenAI adds function calling, so models can ask programs to run tools | [openai.com](https://openai.com/index/function-calling-and-other-api-updates) |
| 2023 | The essay "The Rise of the AI Engineer" helps give the job its name | [latent.space](https://www.latent.space/p/ai-engineer) |
| 2024 | OpenAI previews o1, a model that spends more time thinking before it answers | [openai.com](https://openai.com/index/introducing-openai-o1-preview/) |
| 2024 | Anthropic introduces the Model Context Protocol (MCP) | [anthropic.com](https://www.anthropic.com/news/model-context-protocol) |
| 2025 | Anthropic donates MCP to a new foundation under the Linux Foundation | [blog.modelcontextprotocol.io](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/) |
| 2026 | OpenAI announces that it is buying Promptfoo, a testing tool | [openai.com](https://openai.com/index/openai-to-acquire-promptfoo) |
| 2026 | OpenAI shuts down its Assistants API on August 26 | [developers.openai.com](https://developers.openai.com/api/docs/deprecations) |

## How it is adapting to AI

What the numbers say:

- In 2026, 26.2% of developers in the Stack Overflow survey used AI agents or automated workflows ([source](https://survey.stackoverflow.co/2026/ai/data)).
- The 2026 AI Index says performance on a key coding test rose from 60% to near 100% in one year ([source](https://hai.stanford.edu/ai-index/2026-ai-index-report)).
- The 2026 AI Index says 88% of organizations had adopted AI ([source](https://hai.stanford.edu/ai-index/2026-ai-index-report)).
- In LangChain's latest survey of 1,106 professionals, 87% said they test their agents with evals ([source](https://www.langchain.com/state-of-agent-engineering)).
- In the same LangChain survey, 33% named security and compliance as their top blocker ([source](https://www.langchain.com/state-of-agent-engineering)).
- By December 2025, MCP had over 97 million monthly SDK downloads ([source](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/)).

Our view:

- **AI helps with:** writing the glue code, making test cases, trying prompt variations.
- **Still your job:** deciding what "good enough" means and proving it. Tools here change every few months; testing, data and security skills last longer.

## Official sources

- [OpenAI API documentation](https://developers.openai.com/api/docs). Official guides for OpenAI models
- [Claude API documentation](https://platform.claude.com/docs/en/intro). Official guides for Claude models
- [Gemini API documentation](https://ai.google.dev/gemini-api/docs). Official guides for Gemini models
- [Model Context Protocol specification](https://modelcontextprotocol.io/specification/latest). The exact rules of MCP
- [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/). Main security risks and their fixes
- [Generative AI Profile, NIST](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence). Government guidance on generative AI risks
- [Building effective agents, Anthropic](https://www.anthropic.com/engineering/building-effective-agents). Advice on keeping agents simple
- [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations). Check before you rely on a model
- [Claude model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations). Retirement dates for Claude models

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[ai-engineer](https://roadmap.sh/ai-engineer), [ai-agents](https://roadmap.sh/ai-agents), [prompt-engineering](https://roadmap.sh/prompt-engineering), [inference-engineering](https://roadmap.sh/inference-engineering)

† The site blocks automated checks, so open this link by hand before publishing.
