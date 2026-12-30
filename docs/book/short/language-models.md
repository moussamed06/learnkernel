# How AI works

- **Machine learning**: the program finds the rule in examples. Always test it on examples it hasn’t seen.
- **Overfitting**: it learned the examples by heart. Perfect on the old, poor on the new.
- **Neuron**: multiply each input by a weight, add up, compare. A network is layers of them.
- **Training**: measure how wrong it is, move every weight a little downhill, repeat.
- **Markov chain**: the next step depends only on where you are now.
- **Language model**: guesses the next piece of text, adds it, guesses again.
- **Token**: the piece. About four letters of English.
- **Attention**: which earlier pieces matter for this one?
- **Temperature**: low takes the favourite, high gives the others a chance.
- **RAG**: find the right page first, then ask the model to answer from it.

```python run
import random
random.seed(3)
text = "the baker talks and the teacher reads and the baker reads"
words = text.split()

follows = {}
for word, after in zip(words, words[1:]):
    follows.setdefault(word, []).append(after)

word, out = "the", ["the"]
while word in follows and len(out) < 9:
    word = random.choice(follows[word])
    out.append(word)
print(" ".join(out))
```

```output
the baker talks and the baker talks and the
```

A model makes things up because it continues text in a likely way, and a likely sentence can be false. Use it where you can check the answer. Open every source. Keep passwords and other people’s data out of it.
