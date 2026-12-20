---
description: Copying the tactics of a real threat actor to test defences against realistic attacks.
section: red-teaming
references:
  - name: MITRE ATT&CK
    url: https://attack.mitre.org/
---

Adversary emulation is the practice of reproducing the behaviour of a real threat actor — their [TTPs](./TTPs.md) — against your own environment, so defences are tested against realistic attacks rather than generic ones.

**How it works.** Instead of running a scanner, a team picks an adversary (or a representative set of techniques from [MITRE ATT&CK](./MITRE%20ATT%26CK.md)) and follows the same sequence a real attacker would: initial access, execution, [lateral movement](./Lateral%20movement.md), [persistence](./Persistence.md), and the objective. The point is to exercise detection and response the way an actual intrusion would, which is what separates it from a checklist-style [penetration test](./Red%20team%20vs%20penetration%20test.md).

**What it looks like in practice.** A team emulates a known ransomware operator's playbook and discovers that their detection tools miss the [command-and-control](./Command%20and%20control%20(C2).md) traffic that a real operator would use. That finding is far more valuable than "you have an unpatched server".

**What to do about it.** Anchor emulation in a real adversary profile, and measure the gaps in detection and response, not just the technical vulnerabilities. It is the practical engine behind an [assumed breach](./Assumed%20breach.md) mindset.

_Usage:_
- **Pentester:** "We walked the same path the ransomware group uses and your SOC didn't alert until the last step."
- **Client:** "So this shows us how we'd actually do against a real actor, not just a scanner?"
