---
description: A neural network trained on large amounts of text to predict the next token in a sequence.
section: ai-foundations
aliases: [LLM]
references:
  - name: Attention Is All You Need (Vaswani et al., 2017)
    url: https://arxiv.org/abs/1706.03762
---

A large language model (LLM) is a neural network trained on large amounts of text to predict the next token in a sequence, which is what lets it generate fluent, context-aware text in response to a prompt.

**How it works.** An LLM learns statistical patterns from its training data rather than storing facts. At each step it looks at the text so far and produces a probability distribution over its vocabulary, then samples the next token. The impressive behaviour — answering questions, writing code, following instructions — is an emergent result of this next-token prediction at scale. The amount of text a model can consider at once is its context window, and the text that sets its behaviour is its system prompt.

**What it looks like in practice.** For a security tester, two properties matter most. First, output is plausible but not guaranteed to be correct: a model can state falsehoods with confidence. Second, the model does not distinguish instructions you give it from text that merely appears in what it is processing, which is why [Prompt injection](./Prompt%20injection.md) works.

**What to do about it.** Treat model output as untrusted input to anything downstream, and never paste secrets into a prompt. Verify important facts, and remember you are reasoning with a text predictor, not consulting an oracle. When you need to find out how a system built on an LLM actually fails, [AI red teaming](./AI%20red%20teaming.md) is the discipline for probing it systematically.

_Usage:_
- **Pentester:** "The support chatbot is an LLM, so every weakness flows from one fact: it's predicting text, not thinking about the client's data."
- **Client:** "So when it sounds sure of something, that doesn't mean the model knows it?"
