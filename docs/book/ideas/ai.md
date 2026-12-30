# What AI is, and where it came from

Seventy years of large promises, two long winters, and some things that work.

Last checked: 2026-12-30

You need no programming for most of this. The program needs the Python lessons up to regular expressions, and you can skip it.

In 1966 Joseph Weizenbaum finished a program called ELIZA. You typed, and it answered like a psychotherapist. It looked for a few patterns and turned your own sentence round. Some people believed that somebody was listening ([source](https://www.computerhistory.org/timeline/ai-robotics/)).

Here is a small one of our own, with the same trick.

```python run
import re

patterns = [
    (r"i am (.*)", "How long have you been {}?"),
    (r"i need (.*)", "What would change if you had {}?"),
    (r".*\bmy (\w+).*", "Tell me more about your {}."),
    (r".*", "I see. Please go on."),
]
turn = {"my": "your", "me": "you", "i": "you", "am": "are"}

def answer(sentence):
    text = sentence.lower().strip(".!?")
    for pattern, reply in patterns:
        found = re.fullmatch(pattern, text)
        if found:
            words = found[1].split() if found.groups() else []
            return reply.format(" ".join(turn.get(w, w) for w in words))

for line in ("I am tired of my job.", "My boss never listens.",
             "I need a holiday.", "It rained."):
    print("You: ", line)
    print("ELI: ", answer(line))
```

```output
You:  I am tired of my job.
ELI:  How long have you been tired of your job?
You:  My boss never listens.
ELI:  Tell me more about your boss.
You:  I need a holiday.
ELI:  What would change if you had a holiday?
You:  It rained.
ELI:  I see. Please go on.
```

Four patterns and a dictionary with four words. Read the answers again and notice how much of the understanding you brought yourself. Keep that in mind whenever a program talks to you nicely.

## What the word means

**Artificial intelligence** is a name for making machines do things that would seem to need a mind. It isn’t one method, and its border moves. Finding the way on a map was AI once. Now it’s an app.

Three words are often mixed up. They are circles inside each other.

| Word | What it covers | Example |
| --- | --- | --- |
| Artificial intelligence | Every way of getting there | A chess program made of rules |
| Machine learning | The program finds the rules in examples | A spam filter |
| Deep learning | Machine learning with large neural networks | Face recognition, translation, chatbots |

**Generative AI** makes text, pictures or sound, where older systems mostly chose an answer from a list. A **large language model**, or LLM, is the kind that makes text.

## The question

In 1950 Alan Turing asked: can machines think? He found the question too vague to answer, so he replaced it by a game. Somebody writes messages to a person and to a machine without seeing them. If they can’t tell which is which, what exactly is the difference you’re insisting on ([source](https://academic.oup.com/mind/article/LIX/236/433/986238))?

People have complained about that game ever since. A program can pass by being evasive or funny, and ELIZA showed how low the bar can be on a bad day.

## Promises and winters

The name came from a request for money. In 1955 John McCarthy, Marvin Minsky, Nathaniel Rochester and Claude Shannon asked for a summer at Dartmouth College with ten people. Machines would learn to use language and solve problems, and the four thought that a well-chosen group could make a significant advance on one or more of these in a summer ([source](http://www-formal.stanford.edu/jmc/history/dartmouth/dartmouth.html)).

It took longer.

In 1958 Frank Rosenblatt described the perceptron, a machine that learned from examples. His article promised something “capable of perceiving, recognizing, and identifying its surroundings without any human training or control” ([source](https://archive.org/stream/sim_research-trends_summer-1958_6_2/sim_research-trends_summer-1958_6_2_djvu.txt)). You’ll build a perceptron in two chapters. It can do much less than that.

Others wrote rules: *if* the patient has a fever *and* a rash, *then* ask about travel. This works in a small world, and it breaks at the edges, because nobody can write down everything that a five-year-old knows.

In 1973 the mathematician James Lighthill reviewed the field for the British government ([source](http://www.chilton-computing.org.uk/inf/literature/reports/lighthill_report/preface.htm)). He was not impressed, and support for the research in Britain shrank ([source](https://publications.parliament.uk/pa/ld201719/ldselect/ldai/100/10018.htm)). Periods like that are called **AI winters**. A colder one came at the end of the 1980s, when companies stopped buying the rule-based systems and the special machines they ran on ([source](https://spectrum.ieee.org/history-of-ai)). Historians don’t agree on how bad the first one was.

## Learning wins

| Year | What happened |
| --- | --- |
| 1986 | Rumelhart, Hinton and Williams show how a network with several layers can learn ([source](https://www.nature.com/articles/323533a0)) |
| 1997 | IBM’s Deep Blue beats the world chess champion, by looking at 200 million positions a second ([source](https://www.computerhistory.org/timeline/ai-robotics/)) |
| 2012 | AlexNet, a neural network, wins a contest in recognising photos, and most of the field changes direction ([source](https://computerhistory.org/wp-content/uploads/2025/01/LLM-timeline.pdf)) |
| 2016 | AlphaGo beats Lee Sedol 4 to 1 at Go ([source](https://deepmind.google/technologies/alphago)) |
| 2017 | Google researchers publish the transformer, the design behind today’s language models ([source](https://arxiv.org/abs/1706.03762)) |
| 2020 | GPT-3, with 175 billion adjustable numbers, does tasks from a few examples ([source](https://arxiv.org/abs/2005.14165)) |
| 2022 | OpenAI opens ChatGPT to everybody on 30 November ([source](https://openai.com/index/chatgpt/)) |

Deep Blue and AlphaGo look like the same story, and the difference between them is the story. Deep Blue calculated ahead, with knowledge of chess that people had put in. Go has too many positions for that. AlphaGo used neural networks that had learned which moves look good.

What had changed by 2012? The mathematics was from the eighties. The new things were examples, 1.2 million labelled photos in that contest, and graphics chips made for games, which happen to be very good at the multiplying that a network needs ([source](https://proceedings.neurips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf)).

## What it can’t promise

Every system in that table learned from examples or followed rules, and each has the weaknesses of its method.

- **It repeats its examples.** If a company hired mostly men for twenty years, a program that learns from those decisions learns to hire men. Nobody has to intend it.
- **It doesn’t know when it’s lost.** Show an animal recogniser a picture of a chair, and you’ll hear which animal it is.
- **It’s confident either way.** The tone of an answer tells you nothing about whether it is true.
- **It’s hard to question.** With rules you can point at the line that made the decision. With billions of numbers you can’t.

So ask, for any system you use or build: who is hurt when it’s wrong, how would they notice, and whom can they talk to?

### Practice

1. **Sort.** AI by rules, by learning, or no AI at all? a) A thermostat that turns the heating on below 19 degrees. b) A mail filter that improves when you press “This is spam”. c) A pocket calculator. d) A game opponent that always runs away when it has less than 20 per cent health.
2. **Change.** Teach our ELI to react to sentences that start with “Because”. Where in the list must the new pattern stand, and why?
3. **Break.** Find a sentence that makes ELI’s answer obviously silly. Which part of the program causes it?
4. **Think.** A bank’s program refuses loans. It was trained on twenty years of the bank’s decisions. The bank removed the column with the customer’s sex. Is that enough?

## Answers

1. a) Rules, and so simple that few people would use the word. b) Learning: its behaviour comes from your examples. c) No AI. It does what it’s told, and nobody is impressed any more. In 1950 they might have been. d) Rules. Many opponents in games are built like that, and they’re more fun than a perfect one.

2. Anywhere before the last one. `r".*"` matches every sentence, so nothing below it is ever reached. A good line is `(r"because (.*)", "Is that the real reason?")`.

3. “I am my sister” gives “How long have you been your sister?”, which is silly but at least grammatical. “My dog died and I dropped my phone” gives “Tell me more about your phone.” The `.*` at the start of the third pattern takes as much as it can, so the *last* `my` wins. A person would have asked about the dog. The program doesn’t know that a dog is worth more than a phone, because it doesn’t know anything about either.

4. No. Other columns can give the same information away: a job, an employer, a gap of a year in the career. The program will find them if they help to predict the old decisions. You have to look at the results for each group, and compare who gets refused.
