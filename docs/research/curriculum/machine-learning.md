# Machine learning: everything to learn

The full list for the [Machine learning page](../fields/machine-learning.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: Python and data

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| The job | Learn | Know what you are aiming at | what an ML engineer is; ML engineer vs AI engineer; skills and responsibilities |
| Python | Learn | The language of the field | basic syntax; variables and data types; data structures; loops; conditionals; exceptions; functions and builtin functions; object oriented programming |
| Libraries | Learn | Tables, numbers and pictures | Numpy; Pandas; Matplotlib; Seaborn |
| Data sources | Learn | Where data comes from | databases (SQL, No-SQL); internet; APIs; mobile apps; IoT |
| Data formats | Learn | What it looks like when it arrives | CSV; Excel; JSON; Parquet; other formats |

## Ring 2: the maths, and a first model

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Statistics | Learn | Describing data, and guessing beyond it | basic concepts; descriptive statistics; graphs and charts; inferential statistics |
| Probability | Learn | How sure you can be | basics of probability; Bayes theorem; random variables and PDFs; types of distribution |
| Linear algebra | Learn | Learn it when a model needs it | scalars, vectors, tensors; matrices and matrix operations; determinants and inverse; eigenvalues and diagonalization; singular value decomposition |
| Calculus | Later | How models learn from mistakes | derivatives and partial derivatives; chain rule; gradient, Jacobian, Hessian |
| Discrete mathematics | Later | Logic, sets and graphs | the basics |
| Preparing data | Learn | Most of the work | data collection; data cleaning; preprocessing techniques; feature engineering; feature selection; feature scaling and normalization; dimensionality reduction |
| Kinds of machine learning | Learn | Which problem do you have | supervised; unsupervised; semi-supervised; self-supervised; reinforcement |

## Ring 1: models that work

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Scikit-learn | Learn | The whole process in one library | data loading; train and test data; data preparation; model selection; tuning; prediction |
| Classification | Learn | Which group is this | logistic regression; K-Nearest Neighbors (KNN); support vector machines; decision trees; random forest; gradient boosting machines |
| Regression | Learn | What number comes next | linear regression; polynomial regression; Lasso; Ridge; ElasticNet regularization |
| Unsupervised learning | Learn | Structure without labels | clustering: exclusive, overlapping, hierarchical, probabilistic; principal component analysis; autoencoders |
| Model evaluation | Learn | A good score can still be a bad model | why it matters; accuracy; precision; recall; F1-score; ROC-AUC; log loss; confusion matrix; K-fold cross validation; LOOCV |

## Ring 0: deep learning

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Neural network basics | Learn | Small functions, stacked | perceptron and multi-layer perceptrons; forward propagation; back propagation; activation functions; loss functions |
| Libraries | Learn | PyTorch first | PyTorch; TensorFlow; Keras; Scikit-learn |
| Images | Later | Finding shapes in pixels | convolutional neural networks; convolution; pooling; padding; strides; image classification; image and video recognition; image segmentation; recommendation systems |
| Sequences | Later | Text, sound and anything in order | recurrent neural networks; RNN; GRU; LSTM; attention mechanisms; self-attention; multi-head attention; transformers |
| Language | Later | From words to numbers | natural language processing; tokenization; stemming; lemmatization; embeddings; attention models |
| Reinforcement learning | Later | Learning by trying | what it is; Q-learning; deep-Q networks; policy gradient; actor-critic methods |
| Advanced | Later | Once you have trained something useful | autoencoders; generative adversarial networks; explainable AI |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Baselines and leaks | Learn | Beat a simple guess first, honestly | baseline models; data leakage; class imbalance | [scikit-learn.org](https://scikit-learn.org/stable/common_pitfalls.html) | 2 |
| MLOps | Later | Named in 52% of the 2,367 job ads one site counted | experiment tracking; model registry; pipelines; MLflow | [mettlespark.com](https://mettlespark.com/roles/machine-learning-engineer/skill-map) | 0 |
| Serving and drift | Later | A model gets worse while you sleep | serving a model by API; monitoring; drift; retraining | [developers.google.com](https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring) | 0 |
| Time series | Later | When order matters | forecasting; seasonality; testing on later data | [scikit-learn.org](https://scikit-learn.org/stable/modules/cross_validation.html) | 1 |
| Using pre-trained models | Learn | Few people train from zero | transfer learning; fine-tuning; Hugging Face | [huggingface.co](https://huggingface.co/learn/llm-course/chapter1/1) | 0 |
| Fairness and privacy | Learn | Whose mistakes does it make | bias; fairness; personal data | [developers.google.com](https://developers.google.com/machine-learning/crash-course/fairness) | 1 |
| Git and testing | Learn | Notebooks alone don't survive a team | Git; tests; environments | [git-scm.com](https://git-scm.com/book/en/v2) | 3 |

## Where the topics come from

Topic names were checked against the [roadmap.sh machine-learning roadmap](https://roadmap.sh/machine-learning), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
