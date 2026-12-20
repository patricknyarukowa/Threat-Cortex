---
description: Passing model output to downstream systems without validation, so hostile content becomes a real effect.
section: ai-attacks
references:
  - name: "OWASP LLM05: Improper Output Handling"
    url: https://owasp.org/www-project-top-10-for-large-language-model-applications/
---

Insecure output handling is the failure to validate a [large language model](./Large%20language%20model.md)'s output before passing it to another system, so hostile or unexpected content becomes a real effect downstream.

**How it works.** A model's output is just data, but applications often treat it as trusted: rendering it as HTML, using it in a database query, or executing it as code. When that output is attacker-influenced — through [prompt injection](./Prompt%20injection.md) or simply a confident mistake — the result is the same class of problem as classic [injection](./Injection.md) on the web: untrusted data meeting an interpreter.

**What it looks like in practice.** An assistant writes a summary that is stored and later rendered without escaping, or produces SQL that is pasted into a query, or returns a link that is auto-fetched. The model did not "attack" anything; the surrounding code trusted it too much. The symptom is a downstream system misbehaving on output that no human reviewed.

**What to do about it.** Treat every model output as untrusted input. Validate, escape and type-check it at the boundary to whatever consumes it, and never let raw model output reach a query, a shell, or the browser without that step.

_Usage:_
- **Pentester:** "The model's answer was rendered as HTML on the admin page, so a crafted reply became a stored script."
- **Client:** "So we need to sanitise the model's output like we would any user input?"
