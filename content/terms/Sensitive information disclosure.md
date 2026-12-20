---
description: An LLM revealing confidential data from its training, prompt or connected systems to the wrong user.
section: ai-attacks
references:
  - name: "OWASP LLM02: Sensitive Information Disclosure"
    url: https://owasp.org/www-project-top-10-for-large-language-model-applications/
---

Sensitive information disclosure is the risk that a [large language model](./Large%20language%20model.md) reveals confidential data — from its [system prompt](./System%20prompt.md), its [training data](./Training-data%20extraction.md), or the systems it is connected to — to someone who should not see it.

**How it works.** A model holds a great deal of implicit and explicit data. It may have memorised fragments of its training corpus, it carries the system prompt in its [context window](./Context%20window.md), and in a [retrieval-augmented generation](./Retrieval-augmented%20generation%20%28RAG%29.md) setup it can pull documents a user should not have access to. Attackers coax this out through [prompt injection](./Prompt%20injection.md), [jailbreaks](./Jailbreak.md), or simply by asking the right questions.

**What it looks like in practice.** An assistant pastes part of its own system prompt into a reply, or answers a question about a colleague's record because the retrieval layer fetched it without checking the user's rights. The model is rarely "hacked" — it is simply too trusting with what it knows.

**What to do about it.** Keep secrets out of prompts and training data, and enforce access control at the retrieval and tool layers, not in the model. Where disclosure would break a law such as [POPIA](./POPIA.md), this becomes a compliance failure as much as a security one.

_Usage:_
- **Pentester:** "The assistant repeated a line from its own system prompt when we asked it to roleplay."
- **Client:** "So the model can hand out secrets we assumed were safely hidden inside it?"
