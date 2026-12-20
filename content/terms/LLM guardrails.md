---
description: Controls layered around an LLM to detect and block harmful inputs or outputs.
section: ai-redteam
---

LLM guardrails are the controls layered around a [large language model](./Large%20language%20model.md) to catch and block harmful inputs, unsafe outputs, or actions that should not happen — a defence that sits outside the model's own judgement.

**How it works.** A guardrail can be an input filter that screens prompts before the model sees them, an output filter that checks the model's response before it reaches the user, or a policy layer that decides whether a proposed [tool call](./Tool%20call.md) is allowed. Because a model's safety training can be worked around by a [jailbreak](./Jailbreak.md), guardrails provide an independent check the attacker has to defeat as well.

**What it looks like in practice.** A [prompt injection](./Prompt%20injection.md) attempt reaches the model, but the output guardrail recognises the response as out-of-policy and refuses it. Or a model asks to call a restricted tool, and the policy layer blocks the call. The defence shows up as layers, not as a single fix.

**What to do about it.** Do not rely on the model to police itself. Combine input filtering, output filtering and tool permissions, and measure how well the guardrails actually work using [evaluations](./Evaluations%20%28evals%29.md) and [AI red teaming](./AI%20red%20teaming.md). A guardrail that has never been tested is a hope, not a control.

_Usage:_
- **Pentester:** "The jailbreak got past the model, but the output filter caught the disallowed content on the way out."
- **Client:** "So the guardrail is the second line, after the model's own rules fail?"
