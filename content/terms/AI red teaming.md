---
description: Systematically attacking an AI system the way an adversary would, to find failures before they do.
section: ai-redteam
references:
  - name: "NIST AI 100-2 E2023: Adversarial Machine Learning"
    url: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2023.pdf
  - name: MITRE ATLAS
    url: https://atlas.mitre.org/
---

AI red teaming is the authorised practice of attacking an AI system the way a real adversary would, to find its failures — security, safety and reliability — before someone else does.

**How it works.** Red teaming goes further than checking a list of known vulnerabilities. Testers probe a system adversarially and creatively, trying many angles: bypassing its instructions, extracting data it should not reveal, or getting it to take a harmful action. Because AI systems fail in non-deterministic ways, a single test usually proves nothing — testers run many variations and look for patterns. This makes AI red teaming different from a traditional penetration test: the goal is broad coverage of the model's behaviour, not just proving one exploitable path.

**What it looks like in practice.** A red team probes a [large language model](./Large%20language%20model.md)-based assistant for [Prompt injection](./Prompt%20injection.md), jailbreaks and leakage of sensitive information, then writes up which attacks succeeded, how easily, and under what conditions. The output feeds the developers, who add guardrails or change how the model is used.

**What to do about it.** Start from a defined objective and a threat model rather than a random bag of tricks, and treat the exercise as continuous: models and the systems around them change often. Crucially, adversarial testing is only legitimate when it is explicitly authorised, so an AI red team engagement is governed by the same [Rules of engagement](./Rules%20of%20engagement.md) as any other security test.

_Usage:_
- **Pentester:** "We're not just checking boxes — we're trying to make the assistant reveal its system prompt or act outside its role."
- **Client:** "So the deliverable is 'here's how your AI fails', not 'we got in'?"
