# Machine learning

You teach a computer to find patterns in data, then check whether it really did.

Last checked: 2026-12-29

Everything to learn, topic by topic: [curriculum](../curriculum/machine-learning.md)

## Goals

From the outside in. Each ring ends with something you made.

| Ring | You can | Project |
| --- | --- | --- |
| Ring 3 | Load and clean data in Python | One messy dataset, made usable |
| Ring 2 | Train a first model and explain its score | House prices, compared with a simple guess |
| Ring 1 | Choose, tune and test models honestly | A classifier with a report on where it fails |
| Ring 0 | Train a neural network | An image classifier on your own photos |

## Stack

Verdicts are LearnKernel opinions. "Used by" is the share in the [Stack Overflow 2026 survey](https://survey.stackoverflow.co/2026/technology/data), for the question in brackets. A dash means we have no figure.

| Tool | Verdict | Used by | Why |
| --- | --- | --- | --- |
| Python | Learn | 58.0% (languages) | The default language of the field |
| NumPy and pandas | Learn | - | Numbers and tables |
| scikit-learn | Learn | - | The whole process in one library |
| Statistics | Learn | - | Without it you will believe bad results |
| PyTorch | Later | - | After scikit-learn, for neural networks |
| XGBoost | Later | - | Often hard to beat on tables |
| TensorFlow and Keras | Later | - | Learn them if a job uses them. Pick one deep learning library first |
| Writing every algorithm yourself | Skip | - | Do one or two to understand, then use libraries |

## Languages

- [Python](../languages/python.md). First
- [SQL](../languages/sql.md). To get the data
- [R](../languages/r.md). Only if your field uses it

## Libraries and tools

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | Start here for classic machine learning | 69k | 2026-12-28 |
| [numpy/numpy](https://github.com/numpy/numpy) | Arrays and math under everything else | 34k | 2026-12-29 |
| [pandas-dev/pandas](https://github.com/pandas-dev/pandas) | Load and clean tables | 51k | 2026-12-29 |
| [matplotlib/matplotlib](https://github.com/matplotlib/matplotlib) | Draw your data and results | 24k | 2026-12-28 |
| [jupyterlab/jupyterlab](https://github.com/jupyterlab/jupyterlab) | Notebooks for trying ideas step by step | 15k | 2026-12-23 |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | Build and train neural networks | 107k | 2026-12-28 |
| [keras-team/keras](https://github.com/keras-team/keras) | Simpler way to build neural networks | 64k | 2026-12-29 |
| [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow) | Older large framework you may still meet | 200k | 2026-12-28 |
| [dmlc/xgboost](https://github.com/dmlc/xgboost) | Strong results on table data | 29k | 2026-12-28 |
| [lightgbm-org/LightGBM](https://github.com/lightgbm-org/LightGBM) | Fast boosted trees for bigger tables | 19k | 2026-12-28 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | Use ready pretrained models | 170k | 2026-12-28 |
| [mlflow/mlflow](https://github.com/mlflow/mlflow) | Keep track of your experiments | 31k | 2026-12-28 |
| [optuna/optuna](https://github.com/optuna/optuna) | Search for better model settings | 15k | 2026-12-11 |
| [shap/shap](https://github.com/shap/shap) | Explain why a model predicted something | 26k | 2026-12-28 |

## Free courses

- [Machine Learning Crash Course, Google](https://developers.google.com/machine-learning/crash-course). Short lessons with exercises, a good start
- [Kaggle Learn, Kaggle](https://www.kaggle.com/learn) †. Small lessons with practice in the browser
- [Introduction to Machine Learning, Google](https://developers.google.com/machine-learning/intro-to-ml). The main ideas before any code
- [Machine learning in Python with scikit-learn, Inria](https://inria.github.io/scikit-learn-mooc/). Taught by people close to scikit-learn
- [Practical Deep Learning for Coders, fast.ai](https://course.fast.ai/). Working models first, theory after
- [ML Zoomcamp, DataTalks.Club](https://datatalks.club/blog/machine-learning-zoomcamp.html). Project course that reaches deployment
- [Introduction to Machine Learning, MIT](https://openlearninglibrary.mit.edu/courses/course-v1:MITx+6.036+1T2019/about). University course when you want more theory
- [CS229 Machine Learning, Stanford](https://cs229.stanford.edu/). Deeper math, for later
- [LLM Course, Hugging Face](https://huggingface.co/learn/llm-course/chapter1/1). Learn pretrained language models after the basics

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Machine Learning Specialization, DeepLearning.AI and Stanford](https://www.coursera.org/specializations/machine-learning-introduction) | Well known structured path by Andrew Ng | $49/month | [coursera.org](https://www.coursera.org/specializations/machine-learning-introduction) |
| [Complete A.I. and Machine Learning Bootcamp, Zero To Mastery](https://zerotomastery.io/courses/machine-learning-and-data-science-bootcamp/) | Long video course built around projects | from $25/month billed yearly, or $499 once | [zerotomastery.io](https://zerotomastery.io/courses/machine-learning-and-data-science-bootcamp/) |
| [Machine Learning Using Python path, Dataquest](https://www.dataquest.io/path/machine-learning-engineer/) | Practice by typing code instead of watching | as low as $33.25/month | [dataquest.io](https://www.dataquest.io/subscribe/) |

## Books

- [An Introduction to Statistical Learning, James, Witten, Hastie, Tibshirani and Taylor](https://www.statlearning.com/). Clear classic, with a Python edition. Free to read
- [Hands-On Machine Learning with Scikit-Learn and PyTorch, Aurélien Géron](https://www.oreilly.com/library/view/hands-on-machine-learning/9798341607972/) †. One practical book from basics to neural networks. Paid
- [Dive into Deep Learning, Zhang, Lipton, Li and Smola](https://d2l.ai/). Deep learning explained with runnable code. Free to read
- [Mathematics for Machine Learning, Deisenroth, Faisal and Ong](https://mml-book.github.io/). The math you need, in one place. Free to read
- [Interpretable Machine Learning, Christoph Molnar](https://christophm.github.io/interpretable-ml-book/). How to explain what a model does. Free to read

## YouTube

- [A Gentle Introduction to Machine Learning](https://www.youtube.com/watch?v=Gv9_4yMHFhI), StatQuest with Josh Starmer. The main idea in a few minutes
- [Machine Learning for Everybody – Full Course](https://www.youtube.com/watch?v=i_LwzRVP7bg), freeCodeCamp.org. Full beginner course with code
- [Machine Learning with Python and Scikit-Learn – Full Course](https://www.youtube.com/watch?v=hDKCxebp88A), freeCodeCamp.org. Then practice with scikit-learn
- [Machine Learning Fundamentals: Bias and Variance](https://www.youtube.com/watch?v=EuBBz3bI-aA), StatQuest with Josh Starmer. Why a model can fit too well
- [Machine Learning Fundamentals: Cross Validation](https://www.youtube.com/watch?v=fSytzGwwBVw), StatQuest with Josh Starmer. How to test a model fairly
- [But what is a neural network? | Deep learning chapter 1](https://www.youtube.com/watch?v=aircAruvnKk), 3Blue1Brown. What a neural network is, in pictures
- [Gradient descent, how neural networks learn | Deep Learning Chapter 2](https://www.youtube.com/watch?v=IHZwWFHWa-w), 3Blue1Brown. How a network learns
- [The spelled-out intro to neural networks and backpropagation: building micrograd](https://www.youtube.com/watch?v=VMj-3S1tku0), Andrej Karpathy. Build backpropagation yourself, step by step
- [PyTorch for Deep Learning & Machine Learning – Full Course](https://www.youtube.com/watch?v=V_xro1bcAuA), freeCodeCamp.org. Then a long PyTorch course

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [microsoft/ML-For-Beginners](https://github.com/microsoft/ML-For-Beginners) | Full beginner course with small projects | 93k | 2026-12-23 |
| [INRIA/scikit-learn-mooc](https://github.com/INRIA/scikit-learn-mooc) | Exercises from a scikit-learn course | 1.5k | 2026-12-19 |
| [DataTalksClub/machine-learning-zoomcamp](https://github.com/DataTalksClub/machine-learning-zoomcamp) | Build and deploy models with homework | 15k | 2026-12-25 |
| [ageron/handson-mlp](https://github.com/ageron/handson-mlp) | Notebooks for the PyTorch edition book | 2.3k | 2026-10-03 |
| [mrdbourke/pytorch-deep-learning](https://github.com/mrdbourke/pytorch-deep-learning) | Learn PyTorch by coding along | 20k | 2026-09-27 |
| [fastai/fastbook](https://github.com/fastai/fastbook) | Deep learning book as runnable notebooks | 26k | 2026-10-12 |
| [trekhleb/homemade-machine-learning](https://github.com/trekhleb/homemade-machine-learning) | See algorithms written from scratch | 25k | 2025-11-23 |
| [GokuMohandas/Made-With-ML](https://github.com/GokuMohandas/Made-With-ML) | Take one model toward production | 50k | 2026-03-04 |
| [DataTalksClub/mlops-zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) | Next step, running models for real | 16k | 2026-12-09 |
| [josephmisiti/awesome-machine-learning](https://github.com/josephmisiti/awesome-machine-learning) | Long list for looking things up | 75k | 2026-12-22 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1958 | Frank Rosenblatt describes the perceptron, an early learning network | [wikipedia.org](https://en.wikipedia.org/wiki/Perceptron) |
| 1959 | Arthur Samuel coins the term machine learning | [wikipedia.org](https://en.wikipedia.org/wiki/Machine_learning) |
| 1986 | A Nature paper shows how back-propagation trains neural networks | [nature.com](https://www.nature.com/articles/323533a0) |
| 2001 | Leo Breiman publishes the random forests paper | [link.springer.com](https://link.springer.com/article/10.1023/A:1010933404324) |
| 2007 | scikit-learn starts as a Google Summer of Code project | [wikipedia.org](https://en.wikipedia.org/wiki/Scikit-learn) |
| 2012 | AlexNet shows how strong deep networks are on images | [wikipedia.org](https://en.wikipedia.org/wiki/AlexNet) |
| 2017 | PyTorch is released to the public | [pytorch.org](https://pytorch.org/blog/a-year-in/) |
| 2017 | Researchers propose the Transformer, built on attention | [arxiv.org](https://arxiv.org/abs/1706.03762) |
| 2022 | OpenAI releases ChatGPT to the public | [openai.com](https://openai.com/index/chatgpt/) |
| 2024 | Hopfield and Hinton win the Nobel Prize in Physics for work behind machine learning | [nobelprize.org](https://www.nobelprize.org/prizes/physics/2024/press-release/) |
| 2025 | A Nature paper presents TabPFN, a ready-trained model for small tables | [nature.com](https://www.nature.com/articles/s41586-024-08328-6) |
| 2026 | scikit-learn 1.10 lets its trees and forests use category columns directly | [blog.scikit-learn.org](https://blog.scikit-learn.org/updates/release-1-10/) |

## How it is adapting to AI

What the numbers say:

- OpenAI says its agents' estimated success on two to four hour research tasks rose from 23% to 46% between March and October 2026 ([source](https://openai.com/index/research-acceleration-jagged-frontier)).
- Anthropic says its median researcher spent about 100 times more on AI agents in late 2026 than in January ([source](https://www.anthropic.com/research/ai-changing-ai-research)).
- Meta estimates AI agents handle over 60% of one kind of ad-model engineering work since March 2026 ([source](https://engineering.fb.com/2026/11/18/ml-applications/ai-agents-to-scale-ml-innovations-across-ads-ranking-models)).
- In the 2026 Stack Overflow survey, 72.9% of developers delegating to agents had them write code, but only 9.8% deploy software ([source](https://survey.stackoverflow.co/2026/knowledge/data/know-agent-delegate)).
- The 2026 AI Index says employment of US software developers aged 22 to 25 fell nearly 20% from 2024 ([source](https://hai.stanford.edu/ai-index/2026-ai-index-report/economy)).

Our view:

- **AI helps with:** plotting, cleaning code, explaining an error, writing the boring half of a notebook.
- **Still your job:** asking whether the test is fair. A model that has seen the answers scores very well and knows nothing.

## Official sources

- [scikit-learn User Guide](https://scikit-learn.org/stable/user_guide.html). Official explanation of each method
- [PyTorch Tutorials](https://docs.pytorch.org/tutorials/). Official PyTorch lessons
- [TensorFlow Guide](https://www.tensorflow.org/guide). Official TensorFlow reference
- [Keras 3 API documentation](https://keras.io/api/). Look up any Keras layer or option
- [NumPy documentation](https://numpy.org/doc/stable/). Official reference for arrays
- [pandas User Guide](https://pandas.pydata.org/docs/user_guide/). Official guide to working with tables
- [Machine Learning Glossary, Google](https://developers.google.com/machine-learning/glossary). Look up any unfamiliar word
- [Rules of Machine Learning, Google](https://developers.google.com/machine-learning/guides/rules-of-ml). Practical advice for real projects
- [MLflow documentation](https://mlflow.org/docs/latest/). Official guide to tracking and serving

## roadmap.sh

Follow the full roadmap there. Our own version is in the [curriculum](../curriculum/machine-learning.md).

[machine-learning](https://roadmap.sh/machine-learning), [mlops](https://roadmap.sh/mlops), [ai-data-scientist](https://roadmap.sh/ai-data-scientist), [python](https://roadmap.sh/python)

† The site blocks automated checks, so open this link by hand before publishing.
