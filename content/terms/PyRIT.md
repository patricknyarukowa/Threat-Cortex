---
description: Microsoft's open-source framework for automating AI red teaming and security testing.
section: ai-redteam
references:
  - name: PyRIT (Microsoft)
    url: https://github.com/Azure/PyRIT
---

PyRIT is Microsoft's open-source framework for automating [AI red teaming](./AI%20red%20teaming.md) — building and running adversarial tests against [large language models](./Large%20language%20model.md) and the systems around them.

**How it works.** PyRIT provides building blocks for multi-step attacks, scoring, and running many strategies in parallel. Where [garak](./garak.md) leans toward running a catalogue of predefined probes, PyRIT is aimed at composing longer attack sequences — for example, trying a [jailbreak](./Jailbreak.md), then following up on the result — and scoring the outcomes so results can be compared over time.

**What it looks like in practice.** A team scripts a scenario in PyRIT that tries a chain of [prompt injection](./Prompt%20injection.md) techniques against an assistant and records which succeeded and how easily. The output feeds the team's [evaluations](./Evaluations%20%28evals%29.md) and informs what to fix.

**What to do about it.** Use PyRIT to scale the repetitive parts of red teaming, and keep human judgement for the novel parts. As with any offensive tooling, run it only against systems you are authorised to test, within agreed [rules of engagement](./Rules%20of%20engagement.md).

_Usage:_
- **Pentester:** "I scripted a multi-turn attack in PyRIT and let it run a few thousand variations overnight."
- **Client:** "So the framework does the repetition, and your team does the thinking?"
