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
| [openai/openai-agents-python](https://github.com/openai/openai-agents-python) | A small agent framework | 32k | 2026-12-29 |
| [anthropics/claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python) | Ready-made agent loop with file tools | 8.9k | 2026-12-28 |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | Agents with explicit steps | 47k | 2026-12-29 |
| [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) | Agents with checked, typed outputs | 22k | 2026-12-29 |
| [huggingface/smolagents](https://github.com/huggingface/smolagents) | Small enough to read | 31k | 2026-12-24 |
| [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) | Several agents with roles | 62k | 2026-12-28 |
| [deepset-ai/haystack](https://github.com/deepset-ai/haystack) | Pipelines for documents and agents | 27k | 2026-12-28 |
| [google/adk-python](https://github.com/google/adk-python) | Google toolkit for building agents | 23k | 2026-12-29 |
| [modelcontextprotocol/python-sdk](https://github.com/modelcontextprotocol/python-sdk) | Build an MCP server | 25k | 2026-12-23 |
| [PrefectHQ/fastmcp](https://github.com/PrefectHQ/fastmcp) | Shorter way to write MCP servers | 29k | 2026-12-29 |
| [browser-use/browser-use](https://github.com/browser-use/browser-use) | Lets an agent use a browser | 125k | 2026-12-28 |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | See each step an agent took | 39k | 2026-12-25 |
| [confident-ai/deepeval](https://github.com/confident-ai/deepeval) | Test the answers | 21k | 2026-12-29 |
| [BerriAI/litellm](https://github.com/BerriAI/litellm) | One interface for many model providers | 66k | 2026-12-29 |

## Free courses

- [Agents Course, Hugging Face](https://huggingface.co/learn/agents-course/unit0/introduction). Best first course, from beginner up
- [AI Agents for Beginners, Microsoft](https://github.com/microsoft/ai-agents-for-beginners). Lessons with code
- [MCP Course, Hugging Face](https://huggingface.co/learn/mcp-course/unit0/introduction). Learn the tool standard step by step
- [Introduction to Model Context Protocol, Anthropic](https://anthropic.skilljar.com/introduction-to-model-context-protocol). Build MCP servers and clients in Python
- [Introduction to LangGraph, LangChain Academy](https://academy.langchain.com/courses/intro-to-langgraph). State, memory and human approval
- [AI Agents in LangGraph, DeepLearning.AI](https://www.deeplearning.ai/courses/ai-agents-in-langgraph). Short course, videos free to start
- [Agentic AI, UC Berkeley, fall 2025](https://rdi.berkeley.edu/agentic-ai/f25). University lectures, for later
- [Large Language Model Agents MOOC, UC Berkeley](https://llmagents-learning.org/f24). Recorded university course on agent basics

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Agentic AI, DeepLearning.AI](https://www.deeplearning.ai/courses/agentic-ai) | Andrew Ng, videos free, graded work paid | $30/month or $25/month billed yearly | [deeplearning.ai](https://www.deeplearning.ai/courses/agentic-ai) |
| [Build an AI Agent in Python, Boot.dev](https://www.boot.dev/courses/build-ai-agent-python) | Practice by writing a small coding agent | $399/year membership | [boot.dev](https://www.boot.dev/pricing) |
| [Agentic AI Program, Stanford Online](https://online.stanford.edu/programs/agentic-ai) | If an employer pays | $1,650 plus about $100 compute | [online.stanford.edu](https://online.stanford.edu/programs/agentic-ai) |
| [AI Evals For Engineers and PMs, Maven](https://maven.com/parlance-labs/evals) | Advanced course on testing AI apps | $4,500 | [maven.com](https://maven.com/parlance-labs/evals) |

## Books

- [Principles of Building AI Agents, Sam Bhagwat](https://mastra.ai/books/principles-of-building-ai-agents). Short start, free for your email address. Free to read
- [Build an AI Agent (From Scratch), Jungjun Hur and Younghee Song](https://www.manning.com/books/build-an-ai-agent-from-scratch). Builds every part without a framework. Paid
- [AI Engineering, Chip Huyen](https://www.oreilly.com/library/view/ai-engineering/9781098166298/) †. The wider picture, including agents and testing. Paid
- [Building Applications with AI Agents, Michael Albada](https://www.oreilly.com/library/view/building-applications-with/9781098176495/) †. Design choices for one or many agents. Paid

## YouTube

- [What are AI Agents?](https://www.youtube.com/watch?v=F8NKVhkZZWI), IBM Technology. Start here, what an agent is
- [Don't learn AI Agents without Learning these Fundamentals](https://www.youtube.com/watch?v=ZaPbP9DwBOE), KodeKloud. What to know first
- [(1hr Talk) Intro to Large Language Models](https://www.youtube.com/watch?v=zjkBMFhNj_g), Andrej Karpathy. How the model inside works
- [Building AI Agents in Pure Python - Beginner Course](https://www.youtube.com/watch?v=bZzyPscbtI8), Dave Ebbelaar. Build agents in plain Python
- [How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk), AI Engineer. When an agent is worth it
- [RAG From Scratch: Part 1 (Overview)](https://www.youtube.com/watch?v=wd7TZ4w1mSw), LangChain. Answering from documents
- [Building Agents with Model Context Protocol - Full Workshop with Mahesh Murag of Anthropic](https://www.youtube.com/watch?v=kQmXtrmQ5Zg), AI Engineer. Connect tools with MCP
- [How to Construct Domain Specific LLM Evaluation Systems: Hamel Husain and Emil Sedgh](https://www.youtube.com/watch?v=eLXF0VojuSs), AI Engineer. How to test what you built
- [Securing AI Agents: How to Prevent Hidden Prompt Injection Attacks](https://www.youtube.com/watch?v=5ZA1lTxTH3c), IBM Technology. How hidden text can trick agents

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners) | A free course with code | 84k | 2026-12-19 |
| [huggingface/agents-course](https://github.com/huggingface/agents-course) | Lessons behind the Hugging Face course | 37k | 2026-12-01 |
| [anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks) | Worked examples | 57k | 2026-12-22 |
| [openai/openai-cookbook](https://github.com/openai/openai-cookbook) | Worked examples for OpenAI tools | 79k | 2026-12-29 |
| [pguso/ai-agents-from-scratch](https://github.com/pguso/ai-agents-from-scratch) | Build agents step by step, without frameworks | 4.9k | 2026-12-14 |
| [SWE-agent/mini-swe-agent](https://github.com/SWE-agent/mini-swe-agent) | A tiny coding agent you can read | 11k | 2026-12-21 |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | Example MCP servers to read | 93k | 2026-12-26 |
| [humanlayer/12-factor-agents](https://github.com/humanlayer/12-factor-agents) | Design advice for dependable agents | 28k | 2025-09-21 |
| [NirDiamant/GenAI_Agents](https://github.com/NirDiamant/GenAI_Agents) | Many agent tutorials with code | 25k | 2026-11-24 |
| [anthropics/skills](https://github.com/anthropics/skills) | Example skills to copy and study | 213k | 2026-12-22 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2022 | Researchers submitted the ReAct paper, joining reasoning and acting | [arxiv.org](https://arxiv.org/abs/2210.03629) |
| 2023 | OpenAI announced function calling in its API | [openai.com](https://openai.com/index/function-calling-and-other-api-updates/) |
| 2024 | Anthropic released computer use in public beta | [anthropic.com](https://www.anthropic.com/news/3-5-models-and-computer-use) |
| 2024 | Anthropic open-sourced the Model Context Protocol | [anthropic.com](https://www.anthropic.com/news/model-context-protocol) |
| 2024 | Anthropic published Building effective agents | [anthropic.com](https://www.anthropic.com/engineering/building-effective-agents) |
| 2025 | OpenAI launched the Responses API and Agents SDK | [openai.com](https://openai.com/index/new-tools-for-building-agents/) |
| 2025 | Google announced the Agent2Agent protocol | [developers.googleblog.com](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/) |
| 2025 | Anthropic introduced Agent Skills | [anthropic.com](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) |
| 2025 | Anthropic announced it is donating MCP to a Linux Foundation fund | [blog.modelcontextprotocol.io](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/) |
| 2025 | OWASP released its top ten risks for agent applications | [genai.owasp.org](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) |
| 2026 | OpenAI shut down the Assistants API on August 26 | [developers.openai.com](https://developers.openai.com/api/docs/assistants/migration) |

## How it is adapting to AI

What the numbers say:

- On the OSWorld computer task test, agents rose from 12% to about 66% success ([source](https://hai.stanford.edu/ai-index/2026-ai-index-report)).
- METR, a testing group, found that the length of task AI can handle has been doubling roughly every 3.6 months ([source](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)).
- In LangChain's latest survey of 1,106 professionals, 87% said they test their agents with evals ([source](https://www.langchain.com/state-of-agent-engineering)).
- In the same LangChain survey, 33% named security and compliance as their top blocker ([source](https://www.langchain.com/state-of-agent-engineering)).
- 26% of surveyed developers use AI agents or automated workflows at work ([source](https://survey.stackoverflow.co/2026/ai/data)).
- In December 2025, MCP reported over 97 million monthly SDK downloads ([source](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/)).

Our view:

- **AI helps with:** writing tools, reading logs, suggesting test cases for your agent.
- **Still your job:** permissions. Decide what the agent may never do alone, such as pay, delete or send.

## Official sources

- [Building effective agents, Anthropic](https://www.anthropic.com/engineering/building-effective-agents). When to keep it simple
- [Function calling, OpenAI](https://developers.openai.com/api/docs/guides/function-calling). How a model asks for tools
- [Tool use, Claude docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview). Tools with the Claude API
- [Function calling, Gemini API](https://ai.google.dev/gemini-api/docs/function-calling). Tools with the Gemini API
- [Model Context Protocol documentation](https://modelcontextprotocol.io/docs/getting-started/intro). The tool standard itself
- [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/). Official guide to the framework
- [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/). Microsoft guide to agents and workflows
- [AI Agent Security Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html). Safety checklist before real use
- [Effective context engineering for AI agents, Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents). Keeping long tasks on track
- [Agent Skills specification](https://agentskills.io/specification). Format for reusable instructions

## roadmap.sh

Follow the full roadmap there. Our own version is in the [curriculum](../curriculum/ai-agents.md).

[ai-agents](https://roadmap.sh/ai-agents), [ai-engineer](https://roadmap.sh/ai-engineer), [prompt-engineering](https://roadmap.sh/prompt-engineering), [ai-red-teaming](https://roadmap.sh/ai-red-teaming)

† The site blocks automated checks, so open this link by hand before publishing.
