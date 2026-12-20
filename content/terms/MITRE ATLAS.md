---
description: A knowledge base of adversary tactics and techniques for machine-learning systems, modelled on MITRE ATT&CK.
section: ai-attacks
references:
  - name: MITRE ATLAS
    url: https://atlas.mitre.org/
---

MITRE ATLAS (Adversarial Threat Landscape for Artificial-Intelligence Systems) is a knowledge base of adversary tactics and techniques aimed at machine-learning systems, structured like [MITRE ATT&CK](./MITRE%20ATT%26CK.md) but focused on AI.

**How it works.** ATLAS organises attacks into the same shape as ATT&CK: tactics (the adversary's goal, such as "initial access" or "exfiltration") contain techniques (specific ways to achieve it), each with real examples and mitigations. Techniques cover the AI-specific ground — prompt injection, data poisoning, model extraction — as well as the surrounding infrastructure.

**What it looks like in practice.** Where ATT&CK tells you how an adversary moves through a network, ATLAS tells you how an adversary moves through an AI system and its lifecycle, from tampering with training data to abusing a deployed model. It is the natural reference when writing [AI threat modelling](./AI%20threat%20modelling.md) or scoping an [AI red teaming](./AI%20red%20teaming.md) exercise.

**What to do about it.** Use ATLAS the way you use ATT&CK: as a shared vocabulary and a source of techniques to emulate, not as a fixed list to memorise. Map your AI system against its techniques to find gaps in your testing.

_Usage:_
- **Pentester:** "I'll pull the relevant ATLAS techniques so our AI red team plan covers the whole ML lifecycle."
- **Client:** "So it's ATT&CK, but for the machine-learning side of our product?"
