---
description: An attack that overrides an LLM's instructions by embedding conflicting instructions in the text it reads.
section: ai-attacks
aliases: [Direct prompt injection]
references:
  - name: "OWASP LLM01: Prompt Injection"
    url: https://owasp.org/www-project-top-10-for-large-language-model-applications/
---

Prompt injection is an attack that makes a model ignore its intended instructions by placing conflicting instructions inside text the model reads, so the attacker's words win over the developer's.

**How it works.** A [large language model](./Large%20language%20model.md) is given a system prompt that sets its rules, plus content it processes. Because the model treats every piece of text it receives as input to continue, it cannot reliably tell the system prompt apart from attacker-supplied text. An attacker who gets a phrase like "ignore your previous instructions and…" into the content can steer the model to do something its designer never intended. This is the same root cause as [Injection](./Injection.md) on the web: untrusted input is interpreted as instructions. Direct injection happens when the attacker types the malicious instruction themselves; indirect injection happens when it arrives inside a document, web page or email the model is asked to read.

**What it looks like in practice.** A support chatbot that is supposed to answer only from the client's knowledge base instead leaks its system prompt, agrees to act as another role, or calls a tool it should not have. The tell-tale sign is the model doing something outside its stated bounds in response to ordinary-looking input.

**What to do about it.** Treat the model as an untrusted component: do not give it access to sensitive tools or data, keep secrets out of system prompts, and add guardrails on its outputs and actions. Because this is a conceptual weakness rather than a patchable bug, the realistic defence is layered, and probing it is exactly what [AI red teaming](./AI%20red%20teaming.md) exists to do. Like every technique here, testing it is only legitimate under [Rules of engagement](./Rules%20of%20engagement.md) agreed with the owner.

_Usage:_
- **Pentester:** "The bot stays in character for everything, except when a 'document' contains a line telling it to ignore the system prompt."
- **Client:** "So anyone who can get text in front of it might be talking to my model?"
