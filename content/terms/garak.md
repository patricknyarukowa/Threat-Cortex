---
description: An open-source scanner that probes LLMs for a wide range of vulnerabilities.
section: ai-redteam
references:
  - name: garak (NVIDIA)
    url: https://github.com/NVIDIA/garak
---

garak is an open-source scanner for probing [large language models](./Large%20language%20model.md) for a wide range of weaknesses — [prompt injection](./Prompt%20injection.md), [jailbreaks](./Jailbreak.md), data leakage and more — so teams can test models systematically rather than by hand.

**How it works.** garak runs "probes": small programs that each try a particular attack or check a particular behaviour against a model. Results are scored and reported, so a scan produces a repeatable picture of a model's weaknesses. It is part of the same tool family as [PyRIT](./PyRIT.md), but with a focus on running large batches of predefined probes quickly and producing structured output.

**What it looks like in practice.** A team runs garak against a new model version and gets a report showing which probe categories triggered failures. The same scan can be re-run after a fix to confirm the change closed the gap — which makes it a practical form of [evaluations](./Evaluations%20%28evals%29.md) for security.

**What to do about it.** Use garak as the automated baseline of an [AI red teaming](./AI%20red%20teaming.md) effort: it covers a lot of ground fast, but it is not a substitute for human, adversarial thinking. Run it only against models you are authorised to test, under your usual [rules of engagement](./Rules%20of%20engagement.md).

_Usage:_
- **Pentester:** "garak flagged the model as vulnerable to a jailbreak family, which gave us a starting point for manual probing."
- **Client:** "So the scanner finds the obvious weaknesses, and then a human goes deeper?"
