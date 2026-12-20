---
description: The developer-written instructions that set an LLM's behaviour before any user input arrives.
section: ai-foundations
---

A system prompt is the set of instructions a developer writes to define how a [large language model](./Large%20language%20model.md) should behave — its role, tone, rules and boundaries — before any user content is added.

**How it works.** The system prompt is normally placed ahead of the user's message in the model's [context window](./Context%20window.md). The model treats it as standing instructions. In practice, though, it is just more text in the same window, which means the model has no hard, privileged way to separate "the rules" from "the input". That gap is the root of [prompt injection](./Prompt%20injection.md): an attacker who gets conflicting instructions into the window can compete with, and often override, the system prompt.

**What it looks like in practice.** A well-written system prompt keeps a support bot on-script. A badly written one leaks. Developers sometimes put secrets, database schemas, or internal policy into system prompts, and attackers specifically target those prompts to extract them — a tactic that shows up as "system prompt leakage" in AI attack taxonomies.

**What to do about it.** Treat the system prompt as instructions, not as a security control. Keep it minimal, keep secrets out of it, and assume it can be read or overridden. Any real restriction — what tools the model may call, what data it may see — belongs in the surrounding application, not in the prompt text.

_Usage:_
- **Pentester:** "The model's system prompt still contained the vendor's internal ticket categories."
- **Client:** "So we should assume that prompt is public and move the real controls into code?"
