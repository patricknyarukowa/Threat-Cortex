---
description: Systematically measuring an LLM's behaviour against a set of tests or benchmarks.
section: ai-redteam
references:
  - name: Stanford HELM
    url: https://crfm.stanford.edu/helm/
---

Evaluations, or evals, are the systematic measurement of a [large language model](./Large%20language%20model.md)'s behaviour against a set of tests — how accurate, safe or robust it is — rather than a human impression of it.

**How it works.** An eval is a dataset of inputs plus expected or graded outputs, run against the model to produce a score. Evals can test capability (does it answer correctly?), safety (does it refuse harmful requests?), or robustness (does it resist [prompt injection](./Prompt%20injection.md)?). They are repeatable, which is what makes them useful: a change to the model or the [system prompt](./System%20prompt.md) can be checked against the same evals to see whether anything regressed.

**What it looks like in practice.** A team ships a new model version, runs the safety eval suite, and sees that refusal rate dropped — the change made the model easier to [jailbreak](./Jailbreak.md). Without evals, that regression ships unnoticed. This is why evals are the backbone of [AI red teaming](./AI%20red%20teaming.md) and [LLM guardrails](./LLM%20guardrails.md).

**What to do about it.** Treat evals as a continuous process, not a one-off. Build a suite that covers the behaviours that matter for your use case, and run it before every release. Tools such as [garak](./garak.md) and [PyRIT](./PyRIT.md) package many of these tests.

_Usage:_
- **Pentester:** "The new model refused 12% fewer unsafe requests — we caught that regression from the eval suite."
- **Client:** "So evals are our canary before a weaker model reaches production?"
