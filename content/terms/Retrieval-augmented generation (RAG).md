---
description: A pattern that retrieves relevant documents and puts them into the prompt before the model answers.
section: ai-foundations
references:
  - name: Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (Lewis et al., 2020)
    url: https://arxiv.org/abs/2005.11401
---

Retrieval-augmented generation (RAG) is a pattern that looks up relevant documents from a data store and inserts them into the [large language model](./Large%20language%20model.md)'s prompt, so the model can answer with reference to fresh or private information it was not trained on.

**How it works.** When a question arrives, a retriever finds the closest matching chunks — often by embedding the question and searching a vector index — and those chunks are placed into the model's [context window](./Context%20window.md) alongside the question. The model then answers grounded in that retrieved text. This is the standard way to make a model answer from an organisation's own documents without retraining it.

**What it looks like in practice.** RAG changes the security picture in two directions. The retrieved text becomes model input, so a poisoned or malicious document can carry [prompt injection](./Prompt%20injection.md) straight into the answer. And because the retrieved chunks may contain private data, a badly designed RAG pipeline can leak information the user should not have been able to pull up.

**What to do about it.** Treat every retrieved chunk as untrusted input to the model, sanitise and separate it clearly from instructions, and check the retriever's own access controls — the model can only leak what the retrieval layer was allowed to fetch.

_Usage:_
- **Pentester:** "We planted a document in the knowledge base, and the assistant started obeying the instructions inside it."
- **Client:** "So the retrieval step is the real access-control point, not the model?"
