---
description: A system that uses an LLM to plan and take actions, often through tools, in order to reach a goal.
section: ai-foundations
---

An agent is a system that pairs a [large language model](./Large%20language%20model.md) with the ability to act — typically by calling tools — and loops the results back so the model can decide the next step toward a goal.

**How it works.** A plain model can only produce text. An agent adds a control loop: the model proposes a [tool call](./Tool%20call.md), the application executes it, the result is fed back into the [context window](./Context%20window.md), and the model proposes the next step. This lets an agent browse, run code, query databases or send messages — not just talk about doing so.

**What it looks like in practice.** The moment a model can act, its mistakes stop being just wrong text and start being actions: a misread instruction can become a deleted record or a sent email. That is why agentic systems carry the risk the OWASP LLM taxonomy calls [excessive agency](./Excessive%20agency.md) — granting a model more power, or more freedom to use it, than the task requires.

**What to do about it.** Give an agent the least authority needed, constrain every tool with allowlists and permissions, and require confirmation for irreversible actions. From a testing standpoint, an agent expands the attack surface: any input that can reach the model may now reach the tools it controls.

_Usage:_
- **Pentester:** "This support agent can read tickets and post replies, so a prompt that tricks the model can touch real customer data."
- **Client:** "So we need to gate the tools themselves, not just trust the model's instructions?"
