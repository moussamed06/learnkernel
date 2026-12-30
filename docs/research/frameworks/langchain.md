# LangChain

Connect an AI model to your own Python functions and data.

Last checked: 2026-12-29

## What it is

LangChain is a Python library for building programs around AI language models. You give an agent a model and some tools, which are ordinary functions you wrote. The model decides when to call a tool, reads the result and then answers. You need access to a model, usually with a paid API key.

**Good for:** Apps where a model must use your data or take actions, with the freedom to switch model providers.

**Not for:** If you only send one question and show the answer, use the model company’s own library. For long workflows with fixed steps, look at LangGraph.

**Before you start:** Know Python functions, type hints and dictionaries, and how to keep an API key secret.

## The same small program

```python
from langchain.agents import create_agent
from langchain.tools import tool

prices = {"tea": 2, "cake": 4, "bread": 3}


@tool
def cheap_items() -> dict[str, int]:
    """List the items that cost 3 or less."""
    return {name: p for name, p in prices.items() if p <= 3}


if __name__ == "__main__":
    model = "openai:gpt-6.1-sol"
    agent = create_agent(model, tools=[cheap_items])
    question = {"role": "user", "content": "What is cheap?"}
    result = agent.invoke({"messages": [question]})
    print(result["messages"][-1].text)
```

```output
A sentence from the model. The tool returns:
{'tea': 2, 'bread': 3}
```

The text in triple quotes is what the model reads to decide when to use the tool.

Tested: partly: only the tool was run, with LangChain 1.7.1 on Python 3.13, and it returned {'tea': 2, 'bread': 3}; the agent needs a model key and langchain[openai], so it was not run

## Path

### Ring 3: Talk to a model

Project: A command line helper that answers one question

| Stop | Verdict | Why |
| --- | --- | --- |
| [Install and first agent](https://docs.langchain.com/oss/python/langchain/quickstart) | Learn | See a model call your own function |
| [Chat models](https://docs.langchain.com/oss/python/langchain/models) | Learn | Choose a model and send it text |
| [Messages](https://docs.langchain.com/oss/python/langchain/messages) | Learn | How the conversation is stored and passed |
| [Tools](https://docs.langchain.com/oss/python/langchain/tools) | Learn | Turn a function into something models use |

### Ring 2: Give it tools

Project: An agent that looks up prices with your own function

| Stop | Verdict | Why |
| --- | --- | --- |
| [Agents](https://docs.langchain.com/oss/python/langchain/agents) | Learn | Understand the loop of model and tools |
| [Structured output](https://docs.langchain.com/oss/python/langchain/structured-output) | Learn | Get data back instead of loose text |
| [Short-term memory](https://docs.langchain.com/oss/python/langchain/short-term-memory) | Learn | Let it remember the current conversation |
| [Streaming](https://docs.langchain.com/oss/python/langchain/streaming) | Learn | Show the answer while it is written |

### Ring 1: Build a real assistant

Project: A chat helper that answers from your notes and remembers

| Stop | Verdict | Why |
| --- | --- | --- |
| [Search your documents](https://docs.langchain.com/oss/python/langchain/knowledge-base) | Learn | Let answers come from your own files |
| [Middleware](https://docs.langchain.com/oss/python/langchain/middleware/overview) | Learn | Step in before or after model calls |
| [Human approval](https://docs.langchain.com/oss/python/langchain/human-in-the-loop) | Learn | Ask a person before risky actions |
| [Long-term memory](https://docs.langchain.com/oss/python/langchain/long-term-memory) | Later | Keep facts across separate conversations |
| [Many agents](https://docs.langchain.com/oss/python/langchain/multi-agent) | Later | Only when one agent is not enough |

### Ring 0: Get ready for work

Project: Add tests, tracing and human approval to your assistant

| Stop | Verdict | Why |
| --- | --- | --- |
| [Testing](https://docs.langchain.com/oss/python/langchain/test/unit-testing) | Learn | Test without paying for every model call |
| [Guardrails](https://docs.langchain.com/oss/python/langchain/guardrails) | Learn | Block unsafe input and private data |
| [Tracing](https://docs.langchain.com/oss/python/langchain/observability) | Learn | See every step when something goes wrong |
| [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) | Later | Control the steps of longer workflows yourself |

## What AI gets wrong

- AI may build agents with create_react_agent from older examples. Ask for create_agent from langchain.agents ([source](https://docs.langchain.com/oss/python/migrate/langchain-v1)).
- AI may import old chains such as LLMChain from langchain. They moved to langchain-classic, so ask for version 1 code ([source](https://docs.langchain.com/oss/python/migrate/langchain-v1)).
- AI may pass prompt= to create_agent. The setting is now called system_prompt ([source](https://docs.langchain.com/oss/python/migrate/langchain-v1)).

Ask today: Show me the messages from one agent run and explain each step, without writing new code yet.

## How much it is used

- Of Stack Overflow 2026 survey answers on AI agent orchestration tools, 30% reported using LangChain. ([source](https://survey.stackoverflow.co/2026/ai/data.md))

## Free courses

- [Introduction to LangChain, LangChain Academy](https://academy.langchain.com/courses/foundation-introduction-to-langchain-python). Free video course from the makers
- [LangChain Essentials, LangChain Academy](https://academy.langchain.com/courses/langchain-essentials-python). A one hour quick start
- [Introduction to LangGraph, LangChain Academy](https://academy.langchain.com/courses/intro-to-langgraph). The next step, about controlling the flow
- [AI Agents Course, Hugging Face](https://huggingface.co/learn/agents-course/unit0/introduction). Agent ideas beyond one library

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [LangChain and Pinecone course, Zero To Mastery](https://zerotomastery.io/courses/learn-langchain-pinecone/) | Projects that answer from your documents | from $25/month | [zerotomastery.io](https://zerotomastery.io/courses/learn-langchain-pinecone/) |
| [Agentic AI with LangChain and LangGraph, IBM on Coursera](https://www.coursera.org/learn/agentic-ai-with-langchain-and-langgraph) | A guided course with a certificate | Coursera Plus $199 USD/year | [coursera.org](https://www.coursera.org/learn/agentic-ai-with-langchain-and-langgraph) |

## Books

- [AI Agents and Applications, Roberto Infante](https://www.manning.com/books/ai-agents-and-applications). A 2026 book on LangChain, LangGraph and MCP. Paid

## YouTube

- [LangChain Full Crash Course - AI Agents in Python](https://www.youtube.com/watch?v=J7j5tCB_y4w), NeuralNine. A one hour start with agents
- [Agentic AI Crash Course using LangChain | LangChain Crash Course](https://www.youtube.com/watch?v=D74el9mvNak), codebasics. Longer lessons with projects
- [Langchain Tutorial For Beginners (2026 Guide) | AI Agents For Data Engineers](https://www.youtube.com/watch?v=AOQyRiwydyo), Ansh Lamba. A very thorough course, for steady study
- [Updated Langchain Version V1 Crash Course- Build Autonomous Agents](https://www.youtube.com/watch?v=vzJOAnwIokM), Krish Naik. Version 1 features, including middleware

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [langchain-ai/langchain-academy](https://github.com/langchain-ai/langchain-academy) | Notebooks that go with the LangGraph course | 3.2k | 2026-11-24 |
| [NirDiamant/GenAI_Agents](https://github.com/NirDiamant/GenAI_Agents) | Many worked agent examples, some use older versions | 25k | 2026-11-24 |
| [NirDiamant/RAG_Techniques](https://github.com/NirDiamant/RAG_Techniques) | Ways to answer from your documents | 31k | 2026-11-02 |
| [huggingface/agents-course](https://github.com/huggingface/agents-course) | Lessons on agents across several libraries | 37k | 2026-12-01 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | The framework itself | 151k | 2026-12-29 |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | Runs the agent underneath, with more control | 47k | 2026-12-29 |
| [langchain-ai/deepagents](https://github.com/langchain-ai/deepagents) | Ready-made setup for longer agent tasks | 32k | 2026-12-29 |
| [pydantic/pydantic](https://github.com/pydantic/pydantic) | Describes the data you want back | 31k | 2026-12-28 |
| [chroma-core/chroma](https://github.com/chroma-core/chroma) | Stores documents so they can be searched | 30k | 2026-12-25 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2022 | The first LangChain package is published on PyPI | [pypi.org](https://pypi.org/pypi/langchain/0.0.1/json) |
| 2024 | LangChain 0.1.0 arrives as the first stable version | [langchain.com](https://www.langchain.com/blog/langchain-v0-1-0) |
| 2024 | LangGraph is introduced for agents that run in loops | [langchain.com](https://www.langchain.com/blog/langgraph) |
| 2024 | Version 0.2 separates the main package from community add-ons | [langchain.com](https://www.langchain.com/blog/langchain-v02-leap-to-stability) |
| 2025 | LangChain 1.0 and LangGraph 1.0 arrive, centred on create_agent | [langchain.com](https://www.langchain.com/blog/langchain-langgraph-1dot0) |
| 2026 | Version 1.5 adds decision models and requires Python 3.11 | [docs.langchain.com](https://docs.langchain.com/oss/python/releases/changelog) |
| 2026 | Version 1.7.0 can redact private data before replies stream | [docs.langchain.com](https://docs.langchain.com/oss/python/releases/changelog) |

## Official sources

- [LangChain overview](https://docs.langchain.com/oss/python/langchain/overview). The official starting page
- [Version 1 migration guide](https://docs.langchain.com/oss/python/migrate/langchain-v1). What changed from older code
- [Changelog](https://docs.langchain.com/oss/python/releases/changelog). New releases
- [Release policy](https://docs.langchain.com/oss/python/release-policy). Which versions are supported
