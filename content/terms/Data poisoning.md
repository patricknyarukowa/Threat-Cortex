---
description: Tampering with a model's training or retrieval data so it learns or returns harmful behaviour.
section: ai-attacks
references:
  - name: "NIST AI 100-2 E2023: Adversarial Machine Learning"
    url: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2023.pdf
  - name: "OWASP LLM04: Data and Model Poisoning"
    url: https://owasp.org/www-project-top-10-for-large-language-model-applications/
---

Data poisoning is the attack of tampering with the data a machine-learning system learns from, so the resulting model carries a hidden backdoor or bias.

**How it works.** During training, or during fine-tuning on new data, an attacker who can influence the dataset injects carefully chosen examples. The model then learns associations the developer never intended. The same idea applies after training: in a [retrieval-augmented generation](./Retrieval-augmented%20generation%20%28RAG%29.md) system, poisoning the documents in the knowledge base corrupts what the model reads at answer time, which is closely related to [indirect prompt injection](./Indirect%20prompt%20injection.md).

**What it looks like in practice.** A poisoned model behaves normally on almost all inputs but misfires on a specific trigger. In RAG, a poisoned document makes the assistant return a wrong or malicious answer whenever that document is retrieved. The difficulty is that the bad behaviour is distributed and hard to spot without targeted testing.

**What to do about it.** Control where training data and knowledge-base documents come from, review third-party data as an [AI supply chain risk](./AI%20supply%20chain%20risk.md), and test models and retrieval pipelines for trigger-based behaviour rather than assuming clean data is safe.

_Usage:_
- **Pentester:** "One poisoned document in the knowledge base makes the assistant recommend a malicious package whenever someone asks about that topic."
- **Client:** "So the data itself can be the payload, not just the prompt?"
