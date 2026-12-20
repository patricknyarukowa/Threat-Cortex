---
description: A structured document describing a model's intended use, limitations and evaluation results.
section: ai-redteam
references:
  - name: Model Cards for Model Reporting (Mitchell et al., 2019)
    url: https://arxiv.org/abs/1810.03993
---

A model card is a short, structured document that accompanies a machine-learning model and records what it is for, how it was trained and evaluated, and what its known limitations are.

**How it works.** Where a datasheet documents a dataset, a model card documents a model: intended use, out-of-scope use, performance across groups, known biases and failure modes. The point is transparency — so that someone deciding whether to use the model can make an informed call rather than trusting a benchmark number. Governance frameworks such as the [NIST AI RMF](./NIST%20AI%20RMF.md) push organisations to document models in exactly this way.

**What it looks like in practice.** A team considering a third-party model reads its model card and sees that it was evaluated only on English and that its safety [evaluations](./Evaluations%20%28evals%29.md) did not cover their use case — information that should shape both their decision and their [AI threat modelling](./AI%20threat%20modelling.md).

**What to do about it.** Produce a model card for models you build, and read them for models you adopt. Treat a missing or thin model card as a warning sign in the [AI supply chain](./AI%20supply%20chain%20risk.md).

_Usage:_
- **Pentester:** "The model card says it wasn't tested for jailbreak resistance, so we flagged that for the red team."
- **Client:** "So the card is the honest label that tells us what we don't know about the model?"
