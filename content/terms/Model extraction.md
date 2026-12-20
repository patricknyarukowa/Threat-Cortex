---
description: Reconstructing a model's behaviour or parameters through repeated queries, effectively copying it.
section: ai-attacks
references:
  - name: "NIST AI 100-2 E2023: Adversarial Machine Learning"
    url: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2023.pdf
---

Model extraction is the attack of reconstructing a [large language model](./Large%20language%20model.md)'s behaviour — or, more ambitiously, its parameters — by querying it many times and studying the outputs.

**How it works.** A model is valuable partly because of the work that went into training it. An attacker queries the target model and trains a smaller substitute model on the question–answer pairs it produces. The substitute mimics the original's capabilities. In the stronger form, the attacker tries to recover the actual weights, which is harder but possible under certain assumptions. Both cost the victim: the intellectual property is duplicated, and once copied, the model can be tested offline for weaknesses or resold.

**What it looks like in practice.** A service notices unusual query volume — many varied, systematic questions — not from real users but from what looks like a training run. There is no single obvious break-in; the theft is spread across thousands of ordinary-looking requests.

**What to do about it.** Treat the model's outputs as the asset they are: rate-limit and monitor queries, detect systematic probing, and consider watermarking or limiting what sensitive capabilities are exposed behind a public interface. This is part of the wider [AI supply chain risk](./AI%20supply%20chain%20risk.md) discussion.

_Usage:_
- **Pentester:** "Someone has been hitting the public endpoint with a grid of queries — it looks like a distillation run."
- **Client:** "So even without stealing the files, someone can rebuild a copy of the model?"
