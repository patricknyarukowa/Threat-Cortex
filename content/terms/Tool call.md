---
description: A request an LLM makes to an external function or service, and the result it receives back.
section: ai-foundations
---

A tool call is the mechanism by which a [large language model](./Large%20language%20model.md) asks the surrounding application to do something outside the model — run a function, query a database, call an API — and receives the result.

**How it works.** The model does not execute code itself. It emits a structured request naming a tool and its arguments, the application validates and runs the tool, and the output is returned to the model in the same [context window](./Context%20window.md) as more text to reason over. An [agent](./Agent.md) is essentially a loop of tool calls plus decisions.

**What it looks like in practice.** Tool calls are where a language model's output becomes a real effect, so they are the highest-value target in an AI system. An attacker who can steer the model — through [prompt injection](./Prompt%20injection.md) or a [jailbreak](./Jailbreak.md) — is really aiming at the tools behind it. A model that can call a "send" function without confirmation can be induced to send something the developer never intended.

**What to do about it.** Design tools defensively: validate and type-check arguments, restrict what each tool can reach, and never expose a tool that combines high impact with no confirmation. A standard such as the [Model Context Protocol](./Model%20Context%20Protocol%20%28MCP%29.md) defines how models and tools are wired together, but the security boundary still has to be built around each tool.

_Usage:_
- **Pentester:** "The model could call 'lookup_balance' but the wrapper forgot to check which account was allowed."
- **Client:** "So the danger isn't the model writing code — it's the functions we let it reach?"
