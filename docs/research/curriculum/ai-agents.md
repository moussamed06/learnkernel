# AI agents: everything to learn

The full list for the [AI agents page](../fields/ai-agents.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: what you need first

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Before you start | Learn | Skip what you already know | basic backend development; Git and the terminal; REST APIs |
| How models behave | Learn | Enough to not be surprised | transformer models and LLMs; tokenization; context windows; reasoning vs standard models; streamed vs unstreamed responses; open weight models; closed weight models; model families and licences |
| What it costs | Learn | Agents call the model many times | token based pricing; pricing of common models |
| Generation controls | Learn | The knobs, and when to leave them alone | temperature; top-p; frequency penalty; presence penalty; stopping criteria; max length |
| Prompts | Learn | An agent is a prompt that keeps going | be specific; give context; use the right technical terms; show examples; iterate and test; say the length and format; fine-tuning vs prompt engineering |

## Ring 2: one loop, one tool

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| The agent loop | Learn | Four steps, repeated | what agents are; perception and user input; reason and plan; acting by calling a tool; observation and reflection |
| Tools | Learn | What the agent is allowed to do | what tools are; name and description; input and output schema; error handling; usage examples; web search; code execution (REPL); database queries; API requests; email, Slack and SMS; file system access |
| What people build | Learn | Pick a small one | personal assistant; code generation; data analysis; web scraping and crawling; game characters (NPC AI) |
| By hand | Learn | Do this once before any framework | direct LLM API calls; writing the loop; parsing model output; error and rate-limit handling |
| Provider tool calling | Learn | The model asks, your code runs it | OpenAI function calling; Anthropic tool use; Gemini function calling; what replaced the OpenAI Assistant API |

## Ring 1: memory and shape

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Memory | Learn | What it keeps, and for how long | what agent memory is; short term, within the prompt; long term, in a vector DB, SQL or your own store; episodic vs semantic memory; user profile storage; summarization and compression; forgetting and aging |
| RAG | Learn | Looking things up before answering | embeddings and vector search; RAG and vector databases; RAG agent |
| MCP | Learn | One standard plug for tools | Model Context Protocol; hosts; client; servers; creating servers; running on a local desktop; running remote in the cloud |
| Architectures | Later | Start with one loop. Add shape when it fails | ReAct; Chain of Thought; planner executor; DAG agents; Tree-of-Thought |
| Frameworks | Later | Pick one after the manual version works | Langchain; LlamaIndex; Haystack; CrewAI; smolagents; AutoGen, now archived |

## Ring 0: trust it with real work

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Evaluation | Learn | If you can't measure it, don't ship it | metrics to track; unit tests for each tool; integration tests for flows; human in the loop; LangSmith; DeepEval; Ragas |
| Watching it run | Learn | See each step it took | structured logging and tracing; LangSmith; LangFuse; Helicone; openllmetry |
| Security and ethics | Learn | It acts with your permissions | prompt injection and jailbreaks; tool sandboxing and permissions; data privacy and PII redaction; bias and toxicity guardrails; safety and red team testing |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Context engineering | Learn | Long tasks fail when the window fills with noise | context rot; compaction; loading things only when needed | [anthropic.com](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | 1 |
| Approval and least access | Learn | OWASP has a separate list for agents | human approval; narrow tool permissions; undo; audit log | [cheatsheetseries.owasp.org](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) | 0 |
| Agent skills | Learn | Instructions an agent loads when it needs them | SKILL.md; AGENTS.md | [agentskills.io](https://agentskills.io/) | 1 |
| Several agents | Later | Only after one agent works | orchestrator and workers; handoffs; A2A | [a2a-protocol.org](https://a2a-protocol.org/latest/) | 0 |
| Computer use | Later | An agent that clicks. Slow, and easy to trick | browser agents; desktop control | [platform.claude.com](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) | 0 |
| Long-running work | Later | What happens when it stops halfway | saving progress; resuming; budgets and stop limits | [docs.langchain.com](https://docs.langchain.com/oss/python/langgraph/durable-execution) | 0 |

## Changed since the roadmap

- The Assistants API was shut down on August 26, 2026. Learn the Responses API ([OpenAI](https://developers.openai.com/api/docs/assistants/migration)).
- AutoGen is archived on GitHub. Microsoft now has [Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/).
- The roadmap says "Smol Depot". We read that as smolagents, by Hugging Face.

## Where the topics come from

Topic names were checked against the [roadmap.sh ai-agents roadmap](https://roadmap.sh/ai-agents), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
