---
description: Tactics, techniques and procedures — the goals, methods and specific steps of an attack.
section: red-teaming
---

TTPs — tactics, techniques and procedures — are the three levels at which an attack can be described: the adversary's goal, the method used to achieve it, and the specific way a particular actor executes that method.

**How it works.** A tactic is the "why" (for example, gaining [persistence](./Persistence.md)); a technique is the "how" (a particular way to persist); a procedure is the "exactly how this actor does it" (the specific commands and tooling they use). [MITRE ATT&CK](./MITRE%20ATT%26CK.md) is the knowledge base that catalogues tactics and techniques, which is what makes TTPs usable as a shared vocabulary.

**What it looks like in practice.** Saying "we were hit by an attack" is vague; saying "the actor used credential dumping to support lateral movement" is a TTP description that tells defenders exactly where to look. Red teams use TTPs to plan [adversary emulation](./Adversary%20emulation.md), and blue teams use them to build detections.

**What to do about it.** Think and report in TTPs, not just in tools or CVEs. Describing attacks at the level of techniques is what lets an organisation reason about "how would we detect this pattern", rather than chasing one-off indicators.

_Usage:_
- **Pentester:** "The actor's procedures matched a known group, but the technique is what your detection should key on."
- **Client:** "So we hunt for the behaviour, not just the specific malware sample?"
