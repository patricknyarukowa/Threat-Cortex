---
description: A chunk of text — a word, part of a word, or punctuation — that an LLM reads and generates one at a time.
section: ai-foundations
---

A token is the basic unit of text a [large language model](./Large%20language%20model.md) reads and writes: roughly a word, a piece of a word, or a punctuation mark.

**How it works.** Before a model sees text, a tokenizer splits it into a fixed vocabulary of tokens. The model then works one token at a time — it predicts the most likely next token, appends it, and repeats. Because tokens are not the same as words, a sentence like "the tokenizer splits 'unbelievable' into three parts" can take more tokens than its word count suggests.

**What it looks like in practice.** Tokens show up in two practical ways. First, every model has a [context window](./Context%20window.md) measured in tokens, so a longer prompt or document leaves less room for the model's own response. Second, most model APIs bill by token, so a verbose prompt costs more and a very long one can be cut off.

**What to do about it.** Think in tokens when you budget a prompt or a retrieval result, not in words. Keep prompts tight enough to leave room for the answer, and check a model's token limit before feeding it a large document. When a model's output gets truncated or an API returns an error about length, the first thing to suspect is running out of tokens.

_Usage:_
- **Pentester:** "The tool output got cut off mid-response because the prompt plus context filled the whole context window."
- **Client:** "So 'long enough' is a token budget, not a word count?"
