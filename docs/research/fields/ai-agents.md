# AI agents

You build programs where a model decides the next step and uses tools to take it.

Last checked: 2026-12-29

Everything to learn, topic by topic: [curriculum](../curriculum/ai-agents.md)

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Call a model from code and control the answer | A script that sorts your messages |
| Ring 2 | Write the loop yourself, with one tool | An agent that can search and then answer |
| Ring 1 | Add memory, documents and MCP | An assistant that knows your notes |
| Ring 0 | Test it, watch it and limit it | The same agent, with test cases, logs and permissions |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| Python or TypeScript | Learn | 58.0% and 43.8% (languages) | Most libraries support both |
| One model API with tool calling | Learn | - | This is the whole idea. Frameworks wrap it |
| Testing (evals) | Learn | - | Agents fail quietly |
| MCP | Learn | - | A shared way to connect tools |
| LangGraph | Later | - | When a simple loop is not enough |
| OpenAI Agents SDK | Later | 24% (agent tools) | A light framework |
| LangChain | Later | 30% (agent tools) | Large. Build one by hand first |
| AutoGen | Skip | - | Its repository is archived. Microsoft now has Agent Framework |

## Languages

- [Python](../languages/python.md). First
- [TypeScript](../languages/typescript.md). If you come from the web

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | Agents with explicit steps | 47k | 2026-12-29 |
| [openai/openai-agents-python](https://github.com/openai/openai-agents-python) | A small agent framework | 32k | 2026-12-29 |
| [huggingface/smolagents](https://github.com/huggingface/smolagents) | Small enough to read | 31k | 2026-12-24 |
| [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) | Several agents with roles | 62k | 2026-12-28 |
| [deepset-ai/haystack](https://github.com/deepset-ai/haystack) | Pipelines for documents and agents | 27k | 2026-12-28 |
| [modelcontextprotocol/python-sdk](https://github.com/modelcontextprotocol/python-sdk) | Build an MCP server | 25k | 2026-12-23 |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | See each step an agent took | 39k | 2026-12-25 |
| [confident-ai/deepeval](https://github.com/confident-ai/deepeval) | Test the answers | 21k | 2026-12-29 |

## Free courses

- [Agents Course, Hugging Face](https://huggingface.co/learn/agents-course). Best free pick. Free certificate
- [AI Agents for Beginners, Microsoft](https://github.com/microsoft/ai-agents-for-beginners). Lessons with code
- [Agentic AI, UC Berkeley, fall 2025](https://rdi.berkeley.edu/agentic-ai/f25). University lectures, for later

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Agentic AI (DeepLearning.AI)](https://www.deeplearning.ai/courses/agentic-ai) | Andrew Ng. Videos are free, graded work is paid | $25/month billed yearly or $30/month | [codingbootcampguides.com](https://codingbootcampguides.com/certificates/best-ai-courses-and-certificates) |
| [Agentic AI Program (Stanford Online)](https://online.stanford.edu/programs/agentic-ai) † | If an employer pays | $1,650 plus about $100 for model use | [codingbootcampguides.com](https://codingbootcampguides.com/certificates/best-ai-courses-and-certificates) |

## YouTube

- [Don't learn AI Agents without Learning these Fundamentals](https://www.youtube.com/watch?v=ZaPbP9DwBOE), KodeKloud. What to know first
- [RAG From Scratch: Part 1 (Overview)](https://www.youtube.com/watch?v=wd7TZ4w1mSw), LangChain. Answering from documents

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners) | A free course with code | 84k | 2026-12-19 |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | Example MCP servers to read | 93k | 2026-12-26 |
| [e2b-dev/awesome-ai-agents](https://github.com/e2b-dev/awesome-ai-agents) | A list of agents | 31k | 2026-12-05 |
| [anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks) | Worked examples | 57k | 2026-12-22 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2022 | The ReAct paper joins reasoning and acting | [arxiv.org](https://arxiv.org/abs/2210.03629) |
| 2023 | OpenAI adds function calling to its API | [openai.com](https://openai.com/index/function-calling-and-other-api-updates/) |
| 2024 | Anthropic introduces the Model Context Protocol | [anthropic.com](https://www.anthropic.com/news/model-context-protocol) |
| 2026 | OpenAI shuts down the Assistants API on August 26 | [developers.openai.com](https://developers.openai.com/api/docs/assistants/migration) |

## How it is adapting to AI

What the numbers say:

- 25.1% of organisations in Postman's 2026 survey run agents that use APIs in production ([source](https://voyager.postman.com/pdf/Postman+State+of+the+API+Report+2026.pdf)).
- 26% of surveyed developers use AI agents or automated workflows at work ([source](https://survey.stackoverflow.co/2026/ai/data)).

Our view:

- **AI helps with:** writing tools, reading logs, suggesting test cases for your agent.
- **Still your job:** permissions. Decide what the agent may never do alone, such as pay, delete or send.

## Official sources

- [Building effective agents, Anthropic](https://www.anthropic.com/engineering/building-effective-agents). When to keep it simple
- [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)
- [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/). What replaced AutoGen

## roadmap.sh

Follow the full roadmap there. Our own version is in the [curriculum](../curriculum/ai-agents.md).

[ai-agents](https://roadmap.sh/ai-agents), [ai-engineer](https://roadmap.sh/ai-engineer), [prompt-engineering](https://roadmap.sh/prompt-engineering), [ai-red-teaming](https://roadmap.sh/ai-red-teaming)

† The site blocks automated checks, so open this link by hand before publishing.
