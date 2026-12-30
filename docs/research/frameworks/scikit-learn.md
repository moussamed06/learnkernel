# scikit-learn

Teach a computer to make predictions from tables of data.

Last checked: 2026-12-29

## What it is

scikit-learn is a Python library for classic machine learning. You give it examples with their answers, it learns a pattern, and then it guesses the answer for new examples. Almost every model works the same way: fit to learn, predict to guess.

**Good for:** Predicting a number or a category from table data, such as prices, spam or customers who may leave. It is also a calm place to learn how to test whether a model is any good.

**Not for:** For images, sound, text generation or your own neural networks, pick PyTorch. If you only need to filter or add up a table, pandas is enough.

**Before you start:** Know basic Python, including lists and functions, and be happy with simple maths like averages.

## The same small program

```python
from sklearn.tree import DecisionTreeClassifier

names = ["tea", "cake", "bread"]
prices = [[2], [4], [3]]
cheap = [row[0] <= 3 for row in prices]

model = DecisionTreeClassifier()
model.fit(prices, cheap)

for name, guess in zip(names, model.predict(prices)):
    if guess:
        print(name)
```

```output
tea
bread
```

We write the rule only to label the examples; the model learns it in fit and applies it in predict, though real projects use far more data and test on new rows.

Tested: yes, as a plain script with scikit-learn 1.10.0 on Python 3.13

## Path

### Ring 3: Make your first prediction

Project: Teach a model to name iris flowers from their measurements

| Stop | Verdict | Why |
| --- | --- | --- |
| [Installing scikit-learn](https://scikit-learn.org/stable/install.html) | Learn | Set it up in its own environment |
| [Fit and predict](https://scikit-learn.org/stable/getting_started.html) | Learn | The two steps behind almost every model |
| [Example datasets](https://scikit-learn.org/stable/datasets/toy_dataset.html) | Learn | Practise on small tables that come included |
| [Training and test data](https://scikit-learn.org/stable/modules/cross_validation.html) | Learn | Judge a model on data it never saw |

### Ring 2: Learn the basic models

Project: Guess house prices and check how far off you are

| Stop | Verdict | Why |
| --- | --- | --- |
| [Decision trees](https://scikit-learn.org/stable/modules/tree.html) | Learn | Models you can read like yes or no questions |
| [Linear models](https://scikit-learn.org/stable/modules/linear_model.html) | Learn | The simple baseline to try first |
| [Preparing data](https://scikit-learn.org/stable/modules/preprocessing.html) | Learn | Scale numbers and turn words into numbers |
| [Measuring results](https://scikit-learn.org/stable/modules/model_evaluation.html) | Learn | Accuracy alone can fool you |

### Ring 1: Build something real

Project: One pipeline that cleans a messy table and predicts, tested fairly

| Stop | Verdict | Why |
| --- | --- | --- |
| [Pipelines and mixed columns](https://scikit-learn.org/stable/modules/compose.html) | Learn | Keep cleaning and model together as one |
| [Missing values](https://scikit-learn.org/stable/modules/impute.html) | Learn | Real tables have holes |
| [Data leakage](https://scikit-learn.org/stable/common_pitfalls.html) | Learn | The mistake that makes bad models look great |
| [Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) | Learn | A steadier score than one lucky split |
| [Tuning settings](https://scikit-learn.org/stable/modules/grid_search.html) | Learn | Search for better settings without guessing |

### Ring 0: Get ready for work

Project: A saved model with a short honest report on where it fails

| Stop | Verdict | Why |
| --- | --- | --- |
| [Random forests and boosting](https://scikit-learn.org/stable/modules/ensemble.html) | Learn | Stronger models used often on table data |
| [Saving models safely](https://scikit-learn.org/stable/model_persistence.html) | Learn | Loading a stranger's model file can run code |
| [Explaining a model](https://scikit-learn.org/stable/modules/permutation_importance.html) | Learn | See which columns the model relies on |
| [Choosing the decision threshold](https://scikit-learn.org/stable/modules/classification_threshold.html) | Later | Useful when one mistake costs more |

## What AI gets wrong

- AI may scale or clean all your data before splitting it, which leaks the test data. Ask for the split first and a Pipeline ([source](https://scikit-learn.org/stable/common_pitfalls.html)).
- AI may write LogisticRegression(penalty=...), which was deprecated in 1.8 and fails in 1.10. Ask for l1_ratio and C for version 1.10 ([source](https://scikit-learn.org/stable/whats_new/v1.8.html)).
- AI may write OneHotEncoder(sparse=False), an old name. Ask for sparse_output=False ([source](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OneHotEncoder.html)).

Ask today: show me how my test data could leak into training in this code, and let me try to fix it first.

## How much it is used

- In the Python Developers Survey 2024, 68% of those who train or use machine learning models used scikit-learn. ([source](https://lp.jetbrains.com/python-developers-survey-2024/))
- Probabl, a company that helps look after it, reports over 200 million downloads a month. ([source](https://www.probabl.ai/))

## Free courses

- [Machine learning in Python with scikit-learn, Inria](https://inria.github.io/scikit-learn-mooc/). Made with scikit-learn developers, with exercises
- [Intro to Machine Learning, Kaggle Learn](https://www.kaggle.com/learn/intro-to-machine-learning). Short lessons you run in the browser
- [Machine Learning Crash Course, Google](https://developers.google.com/machine-learning/crash-course). Clear ideas with visuals, not about scikit-learn

## Paid courses

| Course | Why | Price | Price source |
| --- | --- | --- | --- |
| [Machine Learning and Data Science Bootcamp, Zero To Mastery](https://zerotomastery.io/courses/machine-learning-and-data-science-bootcamp/) | Long guided course with projects, also covers TensorFlow | $25/month membership or $499 once | [zerotomastery.io](https://zerotomastery.io/courses/machine-learning-and-data-science-bootcamp/) |
| [Machine Learning in Python path, Dataquest](https://www.dataquest.io/path/machine-learning-in-python/) | Practice in the browser, step by step | from $33.25/month | [dataquest.io](https://www.dataquest.io/plans/) |

## Books

- [An Introduction to Statistical Learning with Python, James and others](https://www.statlearning.com/). Explains why the models work. Free
- [Python Data Science Handbook, Jake VanderPlas](https://jakevdp.github.io/PythonDataScienceHandbook/). Friendly chapter on scikit-learn, free online. Free
- [Hands-On Machine Learning with Scikit-Learn and PyTorch, Aurélien Géron](https://www.oreilly.com/library/view/hands-on-machine-learning/9798341607972/) †. Large practical book with projects. Paid

## YouTube

- [Simple Machine Learning Code Tutorial for Beginners with Sklearn Scikit-Learn](https://www.youtube.com/watch?v=-IvNzmrcyUM), Python Simplified. Gentle first model in under half an hour
- [Python Machine Learning for Dummies: Scikit-Learn Tutorial for Beginners](https://www.youtube.com/watch?v=SW0YGA9d8y8), Code with Josh. Plain walk through for complete beginners
- [Scikit-Learn Full Crash Course - Python Machine Learning](https://www.youtube.com/watch?v=SIEaLBXr0rk), NeuralNine. One sitting tour of the main tools
- [Machine Learning with Python and Scikit-Learn – Full Course](https://www.youtube.com/watch?v=hDKCxebp88A), freeCodeCamp.org. Very long course for going deeper later

## Repositories

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [INRIA/scikit-learn-mooc](https://github.com/INRIA/scikit-learn-mooc) | Notebooks and exercises from the course | 1.5k | 2026-12-19 |
| [ageron/handson-mlp](https://github.com/ageron/handson-mlp) | Book notebooks using scikit-learn and PyTorch | 2.3k | 2026-10-03 |
| [jakevdp/PythonDataScienceHandbook](https://github.com/jakevdp/PythonDataScienceHandbook) | Free book as notebooks, some parts older | 51k | 2024-06-26 |
| [intro-stat-learning/ISLP_labs](https://github.com/intro-stat-learning/ISLP_labs) | Python labs for the statistics book | 1.5k | 2026-10-26 |

## Frameworks and libraries

| Repository | Why | Stars | Last push |
| --- | --- | --- | --- |
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | The library itself | 69k | 2026-12-28 |
| [numpy/numpy](https://github.com/numpy/numpy) | The number arrays underneath it all | 34k | 2026-12-29 |
| [pandas-dev/pandas](https://github.com/pandas-dev/pandas) | Load and clean tables before learning | 51k | 2026-12-29 |
| [matplotlib/matplotlib](https://github.com/matplotlib/matplotlib) | Draw your data and your results | 24k | 2026-12-28 |
| [skrub-data/skrub](https://github.com/skrub-data/skrub) | Helps prepare messy tables for models | 1.7k | 2026-12-28 |
| [optuna/optuna](https://github.com/optuna/optuna) | Searches for better model settings | 15k | 2026-12-11 |

## History

| Year | What happened | Source |
| --- | --- | --- |
| 2007 | The project starts as a Google Summer of Code project | [scikit-learn.org](https://scikit-learn.org/stable/about.html) |
| 2010 | The first public release comes out | [scikit-learn.org](https://scikit-learn.org/stable/about.html) |
| 2011 | The team describes the library in a research journal | [jmlr.org](https://www.jmlr.org/papers/v12/pedregosa11a.html) |
| 2021 | Version 1.0 is released | [scikit-learn.org](https://scikit-learn.org/stable/whats_new/v1.0.html) |
| 2022 | Version 1.2 is released | [scikit-learn.org](https://scikit-learn.org/stable/whats_new/v1.2.html) |
| 2025 | Version 1.8 is released and deprecates an old logistic regression setting | [scikit-learn.org](https://scikit-learn.org/stable/whats_new/v1.8.html) |
| 2026 | Version 1.10 is released | [scikit-learn.org](https://scikit-learn.org/stable/whats_new/v1.10.html) |

## Official sources

- [User Guide](https://scikit-learn.org/stable/user_guide.html). Every tool explained with examples
- [API Reference](https://scikit-learn.org/stable/api/index.html). Exact settings for each class
- [Getting Started](https://scikit-learn.org/stable/getting_started.html). The main ideas on one page
- [Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html). Mistakes to avoid, from the makers
- [Release History](https://scikit-learn.org/stable/whats_new.html). What changed in each version

† The site blocks automated checks, so open this link by hand before publishing.
