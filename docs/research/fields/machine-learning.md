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
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | Start here | 69k | 2026-12-28 |
| [pandas-dev/pandas](https://github.com/pandas-dev/pandas) | Tables | 51k | 2026-12-29 |
| [pytorch/pytorch](https://github.com/pytorch/pytorch) | Neural networks | 107k | 2026-12-28 |
| [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow) | The older large alternative | 200k | 2026-12-28 |
| [keras-team/keras](https://github.com/keras-team/keras) | A simpler layer on top | 64k | 2026-12-29 |
| [dmlc/xgboost](https://github.com/dmlc/xgboost) | Strong on tables | 29k | 2026-12-28 |
| [mlflow/mlflow](https://github.com/mlflow/mlflow) | Keeps track of experiments | 31k | 2026-12-28 |

## Free courses

- [Machine Learning Crash Course, Google](https://developers.google.com/machine-learning/crash-course). Best short start
- [Kaggle Learn](https://www.kaggle.com/learn) †. Small lessons with practice
- [Practical Deep Learning, fast.ai](https://course.fast.ai/). Working models first, theory after
- [Dive into Deep Learning](https://d2l.ai/). A free book with code

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Machine Learning Specialization, Andrew Ng](https://www.coursera.org/specializations/machine-learning-introduction) | The best known structured course | $49/month | [coursera.org](https://www.coursera.org/specializations/machine-learning-introduction) |

## YouTube

- [Machine Learning for Everybody – Full Course](https://www.youtube.com/watch?v=i_LwzRVP7bg), freeCodeCamp.org. Start here
- [Machine Learning with Python and Scikit-Learn – Full Course](https://www.youtube.com/watch?v=hDKCxebp88A), freeCodeCamp.org. Then scikit-learn
- [But what is a neural network? - Deep learning chapter 1](https://www.youtube.com/watch?v=aircAruvnKk), 3Blue1Brown. What a neural network is, in pictures
- [PyTorch for Deep Learning & Machine Learning – Full Course](https://www.youtube.com/watch?v=V_xro1bcAuA), freeCodeCamp.org. Then PyTorch

## Repositories to learn from

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [microsoft/ML-For-Beginners](https://github.com/microsoft/ML-For-Beginners) | A full beginner course | 93k | 2026-12-23 |
| [ageron/handson-ml3](https://github.com/ageron/handson-ml3) | Notebooks for a well known book | 15k | 2026-10-06 |
| [josephmisiti/awesome-machine-learning](https://github.com/josephmisiti/awesome-machine-learning) | A long list, for looking things up | 75k | 2026-12-22 |
| [d2l-ai/d2l-en](https://github.com/d2l-ai/d2l-en) | The source of the free book | 30k | 2024-08-18 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 1958 | Frank Rosenblatt describes the perceptron in a paper | [wikipedia.org](https://en.wikipedia.org/wiki/Perceptron) |
| 1959 | Arthur Samuel's work gives machine learning its name | [wikipedia.org](https://en.wikipedia.org/wiki/Machine_learning) |
| 1986 | A Nature paper shows how back propagation trains networks | [wikipedia.org](https://en.wikipedia.org/wiki/Backpropagation) |
| 2007 | scikit-learn begins as a Google Summer of Code project | [wikipedia.org](https://en.wikipedia.org/wiki/Scikit-learn) |
| 2012 | AlexNet, a deep network for images | [wikipedia.org](https://en.wikipedia.org/wiki/AlexNet) |
| 2016 | PyTorch is released | [wikipedia.org](https://en.wikipedia.org/wiki/PyTorch) |
| 2017 | The transformer paper | [arxiv.org](https://arxiv.org/abs/1706.03762) |

## How it is adapting to AI

What the numbers say:

- 48% of developers trust AI when the answer is easy to check. A model score is not easy to check ([source](https://survey.stackoverflow.co/2026/ai)).

Our view:

- **AI helps with:** plotting, cleaning code, explaining an error, writing the boring half of a notebook.
- **Still your job:** asking whether the test is fair. A model that has seen the answers scores very well and knows nothing.

## Official sources

- [scikit-learn user guide](https://scikit-learn.org/stable/user_guide.html)
- [PyTorch tutorials](https://docs.pytorch.org/tutorials/)

## roadmap.sh

Follow the full roadmap there. Our own version is in the [curriculum](../curriculum/machine-learning.md).

[machine-learning](https://roadmap.sh/machine-learning), [mlops](https://roadmap.sh/mlops), [ai-data-scientist](https://roadmap.sh/ai-data-scientist), [python](https://roadmap.sh/python)

† The site blocks automated checks, so open this link by hand before publishing.
