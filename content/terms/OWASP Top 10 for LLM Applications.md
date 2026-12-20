---
description: A list of the ten most critical risk categories specific to large language model applications.
section: ai-attacks
references:
  - name: OWASP Top 10 for Large Language Model Applications
    url: https://owasp.org/www-project-top-10-for-large-language-model-applications/
---

The OWASP Top 10 for LLM Applications is a community-maintained list of the ten most critical risk categories for systems built on [large language models](./Large%20language%20model.md), the AI counterpart to the better-known [OWASP Top 10 (web)](./OWASP%20Top%2010%20%28web%29.md).

**How it works.** Like the web list, it is a ranked awareness document, not a checklist. Each entry names a category, explains how it works and how to prevent it. The 2025 edition is versioned and dated in the text, so treat the ordering as a snapshot that changes as the field moves.

The 2025 entries, in order:

| # | Entry |
|---|---|
| LLM01 | Prompt Injection |
| LLM02 | Sensitive Information Disclosure |
| LLM03 | Supply Chain |
| LLM04 | Data and Model Poisoning |
| LLM05 | Improper Output Handling |
| LLM06 | Excessive Agency |
| LLM07 | System Prompt Leakage |
| LLM08 | Vector and Embedding Weaknesses |
| LLM09 | Misinformation |
| LLM10 | Unbounded Consumption |

**What it looks like in practice.** Most of the individual attacks in this graph appear as entries here: [prompt injection](./Prompt%20injection.md), [data poisoning](./Data%20poisoning.md), [excessive agency](./Excessive%20agency.md), [insecure output handling](./Insecure%20output%20handling.md) and [AI supply chain risk](./AI%20supply%20chain%20risk.md) are all direct descendants of this list.

**What to do about it.** Use it to organise a threat model and to check an AI system against each category, then confirm details against the current published version before relying on it.

_Usage:_
- **Pentester:** "I'll map our findings to the LLM Top 10 entries so the client sees which categories they hit."
- **Client:** "So it's a lens for understanding our risk, not a test we pass or fail?"
