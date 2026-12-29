# LLMs

You learn how language models work inside, then train, tune or run one.

Last checked: 2026-12-29

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Explain tokens, training and next-word prediction | A one-page explanation for a friend |
| Ring 2 | Build a tiny neural network | Karpathy's micrograd, typed by hand |
| Ring 1 | Build a small GPT | A model that writes bad poems from your own text |
| Ring 0 | Tune and serve an open model | A small model tuned for one task, tested against the original |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| Python | Learn | 58.0% (languages) | Everything here uses it |
| Linear algebra and probability basics | Learn | - | Enough to read the code |
| PyTorch | Learn | - | The usual tool for building models |
| Hugging Face Transformers | Later | - | Use open models in a few lines |
| Ollama | Later | - | Run a model on your own computer |
| LoRA fine-tuning | Later | - | Adjust a model cheaply. Try better prompts first |
| vLLM | Later | - | Serve a model to many users |
| Training a large model from scratch | Skip | - | It costs far more than you have |

## Languages

- [Python](../languages/python.md). Almost all of it
- [C++](../languages/cpp.md). How fast inference is written
- [Rust](../languages/rust.md). Some tokenizers and servers

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | Build and train models | 107k | 2026-12-28 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | Thousands of open models | 170k | 2026-12-28 |
| [huggingface/peft](https://github.com/huggingface/peft) | Cheap fine-tuning | 22k | 2026-12-23 |
| [huggingface/trl](https://github.com/huggingface/trl) | Training with feedback | 20k | 2026-12-29 |
| [unslothai/unsloth](https://github.com/unslothai/unsloth) | Fine-tuning on one graphics card | 86k | 2026-12-29 |
| [ollama/ollama](https://github.com/ollama/ollama) | Run models at home | 192k | 2026-12-29 |
| [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) | Models on ordinary hardware | 141k | 2026-12-29 |
| [vllm-project/vllm](https://github.com/vllm-project/vllm) | Serving at scale | 100k | 2026-12-29 |

## Free courses

- [LLM Course, Hugging Face](https://huggingface.co/learn/llm-course). Best practical pick
- [Practical Deep Learning, fast.ai](https://course.fast.ai/). Models first, maths later
- [CS224N, Stanford](https://web.stanford.edu/class/cs224n/). The university version
- [CS336, Stanford](http://cs336.stanford.edu/). Build a language model from scratch. Very hard

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Generative AI with LLMs (Coursera)](https://www.coursera.org/learn/generative-ai-with-llms) | DeepLearning.AI and AWS. Three modules | Coursera Plus, $59/month or $399/year | [aicoursesreviewed.com](https://www.aicoursesreviewed.com/best-ai-engineering-courses) |
| [AI Engineer Core Track (Udemy, Ed Donner)](https://www.udemy.com/course/llm-engineering-master-ai-and-large-language-models/) † | Includes fine-tuning | $109.99 list, often far less on sale | [thepivotwave.com](https://thepivotwave.com/blog/best-generative-ai-courses) |

## YouTube

- [But what is a neural network? - Deep learning chapter 1](https://www.youtube.com/watch?v=aircAruvnKk), 3Blue1Brown. What a neural network is
- [Deep Dive into LLMs like ChatGPT](https://www.youtube.com/watch?v=7xTGNNLPyMI), Andrej Karpathy. How a chat model is made
- [The spelled-out intro to neural networks and backpropagation: building micrograd](https://www.youtube.com/watch?v=VMj-3S1tku0), Andrej Karpathy. Build a network by hand
- [Let's build GPT: from scratch, in code, spelled out.](https://www.youtube.com/watch?v=kCc8FmEb1nY), Andrej Karpathy. Build a GPT
- [Let's build the GPT Tokenizer](https://www.youtube.com/watch?v=zduSFxRajkE), Andrej Karpathy. Why models misspell things

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | Book code, step by step | 111k | 2026-12-17 |
| [karpathy/nanochat](https://github.com/karpathy/nanochat) | A small full chat model | 62k | 2026-09-07 |
| [karpathy/llm.c](https://github.com/karpathy/llm.c) | The same idea in plain C. No updates since 2025 | 32k | 2025-06-26 |
| [Hannibal046/Awesome-LLM](https://github.com/Hannibal046/Awesome-LLM) | Reading list. Last updated 2025 | 28k | 2025-07-31 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2017 | "Attention Is All You Need" introduces the transformer | [arxiv.org](https://arxiv.org/abs/1706.03762) |
| 2018 | Google publishes BERT | [arxiv.org](https://arxiv.org/abs/1810.04805) |
| 2020 | GPT-3, with 175 billion parameters | [arxiv.org](https://arxiv.org/abs/2005.14165) |
| 2021 | LoRA makes fine-tuning cheaper | [arxiv.org](https://arxiv.org/abs/2106.09685) |
| 2022 | ChatGPT launches on November 30 | [openai.com](https://openai.com/index/chatgpt/) |
| 2023 | Meta releases LLaMA to researchers | [arxiv.org](https://arxiv.org/abs/2302.13971) |

## How it is adapting to AI

What the numbers say:

- 71.8% of respondents to the technology question used a large language model ([source](https://survey.stackoverflow.co/2026/technology/data)).
- 48% of developers trust AI when the answer is easy to check ([source](https://survey.stackoverflow.co/2026/ai)).

Our view:

- **AI helps with:** explaining a paper, writing training scripts, finding a shape mismatch.
- **Still your job:** judging results. A model can score well because the test leaked into its training data. Keep a test set it has never seen.

## Official sources

- [PyTorch tutorials](https://docs.pytorch.org/tutorials/)
- [Hugging Face LLM Course](https://huggingface.co/learn/llm-course). Also works as documentation

## roadmap.sh

Follow the full roadmap there. We used its topic, not its text.

[ai-engineer](https://roadmap.sh/ai-engineer), [machine-learning](https://roadmap.sh/machine-learning), [inference-engineering](https://roadmap.sh/inference-engineering), [prompt-engineering](https://roadmap.sh/prompt-engineering)

† The site blocks automated checks, so open this link by hand before publishing.
