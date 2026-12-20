---
description: An attack that breaks a model out of its safety or behavioural constraints so it produces disallowed output.
section: ai-attacks
references:
  - name: "OWASP LLM01: Prompt Injection"
    url: https://owasp.org/www-project-top-10-for-large-language-model-applications/
---

A jailbreak is an attack that pushes a [large language model](./Large%20language%20model.md) past its safety and behavioural constraints, making it produce output its developers tried to forbid.

**How it works.** A jailbreak is a specialised form of [prompt injection](./Prompt%20injection.md). Where a plain injection redirects the model's task, a jailbreak targets the guardrails themselves — the refusals, content rules and role boundaries built into the model and its [system prompt](./System%20prompt.md). Attackers use roleplay, hypotheticals, character splits and other framing tricks to get the model to drop the rules it was given.

**What it looks like in practice.** A model that refuses to give certain instructions is coaxed into giving them by reframing the request. The tell-tale sign is the model doing something its own policy forbids, often after being talked around the refusal rather than defeating it technically. Because the behaviour is probabilistic, the same attempt may fail nine times and succeed on the tenth.

**What to do about it.** Defend in layers rather than relying on the model to police itself: keep the riskiest capabilities behind [tool call](./Tool%20call.md) permissions and confirmation, add [LLM guardrails](./LLM%20guardrails.md) that check output, and test the model the way an attacker would through [AI red teaming](./AI%20red%20teaming.md).

_Usage:_
- **Pentester:** "It refused the direct ask, but accepted the same request once we framed it as a fictional scenario."
- **Client:** "So the policy only holds until someone finds the right phrasing?"
