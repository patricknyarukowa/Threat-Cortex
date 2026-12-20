---
description: The risk that a third-party model, dataset or component in an AI system is itself untrustworthy.
section: ai-attacks
references:
  - name: "OWASP LLM03: Supply Chain"
    url: https://owasp.org/www-project-top-10-for-large-language-model-applications/
---

AI supply chain risk is the risk that some component an AI system depends on — a downloaded model, a dataset, a library, or a connector — is itself malicious or compromised.

**How it works.** Very few teams train a [large language model](./Large%20language%20model.md) from scratch. They download weights, fine-tune on shared datasets, and wire in tools and servers such as those exposed through the [Model Context Protocol](./Model%20Context%20Protocol%20%28MCP%29.md). Every one of those dependencies is a place an attacker can hide a backdoor or a poisoned behaviour, in the same way a malicious package can compromise a normal software project.

**What it looks like in practice.** A team pulls a fine-tuned model from a public hub, and the model contains a trigger that [data poisoning](./Data%20poisoning.md) planted. Or a connector ships with broad default permissions. The team sees a working product and no obvious break-in — the compromise arrived inside a trusted-looking dependency.

**What to do about it.** Treat model and tool dependencies like software dependencies: pin versions, prefer reputable sources, review what connectors expose, and scan for known-bad components. Record the supply chain so an incident can be traced.

_Usage:_
- **Pentester:** "The fine-tune they downloaded from the hub had a backdoor trigger baked into its training."
- **Client:** "So 'we downloaded the model' is itself a trust decision we never made consciously?"
