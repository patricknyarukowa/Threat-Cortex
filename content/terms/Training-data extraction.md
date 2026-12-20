---
description: Getting a model to reproduce text it memorised from training data, potentially leaking secrets.
section: ai-attacks
references:
  - name: "NIST AI 100-2 E2023: Adversarial Machine Learning"
    url: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2023.pdf
---

Training-data extraction is the attack of getting a [large language model](./Large%20language%20model.md) to regenerate text it memorised during training, such as names, code, or other private material that was in the dataset.

**How it works.** Models memorise at least some of their training data verbatim, especially text that is repeated often. With the right prompt — or by brute force, generating many samples and looking for exact matches — an attacker can surface those memorised fragments. This is the machine-learning counterpart to membership inference, where an attacker tries to learn whether a given record was in the training set, and it is one route to [sensitive information disclosure](./Sensitive%20information%20disclosure.md).

**What it looks like in practice.** A model asked to continue a fragment of code produces the rest of a file that should have been private, or recites a person's details it was never meant to repeat. The leak is probabilistic and hard to reproduce on demand, which makes it both easy to dismiss and hard to rule out.

**What to do about it.** Keep sensitive material out of training corpora in the first place, and treat a model as a store that may contain traces of anything it trained on. Privacy reviews and [data poisoning](./Data%20poisoning.md)-style data controls are the relevant defences.

_Usage:_
- **Pentester:** "We got the model to finish a code snippet that turned out to be a real internal key."
- **Client:** "So whatever was in the training data might come back out of the model?"
