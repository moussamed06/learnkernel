# AI agents: everything to learn

The full list for the [AI agents page](../fields/ai-agents.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: what you need first

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Before you start | Learn | Skip what you already know | [basic backend development](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps); [Git and the terminal](https://swcarpentry.github.io/git-novice/); [REST APIs](https://restfulapi.net/) |
| How models behave | Learn | Enough to not be surprised | [transformer models and LLMs](https://huggingface.co/learn/llm-course/chapter1/4); [tokenization](https://huggingface.co/learn/llm-course/chapter2/4); [context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows); [reasoning vs standard models](https://developers.openai.com/api/docs/guides/reasoning); [streamed vs unstreamed responses](https://developers.openai.com/api/docs/guides/streaming-responses); [open weight models](https://opensource.org/ai/open-weights); [closed weight models](https://www.ibm.com/think/topics/open-source-llms); [model families and licences](https://huggingface.co/docs/hub/repositories-licenses) |
| What it costs | Learn | Agents call the model many times | [token based pricing](https://ai.google.dev/gemini-api/docs/tokens); [pricing of common models](https://platform.claude.com/docs/en/about-claude/pricing) |
| Generation controls | Learn | The knobs, and when to leave them alone | [temperature](https://docs.cohere.com/docs/temperature); [top-p](https://docs.cohere.com/docs/advanced-generation-hyperparameters); [frequency penalty](https://developers.openai.com/api/docs/guides/advanced-usage); [presence penalty](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/multimodal/content-generation-parameters); [stopping criteria](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons); [max length](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/multimodal/content-generation-parameters) |
| Prompts | Learn | An agent is a prompt that keeps going | [be specific](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices); [give context](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices); [use the right technical terms](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices); [show examples](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices); [iterate and test](https://ai.google.dev/gemini-api/docs/prompting-strategies); [say the length and format](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices); [fine-tuning vs prompt engineering](https://developers.google.com/machine-learning/crash-course/llm/tuning) |

## Ring 2: one loop, one tool

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| The agent loop | Learn | Four steps, repeated | [what agents are](https://huggingface.co/learn/agents-course/unit1/what-are-agents); [perception and user input](https://huggingface.co/learn/agents-course/unit1/messages-and-special-tokens); [reason and plan](https://huggingface.co/learn/agents-course/unit1/thoughts); [acting by calling a tool](https://huggingface.co/learn/agents-course/unit1/actions); [observation and reflection](https://huggingface.co/learn/agents-course/unit1/observations) |
| Tools | Learn | What the agent is allowed to do | [what tools are](https://huggingface.co/learn/agents-course/unit1/tools); [name and description](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools); [input and output schema](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools); [error handling](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls); [usage examples](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools); [web search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool); [code execution (REPL)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool); [database queries](https://docs.langchain.com/oss/python/langchain/sql-agent); [API requests](https://ai.google.dev/gemini-api/docs/function-calling); [email, Slack and SMS](https://developers.google.com/workspace/gmail/api/guides/sending); [file system access](https://platform.claude.com/docs/en/agents-and-tools/tool-use/text-editor-tool) |
| What people build | Learn | Pick a small one | [personal assistant](https://docs.langchain.com/oss/python/langchain/multi-agent/subagents-personal-assistant); [code generation](https://ampcode.com/how-to-build-an-agent); [data analysis](https://docs.langchain.com/oss/python/deepagents/data-analysis); [web scraping and crawling](https://docs.crawl4ai.com/core/quickstart/); [game characters (NPC AI)](https://huggingface.co/learn/agents-course/bonus-unit3/state-of-art) |
| By hand | Learn | Do this once before any framework | [direct LLM API calls](https://platform.claude.com/docs/en/get-started); [writing the loop](https://ampcode.com/how-to-build-an-agent); [parsing model output](https://developers.openai.com/api/docs/guides/structured-outputs); [error and rate-limit handling](https://developers.openai.com/api/docs/guides/rate-limits) |
| Provider tool calling | Learn | The model asks, your code runs it | [OpenAI function calling](https://developers.openai.com/api/docs/guides/function-calling); [Anthropic tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview); [Gemini function calling](https://ai.google.dev/gemini-api/docs/function-calling); [what replaced the OpenAI Assistant API](https://developers.openai.com/api/docs/assistants/migration) |

## Ring 1: memory and shape

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Memory | Learn | What it keeps, and for how long | [what agent memory is](https://docs.langchain.com/oss/python/concepts/memory); [short term, within the prompt](https://developers.openai.com/api/docs/guides/conversation-state); [long term, in a vector DB, SQL or your own store](https://docs.langchain.com/oss/python/langgraph/add-memory); [episodic vs semantic memory](https://docs.langchain.com/oss/python/concepts/memory); [user profile storage](https://docs.langchain.com/oss/python/concepts/memory); [summarization and compression](https://developers.openai.com/api/docs/guides/compaction); [forgetting and aging](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool) |
| RAG | Learn | Looking things up before answering | [embeddings and vector search](https://developers.openai.com/api/docs/guides/embeddings); [RAG and vector databases](https://docs.langchain.com/oss/python/langchain/rag); [RAG agent](https://docs.langchain.com/oss/python/langgraph/agentic-rag) |
| MCP | Learn | One standard plug for tools | [Model Context Protocol](https://modelcontextprotocol.io/docs/getting-started/intro); [hosts](https://modelcontextprotocol.io/docs/learn/architecture); [client](https://modelcontextprotocol.io/docs/learn/client-concepts); [servers](https://modelcontextprotocol.io/docs/learn/server-concepts); [creating servers](https://modelcontextprotocol.io/docs/develop/build-server); [running on a local desktop](https://modelcontextprotocol.io/docs/develop/connect-local-servers); [running remote in the cloud](https://developers.cloudflare.com/agents/model-context-protocol/guides/remote-mcp-server/) |
| Architectures | Later | Start with one loop. Add shape when it fails | [ReAct](https://www.promptingguide.ai/techniques/react); [Chain of Thought](https://www.promptingguide.ai/techniques/cot); [planner executor](https://www.langchain.com/blog/planning-agents); [DAG agents](https://docs.solace.com/Agent-Mesh/Framework/building/workflows/index.htm); [Tree-of-Thought](https://www.promptingguide.ai/techniques/tot) |
| Frameworks | Later | Pick one after the manual version works | [Langchain](https://docs.langchain.com/oss/python/langchain/overview); [LlamaIndex](https://developers.llamaindex.ai/python/framework/understanding/agent/); [Haystack](https://docs.haystack.deepset.ai/docs/agent); [CrewAI](https://docs.crewai.com/en/quickstart); [smolagents](https://huggingface.co/docs/smolagents/guided_tour); [AutoGen, now archived](https://microsoft.github.io/autogen/stable/) |

## Ring 0: trust it with real work

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Evaluation | Learn | If you can't measure it, don't ship it | [metrics to track](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents); [unit tests for each tool](https://docs.langchain.com/oss/python/langchain/test/unit-testing); [integration tests for flows](https://docs.langchain.com/oss/python/langchain/test/integration-testing); [human in the loop](https://docs.langchain.com/oss/python/langchain/human-in-the-loop); [LangSmith](https://docs.langchain.com/langsmith/evaluation-concepts); [DeepEval](https://deepeval.com/docs/getting-started-agents); [Ragas](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/agents/) |
| Watching it run | Learn | See each step it took | [structured logging and tracing](https://opentelemetry.io/docs/concepts/signals/traces/); [LangSmith](https://docs.langchain.com/langsmith/observability-quickstart); [LangFuse](https://langfuse.com/docs/observability/overview); [Helicone](https://docs.helicone.ai/getting-started/quick-start); [openllmetry](https://www.traceloop.com/docs/openllmetry/introduction) |
| Security and ethics | Learn | It acts with your permissions | [prompt injection and jailbreaks](https://genai.owasp.org/llmrisk/llm01-prompt-injection/); [tool sandboxing and permissions](https://code.claude.com/docs/en/sandboxing); [data privacy and PII redaction](https://data-privacy-stack.github.io/presidio/); [bias and toxicity guardrails](https://developers.openai.com/api/docs/guides/moderation); [safety and red team testing](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/red-teaming) |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Context engineering | Learn | Long tasks fail when the window fills with noise | [context rot](https://www.trychroma.com/research/context-rot); [compaction](https://platform.claude.com/docs/en/build-with-claude/compaction); [loading things only when needed](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | [anthropic.com](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | 1 |
| Approval and least access | Learn | OWASP has a separate list for agents | [human approval](https://openai.github.io/openai-agents-python/human_in_the_loop/); [narrow tool permissions](https://code.claude.com/docs/en/agent-sdk/permissions); [undo](https://code.claude.com/docs/en/agent-sdk/file-checkpointing); [audit log](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) | [cheatsheetseries.owasp.org](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) | 0 |
| Agent skills | Learn | Instructions an agent loads when it needs them | [SKILL.md](https://agentskills.io/specification); [AGENTS.md](https://agents.md/) | [agentskills.io](https://agentskills.io/) | 1 |
| Several agents | Later | Only after one agent works | [orchestrator and workers](https://www.anthropic.com/engineering/multi-agent-research-system); [handoffs](https://openai.github.io/openai-agents-python/handoffs/); [A2A](https://a2a-protocol.org/latest/topics/what-is-a2a/) | [a2a-protocol.org](https://a2a-protocol.org/latest/) | 0 |
| Computer use | Later | An agent that clicks. Slow, and easy to trick | [browser agents](https://docs.browser-use.com/open-source/quickstart); [desktop control](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) | [platform.claude.com](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) | 0 |
| Long-running work | Later | What happens when it stops halfway | [saving progress](https://docs.langchain.com/oss/python/langgraph/persistence); [resuming](https://openai.github.io/openai-agents-python/running_agents/); [budgets and stop limits](https://code.claude.com/docs/en/agent-sdk/agent-loop) | [docs.langchain.com](https://docs.langchain.com/oss/python/langgraph/durable-execution) | 0 |
| Reasoning effort | Learn | Newer models use this dial for thinking depth | effort levels; thinking; cost against quality | [platform.claude.com](https://platform.claude.com/docs/en/build-with-claude/effort) | 3 |
| Structured output | Learn | Get data your code can read reliably | JSON Schema; strict mode; validation | [platform.claude.com](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) | 2 |
| Prompt caching | Learn | Loops resend the same text, caching cuts cost | cache reads and writes; stable prefix; cache lifetime | [platform.claude.com](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | 1 |
| Agent SDKs and harnesses | Later | Ready-made loop with tools and permissions | Claude Agent SDK; built-in tools; hooks | [code.claude.com](https://code.claude.com/docs/en/agent-sdk/overview) | 1 |
| MCP authorization | Learn | A remote tool server must know who calls | OAuth 2.1; access tokens; scopes | [modelcontextprotocol.io](https://modelcontextprotocol.io/docs/tutorials/security/authorization) | 0 |
| Third-party skills and servers | Learn | Installed add-ons can carry harmful instructions | review before installing; pin versions; limit access | [cheatsheetseries.owasp.org](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) | 0 |
| Hosting agents | Later | Agents are long-running processes that keep state | containers; sessions on disk; scaling | [code.claude.com](https://code.claude.com/docs/en/agent-sdk/hosting) | 0 |

## Changed since the roadmap

- The Assistants API was shut down on August 26, 2026. Learn the Responses API ([OpenAI](https://developers.openai.com/api/docs/assistants/migration)).
- AutoGen is archived on GitHub. Microsoft now has [Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/).
- The roadmap says "Smol Depot". We read that as smolagents, by Hugging Face.

## Where the topics come from

Topic names were checked against the [roadmap.sh ai-agents roadmap](https://roadmap.sh/ai-agents), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
