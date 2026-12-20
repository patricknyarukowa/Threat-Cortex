---
description: Giving a model more permissions, or more freedom to use them, than the task actually needs.
section: ai-attacks
references:
  - name: "OWASP LLM06: Excessive Agency"
    url: https://owasp.org/www-project-top-10-for-large-language-model-applications/
---

Excessive agency is the risk of granting a [large language model](./Large%20language%20model.md)-based system more authority — or more freedom to exercise it — than the task genuinely requires.

**How it works.** An [agent](./Agent.md) is only as dangerous as the tools it can reach. Agency becomes excessive when the model is given broad permissions, when it can invoke high-impact [tool calls](./Tool%20call.md) without confirmation, or when it is left to chain many actions together on its own. The problem compounds with [prompt injection](./Prompt%20injection.md): once an attacker can steer the model, they inherit every privilege the model has been given.

**What it looks like in practice.** A coding assistant that can read files, run commands and commit changes — with no confirmation step — turns one misread instruction into a destructive action. The symptom is a system where a single model decision can already do real damage, with nothing and no one in the loop to catch it.

**What to do about it.** Apply least privilege to model tools, require human confirmation for irreversible actions, and scope each tool to exactly what it needs. The control belongs in the surrounding application and permissions, not in the [system prompt](./System%20prompt.md).

_Usage:_
- **Pentester:** "The assistant could call 'delete_project' directly, and no one was asked to confirm."
- **Client:** "So we should have made the model ask, or just never handed it that tool?"
