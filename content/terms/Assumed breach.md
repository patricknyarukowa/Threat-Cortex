---
description: Starting a test from the assumption that an attacker is already inside.
section: red-teaming
---

Assumed breach is an approach to security testing that starts from the premise that an attacker is already inside the environment, and focuses on what they could do from there rather than on how they got in.

**How it works.** Many tests spend their effort on the perimeter — can an attacker get in? An assumed-breach exercise grants the tester an initial foothold (a credential, a workstation, a beachhead) and asks the harder question: how far can an attacker go, and how fast would you notice? This is the natural home of [adversary emulation](./Adversary%20emulation.md), [lateral movement](./Lateral%20movement.md) and [persistence](./Persistence.md) testing.

**What it looks like in practice.** The red team begins with a single user account and works toward a sensitive objective, while the blue team watches for the tell-tale signs. The finding is usually not "you have a vulnerability" but "your detections would miss an attacker who is already here", which is exactly what [purple teaming](./Purple%20teaming.md) is built to fix.

**What to do about it.** Assume the perimeter will fail eventually and test what happens next. Invest in detection and response for the interior of the network, where a quiet, persistent attacker operates.

_Usage:_
- **Pentester:** "We started with one phished account and reached domain admin — the breach assumption held."
- **Client:** "So the question isn't whether they get in, but how far they get before we notice?"
