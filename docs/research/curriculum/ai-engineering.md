# AI engineering: everything to learn

The full list for the [AI engineering page](../fields/ai-engineering.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: call a model

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| The job | Learn | What you would be doing all day | what an AI engineer is; AI engineer vs ML engineer; roles and responsibilities; impact on product development; one base first: frontend, backend or full-stack |
| The words | Learn | Everyone uses them, few explain them | LLMs; training; inference; embeddings; vector databases; RAG; AI agents; prompt engineering; AI vs AGI |
| Pre-trained models | Learn | Use one before you think of training one | using pre-trained models; benefits; limitations and considerations; capabilities and context length; cut-off dates and knowledge |
| Choosing a provider | Learn | Learn one, know the others exist | OpenAI models; Anthropic's Claude; Google's Gemini; Azure AI; AWS Sagemaker; Mistral AI; Cohere; Replicate; Hugging Face models |
| A model API | Learn | Your first working program | OpenAI API and platform; Chat Completions API; the playground; writing prompts; maximum tokens; token counting; managing tokens; pricing considerations |

## Ring 2: use your own documents

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Embeddings | Learn | Turning meaning into numbers you can compare | what embeddings are; semantic search; recommendation systems; anomaly detection; data classification; OpenAI Embeddings API and models; pricing; open-source embeddings with Sentence Transformers or models on Hugging Face |
| Vector databases | Later | Pick one. PostgreSQL through Supabase is a calm choice | purpose and functionality; Chroma; Pinecone; Weaviate; FAISS; LanceDB; Qdrant; Supabase; MongoDB Atlas; indexing embeddings; similarity search |
| RAG | Learn | Answers from your documents, with the source shown | use cases; RAG vs fine-tuning; chunking; embedding; vector database; retrieval process; generation; using SDKs directly; Langchain; Llama Index |
| Open source models | Later | Run it yourself when privacy or cost says so | open vs closed models; popular open source models; Hugging Face Hub; tasks; finding models; Inference SDK; Transformers.js; Ollama, its models and SDK |

## Ring 1: give it tools and senses

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| AI agents | Learn | A model that can act, not only answer | use cases; ReAct prompting; manual implementation; OpenAI functions and tools; what replaced the OpenAI Assistant API |
| Multimodal AI | Later | Pictures, sound and video | use cases; image understanding; image generation; video understanding; audio processing; text-to-speech; speech-to-text; OpenAI Vision API; DALL-E API; Whisper API; Hugging Face models; LangChain and LlamaIndex for multimodal apps |
| Development tools | Learn | AI that helps you write code | AI code editors; code completion tools |
| Fine-tuning | Later | After prompts and RAG have failed | when it helps; what it costs |

## Ring 0: make it safe

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Safety and security | Learn | Before real users touch it | prompt injection attacks; security and privacy; bias and fairness; AI safety issues and ethics; adversarial testing |
| Safety in practice | Learn | What to build in | moderation API; end-user IDs in requests; robust prompts; know your customers and use cases; constraining inputs and outputs; safety best practices |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Evals | Learn | The biggest gap here. Without tests you are guessing | test sets; graders; regression tests; promptfoo | [anthropic.com](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | 0 |
| Context engineering | Learn | What the model sees matters more than clever wording | choosing what goes in; long inputs; prompt caching | [anthropic.com](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | 1 |
| MCP | Learn | One standard plug for tools | MCP servers and clients | [modelcontextprotocol.io](https://modelcontextprotocol.io/docs/getting-started/intro) | 1 |
| Structured output | Learn | Answers your code can use | JSON schema; checking the result | [developers.openai.com](https://developers.openai.com/api/docs/guides/structured-outputs) | 2 |
| Better retrieval | Later | When RAG finds the wrong page | hybrid search; reranking; measuring retrieval | [anthropic.com](https://www.anthropic.com/news/contextual-retrieval) | 1 |
| Watching it in production | Learn | Know cost, speed and failures | tracing; cost and latency; fallbacks | [langfuse.com](https://langfuse.com/docs) | 0 |
| Reasoning models | Learn | Slower, dearer, better at hard steps | when to use one; effort settings | [developers.openai.com](https://developers.openai.com/api/docs/guides/reasoning) | 2 |

## Changed since the roadmap

- The Assistants API was shut down on August 26, 2026. Learn the Responses API ([OpenAI](https://developers.openai.com/api/docs/assistants/migration)).
- DALL-E 3 was shut down on May 12, 2026, and Whisper (`whisper-1`) stops on February 26, 2027. Use the current image and speech models ([OpenAI](https://developers.openai.com/api/docs/deprecations)).

## Where the topics come from

Topic names were checked against the [roadmap.sh ai-engineer roadmap](https://roadmap.sh/ai-engineer), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
