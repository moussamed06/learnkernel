# PyTorch

Build and train your own neural networks in Python.

Last checked: 2026-12-29

## What it is

PyTorch is a Python library for deep learning. Its main piece is the tensor, a grid of numbers that can live on the processor or a graphics card. You build a network, it works out how to adjust the numbers, and you repeat until the guesses improve.

**Good for:** Neural networks for images, text and sound, and for reusing or fine-tuning models others have trained. It reads much like normal Python, so you can print and inspect each step.

**Not for:** For predictions from a modest table, start with scikit-learn. If you only want to call a ready chat model, you do not need PyTorch.

**Before you start:** Know Python well enough to write a class, plus basic ideas of averages, slopes and tables of numbers.

## The same small program

```python
import torch

names = ["tea", "cake", "bread"]
prices = torch.tensor([2, 4, 3])

mask = prices <= 3

for name, cheap in zip(names, mask):
    if cheap:
        print(name)
```

```output
tea
bread
```

Comparing a whole tensor at once gives a mask of True and False, with no loop needed for the maths.

Tested: yes, as a plain script with PyTorch 2.16.0 (CPU build) on Python 3.13; a warning appears if NumPy is not installed

## Path

### Ring 3: Play with tensors

Project: Make a small grid of numbers and change it

| Stop | Verdict | Why |
| --- | --- | --- |
| [Installing PyTorch](https://pytorch.org/get-started/locally/) | Learn | Pick the right build for your computer |
| [Tensors](https://docs.pytorch.org/tutorials/beginner/basics/tensorqs_tutorial.html) | Learn | The grid of numbers everything uses |
| [A first full example](https://docs.pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html) | Learn | See the whole journey before the details |
| [Datasets and DataLoaders](https://docs.pytorch.org/tutorials/beginner/basics/data_tutorial.html) | Learn | Feed examples in small batches |

### Ring 2: Train your first network

Project: Recognise clothing pictures from the FashionMNIST set

| Stop | Verdict | Why |
| --- | --- | --- |
| [Building a network](https://docs.pytorch.org/tutorials/beginner/basics/buildmodel_tutorial.html) | Learn | Layers stacked inside a class |
| [Automatic gradients](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html) | Learn | How the network learns which way to change |
| [The training loop](https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html) | Learn | Guess, measure, adjust, repeat |
| [Saving and loading](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html) | Learn | Keep your trained model for later |

### Ring 1: Build something real

Project: Sort your own photos into two groups

| Stop | Verdict | Why |
| --- | --- | --- |
| [Training an image classifier](https://docs.pytorch.org/tutorials/beginner/blitz/cifar10_tutorial.html) | Learn | Your first complete project with pictures |
| [Transfer learning](https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html) | Learn | Reuse a trained model with little data |
| [Watching training with TensorBoard](https://docs.pytorch.org/tutorials/intermediate/tensorboard_tutorial.html) | Learn | Charts show when learning goes wrong |
| [Using a graphics card](https://docs.pytorch.org/docs/2.16/notes/cuda.html) | Later | Faster training, and how memory behaves |

### Ring 0: Get ready for work

Project: A trained model others can rerun, with results you can repeat

| Stop | Verdict | Why |
| --- | --- | --- |
| [Reproducible results](https://docs.pytorch.org/docs/2.16/notes/randomness.html) | Learn | Get the same answer twice where possible |
| [Speed and memory tuning](https://docs.pytorch.org/tutorials/recipes/recipes/tuning_guide.html) | Learn | Common fixes for slow training |
| [Mixed precision](https://docs.pytorch.org/tutorials/recipes/recipes/amp_recipe.html) | Learn | Use smaller numbers to train faster |
| [torch.compile](https://docs.pytorch.org/tutorials/intermediate/torch_compile_tutorial.html) | Learn | One line that can speed up a model |
| [Training on several GPUs](https://docs.pytorch.org/tutorials/intermediate/ddp_tutorial.html) | Later | Needed only for big models |

## What AI gets wrong

- AI may suggest torch.cuda.amp.autocast or GradScaler, which are deprecated. Ask for torch.amp with the device named ([source](https://docs.pytorch.org/docs/2.16/amp.html)).
- AI may add a softmax layer before CrossEntropyLoss, which expects raw scores. Ask it to pass the logits straight in ([source](https://docs.pytorch.org/docs/2.16/generated/torch.nn.CrossEntropyLoss.html)).
- Old loading code may fail since 2.6 because torch.load now loads weights only. Ask to save and load a state_dict, not turn safety off ([source](https://docs.pytorch.org/docs/2.16/notes/serialization.html)).

Ask today: explain the shape of the tensor after each layer, then quiz me on the next one.

## How much it is used

- In the Python Developers Survey 2024, 66% of those who train or use machine learning models used PyTorch. ([source](https://lp.jetbrains.com/python-developers-survey-2024/))

## Free courses

- [Learn the Basics, PyTorch](https://docs.pytorch.org/tutorials/beginner/basics/intro.html). Short official path, start here
- [Learn PyTorch for Deep Learning, Daniel Bourke](https://www.learnpytorch.io/). Slow, hands-on lessons with exercises
- [Practical Deep Learning for Coders, fast.ai](https://course.fast.ai/). Build useful things first, theory later
- [UvA Deep Learning Tutorials, University of Amsterdam](https://uvadlc-notebooks.readthedocs.io/en/latest/). Deeper university notebooks for later

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [PyTorch for Deep Learning Bootcamp, Zero To Mastery](https://zerotomastery.io/courses/learn-pytorch/) | Long guided course with projects | $25/month membership or $199 once | [zerotomastery.io](https://zerotomastery.io/courses/learn-pytorch/) |

## Books

- [Dive into Deep Learning, Zhang and others](https://d2l.ai/). Free book with runnable PyTorch code. Free
- [Deep Learning with PyTorch, Second Edition, Huang and others](https://www.manning.com/books/deep-learning-with-pytorch-second-edition). A 2026 book centred on PyTorch. Paid
- [Hands-On Machine Learning with Scikit-Learn and PyTorch, Aurélien Géron](https://www.oreilly.com/library/view/hands-on-machine-learning/9798341607972/) †. Starts with basics, then neural networks. Paid

## YouTube

- [Give me 31 minutes, I will make PyTorch click forever](https://www.youtube.com/watch?v=K1ksiPHfgVs), Zachary Huang. Recent half hour that builds the intuition
- [PyTorch in 1 Hour](https://www.youtube.com/watch?v=r1bquDz5GGA), Zachary Huang. The main ideas in one hour
- [PyTorch Crash Course:  Deep Learning in Python](https://www.youtube.com/watch?v=uq7sbUlIDR8), NeuralNine. Quick practical tour with code
- [PyTorch Tutorial](https://www.youtube.com/watch?v=o5gPABcGZwc), MIT OpenCourseWare. Short university lesson from MIT
- [PyTorch 101 Crash Course For Beginners | Daniel Bourke](https://www.youtube.com/watch?v=LyJtbe__2i0), Zero To Mastery. Very long hands-on course, take it slowly

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [pytorch/examples](https://github.com/pytorch/examples) | Small official example programs | 24k | 2025-09-01 |
| [mrdbourke/pytorch-deep-learning](https://github.com/mrdbourke/pytorch-deep-learning) | Course notebooks with exercises | 20k | 2026-09-27 |
| [pytorch/tutorials](https://github.com/pytorch/tutorials) | Source of the official tutorials | 9.5k | 2026-12-17 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | Build a small language model step by step | 111k | 2026-12-17 |
| [phlippe/uvadlc_notebooks](https://github.com/phlippe/uvadlc_notebooks) | University notebooks for going deeper | 3.2k | 2026-06-01 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | The framework itself | 107k | 2026-12-28 |
| [pytorch/vision](https://github.com/pytorch/vision) | Image datasets, models and transforms | 18k | 2026-12-28 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | Ready trained models for text and more | 170k | 2026-12-28 |
| [Lightning-AI/pytorch-lightning](https://github.com/Lightning-AI/pytorch-lightning) | Handles the repetitive parts of training | 32k | 2026-12-28 |
| [huggingface/accelerate](https://github.com/huggingface/accelerate) | Run the same code on more hardware | 10k | 2026-12-29 |
| [Lightning-AI/torchmetrics](https://github.com/Lightning-AI/torchmetrics) | Ready made ways to score models | 2.5k | 2026-12-07 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2017 | PyTorch is released to the public | [pytorch.org](https://pytorch.org/blog/a-year-in/) |
| 2018 | PyTorch 1.0 is announced for both research and production | [engineering.fb.com](https://engineering.fb.com/2018/05/02/ai-research/announcing-pytorch-1-0-for-both-research-and-production/) |
| 2019 | The team publishes the paper describing its design | [arxiv.org](https://arxiv.org/abs/1912.01703) |
| 2022 | PyTorch moves to a foundation under the Linux Foundation | [pytorch.org](https://pytorch.org/blog/PyTorchfoundation/) |
| 2023 | Version 2.0 arrives with torch.compile | [pytorch.org](https://pytorch.org/blog/pytorch-2-0-release/) |
| 2025 | Version 2.6 is released, with safer model loading by default | [pytorch.org](https://pytorch.org/blog/pytorch2-6/) |
| 2026 | Version 2.16 is released | [pytorch.org](https://pytorch.org/blog/pytorch-2-16-release-blog/) |

## Official sources

- [PyTorch documentation](https://docs.pytorch.org/docs/2.16/index.html). Exact behaviour of every function
- [Official tutorials](https://docs.pytorch.org/tutorials/). Worked examples from the makers
- [Get Started](https://pytorch.org/get-started/locally/). The correct install command for your machine
- [Frequently Asked Questions](https://docs.pytorch.org/docs/2.16/notes/faq.html). Fixes for common memory problems
- [PyTorch blog](https://pytorch.org/blog/). Release notes in plain announcements

† The site blocks automated checks, so open this link by hand before publishing.
