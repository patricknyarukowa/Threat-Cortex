---
description: Mapping how an adversary could attack an AI system so you can prioritise testing and defence.
section: ai-redteam
---

AI threat modelling is the practice of systematically mapping how an adversary could attack an AI system, so that testing and defences can be prioritised against what is actually likely.

**How it works.** Threat modelling starts from the system and its assets — the model, its training data, the tools it can call, the data it can reach — and asks who would attack it, how, and what would happen. Frameworks such as [MITRE ATLAS](./MITRE%20ATLAS.md) supply the AI-specific techniques to reason with, in the same way [MITRE ATT&CK](./MITRE%20ATT%26CK.md) supplies them for networks. The output is a list of concrete threats ranked by likelihood and impact.

**What it looks like in practice.** Instead of "let's try some jailbreaks", a threat model says: this assistant can read customer records, so an [excessive agency](./Excessive%20agency.md) failure that lets a [prompt injection](./Prompt%20injection.md) reach that tool is our top risk — test that first. It turns [AI red teaming](./AI%20red%20teaming.md) from a bag of tricks into a targeted plan.

**What to do about it.** Model the threat before you model the tests. Identify what the system can do, what an attacker would want from it, and which failures would hurt most, then spend your testing effort there.

_Usage:_
- **Pentester:** "Our threat model put the RAG pipeline at the top, so that's where the red team spent most of its time."
- **Client:** "So threat modelling tells us what to test, not just that we should test?"
